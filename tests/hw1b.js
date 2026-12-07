/* HW1b：釐清 D14——同一把 Google passkey，直接使用得到 ff11…，經 iPhone 掃碼得到 48ef…。
 * 在「直接使用」的情況下模擬兩種假說，看哪一種會得到 48ef：
 *   Ⓐ 對照：與 HW1 相同的 salt（應得 ff11…）
 *   Ⓑ 假說一：掃碼路徑多做了一次 WebAuthn 規定的 salt 雜湊。
 *      網頁先自己算 salt' = SHA-256("WebAuthn PRF" ‖ 0x00 ‖ salt) 再交給瀏覽器，
 *      瀏覽器會再雜湊一次 → 驗證器收到的就是「雜湊兩次」的值。結果若等於 48ef，假說一成立。
 *   Ⓒ 假說二：掃碼路徑用了「沒有使用者驗證」那一份 CredRandom。
 *      以 userVerification:'discouraged' 呼叫；若驗證器真的沒做 UV（旗標 UV=0）且結果等於 48ef，假說二成立。
 * 指紋計算方式與 HW1 相同：SHA-256(PRF 輸出) 的前 16 個十六進位字元。
 */
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const enc = new TextEncoder();
  const SALT1_TXT = 'eu-island/hw1/prf-salt-1';   // 與 HW1 相同
  const SALT2_TXT = 'eu-island/hw1/prf-salt-2';
  const KNOWN = {
    'ff11f0fa29987f71': 'Google passkey 直接使用（HW1）',
    '48efa9ca8c79b4cd': 'Google passkey 經 iPhone 掃碼（HW1）',
    'a5e0a24d6e6e0e72': 'iCloud passkey（HW1）',
  };
  const QR = '48efa9ca8c79b4cd', DIRECT = 'ff11f0fa29987f71';

  const b64u = buf => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const hex = buf => [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
  const sha = async data => new Uint8Array(await crypto.subtle.digest('SHA-256', data));
  const fp = async buf => hex(await sha(buf)).slice(0, 16);
  const rnd = n => crypto.getRandomValues(new Uint8Array(n));
  const now = () => new Date().toLocaleTimeString('zh-TW', { hour12: false });
  const cat = (...a) => { const n = a.reduce((s, x) => s + x.length, 0), o = new Uint8Array(n); let p = 0; for (const x of a) { o.set(x, p); p += x.length; } return o; };
  // WebAuthn PRF 規定瀏覽器對 salt 做的處理
  const prfHash = async salt => sha(cat(enc.encode('WebAuthn PRF'), new Uint8Array([0]), salt));

  function log(msg) { const el = $('log'); el.textContent += '[' + now() + '] ' + msg + '\n'; el.scrollTop = el.scrollHeight; }

  const ENV = {};
  function setEnv(k, v) { ENV[k] = v; const dl = $('env'); dl.textContent = ''; for (const [a, b] of Object.entries(ENV)) { const dt = document.createElement('dt'); dt.textContent = a; const dd = document.createElement('dd'); dd.textContent = b; dl.append(dt, dd); } }

  const MODES = {
    a: { label: 'Ⓐ 對照：一般 salt', uv: 'required', pre: false },
    b: { label: 'Ⓑ 假說一：salt 先多雜湊一次', uv: 'required', pre: true },
    c: { label: 'Ⓒ 假說二：不要求使用者驗證', uv: 'discouraged', pre: false },
  };
  const RES = {};   // mode → { fp, id, uv, att }

  function render() {
    const tb = $('rows'); tb.textContent = '';
    for (const [m, M] of Object.entries(MODES)) {
      const r = RES[m], tr = document.createElement('tr');
      const td1 = document.createElement('td'); td1.className = 's';
      const td2 = document.createElement('td'); td2.textContent = M.label;
      const td3 = document.createElement('td'); td3.className = 'd';
      if (!r) { td1.textContent = '⏳'; td3.textContent = '尚未測試'; }
      else if (r.err) { td1.textContent = '⚠️'; td3.textContent = r.err; }
      else {
        td1.textContent = r.fp === QR ? '🎯' : r.fp === DIRECT ? '＝' : '•';
        td3.textContent = r.fp + (KNOWN[r.fp] ? '（' + KNOWN[r.fp] + '）' : '（新的值）') + '；passkey ' + r.id.slice(0, 8) + '…；UV=' + (r.uv ? '1' : '0') + '；' + (r.att || '');
      }
      tr.append(td1, td2, td3); tb.append(tr);
    }
    verdict();
  }

  function verdict() {
    const v = $('verdict'), a = RES.a, b = RES.b, c = RES.c;
    const ok = r => r && !r.err;
    let t = '⏳ 請依序按 Ⓐ、Ⓑ、Ⓒ', cls = 'card verdict';
    if (ok(a) && a.fp !== DIRECT) {
      t = '⚠️ Ⓐ 不是 ff11…：可能選到了 iCloud 那把，或正在用掃碼。請直接使用並選 Google 的 hw1-test';
    } else if (ok(a) && [b, c].some(r => ok(r) && r.id !== a.id)) {
      t = '⚠️ Ⓐ、Ⓑ、Ⓒ 選到的 passkey 不是同一把，請都選 Google 的 hw1-test';
    } else if (ok(b) && b.fp === QR) {
      t = '✅ 假說一成立：掃碼路徑把 salt 多雜湊了一次（結果可預測，可向 Google 回報）'; cls = 'card verdict ok';
    } else if (ok(c) && c.fp === QR && !c.uv) {
      t = '✅ 假說二成立：掃碼路徑用了「沒有使用者驗證」那一份秘密'; cls = 'card verdict ok';
    } else if (ok(a) && ok(b) && ok(c)) {
      if (c.uv && c.fp === DIRECT) t = 'ℹ️ 假說一不成立；假說二無法判定（Ⓒ 仍做了使用者驗證，UV=1，所以用的還是同一份秘密）';
      else t = 'ℹ️ 兩個假說都不成立：差異來自其他原因（例如掃碼時用的 salt 處理方式不同於這兩種），D14 的處理方式不變';
    }
    v.className = cls; v.textContent = t;
  }

  async function run(m) {
    const M = MODES[m];
    document.querySelectorAll('button.pri').forEach(b => b.disabled = true);
    try {
      let s1 = await sha(enc.encode(SALT1_TXT)), s2 = await sha(enc.encode(SALT2_TXT));
      if (M.pre) { s1 = await prfHash(s1); s2 = await prfHash(s2); }
      log(M.label + '：請選 Google 密碼管理工具的 hw1-test 並完成驗證…');
      const a = await navigator.credentials.get({ publicKey: {
        challenge: rnd(32), allowCredentials: [], userVerification: M.uv, timeout: 120000,
        extensions: { prf: { eval: { first: s1, second: s2 } } },
      } });
      const ext = a.getClientExtensionResults ? a.getClientExtensionResults() : {};
      const r = ext.prf && ext.prf.results;
      const f = new Uint8Array(a.response.authenticatorData)[32];
      if (!r || !r.first) { RES[m] = { err: '驗證成功但沒有 PRF 輸出' }; log(M.label + '：沒有 PRF 輸出'); return; }
      RES[m] = { fp: await fp(r.first), id: b64u(a.rawId), uv: !!(f & 0x04), att: a.authenticatorAttachment || '' };
      log(M.label + '：指紋 ' + RES[m].fp + '，UV=' + (RES[m].uv ? 1 : 0));
    } catch (e) {
      if (e.name === 'NotAllowedError') log(M.label + '：驗證沒有完成（取消或逾時），可再按一次');
      else { RES[m] = { err: e.name + '：' + e.message }; log(M.label + '：' + e.name + '：' + e.message); }
    } finally {
      document.querySelectorAll('button.pri').forEach(b => b.disabled = false); render();
    }
  }

  function report() {
    const L = ['HW1b PRF 差異原因檢測結果'];
    for (const [k, v] of Object.entries(ENV)) L.push(k + '：' + v);
    L.push('');
    for (const [m, M] of Object.entries(MODES)) {
      const r = RES[m];
      L.push(M.label + '：' + (!r ? '未測' : r.err ? r.err : r.fp + (KNOWN[r.fp] ? '（' + KNOWN[r.fp] + '）' : '（新的值）') + '；passkey ' + r.id.slice(0, 16) + '…；UV=' + (r.uv ? 1 : 0) + '；' + r.att));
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
  setEnv('瀏覽器', navigator.userAgent);
  if (!window.isSecureContext || !window.PublicKeyCredential) log('這個環境不支援 WebAuthn（需要 HTTPS）。');
  $('b-a').addEventListener('click', () => run('a'));
  $('b-b').addEventListener('click', () => run('b'));
  $('b-c').addEventListener('click', () => run('c'));
  $('b-copy').addEventListener('click', doCopy);
  render();
})();
