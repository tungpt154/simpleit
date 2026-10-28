// ds12 — "Hai cuốn sổ cùng làm chủ". 1080x1920, 24 fps, 80.208 s (1925 frames). Style: Đông Hồ woodblock (brand/styles/dong-ho).
// render(t) is a pure function of t: sheets are rebuilt lazily from t (figures at 8 fps, camera on ones), nothing depends on the order of calls.
import { clamp, lerp, ss, eio, hash } from '/core/lib.js';
import { W, H, FR, PAL, TX, mk, buildTextures, inkify, stampLayer, stampFn, drawStamp, fontB, fontT } from './print.js';
import { makeKit } from './kit.js';
import { FRONT, PG, vState, K14_LABEL, V2K, trangPos, KK } from './front.js';
import { PARTS, G } from './back.js';
import { DUR, Q, SUBS, TXT, events } from './story.js';

const cv = document.getElementById('c'), ctx = cv.getContext('2d');
const ALL = [...Object.values(TXT), ...SUBS.map(s => s.text)].join(' ') + ' ≥ ? ! × = + … “ ” — – 0123456789';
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
    if (tags && this.def.tags) { c.save(); c.globalAlpha = 1 - w; this.def.tags(c, t); c.restore(); }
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
// the front print that shows through the back of the sheet: the roof and the five keepers, as it is at the end of B6 (mirrored, ~8 %). Shapes only: no chips, no words.
function makeGhost() {
  const rt = new FrontRT(FRONT.V), g = mk(), gc = g.getContext('2d');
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
function titlePlaque(c, titles, sub, { cx = 500, y0 = 262, stampP = 1, maxW = 800, size = 66, alfa = true, subN = 99 } = {}) {
  c.save();
  const T = (Array.isArray(titles) ? titles : [titles]).map(s => alfa ? s.toUpperCase() : s);
  let fs = size; const fit = () => { c.font = fontT(fs); return Math.max(...T.map(s => c.measureText(s).width)); };
  while (fit() > maxW - 150 && fs > 40) fs -= 2;
  const tw = fit(); c.font = fontB(44, 700);
  const subRow = sub && sub.includes('→') ? segs(sub) : null;
  const SUBL_ALL = sub ? (subRow ? [sub] : wrapLines(c, sub, maxW - 150)) : [], SUBL = SUBL_ALL.slice(0, subN);
  const swAll = SUBL_ALL.length ? (subRow ? rowW(c, subRow) : Math.max(...SUBL_ALL.map(l => c.measureText(l).width))) : 0;
  const w = clamp(Math.max(tw, swAll) + 150, 440, maxW), lh1 = fs * 1.12, h = 24 + T.length * lh1 + SUBL.length * 56 + 22, x0 = cx - w / 2;
  dblBox(c, x0, y0, w, h, PAL.slip, PAL.K, 7, 2.4);
  c.fillStyle = PAL.K; c.textAlign = 'center'; c.textBaseline = 'middle';
  const tx = x0 + 112 + (w - 112 - 28) / 2;
  c.font = fontT(fs); T.forEach((s, i) => c.fillText(s, tx, y0 + 24 + lh1 * (i + .5) + 2));
  c.font = fontB(44, 700);
  if (subRow) { if (SUBL.length) drawRow(c, subRow, tx, y0 + 24 + T.length * lh1 + 28); }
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
const M = s => ({ s, f: 'mono' }), S = s => ({ s, f: 'serif' }), A = { f: 'arrow' }, UP = { f: 'up' };
// a string of the script -> segments: " → " is a drawn arrow, "↑" a drawn up-arrow (the fonts have neither), "≥" and the English terms are mono (Noto Sans Mono)
const TERMS = /((?<![\p{L}])(?:quorum|Raft|term|fencing|Leader|log|Primary|split brain|consensus)(?![\p{L}])|→|↑|≥)/u;
const segs = str => str.split(TERMS).filter(Boolean).map(p => p === '→' ? A : p === '↑' ? UP : (p === '≥' || new RegExp('^' + TERMS.source + '$', 'u').test(p)) ? M(p) : S(p));
const rowsOf = str => { const i = str.indexOf(' → '); return i < 0 ? [segs(str)] : [segs(str.slice(0, i)), [A, ...segs(str.slice(i + 3))]]; };
const boxText = (c, rows, cx, cy) => { rows.forEach((r, i) => drawRow(c, r, cx, cy + (i - (rows.length - 1) / 2) * 58)); };
const GW = g => g.f === 'arrow' || g.f === 'up' ? 56 : 0;
function rowW(c, row) { let w = 0; for (const g of row) { if (GW(g)) w += GW(g); else { c.font = g.f === 'mono' ? MONO() : SERIF(); w += c.measureText(g.s).width; } } return w; }
function drawRow(c, row, cx, cy, upto = 99) {
  let x = cx - rowW(c, row) / 2; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillStyle = PAL.K;
  row.forEach((g, i) => {
    if (g.f === 'arrow') { if (i < upto) { c.save(); c.strokeStyle = PAL.K; c.lineWidth = 6; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); c.moveTo(x + 4, cy); c.lineTo(x + 38, cy); c.moveTo(x + 24, cy - 12); c.lineTo(x + 38, cy); c.lineTo(x + 24, cy + 12); c.stroke(); c.restore(); } x += 56; }
    else if (g.f === 'up') { if (i < upto) { c.save(); c.strokeStyle = PAL.K; c.lineWidth = 6; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); c.moveTo(x + 24, cy + 18); c.lineTo(x + 24, cy - 18); c.moveTo(x + 10, cy - 4); c.lineTo(x + 24, cy - 18); c.lineTo(x + 38, cy - 4); c.stroke(); c.restore(); } x += 56; }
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
function closing(c, rA, rB) {   // closing_line: vermilion cartouche (B14), cream text; the second line prints in later, inside the same cartouche
  c.save(); c.font = fontB(44, 700);
  const L = wrapLines(c, TXT.closing_line, 740), lh = 58, h = L.length * lh + 62, y0 = 1330 - h, x0 = 100, w = 800;
  stampFn(c, x => {
    x.fillStyle = PAL.R; x.fillRect(x0, y0, w, h); x.strokeStyle = PAL.K; x.lineWidth = 6; x.strokeRect(x0, y0, w, h); x.strokeStyle = PAL.slip; x.lineWidth = 2.2; x.strokeRect(x0 + 10, y0 + 10, w - 20, h - 20);
    x.font = fontB(44, 700); x.fillStyle = PAL.slip; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillText(L[0], 500, y0 + 31 + lh * .5 + 2);
  }, rA, [4, -4]);
  if (L.length > 1) stampFn(c, x => {
    x.font = fontB(44, 700); x.fillStyle = PAL.slip; x.textAlign = 'center'; x.textBaseline = 'middle';
    L.slice(1).forEach((l, i) => x.fillText(l, 500, y0 + 31 + lh * (1 + i + .5) + 2));
  }, rB, [4, -4]);
  c.restore(); return { y0, h };
}


// ───────────────────────── words printed on the front sheets (sheet space, so they move with the print) ─────────────────────────
const SC = (c, fn, r) => { if (r > 0) stampFn(c, fn, r, [4, -4]); };
const inkText = (c, text, cx, cy, wt = 700) => { c.font = fontB(44, wt); c.fillStyle = PAL.K; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, cx, cy + 2); };
FRONT.H.tags = (c, t) => { const r = rev(t, [.08, .38]); SC(c, x => { inkText(x, TXT.book_main, 240, 700); inkText(x, TXT.book_main, 730, 700); }, r); };
FRONT.M.tags = (c, t) => {   // the two chips under the two books
  const st = { size: 44, maxW: 290 };
  SC(c, x => tagSlip(x, TXT.ledger_a, 225, 975, st), rev(t, [Q.chipA2[0], Q.chipA2[0] + .3]));
  SC(c, x => tagSlip(x, TXT.ledger_b, 740, 975, st), rev(t, [Q.chipB2[0], Q.chipB2[0] + .3]));
};
FRONT.S5.tags = (c, t) => { const r = rev(t, Q.owe5); [PG.L, PG.R].forEach(p => SC(c, x => inkText(x, TXT.owe_row, (p.x0 + 30 + p.x1) / 2, PG.rowY), r)); };
FRONT.V.tags = (c, t) => {   // the chips of the vote: they replace one another in one place (below the mat)
  const cy = 1222, rB = Math.min(rev(t, [Q.chipB6[0], Q.chipB6[0] + .3]), 1 - rev(t, [Q.washVV2a[0] - .1, Q.washVV2a[0] + .15]));
  SC(c, x => card(x, [segs(TXT.rule_b)], { cy, cx: 500, maxW: 760 }), rB);
  SC(c, x => tagSlip(x, TXT.rule_cost, 500, cy, { size: 44, weight: 600, maxW: 700 }), rev(t, [Q.chipCost[0], Q.chipCost[0] + .3]));
};
FRONT.V2.tags = (c, t) => {
  const b = V2K.book, lx = b.x + 12 * 1.2, ly = b.y + 6 * 1.2;
  SC(c, x => inkText(x, TXT.book_term2, lx, ly), rev(t, Q.khoa2));
  const tp = trangPos(t);
  if (t >= Q.trang1[0]) SC(c, x => inkText(x, TXT.page_term1, tp.x, tp.y), rev(t, [Q.trang1[0] + .1, Q.trang1[1] + .1]));
  SC(c, x => card(x, [segs(TXT.rule_return)], { cy: 862, cx: 500, maxW: 760 }), rev(t, Q.chipRet));
};
FRONT.K14.tags = (c, t) => { SC(c, x => inkText(x, TXT.book_term2, K14_LABEL.x, K14_LABEL.y), rev(t, [Q.sheets14[2] + .3, Q.sheets14[2] + .55])); };
FRONT.F.tags = (c, t) => { const r = rev(t, [Q.tease[0] + .25, Q.tease[1] + .25]); SC(c, x => { inkText(x, TXT.hamlet_east, 230, 713); inkText(x, TXT.hamlet_market, 775, 699); }, r); };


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
  const one = (id, rv = FULL, w = 0) => place(sheetFront('A', id, id, t, rv, w));
  // a sheet change inside a 0.30 s gap: the first print washes out (first half), the next washes in (second half)
  const washTo = (win, aId, bId) => { const u = rev(t, win); return u < .5 ? one(aId, FULL, u * 2) : one(bId, FULL, 1 - (u - .5) * 2); };
  const slide = (win, aId, bId) => { const u = eio(rev(t, win)); place(sheetFront('A', aId, aId, t, FULL, 0), -u * GAPX); if (u > 0) place(sheetFront('B', bId, bId, t, FULL, 0), (1 - u) * GAPX); };
  // — B1 → B6 —
  if (t < Q.wash12[0]) return one('H', t < .8 ? revs(t, { K: [-1, 0], Y: Q.printY, R: Q.printR, G: Q.printG }) : FULL);
  if (t < Q.wash12[1]) return washTo(Q.wash12, 'H', 'M');
  if (t < Q.wash23[0]) return one('M');
  if (t < Q.wash23[1]) return washTo(Q.wash23, 'M', 'D3');
  if (t < Q.wash34[0]) return one('D3');
  if (t < Q.wash34[1]) return washTo(Q.wash34, 'D3', 'T4');
  if (t < Q.wash45[0]) return one('T4');
  if (t < Q.wash45[1]) return washTo(Q.wash45, 'T4', 'S5');
  if (t < Q.wash56[0]) return one('S5');
  if (t < Q.wash56[1]) return washTo(Q.wash56, 'S5', 'V');
  if (t < Q.washVV2a[0]) return one('V');
  if (t < Q.washVV2a[1]) return washTo(Q.washVV2a, 'V', 'V2');
  if (t < Q.washVV2b[0]) return one('V2');
  if (t < Q.washVV2b[1]) return washTo(Q.washVV2b, 'V2', 'V');
  if (t < Q.flipA[0]) return one('V');
  // — the sheet is turned over (2D: scaleX 1 → 0, the back opens 0 → 1) —
  if (t < Q.flipA[1]) {
    if (t < Q.flipAmid) place(sheetFront('A', 'V', 'V', t, FULL, 0), 0, 1 - eio(rev(t, [Q.flipA[0], Q.flipAmid])));
    else place(sheetBack('A', t), 0, eio(rev(t, [Q.flipAmid, Q.flipA[1]])));
    return;
  }
  if (t < Q.flipB[0]) { place(sheetBack('A', t)); return; }
  // — B14: turned back to the front —
  if (t < Q.flipB[1]) {
    if (t < Q.flipBmid) place(sheetBack('A', t), 0, 1 - eio(rev(t, [Q.flipB[0], Q.flipBmid])));
    else place(sheetFront('A', 'K14', 'K14', t, FULL, 0), 0, eio(rev(t, [Q.flipBmid, Q.flipB[1]])));
    return;
  }
  if (t < Q.slide1415[0]) return one('K14');
  if (t < Q.slide1415[1]) return slide(Q.slide1415, 'K14', 'F');
  // — B15 → outro: the print goes back to paper; the blank sheet with the seal —
  if (t < Q.rinse[1]) { place(sheetFront('A', 'F', 'F', t, FULL, rev(t, Q.rinse))); paperVeil(ss(rev(t, [Q.rinse[0] + .05, Q.rinse[1]])) * .85); return; }
  place(sheetBlank('A'));
}

// ───────────────────────── labels of the back ─────────────────────────
// a label inside a box: Noto Sans Mono 700 44 px, ink only, centred at cx, cy
function boxLabel(c, text, cx, cy) { c.save(); c.font = MONO(); c.fillStyle = PAL.K; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, cx, cy + 2); c.restore(); }
function bigFive(c, cx, cy) {   // quorum_b "5 → 3": mono 78 px with a drawn arrow, in its own cartouche
  c.save(); const w = 330, h = 120; dblBox(c, cx - w / 2, cy - h / 2, w, h, PAL.slip, PAL.K, 5, 2);
  c.font = '700 78px NotoSansMono'; c.fillStyle = PAL.K; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('5', cx - 100, cy + 4); c.fillText('3', cx + 100, cy + 4);
  c.strokeStyle = PAL.K; c.lineWidth = 8; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); c.moveTo(cx - 50, cy); c.lineTo(cx + 50, cy); c.moveTo(cx + 24, cy - 24); c.lineTo(cx + 50, cy); c.lineTo(cx + 24, cy + 24); c.stroke(); c.restore();
}
function backTags(c, t) {
  const win = (tin, tout, d = .3) => Math.min(rev(t, [tin, tin + d]), tout ? lift(rev(t, [tout, tout + .24])) : 1);
  const tag = (text, cx, cy, tin, tout) => { const r = win(tin, tout); if (r > 0) stampFn(c, x => boxLabel(x, text, cx, cy), r, [4, -4]); };
  const chip = (rows, cy, tin, tout, o = {}) => { const r = win(tin, tout); if (r > 0) stampFn(c, x => card(x, rows, { cy, ...o }), r, [4, -4]); };
  const slip = (text, cy, tin, tout, o = {}) => { const r = win(tin, tout); if (r > 0) stampFn(c, x => tagSlip(x, text, 500, cy, o), r, [4, -4]); };
  const rows = (rr, cx, cy, tin, tout) => { const r = win(tin, tout); if (r > 0) stampFn(c, x => boxText(x, rr, cx, cy), r, [4, -4]); };
  const { P7L, P7R, DX, NX, NY, SEND, LEAD, RECV, COV1, COV2 } = G, mid = b => (b.x0 + b.x1) / 2 + 8;
  const OUT7 = 34.40, OUT10 = 52.80, OUT11 = 58.98, OUT12 = 63.12, OUT13 = 68.30;
  // B7
  tag(TXT.primary_label, mid(P7L), P7L.y0 + 42, Q.box7[0] + .1, OUT7); tag(TXT.primary_label, mid(P7R), P7R.y0 + 42, Q.boxR7[0] + .1, OUT7);
  slip(TXT.sb_a, 1010, Q.chipA7[0], OUT7, { size: 44, weight: 600, maxW: 520 });
  slip(TXT.sb_b, 1190, Q.chipB7[0], OUT7, { size: 44, weight: 600, italic: true, maxW: 520 });
  // B8-B9
  chip([segs(TXT.quorum_a)], 900, Q.chipA8[0], 38.98, { maxW: 800 });
  { const r = win(Q.chipB8[0], 38.98); if (r > 0) stampFn(c, x => bigFive(x, 500, 1060), r, [4, -4]); }
  chip(rowsOf(TXT.overlap), 1124, Q.chipO[0], 45.40, { maxW: 800 });
  chip([segs(TXT.one_per_term)], 1250, Q.chipP[0], 45.40, { maxW: 800 });
  // B10
  NX.forEach((x, i) => tag(TXT.log_label, x + 76, NY + 36, Q.nodes10[i] + .1, OUT10));
  tag(TXT.leader_label, 180, NY + 262, Q.crown10[0] + .05, Q.wash10[0]);
  chip([segs(TXT.raft_a)], 1060, Q.chipR[0], OUT10, { maxW: 800 });
  chip([segs(TXT.raft_b)], 1180, Q.chipRb[0], OUT10, { maxW: 800 });
  // B11
  tag(TXT.term1, 250, COV1.y0 + 40, Q.mini11[0] + .1, 55.12); tag(TXT.term2, 250, COV2.y0 + 40, Q.mini11[0] + .1, 55.12);
  chip([segs(TXT.term_up)], 668, Q.chipUp[0], 55.12, { cx: 600 });
  rows([[M('Primary'), S(' cũ')], [M('(term 1)')]], mid(SEND) - 8, (SEND.y0 + SEND.y1) / 2 + 4, Q.scene11[0] + .2, OUT11);
  rows([[M('Leader')], [M('(term 2)')]], mid(LEAD) - 8, (LEAD.y0 + LEAD.y1) / 2 + 4, Q.scene11[0] + .28, OUT11);
  tag(TXT.term2, mid(RECV) - 8, (RECV.y0 + RECV.y1) / 2 + 60, Q.eye11[0] + .1, OUT11);
  chip([segs(TXT.fence_a)], 1090, Q.x11[0] + .05, OUT11, { cx: 500, maxW: 800 });
  chip([segs(TXT.fencing)], 1215, Q.chipFence[0], OUT11, { cx: 500, maxW: 800 });
  // B12
  slip(TXT.cost2_a, 1050, Q.chipC[0], OUT12, { size: 44, weight: 600, maxW: 700 });
  chip([segs(TXT.cost2_b)], 1190, Q.chipC2[0], OUT12, { maxW: 800 });
  // B13
  NX.forEach((x, i) => tag(TXT.log_label, x + 76, NY + 36, Q.nodes13[i] + .1, OUT13));
  tag(TXT.leader_label, 180, NY + 292, Q.nodes13[0] + .3, OUT13);
  slip(TXT.differs_note, 1070, Q.note13[0], OUT13, { size: 44, weight: 600, maxW: 460 });
}


// ───────────────────────── overlays in screen space ─────────────────────────
const split = (s, sep) => { const i = s.indexOf(sep); return i < 0 ? [s, null] : [s.slice(0, i), s.slice(i + sep.length)]; };
const PL = [   // title plaques: [from, to, text, split separator, opts(t)]
  [Q.hookPlaque[0], 2.98, TXT.hook_text, null],
  [Q.day1Plaque[0], 8.80, TXT.day1_head, ' — '],
  [Q.day3Plaque[0], 12.42, TXT.day3_head, ' — '],
  [Q.day10Plaque[0], 15.20, TXT.day10_head, ' — '],
  [Q.rulePlaque[0], 30.02, TXT.rule_head, ' · '],
  [Q.sbPlaque[0], Q.qPlaque[0] - .05, TXT.sb_head, null],
  [Q.qPlaque[0], Q.consPlaque[0] - .05, TXT.quorum_head, null],
  [Q.consPlaque[0], Q.termPlaque[0] - .05, TXT.cons_head, ' — ', t => ({ subN: t >= Q.consSub ? 9 : 0 })],
  [Q.termPlaque[0], Q.costPlaque[0] - .05, TXT.term_head, ' — '],
  [Q.costPlaque[0], Q.differsPlaque[0] - .05, TXT.cost2_head, null],
  [Q.differsPlaque[0], 68.46, TXT.differs_head, null],
  [Q.nextPlaque[0], 75.10, TXT.next_ep, ': '],
];
// B2 cartouche: the village (Alfa) with a sub-line (the population)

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
  for (const [a, b, text, sep, optf] of PL) {
    const o = optf ? optf(t) : {};
    let [title, sub] = sep ? split(text, sep) : [text, null];
    if (o.sub) sub = o.sub;
    const titles = o.titles || [title];
    const pin = ss(rev(t, [a, a + .3])), pout = rev(t, [b - .15, b]);
    if (pin <= 0 || pout >= 1) continue;
    ctx.save(); ctx.globalAlpha = pin * (1 - pout); ctx.translate(0, (1 - pin) * -26);
    titlePlaque(ctx, titles, sub, { stampP: rev(t, [a + .25, a + .45]), subN: o.subN ?? 99 }); ctx.restore();
  }
  // B13: closing cartouche (replaces the subtitle) + the seal in the corner of the print
  if (t >= Q.closingA[0] && t < Q.closingOff) { const out = rev(t, [Q.closingOff - .2, Q.closingOff]); ctx.save(); ctx.globalAlpha = 1 - out; closing(ctx, rev(t, Q.closingA), rev(t, Q.closingB)); ctx.restore(); }
  if (t >= Q.seal14[0] && t < Q.closingOff) { const out = rev(t, [Q.closingOff - .2, Q.closingOff]); ctx.save(); ctx.globalAlpha = 1 - out; drawStamp(ctx, 180, 340, 118, rev(t, Q.seal14), { seed: 4 }); ctx.restore(); }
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