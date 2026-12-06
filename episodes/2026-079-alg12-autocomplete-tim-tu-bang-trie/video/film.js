// film.js — ALG-12 "Autocomplete tìm từ nhanh bằng cách nào?" (Lemo-Opuscar · blueprint · 1080×1920 · 24 fps)
// Một cuộn bản vẽ cyanotype; máy lướt ngang giữa các Fig. (đúng lúc lời đọc nghỉ). Mọi mốc từ timeline.json (K, Whisper); số/code từ onscreen.json
// (make_onscreen.py chạy lại research/code + assert). Chữ trên hình là literal của storyboard.md. Mỗi "tờ" (stage) có hệ toạ độ riêng (u,v) = pixel khung 1080×1920 khi máy ở vị trí nghỉ.
import { W, H, g, f, ov, inkC, fxC, ovC, setCam, clear, proj, nibs, line, knock, fillV, hatch, circ, LW, S, cam, camMatrix, NIBS } from './draw.js';
import { makePaper } from './paper.js';
const out = document.getElementById('c'), comp = makePaper(out, W, H);
const TAU = Math.PI * 2, clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, t) => a + (b - a) * t;
const seg = (t, a, b) => clamp((t - a) / (b - a)), ss = t => { t = clamp(t); return t * t * (3 - 2 * t); }, eo = t => 1 - Math.pow(1 - clamp(t), 3);
const eio = t => { t = clamp(t); return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
const piece = (t, pts) => { if (t <= pts[0][0]) return pts[0][1]; for (let i = 1; i < pts.length; i++) if (t <= pts[i][0]) return lerp(pts[i - 1][1], pts[i][1], seg(t, pts[i - 1][0], pts[i][0])); return pts[pts.length - 1][1]; };
let K = null, ON = null, TL = null, NOW = 0, MOVING_ = false, BOX = [];
const EVL = []; const ev = (t, type, o = {}) => EVL.push({ t: +t.toFixed(3), type, d: o.d ?? 0.1, pan: o.pan ?? 0, p: o.p ?? 0, v: o.v ?? 1 });

// ───────── tờ giấy: cuộn dài, các Fig. xếp ngang ─────────
const A0 = 2300, DX = 1400, SW = 11600, SH = 4000, Y0 = 500, NST = 7;
const SX = k => A0 + DX * k, PX = (k, u, v) => [SX(k) - 540 + u, Y0 + v];
const FONTP = s => `400 ${s}px PH`, FONTM = s => `500 ${s}px JBM`;

// ───────── chữ: đo nét mực, ghi hộp (toạ độ màn hình) cho check_center / check_layout ─────────
// o: {size, mono, align:'c'|'l' (ctr = tâm nét mực tại u | mép trái tại u), p (tiến độ viết 0–1), v (độ sáng), ls, id, grp, ctr, inn (nằm trong khung khác), kn (nền giấy sau chữ), nib}
function inkM(s, font, ls) { g.font = font; g.letterSpacing = ls + 'px'; const m = g.measureText(s); g.letterSpacing = '0px'; return { abl: m.actualBoundingBoxLeft, abr: m.actualBoundingBoxRight, asc: m.actualBoundingBoxAscent, desc: m.actualBoundingBoxDescent, w: m.actualBoundingBoxLeft + m.actualBoundingBoxRight }; }
function T(k, s, u, v, o = {}) {
  const size = o.size ?? 32, p = o.p ?? 1; if (p <= 0 || !s) return null;
  const font = o.mono ? FONTM(size) : FONTP(size), ls = o.ls || 0, m = inkM(s, font, ls);
  const left = o.align === 'l' ? u : u - m.w / 2, x = left + m.abl;
  const [a0, b0] = S(...PX(k, left, v - m.asc)), [a1, b1] = S(...PX(k, left + m.w, v + m.desc)), z = cam.z;
  const box = { id: o.id || s.slice(0, 14), text: s, x0: a0, y0: b0, x1: a1, y1: b1, a: 1, done: p >= 1, grp: o.grp || 'txt', ctr: o.ctr ? 540 : null, inn: o.inn || null, size: size * z, mono: !!o.mono };
  if (a1 > -50 && a0 < W + 50) BOX.push(box);
  const [px, py] = PX(k, x, v);
  if (o.kn) { const pd = o.knp ?? 6; knock([PX(k, left - pd, v - m.asc - pd), PX(k, left + m.w + pd, v - m.asc - pd), PX(k, left + m.w + pd, v + m.desc + pd), PX(k, left - pd, v + m.desc + pd)]); }
  camMatrix(g, px, py); g.font = font; g.letterSpacing = ls + 'px'; g.textAlign = 'left'; g.textBaseline = 'alphabetic';
  const vv = o.v ?? 1, c = vv * 255 | 0; g.fillStyle = `rgb(${c},${c},${c})`;
  if (p < 1) { g.save(); g.beginPath(); if (o.sym) { g.rect(-m.abl + m.w * (1 - p) / 2 - 4, -size * 1.4, m.w * p + 8, size * 2.2); } else g.rect(-m.abl - 4, -size * 1.4, m.w * p + 8, size * 2.2); g.clip(); g.fillText(s, 0, 0); g.restore(); if (o.nib !== false) { if (o.sym) { NIBS.push([px - m.abl + m.w * (1 - p) / 2, py - size * .32, 0]); NIBS.push([px - m.abl + m.w * (1 + p) / 2, py - size * .32, 0]); } else NIBS.push([px - m.abl + m.w * p, py - size * .32, 0]); } }
  else g.fillText(s, 0, 0);
  g.setTransform(1, 0, 0, 1, 0, 0); g.letterSpacing = '0px'; return { box, left, w: m.w, m };
}
// một dòng gồm nhiều đoạn (chữ thường / mono / mũi tên vẽ bằng nét), canh giữa theo tổng nét mực khi cx != null
function RUN(k, id, items, cx, v, o = {}) {
  const gap = o.gap ?? 12; const ms = items.map(it => it.arrow || it.dot ? { w: it.w || 54, a: 0, d: 0 } : inkM(it.s, it.mono ? FONTM(it.size) : FONTP(it.size), it.ls || 0));
  let tot = gap * (items.length - 1); ms.forEach(m => tot += m.w); let x = o.left ?? (cx - tot / 2); const x00 = x; const p = o.p ?? 1;
  const L = []; let acc = 0; items.forEach((it, i) => { L.push([acc, acc + ms[i].w]); acc += ms[i].w + gap; });
  items.forEach((it, i) => {
    const pi = clamp((p * tot - L[i][0]) / (L[i][1] - L[i][0]));
    if (it.dot) { if (pi > 0) { const [dx0, dy0] = PX(k, x + ms[i].w / 2, v - 10); fillV(circ(dx0, dy0, 8.5, 20), 1); line(circ(dx0, dy0, 15, 24), { w: LW.thin, nib: false }); } }
    else if (it.arrow) { if (pi > 0) ARW(k, [x, v - (it.size || 30) * .3], [x + ms[i].w, v - (it.size || 30) * .3], pi, { w: LW.thin, head: 10, v: o.v }); }
    else if (pi > 0) T(k, it.s, x, v, { size: it.size, mono: it.mono, align: 'l', p: pi, v: o.v, grp: o.grp, id: id + '_' + i, inn: o.inn, nib: i === items.length - 1 || pi < 1 });
    x += ms[i].w + gap;
  });
  { const [a0, b0] = S(...PX(k, x00, v - 24)), [a1, b1] = S(...PX(k, x00 + tot, v + 8)); if (p >= 1 && a1 > -50 && a0 < W + 50) BOX.push({ id: id + '_U', text: id, x0: a0, y0: b0, x1: a1, y1: b1, a: 1, done: true, grp: (o.grp || 'run') + 'U', ctr: cx != null ? 540 : null, u: true, size: 99 }); }
  return { x0: x00, x1: x00 + tot, w: tot };
}
function LN(k, pts, o = {}) { line(pts.map(([u, v]) => PX(k, u, v)), o); }
function ARW(k, a, b, p, o = {}) {      // mũi tên vẽ bằng nét
  if (p <= 0) return; const [u0, v0] = a, [u1, v1] = b, L = Math.hypot(u1 - u0, v1 - v0) || 1, dx = (u1 - u0) / L, dy = (v1 - v0) / L, h = o.head ?? 12;
  const e = [u0 + (u1 - u0) * Math.min(1, p), v0 + (v1 - v0) * Math.min(1, p)];
  LN(k, [a, e], { w: o.w ?? LW.det, v: o.v, nib: false });
  if (p >= 1) { LN(k, [[u1 - dx * h - dy * h * .55, v1 - dy * h + dx * h * .55], [u1, v1], [u1 - dx * h + dy * h * .55, v1 - dy * h - dx * h * .55]], { w: o.w ?? LW.det, v: o.v, nib: false }); }
}
// khung hai nét (nét ngoài + nét trong) — hộp ghi hộp để kiểm bố cục
function FRAME(k, id, u0, v0, u1, v1, o = {}) {
  const p = o.p ?? 1; if (p <= 0) return; const pts = [[u0, v0], [u1, v0], [u1, v1], [u0, v1]];
  if (o.kn !== false) knock(pts.map(([u, v]) => PX(k, u, v)));
  LN(k, pts, { w: o.w ?? LW.det, closed: true, u: p, v: o.v });
  if (o.dbl && p >= 1) LN(k, [[u0 + 7, v0 + 7], [u1 - 7, v0 + 7], [u1 - 7, v1 - 7], [u0 + 7, v1 - 7]], { w: LW.hair, closed: true, v: o.v });
  const [a0, b0] = S(...PX(k, u0, v0)), [a1, b1] = S(...PX(k, u1, v1));
  if (a1 > -50 && a0 < W + 50) BOX.push({ id, text: id, x0: a0, y0: b0, x1: a1, y1: b1, a: 1, done: p >= 1, grp: o.grp || id, ctr: o.ctr ? 540 : null, shape: true, size: 99 });
}
// nền giấy bằng pixel (cho vùng có hatch): knock đa giác
const KN = (k, pts) => knock(pts.map(([u, v]) => PX(k, u, v)));

// ───────── camera: lướt ngang giữa các Fig. trong lúc lời đọc nghỉ ─────────
let PANS = [], ZOOMS = [];
function camAt(t) {
  let s = 0; for (const p of PANS) s = t >= p.t1 ? p.to : t >= p.t0 ? lerp(p.from, p.to, eio((t - p.t0) / (p.t1 - p.t0))) : s;
  let panning = PANS.some(p => t > p.t0 && t < p.t1);
  let z = 1; for (const q of ZOOMS) z = piece(t, q); // ZOOMS: một đường duy nhất (pts)
  const bump = t >= K.stamp ? Math.exp(-(t - K.stamp) / 0.07) * Math.sin((t - K.stamp) * 90) * 5 : 0;
  const creep = piece(t, [[K.beat4 - .1, 0], [K.beat5 - .2, -12], [K.beat5 + .3, 0]]);
  return { x: SX(0) + DX * s, y: Y0 + 270 + 690 / z + creep + bump, z, panning };   // zoom quanh điểm v=270 (đầu tờ) để đầu tờ không tràn ra ngoài vùng an toàn
}

// ───────── thành phần chung ─────────
const TAG = 'Mọi từ trong video là dữ liệu giả định';
function hdr(k, fig, t0, o = {}) {
  const p = seg(NOW, t0, t0 + .5);
  T(k, TAG, 540, 280, { size: 30, v: .82, ctr: true, id: 'tag' + k, grp: 'hdr' });
  if (p > 0) { T(k, fig, 540, 334, { size: 40, ls: 6, p, ctr: true, id: 'fig' + k, grp: 'hdr' }); if (p >= 1) { LN(k, [[430, 348], [650, 348]], { w: LW.thin }); LN(k, [[430, 354], [650, 354]], { w: LW.hair }); } }
  if (o.strikeAt != null && NOW >= o.strikeAt) { const q = seg(NOW, o.strikeAt, o.strikeAt + .25); LN(k, [[470, 318], [470 + 140 * q, 318]], { w: LW.det, nib: false }); }
}
// khối code: panel đối xứng quanh 540, chữ trái-thẳng-hàng, viết dần theo dòng; e = tiến độ xoá (từ dưới lên)
const CS = 24, CLH = 28, CPAD = 14, CW = 0.6 * CS;
function CODE(k, id, rows, y0, t0, o = {}) {
  const dt = o.dt ?? .09, e = o.e ?? 0; if (NOW < t0 || e >= 1) return null;
  const com = Math.min(...rows.filter(r => r.trim()).map(r => r.length - r.replace(/^ +/, '').length)); rows = rows.map(r => r.slice(Math.min(com, r.length)));
  const n = rows.length, wmax = Math.max(...rows.map(r => r.length)), pw = Math.ceil(wmax * CW) + 2 * CPAD + 4, ph = n * CLH + 2 * CPAD;
  const u0 = 540 - pw / 2, u1 = 540 + pw / 2, vis = ph * (1 - e);
  if (e > 0) { g.save(); const [cx0, cy0] = S(...PX(k, u0 - 20, y0 - 20)), [cx1] = S(...PX(k, u1 + 20, y0)); g.beginPath(); const s0 = S(...PX(k, u0 - 20, y0 - 20)); const s1 = S(...PX(k, u1 + 20, y0 + vis)); g.rect(s0[0], s0[1], s1[0] - s0[0], s1[1] - s0[1]); g.clip(); }
  FRAME(k, id, u0, y0, u1, y0 + Math.max(2, vis), { dbl: true, ctr: true, w: LW.thin, grp: id, p: seg(NOW, t0, t0 + .3), v: .9 });
  rows.forEach((s, i) => { const ti = t0 + .15 + i * dt, p = seg(NOW, ti, ti + Math.max(.18, s.length * .012)); if (p > 0 && s.trim() && CPAD + (i + 1) * CLH < vis) T(k, s.replace(/^ +/, ''), u0 + CPAD + 2 + (s.length - s.replace(/^ +/, '').length) * CW, y0 + CPAD + i * CLH + 21, { size: CS, mono: true, align: 'l', p, ls: 0.01, id: id + i, grp: id, inn: id, v: o.v ?? .95, nib: p < 1 }); });
  if (e > 0) g.restore();
  return { u0, u1, v0: y0, v1: y0 + ph, n, rowV: i => y0 + CPAD + i * CLH + 21, ph };
}
// viền sáng quanh một dòng code (mô phỏng "đang chạy tới dòng này")
function ROWHL(k, c, i0, i1, a = 1) { if (!c || a <= 0) return; const v0 = c.v0 + CPAD + i0 * CLH - 4, v1 = c.v0 + CPAD + (i1 + 1) * CLH + 1; LN(k, [[c.u0 + 8, v0], [c.u1 - 8, v0], [c.u1 - 8, v1], [c.u0 + 8, v1]], { w: LW.thin, closed: true, v: a }); }

// ───────── dữ liệu hình cây ─────────
let TREE = null;
function buildTree() {
  const N = ON.nodes, by = {}; N.forEach(n => by[n.name] = n);
  let slot = 0; N.forEach(n => { if (!n.kids.length) { n.u = 240 + 120 * slot++; } });
  for (let i = N.length - 1; i >= 0; i--) { const n = N[i]; if (n.kids.length) n.u = n.kids.reduce((s, c) => s + by[n.name + c].u, 0) / n.kids.length; }
  const LV = [380, 460, 540, 620, 700]; N.forEach(n => { n.v = LV[n.level]; });
  // thứ tự và thời điểm tạo node theo chèn từng từ (mỗi từ đi qua node đã có = chớp nhanh, node mới = vẽ cạnh + node)
  const T0 = 12.95, made = { '': -1 }, flashes = {}, create = {}; let cur = T0; const WT = [];
  ON.words.forEach((w, wi) => { WT.push(cur); for (let j = 1; j <= w.length; j++) { const nm = w.slice(0, j); if (made[nm] != null) { (flashes[nm] = flashes[nm] || []).push(cur); cur += .06; } else { made[nm] = cur; create[nm] = cur; cur += .21; } } cur += .1; });
  N.forEach(n => { n.tc = create[n.name] ?? -1; });
  TREE = { N, by, create, flashes, WT, tEnd: cur, LV };
}
const EDGE_OFF = 27;
function edgeGeom(n) {      // cạnh cha → con, ngắn lại r ở hai đầu; vị trí chữ cạnh
  const p = TREE.by[n.name.slice(0, -1)], r = 15; const dx = n.u - p.u, dy = n.v - p.v, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
  const a = [p.u + ux * (r + 2), p.v + uy * (r + 2)], b = [n.u - ux * (r + 2), n.v - uy * (r + 2)], mid = [(p.u + n.u) / 2, (p.v + n.v) / 2];
  const side = (dx < -1 || n.name === 'done') ? -1 : 1, nx = side * Math.abs(uy), ny = -side * ux * Math.sign(uy || 1) * 0; // pháp tuyến nằm ngang
  const m45 = [p.u + dx * .45, p.v + dy * .45], lx = m45[0] + side * (dx === 0 ? 26 : 32), ly = m45[1] + 9 - (n.name === 'dog' ? 4 : 0);
  return { a, b, mid, lx, ly, side };
}
function subtreeHull(name, pad = 27) {
  const nodes = TREE.N.filter(n => n.name.startsWith(name)); const pts = [];
  nodes.forEach(n => { for (let i = 0; i < 10; i++) pts.push([n.u + Math.cos(i / 10 * TAU) * pad, n.v + Math.sin(i / 10 * TAU) * pad]); });
  pts.sort((p, q) => p[0] - q[0] || p[1] - q[1]); const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]); const lo = [], up = [];
  for (const p of pts) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop(); lo.push(p); }
  for (const p of pts.slice().reverse()) { while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], p) <= 0) up.pop(); up.push(p); }
  return lo.slice(0, -1).concat(up.slice(0, -1));
}
// vùng cây con: viền phantom + gạch chéo mảnh, hiện dần theo p (0–1)
function REGION(k, name, p, v = .6) { if (p <= 0) return; const hull = subtreeHull(name); const pts = hull.map(([u, vv]) => PX(k, u, vv)); line(pts, { w: LW.thin, closed: true, dash: 'phantom', v: Math.min(1, v + .3), u: Math.min(1, p * 1.6), nib: false }); hatch(pts, { sp: 9, v, w: LW.hair, u: p }); }
const DOT = (k, n, p, v = 1) => { if (p <= 0) return; const [x, y] = PX(k, n.u, n.v); const r = 8.5 * eo(p) * (1 + .5 * Math.sin(clamp(p) * Math.PI)); fillV(circ(x, y, r, 20), 1); };

const N0 = () => TREE.N;
// ───────── các tờ ─────────
const WORDS8 = () => ON.words;
function gridCells(vTop) { const cells = []; for (let i = 0; i < 8; i++) { const r = i >> 2, c = i & 3; cells.push({ i, w: ON.words[i], u0: 190 + c * 180, u1: 190 + c * 180 + 160, v0: vTop + r * 104, v1: vTop + r * 104 + 84 }); } return cells; }
function drawGrid(k, vTop, o = {}) {
  const cells = gridCells(vTop), M = new Set(ON.matches);
  cells.forEach(c => { const hit = M.has(c.w), act = o.act ? o.act(c, hit) : 0, v = hit ? 1 : .6, w = hit ? LW.out : LW.thin;
    const pr = o.p ? o.p(c) : 1; if (pr <= 0) return;
    FRAME(k, 'cell' + k + c.i, c.u0, c.v0, c.u1, c.v1, { w: o.mark === false ? LW.thin : (o.mark?.(c, hit) ? LW.out : LW.thin), v: o.mark === false ? .6 : (o.mark?.(c, hit) ? 1 : .6), p: pr, grp: 'grid' + k, kn: true });
    T(k, c.w, (c.u0 + c.u1) / 2, c.v1 - 28, { size: 36, mono: true, ctr: false, p: pr, v: o.mark?.(c, hit) ? 1 : .62, grp: 'grid' + k, id: 'gw' + c.i, inn: 'cell' + k + c.i, nib: false });
    if (act > 0) { LN(k, [[c.u0 - 8, c.v0 - 8], [c.u1 + 8, c.v0 - 8], [c.u1 + 8, c.v1 + 8], [c.u0 - 8, c.v1 + 8]], { w: LW.det, closed: true, v: Math.min(1, act) }); }
  });
  return cells;
}

function stageA() {
  const k = 0, t = NOW; hdr(k, 'FIG. 1', -1, { strikeAt: PANS[0].t0 + .05 });
  T(k, 'Autocomplete tìm từ', 540, 410, { size: 62, ctr: true, id: 'ti1', grp: 'title' }); T(k, 'nhanh bằng cách nào?', 540, 482, { size: 62, ctr: true, id: 'ti2', grp: 'title' });
  const pulse = (t0, d = .5) => Math.sin(seg(t, t0, t0 + d) * Math.PI);
  FRAME(k, 'search', 300, 540, 780, 630, { dbl: true, ctr: true, grp: 'search', v: 1 });
  T(k, 'car', 340, 604, { size: 48, mono: true, align: 'l', id: 'typed', grp: 'search', inn: 'search', v: 1 });
  if (Math.floor(t * 1.4) % 2 === 0) LN(k, [[340 + 3 * 28.8 + 14, 566], [340 + 3 * 28.8 + 14, 610]], { w: LW.det, nib: false });
  ARW(k, [540, 640], [540, 698], 1, { w: LW.det });
  const rv = Math.max(pulse(K.b1_car), 0);
  FRAME(k, 'res', 240, 708, 840, 800, { dbl: true, ctr: true, grp: 'res', w: LW.det + rv * 1.2, v: .9 + .1 * rv });
  T(k, 'car · card · care · cart', 540, 768, { size: 38, mono: true, ctr: true, id: 'resT', grp: 'res', inn: 'res' });
  const seqT = [K.b1_car, K.b1_card, K.b1_care, K.b1_cart];
  drawGrid(k, 870, { mark: (c, hit) => hit, act: (c, hit) => { if (hit) { const j = ON.matches.indexOf(c.w); return Math.sin(seg(t, seqT[j], seqT[j] + .45) * Math.PI) * .9; } const q = (t - (K.b1_8 + c.i * 0.1)); return q > 0 && q < .3 ? Math.sin(q / .3 * Math.PI) * .45 : 0; } });
  T(k, 'chạy thử ' + ON.py, 540, 1130, { size: 30, v: .85, ctr: true, id: 'src1', grp: 'src' });
  // nét gạch dưới nhãn giả định, vẽ khi nói "giả định"
  const q = seg(t, K.b1_gia - .1, K.b1_gia + .7); if (q > 0) { LN(k, [[200, 290], [200 + 680 * q, 290]], { w: LW.hair, v: .7 }); }
}
function stageB() {
  const k = 1, t = NOW; hdr(k, 'FIG. 2', K.beat2 + .1, { strikeAt: PANS[1].t0 + .05 });
  const tl = seg(t, K.beat2 + .2, K.beat2 + .75);
  T(k, 'quét: kiểm từng từ', 540, 520, { size: 38, p: tl, ctr: true, id: 'lbl2', grp: 'lbl2' });
  const c = CODE(k, 'codeA', ON.code.A.flat, 570, K.beat2 + .45, { dt: .2 });
  // 8 từ: dấu quét chạy từng ô
  const t0 = K.b2_kiem + .55, step = .15; const cur = Math.floor((t - t0) / step);
  drawGrid(k, 850, { p: cc => seg(t, K.beat2 + .5, K.beat2 + .8), mark: (cc, hit) => hit && cur >= cc.i, act: cc => (cur === cc.i && t >= t0 && t < t0 + 8 * step) ? 1 : 0 });
  if (c) ROWHL(k, c, 1, 2, .55 + .3 * Math.sin(t * 7) * (t > t0 && t < t0 + 8 * step ? 1 : 0));
}
function stageC() {
  const k = 2, t = NOW, B = K, tr = TREE; hdr(k, 'FIG. 3', B.beat3 + .05, { strikeAt: PANS[2].t0 + .05 });
  const tagp = seg(t, B.b3_trie + .3, B.b3_trie + 1.2); if (t < B.beat4 - .06) T(k, 'Sedgewick & Wayne, Algorithms 4th ed.', 540, 1190, { size: 30, p: tagp, v: .85, ctr: tagp >= 1, id: 'src3', grp: 'src' });
  { const pm = seg(t, B.beat3 + .05, B.beat3 + .6); if (pm > 0) N0().forEach(n => { LN(k, [[n.u, n.v], [n.u - 15, n.v]], { w: LW.hair, v: .9, u: pm, nib: false }); LN(k, [[n.u, n.v], [n.u + 15, n.v]], { w: LW.hair, v: .9, u: pm, nib: false }); LN(k, [[n.u, n.v], [n.u, n.v - 15]], { w: LW.hair, v: .9, u: pm, nib: false }); LN(k, [[n.u, n.v], [n.u, n.v + 15]], { w: LW.hair, v: .9, u: pm, nib: false }); }); }
  // ---- cây ----
  const emph = [];   // [t0, t1, names]
  emph.push([14.85, 16.1, ['c', 'ca', 'car']]);
  const s1 = B.b4_tim + .5, s2 = s1 + .45, s3 = B.b4_dung - .02;
  emph.push([s1 - .1, B.beat5 - .1, ['c', 'ca', 'car']]);
  emph.push([B.b4_go - .05, B.b4_dung2 + 1.1, ['c']]);
  const isE = nm => emph.some(([a, b, ns]) => t > a && t < b && ns.includes(nm));
  const N = tr.N;
  // vùng cây con (gạch chéo) — vẽ trước để nút/cạnh đè lên
  const rCar = seg(t, B.b5_duyet - .1, B.b5_duoi + .2) * (1 - seg(t, B.b5_chi - .05, B.b5_chi + .2)) + seg(t, B.b5_liet - .1, B.b5_liet + .5) * (1 - seg(t, B.b5_c - .15, B.b5_c + .15));
  const rC = seg(t, B.b5_c - .1, B.b5_c + .9) * (1 - seg(t, B.beat6 - .15, B.beat6 + .1));
  const rCa = seg(t, B.b6_gy - .3, B.b6_gy + .6) * (1 - seg(t, B.b6_car - .1, B.b6_car + .25));
  if (rC > 0) REGION(k, 'c', rC, .5); else if (rCar > 0) REGION(k, 'car', Math.min(1, rCar), .55); if (rCa > 0) REGION(k, 'ca', rCa, .45);
  const regs = rCar > 0 || rC > 0 || rCa > 0;
  const lbls = [];
  N.forEach(n => {
    if (!n.parent && n.parent !== '') return; if (n.name === '') return;
    const e = edgeGeom(n), tc = tr.create[n.name], pe = seg(t, tc, tc + .2), pn = seg(t, tc + .12, tc + .26); if (pe <= 0) return;
    const em = isE(n.name), fl = (tr.flashes[n.name] || []).some(x => t >= x && t < x + .14);
    const w = em || fl ? LW.out : LW.det, v = em || fl ? 1 : .88;
    line([PX(k, e.a[0], e.a[1]), PX(k, e.b[0], e.b[1])], { w, u: pe, v, nib: pe < 1 });
    if (pe >= .6) { const pl = clamp((pe - .6) / .4); T(k, n.ch, e.lx, e.ly, { size: 30, mono: false, p: pl, align: 'c', id: 'ed' + n.name, grp: 'edge', v: em ? 1 : .88, kn: regs, knp: 14, nib: false }); }
  });
  N.forEach(n => {
    const tc = tr.create[n.name]; const root = n.name === ''; const pn = root ? seg(t, B.b3_trie - .1, B.b3_trie + .3) : seg(t, tc + .14, tc + .3); if (pn <= 0) return;
    const em = isE(n.name), fl = (tr.flashes[n.name] || []).some(x => t >= x && t < x + .14), [cx, cy] = PX(k, n.u, n.v);
    knock(circ(cx, cy, 15, 28)); line(circ(cx, cy, 15, 28), { w: em || fl ? LW.out : LW.det, u: pn, v: em || fl ? 1 : .9, nib: false });
    const [sx0, sy0] = S(cx - 15, cy - 15), [sx1, sy1] = S(cx + 15, cy + 15);
    if (pn >= 1 && sx1 > -50 && sx0 < W + 50) BOX.push({ id: 'n' + n.name, text: 'node ' + n.name, x0: sx0, y0: sy0, x1: sx1, y1: sy1, a: 1, done: true, grp: 'node', shape: true, size: 99, name: n.name });
  });
  // cờ is_word (nhịp 6, "cờ kết thúc từ")
  const wordsNodes = N.filter(n => n.is_word); const fl0 = B.b6_co - .1;
  wordsNodes.forEach((n, i) => { const p = n.name === 'car' ? seg(t, B.b6_car + .3, B.b6_car + .7) : seg(t, fl0 + i * .1, fl0 + i * .1 + .35); DOT(k, n, n.name === 'car' ? Math.max(p, seg(t, fl0 + i * .1, fl0 + i * .1 + .35)) : p); });
  // vòng đôi ở car (is_word True) và vòng đứt ở ca (False)
  { const nn = TREE.by['car'], p = seg(t, B.b6_car + .1, B.b6_car + .5); if (p > 0) { const [cx, cy] = PX(k, nn.u, nn.v); line(circ(cx, cy, 22, 36), { w: LW.thin, u: p, v: 1 }); } }
  { const nn = TREE.by['ca'], p = seg(t, B.beat6 + .3, B.beat6 + .8) * (1 - seg(t, B.b6_gy + 1.0, B.b6_gy + 1.4)); if (p > 0) { const [cx, cy] = PX(k, nn.u, nn.v); line(circ(cx, cy, 22, 36), { w: LW.thin, u: p, dash: 'hidden', v: 1 }); } }
  // nhãn gốc
  { const nr = TREE.by[''], p = seg(t, B.b3_tinh + .05, B.b3_tinh + .5) * (1 - seg(t, B.beat4, B.beat4 + .3)); if (p > 0) { LN(k, [[nr.u + 18, nr.v], [nr.u + 18 + 44 * p, nr.v]], { w: LW.hair, nib: false }); T(k, 'gốc', nr.u + 70, nr.v - 6, { size: 30, align: 'l', p, id: 'root', grp: 'root', v: 1, nib: false }); } }
  // ---- vùng dưới: theo nhịp ----
  const b3 = t >= B.beat3 && t < B.beat4, b4 = t >= B.beat4 - .02 && t < B.beat5, b5 = t >= B.beat5 - .02 && t < B.beat6, b6 = t >= B.beat6 - .02;
  // đếm (nhịp 3)
  if (t >= B.b3_8 - .1 && t < B.beat4 - .06) {
    const s = '8 từ · 27 ký tự · 13 node (gồm gốc)', font = FONTP(34); g.font = font; const wf = q => g.measureText(s.slice(0, q)).width / g.measureText(s).width;
    const f1 = wf('8 từ'.length), f2 = wf('8 từ · 27 ký tự'.length), f3 = wf('8 từ · 27 ký tự · 13 node'.length);
    const p = piece(t, [[B.b3_8 - .1, 0], [B.b3_8 + .35, f1], [B.b3_27 - .1, f1], [B.b3_27 + .6, f2], [B.b3_13 - .1, f2], [B.b3_13 + .6, f3], [B.b3_tinh - .05, f3], [B.b3_tinh + .9, 1]]);
    T(k, s, 540, 790, { size: 34, p, ctr: p >= 1, id: 'cnt', grp: 'cnt' });
  }
  let cA = null;
  if (t < B.beat4 + .3) { cA = CODE(k, 'codeB', ON.code.B.flat, 830, B.beat3 + .3, { dt: .18, e: seg(t, B.beat4 - .5, B.beat4 - .12) });
    if (cA) { let a = 0; N.forEach(n => { const c0 = tr.create[n.name]; if (c0 > 0 && t >= c0 && t < c0 + .22) a = 1; }); if (a) ROWHL(k, cA, 3, 5, .9); } }
  if (b4 || (t >= B.beat4 && t < B.beat5 + .3)) {
    const e = seg(t, B.beat5 - .5, B.beat5 - .12), c = CODE(k, 'codeC', ON.code.C.flat, 918, B.beat4 + .15, { dt: .12, e });
    if (e < .4) {
      // bóng số bước + đếm
      const path = ['c', 'ca', 'car'], st = [s1, s2, s3];
      path.forEach((nm, i) => { const n = TREE.by[nm], pb = seg(t, st[i], st[i] + .25) * (1 - seg(t, B.b4_go - .15, B.b4_go + .1)); if (pb <= 0) return;
        const bx = 250, by = n.v, r = 22, [x, y] = PX(k, bx, by);
        LN(k, [[n.u - 18, by], [bx + r + 2, by]], { w: LW.hair, dash: 'center', u: Math.min(1, pb * 1.6), v: .9, nib: false });
        knock(circ(x, y, r, 24)); line(circ(x, y, r, 28), { w: LW.thin, u: pb, v: 1, nib: false }); T(k, String(i + 1), bx, by + 10, { size: 30, align: 'c', p: pb, id: 'bal' + i, grp: 'bal', inn: 'bal' + i, nib: false }); });
      const stp = [{ s: 'c 1', mono: true, size: 30 }, { s: '·', size: 30 }, { s: 'a 2', mono: true, size: 30 }, { s: '·', size: 30 }, { s: 'r 3', mono: true, size: 30 }, { arrow: true, w: 54, size: 30 }, { s: 'node car', size: 32 }];
      const pp = piece(t, [[s1, 0], [s1 + .3, .2], [s2, .2], [s2 + .3, .45], [s3, .45], [s3 + .3, .66], [s3 + .45, .66], [s3 + .9, 1]]);
      RUN(k, 'steps', stp, 540, 770, { p: pp, grp: 'steps' });
      if (t >= B.b4_go) RUN(k, 'cxl', [{ s: 'cx', mono: true, size: 30 }, { arrow: true, w: 54, size: 30 }, { s: 'dừng sau 1 bước,', size: 32 }, { s: '[]', mono: true, size: 30 }], 540, 816, { p: seg(t, B.b4_go + .3, B.b4_go + 1.9), grp: 'cx' });
      const pf = seg(t, B.beat4 + .1, B.beat4 + .9);
      T(k, 'số bước (số cạnh đi qua) = độ dài tiền tố;', 540, 862, { size: 30, p: pf, ctr: pf >= 1, id: 'ph1', grp: 'ph' }); T(k, 'bước không phải thời gian', 540, 896, { size: 30, p: seg(t, B.beat4 + .8, B.beat4 + 1.4), ctr: t > B.beat4 + 1.4, id: 'ph2', grp: 'ph' });
      // nhánh cx: đoạn đứt từ c, dấu gạch chéo
      if (t >= B.b4_go) { const c0 = TREE.by['c']; const p = seg(t, B.b4_go + .1, B.b4_go + .6) * (1 - seg(t, B.b4_dung2 + 1.5, B.b4_dung2 + 1.9)); if (p > 0) { LN(k, [[c0.u - 12, c0.v + 10], [c0.u - 12 - 46 * p, c0.v + 10 + 34 * p]], { w: LW.thin, dash: 'hidden', v: 1 }); if (p >= 1) { const xu = c0.u - 58, xv = c0.v + 44; LN(k, [[xu - 7, xv - 7], [xu + 7, xv + 7]], { w: LW.det, nib: false }); LN(k, [[xu - 7, xv + 7], [xu + 7, xv - 7]], { w: LW.det, nib: false }); T(k, 'x', xu - 30, xv + 10, { size: 30, align: 'c', id: 'xl', grp: 'xl', nib: false }); } } }
    }
  }
  if (b5 || (t >= B.beat5 && t < B.beat6 + .2)) {
    // 5a: kết quả + code D ; 5b: nhãn
    const p5a = (t < B.b5_chi - .05), e = seg(t, B.b5_chi - .6, B.b5_chi - .22);
    const r1 = seg(t, B.beat5 + .3, B.beat5 + .8), eR = 1 - seg(t, B.beat6 - .2, B.beat6 + .05);
    if (eR > 0) {
      T(k, "autocomplete('car')", 540, 752, { size: 26, mono: true, p: r1, ctr: r1 >= 1, id: 'acall', grp: 'res5' });
      const items = [{ arrow: true, w: 54, size: 26 }, { s: "['car', 'card', 'care', 'cart']", mono: true, size: 26 }];
      const pr = piece(t, [[B.b5_car - .2, 0], [B.b5_car + .3, .3], [B.b5_card + .1, .5], [B.b5_care + .3, .72], [B.b5_cart + .4, 1]]);
      if (t >= B.b5_car - .2) RUN(k, 'acres', items, 540, 792, { p: pr, grp: 'res5' });
    }
    if (e < 1) { const c = CODE(k, 'codeD', ON.code.D.flat, 818, B.beat5 + .15, { dt: .09, e }); }
    // phase 5b labels
    const l0 = B.b5_chi + .05;
    if (t >= l0) {
      T(k, 'tìm node: tăng theo độ dài tiền tố', 540, 850, { size: 34, p: seg(t, l0, l0 + 1.1), ctr: t > l0 + 1.1, id: 'lb1', grp: 'lb' });
      T(k, 'liệt kê: tăng theo số node cây con', 540, 912, { size: 34, p: seg(t, B.b5_buoc2, B.b5_buoc2 + 1.2), ctr: t > B.b5_buoc2 + 1.2, id: 'lb2', grp: 'lb' });
      const pq = seg(t, l0 + .3, l0 + 1.3);
      T(k, 'suy luận từ thuật toán,', 540, 990, { size: 30, p: pq, v: .85, ctr: pq >= 1, id: 'sl1', grp: 'sl' }); T(k, 'không phải kết luận của sách', 540, 1026, { size: 30, p: seg(t, l0 + 1, l0 + 1.7), v: .85, ctr: t > l0 + 1.7, id: 'sl2', grp: 'sl' });
      const pe = seg(t, B.b5_c + .15, B.b5_c + 1.0);
      RUN(k, 'ex7', [{ s: 'trong ví dụ này, tiền tố', size: 32 }, { s: 'c', mono: true, size: 30 }], 540, 1094, { p: Math.min(1, pe * 1.3), grp: 'ex' });
      RUN(k, 'ex7b', [{ arrow: true, w: 54, size: 30 }, { s: 'cây con ' + ON.sub_c + '/' + ON.n_nodes + ' node', size: 34 }], 540, 1148, { p: seg(t, B.b5_c + .6, B.b5_c + 1.4), grp: 'ex' });
    }
  }
  if (b6) {
    const p0 = seg(t, B.beat6 + .15, B.beat6 + .9);
    const eR = 1 - seg(t, B.b6_co + 1.2, B.b6_co + 1.6);
    RUN(k, 'caR', [{ s: 'ca', mono: true, size: 26 }, { arrow: true, w: 54, size: 26 }, { s: "['car', 'card', 'care', 'cart', 'cat']", mono: true, size: 26 }], 540, 760, { p: p0, grp: 'caR' });
    RUN(k, 'isw1', [{ s: 'node ca:', size: 32 }, { s: 'is_word = False', mono: true, size: 26 }], 540, 833, { p: seg(t, B.b6_gy - 1.0, B.b6_gy - .2), grp: 'isw' });
    RUN(k, 'isw2', [{ s: 'car:', mono: true, size: 26 }, { s: 'is_word = True', mono: true, size: 26 }, { s: 'và còn node con', size: 32 }], 540, 903, { p: seg(t, B.b6_car, B.b6_car + 1.3), grp: 'isw' });
    const pc = seg(t, B.b6_co, B.b6_co + 1.1);
    RUN(k, 'isw3', [{ dot: true, w: 30, size: 30 }, { s: 'is_word', mono: true, size: 26 }, { s: '= cờ kết thúc từ', size: 34 }], 540, 991, { p: pc, grp: 'isw' });
  }
}
function stageD() {
  const k = 3, t = NOW; hdr(k, 'FIG. 4', K.beat7 + .1, { strikeAt: PANS[3].t0 + .05 });
  T(k, 'đếm node, không phải byte', 540, 384, { size: 32, p: seg(t, K.b7_gia, K.b7_gia + 1.0), ctr: t > K.b7_gia + 1, id: 'nb', grp: 'nb' });
  const pd = seg(t, K.b7_demo, K.b7_demo + 1.5);
  T(k, 'demo dùng dict mỗi node; sách dùng mảng R link', 540, 438, { size: 30, p: pd, sym: true, ctr: pd >= 1, v: .88, id: 'dd', grp: 'dd' });
  const cols = [
    { cx: 360, t0: K.b7_26, l1: '26 từ', l2: 'pre+a..z', ch: ON.shared.chars, nd: ON.shared.nodes, ratio: ON.ratio_shared, name: 'L' },
    { cx: 720, t0: K.b7_1000, l1: '1000 từ ngẫu nhiên', l2: '10 chữ cái', ch: ON.rand.chars, nd: ON.rand.nodes, ratio: ON.ratio_rand, name: 'R' }];
  cols.forEach(c => {
    const a = (d0, d1) => seg(t, c.t0 + d0, c.t0 + d1), id = x => x + c.name, BW = 320;
    T(k, c.l1, c.cx, 570, { size: 34, p: a(-.1, .5), ctr: false, id: id('c1'), grp: 'col' + c.name }); T(k, c.l2, c.cx, 612, { size: 34, p: a(.2, .8), id: id('c2'), grp: 'col' + c.name, mono: c.name === 'L' });
    T(k, c.ch + ' ký tự', c.cx, 690, { size: 32, p: a(.5, 1.1), id: id('c3'), grp: 'col' + c.name });
    const u0 = c.cx - BW / 2, u1 = c.cx + BW / 2, pb = a(.6, 1.4);
    if (c.name === 'R' && t >= K.b7_26 + .62) { const pr1 = a(.6, 1.4), pr2 = a(1.4, 2.4);   // khung giữ chỗ cho cột phải: cụm hai cột đối xứng quanh 540 ngay khi cột trái được vẽ (M1)
      if (pr1 <= 0) FRAME(k, id('ph1'), u0, 710, u1, 746, { w: LW.thin, p: 1, grp: 'col' + c.name, v: .75, kn: true });
      if (pr2 <= 0) FRAME(k, id('ph2'), u0, 840, u1, 876, { w: LW.thin, p: 1, grp: 'col' + c.name, v: .75, kn: true }); }
    if (pb > 0) { FRAME(k, id('bar1'), u0, 710, u1, 746, { w: LW.det, p: pb, grp: 'col' + c.name, v: 1, kn: true }); if (pb >= 1) hatch([PX(k, u0, 710), PX(k, u1, 710), PX(k, u1, 746), PX(k, u0, 746)], { sp: 7, v: .7, w: LW.hair, u: 1 }); }
    T(k, c.nd + ' node', c.cx, 820, { size: 32, p: a(1.3, 1.9), id: id('c4'), grp: 'col' + c.name });
    const pb2 = a(1.4, 2.4);
    if (pb2 > 0) { FRAME(k, id('bar2'), u0, 840, u1, 876, { w: LW.thin, p: Math.min(1, pb2 * 1.5), grp: 'col' + c.name, v: .75, kn: true }); const wf = BW * c.ratio * eo(pb2); if (wf > 1) hatch([PX(k, u0, 840), PX(k, u0 + wf, 840), PX(k, u0 + wf, 876), PX(k, u0, 876)], { sp: 7, v: .85, w: LW.hair, u: 1 }); if (pb2 >= 1) LN(k, [[u0 + wf, 836], [u0 + wf, 880]], { w: LW.det, nib: false }); }
    T(k, c.nd + ' node / ' + c.ch + ' ký tự', c.cx, 955, { size: 30, p: a(1.9, 2.7), id: id('c5'), grp: 'col' + c.name });
  });
  const pn = seg(t, K.b7_8509 - .3, K.b7_8509 + .5); T(k, 'hai tập khác cỡ, so theo tỉ lệ', 540, 1040, { size: 32, p: pn, sym: true, ctr: pn >= 1, id: 'dk', grp: 'dk' });
  const Q0 = K.b7_8509 - .13, pq = seg(t, Q0, Q0 + .6);   // viết sớm (ngay sau "hai tập khác cỡ") để đủ chữ ≥ 1,5 s trước cú lướt sang Fig. 5 (M2)
  T(k, 'Sedgewick & Wayne, slide 18:', 540, 1120, { size: 30, p: pq, sym: true, v: .85, ctr: pq >= 1, id: 'q1', grp: 'q' });
  T(k, '"sublinear space possible if many', 540, 1156, { size: 30, p: seg(t, Q0 + .4, Q0 + .9), sym: true, v: .85, ctr: t > Q0 + .9, id: 'q2', grp: 'q' }); T(k, 'short strings share common prefixes"', 540, 1192, { size: 30, p: seg(t, Q0 + .7, Q0 + 1.2), sym: true, v: .85, ctr: t > Q0 + 1.2, id: 'q3', grp: 'q' });
}
function stageE() {
  const k = 4, t = NOW; hdr(k, 'FIG. 5', K.beat8 + .1, { strikeAt: PANS[4].t0 + .05 });
  const pl = seg(t, K.b8_danh - .1, K.b8_danh + .9); T(k, 'danh sách sắp xếp', 540, 384, { size: 34, p: pl, sym: true, ctr: pl >= 1, id: 'sl', grp: 'sl8' });
  // dải ô: 24 ô, một đoạn liền nhau là các từ có tiền tố
  const NC = 24, cw = 24, gap = 6, tot = NC * cw + (NC - 1) * gap, u00 = 540 - tot / 2, run0 = 9, runN = 6;
  const ps = seg(t, K.b8_danh, K.b8_danh + .8);
  for (let i = 0; i < NC; i++) { const u = u00 + i * (cw + gap); const inRun = i >= run0 && i < run0 + runN; const q = seg(t, K.b8_bisect + .35 + (inRun ? (i - run0) * .09 : 0), K.b8_bisect + .7 + (inRun ? (i - run0) * .09 : 0));
    FRAME(k, 'sc' + i, u, 410, u + cw, 462, { w: inRun && q > .5 ? LW.out : LW.thin, v: inRun && q > .5 ? 1 : .6, p: ps, grp: 'strip', kn: true }); }
  const pb = seg(t, K.b8_bisect - .1, K.b8_bisect + .4), cmk = u00 + run0 * (cw + gap) + cw / 2;
  if (pb > 0) { ARW(k, [cmk, 508], [cmk, 472], pb, { w: LW.det }); T(k, 'bisect_left', cmk, 546, { size: 26, mono: true, p: pb, align: 'c', id: 'bl', grp: 'bl', nib: false }); }
  const c = CODE(k, 'codeE', ON.code.E.flat, 570, K.b8_danh + .3, { dt: .2 });
  // ba hàng × 9 tiền tố
  const R = [['trie', K.b8_cho], ['quét', K.b8_cho + .5], ['bisect', K.b8_cho + 1.0]], x0 = 540 - 250.5, gx = x0 + 150, y = 888;
  const ph = seg(t, K.b8_cho - .15, K.b8_cho + .5);
  T(k, 'cùng kết quả trên 9 tiền tố thử', 540, 872, { size: 32, p: ph, ctr: ph >= 1, id: 'same', grp: 'same' });
  R.forEach(([nm, t0], r) => { const vv = y + r * 50 + 34; T(k, nm, x0, vv, { size: 30, align: 'l', p: seg(t, t0 - .1, t0 + .4), id: 'rn' + r, grp: 'rows', mono: nm !== 'quét' });
    for (let j = 0; j < 9; j++) { const q = seg(t, t0 + .1 + j * .06, t0 + .3 + j * .06); if (q > 0) { const u = gx + j * 40 + 10; LN(k, [[u, vv - 12], [u + 8, vv - 2], [u + 22, vv - 22]], { w: LW.det, u: q }); } } });
  const pd = seg(t, K.b8_9, K.b8_9 + 1.4);
  T(k, '973 từ giả định (chỉ chữ a, b, c,', 540, 1100, { size: 30, p: pd, ctr: pd >= 1, id: 'd1', grp: 'dat' }); T(k, 'độ dài 1-8, seed 12)', 540, 1136, { size: 30, p: seg(t, K.b8_9 + .8, K.b8_9 + 1.6), ctr: t > K.b8_9 + 1.6, id: 'd2', grp: 'dat' });
  const pr = seg(t, K.b8_thu, K.b8_thu + 1.2);
  T(k, 'thứ tự = chữ cái, không phải độ phổ biến', 540, 1196, { size: 30, p: pr, ctr: pr >= 1, id: 'r1', grp: 'rk' }); T(k, 'demo này chưa gồm xếp hạng', 540, 1232, { size: 30, p: seg(t, K.b8_thu + .8, K.b8_thu + 1.6), ctr: t > K.b8_thu + 1.6, id: 'r2', grp: 'rk' });
}
function stageF() {
  const k = 5, t = NOW; hdr(k, 'FIG. 6', K.beat9 + .1, { strikeAt: PANS[5].t0 + .05 });
  const p1 = seg(t, K.b9_trie, K.b9_trie + 1.0), p2 = seg(t, K.b9_liet - .2, K.b9_liet + .8), p3 = seg(t, K.b9_doi - .1, K.b9_doi + .9);
  T(k, 'Đi theo tiền tố', 540, 540, { size: 60, p: p1, ctr: p1 >= 1, id: 'f1', grp: 'f' });
  ARW(k, [540, 570], [540, 626], seg(t, K.b9_dung, K.b9_dung + .4), { w: LW.det });
  T(k, 'liệt kê cây con', 540, 710, { size: 60, p: p2, ctr: p2 >= 1, id: 'f2', grp: 'f' });
  const pd = seg(t, K.b9_doi - .5, K.b9_doi - .1); if (pd > 0) { const [x, y] = PX(k, 540, 770); g.setTransform(1, 0, 0, 1, 0, 0); const [sx, sy] = S(x, y); g.fillStyle = '#fff'; g.beginPath(); g.arc(sx, sy, 5 * cam.z, 0, TAU); g.fill(); }
  T(k, 'đổi lại bằng node', 540, 860, { size: 60, p: p3, ctr: p3 >= 1, id: 'f3', grp: 'f' });
  const pl = seg(t, K.b9_bo, K.b9_bo + 1.3);
  T(k, 'Demo dùng ASCII · dữ liệu giả định', 540, 970, { size: 32, p: pl, ctr: pl >= 1, v: .9, id: 'l1', grp: 'l' }); T(k, 'không nêu sản phẩm cụ thể', 540, 1012, { size: 32, p: seg(t, K.b9_bo + .8, K.b9_bo + 1.6), ctr: t > K.b9_bo + 1.6, v: .9, id: 'l2', grp: 'l' });
}
function stageG() {
  const k = 6, t = NOW, a = seg(t, K.beat10 - .1, K.beat10 + .4); if (a <= 0) return; hdr(k, 'FIG. 7', K.beat10 - .2);
  FRAME(k, 'outro', 150, 560, 930, 960, { dbl: true, ctr: true, grp: 'outro', p: seg(t, K.beat10, K.beat10 + .5), w: LW.det });
  const p1 = seg(t, K.beat10 + .1, K.beat10 + .9), p2 = seg(t, K.b10_follow + 1.2, K.b10_follow + 2.4);
  T(k, 'Follow kênh và ấn thích', 540, 700, { size: 60, p: p1, ctr: p1 >= 1, id: 'o1', grp: 'o', inn: 'outro' }); T(k, 'để không bỏ lỡ video mới!', 540, 780, { size: 60, p: p2, ctr: p2 >= 1, id: 'o2', grp: 'o', inn: 'outro' });
  if (a >= 1 && p2 >= 1) { LN(k, [[200, 840], [880, 840]], { w: LW.hair }); T(k, 'Giọng đọc tạo bằng TTS (AI)', 540, 910, { size: 34, p: seg(t, K.beat10 + 1.5, K.beat10 + 2.3), ctr: true, v: .92, id: 'tts', grp: 'tts', inn: 'outro' }); }
}
const STAGES = [stageA, stageB, stageC, stageD, stageE, stageF, stageG];

// ───────── phụ đề: thẻ "NOTE n" căn tâm 540 ở đáy ─────────
function subtitle(t) {
  let q = -1; TL.cues.forEach((c, i) => { if (c.burn && t >= c.t0 && t < c.t1 + .045) q = i; }); if (q < 0) return; const c = TL.cues[q], lines = c.text.replace(/ /g, ' ').split('\n'), n = TL.cues.slice(0, q + 1).filter(x => x.burn).length;
  const u = c.t0 === 0 ? 1 : clamp((t - c.t0) / .35), c2 = ov; c2.setTransform(1, 0, 0, 1, 0, 0); c2.font = '400 40px PH'; c2.letterSpacing = '0px';
  const ms = lines.map(l => c2.measureText(l)), wmax = Math.max(...ms.map(m => m.width)), bw = Math.max(wmax + 64, 360), lh = 48, bh = 28 + lh * lines.length, x0 = 540 - bw / 2, y1 = 1438, y0 = y1 - bh;
  c2.fillStyle = 'rgba(13,30,66,.88)'; c2.fillRect(x0, y0, bw, bh); c2.strokeStyle = 'rgba(232,240,250,.95)'; c2.lineWidth = 2.2; c2.strokeRect(x0, y0, bw, bh); c2.lineWidth = 1; c2.strokeRect(x0 + 6, y0 + 6, bw - 12, bh - 12);
  const tw = 136, ty0 = y0 - 22, th = 40; c2.fillStyle = 'rgba(13,30,66,.96)'; c2.fillRect(540 - tw / 2, ty0, tw, th); c2.lineWidth = 1.6; c2.strokeRect(540 - tw / 2, ty0, tw, th);
  c2.fillStyle = '#e8f0fa'; c2.font = '400 30px PH'; c2.textAlign = 'center'; c2.textBaseline = 'middle'; c2.letterSpacing = '2px'; c2.fillText('NOTE ' + n, 540, ty0 + th / 2 + 2); c2.letterSpacing = '0px';
  c2.font = '400 40px PH'; c2.textAlign = 'left'; c2.textBaseline = 'alphabetic'; const al = u;
  lines.forEach((l, i) => { const m = ms[i], lx = 540 - (m.actualBoundingBoxLeft + m.actualBoundingBoxRight) / 2 + m.actualBoundingBoxLeft, ly = y0 + 14 + 38 + i * lh; c2.save(); c2.beginPath(); c2.rect(lx - m.actualBoundingBoxLeft - 3, ly - 44, (m.actualBoundingBoxLeft + m.actualBoundingBoxRight + 6) * al, 60); c2.clip(); c2.fillText(l, lx, ly); c2.restore();
    BOX.push({ id: 'sub' + i, text: l, x0: 540 - (m.actualBoundingBoxLeft + m.actualBoundingBoxRight) / 2, x1: 540 + (m.actualBoundingBoxLeft + m.actualBoundingBoxRight) / 2, y0: ly - m.actualBoundingBoxAscent, y1: ly + m.actualBoundingBoxDescent, a: 1, done: u >= 1, grp: 'sub', ctr: 540, u: false }); });
  BOX.push({ id: 'subbox', text: 'subbox', x0, x1: x0 + bw, y0: ty0, y1, a: 1, done: true, grp: 'sub', ctr: 540, shape: true, size: 99 });
}

// ───────── dấu đóng đỏ (một lần duy nhất) ─────────
function stampFx(t) {
  const q = (t - K.stamp); if (q < 0) return; const k = 5, s = 1 + .22 * Math.exp(-q / .05), a = Math.min(1, q / .04);
  const [px, py] = PX(k, 540, 1150); f.globalCompositeOperation = 'lighter'; camMatrix(f, px, py, -.12); f.scale(s, s);
  f.strokeStyle = `rgba(0,0,255,${a})`; f.lineWidth = 9; f.strokeRect(-310, -62, 620, 124); f.lineWidth = 3; f.strokeRect(-297, -49, 594, 98);
  f.fillStyle = `rgba(0,0,255,${a})`; f.font = '400 56px PH'; f.textAlign = 'center'; f.textBaseline = 'middle'; f.letterSpacing = '4px'; f.fillText('CHƯA GỒM XẾP HẠNG', 4, 6); f.letterSpacing = '0px'; f.setTransform(1, 0, 0, 1, 0, 0);
  const [sx0, sy0] = S(px - 330, py - 80), [sx1, sy1] = S(px + 330, py + 80); BOX.push({ id: 'stamp', text: 'stamp', x0: sx0, y0: sy0, x1: sx1, y1: sy1, a: 1, done: true, grp: 'stamp', shape: true, size: 99, ctr: 540 });
}

// ───────── khung hình ─────────
function frame(t) {
  NOW = t; BOX = []; const c = camAt(t); MOVING_ = c.panning;
  setCam({ x: c.x, y: c.y, z: c.z }); proj.k = 0; clear();
  for (let k = 0; k < NST; k++) { if (Math.abs(SX(k) - c.x) > 1450 / Math.min(1, c.z)) continue; STAGES[k](); }
  if (t > 0) subtitle(t); else subtitle(0.001);
  stampFx(t); nibs();
  const fade = clamp((t - (TL.dur - .5)) / .5) * 0;
  comp(inkC, fxC, ovC, { sheet: [SW, SH], cam, seed: 3, fade });
}

// ───────── sự kiện âm thanh ─────────
function buildEvents() {
  const E = EVL; E.length = 0; const tr = TREE;
  [K.b1_car, K.b1_card, K.b1_care, K.b1_cart].forEach((t, i) => ev(t, 'tick', { p: 62 + i * 2, v: .8 })); for (let i = 0; i < 8; i++) ev(K.b1_8 + i * 0.1, 'tick', { p: 60 + i, v: .5 });
  PANS.forEach(p => ev(p.t0 + .05, 'pan', { d: p.t1 - p.t0, v: .8 })); PANS.forEach(p => ev(p.t1 - .03, 'land', { v: .6 }));
  // B
  for (let i = 0; i < 8; i++) ev(K.b2_kiem + .55 + i * .15, 'tick', { p: 66 + (i % 4) * 2, v: .8 }); [K.beat2 + .5, K.beat2 + .7, K.beat2 + .9].forEach(t => ev(t, 'type'));
  // C
  ON.code.B.flat.forEach((s, i) => ev(K.beat3 + .3 + .15 + i * .18, 'type')); tr.N.forEach(n => { if (n.tc > 0) { ev(n.tc, 'pen', { d: .2, v: .8 }); ev(n.tc + .17, 'node', { p: 55 + n.level * 3 }); } });
  ev(K.b3_8, 'letters', { d: .5 }); ev(K.b3_27, 'letters', { d: .6 }); ev(K.b3_13, 'letters', { d: .6 });
  ON.code.C.flat.forEach((s, i) => ev(K.beat4 + .15 + i * .12, 'type')); ev(K.beat3 + 0, 'rub', { d: .3 }); ev(K.beat4 - .1, 'rub', { d: .35 });
  const s1 = K.b4_tim + .5, s2 = s1 + .45, s3 = K.b4_dung - .02; [s1, s2, s3].forEach((t, i) => ev(t, 'step', { p: 69 + i * 3 })); ev(K.b4_go + .15, 'letters', { d: .6 }); ev(K.b4_go + .6, 'miss', {});
  ev(K.beat5 - .12, 'rub', { d: .35 }); ON.code.D.flat.forEach((s, i) => ev(K.beat5 + .15 + i * .09, 'type'));
  [K.b5_car, K.b5_card, K.b5_care, K.b5_cart].forEach((t, i) => ev(Math.max(t, K.b5_car + i * .3), 'tick', { p: 69 + i * 2, v: .8 })); ev(K.b5_duyet, 'hatch', { d: .8 });
  ev(K.b5_chi - .1, 'rub', { d: .35 }); ev(K.b5_liet, 'hatch', { d: .6 }); ev(K.b5_c, 'hatch', { d: 1.0 });
  ev(K.b6_gy, 'hatch', { d: .6 }); ev(K.b6_car + .2, 'node', { p: 72 }); ON.nodes.filter(n => n.is_word).forEach((n, i) => ev(K.b6_co - .1 + i * .1, 'flag', { p: 74 + i }));
  // D
  ev(K.b7_26, 'letters', { d: .8 }); ev(K.b7_26 + .8, 'pen', { d: .8 }); ev(K.b7_26 + 1.8, 'hatch', { d: 1.0 }); ev(K.b7_1000, 'letters', { d: .8 }); ev(K.b7_1000 + .8, 'pen', { d: .8 }); ev(K.b7_1000 + 1.8, 'hatch', { d: 1.0 }); ev(K.b7_8509 - .13, 'letters', { d: 1.2 });
  // E
  ev(K.b8_danh, 'pen', { d: .8 }); ON.code.E.flat.forEach((s, i) => ev(K.b8_danh + .3 + .15 + i * .2, 'type')); ev(K.b8_bisect, 'tick', { p: 72 }); for (let i = 0; i < 6; i++) ev(K.b8_bisect + .35 + i * .09, 'tick', { p: 68 + i, v: .6 });
  for (let r = 0; r < 3; r++) for (let j = 0; j < 9; j++) ev(K.b8_cho + r * .5 + .1 + j * .06, 'tick', { p: 78 + (j % 3), v: .35 }); ev(K.b8_thu, 'letters', { d: 1.2 });
  // F, G
  ev(K.b9_trie, 'letters', { d: .9 }); ev(K.b9_liet, 'letters', { d: .8 }); ev(K.b9_doi, 'letters', { d: .8 }); ev(K.stamp, 'stamp'); ev(K.beat10, 'pen', { d: .6 });
  E.sort((a, b) => a.t - b.t);
}

async function boot() {
  TL = await (await fetch('timeline.json')).json(); K = TL.K; ON = await (await fetch('onscreen.json')).json();
  await Promise.all([document.fonts.load('400 40px PH', 'Ag đồng ắằẳẵặấầẩẫậ ềểễệ ơờởỡợ ưừửữự ·'), document.fonts.load('500 30px JBM', "def levels(n, fanout): ['car'] ()_=")]);
  buildTree();
  PANS = [{ t0: 6.0, t1: 6.5, from: 0, to: 1 }, { t0: 10.4, t1: 10.9, from: 1, to: 2 }, { t0: 45.84, t1: 46.34, from: 2, to: 3 }, { t0: 57.8, t1: 58.3, from: 3, to: 4 }, { t0: 66.98, t1: 67.5, from: 4, to: 5 }, { t0: 73.34, t1: 73.74, from: 5, to: 6 }];
  ZOOMS = [[[0, 1], [6.0, 1.02], [6.5, 1.0], [K.b5_tim - .3, 1.0], [K.b5_c + .3, 1.05], [K.beat6 - .3, 1.05], [K.beat6 + .25, 1.0], [K.beat9 + .5, 1.0], [K.beat9 + 2.6, .93], [K.stamp - .5, .93], [K.stamp + .3, .95], [K.beat10 - .6, .95], [K.beat10 - .2, 1.0], [TL.dur, 1.0]]];
  buildEvents();
  window.DUR = TL.dur; window.SUBS = TL.cues; window.EV = EVL;
  window.TEXTS = t => { frame(t); return BOX.map(b => ({ ...b })); }; window.MOVING = t => { frame(t); return MOVING_; };
  window.render = t => { frame(t); }; window.render(0); window.READY = true;
}
boot();
