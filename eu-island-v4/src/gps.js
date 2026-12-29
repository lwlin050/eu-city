
// gps.js — 讀取 GPS 檔（Garmin FIT／GPX／TCX、Google 時間軸 JSON、ZIP），
// 並把軌跡切成「停留點」與「移動段」。瀏覽器與 Node 共用（Node 測試用 module.exports）。
(function (G) {
'use strict';
const FIT_EPOCH = 631065600; // 1989-12-31T00:00:00Z
const SEMI = 180 / 2147483648;
const TZ = 'Europe/Prague'; // 中歐四城同一個時區（CET／CEST）

// ---------- 工具 ----------
function hav(a, b) { // 公尺
  const R = 6371000, r = Math.PI / 180;
  const dLa = (b.lat - a.lat) * r, dLo = (b.lng - a.lng) * r;
  const s = Math.sin(dLa / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLo / 2) ** 2;
  return 2 * R * Math.asin(Math.min(1, Math.sqrt(s)));
}
function dayKey(t) { // 當地日期（中歐時間） YYYY-MM-DD
  return new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(t));
}
function hm(t) {
  return new Intl.DateTimeFormat('en-GB', { timeZone: TZ, hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date(t));
}
function parseLatLng(s) { // "35.01°, 135.76°" / "geo:35.01,135.76" / {latitudeE7}
  if (!s) return null;
  if (typeof s === 'object') {
    if (s.latitudeE7 != null) return { lat: s.latitudeE7 / 1e7, lng: s.longitudeE7 / 1e7 };
    if (s.latLng) return parseLatLng(s.latLng);
    if (s.lat != null) return { lat: +s.lat, lng: +(s.lng ?? s.lon) };
    return null;
  }
  const m = String(s).match(/(-?\d+(?:\.\d+)?)\D+?(-?\d+(?:\.\d+)?)/);
  return m ? { lat: +m[1], lng: +m[2] } : null;
}

// ---------- FIT ----------
function parseFIT(buf) {
  const dv = new DataView(buf instanceof ArrayBuffer ? buf : buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength));
  const hs = dv.getUint8(0);
  if (String.fromCharCode(dv.getUint8(8), dv.getUint8(9), dv.getUint8(10), dv.getUint8(11)) !== '.FIT') throw new Error('不是 FIT 檔');
  const end = hs + dv.getUint32(4, true);
  const defs = {}, pts = [], meta = {};
  let p = hs, lastTs = 0;
  const rd = (off, size, base, le) => {
    const bt = base & 0x1f;
    switch (bt) {
      case 0: case 2: case 10: case 13: return size === 1 ? dv.getUint8(off) : null;
      case 1: return dv.getInt8(off);
      case 3: return dv.getInt16(off, le);
      case 4: case 11: return dv.getUint16(off, le);
      case 5: return dv.getInt32(off, le);
      case 6: case 12: return dv.getUint32(off, le);
      default: return null;
    }
  };
  while (p < end && p < dv.byteLength) {
    const h = dv.getUint8(p++);
    if (h & 0x80) { // 壓縮時間戳記
      const lt = (h >> 5) & 3, off = h & 0x1f, d = defs[lt];
      if (!d) throw new Error('FIT 格式錯誤');
      let ts = (lastTs & ~0x1f) + off; if (off < (lastTs & 0x1f)) ts += 0x20; lastTs = ts;
      p = readData(d, p, ts);
      continue;
    }
    const lt = h & 0x0f;
    if (h & 0x40) { // 定義訊息
      const le = dv.getUint8(p + 1) === 0, gm = dv.getUint16(p + 2, le), nf = dv.getUint8(p + 4);
      p += 5; const f = [];
      for (let i = 0; i < nf; i++) { f.push([dv.getUint8(p), dv.getUint8(p + 1), dv.getUint8(p + 2)]); p += 3; }
      let dev = 0;
      if (h & 0x20) { const nd = dv.getUint8(p++); for (let i = 0; i < nd; i++) { dev += dv.getUint8(p + 1); p += 3; } }
      defs[lt] = { gm, le, f, dev };
    } else {
      const d = defs[lt]; if (!d) throw new Error('FIT 格式錯誤');
      p = readData(d, p, null);
    }
  }
  function readData(d, p0, cts) {
    let p = p0; const v = {};
    for (const [num, size, base] of d.f) { v[num] = rd(p, size, base, d.le); p += size; }
    p += d.dev;
    if (v[253] != null && v[253] !== 0xffffffff) lastTs = v[253];
    const ts = v[253] != null && v[253] !== 0xffffffff ? v[253] : cts;
    if (d.gm === 20 && ts != null) { // record
      const la = v[0], lo = v[1];
      if (la != null && lo != null && la !== 0x7fffffff && lo !== 0x7fffffff) {
        let sp = v[73] != null && v[73] !== 0xffffffff ? v[73] / 1000 : (v[6] != null && v[6] !== 0xffff ? v[6] / 1000 : null);
        pts.push({ t: (ts + FIT_EPOCH) * 1000, lat: la * SEMI, lng: lo * SEMI, sp });
      }
    } else if (d.gm === 0 && v[4] != null) meta.created = (v[4] + FIT_EPOCH) * 1000;
    else if (d.gm === 12 && v[0] != null) meta.sport = v[0];
    return p;
  }
  return { kind: 'track', src: 'FIT', pts, meta };
}

// ---------- GPX／TCX ----------
function parseXMLTrack(txt) {
  const pts = [];
  const isTcx = /<TrainingCenterDatabase/i.test(txt);
  if (isTcx) {
    const re = /<Trackpoint>([\s\S]*?)<\/Trackpoint>/g; let m;
    while ((m = re.exec(txt))) {
      const b = m[1], t = b.match(/<Time>([^<]+)<\/Time>/), la = b.match(/<LatitudeDegrees>([^<]+)</), lo = b.match(/<LongitudeDegrees>([^<]+)</);
      if (t && la && lo) pts.push({ t: Date.parse(t[1]), lat: +la[1], lng: +lo[1], sp: null });
    }
  } else {
    const re = /<trkpt\b([^>]*)>([\s\S]*?)<\/trkpt>/g; let m;
    while ((m = re.exec(txt))) {
      const la = m[1].match(/lat="([^"]+)"/), lo = m[1].match(/lon="([^"]+)"/), t = m[2].match(/<time>([^<]+)<\/time>/);
      if (la && lo && t) pts.push({ t: Date.parse(t[1]), lat: +la[1], lng: +lo[1], sp: null });
    }
  }
  return { kind: 'track', src: isTcx ? 'TCX' : 'GPX', pts, meta: {} };
}

// ---------- Google 時間軸 ----------
const ACT = { // Google 的交通類型 → 本系統
  WALKING: 'walk', ON_FOOT: 'walk', RUNNING: 'walk', IN_TRAIN: 'train', IN_SUBWAY: 'subway', IN_TRAM: 'tram',
  IN_BUS: 'bus', IN_PASSENGER_VEHICLE: 'car', IN_TAXI: 'car', DRIVING: 'car', CYCLING: 'bike', IN_FERRY: 'ferry', FLYING: 'plane',
  IN_HIGH_SPEED_TRAIN: 'train', IN_VEHICLE: 'car', MOTORCYCLING: 'car', IN_CABLECAR: 'train', SKIING: 'walk', SAILING: 'ferry'
};
function actType(s) { if (!s) return null; const k = String(s).toUpperCase().replace(/^ACTIVITY_TYPE_/, ''); return ACT[k] || (/WALK/.test(k) ? 'walk' : /TRAIN|RAIL/.test(k) ? 'train' : /SUBWAY|METRO/.test(k) ? 'subway' : /BUS/.test(k) ? 'bus' : /CAR|VEHICLE|TAXI/.test(k) ? 'car' : /FLY|PLANE/.test(k) ? 'plane' : null); }
function parseTimeline(j) {
  const visits = [], moves = [], pts = [];
  const segs = Array.isArray(j) ? j : (j.semanticSegments || j.timelineObjects || []);
  for (const s of segs) {
    // 新版（Android／iOS 裝置匯出）
    if (s.visit) {
      const c = s.visit.topCandidate || {}, ll = parseLatLng(c.placeLocation);
      if (ll) visits.push({ start: Date.parse(s.startTime), end: Date.parse(s.endTime), lat: ll.lat, lng: ll.lng, placeId: c.placeId || c.placeID || null, gtype: c.semanticType || null, name: null, src: 'timeline' });
    }
    if (s.activity) {
      const a = s.activity, st = parseLatLng(a.start), en = parseLatLng(a.end);
      moves.push({ start: Date.parse(s.startTime), end: Date.parse(s.endTime), mode: actType((a.topCandidate || {}).type), dist: +(a.distanceMeters || 0) || null, from: st, to: en, src: 'timeline' });
    }
    if (s.timelinePath) {
      const t0 = Date.parse(s.startTime);
      for (const q of s.timelinePath) {
        const ll = parseLatLng(q.point); if (!ll) continue;
        const t = q.time ? Date.parse(q.time) : t0 + (+(q.durationMinutesOffsetFromStartTime || 0)) * 60000;
        pts.push({ t, lat: ll.lat, lng: ll.lng, sp: null });
      }
    }
    // 舊版 Takeout（Semantic Location History）
    if (s.placeVisit) {
      const v = s.placeVisit, l = v.location || {}, d = v.duration || {};
      visits.push({ start: Date.parse(d.startTimestamp), end: Date.parse(d.endTimestamp), lat: l.latitudeE7 / 1e7, lng: l.longitudeE7 / 1e7, placeId: l.placeId || null, name: l.name || null, addr: l.address || null, src: 'timeline' });
    }
    if (s.activitySegment) {
      const a = s.activitySegment, d = a.duration || {};
      moves.push({ start: Date.parse(d.startTimestamp), end: Date.parse(d.endTimestamp), mode: actType(a.activityType), dist: a.distance || null, from: parseLatLng(a.startLocation), to: parseLatLng(a.endLocation), src: 'timeline' });
      for (const q of ((a.simplifiedRawPath || {}).points || [])) pts.push({ t: Date.parse(q.timestamp), lat: q.latE7 / 1e7, lng: q.lngE7 / 1e7, sp: null });
    }
  }
  // 原始訊號（rawSignals）也是軌跡點
  for (const r of (j.rawSignals || [])) {
    if (r.position) { const ll = parseLatLng(r.position.LatLng || r.position.latLng); if (ll) pts.push({ t: Date.parse(r.position.timestamp), lat: ll.lat, lng: ll.lng, sp: r.position.speedMetersPerSecond ?? null }); }
  }
  pts.sort((a, b) => a.t - b.t);
  return { kind: 'timeline', src: 'Google 時間軸', visits, moves, pts, meta: {} };
}

// ---------- ZIP（Garmin「匯出原始檔」是 zip） ----------
async function unzip(buf) {
  const u8 = new Uint8Array(buf), dv = new DataView(u8.buffer, u8.byteOffset, u8.byteLength), out = [];
  let p = 0;
  while (p + 30 < u8.length && dv.getUint32(p, true) === 0x04034b50) {
    const flag = dv.getUint16(p + 6, true), meth = dv.getUint16(p + 8, true);
    let csz = dv.getUint32(p + 18, true);
    const nl = dv.getUint16(p + 26, true), xl = dv.getUint16(p + 28, true);
    const name = new TextDecoder().decode(u8.subarray(p + 30, p + 30 + nl));
    const ds = p + 30 + nl + xl;
    if (flag & 8 && csz === 0) { // 大小寫在檔尾：用中央目錄
      csz = centralSize(u8, dv, name);
    }
    const data = u8.subarray(ds, ds + csz);
    let raw;
    if (meth === 0) raw = data;
    else if (meth === 8) raw = new Uint8Array(await new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer());
    else throw new Error('不支援的壓縮方式');
    out.push({ name, data: raw });
    p = ds + csz + ((flag & 8) ? (dv.getUint32(ds + csz, true) === 0x08074b50 ? 16 : 12) : 0);
  }
  return out;
}
function centralSize(u8, dv, name) {
  for (let i = u8.length - 22; i >= 0; i--) if (dv.getUint32(i, true) === 0x06054b50) {
    let p = dv.getUint32(i + 16, true);
    while (dv.getUint32(p, true) === 0x02014b50) {
      const nl = dv.getUint16(p + 28, true), xl = dv.getUint16(p + 30, true), cl = dv.getUint16(p + 32, true);
      const n = new TextDecoder().decode(u8.subarray(p + 46, p + 46 + nl));
      if (n === name) return dv.getUint32(p + 20, true);
      p += 46 + nl + xl + cl;
    }
    break;
  }
  throw new Error('ZIP 格式錯誤');
}

// 依內容判斷格式
async function parseAny(name, buf) {
  const u8 = new Uint8Array(buf);
  if (u8[0] === 0x50 && u8[1] === 0x4b) {
    const files = await unzip(buf), res = [];
    for (const f of files) if (!/\/$/.test(f.name)) { try { res.push(...await parseAny(f.name, f.data.buffer.slice(f.data.byteOffset, f.data.byteOffset + f.data.byteLength))); } catch (e) { /* 略過非軌跡檔 */ } }
    if (!res.length) throw new Error('ZIP 裡找不到可讀的 GPS 檔');
    return res;
  }
  if (u8.length > 12 && String.fromCharCode(u8[8], u8[9], u8[10], u8[11]) === '.FIT') return [Object.assign(parseFIT(buf), { file: name })];
  const txt = new TextDecoder().decode(u8).replace(/^﻿/, '');
  const s = txt.trimStart();
  if (s[0] === '{' || s[0] === '[') return [Object.assign(parseTimeline(JSON.parse(s)), { file: name })];
  if (/<gpx|<TrainingCenterDatabase/i.test(s.slice(0, 2000))) return [Object.assign(parseXMLTrack(txt), { file: name })];
  throw new Error('看不出檔案格式（支援 FIT、GPX、TCX、Google 時間軸 JSON、ZIP）');
}

// ---------- 軌跡分析 ----------
// 停留：在半徑 R 公尺內待超過 minStay 分鐘；或紀錄中斷但前後位置相近。
function segment(pts, opt = {}) {
  const R = opt.radius || 90, MIN = (opt.minStay || 8) * 60000, GAP = (opt.gap || 10) * 60000;
  const P = pts.filter(p => isFinite(p.lat) && isFinite(p.lng) && isFinite(p.t)).sort((a, b) => a.t - b.t);
  const stays = [];
  let i = 0;
  while (i < P.length) {
    let j = i + 1, cLat = P[i].lat, cLng = P[i].lng, n = 1;
    while (j < P.length) {
      const c = { lat: cLat / n, lng: cLng / n };
      if (hav(c, P[j]) > R) break;
      cLat += P[j].lat; cLng += P[j].lng; n++; j++;
    }
    const dur = P[j - 1].t - P[i].t;
    if (dur >= MIN) { stays.push({ i, j: j - 1, start: P[i].t, end: P[j - 1].t, lat: cLat / n, lng: cLng / n, src: 'gps' }); i = j; }
    else i++;
  }
  // 紀錄中斷：中斷前後距離 < 2R，且中斷超過 GAP → 視為停留
  for (let k = 1; k < P.length; k++) {
    const dt = P[k].t - P[k - 1].t;
    if (dt >= GAP && hav(P[k - 1], P[k]) < 2 * R) {
      const inside = stays.some(s => s.start <= P[k - 1].t && s.end >= P[k].t);
      if (!inside) stays.push({ i: k - 1, j: k, start: P[k - 1].t, end: P[k].t, lat: (P[k - 1].lat + P[k].lat) / 2, lng: (P[k - 1].lng + P[k].lng) / 2, src: 'gps', gap: true });
    }
  }
  stays.sort((a, b) => a.start - b.start);
  // 合併相鄰且很近的停留
  const ms = [];
  for (const s of stays) {
    const l = ms[ms.length - 1];
    if (l && hav(l, s) < R && s.start - l.end < 15 * 60000) { l.end = Math.max(l.end, s.end); l.j = Math.max(l.j, s.j); }
    else ms.push({ ...s });
  }
  // 移動段
  const moves = [];
  let prevEnd = 0, prevIdx = 0, prevLL = null;
  const mk = (a, b, from, to) => {
    if (b - a < 1) return;
    const seg = P.slice(a, b + 1); if (seg.length < 2) return;
    // 中斷：3 分鐘以上沒訊號卻移動超過 400 m（多半是地下鐵）→ 切成 步行／電車／步行
    let jk = -1, jd = 0;
    for (let k = 1; k < seg.length; k++) { const h = hav(seg[k - 1], seg[k]), dt = seg[k].t - seg[k - 1].t; if (dt > 180000 && h > 400 && h / (dt / 1000) * 3.6 > 6 && h > jd) { jd = h; jk = k; } }
    if (jk > 0) {
      const A = seg[jk - 1], B = seg[jk];
      mk(a, a + jk - 1, from, A);
      moves.push({ start: A.t, end: B.t, dist: jd, mode: 'train', from: A, to: B, gaps: 1, jump: { a: { lat: A.lat, lng: A.lng, t: A.t }, b: { lat: B.lat, lng: B.lng, t: B.t } }, src: 'gps', i: a + jk - 1, j: a + jk });
      mk(a + jk, b, B, to);
      return;
    }
    let d = 0, gaps = 0; for (let k = 1; k < seg.length; k++) { d += hav(seg[k - 1], seg[k]); if (seg[k].t - seg[k - 1].t > GAP) gaps++; }
    const t0 = seg[0].t, t1 = seg[seg.length - 1].t;
    moves.push({ start: t0, end: t1, dist: d, mode: guessMode(seg, d, t1 - t0), from: from || seg[0], to: to || seg[seg.length - 1], gaps, jump: null, src: 'gps', i: a, j: b });
  };
  for (const s of ms) { mk(prevIdx, s.i, prevLL, s); prevIdx = s.j; prevLL = s; prevEnd = s.end; }
  mk(prevIdx, P.length - 1, prevLL, null);
  return { stays: ms.map(({ i, j, ...s }) => s), moves, pts: P };
}

// 依速度猜交通工具（日本：中速多半是電車）
function guessMode(seg, dist, dur) {
  if (dur <= 0) return 'walk';
  const sp = [];
  for (let k = 1; k < seg.length; k++) {
    const dt = (seg[k].t - seg[k - 1].t) / 1000;
    if (dt > 0 && dt < 600) sp.push(seg[k].sp != null ? seg[k].sp : hav(seg[k - 1], seg[k]) / dt);
  }
  sp.sort((a, b) => a - b);
  const q = f => sp.length ? sp[Math.min(sp.length - 1, Math.floor(sp.length * f))] : dist / (dur / 1000);
  const p85 = q(.85) * 3.6, med = q(.5) * 3.6, avg = dist / (dur / 1000) * 3.6;
  if (p85 > 400) return 'plane';
  if (p85 > 160) return 'train';
  if (p85 > 25) return avg > 18 ? 'train' : 'train';
  if (p85 > 12 && med > 9) return 'car';
  return 'walk';
}

// Douglas–Peucker 簡化（公尺）
function simplify(P, tol = 8) {
  if (P.length < 3) return P.slice();
  const keep = new Uint8Array(P.length); keep[0] = keep[P.length - 1] = 1;
  const r = Math.PI / 180, lat0 = P[0].lat * r, kx = 111320 * Math.cos(lat0), ky = 110540;
  const xy = P.map(p => [p.lng * kx, p.lat * ky]);
  const st = [[0, P.length - 1]];
  while (st.length) {
    const [a, b] = st.pop(); let md = 0, mi = -1;
    const [ax, ay] = xy[a], [bx, by] = xy[b], dx = bx - ax, dy = by - ay, L = dx * dx + dy * dy;
    for (let k = a + 1; k < b; k++) {
      const [px, py] = xy[k]; let d;
      if (!L) d = Math.hypot(px - ax, py - ay);
      else { let t = ((px - ax) * dx + (py - ay) * dy) / L; t = Math.max(0, Math.min(1, t)); d = Math.hypot(px - ax - t * dx, py - ay - t * dy); }
      if (d > md) { md = d; mi = k; }
    }
    if (md > tol && mi > 0) { keep[mi] = 1; st.push([a, mi], [mi, b]); }
  }
  return P.filter((_, k) => keep[k]);
}

const API = { parseFIT, parseXMLTrack, parseTimeline, parseAny, unzip, segment, simplify, guessMode, hav, dayKey, hm, parseLatLng, TZ };
if (typeof module !== 'undefined' && module.exports) module.exports = API; else G.GPS = API;
})(typeof window !== 'undefined' ? window : globalThis);

