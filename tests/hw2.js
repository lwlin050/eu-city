/* HW2：AES-256-GCM 加密與解密（security-decisions.md D 節）
 * 通過條件：解密結果相符；改動密文 1 bit → 解密失敗。
 * 另外檢查：標準測試向量（McGrew & Viega, GCM 規格 Test Case 13、14）、改動驗證標籤／IV／金鑰／AAD 都會失敗、
 * 同一段明文每次加密結果不同（隨機 IV）。最後一項（不可匯出的金鑰）是 HW3 的預習，僅供參考。
 */
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const enc = new TextEncoder(), dec = new TextDecoder();
  const S = crypto.subtle;
  const hex = buf => [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
  const rnd = n => crypto.getRandomValues(new Uint8Array(n));
  const now = () => new Date().toLocaleTimeString('zh-TW', { hour12: false });
  function log(msg) { const el = $('log'); el.textContent += '[' + now() + '] ' + msg + '\n'; el.scrollTop = el.scrollHeight; }

  const CHECKS = [
    ['env', '瀏覽器提供 Web Crypto（安全環境）', true],
    ['kat13', '標準測試向量 13（空明文）驗證標籤相符', true],
    ['kat14', '標準測試向量 14（16 位元組）密文與標籤相符', true],
    ['round', '加密「hello」後能解回「hello」', true],
    ['flipct', '密文改動 1 bit → 解密被拒絕', true],
    ['fliptag', '驗證標籤改動 1 bit → 解密被拒絕', true],
    ['iv', '用錯誤的 IV 解密 → 被拒絕', true],
    ['key', '用錯誤的金鑰解密 → 被拒絕', true],
    ['aad', '附加資料（AAD）不符 → 被拒絕', true],
    ['fresh', '同一段明文兩次加密的結果不同（每次隨機 IV）', true],
    ['noexp', '設為不可匯出的金鑰無法被匯出（HW3 預習）', false],
  ];
  const ST = {}, DETAIL = {};
  function reset() { CHECKS.forEach(([k]) => { ST[k] = null; DETAIL[k] = ''; }); }
  function set(k, s, d) { ST[k] = s; DETAIL[k] = d || ''; render(); }

  function render() {
    const tb = $('checks'); tb.textContent = '';
    for (const [k, label, req] of CHECKS) {
      const s = ST[k], tr = document.createElement('tr');
      const td1 = document.createElement('td'); td1.className = 's'; td1.textContent = s === true ? '✅' : s === false ? (req ? '❌' : '⚠️') : '⏳';
      const td2 = document.createElement('td'); td2.textContent = label + (req ? '' : '（參考）');
      const td3 = document.createElement('td'); td3.className = 'd'; td3.textContent = DETAIL[k];
      tr.append(td1, td2, td3); tb.append(tr);
    }
    const req = CHECKS.filter(c => c[2]).map(c => c[0]), v = $('verdict');
    if (req.some(k => ST[k] === false)) { v.className = 'card verdict bad'; v.textContent = '❌ AES-256-GCM 測試未通過'; }
    else if (req.every(k => ST[k] === true)) { v.className = 'card verdict ok'; v.textContent = '✅ 這個瀏覽器的 AES-256-GCM 正確可用'; }
    else { v.className = 'card verdict'; v.textContent = '⏳ 測試中…'; }
  }

  const ENV = {};
  function setEnv(k, v) { ENV[k] = v; const dl = $('env'); dl.textContent = ''; for (const [a, b] of Object.entries(ENV)) { const dt = document.createElement('dt'); dt.textContent = a; const dd = document.createElement('dd'); dd.textContent = b; dl.append(dt, dd); } }

  const imp = (raw, extractable) => S.importKey('raw', raw, 'AES-GCM', extractable, ['encrypt', 'decrypt']);
  const gcmEnc = (k, iv, pt, aad) => S.encrypt(aad ? { name: 'AES-GCM', iv, additionalData: aad } : { name: 'AES-GCM', iv }, k, pt);
  const gcmDec = (k, iv, ct, aad) => S.decrypt(aad ? { name: 'AES-GCM', iv, additionalData: aad } : { name: 'AES-GCM', iv }, k, ct);
  // 預期失敗的解密：被拒絕（OperationError）才算通過
  async function mustFail(k, label, fn) {
    try { await fn(); set(k, false, '竟然解密成功！'); log(label + '：❌ 沒有被拒絕'); }
    catch (e) { set(k, true, '被拒絕（' + e.name + '）'); }
  }
  const flip = (buf, i) => { const b = new Uint8Array(buf).slice(); b[i] ^= 0x01; return b; };

  async function runAll() {
    reset(); render(); $('b-run').disabled = true;
    try {
      if (!window.isSecureContext || !window.crypto || !crypto.subtle) { set('env', false, '需要 HTTPS 或 localhost'); return; }
      set('env', true, '');

      // 標準測試向量（GCM 規格附錄 B，256 位元金鑰全 0、IV 全 0）
      const k0 = await imp(new Uint8Array(32), false), iv0 = new Uint8Array(12);
      const t13 = hex(await gcmEnc(k0, iv0, new Uint8Array(0)));
      set('kat13', t13 === '530f8afbc74536b9a963b4f1c4cb738b', t13);
      const t14 = hex(await gcmEnc(k0, iv0, new Uint8Array(16)));
      set('kat14', t14 === 'cea7403d4d606b6e074ec5d3baf39d18' + 'd0d1c8a799996bf0265b98b5d48ab919', t14.slice(0, 32) + '｜' + t14.slice(32));

      // 隨機金鑰（不可匯出）加密 hello
      const k = await S.generateKey({ name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
      const iv = rnd(12), aad = enc.encode('eu-island/hw2/aad');
      const ct = await gcmEnc(k, iv, enc.encode('hello'), aad);
      const pt = dec.decode(await gcmDec(k, iv, ct, aad));
      set('round', pt === 'hello', '解密結果「' + pt + '」；密文＋標籤 ' + new Uint8Array(ct).length + ' 位元組（5＋16）');

      await mustFail('flipct', '改動密文', () => gcmDec(k, iv, flip(ct, 0), aad));
      await mustFail('fliptag', '改動標籤', () => gcmDec(k, iv, flip(ct, new Uint8Array(ct).length - 1), aad));
      await mustFail('iv', '錯誤 IV', () => gcmDec(k, flip(iv, 0), ct, aad));
      const k2 = await S.generateKey({ name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
      await mustFail('key', '錯誤金鑰', () => gcmDec(k2, iv, ct, aad));
      await mustFail('aad', 'AAD 不符', () => gcmDec(k, iv, ct, enc.encode('eu-island/hw2/other')));

      const c1 = hex(await gcmEnc(k, rnd(12), enc.encode('hello'))), c2 = hex(await gcmEnc(k, rnd(12), enc.encode('hello')));
      set('fresh', c1 !== c2, c1 !== c2 ? '兩次結果不同' : '兩次結果相同！');

      try { await S.exportKey('raw', k); set('noexp', false, '竟然可以匯出'); }
      catch (e) { set('noexp', true, '匯出被拒絕（' + e.name + '）'); }
      log('測試完成：' + $('verdict').textContent);
    } catch (e) {
      log('測試中斷：' + e.name + '：' + e.message);
      for (const [k] of CHECKS) if (ST[k] === null) set(k, false, '測試中斷：' + e.name);
    } finally { $('b-run').disabled = false; }
  }

  function report() {
    const L = ['HW2 AES-256-GCM 測試結果'];
    for (const [k, v] of Object.entries(ENV)) L.push(k + '：' + v);
    L.push('');
    for (const [k, label, req] of CHECKS) {
      const s = ST[k];
      L.push('[' + (s === true ? 'OK' : s === false ? (req ? 'FAIL' : 'WARN') : '未測') + '] ' + label + (DETAIL[k] ? '：' + DETAIL[k] : ''));
    }
    L.push('', '總結：' + $('verdict').textContent);
    return L.join('\n');
  }
  async function doCopy() {
    const t = report(), m = $('copy-msg').firstElementChild;
    try { await navigator.clipboard.writeText(t); m.textContent = '已複製，可直接貼給 Claude。'; }
    catch (e) { log('無法自動複製，請手動選取下方文字：\n' + t); m.textContent = '無法自動複製，結果已附在最下方紀錄中。'; }
  }

  const JSVER = 'v1（2026-12-07）';
  $('jsver').textContent = JSVER;
  setEnv('測試程式版本', JSVER);
  setEnv('時間', new Date().toLocaleString('zh-TW', { hour12: false }));
  setEnv('網址', location.origin + location.pathname);
  setEnv('瀏覽器', navigator.userAgent);
  $('b-run').addEventListener('click', runAll);
  $('b-copy').addEventListener('click', doCopy);
  reset(); render(); runAll();
})();
