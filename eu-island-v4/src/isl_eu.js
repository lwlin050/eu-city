// isl_eu.js — 把中歐島（app.js 的場景、鏡頭）包成和東京島一樣的 ISL 介面，行程、重播、花費程式（trip.js）就能直接沿用東京版。
// 只讀寫 app.js 已有的全域變數（cam、ttg、tds、tph、tth、th、fc、CT、cm、pins、goCity…），不改島上的建模與動畫。
(function () {
'use strict';
if (typeof THREE === 'undefined' || typeof cam === 'undefined' || typeof sc === 'undefined') { window.ISL = null; return; }
const ISL = window.ISL = {};
const Y = .34; // 路線與圖釘離地高度（城市地面約 .27）
const RG = new THREE.Group(); RG.name = 'tripRoutes'; RG.renderOrder = 20; sc.add(RG);
const PG = new THREE.Group(); PG.name = 'tripPins'; sc.add(PG);
const LBL = document.getElementById('labels');
let labs = []; // {el, v:Vector3, show:fn}
const V = new THREE.Vector3();
let hourV = null;

ISL.toIsland = pts => pts.map(p => { const q = projLL(p.lat, p.lng); return { x: q.x, z: q.z, t: p.t, city: q.city }; });
ISL.focus = area => {
  if (!area) { if (typeof goCity === 'function') { fc = null; chips(); ttg.set(4, 0, -12); tds = 92; tph = .95; closeP(); } return; }
  const c = cm[area]; if (!c) return; fc = area; chips(); if (typeof ambFor === 'function') ambFor(area);
  ttg.set(c.x, 0, c.z); tds = 12; tph = .8; if (ISL.onArrive) ISL.onArrive(area);
};
ISL.focusLL = (lat, lng, z) => { const q = projLL(lat, lng); if (q.city && fc !== q.city) { fc = q.city; chips(); } ttg.set(q.x, 0, q.z); tds = z ? Math.max(3, 12 / z) : 5; tph = .78; };
ISL.fitPts = pts => {
  if (!pts.length) return; let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; const cc = {};
  pts.forEach(p => { x0 = Math.min(x0, p.x); x1 = Math.max(x1, p.x); z0 = Math.min(z0, p.z); z1 = Math.max(z1, p.z); if (p.city) cc[p.city] = (cc[p.city] || 0) + 1; });
  const top = Object.keys(cc).sort((a, b) => cc[b] - cc[a])[0] || null; if (top !== fc) { fc = top; chips(); }
  const sz = Math.max(x1 - x0, z1 - z0); let cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
  tds = Math.max(6, Math.min(95, sz * 1.5 + 4)); tph = .82;
  // 手機底部抽屜蓋住下半畫面：鏡頭目標往畫面下方挪，路線落在上半部可見區
  if (ISL.padBottom) { const k = tds * .28; cx += -Math.sin(th) * -k * 0; cz += 0; ttg.set(cx + Math.sin(th) * k, 0, cz + Math.cos(th) * k); }
  else if (ISL.padRight) { const k = tds * .22; ttg.set(cx + Math.cos(th) * k, 0, cz - Math.sin(th) * k); }
  else ttg.set(cx, 0, cz);
};
ISL.north = () => { const tw = Math.PI * 2; tth = Math.round(th / tw) * tw; };
// 時間：設定的是中歐當地的鐘點（0–24）。交給 nature.js 的 NAT.hOverride，太陽高度、天色、燈光、街上人潮都跟著換；
// PFS.ck 清掉讓 cityhost 的 PFtime 立刻對時，天色會在約 1 秒內平滑轉過去。h 為 null 時回到現在的當地時間。
ISL.hour = () => { try { if (hourV != null) return hourV; const q = typeof S2Q === 'function' ? S2Q().get('hour') : null; return q != null && q !== '' ? +q : NAT.local().h; /* 網址帶 ?hour= 測試時刻時顯示那個時刻 */ } catch (e) { return 12; } };
// 這個時刻太陽在不在地平線上（維也納、當地日期），給時間鈕選日／月圖示
ISL.sunUp = h => { try { const L = NAT.local(); return NAT.elev(L, 'v', h == null ? ISL.hour() : h) > 0; } catch (e) { const x = h == null ? 12 : h; return x >= 7.5 && x < 16.5; } };
ISL.manualHour = () => hourV != null;
ISL.setHour = (h, instant) => {
  hourV = h == null ? null : ((h % 24) + 24) % 24;
  if (typeof NAT !== 'undefined') NAT.hOverride = hourV;
  if (typeof PFS !== 'undefined') { PFS.ck = undefined; PFS.mode = 'clock'; }
  if (instant && typeof clockHour === 'function') { const c = clockHour(), el = document.getElementById('tm'); if (el) el.value = c; if (typeof PFS !== 'undefined') PFS.tgt = null; applyTime(c); }
};
ISL.showLabels = on => { LBL.style.display = on ? '' : 'none'; try { localStorage.setItem('eu_lbl', on ? '1' : '0'); } catch (e) { } };
ISL.quality = () => 'std'; ISL.setQuality = () => { };
ISL.sketch = () => document.documentElement.classList.contains('wc'); ISL.setSketch = on => { if (typeof toggleWC === 'function') toggleWC(!!on); };
ISL.wake = () => { }; // 中歐島本來就每幀繪製（R12：閒置更新維持原樣）
ISL.dayMode = false;

// ---------- 路線：平貼在地面上方的色帶，不加外框（R13） ----------
function ribbon(pts, w, col, op) {
  const n = pts.length; if (n < 2) return null;
  const pos = new Float32Array(n * 2 * 3), idx = [];
  for (let i = 0; i < n; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)]; let dx = b.x - a.x, dz = b.z - a.z; const L = Math.hypot(dx, dz) || 1; dx /= L; dz /= L;
    const nx = -dz * w / 2, nz = dx * w / 2;
    pos.set([pts[i].x + nx, Y, pts[i].z + nz, pts[i].x - nx, Y, pts[i].z - nz], i * 6);
    if (i < n - 1) idx.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setIndex(idx);
  const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: op, depthTest: false, depthWrite: false, side: THREE.DoubleSide }));
  m.renderOrder = 20; return m;
}
const clean = arr => { const o = []; let last = null; for (const p of arr) { if (!last || Math.hypot(p.x - last.x, p.z - last.z) > .03) { o.push(p); last = p; } } return o; };
function clearGroup(G) { while (G.children.length) { const o = G.children.pop(); o.traverse(x => { if (x.geometry) x.geometry.dispose(); if (x.material && !x.material._keep) x.material.dispose(); }); } }
function clearLabs(kind) { labs = labs.filter(l => { if (l.kind === kind) { l.el.remove(); return false; } return true; }); }
function addLab(kind, html, cls, v, onclick, title) {
  const el = document.createElement(onclick ? 'button' : 'div'); el.className = 'xl ' + cls; el.innerHTML = html; if (onclick) { el.type = 'button'; el.onclick = onclick; el.setAttribute('aria-label', title || el.textContent); }
  LBL.appendChild(el); labs.push({ kind, el, v }); return el;
}
ISL.setRoutes = routes => {
  clearGroup(RG); clearLabs('rt');
  routes.forEach(r => {
    const pts = clean(ISL.toIsland(r.pts)); if (pts.length < 2) return;
    const w = r.w || (ISL.dayMode ? .085 : .05), m = ribbon(pts, w, new THREE.Color(r.col), r.op || (r.ride ? .75 : .9)); if (m) RG.add(m);
    if (r.tag) { const p = pts[Math.floor(pts.length / 2)]; addLab('rt', r.tag, 'xl-rt', new THREE.Vector3(p.x, Y, p.z)).style.background = r.col; }
  });
};
// ---------- 圖釘：停留點、消費、照片 ----------
const PINM = {}, pinMat = c => PINM[c] || (PINM[c] = Object.assign(new THREE.MeshStandardMaterial({ color: c, roughness: .55 }), { _keep: true }));
const STEM = new THREE.CylinderGeometry(.012, .012, .32, 6), HEAD = new THREE.SphereGeometry(.07, 14, 10);
ISL.setPins = pins => {
  clearGroup(PG); clearLabs('pin');
  const seen = [];
  pins.forEach(p => {
    const q = projLL(p.lat, p.lng); let x = q.x, z = q.z;
    // 同一點附近多個圖釘：沿圓周錯開，避免疊在一起看不到
    let k = 0; while (seen.some(s => Math.hypot(s[0] - x, s[1] - z) < .12) && k < 8) { const a = k * 2.4; x = q.x + Math.cos(a) * .16; z = q.z + Math.sin(a) * .16; k++; } seen.push([x, z]);
    const g = new THREE.Group(); g.position.set(x, .27, z);
    const st = new THREE.Mesh(STEM, pinMat(0xf4efe4)); st.position.y = .16; g.add(st);
    const hd = new THREE.Mesh(HEAD, pinMat(new THREE.Color(p.coin ? '#c9a227' : p.photo ? '#f4efe4' : (p.col || '#b5523b')).getHex())); hd.position.y = .34; g.add(hd);
    PG.add(g);
    const v = new THREE.Vector3(x, .27 + .5, z), on = () => ISL.onPick && ISL.onPick(p.data || {});
    if (p.photo) addLab('pin', `<img src="${p.photo}" alt="">`, 'xl-photo', v, on, p.label || '照片');
    else if (p.label) addLab('pin', esc(p.label), p.coin ? 'xl-coin' : 'xl-pin', v, on, p.label);
  });
};
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// 「去過」：島上景點的圖釘加一面小旗（與原本打卡的旗子相同畫法）
ISL.setVisited = names => {
  pins.forEach(o => {
    const on = names.has(o.p[2]);
    if (on && !o.fl2 && !o.fl) { const f = new THREE.Group(); cy(f, .02, .02, .6, 5, 0xffffff, 0, .3, 0); const cl = new THREE.Mesh(new THREE.PlaneGeometry(.38, .24), new THREE.MeshBasicMaterial({ color: 0x4f8a5b, side: THREE.DoubleSide })); cl.position.set(.2, .5, 0); f.add(cl); f.position.set(.4, .2, 0); o.hd.add(f); o.fl2 = f; }
    if (o.fl2) o.fl2.visible = on && !o.fl;
  });
};

// ---------- 重播：旅伴本人沿路線走，鏡頭跟著 ----------
let play = null; const RPZ = {};
// 重播用的人物：和島上同一個模型、同一套今天的穿著；做過一次就留著
function rpWho(name) {
  if (RPZ[name] !== undefined) return RPZ[name];
  try { if (typeof mkPerson !== 'function' || typeof EUcharInit !== 'function') return RPZ[name] = null; const Z = mkPerson(0xe0ac82, 0xf4f1e8, 0x2a2a2a, 0x1a1a1a, 0, 0xc8553d, 'pants', null); EUcharInit(Z, name); if (Z.euIdx === undefined) return RPZ[name] = null; return RPZ[name] = Z; } catch (e) { console.warn('[重播]', e); return RPZ[name] = null; }
}
const rpTier = id => { const o = typeof CH !== 'undefined' && CH.find(c => c.w && c.w.id === id) || (typeof CH !== 'undefined' && CH[0]); const w = typeof NAT !== 'undefined' && NAT.kindOf ? NAT.kindOf(id || 'v') : ''; const base = o && o.Z.euWx || 'cold'; return w === 'rain' ? 'rain' : w === 'snow' ? 'snow' : base === 'rain' || base === 'snow' ? 'cold' : base; };
ISL.play = o => {
  ISL.stop(); const pts = clean(ISL.toIsland(o.pts)); if (pts.length < 2) return;
  const Z = rpWho(o.name), g = new THREE.Group(), top = RG.parent || sc;
  if (Z) { Z.g.position.set(0, .03, 0); Z.g.rotation.set(0, 0, 0); g.add(Z.g); if (typeof EUCHZ !== 'undefined' && !EUCHZ.includes(Z)) EUCHZ.push(Z); }
  else { const b = new THREE.Mesh(new THREE.SphereGeometry(.1, 16, 12), new THREE.MeshStandardMaterial({ color: o.col, emissive: o.col, emissiveIntensity: .35 })); b.position.y = .12; g.add(b); }
  /* 腳下一圈個人顏色，遠看也找得到 */
  const rg = new THREE.Mesh(new THREE.RingGeometry(.1, .125, 28), new THREE.MeshBasicMaterial({ color: o.col, transparent: true, opacity: .8, depthWrite: false })); rg.rotation.x = -Math.PI / 2; rg.position.y = .035; rg.renderOrder = 21; g.add(rg);
  top.add(g);
  const lab = addLab('rt', esc(o.name), 'xl-rt xl-me', new THREE.Vector3()); lab.style.background = o.col;
  const t0 = o.pts[0].t, t1 = o.pts[o.pts.length - 1].t, T = o.seconds * 1000, st = performance.now();
  const keepD = tds; tph = .95;
  play = { g, lab, raf: 0, Z };
  let lx = null, lz = 0, ph = 0, hd = 0, ln = st, sk = 1, tier = '', tc = 0;
  const step = now => {
    const f = Math.min(1, (now - st) / T), tt = t0 + (t1 - t0) * f, dt = Math.min(.1, Math.max(0, (now - ln) / 1000)); ln = now;
    let i = 0; while (i < o.pts.length - 2 && o.pts[i + 1].t < tt) i++;
    const A = projLL(o.pts[i].lat, o.pts[i].lng), B = projLL(o.pts[i + 1].lat, o.pts[i + 1].lng), span = (o.pts[i + 1].t - o.pts[i].t) || 1, k = Math.max(0, Math.min(1, (tt - o.pts[i].t) / span));
    const x = A.x + (B.x - A.x) * k, z = A.z + (B.z - A.z) * k, city = A.city && A.city === B.city ? A.city : null; lab.dataset.x = x; lab.dataset.z = z;
    // 城裡鏡頭靠近看得到人；城市之間拉遠、人放大
    const want = city ? 1 : 2.4; sk += (want - sk) * Math.min(1, dt * 3); g.scale.setScalar(sk); g.position.set(x, Y, z);
    const C = city && CT.find(c => c.id === city); if (C && typeof S2lift === 'function') g.position.y = Y + S2lift(city, x - C.x, z - C.z);
    tds = city ? 5 : 11;
    if (Z) {
      if (lx !== null) { const dx = x - lx, dz = z - lz, d = Math.hypot(dx, dz); if (d > 1e-5) { const h = Math.atan2(dx, dz); hd += Math.atan2(Math.sin(h - hd), Math.cos(h - hd)) * Math.min(1, dt * 8); } const mv = d > 1e-5 && f < 1 ? 1 : 0; ph += mv * Math.min(dt * 11, Math.max(dt * 5, d * 30)); Z.g.rotation.y = hd; Z.g.position.y = .03 + (typeof gait === 'function' ? gait(Z, ph, mv) : 0); }
      tc -= dt; if (tc <= 0) { tc = 1; const w = rpTier(city || fc); if (w !== tier) { tier = w; EUcharSet(Z, w); } }
      if (Z.euParts !== play.lp) { play.lp = Z.euParts; Z.euParts.forEach(m => m.layers.enable(0)); }
    }
    lx = x; lz = z;
    if (A.city && A.city !== fc) { fc = A.city; chips(); }
    ttg.set(x, 0, z); o.onTick && o.onTick(tt, f, f >= 1);
    if (f < 1) play.raf = requestAnimationFrame(step); else play.done = true;
  };
  labs[labs.length - 1].v = g.position.clone().setY(Y + .45); labs[labs.length - 1].follow = g;
  play.raf = requestAnimationFrame(step); play.keepD = keepD;
};
ISL.stop = () => { if (!play) return; cancelAnimationFrame(play.raf); const g = play.g; if (play.Z) { g.remove(play.Z.g); if (typeof EUCHZ !== 'undefined') { const i = EUCHZ.indexOf(play.Z); if (i >= 0) EUCHZ.splice(i, 1); } } g.traverse(x => { if (x.isMesh) { x.geometry.dispose(); x.material.dispose(); } }); if (g.parent) g.parent.remove(g); play.lab.remove(); labs = labs.filter(l => l.el !== play.lab); play = null; };

// ---------- 標籤位置：每幀跟著鏡頭投影（只處理行程相關的少數標籤） ----------
function place() {
  requestAnimationFrame(place);
  if (!labs.length) return;
  const W = innerWidth, H = innerHeight;
  for (const l of labs) {
    if (l.follow) l.v.set(l.follow.position.x, l.follow.position.y + .34 * l.follow.scale.x, l.follow.position.z);
    V.copy(l.v).project(cam); const vis = V.z < 1 && V.x > -1.1 && V.x < 1.1 && V.y > -1.1 && V.y < 1.1;
    l.el.style.display = vis ? '' : 'none'; if (vis) l.el.style.transform = `translate(${(V.x * .5 + .5) * W}px,${(-V.y * .5 + .5) * H}px) translate(-50%,-100%)`;
  }
}
requestAnimationFrame(place);
// 指北針：跟著地圖轉
let lastTh = null; setInterval(() => { if (ISL.onHeading && th !== lastTh) { lastTh = th; ISL.onHeading(th); } }, 120);
try { if (localStorage.getItem('eu_lbl') === '0') LBL.style.display = 'none'; } catch (e) { }
ISL.init = () => { };
setTimeout(() => ISL.onReady && ISL.onReady(), 0);
})();
