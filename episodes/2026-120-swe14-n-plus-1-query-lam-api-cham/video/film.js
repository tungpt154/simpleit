// film.js — SWE-14 "N+1 query âm thầm làm API chậm" · Lemo-Opuscar style `pen-plotter` · 1080×1920 · 30 fps
// render(t) thuần theo t. Mốc từ timeline.json (K); mọi chuỗi số/SQL từ onscreen.json (ON, do code tính + assert).
// Máy vẽ cố định theo khung (ray, dầm, xe, giá bút); mỗi nhịp một tờ cuộn vào dưới dầm. Tờ in sẵn khung/nhãn; bút vẽ trực tiếp phần lập luận.
// Tài liệu = "sổ truy vấn": mỗi truy vấn là một nét (nét dài = lấy danh sách; nét ngắn = một truy vấn con). Thứ tự vẽ = thứ tự lập luận.
import { W, H, clamp, lerp, seg, eio, eo, UI, MONO, P, PENS } from './engine.js';

let TL, K, ON, g, REC = [], RECON = true, ZK = { z: 1 }, OY = 0, LAYOUT = null, ACTS = null;
const k = n => { const v = K[n]; if (v === undefined) throw new Error('thiếu mốc ' + n); return v; };
const BLK = P.black, GRY = '#45433f', IND = P.indigo, RED = P.red, PIV = 760, SH = 1920, NS = 8;   // 8 tờ: hook, SQL, định nghĩa, tăng theo N, giảm, tên hàm, phát hiện, outro
export const dur = () => TL.dur;
export function setData(tl, on, ctx) { TL = tl; K = tl.K; ON = on; g = ctx; build(); }

// ───────── cấp giấy (hop): hop q kéo tờ q lên từ dưới, ở khoảng nghỉ giữa hai nhịp lời ─────────
const hopU = (q, t) => eio(seg(t, k('H' + q + '_0'), k('H' + q + '_1')));
const scrollAt = t => { let s = 0; for (let q = 1; q < NS; q++) s += SH * hopU(q, t); return s; };
function zoomAt(t) {   // trôi chậm 1,000 → 1,012 trong mỗi tờ (trục x=540 giữ nguyên), về 1,000 khi cấp giấy
  for (let q = 1; q < NS; q++) { const h0 = k('H' + q + '_0'), h1 = k('H' + q + '_1'); if (t >= h0 && t < h1) return 1 + .012 * (1 - eio(seg(t, h0, h1))); }
  let p = 0; for (let q = 1; q < NS; q++) if (t >= k('H' + q + '_1')) p = q;
  const a = p === 0 ? 0 : k('H' + p + '_1'), b = p < NS - 1 ? k('H' + (p + 1) + '_0') : k('dur');
  return 1 + .012 * seg(t, a, b);
}
export function moving(t) { for (let q = 1; q < NS; q++) if (t > k('H' + q + '_0') - .02 && t < k('H' + q + '_1') + .02) return true; return false; }
const panelOY = (p, t) => SH * p - scrollAt(t);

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

const PEN_STALL = [390, 490, 590, 690], STALL_Y = 58, HOME = [540, 215];

// ───────── hành động của bút (đa tuyến → thời gian máy) ─────────
const VDN = 700, VT = 240, VUP = 1750, DOTT = .13, RMAX = 1.5;   // px/s (7 px/mm: bút xuống 100 mm/s, chữ 240 px/s theo đường nền, bút lên 250 mm/s)
const tI = (s, font, x, y, o = {}) => { const m = mw(s, font); return { k: 'text', s, font, x, y, x0: x + m.l, x1: x + m.r, ...o }; };
const tC = (s, font, y, cx = 540, o = {}) => { const p = place(s, font, cx); return tI(s, font, p.x + (o.dx || 0), y, o); };   // o.dx: hiệu chỉnh đo trên mp4 (nét mono mảnh)
const ln = (pts, lw = 3) => ({ k: 'line', pts, lw });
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

// ───────── nội dung chữ (nhãn của storyboard; số/SQL lấy từ ON) ─────────
const FT = `500 30px ${UI}`, FTB = `700 32px ${UI}`, FH = `800 44px ${UI}`, FN = `800 40px ${UI}`, FC = `400 30px ${MONO}`, FCB = `500 30px ${MONO}`;
const L = {
  chip: 'Ví dụ giả định',
  title: ['N+1 query âm thầm', 'làm API chậm'], sub0: '5 bài viết + tác giả',
  def: 'N bản ghi → N+1 truy vấn', pre: 'N bản ghi → ',
  grow: 'Số truy vấn tăng theo N', nomeasure: 'Không đo thời gian ở video này', lab5: '5 bài', lab20: '20 bài',
  join: 'JOIN: 1 truy vấn', inn: 'IN: 2 truy vấn', same: 'cùng kết quả (assert trong demo)',
  dj: 'Django', sa: 'SQLAlchemy', rj: 'JOIN', ri: 'IN', trade: 'Có đánh đổi: profile trước',
  op: ['Theo mình: đếm truy vấn', 'mỗi lần xử lý'], cb: 'set_trace_callback',
  outro: ['Follow kênh và ấn thích', 'để không bỏ lỡ video mới!'], tts: 'Giọng đọc tạo bằng TTS (AI)',
};
const ROWS = ON => Object.fromEntries(ON.rows);
const NAME = { rj_dj: 'select_related', ri_dj: 'prefetch_related', rj_sa: 'joinedload', ri_sa: 'selectinload' };

// ───────── bố cục (đo một lần sau khi font nạp) ─────────
const LY0 = 640, LP = 46;            // sổ truy vấn ở hook: 6 nét
const hookRows = () => Array.from({ length: 6 }, (_, i) => [[330, LY0 + i * LP], [750, LY0 + i * LP]]);
const SQLY0 = 560, SQLP = 72;
function mkSql() {
  g.font = FC; g.letterSpacing = '0.05px'; const adv = g.measureText('M').width; let Lh = 1e9, Rh = -1e9;
  for (const s of ON.sql) { const m = g.measureText(s); Lh = Math.min(Lh, -m.actualBoundingBoxLeft); Rh = Math.max(Rh, m.actualBoundingBoxRight); } g.letterSpacing = '0px';
  const x0 = 540 - (Lh + Rh) / 2;
  return { adv, x0, fx0: x0 + Lh - 10, fx1: x0 + Rh + 10, fy0: SQLY0 - 40, fy1: SQLY0 + 5 * SQLP + 34, cy: i => SQLY0 + i * SQLP };
}
const GX = [360, 720], TY0 = 760, TP = 22;   // TY0 thấp hơn nhãn 5 bài/20 bài ≥ 100 px: dầm (trên đầu bút 52 px) không phủ nhãn                // tờ 3: hai cột nét
const TICK = { w: 140 };
const T4 = { y: [600, 800, 1000], tick: [707, 907, 1107], pitch: 36 };   // nét cách chữ ≥ 85 px: bút ở nét thì dầm không phủ dòng chữ phía trên
const tickX = (n, i) => 540 + (i - (n - 1) / 2) * T4.pitch;
const T5 = { y: [690, 810, 850], f: FC };
function build() {
  const Lo = {}; Lo.sql = mkSql(); Lo.tb = { c0: 215, c1: 317, c2: 649 }; LAYOUT = Lo; ACTS = null; buildActs();
}
const HEROF = FN;

// ───────── tờ in sẵn ─────────
function chip() { const w = tw(L.chip, FT) + 56; box(540 - w / 2, 262, 540 + w / 2, 322, BLK, 2.4); frameRec('chipfr', 540 - w / 2, 262, 540 + w / 2, 322); tc(L.chip, 292, FT, BLK, 'chip'); }
function ledgerGrey(rows, col = '#8d8a82', lw = 4) { rows.forEach(p => line(p, col, lw, .55)); }
function S0() {
  chip(); tc(L.title[0], 400, `700 46px ${UI}`, BLK, 'title1'); tc(L.title[1], 462, `700 46px ${UI}`, BLK, 'title2');
  tc(L.sub0, 560, FTB, GRY, 'sub0'); ledgerGrey(hookRows()); tc(ON.formula, 1010, FN, BLK, 'formula');
}
function S1() {
  chip(); const c = LAYOUT.sql; box(c.fx0, c.fy0, c.fx1, c.fy1, BLK, 2.4); frameRec('sql_fr', c.fx0, c.fy0, c.fx1, c.fy1);
  ON.sql.forEach((s, i) => txt(s, c.x0, c.cy(i), FC, BLK, { id: 'sql' + i, grp: 'code' }));
}
function S2() { chip(); }
function S3() {
  chip(); tc(L.grow, 520, FH, BLK, 'grow'); tc(L.nomeasure, 586, FT, GRY, 'nomeasure');
  tc(L.lab5, 660, FTB, GRY, 'lab5', { cx: GX[0] }); tc(L.lab20, 660, FTB, GRY, 'lab20', { cx: GX[1] });
}
function S4() {
  chip(); const r = ROWS(ON);
  tc(`N+1: ${r['N+1']} truy vấn`, T4.y[0], FN, BLK, 'rn');
  for (let i = 0; i < r['N+1']; i++) line([[tickX(r['N+1'], i), T4.tick[0] - 22], [tickX(r['N+1'], i), T4.tick[0] + 22]], '#8d8a82', 4, .6);
}
function S5() {
  const { c0, c1, c2 } = LAYOUT.tb;
  txt(L.dj, c1, T5.y[0] - 90, FTB, BLK, { id: 'dj' }); txt(L.sa, c2, T5.y[0] - 90, FTB, BLK, { id: 'sa' });
  txt(L.rj, c0, T5.y[0], FTB, BLK, { id: 'rj' }); txt(L.ri, c0, T5.y[1], FTB, BLK, { id: 'ri' });
  box(c0 - 24, T5.y[0] - 130, c2 + 216 + 24, T5.y[1] + 50, BLK, 2.4); frameRec('tbl_fr', c0 - 24, T5.y[0] - 130, c2 + 216 + 24, T5.y[1] + 50);
  for (const [r, key] of [[0, 'rj'], [1, 'ri']]) { txt(NAME[key + '_dj'], c1, T5.y[r] + 2, FC, BLK, { id: key + 'dj', grp: 'code' }); txt(NAME[key + '_sa'], c2, T5.y[r] + 2, FC, BLK, { id: key + 'sa', grp: 'code' }); }
}
function S6() { }
function S7() { tc(L.tts, 1180, FT, GRY, 'tts'); }
const PANELS = [S0, S1, S2, S3, S4, S5, S6, S7];

// ───────── hành động của bút ─────────
function buildActs() {
  const Lo = LAYOUT, A = [], add = (p, pen, a, items, o = {}) => A.push({ p, pen, t0: k(a + '_0'), t1: k(a + '_1'), items, ...o });
  // tờ 0: bút đi lại sáu nét của sổ (nét đậm lên) rồi con số 6
  const hr = hookRows(); hr.forEach((pts, i) => add(0, 2, 'h' + i, [ln(pts, 4.6)]));
  { const f = FN, s = ON.formula, p = place(s, f), pre = s.slice(0, s.indexOf('= ') + 2); add(0, 2, 'h6', [tI('6', f, p.x + tw(pre, f), 1010, { norec: 1 })]); }
  // tờ 1: gạch dưới từng câu SQL khi nó chạy; rồi viết lại công thức
  const c = Lo.sql; ON.sql.forEach((s, i) => add(1, 2, 'q' + i, [ln([[c.x0, c.cy(i) + 20], [c.x0 + s.length * c.adv, c.cy(i) + 20]], 3.4)]));
  add(1, 2, 'f1', [tC(ON.formula, FN, 1010, 540)]);
  // tờ 2: định nghĩa, khoanh N+1 bằng bút đỏ, hai dòng số
  { const f = FH, parts = ['N bản ghi →', 'N+1', 'truy vấn'], GAP = 18, ms = parts.map(p => mw(p, f)), ws = ms.map(m => m.w);
    // ghép từng đoạn với khoảng cách đo (một chuỗi liền làm mất dấu cách sau "N+1"); căn giữa theo nét mực
    const xs = [0]; for (let i = 1; i < 3; i++) xs.push(xs[i - 1] + ws[i - 1] + GAP);
    const hull = [xs[0] + ms[0].l, xs[2] + ms[2].r], off = 540 - (hull[0] + hull[1]) / 2, X = xs.map(v => v + off), YD = 560;
    add(2, 2, 'd0', parts.map((p, i) => tI(p, f, X[i], YD, { id: 'def' + i })));
    const cxr = X[1] + (ms[1].l + ms[1].r) / 2, wr = (ms[1].r - ms[1].l) / 2;
    add(2, 3, 'd1', [ln(ellipse(cxr, YD - 1, wr + 9, 33), 3.8)]);
    LAYOUT.def = { X, ms };
    const g5 = `5 bài → ${ON.growth[0][1]}`, g20 = `20 bài → ${ON.growth[1][1]}`;
    add(2, 2, 'd2', [tC(g5, FN, 710, 540)]); add(2, 2, 'd3', [tC(g20, FN, 820, 540)]); }
  // tờ 3: hai cột nét (6 và 21), rồi hai con số
  [0, 1].forEach(ci => { const n = ON.growth[ci][1]; add(3, 2, 'b' + ci, Array.from({ length: n }, (_, i) => ln([[GX[ci] - TICK.w / 2, TY0 + i * TP], [GX[ci] + TICK.w / 2, TY0 + i * TP]], 3.6))); });
  add(3, 2, 'n0', [tC(String(ON.growth[0][1]), FN, TY0 + 5 * TP + 70, GX[0])]); add(3, 2, 'n1', [tC(String(ON.growth[1][1]), FN, TY0 + 20 * TP + 70, GX[1])]);
  // tờ 4: JOIN 1 nét, IN 2 nét
  add(4, 2, 'jt', [tC(L.join, FN, T4.y[1], 540)]); add(4, 2, 'jk', [ln([[tickX(1, 0), T4.tick[1] - 22], [tickX(1, 0), T4.tick[1] + 22]], 4.4)]);
  add(4, 2, 'it', [tC(L.inn, FN, T4.y[2], 540)]); add(4, 2, 'ik', [0, 1].map(i => ln([[tickX(2, i), T4.tick[2] - 22], [tickX(2, i), T4.tick[2] + 22]], 4.4)));
  add(4, 2, 'sm', [tC(L.same, FT, 1230, 540)]);
  // tờ 5: gạch dưới từng tên hàm (theo thứ tự lời đọc)
  { const tb = LAYOUT.tb, ul = (x, s, y) => ln([[x, y + 20], [x + s.length * Lo.sql.adv, y + 20]], 3.4);
    add(5, 2, 'u0', [ul(tb.c1, NAME.rj_dj, T5.y[0] + 2)]); add(5, 2, 'u1', [ul(tb.c1, NAME.ri_dj, T5.y[1] + 2)]);
    add(5, 2, 'u2', [ul(tb.c2, NAME.rj_sa, T5.y[0] + 2)]); add(5, 2, 'u3', [ul(tb.c2, NAME.ri_sa, T5.y[1] + 2)]);
    add(5, 2, 'tr', [tC(L.trade, FN, 1010, 540)]); }
  // tờ 6: ý kiến (chữ) + hàm (code) + bộ đếm nét
  add(6, 2, 'o1', [tC(L.op[0], FTB, 560, 540), tC(L.op[1], FTB, 670, 540)]);
  add(6, 2, 'cb', [tC(L.cb, FCB, 800, 540)]);
  add(6, 2, 'ct', Array.from({ length: 6 }, (_, i) => ln([[tickX(6, i), 970 - 24], [tickX(6, i), 970 + 24]], 4.4)));
  // tờ 7: outro (bút đen)
  add(7, 0, 'oa', [tC(L.outro[0], `800 46px ${UI}`, 700, 540)]);
  add(7, 0, 'ob', [tC(L.outro[1], `800 46px ${UI}`, 820, 540)]);
  A.sort((a, b) => a.t0 - b.t0); A.forEach(compile);
  const parks = [];
  for (let p = 0; p < NS; p++) { const L1 = A.filter(a => a.p === p); if (!L1.length) continue; const last = L1[L1.length - 1], nxt = A.find(a => a.p === p + 1), t1 = last.t1;
    const tp = p === 2 ? k('H3_0') - 1.0 : Math.max(t1 + .05, Math.min(t1 + .5, (nxt ? nxt.t0 : 1e9) - .95)); parks.push({ p, pen: last.pen, t0: tp, t1: tp, S: [], T: 0, start: HOME, end: HOME, n: 1, r: 1, d: 1, skip: 0, virt: 1 }); }
  A.push(...parks); A.sort((a, b) => a.t0 - b.t0); ACTS = A;
  ACTS.unshift({ p: 0, pen: 2, t0: -1, t1: 0, S: [], T: 0, start: HOME, end: HOME, n: 1, r: 1, d: 1, skip: 0, virt: 1 });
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
function machine(ps, rackOnly) {
  const x = ps.x, y = ps.y, by = y - 52;   // dầm nằm TRÊN đầu bút (không che hàng kế tiếp); khe giữa hai hàng SQL (bước 72 px) rộng hơn dầm
  // giá bút (cố định, trên tờ)
  g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(338, 24, 408, 90); g.fillStyle = '#2a2c34'; g.fillRect(334, 14, 408, 88); g.fillStyle = '#3a3d47'; g.fillRect(334, 14, 408, 4);
  PEN_STALL.forEach((sx, i) => { g.fillStyle = '#14151a'; g.beginPath(); g.roundRect(sx - 34, 26, 68, 64, 8); g.fill(); if (ps.pen !== i) { g.fillStyle = PENS[i]; g.beginPath(); g.arc(sx, STALL_Y, 18, 0, 7); g.fill(); g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 3; g.beginPath(); g.arc(sx, STALL_Y, 11, 0, 7); g.stroke(); } });
  if (rackOnly) return;
  // dầm + bóng
  g.fillStyle = 'rgba(0,0,0,.26)'; g.fillRect(0, by - 11 + 14, W, 24);
  const gb = g.createLinearGradient(0, by - 13, 0, by + 13); gb.addColorStop(0, '#6c707c'); gb.addColorStop(.25, '#464953'); gb.addColorStop(1, '#2c2e35'); g.fillStyle = gb; g.fillRect(0, by - 13, W, 26);
  g.fillStyle = 'rgba(255,255,255,.18)'; g.fillRect(0, by - 13, W, 2);
  // xe (nhỏ gọn, ngồi trên dầm)
  const cx = x + 22, cy = y - 66; g.fillStyle = 'rgba(0,0,0,.32)'; g.beginPath(); g.roundRect(cx - 32 + 5, cy - 20 + 12, 64, 40, 8); g.fill();
  const gc = g.createLinearGradient(0, cy - 20, 0, cy + 20); gc.addColorStop(0, '#565a66'); gc.addColorStop(1, '#30323a'); g.fillStyle = gc; g.beginPath(); g.roundRect(cx - 32, cy - 20, 64, 40, 8); g.fill();
  g.strokeStyle = 'rgba(255,255,255,.2)'; g.lineWidth = 1.5; g.stroke();
  g.fillStyle = ps.down ? '#7ee08a' : '#6a6d78'; g.beginPath(); g.arc(cx + 20, cy - 10, 3.5, 0, 7); g.fill(); g.fillStyle = '#1b1c21'; g.fillRect(cx - 24, cy + 4, 28, 8);
  // bút: đầu bút ở dưới trái, thân hướng lên phải tới xe
  g.lineCap = 'round';
  if (ps.pen >= 0) { g.strokeStyle = 'rgba(0,0,0,.28)'; g.lineWidth = 15; g.beginPath(); g.moveTo(x + 8, y - 2); g.lineTo(x + 28, y - 44); g.stroke();
    g.strokeStyle = PENS[ps.pen]; g.lineWidth = 13; g.beginPath(); g.moveTo(x + 5, y - 7); g.lineTo(x + 24, y - 46); g.stroke(); g.strokeStyle = 'rgba(255,255,255,.28)'; g.lineWidth = 3; g.beginPath(); g.moveTo(x + 9, y - 12); g.lineTo(x + 25, y - 42); g.stroke();
    g.strokeStyle = '#1a1a1a'; g.lineWidth = 6; g.beginPath(); g.moveTo(x + 1, y + 1); g.lineTo(x + 5, y - 8); g.stroke(); }
  else { g.strokeStyle = '#8a8d98'; g.lineWidth = 3; g.beginPath(); g.arc(x + 12, y - 24, 11, 0, 7); g.stroke(); }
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
  ZK = { z: zoomAt(t) }; const ps = penState(t);
  g.save(); g.translate(540, PIV); g.scale(ZK.z, ZK.z); g.translate(-540, -PIV);
  rails();
  const order = []; for (let p = 0; p < NS; p++) { const oy = panelOY(p, t); if (oy > -SH + 1 && oy < H) order.push([p, oy]); }
  for (const [p, oy] of order) {
    paper(oy, 0); OY = oy; g.save(); g.beginPath(); g.rect(48, oy, 984, SH); g.clip();
    PANELS[p](t); ACTS.forEach((a, ai) => { if (a.p === p) drawAct(a, ai, t); }); g.restore(); OY = 0;
  }
  if (opt.nopen) { machine({ x: 540, y: 215, pen: 9, down: 0 }, true); } else machine(ps); g.restore();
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
  let pv = null; const STEP = 1 / 30;
  for (let t = 0; t <= k('dur'); t += STEP) {
    const p = penState(t), q = penState(t + .02), v = Math.hypot(q.x - p.x, q.y - p.y) / .02;
    const dn = p.down ? 1 : 0; add(t, 'spd', { v: +clamp(v / 1750, 0, 1.2).toFixed(3), dn, fast: p.act && p.act.r > 1.2 ? 1 : 0 });
    if (pv !== null && dn && !pv) add(t, 'drop'); if (pv !== null && !dn && pv) add(t, 'lift'); pv = dn;
  }
  ACTS.forEach(a => { if (a.virt) return; for (let i = 1; i < a.n; i++) add(a.t0 + i * a.d, 'jump');
    a.S.forEach(s => { if (s.k === 'dot') { const tt = tOfM(a, s.t0 + .04); if (tt !== null) add(tt, 'dot'); } }); });
  for (let q = 1; q < NS; q++) add(k('H' + q + '_0'), 'feed', { d: k('H' + q + '_1') - k('H' + q + '_0') });
  for (let i = 0; i + 1 < ACTS.length; i++) { const r = gapRoute(ACTS[i], ACTS[i + 1]); if (r.change) { add(r.ts + r.ph[0] + r.ph[1] * .5, 'clack', { drop: 1 }); add(r.ts + r.ph[0] + r.ph[1] + r.ph[2] + r.ph[3] * .5, 'clack', { drop: 0 }); } }
  add(k('lamp0'), 'lamp'); add(k('dur'), 'end');
  return ev.sort((a, b) => a.t - b.t);
}
