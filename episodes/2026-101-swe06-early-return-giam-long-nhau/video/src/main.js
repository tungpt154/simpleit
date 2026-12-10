// SWE-06 · circuit-board. render(t) depends on t only. Board (engine) -> post -> silkscreen plates (screen text) -> captions.
import { Board, setSize, camMatrix, toScreen } from './render.js';
import * as WD from './world.js';
import { makePost } from './post.js';
import { sub, at } from './geo.js';
import { PAL, rgb } from './palette.js';
import { clamp, lerp, seg, ss, eio } from '/core/lib.js';

const W = 1080, H = 1920, CX = 540, FPS = 30;
setSize(W, H);
const cv = document.getElementById('stage'); cv.width = W; cv.height = H;
const ctx = cv.getContext('2d');
const T = await fetch('timeline.json').then(r => r.json());
const { cuts, hits, cues, code, results } = T;
export const DUR = T.duration;
const vi = 'Đđ Àà Ảả Ạạ Ắắ Ặặ Ấấ Ậậ Ếế Ệệ Ốố Ộộ Ớớ Ợợ Ứứ Ựự Ồồ Ổổ Ỗỗ';
await Promise.all([document.fonts.load('500 40px Inter', vi), document.fonts.load('700 58px Inter', vi), document.fonts.load('500 38px JetBrains', vi)]);

// ---- result labels come from verify.py --json (T.results), never typed ----
const R = results;           // [Đóng còn, Mở hết, Mở còn, Đóng hết]
WD.benchLabels({ a: [[R[1].before, R[1].after], [R[2].before, R[2].after]], c: [[R[0].before, R[0].after], [R[3].before, R[3].after]] });
const bcv = new OffscreenCanvas(W, H);
const board = new Board(bcv, WD, { unit: 5 });
const post = makePost(W, H);
const Q = new URLSearchParams(location.search);

const C = cuts, N = C.length;                       // 13 beats
const PAGE_OF = [0, 1, 2, 2, 3, 3, 4, 5, 6, 7, 8, 9, 10];
const cutOf = k => C[k], endOf = k => (k + 1 < N ? C[k + 1] : DUR);
const camY = p => 960 + p * WD.PAGE;
const dxOf = p => WD.ANCH['page' + p].dx;
const ink = 'rgba(242,238,225,0.94)', inkMuted = 'rgba(242,238,225,0.72)', AMBER = [255, 190, 84];
const amber = a => `rgba(255,190,84,${a})`;

// ---------------- camera: locked per page, one ride along the connector between pages ----------------
const WHIP = [];                                     // {t0, t1, from, to}
for (let k = 1; k < N; k++) if (PAGE_OF[k] !== PAGE_OF[k - 1]) WHIP.push({ t0: C[k] - 0.34, t1: C[k] + 0.12, from: PAGE_OF[k - 1], to: PAGE_OF[k], k });
const PAGE_SPAN = {};                                // page -> [t start (after its whip), t end]
for (let k = 0; k < N; k++) { const p = PAGE_OF[k]; const w = WHIP.find(q => q.k === k); const a = PAGE_SPAN[p]?.[0] ?? (w ? w.t1 : C[k]); PAGE_SPAN[p] = [a, endOf(k)]; }
const PUSH = 0.012;                                  // never more: heading and caption stay inside the safe zone
function camAt(t) {
  for (const w of WHIP) {
    if (t >= w.t0 && t < w.t1) { const e = eio(seg(t, w.t0, w.t1)); return { x: CX, y: lerp(camY(w.from), camY(w.to), e), z: 1 + PUSH * (1 - e), r: 0, whip: w }; }
  }
  const w = [...WHIP].reverse().find(q => t >= q.t1); const page = w ? w.to : 0;
  const [a, b] = PAGE_SPAN[page], k = seg(t, a, b);
  return { x: CX, y: camY(page) + 6 * Math.sin(k * Math.PI), z: 1 + PUSH * ss(k) * (page === 10 ? 0.8 : 1), r: 0, whip: null };
}
const whipSpeed = (t) => { const a = camAt(t - 1 / 120), b = camAt(t + 1 / 120); return Math.abs(b.y - a.y) * 60; };

// ---------------- schedule: light, pads, gates, plotting (data, so audio events come from the same numbers) ----------------
const PUL = [], PADON = [], GATEON = [], PLOT = [], EVX = [];
const pulse = (id, t0, t1, o = {}) => PUL.push({ id, t0, t1, until: 1e9, col: 'a', ...o });
const padOn = (id, t0, t1 = 1e9) => PADON.push({ id, t0, t1 });
const gateOn = (id, t0, t1) => GATEON.push({ id, t0, t1 });
const plot = (ids, t0, step = 0.09, dur = 0.5) => ids.forEach((id, i) => PLOT.push({ id, t0: t0 + i * step, dur }));
const A = k => C[k] + 0.12;                           // page arrival after the whip

// beat 1 (hook): both inputs are already live in frame 0
pulse('h_a', -0.9, 0.9); pulse('h_b', -0.9, 0.9, { col: 's' });
padOn('h_pa', -1); padOn('h_pb', -1); padOn('h_ci1', 0.9); padOn('h_ci2', 0.9);
gateOn('h_chip', 0.9, 1.8);
const Qt = cues[1].t0;                                 // "Hàm trả lời gì?"
pulse('h_o', Qt, Qt + 1.0); gateOn('h_chip', Qt, Qt + 0.7);
padOn('h_ci3', Qt); padOn('h_po', Qt + 1.0);

// beat 2 (nested): staircase
{
  const a = A(1);
  plot(['n_inl', 'n_g1', 'n_g2', 'n_okl', 'n_fulll', 'n_closedl'], a);
  padOn('n_in', a);
  pulse('n_t1', a + 0.5, a + 1.0); gateOn('n_g1', a + 1.0, hits.nestedCheck); padOn('n_g1t', a + 1.0, hits.nestedCheck + 0.3);
  pulse('n_t2', a + 1.1, hits.nestedCheck - 0.02); gateOn('n_g2', hits.nestedCheck, hits.nestedCheck + 1.4);
  pulse('n_t3', hits.nestedOK - 0.9, hits.nestedOK); padOn('n_ok', hits.nestedOK);
  gateOn('n_g1', C[1] + 5.0, C[1] + 5.9); gateOn('n_g2', C[1] + 5.0, C[1] + 5.9);
}
// beat 3: early return on the guard page
{
  const a = A(2), p = 'a_';
  plot([p + 'inl', p + 'g1', p + 'g2', p + 'okl', p + 'closedl', p + 'fulll'], a);
  padOn(p + 'in', a);
  pulse(p + 't1', a + 0.35, a + 0.85); gateOn(p + 'g1', a + 0.85, hits.closedExit - 0.1);
  pulse(p + 'closed', hits.closedExit - 0.6, hits.closedExit); padOn(p + 'closed_p', hits.closedExit);
}
// beat 4: two more calls on the same page
{
  const p = 'a_', b0 = C[3], f = hits.fullExit, n = hits.normalExit;
  pulse(p + 't1', b0 + 0.25, b0 + 0.6, { id2: 'u1' }); gateOn(p + 'g1', b0 + 0.6, b0 + 0.8);
  pulse(p + 't2', b0 + 0.75, f - 0.35); gateOn(p + 'g2', f - 0.35, f - 0.1);
  pulse(p + 'full', f - 0.35, f); padOn(p + 'full_p', f, n - 0.05);
  pulse(p + 't1', n - 0.95, n - 0.65); gateOn(p + 'g1', n - 0.65, n - 0.5);
  pulse(p + 't2', n - 0.55, n - 0.35); gateOn(p + 'g2', n - 0.35, n - 0.2);
  pulse(p + 't3', n - 0.3, n); padOn(p + 'ok', n);
}
// beats 5–6: bench rows (pulse runs plate -> Trước -> Sau; pads light when the head passes)
const BENCH_LEN = 294, BPAD = [128, 294];
function benchRow(set, r, tHit) {
  const t0 = tHit - 0.5, t1 = tHit + 0.45, id = 'b_r' + r;
  pulse(id, t0, t1, { lin: true });
  for (let c = 0; c < 2; c++) {
    const tp = t0 + (BPAD[c] / BENCH_LEN) * (t1 - t0);
    padOn(`b_p${c}_${r}`, tp, tp + 1e9); plot([`b_${set}${r}${c}`], tp, 0, 0.35);
  }
}
benchRow('a', 0, hits.rowA); benchRow('a', 1, hits.rowB);
// the pads reset between beat 5 and 6: closing time for beat-5 lit pads
for (const q of PADON) if (q.id.startsWith('b_p') && q.t0 < C[5] && q.t1 > 1e8) q.t1 = C[5] - 0.02;
for (const q of PUL) if (q.id.startsWith('b_r') && q.t0 < C[5]) q.until = C[5] - 0.1;
benchRow('c', 0, hits.rowC); benchRow('c', 1, hits.both);
for (const q of PLOT) if (q.id.startsWith('b_a')) q.off = C[5] - 0.02;
// beat 7: benefits on the second guard page
{
  const a = A(6), p = 'c_';
  plot([p + 'inl', p + 'g1', p + 'g2', p + 'okl', p + 'closedl', p + 'fulll'], a, 0.05, 0.35);
  padOn(p + 'in', a);
  pulse(p + 't1', a + 0.1, a + 0.4, { until: hits.benefitOutcome - 0.2 });
  gateOn(p + 'g1', a + 0.4, hits.benefitOutcome - 0.1); gateOn(p + 'g2', a + 0.4, hits.benefitOutcome - 0.1);
  pulse(p + 't2', a + 0.4, a + 0.7, { until: hits.benefitOutcome - 0.2 });
  pulse(p + 'closed', hits.benefitOutcome - 0.5, hits.benefitOutcome, { until: hits.benefitMain - 0.05 }); padOn(p + 'closed_p', hits.benefitOutcome, hits.benefitMain - 0.05);
  gateOn(p + 'g1', hits.benefitOutcome, hits.benefitMain - 0.05);
  pulse(p + 't3', hits.benefitMain - 0.5, hits.benefitMain); padOn(p + 'ok', hits.benefitMain);
}
// stack pages: pulses leave the trunk from the active plate
const SY = WD.STACK.ys, TOP = 300;
function stackLeg(p, i, t0, t1, to) { pulse(p + 't', t0, t1, { s0: i === 0 ? 0 : SY[i] - TOP - 40, lin: false, to }); }
// beat 8 (bus): the head runs down, gap pads light as it passes
{
  const a = A(7), p = 'k_', tr = 800;
  const steps = [[a + 0.2, a + 1.3, 370], [hits.maintain - 0.2, hits.maintain + 0.5, 550], [hits.priority - 0.2, hits.priority + 0.6, 800]];
  steps.forEach(([t0, t1, s1], i) => { pulse(p + 't', t0, t1, { s0: i === 0 ? 0 : [0, 370, 550][i], send: s1, until: i === 2 ? 1e9 : 1e9 }); });
  padOn(p + 'g0', a + 1.3); padOn(p + 'g1', hits.maintain + 0.5); padOn(p + 'end', hits.priority + 0.6);
}
// beat 9 (skip): the call stops at the first gate
{
  const a = A(8), p = 'e_';
  plot([p + 'inl', p + 'g1', p + 'g2', p + 'okl', p + 'closedl', p + 'fulll'], a, 0.05, 0.35);
  padOn(p + 'in', a);
  pulse(p + 't1', a + 0.5, a + 0.9); gateOn(p + 'g1', a + 0.9, a + 3.2);
  pulse(p + 'closed', a + 1.0, a + 1.7); padOn(p + 'closed_p', a + 1.7);
}
// beat 10 (inputs -> RETURN)
{
  const a = A(9), p = 'i_', tl = 770;
  plot([p + 'ret'], a);
  const items = [[a + 0.3, 0], [hits.permission, 460], [hits.state, 640]];
  items.forEach(([t0, s0]) => { pulse(p + 't', t0, t0 + 0.75, { s0, send: tl, lin: false, until: t0 + 1.8 }); gateOn(p + 'ret', t0 + 0.7, t0 + 1.4); padOn(p + 'rett', t0 + 0.7, t0 + 1.3); });
}
// beat 11 (edge): two reasons arrive together
{
  const a = A(10), p = 'x_', tl = 770;
  plot([p + 'ret'], a);
  pulse(p + 'ta', a + 0.3, a + 1.05, { s0: 0, until: a + 2.2 }); gateOn(p + 'ret', a + 1.0, a + 1.7);
  const m = hits.manyGuards; pulse(p + 'ta', m, m + 0.75, { s0: 460, until: m + 1.8 }); pulse(p + 'tb', m + 0.25, m + 1.0, { s0: 460, until: m + 1.8, col: 's' }); gateOn(p + 'ret', m + 0.95, m + 1.6);
  const o = hits.overlapCheck; pulse(p + 'ta', o, o + 0.75, { s0: 640, until: o + 2 }); pulse(p + 'tb', o, o + 0.75, { s0: 640, until: o + 2, col: 's' }); gateOn(p + 'ret', o + 0.7, o + 1.5);
}
// beat 12 (ground): every exit reaches the same ground
{
  const a = A(11), p = 'z_';
  const ex = (t0, i) => { for (const side of ['l', 'r']) pulse(p + side + i, t0, t0 + 1.1, { until: t0 + 2.4 }); };
  ex(a + 0.5, 0); padOn(p + 'g0', a + 0.5, a + 2.4);
  ex(hits.resources + 0.2, 1); padOn(p + 'g1', hits.resources + 0.2, hits.resources + 2.4);
  plot([p + 'gl', p + 'gr'], hits.resources + 1.1, 0.1, 0.7);
  padOn(p + 'gl', hits.resources + 1.3); padOn(p + 'gr', hits.resources + 1.3);
  ex(hits.cleanup, 0); ex(hits.cleanup + 0.1, 1);
}
// beat 13 (end): the LED stays lit
{
  const a = A(12);
  pulse('o_t', a + 0.2, a + 1.1, { until: 1e9, lin: false }); pulse('o_t2', a + 1.1, a + 1.5, { until: 1e9 });
  padOn('o_ok', a + 1.1); padOn('o_led', a + 1.5);
}
// static labels of the first page: plotted from the start
['h_chip', 'h_q'].forEach(id => PLOT.push({ id, t0: -2, dur: 0.1 }));

// ---------------- evaluate the schedule at t ----------------
function labelsAt(t) {
  const L = {};
  for (const q of PLOT) { const v = ss(seg(t, q.t0, q.t0 + q.dur)) * (q.off !== undefined ? 1 - ss(seg(t, q.off, q.off + 0.05)) : 1); L[q.id] = Math.max(L[q.id] ?? 0, v); }
  return L;
}
const interval = (arr, id, t) => { let v = 0; for (const q of arr) if (q.id === id) v = Math.max(v, ss(seg(t, q.t0, q.t0 + 0.12)) * (1 - ss(seg(t, q.t1, q.t1 + 0.35)))); return v; };
const padLit = (id, t) => interval(PADON, id, t);
const gateLit = (id, t) => interval(GATEON, id, t);
function lightAt(t, sc) {
  for (const q of PUL) {
    if (t < q.t0 || t > q.until + 0.7) continue;
    const r = WD.ROUTES[q.id], len = r.m.len;
    const k = seg(t, q.t0, q.t1), e = q.lin ? k : ss(k);
    const sEnd = q.send ?? len, s0 = q.s0 ?? 0, head = s0 + (sEnd - s0) * e;
    const a = 1 - ss(seg(t, q.until, q.until + 0.6)) * 0.999;
    const on = k >= 1 ? 0.85 : 1;
    if (q.col === 's') {
      const t0 = Math.max(s0, head - 150), pts = sub(r.m, t0, head);
      if (pts.length > 1) { sc.glow.push({ pts, w: 6, a: 0.5 * a * on, c: PAL.water.g }); sc.glow.push({ pts, w: 2, a: 0.6 * a * on, c: PAL.water.h }); }
      if (k < 1 && k > 0) sc.flashes.push({ p: at(r.m, head), r: 22, a: 0.8 * a, c: PAL.water, maxPx: 36 });
    } else if (head > s0) {
      sc.dc.push({ trace: r, head, s0, a: a * on, decay: Math.max(60, (head - s0) * 0.7), floor: 0.28, v: 48, minPx: 5, maxPx: 56, headGlow: k < 1 && k > 0 });
    }
  }
  for (const id of Object.keys(WD.GATES)) {
    const g = gateLit(id, t); if (g > 0.01) sc.glow.push({ pts: WD.GATES[id].pts, w: 3, a: 0.85 * g });
  }
}
// ---------------- screen helpers (plates, text, layout registry) ----------------
let REG = [];
let CUR = null;                                       // current camera matrix
const toS = (x, y) => { const M = CUR; return [M[0] * x + M[2] * y + M[4], M[1] * x + M[3] * y + M[5]]; };
function reg(kind, id, text, x0, y0, x1, y1, group) {
  const a = toS(x0, y0), b = toS(x1, y1);
  REG.push({ kind, id, text, group, left: a[0], top: a[1], right: b[0], bottom: b[1] });
}
function plate(o) {
  const { cx, cy, w, h, alpha = 1, active = 0, id, r = 16 } = o;
  if (alpha < 0.02) return;
  const x = cx - w / 2, y = cy - h / 2;
  ctx.save(); ctx.globalAlpha = alpha;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, r);
  ctx.fillStyle = o.fill || 'rgba(2,17,10,0.90)'; ctx.fill();
  ctx.lineWidth = 2; ctx.strokeStyle = active > 0 ? amber(0.35 + 0.65 * active) : 'rgba(242,238,225,0.80)'; ctx.stroke();
  if (active > 0) { ctx.lineWidth = 6; ctx.strokeStyle = amber(0.16 * active); ctx.stroke(); }
  ctx.restore();
  reg('plate', id, '', x, y, x + w, y + h, id);
}
function wtext(str, x, y, { size = 40, weight = 600, align = 'center', mono = false, color = ink, alpha = 1, group, id } = {}) {
  if (alpha < 0.02) return;
  ctx.save(); ctx.globalAlpha = alpha;
  ctx.font = `${weight} ${size}px ${mono ? 'JetBrains' : 'Inter'}`;
  ctx.letterSpacing = mono ? '0.2px' : '0px';
  ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillStyle = color;
  ctx.fillText(str, x, y);
  const m = ctx.measureText(str);
  ctx.restore();
  reg('text', id, str, x - m.actualBoundingBoxLeft, y - m.actualBoundingBoxAscent, x + m.actualBoundingBoxRight, y + m.actualBoundingBoxDescent, group);
  return m;
}
const fit = (str, size, maxW, weight = 700) => {
  ctx.font = `${weight} ${size}px Inter`; ctx.letterSpacing = '0px';
  const w = ctx.measureText(str).width; return w > maxW ? Math.floor(size * maxW / w) : size;
};
// beat alpha: plates fade in just after the page has arrived and out before the next whip
function ba(k, t) {
  const a = k === 0 ? 1 : ss(seg(t, C[k] + 0.12, C[k] + 0.32));
  const changes = k + 1 < N && PAGE_OF[k + 1] !== PAGE_OF[k];
  const fo = k + 1 >= N ? 1e9 : changes ? C[k + 1] - 0.52 : C[k + 1] - 0.04;
  const d = changes ? 0.16 : 0.12;
  return a * (1 - ss(seg(t, fo, fo + d)));
}
function heading(P, text, al, lines) {
  const y0 = 268 + P, h = 120;
  plate({ cx: CX, cy: y0 + h / 2, w: 700, h, alpha: al, id: 'head' });
  const size = fit(text, 58, 640);
  wtext(text, CX, y0 + h / 2, { size, weight: 700, alpha: al, group: 'head', id: 'head' });
}
function strip(P, text, al, y = 418) {
  const size = fit(text, 40, 620, 650);
  ctx.font = `650 ${size}px Inter`; ctx.letterSpacing = '0px';
  const sw = Math.min(700, Math.max(420, Math.ceil(ctx.measureText(text).width) + 64));
  plate({ cx: CX, cy: y + 36 + P, w: sw, h: 72, alpha: al, id: 'strip', r: 14, fill: 'rgba(5,32,19,0.92)' });
  wtext(text, CX, y + 36 + P, { size, weight: 650, alpha: al, group: 'strip', id: 'strip' });
}
// code panel under the circuit: x 190–890, y 912–1272
function codePanel(P, header, lines, sel, al, hot) {
  const x = 190, y = 912 + P, w = 700, h = 360, pitch = 48;
  plate({ cx: CX, cy: y + h / 2, w, h, alpha: al, id: 'code', r: 18, fill: 'rgba(2,13,8,0.94)' });
  wtext(header, CX, y + 27, { size: 30, weight: 560, color: inkMuted, alpha: al, group: 'code', id: 'code' });
  ctx.save(); ctx.globalAlpha = al * 0.4; ctx.fillStyle = 'rgba(242,238,225,0.7)'; ctx.fillRect(x + 22, y + 52, w - 44, 1.5); ctx.restore();
  lines.forEach((ln, i) => {
    const ly = y + 52 + 26 + i * pitch;
    const on = sel.includes(i);
    const g = on ? (hot ? hot(i) : 1) : 0;
    if (g > 0.01) {
      ctx.save(); ctx.globalAlpha = al * g;
      ctx.fillStyle = 'rgba(255,190,84,0.20)'; ctx.beginPath(); ctx.roundRect(x + 8, ly - 22, w - 16, 44, 8); ctx.fill();
      ctx.fillStyle = amber(1); ctx.fillRect(x + 8, ly - 17, 4, 34);
      ctx.restore();
    }
    wtext(ln, x + 34, ly, { size: 38, weight: 500, align: 'left', mono: true, color: on ? '#fff3d6' : ink, alpha: al, group: 'code', id: 'code' });
  });
}
function chip(P, text, cx, cy, w, al, active = 1) {
  plate({ cx, cy: cy + P, w, h: 52, alpha: al, active, id: 'chip' + text, r: 12, fill: 'rgba(4,28,17,0.94)' });
  wtext(text, cx, cy + P, { size: 36, weight: 650, alpha: al, group: 'chip' + text, id: 'chip' + text });
}

// ---------------- the beats ----------------
const sel = (t, marks) => marks.filter(([tm]) => t >= tm).pop()[1];
function drawBeats(t) {
  const beat = C.findLastIndex(c => c <= t);
  for (let k = Math.max(0, beat - 1); k <= Math.min(N - 1, beat + 1); k++) {
    const al = ba(k, t); if (al < 0.02) continue;
    const P = PAGE_OF[k] * WD.PAGE, dx = dxOf(PAGE_OF[k]) ?? 0;
    switch (k) {
      case 0: {
        // heading block: tag + two-line title
        plate({ cx: CX, cy: 268 + 107 + P, w: 700, h: 214, alpha: al, id: 'head' });
        wtext('Ví dụ giả định', CX, 268 + 34 + P, { size: 32, weight: 600, color: inkMuted, alpha: al, group: 'head', id: 'tag' });
        wtext('Còn chỗ,', CX, 268 + 100 + P, { size: 58, weight: 700, alpha: al, group: 'head', id: 'head' });
        wtext('nhưng đã đóng', CX, 268 + 166 + P, { size: 58, weight: 700, alpha: al, group: 'head', id: 'head' });
        plate({ cx: CX, cy: 560 + P, w: 360, h: 84, alpha: al, active: padLit('h_pa', t), id: 'A', r: 14 });
        wtext('Còn chỗ', CX, 560 + P, { size: 46, weight: 650, alpha: al, group: 'A', id: 'A' });
        plate({ cx: CX, cy: 690 + P, w: 540, h: 84, alpha: al, active: padLit('h_pb', t) * 0.0, id: 'B', r: 14 });
        wtext('Đã đóng đăng ký', CX, 690 + P, { size: 46, weight: 650, alpha: al, group: 'B', id: 'B' });
        const q = padLit('h_po', t);
        plate({ cx: CX, cy: 1130 + P, w: 520, h: 100, alpha: al, active: q, id: 'Q', r: 16 });
        wtext('Kết quả nào?', CX, 1130 + P, { size: 54, weight: 700, alpha: al, group: 'Q', id: 'Q' });
        break;
      }
      case 1:
        heading(P, 'Hai tầng kiểm tra', al);
        codePanel(P, 'Điều kiện lồng nhau', code.bad, [sel(t, [[0, 1], [hits.nestedCheck, 2], [hits.nestedOK, 3]])], al);
        break;
      case 2: {
        heading(P, 'Trả về sớm', al);
        strip(P, 'Đã đóng? Trả về ngay', al);
        codePanel(P, 'Early return · trả về sớm', code.fixed, [t >= hits.closedExit ? 2 : 1], al);
        chip(P, R[0].label, -270 + dx, 700, 190, al * ss(seg(t, hits.closedExit, hits.closedExit + 0.2)));
        break;
      }
      case 3: {
        heading(P, 'Hết chỗ hay còn chỗ?', al);
        strip(P, 'Hết chỗ? Trả về', al);
        const norm = t >= hits.normalExit;
        codePanel(P, 'Các nhánh còn lại', code.fixed, [norm ? 5 : t >= hits.fullExit ? 4 : 3], al);
        const full = ss(seg(t, hits.fullExit, hits.fullExit + 0.2)) * (1 - ss(seg(t, hits.normalExit - 0.08, hits.normalExit)));
        chip(P, R[1].label, 260 + dx, 800, 170, al * full);
        chip(P, R[2].label, 190 + dx, 800, 300, al * ss(seg(t, hits.normalExit, hits.normalExit + 0.2)));
        break;
      }
      case 4: case 5: {
        const isA = k === 4;
        heading(P, isA ? 'Cùng kết quả' : 'Kiểm tra đóng trước', al);
        wtext('Trước', 650, 464 + P, { size: 36, weight: 600, color: inkMuted, alpha: al, group: 'h1', id: 'h1' });
        wtext('Sau', 816, 464 + P, { size: 36, weight: 600, color: inkMuted, alpha: al, group: 'h2', id: 'h2' });
        const rows = isA ? [R[1], R[2]] : [R[0], R[3]];
        rows.forEach((row, i) => {
          const y = WD.BENCH.rowsY[i] + P;
          plate({ cx: 355, cy: y, w: 334, h: 80, alpha: al, active: padLit(`b_p1_${i}`, t), id: 'row' + i, r: 14 });
          wtext(row.input, 355, y, { size: 42, weight: 640, alpha: al, group: 'row' + i, id: 'row' + i });
        });
        if (k === 5) {
          const s = ss(seg(t, hits.both, hits.both + 0.2));
          strip(P, 'Ưu tiên lý do đã đóng', al * s, 880);
        }
        break;
      }
      case 6: {
        heading(P, 'Lợi ích trong ví dụ', al);
        const b = t >= hits.benefitMain ? 2 : t >= hits.benefitOutcome ? 1 : 0;
        strip(P, ['Giảm độ lồng nhau', 'Dễ đọc: điều kiện cạnh kết quả', 'Nhánh hợp lệ nằm cuối hàm'][b], al);
        codePanel(P, 'Sau khi viết lại', code.fixed, [[1, 3], [1, 2], [5]][b], al);
        break;
      }
      case 7: case 9: case 10: case 11: {
        const spec = {
          7: ['Dễ bảo trì và mở rộng', ['Giảm độ phức tạp khi đọc luồng', 'Dễ bảo trì và mở rộng', 'Giữ thứ tự ưu tiên'], [hits.maintain, hits.priority]],
          9: ['Khi nào nên dùng?', ['Đầu vào không hợp lệ', 'Thiếu quyền', 'Trạng thái chưa phù hợp'], [hits.permission, hits.state]],
          10: ['Những ca cần dừng', ['Trường hợp biên (edge case)', 'Nhiều điều kiện buộc dừng', 'Kiểm ca có nhiều lý do cùng đúng'], [hits.manyGuards, hits.overlapCheck]],
          11: ['Khi nào cần cân nhắc?', ['Nhiều điểm trả về rải rác', 'Dọn tài nguyên trên mọi lối thoát', 'Python · with / try…finally'], [hits.resources, hits.cleanup]],
        }[k];
        heading(P, spec[0], al);
        const act = spec[2].filter(x => t >= x).length;
        spec[1].forEach((label, i) => {
          const g = i === act ? 1 : 0;
          const size = fit(label, 40, 590, 650);
          plate({ cx: CX, cy: WD.STACK.ys[i] + P, w: 640, h: WD.STACK.h, alpha: al, active: g, id: 'item' + i, r: 18, fill: g ? 'rgba(6,36,22,0.96)' : 'rgba(2,17,10,0.92)' });
          wtext(label, CX, WD.STACK.ys[i] + P, { size, weight: 650, alpha: al, group: 'item' + i, id: 'item' + i });
        });
        break;
      }
      case 8: {
        heading(P, 'Bỏ qua phần không cần chạy', al);
        strip(P, 'Đã đóng → bỏ qua bước sau', al);
        codePanel(P, 'Dừng trước khi kiểm tra số chỗ', code.fixed, [1, 2], al);
        break;
      }
      case 12: {
        plate({ cx: CX, cy: 640 + P, w: 660, h: 400, alpha: al, id: 'cta', r: 22 });
        wtext('Follow kênh và ấn thích', CX, 640 - 100 + P, { size: fit('Follow kênh và ấn thích', 56, 590, 710), weight: 710, alpha: al, group: 'cta', id: 'cta1' });
        wtext('để không bỏ lỡ video mới!', CX, 640 - 30 + P, { size: fit('để không bỏ lỡ video mới!', 52, 590, 660), weight: 660, alpha: al, group: 'cta', id: 'cta2' });
        ctx.save(); ctx.globalAlpha = al * 0.5; ctx.fillStyle = ink; ctx.fillRect(CX - 250, 640 + 40 + P, 500, 1.5); ctx.restore();
        wtext('Giọng đọc tạo bằng TTS (AI)', CX, 640 + 110 + P, { size: 36, weight: 540, color: inkMuted, alpha: al, group: 'cta', id: 'cta3' });
        break;
      }
    }
  }
}
// pad / gate / dim overlays drawn on top of the board (inside Board.frame -> after)
function afterFor(t) {
  return (g, M, z) => {
    g.setTransform(...M);
    // lit pads: amber disc + halo
    for (const p of WD.PADS) {
      if (!p.id) continue;
      const v = padLit(p.id, t); if (v < 0.01) continue;
      g.save(); g.globalCompositeOperation = 'lighter';
      const R = p.r * 3.2, rg = g.createRadialGradient(p.x, p.y, 0, p.x, p.y, R);
      rg.addColorStop(0, `rgba(255,236,180,${0.85 * v})`); rg.addColorStop(0.35, `rgba(255,190,84,${0.55 * v})`); rg.addColorStop(1, 'rgba(255,190,84,0)');
      g.fillStyle = rg; g.beginPath(); g.arc(p.x, p.y, R, 0, 6.2832); g.fill();
      g.restore();
    }
    // beat 9: everything behind the first gate sits dark
    const k = 8, dim = ss(seg(t, A(k) + 1.5, A(k) + 2.2)) * (1 - ss(seg(t, C[k + 1] - 0.5, C[k + 1] - 0.3)));
    if (dim > 0.01) {
      const dx = dxOf(6), oy = 6 * WD.PAGE;
      g.fillStyle = `rgba(1,9,5,${0.62 * dim})`;
      g.beginPath(); g.roundRect(-140 + dx, 644 + oy, 478, 232, 16); g.fill();
    }
    g.setTransform(1, 0, 0, 1, 0, 0);
  };
}

// ---------------- captions ----------------
function caption(t) {
  const cue = cues.find(c => c.burn && c.t0 <= t && t < c.t1); if (!cue || Q.has('nosub')) return;
  const lines = cue.text.split('\n'), h = lines.length * 48 + 24, bottom = 1436;
  const a = ss(seg(t, cue.t0, cue.t0 + 0.14)) * (1 - ss(seg(t, cue.t1 - 0.1, cue.t1)));
  const top = bottom - h;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  CUR = [1, 0, 0, 1, 0, 0];
  plate({ cx: CX, cy: top + h / 2, w: 710, h, alpha: Math.max(a, 0.001) * 0.9, id: 'caption', r: 20, fill: 'rgba(2,14,9,0.82)' });
  lines.forEach((ln, i) => wtext(ln, CX, top + 12 + 24 + i * 48, { size: 40, weight: 540, alpha: a, group: 'caption', id: 'caption' }));
}

// ---------------- frame ----------------
function boardDraw(t) {
  const cam = camAt(t), sc = { t, labels: labelsAt(t), dc: [], glow: [], flashes: [], ac: [] };
  lightAt(t, sc);
  // the connector pulse during every whip
  for (const w of WHIP) if (t >= w.t0 - 0.05 && t < w.t1 + 0.4) {
    const id = 'conn' + w.from, r = WD.ROUTES[id], k = seg(t, w.t0, w.t1 - 0.05);
    sc.dc.push({ trace: r, head: r.m.len * ss(k), s0: 0, a: 1 - ss(seg(t, w.t1, w.t1 + 0.35)), decay: 220, floor: 0.2, v: 48, minPx: 6, maxPx: 60, headGlow: k < 1 });
  }
  sc.after = afterFor(t);
  board.frame(cam, sc);
  const g = bcv.getContext('2d');
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
  ctx.drawImage(bcv, 0, 0);
  return { cam, sc };
}
const acc = new OffscreenCanvas(W, H), actx = acc.getContext('2d');
let LASTCAM = null;
window.render = t => {
  REG = [];
  const speed = whipSpeed(t), n = speed > 40 ? Math.min(20, Math.ceil(speed / 60 / 2.6)) : 1;
  let st;
  if (n <= 1) st = boardDraw(t);
  else {
    const shut = 1 / 60;
    for (let i = 0; i < n; i++) {
      st = boardDraw(t + (i / (n - 1) - 0.5) * shut);
      actx.globalAlpha = 1 / (i + 1); actx.drawImage(cv, 0, 0);
    }
    actx.globalAlpha = 1; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(acc, 0, 0);
  }
  const cam = camAt(t);
  const sp = speed > 40 ? 1 : 0;
  post(ctx, { t, dof: sp ? 0.8 : 0.45, motes: 1, px: cam.x * cam.z, py: cam.y * cam.z });
  CUR = camMatrix(cam);
  ctx.setTransform(...CUR);
  drawBeats(t);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  caption(t);
  // stroke labels (silkscreen on the board) join the layout registry for the checker
  window.__labels = board.texts(cam, st.sc);
};
window.DUR = DUR;
window.WHIPS = WHIP;
window.LAYOUT = t => {
  window.render(t);
  const out = REG.map(r => ({ ...r }));
  const labs = (window.__labels || []).filter(b => b.x1 > 0 && b.x0 < W && b.y1 > 0 && b.y0 < H);
  for (const b of labs) out.push({ kind: 'label', id: b.id, text: b.text, group: 'label:' + b.id, left: b.x0, right: b.x1, top: b.y0, bottom: b.y1 });
  return out;
};
window.TEXTS = t => {
  const L = window.LAYOUT(t);
  return L.filter(b => b.kind === 'text' || b.kind === 'label').map(b => ({ id: b.kind + ':' + b.id + ':' + (b.group || ''), text: b.text, x0: b.left, y0: b.top, x1: b.right, y1: b.bottom }));
};

// ---------------- sound events (exported by events.mjs for mix.py) ----------------
const EV = [];
for (let k = 1; k < N; k++) if (PAGE_OF[k] !== PAGE_OF[k - 1]) EV.push({ t: C[k] - 0.34, type: 'whip', k });
for (const q of GATEON) if (q.t0 >= 0) EV.push({ t: q.t0, type: 'gate', id: q.id });
for (const q of PADON) if (q.t0 >= 0) EV.push({ t: q.t0, type: q.id.endsWith('_ok') || q.id === 'n_ok' ? 'ok' : q.id.includes('closed') ? 'closed' : q.id.includes('full') ? 'full' : q.id === 'o_led' ? 'led' : 'pad', id: q.id });
for (const q of PLOT) if (q.t0 >= 0) EV.push({ t: q.t0, type: 'plot', id: q.id });
for (const q of PUL) if (q.t0 >= 0) EV.push({ t: q.t0, type: 'pulse', id: q.id, col: q.col, d: q.t1 - q.t0 });
for (let k = 0; k < N; k++) EV.push({ t: C[k], type: 'beat', k });
window.EV = EV.sort((a, b) => a.t - b.t);
window.READY = true;
