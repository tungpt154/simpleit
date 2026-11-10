// Drawing kit shared by every composition of the Đông Hồ style: geometry helpers and the "carving" primitives.
// Painter's order: every opaque shape carves its area out of every block beneath it (colours and key line), then adds its own colour and outline.
// A kit can draw in local coordinates: kit.at(cx, by, s, dir, fn) maps local (0,0)=feet centre, y up = negative, to the sheet at scale s, mirrored when dir = -1.
import { PAL, DH, carve, dense } from './print.js';
import { mulberry, TAU } from '/core/lib.js';

export const LW = DH ? 7 : 2.8;          // outline weight
export const LT = DH ? 4 : 1.8;          // thin line
export const ROBE = DH ? 'G' : 'B';      // robes: teal in Đông Hồ, indigo in the base look

export const ell = (cx, cy, rx, ry, n = 16, rot = 0, a0 = 0) => Array.from({ length: n }, (_, i) => { const a = a0 + i / n * TAU, x = Math.cos(a) * rx, y = Math.sin(a) * ry; return [cx + x * Math.cos(rot) - y * Math.sin(rot), cy + x * Math.sin(rot) + y * Math.cos(rot)]; });
export const bumpy = (cx, cy, rx, ry, bumps, amp, seed = 1) => { const R = mulberry(seed), n = bumps * 6; return Array.from({ length: n }, (_, i) => { const a = i / n * TAU, s = Math.abs(Math.sin(a * bumps / 2)); const k = 1 + amp * (s - .5) + (R() - .5) * amp * .25; return [cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]; }); };
export const q = (a, c, b, n = 10) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n, u = 1 - t; return [u * u * a[0] + 2 * u * t * c[0] + t * t * b[0], u * u * a[1] + 2 * u * t * c[1] + t * t * b[1]]; });

export function makeKit(L, P = 0) {
  const ALLK = Object.keys(L);   // K plus the colour blocks in use
  let T = null;                  // active local→sheet transform
  let OFF = 0;                   // ds47: horizontal offset applied to everything drawn after setOff() (auto-centring of the scene on x = 540)
  const tp0 = pts => T ? pts.map(([x, y]) => [T.nx + (x - T.ox) * T.s * T.fx, T.ny + (y - T.oy) * T.s]) : pts;
  const tp = pts => OFF ? tp0(pts).map(([x, y]) => [x + OFF, y]) : tp0(pts);
  const ts = r => T ? r * T.s : r;
  const at = (cx, by, s, dir, fn, ox = 0, oy = 0) => { const prev = T; T = { nx: cx, ny: by, s, fx: dir, ox, oy, lw: Math.max(.42, Math.min(1, s * 1.6)) }; try { fn(); } finally { T = prev; } };   // small figures get thinner lines
  const lwk = () => T ? T.lw : 1;

  // Layout registry (for tools/check-layout.mjs): every shape/stroke/dot extends the bbox of the open tag groups.
  const stack = [], items = [];
  const grow = (g, pts, m) => { for (const [px, py] of pts) { if (px - m < g.box[0]) g.box[0] = px - m; if (py - m < g.box[1]) g.box[1] = py - m; if (px + m > g.box[2]) g.box[2] = px + m; if (py + m > g.box[3]) g.box[3] = py + m; } };
  const rec = (pts, m = 0) => { for (const g of stack) grow(g, pts, m); };
  const tag = (name, fn, o = {}) => {
    const g = { name, box: [1e9, 1e9, -1e9, -1e9], kids: [], ...o }; stack.push(g);
    try { fn(); } finally { stack.pop(); }
    if (g.box[2] > g.box[0]) (stack.length ? stack[stack.length - 1].kids : items).push(g);
    return g;
  };

  const path = (x, pts, closed = true) => { const d = dense(pts, 7, closed); x.beginPath(); x.moveTo(d[0][0], d[0][1]); for (let i = 1; i < d.length; i++) x.lineTo(d[i][0], d[i][1]); if (closed) x.closePath(); };
  const pathSharp = (x, pts) => { x.beginPath(); x.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) x.lineTo(pts[i][0], pts[i][1]); x.closePath(); };
  const knockT = (pts, sharp) => { for (const k of ALLK) { const x = L[k]; x.save(); x.globalCompositeOperation = 'destination-out'; x.fillStyle = '#000'; (sharp ? pathSharp : path)(x, pts); x.fill(); x.restore(); } };
  const knock = (pts, sharp) => knockT(tp(pts), sharp);
  // opaque shape: carve, colour, outline
  const shape = (pts0, fill, { w = LW, line = true, seed = 1, sharp = false } = {}) => {
    if (fill === 'R' && K.noRed && !K.accent) K.violations.push('shape R'); 
    const pts = tp(pts0); rec(pts, line ? w * lwk() / 2 : 0);
    knockT(pts, sharp);
    if (fill) { const x = L[fill]; x.fillStyle = PAL[fill]; (sharp ? pathSharp : path)(x, pts); x.fill(); }
    if (line) carve(L.K, pts, w * lwk(), { closed: true, col: PAL.K, seed, per: sharp ? 1 : 6 });
  };
  const rect = (x0, y0, x1, y1, fill, o = {}) => shape([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], fill, { ...o, sharp: true });
  const stroke = (pts, w = LT, o = {}) => { const tpts = tp(pts); rec(tpts, w * lwk() / 2); carve(L.K, tpts, w * lwk(), { col: PAL.K, ...o }); };
  // white lines carved into a colour block (or the key block)
  const cut = (k, pts, w = 3, closed = false) => { const x = L[k]; x.save(); x.globalCompositeOperation = 'destination-out'; x.strokeStyle = '#000'; x.lineWidth = w * lwk(); x.lineCap = 'round'; x.lineJoin = 'round'; path(x, tp(pts), closed); x.stroke(); x.restore(); };
  const dot = (k, cx, cy, r) => { if (k === 'R' && K.noRed && !K.accent) K.violations.push('dot R'); const [[X, Y]] = tp([[cx, cy]]); rec([[X, Y]], ts(r)); const x = L[k]; x.fillStyle = PAL[k]; x.beginPath(); x.arc(X, Y, ts(r), 0, TAU); x.fill(); };
  const cutDot = (k, cx, cy, r) => { const [[X, Y]] = tp([[cx, cy]]); const x = L[k]; x.save(); x.globalCompositeOperation = 'destination-out'; x.beginPath(); x.arc(X, Y, ts(r), 0, TAU); x.fill(); x.restore(); };

  // —— figure parts ——
  // face: bare paper with a few carved strokes and two red cheek dots. dir = which way it looks (+1 right)
  const face = (cx, cy, r, dir = 1, { brow = 1, cheek = true, mouth = true, fx = 0, glasses = false, open = false, blank = false } = {}) => {
    shape(ell(cx, cy, r, r * 1.04, 14), null, { w: LW });
    if (blank) return;
    const ex = r * .30, ey = cy - r * .04, sh = dir * r * .12 + fx;
    [-1, 1].forEach(sd => { stroke(q([cx + sd * ex + sh - r * .13, ey], [cx + sd * ex + sh, ey - r * .1 * brow], [cx + sd * ex + sh + r * .13, ey], 4), LT + 1.5, { taper: [.2, .2] }); dot('K', cx + sd * ex + sh, ey + r * .06, r * .045); });
    if (glasses) [-1, 1].forEach(sd => stroke(ell(cx + sd * ex + sh, ey + r * .05, r * .2, r * .2, 12), LT, { closed: true, taper: [0, 0] }));
    if (glasses) stroke([[cx + sh - r * .1, ey + r * .05], [cx + sh + r * .1, ey + r * .05]], LT);
    stroke(q([cx + sh * 1.2, ey + r * .05], [cx + sh * 1.2 + dir * r * .1, ey + r * .27], [cx + sh * 1.2 - dir * r * .03, ey + r * .32], 4), LT);
    if (mouth) {
      if (open) { shape(ell(cx + sh * .9, cy + r * .55, r * .13, r * .09, 8), 'K', { w: LT - 1 }); }
      else stroke(q([cx + sh * .9 - r * .15, cy + r * .5], [cx + sh * .9, cy + r * .6], [cx + sh * .9 + r * .15, cy + r * .5], 4), LT, { taper: [.2, .2] });
    }
    if (cheek) [-1, 1].forEach(sd => dot('R', cx + sd * r * .55 + sh * .5, cy + r * .28, r * .13));
  };
  const hand = (x, y, r) => shape(ell(x, y, r, r * .9, 10), null, { w: LT + 1 });
  const foot = (x, y, s = 1) => shape(ell(x, y, 17 * s, 8 * s, 10), null, { w: LT + 1 });
  const letter = (x, y, s = 1, rot = -.15) => { // folded letter with a red dot seal
    const p = [[-20, -14], [20, -14], [20, 14], [-20, 14]].map(([a, b]) => [x + (a * Math.cos(rot) - b * Math.sin(rot)) * s, y + (a * Math.sin(rot) + b * Math.cos(rot)) * s]);
    shape(p, null, { w: LT + 1 }); stroke([p[0], p[2]], LT - 1); stroke([p[1], p[3]], LT - 1); dot('R', x, y, 6 * s);
  };
  // arm / leg: a tapered limb along 2–3 points, filled with `fill` (null = bare paper)
  const limb = (pts, widths, fill, o = {}) => {
    const d = dense(pts, 6), n = d.length, wd = i => { const t = i / (n - 1) * (widths.length - 1), a = Math.floor(t), b = Math.min(widths.length - 1, a + 1); return widths[a] + (widths[b] - widths[a]) * (t - a); };
    const Lp = [], Rp = [];
    for (let i = 0; i < n; i++) { const a = d[Math.max(0, i - 1)], b = d[Math.min(n - 1, i + 1)]; let dx = b[0] - a[0], dy = b[1] - a[1]; const m = Math.hypot(dx, dy) || 1; dx /= m; dy /= m; Lp.push([d[i][0] - dy * wd(i) / 2, d[i][1] + dx * wd(i) / 2]); Rp.push([d[i][0] + dy * wd(i) / 2, d[i][1] - dx * wd(i) / 2]); }
    shape([...Lp.filter((_, i) => i % 2 === 0 || i === n - 1), ...Rp.filter((_, i) => i % 2 === 0 || i === n - 1).reverse()], fill, { w: LW - 2, ...o });
  };
  // probe(fn): run fn on a throw-away kit (nothing is drawn on the sheet) and return the union box of its items → lets a scene centre a group on x = 540 exactly
  const probe = fn => { const mkc = () => { const c = document.createElement('canvas'); c.width = 8; c.height = 8; return c.getContext('2d'); }; const kk = makeKit(Object.fromEntries(ALLK.map(n => [n, mkc()])), P); kk.M = K.M; kk.tag('probe', () => fn(kk)); let b = [1e9, 1e9, -1e9, -1e9]; for (const it of kk.items) b = [Math.min(b[0], it.box[0]), Math.min(b[1], it.box[1]), Math.max(b[2], it.box[2]), Math.max(b[3], it.box[3])]; for (const [a, z] of kk.spans) b = [Math.min(b[0], a), b[1], Math.max(b[2], z), b[3]]; return b; };
  const reserve = (x0, y0, x1, y1) => rec(tp0([[x0, y0], [x1, y1]]).map(([x, y]) => [x + OFF, y]), 0);   // widen the open tag groups without drawing (layout reservation)
  const K = { violations: [], noRed: false, accent: false, spans: [], span: (a, b) => K.spans.push([a, b]), reserve, probe, getOff: () => OFF, L, P, tag, items, labels: [], dx: 0, measure: null, label: (text, x, y, size, o = {}) => { K.labels.push({ text, x: x + K.dx, y, size, ...o, bounds: o.bounds ? [o.bounds[0] + K.dx, o.bounds[1], o.bounds[2] + K.dx, o.bounds[3]] : null }); }, M: null, lines: null, setOff: dx => { OFF = dx; K.dx = dx; }, at, knock, shape, rect, stroke, cut, dot, cutDot, face, hand, foot, letter, limb };
  return K;
}
