// ds04 — "Hòm thư tràn". 1080x1920, 24 fps, 82.70 s. Style: Đông Hồ woodblock (brand/styles/dong-ho).
// render(t) is a pure function of t: sheets are rebuilt lazily from t (figures at 8 fps, camera on ones), nothing depends on the order of calls.
import { clamp, lerp, ss, eio, hash } from '/core/lib.js';
import { W, H, FR, PAL, TX, mk, buildTextures, inkify, stampLayer, stampFn, drawStamp, fontB, fontT } from './print.js';
import { makeKit } from './kit.js';
import { FRONT } from './front.js';
import { PARTS } from './back.js';
import { CAST } from './cast.js';
import { DUR, Q, SUBS, TXT, events } from './story.js';
import { rainStrokes } from './props4.js';

const cv = document.getElementById('c'), ctx = cv.getContext('2d');
await document.fonts.load('400 40px Alfa', 'HÒM THƯ TRÀN LÀNG ĐÌNH SINH NGÀY THƯỜNG GIÁP HẠT PHIÊN CHỢ CÓ GIỚI HẠN QUEUE BACKLOG KHÁC VỚI LÀNG TẬP SAU');
await document.fonts.load('700 40px NotoSerif', 'Năm ấy có một nghìn người, ặ ữ ỗ ợ ỷ ẫ hòm vơi thư đến nhanh hơn đọc hôm kia khoan đã hỏng việc tồn đọng = hàng đợi dài mãi đẩy ngược để bên gửi chậm lại ×3 không ướt mưa — nhưng vẫn có thể mất Chờ đến bao giờ? · 1.000');
await document.fonts.load('600 40px NotoSerif', 'Hòm thư kho lương đầy ứ. Nhưng rồi… "khoan đã", Cái giá: người gửi phải chậm lại, và kho tốn thêm người. message backlog backpressure');
await document.fonts.load('700 40px NotoSansMono', 'arrival rate > processing rate bounded queue backpressure producer consumer ×3 Bên gửi');
buildTextures();

const NAMES = ['K', 'R', 'Y', 'G'];
const REG = { K: [0, 0], Y: [2.4, -1.6], R: [-2, 2.2], G: [1.6, 2.4] };
const SHIFT = { K: [5, -4], Y: [-6, 4], R: [5, 5], G: [-5, -4] };
const inkParams = (n, i) => ({ speck: n === 'K' ? .22 : .42, grain: n === 'K' ? .14 : .32, gx: hash(i + 1) * 300 - 150, gy: hash(i + 7) * 400 - 200, baren: n === 'K' ? .12 : .36, bx: (hash(i + 3) - .5) * 300, by: (hash(i + 5) - .5) * 300 });
const rev = (t, [a, b]) => clamp((t - a) / (b - a));
const lift = w => w <= 0 ? 1 : w >= 1 ? 0 : lerp(.8, .12, w);     // wash-out: the reveal masks only change between ~.12 and ~.8
const ctxOf = sets => Object.fromEntries(NAMES.map(n => [n, sets[n].getContext('2d')]));
const mkSets = (w = W, h = H, ox = 0, oy = 0) => { const s = {}; for (const n of NAMES) { s[n] = mk(w, h); if (ox || oy) s[n].getContext('2d').translate(-ox, -oy); } return s; };

// ───────────────────────── front sheets ─────────────────────────
class FrontRT {
  constructor(def) { this.def = def; this.raw = null; this.work = null; this.step = -1; this.last = -1; }
  ensure() {
    if (this.raw) return;
    this.raw = mkSets(); this.work = mkSets();
    const k = makeKit(ctxOf(this.raw), 0); k.opt = {}; this.def.bg(k);
  }
  update(t) {
    this.ensure(); const step = Math.floor(t * 8 + 1e-6); if (step === this.step) return; this.step = step;
    NAMES.forEach(n => { const c = this.work[n].getContext('2d'); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H); c.drawImage(this.raw[n], 0, 0); });
    const k = makeKit(ctxOf(this.work), step % 3); k.opt = {}; this.def.dyn(k, step / 8, step % 3);
    NAMES.forEach((n, i) => inkify(this.work[n], inkParams(n, i)));
  }
  release() { this.raw = this.work = null; this.step = -1; }
  // c: destination 2D context of a W x H canvas; rv: reveal per block {K,Y,R,G}; w: wash 0..1
  draw(c, t, rv, w = 0) {
    this.update(t);
    const lf = lift(w), R = n => Math.min(rv[n] ?? 1, lf);
    c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; c.clearRect(0, 0, W, H);
    c.drawImage(TX.paper, 0, 0);
    c.save(); c.beginPath(); c.rect(FR.x0, FR.y0, FR.x1 - FR.x0, FR.y1 - FR.y0); c.clip();
    for (const n of ['Y', 'G', 'R']) { c.globalAlpha = .96; stampLayer(c, this.work[n], R(n), REG[n], SHIFT[n], 'multiply'); }
    c.globalAlpha = 1; stampLayer(c, this.work.K, R('K'), REG.K, SHIFT.K);
    c.restore();
    c.save(); c.globalAlpha = .9 * (1 - w); c.drawImage(TX.fiber, 0, 0); c.restore();
    border(c, 1);
    if (this.def.tags) this.def.tags(c, t);
  }
}
function border(c, r) {
  stampFn(c, x => { x.strokeStyle = PAL.K; x.lineWidth = 8; x.strokeRect(FR.x0, FR.y0, FR.x1 - FR.x0, FR.y1 - FR.y0); x.lineWidth = 2.6; x.strokeRect(FR.x0 - 12, FR.y0 - 12, FR.x1 - FR.x0 + 24, FR.y1 - FR.y0 + 24); }, r, SHIFT.K);
}
// ───────────────────────── the back of the sheet (parts) ─────────────────────────
function stampRect(dst, src, bx, by, reveal, reg, shift, op) {
  if (reveal <= 0) return;
  dst.save(); dst.globalCompositeOperation = op;
  if (reveal >= 1) { dst.drawImage(src, bx + reg[0], by + reg[1]); dst.restore(); return; }
  const k = Math.min(12, Math.floor(reveal * 12.999)), tm = TX.tmp, x = tm.getContext('2d');
  const e = 1 - ss(clamp(reveal * 1.6));
  x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, W, H);
  x.drawImage(src, bx + reg[0] + shift[0] * e, by + reg[1] + shift[1] * e);
  x.globalCompositeOperation = 'destination-in'; x.drawImage(TX.reveal[k], 0, 0, W, H); x.globalCompositeOperation = 'source-over';
  dst.drawImage(tm, 0, 0); dst.restore();
}
class BackRT {
  constructor() { this.cache = new Map(); this.ghost = null; this.last = -1; }
  release() { this.cache.clear(); this.ghost = null; }
  partSets(p, t) {
    let key, tt;
    if (p.dyn && t >= p.dyn[0] && t <= p.dyn[1]) { const st = Math.floor(t * 8 + 1e-6); key = 'd' + st; tt = st / 8; }
    else if (p.dyn) { key = t < p.dyn[0] ? 'pre' : 'post'; tt = t < p.dyn[0] ? p.dyn[0] - .0001 : p.dyn[1] + .0001; }
    else { key = 's'; tt = p.t[0]; }
    const ck = p.id + ':' + key;
    let e = this.cache.get(ck); if (e) return e;
    if (key[0] === 'd') for (const kk of this.cache.keys()) if (kk.startsWith(p.id + ':d')) this.cache.delete(kk);
    const [x0, y0, x1, y1] = p.bbox, X0 = Math.max(0, x0), Y0 = Math.max(0, y0), X1 = Math.min(W, x1), Y1 = Math.min(H, y1);
    const sets = mkSets(X1 - X0, Y1 - Y0, X0, Y0), P = Math.floor(tt * 8 + 1e-6) % 3;
    const k = makeKit(ctxOf(sets), P); k.opt = {}; p.draw(k, tt, P);
    NAMES.forEach((n, i) => inkify(sets[n], inkParams(n, i)));
    e = { sets, X0, Y0 }; this.cache.set(ck, e); return e;
  }
  draw(c, t) {
    c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; c.clearRect(0, 0, W, H);
    c.drawImage(TX.paperBack, 0, 0);
    if (!this.ghost) this.ghost = makeGhost();
    c.save(); c.translate(W, 0); c.scale(-1, 1); c.globalCompositeOperation = 'multiply'; c.globalAlpha = .08; c.drawImage(this.ghost, 0, 0); c.restore();
    const vis = [];
    for (const p of PARTS) {
      const rin = rev(t, p.t), rout = p.out ? lift(rev(t, p.out)) : 1, r = Math.min(rin, rout);
      if (r <= 0) continue;
      vis.push({ p, r, e: this.partSets(p, t) });
    }
    c.save(); c.beginPath(); c.rect(FR.x0, FR.y0, FR.x1 - FR.x0, FR.y1 - FR.y0); c.clip();
    for (const n of ['Y', 'G', 'R']) { c.globalAlpha = .96; for (const v of vis) stampRect(c, v.e.sets[n], v.e.X0, v.e.Y0, v.r, REG[n], SHIFT[n], 'multiply'); }
    c.globalAlpha = 1; for (const v of vis) stampRect(c, v.e.sets.K, v.e.X0, v.e.Y0, v.r, REG.K, SHIFT.K, 'source-over');
    c.restore();
    c.save(); c.globalAlpha = .9; c.drawImage(TX.fiber, 0, 0); c.restore();
    border(c, 1);
    backTags(c, t);
  }
}
// the front print that shows through the back of the sheet: the village with the counting box and the sign, as it is at the end of B6 (mirrored, ~8 %)
function makeGhost() {
  const rt = new FrontRT(FRONT.adapt), g = mk(), gc = g.getContext('2d');
  rt.draw(gc, 35.4, { K: 1, Y: 1, R: 1, G: 1 }, 0); rt.release(); return g;
}

// ───────────────────────── text pieces ─────────────────────────
function wrapLines(c, text, maxW) {   // greedy wrap, then the narrowest width that keeps the same number of lines (balanced, no orphan dash)
  const words = text.split(' ');
  const greedy = W => { const L = []; let cur = ''; for (const w of words) { const t = cur ? cur + ' ' + w : w; if (c.measureText(t).width > W && cur) { L.push(cur); cur = w; } else cur = t; } L.push(cur); return L; };
  const n = greedy(maxW).length; if (n === 1) return [text];
  let lo = maxW / n * .7, hi = maxW;
  for (let i = 0; i < 14; i++) { const mid = (lo + hi) / 2; if (greedy(mid).length <= n) hi = mid; else lo = mid; }
  return greedy(hi);
}
function dblBox(c, x0, y0, w, h, fill = PAL.slip, line = PAL.K, a = 5, b = 1.8) {
  c.fillStyle = fill; c.fillRect(x0, y0, w, h);
  c.strokeStyle = line; c.lineWidth = a; c.strokeRect(x0, y0, w, h); c.lineWidth = b; c.strokeRect(x0 + 8, y0 + 8, w - 16, h - 16);
}
// small label slip (no stamp), centred at cx, cy; lines wrapped to maxW
function tagSlip(c, text, cx, cy, { size = 44, maxW = 700, weight = 700, mono = false } = {}) {
  c.save(); c.font = (mono ? `${weight} ${size}px NotoSansMono` : fontB(size, weight));
  const lines = wrapLines(c, text, maxW), lh = size * 1.28, w = Math.max(...lines.map(l => c.measureText(l).width)) + 56, h = lines.length * lh + 26;
  dblBox(c, cx - w / 2, cy - h / 2, w, h, PAL.slip, PAL.K, 4.5, 1.6);
  c.fillStyle = PAL.K; c.textAlign = 'center'; c.textBaseline = 'middle';
  lines.forEach((l, i) => c.fillText(l, cx, cy - h / 2 + 13 + lh * (i + .5) + 2));
  c.restore(); return { w, h };
}
// title plaque: Alfa Slab uppercase title (one or two lines) + optional Noto Serif sub-line, stamp tab at the left (STYLE §4)
function titlePlaque(c, titles, sub, { cx = 500, y0 = 262, stampP = 1, maxW = 800, size = 66, alfa = true } = {}) {
  c.save();
  const T = (Array.isArray(titles) ? titles : [titles]).map(s => alfa ? s.toUpperCase() : s);
  let fs = size; const fit = () => { c.font = fontT(fs); return Math.max(...T.map(s => c.measureText(s).width)); };
  while (fit() > maxW - 150 && fs > 50) fs -= 2;
  const tw = fit(); c.font = fontB(44, 700);
  const SUBL = sub ? wrapLines(c, sub, maxW - 150) : [], sw = SUBL.length ? Math.max(...SUBL.map(l => c.measureText(l).width)) : 0;
  const w = clamp(Math.max(tw, sw) + 150, 440, maxW), lh1 = fs * 1.12, h = 24 + T.length * lh1 + SUBL.length * 56 + 22, x0 = cx - w / 2;
  dblBox(c, x0, y0, w, h, PAL.slip, PAL.K, 7, 2.4);
  c.fillStyle = PAL.K; c.textAlign = 'center'; c.textBaseline = 'middle';
  const tx = x0 + 112 + (w - 112 - 28) / 2;
  c.font = fontT(fs); T.forEach((s, i) => c.fillText(s, tx, y0 + 24 + lh1 * (i + .5) + 2));
  c.font = fontB(44, 700); SUBL.forEach((l, i) => c.fillText(l, tx, y0 + 24 + T.length * lh1 + 28 + i * 56));
  c.restore(); drawStamp(c, x0 + 62, y0 + h / 2, Math.min(92, h - 34), stampP, { seed: 9 });
  return { x0, y0, w, h };
}
function subSlip(c, text) {   // subtitle: cream cartouche, double border, stamp at the left, Noto Serif 600 44 px, bottom edge anchored at y = 1460
  c.save(); c.font = fontB(44, 600);
  const lines = wrapLines(c, text, 684), lh = 58, w = clamp(Math.max(...lines.map(l => c.measureText(l).width)) + 116, 300, 800), h = lines.length * lh + 36, x0 = 500 - w / 2, y0 = 1460 - h;
  dblBox(c, x0, y0, w, h, PAL.slip, PAL.K, 5, 1.8);
  c.fillStyle = PAL.K; c.textAlign = 'center'; c.textBaseline = 'middle';
  lines.forEach((l, i) => c.fillText(l, x0 + 92 + (w - 92 - 24) / 2, y0 + 18 + lh * (i + .5) + 2));
  c.restore(); drawStamp(c, x0 + 50, y0 + h / 2, Math.min(52, h - 28), 1, { seed: 4 });
}
function closing(c, rA, rB) {   // closing_line: vermilion cartouche (B13), cream text; the two sentences print one after the other. Words flow over THREE lines (exception to the 2-line rule).
  c.save(); c.font = fontB(44, 700);
  const words = [...TXT.closing_a.split(' ').map(w => [w, 0]), ...TXT.closing_b.split(' ').map(w => [w, 1])], sp = c.measureText(' ').width, maxW = 744;
  const lines = [[]]; let cur = 0;
  for (const [w, s] of words) { const ww = c.measureText(w).width; if (cur + ww > maxW && lines[lines.length - 1].length) { lines.push([]); cur = 0; } lines[lines.length - 1].push({ w, s, ww }); cur += ww + sp; }
  const lh = 58, h = lines.length * lh + 62, y0 = 1400 - h, x0 = 100, w = 800;
  const box = x => { x.fillStyle = PAL.R; x.fillRect(x0, y0, w, h); x.strokeStyle = PAL.K; x.lineWidth = 6; x.strokeRect(x0, y0, w, h); x.strokeStyle = PAL.slip; x.lineWidth = 2.2; x.strokeRect(x0 + 10, y0 + 10, w - 20, h - 20); };
  const txt = (x, sent) => { x.font = fontB(44, 700); x.fillStyle = PAL.slip; x.textAlign = 'left'; x.textBaseline = 'middle';
    lines.forEach((ln, i) => { const tw = ln.reduce((a, o) => a + o.ww, 0) + sp * (ln.length - 1); let px = 500 - tw / 2; ln.forEach(o => { if (o.s === sent) x.fillText(o.w, px, y0 + 31 + lh * (i + .5) + 2); px += o.ww + sp; }); }); };
  stampFn(c, x => { box(x); }, Math.min(rA, 1), [4, -4]);
  stampFn(c, x => { txt(x, 0); }, rA, [4, -4]);
  stampFn(c, x => { txt(x, 1); }, rB, [4, -4]);
  c.restore(); return lines.length;
}

// ───────────────────────── composition ─────────────────────────
const SH = { A: mk(), B: mk() };
const SHc = { A: SH.A.getContext('2d'), B: SH.B.getContext('2d') };
const rts = {};
const front = (id, key = id) => (rts[key] ||= new FrontRT(FRONT[id]));
let back = null;
const used = new Set();
const revs = (t, win) => Object.fromEntries(NAMES.map(n => [n, rev(t, win[n])]));
const FULL = { K: 1, Y: 1, R: 1, G: 1 };
const GAPX = 1080 + 40;

function sheetFront(slot, key, id, t, rv, w) {
  const rt = front(id, key); used.add(key); rt.draw(SHc[slot], t, rv, w);
  return { canvas: SH[slot], cam: FRONT[id].cam(t) };
}
function sheetBack(slot, t) {
  back ||= new BackRT(); used.add('back'); back.draw(SHc[slot], t); return { canvas: SH[slot], cam: { s: 1, fx: 540, fy: 960 } };
}
function sheetBlank(slot) {
  const c = SHc[slot]; c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; c.clearRect(0, 0, W, H);
  c.drawImage(TX.paper, 0, 0); c.save(); c.globalAlpha = .9; c.drawImage(TX.fiber, 0, 0); c.restore(); border(c, 1);
  return { canvas: SH[slot], cam: { s: 1, fx: 540, fy: 960 } };
}
function place(sh, dx = 0, sx = 1) {
  const { s, fx, fy } = sh.cam;
  ctx.save(); ctx.translate(W / 2 + dx, H / 2); ctx.scale(sx, 1); ctx.scale(s, s); ctx.translate(-fx, -fy);
  ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high'; ctx.drawImage(sh.canvas, 0, 0); ctx.restore();
  if (Math.abs(sx) < .985) {   // the thickness of the paper edge when the sheet is turned (2D, no perspective)
    const hw = W / 2 * s * Math.abs(sx); ctx.fillStyle = '#b9ab8a';
    [-1, 1].forEach(sd => ctx.fillRect(W / 2 + dx + sd * hw - (sd < 0 ? 0 : 4), 0, 4, H));
  }
}

function frameScene(t) {
  used.clear();
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.fillStyle = PAL.paper; ctx.fillRect(0, 0, W, H);
  const slide = (win, aKey, aId, bKey, bId, aRv = FULL) => {
    const u = eio(rev(t, win));
    place(sheetFront('A', aKey, aId, t, aRv, 0), -u * GAPX);
    if (u > 0) place(sheetFront('B', bKey, bId, t, FULL, 0), (1 - u) * GAPX);
  };
  // — B1 → B2 → ... → B6: the front sheets slide in from the right, always in the gap between two beats —
  if (t < Q.slide12[1]) return slide(Q.slide12, 'hook', 'hook', 'send', 'send', revs(t, { K: [-1, 0], Y: Q.printY, R: Q.printR, G: Q.printG }));
  if (t < Q.slide23[1]) return slide(Q.slide23, 'send', 'send', 'calm', 'calm');
  if (t < Q.slide34[1]) return slide(Q.slide34, 'calm', 'calm', 'gap', 'gap');
  if (t < Q.slide45[1]) return slide(Q.slide45, 'gap', 'gap', 'overflow', 'overflow');
  if (t < Q.slide56[1]) return slide(Q.slide56, 'overflow', 'overflow', 'adapt', 'adapt');
  // — the village adapts, then the sheet is turned over (2D: scaleX 1 → 0, the back opens 0 → 1) —
  if (t < Q.flip1[0]) { place(sheetFront('A', 'adapt', 'adapt', t, FULL, 0)); return; }
  if (t < Q.flip1[1]) {
    if (t < Q.flip1mid) place(sheetFront('A', 'adapt', 'adapt', t, FULL, 0), 0, 1 - eio(rev(t, [Q.flip1[0], Q.flip1mid])));
    else place(sheetBack('A', t), 0, eio(rev(t, [Q.flip1mid, Q.flip1[1]])));
    return;
  }
  if (t < Q.flip2[0]) { place(sheetBack('A', t)); return; }
  // — B12 → B13: turned back —
  if (t < Q.flip2[1]) {
    if (t < Q.flip2mid) place(sheetBack('A', t), 0, 1 - eio(rev(t, [Q.flip2[0], Q.flip2mid])));
    else place(sheetFront('A', 'adapt', 'adapt', t, FULL, 0), 0, eio(rev(t, [Q.flip2mid, Q.flip2[1]])));
    return;
  }
  // — B13 → B14: slide to the night market —
  if (t < Q.slide7[1]) return slide(Q.slide7, 'adapt', 'adapt', 'night', 'night');
  // — B14 → B15: the print goes back to paper; the blank sheet with the seal —
  if (t < Q.rinse[1]) { place(sheetFront('A', 'night', 'night', t, FULL, rev(t, Q.rinse))); ctx.save(); ctx.globalAlpha = ss(rev(t, [Q.rinse[0] + .05, Q.rinse[1]])) * .85; ctx.fillStyle = PAL.paper; ctx.fillRect(0, 0, W, H); ctx.restore(); return; }
  place(sheetBlank('A'));
}

// ───────────────────────── labels drawn on the back of the sheet ─────────────────────────
function backTags(c, t) {
  const tag = (text, cx, cy, tin, tout, o = {}) => {
    const r = Math.min(rev(t, [tin, tin + .3]), tout ? lift(rev(t, [tout, tout + .3])) : 1);
    if (r > 0) stampFn(c, x => tagSlip(x, text, cx, cy, o), r, [4, -4]);
  };
  tag(TXT.sender_label, 190, 652, Q.senderTag, Q.out10[0], { size: 44 });
  tag(TXT.producer_tag, 222, 652, Q.producerIn[0], Q.out11[0], { mono: true, size: 44 });
  tag(TXT.consumer_tag, 650, 566, Q.consumer1[0] + .05, Q.out11[0], { mono: true, size: 44 });
  tag(TXT.consumer_count, 850, 566, Q.count, Q.out11[0], { mono: true, size: 44 });
  if (t >= Q.rain12[0] && t < Q.rain12[1] + .2) rainStrokes(c, t, { x0: 100, y0: 450, x1: 900, y1: 1060, n: 50, alpha: .55, stopBoxes: [[300, 420, 700, 920]] });
}

// ───────────────────────── overlays in screen space ─────────────────────────
const split = (s, sep) => { const i = s.indexOf(sep); return i < 0 ? [s, null] : [s.slice(0, i + (sep === ': ' ? 1 : 0)), s.slice(i + sep.length)]; };
const PL = [   // title plaques: [from, to, text, split separator, opts]
  [Q.hookPlaque[0], 3.12, TXT.hook_text, ' — ', {}],
  [Q.headNormal[0], 14.40, TXT.head_normal, ' — ', {}],
  [Q.headGap[0], 19.75, TXT.head_gap, ' — ', {}],
  [Q.headOver[0], 26.00, TXT.head_overflow, ' — ', {}],
  [Q.headBox[0], 35.85, TXT.head_box, ' — ', {}],
  [Q.backTitle[0], 41.11, TXT.backlog_title, ' — ', {}],
  [Q.differsLabel[0], 71.91, TXT.differs_label, ': ', { y0: 960 }],
  [Q.nextPlaque[0], 78.91, TXT.next_ep, ': ', { maxW: 800 }],
];
// label plaque on the back: a mono term (English, kept as is; split at " > " into two lines when too long) + an optional drawn arrow + gloss lines
function labelPlaque(c, term, gloss, { bottom = 1318, stampP = 1, arrow = false } = {}) {   // bottom edge anchored at y = 1318, above the subtitle
  c.save();
  const TL = term.length > 18 && term.includes(' > ') ? [term.slice(0, term.indexOf(' > ')), term.slice(term.indexOf(' > ') + 1)] : [term];
  c.font = `700 48px NotoSansMono`; const tw = Math.max(...TL.map(l => c.measureText(l).width));
  c.font = fontB(44, 600); const GL = wrapLines(c, gloss, 640), lw = Math.max(...GL.map(l => c.measureText(l).width));
  const w = clamp(Math.max(tw, lw) + 210, 460, 800), tlh = 58, lh = 56, ah = arrow ? 50 : 0, h = 24 + TL.length * tlh + ah + GL.length * lh + 26, x0 = 500 - w / 2, y0 = bottom - h;
  dblBox(c, x0, y0, w, h, PAL.slip, PAL.K, 7, 2.4);
  c.fillStyle = PAL.K; c.textAlign = 'center'; c.textBaseline = 'middle';
  const tx = x0 + 112 + (w - 112 - 28) / 2;
  c.font = `700 48px NotoSansMono`; TL.forEach((l, i) => c.fillText(l, tx, y0 + 24 + tlh * (i + .5) + 2));
  const ay = y0 + 24 + TL.length * tlh + ah / 2;
  if (arrow) { c.strokeStyle = PAL.K; c.lineWidth = 6; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); c.moveTo(tx, ay - 18); c.lineTo(tx, ay + 16); c.moveTo(tx - 14, ay + 3); c.lineTo(tx, ay + 18); c.lineTo(tx + 14, ay + 3); c.stroke(); }
  c.font = fontB(44, 600); GL.forEach((l, i) => c.fillText(l, tx, y0 + 24 + TL.length * tlh + ah + lh * (i + .5) + 2));
  c.restore(); drawStamp(c, x0 + 62, y0 + h / 2, Math.min(92, h - 34), stampP, { seed: 9 });
}
const LP = [   // [from, to, term, gloss, opts]
  [Q.rateLabel[0], 47.51, TXT.rate_term, TXT.rate_gloss, { arrow: true }],
  [Q.boundedLabel[0], 53.16, TXT.bounded_term, TXT.bounded_gloss, {}],
  [Q.bpLabel[0], 58.26, TXT.bp_term, TXT.bp_gloss, {}],
];
// B2 cartouche: the village (Alfa) with a sub-line (the population and the one reader, wrapped)
function village(c, rT, rP) {
  c.save();
  c.font = fontT(64); const tw = c.measureText(TXT.village_name.toUpperCase()).width;
  c.font = fontB(44, 700); const SL = TXT.village_stats.split(' · '), fw = Math.max(...SL.map(l => c.measureText(l).width));
  const w = clamp(Math.max(tw, fw) + 150, 440, 800), y0 = 262, h = 24 + 72 + SL.length * 66 + 22, x0 = 500 - w / 2, tx = x0 + 112 + (w - 112 - 28) / 2;
  stampFn(c, x => {
    dblBox(x, x0, y0, w, h, PAL.slip, PAL.K, 7, 2.4); x.fillStyle = PAL.K; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.font = fontT(64); x.fillText(TXT.village_name.toUpperCase(), tx, y0 + 24 + 36 + 2);
  }, rT, [4, -4]);
  drawStamp(c, x0 + 62, y0 + h / 2, Math.min(92, h - 34), clamp((rT - .3) / .5), { seed: 9 });
  if (rP > 0) stampFn(c, x => { x.font = fontB(44, 700); x.fillStyle = PAL.K; x.textAlign = 'center'; x.textBaseline = 'middle'; SL.forEach((l, i) => x.fillText(l, tx, y0 + 24 + 72 + 29 + 2 + i * 66)); x.fillStyle = PAL.K; x.beginPath(); x.arc(tx, y0 + 24 + 72 + 29 + 2 + 33, 5.5, 0, 7); x.fill(); }, rP, [4, -4]);
  c.restore();
}
function subTopAt(t) {   // top edge of the subtitle slip showing at time t (3-line slips are taller)
  const s = SUBS.find(u => t >= u.t0 && t < u.t1); if (!s) return 1400;
  ctx.save(); ctx.font = fontB(44, 600); const n = wrapLines(ctx, s.text, 684).length; ctx.restore(); return 1460 - (n * 58 + 36);
}
function overlays(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
  // B2: village cartouche (3.3 -> 11.6)
  if (t >= Q.villagePlaque[0] && t < 11.62) {
    const pin = ss(rev(t, [Q.villagePlaque[0], Q.villagePlaque[0] + .3])), pout = rev(t, [11.47, 11.62]);
    ctx.save(); ctx.globalAlpha = pin * (1 - pout); ctx.translate(0, (1 - pin) * -26);
    village(ctx, rev(t, [Q.villagePlaque[0], Q.villagePlaque[0] + .3]), rev(t, [Q.statsLine, Q.statsLine + .3])); ctx.restore();
  }
  for (const [a, b, text, sep, o] of PL) {
    const [title, sub] = sep ? split(text, sep) : [text, null];
    const pin = ss(rev(t, [a, a + .3])), pout = rev(t, [b - .15, b]);
    if (pin <= 0 || pout >= 1) continue;
    ctx.save(); ctx.globalAlpha = pin * (1 - pout); ctx.translate(0, (1 - pin) * -26);
    titlePlaque(ctx, [title], sub, { ...o, stampP: rev(t, [a + .25, a + .45]) }); ctx.restore();
  }
  for (const [a, b, term, gloss, o] of LP) {
    const pin = ss(rev(t, [a, a + .3])), pout = rev(t, [b - .15, b]);
    if (pin <= 0 || pout >= 1) continue;
    ctx.save(); ctx.globalAlpha = pin * (1 - pout); ctx.translate(0, (1 - pin) * -26); labelPlaque(ctx, term, gloss, { ...o, bottom: Math.min(1318, subTopAt(t) - 22), stampP: rev(t, [a + .25, a + .45]) }); ctx.restore();
  }
  // B13: closing cartouche + seal in the corner of the print
  const rA = rev(t, Q.closeA), rB = rev(t, Q.closeB);
  if (rA > 0 && t < Q.slide7[0] + .45) { const out = rev(t, [Q.slide7[0] + .06, Q.slide7[0] + .3]); ctx.save(); ctx.globalAlpha = 1 - out; closing(ctx, rA, rB); ctx.restore(); }
  if (t >= Q.seal13[0] && t < Q.slide7[0] + .45) { const out = rev(t, [Q.slide7[0] + .06, Q.slide7[0] + .3]); ctx.save(); ctx.globalAlpha = 1 - out; drawStamp(ctx, 190, 340, 118, rev(t, Q.seal13), { seed: 4 }); ctx.restore(); }
  // B15: only the seal and the disclaimer
  if (t >= Q.sealEnd[0]) {
    drawStamp(ctx, 540, 760, 190, rev(t, Q.sealEnd), { seed: 4 });
    const r = rev(t, [Q.disclaim[0], Q.disclaim[0] + .35]);
    if (r > 0) stampFn(ctx, x => disclaimer(x), r, [4, -4]);
  }
  // subtitles (never zoomed)
  for (const s of SUBS) {
    if (t < s.t0 || t >= s.t1) continue;
    const next = SUBS.find(n => n.t0 >= s.t1 - .01 && n.t0 - s.t1 < .06), fade = next ? 0 : rev(t, [s.t1 - .15, s.t1]);
    const r = rev(t, [s.t0, s.t0 + .2]); if (fade >= 1) continue;
    ctx.save(); ctx.globalAlpha = 1 - fade; stampFn(ctx, x => subSlip(x, s.text), r, [4, -4]); ctx.restore();
  }
}
function disclaimer(x) {
  x.save(); x.font = fontB(44, 700);
  const l1 = TXT.disclaimer_fiction, l2 = TXT.disclaimer_tts, wmax = Math.max(x.measureText(l1).width, x.measureText(l2).width), w = Math.min(800, wmax + 80), lh = 62, h = 2 * lh + 48, x0 = 500 - w / 2, y0 = 950;
  dblBox(x, x0, y0, w, h, PAL.slip, PAL.K, 6, 2);
  x.fillStyle = PAL.K; x.textAlign = 'center'; x.textBaseline = 'middle';
  [l1, l2].forEach((l, i) => x.fillText(l, 500, y0 + 24 + lh * (i + .5) + 2));
  x.restore();
}

// ───────────────────────── entry points ─────────────────────────
window.DUR = DUR;
window.EV = events();
window.render = t => {
  frameScene(t); backTagsHook(t); overlays(t);
  // free sheets that were not drawn this frame (keeps a worker's memory to ~2 scenes)
  for (const k of Object.keys(rts)) if (!used.has(k)) rts[k].release();
  if (back && !used.has('back')) { back.release(); back = null; }
};
function backTagsHook() {}
window.READY = true;
