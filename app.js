/* ---------- Data ---------- */
const AP = {
  BKK:[13.69,100.7501,'สุวรรณภูมิ'], DMK:[13.9126,100.6067,'ดอนเมือง'], CNX:[18.7668,98.9626,'เชียงใหม่'],
  HKT:[8.1132,98.3169,'ภูเก็ต'], KKC:[16.4666,102.7837,'ขอนแก่น'], HDY:[6.9332,100.393,'หาดใหญ่'],
  UTH:[17.3864,102.7882,'อุดรธานี'], CEI:[19.9523,99.8829,'เชียงราย'], USM:[9.5478,100.0623,'สมุย'],
  KBV:[8.0991,98.9862,'กระบี่'], SIN:[1.3644,103.9915,'สิงคโปร์'], NRT:[35.772,140.3929,'โตเกียว']
};
const AL = {
  TG:['การบินไทย','#7C3AED'], FD:['ไทยแอร์เอเชีย','#EF4444'], PG:['บางกอกแอร์เวย์ส','#0284C7'],
  DD:['นกแอร์','#FACC15'], SL:['ไทยไลอ้อนแอร์','#DC2626'], VZ:['ไทยเวียตเจ็ท','#F97316'],
  SQ:['สิงคโปร์แอร์ไลน์','#EAB308'], JL:['เจแปนแอร์ไลน์','#E11D48']
};
const DB = [
  ['TG102','BKK','CNX',.45,10360,820,'En Route'], ['FD3432','DMK','HKT',.62,10970,835,'En Route'],
  ['PG124','BKK','USM',.35,8840,740,'On Time'],   ['DD8406','DMK','KKC',.72,9450,790,'On Time'],
  ['FD3254','KKC','DMK',.38,9150,780,'En Route'], ['VZ201','BKK','KKC',.55,8900,775,'On Time'],
  ['SL508','DMK','CEI',.5,10050,810,'Delayed'],   ['VZ214','BKK','KBV',.28,9750,800,'En Route'],
  ['TG261','BKK','HDY',.8,8200,760,'On Time'],    ['FD3398','DMK','UTH',.4,9150,785,'On Time'],
  ['TG640','BKK','NRT',.22,11280,890,'En Route'], ['SQ705','BKK','SIN',.58,11580,865,'On Time']
];
const ROUTES = [
  {id:'ARL',code:'ARL',name:'Airport Rail Link สุวรรณภูมิ ↔ พญาไท',fare:'15–45 บาท',freq:10,color:'#E11D48',stops:[
    ['สุวรรณภูมิ',13.6931,100.7521],['ลาดกระบัง',13.7276,100.7484],['หัวหมาก',13.738,100.6451],['มักกะสัน',13.751,100.5612],['พญาไท',13.7568,100.5348]]},
  {id:'A1',code:'A1',name:'รถเมล์สนามบิน A1 ดอนเมือง ↔ หมอชิต',fare:'30 บาท',freq:8,color:'#10B981',stops:[
    ['ดอนเมือง',13.9126,100.6067],['หลักสี่',13.8868,100.5835],['เซ็นทรัลลาดพร้าว',13.8161,100.5612],['BTS หมอชิต',13.8025,100.5538]]},
  {id:'BKK-DMK',code:'BKK-DMK',name:'รถรับส่งฟรี สุวรรณภูมิ ↔ ดอนเมือง',fare:'ฟรี (แสดง Boarding Pass)',freq:20,color:'#F59E0B',stops:[
    ['สุวรรณภูมิ',13.69,100.7501],['ทางด่วนศรีรัช',13.782,100.585],['ดอนเมือง',13.9126,100.6067]]}
];

/* >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
   วางข้อมูลชายฝั่ง/พรมแดน 3 บรรทัดจากไฟล์เดิมตรงนี้ (ต้องวางให้ครบก่อนจึงจะแสดงแผนที่ได้):
     const LANDQ=[...];
     const LAKEQ=[...];
     const BORDQ=[...];
   (ในไฟล์เดิมอยู่ใต้คอมเมนต์ "ชายฝั่ง/พรมแดนโลก (Natural Earth 50m ...)" และก่อนบรรทัด const dec = ...)
   ลบคอมเมนต์ชุดนี้ทิ้งได้หลังวางเสร็จ
   <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< */

const dec = a => { const o = []; let x = a[0], y = a[1]; o.push([y / 10, x / 10]); for (let i = 2; i < a.length; i += 2) { x += a[i]; y += a[i + 1]; o.push([y / 10, x / 10]); } return o; };
const dens = c => {
  const o = [];
  for (let i = 0; i < c.length; i++) {
    const a = c[i], b = c[(i + 1) % c.length], n = Math.max(1, Math.ceil(Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1])) / 3));
    for (let j = 0; j < n; j++) o.push([a[0] + (b[0] - a[0]) * j / n, a[1] + (b[1] - a[1]) * j / n]);
  }
  return o;
};
const LANDD = LANDQ.map(dec).map(dens), LAKED = LAKEQ.map(dec).map(dens), BORD = BORDQ.map(dec);
const CITIES = [['Bangkok',13.75,100.5],['Chiang Mai',18.79,98.98],['Phuket',7.88,98.39],['Hat Yai',7.01,100.47],['Singapore',1.35,103.82],['Kuala Lumpur',3.14,101.69],['Jakarta',-6.2,106.85],['Manila',14.6,120.98],['Hanoi',21.03,105.85],['Ho Chi Minh',10.82,106.63],['Hong Kong',22.32,114.17],['Shanghai',31.23,121.47],['Beijing',39.9,116.4],['Seoul',37.57,126.98],['Tokyo',35.68,139.69],['Taipei',25.03,121.57],['Delhi',28.61,77.21],['Mumbai',19.08,72.88],['Dubai',25.2,55.27],['Istanbul',41.01,28.98],['Moscow',55.75,37.62],['Cairo',30.04,31.24],['Nairobi',-1.29,36.82],['Johannesburg',-26.2,28.05],['Lagos',6.52,3.38],['London',51.51,-.13],['Paris',48.86,2.35],['Frankfurt',50.11,8.68],['Madrid',40.42,-3.7],['Rome',41.9,12.5],['New York',40.71,-74.0],['Los Angeles',34.05,-118.24],['Chicago',41.88,-87.63],['Mexico City',19.43,-99.13],['São Paulo',-23.55,-46.63],['Buenos Aires',-34.6,-58.38],['Sydney',-33.87,151.21],['Melbourne',-37.81,144.96],['Auckland',-36.85,174.76],['Honolulu',21.31,-157.86]];
/* ---------- สถานที่สำหรับนำทาง (POI) ---------- */
// cat: airport | terminal | arl | bus | parking · ถ้าไม่มี lat/lon จะส่งข้อความ q ให้ Google ค้นหา (near = พิกัดโดยประมาณไว้ดูตัวอย่างบนลูกโลก)
const POIS = [];
Object.entries(AP).forEach(([k, v]) => {
  POIS.push({id: 'ap-' + k, cat: 'airport', name: `สนามบิน${v[2]} (${k})`, lat: v[0], lon: v[1]});
  POIS.push({id: 'tm-' + k, cat: 'terminal', name: `อาคารผู้โดยสาร ${k} · ${v[2]}`, q: `${k} airport passenger terminal`, near: [v[0], v[1]]});
  POIS.push({id: 'pk-' + k, cat: 'parking', name: `ที่จอดรถ ${k} · ${v[2]}`, q: `${k} airport parking`, near: [v[0], v[1]]});
});
ROUTES.forEach(r => r.stops.forEach((s, i) =>
  POIS.push({id: `st-${r.id}-${i}`, cat: r.id === 'ARL' ? 'arl' : 'bus', name: `${r.code} · ${s[0]}`, lat: s[1], lon: s[2]})));
const poiById = id => POIS.find(p => p.id === id);
const ll = p => p.lat != null ? [p.lat, p.lon] : (p.near || null);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));

/* ---------- Math ---------- */
const R = Math.PI / 180, DEG = 180 / Math.PI;
function km(a, b, c, d) {
  const x = Math.sin((c - a) * R / 2) ** 2 + Math.cos(a * R) * Math.cos(c * R) * Math.sin((d - b) * R / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(x));
}
function bearing(a, b, c, d) {
  const y = Math.sin((d - b) * R) * Math.cos(c * R);
  const x = Math.cos(a * R) * Math.sin(c * R) - Math.sin(a * R) * Math.cos(c * R) * Math.cos((d - b) * R);
  return (Math.atan2(y, x) / R + 360) % 360;
}

/* ---------- State ---------- */
let flights = DB.map(r => ({id: r[0], al: r[0].slice(0, 2), o: r[1], d: r[2], p: r[3], alt: r[4], spd: r[5], st: r[6], lat: 0, lon: 0, hd: 0, live: false}));
let sel = null, curTab = 'radar', selRoute = null;
let flt = 'all', bAp = 'BKK', bDir = 'dep', U = false, favs = [];
try { favs = JSON.parse(localStorage.getItem('st_favs') || '[]'); } catch (e) {}
const THS = ['BKK', 'DMK', 'CNX', 'HKT', 'KKC', 'HDY', 'UTH', 'CEI', 'USM', 'KBV'];
const dom = f => THS.includes(f.o) && THS.includes(f.d);
const match = f => flt === 'all' || (flt === 'live' ? f.live : flt === 'dom' ? dom(f) : ((f.av || !f.live) && !dom(f)));
const vis = () => flights.filter(match);
const fs = f => U ? `${Math.round(f.spd * .54)} kts` : `${f.spd} km/h`;
const fa = f => U ? `${Math.round(f.alt * 3.281).toLocaleString()} ft` : `${f.alt.toLocaleString()} m`;

function place(f) {
  if (f.live) return;
  const o = AP[f.o], d = AP[f.d];
  f.lat = o[0] + (d[0] - o[0]) * f.p;
  f.lon = o[1] + (d[1] - o[1]) * f.p;
  f.hd = Math.round(bearing(f.lat, f.lon, d[0], d[1]));
}
flights.forEach(place);

const buses = ROUTES.map(r => ({r, p: .3, dir: 1}));
function busPos(v) {
  const s = v.r.stops, n = s.length - 1, x = Math.min(n - .0001, v.p * n), i = Math.floor(x), t = x - i;
  const next = v.dir > 0 ? s[i + 1] : s[i];
  v.lat = s[i][1] + (s[i + 1][1] - s[i][1]) * t;
  v.lon = s[i][2] + (s[i + 1][2] - s[i][2]) * t;
  v.next = next[0];
  v.eta = Math.max(1, Math.round((v.dir > 0 ? 1 - t : t) * 6 + 1));
}
buses.forEach(busPos);

/* ---------- Globe engine (Canvas 2D, orthographic projection) ---------- */
const cv = document.getElementById('map'), ctx = cv.getContext('2d');
let W = 0, H = 0, dpr = 1, dirty = true;
const V = {lon: 100.5, lat: 15, k: 1, vlon: 0, vlat: 0};
let GR = 300, CX = null, CY = null, sp0 = 0, cp0 = 1, anim = null, spin = false;
const hits = [];

function pad() {
  if (document.getElementById('panel').classList.contains('hide')) return {top: 60, left: 0, right: 0, bottom: 0};
  return innerWidth < 768
    ? {top: 60, left: 0, right: 0, bottom: Math.round(innerHeight * .46)}
    : {top: 60, left: Math.min(470, innerWidth - 24) + 24, right: 0, bottom: 0};
}
function area() {
  const p = pad(), w = W - p.left - p.right, h = H - p.top - p.bottom;
  return {cx: p.left + w / 2, cy: p.top + h / 2, w, h};
}
const baseR = a => Math.max(100, Math.min(a.w, a.h) * .42);
function resize() {
  dpr = Math.min(2, devicePixelRatio || 1); W = innerWidth; H = innerHeight;
  cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); dirty = true;
}
addEventListener('resize', resize); resize();

function proj(lat, lon) {
  const ph = lat * R, dl = (lon - V.lon) * R, cph = Math.cos(ph), sph = Math.sin(ph), cd = Math.cos(dl);
  return {x: CX + GR * cph * Math.sin(dl), y: CY - GR * (cp0 * sph - sp0 * cph * cd), c: sp0 * sph + cp0 * cph * cd};
}
function unproj(x, y) {   // พิกเซล → lat/lon (กลับด้านของ proj)
  const dx = (x - CX) / GR, dy = (CY - y) / GR, rho = Math.hypot(dx, dy);
  if (rho > 1) return null;
  if (rho < 1e-9) return {lat: V.lat, lon: V.lon};
  const c = Math.asin(rho), sc = Math.sin(c), cc = Math.cos(c);
  const lat = Math.asin(cc * sp0 + dy * sc * cp0 / rho);
  const lon = V.lon + Math.atan2(dx * sc, rho * cp0 * cc - dy * sp0 * sc) * DEG;
  return {lat: lat * DEG, lon: ((lon + 540) % 360) - 180};
}

function fly(lat, lon, k, s) {
  const dl = ((lon - V.lon + 540) % 360) - 180;
  anim = {t0: performance.now(), d: Math.max(1, s * 1000), l0: V.lon, dl, a0: V.lat, a1: lat, z0: Math.log(V.k), z1: Math.log(Math.max(.6, Math.min(3000, k)))};
  dirty = true;
}
function routeFit(r) {
  const la = r.stops.map(s => s[1]), lo = r.stops.map(s => s[2]), a = area();
  const clat = (Math.max(...la) + Math.min(...la)) / 2, clon = (Math.max(...lo) + Math.min(...lo)) / 2;
  const span = Math.max(Math.max(...la) - Math.min(...la), (Math.max(...lo) - Math.min(...lo)) * Math.cos(clat * R), .02) * R;
  return [clat, clon, Math.min(a.w, a.h) * .7 / span / baseR(a)];
}
function toggleSpin() {
  spin = !spin;
  document.getElementById('spinbtn').textContent = spin ? '⏸ หยุดหมุน' : '⟳ หมุนโลก';
  dirty = true;
}
function stopSpin() { if (spin) toggleSpin(); }
function togglePanel() { document.getElementById('panel').classList.toggle('hide'); dirty = true; }

/* drawing helpers */
function poly(ps) {
  let pen = false;
  for (const p of ps) {
    if (p.c > 0) { pen ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y); pen = true; } else pen = false;
  }
}
function rrect(x, y, w, h, r) { ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x, y, w, h, r) : ctx.rect(x, y, w, h); }
function grid() {
  const hs = Math.min(180, Math.hypot(W, H) / 2 / GR * DEG * 1.3), st = hs > 60 ? 30 : hs > 25 ? 15 : hs > 8 ? 5 : hs > 2 ? 1 : .25;
  const l0 = hs >= 90 ? -180 : Math.floor((V.lon - hs * 2) / st) * st, l1 = hs >= 90 ? 180 : V.lon + hs * 2;
  const a0 = hs >= 90 ? -90 : Math.max(-90, Math.floor((V.lat - hs) / st) * st), a1 = hs >= 90 ? 90 : Math.min(90, V.lat + hs);
  const ss = Math.max(.1, Math.min(4, hs / 15));
  ctx.strokeStyle = 'rgba(56,189,248,.13)'; ctx.lineWidth = 1; ctx.beginPath();
  for (let lo = l0; lo <= l1; lo += st) { const ps = []; for (let la = a0; la <= a1 + 1e-9; la += ss) ps.push(proj(la, lo)); poly(ps); }
  for (let la = a0; la <= a1; la += st) { const ps = []; for (let lo = l0; lo <= l1 + 1e-9; lo += ss) ps.push(proj(la, lo)); poly(ps); }
  ctx.stroke();
}
function land() { ringsDraw(LANDD, '#2e7a5c', '#a6f0c9'); ringsDraw(LAKED, '#0c2a55', '#3d7fc0'); borders(); }
function borders() {
  ctx.strokeStyle = 'rgba(255,255,255,.3)'; ctx.lineWidth = .8; ctx.beginPath();
  for (const b of BORD) poly(b.map(p => proj(p[0], p[1])));
  ctx.stroke();
}
function cities() {
  ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  for (const c of CITIES) {
    const p = proj(c[1], c[2]); if (p.c <= .05) continue;
    ctx.globalAlpha = Math.min(1, p.c * 4);
    const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, 9); g.addColorStop(0, 'rgba(255,210,120,.95)'); g.addColorStop(1, 'rgba(255,170,60,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, 9, 0, 7); ctx.fill();
    if (V.k >= 1.8) { ctx.font = `600 10px ${MONO}`; ctx.fillStyle = 'rgba(232,238,252,.9)'; ctx.fillText(c[0], p.x + 8, p.y); }
    ctx.globalAlpha = 1;
  }
}
function ringsDraw(list, fc, sc) {
  ctx.fillStyle = fc; ctx.strokeStyle = sc; ctx.lineWidth = 1;
  for (const pl of list) {
    const pts = pl.map(p => proj(p[0], p[1]));
    if (!pts.some(p => p.c > 0)) continue;
    const q = pts.map(p => {
      if (p.c > 0) return {x: p.x, y: p.y, h: 0};
      const dx = p.x - CX, dy = p.y - CY, l = Math.hypot(dx, dy) || 1;
      return {x: CX + dx / l * GR, y: CY + dy / l * GR, h: 1, a: Math.atan2(dy, dx)};
    });
    ctx.beginPath(); ctx.moveTo(q[0].x, q[0].y);
    for (let i = 1; i <= q.length; i++) {
      const p = q[i % q.length], o = q[i - 1];
      if (o.h && p.h) { const d = ((p.a - o.a + 3 * Math.PI) % (2 * Math.PI)) - Math.PI; ctx.arc(CX, CY, GR, o.a, o.a + d, d < 0); }
      else ctx.lineTo(p.x, p.y);
    }
    ctx.closePath(); ctx.fill(); ctx.stroke();
  }
}
const PLANE = new Path2D('M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z');
const MONO = '"JetBrains Mono",ui-monospace,Menlo,Consolas,monospace';
function tagBox(text, x, y, bg, fg, border) {
  ctx.font = `700 10px ${MONO}`; const w = ctx.measureText(text).width + 10;
  rrect(x - w / 2, y - 8, w, 16, 6); ctx.fillStyle = bg; ctx.fill();
  if (border) { ctx.strokeStyle = border; ctx.lineWidth = 1; ctx.stroke(); }
  ctx.fillStyle = fg; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, x, y + .5);
}
function samp(a, b, n) { const o = []; for (let i = 0; i <= n; i++) o.push(proj(a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n)); return o; }

/* ---------- ไทล์แผนที่จริง วาดทับบนลูกโลก (มีหลายแหล่ง สลับอัตโนมัติถ้าแหล่งแรกโหลดไม่ได้) ---------- */
const TILES = new Map();
let tileOK = false, tileErr = 0, tileLoaded = 0, MP = 0;
const ES = 'https://server.arcgisonline.com/ArcGIS/rest/services/';
const esri = n => (z, x, y) => `${ES}${n}/MapServer/tile/${z}/${y}/${x}`;
const MPS = [
  {n: 'ดาวเทียม', b: esri('World_Imagery'), l: esri('Reference/World_Boundaries_and_Places')},
  {n: 'มืด', b: esri('Canvas/World_Dark_Gray_Base'), l: esri('Canvas/World_Dark_Gray_Reference')},
  {n: 'ถนน OSM', b: (z, x, y) => `https://tile.openstreetmap.org/${z}/${x}/${y}.png`},
  {n: 'ถนน CARTO', b: (z, x, y) => `https://a.basemaps.cartocdn.com/rastertiles/voyager/${z}/${x}/${y}.png`}
];
const turl = (kind, z, x, y) => MPS[MP][kind](z, x, y);
function nextMap(auto) {
  MP = (MP + 1) % MPS.length; tileErr = 0; tileLoaded = 0; tileOK = false; dirty = true;
  document.getElementById('mapbtn').textContent = '🛰 แผนที่: ' + MPS[MP].n + (auto === true ? ' (อัตโนมัติ)' : '');
}
function tileGet(kind, z, x, y, load) {
  const key = `${kind}${MP}/${z}/${x}/${y}`;
  let t = TILES.get(key);
  if (!t && load) {
    const mp = MP;
    t = {img: new Image(), ok: false};
    t.img.onload = () => { t.ok = true; if (kind === 'b' && mp === MP) tileLoaded++; dirty = true; };
    t.img.onerror = () => { t.fail = true; if (kind === 'b' && mp === MP && !tileLoaded && ++tileErr >= 6) nextMap(true); };
    t.img.src = turl(kind, z, x, y);
    TILES.set(key, t);
    if (TILES.size > 900) { for (const k of TILES.keys()) { if (+k.split('/')[1] > 2) TILES.delete(k); if (TILES.size < 650) break; } }
  }
  return t && t.ok ? t : null;
}
setInterval(() => { if (!tileLoaded && performance.now() > 6000) nextMap(true); }, 7000);   // เครือข่ายค้าง → ลองแหล่งถัดไป
function tileSrc(z, x, y) {
  const t = tileGet('b', z, x, y, true);
  if (t) return {img: t.img, bx: 0, by: 0, bs: t.img.naturalWidth || 256};
  for (let dz = 1; dz <= z; dz++) {
    const p = tileGet('b', z - dz, x >> dz, y >> dz, z - dz <= 2);
    if (p) { const iw = p.img.naturalWidth || 256, s = iw / 2 ** dz; return {img: p.img, bx: (x - ((x >> dz) << dz)) * s, by: (y - ((y >> dz) << dz)) * s, bs: s}; }
  }
  return null;
}
function pc(lat, lon) {
  const p = proj(lat, lon);
  if (p.c <= 0) { const dx = p.x - CX, dy = p.y - CY, l = Math.hypot(dx, dy) || 1; p.x = CX + dx / l * GR; p.y = CY + dy / l * GR; }
  return p;
}
function tri(img, p0, p1, p2, u0, v0, u1, v1, u2, v2) {
  const minx = Math.min(p0.x, p1.x, p2.x), maxx = Math.max(p0.x, p1.x, p2.x), miny = Math.min(p0.y, p1.y, p2.y), maxy = Math.max(p0.y, p1.y, p2.y);
  if (maxx < 0 || minx > W || maxy < 0 || miny > H) return;
  const d = u0 * (v1 - v2) + u1 * (v2 - v0) + u2 * (v0 - v1);
  if (Math.abs(d) < 1e-9) return;
  const x0 = p0.x, y0 = p0.y, x1 = p1.x, y1 = p1.y, x2 = p2.x, y2 = p2.y;
  const cx = (x0 + x1 + x2) / 3, cy = (y0 + y1 + y2) / 3;
  ctx.save(); ctx.beginPath();
  [[x0, y0], [x1, y1], [x2, y2]].forEach(([x, y], i) => {
    const dx = x - cx, dy = y - cy, l = Math.hypot(dx, dy) || 1, ex = x + dx / l * .7, ey = y + dy / l * .7;
    i ? ctx.lineTo(ex, ey) : ctx.moveTo(ex, ey);
  });
  ctx.closePath(); ctx.clip();
  ctx.transform(
    (x0 * (v1 - v2) + x1 * (v2 - v0) + x2 * (v0 - v1)) / d, (y0 * (v1 - v2) + y1 * (v2 - v0) + y2 * (v0 - v1)) / d,
    (x0 * (u2 - u1) + x1 * (u0 - u2) + x2 * (u1 - u0)) / d, (y0 * (u2 - u1) + y1 * (u0 - u2) + y2 * (u1 - u0)) / d,
    (x0 * (u1 * v2 - u2 * v1) + x1 * (u2 * v0 - u0 * v2) + x2 * (u0 * v1 - u1 * v0)) / d,
    (y0 * (u1 * v2 - u2 * v1) + y1 * (u2 * v0 - u0 * v2) + y2 * (u0 * v1 - u1 * v0)) / d);
  const iw = img.naturalWidth || 256, ih = img.naturalHeight || 256;
  const bx = Math.max(0, Math.floor(Math.min(u0, u1, u2)) - 1), by = Math.max(0, Math.floor(Math.min(v0, v1, v2)) - 1);
  const bw = Math.min(iw, Math.ceil(Math.max(u0, u1, u2)) + 1) - bx, bh = Math.min(ih, Math.ceil(Math.max(v0, v1, v2)) + 1) - by;
  if (bw > 0 && bh > 0) ctx.drawImage(img, bx, by, bw, bh, bx, by, bw, bh);
  ctx.restore();
}
function drawTiles() {
  const lc = Math.min(75, Math.abs(V.lat)), cl = Math.cos(lc * R);
  const z = Math.max(1, Math.min(16, Math.floor(Math.log2(2 * Math.PI * GR * cl / 256) + .75))), N = 2 ** z;
  const tpx = GR * 2 * Math.PI / N * cl, rad = Math.ceil(Math.hypot(W, H) / 2 / tpx) + 1;
  const mx = (V.lon + 180) / 360 * N, la = Math.max(-85, Math.min(85, V.lat));
  const my = (1 - Math.asinh(Math.tan(la * R)) / Math.PI) / 2 * N;
  const full = 2 * rad + 1 >= N, xs = [], ys = [];
  if (full) for (let i = 0; i < N; i++) xs.push(i); else for (let d = -rad; d <= rad; d++) xs.push((((Math.floor(mx) + d) % N) + N) % N);
  const y0 = full ? 0 : Math.max(0, Math.floor(my) - rad), y1 = full ? N - 1 : Math.min(N - 1, Math.floor(my) + rad);
  for (let y = y0; y <= y1; y++) ys.push(y);
  const nn = z <= 2 ? 8 : z === 3 ? 5 : z === 4 ? 4 : z <= 6 ? 3 : 2;
  const mlat = yy => Math.atan(Math.sinh(Math.PI * (1 - 2 * yy / N))) * DEG;
  const jobs = [];
  for (const x of xs) for (const y of ys) {
    let seen = false;
    for (let i = 0; i <= 2 && !seen; i++) for (let j = 0; j <= 2 && !seen; j++) seen = proj(mlat(y + j / 2), (x + i / 2) / N * 360 - 180).c > -.02;
    if (!seen) continue;
    const src = tileSrc(z, x, y); if (!src) continue;
    const lons = [], lats = [];
    for (let i = 0; i <= nn; i++) { lons.push((x + i / nn) / N * 360 - 180); lats.push(mlat(y + i / nn)); }
    const vt = [];
    for (let j = 0; j <= nn; j++) for (let i = 0; i <= nn; i++) vt.push(pc(lats[j], lons[i]));
    jobs.push({x, y, src, vt});
  }
  const paint = (img0, bx, by, bs, vt) => {
    const at = (i, j) => vt[j * (nn + 1) + i], uv = k => k / nn * bs;
    for (let j = 0; j < nn; j++) for (let i = 0; i < nn; i++) {
      const a = at(i, j), b = at(i + 1, j), c = at(i, j + 1), d = at(i + 1, j + 1);
      if (a.c <= 0 && b.c <= 0 && c.c <= 0 && d.c <= 0) continue;
      tri(img0, a, b, c, bx + uv(i), by + uv(j), bx + uv(i + 1), by + uv(j), bx + uv(i), by + uv(j + 1));
      tri(img0, b, d, c, bx + uv(i + 1), by + uv(j), bx + uv(i + 1), by + uv(j + 1), bx + uv(i), by + uv(j + 1));
    }
  };
  jobs.forEach(t => paint(t.src.img, t.src.bx, t.src.by, t.src.bs, t.vt));
  if (MPS[MP].l) jobs.forEach(t => {   // ชื่อสถานที่/เส้นแบ่งเขต (โหลดเฉพาะไทล์ที่ตรงระดับซูม)
    const l = tileGet('l', z, t.x, t.y, true);
    if (l) paint(l.img, 0, 0, l.img.naturalWidth || 256, t.vt);
  });
  const ok = jobs.length > 0;
  if (ok !== tileOK) { tileOK = ok; dirty = true; }
}
for (let x = 0; x < 4; x++) for (let y = 0; y < 4; y++) tileGet('b', 2, x, y, true);

function draw(a) {
  GR = baseR(a) * V.k; sp0 = Math.sin(V.lat * R); cp0 = Math.cos(V.lat * R);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H); hits.length = 0;
  const big = GR > 2500;
  if (big) { ctx.fillStyle = '#10294f'; ctx.fillRect(0, 0, W, H); }
  else {
    let g = ctx.createRadialGradient(CX, CY, GR * .97, CX, CY, GR * 1.16);
    g.addColorStop(0, 'rgba(56,189,248,.5)'); g.addColorStop(1, 'rgba(56,189,248,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(CX, CY, GR * 1.16, 0, 7); ctx.fill();
    g = ctx.createRadialGradient(CX - GR * .35, CY - GR * .4, GR * .1, CX, CY, GR);
    g.addColorStop(0, '#1a4177'); g.addColorStop(1, '#081a3a');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(CX, CY, GR, 0, 7); ctx.fill();
  }
  ctx.save();
  if (!big) { ctx.beginPath(); ctx.arc(CX, CY, GR, 0, 7); ctx.clip(); }
  land(); if (!tileOK) { grid(); cities(); } drawTiles();
  if (!big) {
    const g = ctx.createRadialGradient(CX, CY, GR * .55, CX, CY, GR);
    g.addColorStop(0, 'rgba(2,6,23,0)'); g.addColorStop(1, 'rgba(2,6,23,.55)');
    ctx.fillStyle = g; ctx.fillRect(CX - GR, CY - GR, GR * 2, GR * 2);
  }
  ctx.restore();

  // เส้นทางรถรับส่ง + จุดจอด
  ROUTES.forEach(r => {
    const ps = r.stops.map(s => proj(s[1], s[2]));
    ctx.strokeStyle = r.color; ctx.globalAlpha = .75; ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.beginPath(); poly(ps); ctx.stroke(); ctx.globalAlpha = 1;
    ps.forEach((p, i) => {
      if (p.c <= 0) return;
      ctx.beginPath(); ctx.arc(p.x, p.y, 4.5, 0, 7); ctx.fillStyle = r.color; ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.5; ctx.stroke();
      if (V.k > 150) { ctx.font = `600 11px ${MONO}`; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#e8eefc'; ctx.fillText(r.stops[i][0], p.x + 9, p.y - 9); }
    });
  });

  // เส้นทางบินของเที่ยวบินที่เลือก
  const sf = sel && flights.find(x => x.id === sel);
  if (sf && !sf.live) {
    const o = AP[sf.o], d = AP[sf.d], cur = [sf.lat, sf.lon];
    ctx.strokeStyle = '#F59E0B'; ctx.lineWidth = 3.5; ctx.beginPath(); poly(samp(o, cur, 40)); ctx.stroke();
    ctx.strokeStyle = 'rgba(56,189,248,.75)'; ctx.lineWidth = 2; ctx.setLineDash([6, 8]); ctx.beginPath(); poly(samp(cur, d, 40)); ctx.stroke(); ctx.setLineDash([]);
  }

  // สนามบิน
  Object.entries(AP).forEach(([k, v]) => {
    const p = proj(v[0], v[1]); if (p.c <= 0) return;
    ctx.globalAlpha = Math.min(1, p.c * 5);
    if (V.k < 2.5) { ctx.beginPath(); ctx.arc(p.x, p.y, 3, 0, 7); ctx.fillStyle = '#38BDF8'; ctx.fill(); }
    else tagBox(k, p.x, p.y, 'rgba(7,17,38,.85)', '#38BDF8', 'rgba(56,189,248,.4)');
    ctx.globalAlpha = 1; hits.push({x: p.x, y: p.y, r: 14, fn: () => airport(k)});
  });

  // เส้นทางนำทาง (จาก Google Directions หรือเส้นตรงตัวอย่าง) + ตำแหน่งปัจจุบัน + หมุด
  if (navPath && navPath.length > 1) {
    const ps = navPath.map(p => proj(p[0], p[1]));
    ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    ctx.strokeStyle = 'rgba(2,6,23,.7)'; ctx.lineWidth = 7; ctx.beginPath(); poly(ps); ctx.stroke();
    ctx.strokeStyle = '#a3e635'; ctx.lineWidth = 4; ctx.beginPath(); poly(ps); ctx.stroke();
  }
  [[gps, '#38BDF8'], [pin, '#fb7185']].forEach(([m, c]) => {
    if (!m) return; const p = proj(m.lat, m.lon); if (p.c <= 0) return;
    ctx.beginPath(); ctx.arc(p.x, p.y, 10, 0, 7); ctx.fillStyle = c + '55'; ctx.fill();
    ctx.beginPath(); ctx.arc(p.x, p.y, 5, 0, 7); ctx.fillStyle = c; ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.stroke();
  });

  // รถรับส่ง
  buses.forEach(v => {
    const p = proj(v.lat, v.lon); if (p.c <= 0) return;
    ctx.globalAlpha = Math.min(1, p.c * 5);
    rrect(p.x - 14, p.y - 14, 28, 28, 10); ctx.fillStyle = v.r.color; ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#fff'; ctx.font = `700 9px ${MONO}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(v.r.code.slice(0, 3), p.x, p.y + .5);
    ctx.globalAlpha = 1; hits.push({x: p.x, y: p.y, r: 16, fn: () => route(v.r.id)});
  });

  // เครื่องบิน
  const list = flights.filter(match).sort((x, y) => (x.id === sel) - (y.id === sel));
  list.forEach(f => {
    const p = proj(f.lat, f.lon); if (p.c <= 0) return;
    const on = sel === f.id, col = on ? '#F59E0B' : (AL[f.al] ? AL[f.al][1] : '#38BDF8');
    const n = proj(Math.min(89.9, f.lat + 1), f.lon), north = Math.atan2(n.x - p.x, -(n.y - p.y));
    ctx.save(); ctx.globalAlpha = Math.min(1, p.c * 5);
    ctx.translate(p.x, p.y); ctx.rotate(north + f.hd * R);
    const s = (on ? 1.3 : 1) * 28 / 24; ctx.scale(s, s); ctx.translate(-12, -12);
    ctx.shadowColor = 'rgba(0,0,0,.5)'; ctx.shadowBlur = 5; ctx.fillStyle = col; ctx.fill(PLANE);
    ctx.shadowBlur = 0; ctx.lineWidth = 1.2; ctx.strokeStyle = '#0B1B3A'; ctx.stroke(PLANE);
    ctx.restore();
    if (on) tagBox(f.id, p.x, p.y + 28, '#F59E0B', '#0B1B3A');
    hits.push({x: p.x, y: p.y, r: 16, fn: () => pick(f.id)});
  });
}

function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.min(.1, (now - (frame.t || now)) / 1000); frame.t = now;
  const a = area();
  if (anim) {
    const t = Math.min(1, (now - anim.t0) / anim.d), e = t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    V.lon = anim.l0 + anim.dl * e; V.lat = anim.a0 + (anim.a1 - anim.a0) * e; V.k = Math.exp(anim.z0 + (anim.z1 - anim.z0) * e);
    if (t >= 1) anim = null; dirty = true;
  } else if (!ptrs.size) {
    if (Math.abs(V.vlon) > .002 || Math.abs(V.vlat) > .002) {
      V.lon += V.vlon; V.lat = Math.max(-85, Math.min(85, V.lat + V.vlat)); V.vlon *= .94; V.vlat *= .94; dirty = true;
    }
    if (spin) { V.lon += dt * 8; dirty = true; }
  }
  V.lon = ((V.lon + 540) % 360) - 180;
  if (CX === null) { CX = a.cx; CY = a.cy; }
  else if (Math.abs(CX - a.cx) + Math.abs(CY - a.cy) > .3) { CX += (a.cx - CX) * .2; CY += (a.cy - CY) * .2; dirty = true; }
  if (!dirty) return; dirty = false; draw(a);
}

/* interaction: ลากหมุนโลก · ล้อเมาส์/บีบนิ้วซูม · แตะเลือก · แตะพื้นที่ว่าง (ซูมเข้าแล้ว) = ปักหมุด */
const ptrs = new Map();
let moved = 0, pinch0 = 0, k0 = 1, lastMove = 0;
const clampK = k => Math.max(.6, Math.min(3000, k));
function hitAt(x, y) {
  for (let i = hits.length - 1; i >= 0; i--) { const h = hits[i]; if (Math.hypot(h.x - x, h.y - y) <= h.r) return h; }
  return null;
}
cv.addEventListener('pointerdown', e => {
  cv.setPointerCapture(e.pointerId); ptrs.set(e.pointerId, {x: e.clientX, y: e.clientY});
  moved = 0; stopSpin(); anim = null; V.vlon = V.vlat = 0;
  if (ptrs.size === 2) { const [p, q] = [...ptrs.values()]; pinch0 = Math.hypot(p.x - q.x, p.y - q.y) || 1; k0 = V.k; }
});
cv.addEventListener('pointermove', e => {
  const p = ptrs.get(e.pointerId);
  if (!p) { cv.style.cursor = hitAt(e.clientX, e.clientY) ? 'pointer' : 'grab'; return; }
  const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY;
  if (ptrs.size === 2) {
    const [a, b] = [...ptrs.values()]; V.k = clampK(k0 * (Math.hypot(a.x - b.x, a.y - b.y) / pinch0)); moved += 9;
  } else {
    moved += Math.abs(dx) + Math.abs(dy);
    const cl = Math.max(.25, Math.cos(V.lat * R));
    V.lon -= dx / GR * DEG / cl; V.lat = Math.max(-85, Math.min(85, V.lat + dy / GR * DEG));
    V.vlon = Math.max(-4, Math.min(4, -dx / GR * DEG / cl)); V.vlat = Math.max(-4, Math.min(4, dy / GR * DEG)); lastMove = performance.now();
  }
  dirty = true;
});
function up(e) {
  if (ptrs.size === 1 && moved < 6) {
    const h = hitAt(e.clientX, e.clientY);
    if (h) h.fn(); else if (V.k >= 4) setPin(e.clientX, e.clientY);
  }
  if (performance.now() - lastMove > 80) V.vlon = V.vlat = 0;
  ptrs.delete(e.pointerId);
}
cv.addEventListener('pointerup', up);
cv.addEventListener('pointercancel', e => ptrs.delete(e.pointerId));
cv.addEventListener('wheel', e => { e.preventDefault(); stopSpin(); anim = null; V.k = clampK(V.k * Math.exp(-e.deltaY * .0015)); dirty = true; }, {passive: false});

/* ---------- Live ADS-B (falls back silently to built-in flights) ---------- */
async function live() {
  try {
    const r = await fetch(`https://api.airplanes.live/v2/point/${V.lat.toFixed(2)}/${V.lon.toFixed(2)}/250`);
    if (!r.ok) return;
    const j = await r.json();
    const list = (j.ac || []).filter(a => typeof a.lat === 'number' && typeof a.lon === 'number' && a.alt_baro !== 'ground').slice(0, 60);
    if (!list.length) return;
    const fresh = list.map(a => {
      const id = (a.flight || a.r || a.hex).trim();
      return {id, al: id.slice(0, 2), live: true, o: '', d: '', p: .5, lat: a.lat, lon: a.lon, hd: Math.round(a.track || 0),
        alt: Math.round((typeof a.alt_baro === 'number' ? a.alt_baro : 30000) * .3048), spd: Math.round((a.gs || 430) * 1.852), st: 'En Route'};
    });
    flights = [...flights.filter(f => !f.live || f.av), ...fresh.filter(a => !flights.some(x => x.av && x.id === a.id))];
    document.getElementById('src').textContent = 'ADS-B สด (airplanes.live) + จำลอง';
    dirty = true; render();
  } catch (e) {}
}

/* ---------- Tick ---------- */
setInterval(() => {
  flights.forEach(f => {
    if (f.live) {
      const dd = f.spd / 3600 / 111;
      f.lat += Math.cos(f.hd * R) * dd; f.lon += Math.sin(f.hd * R) * dd;
    } else {
      const o = AP[f.o], d = AP[f.d];
      f.p += f.spd / 3600 / Math.max(150, km(o[0], o[1], d[0], d[1]));
      if (f.p > .98) f.p = .05;
      place(f);
    }
  });
  buses.forEach(v => { v.p += .0045 * v.dir; if (v.p >= .98) { v.p = .98; v.dir = -1 } if (v.p <= .02) { v.p = .02; v.dir = 1 } busPos(v); });
  dirty = true;
}, 1000);
setInterval(live, 15000);
setTimeout(live, 800);

/* ---------- Selection ---------- */
function pick(id) {
  stopSpin(); sel = id; selRoute = null; curTab = 'radar';
  const f = flights.find(x => x.id === id);
  fly(f.lat, f.lon, Math.min(60, Math.max(V.k, 12)), 1);
  dirty = true; tab('radar');
}
function home() { stopSpin(); sel = null; fly(13.75, 100.5, 5, 1.2); dirty = true; tab('radar'); }
function airport(k) { stopSpin(); bAp = k; lastSel = 'ap-' + k; fly(AP[k][0], AP[k][1], 60, 1); tab('board'); }
function route(id) {
  stopSpin(); selRoute = id; sel = null;
  const r = ROUTES.find(x => x.id === id), f = routeFit(r);
  fly(f[0], f[1], f[2], 1.2); dirty = true; tab('shuttle');
}
function tab(t) {
  curTab = t;
  document.querySelectorAll('#tabs button').forEach(b => b.classList.toggle('on', b.dataset.t === t));
  render(true);
}

/* ---------- API keys ---------- */
let keys = {};
try { keys = JSON.parse(localStorage.getItem('st_keys') || '{}'); } catch (e) {}
const msg = t => { document.getElementById('cfgmsg').textContent = t; };
const val = id => document.getElementById(id).value.trim();
function cfg(on) {
  document.getElementById('cfg').classList.toggle('on', on);
  if (on) { document.getElementById('k-av').value = keys.av || ''; document.getElementById('k-gm').value = keys.gm || ''; msg(''); }
}
function saveKeys() {
  keys = {av: val('k-av'), gm: val('k-gm')};
  try { localStorage.setItem('st_keys', JSON.stringify(keys)); } catch (e) {}
  msg('บันทึกแล้ว' + (keys.gm ? ' · ถ้าเพิ่งเปลี่ยนคีย์ Google Maps ให้โหลดหน้าใหม่' : ''));
  if (keys.av) liveAV(true);
}
function clearKeys() {
  keys = {};
  try { localStorage.removeItem('st_keys'); } catch (e) {}
  document.getElementById('k-av').value = ''; document.getElementById('k-gm').value = ''; msg('ลบคีย์แล้ว');
}
async function liveAV(show) {
  if (!keys.av) { if (show) msg('ยังไม่ได้ใส่ AviationStack Key'); return; }
  if (show) msg('กำลังโหลดเที่ยวบินจาก AviationStack...');
  let j = null;
  for (const proto of ['https', 'http']) {
    try {
      j = await (await fetch(`${proto}://api.aviationstack.com/v1/flights?access_key=${encodeURIComponent(keys.av)}&limit=100`)).json();
      if (!(j.error && proto === 'https')) break;
    } catch (e) {}
  }
  if (!j) { if (show) msg('เชื่อมต่อไม่ได้ (แผนฟรีใช้ได้เฉพาะ http จึงใช้ไม่ได้บนเว็บ https)'); return; }
  if (j.error) {
    const c = j.error.code, hint = {
      https_access_restricted: 'แผนฟรีใช้ได้เฉพาะ http: ให้เปิดไฟล์จากเครื่องโดยตรง (file://) ไม่ใช่ผ่านเว็บ https หรืออัปเกรดแผน',
      invalid_access_key: 'คีย์ไม่ถูกต้อง ตรวจว่าคัดลอกครบและไม่มีช่องว่าง',
      usage_limit_reached: 'โควตาเดือนนี้หมดแล้ว',
      function_access_restricted: 'แผนของคุณไม่รองรับข้อมูลนี้'
    }[c];
    if (show) msg((hint || 'AviationStack แจ้งว่า: ' + (j.error.message || c)) + ` [${c}]`);
    return;
  }
  const seen = new Set();
  const list = (j.data || []).filter(r => r.live && typeof r.live.latitude === 'number' && !r.live.is_ground).map(r => {
    const id = (r.flight && (r.flight.iata || r.flight.icao)) || 'AV';
    const o = (r.departure && r.departure.iata) || '', d = (r.arrival && r.arrival.iata) || '', st = String(r.flight_status || '');
    return {id, al: ((r.airline && r.airline.iata) || id.slice(0, 2)).toUpperCase(), live: true, av: true, o, d, rt: `${o || '?'} → ${d || '?'}`, p: .5,
      lat: r.live.latitude, lon: r.live.longitude, hd: Math.round(r.live.direction || 0), alt: Math.round(r.live.altitude || 9500),
      spd: Math.round(r.live.speed_horizontal || 800), st: st === 'cancelled' ? 'Cancelled' : st === 'landed' ? 'Landed' : 'En Route'};
  }).filter(f => !seen.has(f.id) && seen.add(f.id)).slice(0, 60);
  if (!list.length) { if (show) msg('ไม่พบเที่ยวบินที่มีตำแหน่งสด (แผนฟรีมักไม่ส่งตำแหน่ง หรือโควตาหมด)'); return; }
  const ids = new Set(list.map(f => f.id));
  flights = [...flights.filter(f => !(f.av || ids.has(f.id))), ...list];
  document.getElementById('src').textContent = 'AviationStack + ADS-B + จำลอง';
  dirty = true; render();
  if (show) msg(`โหลดสำเร็จ ${list.length} เที่ยวบิน`);
}

/* ---------- Google Maps Navigation ---------- */
const NCATS = [['airport', '✈', 'สนามบิน'], ['terminal', '🏢', 'เทอร์มินัล'], ['arl', '🚆', 'Airport Rail Link'], ['bus', '🚌', 'ป้ายรถ'], ['parking', '🅿', 'ที่จอดรถ'], ['pin', '📍', 'จุดที่เลือก']];
const NAV = {cat: 'airport', to: 'ap-BKK', toText: '', from: 'gps', fromText: '', mode: 'driving', s: '', msg: ''};
let gps = null, pin = null, lastSel = null, navPath = null, gmap = null, gdr = null, gsv = null, gmP = null;
const navRender = () => render(true);
const opt = (v, t, s) => `<option value="${v}"${s ? ' selected' : ''}>${t}</option>`;
function navMsg(t) { NAV.msg = t; const e = document.getElementById('navmsg'); if (e) e.textContent = t; }
const pd = p => ({label: p.name, s: p.lat != null ? `${p.lat},${p.lon}` : p.q, ll: ll(p)});
const pinD = (label) => ({label, s: `${pin.lat.toFixed(6)},${pin.lon.toFixed(6)}`, ll: [pin.lat, pin.lon]});
function navDest() {
  if (NAV.toText.trim()) return {label: NAV.toText.trim(), s: NAV.toText.trim(), ll: null};
  if (NAV.cat === 'pin') { if (pin) return pinD('จุดที่ปักหมุด'); const p = lastSel && poiById(lastSel); return p ? pd(p) : null; }
  const p = poiById(NAV.to); return p ? pd(p) : null;
}
function navOrigin() {
  if (NAV.fromText.trim()) return {label: NAV.fromText.trim(), s: NAV.fromText.trim(), ll: null};
  if (NAV.from === 'gps') return gps ? {label: 'ตำแหน่งปัจจุบัน', s: `${gps.lat},${gps.lon}`, ll: [gps.lat, gps.lon]} : null;
  if (NAV.from === 'pin') return pin ? pinD('จุดที่ปักหมุด') : null;
  const p = poiById(NAV.from); return p ? pd(p) : null;
}
function getGps(cb) {
  if (!navigator.geolocation) { navMsg('เบราว์เซอร์นี้ไม่รองรับการระบุตำแหน่ง'); return; }
  navMsg('กำลังขอตำแหน่งปัจจุบัน...');
  navigator.geolocation.getCurrentPosition(p => {
    gps = {lat: p.coords.latitude, lon: p.coords.longitude}; dirty = true;
    navMsg('ได้ตำแหน่งปัจจุบันแล้ว'); if (cb) cb();
  }, () => navMsg('ไม่ได้รับอนุญาตหรือหาตำแหน่งไม่ได้ · ปุ่ม "เปิด Google Maps" ยังใช้ตำแหน่งของอุปกรณ์เองได้'), {enableHighAccuracy: true, timeout: 10000});
}
function setPin(x, y) {
  const p = unproj(x, y); if (!p) return;
  pin = p; NAV.cat = 'pin'; NAV.toText = ''; dirty = true; tab('nav');
}
function navTo(cat, id) {
  NAV.cat = cat; if (id) NAV.to = id; NAV.toText = '';
  const p = id && poiById(id), c = p && ll(p);
  if (c) { stopSpin(); fly(c[0], c[1], 40, 1); }
  tab('nav');
}
function quickGM(id) { const p = poiById(id); if (!p) return; NAV.cat = p.cat; NAV.to = id; NAV.toText = ''; openGM(); }
function navPick(id) { const p = poiById(id); NAV.to = id; NAV.cat = p.cat; NAV.toText = ''; const c = ll(p); if (c) fly(c[0], c[1], 40, 1); navRender(); }
function navText() { NAV.toText = NAV.s; navRender(); }
function navSug(v) {
  NAV.s = v; const s = v.trim().toLowerCase(), box = document.getElementById('navsug'); if (!box) return;
  if (!s) { box.innerHTML = ''; return; }
  const m = POIS.filter(p => p.name.toLowerCase().includes(s) || p.id.toLowerCase().includes(s) || (p.q || '').toLowerCase().includes(s)).slice(0, 6);
  box.innerHTML = m.map(p => `<button onclick="navPick('${p.id}')">${esc(p.name)}</button>`).join('') +
    `<button onclick="navText()" style="color:var(--sky)">🔎 ใช้ “${esc(v)}” เป็นปลายทาง (ให้ Google ค้นหา)</button>`;
}
function openGM() {
  const d = navDest(); if (!d) { navMsg('เลือกปลายทางก่อน'); return; }
  if (NAV.from === 'pin' && !pin && !NAV.fromText.trim()) { navMsg('ยังไม่ได้ปักหมุดต้นทาง'); return; }
  const o = navOrigin();
  let u = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(d.s)}&travelmode=${NAV.mode}`;
  if (NAV.mode !== 'transit') u += '&dir_action=navigate';
  if (o) u += `&origin=${encodeURIComponent(o.s)}`;   // ไม่ส่ง origin = Google ใช้ตำแหน่งปัจจุบันของอุปกรณ์
  window.open(u, '_blank', 'noopener');
  navMsg(`เปิด Google Maps: ${o ? o.label : 'ตำแหน่งปัจจุบัน'} → ${d.label}`);
}
function previewLine(o, d) {
  if (!o || !d || !o.ll || !d.ll) return false;
  navPath = Array.from({length: 41}, (_, i) => [o.ll[0] + (d.ll[0] - o.ll[0]) * i / 40, o.ll[1] + (d.ll[1] - o.ll[1]) * i / 40]);
  fitPath(); return true;
}
function fitPath() { const f = routeFit({stops: navPath.map(p => ['', p[0], p[1]])}); stopSpin(); fly(f[0], f[1], Math.min(f[2], 400), 1.2); dirty = true; }
function loadGM() {
  if (window.google && google.maps) return Promise.resolve();
  if (gmP) return gmP;
  gmP = new Promise((ok, no) => {
    window.__gm = ok;
    window.gm_authFailure = () => navMsg('Google ปฏิเสธคีย์: ตรวจ HTTP referrer ที่จำกัดไว้ และเปิด Maps JavaScript API + Directions API');
    const s = document.createElement('script');
    s.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(keys.gm)}&callback=__gm&language=th&region=TH`;
    s.async = true; s.onerror = () => { gmP = null; no(new Error('load')); };
    document.head.appendChild(s);
  });
  return gmP;
}
function showRoute() {
  const d = navDest(); if (!d) { navMsg('เลือกปลายทางก่อน'); return; }
  if (NAV.from === 'pin' && !pin && !NAV.fromText.trim()) { navMsg('ยังไม่ได้ปักหมุดต้นทาง'); return; }
  if (NAV.from === 'gps' && !gps && !NAV.fromText.trim()) { getGps(showRoute); return; }
  const o = navOrigin();
  if (!keys.gm) {
    navMsg(previewLine(o, d) ? 'ยังไม่ได้ใส่ Google Maps API Key จึงแสดงเส้นตรงบนลูกโลกแทน · ใส่คีย์ที่ปุ่ม 🔑 เพื่อดูเส้นทางจริงตามถนน' : 'ยังไม่ได้ใส่ Google Maps API Key · ใช้ปุ่ม "เปิด Google Maps" เพื่อดูเส้นทางได้เลย');
    return;
  }
  navMsg('กำลังคำนวณเส้นทาง...');
  const conv = s => /^-?\d+(\.\d+)?,-?\d+(\.\d+)?$/.test(s) ? (a => ({lat: +a[0], lng: +a[1]}))(s.split(',')) : s;
  loadGM().then(() => {
    document.getElementById('gm').classList.add('on');
    if (!gmap) {
      gmap = new google.maps.Map(document.getElementById('gmmap'), {center: {lat: 13.75, lng: 100.5}, zoom: 10, mapTypeControl: false, streetViewControl: false});
      gdr = new google.maps.DirectionsRenderer({map: gmap}); gsv = new google.maps.DirectionsService();
    }
    gsv.route({origin: conv(o.s), destination: conv(d.s), travelMode: google.maps.TravelMode[NAV.mode.toUpperCase()], region: 'TH'}, (r, st) => {
      if (st === 'OK') {
        gdr.setDirections(r);
        const l = r.routes[0].legs[0], pa = r.routes[0].overview_path, step = Math.ceil(pa.length / 300);
        navPath = pa.filter((_, i) => i % step === 0).map(p => [p.lat(), p.lng()]); fitPath();
        const t = `${l.distance.text} · ${l.duration.text}`;
        document.getElementById('gmsum').textContent = `${o.label} → ${d.label}: ${t}`; navMsg(`เส้นทาง ${t}`);
      } else {
        const t = {ZERO_RESULTS: 'ไม่พบเส้นทาง' + (NAV.mode === 'transit' ? ' (บริการขนส่งสาธารณะอาจไม่รองรับในพื้นที่/เวลานี้)' : ''),
          REQUEST_DENIED: 'Google ปฏิเสธคำขอ: เปิด Directions API และตรวจการจำกัดคีย์', OVER_QUERY_LIMIT: 'เกินโควตา Google Maps',
          NOT_FOUND: 'ไม่พบต้นทางหรือปลายทาง'}[st] || ('Google แจ้งว่า: ' + st);
        navMsg(t); document.getElementById('gmsum').textContent = t;
      }
    });
  }).catch(() => navMsg('โหลด Google Maps ไม่สำเร็จ ตรวจอินเทอร์เน็ตและคีย์'));
}
function navView() {
  const d = navDest(), L = POIS.filter(p => p.cat === NAV.cat);
  const dest = NAV.cat === 'pin'
    ? `<div class="lab" style="margin:8px 0">${pin ? `📍 หมุดที่ ${pin.lat.toFixed(5)}, ${pin.lon.toFixed(5)}` : (lastSel && poiById(lastSel) ? 'ใช้สถานที่ล่าสุดที่เลือก: ' + esc(poiById(lastSel).name) : 'ซูมเข้าแล้วแตะบนแผนที่เพื่อปักหมุด')}</div>`
    : `<select class="fld" onchange="NAV.to=this.value;NAV.toText='';navRender()">${L.map(p => opt(p.id, esc(p.name), !NAV.toText && p.id === NAV.to)).join('')}</select>`;
  const og = c => POIS.filter(p => c.includes(p.cat)).map(p => opt(p.id, esc(p.name), NAV.from === p.id)).join('');
  return `<div class="bento">
    <div class="tile hero s6"><div class="lab">ปลายทาง</div>
      <div class="pills wrap">${NCATS.map(([k, i, t]) => `<button class="${NAV.cat === k && !NAV.toText ? 'on' : ''}" onclick="NAV.cat='${k}';NAV.toText='';if('${k}'!=='pin'&&!poiById(NAV.to).cat.startsWith('${k}'))NAV.to=POIS.find(p=>p.cat==='${k}').id;navRender()">${i} ${t}</button>`).join('')}</div>
      ${dest}
      <input class="fld" placeholder="ค้นหาสถานที่ เช่น BKK, ที่จอดรถ, A1 หรือพิมพ์ชื่ออะไรก็ได้" value="${esc(NAV.s)}" oninput="navSug(this.value)" autocomplete="off">
      <div id="navsug"></div>
      <div class="lab">${d ? '➜ ' + esc(d.label) : 'ยังไม่ได้เลือกปลายทาง'}</div></div>
    <div class="tile s6"><div class="lab">จุดเริ่มต้น</div>
      <select class="fld" onchange="NAV.from=this.value;navRender()">${opt('gps', '📍 ตำแหน่งปัจจุบัน' + (gps ? ' (ได้แล้ว)' : ''), NAV.from === 'gps')}${opt('pin', '📌 จุดที่ปักหมุด', NAV.from === 'pin')}<optgroup label="สนามบิน">${og(['airport'])}</optgroup><optgroup label="สถานี / ป้ายรถ">${og(['arl', 'bus'])}</optgroup></select>
      <input class="fld" placeholder="หรือพิมพ์ชื่อสถานที่ต้นทางเอง (ถ้ากรอก จะใช้ช่องนี้แทน)" value="${esc(NAV.fromText)}" oninput="NAV.fromText=this.value" autocomplete="off">
      <button class="btn" onclick="getGps(navRender)">📍 ใช้ตำแหน่งปัจจุบันของฉัน</button></div>
    <div class="tile s6"><div class="lab">วิธีเดินทาง</div>
      <div class="pills" style="margin-bottom:0">${[['driving', '🚗 ขับรถ'], ['walking', '🚶 เดิน'], ['transit', '🚇 ขนส่งสาธารณะ']].map(([k, t]) => `<button class="${NAV.mode === k ? 'on' : ''}" onclick="NAV.mode='${k}';navRender()">${t}</button>`).join('')}</div></div>
    <button class="tile blue s3" onclick="openGM()"><b>↗ เปิด Google Maps นำทาง</b><div class="lab">เปิดแอป/เว็บ Google Maps</div></button>
    <button class="tile amber s3" onclick="showRoute()"><b>🗺 แสดงเส้นทางในเว็บ</b><div class="lab">ต้องใช้ Google Maps API Key</div></button>
    <div class="tile s6 lab" id="navmsg" style="min-height:44px;line-height:1.6">${esc(NAV.msg)}</div>
  </div>`;
}

/* ---------- Extra views ---------- */
function setF(k) { flt = k; dirty = true; render(); }
function fav(id) {
  favs = favs.includes(id) ? favs.filter(x => x !== id) : [id, ...favs];
  try { localStorage.setItem('st_favs', JSON.stringify(favs)); } catch (e) {}
  render();
}
function board() {
  const dep = bDir === 'dep', a = AP[bAp];
  const rows = flights.filter(f => !f.live && (dep ? f.o : f.d) === bAp).map(f => {
    const o = AP[f.o], d = AP[f.d], tot = Math.max(150, km(o[0], o[1], d[0], d[1]));
    const t = new Date(Date.now() + (dep ? -f.p : 1 - f.p) * tot / f.spd * 3.6e6);
    return {f, t: t.toLocaleTimeString('th-TH', {hour: '2-digit', minute: '2-digit'}), peer: dep ? f.d : f.o};
  });
  return `<div class="bento">
    <div class="tile hero s6"><div class="row between">
      <div><div class="val" style="font-size:28px;margin:0">${bAp}</div><div class="lab">${a[2]} · ${rows.length} เที่ยวบินที่ติดตาม</div></div>
      <div class="pills" style="margin:0"><button class="${dep ? 'on' : ''}" onclick="bDir='dep';render()">ขาออก</button><button class="${dep ? '' : 'on'}" onclick="bDir='arr';render()">ขาเข้า</button></div></div></div>
    <div class="tile s6"><div class="lab">🧭 นำทางด้วย Google Maps</div><div class="pills wrap">
      <button onclick="navTo('airport','ap-'+bAp)">✈ สนามบิน</button><button onclick="navTo('terminal','tm-'+bAp)">🏢 เทอร์มินัล</button><button onclick="navTo('parking','pk-'+bAp)">🅿 ที่จอดรถ</button>${bAp === 'BKK' ? `<button onclick="navTo('arl','st-ARL-0')">🚆 ARL</button>` : ''}<button onclick="quickGM('ap-'+bAp)">↗ เปิด Google Maps</button></div></div>
    <div class="tile s6"><div class="pills" style="margin:0">${Object.keys(AP).map(k => `<button class="${k === bAp ? 'on' : ''}" onclick="bAp='${k}';lastSel='ap-${k}';render()">${k}</button>`).join('')}</div></div>
    ${rows.length ? rows.map(r => `<button class="tile s3" onclick="pick('${r.f.id}')">
      <div class="row between"><b class="mono" style="font-size:20px;color:var(--amber)">${r.t}</b>${chip(r.f.st)}</div>
      <div class="val" style="font-size:14px">${r.f.id}</div>
      <div class="lab" style="margin-top:2px">${dep ? 'ไป' : 'จาก'} ${r.peer} · ${AP[r.peer][2]}</div></button>`).join('')
      : '<div class="tile s6 lab" style="text-align:center;padding:24px">ยังไม่มีเที่ยวบินที่ติดตามสำหรับสนามบินนี้</div>'}
  </div>`;
}
function saved() {
  const l = flights.filter(f => favs.includes(f.id));
  return `<div class="bento">${l.length ? l.map(f => `<button class="tile s3" onclick="pick('${f.id}')">
    <div class="row between"><div class="badge" style="background:${AL[f.al] ? AL[f.al][1] : '#10B981'}">${f.al}</div>${chip(f.st)}</div>
    <div class="val" style="font-size:14px">${f.id}</div>
    <div class="mono" style="font-size:12px;color:var(--sky)">${f.rt || (f.live ? 'LIVE' : f.o + ' → ' + f.d)}</div></button>`).join('')
    : '<div class="tile s6" style="text-align:center;padding:28px"><div style="font-size:28px">♡</div><div class="lab" style="margin-top:6px">เปิดเที่ยวบินแล้วกด ♡ เพื่อบันทึกไว้ติดตาม</div></div>'}</div>`;
}

/* ---------- Bento views ---------- */
const chip = s => `<span class="chip ${s === 'Delayed' ? 'warn' : s === 'Cancelled' ? 'bad' : 'ok'}">${s}</span>`;
const alName = f => AL[f.al] ? AL[f.al][0] : (f.live ? 'เที่ยวบินสด ADS-B' : f.al);

function detail(f) {
  const col = AL[f.al] ? AL[f.al][1] : '#10B981';
  let route = '', extra = '';
  if (!f.live) {
    const o = AP[f.o], d = AP[f.d], pct = Math.round(Math.min(1, f.p) * 100);
    const dist = Math.round(km(f.lat, f.lon, d[0], d[1])), mins = Math.max(1, Math.round(dist / Math.max(250, f.spd) * 60));
    const eta = mins >= 60 ? `${Math.floor(mins / 60)} ชม. ${mins % 60} น.` : `${mins} นาที`;
    route = `<div class="row between" style="gap:12px">
      <div><div class="val" style="font-size:28px;margin:0">${f.o}</div><div class="lab">${o[2]}</div></div>
      <div style="flex:1"><div class="bar"><i style="width:${pct}%"></i></div><div class="lab" style="text-align:center;margin-top:6px;color:var(--amber)">${pct}%</div></div>
      <div style="text-align:right"><div class="val" style="font-size:28px;margin:0">${f.d}</div><div class="lab">${d[2]}</div></div></div>`;
    extra = `<div class="tile amber s3"><div class="lab">ถึง ${f.d} ในอีก</div><div class="val" style="font-size:20px">${eta}</div></div>
      <div class="tile s3"><div class="lab">ระยะทางที่เหลือ</div><div class="val" style="font-size:20px;color:var(--sky)">${dist.toLocaleString()} km</div></div>`;
  } else {
    route = `<div class="lab">${f.rt ? 'เส้นทาง ' + f.rt + ' · ตำแหน่งจริงจาก AviationStack' : 'ตำแหน่งสดจากเรดาร์ ADS-B (ไม่ทราบต้นทาง/ปลายทาง)'}</div>`;
  }
  return `<div class="bento">
    <button class="tile s3 row" onclick="home()">← กลับหน้ารวมเรดาร์</button>
    <button class="tile s2" style="text-align:center" onclick="navigator.clipboard&&navigator.clipboard.writeText(location.href.split('#')[0]+'#'+encodeURIComponent('${f.id}'))">แชร์ลิงก์</button>
    <button class="tile s1" style="text-align:center;padding:0;font-size:18px;color:${favs.includes(f.id) ? 'var(--bad)' : 'var(--mut)'}" onclick="fav('${f.id}')">${favs.includes(f.id) ? '♥' : '♡'}</button>
    <div class="tile hero s6" style="display:grid;gap:16px">
      <div class="row between"><div class="row"><div class="badge" style="background:${col}">${f.al}</div>
        <div><div class="val" style="font-size:20px;margin:0">${f.id}</div><div class="lab">${alName(f)}</div></div></div>${chip(f.st)}</div>
      ${route}</div>
    <div class="tile s2"><div class="lab">ความสูง</div><div class="val">${fa(f)}</div></div>
    <div class="tile s2"><div class="lab">ความเร็ว</div><div class="val">${fs(f)}</div></div>
    <div class="tile s2"><div class="lab">ทิศทาง</div><div class="val"><span style="display:inline-block;transform:rotate(${f.hd}deg)">↑</span> ${f.hd}°</div></div>
    ${extra}
    ${AP[f.d] ? `<button class="tile blue s6" onclick="navTo('airport','ap-${f.d}')">🧭 นำทางไปสนามบิน ${f.d} ด้วย Google Maps</button>` : ''}
    <div class="tile s6"><div class="lab">พิกัด GPS</div><div class="val" style="font-size:14px">${f.lat.toFixed(4)}, ${f.lon.toFixed(4)}</div></div>
  </div>`;
}

function radar() {
  const th = Object.entries(AP).filter(([k]) => !['SIN', 'NRT'].includes(k));
  return `<div class="bento">
    <div class="tile blue s3"><div class="lab">เที่ยวบินบนเรดาร์</div><div class="val" style="font-size:36px">${vis().length}</div></div>
    <button class="tile amber s3" onclick="tab('shuttle')"><div class="lab">รถรับส่งที่วิ่งอยู่</div><div class="val" style="font-size:36px">${buses.length}</div></button>
    <div class="tile s6"><div class="lab">สนามบินในประเทศไทย</div><div class="pills">${th.map(([k]) => `<button onclick="airport('${k}')">${k}</button>`).join('')}</div></div>
    <div class="tile s6"><div class="pills" style="margin:0">${[['all', 'ทั้งหมด'], ['dom', 'ในประเทศ'], ['intl', 'ต่างประเทศ'], ['live', 'สด ADS-B']].map(([k, t]) => `<button class="${flt === k ? 'on' : ''}" onclick="setF('${k}')">${t}</button>`).join('')}</div></div>
    ${vis().slice(0, 18).map((f, i) => `<button class="tile ${i === 0 ? 's6' : 's3'}" onclick="pick('${f.id}')">
      <div class="row between"><div class="badge" style="background:${AL[f.al] ? AL[f.al][1] : '#10B981'}">${f.al}</div>${chip(f.st)}</div>
      <div class="val" style="font-size:14px">${f.id}</div>
      <div class="mono" style="font-size:12px;color:var(--sky)">${f.rt || (f.live ? 'LIVE' : f.o + ' → ' + f.d)}</div>
      <div class="lab" style="margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${alName(f)} · ${fs(f)}</div></button>`).join('')}
  </div>`;
}

function shuttle() {
  const sr = ROUTES.find(r => r.id === (selRoute || 'ARL'));
  return `<div class="bento">${ROUTES.map(r => {
    const v = buses.find(b => b.r.id === r.id), on = selRoute === r.id;
    return `<button class="tile s6" style="${on ? 'border-color:' + r.color : ''}" onclick="route('${r.id}')">
      <div class="row" style="align-items:flex-start"><span class="badge" style="background:${r.color};width:auto;padding:0 8px">${r.code}</span>
      <div><div style="font-size:13px;font-weight:600">${r.name}</div><div class="lab">ค่าโดยสาร ${r.fare} · ออกทุก ${r.freq} นาที</div></div></div>
      <div class="row between" style="margin-top:10px;font-size:12px"><span style="color:var(--ok)">● ป้ายถัดไป: ${v.next}</span><b class="mono" style="color:var(--amber)">ETA ${v.eta} น.</b></div>
      ${on ? `<div class="lab" style="margin-top:8px">${r.stops.map((s, i) => `${i + 1}. ${s[0]}`).join('<br>')}</div>` : ''}</button>`;
  }).join('')}
    <div class="tile s6"><div class="lab">🧭 นำทางด้วย Google Maps ไปยังสถานี/ป้าย · ${sr.code}</div>
      <div class="pills wrap">${sr.stops.map((s, i) => `<button onclick="navTo('${sr.id === 'ARL' ? 'arl' : 'bus'}','st-${sr.id}-${i}')">${s[0]}</button>`).join('')}</div>
      <div class="lab" style="margin-top:8px">เลือกเส้นทางด้านบนเพื่อดูป้ายของสายอื่น</div></div></div>`;
}

function render(force) {
  if (curTab === 'nav' && !force) return;   // ไม่วาดทับช่องกรอกในแท็บนำทาง
  const el = document.getElementById('body');
  const keep = el.scrollTop;
  const f = sel && flights.find(x => x.id === sel);
  el.innerHTML = curTab === 'shuttle' ? shuttle() : curTab === 'board' ? board() : curTab === 'saved' ? saved() : curTab === 'nav' ? navView() : (f ? detail(f) : radar());
  el.scrollTop = keep;
}
setInterval(() => { if (curTab === 'shuttle' || (sel && curTab === 'radar')) render(); }, 2000);

/* ---------- Search ---------- */
const q = document.getElementById('q'), res = document.getElementById('res');
q.addEventListener('input', () => {
  const s = q.value.trim().toLowerCase();
  if (!s) { res.style.display = 'none'; return; }
  const out = [];
  flights.forEach(f => { if (f.id.toLowerCase().includes(s) || f.o.toLowerCase().includes(s) || f.d.toLowerCase().includes(s) || alName(f).includes(s)) out.push([`${f.id} · ${alName(f)}`, f.rt || (f.live ? 'LIVE' : `${f.o} → ${f.d}`), `pick('${f.id}')`]); });
  Object.entries(AP).forEach(([k, v]) => { if (k.toLowerCase().includes(s) || v[2].includes(s)) out.push([`${k} · ${v[2]}`, 'สนามบิน', `airport('${k}')`]); });
  ROUTES.forEach(r => { if (r.code.toLowerCase().includes(s) || r.name.toLowerCase().includes(s)) out.push([`${r.code} · ${r.name}`, 'รถรับส่ง', `route('${r.id}')`]); });
  res.innerHTML = out.length ? out.slice(0, 8).map(o => `<button onclick="${o[2]};res.style.display='none'">${o[0]}<small>${o[1]}</small></button>`).join('') : '<div style="padding:16px;color:var(--mut);font-size:13px">ไม่พบผลลัพธ์ ลองค้นหา TG102, BKK, CNX หรือ A1</div>';
  res.style.display = 'block';
});
document.addEventListener('click', e => { if (!e.target.closest('.searchbox')) res.style.display = 'none'; });

if (location.hash.length > 1) {
  const id = decodeURIComponent(location.hash.slice(1));
  if (flights.some(f => f.id === id)) pick(id);
}
setInterval(() => { document.getElementById('tst').textContent = tileOK ? 'ไทล์ออนไลน์ (' + MPS[MP].n + ')' : 'โหลดไทล์ออนไลน์ไม่ได้ จึงใช้แผนที่ในตัว'; }, 1000);
liveAV();
render();
requestAnimationFrame(frame);
