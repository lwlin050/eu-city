// eu_trip.js — 中歐旅遊島的行程資料層（比照東京島 data.js）：日期、城市經緯度、城際路線、分類、座標換算。
// 島上的城市是依「各城真實距離（公里）」排版（data.js 的 GEO＋prj）；這裡把 GPS 經緯度換成同一套座標，路線和停留點才會落在對的景點旁邊。
const TRIPX = {
  title: '中歐旅遊島', days: 17, start: null, tz: 'Europe/Prague', // start：出發日由使用者在自己的裝置上填，不寫在程式裡
  // 第幾天到第幾天在哪座城市、哪一天搭車
  stay: [[1, 4, 'p'], [5, 9, 'v'], [10, 13, 'b'], [14, 17, 'p']],
  rides: [{ day: 5, from: '布拉格', to: '維也納' }, { day: 10, from: '維也納', to: '布達佩斯' }, { day: 14, from: '布達佩斯', to: '布拉格' }]
};
// 城市錨點：真實經緯度 ↔ 島上 GEO 座標（公里，東＋北＋）。用最小平方法求每座城市的原點與比例，避免單一錨點的誤差。
const CITY_ANCHOR = {
  p: [[50.08750, 14.42120, 0, 0], [50.09090, 14.40050, -1.49, .38], [50.08650, 14.41140, -.71, -.11], [50.07900, 14.43050, .69, -.94], [50.08710, 14.42770, .46, -.06], [50.07550, 14.41400, -.52, -1.33], [50.06420, 14.41810, -.24, -2.56]],
  v: [[48.20849, 16.37315, 0, 0], [48.20660, 16.36550, -.55, -.3], [48.20300, 16.36930, -.2, -.62], [48.20380, 16.36170, -.95, -.58], [48.19820, 16.37180, .12, -1.25], [48.19150, 16.38090, 1.35, -1.8], [48.18490, 16.31220, -4.6, -2.4], [48.21080, 16.35720, -1.15, .18]],
  b: [[47.50710, 19.04560, .05, 1.15], [47.50220, 19.03480, -.75, .42], [47.51890, 19.08190, 2.75, 2.15], [47.51490, 19.07790, 2.45, 1.75], [47.50090, 19.05390, .55, .3], [47.48700, 19.05830, .82, -1.42], [47.49610, 19.03980, -.62, -.38], [47.49890, 19.04360, -.15, 0]],
  k: [[48.14350, 17.10770, 0, 0], [48.14210, 17.10000, -.62, -.22], [48.14160, 17.10470, -.35, -.18], [48.14480, 17.10660, -.12, .15], [48.14360, 17.11630, .95, -.15], [48.13860, 17.10500, -.32, -.92]],
  c: [[48.81056, 14.31510, 0, 0], [48.81262, 14.31495, -.34, .5], [48.80980, 14.31620, .06, -.16], [48.80700, 14.32180, .45, -.62]]
};
const kmDist = (a, b, c, d) => { const r = Math.PI / 180, x = (d - b) * r * Math.cos((a + c) / 2 * r), y = (c - a) * r; return Math.hypot(x, y) * 6371; };
// 每座城市：中心經緯度＋把「真實公里」換成「GEO 單位」的比例 s 與位移 (tx, ty)
const CITYX = (() => {
  const o = {};
  for (const id in CITY_ANCHOR) {
    const A = CITY_ANCHOR[id], lat0 = A[0][0], lng0 = A[0][1], kx = 111.32 * Math.cos(lat0 * Math.PI / 180), ky = 110.54;
    const P = A.map(a => [(a[1] - lng0) * kx, (a[0] - lat0) * ky, a[2], a[3]]), n = P.length;
    const me = P.reduce((s, p) => s + p[0], 0) / n, mn = P.reduce((s, p) => s + p[1], 0) / n, ge = P.reduce((s, p) => s + p[2], 0) / n, gn = P.reduce((s, p) => s + p[3], 0) / n;
    let num = 0, den = 0; P.forEach(p => { num += (p[0] - me) * (p[2] - ge) + (p[1] - mn) * (p[3] - gn); den += (p[0] - me) ** 2 + (p[1] - mn) ** 2; });
    const s = den ? num / den : 1;
    o[id] = { id, lat: lat0, lng: lng0, kx, ky, s, tx: ge - s * me, ty: gn - s * mn, R: { p: 9, v: 11, b: 8, k: 6, c: 3 }[id] };
  }
  return o;
})();
const geoToLL = (id, e, n) => { const C = CITYX[id]; return { lat: C.lat + (n - C.ty) / C.s / C.ky, lng: C.lng + (e - C.tx) / C.s / C.kx }; };
const llToGeo = (id, lat, lng) => { const C = CITYX[id]; return [((lng - C.lng) * C.kx) * C.s + C.tx, ((lat - C.lat) * C.ky) * C.s + C.ty]; };
function cityOfLL(lat, lng) { let best = null, bd = 1e9; for (const id in CITYX) { const C = CITYX[id], d = kmDist(lat, lng, C.lat, C.lng); if (d < bd) { bd = d; best = C; } } return { city: best, km: bd }; }

// ---------- 城際鐵路與巴士（判斷搭乘路線用；車站為約略座標，誤差約 100–200 m） ----------
const LINES = [
  { id: 'rj-pv', n: 'RegioJet 布拉格–維也納', op: 'RegioJet', col: '#e9b800', st: [['布拉格中央車站', 50.0833, 14.4353], ['帕爾杜比采', 50.0322, 15.7570], ['布爾諾', 49.1903, 16.6128], ['布熱茨拉夫', 48.7591, 16.8939], ['維也納中央車站', 48.1855, 16.3762]] },
  { id: 'rj-vb', n: 'RegioJet 維也納–布達佩斯', op: 'RegioJet', col: '#e9b800', st: [['維也納中央車站', 48.1855, 16.3762], ['布魯克', 48.0258, 16.7790], ['黑吉什哈洛姆', 47.9118, 17.1567], ['傑爾', 47.6820, 17.6336], ['布達佩斯 Kelenföld', 47.4637, 19.0207], ['布達佩斯南站 Déli', 47.5004, 19.0242]] },
  { id: 'rj-bp', n: 'RegioJet 布達佩斯–布拉格', op: 'RegioJet', col: '#e9b800', st: [['布達佩斯南站 Déli', 47.5004, 19.0242], ['布達佩斯 Kelenföld', 47.4637, 19.0207], ['傑爾', 47.6820, 17.6336], ['布拉提斯拉瓦 Petržalka', 48.1255, 17.1112], ['布爾諾', 49.1903, 16.6128], ['帕爾杜比采', 50.0322, 15.7570], ['布拉格中央車站', 50.0833, 14.4353]] },
  { id: 'obb-vk', n: 'ÖBB 維也納–布拉提斯拉瓦', op: 'ÖBB', col: '#d4202c', st: [['維也納中央車站', 48.1855, 16.3762], ['馬希埃格', 48.2797, 16.9068], ['布拉提斯拉瓦中央車站', 48.1585, 17.1067]] },
  { id: 'obb-vk2', n: 'ÖBB 維也納–布拉提斯拉瓦（Petržalka）', op: 'ÖBB', col: '#d4202c', st: [['維也納中央車站', 48.1855, 16.3762], ['布魯克', 48.0258, 16.7790], ['基特塞', 48.0920, 17.0610], ['布拉提斯拉瓦 Petržalka', 48.1255, 17.1112]] },
  { id: 'bus-pc', n: '巴士 布拉格–CK 小鎮', op: 'RegioJet／FlixBus', col: '#3f8f6a', bus: true, st: [['布拉格 Na Knížecí', 50.0712, 14.4036], ['契斯凱布傑約維采', 48.9727, 14.4889], ['CK 小鎮巴士站', 48.8071, 14.3216]] }
];
const STATIONS = (() => { const m = new Map(); LINES.forEach(L => L.st.forEach(s => { const k = s[0]; if (!m.has(k)) m.set(k, { n: s[0], lat: s[1], lng: s[2], lines: [] }); m.get(k).lines.push(L.id); })); return [...m.values()]; })();

// ---------- 島上的景點、餐廳（由 data.js 的 GEO 反推經緯度；用來建議停留點名稱、標「去過」） ----------
const POI = (() => {
  const out = [], cat = { s: 'sight', m: 'sight', r: 'food', x: 'station', w: 'other' };
  if (typeof P === 'undefined' || typeof GEO === 'undefined') return out;
  P.forEach((p, i) => { if (p[1] === 'w' || p[1] === 'x') return; /* 廁所與「市區交通」說明卡不是實際地點，不拿來建議停留點名稱 */ const g = GEO[p[0]] && GEO[p[0]][p[2]]; if (!g || !CITYX[p[0]]) return; const an = (CITY_ANCHOR[p[0]] || []).find(a => a[2] === g[0] && a[3] === g[1]), ll = an ? { lat: an[0], lng: an[1] } : geoToLL(p[0], g[0], g[1]); /* 錨點本身用真實座標 */ out.push([p[2], +ll.lat.toFixed(5), +ll.lng.toFixed(5), /咖啡|Café|Cafe|Kafé|Bake/i.test(p[2]) ? 'cafe' : /市集|市場|tržnice|tržiště|Market/i.test(p[2]) ? 'market' : cat[p[1]] || 'other', i, p[0]]); });
  return out;
})();

const CAT = {
  sight: { n: '景點', e: '🏰', col: '#c86a3e' },
  food: { n: '餐廳', e: '🍽', col: '#d99a2b' },
  cafe: { n: '咖啡甜點', e: '☕', col: '#9a6b45' },
  shop: { n: '購物', e: '🛍', col: '#b65c86' },
  market: { n: '市集・超市', e: '🧺', col: '#4f8a5b' },
  hotel: { n: '住宿', e: '🛏', col: '#6a5a96' },
  station: { n: '車站・機場', e: '🚉', col: '#3d7d8f' },
  other: { n: '其他', e: '📍', col: '#7d7f86' },
  unknown: { n: '待確認', e: '❓', col: '#b0442e' }
};
const MODE = {
  walk: { n: '步行', e: '🚶', col: '#5b9a54' },
  tram: { n: '路面電車', e: '🚋', col: '#c23b2f' },
  subway: { n: '地鐵', e: '🚇', col: '#6a5a96' },
  train: { n: '火車', e: '🚆', col: '#2f6e9a' },
  bus: { n: '巴士', e: '🚌', col: '#d08a2a' },
  car: { n: '計程車・汽車', e: '🚕', col: '#c9a227' },
  bike: { n: '腳踏車', e: '🚲', col: '#3f8a5f' },
  ferry: { n: '船', e: '⛴', col: '#2b7fa8' },
  plane: { n: '飛機', e: '✈', col: '#7d7f86' },
  gap: { n: '未記錄', e: '⋯', col: '#9a9ca3' }
};
const XCAT = {
  food: { n: '餐飲', e: '🍽', col: '#d99a2b' },
  cafe: { n: '咖啡甜點', e: '☕', col: '#9a6b45' },
  market: { n: '超市・市集', e: '🧺', col: '#4f8a5b' },
  shop: { n: '購物・紀念品', e: '🛍', col: '#b65c86' },
  trans: { n: '交通', e: '🚆', col: '#2f6e9a' },
  ticket: { n: '門票・音樂會', e: '🎟', col: '#c86a3e' },
  hotel: { n: '住宿', e: '🛏', col: '#6a5a96' },
  comm: { n: '通訊・網路', e: '📶', col: '#3d7d8f' },
  other: { n: '其他', e: '💶', col: '#7d7f86' }
};
// 幣別與預設匯率（1 單位外幣 = 多少台幣；可在「更多 › 設定」改）
const CUR = {
  EUR: { n: '歐元', s: '€', fx: 34.2, where: '奧地利、斯洛伐克' },
  CZK: { n: '捷克克朗', s: 'Kč ', fx: 1.36, where: '捷克' },
  HUF: { n: '匈牙利福林', s: 'Ft ', fx: .087, where: '匈牙利' },
  TWD: { n: '台幣', s: 'NT$', fx: 1, where: '' }
};
const CITY_CUR = { p: 'CZK', c: 'CZK', v: 'EUR', k: 'EUR', b: 'HUF' };
const MEMBER_COLORS = ['#b5523b', '#2f5d50', '#3c6e91', '#c9a227', '#7a4f8a', '#5b8a3a', '#a8503a', '#4a4f60'];

// ---------- 座標換算：經緯度 → 島上座標 ----------
// 城市範圍內：真實公里 → GEO（最小平方擬合）→ prj（市中心放大、外圍壓縮）→ 加上城市在島上的位置。
// 城市之間（火車、巴士上）：依離兩端城市的遠近，在兩座城市的島上位置之間內插，路線會沿著島上的城際方向走。
function projLL(lat, lng) {
  const near = Object.values(CITYX).map(C => ({ C, d: kmDist(lat, lng, C.lat, C.lng) })).sort((a, b) => a.d - b.d);
  const A = near[0], ct = id => (typeof cm !== 'undefined' && cm[id]) || CT.find(c => c.id === id);
  const local = C => { const g = llToGeo(C.id, lat, lng), q = prj(g[0], g[1], C.id), c = ct(C.id); return { x: c.x + q[0], z: c.z + q[1] }; };
  if (A.d <= A.C.R) { const p = local(A.C); return { x: p.x, z: p.z, city: A.C.id }; }
  const B = near[1], wa = 1 / Math.max(.1, A.d - A.C.R * .6), wb = 1 / Math.max(.1, B.d - B.C.R * .6), k = wb / (wa + wb);
  const ca = ct(A.C.id), cb = ct(B.C.id), pa = local(A.C), pb = local(B.C);
  const edge = (p, c) => { const dx = p.x - c.x, dz = p.z - c.z, L = Math.hypot(dx, dz) || 1, r = Math.min(L, 6.3); return { x: c.x + dx / L * r, z: c.z + dz / L * r }; };
  const ea = edge(pa, ca), eb = edge(pb, cb);
  return { x: ea.x + (eb.x - ea.x) * k, z: ea.z + (eb.z - ea.z) * k, city: null };
}
function nearPOI(lat, lng, maxM = 220) {
  let best = null, bd = maxM / 1000;
  for (const p of POI) { const d = kmDist(lat, lng, p[1], p[2]); if (d < bd) { bd = d; best = { name: p[0], cat: p[3], i: p[4] }; } }
  for (const s of STATIONS) { const d = kmDist(lat, lng, s.lat, s.lng); if (d < Math.min(bd, .15)) { bd = d; best = { name: s.n, cat: 'station' }; } }
  return best ? Object.assign(best, { m: Math.round(bd * 1000) }) : null;
}
function nearStation(lat, lng, maxM = 600) { let best = null, bd = maxM / 1000; for (const s of STATIONS) { const d = kmDist(lat, lng, s.lat, s.lng); if (d < bd) { bd = d; best = s; } } return best; }
function distToLine(lat, lng, L) {
  const kx = 111320 * Math.cos(lat * Math.PI / 180), ky = 110540, st = L.st; let md = 1e9;
  for (let i = 1; i < st.length; i++) {
    const ax = (st[i - 1][2] - lng) * kx, ay = (st[i - 1][1] - lat) * ky, bx = (st[i][2] - lng) * kx, by = (st[i][1] - lat) * ky;
    const dx = bx - ax, dy = by - ay, L2 = dx * dx + dy * dy; let t = L2 ? -(ax * dx + ay * dy) / L2 : 0; t = Math.max(0, Math.min(1, t));
    md = Math.min(md, Math.hypot(ax + t * dx, ay + t * dy));
  }
  return md;
}
// 城際移動：起訖站都在同一條線上，或軌跡大多貼著該線（城際線站距長，容許 4 km）
function matchLine(seg, from, to) {
  const a = from && nearStation(from.lat, from.lng), b = to && nearStation(to.lat, to.lng);
  let best = null;
  for (const L of LINES) {
    let near = 0; for (const p of seg) if (distToLine(p.lat, p.lng, L) < 4000) near++;
    const frac = seg.length ? near / seg.length : 0, both = !!(a && b && a !== b && a.lines.includes(L.id) && b.lines.includes(L.id));
    const far = from && to ? kmDist(from.lat, from.lng, to.lat, to.lng) : 0, score = frac + (both ? 1 : 0);
    if ((both || (frac > .8 && far > 25)) && (!best || score > best.score)) best = { L, score, a: both ? a : null, b: both ? b : null };
  }
  if (!best) return null;
  return { line: best.L.id, lineName: best.L.n, mode: best.L.bus ? 'bus' : 'train', fromSt: best.a ? best.a.n : null, toSt: best.b ? best.b.n : null };
}
const cityName = id => (typeof cm !== 'undefined' && cm[id] ? cm[id].n : (CT.find(c => c.id === id) || {}).n || '');
// 某個日期是行程的第幾天：'d05' 是還沒填出發日時的代號；填了出發日才能從真實日期換算，換算不出來是 null
function tripDay(day) { const m = /^d(\d\d)$/.exec(day || ''); if (m) return +m[1]; if (!TRIPX.start || !day) return null; return Math.round((Date.parse(day + 'T12:00:00Z') - Date.parse(TRIPX.start + 'T12:00:00Z')) / 864e5) + 1; }
function stayCity(day) { const n = tripDay(day); if (n != null) for (const s of TRIPX.stay) if (n >= s[0] && n <= s[1]) return s[2]; return null; }
