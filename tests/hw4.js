/* HW4：經 GAS 把密文存進雲端硬碟再取回（security-decisions.md D 節）
 * 通過條件：雲端硬碟上的檔案搜尋不到明文；網路紀錄中也找不到明文；取回後能解密。
 * 流程：讀取 HW3 在這個瀏覽器留下的解鎖槽 → 上傳到雲端硬碟 → 從雲端硬碟取回解鎖槽並用 passkey 解鎖
 *      → 在瀏覽器加密一段含「標記字串」的訊息 → 上傳 → 取回、解密 → 竄改測試。
 * 簡化：HW4 直接用帳號金鑰加密訊息；正式設計中每則評論有自己的 FK，再包給各收件者（HW5、HW8）。
 * 解鎖邏輯與 HW3 相同（KEK 推導、AAD 必須一致），否則 HW3 建立的槽解不開。
 */
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const S = crypto.subtle, enc = new TextEncoder(), dec = new TextDecoder();
  const LS_CFG = 'hw4_cfg_v1', LS_HW3 = 'hw3_state_v1', LS_RES = 'hw4_res_v1';
  const b64u = buf => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  // 上傳給 GAS 用：保留 = 補位（GAS 的 base64DecodeWebSafe 對沒有補位的字串不一定接受）
  const b64uPad = buf => { const t = b64u(buf); return t + '='.repeat((4 - t.length % 4) % 4); };
  const unb64u = s => { s = s.replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '='; return Uint8Array.from(atob(s), c => c.charCodeAt(0)); };
  const hex = buf => [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
  const rnd = n => crypto.getRandomValues(new Uint8Array(n));
  const cat = (...a) => { const o = new Uint8Array(a.reduce((s, x) => s + x.length, 0)); let p = 0; for (const x of a) { o.set(x, p); p += x.length; } return o; };
  const now = () => new Date().toLocaleTimeString('zh-TW', { hour12: false });
  function log(m) { const el = $('log'); el.textContent += '[' + now() + '] ' + m + '\n'; el.scrollTop = el.scrollHeight; }
  function msg(t, kind) { const el = $('msg'); el.textContent = t; el.className = 'card ' + (kind || ''); }
  const loadJ = k => { try { return JSON.parse(localStorage.getItem(k)) || null; } catch (e) { return null; } };
  const saveJ = (k, o) => { try { localStorage.setItem(k, JSON.stringify(o)); } catch (e) {} };

  // ---------- 檢查項目 ----------
  const CHECKS = [
    ['cfg', '連線到測試用 GAS 成功', true],
    ['auth', '帶錯誤 token 的請求被拒絕', true],
    ['upSlots', '解鎖槽上傳到雲端硬碟（槽本身只含密文）', true],
    ['unlockSrv', '從雲端硬碟取回解鎖槽，用 passkey 解鎖成功', true],
    ['upMsg', '訊息在瀏覽器加密後上傳', true],
    ['getMsg', '從雲端硬碟取回後解密，與原文相同', true],
    ['raw', '雲端硬碟上的檔案內容（位元組）找不到明文', true],
    ['net', '所有送出與收到的網路內容都找不到明文', true],
    ['tamper', '雲端硬碟上的密文被改 1 bit → 解密失敗；還原後又能解密', true],
    ['drive', '在雲端硬碟網頁搜尋標記字串找不到（手動確認）', true],
  ];
  const ST = {}, DT = {};
  function initChecks() { const p = loadJ(LS_RES) || {}; CHECKS.forEach(([k]) => { ST[k] = p[k] ? p[k][0] : null; DT[k] = p[k] ? p[k][1] : ''; }); }
  function set(k, s, d) { ST[k] = s; DT[k] = d || ''; const p = loadJ(LS_RES) || {}; p[k] = [s, DT[k]]; saveJ(LS_RES, p); render(); }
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
    if (CHECKS.some(([k]) => ST[k] === false)) { v.className = 'card verdict bad'; v.textContent = '❌ HW4 未通過'; }
    else if (CHECKS.every(([k]) => ST[k] === true)) { v.className = 'card verdict ok'; v.textContent = '✅ 雲端硬碟與網路上只有密文，取回後能解密'; }
    else { v.className = 'card verdict'; v.textContent = '⏳ 測試進行中（' + CHECKS.filter(([k]) => ST[k] === true).length + '／' + CHECKS.length + '）'; }
    $('state').textContent = SESS ? '🔓 已解鎖；帳號金鑰編號 ' + SESS.kid : '🔒 未解鎖';
    $('marker').textContent = MARK || '（按 ③ 時產生）';
  }

  // ---------- GAS ----------
  const NET = [];   // 所有送出／收到的網路內容（原文字串），用來檢查是否含明文
  let CFG = loadJ(LS_CFG) || { url: '', token: '' };
  async function api(body, tokenOverride) {
    if (!/^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(CFG.url)) throw new Error('GAS 網址格式不對（應為 https://script.google.com/macros/s/…/exec）');
    const payload = JSON.stringify(Object.assign({ token: tokenOverride !== undefined ? tokenOverride : CFG.token }, body));
    NET.push(payload);
    const r = await fetch(CFG.url, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: payload, redirect: 'follow', credentials: 'omit', cache: 'no-store' });
    const t = await r.text(); NET.push(t);
    let j; try { j = JSON.parse(t); } catch (e) { throw new Error('GAS 回應不是 JSON（HTTP ' + r.status + '）'); }
    return j;
  }

  async function doCfg() {
    CFG = { url: $('gas-url').value.trim(), token: $('gas-tok').value.trim() };
    saveJ(LS_CFG, CFG); busy(true);
    try {
      const p = await api({ act: 'ping' });
      if (!p.ok) { set('cfg', false, '回應錯誤：' + p.err); msg('連線失敗：' + p.err + (p.err === 'auth' ? '（token 不對）' : ''), 'bad'); return; }
      set('cfg', true, p.ver);
      const w = await api({ act: 'ping' }, 'wrong-' + hex(rnd(8)));
      set('auth', !w.ok && w.err === 'auth', w.ok ? '竟然通過了！' : '被拒絕（' + w.err + '）');
      msg('已連線到測試用 GAS。下一步：按 ①。', 'ok'); log('GAS：' + p.ver);
    } catch (e) { set('cfg', false, e.message); msg('連線失敗：' + e.message, 'bad'); log('連線失敗：' + e.message); }
    finally { busy(false); }
  }

  // ---------- ① 上傳解鎖槽 ----------
  async function doUpSlots() {
    const st = loadJ(LS_HW3);
    if (!st || !st.slots || !st.slots.some(s => s.type === 'passkey')) { msg('這個瀏覽器沒有 HW3 的解鎖槽。請先到 hw3.html 完成 ①（建立）與 ②（加入 passkey）。', 'bad'); return; }
    busy(true);
    try {
      const pub = { v: st.v, salt: st.salt, canary: st.canary, kid: st.kid, slots: st.slots.map(s => ({ type: s.type, credId: s.credId, path: s.path, label: s.label, iv: s.iv, w: s.w })) };
      const r = await api({ act: 'put', name: 'slots', data: b64uPad(enc.encode(JSON.stringify(pub))) });
      if (!r.ok) { set('upSlots', false, r.err); msg('上傳失敗：' + r.err, 'bad'); return; }
      set('upSlots', true, pub.slots.length + ' 個槽，' + r.bytes + ' 位元組；帳號金鑰編號 ' + pub.kid);
      msg('解鎖槽已上傳。下一步：按 ②，從雲端硬碟取回並用 passkey 解鎖。', 'ok'); log('上傳解鎖槽 ' + r.bytes + ' 位元組');
    } catch (e) { set('upSlots', false, e.message); msg(e.message, 'bad'); } finally { busy(false); }
  }

  // ---------- ② 取回解鎖槽並解鎖（與 HW3 相同的推導） ----------
  let SESS = null;
  const aadOf = sl => enc.encode('eu-island/hw3/slot/v1|' + sl.type + '|' + (sl.credId || '') + '|' + (sl.path || ''));
  const kekInfo = sl => sl.type === 'recovery' ? 'eu-island/hw3/kek/recovery/v1' : 'eu-island/hw3/kek/passkey/v1|' + sl.credId;
  async function kekFrom(ikm, salt, info) {
    const base = await S.importKey('raw', ikm, 'HKDF', false, ['deriveKey']);
    return S.deriveKey({ name: 'HKDF', hash: 'SHA-256', salt, info: enc.encode(info) }, base, { name: 'AES-GCM', length: 256 }, false, ['wrapKey', 'unwrapKey']);
  }
  async function doUnlock() {
    busy(true);
    try {
      const r = await api({ act: 'get', name: 'slots' });
      if (!r.ok) { set('unlockSrv', false, '取回失敗：' + r.err); msg('取回解鎖槽失敗：' + r.err + '（請先按 ①）', 'bad'); return; }
      const st = JSON.parse(dec.decode(unb64u(r.data)));
      log('從雲端硬碟取回 ' + st.slots.length + ' 個解鎖槽；請選 passkey…');
      const salt = unb64u(st.salt);
      const a = await navigator.credentials.get({ publicKey: { challenge: rnd(32), allowCredentials: [], userVerification: 'required', timeout: 120000, extensions: { prf: { eval: { first: salt } } } } });
      const out = ((a.getClientExtensionResults().prf || {}).results || {}).first;
      const uv = !!(new Uint8Array(a.response.authenticatorData)[32] & 0x04), credId = b64u(a.rawId);
      if (!uv) { msg('這次沒有經過使用者驗證，拒絕解鎖。', 'bad'); return; }
      if (!out) { msg('這把 passkey 沒有回傳 PRF 值。', 'bad'); return; }
      const cands = st.slots.filter(s => s.type === 'passkey' && s.credId === credId);
      if (!cands.length) { new Uint8Array(out).fill(0); msg('這把 passkey 尚未加入（請到 HW3 加入，或改選另一把）。', ''); return; }
      for (const sl of cands) {
        try {
          const kek = await kekFrom(out, salt, kekInfo(sl));
          const acct = await S.unwrapKey('raw', unb64u(sl.w), kek, { name: 'AES-GCM', iv: unb64u(sl.iv), additionalData: aadOf(sl) }, { name: 'AES-GCM' }, false, ['encrypt', 'decrypt']);
          const p = await S.decrypt({ name: 'AES-GCM', iv: unb64u(st.canary.iv), additionalData: enc.encode('canary') }, acct, unb64u(st.canary.ct));
          if (dec.decode(p) !== 'eu-island hw3 canary') throw new Error('canary');
          new Uint8Array(out).fill(0);
          SESS = { acct, kid: st.kid };
          set('unlockSrv', true, 'passkey ' + sl.label + '（' + (sl.path === 'qr' ? '掃碼' : '直接') + '路徑）；帳號金鑰編號 ' + st.kid);
          msg('🔓 已用雲端硬碟上的解鎖槽解鎖。下一步：按 ③。', 'ok'); log('解鎖成功：passkey ' + sl.label + '，' + sl.path);
          return;
        } catch (e) { /* 試下一個槽 */ }
      }
      new Uint8Array(out).fill(0);
      set('unlockSrv', false, '這把 passkey 的槽都解不開'); msg('這把 passkey 的槽都解不開。', 'bad');
    } catch (e) { onErr('解鎖', e); } finally { busy(false); render(); }
  }

  // ---------- ③ 加密並上傳訊息 ----------
  let MARK = (loadJ(LS_RES) || {})._mark || '', PLAIN = '';
  const MSG_NAME = 'msg1', MSG_AAD = enc.encode('eu-island/hw4/msg/v1|' + MSG_NAME);
  async function doUpMsg() {
    if (!SESS) { msg('請先按 ② 解鎖。', 'bad'); return; }
    busy(true);
    try {
      MARK = 'HW4MARK' + hex(rnd(5)).toUpperCase();
      PLAIN = '布拉格查理大橋日落很美 ' + MARK + ' 這是端對端加密測試訊息。';
      const p = loadJ(LS_RES) || {}; p._mark = MARK; saveJ(LS_RES, p);
      $('plain').textContent = PLAIN;
      const iv = rnd(12), ct = new Uint8Array(await S.encrypt({ name: 'AES-GCM', iv, additionalData: MSG_AAD }, SESS.acct, enc.encode(PLAIN)));
      const r = await api({ act: 'put', name: MSG_NAME, data: b64uPad(cat(iv, ct)) });
      if (!r.ok) { set('upMsg', false, r.err); msg('上傳失敗：' + r.err, 'bad'); return; }
      set('upMsg', true, '明文 ' + enc.encode(PLAIN).length + ' 位元組 → 上傳 ' + r.bytes + ' 位元組（IV 12＋密文＋標籤 16）');
      msg('已上傳。下一步：按 ④ 取回並解密。', 'ok'); log('上傳訊息 ' + r.bytes + ' 位元組，標記 ' + MARK);
      render();
    } catch (e) { set('upMsg', false, e.message); msg(e.message, 'bad'); } finally { busy(false); }
  }

  async function fetchMsg() {
    const r = await api({ act: 'get', name: MSG_NAME });
    if (!r.ok) throw new Error('取回失敗：' + r.err);
    const b = unb64u(r.data);
    return { b, iv: b.slice(0, 12), ct: b.slice(12) };
  }
  const contains = (hay, needle) => { outer: for (let i = 0; i + needle.length <= hay.length; i++) { for (let j = 0; j < needle.length; j++) if (hay[i + j] !== needle[j]) continue outer; return true; } return false; };

  // ---------- ④ 取回並解密 ----------
  async function doGetMsg() {
    if (!SESS) { msg('請先按 ② 解鎖。', 'bad'); return; }
    if (!MARK) { msg('請先按 ③。', 'bad'); return; }
    busy(true);
    try {
      const m = await fetchMsg();
      set('raw', !contains(m.b, enc.encode(MARK)), contains(m.b, enc.encode(MARK)) ? '檔案中找到明文標記！' : m.b.length + ' 位元組中找不到標記 ' + MARK);
      const p = dec.decode(await S.decrypt({ name: 'AES-GCM', iv: m.iv, additionalData: MSG_AAD }, SESS.acct, m.ct));
      $('plain2').textContent = p;
      const same = PLAIN ? p === PLAIN : p.includes(MARK);
      set('getMsg', same, same ? '解密結果與原文相同' : '解密結果不同');
      checkNet();
      msg(same ? '取回並解密成功。下一步：按 ⑤ 竄改測試。' : '解密結果與原文不同。', same ? 'ok' : 'bad');
      log('取回並解密：' + (same ? '相同' : '不同'));
    } catch (e) { set('getMsg', false, e.name + '：' + e.message); msg('解密失敗：' + e.message, 'bad'); } finally { busy(false); }
  }
  function checkNet() {
    const words = [MARK, '查理大橋', PLAIN].filter(Boolean);
    const hit = NET.find(t => words.some(w => t.includes(w)));
    set('net', !hit, hit ? '網路內容中出現明文！' : '本頁 ' + NET.length + ' 筆請求／回應中都找不到明文');
  }

  // ---------- ⑤ 竄改測試 ----------
  async function doTamper() {
    if (!SESS || !MARK) { msg('請先完成 ②、③、④。', 'bad'); return; }
    busy(true);
    try {
      const f = await api({ act: 'flip', name: MSG_NAME });
      if (!f.ok) throw new Error('竄改失敗：' + f.err);
      let rejected = false;
      try { const m = await fetchMsg(); await S.decrypt({ name: 'AES-GCM', iv: m.iv, additionalData: MSG_AAD }, SESS.acct, m.ct); }
      catch (e) { rejected = true; }
      const back = await api({ act: 'flip', name: MSG_NAME });
      let restored = false;
      if (back.ok) { try { const m = await fetchMsg(); restored = dec.decode(await S.decrypt({ name: 'AES-GCM', iv: m.iv, additionalData: MSG_AAD }, SESS.acct, m.ct)).includes(MARK); } catch (e) {} }
      set('tamper', rejected && restored, (rejected ? '改動第 ' + f.index + ' 位元組後解密被拒絕' : '改動後竟然能解密！') + '；' + (restored ? '還原後可解密' : '還原後仍無法解密'));
      checkNet();
      msg(rejected && restored ? '竄改測試通過。最後一步：到雲端硬碟搜尋標記字串。' : '竄改測試未通過。', rejected && restored ? 'ok' : 'bad');
      log('竄改測試：' + (rejected ? '被拒絕' : '未被拒絕') + '，還原：' + (restored ? '成功' : '失敗'));
    } catch (e) { set('tamper', false, e.message); msg(e.message, 'bad'); } finally { busy(false); }
  }

  function onErr(what, e) {
    if (e.name === 'NotAllowedError') { msg('這次驗證沒有完成（取消或逾時），可以再按一次。', ''); log(what + '：取消或逾時'); }
    else { msg(what + '失敗：' + e.message, 'bad'); log(what + '失敗：' + e.name + '：' + e.message); }
  }
  function busy(b) { document.querySelectorAll('button[data-busy]').forEach(x => x.disabled = b); }

  function report() {
    const L = ['HW4 GAS 密文來回測試結果', '測試程式版本：' + JSVER, '時間：' + new Date().toLocaleString('zh-TW', { hour12: false }), '網址：' + location.origin + location.pathname, '瀏覽器：' + navigator.userAgent, '標記字串：' + (MARK || '（未產生）'), ''];
    for (const [k, label] of CHECKS) { const s = ST[k]; L.push('[' + (s === true ? 'OK' : s === false ? 'FAIL' : '未測') + '] ' + label + (DT[k] ? '：' + DT[k] : '')); }
    L.push('', '總結：' + $('verdict').textContent);
    return L.join('\n');
  }
  async function doCopy() {
    const t = report(), m = $('copy-msg').firstElementChild;
    try { await navigator.clipboard.writeText(t); m.textContent = '已複製，可直接貼給 Claude。'; }
    catch (e) { log('無法自動複製，請手動選取下方文字：\n' + t); m.textContent = '無法自動複製，結果已附在最下方紀錄中。'; }
  }
  function doReset() { if (!confirm('清除這頁的設定與測試結果？（雲端硬碟上的檔案不會刪除；HW3 的解鎖槽不受影響）')) return; localStorage.removeItem(LS_RES); localStorage.removeItem(LS_CFG); CFG = { url: '', token: '' }; MARK = ''; PLAIN = ''; SESS = null; $('gas-url').value = ''; $('gas-tok').value = ''; initChecks(); render(); msg('已清除。', ''); }

  const JSVER = 'v1（2026-12-08）';
  $('jsver').textContent = JSVER;
  $('gas-url').value = CFG.url || ''; $('gas-tok').value = CFG.token || '';
  $('b-cfg').addEventListener('click', doCfg);
  $('b-1').addEventListener('click', doUpSlots);
  $('b-2').addEventListener('click', doUnlock);
  $('b-3').addEventListener('click', doUpMsg);
  $('b-4').addEventListener('click', doGetMsg);
  $('b-5').addEventListener('click', doTamper);
  $('b-dok').addEventListener('click', () => { if (MARK) set('drive', true, '使用者確認：搜尋 ' + MARK + ' 沒有結果'); else msg('請先按 ③ 產生標記字串。', 'bad'); });
  $('b-dbad').addEventListener('click', () => { if (MARK) set('drive', false, '使用者回報：搜尋 ' + MARK + ' 找到檔案'); });
  $('b-copy').addEventListener('click', doCopy);
  $('b-reset').addEventListener('click', doReset);
  initChecks(); render();
  if (!loadJ(LS_HW3)) msg('提醒：這個瀏覽器沒有 HW3 的解鎖槽。請在做過 HW3 的同一個瀏覽器（Mac Chrome）上開這頁。', 'bad');
})();
