// film.js — ALG-11 "Ứng dụng bản đồ tìm đường ngắn nhất thế nào?" (Lemo-Opuscar · risograph · 1080×1920 · 24 fps)
// Ba mực: XANH (đồ thị, chữ, code, Dijkstra) · HỒNG (A*, chỉ vào từ nhịp 6) · VÀNG (đường tìm được / đích). Xanh + hồng chồng nhau = tím = ô cả hai đều mở.
// Mốc thời gian từ timeline.json (K, Whisper); số/code/thứ tự mở ô từ onscreen.json (make_onscreen.py chạy lại research/code + assert); nhãn chữ = literal của storyboard.md.
import { W, H, plate, g, clear, rect, rrect, line, circle, ring, over, ink, inkA } from './draw.js';
import { clamp, lerp, seg, ss, eio, eo, ei, back, hash } from '/core/lib.js';

const CX = 540;
const BLUE = [1, 0, 0], YEL = [0, 1, 0], PINK = [0, 0, 1], PAPER = [0, 0, 0];
let K = null, ON = null, TL = null, NOW = 0, BOX = [], MOV = false;
export const EVL = [];
const ev = (t, type, o = {}) => EVL.push({ t: +t.toFixed(3), type, d: o.d ?? 0.1, pan: o.pan ?? 0, p: o.p ?? 0, v: o.v ?? 1 });
export const DUR = () => TL.dur; export const SUBS = () => TL.cues; export const TEXTS_ = () => BOX.map(b => ({ ...b })); export const MOVING_ = () => MOV;

// ───────── chữ: đo bằng nét mực (actualBoundingBox), ghi hộp cho check_center / check_layout ─────────
const FONT = (o, size) => o.mono ? `500 ${size}px JBM` : `${o.w || 600} ${size}px BVP`;
function inkM(s, font, ls = 0) { g.font = font; g.letterSpacing = ls + 'px'; g.textAlign = 'left'; g.textBaseline = 'alphabetic'; const m = g.measureText(s); return { abl: m.actualBoundingBoxLeft, abr: m.actualBoundingBoxRight, asc: m.actualBoundingBoxAscent, desc: m.actualBoundingBoxDescent, w: m.actualBoundingBoxLeft + m.actualBoundingBoxRight }; }
// TX: o = {id, s, x, y, size, w, mono, col, t0, d, align:'c'|'l', grp, ls, noreg}; x = tâm nét mực (align c) hoặc mép trái nét mực (align l)
function TX(o) {
  if (NOW < o.t0) return null;
  const ls = o.ls ?? (o.mono ? 0.25 : 0), font = FONT(o, o.size), m = inkM(o.s, font, ls);
  const left = o.align === 'l' ? o.x : o.x - m.w / 2, x = left + m.abl;
  const d = o.d ?? 0.25, k = clamp((NOW - o.t0) / d);
  if (!o.noreg) BOX.push({ id: o.id || o.s.slice(0, 12), text: o.s, x0: left, x1: left + m.w, y0: o.y - m.asc, y1: o.y + m.desc, a: 1, done: k >= 1, grp: o.grp || 'txt', ctr: o.align === 'l' ? null : o.x, u: false, size: o.size });
  g.save(); g.font = font; g.letterSpacing = ls + 'px'; g.textAlign = 'left'; g.textBaseline = 'alphabetic';
  if (k < 1) { g.beginPath(); const ww = (m.w + 16) * ss(k); g.rect(o.align === 'l' ? left - 8 : left + m.w / 2 - ww / 2, o.y - o.size * 1.3, ww, o.size * 1.8); g.clip(); }   // căn giữa: quét từ giữa ra hai phía (tâm nét mực luôn 540)   // "roller" wipe trái→phải: chữ in ra, không mờ dần
  g.fillStyle = inkA(o.col || BLUE); g.fillText(o.s, x, o.y); g.restore();
  return { left, w: m.w, x, asc: m.asc, desc: m.desc };
}
const TC = (id, s, y, size, t0, o = {}) => TX({ id, s, x: CX, y, size, t0, ...o });
// co chữ cho vừa bề rộng (tiêu đề) — đo bằng cùng phông
const fitSize = (s, size, maxW, o = {}) => { const m = inkM(s, FONT(o, size), o.ls ?? 0); return m.w > maxW ? Math.floor(size * maxW / m.w) : size; };
// một dòng nhiều đoạn, canh giữa theo tổng nét mực; items: {s,size,w,mono,col} | {sw:w, h, col} (vạch màu) | {gap}
function RUNS(id, cx, y, items, t0, o = {}) {
  if (NOW < t0) return null;
  const gap = o.gap ?? 16; const ms = items.map(it => it.sw ? { w: it.sw } : it.arrow ? { w: 52 } : inkM(it.s, FONT(it, it.size), it.mono ? 0.25 : 0));
  let tot = ms.reduce((a, m) => a + m.w, 0) + gap * (items.length - 1), x = cx - tot / 2; const x00 = x; let asc = 0, desc = 0;
  const k = clamp((NOW - t0) / (o.d ?? 0.25));
  g.save(); if (k < 1) { g.beginPath(); const ww = (tot + 16) * ss(k); g.rect(cx - ww / 2, y - 200, ww, 260); g.clip(); }
  items.forEach((it, i) => {
    if (it.sw) { rect(x, y - (it.h ?? 12) / 2 - (o.vc ?? 12), it.sw, it.h ?? 12, it.col || BLUE); }
    else if (it.arrow) { arrowR(x + 2, y - 12, 48, it.col || BLUE, 1, 5); }
    else { const m = ms[i]; g.font = FONT(it, it.size); g.letterSpacing = (it.mono ? 0.25 : 0) + 'px'; g.textAlign = 'left'; g.textBaseline = 'alphabetic'; g.fillStyle = inkA(it.col || BLUE); g.fillText(it.s, x + m.abl, y); asc = Math.max(asc, m.asc); desc = Math.max(desc, m.desc); }
    x += ms[i].w + gap;
  });
  g.restore();
  BOX.push({ id, text: items.map(i => i.s || '|').join(' '), x0: x00, x1: x00 + tot, y0: y - Math.max(asc, 20), y1: y + desc, a: 1, done: k >= 1, grp: o.grp || 'txt', ctr: cx, u: false });
  return { x0: x00, x1: x00 + tot };
}
function FIG(id, x0, y0, x1, y1, t0 = 0) { if (NOW >= t0) BOX.push({ id, text: 'fig:' + id, x0, y0, x1, y1, a: 1, done: true, grp: 'fig', ctr: null, u: false }); }
const arrowR = (x, y, w, col, k, lw = 5) => { if (k <= 0) return; g.save(); g.strokeStyle = inkA(col); g.lineWidth = lw; g.lineCap = 'round'; g.lineJoin = 'round'; const xe = x + w * eo(k); g.beginPath(); g.moveTo(x, y); g.lineTo(xe, y); g.stroke(); if (k > .6) { const h = 11 * eo(seg(k, .6, 1)); g.beginPath(); g.moveTo(xe - h, y - h); g.lineTo(xe, y); g.lineTo(xe - h, y + h); g.stroke(); } g.restore(); };

// ───────── đồ thị 5 nút (toạ độ "không gian đồ thị"; tâm bbox = (540, 945)) ─────────
const NODES = { A: [250, 720], B: [830, 720], C: [540, 940], D: [830, 980], E: [690, 1170] };
const EDGES = [['A', 'B', 4], ['A', 'C', 1], ['C', 'B', 2], ['B', 'D', 1], ['C', 'D', 5], ['D', 'E', 3]];
const ekey = (a, b) => [a, b].sort().join('');
function graph(o) {
  const s = o.s, P = (x, y) => [o.cx + (x - 540) * s, o.cy + (y - 945) * s], r = 44 * s, N = {}; for (const k in NODES) N[k] = P(...NODES[k]);
  // dải vàng (đường tìm được) vẽ trước: vàng viền quanh nét xanh
  for (const b of o.bands || []) if (b.k > 0) {
    const pts = b.path.map(k => N[k]); let L = 0; const seglen = []; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seglen.push(d); L += d; }
    let rem = L * eo(b.k); g.save(); g.lineCap = 'round'; g.lineJoin = 'round'; g.lineWidth = 30 * Math.max(.7, s); g.strokeStyle = inkA(YEL); g.beginPath(); g.moveTo(...pts[0]);
    for (let i = 1; i < pts.length && rem > 0; i++) { const f = Math.min(1, rem / seglen[i - 1]); g.lineTo(pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * f, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * f); rem -= seglen[i - 1]; }
    g.stroke(); g.restore();
  }
  for (const [a, b] of EDGES) { const th = (o.thick || {})[ekey(a, b)] || 0; line([N[a], N[b]], Math.max(5, 7 * s) * (1 + 1.3 * th), BLUE); }
  // nhãn trọng số trên cạnh (pill giấy viền xanh) — chồng có chủ ý lên chính cạnh của nó
  const fs = Math.max(30, Math.round(36 * s)); EDGES.forEach(([a, b, w]) => {
    const mx = (N[a][0] + N[b][0]) / 2, my = (N[a][1] + N[b][1]) / 2, inv = o.pillInv || 0, str = String(w), m = inkM(str, FONT({ mono: true }, fs), 0.25), pw = Math.max(m.w + 30, fs + 16), ph = fs + 22;
    rrect(mx - pw / 2 - 4, my - ph / 2 - 4, pw + 8, ph + 8, ph / 2 + 4, BLUE); rrect(mx - pw / 2, my - ph / 2, pw, ph, ph / 2, inv > .5 ? BLUE : PAPER);
    g.font = FONT({ mono: true }, fs); g.letterSpacing = '0.25px'; g.textAlign = 'left'; g.fillStyle = inkA(inv > .5 ? PAPER : BLUE); g.fillText(str, mx - m.w / 2 + m.abl, my + m.asc / 2);
  });
  for (const k in N) {
    const [x, y] = N[k], opened = (o.open || {})[k] != null && NOW >= o.open[k], pl = (o.pulse || {})[k] || 0;
    circle(x, y, r + 5, PAPER); if (opened) circle(x, y, r, BLUE); else { circle(x, y, r, BLUE); circle(x, y, r - 7 * Math.max(.8, s), PAPER); }
    if (pl > 0 && pl < 1) { ring(x, y, r + 8 + 30 * pl, Math.max(0, 7 * (1 - pl)), BLUE); }
    const ls = Math.max(32, Math.round(54 * s)); g.font = FONT({ w: 700 }, ls); g.letterSpacing = '0px'; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.fillStyle = inkA(opened ? PAPER : BLUE);
    const m = inkM(k, FONT({ w: 700 }, ls)); g.textAlign = 'left'; g.fillText(k, x - m.w / 2 + m.abl, y + m.asc / 2);
  }
  return { N, r, P };
}
// hộp bao đồ thị (nút + nhãn) theo máy
const graphBox = (s, cx, cy, extra = {}) => { const P = (x, y) => [cx + (x - 540) * s, cy + (y - 945) * s], r = 44 * s; let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const k in NODES) { const [x, y] = P(...NODES[k]); x0 = Math.min(x0, x - r); x1 = Math.max(x1, x + r); y0 = Math.min(y0, y - r); y1 = Math.max(y1, y + r); }
  return [x0 - (extra.l || 0), y0 - (extra.t || 0), x1 + (extra.r || 0), y1 + (extra.b || 0)]; };

// ───────── lưới ─────────
// o: {x0,y0,cell,gap, nD (số ô Dijkstra đã mở, kể cả đang nở), tD(i)=thời điểm mở ô i, nA, tA(j), walls, path:{k, pts}, goalCol}
function grid(o) {
  const G = ON.grid, c = o.cell, ins = o.gap ?? 3, X = i => o.x0 + i * c, Y = j => o.y0 + j * c;
  const dm = new Map(); (o.dij || []).forEach((p, i) => dm.set(p[0] + ',' + p[1], i));
  const am = new Map(); (o.ast || []).forEach((p, i) => am.set(p[0] + ',' + p[1], i));
  const wall = new Set((o.walls || []).map(p => p[0] + ',' + p[1]));
  for (let j = 0; j < G.H; j++) for (let i = 0; i < G.W; i++) {
    const key = i + ',' + j, x = X(i) + ins, y = Y(j) + ins, w = c - 2 * ins;
    if (wall.has(key)) { // tường: sọc chéo xanh trong ô viền xanh (không dùng tô mực để khỏi lẫn với ô đã mở)
      g.save(); g.beginPath(); g.rect(x, y, w, w); g.clip(); g.lineWidth = Math.max(4, c / 11); g.strokeStyle = inkA(BLUE); for (let q = -w; q < w * 2; q += c / 3.2) { g.beginPath(); g.moveTo(x + q, y + w); g.lineTo(x + q + w, y); g.stroke(); } g.restore();
      g.lineWidth = Math.max(4, c / 11); g.strokeStyle = inkA(BLUE); g.strokeRect(x + 1, y + 1, w - 2, w - 2); continue;
    }
    const iD = dm.get(key), tD = iD != null ? o.tD(iD) : 1e9, openD = NOW >= tD;
    if (!openD) { circle(x + w / 2, y + w / 2, Math.max(4, c / 11), BLUE); }
    else { const f = 1 - clamp((NOW - tD) / .3); rect(x, y, w, w, [lerp(.5, 1, f), 0, 0]); }
    const iA = am.get(key); if (iA != null && NOW >= o.tA(iA)) { const f = 1 - clamp((NOW - o.tA(iA)) / .3); over(() => rect(x, y, w, w, [0, 0, lerp(.85, 1, f)])); }
  }
  if (o.frame) { g.lineWidth = 4; g.strokeStyle = inkA(BLUE); g.strokeRect(o.x0 - 8, o.y0 - 8, c * G.W + 16, c * G.H + 16); }   // khung mảnh quanh lưới: tâm nét mực luôn 540 ngay cả khi mới có chấm
  // xuất phát (chấm xanh đặc có viền giấy) và đích (ô vàng viền xanh)
  const [sx, sy] = G.start, [gx, gy] = G.goal;
  rect(X(gx) + ins, Y(gy) + ins, c - 2 * ins, c - 2 * ins, YEL); g.lineWidth = Math.max(5, c / 10); g.strokeStyle = inkA(BLUE); g.strokeRect(X(gx) + ins + 2, Y(gy) + ins + 2, c - 2 * ins - 4, c - 2 * ins - 4);
  circle(X(sx) + c / 2, Y(sy) + c / 2, c * .3, PAPER); circle(X(sx) + c / 2, Y(sy) + c / 2, c * .22, BLUE);
  if (o.path && o.path.k > 0) { const pts = o.path.pts.map(p => [X(p[0]) + c / 2, Y(p[1]) + c / 2]); const n = pts.length - 1, f = n * eo(o.path.k), m = Math.floor(f); const part = pts.slice(0, m + 1); if (m < n) part.push([lerp(pts[m][0], pts[m + 1][0], f - m), lerp(pts[m][1], pts[m + 1][1], f - m)]); line(part, Math.max(8, c / 4.2), YEL); line(part, Math.max(4, c / 12), BLUE); }
}

// ───────── phụ đề: dải giấy trắng (ink 0), chữ xanh 40 px, đáy y=1440 ─────────
function subtitles(t) {
  const cues = TL.cues.filter(c => c.burn); let c = cues.find(c => t >= c.t0 && t < c.t1 + 0.05); if (!c) return;
  const lines = c.text.replace(/ /g, ' ').split('\n'), SZ = 40, LH = 52, f = FONT({ w: 600 }, SZ); const ms = lines.map(l => inkM(l, f));
  const bw = Math.max(...ms.map(m => m.w)) + 56, bh = lines.length * LH + 24, by = 1440 - bh; rrect(CX - bw / 2, by, bw, bh, 8, PAPER);
  lines.forEach((l, i) => { const y = by + 12 + 36 + i * LH; g.font = f; g.letterSpacing = '0px'; g.textAlign = 'left'; g.fillStyle = inkA(BLUE); g.fillText(l, CX - ms[i].w / 2 + ms[i].abl, y);
    BOX.push({ id: 'sub' + i, text: l, x0: CX - ms[i].w / 2, x1: CX + ms[i].w / 2, y0: y - ms[i].asc, y1: y + ms[i].desc, a: 1, done: true, grp: 'sub', ctr: CX, u: false }); });
}

// ───────── cảnh ─────────
const SC = () => [['s1', 0, K.beat2], ['s2', K.beat2, K.beat3], ['s3', K.beat3, K.beat4], ['s4', K.beat4, K.beat5], ['s5', K.beat5, K.beat6], ['s6', K.beat6, K.beat7], ['s7', K.beat7, K.beat8], ['s8', K.beat8, K.beat9], ['s9', K.beat9, K.beat10], ['s10', K.beat10, 1e9]];
const sceneOf = t => { const L = SC(); for (let i = 0; i < L.length; i++) if (t < L[i][2]) return i; return L.length - 1; };
// máy: tham số đồ thị theo thời gian (cuộn lên ở nhịp 2, trượt ở nhịp 3)
function gcam(t) {
  const A = { s: 1, cy: 945 }, B = { s: .66, cy: 520 }, C = { s: .8, cy: 780 };
  const k1 = eio(seg(t, K.beat2, K.beat2 + .55)), k2 = eio(seg(t, K.beat3, K.beat3 + .55));
  let s = lerp(A.s, B.s, k1), cy = lerp(A.cy, B.cy, k1); if (t >= K.beat3) { s = lerp(B.s, C.s, k2); cy = lerp(B.cy, C.cy, k2); }
  MOV = MOV || (k1 > 0 && k1 < 1) || (t >= K.beat3 && k2 > 0 && k2 < 1); return { s, cx: CX, cy };
}
const edgeThick = (t, a, d = .8) => { const k = clamp((t - a) / d); return k > 0 && k < 1 ? Math.sin(k * Math.PI) : 0; };

function s1(t) {
  const L1 = 'Ứng dụng bản đồ tìm đường', L2 = 'ngắn nhất thế nào?', sz = Math.min(fitSize(L1, 54, 700, { w: 700 }), 54);
  TC('title1', L1, 330, sz, 0, { w: 700, d: .01, grp: 'title' }); TC('title2', L2, 408, sz, 0, { w: 700, d: .01, grp: 'title' });
  const k4 = edgeThick(t, K.b1_direct, 1.2), via = seg(t, K.b1_via, K.b1_3 + .2);
  RUNS('eq1', CX, 520, [{ sw: 78, h: 8, col: BLUE }, { s: 'A-B = 4', size: 40, mono: true }], 0, { gap: 22, d: .01, grp: 'eq' });
  RUNS('eq2', CX, 590, [{ sw: 78, h: 16, col: YEL }, { s: 'A-C-B = 1 + 2 = 3', size: 40, mono: true }], 0, { gap: 22, d: .01, grp: 'eq' });
  graph({ s: 1, cx: CX, cy: 945, thick: { AB: k4 }, bands: [{ path: ['A', 'C', 'B'], k: via }] });
  FIG('graph', ...graphBox(1, CX, 945));
  TC('lbl_gd', 'Đồ thị và số là ví dụ giả định', 1262, 32, 0, { w: 600, d: .01, grp: 'lbl' });
}
function s2(t) {
  const cam = gcam(t), pulseN = edgeThick(t, K.b2_node, .9), pulseE = edgeThick(t, K.b2_edge, .9), pillI = (t > K.b2_w && t < K.b2_w + 1.2) ? 1 : 0;
  const thick = {}; if (pulseE > 0) for (const [a, b] of EDGES) thick[ekey(a, b)] = pulseE;
  const pulse = {}; if (pulseN > 0) for (const k in NODES) pulse[k] = seg(t, K.b2_node, K.b2_node + .9);
  graph({ ...cam, thick, pillInv: pillI, pulse, bands: [{ path: ['A', 'C', 'B'], k: 1 }] });
  if (t > K.beat2 + .7) FIG('graph', ...graphBox(cam.s, cam.cx, cam.cy));
  const rows = [[K.b2_node, 'giao lộ = nút', 750, 86, K.b2_edge], [K.b2_edge, 'đoạn đường = cạnh', 856, 86, K.b2_w], [K.b2_w, ['trọng số = chi phí', '(độ dài, thời gian...)'], 962, 128, K.b2_cost + 0.2]];
  rows.forEach(([ta, txt, y, h, tb], i) => {
    if (t < ta) return; const act = t < tb, k = eo((t - ta) / .3); g.save(); g.globalAlpha = 1; const dy = (1 - k) * 28;
    rrect(180, y + dy, 720, h, 14, BLUE); if (!act) rrect(186, y + 6 + dy, 708, h - 12, 9, PAPER);
    const lines = Array.isArray(txt) ? txt : [txt]; lines.forEach((l, q) => TX({ id: 'row' + i + '_' + q, s: l, x: CX, y: y + (lines.length === 1 ? 56 : 48 + q * 60) + dy, size: 40, w: 600, col: act ? PAPER : BLUE, t0: ta, d: .01, grp: 'row', noreg: k < 1 })); g.restore();
  });
  TC('lbl_dg', 'Cách mô hình hoá phổ biến (diễn giải)', 1150, 32, K.b2_w, { w: 600, grp: 'lbl' });
  TC('lbl_sp1', 'Đường ngắn nhất = tổng chi phí nhỏ nhất', 1212, 34, K.b2_cost, { w: 600, grp: 'lbl' }); TC('lbl_sp2', 'theo trọng số đã chọn', 1266, 34, K.b2_cost, { w: 600, grp: 'lbl' });
}
const S3 = { tag: { B: [[20.78, '4'], [21.30, '3']], C: [[20.78, '1']], D: [[21.34, '6'], [21.62, '4']], E: [[22.10, '7']], A: [[20.68, '0']] } };
function s3(t) {
  const cam = gcam(t), open = { A: K.b3_A, C: K.b3_C, B: K.b3_B, D: K.b3_D, E: K.b3_E };
  const pathK = seg(t, K.b3_path, K.b3_path + .8), pA = seg(t, K.b3_open, K.b3_open + .8);
  const g_ = graph({ ...cam, open, pulse: { A: pA }, bands: [{ path: ['A', 'C', 'B', 'D', 'E'], k: pathK }] });
  const tagOff = { A: [0, -(g_.r + 34)], B: [0, -(g_.r + 34)], C: [0, -(g_.r + 32)], D: [g_.r + 36, 4], E: [0, g_.r + 34] };
  const tags = { A: [[K.b3_A, '0']], B: [[K.b3_A + .1, '4'], [K.b3_C + .04, '3']], C: [[K.b3_A + .1, '1']], D: [[K.b3_C + .08, '6'], [K.b3_B + .06, '4']], E: [[K.b3_D + .06, '7']] };
  const fin = { A: K.b3_A, C: K.b3_C, B: K.b3_B, D: K.b3_D, E: K.b3_E };
  const drawTag = (n, str, bold, dx = 0, dy = 0) => { const [x, y] = g_.N[n], fnt = bold ? '700 40px JBM' : '500 36px JBM', m = inkM(str, fnt, .25); g.font = fnt; g.letterSpacing = '0.25px'; g.textAlign = 'left'; g.fillStyle = inkA(BLUE); g.fillText(str, x + tagOff[n][0] + dx - m.w / 2 + m.abl, y + tagOff[n][1] + dy + m.asc / 2); return m; };
  for (const n in tags) { let cur = -1; tags[n].forEach(([tt], q) => { if (t >= tt) cur = q; }); if (cur < 0) continue; const [tt, str] = tags[n][cur], bold = t >= fin[n];
    drawTag(n, str, bold);
    if (cur > 0 && t < tt + .7) { const old = tags[n][cur - 1][1], m = drawTag(n, old, false, 0, -46); g.save(); g.strokeStyle = inkA(BLUE); g.lineWidth = 5; g.lineCap = 'round'; const [x, y] = g_.N[n]; g.beginPath(); g.moveTo(x + tagOff[n][0] - m.w / 2 - 6, y + tagOff[n][1] - 46 + 4); g.lineTo(x + tagOff[n][0] + m.w / 2 + 6, y + tagOff[n][1] - 46 - 8); g.stroke(); g.restore(); } }
  FIG('graph', ...graphBox(cam.s, cam.cx, cam.cy, { t: 80, b: 52, r: 90 }));
  TC('h1', 'Dijkstra (1959): mở nút có', 330, 46, K.beat3 + .45, { w: 700, grp: 'title' }); TC('h2', 'tổng chi phí nhỏ nhất', 402, 46, K.beat3 + .45, { w: 700, grp: 'title' });
  const toks = [['A', 0, K.b3_A], ['C', 1, K.b3_C], ['B', 3, K.b3_B], ['D', 4, K.b3_D], ['E', 7, K.b3_E]];
  const parts = []; toks.forEach((tk, i) => { if (i) parts.push({ arrow: true, t: tk[2] }); parts.push({ s: tk[0] + ' ' + tk[1], t: tk[2] }); });
  { const gap = 24, fs = 36, ms = parts.map(p => p.arrow ? { w: 52 } : inkM(p.s, FONT({ mono: true }, fs), .25)), tot = ms.reduce((a, m) => a + m.w, 0) + gap * (parts.length - 1); const vis = parts.filter(p => t >= p.t).length; let wv = 0; parts.slice(0, vis).forEach((p, i) => wv += ms[i].w + (i ? gap : 0)); let x = CX - wv / 2; const y = 1112, x00 = x;   // căn giữa theo phần đã hiện (tâm nét mực luôn 540)
    parts.forEach((p, i) => { if (p.arrow) { arrowR(x + 4, y - 13, 44, BLUE, clamp((t - p.t) / .25), 5); } else if (t >= p.t) { g.font = FONT({ mono: true }, fs); g.letterSpacing = '0.25px'; g.textAlign = 'left'; g.fillStyle = inkA(BLUE); g.fillText(p.s, x + ms[i].abl, y); } x += ms[i].w + gap; });
    if (t >= toks[0][2]) { const last = parts.filter(p => t >= p.t).length; let w2 = 0; parts.slice(0, last).forEach((p, i) => w2 += ms[i].w + (i ? gap : 0)); BOX.push({ id: 'order', text: 'order', x0: x00, x1: x00 + wv, y0: y - 32, y1: y + 8, a: 1, done: true, grp: 'order', ctr: null, u: false }); } }
  TC('path', 'A-C-B-D-E = 7', 1176, 40, K.b3_path, { mono: true, grp: 'lbl' });
  TC('src', 'Dijkstra 1959 · chạy thử Python 3.9.6', 1240, 30, K.beat3 + .3, { w: 600, grp: 'lbl' });
}
const CODE_Y0 = 408, CODE_LH = 44;
function s4(t) {
  TC('lbl_py', 'Python 3.9.6', 330, 32, K.beat4, { w: 600, grp: 'lbl' });
  const rows = []; ON.code.forEach((l, i) => { if (l.length > 41) { const c = l.indexOf('(d + w'); rows.push([l.slice(0, c).trimEnd(), i]); rows.push([' '.repeat(l.search(/\S/) + 4) + l.slice(c), i]); } else rows.push([l, i]); });
  const n = rows.length, cardY = CODE_Y0 - 36, cardH = n * CODE_LH + 22;
  rrect(180, cardY, 720, cardH, 16, BLUE); rrect(186, cardY + 6, 708, cardH - 12, 11, PAPER);
  // dòng sáng ngược màu theo lời: idx dòng code (0-based trong code[]): 7 heappop(?)... xác định theo nội dung
  const idx = s => ON.code.findIndex(l => l.includes(s));
  const hi = [[idx('heappop'), 1, K.b4_pop - .05, K.b4_noi - .05], [idx('if d > dist[u]'), 2, K.b4_noi - .05, K.b4_push - .25], [idx('heappush'), 2, K.b4_push - .25, K.b4_bo - .05], [idx('if d > dist[u]'), 2, K.b4_bo - .05, K.b4_res + .8]];
  const on = new Set(); hi.forEach(([i, span, a, b]) => { if (t >= a && t < b) { on.add(i); if (span === 2 && ON.code[i + 1].includes('continue')) on.add(i + 1); } });
  const k0 = eo((t - K.beat4) / .5);
  rows.forEach(([l, i], q) => { const y = CODE_Y0 + q * CODE_LH, hl = on.has(i); if (hl) rect(198, y - 31, 684, 40, BLUE);
    if (NOW >= K.beat4) { g.font = FONT({ mono: true }, 28); g.letterSpacing = '0px'; g.textAlign = 'left'; g.fillStyle = inkA(hl ? PAPER : BLUE); g.fillText(l, 204, y);
      const m = inkM(l, FONT({ mono: true }, 28), 0); BOX.push({ id: 'code' + q, text: l, x0: 204 - m.abl + m.abl, x1: 204 + m.abr, y0: y - m.asc, y1: y + m.desc, a: 1, done: true, grp: 'code', ctr: null, u: false }); } });
  BOX.push({ id: 'codecard', text: 'card', x0: 180, y0: cardY, x1: 900, y1: cardY + cardH, a: 1, done: true, grp: 'fig', ctr: null, u: true });
  const ry = cardY + cardH + 44;
  TC('lbl_kq', 'Kết quả', ry + 26, 32, K.b4_res - .1, { w: 600, grp: 'lbl' });
  if (t >= K.b4_res - .1) { rrect(180, ry + 52, 720, 78, 14, BLUE); rrect(186, ry + 58, 708, 66, 9, PAPER); TC('result', ON.result, ry + 105, 28, K.b4_res + .1, { mono: true, grp: 'res', d: .5 }); }
}
// ô theo thời gian (Dijkstra ở nhịp 5)
const tDij = i => { const a = K.b5_nhung + .2, b = K.b5_55; return a + (b - a) * Math.pow(i / 54, .9); };
const tAst = j => K.b6_mo + .15 + j * .46;
const GR = { x0: 260, y0: 494, cell: 56, frame: true };
function s5(t) {
  TC('h1', 'Dijkstra giả định', 330, 46, K.beat5, { w: 700, grp: 'title' }); TC('h2', 'trọng số không âm', 402, 46, K.beat5, { w: 700, grp: 'title' });
  TC('lbl_9', 'đích cách 9 bước', 456, 30, K.b5_dich, { w: 600, grp: 'lbl' });
  const cnt = ON.grid.dij_open.filter((_, i) => t >= tDij(i)).length;
  grid({ ...GR, dij: ON.grid.dij_open, tD: tDij, ast: [], tA: () => 1e9, path: { k: seg(t, K.b5_9, K.b5_9 + .7), pts: ON.grid.path0 } });
  FIG('grid', GR.x0, GR.y0, GR.x0 + 560, GR.y0 + 560);
  RUNS('count', CX, 1148, [{ s: String(cnt), size: 96, w: 700 }, { s: 'nút mở', size: 40, w: 600 }], K.beat5 + .4, { gap: 20, d: .01, grp: 'cnt' });
  TC('lbl_l', 'Lưới 10x10 giả định, không tường', 1190, 30, K.beat5 + .2, { w: 600, d: .01, grp: 'lbl' });
  TC('lbl_ph', 'số nút phụ thuộc cách phá hoà', 1242, 30, K.b5_mo55, { w: 600, d: .01, grp: 'lbl' });
  TC('src', 'Sedgewick & Wayne, mục 4.4', 1290, 30, K.b5_mo55 + .3, { w: 600, grp: 'lbl' });
}
function s6(t) {
  TX({ id: 'f', s: 'f = g + h', x: CX, y: 352, size: 64, mono: true, w: 600, t0: K.b6_them - .05, grp: 'title', d: .3 });
  TC('fdef', 'g: chi phí đã đi · h: ước lượng còn lại', 414, 30, K.b6_h + .1, { w: 600, grp: 'lbl' });
  const dij = ON.grid.dij_open, ast = ON.grid.astar_open, cntA = ast.filter((_, j) => t >= tAst(j)).length;
  const pathK = seg(t, tAst(9) + .1, tAst(9) + .7);
  grid({ ...GR, dij, tD: () => -1, ast, tA: tAst, path: { k: pathK, pts: ON.grid.path0 } });
  // chữ L Manhattan (hồng): từ một ô ví dụ tới đích — đường ngang rồi đường dọc, dùng đúng 4 hướng của lưới
  const mk = seg(t, K.b6_tren + .25, K.b6_tren + 1.3) * (t < K.b6_neu ? 1 : Math.max(0, 1 - seg(t, K.b6_neu - .1, K.b6_neu + .2)));
  if (mk > 0) { const c = GR.cell, px = i => GR.x0 + i * c + c / 2, py = j => GR.y0 + j * c + c / 2, p0 = [px(2), py(5)], p1 = [px(9), py(5)], p2 = [px(9), py(0)]; const pts = [p0, p1, p2]; const L1 = 7 * c, L2 = 5 * c, f = mk * (L1 + L2); const part = [p0]; if (f <= L1) part.push([p0[0] + f, p0[1]]); else { part.push(p1); part.push([p1[0], p1[1] - (f - L1)]); }
    line(part, 12, PINK); circle(p0[0], p0[1], 15, PAPER); circle(p0[0], p0[1], 11, PINK); }
  FIG('grid', GR.x0, GR.y0, GR.x0 + 560, GR.y0 + 560);
  if (t >= K.b6_tren && t < K.b6_neu) { TC('lbl_man', 'h = Manhattan (lưới 4 hướng)', 1126, 34, K.b6_tren, { w: 700, grp: 'lbl' }); TC('lbl_cb1', 'Đường chim bay là ví dụ h cho đường bộ;', 1186, 30, K.b6_man, { w: 600, grp: 'lbl' }); TC('lbl_cb2', 'lưới này dùng Manhattan', 1232, 30, K.b6_man, { w: 600, grp: 'lbl' }); }
  if (t >= K.b6_neu && t < K.b6_cung) { TC('opt1', 'h không đánh giá quá cao', 1150, 34, K.b6_neu, { w: 700, grp: 'lbl' }); RUNS('opt2', CX, 1214, [{ arrow: true }, { s: 'đường vẫn tối ưu', size: 34, w: 700 }], K.b6_neu + .5, { grp: 'lbl' }); }
  if (t >= K.b6_cung) { RUNS('cntA', CX, 1148, [{ s: 'A* mở', size: 40, w: 600 }, { s: String(cntA), size: 96, w: 700, col: PINK }, { s: 'nút', size: 40, w: 600 }], K.b6_cung, { gap: 20, d: .3, grp: 'cnt' });
    TC('lbl_cmp', 'Dijkstra 55 nút · cùng chi phí 9', 1200, 32, K.b6_cung + .3, { w: 600, grp: 'lbl' }); }
}
// ───────── nhịp 7: lưới có tường + S-A-G ─────────
const GW = { x0: 350, y0: 320, cell: 38 };
const tDw = i => K.beat7 + .45 + (1.5) * (i / 91), tAw = j => K.b7_82 - .45 + (1.0) * (j / 81);
function s7(t) {
  const G = ON.grid, dw = G.dij_wall_open, aw = G.astar_wall_open, pk = seg(t, K.b7_82 + .9, K.b7_82 + 1.7);
  grid({ ...GW, gap: 2, walls: G.walls, dij: dw, tD: tDw, ast: aw, tA: tAw, path: { k: pk, pts: G.path_wall } });
  FIG('grid', GW.x0, GW.y0, GW.x0 + 380, GW.y0 + 380);
  const rx = s => 890 - inkM(s, FONT({ w: 700 }, 36)).w;   // nhãn trái neo mép 190, nhãn phải neo mép 890 (đối xứng quanh 540)
  if (t >= K.b7_92 - .1) { TX({ id: 'n_d1', s: 'Dijkstra', x: 190, align: 'l', y: 520, size: 34, w: 700, t0: K.b7_92 - .1, d: .01, grp: 'num' }); TX({ id: 'n_d2', s: '92 nút', x: 190, align: 'l', y: 570, size: 36, w: 700, t0: K.b7_92, grp: 'num' }); }
  if (t >= K.b7_92 - .1) { TX({ id: 'n_a1', s: 'A*', x: rx('82 nút') + (inkM('82 nút', FONT({ w: 700 }, 36)).w - inkM('A*', FONT({ w: 700 }, 34)).w), align: 'l', y: 520, size: 34, w: 700, t0: K.b7_92 - .1, d: .01, grp: 'num', col: PINK }); }
  if (t >= K.b7_82 - .1) { TX({ id: 'n_a2', s: '82 nút', x: rx('82 nút'), align: 'l', y: 570, size: 36, w: 700, t0: K.b7_82, grp: 'num', col: PINK }); }
  TC('lbl_c', 'cùng chi phí 25', 764, 32, K.b7_82 + .9, { w: 600, grp: 'lbl' });
  TC('lbl_w', 'Lưới có tường 8 ô (giả định)', 810, 32, K.beat7 + .3, { w: 600, grp: 'lbl' });
  TC('lbl_n1', 'Có tường: lợi giảm (92 so với 82);', 872, 30, K.b7_con, { w: 600, grp: 'lbl' }); TC('lbl_n2', 'số nút phụ thuộc lưới và cách phá hoà', 924, 30, K.b7_con, { w: 600, grp: 'lbl' });
  // đồ thị S-A-G giả định (h(A) = 100 đánh giá quá cao)
  if (t >= K.b7_con2) {
    const S = [270, 1160], A = [540, 1078], Gn = [810, 1160], r = 34; const nd = { S, A, G: Gn }, es = [['S', 'A', 1], ['A', 'G', 1], ['S', 'G', 10]];
    const wrongK = seg(t, K.b7_tra, K.b7_tra + .7), bestK = seg(t, K.b7_2, K.b7_2 + .7);
    if (bestK > 0) { g.save(); g.lineCap = 'round'; g.lineJoin = 'round'; g.lineWidth = 28; g.strokeStyle = inkA(YEL); const pts = [S, A, Gn], L = [Math.hypot(A[0] - S[0], A[1] - S[1]), Math.hypot(Gn[0] - A[0], Gn[1] - A[1])]; let rem = (L[0] + L[1]) * eo(bestK); g.beginPath(); g.moveTo(...S); for (let i = 1; i < 3 && rem > 0; i++) { const f = Math.min(1, rem / L[i - 1]); g.lineTo(pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * f, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * f); rem -= L[i - 1]; } g.stroke(); g.restore(); }
    es.forEach(([a, b, w]) => { const isWrong = a === 'S' && b === 'G'; line([nd[a], nd[b]], 6, BLUE); if (isWrong && wrongK > 0) { const e = [lerp(S[0], Gn[0], eo(wrongK)), S[1]]; line([S, e], 14, PINK); line([S, e], 6, BLUE); } });
    es.forEach(([a, b, w]) => { const mx = (nd[a][0] + nd[b][0]) / 2, my = (nd[a][1] + nd[b][1]) / 2, str = String(w), m = inkM(str, FONT({ mono: true }, 30), .25), pw = Math.max(m.w + 28, 46), ph = 50; rrect(mx - pw / 2 - 4, my - ph / 2 - 4, pw + 8, ph + 8, 29, BLUE); rrect(mx - pw / 2, my - ph / 2, pw, ph, 25, PAPER); g.font = FONT({ mono: true }, 30); g.letterSpacing = '0.25px'; g.textAlign = 'left'; g.fillStyle = inkA(BLUE); g.fillText(str, mx - m.w / 2 + m.abl, my + m.asc / 2); });
    for (const k in nd) { const [x, y] = nd[k]; circle(x, y, r + 5, PAPER); circle(x, y, r, BLUE); circle(x, y, r - 7, PAPER); const m = inkM(k, FONT({ w: 700 }, 36)); g.font = FONT({ w: 700 }, 36); g.letterSpacing = '0px'; g.textAlign = 'left'; g.fillStyle = inkA(BLUE); g.fillText(k, x - m.w / 2 + m.abl, y + m.asc / 2); }
    FIG('sag', S[0] - r, A[1] - r, Gn[0] + r, Gn[1] + r);
    TC('lbl_hA', 'h(A) = 100 quá cao', 1010, 32, K.b7_con2 + .15, { w: 700, mono: false, grp: 'lbl' });
    if (t >= K.b7_tra) RUNS('res', CX, 1250, [{ s: 'A* trả', size: 34, w: 600 }, { s: '10', size: 40, w: 700, col: PINK }, { s: '· tối ưu là', size: 34, w: 600 }, { s: '2', size: 40, w: 700 }], K.b7_tra, { gap: 14, grp: 'lbl' });
  }
}
// ───────── nhịp 8: hai engine mã nguồn mở ─────────
function s8(t) {
  const cards = [[K.b8_osrm - .15, 'OSRM', ['có pipeline', 'Contraction Hierarchies', 'và Multi-Level Dijkstra'], 330, 410], [K.b8_val - .15, 'Valhalla', ['dựa trên A*', '(gồm A* hai chiều)'], 780, 290]];
  cards.forEach(([ta, title, ls, y, h], i) => { if (t < ta) return; const k = ei(clamp((t - ta) / .22)) , dy = (1 - k) * -120 + (t > ta + .22 ? Math.exp(-(t - ta - .22) * 14) * Math.cos((t - ta - .22) * 40) * 6 : 0); MOV = MOV || k < 1;
    rrect(180, y + dy, 720, h, 18, BLUE); rrect(188, y + 8 + dy, 704, h - 16, 12, PAPER);
    TX({ id: 'card' + i + 't', s: title, x: CX, y: y + 92 + dy, size: 66, w: 700, t0: ta, d: .01, grp: 'card', noreg: k < 1 });
    ls.forEach((l, q) => TX({ id: 'card' + i + 'l' + q, s: l, x: CX, y: y + 170 + q * 56 + dy, size: 36, w: 600, t0: ta, d: .01, grp: 'card', noreg: k < 1 })); });
  TC('lbl_oss1', 'Chỉ nói về hai engine mã nguồn mở,', 1160, 30, K.b8_osrm + .3, { w: 600, grp: 'lbl' }); TC('lbl_oss2', 'không nói về ứng dụng thương mại', 1206, 30, K.b8_osrm + .3, { w: 600, grp: 'lbl' });
}
// ───────── nhịp 9: tóm tắt ba dòng ─────────
function s9(t) {
  const rows = [[K.beat9, ['Đồ thị có trọng số'], 480, BLUE], [K.b9_dij - .05, ['Dijkstra:', 'chi phí tăng dần'], 700, BLUE], [K.b9_a - .05, ['A*: thêm ước lượng h'], 940, PINK]];
  rows.forEach(([ta, ls, y, col], i) => { if (t < ta) return; ls.forEach((l, q) => TC('sum' + i + '_' + q, l, y + q * 82, 56, ta, { w: 700, grp: 'sum' })); const k = eo((t - ta) / .4); const uy = y + (ls.length - 1) * 82 + 34; const lift = i === 2 ? 1 - ss(seg(t, K.beat10 - .75, K.beat10 - .05)) : 1; if (lift > 0) rect(CX - 160 * k, uy, 320 * k * lift + (1 - lift) * 0, 14, col); });
  TC('lbl_sum', 'Ví dụ giả định, đơn giản hoá cho dễ hiểu', 1180, 30, K.beat9 + .5, { w: 600, grp: 'lbl' });
}
function s10(t) {
  TC('o1', 'Follow kênh và ấn thích', 800, 56, K.beat10, { w: 700, grp: 'outro' }); TC('o2', 'để không bỏ lỡ video mới!', 870, 56, K.beat10 + .3, { w: 700, grp: 'outro' });
  rect(CX - 160, 930, 320, 14, BLUE);
  TC('tts', 'Giọng đọc tạo bằng TTS (AI)', 1010, 32, K.beat10 + .6, { w: 600, grp: 'lbl' });
}

// ───────── thông số in: tấm, quét tấm, lệch tấm (cố định theo cảnh, giật tại nhịp) ─────────
const KICKS = () => [[K.beat2, 7], [K.beat3, 6], [K.beat4, 6], [K.beat5, 8], [K.beat6, 16], [K.beat7, 12], [K.beat8, 8], [K.beat9, 7], [K.beat10, 7], [K.b1_via, 4], [K.b3_E + .3, 6], [K.b5_55, 9], [K.b6_cung, 9]];
function printOpts(t, sc) {
  const sh = sc + 1, base = [[0, 0], [3, -2], [-3, 2.5]];
  const off = base.map((b, i) => [i ? b[0] + (hash(sh * 3 + i) - .5) * 3 : 0, i ? b[1] + (hash(sh * 7 + i + 50) - .5) * 3 : 0]);
  for (const [tk, amp] of KICKS()) { const x = t - tk; if (x < 0 || x > .5) continue; const e = Math.exp(-x * 11) * Math.cos(x * 34); for (let i = 0; i < 3; i++) { const a = hash(tk * 13 + i * 5) * 6.283; off[i][0] += Math.cos(a) * amp * e * (i ? 1 : .0); off[i][1] += Math.sin(a) * amp * e * (i ? 1 : .0); } }
  // trước nhịp 7 (lặng thật 48,92–49,36): ba tấm trôi ra rồi vào chỗ ("snap") tại bước ngoặt; xanh đứng yên để giữ tâm chữ
  if (t >= K.sil3_a - .3 && t < K.sil3_b + .6) { const d = t < K.sil3_b ? ss(seg(t, K.sil3_a - .3, K.sil3_b)) : Math.exp(-(t - K.sil3_b) * 16) * Math.cos((t - K.sil3_b) * 40); const dv = [[0, 0], [18, -10], [-16, 12]]; for (let i = 1; i < 3; i++) { off[i][0] += dv[i][0] * d; off[i][1] += dv[i][1] * d; } }
  const pinkOn = t >= K.beat6 - .02, swp = x => lerp(-60, W + 200, eio(x));
  let sweepPink = 1e5; if (t < K.beat6 + .6) sweepPink = swp(seg(t, K.beat6 - .02, K.beat6 + .55)); else if (t >= K.beat10 - .75 && t < K.beat10 - .05) sweepPink = lerp(W + 200, -60, eio(seg(t, K.beat10 - .75, K.beat10 - .05))); else if (t >= K.beat10 - .05) sweepPink = -100;
  const boil = Math.floor(t * 12) / 12;
  return { seed: boil * 7.31, sheet: sh, off, gate: [1, 1, pinkOn ? 1 : 0], sweep: [1e5, 1e5, sweepPink], period: 7, boil: .35, grain: 1 };
}
// ───────── khung ─────────
export function frame(t) {
  NOW = t; BOX = []; MOV = false; clear([0, 0, 0]); g.setTransform(1, 0, 0, 1, 0, 0);
  const sc = sceneOf(t); g.save();
  // đẩy vào ×1,1 nhẹ trong cảnh 3 (máy)
  [s1, s2, s3, s4, s5, s6, s7, s8, s9, s10][sc](t);
  g.restore(); subtitles(t);
  const L = SC(); const st = L[sc][1]; if (t - st < .12 && sc > 0) MOV = true;
  return printOpts(t, sc);
}
// ───────── khởi tạo: dữ liệu + sự kiện âm thanh ─────────
export async function init() {
  TL = await (await fetch('timeline.json')).json(); K = TL.K; ON = await (await fetch('onscreen.json')).json();
  if (JSON.stringify(ON.edges) !== JSON.stringify(EDGES)) throw new Error('đồ thị khác research/code');
  // âm thanh
  ev(.02, 'chunk', { v: .6 }); ev(K.b1_direct, 'tick', { p: 62 }); ev(K.b1_via, 'plink', { p: 69 }); ev(K.b1_C, 'plink', { p: 74 });
  [['A', K.b3_A], ['C', K.b3_C], ['B', K.b3_B], ['D', K.b3_D], ['E', K.b3_E]].forEach(([n, tt], i) => ev(tt, 'plink', { p: [62, 66, 69, 74, 78][i] }));
  ev(K.beat3 + .5, 'whoosh', { v: .5 }); ev(K.b2_node, 'tick', { p: 62 }); ev(K.b2_edge, 'tick', { p: 66 }); ev(K.b2_w, 'tick', { p: 69 }); ev(K.b2_cost, 'plink', { p: 74 });
  [K.b4_pop, K.b4_noi, K.b4_push, K.b4_bo].forEach((tt, i) => ev(tt - .05, 'type', {})); ev(K.b4_res, 'glock', { p: 86 });
  ON.grid.dij_open.forEach((_, i) => ev(tDij(i), 'tick', { p: 50 + (i % 5) * 2, v: .5 + .5 * (i / 54) })); ev(K.b5_55, 'glock', { p: 91 }); ev(K.b5_9, 'plink', { p: 74 });
  ev(K.beat6 - .1, 'feed', {}); ev(K.beat6, 'chunk', { v: 1 }); ON.grid.astar_open.forEach((_, j) => ev(tAst(j), 'plink', { p: 62 + j })); ev(K.b6_cung, 'glock', { p: 95 }); ev(K.b6_tren + .25, 'whoosh', { v: .4 });
  ev(K.beat7, 'feed', { v: .6 }); ev(K.b7_92, 'tick', { p: 57 }); ev(K.b7_82, 'plink', { p: 76 }); ev(K.b7_tra, 'land', { v: 1.2 }); ev(K.b7_2, 'glock', { p: 88 });
  ev(K.b8_osrm - .15 + .22, 'land', { v: 1 }); ev(K.b8_val - .15 + .22, 'land', { v: 1 }); ev(K.beat9, 'tick', { p: 62 }); ev(K.b9_dij - .05, 'tick', { p: 66 }); ev(K.b9_a - .05, 'tick', { p: 69 });
  ev(K.beat10 - .75, 'feed', { v: .7 }); ev(K.beat10, 'chunk', { v: .5 });
}
