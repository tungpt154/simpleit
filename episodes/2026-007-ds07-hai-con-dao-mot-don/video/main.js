// ds07 — "Hai con dao cho một đơn hàng". 1080x1920, 24 fps, 83.71 s. Style: Đông Hồ woodblock (brand/styles/dong-ho).
// render(t) is a pure function of t: sheets are rebuilt lazily from t (figures at 8 fps, camera on ones), nothing depends on the order of calls.
import { clamp, lerp, ss, eio, hash } from '/core/lib.js';
import { W, H, FR, PAL, TX, mk, buildTextures, inkify, stampLayer, stampFn, drawStamp, fontB, fontT } from './print.js';
import { makeKit } from './kit.js';
import { FRONT } from './front.js';
import { PARTS } from './back.js';
import { CAST } from './cast.js';
import { DUR, Q, SUBS, TXT, events } from './story.js';

const cv = document.getElementById('c'), ctx = cv.getContext('2d');
const ALL = [...Object.values(TXT), ...SUBS.map(s => s.text)].join(' ') + ' ⚠ ≠ → ? ! × = + ✓ ✗ … “ ” — 0123456789';
await document.fonts.load('400 40px Alfa', ALL.toUpperCase());
await document.fonts.load('700 40px NotoSerif', ALL);
await document.fonts.load('600 40px NotoSerif', ALL);
await document.fonts.load('700 40px NotoSansMono', ALL);
await document.fonts.load('italic 600 40px NotoSerif', ALL);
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
// the front print that shows through the back of the sheet: the forge yard with bác Thiết at the ledger, as it is at the end of B6 (mirrored, ~8 %)
function makeGhost() {
  const rt = new FrontRT(FRONT.G2), g = mk(), gc = g.getContext('2d');
  rt.draw(gc, Q.flipA[0] - .1, { K: 1, Y: 1, R: 1, G: 1 }, 0); rt.release(); return g;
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
function titlePlaque(c, titles, sub, { cx = 500, y0 = 262, stampP = 1, maxW = 800, size = 66, alfa = true, warn = false } = {}) {
  c.save();
  const T = (Array.isArray(titles) ? titles : [titles]).map(s => alfa ? s.toUpperCase() : s);
  let fs = size; const fit = () => { c.font = fontT(fs); return Math.max(...T.map(s => c.measureText(s).width)); };
  while (fit() > maxW - 150 && fs > 50) fs -= 2;
  const tw = fit(); c.font = fontB(44, 700);
  const SUBL = sub ? wrapLines(c, sub, maxW - 150) : [], sw = SUBL.length ? Math.max(...SUBL.map(l => c.measureText(l).width)) : 0;
  const ex = warn ? 80 : 0, w = clamp(Math.max(tw, sw + ex) + 150, 440, maxW), lh1 = fs * 1.12, h = 24 + T.length * lh1 + SUBL.length * 56 + 22, x0 = cx - w / 2;
  dblBox(c, x0, y0, w, h, PAL.slip, PAL.K, 7, 2.4);
  c.fillStyle = PAL.K; c.textAlign = 'center'; c.textBaseline = 'middle';
  const tx = x0 + 112 + (w - 112 - 28) / 2;
  c.font = fontT(fs); T.forEach((s, i) => c.fillText(s, tx, y0 + 24 + lh1 * (i + .5) + 2));
  c.font = fontB(44, 700); SUBL.forEach((l, i) => c.fillText(l, tx + ex / 2, y0 + 24 + T.length * lh1 + 28 + i * 56));
  if (warn) { c.save(); c.translate(tx - sw / 2 - ex / 2 - 18, y0 + 24 + T.length * lh1 + 28); c.fillStyle = PAL.K; warnItem.draw(c, 0, 0); c.restore(); }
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
// rich text rows for the cards: segments in Noto Serif 600 or Noto Sans Mono; the glyphs Noto Serif lacks (≠ ≈ →) and "p99.9" are set in the mono font
const SERIF = () => fontB(44, 600), MONO = () => '700 44px NotoSansMono';
function segs(text, mono = false) {
  if (mono) return [{ s: text, f: 'mono' }];
  return text.split(/([≠≈→]|p99\.9)/).filter(Boolean).map(s => ({ s, f: /^([≠≈→]|p99\.9)$/.test(s) ? 'mono' : 'serif' }));
}
function rowW(c, row) { let w = 0; for (const g of row) { if (g.f === 'arrow') w += 56; else { c.font = g.f === 'mono' ? MONO() : SERIF(); w += c.measureText(g.s).width; } } return w; }
function drawRow(c, row, cx, cy) {
  let x = cx - rowW(c, row) / 2; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillStyle = PAL.K;
  for (const g of row) {
    if (g.f === 'arrow') { c.save(); c.strokeStyle = PAL.K; c.lineWidth = 6; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); c.moveTo(x + 4, cy); c.lineTo(x + 38, cy); c.moveTo(x + 24, cy - 12); c.lineTo(x + 38, cy); c.lineTo(x + 24, cy + 12); c.stroke(); c.restore(); x += 56; }
    else { c.font = g.f === 'mono' ? MONO() : SERIF(); c.fillText(g.s, x, cy + 2); x += c.measureText(g.s).width; }
  }
}
function wrapRich(c, text, maxW) {   // greedy word wrap on mixed fonts
  const words = text.split(' '), L = []; let cur = [];
  for (const w of words) { const t = [...cur, w]; if (rowW(c, segs(t.join(' '))) > maxW && cur.length) { L.push(cur.join(' ')); cur = [w]; } else cur = t; }
  L.push(cur.join(' ')); return L.map(l => segs(l));
}
// card: cream plaque with the double border; rows = arrays of segments; stamp tab at the left (optional); top y0 or bottom edge
function card(c, rows, { y0 = null, bottom = null, stamp = true, stampP = 1, maxW = 800, minW = 300, cx = 500 } = {}) {
  c.save();
  const rh = 56, tw = Math.max(...rows.map(r => rowW(c, r))), pad = stamp ? 210 : 80, w = clamp(tw + pad, minW, maxW), h = 22 + rows.length * rh + 22, x0 = cx - w / 2;
  const y = y0 ?? (bottom - h);
  dblBox(c, x0, y, w, h, PAL.slip, PAL.K, stamp ? 7 : 5, 2.2);
  const tx = stamp ? x0 + 112 + (w - 112 - 28) / 2 : cx;
  rows.forEach((r, i) => drawRow(c, r, tx, y + 22 + rh * (i + .5)));
  c.restore(); if (stamp) drawStamp(c, x0 + 62, y + h / 2, Math.min(92, h - 30), stampP, { seed: 9 });
  return { x0, y, w, h };
}
function closing(c, rA, rB) {   // closing_line: vermilion cartouche (B11), cream text; the second sentence prints in later, inside the same cartouche
  c.save(); c.font = fontB(44, 700);
  const A = wrapLines(c, TXT.closing_a, 720), B = wrapLines(c, TXT.closing_b, 720), lh = 58, n = A.length + B.length, h = n * lh + 62, y0 = 1400 - h, x0 = 100, w = 800;
  stampFn(c, x => {
    x.fillStyle = PAL.R; x.fillRect(x0, y0, w, h); x.strokeStyle = PAL.K; x.lineWidth = 6; x.strokeRect(x0, y0, w, h); x.strokeStyle = PAL.slip; x.lineWidth = 2.2; x.strokeRect(x0 + 10, y0 + 10, w - 20, h - 20);
    x.font = fontB(44, 700); x.fillStyle = PAL.slip; x.textAlign = 'center'; x.textBaseline = 'middle';
    A.forEach((l, i) => x.fillText(l, 500, y0 + 31 + lh * (i + .5) + 2));
  }, rA, [4, -4]);
  stampFn(c, x => {
    x.font = fontB(44, 700); x.fillStyle = PAL.slip; x.textAlign = 'center'; x.textBaseline = 'middle';
    B.forEach((l, i) => x.fillText(l, 500, y0 + 31 + lh * (A.length + i + .5) + 2));
  }, rB, [4, -4]);
  c.restore(); return { y0, h };
}
// a one-row plaque: items = [{ w, draw(c, x, cy) }]; same frame and stamp tab as titlePlaque
function rowPlaque(c, items, { cx = 500, y0 = 262, stampP = 1, maxW = 800, gap = 18 } = {}) {
  c.save();
  const total = items.reduce((a, it) => a + it.w, 0) + gap * (items.length - 1), w = clamp(total + 150, 440, maxW), h = 120, x0 = cx - w / 2;
  dblBox(c, x0, y0, w, h, PAL.slip, PAL.K, 7, 2.4);
  let x = x0 + 112 + (w - 112 - 28 - total) / 2; const cy = y0 + h / 2 + 2;
  c.fillStyle = PAL.K; c.textAlign = 'left'; c.textBaseline = 'middle';
  for (const it of items) { it.draw(c, x, cy); x += it.w + gap; }
  c.restore(); drawStamp(c, x0 + 62, y0 + h / 2, Math.min(92, h - 34), stampP, { seed: 9 });
}
const textItem = (c, text, font) => { c.save(); c.font = font; const w = c.measureText(text).width; c.restore(); return { w, draw: (cc, x, cy) => { cc.font = font; cc.fillText(text, x, cy); } }; };
const warnItem = { w: 66, draw: (c, x, cy) => {   // ⚠ drawn as a shape: a triangle with an exclamation mark, ink only
  c.save(); c.strokeStyle = PAL.K; c.fillStyle = PAL.K; c.lineWidth = 6.5; c.lineJoin = 'round'; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x + 33, cy - 31); c.lineTo(x + 63, cy + 25); c.lineTo(x + 3, cy + 25); c.closePath(); c.stroke();
  c.beginPath(); c.moveTo(x + 33, cy - 12); c.lineTo(x + 33, cy + 7); c.stroke(); c.beginPath(); c.arc(x + 33, cy + 16, 3.3, 0, 7); c.fill(); c.restore();
} };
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
const paperVeil = (a) => { ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = PAL.paper; ctx.fillRect(0, 0, W, H); ctx.restore(); };

function frameScene(t) {
  used.clear();
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.fillStyle = '#b4a684'; ctx.fillRect(0, 0, W, H);   // the board behind the sheets
  const slide = (win, aId, bId, aRv = FULL) => {
    const u = eio(rev(t, win));
    place(sheetFront('A', aId, aId, t, aRv, 0), -u * GAPX);
    if (u > 0) place(sheetFront('B', bId, bId, t, FULL, 0), (1 - u) * GAPX);
  };
  const one = (id, rv = FULL, w = 0) => place(sheetFront('A', id, id, t, rv, w));
  // — B1 → B2 → B3 → B4 → B5 → B6: the front sheets slide in from the right, always in the gap between two beats —
  if (t < Q.slide12[1]) return slide(Q.slide12, 'A', 'B', revs(t, { K: [-1, 0], Y: Q.printY, R: Q.printR, G: Q.printG }));
  if (t < Q.slide23[1]) return slide(Q.slide23, 'B', 'G1');
  if (t < Q.slide34[0]) return one('G1');
  if (t < Q.slide34[1]) return slide(Q.slide34, 'G1', 'K');
  if (t < Q.slide45[0]) return one('K');
  if (t < Q.slide45[1]) return slide(Q.slide45, 'K', 'R');
  if (t < Q.slide5s[0]) return one('R');
  if (t < Q.slide5s[1]) return slide(Q.slide5s, 'R', 'S');
  if (t < Q.slide6ab[0]) return one('S');
  if (t < Q.slide6ab[1]) return slide(Q.slide6ab, 'S', 'G2');
  if (t < Q.flipA[0]) return one('G2');
  // — the sheet is turned over (2D: scaleX 1 → 0, the back opens 0 → 1) —
  if (t < Q.flipA[1]) {
    if (t < Q.flipAmid) place(sheetFront('A', 'G2', 'G2', t, FULL, 0), 0, 1 - eio(rev(t, [Q.flipA[0], Q.flipAmid])));
    else place(sheetBack('A', t), 0, eio(rev(t, [Q.flipAmid, Q.flipA[1]])));
    return;
  }
  if (t < Q.flipB[0]) { place(sheetBack('A', t)); return; }
  // — B13: turned back to the front —
  if (t < Q.flipB[1]) {
    if (t < Q.flipBmid) place(sheetBack('A', t), 0, 1 - eio(rev(t, [Q.flipB[0], Q.flipBmid])));
    else place(sheetFront('A', 'L', 'L', t, FULL, 0), 0, eio(rev(t, [Q.flipBmid, Q.flipB[1]])));
    return;
  }
  if (t < Q.slide7[0]) return one('L');
  // — B13 → B14: slide to the bridge —
  if (t < Q.slide7[1]) return slide(Q.slide7, 'L', 'N');
  // — B14 → outro: the print goes back to paper; the blank sheet with the seal —
  if (t < Q.rinse[1]) { place(sheetFront('A', 'N', 'N', t, FULL, rev(t, Q.rinse))); paperVeil(ss(rev(t, [Q.rinse[0] + .05, Q.rinse[1]])) * .85); return; }
  place(sheetBlank('A'));
}

// ───────────────────────── labels drawn on the back of the sheet ─────────────────────────
// ONE slip holds the key and the "minh hoạ" note: they print in one reveal and leave together (storyboard B8)
function keyBlock(c) {
  c.save();
  c.font = 'italic 600 44px NotoSerif';
  const note = wrapLines(c, TXT.key_note, 740), lh = 56, x0 = 100, w = 800, y0 = 456, h = 24 + 60 + note.length * lh + 20;
  dblBox(c, x0, y0, w, h, PAL.slip, PAL.K, 6, 2);
  c.fillStyle = PAL.K; c.textAlign = 'center'; c.textBaseline = 'middle';
  c.font = '700 44px NotoSansMono'; c.fillText(TXT.key_header, 500, y0 + 24 + 30 + 2);
  c.font = 'italic 600 44px NotoSerif'; note.forEach((l, i) => c.fillText(l, 500, y0 + 24 + 60 + lh * (i + .5) + 2));
  c.restore();
}
function backTags(c, t) {
  const tag = (text, cx, cy, tin, tout, o = {}) => {
    const r = Math.min(rev(t, [tin, tin + .3]), tout ? lift(rev(t, [tout, tout + .3])) : 1);
    if (r > 0) stampFn(c, x => tagSlip(x, text, cx, cy, o), r, [4, -4]);
  };
  const txt = (text, cx, cy, tin, tout, font, color = PAL.K) => {
    const r = Math.min(rev(t, [tin, tin + .2]), tout ? lift(rev(t, [tout, tout + .3])) : 1);
    if (r > 0) stampFn(c, x => { x.font = font; x.fillStyle = color; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(text, cx, cy + 3); }, r, [4, -4]);
  };
  // B7: the labels over the three knives
  tag(TXT.x1, 190, 660, Q.lab1[0], Q.out7[0], { mono: true, size: 44, maxW: 200 });
  tag(TXT.x2, 500, 660, Q.lab2[0], Q.out7[0], { mono: true, size: 44, maxW: 200 });
  tag(TXT.x3, 810, 660, Q.lab3[0], Q.out7[0], { mono: true, size: 44, maxW: 200 });
  // B8: the key block (header + note, ONE slip) and the two side tags
  { const r = Math.min(rev(t, [Q.keyBlock[0], Q.keyBlock[1]]), lift(rev(t, [Q.out8[0], Q.out8[0] + .3]))); if (r > 0) stampFn(c, x => keyBlock(x), r, [4, -4]);
    // the red underline under the key (the one red accent of this stretch), drawn over the slip
    const u = Math.min(rev(t, Q.underline), lift(rev(t, [Q.underlineOff[0], Q.underlineOff[1]])));
    if (u > 0 && r > 0) stampFn(c, x => { x.fillStyle = PAL.R; x.fillRect(632, 538, 192, 8); }, u, [4, -4]); }
  tag(TXT.sender_tag, 180, 1054, Q.who8[1] - .1, Q.out8[0], { size: 44 });
  tag(TXT.receiver_tag, 750, 1054, Q.recv8[1] - .1, Q.out8[0], { size: 44 });
  // B10: the two rows of the debt book
  for (const [y, lab, ts, rowIn, vals] of [[660, TXT.set_row, [Q.a1, Q.a2, Q.a3], Q.rowA, [TXT.v10, TXT.v10, TXT.v10]], [900, TXT.add_row, [Q.b1, Q.b2, Q.b3], Q.rowB, [TXT.v10, TXT.v20, TXT.v30]]]) {
    txt(lab, 204, y, rowIn[0] + .1, Q.out10[0], '700 64px NotoSansMono');
    ts.forEach((tt, i) => txt(vals[i], [395, 545, 695][i], y, tt + .08, Q.out10[0], '700 64px NotoSansMono'));
  }
  // B11: the three labels
  tag(TXT.alo_term, 640, 540, Q.aloLabel[0], Q.out11[0], { mono: true, size: 44, maxW: 420 });
  tag(TXT.dup_skip, 640, 760, Q.dupLabel[0], Q.out11[0], { size: 44, maxW: 420 });
  tag(TXT.eff_term, 620, 962, Q.effLabel[0], Q.out11[0], { mono: true, size: 44, maxW: 520 });
}

// ───────────────────────── overlays in screen space ─────────────────────────
const split = (s, sep) => { const i = s.indexOf(sep); return i < 0 ? [s, null] : [s.slice(0, i), s.slice(i + sep.length)]; };
const PL = [   // title plaques: [from, to, text, split separator, opts]
  [Q.hookPlaque[0], 1.84, TXT.hook_text, ' — ', {}],
  [Q.headResend[0], 10.62, TXT.head_resend, ' — ', {}],
  [Q.headStore[0], 14.50, TXT.head_store, ' — ', {}],
  [Q.headRain[0], 18.00, TXT.head_rain, ' — ', {}],
  [Q.headKeyRule[0], 31.10, TXT.head_key_rule, ' — ', {}],
  [Q.idemTitle[0], 36.66, TXT.idem_title, ' — ', {}],
  [Q.keyTitle[0], 44.60, TXT.key_title, ' — ', {}],
  [Q.dedupTitle[0], 51.62, TXT.dedup_title, ' — ', { alfa: false }],
  [Q.naturalTitle[0], 57.04, TXT.natural_title, ' — ', { alfa: false }],
  [Q.onceTitle[0], 63.34, TXT.once_title, ' — ', { warn: true }],
  [Q.differsTitle[0], 70.78, TXT.differs_label, ' — ', {}],
  [Q.nextPlaque[0], 78.54, TXT.next_ep, ' — ', { maxW: 800 }],
];
const arrowRow = text => { const [a, b] = text.split('→'); return [[...segs(a), { f: 'arrow' }, ...segs(b)]]; };
// label cards: [from, to, builder(c, bottomLimit, stampP)]. bottomLimit = just above the subtitle slip
const LP = [
  [Q.chip[0], 6.58, (c, b, sp) => card(c, arrowRow(TXT.rule_resend), { bottom: Math.min(1318, b), stamp: false, stampP: sp })],
  [Q.chipSeen[0], 28.40, (c, b, sp) => card(c, arrowRow(TXT.rule_seen), { bottom: Math.min(1318, b), stamp: false, stampP: sp })],
  [Q.repeatChip[0], 44.60, (c, b, sp) => card(c, arrowRow(TXT.key_repeat), { y0: 1110, stamp: false, stampP: sp })],
  [Q.atomicChip[0], 51.62, (c, b, sp) => card(c, [segs(TXT.atomic_chip, true)], { y0: 1110, stamp: false, stampP: sp, maxW: 820 })],
];
// B2 cartouche: the village (Alfa) with a sub-line (the population)
function village(c, rT, rP) {
  c.save();
  c.font = fontT(64); const tw = c.measureText(TXT.village_name.toUpperCase()).width;
  c.font = fontB(44, 700); const SL = [TXT.village_stats], fw = Math.max(...SL.map(l => c.measureText(l).width));
  const w = clamp(Math.max(tw, fw) + 150, 440, 800), y0 = 262, h = 24 + 72 + SL.length * 66 + 22, x0 = 500 - w / 2, tx = x0 + 112 + (w - 112 - 28) / 2;
  stampFn(c, x => {
    dblBox(x, x0, y0, w, h, PAL.slip, PAL.K, 7, 2.4); x.fillStyle = PAL.K; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.font = fontT(64); x.fillText(TXT.village_name.toUpperCase(), tx, y0 + 24 + 36 + 2);
  }, rT, [4, -4]);
  drawStamp(c, x0 + 62, y0 + h / 2, Math.min(92, h - 34), clamp((rT - .3) / .5), { seed: 9 });
  if (rP > 0) stampFn(c, x => { x.font = fontB(44, 700); x.fillStyle = PAL.K; x.textAlign = 'center'; x.textBaseline = 'middle'; SL.forEach((l, i) => x.fillText(l, tx, y0 + 24 + 72 + 29 + 2 + i * 66)); }, rP, [4, -4]);
  c.restore();
}
function subTopAt(t) {   // top edge of the subtitle slip showing at time t (2-line slips are taller)
  const s = SUBS.find(u => t >= u.t0 && t < u.t1); if (!s) return 1400;
  ctx.save(); ctx.font = fontB(44, 600); const n = wrapLines(ctx, s.text, 684).length; ctx.restore(); return 1460 - (n * 58 + 36);
}
function overlays(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
  // B2: village cartouche
  if (t >= Q.villagePlaque[0] && t < 6.60) {
    const pin = ss(rev(t, [Q.villagePlaque[0], Q.villagePlaque[0] + .3])), pout = rev(t, [6.42, 6.57]);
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
  for (const [a, b, fn] of LP) {
    const pin = ss(rev(t, [a, a + .3])), pout = rev(t, [b - .15, b]);
    if (pin <= 0 || pout >= 1) continue;
    ctx.save(); ctx.globalAlpha = pin * (1 - pout); ctx.translate(0, (1 - pin) * -26); fn(ctx, subTopAt(t) - 22, rev(t, [a + .25, a + .45])); ctx.restore();
  }
  // B13: closing cartouche (replaces the subtitle) + the seal in the corner of the print
  if (t >= Q.closingA[0] && t < Q.slide7[1]) { const out = rev(t, [Q.slide7[0] + .04, Q.slide7[0] + .22]); ctx.save(); ctx.globalAlpha = 1 - out; closing(ctx, rev(t, Q.closingA), rev(t, Q.closingB)); ctx.restore(); }
  if (t >= Q.seal13[0] && t < Q.slide7[1]) { const out = rev(t, [Q.slide7[0] + .04, Q.slide7[0] + .22]); ctx.save(); ctx.globalAlpha = 1 - out; drawStamp(ctx, 190, 340, 118, rev(t, Q.seal13), { seed: 4 }); ctx.restore(); }
  // outro: only the seal and the two disclaimers, at the same time as the spoken line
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
window.SUBLINES = () => SUBS.map(s => { ctx.save(); ctx.font = fontB(44, 600); const n = wrapLines(ctx, s.text, 684).length; ctx.restore(); return [s.id, n, s.text.length]; });
window.DUR = DUR;
window.EV = events();
window.render = t => {
  frameScene(t); overlays(t);
  // free sheets that were not drawn this frame (keeps a worker's memory to ~2 scenes)
  for (const k of Object.keys(rts)) if (!used.has(k)) rts[k].release();
  if (back && !used.has('back')) { back.release(); back = null; }
};
window.READY = true;
