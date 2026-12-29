/* HW1：passkey PRF 實機測試（獨立頁面，不依賴主程式，不連網）
 * 通過條件（security-decisions.md D12）：
 *   建立 passkey 後取得 PRF 輸出；同一個 passkey 兩次取得的值相同；不同 salt 的值不同。
 * 注意：同步型 passkey（iCloud 鑰匙圈、Google 密碼管理工具）在同帳號的每台裝置上是「同一把」，
 *       PRF 值會相同；只有不同的 passkey 才會得到不同的值。
 */
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const enc = new TextEncoder();
  const LS_KEY = 'hw1_state_v1';            // 只存 credential id 與 PRF 輸出的雜湊前 8 碼，不存 PRF 輸出本身
  const SALT1_TXT = 'eu-island/hw1/prf-salt-1';
  const SALT2_TXT = 'eu-island/hw1/prf-salt-2';

  // ---------- 小工具 ----------
  const b64u = buf => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const unb64u = s => { s = s.replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '='; return Uint8Array.from(atob(s), c => c.charCodeAt(0)); };
  const hex = buf => [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
  const sha = async data => new Uint8Array(await crypto.subtle.digest('SHA-256', data));
  const fp = async buf => hex(await sha(buf)).slice(0, 16);   // 指紋：SHA-256 前 16 個十六進位字元
  const rnd = n => crypto.getRandomValues(new Uint8Array(n));
  const same = (a, b) => { a = new Uint8Array(a); b = new Uint8Array(b); if (a.length !== b.length) return false; let d = 0; for (let i = 0; i < a.length; i++) d |= a[i] ^ b[i]; return d === 0; };
  const load = () => { try { return JSON.parse(localStorage.getItem(LS_KEY)) || {}; } catch (e) { return {}; } };
  const save = o => { try { localStorage.setItem(LS_KEY, JSON.stringify(o)); } catch (e) {} };
  const now = () => new Date().toLocaleTimeString('zh-TW', { hour12: false });

  const fpList = st => Object.entries(st.fps || {}).map(([id, v]) => id.slice(0, 8) + '… → ' + v.fp).join('；');

  function log(msg) {
    const el = $('log');
    el.textContent += '[' + now() + '] ' + msg + '\n';
    el.scrollTop = el.scrollHeight;
  }

  // ---------- 檢查項目 ----------
  // s: null 未測、true 通過、false 失敗、'info' 僅供參考、'na' 不適用
  const CHECKS = [
    ['secure', '安全環境（HTTPS）', true],
    ['webauthn', '瀏覽器支援 WebAuthn', true],
    ['platform', '有內建驗證器（指紋、臉部、Windows Hello）', false],
    ['cap', '瀏覽器宣告支援 PRF', false],
    ['create', '建立 passkey 成功', true],
    ['enabled', '建立時 PRF 已啟用', true],
    ['output', '取得 PRF 輸出（32 位元組）', true],
    ['stable', '同一個 passkey 兩次輸出相同', true],
    ['distinct', '不同 salt 的輸出不同', true],
    ['reload', '與上次測試（重新整理前）的輸出相同', false],
    ['usable', 'PRF 輸出可衍生 AES-GCM 金鑰並加解密', true],
  ];
  const ST = {}, DETAIL = {};
  CHECKS.forEach(([k]) => { ST[k] = null; DETAIL[k] = ''; });

  function set(k, s, d) { ST[k] = s; if (d !== undefined) DETAIL[k] = d; render(); }

  function render() {
    const tb = $('checks');
    tb.textContent = '';
    for (const [k, label, required] of CHECKS) {
      const tr = document.createElement('tr');
      const s = ST[k];
      const icon = s === true ? '✅' : s === false ? (required ? '❌' : '⚠️') : s === 'info' ? 'ℹ️' : s === 'na' ? '—' : '⏳';
      const td1 = document.createElement('td'); td1.className = 's'; td1.textContent = icon;
      const td2 = document.createElement('td'); td2.textContent = label + (required ? '' : '（參考）');
      const td3 = document.createElement('td'); td3.className = 'd'; td3.textContent = DETAIL[k] || '';
      tr.append(td1, td2, td3); tb.append(tr);
    }
    // 總結：必要項目全部通過才算 ✅
    const req = CHECKS.filter(c => c[2]).map(c => c[0]);
    const v = $('verdict');
    if (req.some(k => ST[k] === false)) {
      v.className = 'card verdict bad';
      v.textContent = '❌ 這台裝置的 passkey PRF 不可用 → 改用 Argon2id 密碼備案（D11）';
    } else if (req.every(k => ST[k] === true || ST[k] === 'na')) {
      v.className = 'card verdict ok';
      v.textContent = '✅ 這台裝置可以使用 passkey PRF';
    } else {
      v.className = 'card verdict';
      v.textContent = '⏳ 測試尚未完成';
    }
    $('b-get').disabled = ST.webauthn === false;
  }

  const ENV = {};
  function setEnv(k, v) { ENV[k] = v; renderEnv(); }
  function renderEnv() {
    const dl = $('env'); dl.textContent = '';
    for (const [k, v] of Object.entries(ENV)) {
      const dt = document.createElement('dt'); dt.textContent = k;
      const dd = document.createElement('dd'); dd.textContent = v;
      dl.append(dt, dd);
    }
  }

  // 解析 authenticatorData 旗標：UV(0x04)、BE(0x08 可備份)、BS(0x10 已同步)
  function flags(authData) {
    const f = new Uint8Array(authData)[32];
    return { uv: !!(f & 0x04), be: !!(f & 0x08), bs: !!(f & 0x10) };
  }
  function flagText(fl) {
    if (!fl) return '未知';
    if (fl.bs) return '同步型 passkey（會同步到同帳號的其他裝置，那些裝置的 PRF 值會相同）';
    if (fl.be) return '可同步但目前未同步';
    return '綁定這台裝置（不會同步）';
  }

  async function salts() { return { first: await sha(enc.encode(SALT1_TXT)), second: await sha(enc.encode(SALT2_TXT)) }; }

  // ---------- 環境檢查（載入時自動執行） ----------
  async function envCheck() {
    setEnv('時間', new Date().toLocaleString('zh-TW', { hour12: false }));
    setEnv('網址', location.origin + location.pathname);
    setEnv('瀏覽器', navigator.userAgent);
    set('secure', window.isSecureContext, window.isSecureContext ? '' : '必須用 https:// 開啟');
    const has = !!(window.PublicKeyCredential && navigator.credentials && navigator.credentials.create);
    set('webauthn', has, has ? '' : '這個瀏覽器不支援 passkey');
    if (!has) { ['create', 'enabled', 'output', 'stable', 'distinct', 'usable'].forEach(k => set(k, false, '瀏覽器不支援')); return; }
    try {
      const p = await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable();
      set('platform', p ? true : false, p ? '' : '沒有內建驗證器，可改用實體安全金鑰或手機');
    } catch (e) { set('platform', 'info', '無法判斷'); }
    if (typeof PublicKeyCredential.getClientCapabilities === 'function') {
      try {
        const c = await PublicKeyCredential.getClientCapabilities();
        const v = c['extension:prf'];
        set('cap', v === true ? true : v === false ? false : 'info', v === undefined ? '瀏覽器沒有回報（不代表不支援）' : String(v));
      } catch (e) { set('cap', 'info', '查詢失敗：' + e.name); }
    } else set('cap', 'info', '瀏覽器不提供能力查詢（不代表不支援）');
    const st = load();
    if (st.cred) {
      setEnv('已建立的測試 passkey', st.cred.slice(0, 16) + '…（' + (st.created || '') + '）');
      if (st.created === '其他裝置建立（同步）') {
        set('create', 'na', '沒有在這台裝置建立，使用清單中既有的 passkey');
        set('enabled', 'na', '不適用（不是在這台裝置建立）');
      } else {
        set('create', true, '先前已建立');
        if (st.enabled !== undefined) set('enabled', st.enabled, st.enabled ? '先前建立時已確認' : '先前建立時未啟用');
      }
      if (st.fl) setEnv('passkey 類型', flagText(st.fl));
    }
    if (st.fp) setEnv('上次 PRF 指紋', st.fp + '（' + (st.fpAt || '') + '）');
    if (st.fps && Object.keys(st.fps).length > 1) setEnv('各 passkey 的 PRF 指紋', fpList(st));
  }

  // ---------- ① 建立 passkey ----------
  async function doCreate() {
    $('b-create').disabled = true;
    try {
      const s = await salts();
      const base = {
        rp: { name: 'EU Island HW1' },
        user: { id: rnd(16), name: 'hw1-test', displayName: 'EU Island HW1 測試' },
        challenge: rnd(32),
        pubKeyCredParams: [{ type: 'public-key', alg: -8 }, { type: 'public-key', alg: -7 }, { type: 'public-key', alg: -257 }],
        authenticatorSelection: { residentKey: 'required', requireResidentKey: true, userVerification: 'required' },
        timeout: 120000,
        attestation: 'none',
      };
      log('建立 passkey（附 PRF 擴充）…');
      let cred;
      try {
        cred = await navigator.credentials.create({ publicKey: Object.assign({}, base, { extensions: { prf: { eval: { first: s.first } } } }) });
      } catch (e) {
        if (e.name === 'NotSupportedError' || e.name === 'TypeError') {
          log('建立時帶 PRF 參數失敗（' + e.name + '），改用不帶參數的 PRF 再試一次');
          cred = await navigator.credentials.create({ publicKey: Object.assign({}, base, { user: Object.assign({}, base.user, { id: rnd(16) }), extensions: { prf: {} } }) });
        } else throw e;
      }
      const ext = cred.getClientExtensionResults ? cred.getClientExtensionResults() : {};
      const prf = ext.prf || {};
      const enabled = prf.enabled === true || !!(prf.results && prf.results.first);
      const fl = cred.response.getAuthenticatorData ? flags(cred.response.getAuthenticatorData()) : null;
      const tr = cred.response.getTransports ? cred.response.getTransports().join(', ') : '未知';
      const st = { cred: b64u(cred.rawId), created: new Date().toLocaleString('zh-TW', { hour12: false }), enabled, fl };
      save(st);
      set('create', true, '驗證器：' + (cred.authenticatorAttachment || '未回報') + '；傳輸方式：' + (tr || '未知'));
      set('enabled', enabled, enabled ? (prf.results && prf.results.first ? '建立時就取得 PRF 值（支援 PRF-on-create）' : '') : '驗證器沒有回報 PRF 已啟用');
      setEnv('已建立的測試 passkey', st.cred.slice(0, 16) + '…（' + st.created + '）');
      setEnv('passkey 類型', flagText(fl));
      ['output', 'stable', 'distinct', 'reload', 'usable'].forEach(k => set(k, null, ''));
      log('建立完成。PRF ' + (enabled ? '已啟用' : '未啟用') + '。接著按 ②。');
    } catch (e) {
      if (e.name === 'NotAllowedError') set('create', null, '已取消或逾時');
      else set('create', false, e.name + '：' + e.message);
      log('建立失敗：' + e.name + '：' + e.message + (e.name === 'NotAllowedError' ? '（可能是按了取消或逾時）' : ''));
    } finally { $('b-create').disabled = false; render(); }
  }

  // ---------- ② 取得 PRF（兩次） ----------
  async function getOnce(st, s, n) {
    log('第 ' + n + ' 次驗證，請依提示使用指紋、臉部或 PIN…');
    const a = await navigator.credentials.get({
      publicKey: {
        challenge: rnd(32),
        allowCredentials: [],   // v5：不限定 passkey，讓使用者從清單任選（iCloud、Google 等），結果依 credential id 分開記錄
        userVerification: 'required',
        timeout: 120000,
        extensions: { prf: { eval: { first: s.first, second: s.second } } },
      },
    });
    const ext = a.getClientExtensionResults ? a.getClientExtensionResults() : {};
    const r = ext.prf && ext.prf.results;
    return { r, att: a.authenticatorAttachment, fl: flags(a.response.authenticatorData), id: b64u(a.rawId) };
  }

  // 每按一次 ② 只呼叫一次 credentials.get：Safari 規定每次呼叫都要有新的使用者點擊（否則 NotAllowedError：The document is not focused）
  let lastOut = null, lastId = null, nGet = 0;
  async function doGet() {
    const st = load();
    log('請從系統清單選擇要測試的「hw1-test」passkey（iCloud、Google 密碼管理工具等皆可）；清單是空的就先按 ①。');
    $('b-get').disabled = true;
    try {
      const s = await salts();
      const g = await getOnce(st, s, ++nGet);
      if (!st.cred) {
        st.cred = g.id; st.created = '其他裝置建立（同步）'; save(st);
        setEnv('已建立的測試 passkey', st.cred.slice(0, 16) + '…（從清單選取，非本機建立）');
        set('create', 'na', '沒有在這台裝置建立，使用清單中既有的 passkey');
        set('enabled', 'na', '不適用（不是在這台裝置建立）');
      }
      if (!g.r || !g.r.first) {
        set('output', false, '驗證成功但沒有 PRF 輸出' + (g.att === 'cross-platform' ? '（跨裝置／外部金鑰流程）' : ''));
        ['stable', 'distinct', 'usable'].forEach(k => set(k, false, '沒有 PRF 輸出'));
        set('reload', 'na', '');
        log('沒有 PRF 輸出：這台裝置或這個流程不支援 PRF。');
        return;
      }
      const o1 = g.r.first, o1b = g.r.second;
      const len = new Uint8Array(o1).byteLength;
      set('output', len === 32, len + ' 位元組；驗證方式：' + (g.att || '未回報'));
      setEnv('passkey 類型', flagText(g.fl));
      if (o1b) set('distinct', !same(o1, o1b), same(o1, o1b) ? 'salt 1 與 salt 2 輸出相同，PRF 可能無效' : '');
      else set('distinct', false, '沒有回傳第二個 salt 的輸出');

      // 穩定性：和這次開啟頁面後、同一把 passkey 的上一次結果比對
      if (lastOut && lastId === g.id) {
        const ok = same(lastOut, o1);
        set('stable', ok, ok ? '第 ' + (nGet - 1) + ' 次與第 ' + nGet + ' 次完全相同' : '兩次不同！');
      } else set('stable', null, '請再按一次 ② 比對');
      lastOut = o1; lastId = g.id;

      const f = await fp(o1);
      setEnv('本次 PRF 指紋', f + '（SHA-256 前 16 碼，用來跨裝置比對；不是秘密值本身）');
      if (nGet === 1) {   // 重新整理前後的比對只在每次開頁後的第一次做
        const pv = (st.fps || {})[g.id] || (st.fpCred === g.id ? { fp: st.fp, at: st.fpAt } : null);
        if (pv) set('reload', pv.fp === f, pv.fp === f ? '與 ' + pv.at + ' 的結果相同' : '與 ' + pv.at + ' 的結果不同（' + pv.fp + '）');
        else set('reload', 'na', '第一次測試；重新整理頁面後再按 ② 即可比對');
      }
      st.fp = f; st.fpCred = g.id; st.fpAt = new Date().toLocaleString('zh-TW', { hour12: false }); st.fl = g.fl;
      st.fps = st.fps || {}; st.fps[g.id] = { fp: f, at: st.fpAt }; save(st);
      setEnv('本次使用的 passkey', g.id.slice(0, 16) + '…' + (g.id === st.cred ? '' : '（不是上面記錄的那把）'));
      setEnv('各 passkey 的 PRF 指紋', fpList(st));

      // 附加：PRF 輸出 → HKDF → AES-256-GCM，加解密 "hello"
      try {
        const ikm = await crypto.subtle.importKey('raw', o1, 'HKDF', false, ['deriveKey']);
        const k = await crypto.subtle.deriveKey({ name: 'HKDF', hash: 'SHA-256', salt: new Uint8Array(32), info: enc.encode('eu-island/hw1/aes') }, ikm, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
        const iv = rnd(12);
        const ct = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, k, enc.encode('hello'));
        const pt = new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, k, ct));
        set('usable', pt === 'hello', pt === 'hello' ? 'HKDF-SHA256 → AES-256-GCM 往返成功' : '解密結果不符');
      } catch (e) { set('usable', false, e.name + '：' + e.message); }
      log('第 ' + nGet + ' 次完成。PRF 指紋 ' + f + '。' + (ST.stable === null ? '請再按一次 ② 確認兩次相同。' : ''));
    } catch (e) {
      // 取消、逾時、視窗不在前景（NotAllowedError）不代表不支援 PRF：不覆蓋先前的結果，只記錄
      nGet = Math.max(0, nGet - 1);
      if (e.name === 'NotAllowedError') log('這次驗證沒有完成：' + e.message + '（按了取消、逾時，或視窗不在前景；可再按一次 ②）');
      else { set('output', false, e.name + '：' + e.message); log('驗證失敗：' + e.name + '：' + e.message); }
    } finally { $('b-get').disabled = false; render(); }
  }

  // ---------- 複製結果、清除 ----------
  function report() {
    const L = ['HW1 passkey PRF 測試結果'];
    for (const [k, v] of Object.entries(ENV)) L.push(k + '：' + v);
    L.push('');
    for (const [k, label, req] of CHECKS) {
      const s = ST[k];
      const icon = s === true ? 'OK' : s === false ? (req ? 'FAIL' : 'WARN') : s === 'info' ? 'INFO' : s === 'na' ? '-' : '未測';
      L.push('[' + icon + '] ' + label + (DETAIL[k] ? '：' + DETAIL[k] : ''));
    }
    L.push('', '總結：' + $('verdict').textContent);
    return L.join('\n');
  }
  async function doCopy() {
    const t = report(), m = $('copy-msg').firstElementChild;
    try { await navigator.clipboard.writeText(t); m.textContent = '已複製，可直接貼給 Claude。'; }
    catch (e) { log('無法自動複製，請手動選取下方文字：\n' + t); m.textContent = '無法自動複製，結果已附在最下方紀錄中。'; }
  }
  async function doReset() {
    const st = load();
    if (st.cred && st.created !== '其他裝置建立（同步）' && typeof PublicKeyCredential !== 'undefined' && typeof PublicKeyCredential.signalUnknownCredential === 'function') {
      try { await PublicKeyCredential.signalUnknownCredential({ rpId: location.hostname, credentialId: st.cred }); log('已通知密碼管理工具移除這把測試 passkey（是否真的移除依各平台而定）'); } catch (e) {}
    }
    try { localStorage.removeItem(LS_KEY); } catch (e) {}
    log('已清除這頁的測試紀錄。passkey 本身請到系統的密碼管理工具確認是否已刪除。');
    CHECKS.forEach(([k]) => { if (!['secure', 'webauthn', 'platform', 'cap'].includes(k)) set(k, null, ''); });
    delete ENV['已建立的測試 passkey']; delete ENV['passkey 類型']; delete ENV['上次 PRF 指紋']; delete ENV['本次 PRF 指紋']; delete ENV['本次使用的 passkey']; delete ENV['各 passkey 的 PRF 指紋']; renderEnv();
  }

  const JSVER = 'v5（2026-12-07）';
  $('jsver').textContent = JSVER;
  setEnv('測試程式版本', JSVER);
  $('b-create').addEventListener('click', doCreate);
  $('b-get').addEventListener('click', doGet);
  $('b-copy').addEventListener('click', doCopy);
  $('b-reset').addEventListener('click', doReset);
  render();
  envCheck().then(render);
})();
