/* HW3：解鎖槽（security-decisions.md D13、D14、D16）
 * 隨機產生一把測試用「帳號金鑰」（AES-256-GCM），用多個解鎖槽各包一份：
 *   ・passkey 槽：每把 passkey 建兩個槽——直接路徑（PRF(salt)）與掃碼路徑（PRF(SHA-256("WebAuthn PRF"‖0x00‖salt))，HW1b 結論 1）
 *   ・復原槽：紙本復原金鑰（160 位元亂數，Crockford Base32，8 組 × 4 字）
 * 任何一個槽解得開，就得到同一把帳號金鑰（用「驗證密文」canary 確認）。解開後的帳號金鑰是不可匯出的 CryptoKey。
 * 「伺服器」以 localStorage 模擬，只存 salt、canary 與各槽的包裝結果，不存任何明文金鑰或 PRF 值。
 *
 * 金鑰推導：KEK = HKDF-SHA256(ikm＝PRF 輸出或復原金鑰, salt＝帳號 salt, info＝用途‖credId) → AES-256-GCM（wrapKey／unwrapKey，不可匯出）
 * 包裝：AES-GCM wrapKey，AAD＝"eu-island/hw3/slot/v1|類型|credId|路徑"，防止把槽搬到別的 credential 或別的類型下使用。
 */
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const S = crypto.subtle, enc = new TextEncoder(), dec = new TextDecoder();
  const LS = 'hw3_state_v1';
  const b64u = buf => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const unb64u = s => { s = s.replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '='; return Uint8Array.from(atob(s), c => c.charCodeAt(0)); };
  const hex = buf => [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
  const sha = async d => new Uint8Array(await S.digest('SHA-256', d));
  const rnd = n => crypto.getRandomValues(new Uint8Array(n));
  const cat = (...a) => { const o = new Uint8Array(a.reduce((s, x) => s + x.length, 0)); let p = 0; for (const x of a) { o.set(x, p); p += x.length; } return o; };
  const now = () => new Date().toLocaleTimeString('zh-TW', { hour12: false });
  const prfHash = async salt => sha(cat(enc.encode('WebAuthn PRF'), new Uint8Array([0]), salt));
  function log(m) { const el = $('log'); el.textContent += '[' + now() + '] ' + m + '\n'; el.scrollTop = el.scrollHeight; }
  function msg(t, kind) { const el = $('msg'); el.textContent = t; el.className = 'card ' + (kind || ''); }

  // ---------- 「伺服器」 ----------
  const load = () => { try { return JSON.parse(localStorage.getItem(LS)) || null; } catch (e) { return null; } };
  const save = o => { try { localStorage.setItem(LS, JSON.stringify(o)); } catch (e) {} };
  const aadOf = sl => enc.encode('eu-island/hw3/slot/v1|' + sl.type + '|' + (sl.credId || '') + '|' + (sl.path || ''));

  // ---------- 檢查項目 ----------
  const CHECKS = [
    ['create', '建立帳號金鑰與復原槽（確認輸入復原金鑰末兩組）', true],
    ['unknown', '選到還沒登記的 passkey → 顯示「尚未加入」，不顯示成資料損毀', true],
    ['slotA', '加入第 1 把 passkey 的槽（直接＋掃碼兩個值）', true],
    ['unlockA', '鎖定後用第 1 把 passkey 解鎖，得到同一把帳號金鑰', true],
    ['addAfter', '用某個槽解鎖後，補加另一把 passkey 的槽', true],
    ['unlockB', '鎖定後用第 2 把 passkey 解鎖，得到同一把帳號金鑰', true],
    ['unlockR', '鎖定後用紙本復原金鑰解鎖，得到同一把帳號金鑰', true],
    ['wrongR', '輸入錯誤的復原金鑰 → 被拒絕', true],
    ['noexp', '解開後的帳號金鑰無法匯出（exportKey 被拒絕）', true],
    ['uv', '解鎖時驗證器回報已做使用者驗證（UV=1）', true],
    ['qr', '用手機掃碼解鎖成功（命中掃碼路徑的槽）', false],
  ];
  const ST = {}, DT = {};
  function initChecks() { const p = (load() || {}).checks || {}; CHECKS.forEach(([k]) => { ST[k] = p[k] ? p[k][0] : null; DT[k] = p[k] ? p[k][1] : ''; }); }
  function set(k, s, d) {
    ST[k] = s; DT[k] = d || ''; render();
    const st = load(); if (st) { st.checks = st.checks || {}; st.checks[k] = [s, DT[k]]; save(st); }
  }
  function render() {
    const tb = $('checks'); tb.textContent = '';
    for (const [k, label, req] of CHECKS) {
      const s = ST[k], tr = document.createElement('tr');
      const a = document.createElement('td'); a.className = 's'; a.textContent = s === true ? '✅' : s === false ? (req ? '❌' : '⚠️') : '⏳';
      const b = document.createElement('td'); b.textContent = label + (req ? '' : '（參考）');
      const c = document.createElement('td'); c.className = 'd'; c.textContent = DT[k];
      tr.append(a, b, c); tb.append(tr);
    }
    const req = CHECKS.filter(c => c[2]).map(c => c[0]), v = $('verdict');
    if (req.some(k => ST[k] === false)) { v.className = 'card verdict bad'; v.textContent = '❌ 解鎖槽測試未通過'; }
    else if (req.every(k => ST[k] === true)) { v.className = 'card verdict ok'; v.textContent = '✅ 解鎖槽可用：每個槽都解得開同一把帳號金鑰'; }
    else { v.className = 'card verdict'; v.textContent = '⏳ 測試進行中（' + req.filter(k => ST[k] === true).length + '／' + req.length + '）'; }
    renderSlots(); renderState();
  }
  function renderSlots() {
    const st = load(), tb = $('slots'); tb.textContent = '';
    if (!st) { const tr = document.createElement('tr'); const td = document.createElement('td'); td.textContent = '尚未建立測試帳號'; tr.append(td); tb.append(tr); return; }
    for (const sl of st.slots) {
      const tr = document.createElement('tr');
      const a = document.createElement('td'); a.textContent = sl.type === 'recovery' ? '紙本復原金鑰' : 'passkey ' + sl.label;
      const b = document.createElement('td'); b.className = 'd'; b.textContent = sl.type === 'recovery' ? '' : (sl.path === 'qr' ? '掃碼路徑' : '直接路徑') + '；' + sl.credId.slice(0, 8) + '…';
      const c = document.createElement('td'); c.className = 'd'; c.textContent = sl.at;
      tr.append(a, b, c); tb.append(tr);
    }
  }
  function renderState() {
    $('state').textContent = SESS ? '🔓 已解鎖（' + SESS.from + '）；帳號金鑰編號 ' + SESS.kid : '🔒 已鎖定';
    $('b-add').disabled = !SESS; $('b-lock').disabled = !SESS;
  }

  // ---------- 金鑰 ----------
  let SESS = null;   // { acct: 不可匯出 CryptoKey, kek, slot, from, kid }
  async function kekFrom(ikm, salt, info) {
    const base = await S.importKey('raw', ikm, 'HKDF', false, ['deriveKey']);
    return S.deriveKey({ name: 'HKDF', hash: 'SHA-256', salt, info: enc.encode(info) }, base, { name: 'AES-GCM', length: 256 }, false, ['wrapKey', 'unwrapKey']);
  }
  const kekInfo = sl => sl.type === 'recovery' ? 'eu-island/hw3/kek/recovery/v1' : 'eu-island/hw3/kek/passkey/v1|' + sl.credId;
  async function wrap(acctExtractable, kek, sl) {
    const iv = rnd(12);
    const w = await S.wrapKey('raw', acctExtractable, kek, { name: 'AES-GCM', iv, additionalData: aadOf(sl) });
    return Object.assign(sl, { iv: b64u(iv), w: b64u(w), at: new Date().toLocaleString('zh-TW', { hour12: false }) });
  }
  const unwrap = (sl, kek, extractable) => S.unwrapKey('raw', unb64u(sl.w), kek, { name: 'AES-GCM', iv: unb64u(sl.iv), additionalData: aadOf(sl) }, { name: 'AES-GCM' }, extractable, ['encrypt', 'decrypt']);
  async function canaryOk(st, k) {
    try { const p = await S.decrypt({ name: 'AES-GCM', iv: unb64u(st.canary.iv), additionalData: enc.encode('canary') }, k, unb64u(st.canary.ct)); return dec.decode(p) === 'eu-island hw3 canary'; }
    catch (e) { return false; }
  }
  async function startSession(st, sl, kek, from) {
    const acct = await unwrap(sl, kek, false);
    if (!await canaryOk(st, acct)) throw new Error('帳號金鑰不符（驗證密文解不開）');
    SESS = { acct, kek, slot: sl, from, kid: st.kid };
    try { await S.exportKey('raw', acct); set('noexp', false, '竟然可以匯出'); }
    catch (e) { set('noexp', true, '匯出被拒絕（' + e.name + '）'); }
    renderState();
  }
  // 補加槽：用目前解鎖的槽暫時解出可匯出的副本，包好新槽後立即丟棄
  async function addSlot(newKek, sl) {
    const st = load(); let tmp = await unwrap(SESS.slot, SESS.kek, true);
    await wrap(tmp, newKek, sl); tmp = null;
    st.slots.push(sl); save(st); return sl;
  }

  // ---------- 復原金鑰（Crockford Base32） ----------
  const B32 = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';
  function toB32(bytes) { let bits = 0, val = 0, out = ''; for (const b of bytes) { val = (val << 8) | b; bits += 8; while (bits >= 5) { out += B32[(val >>> (bits - 5)) & 31]; bits -= 5; } } if (bits) out += B32[(val << (5 - bits)) & 31]; return out; }
  function fromB32(s) {
    s = s.toUpperCase().replace(/[^0-9A-Z]/g, '').replace(/O/g, '0').replace(/[IL]/g, '1');
    let bits = 0, val = 0; const out = [];
    for (const ch of s) { const i = B32.indexOf(ch); if (i < 0) return null; val = (val << 5) | i; bits += 5; if (bits >= 8) { out.push((val >>> (bits - 8)) & 255); bits -= 8; } }
    return new Uint8Array(out);
  }
  const groups = s => s.match(/.{1,4}/g).join('-');

  // ---------- ① 建立 ----------
  let PENDING = null;
  async function doCreate() {
    if (load() && !confirm('已經有測試帳號，要清除後重新建立嗎？')) return;
    localStorage.removeItem(LS); SESS = null; initChecks();
    const rk = rnd(20), code = groups(toB32(rk));
    PENDING = { rk, code };
    $('rk-show').textContent = code; $('rk-box').hidden = false; $('rk-confirm').value = ''; $('rk-confirm').focus();
    msg('請把上面的紙本復原金鑰抄下來，然後在下方輸入最後兩組（共 8 個字）確認。', '');
    render();
  }
  async function doConfirm() {
    if (!PENDING) return;
    const want = PENDING.code.split('-').slice(-2).join(''), got = $('rk-confirm').value.toUpperCase().replace(/[^0-9A-Z]/g, '');
    if (got !== want) { msg('輸入的內容和復原金鑰最後兩組不符，請再確認。', 'bad'); return; }
    const salt = rnd(32);
    const acct = await S.generateKey({ name: 'AES-GCM', length: 256 }, true, ['encrypt', 'decrypt']);
    const civ = rnd(12), cct = await S.encrypt({ name: 'AES-GCM', iv: civ, additionalData: enc.encode('canary') }, acct, enc.encode('eu-island hw3 canary'));
    const st = { v: 1, salt: b64u(salt), canary: { iv: b64u(civ), ct: b64u(cct) }, kid: hex(await sha(cct)).slice(0, 8), slots: [], checks: {} };
    const sl = { type: 'recovery' }, kek = await kekFrom(PENDING.rk, salt, kekInfo(sl));
    await wrap(acct, kek, sl); st.slots.push(sl); save(st);
    PENDING.rk.fill(0); PENDING = null; $('rk-box').hidden = true; $('rk-show').textContent = '';
    await startSession(st, sl, kek, '剛建立');
    set('create', true, '帳號金鑰編號 ' + st.kid + '；復原槽已建立');
    msg('已建立。下一步：按 ③ 選一把 passkey，確認會顯示「尚未加入」。', 'ok');
    log('建立測試帳號，帳號金鑰編號 ' + st.kid);
  }

  // ---------- passkey ----------
  async function passkeyGet(st, both) {
    const salt = unb64u(st.salt);
    const ev = both ? { first: salt, second: await prfHash(salt) } : { first: salt };
    const a = await navigator.credentials.get({ publicKey: { challenge: rnd(32), allowCredentials: [], userVerification: 'required', timeout: 120000, extensions: { prf: { eval: ev } } } });
    const r = (a.getClientExtensionResults().prf || {}).results;
    const uv = !!(new Uint8Array(a.response.authenticatorData)[32] & 0x04);
    return { credId: b64u(a.rawId), r, uv, att: a.authenticatorAttachment || '' };
  }
  const label = (st, credId) => { const ids = [...new Set(st.slots.filter(s => s.type === 'passkey').map(s => s.credId))]; const i = ids.indexOf(credId); return i < 0 ? null : (i === 0 ? 'A' : i === 1 ? 'B' : String.fromCharCode(65 + i)); };
  const wipe = r => { try { if (r) { if (r.first) new Uint8Array(r.first).fill(0); if (r.second) new Uint8Array(r.second).fill(0); } } catch (e) {} };

  async function doAdd() {   // ② 加入 passkey 槽
    const st = load(); if (!st || !SESS) return;
    busy(true);
    try {
      log('② 請選要加入的 passkey…');
      const g = await passkeyGet(st, true);
      if (!g.uv) { set('uv', false, '驗證器回報沒有做使用者驗證'); msg('這次沒有經過使用者驗證，拒絕加入。', 'bad'); return; }
      set('uv', true, '');
      if (!g.r || !g.r.first || !g.r.second) { msg('這把 passkey 沒有回傳兩個 PRF 值，無法加入。', 'bad'); return; }
      if (st.slots.some(s => s.credId === g.credId)) { msg('這把 passkey（' + label(st, g.credId) + '）已經加入過了。請改選另一把。', ''); return; }
      const salt = unb64u(st.salt), n = new Set(st.slots.filter(s => s.type === 'passkey').map(s => s.credId)).size;
      const L = n === 0 ? 'A' : n === 1 ? 'B' : String.fromCharCode(65 + n);
      for (const [path, out] of [['direct', g.r.first], ['qr', g.r.second]]) {
        const sl = { type: 'passkey', credId: g.credId, path, label: L };
        await addSlot(await kekFrom(out, salt, kekInfo(sl)), sl);
      }
      wipe(g.r);
      if (L === 'A') set('slotA', true, 'passkey A＝' + g.credId.slice(0, 8) + '…；2 個槽');
      if (SESS.from !== '剛建立') set('addAfter', true, '在「' + SESS.from + '」解鎖後加入 passkey ' + L);
      msg('已加入 passkey ' + L + '（直接、掃碼各一個槽）。', 'ok');
      log('加入 passkey ' + L + '：' + g.credId.slice(0, 16) + '…（解鎖方式：' + SESS.from + '）');
      render();
    } catch (e) { onErr('加入', e); } finally { busy(false); }
  }

  async function doUnlockPk() {   // ③ 用 passkey 解鎖
    const st = load(); if (!st) { msg('請先按 ① 建立測試帳號。', 'bad'); return; }
    busy(true);
    try {
      log('③ 請選要用來解鎖的 passkey…');
      const g = await passkeyGet(st, false);
      if (!g.uv) { set('uv', false, '驗證器回報沒有做使用者驗證'); msg('這次沒有經過使用者驗證，拒絕解鎖。', 'bad'); return; }
      set('uv', true, '');
      const cands = st.slots.filter(s => s.type === 'passkey' && s.credId === g.credId);
      if (!g.r || !g.r.first) { msg('這把 passkey 沒有回傳 PRF 值，無法用來解鎖。', 'bad'); return; }
      if (!cands.length) {
        wipe(g.r);
        msg('這個登入方式尚未加入。請改用其他方式解鎖後，再按 ② 新增。', '');
        if (ST.unknown !== true) set('unknown', true, '選到 ' + g.credId.slice(0, 8) + '…，正確顯示「尚未加入」');
        log('選到尚未加入的 passkey ' + g.credId.slice(0, 16) + '…');
        return;
      }
      const salt = unb64u(st.salt);
      for (const sl of cands) {
        const kek = await kekFrom(g.r.first, salt, kekInfo(sl));
        try {
          SESS = null;
          await startSession(st, sl, kek, 'passkey ' + sl.label + (sl.path === 'qr' ? '（掃碼）' : ''));
          wipe(g.r);
          const k = sl.label === 'A' ? 'unlockA' : sl.label === 'B' ? 'unlockB' : null;
          if (k) set(k, true, (sl.path === 'qr' ? '掃碼路徑' : '直接路徑') + '；帳號金鑰編號 ' + st.kid + '；' + g.att);
          if (sl.path === 'qr') set('qr', true, 'passkey ' + sl.label + ' 經掃碼解鎖');
          msg('🔓 已用 passkey ' + sl.label + ' 解鎖（' + (sl.path === 'qr' ? '掃碼路徑' : '直接路徑') + '）。', 'ok');
          log('解鎖成功：passkey ' + sl.label + '，' + sl.path);
          return;
        } catch (e) { /* 這個槽不符，試下一個 */ }
      }
      wipe(g.r);
      msg('這把 passkey 已加入，但這次的登入方式（路徑）還沒有對應的槽。請改用其他方式解鎖後再新增。', '');
      log('passkey ' + cands[0].label + ' 的槽都解不開（可能是新的登入路徑）');
    } catch (e) { onErr('解鎖', e); } finally { busy(false); render(); }
  }

  // ---------- ④ 復原金鑰 ----------
  async function doUnlockR() {
    const st = load(); if (!st) { msg('請先按 ① 建立測試帳號。', 'bad'); return; }
    const raw = fromB32($('rk-input').value), sl = st.slots.find(s => s.type === 'recovery');
    if (!raw || raw.length !== 20) {
      msg('復原金鑰格式不對（應為 8 組、每組 4 個字）。', 'bad');
      if ($('rk-input').value.trim()) set('wrongR', true, '格式錯誤，被拒絕');
      return;
    }
    try {
      const kek = await kekFrom(raw, unb64u(st.salt), kekInfo(sl)); raw.fill(0);
      SESS = null; await startSession(st, sl, kek, '紙本復原金鑰');
      set('unlockR', true, '帳號金鑰編號 ' + st.kid);
      msg('🔓 已用紙本復原金鑰解鎖。', 'ok'); log('復原金鑰解鎖成功');
    } catch (e) {
      set('wrongR', true, '被拒絕（' + e.name + '）');
      msg('復原金鑰不正確，無法解鎖。', 'bad'); log('復原金鑰錯誤：' + e.name);
    } finally { $('rk-input').value = ''; render(); }
  }

  function doLock() { SESS = null; msg('🔒 已鎖定：記憶體中的帳號金鑰已清除。', ''); log('鎖定'); render(); }
  function doReset() { if (!confirm('清除這頁所有測試資料（帳號金鑰、所有槽、測試結果）？passkey 本身不會被刪除。')) return; localStorage.removeItem(LS); SESS = null; PENDING = null; $('rk-box').hidden = true; initChecks(); msg('已清除測試資料。', ''); log('清除'); render(); }
  function onErr(what, e) {
    if (e.name === 'NotAllowedError') { msg('這次驗證沒有完成（取消或逾時），可以再按一次。', ''); log(what + '：取消或逾時'); }
    else { msg(what + '失敗：' + e.name + '：' + e.message, 'bad'); log(what + '失敗：' + e.name + '：' + e.message); }
  }
  function busy(b) { document.querySelectorAll('button[data-busy]').forEach(x => x.disabled = b); if (!b) renderState(); }

  function report() {
    const st = load(), L = ['HW3 解鎖槽測試結果', '測試程式版本：' + JSVER, '時間：' + new Date().toLocaleString('zh-TW', { hour12: false }), '網址：' + location.origin + location.pathname, '瀏覽器：' + navigator.userAgent];
    if (st) { L.push('帳號金鑰編號：' + st.kid); L.push('解鎖槽：' + st.slots.map(s => s.type === 'recovery' ? '復原' : 'passkey ' + s.label + '/' + (s.path === 'qr' ? '掃碼' : '直接') + '(' + s.credId.slice(0, 8) + '…)').join('、')); }
    L.push('');
    for (const [k, label, req] of CHECKS) { const s = ST[k]; L.push('[' + (s === true ? 'OK' : s === false ? (req ? 'FAIL' : 'WARN') : '未測') + '] ' + label + (DT[k] ? '：' + DT[k] : '')); }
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
  $('b-create').addEventListener('click', doCreate);
  $('b-confirm').addEventListener('click', doConfirm);
  $('b-add').addEventListener('click', doAdd);
  $('b-unlock').addEventListener('click', doUnlockPk);
  $('b-rk').addEventListener('click', doUnlockR);
  $('b-lock').addEventListener('click', doLock);
  $('b-copy').addEventListener('click', doCopy);
  $('b-reset').addEventListener('click', doReset);
  if (!window.isSecureContext || !window.PublicKeyCredential) msg('這個環境不支援 WebAuthn（需要 HTTPS）。', 'bad');
  initChecks(); render();
})();
