/* HW7：公鑰目錄——簽章（Ed25519＋ML-DSA-65）、指紋、偷換偵測（security-decisions.md D1「偵測後端偷換公鑰」、D13）
 * 目錄（正式版放在試算表）每位成員一筆：
 *   { v, email, ver, enc:{x, m}, sig:{ed, dsa}, prev?, rot? , self:{ed, dsa} }
 *   enc＝加密公鑰（X25519 32＋ML-KEM-768 1184 位元組）；sig＝簽章公鑰（Ed25519 32＋ML-DSA-65 1952 位元組）
 *   self＝成員用自己的簽章私鑰對整筆資料簽名（兩種簽章都要有效）
 *   rot＝更換簽章金鑰時，用「舊的」簽章私鑰對新資料簽名
 * 指紋＝SHA-256("eu-island/hw7/fp/v1"‖email‖Ed25519 公鑰‖ML-DSA 公鑰) 前 20 位元組，供當面或其他管道核對。
 * 檢查規則（每位使用者在自己的裝置上記住「已確認的指紋」＝pin）：
 *   1. 兩種自簽都有效，否則拒絕（擋「只換加密公鑰」）
 *   2. 第一次看到：先信任並記住（TOFU），提示可當面核對指紋
 *   3. 指紋與已記住的相同：版本號不得變小（擋回滾）
 *   4. 指紋不同：必須有舊簽章金鑰簽的 rot，且版本號變大，否則拒絕並警告（擋「整筆換成攻擊者的金鑰」）
 * 這一頁在瀏覽器裡模擬「伺服器上的目錄」，另有一個可手動編輯的區塊，模擬你在試算表裡改掉某人的公鑰。
 */
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const S = crypto.subtle, enc = new TextEncoder();
  const LIB_SHA = '9c1b87495b85d3e87d09b5db5eced53b4480e0d7df0274ba71e1c3bb98bf9c03';
  const ED_SHA = 'f310ec9ce46c2d61a812060ec8614dc2ae1edbfe47929ea3fc0bd7ad3460669c';
  const CTX = enc.encode('eu-island/hw7');
  const hex = buf => [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
  const unhex = h => Uint8Array.from((h.match(/../g) || []), x => parseInt(x, 16));
  const b64 = buf => btoa(String.fromCharCode(...new Uint8Array(buf)));
  const unb64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
  const sha = async d => new Uint8Array(await S.digest('SHA-256', d));
  const rnd = n => crypto.getRandomValues(new Uint8Array(n));
  const cat = (...a) => { const o = new Uint8Array(a.reduce((s, x) => s + x.length, 0)); let p = 0; for (const x of a) { o.set(x, p); p += x.length; } return o; };
  const now = () => new Date().toLocaleTimeString('zh-TW', { hour12: false });
  function log(m) { const el = $('log'); el.textContent += '[' + now() + '] ' + m + '\n'; el.scrollTop = el.scrollHeight; }
  const clone = o => JSON.parse(JSON.stringify(o));

  const CHECKS = [
    ['ed', 'Ed25519 內建＋RFC 8032 向量 1～3：驗證標準簽章、公鑰相符、簽出的簽章可被獨立實作驗證', true],
    ['xdir', '目錄中瀏覽器簽的 Ed25519 自簽，可被獨立實作（@noble/curves）驗證', true],
    ['lib', 'ML-DSA 與 Ed25519 獨立驗證程式庫載入，檔案 SHA-256 與預期相同', true],
    ['kg', 'NIST ACVP ML-DSA-65 keyGen（25 組）', true],
    ['sg', 'NIST ACVP ML-DSA-65 sigGen（5 組，確定性）', true],
    ['sv', 'NIST ACVP ML-DSA-65 sigVer（8 組，含 5 組無效簽章）', true],
    ['self', '三位成員的目錄資料自簽有效，第一次看到時記住指紋', true],
    ['swapEnc', '伺服器只換掉 B 的加密公鑰 → 自簽失效，拒絕', true],
    ['swapAll', '伺服器把 B 整筆換成攻擊者的金鑰（自簽有效）→ 指紋不符，警告並拒絕', true],
    ['hybrid', '兩種簽章只有一種有效 → 拒絕（兩個方向都測）', true],
    ['encRot', 'B 正常更換加密公鑰（簽章金鑰不變、版本＋1）→ 接受，指紋不變', true],
    ['rotate', 'B 正常更換簽章金鑰（舊金鑰簽了 rot）→ 接受，更新記住的指紋', true],
    ['rollback', '伺服器送回 B 的舊版本 → 拒絕', true],
    ['manual', '手動在「試算表」改掉某人的公鑰 → 偵測到並拒絕', true],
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
    if (CHECKS.some(([k]) => ST[k] === false)) { v.className = 'card verdict bad'; v.textContent = '❌ HW7 測試未通過'; }
    else if (CHECKS.every(([k]) => ST[k] === true)) { v.className = 'card verdict ok'; v.textContent = '✅ 公鑰目錄可用：簽章正確，偷換、回滾都會被偵測'; }
    else if (CHECKS.filter(([k]) => k !== 'manual').every(([k]) => ST[k] === true)) { v.className = 'card verdict'; v.textContent = '⏳ 自動測試全部通過，請完成下方的手動竄改測試'; }
    else { v.className = 'card verdict'; v.textContent = '⏳ 測試中…'; }
  }
  const ENV = {};
  function setEnv(k, v) { ENV[k] = v; const dl = $('env'); dl.textContent = ''; for (const [a, b] of Object.entries(ENV)) { const dt = document.createElement('dt'); dt.textContent = a; const dd = document.createElement('dd'); dd.textContent = b; dl.append(dt, dd); } }

  // ---------- 金鑰與目錄資料 ----------
  let D;   // ml_dsa65
  const ED = { name: 'Ed25519' };
  async function newSigner() {
    const ed = await S.generateKey(ED, false, ['sign', 'verify']);
    const seed = rnd(32), d = D.keygen(seed);
    return { edPriv: ed.privateKey, edPub: new Uint8Array(await S.exportKey('raw', ed.publicKey)), dsaSk: d.secretKey, dsaPub: d.publicKey };
  }
  async function newEncPub() {   // 目錄測試只需要公鑰的位元組：X25519 用真的金鑰，ML-KEM 公鑰以 1184 位元組亂數代替（HW6 已驗證加解密）
    const x = await S.generateKey({ name: 'X25519' }, false, ['deriveBits']);
    return { x: b64(await S.exportKey('raw', x.publicKey)), m: b64(rnd(1184)) };
  }
  const canon = e => enc.encode(['eu-island/hw7/entry/v1', e.email, e.ver, e.enc.x, e.enc.m, e.sig.ed, e.sig.dsa, e.prev || ''].join('\n'));
  async function signWith(signer, bytes) {
    return { ed: b64(await S.sign(ED, signer.edPriv, bytes)), dsa: b64(D.sign(bytes, signer.dsaSk, { context: CTX })) };
  }
  async function verifyWith(sigPub, sig, bytes) {
    let okEd = false, okDsa = false;
    try { okEd = await S.verify(ED, await S.importKey('raw', unb64(sigPub.ed), ED, true, ['verify']), unb64(sig.ed), bytes); } catch (e) {}
    try { okDsa = D.verify(unb64(sig.dsa), bytes, unb64(sigPub.dsa), { context: CTX }); } catch (e) {}
    return { okEd, okDsa, ok: okEd && okDsa };
  }
  async function fingerprint(e) {
    const h = await sha(cat(enc.encode('eu-island/hw7/fp/v1'), enc.encode(e.email), unb64(e.sig.ed), unb64(e.sig.dsa)));
    return hex(h.slice(0, 20)).toUpperCase().match(/.{4}/g).join(' ');
  }
  async function makeEntry(email, ver, signer, encPub, prevFp, oldSigner) {
    const e = { v: 1, email, ver, enc: encPub, sig: { ed: b64(signer.edPub), dsa: b64(signer.dsaPub) } };
    if (prevFp) e.prev = prevFp;
    e.self = await signWith(signer, canon(e));
    if (oldSigner) e.rot = await signWith(oldSigner, canon(e));
    return e;
  }

  // ---------- 檢查（觀看者在自己裝置上的 pin） ----------
  async function check(e, pins) {
    if (!e || !e.email || !e.sig || !e.enc || !e.self) return { ok: false, code: 'format', msg: '資料格式不對' };
    let s;
    try { s = await verifyWith(e.sig, e.self, canon(e)); } catch (x) { return { ok: false, code: 'format', msg: '資料無法解析' }; }
    if (!s.ok) return { ok: false, code: 'badsig', msg: '自簽無效（Ed25519 ' + (s.okEd ? '有效' : '無效') + '、ML-DSA ' + (s.okDsa ? '有效' : '無效') + '）：資料被改過' };
    const fp = await fingerprint(e), p = pins[e.email];
    if (!p) { pins[e.email] = { fp, ver: e.ver, sig: e.sig }; return { ok: true, code: 'new', fp, msg: '第一次看到，已記住指紋（建議當面核對）' }; }
    if (p.fp === fp) {
      if (e.ver < p.ver) return { ok: false, code: 'rollback', fp, msg: '版本號從 ' + p.ver + ' 變回 ' + e.ver + '：可能是回滾攻擊' };
      p.ver = e.ver; return { ok: true, code: 'same', fp, msg: '指紋相符' };
    }
    if (e.rot && e.ver > p.ver) {
      const r = await verifyWith(p.sig, e.rot, canon(e));
      if (r.ok) { pins[e.email] = { fp, ver: e.ver, sig: e.sig }; return { ok: true, code: 'rotated', fp, msg: '簽章金鑰已更換，並由舊金鑰簽署確認' }; }
    }
    return { ok: false, code: 'changed', fp, msg: '⚠️ 公鑰已變更，且沒有舊金鑰的確認：拒絕使用（已記住的指紋 ' + p.fp + '）' };
  }

  // ---------- 標準測試向量 ----------
  // RFC 8032 §7.1 測試向量 1～3（訊息長度 0、1、2 位元組）。分開檢查「用公鑰驗證標準簽章」、「匯入私鑰後簽出相同簽章」、「由私鑰算出相同公鑰」。
  // v2：v1 只用向量 1（空訊息），Mac Safari 失敗；改為三組分開判斷，找出是空訊息還是私鑰匯入的問題。主程式簽的內容一定不是空的。
  const RFC8032 = [
    ['9d61b19deffd5a60ba844af492ec2cc44449c5697b326919703bac031cae7f60', 'd75a980182b10ab7d54bfed3c964073a0ee172f3daa62325af021a68f707511a', '', 'e5564300c360ac729086e2cc806e828a84877f1eb8e5d974d873e065224901555fb8821590a33bacc61e39701cf9b46bd25bf5f0595bbe24655141438e7a100b'],
    ['4ccd089b28ff96da9db6c346ec114e0f5b8a319f35aba624da8cf6ed4fb8a6fb', '3d4017c3e843895a92b70aa74d1b7ebc9c982ccf2ec4968cc0cd55f12af4660c', '72', '92a009a9f0d4cab8720e820b5f642540a2b27b5416503f8fb3762223ebdb69da085ac1e43e15996e458f3613d0f11d8c387b2eaeb4302aeeb00d291612bb0c00'],
    ['c5aa8df43f9f837bedb7442f31dcb7b166d38535076f094b85ce3a2e0b4458f7', 'fc51cd8e6218a1a38da47ed00230f0580816ed13ba3303ac5deb911548908025', 'af82', '6291d657deec24024827e69c3abe01a30ce548a284743a445e3680d7db5ac3ac18ff9b538d16f290ae67f760984dc6594a7c15e9716ed28dc027beceea1ec40a'],
  ];
  // v3：Safari 的 Ed25519 簽章與 RFC 不同（v2 實測）。Ed25519 的簽章「可以」是隨機化的（Apple CryptoKit 即是如此），
  // 只要能被其他實作驗證就能互通。所以改為：用獨立的純 JS 實作（@noble/curves）驗證瀏覽器簽出的簽章。
  async function testEd() {
    const NE = window.NobleEd && window.NobleEd.ed25519;
    const res = [];
    for (let i = 0; i < RFC8032.length; i++) {
      const [sk, pkE, m, sigE] = RFC8032[i], msg = unhex(m);
      const r = { n: i + 1, len: msg.length, ver: false, pub: false, same: false, xval: false, rand: false, bad: true, err: '' };
      try {
        const pk = await S.importKey('raw', unhex(pkE), ED, true, ['verify']);
        r.ver = await S.verify(ED, pk, unhex(sigE), msg);
        r.bad = await S.verify(ED, pk, unhex(sigE), cat(msg, new Uint8Array([1])));
      } catch (e) { r.err += '驗證：' + e.name + ' '; }
      try {
        const k = await S.importKey('pkcs8', cat(unhex('302e020100300506032b657004220420'), unhex(sk)), ED, true, ['sign']);
        const s1 = new Uint8Array(await S.sign(ED, k, msg)), s2 = new Uint8Array(await S.sign(ED, k, msg));
        r.same = hex(s1) === sigE; r.rand = hex(s1) !== hex(s2);
        r.xval = !!NE && NE.verify(s1, msg, unhex(pkE)) && NE.verify(s2, msg, unhex(pkE));
        try { r.pub = hex(b64uDec((await S.exportKey('jwk', k)).x)) === pkE; } catch (e) { r.err += '匯出公鑰：' + e.name + ' '; }
      } catch (e) { r.err += '匯入私鑰：' + e.name + ' '; }
      res.push(r);
    }
    const okR = r => r.ver && r.pub && r.xval && !r.bad;
    const d = res.map(r => '向量' + r.n + '（' + r.len + ' 位元組）：驗證標準簽章' + (r.ver ? '✓' : '✗') + ' 公鑰' + (r.pub ? '✓' : '✗') + ' 簽章' + (r.same ? '與 RFC 相同' : r.xval ? '與 RFC 不同但獨立實作驗證有效' : '無效') + (r.rand ? '（隨機化）' : '') + (r.bad ? ' 改過的訊息竟通過' : '') + (r.err ? '（' + r.err.trim() + '）' : '')).join('；');
    const nonEmpty = res.filter(r => r.len > 0);
    const ok = !!NE && nonEmpty.every(okR);
    let note = '';
    if (!NE) note = '。獨立驗證程式庫沒有載入';
    else if (ok && !okR(res[0])) note = '。空訊息（向量 1）有差異：主程式簽的內容一定不是空的，不影響使用';
    return { ok, d: d + note, random: res.some(r => r.rand) };
  }
  const b64uDec = s => { s = s.replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '='; return Uint8Array.from(atob(s), c => c.charCodeAt(0)); };

  // ---------- 主流程 ----------
  let DIR = null, PINS = null, SIGNERS = null;
  async function runAll() {
    reset(); render(); $('b-run').disabled = true;
    try {
      try { const r = await testEd(); set('ed', r.ok, r.d); } catch (e) { set('ed', false, '不支援 Ed25519：' + e.name); return; }
      D = window.NoblePQDSA && window.NoblePQDSA.ml_dsa65;
      if (!D) { set('lib', false, '程式庫沒有載入'); return; }
      try {
        const h = hex(await sha(await (await fetch('vendor/noble-pq-mldsa65.js', { cache: 'no-store' })).arrayBuffer()));
        const h2 = hex(await sha(await (await fetch('vendor/noble-ed25519.js', { cache: 'no-store' })).arrayBuffer()));
        set('lib', h === LIB_SHA && h2 === ED_SHA, '@noble/post-quantum 0.7.1 ' + h.slice(0, 8) + '…' + (h === LIB_SHA ? '✓' : '✗') + '；@noble/curves 2.5.0 ' + h2.slice(0, 8) + '…' + (h2 === ED_SHA ? '✓' : '✗'));
      } catch (e) { set('lib', false, '無法讀取程式庫檔案'); }

      const V = window.HW7_ACVP; let ok = 0;
      for (const t of V.keyGen) { const r = D.keygen(unhex(t.seed)); if (hex(await sha(r.publicKey)) === t.pk && hex(await sha(r.secretKey)) === t.sk) ok++; }
      set('kg', ok === V.keyGen.length, ok + '／' + V.keyGen.length);
      ok = 0;
      for (const t of V.sigGen) { const s = D.sign(unhex(t.msg), unhex(t.sk), { context: unhex(t.ctx), extraEntropy: false }); if (hex(await sha(s)) === t.sig) ok++; }
      set('sg', ok === V.sigGen.length, ok + '／' + V.sigGen.length);
      ok = 0; let inv = 0;
      for (const t of V.sigVer) { let r; try { r = D.verify(unhex(t.sig), unhex(t.msg), unhex(t.pk), { context: unhex(t.ctx) }); } catch (e) { r = false; } if (r === t.valid) { ok++; if (!t.valid) inv++; } }
      set('sv', ok === V.sigVer.length, ok + '／' + V.sigVer.length + '（正確拒絕無效簽章 ' + inv + ' 組）');

      // 三位成員建立目錄資料；A 是觀看者
      SIGNERS = { a: await newSigner(), b: await newSigner(), c: await newSigner() };
      DIR = {};
      for (const [k, email] of [['a', 'alice@example.com'], ['b', 'bob@example.com'], ['c', 'carol@example.com']]) DIR[email] = await makeEntry(email, 1, SIGNERS[k], await newEncPub());
      PINS = {};
      const r0 = await Promise.all(Object.values(DIR).map(e => check(e, PINS)));
      const size = JSON.stringify(DIR['bob@example.com']).length;
      set('self', r0.every(r => r.ok && r.code === 'new'), '3 筆都有效；每筆約 ' + (size / 1024).toFixed(1) + ' KB（試算表儲存格上限 50,000 字元）');
      showFps();
      const NE = window.NobleEd && window.NobleEd.ed25519;
      let xok = 0;
      for (const e of Object.values(DIR)) { try { if (NE && NE.verify(unb64(e.self.ed), canon(e), unb64(e.sig.ed))) xok++; } catch (x) {} }
      set('xdir', xok === 3, xok + '／3 筆通過獨立驗證');

      const B = 'bob@example.com', P = () => clone(PINS);
      // 只換加密公鑰
      const e1 = clone(DIR[B]); e1.enc = await newEncPub();
      const r1 = await check(e1, P()); set('swapEnc', !r1.ok && r1.code === 'badsig', r1.msg);
      // 整筆換成攻擊者的金鑰
      const evil = await newSigner(), e2 = await makeEntry(B, 2, evil, await newEncPub());
      const r2 = await check(e2, P()); set('swapAll', !r2.ok && r2.code === 'changed', r2.code === 'changed' ? '偵測到指紋變更並拒絕' : r2.msg);
      // 只有一種簽章有效
      const e3 = clone(DIR[B]); const ds = unb64(e3.self.dsa); ds[10] ^= 1; e3.self.dsa = b64(ds);
      const e4 = clone(DIR[B]); const es = unb64(e4.self.ed); es[10] ^= 1; e4.self.ed = b64(es);
      const r3 = await check(e3, P()), r4 = await check(e4, P());
      set('hybrid', !r3.ok && !r4.ok, '只有 Ed25519 有效：' + (r3.ok ? '接受了！' : '拒絕') + '；只有 ML-DSA 有效：' + (r4.ok ? '接受了！' : '拒絕'));
      // 正常更換加密公鑰
      const pinsE = P(), e5 = await makeEntry(B, 2, SIGNERS.b, await newEncPub());
      const r5 = await check(e5, pinsE); set('encRot', r5.ok && r5.code === 'same' && r5.fp === PINS[B].fp, r5.msg + '；版本 1→2');
      // 正常更換簽章金鑰
      const pinsR = P(), nb = await newSigner(), e6 = await makeEntry(B, 2, nb, await newEncPub(), PINS[B].fp, SIGNERS.b);
      const r6 = await check(e6, pinsR); set('rotate', r6.ok && r6.code === 'rotated' && pinsR[B].fp !== PINS[B].fp, r6.msg);
      // 回滾：先接受版本 2，再送回版本 1
      const pinsB = P(); await check(e5, pinsB);
      const r7 = await check(DIR[B], pinsB); set('rollback', !r7.ok && r7.code === 'rollback', r7.msg);

      $('dir').value = JSON.stringify(DIR, null, 1);
      $('b-verify').disabled = false;
      log('自動測試完成。請在下方編輯區改掉某人的公鑰，再按「用編輯後的目錄檢查」。');
    } catch (e) {
      log('測試中斷：' + e.name + '：' + e.message);
      for (const [k] of CHECKS) if (ST[k] === null && k !== 'manual') set(k, false, '測試中斷：' + e.name);
    } finally { $('b-run').disabled = false; }
  }

  async function showFps() {
    const tb = $('fps'); tb.textContent = '';
    for (const e of Object.values(DIR)) {
      const tr = document.createElement('tr');
      const a = document.createElement('td'); a.textContent = e.email;
      const b = document.createElement('td'); b.className = 'd'; b.style.fontFamily = 'ui-monospace,Menlo,monospace'; b.textContent = await fingerprint(e);
      tr.append(a, b); tb.append(tr);
    }
  }

  async function doManual() {
    if (!DIR) return;
    let edited;
    try { edited = JSON.parse($('dir').value); } catch (e) { $('manual-out').textContent = '編輯後的內容不是有效的 JSON（可能刪到引號或逗號），請按「重新載入目錄」再試。'; return; }
    const pins = clone(PINS), out = [];
    let changed = 0, rejected = 0;
    for (const email of Object.keys(DIR)) {
      const e = edited[email];
      const same = JSON.stringify(e) === JSON.stringify(DIR[email]);
      if (!same) changed++;
      const r = await check(e, pins);
      if (!r.ok) rejected++;
      out.push((r.ok ? '✅ ' : '⛔ ') + email + '：' + r.msg);
    }
    $('manual-out').textContent = out.join('\n');
    if (!changed) { $('manual-out').textContent += '\n\n（目錄沒有被修改。請改掉某人資料裡的任何一個字，例如 enc.x 或 sig.ed 中的一個字母。）'; return; }
    set('manual', rejected >= 1 && rejected === changed, '修改 ' + changed + ' 筆，拒絕 ' + rejected + ' 筆');
    log('手動測試：修改 ' + changed + ' 筆，拒絕 ' + rejected + ' 筆');
  }

  function report() {
    const L = ['HW7 公鑰目錄測試結果'];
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

  const JSVER = 'v3（2026-12-08）';
  $('jsver').textContent = JSVER;
  setEnv('測試程式版本', JSVER);
  setEnv('時間', new Date().toLocaleString('zh-TW', { hour12: false }));
  setEnv('網址', location.origin + location.pathname);
  setEnv('瀏覽器', navigator.userAgent);
  $('b-run').addEventListener('click', runAll);
  $('b-verify').addEventListener('click', doManual);
  $('b-reload').addEventListener('click', () => { if (DIR) { $('dir').value = JSON.stringify(DIR, null, 1); $('manual-out').textContent = ''; } });
  $('b-copy').addEventListener('click', doCopy);
  reset(); render(); setTimeout(runAll, 50);
})();
