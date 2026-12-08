/* HW5：X25519 金鑰交換——A 用 B 的帳號公鑰包 FK，B 能解開（security-decisions.md D5、D13）
 * 做法（類似 ECIES／HPKE 的基本模式）：
 *   寄件端：產生一次性的 X25519 金鑰對 E → 共享秘密 = X25519(E 私鑰, 收件者公鑰)
 *           KEK = HKDF-SHA256(共享秘密, salt＝E 公鑰‖收件者公鑰, info＝"eu-island/hw5/wrap/v1")
 *           包好的 FK = AES-256-GCM(KEK, IV, FK, AAD＝E 公鑰‖收件者公鑰‖檔案ID)
 *   收件端：共享秘密 = X25519(自己的私鑰, E 公鑰) → 同一把 KEK → 解開 FK
 * 每位收件者各包一份（D5「FK 逐人包一份」）。只用瀏覽器內建 Web Crypto；不支援時頁面會說明，需改用 noble-curves。
 * 正式設計的帳號金鑰是 X25519＋ML-KEM-768 混合（HW6），這一步只驗 X25519 的部分。
 */
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const S = crypto.subtle, enc = new TextEncoder(), dec = new TextDecoder();
  const hex = buf => [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
  const unhex = h => Uint8Array.from(h.match(/../g), x => parseInt(x, 16));
  const b64uDec = s => { s = s.replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '='; return Uint8Array.from(atob(s), c => c.charCodeAt(0)); };
  const rnd = n => crypto.getRandomValues(new Uint8Array(n));
  const cat = (...a) => { const o = new Uint8Array(a.reduce((s, x) => s + x.length, 0)); let p = 0; for (const x of a) { o.set(x, p); p += x.length; } return o; };
  const now = () => new Date().toLocaleTimeString('zh-TW', { hour12: false });
  function log(m) { const el = $('log'); el.textContent += '[' + now() + '] ' + m + '\n'; el.scrollTop = el.scrollHeight; }

  const CHECKS = [
    ['support', '瀏覽器內建 X25519（Web Crypto）', true],
    ['rfc', 'RFC 7748 §6.1 標準測試向量：共享秘密相符', true],
    ['rfcpub', 'RFC 7748 §6.1：由私鑰算出的公鑰相符', true],
    ['wrapB', 'A 用 B 的公鑰包 FK，B 解開後能解密訊息', true],
    ['notC', '沒有被包給的 C 解不開', true],
    ['tamperE', '一次性公鑰被竄改 → 解不開', true],
    ['tamperId', '包好的 FK 被搬到別的檔案 ID 下 → 解不開', true],
    ['multi', '同一個 FK 分別包給 B 與 C，兩人都能解開同一則訊息', true],
    ['fresh', '同一個 FK 對同一人包兩次，結果不同（每次新的一次性金鑰）', true],
    ['noexp', 'B 的私鑰設為不可匯出，exportKey 被拒絕', true],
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
    if (CHECKS.some(([k]) => ST[k] === false)) { v.className = 'card verdict bad'; v.textContent = ST.support === false ? '❌ 這個瀏覽器沒有內建 X25519，需改用 noble-curves' : '❌ X25519 測試未通過'; }
    else if (CHECKS.every(([k]) => ST[k] === true)) { v.className = 'card verdict ok'; v.textContent = '✅ X25519 可用：用收件者公鑰包 FK，只有收件者解得開'; }
    else { v.className = 'card verdict'; v.textContent = '⏳ 測試中…'; }
  }

  const X = { name: 'X25519' };
  const genPair = extractablePriv => S.generateKey(X, extractablePriv, ['deriveBits']);
  const rawPub = async k => new Uint8Array(await S.exportKey('raw', k));
  const impPub = raw => S.importKey('raw', raw, X, true, []);
  async function kekOf(priv, peerPub, ePubRaw, rPubRaw) {
    const shared = await S.deriveBits({ name: 'X25519', public: peerPub }, priv, 256);
    const base = await S.importKey('raw', shared, 'HKDF', false, ['deriveKey']);
    return S.deriveKey({ name: 'HKDF', hash: 'SHA-256', salt: cat(ePubRaw, rPubRaw), info: enc.encode('eu-island/hw5/wrap/v1') }, base, { name: 'AES-GCM', length: 256 }, false, ['wrapKey', 'unwrapKey']);
  }
  // 寄件端：把 FK 包給一位收件者
  async function wrapFor(fk, rPub, fileId) {
    const e = await genPair(false), ePub = await rawPub(e.publicKey), rRaw = await rawPub(rPub);
    const kek = await kekOf(e.privateKey, rPub, ePub, rRaw), iv = rnd(12);
    const w = new Uint8Array(await S.wrapKey('raw', fk, kek, { name: 'AES-GCM', iv, additionalData: cat(ePub, rRaw, enc.encode(fileId)) }));
    return { ePub, iv, w };
  }
  // 收件端：用自己的私鑰解開
  async function unwrapAs(me, env, fileId) {
    const myRaw = await rawPub(me.publicKey);
    const kek = await kekOf(me.privateKey, await impPub(env.ePub), env.ePub, myRaw);
    return S.unwrapKey('raw', env.w, kek, { name: 'AES-GCM', iv: env.iv, additionalData: cat(env.ePub, myRaw, enc.encode(fileId)) }, { name: 'AES-GCM' }, false, ['decrypt']);
  }
  async function mustFail(k, fn, okText) { try { await fn(); set(k, false, '竟然解開了！'); } catch (e) { set(k, true, okText + '（' + e.name + '）'); } }

  async function runAll() {
    reset(); render(); $('b-run').disabled = true;
    try {
      if (!window.isSecureContext || !crypto.subtle) { set('support', false, '需要 HTTPS'); return; }
      try { await genPair(false); set('support', true, ''); }
      catch (e) { set('support', false, e.name + '：' + e.message); log('不支援 X25519：' + e.name); return; }

      // RFC 7748 §6.1
      const aPriv = unhex('77076d0a7318a57d3c16c17251b26645df4c2f87ebc0992ab177fba51db92c2a');
      const aPubExp = '8520f0098930a754748b7ddcb43ef75a0dbf3a0d26381af4eba4a98eaa9b4e6a';
      const bPub = unhex('de9edb7d7b7dc1b4d35b61c2ece435373f8343c85b78674dadfc7e146f882b4f');
      const kExp = '4a5d9d5ba4ce2de1728e3bf480350f25e07e21c947d19e3376f09b3c1e161742';
      const pk8 = cat(unhex('302e020100300506032b656e04220420'), aPriv);
      const ak = await S.importKey('pkcs8', pk8, X, true, ['deriveBits']);
      const k = hex(await S.deriveBits({ name: 'X25519', public: await impPub(bPub) }, ak, 256));
      set('rfc', k === kExp, k);
      const jwk = await S.exportKey('jwk', ak), ap = hex(b64uDec(jwk.x));
      set('rfcpub', ap === aPubExp, ap);

      // 三個帳號：B、C 是收件者，A 是寄件者（寄件端只需要收件者公鑰）
      const B = await genPair(false), C = await genPair(false);
      const fileId = 'comment-' + hex(rnd(4));
      const fk = await S.generateKey({ name: 'AES-GCM', length: 256 }, true, ['encrypt', 'decrypt']);
      const iv = rnd(12), text = 'HW5：只有收件者看得到的評論 ' + hex(rnd(3));
      const ct = await S.encrypt({ name: 'AES-GCM', iv, additionalData: enc.encode(fileId) }, fk, enc.encode(text));
      const readWith = async key => dec.decode(await S.decrypt({ name: 'AES-GCM', iv, additionalData: enc.encode(fileId) }, key, ct));

      const envB = await wrapFor(fk, B.publicKey, fileId);
      const fkB = await unwrapAs(B, envB, fileId), tB = await readWith(fkB);
      set('wrapB', tB === text, '每位收件者 ' + (envB.ePub.length + envB.iv.length + envB.w.length) + ' 位元組（一次性公鑰 32＋IV 12＋包好的 FK 48）');

      await mustFail('notC', () => unwrapAs(C, envB, fileId), 'C 被拒絕');
      const badE = Object.assign({}, envB, { ePub: (() => { const x = envB.ePub.slice(); x[0] ^= 1; return x; })() });
      await mustFail('tamperE', () => unwrapAs(B, badE, fileId), '被拒絕');
      await mustFail('tamperId', () => unwrapAs(B, envB, fileId + 'x'), '被拒絕');

      const envC = await wrapFor(fk, C.publicKey, fileId);
      const tC = await readWith(await unwrapAs(C, envC, fileId));
      set('multi', tB === text && tC === text, 'B、C 各一份，都解出同一則訊息');

      const envB2 = await wrapFor(fk, B.publicKey, fileId);
      set('fresh', hex(envB2.w) !== hex(envB.w) && hex(envB2.ePub) !== hex(envB.ePub), '兩次的一次性公鑰與包好的 FK 都不同');

      try { await S.exportKey('pkcs8', B.privateKey); set('noexp', false, '竟然可以匯出'); }
      catch (e) { set('noexp', true, '匯出被拒絕（' + e.name + '）'); }
      log('測試完成：' + $('verdict').textContent);
    } catch (e) {
      log('測試中斷：' + e.name + '：' + e.message);
      for (const [k] of CHECKS) if (ST[k] === null) set(k, false, '測試中斷：' + e.name);
    } finally { $('b-run').disabled = false; }
  }

  function report() {
    const L = ['HW5 X25519 測試結果', '測試程式版本：' + JSVER, '時間：' + new Date().toLocaleString('zh-TW', { hour12: false }), '網址：' + location.origin + location.pathname, '瀏覽器：' + navigator.userAgent, ''];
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
  $('b-run').addEventListener('click', runAll);
  $('b-copy').addEventListener('click', doCopy);
  reset(); render(); runAll();
})();
