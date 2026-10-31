// ds25 — "Chợ phiên mười làng". 1080x1920, 24 fps, 84.000 s (2016 frames). Style: Đông Hồ woodblock (brand/styles/dong-ho).
// render(t) is a pure function of t: sheets are rebuilt lazily from t (figures at 8 fps, camera on ones), nothing depends on the order of calls.
import { clamp, lerp, ss, eio, hash } from '/core/lib.js';
import { W, H, FR, PAL, TX, mk, buildTextures, inkify, stampLayer, stampFn, drawStamp, fontB, fontT } from './print.js';
import { makeKit } from './kit.js';
import { FRONT } from './front.js';
import { PARTS, GB } from './back.js';
import { DUR, Q, SUBS, TXT, events } from './story.js';

const cv = document.getElementById('c'), ctx = cv.getContext('2d');
const ALL = [...Object.values(TXT), ...SUBS.map(s => s.text)].join(' ') + ' ? ! … “ ” — – 0123456789';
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
  draw(c, t, rv, w = 0, tags = true) {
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
    if (tags && this.def.tags) { c.save(); c.globalAlpha = clamp(1 - w * 1.6); this.def.tags(c, t); c.restore(); }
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
    // the front print (shapes only, no words) shows through the paper at the very start of the back, and is gone before the first diagram is read
    const ga = .08 * (1 - ss(rev(t, Q.ghostOff)));
    if (ga > 0) {
      if (!this.ghost) this.ghost = makeGhost();
      c.save(); c.translate(W, 0); c.scale(-1, 1); c.globalCompositeOperation = 'multiply'; c.globalAlpha = ga; c.drawImage(this.ghost, 0, 0); c.restore();
    } else if (this.ghost) this.ghost = null;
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
// the front print that shows through the back of the sheet: the three roofs with their books, as it is at the end of B6 (mirrored, ~8 %). Shapes only: no chips, no words.
function makeGhost() {
  const rt = new FrontRT(FRONT.G), g = mk(), gc = g.getContext('2d');
  rt.draw(gc, Q.flipA[0] - .1, { K: 1, Y: 1, R: 1, G: 1 }, 0, false); rt.release(); return g;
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
function tagSlip(c, text, cx, cy, { size = 44, maxW = 700, weight = 700, mono = false, italic = false } = {}) {
  c.save(); c.font = (mono ? `${weight} ${size}px NotoSansMono` : italic ? `italic ${weight} ${size}px NotoSerif` : fontB(size, weight));
  const lines = wrapLines(c, text, maxW), lh = size * 1.28, w = Math.max(...lines.map(l => c.measureText(l).width)) + 56, h = lines.length * lh + 26;
  dblBox(c, cx - w / 2, cy - h / 2, w, h, PAL.slip, PAL.K, 4.5, 1.6);
  c.fillStyle = PAL.K; c.textAlign = 'center'; c.textBaseline = 'middle';
  lines.forEach((l, i) => c.fillText(l, cx, cy - h / 2 + 13 + lh * (i + .5) + 2));
  c.restore(); return { w, h };
}
// title plaque: Alfa Slab uppercase title (one or two lines) + optional Noto Serif sub-line, stamp tab at the left (STYLE §4). The sub-line may carry a drawn arrow (" → "): then it is set as a row.
function titlePlaque(c, titles, sub, { cx = 500, y0 = 262, stampP = 1, maxW = 800, size = 66, alfa = true, subN = 99, subShow = true, subItalic = false, subRow: subRowIn = null } = {}) {
  c.save();
  const T = (Array.isArray(titles) ? titles : [titles]).map(s => alfa ? s.toUpperCase() : s);
  let fs = size; const fit = () => { c.font = fontT(fs); return Math.max(...T.map(s => c.measureText(s).width)); };
  while (fit() > maxW - 150 && fs > 40) fs -= 2;
  const tw = fit(); c.font = fontB(44, 700);
  const subRow = subRowIn || (sub && sub.includes('→') ? segs(sub) : null);
  if (subItalic) c.font = 'italic 600 44px NotoSerif';
  const SUBL_ALL = !subShow ? [] : subRow ? [sub || ''] : sub ? wrapLines(c, sub, maxW - 150) : [], SUBL = SUBL_ALL.slice(0, subN);
  const swAll = SUBL_ALL.length ? (subRow ? rowW(c, subRow) : Math.max(...SUBL_ALL.map(l => c.measureText(l).width))) : 0;
  const w = clamp(Math.max(tw, swAll) + 166, 440, maxW), lh1 = fs * 1.12, h = 24 + T.length * lh1 + SUBL.length * 56 + 22, x0 = cx - w / 2;
  dblBox(c, x0, y0, w, h, PAL.slip, PAL.K, 7, 2.4);
  c.fillStyle = PAL.K; c.textAlign = 'center'; c.textBaseline = 'middle';
  const tx = x0 + 112 + (w - 112 - 28) / 2;
  c.font = fontT(fs); T.forEach((s, i) => c.fillText(s, tx, y0 + 24 + lh1 * (i + .5) + 2));
  c.font = subItalic ? 'italic 600 44px NotoSerif' : fontB(44, 700);
  if (!subShow) { /* the sub-line is reserved but not printed yet */ }
  else if (subRow) { if (SUBL.length) drawRow(c, subRow, tx, y0 + 24 + T.length * lh1 + 28); }
  else SUBL.forEach((l, i) => c.fillText(l, tx, y0 + 24 + T.length * lh1 + 28 + i * 56));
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
// rich text rows for the cards: segments in Noto Serif 600, Noto Sans Mono (the English terms and the glyphs the serif lacks) or a drawn arrow / warning triangle
const SERIF = () => fontB(44, 600), MONO = () => '700 44px NotoSansMono';
const M = s => ({ s, f: 'mono' }), S = s => ({ s, f: 'serif' }), A = { f: 'arrow' }, WARN = { f: 'warn' }, DOWN = { f: 'down' }, DBL = { f: 'dbl' }, NEQ = { f: 'neq' }, TICK = { f: 'tick' };
// a string of the script -> segments: " → " is a drawn arrow, "⚠" a drawn triangle (the fonts have neither), "≥", "async:", "sync:", "failover", "heartbeat" are mono
const segs = str => str.split(/(→|≠)/).filter(Boolean).map(p => p === '→' ? A : p === '≠' ? NEQ : S(p));
const rowsOf = str => { const i = str.indexOf(' → '); return i < 0 ? [segs(str)] : [segs(str.slice(0, i)), [A, ...segs(str.slice(i + 3))]]; };
const GW = g => g.f === 'arrow' || g.f === 'warn' || g.f === 'dbl' || g.f === 'neq' || g.f === 'tick' ? 56 : g.f === 'down' ? 52 : 0;
function rowW(c, row) { let w = 0; for (const g of row) { if (GW(g)) w += GW(g); else { c.font = g.f === 'mono' ? MONO() : SERIF(); w += c.measureText(g.s).width; } } return w; }
function drawRow(c, row, cx, cy, upto = 99) {
  let x = cx - rowW(c, row) / 2; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillStyle = PAL.K;
  row.forEach((g, i) => {
    if (g.f === 'arrow') { if (i < upto) { c.save(); c.strokeStyle = PAL.K; c.lineWidth = 6; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); c.moveTo(x + 4, cy); c.lineTo(x + 38, cy); c.moveTo(x + 24, cy - 12); c.lineTo(x + 38, cy); c.lineTo(x + 24, cy + 12); c.stroke(); c.restore(); } x += 56; }
    else if (g.f === 'down') { if (i < upto) { c.save(); c.strokeStyle = PAL.K; c.lineWidth = 6; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); c.moveTo(x + 32, cy - 20); c.lineTo(x + 32, cy + 18); c.moveTo(x + 19, cy + 5); c.lineTo(x + 32, cy + 19); c.lineTo(x + 45, cy + 5); c.stroke(); c.restore(); } x += 52; }
    else if (g.f === 'dbl') { if (i < upto) { c.save(); c.strokeStyle = PAL.K; c.lineWidth = 6; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); c.moveTo(x + 8, cy - 14); c.lineTo(x + 24, cy); c.lineTo(x + 8, cy + 14); c.moveTo(x + 28, cy - 14); c.lineTo(x + 44, cy); c.lineTo(x + 28, cy + 14); c.stroke(); c.restore(); } x += 56; }
    else if (g.f === 'neq') { if (i < upto) { c.save(); c.strokeStyle = PAL.K; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(x + 8, cy - 9); c.lineTo(x + 42, cy - 9); c.moveTo(x + 8, cy + 9); c.lineTo(x + 42, cy + 9); c.moveTo(x + 38, cy - 22); c.lineTo(x + 12, cy + 22); c.stroke(); c.restore(); } x += 56; }
    else if (g.f === 'tick') { if (i < upto) { c.save(); c.strokeStyle = PAL.K; c.lineWidth = 5; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); c.arc(x + 24, cy, 19, 0, 7); c.moveTo(x + 14, cy + 1); c.lineTo(x + 22, cy + 10); c.lineTo(x + 36, cy - 9); c.stroke(); c.restore(); } x += 56; }
    else if (g.f === 'warn') { if (i < upto) { c.save(); c.strokeStyle = PAL.K; c.fillStyle = PAL.K; c.lineWidth = 5; c.lineJoin = 'round'; c.beginPath(); c.moveTo(x + 24, cy - 24); c.lineTo(x + 46, cy + 18); c.lineTo(x + 2, cy + 18); c.closePath(); c.stroke(); c.lineCap = 'round'; c.beginPath(); c.moveTo(x + 24, cy - 10); c.lineTo(x + 24, cy + 4); c.stroke(); c.beginPath(); c.arc(x + 24, cy + 11, 2.6, 0, 7); c.fill(); c.restore(); } x += 56; }
    else { c.font = g.f === 'mono' ? MONO() : SERIF(); if (i < upto) c.fillText(g.s, x, cy + 2); x += c.measureText(g.s).width; }
  });
}
// card: cream plaque with the double border, no stamp; rows = arrays of segments; the box is sized from ALL rows, row i is printed when i < nRows
function card(c, rows, { cy, cx = 500, maxW = 800, minW = 300, nRows = 99 } = {}) {
  c.save();
  const rh = 56, tw = Math.max(...rows.map(r => rowW(c, r))), w = clamp(tw + 80, minW, maxW), h = 22 + rows.length * rh + 22, x0 = cx - w / 2, y = cy - h / 2;
  dblBox(c, x0, y, w, h, PAL.slip, PAL.K, 5, 2.2);
  rows.forEach((r, i) => { if (i < nRows) drawRow(c, r, cx, y + 22 + rh * (i + .5)); });
  c.restore(); return { x0, y, w, h };
}


// the closing cartouche (B13): vermilion, cream text, two lines printed one after another inside the same box (x 100-900, bottom edge y 1310)
function closing3(c, r1, r2) {
  c.save(); c.font = fontB(44, 700);
  const L = [TXT.closing_1, TXT.closing_2], lh = 58, h = 2 * lh + 54, y0 = 1310 - h, x0 = 100, w = 800;
  stampFn(c, x => {
    x.fillStyle = PAL.R; x.fillRect(x0, y0, w, h); x.strokeStyle = PAL.K; x.lineWidth = 6; x.strokeRect(x0, y0, w, h); x.strokeStyle = PAL.slip; x.lineWidth = 2.2; x.strokeRect(x0 + 10, y0 + 10, w - 20, h - 20);
    x.font = fontB(44, 700); x.fillStyle = PAL.slip; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(L[0], 500, y0 + 27 + lh * .5 + 2);
  }, r1, [4, -4]);
  stampFn(c, x => { x.font = fontB(44, 700); x.fillStyle = PAL.slip; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(L[1], 500, y0 + 27 + lh * 1.5 + 2); }, r2, [4, -4]);
  c.restore(); return { y0, h };
}
// lines of plain ink text (no box): Noto Serif 700 or Alfa or mono, centred at cx; used for titles and signs printed on the sheet
function inkLines(c, lines, cx, cy, { size = 44, weight = 700, alfa = false, mono = false, lh = null } = {}) {
  c.save(); c.fillStyle = PAL.K; c.textAlign = 'center'; c.textBaseline = 'middle';
  c.font = alfa ? fontT(size) : mono ? `${weight} ${size}px NotoSansMono` : fontB(size, weight);
  const l = lh || size * 1.28; lines.forEach((s, i) => c.fillText(s, cx, cy + (i - (lines.length - 1) / 2) * l + 2));
  c.restore();
}
// a slip with explicit lines (no wrapping)
function slipLines(c, lines, cx, cy, { size = 44, weight = 700, mono = false } = {}) {
  c.save(); c.font = mono ? `${weight} ${size}px NotoSansMono` : fontB(size, weight);
  const lh = size * 1.28, w = Math.max(...lines.map(l => c.measureText(l).width)) + 56, h = lines.length * lh + 26;
  dblBox(c, cx - w / 2, cy - h / 2, w, h, PAL.slip, PAL.K, 4.5, 1.6);
  c.fillStyle = PAL.K; c.textAlign = 'center'; c.textBaseline = 'middle';
  lines.forEach((l, i) => c.fillText(l, cx, cy - h / 2 + 13 + lh * (i + .5) + 2));
  c.restore(); return { w, h };
}

// ───────────────────────── words printed on the front sheets (sheet space, so they move with the print) ─────────────────────────
const split = (s, sep) => { const i = s.indexOf(sep); return i < 0 ? [s, null] : [s.slice(0, i), s.slice(i + sep.length)]; };
const SC = (c, fn, r) => { if (r > 0) stampFn(c, fn, r, [4, -4]); };
// the quota slip on sheet G: "mỗi làng cả phiên ≤ 10 thẻ" (printed over the board of the villages)
FRONT.G.tags = (c, t) => {
  if (t < Q.quotaSlip[0] || t >= Q.quotaOff) return;
  const r = rev(t, [Q.quotaSlip[0], Q.quotaSlip[0] + .3]), out = rev(t, [Q.quotaOff - .2, Q.quotaOff]);
  c.save(); c.globalAlpha = 1 - out; SC(c, x => slipLines(x, [TXT.quota_slip], 500, 628, { size: 44, weight: 700 }), r); c.restore();
};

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
  // — B1 → B6: the front sheets slide in the gaps between beats (H, S, V, N, C, G) —
  if (t < Q.slide12[0]) return one('H', t < .8 ? revs(t, { K: [-1, 0], Y: Q.printY, R: Q.printR, G: Q.printG }) : FULL);
  if (t < Q.slide12[1]) return slide(Q.slide12, 'H', 'S');
  if (t < Q.slide23[0]) return one('S');
  if (t < Q.slide23[1]) return slide(Q.slide23, 'S', 'V');
  if (t < Q.slide34[0]) return one('V');
  if (t < Q.slide34[1]) return slide(Q.slide34, 'V', 'N');
  if (t < Q.slide45[0]) return one('N');
  if (t < Q.slide45[1]) return slide(Q.slide45, 'N', 'C');
  if (t < Q.slide56[0]) return one('C');
  if (t < Q.slide56[1]) return slide(Q.slide56, 'C', 'G');
  if (t < Q.flipA[0]) return one('G');
  // — the sheet is turned over (2D: scaleX 1 → 0, the back opens 0 → 1) —
  if (t < Q.flipA[1]) {
    if (t < Q.flipAmid) place(sheetFront('A', 'G', 'G', t, FULL, 0), 0, 1 - eio(rev(t, [Q.flipA[0], Q.flipAmid])));
    else place(sheetBack('A', t), 0, eio(rev(t, [Q.flipAmid, Q.flipA[1]])));
    return;
  }
  if (t < Q.flipB[0]) { place(sheetBack('A', t)); return; }
  // — B14: turned back to the front —
  if (t < Q.flipB[1]) {
    if (t < Q.flipBmid) place(sheetBack('A', t), 0, 1 - eio(rev(t, [Q.flipB[0], Q.flipBmid])));
    else place(sheetFront('A', 'K', 'K', t, FULL, 0), 0, eio(rev(t, [Q.flipBmid, Q.flipB[1]])));
    return;
  }
  if (t < Q.slide1314[0]) return one('K');
  if (t < Q.slide1314[1]) return slide(Q.slide1314, 'K', 'T');
  // — B15 → outro: the print goes back to paper; the blank sheet with the seal —
  if (t < Q.rinse[1]) { place(sheetFront('A', 'T', 'T', t, FULL, rev(t, Q.rinse))); paperVeil(ss(rev(t, [Q.rinse[0] + .05, Q.rinse[1]])) * .85); return; }
  place(sheetBlank('A'));
}

// ───────────────────────── labels of the back ─────────────────────────
// a label: Noto Sans Mono 700 44 px (English terms) ink only, centred at cx, cy
function monoLabel(c, text, cx, cy) { c.save(); c.font = MONO(); c.fillStyle = PAL.K; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, cx, cy + 2); c.restore(); }
// "mixed" string -> segments: the English terms in mono, the rest in serif
const TERMS = /(token bucket|rate limiting|per-user bucket|Retry-After|HTTP|API|burst|quota|bucket|token)/;
const mixed = str => str.split(TERMS).filter(Boolean).map(p => TERMS.test(p) && p.length === (p.match(TERMS) || [''])[0].length ? M(p) : S(p));
// a chip: cream slip with the double border, centred at cx, cy (tighter padding)
function chip20(c, rows, cx, cy, { pad = 56 } = {}) {
  c.save();
  const rh = 56, tw = Math.max(...rows.map(r => rowW(c, r))), w = tw + pad, h = 22 + rows.length * rh + 22, x0 = cx - w / 2, y = cy - h / 2;
  dblBox(c, x0, y, w, h, PAL.slip, PAL.K, 5, 2.2);
  rows.forEach((r, i) => drawRow(c, r, cx, y + 22 + rh * (i + .5)));
  c.restore(); return { x0, y, w, h };
}
function backTags(c, t) {
  const R = (win, out) => Math.min(rev(t, [win[0], win[0] + .3]), out ? lift(rev(t, out)) : 1);
  const O = n => [n, n + .26];
  const mono = (text, cx, cy, win, out) => { const r = R(win, out); if (r > 0) stampFn(c, x => monoLabel(x, text, cx, cy), r, [4, -4]); };
  const chip = (rows, cx, cy, win, out, o = {}) => { const r = R(win, out); if (r > 0) stampFn(c, x => chip20(x, rows, cx, cy, o), r, [4, -4]); };
  // B7: the API box carries its name
  mono(TXT.lbl_api, 765, 585, Q.apiIn, O(Q.out8));
  // B8: bucket / token labels, the refill chip, the refusal chip
  mono(TXT.lbl_bucket, 300, 600, Q.lbl8, O(Q.out9));
  chip([[S(TXT.chip_refill)]], 690, 850, Q.chipRefill, O(Q.out9), { pad: 56 });
  chip([[S('rỗng '), A, S(' từ chối')]], 600, 1120, Q.chipEmpty, O(Q.out9), { pad: 56 });
  // B9: the burst is as many as the tokens
  // B10: the code and its words
  chip([[M('429')]], 300, 960, Q.card10, O(Q.out11), { pad: 56 });
  { const rows = [[M('429')], [M('Too Many Requests')]], cx = 450, cy = 985, rh = 56, out = O(Q.out11);
    const r1 = R(Q.card10, out), r2 = R(Q.tmr10, out);
    if (r1 > 0) stampFn(c, x => { x.save(); const tw = Math.max(...rows.map(r => rowW(x, r))), w = tw + 56, h = 22 + 2 * rh + 22; dblBox(x, cx - w / 2, cy - h / 2, w, h, PAL.slip, PAL.K, 5, 2.2); drawRow(x, rows[0], cx, cy - h / 2 + 22 + rh * .5); x.restore(); }, r1, [4, -4]);
    if (r2 > 0) stampFn(c, x => { x.save(); const h = 22 + 2 * rh + 22; drawRow(x, rows[1], cx, cy - h / 2 + 22 + rh * 1.5); x.restore(); }, r2, [4, -4]); }
  chip([[M(TXT.retry_head)]], 450, 1150, Q.retry10, O(Q.out11), { pad: 56 });
  // B11: quota and per-user labels
  chip([[M(TXT.quota_head), S(' = '), S(TXT.quota_sub)]], 600, 1240, Q.quotaLbl, O(Q.out12), { pad: 40 });
  // B12: the two-line chip under the plaque (rows one after another)
  {
    const rows = [[S(TXT.differs_a)], [S(TXT.differs_b)]], cx = 500, cy = 520, rh = 56, out = [Q.flipB[0] - .2, Q.flipB[0]];
    const r1 = R(Q.chipA12, out), r2 = R(Q.chipB12, out);
    if (r1 > 0) stampFn(c, x => { x.save(); const tw = Math.max(...rows.map(r => rowW(x, r))), w = tw + 56, h = 22 + 2 * rh + 22; dblBox(x, cx - w / 2, cy - h / 2, w, h, PAL.slip, PAL.K, 5, 2.2); drawRow(x, rows[0], cx, cy - h / 2 + 22 + rh * .5); x.restore(); }, r1, [4, -4]);
    if (r2 > 0) stampFn(c, x => { x.save(); const h = 22 + 2 * rh + 22; drawRow(x, rows[1], cx, cy - h / 2 + 22 + rh * 1.5); x.restore(); }, r2, [4, -4]);
  }
}

// ───────────────────────── overlays in screen space ─────────────────────────
const PL = [   // title plaques: [from, to, text, split separator, opts(t)]
  [Q.hookPlaque[0], Q.hookOff, TXT.hook_text, ' — '],
  [Q.marketPlaque[0], Q.marketOff, TXT.market_head, ': '],
  [Q.normalPlaque[0], Q.normalOff, TXT.normal_head, ' — '],
  [Q.festPlaque[0], Q.festOff, TXT.fest_head, ' — '],
  [Q.groupPlaque[0], Q.groupOff, TXT.group_head, null, () => ({ titles: ['Một nhóm', 'chiếm kín quầy'] })],
  [Q.ratePlaque[0], Q.out8, TXT.rate_head, null, t => ({ sub: TXT.rate_sub, subShow: t >= Q.subIn7 })],
  [Q.bucketPlaque[0], Q.out9, TXT.bucket_head, null, () => ({ alfa: false })],
  [Q.burstPlaque[0], Q.out10, TXT.burst_head, null, t => ({ alfa: false, sub: TXT.burst_sub, subShow: t >= 46.2 })],
  [Q.peruserPlaque[0], Q.out12, TXT.peruser_head, null, t => ({ alfa: false, sub: TXT.peruser_sub, subShow: t >= 58.76 })],
  [Q.diffPlaque[0], Q.flipB[0], TXT.differs_head, null],
  [Q.nextPlaque[0], Q.nextOff, TXT.next_ep, ': '],
];
// B6 plaque: "Ống thẻ" with three rows printed one after another (mỗi khắc +5 / chứa tối đa 30 / hết thẻ thì chờ)
function tubePlaque(c, n) {
  const rows = [TXT.tube_r1, TXT.tube_r2, TXT.tube_r3];
  c.save(); c.font = fontT(66);
  const x0 = 130, w = 740, y0 = 262, h = 24 + 74 + 3 * 56 + 22, tx = x0 + 112 + (w - 112 - 28) / 2;
  stampFn(c, x => { dblBox(x, x0, y0, w, h, PAL.slip, PAL.K, 7, 2.4); x.fillStyle = PAL.K; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = fontT(66); x.fillText(TXT.tube_head.toUpperCase(), tx, y0 + 24 + 37 + 2); }, 1, [4, -4]);
  c.restore();
  drawStamp(c, x0 + 62, y0 + h / 2, Math.min(92, h - 34), 1, { seed: 9 });
  [Q.row1, Q.row2, Q.row3].forEach((win, i) => { const r = rev(n, win); if (r > 0) stampFn(c, x => { x.font = fontB(44, 700); x.fillStyle = PAL.K; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(rows[i], tx, y0 + 24 + 74 + 28 + 2 + i * 56); }, r, [4, -4]); });
}
// B2 cartouche: the village (Alfa) with a sub-line (the population)
function village(c, rT, rP) {
  const [name, stats] = split(TXT.village_head, ' · ');
  c.save();
  c.font = fontT(64); const tw = c.measureText(name.toUpperCase()).width;
  c.font = fontB(44, 700); const SL = [stats], fw = Math.max(...SL.map(l => c.measureText(l).width));
  const w = clamp(Math.max(tw, fw) + 150, 440, 800), y0 = 262, h = 24 + 72 + SL.length * 66 + 22, x0 = 500 - w / 2, tx = x0 + 112 + (w - 112 - 28) / 2;
  stampFn(c, x => {
    dblBox(x, x0, y0, w, h, PAL.slip, PAL.K, 7, 2.4); x.fillStyle = PAL.K; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.font = fontT(64); x.fillText(name.toUpperCase(), tx, y0 + 24 + 36 + 2);
  }, rT, [4, -4]);
  drawStamp(c, x0 + 62, y0 + h / 2, Math.min(92, h - 34), clamp((rT - .3) / .5), { seed: 9 });
  if (rP > 0) stampFn(c, x => { x.font = fontB(44, 700); x.fillStyle = PAL.K; x.textAlign = 'center'; x.textBaseline = 'middle'; SL.forEach((l, i) => x.fillText(l, tx, y0 + 24 + 72 + 29 + 2 + i * 66)); }, rP, [4, -4]);
  c.restore();
}

function overlays(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
  // B2: village cartouche
  if (t >= Q.villagePlaque[0] && t < Q.villageOff) {
    const pin = ss(rev(t, [Q.villagePlaque[0], Q.villagePlaque[0] + .3])), pout = rev(t, [Q.villageOff - .15, Q.villageOff]);
    ctx.save(); ctx.globalAlpha = pin * (1 - pout); ctx.translate(0, (1 - pin) * -26);
    village(ctx, rev(t, [Q.villagePlaque[0], Q.villagePlaque[0] + .3]), rev(t, [Q.popIn[0], Q.popIn[0] + .3])); ctx.restore();
  }
  const fadeWin = (a, b, f) => { const pin = ss(rev(t, [a, a + .3])), pout = rev(t, [b - .15, b]); if (pin <= 0 || pout >= 1) return; ctx.save(); ctx.globalAlpha = pin * (1 - pout); ctx.translate(0, (1 - pin) * -26); f(); ctx.restore(); };
  for (const [a, b, text, sep, optf] of PL) {
    const o = optf ? optf(t) : {};
    let [title, sub] = sep ? split(text, sep) : [text, null];
    if (o.sub) sub = o.sub;
    const titles = o.titles || [title];
    fadeWin(a, b, () => titlePlaque(ctx, titles, sub, { stampP: rev(t, [a + .25, a + .45]), subShow: o.subShow ?? true, subItalic: o.subItalic, alfa: o.alfa ?? true, subRow: o.subRow || null }));
  }
  fadeWin(Q.tubePlaque[0], Q.tubeOff, () => tubePlaque(ctx, t));
  // B13: closing cartouche (replaces the subtitle) + the seal in the corner of the print
  if (t >= Q.closing1[0] && t < Q.closingOff) { const out = rev(t, [Q.closingOff - .2, Q.closingOff]); ctx.save(); ctx.globalAlpha = 1 - out; closing3(ctx, rev(t, Q.closing1), rev(t, Q.closing2)); ctx.restore(); }
  if (t >= Q.seal13[0] && t < Q.closingOff) { const out = rev(t, [Q.closingOff - .2, Q.closingOff]); ctx.save(); ctx.globalAlpha = 1 - out; drawStamp(ctx, 180, 340, 70, rev(t, Q.seal13), { seed: 4 }); ctx.restore(); }
  // outro: only the seal and the two disclaimers, at the same time as the spoken line
  if (t >= Q.sealEnd[0]) {
    drawStamp(ctx, 540, 760, 190, rev(t, Q.sealEnd), { seed: 4 });
    const r = rev(t, [Q.disclaim[0], Q.disclaim[1]]);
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
