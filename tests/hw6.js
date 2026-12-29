/* HW6：ML-KEM-768（抗量子）＋ X25519 混合包 FK（security-decisions.md D13、D 節 HW6）
 * 程式庫：@noble/post-quantum 0.7.1 的 ml_kem768，以 esbuild 打包成 tests/vendor/noble-pq-mlkem768.js（自架，符合 CSP script-src 'self'）。
 * 正確性：NIST ACVP 測試向量（hw6-vectors.js）——keyGen 25 組、encapsulation 10 組、decapsulation 10 組（含 5 組竄改密文的隱式拒絕）。
 *
 * 混合做法（參考 X-Wing 的組合方式）：
 *   寄件端：X25519 一次性金鑰 E → ssX = X25519(E, 收件者 X25519 公鑰)；(ctM, ssM) = ML-KEM-768.Encaps(收件者 ML-KEM 公鑰)
 *           KEK = HKDF-SHA256(ikm＝ssM‖ssX, salt＝空, info＝"eu-island/hw6/hybrid/v1"‖E 公鑰‖收件者 X25519 公鑰)
 *           包好的 FK = AES-256-GCM(KEK, FK, AAD＝"eu-island/hw6/fk/v1|"‖檔案ID‖E 公鑰‖ctM)
 *   只要 X25519 與 ML-KEM 其中一個沒被破解，KEK 就安全。
 * 限制：ML-KEM 私鑰在 JavaScript 裡是一般位元組陣列，不能像 X25519 一樣設成不可匯出的 CryptoKey。
 *       主程式應只保存 64 位元組種子（用帳號金鑰包起來），需要時才重新產生，用完立即清除。
 */
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const S = crypto.subtle, enc = new TextEncoder(), dec = new TextDecoder();
  const LIB_SHA = 'c907dbbb22af225eddbfac1f6d4695cf6cbdedbe6a83ee99baa1f349fb8ee03a';
  const hex = buf => [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
  const unhex = h => Uint8Array.from(h.match(/../g), x => parseInt(x, 16));
  const sha = async d => hex(await S.digest('SHA-256', d));
  const rnd = n => crypto.getRandomValues(new Uint8Array(n));
  const cat = (...a) => { const o = new Uint8Array(a.reduce((s, x) => s + x.length, 0)); let p = 0; for (const x of a) { o.set(x, p); p += x.length; } return o; };
  const eq = (a, b) => a.length === b.length && a.every((v, i) => v === b[i]);
  const now = () => new Date().toLocaleTimeString('zh-TW', { hour12: false });
  function log(m) { const el = $('log'); el.textContent += '[' + now() + '] ' + m + '\n'; el.scrollTop = el.scrollHeight; }

  const CHECKS = [
    ['lib', 'ML-KEM 程式庫載入，檔案 SHA-256 與預期相同', true],
    ['kg', 'NIST ACVP keyGen 測試向量（25 組）', true],
    ['enc', 'NIST ACVP encapsulation 測試向量（10 組）', true],
    ['dec', 'NIST ACVP decapsulation 測試向量（10 組，含 5 組隱式拒絕）', true],
    ['rt', '隨機金鑰：封裝與解封得到相同的共享秘密', true],
    ['hyB', '混合包 FK：B 解開後能解密訊息', true],
    ['notC', '沒有被包給的 C 解不開', true],
    ['both', '只知道其中一個共享秘密（X25519 或 ML-KEM）都解不開', true],
    ['tamperM', 'ML-KEM 密文被竄改 → 隱式拒絕，解不開', true],
    ['tamperX', 'X25519 一次性公鑰被竄改 → 解不開', true],
    ['multi', '同一個 FK 分別包給 B 與 C，兩人都能解開', true],
    ['perf', '效能：產生金鑰、封裝、解封各低於 50 毫秒（20 次平均）', true],
  ];
  const ST = {}, DT = {};
  function reset() { CHECKS.forEach(([k]) => { ST[k] = null; DT[k] = ''; }); }
  function set(k, s, d) { ST[k] = s; DT[k] = d || ''; render(); }
  function render() {
    const tb = $('checks'); tb.textContent = '';
    for (const [k, label] of CHECKS) {
      const s = ST[k], tr = document.createElement('tr');
      const a = document.createElement('td'); a.className = 's'; a.textContent = s === true ? '✅' : s === false ? '❌' : '⏳';
      const b = document.createElement('td'); b.textContent = label;
      const c = document.createElement('td'); c.className = 'd'; c.textContent = DT[k];
      tr.append(a, b, c); tb.append(tr);
    }
    const v = $('verdict');
    if (CHECKS.some(([k]) => ST[k] === false)) { v.className = 'card verdict bad'; v.textContent = '❌ HW6 測試未通過'; }
    else if (CHECKS.every(([k]) => ST[k] === true)) { v.className = 'card verdict ok'; v.textContent = '✅ ML-KEM-768＋X25519 混合可用：通過 NIST 測試向量，兩個共享秘密缺一不可'; }
    else { v.className = 'card verdict'; v.textContent = '⏳ 測試中…'; }
  }
  const ENV = {};
  function setEnv(k, v) { ENV[k] = v; const dl = $('env'); dl.textContent = ''; for (const [a, b] of Object.entries(ENV)) { const dt = document.createElement('dt'); dt.textContent = a; const dd = document.createElement('dd'); dd.textContent = b; dl.append(dt, dd); } }

  // ---------- 混合包裝 ----------
  const X = { name: 'X25519' };
  const rawPub = async k => new Uint8Array(await S.exportKey('raw', k));
  async function newAccount(K) {   // 帳號加密金鑰：X25519（不可匯出）＋ ML-KEM（種子）
    const x = await S.generateKey(X, false, ['deriveBits']);
    const seed = rnd(64), m = K.keygen(seed);
    return { xPriv: x.privateKey, xPub: await rawPub(x.publicKey), mPub: m.publicKey, mSeed: seed };
  }
  async function kekFrom(ssM, ssX, ePub, rX) {
    const base = await S.importKey('raw', cat(ssM, ssX), 'HKDF', false, ['deriveKey']);
    return S.deriveKey({ name: 'HKDF', hash: 'SHA-256', salt: new Uint8Array(0), info: cat(enc.encode('eu-island/hw6/hybrid/v1'), ePub, rX) }, base, { name: 'AES-GCM', length: 256 }, false, ['wrapKey', 'unwrapKey']);
  }
  const aadOf = (fileId, ePub, ctM) => cat(enc.encode('eu-island/hw6/fk/v1|' + fileId), ePub, ctM);
  async function wrapFor(K, fk, r, fileId) {
    const e = await S.generateKey(X, false, ['deriveBits']), ePub = await rawPub(e.publicKey);
    const ssX = new Uint8Array(await S.deriveBits({ name: 'X25519', public: await S.importKey('raw', r.xPub, X, true, []) }, e.privateKey, 256));
    const { cipherText: ctM, sharedSecret: ssM } = K.encapsulate(r.mPub);
    const kek = await kekFrom(ssM, ssX, ePub, r.xPub); ssM.fill(0); ssX.fill(0);
    const iv = rnd(12), w = new Uint8Array(await S.wrapKey('raw', fk, kek, { name: 'AES-GCM', iv, additionalData: aadOf(fileId, ePub, ctM) }));
    return { ePub, ctM, iv, w };
  }
  async function secretsOf(K, me, env) {
    const ssX = new Uint8Array(await S.deriveBits({ name: 'X25519', public: await S.importKey('raw', env.ePub, X, true, []) }, me.xPriv, 256));
    const dk = K.keygen(me.mSeed).secretKey;
    const ssM = K.decapsulate(env.ctM, dk); dk.fill(0);
    return { ssX, ssM };
  }
  async function unwrapWith(ssM, ssX, me, env, fileId) {
    const kek = await kekFrom(ssM, ssX, env.ePub, me.xPub);
    return S.unwrapKey('raw', env.w, kek, { name: 'AES-GCM', iv: env.iv, additionalData: aadOf(fileId, env.ePub, env.ctM) }, { name: 'AES-GCM' }, false, ['decrypt']);
  }
  async function unwrapAs(K, me, env, fileId) { const { ssX, ssM } = await secretsOf(K, me, env); try { return await unwrapWith(ssM, ssX, me, env, fileId); } finally { ssX.fill(0); ssM.fill(0); } }
  async function mustFail(k, fn, okText) { try { await fn(); set(k, false, '竟然解開了！'); } catch (e) { set(k, true, okText + '（' + e.name + '）'); } }

  async function runAll() {
    reset(); render(); $('b-run').disabled = true;
    try {
      const K = window.NoblePQ && window.NoblePQ.ml_kem768;
      if (!K) { set('lib', false, '程式庫沒有載入'); return; }
      try {
        const r = await fetch('vendor/noble-pq-mlkem768.js', { cache: 'no-store' });
        const h = await sha(await r.arrayBuffer());
        set('lib', h === LIB_SHA, '@noble/post-quantum 0.7.1；SHA-256 ' + h.slice(0, 16) + '…' + (h === LIB_SHA ? '' : '（預期 ' + LIB_SHA.slice(0, 16) + '…）'));
      } catch (e) { set('lib', false, '無法讀取程式庫檔案：' + e.message); }

      const V = window.HW6_ACVP;
      if (!V) { set('kg', false, '測試向量沒有載入'); return; }
      let ok = 0;
      for (const t of V.keyGen) { const r = K.keygen(cat(unhex(t.d), unhex(t.z))); if (await sha(r.publicKey) === t.ek && await sha(r.secretKey) === t.dk) ok++; }
      set('kg', ok === V.keyGen.length, ok + '／' + V.keyGen.length);
      ok = 0;
      for (const t of V.encap) { const r = K.encapsulate(unhex(t.ek), unhex(t.m)); if (await sha(r.cipherText) === t.c && hex(r.sharedSecret) === t.k.toLowerCase()) ok++; }
      set('enc', ok === V.encap.length, ok + '／' + V.encap.length);
      ok = 0; let rej = 0;
      for (const t of V.decap) { const k = K.decapsulate(unhex(t.c), unhex(t.dk)); if (hex(k) === t.k.toLowerCase()) { ok++; if (!t.valid) rej++; } }
      set('dec', ok === V.decap.length, ok + '／' + V.decap.length + '（其中隱式拒絕 ' + rej + ' 組）');

      const kp = K.keygen(rnd(64)), en = K.encapsulate(kp.publicKey), ss2 = K.decapsulate(en.cipherText, kp.secretKey);
      set('rt', eq(en.sharedSecret, ss2), '公鑰 ' + kp.publicKey.length + '、密文 ' + en.cipherText.length + '、共享秘密 ' + ss2.length + ' 位元組');

      const B = await newAccount(K), C = await newAccount(K);
      const fileId = 'comment-' + hex(rnd(4));
      const fk = await S.generateKey({ name: 'AES-GCM', length: 256 }, true, ['encrypt', 'decrypt']);
      const iv = rnd(12), text = 'HW6：抗量子加密的評論 ' + hex(rnd(3));
      const ct = await S.encrypt({ name: 'AES-GCM', iv, additionalData: enc.encode(fileId) }, fk, enc.encode(text));
      const readWith = async key => dec.decode(await S.decrypt({ name: 'AES-GCM', iv, additionalData: enc.encode(fileId) }, key, ct));

      const envB = await wrapFor(K, fk, B, fileId);
      const tB = await readWith(await unwrapAs(K, B, envB, fileId));
      const per = envB.ePub.length + envB.ctM.length + envB.iv.length + envB.w.length;
      set('hyB', tB === text, '每位收件者 ' + per + ' 位元組（X25519 32＋ML-KEM 密文 ' + envB.ctM.length + '＋IV 12＋FK 48）；帳號公鑰 ' + (B.xPub.length + B.mPub.length) + ' 位元組');
      await mustFail('notC', () => unwrapAs(K, C, envB, fileId), 'C 被拒絕');

      const { ssX, ssM } = await secretsOf(K, B, envB), Z = new Uint8Array(32);
      let onlyX = false, onlyM = false;
      try { await unwrapWith(Z, ssX, B, envB, fileId); onlyX = true; } catch (e) {}
      try { await unwrapWith(ssM, Z, B, envB, fileId); onlyM = true; } catch (e) {}
      ssX.fill(0); ssM.fill(0);
      set('both', !onlyX && !onlyM, '只有 X25519 秘密：' + (onlyX ? '解開了！' : '解不開') + '；只有 ML-KEM 秘密：' + (onlyM ? '解開了！' : '解不開'));

      const badM = Object.assign({}, envB, { ctM: (() => { const x = envB.ctM.slice(); x[100] ^= 1; return x; })() });
      await mustFail('tamperM', () => unwrapAs(K, B, badM, fileId), '被拒絕');
      const badX = Object.assign({}, envB, { ePub: (() => { const x = envB.ePub.slice(); x[0] ^= 1; return x; })() });
      await mustFail('tamperX', () => unwrapAs(K, B, badX, fileId), '被拒絕');

      const envC = await wrapFor(K, fk, C, fileId);
      const tC = await readWith(await unwrapAs(K, C, envC, fileId));
      set('multi', tB === text && tC === text, 'B、C 各一份，都解出同一則訊息');

      const N = 20, t = () => performance.now();
      let a = t(); let last; for (let i = 0; i < N; i++) last = K.keygen(rnd(64)); const tk = (t() - a) / N;
      a = t(); let e2; for (let i = 0; i < N; i++) e2 = K.encapsulate(last.publicKey); const te = (t() - a) / N;
      a = t(); for (let i = 0; i < N; i++) K.decapsulate(e2.cipherText, last.secretKey); const td = (t() - a) / N;
      set('perf', tk < 50 && te < 50 && td < 50, '產生金鑰 ' + tk.toFixed(2) + '、封裝 ' + te.toFixed(2) + '、解封 ' + td.toFixed(2) + ' 毫秒');
      log('測試完成：' + $('verdict').textContent);
    } catch (e) {
      log('測試中斷：' + e.name + '：' + e.message);
      for (const [k] of CHECKS) if (ST[k] === null) set(k, false, '測試中斷：' + e.name);
    } finally { $('b-run').disabled = false; }
  }

  function report() {
    const L = ['HW6 ML-KEM-768＋X25519 混合測試結果'];
    for (const [k, v] of Object.entries(ENV)) L.push(k + '：' + v);
    L.push('');
    for (const [k, label] of CHECKS) { const s = ST[k]; L.push('[' + (s === true ? 'OK' : s === false ? 'FAIL' : '未測') + '] ' + label + (DT[k] ? '：' + DT[k] : '')); }
    L.push('', '總結：' + $('verdict').textContent);
    return L.join('\n');
  }
  async function doCopy() {
    const t = report(), m = $('copy-msg').firstElementChild;
    try { await navigator.clipboard.writeText(t); m.textContent = '已複製，可直接貼給 Claude。'; }
    catch (e) { log('無法自動複製，請手動選取下方文字：\n' + t); m.textContent = '無法自動複製，結果已附在最下方紀錄中。'; }
  }

  const JSVER = 'v1（2026-12-08）';
  $('jsver').textContent = JSVER;
  setEnv('測試程式版本', JSVER);
  setEnv('時間', new Date().toLocaleString('zh-TW', { hour12: false }));
  setEnv('網址', location.origin + location.pathname);
  setEnv('瀏覽器', navigator.userAgent);
  $('b-run').addEventListener('click', runAll);
  $('b-copy').addEventListener('click', doCopy);
  reset(); render(); setTimeout(runAll, 50);
})();
