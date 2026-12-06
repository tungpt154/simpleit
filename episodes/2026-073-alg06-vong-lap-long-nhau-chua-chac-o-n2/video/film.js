// film.js — ALG-06 "Vì sao vòng lặp lồng nhau chưa chắc là O(n²)?" · Lemo-Opuscar style `pen-plotter` · 1080×1920 · 24 fps
// render(t) thuần theo t. Mọi mốc từ timeline.json (K), mọi chuỗi số/code từ onscreen.json (ON, do code tính + assert).
// Cấu trúc: máy vẽ cố định theo khung (ray, dầm, xe, giá bút) + tờ giấy cuộn trượt dưới dầm (mỗi nhịp một "tờ" cao 1920, cấp giấy 0,48 s ở khoảng nghỉ lời).
// Tờ in sẵn khung, code, nhãn (một lượt vẽ trước đã cắt); phần LẬP LUẬN (gạch chân, chấm đếm, số, công thức, mũi tên) do bút vẽ trực tiếp theo động học (hành động = đa tuyến, thời gian máy,
// "jump-cut time-lapse": trong mỗi đoạn bút chạy tốc độ thật ≤ ×1,5, giữa các đoạn thời gian máy nhảy tới).
import { W, H, clamp, lerp, seg, eio, eo, UI, MONO, P, PENS } from './engine.js';

let TL, K, ON, g, REC = [], RECON = true, ZK = { z: 1 }, OY = 0, LAYOUT = null, ACTS = null, CUE_T = 0;
const k = n => { const v = K[n]; if (v === undefined) throw new Error('thiếu mốc ' + n); return v; };
const BLK = P.black, GRY = '#45433f', IND = P.indigo, RED = P.red, PIV = 760, SH = 1920;
export const dur = () => TL.dur;
export function setData(tl, on, ctx) { TL = tl; K = tl.K; ON = on; g = ctx; build(); }

// ───────── cấp giấy (hop), nâng tờ (lift), zoom nhẹ ─────────
const HOPS = [1, 2, 3, 4, 5, 6, 7, 8];
const hopU = (q, t) => eio(seg(t, k('H' + q + '_0'), k('H' + q + '_1')));
const scrollAt = t => HOPS.reduce((s, q) => s + SH * hopU(q, t), 0);
const liftU = t => eio(seg(t, k('lift0'), k('lift1')));
function zoomAt(t) {   // trôi chậm 1,000 → 1,015 trong mỗi tờ 2–8 (giữ trục x=540), về 1,000 khi cấp giấy
  let z = 0;
  for (let q = 1; q <= 7; q++) { const a = k('H' + q + '_1'), b = k('H' + (q + 1) + '_0'); z += .015 * (seg(t, a, b) - 0) * (t < k('H' + (q + 1) + '_0') ? 1 : 0); }
  const q8a = k('H8_1'); if (t >= q8a) z = .015 * seg(t, q8a, k('lift0'));
  for (let q = 1; q <= 8; q++) { const h = k('H' + q + '_0'); if (t >= h && t < k('H' + q + '_1')) z = .015 * (1 - eio(seg(t, h, k('H' + q + '_1')))); }
  if (t >= k('lift0')) z = 0;
  return 1 + z;
}
export function moving(t) { for (let q = 1; q <= 8; q++) if (t > k('H' + q + '_0') - .02 && t < k('H' + q + '_1') + .02) return true; return t > k('lift0') - .02 && t < k('lift1') + .02; }
const panelOY = (p, t) => p === 9 ? 0 : p === 8 ? SH * 8 - scrollAt(t) - liftU(t) * (SH + 120) : SH * p - scrollAt(t);

// ───────── hệ toạ độ, ghi chữ để kiểm bố cục ─────────
const zx = x => 540 + (x - 540) * ZK.z, zy = y => PIV + (y - PIV) * ZK.z;
function rec(o) { if (RECON) REC.push(o); }
const FOOT = { ls: f => f.includes('Mono') ? '0.05px' : '0px' };
function mw(s, font) { g.font = font; g.letterSpacing = FOOT.ls(font); const m = g.measureText(s); g.letterSpacing = '0px'; return { w: m.width, l: -m.actualBoundingBoxLeft, r: m.actualBoundingBoxRight, asc: m.actualBoundingBoxAscent, desc: m.actualBoundingBoxDescent }; }
const tw = (s, font) => mw(s, font).w;
// vẽ chữ (trái-căn tại x, giữa dòng y); id → ghi hộp nét mực
function txt(s, x, y, font, col, o = {}) {
  if (!s) return; const al = o.a === undefined ? 1 : o.a; if (al <= .001) return;
  g.font = font; g.textAlign = 'left'; g.textBaseline = 'middle'; g.letterSpacing = FOOT.ls(font); g.globalAlpha = al; g.fillStyle = col;
  if (o.clip) { g.save(); g.beginPath(); g.rect(o.clip[0], y - 80 + OY, o.clip[1] - o.clip[0], 160); g.clip(); }
  g.fillText(s, x, y + 1 + OY); if (o.clip) g.restore(); g.globalAlpha = 1;
  if (o.id && RECON) { const m = g.measureText(s); rec({ id: o.id, grp: o.grp || 'txt', text: s, x0: zx(x - m.actualBoundingBoxLeft), x1: zx(x + m.actualBoundingBoxRight), y0: zy(y + 1 + OY - m.actualBoundingBoxAscent), y1: zy(y + 1 + OY + m.actualBoundingBoxDescent), a: al, ctr: o.ctr }); }
  g.letterSpacing = '0px';
}
// chữ căn giữa theo NÉT MỰC tại cx
function place(s, font, cx = 540) { const m = mw(s, font); return { x: cx - (m.l + m.r) / 2, l: m.l, r: m.r }; }
const tc = (s, y, font, col, id, o = {}) => { const p = place(s, font, o.cx || 540); txt(s, p.x, y, font, col, { id, ctr: o.cx || 540, ...o }); };
const line = (pts, col, lw, al = 1, cap = 'round') => { g.globalAlpha = al; g.strokeStyle = col; g.lineWidth = lw; g.lineCap = cap; g.lineJoin = 'round'; g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1] + OY) : g.moveTo(p[0], p[1] + OY)); g.stroke(); g.globalAlpha = 1; };
const box = (x0, y0, x1, y1, col = BLK, lw = 2.4, al = 1) => line([[x0, y0], [x1, y0], [x1, y1], [x0, y1], [x0, y0]], col, lw, al, 'square');
function frameRec(id, x0, y0, x1, y1) { rec({ id, grp: 'frame', text: '', x0: zx(x0), x1: zx(x1), y0: zy(y0 + OY), y1: zy(y1 + OY), a: 1, ctr: 540 }); }

// ───────── nội dung chữ (nhãn của storyboard; số lấy từ ON) ─────────
const FT = `500 30px ${UI}`, FTB = `700 32px ${UI}`, FN = `800 32px ${UI}`, FC = `400 34px ${MONO}`;
const L = {
  title: ['Vì sao vòng lặp lồng nhau', 'chưa chắc là O(n²)?'],
  foot: ['n = 1000 · số lần chạy (ops),', 'không phải giây · code ví dụ, đã chạy'],
  leg1: 'code ví dụ giả định, đã chạy bằng Python 3', leg2: 'đếm số lần, không đo giây', vach: 'mỗi vạch = 1 lần chạy',
  hero: ['1 phép toán = 1 lần chạy', 'ops += 1'],
  mapA: 'n = 10 · mỗi chấm = 1 lần chạy ops += 1', mapT: ['số lần vòng trong chạy: 0, 1, 2, …, n−1', '(dài dần) · mỗi chấm = 1 lần chạy'],
  noteR: ['j quay về 0 mỗi vòng', '→ n(n+1)/2, bậc n²'],
  chip: 'gấp đôi n → số lần', chip2: 'vòng trong chạy tổng cộng n lần', chip6: 'bỏ hằng số 1/2 →', chip6v: 'vẫn O(n²)',
  frag6: 'biến thể: vòng trong', form6: '0 + 1 + … + (n−1) = n(n−1)/2', formA: 'n × n = n²',
  steps: ['1. viết số lần vòng trong chạy cho từng i', '2. cộng lại', '3. bỏ hằng số và số hạng nhỏ'],
  tip: 'Mẹo kiểm: gấp đôi n', x4: '≈×4 → gợi ý n²', x2: '≈×2 → gợi ý n', xl: 'n log n cũng ≈×2,2', heur: ['mẹo kiểm nhanh (heuristic),', 'không phải chứng minh'],
  hero9: ['Đừng đếm số vòng lặp.', 'Hãy cộng số lần chạy.'], sub9: ['(n = 1000, số lần chạy)'],
  outro: ['Follow kênh và ấn thích', 'để không bỏ lỡ video mới!'], tts: 'Giọng đọc tạo bằng TTS (AI)',
};

// ───────── khối code ─────────
const PITCH = 40;
function mkCode(lines, T, label, id) {
  g.font = FC; g.letterSpacing = '0.05px'; const adv = g.measureText('M').width; let Lh = 1e9, Rh = -1e9;
  for (const s of lines) { const m = g.measureText(s); if (s.trim()) { Lh = Math.min(Lh, -m.actualBoundingBoxLeft); Rh = Math.max(Rh, m.actualBoundingBoxRight); } } g.letterSpacing = '0px';
  const x0 = 540 - (Lh + Rh) / 2, hullL = x0 + Lh, hullR = x0 + Rh;
  return { lines, T, label, id, adv, x0, fx0: hullL - 24, fx1: hullR + 24, fy0: T, fy1: T + lines.length * PITCH + 28, cy: i => T + 14 + 20 + i * PITCH };
}
function drawCode(cb, dim) {
  if (cb.label) tc(cb.label, cb.T - 24, `600 30px ${UI}`, GRY, cb.id + '_lab');
  box(cb.fx0, cb.fy0, cb.fx1, cb.fy1, BLK, 2.4); frameRec(cb.id + '_fr', cb.fx0, cb.fy0, cb.fx1, cb.fy1);
  cb.lines.forEach((s, i) => txt(s, cb.x0, cb.cy(i), FC, BLK, { id: cb.id + '_l' + i, grp: 'code' }));
}
const ind = s => s.length - s.trimStart().length;
function ulOf(cb, i, c0, c1) { const s = cb.lines[i], a = c0 === undefined ? ind(s) : c0, b = c1 === undefined ? s.length : c1; return [[cb.x0 + a * cb.adv, cb.cy(i) + 18], [cb.x0 + b * cb.adv, cb.cy(i) + 18]]; }
function ellOf(cb, i, c0, c1, pad = 18) {
  const cx = cb.x0 + (c0 + c1) / 2 * cb.adv, cy = cb.cy(i) - 1, a = (c1 - c0) / 2 * cb.adv + pad, b = 21, pts = [];
  for (let q = 0; q <= 44; q++) { const th = Math.PI + q / 40 * 2 * Math.PI; pts.push([cx + a * Math.cos(th), cy + b * Math.sin(th)]); } return pts;
}

// ───────── lưới "bản đồ lần chạy": ô (i, j), 10×10 ─────────
const CELL = 32, GX0 = 380, GY0 = 784, NG = 10;
const cellXY = (i, j) => [GX0 + (j + .5) * CELL, GY0 + (i + .5) * CELL];
function drawGrid() {
  for (let q = 0; q <= NG; q++) { line([[GX0 + q * CELL, GY0], [GX0 + q * CELL, GY0 + NG * CELL]], P.grey, 1.2, .5); line([[GX0, GY0 + q * CELL], [GX0 + NG * CELL, GY0 + q * CELL]], P.grey, 1.2, .5); }
  box(GX0, GY0, GX0 + NG * CELL, GY0 + NG * CELL, BLK, 2.2); frameRec('grid_fr', GX0, GY0, GX0 + NG * CELL, GY0 + NG * CELL);
  tc('j →', 758, `600 30px ${UI}`, GRY, 'ax_j', { cx: GX0 + NG * CELL / 2 }); const p = place('i ↓', `600 30px ${UI}`, 0); txt('i ↓', GX0 - 20 - (p.r + p.l), GY0 + NG * CELL / 2, `600 30px ${UI}`, GRY, { id: 'ax_i' });
}
function drawDotRow(cells, col, al = 1, r = 7.5) { g.globalAlpha = al; g.fillStyle = col; for (const [i, j] of cells) { const [x, y] = cellXY(i, j); g.beginPath(); g.arc(x, y + OY, r, 0, 7); g.fill(); } g.globalAlpha = 1; }

// ───────── bảng số và chip (nhãn in sẵn + số do bút viết) ─────────
const ROWY = [1132, 1170, 1208], NL = ['n = 10 →', 'n = 100 →', 'n = 1000 →'];
function tableLayout(nums) { const wl = tw(NL[2], FTB), wn = Math.max(...nums.map(s => tw(s, FN))), gap = 14, x0 = 540 - (wl + gap + wn) / 2; return { x0, xn: x0 + wl + gap, nums }; }
function drawTable(tb, id) { NL.forEach((s, r) => txt(s, tb.x0, ROWY[r], FTB, GRY, { id: id + '_n' + r })); }
function chipLayout(stem, suf, y) { const f1 = FTB, f2 = FN, w1 = tw(stem, f1), w2 = tw(suf, f2), gap = 14, x0 = 540 - (w1 + gap + w2) / 2; return { x0, xs: x0 + w1 + gap, y, stem, suf, f1, f2 }; }
const drawChip = (c, id) => txt(c.stem, c.x0, c.y, c.f1, GRY, { id });

// ───────── bố cục (đo một lần sau khi font nạp) ─────────
function hookHdr(label, num, y) {
  const f1 = `600 32px ${UI}`, f2 = `800 40px ${UI}`, w1 = tw(label, f1), w2 = tw(num, f2), w3 = tw('lần', f1), gap = 14, x0 = 540 - (w1 + w2 + w3 + 2 * gap) / 2;
  return { y, label, num, xl: x0, xn: x0 + w1 + gap, xt: x0 + w1 + w2 + 2 * gap, f1, f2 };
}
function build() {
  const C = ON.code, Lo = {};
  Lo.hookA = mkCode(C.A, 440, null, 'hA'); Lo.hookB = mkCode(C.B, 778, null, 'hB');
  Lo.hhA = hookHdr('đoạn A:', ON.tab.A[2], 410); Lo.hhB = hookHdr('đoạn B:', ON.tab.B[2], 748);
  Lo.A = mkCode(C.A, 330, 'đoạn A', 'cA'); Lo.B = mkCode(C.B, 304, 'đoạn B', 'cB'); Lo.R = mkCode(C.R, 304, 'đoạn B, j = 0 đặt trong vòng ngoài', 'cR');
  Lo.T = mkCode(['for j in range(i):'], 330, L.frag6, 'cT'); Lo.C = mkCode(['for j in range(3):'], 330, null, 'cC');
  Lo.tabA = tableLayout(ON.tab.A); Lo.tabB = tableLayout(ON.tab.B); Lo.tabR = tableLayout(ON.tab.R); Lo.tabT = tableLayout(ON.tab.T); Lo.tabC = tableLayout(ON.tab.C);
  Lo.chip4 = chipLayout(L.chip, ON.x4, 1248); Lo.chip2 = chipLayout(L.chip, ON.x2, 1246); Lo.chip6 = chipLayout(L.chip6, L.chip6v, 546);
  LAYOUT = Lo; ACTS = null; buildActs();
}
const PEN_STALL = [390, 490, 590, 690], STALL_Y = 58, HOME = [540, 110];

// ───────── hành động của bút (đa tuyến → thời gian máy) ─────────
const VDN = 700, VT = 240, VUP = 1750, DOTT = .13, RMAX = 1.5;   // px/s (7 px/mm: bút xuống 100 mm/s, chữ 240 px/s theo đường nền, bút lên 250 mm/s)
const tI = (s, font, x, y, o = {}) => { const m = mw(s, font); return { k: 'text', s, font, x, y, x0: x + m.l, x1: x + m.r, ...o }; };
const tC = (s, font, y, cx = 540, o = {}) => { const p = place(s, font, cx); return tI(s, font, p.x, y, o); };
const ln = (pts, lw = 3) => ({ k: 'line', pts, lw });
const dotsOf = key => ON.cells[key].map(([i, j]) => { const [x, y] = cellXY(i, j); return { k: 'dot', x, y }; });
function ellipse(cx, cy, a, b) { const pts = []; for (let q = 0; q <= 44; q++) { const th = Math.PI + q / 40 * 2 * Math.PI; pts.push([cx + a * Math.cos(th), cy + b * Math.sin(th)]); } return pts; }
function compile(a) {
  const S = []; let cum = 0, cur = null, start = null;
  const up = to => { if (cur) { const d = Math.hypot(to[0] - cur[0], to[1] - cur[1]); if (d > 1.5) { const dt = Math.max(.04, d / VUP); S.push({ k: 'up', a: cur, b: to, t0: cum, dt }); cum += dt; } } else start = to; cur = to; };
  for (const it of a.items) {
    if (it.k === 'line') { up(it.pts[0]); const lens = [0]; for (let i = 1; i < it.pts.length; i++) lens.push(lens[i - 1] + Math.hypot(it.pts[i][0] - it.pts[i - 1][0], it.pts[i][1] - it.pts[i - 1][1])); const Lr = lens[lens.length - 1], dt = Lr / VDN + .1; S.push({ k: 'line', it, lens, L: Lr, t0: cum, dt }); cum += dt; cur = it.pts[it.pts.length - 1]; }
    else if (it.k === 'dot') { up([it.x, it.y]); S.push({ k: 'dot', it, t0: cum, dt: DOTT }); cum += DOTT; }
    else { up([it.x0, it.y]); const dt = (it.x1 - it.x0) / VT + .1; S.push({ k: 'text', it, t0: cum, dt }); cum += dt; cur = [it.x1, it.y]; }
  }
  a.S = S; a.T = cum; a.start = start; a.end = cur;
  const Wd = a.t1 - a.t0, f = cum / Wd;
  if (f <= RMAX) { a.n = 1; a.r = Math.max(.75, f); a.d = Wd; a.skip = 0; }
  else { a.n = clamp(Math.ceil(Wd / .45), 2, 8); a.r = RMAX; a.d = Wd / a.n; a.skip = (cum - RMAX * Wd) / (a.n - 1); }
  a.f = f;
}
function mAt(a, t) {
  if (t <= a.t0) return 0; if (t >= a.t1) return a.T;
  const i = Math.min(a.n - 1, Math.floor((t - a.t0) / a.d)); return Math.min(a.T, i * (a.r * a.d + a.skip) + a.r * (t - a.t0 - i * a.d));
}
function tOfM(a, M) { for (let i = 0; i < a.n; i++) { const m0 = i * (a.r * a.d + a.skip), m1 = m0 + a.r * a.d; if (M >= m0 - 1e-9 && M <= m1 + 1e-9) return a.t0 + i * a.d + (M - m0) / a.r; } return null; }
function segAt(a, M) { let s = a.S[0]; for (const q of a.S) { if (q.t0 <= M) s = q; else break; } return s; }
function posAt(a, M) {   // [x, y, down]
  const s = segAt(a, M), u = clamp((M - s.t0) / s.dt, 0, 1);
  if (s.k === 'up') { const e = eio(u); return [lerp(s.a[0], s.b[0], e), lerp(s.a[1], s.b[1], e), 0]; }
  if (s.k === 'dot') return [s.it.x, s.it.y, 1];
  const f = clamp((M - s.t0) / (s.dt - .1), 0, 1);
  if (s.k === 'text') return [lerp(s.it.x0, s.it.x1, f), s.it.y + 1.4 * Math.sin(f * 90), M - s.t0 < s.dt - .02 ? 1 : 0];
  const target = f * s.L; let i = 1; while (i < s.lens.length - 1 && s.lens[i] < target) i++;
  const p = s.it.pts, a0 = p[i - 1], b0 = p[i], w = (target - s.lens[i - 1]) / Math.max(1e-6, s.lens[i] - s.lens[i - 1]);
  return [lerp(a0[0], b0[0], w), lerp(a0[1], b0[1], w), M - s.t0 < s.dt - .02 ? 1 : 0];
}

function buildActs() {
  const Lo = LAYOUT, A = [], add = (p, pen, a, b, items, o = {}) => A.push({ p, pen, t0: k(a), t1: k(b), items, ...o });
  const rowNums = (tb, key, col) => ON.tab[key].map((s, r) => tI(s, FN, tb.xn, ROWY[r]));
  // tờ 0: nét viết lại hai số hook (lần vẽ thứ hai: đậm lên)
  add(0, 2, 'r1_0', 'r1_1', [tI(Lo.hhA.num, Lo.hhA.f2, Lo.hhA.xn, Lo.hhA.y, { norec: 1 })]);
  add(0, 2, 'r2_0', 'r2_1', [tI(Lo.hhB.num, Lo.hhB.f2, Lo.hhB.xn, Lo.hhB.y, { norec: 1 })]);
  // tờ 1: định nghĩa phép toán
  const sa = place('ops += 1', FC, 360), sb = place('ops += 1', FC, 720), wsx = mw('ops += 1', FC);
  add(1, 2, 'hero_0', 'hero_1', [tC(L.hero[0], `800 46px ${UI}`, 430, 540), tC(L.hero[1], `800 46px ${MONO}`, 500, 540)]);
  add(1, 2, 'circ_0', 'circ_1', [ln(ellipse(360, 634, (wsx.r - wsx.l) / 2 + 20, 24), 3), ln(ellipse(720, 634, (wsx.r - wsx.l) / 2 + 20, 24), 3)]);
  add(1, 2, 'tally_0', 'tally_1', [486, 522, 558, 594].map(x => ln([[x, 772], [x, 852]], 3.4)).concat([ln([[462, 836], [618, 788]], 3.4)]));
  // tờ 2: đoạn A
  add(2, 2, 'ui_0', 'ui_1', [ln(ulOf(Lo.A, 2), 3)]); add(2, 2, 'uj_0', 'uj_1', [ln(ulOf(Lo.A, 3), 3)]);
  add(2, 2, 'dots3_0', 'dots3_1', dotsOf('A'));
  add(2, 2, 'form3_0', 'form3_1', [tC(L.formA, `800 40px ${UI}`, 640)]);
  add(2, 2, 'num3_0', 'num3_1', rowNums(Lo.tabA, 'A')); add(2, 2, 'x4_0', 'x4_1', [tI(ON.x4, FN, Lo.chip4.xs, Lo.chip4.y)]);
  // tờ 3: đoạn B
  add(3, 2, 'ui4_0', 'ui4_1', [ln(ulOf(Lo.B, 3), 3)]); add(3, 2, 'j0_0', 'j0_1', [ln(ulOf(Lo.B, 2), 3)]); add(3, 2, 'jp_0', 'jp_1', [ln(ulOf(Lo.B, 5), 3)]);
  add(3, 2, 'dots4_0', 'dots4_1', dotsOf('B')); add(3, 2, 'num4_0', 'num4_1', rowNums(Lo.tabB, 'B')); add(3, 2, 'x2_0', 'x2_1', [tI(ON.x2, FN, Lo.chip2.xs, Lo.chip2.y)]);
  // tờ 4: b_reset (bút đỏ: chỉ một lần trong cả phim)
  const R = Lo.R, rl = R.lines[3];
  add(4, 3, 'circ5_0', 'circ5_1', [ln(ellipse(R.x0 + (ind(rl) + rl.length) / 2 * R.adv, R.cy(3) - 1, (rl.length - ind(rl)) / 2 * R.adv + 20, 24), 3.4)]);
  const ax = R.fx0 - 22, ay6 = R.cy(6) + 4, ay3 = R.cy(3);
  add(4, 3, 'arrow5_0', 'arrow5_1', [ln([[R.fx0 + 2, ay6], [ax, ay6], [ax, ay3], [R.fx0 + 6, ay3]], 3.4), ln([[R.fx0 + 20, ay3 - 11], [R.fx0 + 5, ay3], [R.fx0 + 20, ay3 + 11]], 3.4)]);
  add(4, 3, 'dots5_0', 'dots5_1', dotsOf('R')); add(4, 3, 'num5_0', 'num5_1', rowNums(Lo.tabR, 'R'));
  // tờ 5: range(i)
  add(5, 2, 'ul6_0', 'ul6_1', [ln(ulOf(Lo.T, 0, 9, 17), 3)]); add(5, 2, 'dots6_0', 'dots6_1', dotsOf('T'));
  add(5, 2, 'form6_0', 'form6_1', [tC(L.form6, `800 34px ${UI}`, 470)]); add(5, 2, 'num6_0', 'num6_1', rowNums(Lo.tabT, 'T'));
  add(5, 2, 'chip6_0', 'chip6_1', [tI(L.chip6v, FN, Lo.chip6.xs, Lo.chip6.y)]);
  // tờ 6: range(3)
  add(6, 2, 'dots7_0', 'dots7_1', dotsOf('C')); add(6, 2, 'tn_0', 'tn_1', [tC('3n', `800 60px ${UI}`, 470)]); add(6, 2, 'num7_0', 'num7_1', rowNums(Lo.tabC, 'C'));
  // tờ 7: cách làm + mẹo kiểm
  const SX = 540 - Math.max(...L.steps.map(s => tw(s, FT))) / 2, ST = [330, 382, 434];
  L.steps.forEach((s, i) => add(7, 2, 's' + (i + 1) + '_0', 's' + (i + 1) + '_1', [tI(s, FT, SX - mw(s, FT).l * 0, ST[i], { id: 'st' + i })]));
  const AY = 760, UX = x => 240 + (x - 1) * 150;
  add(7, 2, 'axis_0', 'axis_1', [ln([[240, AY], [840, AY]], 3)].concat([1, 2, 3, 4, 5].map(u => ln([[UX(u), AY - 9], [UX(u), AY + 9]], 3))));
  add(7, 2, 'm4_0', 'm4_1', [{ k: 'dot', x: UX(4), y: AY }, ln([[UX(4), AY - 12], [UX(4), 690]], 2.6), tC(L.x4, FT, 666, UX(4), { id: 'x4l' })]);
  add(7, 2, 'm2_0', 'm2_1', [{ k: 'dot', x: UX(2), y: AY }, ln([[UX(2), AY - 12], [UX(2), 690]], 2.6), tC(L.x2, FT, 666, UX(2), { id: 'x2l' })]);
  add(7, 2, 'ml_0', 'ml_1', [{ k: 'dot', x: UX(2.2), y: AY }, ln([[UX(2.2), AY + 12], [UX(2.2), 832]], 2.6), tC(L.xl, FT, 858, UX(2.2), { id: 'xll' })]);
  // tờ 8: chốt
  add(8, 2, 'h1_0', 'h1_1', [tC(L.hero9[0], `800 44px ${UI}`, 420)]); add(8, 2, 'h2_0', 'h2_1', [tC(L.hero9[1], `800 44px ${UI}`, 490)]);
  // tờ 9: outro (bút đen)
  add(9, 0, 'o1_0', 'o1_1', [tC(L.outro[0], `800 46px ${UI}`, 700)]); add(9, 0, 'o2_0', 'o2_1', [tC(L.outro[1], `800 46px ${UI}`, 770)]);
  A.sort((a, b) => a.t0 - b.t0); A.forEach(compile);
  const parks = [];   // sau hành động cuối của mỗi tờ, bút về vị trí nghỉ trên cùng (dầm không che nội dung đang hiển thị)
  for (let p = 0; p <= 8; p++) { const L1 = A.filter(a => a.p === p); if (!L1.length) continue; const last = L1[L1.length - 1], nxt = A.find(a => a.p === p + 1), t1 = last.t1;
    const tp = Math.max(t1 + .05, Math.min(t1 + .5, (nxt ? nxt.t0 : 1e9) - .95)); parks.push({ p, pen: last.pen, t0: tp, t1: tp, S: [], T: 0, start: HOME, end: HOME, n: 1, r: 1, d: 1, skip: 0, virt: 1 }); }
  A.push(...parks); A.sort((a, b) => a.t0 - b.t0); ACTS = A;
  ACTS.unshift({ p: 0, pen: 2, t0: -1, t1: 0, S: [], T: 0, start: HOME, end: HOME, n: 1, r: 1, d: 1, skip: 0, virt: 1 });
  ACTS.push({ p: 9, pen: 0, t0: k('o2_1') + .5, t1: k('o2_1') + .5, S: [], T: 0, start: HOME, end: HOME, n: 1, r: 1, d: 1, skip: 0, virt: 1 });
}

// ───────── trạng thái bút theo thời gian: {x, y, pen, down, act} ─────────
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
function gapRoute(A0, B0) {
  const pa = A0.pen, pb = B0.pen, Pa = A0.end, Pb = B0.start, G = B0.t0 - A0.t1;
  if (pa === pb || G < .8) { const tau = Math.min(G, clamp(dist(Pa, Pb) / 900, .25, 1.6)); return { change: 0, ts: B0.t0 - tau, tau }; }
  const R1 = [PEN_STALL[pa], STALL_Y], R2 = [PEN_STALL[pb], STALL_Y];
  const raw = [Math.max(.3, dist(Pa, R1) / 1400), .3, Math.max(.3, dist(R1, R2) / 1400), .3, Math.max(.3, dist(R2, Pb) / 1400)], S = raw.reduce((a, b) => a + b, 0), sc = Math.min(1, G / S);
  return { change: 1, ts: B0.t0 - S * sc, ph: raw.map(x => x * sc), R1, R2, Pa, Pb, pa, pb };
}
function penState(t) {
  let i = 0; while (i + 1 < ACTS.length && ACTS[i + 1].t0 <= t) i++;
  const a = ACTS[i];
  if (t <= a.t1 && !a.virt) { const M = mAt(a, t), p = posAt(a, M); return { x: p[0], y: p[1], pen: a.pen, down: p[2], act: a, M }; }
  const b = ACTS[i + 1]; if (!b) return { x: a.end[0], y: a.end[1], pen: a.pen, down: 0, act: null };
  const r = gapRoute(a, b);
  if (t < r.ts) return { x: a.end[0], y: a.end[1], pen: a.pen, down: 0, act: null };
  if (!r.change) { const u = eio(clamp((t - r.ts) / r.tau, 0, 1)); return { x: lerp(a.end[0], b.start[0], u), y: lerp(a.end[1], b.start[1], u), pen: a.pen, down: 0, act: null }; }
  let c = t - r.ts; const W = [r.Pa, r.R1, r.R2, r.Pb], out = { down: 0, act: null, swap: 0 };
  for (let q = 0; q < 5; q++) {
    const d = r.ph[q]; if (c <= d || q === 4) {
      const u = clamp(c / d, 0, 1);
      if (q % 2 === 0) { const s = W[q / 2], e = W[q / 2 + 1], v = eio(u); out.x = lerp(s[0], e[0], v); out.y = lerp(s[1], e[1], v); out.pen = q < 2 ? r.pa : (q === 2 ? (u < 1 ? -1 : -1) : r.pb); }
      else { const s = W[(q + 1) / 2]; out.x = s[0]; out.y = s[1] + 6 * Math.sin(u * Math.PI); out.swap = 1; out.pen = q === 1 ? (u < .5 ? r.pa : -1) : (u < .5 ? -1 : r.pb); }
      if (q === 4) out.pen = r.pb; if (q === 0) out.pen = r.pa; if (q === 2) out.pen = -1; return out;
    } c -= d;
  } return out;
}

// ───────── tờ giấy (vân + sợi, hạt cố định theo tờ) ─────────
let GRAIN = null;
function grain() {
  if (GRAIN) return GRAIN; const c = document.createElement('canvas'); c.width = c.height = 512; const x = c.getContext('2d');
  const im = x.createImageData(512, 512); for (let i = 0; i < 512 * 512; i++) { const v = (hashN(i) - .5) * 30 - 8; im.data[i * 4] = 244 + v; im.data[i * 4 + 1] = 244 + v; im.data[i * 4 + 2] = 244 + v; im.data[i * 4 + 3] = 255; } x.putImageData(im, 0, 0);
  x.strokeStyle = 'rgba(90,70,40,.10)'; x.lineWidth = 1; for (let q = 0; q < 70; q++) { const px = hashN(q * 7 + 1) * 512, py = hashN(q * 7 + 2) * 512, a = hashN(q * 7 + 3) * 6.28, l = 6 + hashN(q * 7 + 4) * 16; x.beginPath(); x.moveTo(px, py); x.quadraticCurveTo(px + Math.cos(a) * l * .5 + 3, py + Math.sin(a) * l * .5 - 3, px + Math.cos(a) * l, py + Math.sin(a) * l); x.stroke(); }
  GRAIN = g.createPattern(c, 'repeat'); return GRAIN;
}
function hashN(i) { let h = (i * 374761393) | 0; h = (h ^ (h >>> 13)) * 1274126177 | 0; return ((h ^ (h >>> 16)) >>> 0) / 4294967296; }
function paper(oy, lifted) {
  if (lifted > 0) { g.save(); g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 46 * lifted; g.shadowOffsetY = 22 * lifted; g.fillStyle = P.paper; g.fillRect(48, oy, 984, SH); g.restore(); }
  g.fillStyle = P.paper; g.fillRect(48, oy, 984, SH);
  g.save(); g.globalCompositeOperation = 'multiply'; g.globalAlpha = .55; g.translate(0, oy); g.fillStyle = grain(); g.fillRect(48, 0, 984, SH); g.restore();
  g.fillStyle = 'rgba(60,40,10,.10)'; g.fillRect(48, oy, 3, SH); g.fillRect(1029, oy, 3, SH);
}

// ───────── nội dung từng tờ (in sẵn) ─────────
const TITLE_F = `700 46px ${UI}`;
function drawMapLabel(l1, l2) { if (l1) tc(l1, 680, FT, GRY, 'map1'); if (l2) tc(l2, 718, FT, GRY, 'map2'); }
function P0() {
  const Lo = LAYOUT; tc(L.title[0], 300, TITLE_F, BLK, 'title1'); tc(L.title[1], 362, TITLE_F, BLK, 'title2');
  for (const [h, cb] of [[Lo.hhA, Lo.hookA], [Lo.hhB, Lo.hookB]]) {
    txt(h.label, h.xl, h.y, h.f1, BLK, { id: 'hh_' + h.label }); txt(h.num, h.xn, h.y, h.f2, IND, { id: 'hn_' + h.label, a: .72 }); txt('lần', h.xt, h.y, h.f1, BLK, { id: 'hl_' + h.label });
    drawCode(cb);
  }
  tc(L.foot[0], 1166, FT, GRY, 'foot1'); tc(L.foot[1], 1212, FT, GRY, 'foot2');
}
function P1() {
  tc(L.leg1, 300, FT, GRY, 'leg1');
  for (const [cx, lab] of [[360, 'đoạn A'], [720, 'đoạn B']]) {
    tc(lab, 566, `600 30px ${UI}`, GRY, 'sl' + cx, { cx }); box(cx - 150, 590, cx + 150, 680, BLK, 2.4); rec({ id: 'sf' + cx, grp: 'frame', text: '', x0: zx(cx - 150), x1: zx(cx + 150), y0: zy(590 + OY), y1: zy(680 + OY), a: 1, ctr: cx });
    const p = place('ops += 1', FC, cx); txt('ops += 1', p.x, 634, FC, BLK, { id: 'so' + cx, ctr: cx });
  }
  tc(L.vach, 930, FT, GRY, 'vach'); tc(L.leg2, 1010, FT, GRY, 'leg2');
}
function tabAndChips(tb, id) { drawTable(tb, id); }
function P2() { const Lo = LAYOUT; drawCode(Lo.A); drawMapLabel(L.mapA); drawGrid(); tabAndChips(Lo.tabA, 'tA'); drawChip(Lo.chip4, 'chA'); }
function P3() { const Lo = LAYOUT; drawCode(Lo.B); drawMapLabel(L.mapA); drawGrid(); tabAndChips(Lo.tabB, 'tB'); drawChip(Lo.chip2, 'chB'); tc(L.chip2, 1292, FT, GRY, 'chB2'); }
function P4() { const Lo = LAYOUT; drawCode(Lo.R); drawMapLabel(L.noteR[0], L.noteR[1]); drawGrid(); tabAndChips(Lo.tabR, 'tR'); }
function P5() { const Lo = LAYOUT; drawCode(Lo.T); drawMapLabel(L.mapT[0], L.mapT[1]); drawGrid(); tabAndChips(Lo.tabT, 'tT'); drawChip(Lo.chip6, 'ch6'); }
function P6() { const Lo = LAYOUT; drawCode(Lo.C); drawMapLabel(L.mapA); drawGrid(); tabAndChips(Lo.tabC, 'tC'); }
function P7() {
  tc(L.tip, 548, `700 34px ${UI}`, BLK, 'tip');
  const w = Math.max(tw(L.heur[0], FT), tw(L.heur[1], FT)); box(540 - w / 2 - 28, 1040, 540 + w / 2 + 28, 1138, BLK, 2.4); frameRec('heur_fr', 540 - w / 2 - 28, 1040, 540 + w / 2 + 28, 1138);
  tc(L.heur[0], 1071, FT, BLK, 'heur1'); tc(L.heur[1], 1111, FT, BLK, 'heur2');
}
function P8() {
  const cs = 14, mk = (cx, cells) => cells.map(([i, j]) => [cx - 5 * cs + (j + .5) * cs, 590 + (i + .5) * cs]);
  g.fillStyle = IND; g.globalAlpha = .9;
  for (const [cx, cells] of [[360, ON.cells.A], [720, ON.cells.B]]) { for (const [x, y] of mk(cx, cells)) { g.beginPath(); g.arc(x, y + OY, 4.2, 0, 7); g.fill(); } box(cx - 5 * cs, 590, cx + 5 * cs, 590 + 10 * cs, BLK, 1.8, .8); rec({ id: 'th' + cx, grp: 'frame', text: '', x0: zx(cx - 5 * cs), x1: zx(cx + 5 * cs), y0: zy(590 + OY), y1: zy(590 + 10 * cs + OY), a: 1, ctr: cx }); }
  g.globalAlpha = 1;
  tc('A: ' + ON.hookA, 800, `800 34px ${UI}`, BLK, 'thA', { cx: 360 }); tc('B: ' + ON.hookB, 800, `800 34px ${UI}`, BLK, 'thB', { cx: 720 }); tc(L.sub9[0], 860, FT, GRY, 'sub9');
}
function P9() { tc(L.tts, 1180, FT, GRY, 'tts'); }
const PANELS = [P0, P1, P2, P3, P4, P5, P6, P7, P8, P9];

// ───────── nét mực trực tiếp ─────────
function drawAct(a, ai, t) {
  if (t < a.t0 || a.virt) return; const M = mAt(a, t), col = PENS[a.pen];
  a.S.forEach((s, si) => {
    if (s.t0 >= M) return;
    if (s.k === 'line') {
      const f = clamp((M - s.t0) / (s.dt - .1), 0, 1), pts = s.it.pts, target = f * s.L, out = [pts[0]];
      for (let i = 1; i < pts.length; i++) { if (s.lens[i] <= target) out.push(pts[i]); else { const w = (target - s.lens[i - 1]) / (s.lens[i] - s.lens[i - 1]); out.push([lerp(pts[i - 1][0], pts[i][0], w), lerp(pts[i - 1][1], pts[i][1], w)]); break; } }
      line(out, col, s.it.lw, .92); g.globalAlpha = .5; g.fillStyle = col; g.beginPath(); g.arc(pts[0][0], pts[0][1] + OY, s.it.lw * .95, 0, 7); g.fill(); g.globalAlpha = 1;
    } else if (s.k === 'dot') {
      const u = clamp((M - s.t0) / .06, 0, 1); g.fillStyle = col; g.globalAlpha = .9; g.beginPath(); g.arc(s.it.x, s.it.y + OY, 7.5 * (.6 + .4 * u), 0, 7); g.fill(); g.globalAlpha = .45; g.beginPath(); g.arc(s.it.x, s.it.y + OY, 9.5, 0, 7); g.fill(); g.globalAlpha = 1;
    } else if (s.k === 'text') {
      const it = s.it, f = clamp((M - s.t0) / (s.dt - .1), 0, 1), xr = lerp(it.x0, it.x1, f);
      txt(it.s, it.x, it.y, it.font, col, { clip: [it.x0 - 8, xr + (f >= 1 ? 8 : 1.5)], a: .93, id: it.norec ? undefined : (it.id || `live${ai}_${si}`), grp: 'txt' });
    }
  });
}

// ───────── máy vẽ (cố định theo khung) ─────────
function rails() {
  for (const x0 of [0, 1032]) {
    const gr = g.createLinearGradient(x0, 0, x0 + 48, 0); gr.addColorStop(0, '#202228'); gr.addColorStop(.45, '#4b4e58'); gr.addColorStop(1, '#25272d'); g.fillStyle = gr; g.fillRect(x0, 0, 48, H);
    g.strokeStyle = 'rgba(0,0,0,.45)'; g.lineWidth = 1; g.beginPath(); for (let y = 0; y < H; y += 32) { g.moveTo(x0 + 8, y + .5); g.lineTo(x0 + 40, y + .5); } g.stroke();
    g.fillStyle = 'rgba(255,255,255,.10)'; g.fillRect(x0 + (x0 ? 6 : 38), 0, 4, H);
  }
}
function machine(ps) {
  const x = ps.x, y = ps.y, by = y + 78;
  // giá bút (cố định, trên tờ)
  g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(338, 24, 408, 90); g.fillStyle = '#2a2c34'; g.fillRect(334, 14, 408, 88); g.fillStyle = '#3a3d47'; g.fillRect(334, 14, 408, 4);
  PEN_STALL.forEach((sx, i) => { g.fillStyle = '#14151a'; g.beginPath(); g.roundRect(sx - 34, 26, 68, 64, 8); g.fill(); if (ps.pen !== i) { g.fillStyle = PENS[i]; g.beginPath(); g.arc(sx, STALL_Y, 18, 0, 7); g.fill(); g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 3; g.beginPath(); g.arc(sx, STALL_Y, 11, 0, 7); g.stroke(); } });
  // dầm + bóng
  g.fillStyle = 'rgba(0,0,0,.26)'; g.fillRect(0, by - 11 + 14, W, 24);
  const gb = g.createLinearGradient(0, by - 13, 0, by + 13); gb.addColorStop(0, '#6c707c'); gb.addColorStop(.25, '#464953'); gb.addColorStop(1, '#2c2e35'); g.fillStyle = gb; g.fillRect(0, by - 13, W, 26);
  g.fillStyle = 'rgba(255,255,255,.18)'; g.fillRect(0, by - 13, W, 2);
  // xe
  const cx = x + 26, cy = y + 62; g.fillStyle = 'rgba(0,0,0,.32)'; g.beginPath(); g.roundRect(cx - 46 + 6, cy - 28 + 14, 92, 56, 10); g.fill();
  const gc = g.createLinearGradient(0, cy - 28, 0, cy + 28); gc.addColorStop(0, '#565a66'); gc.addColorStop(1, '#30323a'); g.fillStyle = gc; g.beginPath(); g.roundRect(cx - 46, cy - 28, 92, 56, 10); g.fill();
  g.strokeStyle = 'rgba(255,255,255,.2)'; g.lineWidth = 1.5; g.stroke();
  g.fillStyle = ps.down ? '#7ee08a' : '#6a6d78'; g.beginPath(); g.arc(cx + 30, cy + 16, 4, 0, 7); g.fill(); g.fillStyle = '#1b1c21'; g.fillRect(cx - 34, cy + 8, 40, 10);
  // bút (nghiêng về phía dưới-phải, chỗ giấy còn trống)
  if (ps.pen >= 0) { g.strokeStyle = 'rgba(0,0,0,.28)'; g.lineWidth = 17; g.lineCap = 'round'; g.beginPath(); g.moveTo(x + 8, y + 8); g.lineTo(x + 34, y + 54); g.stroke();
    g.strokeStyle = PENS[ps.pen]; g.lineWidth = 15; g.beginPath(); g.moveTo(x + 5, y + 3); g.lineTo(x + 30, y + 48); g.stroke(); g.strokeStyle = 'rgba(255,255,255,.28)'; g.lineWidth = 3; g.beginPath(); g.moveTo(x + 11, y + 8); g.lineTo(x + 31, y + 44); g.stroke();
    g.strokeStyle = '#1a1a1a'; g.lineWidth = 6; g.beginPath(); g.moveTo(x + 1, y - 2); g.lineTo(x + 6, y + 6); g.stroke(); }
  else { g.strokeStyle = '#8a8d98'; g.lineWidth = 3; g.beginPath(); g.arc(x + 12, y + 20, 11, 0, 7); g.stroke(); }
  g.lineCap = 'butt';
}

// ───────── dựng khung hình ─────────
function drawSubs(t, opt) {
  if (opt.nosub) return; const c = TL.cues.find(c => c.burn && t >= c.t0 && t < c.t1); if (!c) return;
  const ls = c.text.replace(/ /g, ' ').split('\n'), f = `600 40px ${UI}`, ws = ls.map(s => mw(s, f)), wmax = Math.max(...ws.map(m => m.r - m.l)), hh = ls.length * 50 + 20, y0 = 1372 - hh / 2;
  g.fillStyle = 'rgba(241,236,223,.95)'; g.beginPath(); g.roundRect(540 - wmax / 2 - 30, y0, wmax + 60, hh, 14); g.fill(); g.strokeStyle = 'rgba(22,22,28,.7)'; g.lineWidth = 2; g.stroke();
  rec({ id: 'sub_fr', grp: 'frame', text: '', x0: 540 - wmax / 2 - 30, x1: 540 + wmax / 2 + 30, y0, y1: y0 + hh, a: 1, ctr: 540 });
  ls.forEach((s, i) => { const p = place(s, f, 540); g.font = f; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = BLK; g.fillText(s, p.x, y0 + 10 + 25 + i * 50 + 1);
    const m = g.measureText(s); rec({ id: 'sub' + i, grp: 'sub', text: s, x0: p.x - m.actualBoundingBoxLeft, x1: p.x + m.actualBoundingBoxRight, y0: y0 + 36 - m.actualBoundingBoxAscent + i * 50, y1: y0 + 36 + m.actualBoundingBoxDescent + i * 50, a: 1, ctr: 540 }); });
}
export function renderFilm(gg, t, opt = {}) {
  g = gg; REC = []; RECON = true; OY = 0; g.letterSpacing = '0px';
  g.fillStyle = P.desk; g.fillRect(0, 0, W, H);
  ZK = { z: zoomAt(t) }; const ps = penState(t), lu = liftU(t), lift = t >= k('lift0') - .01;
  g.save(); g.translate(540, PIV); g.scale(ZK.z, ZK.z); g.translate(-540, -PIV);
  rails();
  const order = []; for (let p = 0; p <= 9; p++) { const oy = panelOY(p, t); if (p === 9 && !lift) continue; if (oy > -SH + 1 && oy < H) order.push([p, oy]); }
  order.sort((a, b) => b[0] - a[0] === 0 ? 0 : (a[0] === 9 ? -1 : b[0] === 9 ? 1 : a[0] - b[0]));
  for (const [p, oy] of order) {
    paper(oy, p === 8 ? lu : 0); OY = oy; g.save(); g.beginPath(); g.rect(48, oy, 984, SH); g.clip();
    PANELS[p](t); ACTS.forEach((a, ai) => { if (a.p === p) drawAct(a, ai, t); }); g.restore(); OY = 0;
  }
  machine(ps); g.restore();
  // đèn bàn: vầng ấm ở giữa, tối dần ở mép; tắt đèn ở cuối
  const lg = g.createRadialGradient(540, 900, 300, 540, 960, 1250); lg.addColorStop(0, 'rgba(255,224,170,.07)'); lg.addColorStop(.6, 'rgba(0,0,0,0)'); lg.addColorStop(1, 'rgba(8,4,0,.38)'); g.fillStyle = lg; g.fillRect(0, 0, W, H);
  drawSubs(t, opt);
  const lo = eio(seg(t, k('lamp0'), k('dur'))); if (lo > 0) { g.fillStyle = `rgba(10,8,12,${.94 * lo})`; g.fillRect(0, 0, W, H); }
  g.globalAlpha = 1; g.letterSpacing = '0px';
}
export const subs = () => TL.cues.map(c => ({ t0: c.t0, t1: c.t1, text: c.text.replace(/ /g, ' ') }));
export function textsAt(gg, t) { renderFilm(gg, t, {}); return REC.map(r => ({ ...r })); }

// ───────── sự kiện âm thanh: máy là nhịp (tốc độ bút → tiếng bước, bút xuống → tiếng cào) ─────────
export function buildEvents() {
  const ev = [], add = (t, type, o = {}) => ev.push({ t: +(+t).toFixed(3), type, ...o });
  let pv = null; const STEP = 1 / 24;
  for (let t = 0; t <= k('dur'); t += STEP) {
    const p = penState(t), q = penState(t + .02), v = Math.hypot(q.x - p.x, q.y - p.y) / .02;
    const dn = p.down ? 1 : 0; add(t, 'spd', { v: +clamp(v / 1750, 0, 1.2).toFixed(3), dn, fast: p.act && p.act.r > 1.2 ? 1 : 0 });
    if (pv !== null && dn && !pv) add(t, 'drop'); if (pv !== null && !dn && pv) add(t, 'lift'); pv = dn;
  }
  ACTS.forEach(a => { if (a.virt) return; for (let i = 1; i < a.n; i++) add(a.t0 + i * a.d, 'jump');
    a.S.forEach(s => { if (s.k === 'dot') { const tt = tOfM(a, s.t0 + .04); if (tt !== null) add(tt, 'dot'); } }); });
  for (let q = 1; q <= 8; q++) add(k('H' + q + '_0'), 'feed', { d: k('H' + q + '_1') - k('H' + q + '_0') });
  add(k('lift0'), 'sheet', { d: k('lift1') - k('lift0') });
  for (let i = 0; i + 1 < ACTS.length; i++) { const r = gapRoute(ACTS[i], ACTS[i + 1]); if (r.change) { add(r.ts + r.ph[0] + r.ph[1] * .5, 'clack', { drop: 1 }); add(r.ts + r.ph[0] + r.ph[1] + r.ph[2] + r.ph[3] * .5, 'clack', { drop: 0 }); } }
  add(k('lamp0'), 'lamp'); add(k('dur'), 'end');
  return ev.sort((a, b) => a.t - b.t);
}
