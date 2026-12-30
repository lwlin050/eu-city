// trip.js — 中歐旅遊島的行程選單、每日路線、重播、花費、照片與評論、成員、匯入、備份。
// 以東京島 2026-12-09 版 app.js 為底改寫：版面、操作流程、資料格式都跟東京一樣；換成中歐四城的日期、幣別、路線與打卡。
(function () {
'use strict';
const $ = s => document.querySelector(s);
document.querySelectorAll('dialog.modal').forEach(d => Object.defineProperty(d, 'hidden', { configurable: true, get() { return !this.open; }, set(v) { if (v) { if (this.open) this.close(); } else if (!this.open) { try { this.showModal(); } catch (e) { this.setAttribute('open', ''); } const mc = this.querySelector('.mc'); if (mc) { mc.tabIndex = -1; mc.focus({ preventScroll: true }); } } } }));
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = () => Math.random().toString(36).slice(2, 10);
const ic = (n, c) => window.IC ? IC(n, c) : '';
const X_BTN = id => `<button class="xb" onclick="APP.close('${id}')" aria-label="關閉">${ic('x')}</button>`;
const TOUCH = window.matchMedia && matchMedia('(pointer: coarse)').matches;
const KEY = 'eu_trip_v1';
const KINDS = ['members', 'tracks', 'visits', 'moves', 'expenses'];
const OFF = '+01:00'; // 中歐冬令時間（CET）
// 語言：介面文字大多由 i18n.js 依字典即時翻譯；數字在句中、語序不同的句子在這裡直接依語言組句
const LG = (window.I18N && I18N.lang) || 'zh';
const L3 = (zh, en, ja) => LG === 'en' ? en : LG === 'ja' ? ja : zh;
const WIPEW = L3('清除', 'DELETE', '消去');
const pl = (n, one, many) => n + ' ' + (n === 1 ? one : many);

// ---------- 資料 ----------
// DB = { members, tracks:[{id,member,file,src,start,end,pts:[[t,lat,lng]]}], visits, moves, expenses }；照片另存在 IndexedDB（見下方 PH）
let DB = load();
function blank() { return { v: 1, members: TV.ids.map((id, i) => ({ id, name: TV.n(i), col: MEMBER_COLORS[i] })), tracks: [], visits: [], moves: [], expenses: [], removed: [] }; }
function load() {
  let d = null;
  try { d = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { }
  if (!d) d = blank();
  for (const k of KINDS) d[k] = d[k] || [];
  d.removed = d.removed || [];
  TRIPX.start = /^\d{4}-\d\d-\d\d$/.test(d.start || '') ? d.start : null;
  if (!d.members.length) d.members = blank().members;
  TV.fix(d.members, 'name');
  return d;
}
function save() {
  let msg = '';
  try { localStorage.setItem(KEY, JSON.stringify(DB)); }
  catch (e) { msg = '⚠ 瀏覽器儲存空間不足，資料沒有存起來，請先備份'; toast(msg); }
  const el = $('#savest'); if (el) el.textContent = msg;
  bkCheck();
}
// ---------- 備份提醒 ----------
const nItems = () => DB.visits.length + DB.expenses.length + DB.tracks.length + DB.moves.length;
function bkGet() { try { return JSON.parse(localStorage.getItem('eu_bk') || 'null'); } catch (e) { return null; } }
function bkSet(o) { try { localStorage.setItem('eu_bk', JSON.stringify(o)); } catch (e) { } }
function bkMark() { bkSet({ t: Date.now(), n: nItems(), rem: null }); }
function bkCheck() {
  let b = bkGet(); if (!b) { b = { t: null, n: nItems(), rem: null }; bkSet(b); return; }
  const d = nItems() - b.n; if (d < 20 || b.rem === b.n) return;
  b.rem = b.n; bkSet(b);
  setTimeout(async () => { if (await ask(L3(`${b.t ? '上次備份後' : '開始使用後'}已經新增了 ${d} 筆資料，建議現在備份一次，以免清除瀏覽器資料或換手機時遺失。`, `You've added ${d} records ${b.t ? 'since your last backup' : 'so far'}. Back up now so nothing is lost if you clear the browser or change phones.`, `${b.t ? '前回のバックアップ後' : '使い始めてから'}${d} 件のデータが増えました。ブラウザのデータ消去や機種変更で失われないよう、今バックアップしておきましょう。`), '前往備份')) openData(); }, 500);
}
const bkTxt = () => { const b = bkGet(); if (!b || !b.t) return '還沒有備份過'; const k = GPS.dayKey(b.t); return L3('上次備份：', 'Last backup: ', '前回のバックアップ：') + `${+k.slice(5, 7)}/${+k.slice(8)} ${GPS.hm(b.t)}`; };
// ---------- 匯率：各幣別換算成台幣 ----------
const fxOf = c => c === 'TWD' ? 1 : (DB.fx && +DB.fx[c] > 0) ? +DB.fx[c] : CUR[c] ? CUR[c].fx : 1;
const mem = id => DB.members.find(m => m.id === id) || { id, name: '?', col: '#888' };

// ---------- 狀態 ----------
// 路線要顯示誰：先照 id 找，找不到再用代號對回同一位（舊裝置、舊備份的 id 不同）
const fixShow = L => { const o = []; for (const id of L) { const m = DB.members.find(x => x.id === id) || TV.mem(DB.members, id); if (m && !o.includes(m.id)) o.push(m.id); } return o.length ? o : [DB.members[0].id]; };
const ST = { show: ['tva'], day: null };
try { const s = JSON.parse(localStorage.getItem('eu_ui') || '{}'); if (s.show) ST.show = s.show; } catch (e) { }
ST.show = fixShow(ST.show);
const saveUI = () => { try { localStorage.setItem('eu_ui', JSON.stringify({ show: ST.show })); } catch (e) { } };

// ---------- 照片：存在這台裝置的 IndexedDB（照片太大，不放 localStorage） ----------
const PH = {}; // visitId → [dataURL]
const phDB = new Promise(res => { try { const r = indexedDB.open('eu_trip_photos', 1); r.onupgradeneeded = () => r.result.createObjectStore('ph'); r.onsuccess = () => res(r.result); r.onerror = () => res(null); } catch (e) { res(null); } });
async function phPut(id, list) { if (list && list.length) PH[id] = list; else delete PH[id]; const db = await phDB; if (!db) return; await new Promise(r => { try { const s = db.transaction('ph', 'readwrite').objectStore('ph'); const q = list && list.length ? s.put(list, id) : s.delete(id); q.onsuccess = q.onerror = () => r(); } catch (e) { r(); } }); }
async function phLoadAll() { const db = await phDB; if (!db) return; await new Promise(r => { try { const s = db.transaction('ph').objectStore('ph'), q = s.openCursor(); q.onsuccess = () => { const c = q.result; if (c) { PH[c.key] = c.value; c.continue(); } else r(); }; q.onerror = () => r(); } catch (e) { r(); } }); }
async function shrink(f, max = 1280) {
  const url = URL.createObjectURL(f), im = new Image(); await new Promise((ok, no) => { im.onload = ok; im.onerror = no; im.src = url; });
  const k = Math.min(1, max / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(url);
  return c.toDataURL('image/jpeg', .74);
}

// ---------- 匯入 GPS ----------
async function importFiles(files, memberId) {
  const log = [];
  for (const f of files) {
    try { const res = await GPS.parseAny(f.name, await f.arrayBuffer()); for (const r of res) log.push(addParsed(r, memberId)); }
    catch (e) { log.push(`✗ ${f.name}：${e.message}`); }
  }
  save(); refresh();
  return log;
}
function lineInfo(m, seg, jump) {
  if (m.mode === 'walk' || m.mode === 'tram') return;
  let r = jump ? matchLine([], jump.a, jump.b) : null;
  if (!r) r = matchLine(jump ? seg.filter(p => p.t <= jump.a.t || p.t >= jump.b.t) : seg, jump ? jump.a : m.from, jump ? jump.b : m.to);
  if (!r) return;
  Object.assign(m, { mode: r.mode, line: r.line, lineName: r.lineName, fromSt: r.fromSt, toSt: r.toSt });
}
function addParsed(r, member) {
  const name = r.file || r.src;
  if (r.kind === 'track') {
    if (r.pts.length < 2) return `✗ ${name}` + L3('：沒有座標點', ': no coordinates', '：座標がありません');
    const start = r.pts[0].t, end = r.pts[r.pts.length - 1].t;
    if (DB.tracks.some(t => t.member === member && t.start === start && t.end === end)) return `－ ${name}` + L3('：已匯入過，略過', ': already imported, skipped', '：取り込み済みのためスキップ');
    const tid = uid();
    DB.tracks.push({ id: tid, member, file: name, src: r.src, start, end, pts: GPS.simplify(r.pts, 6).map(p => [p.t, +p.lat.toFixed(6), +p.lng.toFixed(6)]) });
    const sg = GPS.segment(r.pts);
    let nv = 0, nl = 0;
    for (const s of sg.stays) if (addVisit({ ...s, member, track: tid })) nv++;
    for (const m of sg.moves) {
      const mv = { id: uid(), member, track: tid, start: m.start, end: m.end, mode: m.mode, dist: Math.round(m.dist), from: m.from && { lat: m.from.lat, lng: m.from.lng }, to: m.to && { lat: m.to.lat, lng: m.to.lng }, gaps: m.gaps, jump: m.jump || null, src: 'gps' };
      lineInfo(mv, sg.pts.slice(m.i, m.j + 1), m.jump); if (mv.line) nl++;
      DB.moves.push(mv);
    }
    const span = `${GPS.dayKey(start).slice(5)} ${GPS.hm(start)}–${GPS.hm(end)}`;
    return `✓ ${name}` + L3(`（${r.src}）：${r.pts.length} 點，${span}，${nv} 個停留點${nl ? `，${nl} 段判斷出路線` : ''}`, ` (${r.src}): ${r.pts.length} points, ${span}, ${pl(nv, 'stop', 'stops')}${nl ? `, ${pl(nl, 'leg', 'legs')} matched to a line` : ''}`, `（${r.src}）：${r.pts.length} 地点、${span}、立ち寄り ${nv} か所${nl ? `、路線判定 ${nl} 区間` : ''}`);
  }
  let nv = 0, nm = 0;
  if (r.pts.length > 1) DB.tracks.push({ id: uid(), member, file: name, src: r.src, start: r.pts[0].t, end: r.pts[r.pts.length - 1].t, pts: r.pts.map(p => [p.t, +p.lat.toFixed(6), +p.lng.toFixed(6)]) });
  for (const v of r.visits) if (isFinite(v.start) && addVisit({ ...v, member })) nv++;
  for (const m of r.moves) {
    if (!isFinite(m.start) || DB.moves.some(x => x.member === member && x.start === m.start && x.src === 'timeline')) continue;
    const mv = { id: uid(), member, start: m.start, end: m.end, mode: m.mode || 'walk', dist: m.dist ? Math.round(m.dist) : null, from: m.from, to: m.to, src: 'timeline' };
    const seg = r.pts.filter(p => p.t >= m.start && p.t <= m.end);
    if (['train', 'subway', 'car', 'bus'].includes(mv.mode) || !mv.mode) lineInfo(mv, seg);
    DB.moves.push(mv); nm++;
  }
  return `✓ ${name} ` + L3(`（Google 時間軸）：${nv} 個地點、${nm} 段移動`, `(Google Timeline): ${pl(nv, 'place', 'places')}, ${pl(nm, 'trip', 'trips')}`, `（Google タイムライン）：${nv} 地点、移動 ${nm} 区間`);
}
function addVisit(v) {
  const dup = DB.visits.find(x => x.member === v.member && x.start < v.end && v.start < x.end && kmDist(x.lat, x.lng, v.lat, v.lng) < .15);
  if (dup) {
    if (v.src === 'timeline' && dup.src !== 'timeline') { dup.placeId = dup.placeId || v.placeId; dup.src = 'timeline'; }
    dup.start = Math.min(dup.start, v.start); dup.end = Math.max(dup.end, v.end); return false;
  }
  const sug = nearPOI(v.lat, v.lng);
  DB.visits.push({ id: uid(), member: v.member, track: v.track || null, start: v.start, end: v.end, lat: +v.lat.toFixed(6), lng: +v.lng.toFixed(6),
    placeId: v.placeId || null, name: v.name || null, sug: sug ? sug.name : null, cat: v.name ? 'other' : (sug ? sug.cat : 'unknown'), rating: 0, note: '', url: '', src: v.src || 'gps', ok: !!v.name });
  return true;
}

// ---------- 依日期整理：行程期間的每一天都列出來（還沒去的日子也能先看到住哪座城市） ----------
const xDay = x => x.t ? GPS.dayKey(x.t) : x.day;
const addDay = (k, n) => { const d = new Date(k + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
const planKey = n => TRIPX.start ? addDay(TRIPX.start, n - 1) : 'd' + String(n).padStart(2, '0'); // 行程第 n 天的代號
function setStart(v) { // 出發日只存在這台裝置；只換掉每天的列表，日期欄本身不重建（手機的日期選單才不會被關掉）
  const ok = /^\d{4}-\d\d-\d\d$/.test(v || ''); if (ok) DB.start = v; else delete DB.start; TRIPX.start = ok ? v : null;
  save(); if (ST.day) { closeDay(); ST.day = null; refresh(); } openTrip(true);
  toast(ok ? L3('已設定出發日，紀錄會自動歸到第幾天', 'Start date set. Records now fall under the right day.', '出発日を設定しました。記録は自動で何日目かに分けられます。') : L3('已清除出發日', 'Start date cleared', '出発日を消去しました'));
}
function days() {
  const set = new Map();
  const add = (k, m) => { if (!k) return; if (!set.has(k)) set.set(k, new Set()); if (m) set.get(k).add(m); };
  for (let n = 1; n <= TRIPX.days; n++) add(planKey(n));
  DB.tracks.forEach(t => { add(GPS.dayKey(t.start), t.member); add(GPS.dayKey(t.end), t.member); });
  DB.visits.forEach(v => add(GPS.dayKey(v.start), v.member));
  DB.expenses.forEach(x => add(xDay(x), x.member));
  return [...set.entries()].sort((a, b) => a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0).map(([k, ms]) => ({ key: k, members: [...ms] }));
}
const inDay = (t, key) => GPS.dayKey(t) === key;
function dayData(key, member) {
  const vis = DB.visits.filter(v => v.member === member && (inDay(v.start, key) || inDay(v.end, key))).sort((a, b) => a.start - b.start);
  const mov = DB.moves.filter(m => m.member === member && (inDay(m.start, key) || inDay(m.end, key))).sort((a, b) => a.start - b.start);
  const pts = [];
  DB.tracks.filter(t => t.member === member).forEach(t => t.pts.forEach(p => { if (inDay(p[0], key)) pts.push({ t: p[0], lat: p[1], lng: p[2] }); }));
  if (pts.length < 2) vis.forEach(v => pts.push({ t: v.start, lat: v.lat, lng: v.lng }, { t: v.end, lat: v.lat, lng: v.lng }));
  pts.sort((a, b) => a.t - b.t);
  return { vis, mov, pts };
}
function ptsFor(member, key) {
  if (key) return dayData(key, member).pts;
  const pts = [];
  DB.tracks.filter(t => t.member === member).forEach(t => t.pts.forEach(p => pts.push({ t: p[0], lat: p[1], lng: p[2] })));
  if (pts.length < 2) DB.visits.filter(v => v.member === member).forEach(v => pts.push({ t: v.start, lat: v.lat, lng: v.lng }));
  return pts.sort((a, b) => a.t - b.t);
}
function ridePts(x) {
  const L = x.line && LINES.find(l => l.id === x.line); if (!L || !x.from || !x.to) return null;
  const i = L.st.findIndex(s => s[0] === x.from), j = L.st.findIndex(s => s[0] === x.to); if (i < 0 || j < 0) return null;
  const seq = []; if (i <= j) for (let k = i; k <= j; k++) seq.push(L.st[k]); else for (let k = i; k >= j; k--) seq.push(L.st[k]);
  return seq.map(s => ({ lat: s[1], lng: s[2], t: x.t || 0 }));
}
const nStops = n => L3(`${n} 個停留點`, pl(n, 'stop', 'stops'), `立ち寄り ${n} か所`), nPhotos = n => L3(`${n} 張照片`, pl(n, 'photo', 'photos'), `写真 ${n} 枚`);
const vName = v => v.name || (v.sug ? v.sug + '？' : '停留點');
const vCat = v => CAT[v.cat] || CAT.unknown;
const fmtDur = ms => { const m = Math.round(ms / 60000), h = Math.floor(m / 60); return m >= 60 ? L3(`${h} 小時 ${m % 60} 分`, `${h} h ${m % 60} min`, `${h} 時間 ${m % 60} 分`) : L3(`${m} 分`, `${m} min`, `${m} 分`); };
const fmtDist = d => d == null ? '' : d >= 1000 ? (d / 1000).toFixed(1) + ' km' : Math.round(d) + ' m';
const money = (v, cur) => { const c = CUR[cur] || CUR.EUR, n = +v || 0, dec = cur === 'EUR' && Math.round(n) !== n ? 2 : 0; return c.s + n.toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec }); };
function sums(list) { const s = {}; list.forEach(x => s[x.cur || 'EUR'] = (s[x.cur || 'EUR'] || 0) + (+x.total || 0)); return s; }
const CURS = ['EUR', 'CZK', 'HUF', 'TWD'];
const origTxt = s => CURS.filter(c => s[c]).map(c => money(s[c], c)).join(' ＋ ');
const toTWD = s => Object.keys(s).reduce((a, c) => a + s[c] * fxOf(c), 0);
const foreign = s => Object.keys(s).some(c => c !== 'TWD' && s[c]);
const sumTxt = s => Object.keys(s).length ? `<b class="twd">${money(toTWD(s), 'TWD')}</b>${foreign(s) ? ` <small class="orig">（${origTxt(s)}）</small>` : ''}` : '—';
const sumBig = s => Object.keys(s).length ? `<b>${money(toTWD(s), 'TWD')}</b><small class="orig">${origTxt(s)}</small>` : '<b>—</b>';
const zhN = n => { const D = '零一二三四五六七八九', t = Math.floor(n / 10), o = n % 10; return n > 99 ? String(n) : n < 10 ? D[n] : (t > 1 ? D[t] : '') + '十' + (o ? D[o] : ''); };
const WDS = L3('日一二三四五六', ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], '日月火水木金土');
const wd = k => WDS[new Date(k + 'T12:00:00Z').getUTCDay()];
const dayLabel = k => { const n = tripDay(k); if (n != null && n >= 1) return L3(`第${zhN(n)}天`, `Day ${n}`, `${n} 日目`); const md = `${+k.slice(5, 7)}/${+k.slice(8)}`; return L3(`${md}（${wd(k)}）`, `${wd(k)} ${md}`, `${md}（${wd(k)}）`); }; // 行程以外、或還沒填出發日的紀錄才用日期
const rideOf = k => { const n = tripDay(k); return TRIPX.rides.find(r => r.day === n); };
const dayCity = k => { const r = rideOf(k); if (r) return `${r.from} → ${r.to}`; const c = stayCity(k); return c ? cityName(c) : ''; };
const moveText = m => m.line ? `${(LINES.find(l => l.id === m.line) || {}).n || m.lineName}${m.fromSt && m.toSt ? ` ${m.fromSt} → ${m.toSt}` : ''}` : (MODE[m.mode] || MODE.walk).n;

// ---------- 「去過」：一律從行程資料（visits）判斷 ----------
const vBase = t => (t || '').replace(/[（(].*$/, '').trim();
const nameHit = (name, v) => { const b = vBase(v.name); const n = vBase(name); return b.length > 1 && n.length > 1 && (b === n || b.includes(n) || n.includes(b)); };
function visitsFor(name, lat, lng) {
  return DB.visits.filter(v => (v.poi != null ? P[v.poi] && P[v.poi][2] === name : nameHit(name, v)) && (lat == null || v.lat == null || v.poi != null || GPS.hav({ lat, lng }, { lat: v.lat, lng: v.lng }) < 700)).sort((a, b) => a.start - b.start);
}
const visitTxt = vs => vs.map(v => { const k = GPS.dayKey(v.start); return `${+k.slice(5, 7)}/${+k.slice(8)} ${GPS.hm(v.start)}${DB.members.length > 1 ? `（${esc(mem(v.member).name)}）` : ''}`; }).join('、');
function markVisited() { const names = new Set(); for (const p of POI) if (p[3] !== 'station' && visitsFor(p[0], p[1], p[2]).length) names.add(p[0]); ISL.setVisited && ISL.setVisited(names); }

// ---------- 3D 島 ----------
function refresh() {
  const routes = [], pins = [];
  for (const id of ST.show.slice(0, 2)) {
    const m = mem(id), pts = ptsFor(id, ST.day);
    const tag = ST.show.length > 1 ? TV.ini(m.name) : null;
    if (pts.length > 1) routes.push(ST.day ? { col: m.col, pts, tag } : { col: m.col, pts, w: .04, op: .55, tag });
    const seenPid = new Set(); const xPid = new Set(DB.expenses.filter(x => x.placeId && x.lat != null).map(x => x.placeId));
    DB.visits.filter(v => v.member === id && (!ST.day || inDay(v.start, ST.day))).sort((a, b) => a.start - b.start)
      .forEach((v, i) => { if (xPid.has(v.placeId) || (!ST.day && v.placeId && seenPid.has(v.placeId))) return; if (v.placeId) seenPid.add(v.placeId); const ph = PH[v.id]; if (ph && ph.length) { pins.push({ lat: v.lat, lng: v.lng, photo: ph[0], label: vName(v), data: { visit: v.id } }); return; } pins.push({ lat: v.lat, lng: v.lng, col: vCat(v).col, label: ST.day ? `${i + 1} ${vName(v)}` : (v.ok ? `${vCat(v).e} ${v.name}` : null), data: { visit: v.id } }); });
  }
  const xSeen = new Set();
  DB.expenses.filter(x => (!ST.day || xDay(x) === ST.day)).forEach(x => {
    const k = x.placeId || (x.lat != null ? x.lat.toFixed(4) + ',' + x.lng.toFixed(4) : null), skip = !ST.day && k && xSeen.has(k); if (k) xSeen.add(k);
    if (x.lat != null && !skip) pins.push({ lat: x.lat, lng: x.lng, coin: true, label: ST.day ? `${(XCAT[x.cat] || XCAT.other).e} ${x.store}　${money(x.total, x.cur)}` : `${(XCAT[x.cat] || XCAT.other).e} ${x.store}`, data: { exp: x.id } });
    const rp = ridePts(x); if (rp && rp.length > 1) routes.push({ col: (LINES.find(l => l.id === x.line) || {}).col || '#888', pts: rp, w: .06, ride: true, line: x.line });
  });
  ISL.dayMode = !!ST.day; ISL.setRoutes(routes); ISL.setPins(pins);
  markVisited();
  renderLegend();
}
function renderLegend() {
  document.body.classList.toggle('dayset', !!ST.day);
  $('#mleg').innerHTML = (ST.day ? `<button class="dk" onclick="APP.clearDay()" title="回到全部行程">${esc(dayLabel(ST.day).replace(/ · .*/, ''))} ${ic('x')}</button>` : '') + ST.show.slice(0, 2).map(id => { const m = mem(id); return `<button class="av" style="background:${m.col}" title="${esc(m.name)}（路線顏色）" aria-label="成員 ${esc(m.name)}" onclick="APP.openMembers()">${esc(TV.ini(m.name) || '?')}</button>`; }).join('');
}

// ---------- 對話框 ----------
function ask(msg, okText = '確定') {
  return new Promise(res => {
    const el = $('#mask'); if (ask.res) ask.res(false); el.hidden = true; ask.res = res;
    el.querySelector('.mb').innerHTML = `<p style="margin:6px 0 14px;line-height:1.6">${esc(msg)}</p><div class="rowb" style="justify-content:flex-end"><button class="btn ghost" id="ask-n">取消</button><button class="btn" id="ask-y">${esc(okText)}</button></div>`;
    el.hidden = false; const done = v => { if (ask.res === res) { ask.res = null; el.hidden = true; } res(v); };
    $('#ask-n').onclick = () => done(false); $('#ask-y').onclick = () => done(true);
  });
}
function toast(msg) { const t = $('#toast'), top = [...document.querySelectorAll('dialog[open]')].pop(); (top || document.body).appendChild(t); t.textContent = msg; t.hidden = false; clearTimeout(toast.h); toast.h = setTimeout(() => t.hidden = true, 2600); }
const formSnap = el => [...el.querySelectorAll('input:not([type=file]),select,textarea')].map(i => i.type === 'checkbox' || i.type === 'radio' ? i.checked : i.value).join('\u0001') + '|' + (el.querySelector('.stars') ? el.querySelector('.stars').textContent : '') + '|' + (el.querySelectorAll('.phedit img').length);
function modal(id, html) { const el = $('#' + id); el.querySelector('.mb').innerHTML = html; el.hidden = false; el._snap = formSnap(el); }
async function tryClose(id) { const el = $('#' + id); if (!el || el.hidden) return; if (id === 'medit' && el._snap != null && formSnap(el) !== el._snap && !await ask('要放棄修改嗎？剛剛輸入的內容不會儲存。', '放棄修改')) return; closeM(id); }
const PAGES = ['mtrip', 'mspend', 'mmore', 'mimp', 'mmem', 'mset', 'mdata'];
function closeM(id) { $('#' + id).hidden = true; if (PAGES.includes(id) && PAGES.every(m => $('#' + m).hidden)) setTab('map'); }
function reopen() { refresh(); if (ST.day && !$('#dayp').hidden) openDay(ST.day, true); }

// ---------- 行程 ----------
function openTrip(only) {
  const ds = days(), today = GPS.dayKey(Date.now());
  const rows = ds.map(d => {
    const n = DB.visits.filter(v => inDay(v.start, d.key)).length, unk = DB.visits.filter(v => inDay(v.start, d.key) && !v.ok).length;
    const xs = DB.expenses.filter(x => xDay(x) === d.key), r = rideOf(d.key), c = stayCity(d.key), nph = DB.visits.filter(v => inDay(v.start, d.key) && PH[v.id]).reduce((a, v) => a + PH[v.id].length, 0);
    const info = [n ? nStops(n) : '', unk ? `<em>${L3(`${unk} 個待確認`, `${unk} to confirm`, `未確認 ${unk}`)}</em>` : '', nph ? nPhotos(nph) : '', xs.length ? `${L3(`${xs.length} 筆消費`, pl(xs.length, 'expense', 'expenses'), `支出 ${xs.length} 件`)} ${sumTxt(sums(xs))}` : ''].filter(Boolean).join(' · ');
    return `<button class="drow${d.key === today ? ' today' : ''}${!n && !xs.length ? ' plan' : ''}" style="--cc:${c ? '#' + new THREE.Color(cm[c].col).getHexString() : '#8a7f6a'}" onclick="APP.openDay('${d.key}')">${dayCity(d.key) ? `<span class="dcityn">${esc(dayCity(d.key))}</span>` : ''}<b>${esc(dayLabel(d.key))}${d.key === today ? ' <i class="tdy">今天</i>' : ''}</b>
      ${r ? `<span class="ride">${ic('train-front')} ${esc(r.from)} → ${esc(r.to)}</span>` : ''}
      ${d.members.length ? `<span>${d.members.map(id => `<i class="dot" style="background:${mem(id).col}"></i>${esc(mem(id).name)}`).join(' ')}</span>` : ''}
      <small>${info || '還沒有紀錄'}</small></button>`;
  }).join('');
  if (only === true && $('#tr-rows')) { $('#tr-rows').innerHTML = rows; return; }
  const pend = DB.visits.filter(v => !v.ok).length;
  modal('mtrip', `<div class="mh"><b>${ic('clipboard-list')} 行程</b>${X_BTN('mtrip')}</div>
    ${pend ? `<button class="pend" onclick="APP.review()">${ic('list-checks')}<span>${L3(`還有 <b>${pend}</b> 個停留點待確認`, `<b>${pend}</b> ${pend === 1 ? 'stop needs' : 'stops need'} confirming`, `未確認の立ち寄り先が <b>${pend}</b> か所あります`)}</span>${ic('chevron-right')}</button>` : ''}
    <div class="rowb">${memberToggles()}</div>
    <label class="startd">${L3('出發日（只存在這台裝置）', 'Start date (this device only)', '出発日（端末内に保存）')}<input id="tr-start" type="date" style="flex:none;width:auto;min-height:44px" value="${esc(TRIPX.start || '')}" onchange="APP.setStart(this.value)"></label><div id="tr-rows">${rows}</div>
    <div class="rowb"><button class="btn" onclick="APP.openImport()">${ic('upload')} 匯入 GPS／時間軸</button><button class="btn ghost" onclick="APP.clearDay();APP.close('mtrip')">${ic('map')} 島上顯示全部</button></div>${FAB}`);
}
const FAB = `<button class="fab" onclick="APP.newExp()" aria-label="新增消費">${'<svg class="ic-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg>'}<span>消費</span></button>`;
function review(id) {
  const list = DB.visits.filter(v => !v.ok).sort((a, b) => a.start - b.start); if (!list.length) { closeM('medit'); toast('停留點都確認完了'); if (!$('#mtrip').hidden) openTrip(); return; }
  const v = (id && list.find(x => x.id === id)) || list[0], i = list.indexOf(v), nx = list[(i + 1) % list.length];
  modal('medit', `<div class="mh"><b>${ic('list-checks')} ${L3('確認停留點', 'Confirm stops', '立ち寄り先の確認')} (${i + 1}/${list.length})</b>${X_BTN('medit')}</div>
    <div class="note"><b>${GPS.dayKey(v.start).slice(5).replace('-', '/')} ${GPS.hm(v.start)}–${GPS.hm(v.end)}</b>（${fmtDur(v.end - v.start)}）· ${esc(mem(v.member).name)}<br><small class="mut">${v.lat.toFixed(5)}, ${v.lng.toFixed(5)}</small></div>
    ${v.sug ? `<div class="sug">附近的地點：<b>${esc(v.sug)}</b></div>` : '<small class="mut">附近沒有島上的景點或餐廳，請自己輸入名稱。</small>'}
    <label>名稱<input id="rv-n" value="${esc(v.sug || '')}" placeholder="輸入店名或景點名稱"></label>
    <div class="rowb"><button class="btn" onclick="APP.reviewDo('${v.id}','name')">${ic('check')} ${v.sug ? '採用' : '儲存名稱'}</button><button class="btn ghost" onclick="APP.reviewDo('${v.id}','del')">${ic('trash-2')} 刪除</button>${list.length > 1 ? `<button class="btn ghost" onclick="APP.review('${nx.id}')">略過 ${ic('chevron-right')}</button>` : ''}</div>
    <a class="btn ghost" href="https://www.google.com/maps/search/?api=1&query=${v.lat},${v.lng}" target="_blank" rel="noopener">${ic('external-link')} 在 Google 地圖查看這個位置</a>`);
  $('#rv-n').oninput = e => { const b = $('#medit .rowb .btn'); if (b) b.innerHTML = ic('check') + (e.target.value.trim() && e.target.value.trim() !== v.sug ? ' 改名並確認' : v.sug ? ' 採用' : ' 儲存名稱'); };
}
async function reviewDo(id, act) {
  const v = DB.visits.find(x => x.id === id); if (!v) return review();
  if (act === 'del') { if (!await ask('刪除這個停留點？', '刪除')) return; DB.visits = DB.visits.filter(x => x.id !== id); DB.removed.push(id); phPut(id, null); }
  else { const n = $('#rv-n').value.trim(); if (!n) { fieldErr($('#rv-n'), '請輸入名稱，或按「刪除」'); return; } v.name = n; v.ok = true; v.edited = true; if (v.cat === 'unknown') v.cat = 'other'; }
  save(); refresh(); if (!$('#mtrip').hidden) openTrip(); review();
}
function memberToggles() {
  return `<div class="mtg"><span>顯示路線（最多 2 位）：</span>${DB.members.map(m => `<label><input type="checkbox" ${ST.show.includes(m.id) ? 'checked' : ''} onchange="APP.toggleShow('${m.id}',this.checked)"><i class="dot" style="background:${m.col}"></i>${esc(m.name)}</label>`).join('')}</div>`;
}
function toggleShow(id, on) {
  if (on && !ST.show.includes(id) && ST.show.length >= 2) {
    document.querySelectorAll('.mtg input').forEach((el, i) => el.checked = ST.show.includes(DB.members[i].id));
    toast(L3(`島上最多同時顯示 2 位成員的路線，請先取消 ${ST.show.map(x => mem(x).name).join(' 或 ')}`, `The island shows up to 2 members' routes at once. Untick ${ST.show.map(x => mem(x).name).join(' or ')} first.`, `島に表示できるルートは 2 人までです。先に ${ST.show.map(x => mem(x).name).join(' か ')} のチェックを外してください。`)); return;
  }
  ST.show = ST.show.filter(x => x !== id); if (on) ST.show.push(id);
  if (!ST.show.length) ST.show = [id];
  saveUI(); refresh();
  document.querySelectorAll('.mtg input').forEach((el, i) => el.checked = ST.show.includes(DB.members[i].id));
  if (!$('#dayp').hidden && ST.day) openDay(ST.day, true);
}

// 每日面板
let LM = null;
function openDay(key, keep) {
  if (typeof closeP === 'function' && document.getElementById('panel').classList.contains('open')) closeP(); // 每日面板打開時收起城市／景點資料卡，避免兩張疊在一起
  ST.day = key; closeM('mtrip'); refresh();
  const members = ST.show.filter(id => DB.visits.some(v => v.member === id && inDay(v.start, key)) || ptsFor(id, key).length);
  const who = members[0] || ST.show[0], d = dayData(key, who);
  const xs = DB.expenses.filter(x => xDay(x) === key);
  const items = [...d.vis.map(v => ({ t: v.start, h: visitRow(v) })), ...d.mov.map(m => ({ t: m.start, h: moveRow(m) })), ...xs.filter(x => x.t).map(x => ({ t: x.t, h: expRow(x) }))].sort((a, b) => a.t - b.t);
  const untimed = xs.filter(x => !x.t), r = rideOf(key), c = stayCity(key);
  let dist = 0; d.mov.forEach(m => dist += m.dist || 0);
  const list = (untimed.length ? `<div class="sh">時間未記錄</div>${untimed.map(expRow).join('')}<div class="sh">依時間</div>` : '') + (items.map(i => i.h).join('') || `<div class="empty">這一天還沒有紀錄。<br>匯入 GPS 或 Google 時間軸，或在景點的資料卡按「打卡」留下照片和評論。<div class="rowb" style="justify-content:center"><button class="btn" onclick="APP.openImport()">${ic('upload')} 匯入</button><button class="btn ghost" onclick="APP.newExp('${key}')">${ic('plus')} 新增消費</button>${c ? `<button class="btn ghost" onclick="APP.cityList('${c}')">${ic('landmark')} ${esc(cityName(c))}景點</button>` : ''}</div></div>`);
  const ds = days(), i = ds.findIndex(x => x.key === key);
  $('#dayp').innerHTML = `<div class="grab" title="拖曳調整高度"></div><div class="dh"><button class="xb" aria-label="前一天" ${i > 0 ? `onclick="APP.openDay('${ds[i - 1].key}')"` : 'disabled'}>${ic('chevron-left')}</button><b>${esc(dayLabel(key))}<small>${esc(dayCity(key))}</small></b><button class="xb" aria-label="後一天" ${i < ds.length - 1 ? `onclick="APP.openDay('${ds[i + 1].key}')"` : 'disabled'}>${ic('chevron-right')}</button><button class="xb" aria-label="關閉" onclick="APP.closeDay()">${ic('x')}</button></div>
    <div class="dbody">${r ? `<div class="ridecard">${ic('train-front')}<span><b>${esc(r.from)} → ${esc(r.to)}</b></span></div>` : ''}<div class="dsum"><span>${members.map(id => `<i class="dot" style="background:${mem(id).col}"></i>${esc(mem(id).name)}`).join(' ')}${members.length ? ' · ' : ''}${nStops(d.vis.length)}${dist ? ' · ' + L3('移動 ', 'moved ', '移動 ') + fmtDist(dist) : ''}</span><span>${ic('wallet')} ${sumTxt(sums(xs))}</span></div>
    <div class="rowb tools">${d.pts.length > 1 ? `<button class="ibtn pri" onclick="APP.play('${key}')" aria-label="在 3D 島重播這一天" title="在 3D 島重播">${ic('play')}<span>重播</span></button>` : ''}<button class="ibtn" onclick="APP.mapFull()" aria-label="打開平面地圖" title="平面地圖">${ic('map')}<span>平面地圖</span></button></div>
    <div class="tl">${list}</div></div>`;
  ST.dm = { key, members, xs };
  const wasOpen = !$('#dayp').hidden; $('#dayp').hidden = false; document.body.classList.add('dayon'); if (!wasOpen) drawer('half'); bindDrawer();
  if (!keep) {
    const pts = d.pts.slice(); xs.forEach(x => { if (x.lat != null) pts.push(x); });
    ISL.padBottom = innerWidth <= 820; ISL.padRight = innerWidth > 820;
    if (pts.length) ISL.fitPts(ISL.toIsland(pts)); else if (c) ISL.focus(c);
  }
}
function visitRow(v) {
  const c = vCat(v), m = mem(v.member), ph = PH[v.id] || [];
  return `<button type="button" class="ti vis ${v.ok ? '' : 'unk'}" onclick="APP.editVisit('${v.id}')"><span class="tm">${GPS.hm(v.start)}</span>${ph.length ? `<span class="ic phic"><img src="${ph[0]}" alt=""></span>` : `<span class="ic" style="background:${c.col}">${c.e}</span>`}
    <span class="tnm"><b>${esc(vName(v))}</b><small>${esc(c.n)}${v.end > v.start ? ' · ' + L3('停留 ', 'stayed ', '滞在 ') + fmtDur(v.end - v.start) : ''}${v.rating ? ' · ' + '★'.repeat(v.rating) : ''}${ph.length ? ' · ' + nPhotos(ph.length) : ''}${ST.show.length > 1 ? ' · ' + esc(m.name) : ''}</small>${v.note ? `<i class="cm" translate="no">「${esc(v.note.slice(0, 40))}${v.note.length > 40 ? '…' : ''}」</i>` : ''}</span><span class="go">${ic('chevron-right')}</span></button>`;
}
function moveRow(m) {
  const md = MODE[m.mode] || MODE.walk, L = m.line && LINES.find(l => l.id === m.line);
  return `<button type="button" class="ti mov" onclick="APP.editMove('${m.id}')"><span class="tm">${GPS.hm(m.start)}</span><span class="ln" style="background:${L ? L.col : md.col}"></span><span class="tnm"><small>${md.e} ${esc(moveText(m))} · ${fmtDur(m.end - m.start)}${m.dist ? ' · ' + fmtDist(m.dist) : ''}</small></span></button>`;
}
function expRow(x) {
  const c = XCAT[x.cat] || XCAT.other, L = x.line && LINES.find(l => l.id === x.line);
  return `<button type="button" class="ti exp" onclick="APP.openExp('${x.id}')"><span class="tm">${x.t ? GPS.hm(x.t) : ''}</span><span class="ic" style="background:${c.col}">${c.e}</span>
    <span class="tnm"><b translate="no">${esc(x.store)}</b><small>${esc(c.n)}${L && x.from ? ` · ${esc(L.n)} ${esc(x.from)} → ${esc(x.to)}` : ''}${x.items && x.items.length ? ' · ' + L3(`${x.items.filter(i => i[1] > 0).length} 項`, pl(x.items.filter(i => i[1] > 0).length, 'item', 'items'), `${x.items.filter(i => i[1] > 0).length} 品`) : ''}</small></span><span class="amt">${money(x.total, x.cur)}${x.cur !== 'TWD' ? `<small>${money(x.total * fxOf(x.cur), 'TWD')}</small>` : ''}</span></button>`;
}
function closeDay() { $('#dayp').hidden = true; document.body.classList.remove('dayon', 'mapfull'); stopPlay(); }
function clearDay() { ST.day = null; closeDay(); refresh(); ISL.focus(null); }

function drawMap(key, members, xs) {
  const el = $('#dmap');
  if (typeof L === 'undefined') { el.innerHTML = '<p class="empty">平面地圖元件沒有載入，請確認網路連線後重新開啟這一頁。</p>'; return; }
  if (LM) { LM.remove(); LM = null; }
  LM = L.map(el, { zoomControl: true, attributionControl: true });
  const tiles = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '© OpenStreetMap' }).addTo(LM);
  let tileErr = 0; const msg = document.createElement('div'); msg.className = 'tilemsg'; msg.hidden = true; msg.innerHTML = `<span>底圖暫時無法載入，先顯示路線</span><button class="mini" type="button">${ic('refresh-cw')} 重試</button>`; el.appendChild(msg);
  msg.querySelector('button').onclick = () => { tileErr = 0; msg.hidden = true; tiles.redraw(); };
  tiles.on('tileerror', () => { if (++tileErr === 3) msg.hidden = false; }); tiles.on('tileload', () => { if (tileErr < 3) msg.hidden = true; });
  const all = [];
  for (const id of members) {
    const d = key ? dayData(key, id) : { pts: ptsFor(id, null), mov: [], vis: DB.visits.filter(v => v.member === id).sort((a, b) => a.start - b.start) }, col = mem(id).col, Pp = d.pts;
    if (Pp.length > 1) {
      L.polyline(Pp.map(p => [p.lat, p.lng]), { color: col, weight: 7, opacity: .35 }).addTo(LM);
      for (const m of d.mov) { const s = Pp.filter(p => p.t >= m.start - 60000 && p.t <= m.end + 60000); const Ln = m.line && LINES.find(l => l.id === m.line); if (s.length > 1) L.polyline(s.map(p => [p.lat, p.lng]), { color: Ln ? Ln.col : (MODE[m.mode] || MODE.walk).col, weight: 3.5, dashArray: m.mode === 'gap' ? '4 6' : null }).addTo(LM); }
      Pp.forEach(p => all.push([p.lat, p.lng]));
    }
    d.vis.forEach((v, i) => {
      const c = vCat(v);
      L.marker([v.lat, v.lng], { icon: L.divIcon({ className: 'mk', html: `<span style="background:${c.col};border-color:${col}">${i + 1}</span>`, iconSize: [24, 24], iconAnchor: [12, 12] }) }).addTo(LM).on('click', () => editVisit(v.id)).bindTooltip(esc(vName(v)));
      all.push([v.lat, v.lng]);
    });
  }
  for (const x of xs) {
    const rp = ridePts(x), Ln = x.line && LINES.find(l => l.id === x.line);
    if (rp && rp.length > 1) { L.polyline(rp.map(p => [p.lat, p.lng]), { color: Ln.col, weight: 4, dashArray: '6 6' }).addTo(LM).bindTooltip(esc(`${Ln.n} ${x.from} → ${x.to}`)); rp.forEach(p => all.push([p.lat, p.lng])); }
    if (x.lat != null) { L.marker([x.lat, x.lng], { icon: L.divIcon({ className: 'mk', html: `<span class="coin">${esc((CUR[x.cur] || CUR.EUR).s.trim())}</span>`, iconSize: [24, 24], iconAnchor: [12, 12] }) }).addTo(LM).on('click', () => openExp(x.id)).bindTooltip(esc(`${x.store} ${money(x.total, x.cur)}`)); all.push([x.lat, x.lng]); }
  }
  if (all.length) LM.fitBounds(all, { padding: [20, 20], maxZoom: 16 }); else { const c = key && stayCity(key), C = c && CITYX[c]; LM.setView(C ? [C.lat, C.lng] : [48.6, 16.8], C ? 13 : 7); }
  setTimeout(() => LM && LM.invalidateSize(), 250);
}
function mapFull(all) {
  const m = all || !ST.dm ? { key: null, members: ST.show.slice(0, 2), xs: DB.expenses } : ST.dm;
  modal('mmap', `<div class="mh"><b>${ic('map')} ${m.key ? esc(dayLabel(m.key)) : '全部行程（平面地圖）'}</b>${X_BTN('mmap')}</div><div id="dmap"></div>`);
  setTimeout(() => { drawMap(m.key, m.members, m.xs); LM && LM.invalidateSize(); }, 30);
}
// ---------- 手機每日抽屜：收合／半開／全開，可拖曳 ----------
const DRAW = { peek: () => 150 + 70, half: () => Math.round(innerHeight * .5), full: () => innerHeight - 64 };
let drawState = 'half';
function drawer(st) { drawState = st; const el = $('#dayp'); el.dataset.st = st; el.style.setProperty('--dh', DRAW[st]() + 'px'); }
function bindDrawer() {
  const el = $('#dayp'); if (el._bound) return; el._bound = true;
  let y0 = 0, h0 = 0, drag = false, moved = 0;
  const start = e => { if (innerWidth > 820) return; if (!e.target.closest('.grab,.dh') || e.target.closest('button')) return; drag = true; moved = 0; y0 = e.clientY; h0 = el.getBoundingClientRect().height; el.classList.add('drag'); el.setPointerCapture(e.pointerId); };
  el.addEventListener('pointerdown', start);
  el.addEventListener('pointermove', e => { if (!drag) return; const dy = e.clientY - y0; moved = Math.max(moved, Math.abs(dy)); el.style.setProperty('--dh', Math.max(120, Math.min(innerHeight - 40, h0 - dy)) + 'px'); });
  const end = e => { if (!drag) return; drag = false; el.classList.remove('drag');
    if (moved < 6) { drawer(drawState === 'peek' ? 'half' : drawState === 'half' ? 'full' : 'peek'); return; }
    const h = el.getBoundingClientRect().height, opts = ['peek', 'half', 'full']; drawer(opts.reduce((b, k) => Math.abs(DRAW[k]() - h) < Math.abs(DRAW[b]() - h) ? k : b, 'half')); };
  el.addEventListener('pointerup', end); el.addEventListener('pointercancel', () => { if (drag && moved < 6) { drag = false; el.classList.remove('drag'); drawer(drawState); } else end(); });
  // 把手往下拖和地圖是同一種手勢：只在把手上擋，按鈕照樣能點，面板內容照樣捲動
  const hold = e => { if (innerWidth <= 820 && e.cancelable && e.target.closest('.grab,.dh') && !(e.type === 'touchstart' && e.target.closest('button'))) e.preventDefault(); };
  el.addEventListener('touchstart', hold, { passive: false }); el.addEventListener('touchmove', hold, { passive: false });
  addEventListener('resize', () => !el.hidden && drawer(drawState));
}
// ---------- 底部分頁：地圖、行程、花費、更多 ----------
function setTab(t) { document.querySelectorAll('.tabs button').forEach(b => { const on = b.id === 'tb-' + t; b.classList.toggle('on', on); b.setAttribute('aria-current', on ? 'page' : 'false'); }); document.body.dataset.tab = t; }
function tab(t) {
  [...PAGES, 'mmap'].forEach(id => { if (id !== 'm' + t) $('#' + id).hidden = true; });
  setTab(t);
  if (t === 'map') { if (document.body.classList.contains('no3d')) mapFull(true); else if (!$('#dayp').hidden && innerWidth <= 820) drawer('peek'); }
  else if (t === 'trip') openTrip(); else if (t === 'spend') openSpend(); else if (t === 'more') openMore();
}
function openMore() {
  modal('mmore', `<div class="mh"><b>${ic('ellipsis')} 更多</b>${X_BTN('mmore')}</div><div class="more-list">
    <button onclick="APP.close('mmore');APP.openImport()">${ic('upload')}<div><b>匯入</b><small>Garmin FIT／GPX、Google 時間軸</small></div></button>
    <button onclick="APP.close('mmore');APP.openMembers()">${ic('users')}<div><b>成員</b><small>旅伴 A、B、C、D：改名、選顏色</small></div></button>
    <div class="sh">城市導覽</div><div class="citygrid">${CT.map(c => `<button onclick="APP.close('mmore');APP.cityList('${c.id}')" style="--cc:#${new THREE.Color(c.col).getHexString()}"><b>${esc(c.n)}</b><small>${esc(c.cc.replace(/^\S+\s/, ''))} · ${P.filter(p => p[0] === c.id && p[1] !== 'w').length} 個地點</small></button>`).join('')}</div>
    <button onclick="APP.close('mmore');APP.search()">${ic('search')}<div><b>搜尋景點、餐廳、車站</b><small>依城市列出，可依評分排序</small></div></button>
    <button onclick="APP.close('mmore');APP.openSet('snd')">${ic('volume-2')}<div><b>聲音</b><small>環境音、音樂、英文語音介紹、音量</small></div></button>
    <button onclick="APP.close('mmore');APP.openSet()">${ic('settings')}<div><b>設定</b><small>畫風、語言、聲音、匯率</small></div></button>
    <button onclick="APP.close('mmore');APP.openData()">${ic('database')}<div><b>資料</b><small>${bkTxt()} · 備份、還原、清除</small></div></button>
    <p class="note" style="margin-top:6px">操作：${TOUCH ? '單指拖曳移動；雙指捏合縮放、轉動旋轉，兩指一起上下滑調整俯角。點城市看當地地圖，點景點看資料卡、打卡。' : '拖曳移動；滾輪縮放；右鍵（或按住 Ctrl）拖曳旋轉、調整俯角。點城市看當地地圖，點景點看資料卡、打卡。'}天氣、時間與標籤開關在地圖右側的「圖層」按鈕。</p></div>`);
}

// 重播
function playDay(key) {
  const ids = ST.show.slice(0, 2).filter(id => ptsFor(id, key).length > 1); if (!ids.length) return;
  const id = ids[0], pts = ptsFor(id, key);
  document.body.classList.add('playing'); $('#playbar').hidden = false;
  // 重播時天色跟著軌跡的當地時間走（早上出門是白天、晚上回旅館是夜景）；停止後回到原本的時間設定
  if (PLAYH === undefined) PLAYH = ISL.manualHour() ? ISL.hour() : null; let lastH = -9;
  ISL.play({ pts, col: mem(id).col, name: mem(id).name, seconds: Math.min(60, Math.max(20, pts.length / 20)),
    onTick: (t, f, done) => { const hm = GPS.hm(t).split(':'), h = +hm[0] + hm[1] / 60; if (Math.abs(h - lastH) > .1) { lastH = h; ISL.setHour(h); timePill(); } $('#playbar').innerHTML = `<i class="dot" style="background:${mem(id).col}"></i><b>${GPS.hm(t)}</b><div class="pb"><i style="width:${f * 100}%"></i></div><button class="xb" onclick="APP.stopPlay()" aria-label="停止重播">${ic('square')}</button>`; if (done) setTimeout(stopPlay, 1500); } });
}
let PLAYH;
function stopPlay() { if (PLAYH !== undefined) { ISL.setHour(PLAYH); PLAYH = undefined; timePill(); } ISL.stop(); $('#playbar').hidden = true; document.body.classList.remove('playing'); }

// ---------- 照片 ----------
const photoStrip = vid => { const ps = PH[vid] || []; return ps.length ? `<div class="phs">${ps.map((p, i) => `<button class="ph" onclick="APP.openPhoto('${vid}',${i})" aria-label="${L3(`看第 ${i + 1} 張照片`, `Photo ${i + 1}`, `${i + 1} 枚目の写真`)}"><img src="${p}" alt="" loading="lazy"></button>`).join('')}</div>` : ''; };
function openPhoto(vid, i = 0) {
  const ps = PH[vid] || [], v = DB.visits.find(x => x.id === vid); if (!ps[i]) return;
  modal('medit', `<div class="mh"><b>${ic('camera')} ${esc(v ? vName(v) : '照片')}</b>${X_BTN('medit')}</div><img class="phbig" src="${ps[i]}" alt="">
    ${ps.length > 1 ? `<div class="rowb" style="justify-content:center"><button class="btn ghost" ${i > 0 ? `onclick="APP.openPhoto('${vid}',${i - 1})"` : 'disabled'}>${ic('chevron-left')} 上一張</button><span class="mut" style="align-self:center">${i + 1}／${ps.length}</span><button class="btn ghost" ${i < ps.length - 1 ? `onclick="APP.openPhoto('${vid}',${i + 1})"` : 'disabled'}>下一張 ${ic('chevron-right')}</button></div>` : ''}
    ${v ? `${v.note ? `<p class="note">${esc(v.note)}</p>` : ''}<small class="mut">${GPS.dayKey(v.start)} ${GPS.hm(v.start)} · ${esc(mem(v.member).name)}</small><div class="rowb"><button class="btn ghost" onclick="APP.close('medit');ISL.focusLL(${v.lat},${v.lng})">${ic('map-pin')} 在 3D 島上看</button><button class="btn ghost" onclick="APP.editVisit('${v.id}')">${ic('pencil')} 照片與評論</button></div>` : ''}`);
}
// ---------- 停留點：名稱、分類、評分、評論、照片 ----------
let EVPH = null; // 編輯中的照片清單（按「儲存」才寫入）
const phEdit = () => `<div class="phedit">${EVPH.map((p, i) => `<span><img src="${p}" alt="${L3(`第 ${i + 1} 張`, `Photo ${i + 1}`, `${i + 1} 枚目`)}"><button type="button" class="phx" onclick="APP.phDel(${i})" aria-label="${L3(`移除第 ${i + 1} 張`, `Remove photo ${i + 1}`, `${i + 1} 枚目を削除`)}">${ic('x')}</button></span>`).join('')}${EVPH.length < 8 ? `<label class="phadd">${ic('image-plus')}<small>加照片</small><input type="file" accept="image/*" multiple hidden onchange="APP.phAdd(this.files)"></label>` : ''}</div>`;
async function phAdd(files) { for (const f of [...files].slice(0, 8 - EVPH.length)) { try { EVPH.push(await shrink(f)); } catch (e) { toast('有一張照片讀不出來，已略過'); } } const el = $('#medit .phedit'); if (el) el.outerHTML = phEdit(); }
function phDel(i) { EVPH.splice(i, 1); const el = $('#medit .phedit'); if (el) el.outerHTML = phEdit(); }
const stars = r => `<div class="stars" id="ev-r" role="group" aria-label="我的評分">${[1, 2, 3, 4, 5].map(i => `<button type="button" data-r="${i}" class="${i <= r ? 'on' : ''}" aria-label="${L3(`評 ${i} 顆星`, pl(i, 'star', 'stars'), `星 ${i} つ`)}" aria-pressed="${i <= r}" onclick="APP.star(${i})">★</button>`).join('')}</div>`;
function editVisit(id) {
  const v = DB.visits.find(x => x.id === id); if (!v) return;
  const gmap = v.url ? v.url : v.placeId ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(v.name || v.sug || 'place')}&query_place_id=${encodeURIComponent(v.placeId)}` : v.name ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(v.name + ' ' + v.lat + ',' + v.lng)}` : `https://www.google.com/maps/search/?api=1&query=${v.lat},${v.lng}`;
  const rc = DB.expenses.filter(x => x.t && x.t >= v.start - 6e5 && x.t <= v.end + 6e5);
  EVPH = (PH[v.id] || []).slice();
  modal('medit', `<div class="mh"><b>${vCat(v).e} ${esc(vName(v))}</b>${X_BTN('medit')}</div>
    <small class="mut">${GPS.dayKey(v.start)} ${GPS.hm(v.start)}${v.end > v.start ? '–' + GPS.hm(v.end) + '（' + fmtDur(v.end - v.start) + '）' : ''} · ${esc(mem(v.member).name)} · ${v.lat.toFixed(5)}, ${v.lng.toFixed(5)}${v.src === 'checkin' ? ' · 打卡' : ''}</small>
    ${rc.length ? `<div class="sug">${ic('wallet')} 這段時間的消費：${rc.map(x => `<button class="mini" onclick="document.getElementById('ev-n').value='${esc(x.store)}'">${esc(x.store)} ${money(x.total, x.cur)}</button>`).join(' ')}</div>` : ''}
    ${!v.ok && v.sug ? `<div class="sug">可能是 <b>${esc(v.sug)}</b> <button class="mini" onclick="document.getElementById('ev-n').value='${esc(v.sug)}'">採用</button></div>` : ''}
    <label>照片</label>${phEdit()}
    <label>我的評分</label>${stars(v.rating || 0)}
    <label>評論<textarea id="ev-t" rows="3" placeholder="好吃嗎？值得再來嗎？寫給同行的人看">${esc(v.note || '')}</textarea></label>
    <label>名稱<input id="ev-n" value="${esc(v.name || '')}" placeholder="輸入店名或景點名稱"></label>
    <label>分類<select id="ev-c">${Object.entries(CAT).map(([k, c]) => `<option value="${k}" ${v.cat === k ? 'selected' : ''}>${c.e} ${c.n}</option>`).join('')}</select></label>
    <label>Google 地圖連結（選填，貼上分享連結）<input id="ev-u" value="${esc(v.url || '')}" placeholder="https://maps.app.goo.gl/…"></label>
    <a class="btn ghost" href="${gmap}" target="_blank" rel="noopener">${ic('external-link')} 在 Google 地圖${v.ok || v.placeId ? '開啟（看評分、評論）' : '查看這個位置'}</a>
    <small class="mut">照片和評論只存在這台裝置；要給其他人看，請用「更多 › 資料」備份後傳給對方還原。</small>
    <div class="rowb"><button class="btn danger ghost" onclick="APP.delVisit('${v.id}')">${ic('trash-2')} 刪除</button><button class="btn ghost" onclick="APP.close('medit');ISL.focusLL(${v.lat},${v.lng})">${ic('map-pin')} 在 3D 島上看</button><button class="btn" onclick="APP.saveVisit('${v.id}')">儲存</button></div>`);
  $('#medit').dataset.r = v.rating || 0;
}
function star(i) { const cur = +$('#medit').dataset.r, r = cur === i ? 0 : i; $('#medit').dataset.r = r; document.querySelectorAll('#ev-r button').forEach(b => { b.classList.toggle('on', +b.dataset.r <= r); b.setAttribute('aria-pressed', +b.dataset.r <= r); }); }
async function saveVisit(id) {
  const v = DB.visits.find(x => x.id === id);
  v.name = $('#ev-n').value.trim() || null; v.cat = $('#ev-c').value; v.url = $('#ev-u').value.trim(); v.rating = +$('#medit').dataset.r; v.note = $('#ev-t').value; v.ok = !!v.name; v.edited = true;
  await phPut(v.id, EVPH); save(); closeM('medit'); reopen(); if (v.poi != null && typeof sel !== 'undefined' && sel === v.poi) renderCk(v.poi);
}
async function delVisit(id) { if (!await ask('刪除這個停留點（含照片與評論）？', '刪除')) return; const v = DB.visits.find(x => x.id === id); DB.visits = DB.visits.filter(x => x.id !== id); DB.removed.push(id); phPut(id, null); save(); closeM('medit'); reopen(); if (v && v.poi != null) renderCk(v.poi); }
function editMove(id) {
  const m = DB.moves.find(x => x.id === id); if (!m) return;
  modal('medit', `<div class="mh"><b>${(MODE[m.mode] || MODE.walk).e} ${esc(moveText(m))}</b>${X_BTN('medit')}</div>
    <small class="mut">${GPS.hm(m.start)}–${GPS.hm(m.end)} · ${fmtDur(m.end - m.start)}${m.dist ? ' · ' + fmtDist(m.dist) : ''} · ${m.src === 'gps' ? '依速度與路線推測' : 'Google 時間軸'}</small>
    <label>交通工具<select id="em-m">${Object.entries(MODE).map(([k, c]) => `<option value="${k}" ${m.mode === k ? 'selected' : ''}>${c.e} ${c.n}</option>`).join('')}</select></label>
    <label>路線<select id="em-l"><option value="">（不指定）</option>${LINES.map(L => `<option value="${L.id}" ${m.line === L.id ? 'selected' : ''}>${esc(L.n)}</option>`).join('')}</select></label>
    <div class="rowb"><input id="em-f" value="${esc(m.fromSt || '')}" placeholder="上車站" aria-label="上車站"><input id="em-t2" value="${esc(m.toSt || '')}" placeholder="下車站" aria-label="下車站"></div>
    <label>筆記<textarea id="em-t" rows="2">${esc(m.note || '')}</textarea></label>
    <div class="rowb"><button class="btn" onclick="APP.saveMove('${m.id}')">儲存</button></div>`);
}
function saveMove(id) { const m = DB.moves.find(x => x.id === id); m.mode = $('#em-m').value; m.line = $('#em-l').value || null; m.fromSt = $('#em-f').value.trim() || null; m.toSt = $('#em-t2').value.trim() || null; m.note = $('#em-t').value; m.edited = true; save(); closeM('medit'); reopen(); }

// ---------- 景點打卡：照片、評論、評分，存成一筆停留點（行程、重播、島上照片都看得到） ----------
const poiLL = i => { const q = POI.find(x => x[4] === i); if (q) return { lat: q[1], lng: q[2] }; const p = P[i], g = GEO[p[0]] && GEO[p[0]][p[2]]; return g ? geoToLL(p[0], g[0], g[1]) : CITYX[p[0]] ? { lat: CITYX[p[0]].lat, lng: CITYX[p[0]].lng } : { lat: 0, lng: 0 }; };
const catOfP = p => p[1] === 'r' ? (/咖啡|Café|Cafe|Kafé|Bake/i.test(p[2]) ? 'cafe' : /市集|市場|tržnice|tržiště|Market/i.test(p[2]) ? 'market' : 'food') : p[1] === 'x' ? 'station' : p[1] === 'w' ? 'other' : 'sight';
let CKGPS = null;
function checkin(i) {
  const p = P[i]; EVPH = []; CKGPS = null;
  modal('medit', `<div class="mh"><b>${ic('map-pin')} 打卡：${esc(p[2])}</b>${X_BTN('medit')}</div>
    <small class="mut">${esc(cm[p[0]].cc)} ${esc(cm[p[0]].n)} · ${GPS.dayKey(Date.now())} ${GPS.hm(Date.now())}（當地時間）</small>
    <label>誰打卡<select id="ck-m">${DB.members.map(m => `<option value="${m.id}" ${ST.show[0] === m.id ? 'selected' : ''}>${esc(m.name)}</option>`).join('')}</select></label>
    <label>照片</label>${phEdit()}
    <label>我的評分</label>${stars(0)}
    <label>評論<textarea id="ev-t" rows="3" placeholder="好吃嗎？值得再來嗎？寫給同行的人看"></textarea></label>
    <label class="chk"><input type="checkbox" id="ck-g" onchange="APP.ckGps()"> 記錄我現在的 GPS 位置</label><small class="mut" id="ck-gs">不勾的話，位置用這個景點在地圖上的座標。</small>
    <div class="rowb"><button class="btn ghost" onclick="APP.close('medit')">取消</button><button class="btn" onclick="APP.saveCheckin(${i})">${ic('check')} 儲存打卡</button></div>`);
  $('#medit').dataset.r = 0;
}
function ckGps() {
  const on = $('#ck-g').checked, st = $('#ck-gs'); CKGPS = null; if (!on) { st.textContent = '不勾的話，位置用這個景點在地圖上的座標。'; return; }
  if (!navigator.geolocation) { st.textContent = '這個瀏覽器不能定位，會用景點的座標。'; return; }
  st.textContent = '定位中…';
  navigator.geolocation.getCurrentPosition(pp => { CKGPS = { lat: +pp.coords.latitude.toFixed(6), lng: +pp.coords.longitude.toFixed(6), acc: Math.round(pp.coords.accuracy) }; st.textContent = L3(`已取得位置，誤差約 ${CKGPS.acc} 公尺。`, `Location found, accurate to about ${CKGPS.acc} m.`, `位置を取得しました（誤差 約 ${CKGPS.acc} m）。`); }, e => { st.textContent = e.code === 1 ? L3('沒有取得位置（未允許定位），會用景點的座標。', 'No location (permission not given), so the sight\'s map position will be used.', '位置情報が許可されていないため、スポットの座標を使います。') : L3('沒有取得位置（定位失敗），會用景點的座標。', 'Couldn\'t get your location, so the sight\'s map position will be used.', '位置を取得できなかったため、スポットの座標を使います。'); }, { enableHighAccuracy: true, timeout: 12000, maximumAge: 60000 });
}
async function saveCheckin(i) {
  const p = P[i], ll = CKGPS || poiLL(i), now = Date.now(), member = $('#ck-m').value, r = +$('#medit').dataset.r, note = $('#ev-t').value.trim();
  const v = { id: uid(), member, start: now, end: now, lat: +ll.lat.toFixed(6), lng: +ll.lng.toFixed(6), name: p[2], cat: catOfP(p), rating: r, note, url: '', src: 'checkin', ok: true, poi: i, gps: CKGPS ? CKGPS.acc : null };
  DB.visits.push(v); await phPut(v.id, EVPH); save();
  // 也寫一筆原本的打卡紀錄（不含照片），讓景點的小旗與雲端同步沿用原本的做法
  try { const k = vk(i), l = await dbGet(k); l.push({ who: mem(member).name, gps: CKGPS ? { lat: v.lat, lng: v.lng, acc: CKGPS.acc } : null, s: r, t: note, d: new Date().toLocaleDateString('zh-TW'), ts: now, vid: v.id, ph: [] }); await dbPut(k, l); VIS.add(k); markPins(); } catch (e) { }
  closeM('medit'); toast('已打卡'); reopen(); renderCk(i);
}
// 景點資料卡下方的打卡紀錄：改成顯示行程裡的照片與評論
function renderCkNew(i) {
  const el = $('#ck'); if (!el) return; const p = P[i], ll = poiLL(i), vs = visitsFor(p[2], ll.lat, ll.lng);
  el.innerHTML = `<div class="ckh"><b>${ic('message-square')} 照片與評論</b><small>${vs.length ? L3(`去過 ${vs.length} 次`, `Visited ${pl(vs.length, 'time', 'times')}`, `訪問 ${vs.length} 回`) : '還沒有人打卡'}</small></div>` + vs.map(v => `<button type="button" class="ckc2" onclick="APP.editVisit('${v.id}')"><span class="who"><i class="dot" style="background:${mem(v.member).col}"></i>${esc(mem(v.member).name)} · ${+GPS.dayKey(v.start).slice(5, 7)}/${+GPS.dayKey(v.start).slice(8)} ${GPS.hm(v.start)}${v.rating ? ` · <span class="st">${'★'.repeat(v.rating)}</span>` : ''}</span>${v.note ? `<span class="tx" translate="no">${esc(v.note)}</span>` : ''}${(PH[v.id] || []).length ? `<span class="phr">${PH[v.id].slice(0, 4).map(u => `<img src="${u}" alt="">`).join('')}</span>` : ''}</button>`).join('');
}
// 舊版打卡（資料卡上的打卡紀錄）搬進行程：每筆變成一個停留點，照片搬到照片庫；原本的紀錄保留不刪
async function migrateLegacy() {
  if (typeof dbGet !== 'function' || typeof VIS === 'undefined') return;
  let n = 0;
  for (let i = 0; i < P.length; i++) {
    let l = []; try { l = await dbGet(vk(i)); } catch (e) { }
    for (let j = 0; j < l.length; j++) {
      const e = l[j], id = 'ck-' + vk(i) + '-' + j; if (e.vid || DB.visits.some(v => v.id === id) || DB.removed.includes(id)) continue;
      const m = DB.members.find(x => x.name === e.who) || TV.mem(DB.members, e.who) || DB.members[0], ll = e.gps || poiLL(i);
      const dm = /(\d{4})\D+(\d{1,2})\D+(\d{1,2})/.exec(e.d || ''), t = e.ts || (dm ? Date.parse(`${dm[1]}-${String(dm[2]).padStart(2, '0')}-${String(dm[3]).padStart(2, '0')}T12:00:00${OFF}`) : Date.now());
      DB.visits.push({ id, member: m.id, start: t, end: t, lat: +(+ll.lat).toFixed(6), lng: +(+ll.lng).toFixed(6), name: P[i][2], cat: catOfP(P[i]), rating: e.s || 0, note: e.t || '', url: '', src: 'checkin', ok: true, poi: i });
      if (e.ph && e.ph.length) await phPut(id, e.ph.filter(Boolean)); n++;
    }
  }
  if (n) { save(); refresh(); }
}

// ---------- 花費 ----------
function openSpend() {
  const xs = DB.expenses.slice().sort((a, b) => (xDay(a) + (a.t || 0)).localeCompare(xDay(b) + (b.t || 0)));
  const byCat = {}; xs.forEach(x => { (byCat[x.cat] = byCat[x.cat] || []).push(x); });
  const byDay = {}; xs.forEach(x => { (byDay[xDay(x)] = byDay[xDay(x)] || []).push(x); });
  const byCity = {}; xs.forEach(x => { const c = stayCity(xDay(x)) || 'other'; (byCity[c] = byCity[c] || []).push(x); });
  const byMem = {}; xs.forEach(x => { (byMem[x.member] = byMem[x.member] || []).push(x); });
  const tot = toTWD(sums(xs)) || 1;
  const bar = (k, l, col, name) => { const v = toTWD(sums(l)); return `<div class="sbar"><span class="bl">${name}</span><span class="bt"><i style="width:${Math.max(2, v / tot * 100)}%;background:${col}"></i></span><span class="bv">${money(v, 'TWD')}</span></div>`; };
  modal('mspend', `<div class="mh"><b>${ic('wallet')} 花費</b>${X_BTN('mspend')}</div>
    <div class="tot"><small>${L3(`全部（${xs.length} 筆）<br>換算台幣`, `All (${xs.length})<br>in NT$`, `全 ${xs.length} 件<br>台湾ドル換算`)}</small><div class="totv">${sumBig(sums(xs))}</div></div>
    ${xs.length ? `<div class="sh">依城市</div>${Object.entries(byCity).map(([c, l]) => bar(c, l, c !== 'other' ? '#' + new THREE.Color(cm[c].col).getHexString() : '#8a8f9c', c !== 'other' ? esc(cm[c].n) : '其他')).join('')}
    <div class="sh">依分類</div><div class="cats">${Object.entries(byCat).map(([k, l]) => { const c = XCAT[k] || XCAT.other; return `<span><i style="background:${c.col}"></i>${c.e} ${c.n} ${sumTxt(sums(l))}</span>`; }).join('')}</div>
    ${Object.keys(byMem).length > 1 ? `<div class="sh">依成員（誰付的）</div>${Object.entries(byMem).map(([m, l]) => bar(m, l, mem(m).col, esc(mem(m).name))).join('')}` : ''}` : ''}
    ${Object.entries(byDay).map(([k, l]) => `<div class="sh">${esc(dayLabel(k))}　${sumTxt(sums(l))}</div>${l.map(expRow).join('')}`).join('') || '<p class="empty">還沒有消費紀錄。<br>按右下角「消費」記一筆，可以拍收據。</p>'}
    <small class="mut">${L3(`換算匯率：1 歐元 ≈ NT$${fxOf('EUR')}、1 克朗 ≈ NT$${fxOf('CZK')}、1 福林 ≈ NT$${fxOf('HUF')}（可在「更多 › 設定」修改）。`, `Rates used: €1 ≈ NT$${fxOf('EUR')}, 1 Kč ≈ NT$${fxOf('CZK')}, 1 Ft ≈ NT$${fxOf('HUF')} (change them in More › Settings).`, `換算レート：1 ユーロ ≈ NT$${fxOf('EUR')}、1 コルナ ≈ NT$${fxOf('CZK')}、1 フォリント ≈ NT$${fxOf('HUF')}（「その他 › 設定」で変更できます）。`)}</small>${FAB}`);
}
function openExp(id) {
  const x = DB.expenses.find(e => e.id === id); if (!x) return;
  const c = XCAT[x.cat] || XCAT.other, L = x.line && LINES.find(l => l.id === x.line);
  const g = x.placeId ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(x.store)}&query_place_id=${encodeURIComponent(x.placeId)}` : x.addr ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(x.store + ' ' + x.addr)}` : null;
  modal('medit', `<div class="mh"><b>${c.e} ${esc(x.store)}</b>${X_BTN('medit')}</div>
    <small class="mut">${esc(x.day || xDay(x))}${x.t ? ' ' + GPS.hm(x.t) : ''} · ${esc(c.n)} · ${esc(mem(x.member).name)}${x.ppl ? ' · ' + L3(`${x.ppl} 人`, pl(x.ppl, 'person', 'people'), `${x.ppl} 人`) : ''}${x.pay ? ' · ' + esc(x.pay) : ''}</small>
    ${L ? `<div class="sug">${esc(L.n)}：${esc(x.from)} → ${esc(x.to)}</div>` : ''}
    ${x.items && x.items.length ? `<table class="rc">${x.items.map(i => `<tr class="${i[1] < 0 ? 'dc' : ''}"><td>${esc(i[0])}</td><td>${money(i[1], x.cur)}</td></tr>`).join('')}</table>` : ''}
    <div class="tot"><small>合計</small><div class="totv"><b>${money(x.total, x.cur)}</b>${x.cur !== 'TWD' ? `<small class="orig">≈ ${money(x.total * fxOf(x.cur), 'TWD')}</small>` : ''}</div></div>
    ${x.photo ? `<img class="rcimg" src="${x.photo}" alt="收據照片">` : ''}
    ${x.note ? `<p class="note">${esc(x.note)}</p>` : ''}
    ${g ? `<a class="btn ghost" href="${g}" target="_blank" rel="noopener">${ic('external-link')} 在 Google 地圖開啟（看評分、評論）</a>` : ''}
    <div class="rowb"><button class="btn danger ghost" onclick="APP.delExp('${x.id}')">${ic('trash-2')} 刪除</button>${x.lat != null ? `<button class="btn ghost" onclick="APP.close('medit');ISL.focusLL(${x.lat},${x.lng})">${ic('map-pin')} 在 3D 島上看</button>` : ''}<button class="btn" onclick="APP.newExp(null,'${x.id}')">${ic('pencil')} 編輯</button></div>`);
}
function newExp(day, id) {
  const dk = day || ST.day || GPS.dayKey(Date.now()), cityCur = CITY_CUR[stayCity(dk) || (typeof fc !== 'undefined' && fc) || 'v'] || 'EUR';
  const x = id ? DB.expenses.find(e => e.id === id) : { day: dk, cur: cityCur, cat: 'food', member: ST.show[0] };
  const tm = x.t ? GPS.hm(x.t) : ''; RCPH = x.photo || null;
  modal('medit', `<div class="mh"><b>${id ? '編輯消費' : '新增消費'}</b>${X_BTN('medit')}</div>
    <label class="btn ghost rcbtn">${ic('camera')} 拍收據<input type="file" accept="image/*" capture="environment" hidden onchange="APP.rcPhoto(this.files[0])"></label>
    <img id="ex-ph" class="rcimg" alt="收據照片" ${RCPH ? `src="${RCPH}"` : 'hidden'}>
    <small class="mut">照片只存在這台裝置；店名、金額請照收據填寫。</small>
    <label>店名／項目<input id="ex-s" value="${esc(x.store || '')}" required></label>
    <div class="rowb"><label style="flex:1">日期<input id="ex-d" type="date" value="${esc(/^d/.test(x.day || '') ? GPS.dayKey(Date.now()) : x.day || xDay(x))}"></label><label style="flex:1">時間（選填）<input id="ex-t" type="time" value="${tm}"></label></div>
    <div class="rowb"><label style="flex:1">金額<input id="ex-a" type="number" inputmode="decimal" step="any" value="${x.total ?? ''}" required></label><label style="flex:1">幣別<select id="ex-c">${CURS.map(c => `<option value="${c}" ${x.cur === c ? 'selected' : ''}>${CUR[c].n} ${CUR[c].s.trim()}</option>`).join('')}</select></label></div>
    <label>分類<select id="ex-k">${Object.entries(XCAT).map(([k, c]) => `<option value="${k}" ${x.cat === k ? 'selected' : ''}>${c.e} ${c.n}</option>`).join('')}</select></label>
    <label>誰付的<select id="ex-m">${DB.members.map(m => `<option value="${m.id}" ${x.member === m.id ? 'selected' : ''}>${esc(m.name)}</option>`).join('')}</select></label>
    <label>筆記<textarea id="ex-n" rows="2">${esc(x.note || '')}</textarea></label>
    <div class="rowb"><button class="btn" onclick="APP.saveExp(${id ? `'${id}'` : 'null'})">儲存</button></div>`);
}
let RCPH = null;
async function rcPhoto(f) { if (!f) return; try { RCPH = await shrink(f, 900); const p = $('#ex-ph'); p.src = RCPH; p.hidden = false; } catch (e) { toast('這張照片讀不出來，請換一張'); } }
function fieldErr(inp, msg) {
  inp.setAttribute('aria-invalid', 'true'); let e = inp.parentElement.querySelector('.ferr'); if (!e) { e = document.createElement('small'); e.className = 'ferr'; e.id = inp.id + '-err'; inp.parentElement.appendChild(e); inp.setAttribute('aria-describedby', e.id); }
  e.textContent = msg; inp.addEventListener('input', () => { inp.removeAttribute('aria-invalid'); e.remove(); }, { once: true });
}
function saveExp(id) {
  const store = $('#ex-s').value.trim(), amt = parseFloat($('#ex-a').value), bad = [];
  if (!store) bad.push([$('#ex-s'), '請填店名或項目']);
  if (!isFinite(amt)) bad.push([$('#ex-a'), '請填金額（數字）']);
  if (bad.length) { bad.forEach(([el, m]) => fieldErr(el, m)); bad[0][0].focus(); return; }
  const day = $('#ex-d').value, tm = $('#ex-t').value;
  const x = id ? DB.expenses.find(e => e.id === id) : { id: uid(), src: 'manual' };
  Object.assign(x, { store, day, t: tm ? Date.parse(`${day}T${tm}:00${OFF}`) : null, total: amt, cur: $('#ex-c').value, cat: $('#ex-k').value, member: $('#ex-m').value, note: $('#ex-n').value, edited: true }); if (RCPH) x.photo = RCPH;
  if (!id) DB.expenses.push(x);
  save(); closeM('medit'); if (!$('#mspend').hidden) openSpend(); reopen();
}
async function delExp(id) { if (!await ask('刪除這筆消費？', '刪除')) return; DB.expenses = DB.expenses.filter(x => x.id !== id); DB.removed.push(id); save(); closeM('medit'); if (!$('#mspend').hidden) openSpend(); reopen(); }

// ---------- 匯入、成員、設定 ----------
function openImport() {
  closeM('mtrip');
  modal('mimp', `<div class="mh"><b>${ic('upload')} 匯入 GPS／時間軸</b>${X_BTN('mimp')}</div>
    <label>這些檔案屬於<select id="im-m">${DB.members.map(m => `<option value="${m.id}">${esc(m.name)}</option>`).join('')}</select></label>
    <label class="up">選擇檔案（可多選）<input id="im-f" type="file" multiple accept=".fit,.FIT,.gpx,.tcx,.json,.zip,application/json,application/zip,application/gpx+xml"></label>
    <small class="mut">${L3('支援：Garmin 的 FIT（或 Garmin Connect「匯出原始檔」的 ZIP）、GPX、TCX；Google 時間軸匯出的 JSON。檔案只在這台裝置上處理，不會上傳。停留點會自動對到島上的景點和餐廳，城際火車會對到 RegioJet／ÖBB 路線。', 'Supported: Garmin FIT (or the ZIP from Garmin Connect "Export Original"), GPX, TCX, and the JSON from a Google Timeline export. Files are processed only on this device and never uploaded. Stops are matched to the island\'s sights and restaurants, and intercity trains to the RegioJet / ÖBB lines.', '対応：Garmin の FIT（Garmin Connect の「オリジナルをエクスポート」で得た ZIP も可）、GPX、TCX、Google タイムラインを書き出した JSON。ファイルはこの端末内だけで処理され、アップロードされません。立ち寄り先は島の観光地やレストランに、都市間の列車は RegioJet／ÖBB の路線に自動で対応づけます。')}</small>
    <pre id="im-log"></pre>`);
  $('#im-f').onchange = async e => {
    const files = [...e.target.files]; if (!files.length) return;
    $('#im-log').textContent = '處理中…';
    const log = await importFiles(files, $('#im-m').value);
    $('#im-log').textContent = log.join('\n') + '\n\n完成。到「行程」查看每一天。';
    e.target.value = '';
  };
}
function openMembers() {
  modal('mmem', `<div class="mh"><b>${ic('users')} 成員</b>${X_BTN('mmem')}</div>
    ${DB.members.map(m => `<div class="mrow"><input type="color" value="${m.col}" onchange="APP.setMem('${m.id}','col',this.value)" aria-label="${L3(`${esc(m.name)} 的路線顏色`, `${esc(m.name)}'s route colour`, `${esc(m.name)} のルートの色`)}"><input value="${esc(m.name)}" onchange="APP.setMem('${m.id}','name',this.value)" aria-label="成員名稱"><small>${nStops(DB.visits.filter(v => v.member === m.id).length)}</small>${DB.members.length > 1 ? `<button class="xb" onclick="APP.delMem('${m.id}')" aria-label="${L3('刪除成員 ', 'Delete member ', 'メンバーを削除：')}${esc(m.name)}">${ic('trash-2')}</button>` : ''}</div>`).join('')}
    <div class="rowb"><input id="nm-n" placeholder="新成員名稱" aria-label="新成員名稱"><button class="btn" onclick="APP.addMem()">${ic('plus')} 新增</button></div>
    <small class="mut">每位成員可以匯入自己的 GPS 檔、打卡、記消費。島上一次最多顯示 2 位成員的路線，在「行程」勾選。</small>`);
}
function setMem(id, k, val) { const m = mem(id); m[k] = k === 'name' ? (val.trim() || m.name) : val; save(); refresh(); }
function addMem() { const n = $('#nm-n').value.trim(); if (!n) return; const used = DB.members.map(m => m.col); DB.members.push({ id: uid(), name: n, col: MEMBER_COLORS.find(c => !used.includes(c)) || '#888888' }); save(); openMembers(); }
async function delMem(id) {
  const n = DB.visits.filter(v => v.member === id).length + DB.tracks.filter(t => t.member === id).length;
  if (!await ask(L3(`刪除成員「${mem(id).name}」${n ? '以及這位成員的所有 GPS 資料與打卡' : ''}？`, `Delete member "${mem(id).name}"${n ? ' and all of their GPS data and check-ins' : ''}?`, `メンバー「${mem(id).name}」${n ? 'と、その GPS データとチェックインをすべて' : 'を'}削除しますか？`), '刪除')) return;
  DB.members = DB.members.filter(m => m.id !== id); DB.removed.push(id);
  for (const k of ['tracks', 'visits', 'moves']) DB[k] = DB[k].filter(x => x.member !== id);
  ST.show = ST.show.filter(x => x !== id); if (!ST.show.length) ST.show = [DB.members[0].id];
  save(); saveUI(); refresh(); openMembers();
}
function openSet(sec) {
  const wc = document.documentElement.classList.contains('wc'), ink = typeof S2INK !== 'undefined' && S2INK, lang = (window.I18N && I18N.lang) || 'zh';
  modal('mset', `<div class="mh"><b>${ic('settings')} 設定</b>${X_BTN('mset')}</div>
    <div class="sh">畫風</div>
    <div class="eseg" role="radiogroup" aria-label="畫風">${[['0', '一般', '原本的 3D 畫法'], ['1', '水彩', '紙紋＋淡彩']].map(([k, n, d]) => `<label class="${(wc ? '1' : '0') === k ? 'on' : ''}"><input type="radio" name="sk" value="${k}" ${(wc ? '1' : '0') === k ? 'checked' : ''} onchange="APP.setSketch('${k}')"><b>${n}</b><small>${d}</small></label>`).join('')}</div>
    <label class="sndopt"><input type="checkbox" ${ink ? 'checked' : ''} onchange="setInk(this.checked)"> 水彩畫風加深色墨線（預設關閉）</label>
    <div class="sh">語言</div>
    <div class="eseg" role="radiogroup" aria-label="語言">${[['zh', '繁體中文'], ['en', 'English'], ['ja', '日本語']].map(([k, n]) => `<label class="${lang === k ? 'on' : ''}"><input type="radio" name="lg" value="${k}" ${lang === k ? 'checked' : ''} onchange="I18N.set('${k}')"><b>${n}</b></label>`).join('')}</div>
    <small class="mut">切換語言會重新載入頁面，行程資料不受影響。</small>
    <div class="sh" id="set-snd">聲音</div>
    ${soundBox()}
    <div class="sh">匯率（1 單位外幣 = 多少台幣）</div>
    ${['EUR', 'CZK', 'HUF'].map(c => `<label>${CUR[c].n}（${CUR[c].where}）<input id="fx-${c}" type="number" inputmode="decimal" step="0.0001" min="0" value="${fxOf(c)}"></label>`).join('')}
    <small class="mut">${DB.fx && DB.fx.t ? L3(`你在 ${GPS.dayKey(DB.fx.t)} 更新過匯率。`, `You updated the rates on ${GPS.dayKey(DB.fx.t)}. `, `${GPS.dayKey(DB.fx.t)} にレートを更新しました。`) : '預設為 2026 年 12 月的大約匯率，出發前請依銀行牌告更新。'}花費總額會依這些匯率換算成台幣，原幣別顯示在旁邊小字。</small>
    <div class="rowb"><button class="btn" onclick="APP.saveFx()">${ic('check')} 儲存匯率</button></div>
    ${typeof NATpanel === 'function' ? `<div class="sh">檢查</div><button class="btn ghost" style="width:100%" onclick="APP.close('mset');NATpanel(true)">${ic('list-checks')} 自然現象檢查（天氣、日夜、穿著、街頭人潮）</button>` : ''}`);
  if (sec === 'snd') setTimeout(() => { const e = $('#set-snd'); if (e) e.scrollIntoView({ block: 'start' }); }, 60);
}
function setSketch(k) { ISL.setSketch(k === '1'); document.querySelectorAll('.eseg[aria-label="畫風"] label').forEach(l => l.classList.toggle('on', l.querySelector('input').value === k)); }
// 聲音：總開關、環境音與音樂、景點英文語音介紹、音量、語音選擇（寫回島上原本的聲音設定元件，沿用原本的音訊程式）
function soundBox() {
  if (typeof SND === 'undefined') return '<small class="mut">這個版本沒有聲音。</small>';
  const on = SND.on, vs = $('#snd-voice'), st = ($('#snd-st') || {}).textContent || '';
  return `<div class="sndbox2" data-snd><label class="chk big"><input type="checkbox" ${on ? 'checked' : ''} onchange="APP.sound(this.checked)"> ${ic(on ? 'volume-2' : 'volume-x')} <b>${on ? '聲音開啟' : '聲音關閉'}</b></label>
    <div class="sndopt"${on ? '' : ' hidden'}>
    <label class="chk"><input type="checkbox" ${SND.amb ? 'checked' : ''} onchange="APP.sndOpt('amb',this.checked)"> 環境音與音樂（街道、噴泉、各城主題曲）</label>
    <label class="chk"><input type="checkbox" ${SND.voc ? 'checked' : ''} onchange="APP.sndOpt('voc',this.checked)"> 點景點時的英文語音介紹</label>
    <label class="volrow">音量<input type="range" min="0" max="100" value="${Math.round(SND.vol * 100)}" oninput="APP.sndOpt('vol',+this.value)" aria-label="音量"><b class="volv">${Math.round(SND.vol * 100)}%</b></label>
    ${vs && vs.options.length > 1 ? `<label>英文語音<select onchange="APP.sndOpt('voice',this.value)">${[...vs.options].map(o => `<option value="${esc(o.value)}" ${o.value === vs.value ? 'selected' : ''}>${esc(o.textContent)}</option>`).join('')}</select></label>` : ''}</div>
    ${/不支援/.test(st) ? `<small class="mut">${esc(st)}</small>` : on ? '' : '<small class="mut">開啟後會播放各城的環境音和主題曲；點景點會用英文語音介紹。</small>'}</div>`;
}
function sndRedraw() { document.querySelectorAll('[data-snd]').forEach(el => { el.outerHTML = soundBox(); }); const b = $('#sndBtn'); if (b && typeof SND !== 'undefined') { b.innerHTML = ic(SND.on ? 'volume-2' : 'volume-x'); b.classList.toggle('on', SND.on); b.setAttribute('aria-label', SND.on ? '聲音開啟，點一下關閉' : '聲音關閉，點一下開啟'); } }
function sound(on) { if (typeof SND !== 'undefined' && SND.on !== on && typeof toggleSound === 'function') toggleSound(); sndRedraw(); if (on) setTimeout(sndRedraw, 900); /* 語音清單在開啟後才載入 */ }
function sndOpt(k, v) {
  const el = $(k === 'amb' ? '#snd-amb' : k === 'voc' ? '#snd-voc' : k === 'vol' ? '#snd-vol' : '#snd-voice'); if (!el) return;
  if (k === 'amb' || k === 'voc') { el.checked = v; el.dispatchEvent(new Event('change')); }
  else { el.value = v; el.dispatchEvent(new Event(k === 'vol' ? 'input' : 'change')); if (k === 'vol') document.querySelectorAll('.volv').forEach(b => b.textContent = v + '%'); }
}
function saveFx() {
  const fx = {}; for (const c of ['EUR', 'CZK', 'HUF']) { const el = $('#fx-' + c), r = parseFloat(el.value); if (!(r > 0 && r < 1000)) { fieldErr(el, '請輸入大於 0 的數字'); el.focus(); return; } fx[c] = r; }
  DB.fx = Object.assign(fx, { t: Date.now() }); save(); toast('匯率已更新'); closeM('mset'); refresh();
}
function openData() {
  modal('mdata', `<div class="mh"><b>${ic('database')} 資料</b>${X_BTN('mdata')}</div>
    <p class="note"><b>${bkTxt()}</b><br>${(() => { const a = nItems(), b = Object.values(PH).reduce((x, l) => x + l.length, 0); return L3(`資料存在這台裝置的瀏覽器裡（${a} 筆、${b} 張照片）。換裝置或清除瀏覽器資料前，請先備份。`, `Your data is stored in this device's browser (${pl(a, 'record', 'records')}, ${pl(b, 'photo', 'photos')}). Back up before changing devices or clearing browser data.`, `データはこの端末のブラウザに保存されています（${a} 件、写真 ${b} 枚）。端末を替える前やブラウザのデータを消す前にバックアップしてください。`); })()}</p>
    <div class="sh">備份</div>
    <label class="chk"><input type="checkbox" id="bk-ph" checked> 包含照片（檔案會比較大）</label>
    <div class="rowb">${window.self === window.top ? `<button class="btn ghost" onclick="APP.backup()">${ic('download')} 下載備份檔</button>` : ''}<button class="btn" onclick="APP.copyBk()">${ic('copy')} 複製備份內容</button></div>
    ${window.self === window.top ? '' : '<small class="mut">預覽頁不能下載檔案，請用「複製備份內容」，貼到記事本或寄給自己保存。</small>'}
    <div class="sh">還原</div>
    <div class="rowb"><label class="btn ghost">${ic('folder-open')} 從檔案還原<input type="file" accept=".json,application/json" hidden onchange="APP.restoreFile(this.files[0])"></label></div>
    <textarea id="bk-t2" rows="3" placeholder="要還原時，把備份內容貼在這裡，再按「從貼上的內容還原」" aria-label="備份內容"></textarea>
    <div class="rowb"><button class="btn ghost" onclick="APP.restoreTxt()">從貼上的內容還原</button></div>
    <small class="mut" id="savest"></small>
    <div class="danger-zone"><div class="sh">清除資料</div>
      <small class="mut">${L3('會刪掉這台裝置上的所有行程、照片、評論、消費、成員設定，無法復原。要清除請在下面輸入「清除」。', `This deletes every trip, photo, review, expense and member setting on this device, and can't be undone. To go ahead, type ${WIPEW} below.`, `この端末の旅程・写真・レビュー・支出・メンバー設定がすべて消え、元に戻せません。消去するには下に「${WIPEW}」と入力してください。`)}</small>
      <label>確認文字<input id="wipe-t" placeholder="${WIPEW}" autocomplete="off" translate="no" oninput="document.getElementById('wipe-b').disabled=this.value.trim()!=='${WIPEW}'"></label>
      <div class="rowb"><button class="btn danger ghost" id="wipe-b" disabled onclick="APP.wipe()">${ic('trash-2')} 清除這台裝置上的所有資料</button></div></div>`);
}
// ---------- 地圖上的「圖層」：天氣（影響島上行人與騎車的人的穿著）、時間、標籤 ----------
const WK = { auto: '📡 當地預報', sun: '☀ 晴', cloud: '☁ 多雲', rain: '☂ 雨', snow: '❄ 雪' };
const WEARN = { snow: '零下或下雪：大衣、圍巾、毛線帽', cold: '冷：大衣、圍巾', rain: '下雨：雨衣或雨傘', mild: '涼：長袖', warm: '暖：短袖' };
function wearTxt(id) { if (typeof wearState !== 'function') return ''; const s = Object.assign({}, wearState(id)); if (typeof PFS !== 'undefined' && PFS.wmode === 'manual') { const k = PFS.weather; s.rain = k === 'rain'; if (k === 'snow') { s.key = 'snow'; s.rain = false; } else if (s.key === 'snow') s.key = 'cold'; if (k === 'rain' && !s.coat) s.key = 'rain'; } /* 手動指定天氣時直接依指定的天氣寫，不等天氣漸變（原本會落後一次切換） */ if (s.rain && s.windy) return '強風加雨：雨衣（風大撐不住傘）'; if (s.rain && s.coat && s.key !== 'snow') return '冷又下雨：大衣、圍巾，撐傘或穿雨衣'; return WEARN[s.key] || ''; }
function layers(open) {
  const p = $('#layerP'), on = open == null ? p.hidden : open; p.hidden = !on; $('#layerBtn').setAttribute('aria-expanded', on);
  if (!on) return;
  const N = typeof NAT !== 'undefined' ? NAT : null, man = typeof PFS !== 'undefined' && PFS.wmode === 'manual', cur = man ? PFS.weather : 'auto';
  const cities = CT.filter(c => !fc || c.id === fc); p.dataset.fc = fc || '';
  const L = N && N.local ? N.local() : null, hm = L ? N.hm(L.h) : '';
  p.innerHTML = `<div class="sh">天氣與穿著</div>
    <div class="wxseg" role="radiogroup" aria-label="天氣">${Object.entries(WK).map(([k, n]) => `<button type="button" role="radio" aria-checked="${cur === k}" class="${cur === k ? 'on' : ''}" onclick="APP.setWx('${k}')">${n}</button>`).join('')}</div>
    <div class="wxlist">${cities.map(c => { const w = N && N.wx[c.id] || {}; return `<div><b>${esc(c.n)}</b><span>${N ? N.KN[N.kindOf(c.id)] : ''}${w.t != null && !man ? ' ' + Math.round(w.t) + '°C' : ''}</span><small>${ic('shirt')} ${esc(wearTxt(c.id) || '—')}</small></div>`; }).join('')}</div>
    <small class="mut">${man ? '手動指定全島天氣（預覽用）。' : N && N.src === 'forecast' ? '依 Open-Meteo 各城當地預報，每 30 分鐘更新；島上行人和騎車的人會依氣溫、雨雪換穿著。' : (window.self !== window.top ? '這個預覽頁不能連到天氣預報網站，先依當月氣候推估；放在 GitHub 的版本會用各城當地預報。也可以在上面手動指定天氣。' : '暫時拿不到預報，先依當月氣候推估；連上網路後會自動改用預報。')}</small>
    <div class="sh" id="lt-sec">時間</div>
    ${timeBox()}
    <div class="sh">顯示</div>
    <label class="chk"><input type="checkbox" ${$('#labels').style.display === 'none' ? '' : 'checked'} onchange="ISL.showLabels(this.checked)"> 地名、景點標籤</label>
    <label class="chk"><input type="checkbox" ${typeof paused !== 'undefined' && paused ? 'checked' : ''} onchange="APP.pause(this.checked)"> 暫停島上的動態（行人、車輛）</label>
    <div class="sh">聲音</div>${soundBox()}`;
}
// 時間：拉桿設定中歐當地鐘點，島上的太陽、天色、路燈、人潮立刻換成那個時間；「現在」回到即時
const hh = h => { h = ((h % 24) + 24) % 24; const m = Math.round(h * 4) * 15, H = Math.floor(m / 60) % 24; return String(H).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); };
const TPRE = [[7.5, '清晨'], [12, '中午'], [16.25, '黃昏'], [21, '夜晚']];
function timeBox() {
  const h = ISL.hour(), man = ISL.manualHour();
  return `<div id="lt-box"><div class="timebox">${ic('sun')}<input type="range" id="lt-tm" min="0" max="24" step=".25" value="${h.toFixed(2)}" oninput="APP.setHour(+this.value,1)" aria-label="島上的時間（當地）"><b id="lt-tl">${hh(h)}</b>${ic('moon')}</div>
    <div class="tpre">${TPRE.map(([v, n]) => `<button type="button" class="${man && Math.abs(h - v) < .13 ? 'on' : ''}" onclick="APP.setHour(${v})">${n} ${hh(v)}</button>`).join('')}<button type="button" class="${man ? '' : 'on'}" onclick="APP.setHour(null)">${ic('clock')} 現在</button></div>
    <small class="mut" id="lt-st">${man ? '島上顯示你設定的時間；天色、陽光、路燈和街上人潮都會跟著變。按「現在」回到即時。' : '島上跟著中歐當地時間自動變化。'}</small></div>`;
}
// drag：拉桿拖曳中只更新文字，放開或按按鈕才重畫整區
function setHour(h, drag) {
  ISL.setHour(h, true);
  if (drag) { const t = $('#lt-tl'); if (t) t.textContent = hh(h); const st = $('#lt-st'); if (st) st.textContent = '島上顯示你設定的時間；天色、陽光、路燈和街上人潮都會跟著變。按「現在」回到即時。'; document.querySelectorAll('#lt-box .tpre button').forEach((b, i) => b.classList.toggle('on', i < TPRE.length && Math.abs(h - TPRE[i][0]) < .13)); }
  else { const bx = $('#lt-box'); if (bx) bx.outerHTML = timeBox(); }
  timePill();
}
function timeOpen() { layers(true); const e = $('#lt-sec'); if (e) e.scrollIntoView({ block: 'start' }); }
function timePill() {
  const b = $('#timeBtn'); if (!b) return; const h = ISL.hour(), man = ISL.manualHour(), night = ISL.sunUp ? !ISL.sunUp(h) : (h < 7 || h >= 17);
  // 圖示跟著現在看的城市的天氣；晴天看日夜
  const wk = typeof NAT !== 'undefined' && NAT.kindOf ? (typeof fc !== 'undefined' && fc ? NAT.kindOf(fc) : NAT.majority()) : 'sun', wi = { cloud: night ? 'cloud' : 'cloud-sun', fog: 'cloud-fog', rain: 'cloud-rain', snow: 'cloud-snow' }[wk] || (night ? 'moon' : 'sun');
  timePill.k = wk + (typeof fc !== 'undefined' ? fc : ''); b.dataset.wx = wk;
  b.innerHTML = `${ic(wi)}<b>${hh(h)}</b>`; b.classList.toggle('man', man);
  b.setAttribute('aria-label', (man ? '島上時間（已設定）' : '島上時間（現在）') + ' ' + hh(h) + '，點一下調整');
}
function setWx(k) { if (typeof PFS === 'undefined') return; if (k === 'auto') PFS.wmode = 'auto'; else { PFS.wmode = 'manual'; PFS.weather = k; } if (typeof WEAR !== 'undefined') WEAR.t = -9; setTimeout(() => layers(true), 60); }
function pause(on) { if (typeof togglePause === 'function' && paused !== on) togglePause(); }
async function bkPayload(withPh) { const d = JSON.parse(JSON.stringify(DB)); if (withPh) d.photos = PH; return JSON.stringify(d); }
async function backup() { const txt = await bkPayload($('#bk-ph') ? $('#bk-ph').checked : true), blob = new Blob([txt], { type: 'application/json' }); const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `eu-trip-backup-${GPS.dayKey(Date.now())}.json`; document.body.appendChild(a); a.click(); a.remove(); bkMark(); }
async function copyBk() {
  const txt = await bkPayload($('#bk-ph') ? $('#bk-ph').checked : true);
  try { await navigator.clipboard.writeText(txt); bkMark(); { const kb = Math.round(txt.length / 1024); toast(L3(`備份內容已複製（${kb} KB），請貼到記事本或寄給自己保存`, `Backup copied (${kb} KB). Paste it into a note or email it to yourself.`, `バックアップをコピーしました（${kb} KB）。メモに貼るか自分宛てにメールして保管してください。`)); } }
  catch (e) { const t = $('#bk-t2'); t.value = txt; t.select(); bkMark(); toast('無法自動複製，內容已放在下方文字框，請手動全選複製'); }
}
async function restoreData(txt) {
  let d; try { d = JSON.parse(txt); if (!d || !Array.isArray(d.members)) throw 0; } catch (e) { toast('這不是有效的備份內容'); return; }
  if (!await ask('用備份內容取代目前的資料？', '還原')) return;
  const ph = d.photos || {}; delete d.photos;
  DB = d; for (const k of KINDS) DB[k] = DB[k] || []; DB.removed = DB.removed || []; TRIPX.start = /^\d{4}-\d\d-\d\d$/.test(DB.start || '') ? DB.start : null; ST.day = null;
  TV.fix(DB.members, 'name'); ST.show = fixShow(ST.show); saveUI();
  for (const id in ph) await phPut(id, ph[id]);
  save(); refresh(); closeM('mdata'); toast('已還原');
}
async function restoreFile(f) { if (f) restoreData(await f.text()); }
function restoreTxt() { restoreData($('#bk-t2').value.trim()); }
async function wipe() { if ($('#wipe-t').value.trim() !== WIPEW) { fieldErr($('#wipe-t'), L3('請輸入「清除」兩個字', `Please type ${WIPEW}`, `「${WIPEW}」と入力してください`)); $('#wipe-t').focus(); return; } localStorage.removeItem(KEY); for (const id of Object.keys(PH)) await phPut(id, null); DB = load(); ST.show = fixShow(ST.show); saveUI(); save(); refresh(); closeM('mdata'); toast('已清除'); }

// ---------- 城市（地區）選單、搜尋 ----------
const AREAG = [['捷克', ['p', 'c']], ['奧地利', ['v']], ['斯洛伐克', ['k']], ['匈牙利', ['b']]];
let curArea = null;
function areaPanel(open) {
  const p = $('#areaP'), on = open == null ? p.hidden : open; p.hidden = !on; $('#areaBtn').setAttribute('aria-expanded', on); if (!on) return;
  const b = (a, lbl) => `<button class="${curArea === a ? 'on' : ''}" aria-pressed="${curArea === a}" onclick="APP.area(${a ? `'${a}'` : 'null'})" ${a ? `style="--cc:#${new THREE.Color(cm[a].col).getHexString()}"` : ''}>${lbl || `<i class="cdot"></i>${esc(cm[a].n)}<small>${esc(cm[a].en)}</small>`}</button>`;
  p.innerHTML = b(null, `${ic('globe')} 全景（五座城市）`) + AREAG.map(([g, l]) => `<div class="ag"><div class="sh">${g}</div><div class="agb">${l.map(a => b(a)).join('')}</div></div>`).join('');
  p.querySelector('button.on, button')?.focus();
}
function pickArea(a) { curArea = a; ISL.focus(a); $('#areaBtn span').textContent = a ? cm[a].n : '全景'; areaPanel(false); }
function cityList(id) { curArea = id; $('#areaBtn span').textContent = cm[id].n; if (typeof goCity === 'function') goCity(id); $('#gcard').hidden = true; }
function search() { if (typeof toggleIndex === 'function') { toggleIndex(true); setTimeout(() => { const q = $('#q'); if (q) q.focus(); }, 300); } }

// ---------- 啟動 ----------
window.APP = { setStart, tryClose, tab, openMore, drawer, openTrip, openDay, closeDay, clearDay, toggleShow, play: playDay, stopPlay, mapFull, editVisit, saveVisit, delVisit, editMove, saveMove, star,
  openSpend, openExp, newExp, saveExp, delExp, openImport, openMembers, setMem, addMem, delMem, openSet, backup, copyBk, restoreFile, restoreTxt, wipe, close: tryClose, forceClose: closeM,
  review, reviewDo, openData, setSketch, saveFx, openPhoto, layers, rcPhoto, area: pickArea, areaPanel, cityList, search, checkin, saveCheckin, ckGps, phAdd, phDel, setWx, pause, setHour, timeOpen, sndOpt, sound,
  _test: { DB: () => DB, refresh, importFiles, PH } };
function loadFail(why) {
  const l = $('#loading'); if (l) l.remove();
  document.body.classList.add('no3d');
  const f = $('#failbar'); f.innerHTML = `${ic('triangle-alert')}<span><b>3D 地圖無法載入</b>　${esc(why)} 行程、花費和平面地圖照常可用。</span><button class="mini" onclick="location.reload()">${ic('refresh-cw')} 重新載入</button><button class="xb" onclick="document.getElementById('failbar').hidden=true" aria-label="關閉">${ic('x')}</button>`; f.hidden = false;
}
function stubISL() { const o = {}; return new Proxy(o, { get: (t, k) => k in t ? t[k] : k === 'toIsland' ? () => [] : k === 'quality' ? () => 'std' : k === 'hour' ? () => 12 : () => { }, set: (t, k, v) => { t[k] = v; return true; } }); }
function boot() {
  const ok3d = !!window.ISL;
  if (!ok3d) { window.ISL = stubISL(); loadFail('這台裝置或瀏覽器無法啟動 3D 繪圖（WebGL）。'); }
  else { const l = $('#loading'); if (l) { l.classList.add('done'); setTimeout(() => l.remove(), 600); } }
  { const h = $('#hint'); let seen = false; try { seen = !!localStorage.getItem('eu_hint4'); } catch (e) { }
    const gone = () => { h.classList.add('gone'); try { localStorage.setItem('eu_hint4', '1'); } catch (e) { } };
    if (seen || !ok3d) h.hidden = true;
    else { h.textContent = TOUCH ? '單指拖曳移動 · 雙指縮放、旋轉 · 兩指上下滑調俯角 · 點城市看當地地圖' : '拖曳移動 · 滾輪縮放 · 右鍵拖曳旋轉 · 點城市看當地地圖'; h.classList.remove('gone'); setTimeout(gone, 9000); $('#c').addEventListener('pointerdown', () => setTimeout(gone, 1500), { once: true }); } }
  ISL.onPick = d => d.visit ? editVisit(d.visit) : d.exp && openExp(d.exp);
  $('#areaBtn').innerHTML = `${ic('globe')}<span>全景</span>${ic('chevron-down')}`;
  document.addEventListener('pointerdown', e => { for (const [b, p, f] of [['#areaBtn', '#areaP', areaPanel], ['#layerBtn', '#layerP', layers]]) if (!$(p).hidden && !e.target.closest(p) && !e.target.closest(b)) f(false); });
  document.querySelectorAll('dialog.modal').forEach(m => {
    m.addEventListener('click', e => { if (e.target === m && m.id !== 'mask') tryClose(m.id); });
    m.addEventListener('cancel', e => { e.preventDefault(); if (m.id === 'mask') $('#ask-n') && $('#ask-n').click(); else tryClose(m.id); });
  });
  addEventListener('keydown', e => { if (e.key !== 'Escape' || document.querySelector('dialog[open]')) return; if (!$('#areaP').hidden) areaPanel(false); else if (!$('#layerP').hidden) layers(false); else if (!$('#gcard').hidden) $('#gcard').hidden = true; });
  ISL.onHeading = th => { const n = $('#compass i'); if (n) n.style.transform = `rotate(${th}rad)`; };
  ISL.onArrive = id => { const g = $('#gcard'), c = cm[id]; if (!c) { g.hidden = true; return; } const n = P.filter(p => p[0] === id && p[1] !== 'w').length; g.innerHTML = `<button onclick="APP.cityList('${id}')">${ic('landmark')} <b>${esc(c.n)}</b> <span>${L3(`${n} 個景點・餐廳・交通`, `${n} sights, restaurants & transport`, `観光地・レストラン・交通 ${n} 件`)} ›</span></button><button class="gx" onclick="document.getElementById('gcard').hidden=true" aria-label="關閉">${ic('x')}</button>`; g.hidden = false; clearTimeout(g._t); g._t = setTimeout(() => g.hidden = true, 10000); };
  // 景點資料卡的「打卡」改用新的打卡表單；打卡紀錄改顯示照片與評論
  window.openCk = checkin; window.renderCk = renderCkNew;
  // 在地圖上直接點城市（原本的 goCity）時，頂部的城市選單跟著換名字
  if (typeof chips === 'function') { const ch0 = chips; window.chips = function () { const r = ch0.apply(this, arguments); const id = typeof fc !== 'undefined' ? fc : null; if (id !== curArea && (!id || cm[id])) { curArea = id; const sp = $('#areaBtn span'); if (sp) sp.textContent = id ? cm[id].n : '全景'; } return r; }; }
  timePill(); setInterval(timePill, 30000);
  if (ok3d && Math.min(innerWidth, innerHeight) <= 480) CT.forEach(c => { const n = c.l && c.l.firstChild; if (n && n.nodeType === 3 && n.data.length > 9 && n.data.includes('・')) { const [a, z] = n.data.split('・'); n.data = a + '・'; n.after(document.createElement('br'), z); } }); // 手機上太長的日文城名分兩行，五個城名才放得下
  if (ok3d && !fc) { EUhome(1); ISL.onHeading(th); } // 按鈕都填好了才量位置；這時載入畫面還蓋著，不會先看到舊角度
  setInterval(() => { if (typeof NAT === 'undefined' || !NAT.kindOf) return; const f = typeof fc !== 'undefined' ? fc : ''; if ((f ? NAT.kindOf(f) : NAT.majority()) + f !== timePill.k) timePill(); }, 1000); // 換城市、換天氣時圖示跟著換
  setInterval(() => { const p = $('#layerP'); if (p && !p.hidden && (typeof fc !== 'undefined' ? fc || '' : '') !== (p.dataset.fc || '')) layers(true); }, 700); /* 圖層面板開著時換了城市（點城市、開活動卡），面板裡的城市天氣與穿著跟著換，不會停在上一個城市 */
  refresh();
  bkCheck();
  phLoadAll().then(migrateLegacy).then(refresh);
}
const boot2 = () => requestAnimationFrame(() => setTimeout(boot, 30));
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot2); else boot2();
})();
