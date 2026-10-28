// New props for ds12 "Hai cuốn sổ cùng làm chủ" (everything drawn with the kit; the only lettering is set by main.js as text on the print).
// Colour rules of the storyboard: paper is the ground; yellow only in the narrow strip of earth and on a few figures (never on roofs, books, mats, signs, baskets, stores, stalls, water);
// props are ink + teal + paper with a thin vermilion edge. The back of the sheet is black + teal with ONE red accent at a time.
import { lerp, clamp, TAU } from '/core/lib.js';
import { LW, LT, ell, q } from './kit.js';
import { thickPoly } from './props4.js';
import { checkMark } from './props.js';
import { flood } from './props10.js';
import { grain } from './props8.js';

export const dashRect = (k, x0, y0, x1, y1, w = LT + 1, dash = 12, gap = 9) => {
  const side = (a, b, c, d) => { const m = Math.hypot(c - a, d - b), ux = (c - a) / m, uy = (d - b) / m; for (let s = 0; s < m - 2; s += dash + gap) { const e = Math.min(m, s + dash); k.stroke([[a + ux * s, b + uy * s], [a + ux * e, b + uy * e]], w, { taper: [0, 0] }); } };
  side(x0, y0, x1, y0); side(x1, y0, x1, y1); side(x1, y1, x0, y1); side(x0, y1, x0, y0);
};
export const dashRing = (k, cx, cy, rx, ry, w = LT + 1, n = 14) => {
  for (let i = 0; i < n; i++) { const a0 = i / n * TAU, a1 = a0 + TAU / n * .58; k.stroke(Array.from({ length: 5 }, (_, j) => { const a = lerp(a0, a1, j / 4); return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]; }), w, { taper: [0, 0] }); }
};
// an ink ring drawn up to f (0..1) of its way round, in a given block colour
export function inkRing(k, cx, cy, rx, ry, f, w = 8, fill = 'G', a0 = -Math.PI / 2) {
  const n = Math.round(clamp(f) * 48); if (n < 2) return;
  thickPoly(k, Array.from({ length: n + 1 }, (_, i) => { const a = a0 + i / 48 * TAU; return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]; }), w, fill);
}

// ───────────────────────────── the ballot: a bamboo slip (thẻ tre), empty (dashed) or cast (solid ink with a paper node) ─────────────────────────────
export function phieuTre(k, cx, cy, filled = false, s = 1) {
  const w = 26 * s, h = 58 * s;
  if (filled) { k.rect(cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2, 'K', { w: LT + 1 }); k.cut('K', [[cx - w / 2 + 4, cy - 2 * s], [cx + w / 2 - 4, cy - 2 * s]], 3.4 * s); }
  else dashRect(k, cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2, LT, 9, 7);
}
// three slips above a keeper's head; n of them cast; `full` frames the row heavily ("đủ")
export function phieuRow(k, cx, y, n = 0, full = false) {
  if (full) k.rect(cx - 66, y - 10, cx + 66, y + 70, null, { w: LW });
  for (let i = 0; i < 3; i++) phieuTre(k, cx + (i - 1) * 40, y + 30, i < n, 1.15);
}

// ───────────────────────────── the comparison bubble (soSanh): the voter's book | the candidate's book, then ✓ (vote) or ✕ (refuse). Lines = "how full"; no digits ─────────────────────────────
const LINE = [1, .8, 1, .88, .72, .94];
function miniSo(k, cx, cy, n) {
  const x0 = cx - 40, x1 = cx + 40, y0 = cy - 50, y1 = cy + 50;
  k.rect(x0, y0, x1, y1, null, { w: LT + 1 });
  k.rect(x0, y0, x0 + 12, y1, 'G', { w: LT });
  for (let i = 0; i < n; i++) k.stroke([[x0 + 22, y0 + 12 + i * 16], [x0 + 22 + 50 * LINE[i % 6], y0 + 12 + i * 16]], LT + .6, { taper: [0, 0] });
}
export function soSanh(k, cx, y, voterN, candN, verdict = null, tailX = cx) {
  const w = 236, h = 170, x0 = cx - w / 2, x1 = cx + w / 2, tx = clamp(tailX, x0 + 34, x1 - 34);
  k.shape([[x0, y], [x1, y], [x1, y + h], [tx + 18, y + h], [tx, y + h + 34], [tx - 18, y + h], [x0, y + h]], null, { w: LW - 1, sharp: true });
  miniSo(k, cx - 66, y + 66, voterN); miniSo(k, cx + 66, y + 66, candN);
  k.stroke([[cx - 14, y + 58], [cx + 14, y + 58]], LT + 2, { taper: [0, 0] }); k.stroke([[cx - 14, y + 74], [cx + 14, y + 74]], LT + 2, { taper: [0, 0] });
  if (verdict === 'check') checkMark(k, cx, y + 142, 20);
  if (verdict === 'cross') { k.shape(ell(cx, y + 142, 20, 20, 14), null, { w: LT + 2 }); k.stroke([[cx - 9, y + 133], [cx + 9, y + 151]], LT + 3); k.stroke([[cx + 9, y + 133], [cx - 9, y + 151]], LT + 3); }
}

// ───────────────────────────── the main book with a label strip (soKhoa) and the loose page with a tab (trangKhoa). Lettering is set by main.js at the returned centre ─────────────────────────────
export function soKhoa(k, cx, cy, s, bookFn, sealFn) {
  bookFn(k, cx, cy, s);
  const lx = cx + 12 * s, ly = cy + 6 * s;
  k.rect(lx - 78, ly - 28, lx + 78, ly + 28, null, { w: LT + 1 });
  if (sealFn) sealFn(k, cx + 98 * s, cy - 70 * s, Math.min(64, 54 * s + 8));
  return { x: lx, y: ly };
}
export function trangKhoa(k, cx, cy, s = 1, cross = 0) {
  const w = 150 * s, h = 190 * s;
  k.rect(cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2, null, { w: LW - 1 });
  k.rect(cx - w / 2, cy - h / 2 - 46 * s, cx + w / 2, cy - h / 2, null, { w: LT + 1 });
  for (let i = 0; i < 4; i++) k.stroke([[cx - w / 2 + 22 * s, cy - h / 2 + 36 * s + i * 34 * s], [cx + w / 2 - (i === 3 ? 60 : 22) * s, cy - h / 2 + 36 * s + i * 34 * s]], LT - .4);
  if (cross > 0) {
    const a = cross >= 1 ? 1 : cross;
    thickPoly(k, [[cx - w / 2 + 8, cy - h / 2 + 8], [lerp(cx - w / 2 + 8, cx + w / 2 - 8, a), lerp(cy - h / 2 + 8, cy + h / 2 - 8, a)]], 12, 'R');
    if (cross >= 1) thickPoly(k, [[cx + w / 2 - 8, cy - h / 2 + 8], [cx - w / 2 + 8, cy + h / 2 - 8]], 12, 'R');
  }
  return { x: cx, y: cy - h / 2 - 23 * s };
}

// ───────────────────────────── a winnowing basket of grain (thúng thóc): paper basket, ink weave, grains on top. No yellow ─────────────────────────────
export function thungThoc(k, cx, by, s = 1) {
  const R = a => a.map(([x, y]) => [cx + x * s, by + y * s]);
  k.shape(R([[-74, -66], [74, -66], [56, 0], [-56, 0]]), null, { w: LW - 1, sharp: true });
  for (let i = 0; i < 4; i++) k.stroke(R([[-70 + i * 4, -52 + i * 14], [70 - i * 4, -52 + i * 14]]), LT - .4);
  for (let i = 0; i < 6; i++) k.stroke(R([[-54 + i * 21, -62], [-44 + i * 17, -2]]), LT - 1.2);
  k.shape(R(ell(0, -68, 78, 20, 16)), null, { w: LW - 1 });
  const G = [[0, -86, .1], [-30, -82, -.2], [30, -82, .3], [-56, -76, .05], [56, -78, -.1], [-14, -96, -.3], [18, -97, .2], [-42, -90, .4], [44, -90, -.4], [0, -104, 0]];
  G.forEach(([dx, dy, r]) => grain(k, cx + dx * s, by + dy * s, r, s));
}

// ───────────────────────────── the back of the sheet ─────────────────────────────
// a machine box with a spine, a header strip (label "log" set by main.js at y0 + 40) and n written lines. state: 'normal' | 'cand' (heavy dashed frame round it)
export const NB = { w: 140, h: 220 };
export function nodeBox(k, x0, y0, n = 0, state = 'normal') {
  const x1 = x0 + NB.w, y1 = y0 + NB.h;
  if (state === 'cand') dashRect(k, x0 - 12, y0 - 12, x1 + 12, y1 + 12, LT + 3, 18, 10);
  k.rect(x0, y0, x1, y1, null, { w: LW + 1 });
  k.rect(x0, y0, x0 + 13, y1, 'G', { w: LW - 2 });
  for (let i = 0; i < 3; i++) k.cut('G', [[x0 + 3, y0 + 34 + i * 44], [x0 + 10, y0 + 34 + i * 44]], 3);
  k.stroke([[x0 + 13, y0 + 66], [x1, y0 + 66]], LT + 1);
  for (let i = 0; i < Math.min(n, 5); i++) k.stroke([[x0 + 34, y0 + 90 + i * 24], [x0 + 34 + (NB.w - 56) * LINE[i % 6], y0 + 90 + i * 24]], LT + .8, { taper: [0, 0] });
  k.rect(x0 - 8, y1, x1 + 8, y1 + 11, 'K', { w: LT });
}
// the vote dot (r 46): 'empty' | 'black' | 'red' | 'off' (dashed, with a small cross) | 'dim' (thin dashed)
export function voteDot(k, cx, cy, state = 'empty', r = 46) {
  if (state === 'black') k.shape(ell(cx, cy, r, r, 18), 'K', { w: LW });
  else if (state === 'red') k.shape(ell(cx, cy, r, r, 18), 'R', { w: LW });
  else if (state === 'off') { dashRing(k, cx, cy, r, r, LT + 2, 12); k.stroke([[cx - 16, cy - 16], [cx + 16, cy + 16]], LT + 3); k.stroke([[cx + 16, cy - 16], [cx - 16, cy + 16]], LT + 3); }
  else if (state === 'dim') dashRing(k, cx, cy, r, r, LT - .8, 16);
  else k.shape(ell(cx, cy, r, r, 18), null, { w: LW });
}
// a crown of three points (the sign of a Leader / of a Primary that thinks it is the main one); red when it is the red accent
export function crown(k, cx, cy, s = 1, red = false) {
  const P = a => a.map(([x, y]) => [cx + x * s, cy + y * s]);
  k.shape(P([[-30, 14], [-30, -12], [-15, 2], [0, -20], [15, 2], [30, -12], [30, 14]]), red ? 'R' : null, { w: LT + 2 * s, sharp: true });
  [[-30, -12], [0, -20], [30, -12]].forEach(([x, y]) => k.dot('K', cx + x * s, cy + (y - 7) * s, 4.2 * s));
}
// the cut line between two boxes: two stubs with torn (sawtooth) ends; `red` adds two heavy slashes in the gap
export function cutLink(k, x0, x1, y, red = 0) {
  const mid = (x0 + x1) / 2, a = mid - 58, b = mid + 58;
  const zig = (xs, dir) => { const p = []; for (let i = 0; i < 5; i++) p.push([xs + dir * i * 10, y + (i % 2 ? -14 : 14)]); return p; };
  k.stroke([[x0, y], [a - 40, y]], LT + 3, { taper: [0, 0] }); k.stroke(zig(a - 40, 1).map(([x, yy], i) => i === 0 ? [x, y] : [x, yy]), LT + 3, { taper: [0, 0] });
  k.stroke([[x1, y], [b + 40, y]], LT + 3, { taper: [0, 0] }); k.stroke(zig(b + 40, -1).map(([x, yy], i) => i === 0 ? [x, y] : [x, yy]), LT + 3, { taper: [0, 0] });
  if (red > 0) { thickPoly(k, [[mid - 34, y + 36], [mid - 10, y - 36]], 12, 'R'); if (red >= 1) thickPoly(k, [[mid + 6, y + 36], [mid + 30, y - 36]], 12, 'R'); }
}
// a bamboo fence column (hàng rào) from y0 to y1 with a gap [gy0, gy1] for the allowed arrow; `heavy` thickens the posts (fencing)
export function fenceV(k, x, y0, y1, gy0, gy1, heavy = false) {
  const hw = heavy ? 20 : 14, w = heavy ? LW + 2 : LW - 1;
  const post = (a, b) => {
    k.rect(x - hw, a, x + hw, b, null, { w, sharp: true });
    for (let y = a + 36; y < b - 10; y += 40) k.stroke([[x - hw, y], [x + hw, y]], LT);
    k.rect(x - hw - 3, a - 7, x + hw + 3, a + 2, 'K', { w: LT - 1, sharp: true }); k.rect(x - hw - 3, b - 2, x + hw + 3, b + 7, 'K', { w: LT - 1, sharp: true });
  };
  post(y0, gy0); post(gy1, y1);
}
// ───────────────────────────── the teaser: store, stall, stream, banks ─────────────────────────────
// the grain store (kho lương) of xóm Đông: paper roof with a thin vermilion ridge, plank walls in ink, double door, three sacks (ink only). x0..x1 = 320 px wide, roof top y0
export function khoLuong(k, x0, y0, x1, ground) {
  const cx = (x0 + x1) / 2, w = x1 - x0, ry = y0 + 170;
  const wall0 = ry, wall1 = ground;
  k.rect(x0 + 24, wall0, x1 - 24, wall1, null, { w: LW });
  for (let x = x0 + 24 + 28; x < x1 - 24; x += 28) k.stroke([[x, wall0 + 8], [x, wall1 - 6]], LT - 1.2);
  k.rect(cx - 62, wall0 + 92, cx + 62, wall1, null, { w: LW - 1 }); k.stroke([[cx, wall0 + 92], [cx, wall1]], LT + 1);
  k.shape([[x0, ry + 6], [x0 + w * .2, y0], [x1 - w * .2, y0], [x1, ry + 6]], null, { w: LW, sharp: true });
  for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) { const wd = lerp(w * .62, w * .9, (r + .5) / 3), x = cx - wd / 2 + wd * (i + (r % 2) * .5) / 6 + 12, y = y0 + 22 + r * 40; k.stroke(q([x - 12, y + 7], [x, y - 7], [x + 12, y + 7], 4), LT - .6); }
  k.rect(x0 + w * .2 - 8, y0 - 12, x1 - w * .2 + 8, y0, 'R', { w: LT, sharp: true });
  k.rect(x0 - 6, ry + 6, x1 + 6, ry + 18, 'K', { w: LT });
  [[x0 + 8, 56], [x1 - 70, 62], [x1 - 40, 44]].forEach(([sx, sh], i) => {
    const bx = sx, by = wall1;
    k.shape([[bx, by], [bx + 6, by - sh], [bx + 22, by - sh - 8], [bx + 38, by - sh], [bx + 44, by]], null, { w: LT + 2, sharp: true });
    k.stroke([[bx + 6, by - sh + 12], [bx + 38, by - sh + 12]], LT - .6);
  });
}
// the stall (quầy chợ) of xóm Chợ: awning in black / paper stripes with a thin red band, counter, basket of rice. x0..x1 ~ 250 px
export function quayCho(k, x0, y0, x1, ground, thung) {
  const w = x1 - x0, ay = y0 + 110, n = 7;
  [x0 + 18, x1 - 36].forEach(x => k.rect(x, ay, x + 18, ground, 'K', { w: LT, sharp: true }));
  k.rect(x0 + 8, ground - 120, x1 - 8, ground - 90, null, { w: LW });
  [x0 + 36, x1 - 54].forEach(x => k.rect(x, ground - 90, x + 18, ground, 'K', { w: LT, sharp: true }));
  for (let i = 0; i < n; i++) {
    const t0 = i / n, t1 = (i + 1) / n, tx = t => lerp(x0 + 24, x1 - 24, t), bx = t => lerp(x0 - 10, x1 + 10, t);
    k.shape([[tx(t0), y0], [tx(t1), y0], [bx(t1), ay], [bx(t0), ay]], i % 2 ? null : 'K', { w: LT + 1, sharp: true });
  }
  k.rect(x0 - 10, ay, x1 + 10, ay + 12, 'R', { w: LT - 1, sharp: true });
  thung(k, (x0 + x1) / 2, ground - 120, .9);
}
// the stream cutting the road: a tall band of water (the flood pattern), three down-chevrons, splashes on both banks. y0..y1, step t reveals it from the bottom
export function dongChay(k, x0, x1, y0, y1, P = 0) {
  flood(k, y0, x0, x1, y1, P);
  const cx = (x0 + x1) / 2;
  [y0 + 110, y0 + 250, y0 + 390].forEach((y, i) => { if (y < y1 - 40) k.stroke([[cx - 46, y - 18 + (i + P) % 2 * 4], [cx, y + 22], [cx + 46, y - 18 + (i + P) % 2 * 4]], LT + 4, { taper: [.2, .2] }); });
  [x0, x1].forEach((x, s) => { for (let i = 0; i < 4; i++) { const y = y0 + 150 + i * 90 + ((i + P + s) % 3) * 8; k.stroke(q([x + (s ? 8 : -8), y], [x + (s ? 28 : -28), y - 20], [x + (s ? 14 : -14), y - 34], 5), LT, { taper: [.1, .6] }); } });
}
// the broken bank of the road on one side of the stream: torn edge + a couple of fallen clods
export function bo(k, x, y0, y1, side = 1) {
  const p = []; for (let y = y0; y <= y1; y += 18) p.push([x + side * (((y - y0) / 18) % 2 ? 0 : 14), y]);
  k.stroke(p, LT + 3, { taper: [0, 0] });
  k.shape(ell(x + side * 30, y1 - 16, 14, 9, 8), null, { w: LT }); k.shape(ell(x + side * 54, y1 - 40, 10, 7, 8), null, { w: LT });
}

// a plain box with a teal spine and no header strip (the labels are set inside it by main.js)
export function plainBox(k, x0, y0, x1, y1, o = {}) {
  k.rect(x0, y0, x1, y1, null, { w: LW + 1 });
  k.rect(x0, y0, x0 + 13, y1, 'G', { w: LW - 2 });
  for (let i = 0; i < 3; i++) k.cut('G', [[x0 + 3, y0 + 30 + i * 44], [x0 + 10, y0 + 30 + i * 44]], 3);
  k.rect(x0 - 8, y1, x1 + 8, y1 + 11, 'K', { w: LT });
}
// a small candidate book (three lines) for the "one slip, one candidate" picture
export function candBox(k, x0, y0, x1, y1) {
  k.rect(x0, y0, x1, y1, null, { w: LW });
  k.rect(x0, y0, x0 + 14, y1, 'G', { w: LW - 2 });
  for (let i = 0; i < 3; i++) k.stroke([[x0 + 34, y0 + 30 + i * 28], [x1 - 22 - (i === 2 ? 30 : 0), y0 + 30 + i * 28]], LT + .6, { taper: [0, 0] });
}
// the heavy dashed frame of a candidate box
export function candFrame(k, x0, y0) { dashRect(k, x0 - 12, y0 - 12, x0 + NB.w + 12, y0 + NB.h + 12, LT + 3, 18, 10); }
// the two red slashes alone (the cut line itself is drawn by cutLink)
export function cutSlash(k, x0, x1, y, f = 1) {
  const mid = (x0 + x1) / 2;
  thickPoly(k, [[mid - 34, y + 36], [lerp(mid - 34, mid - 10, f), lerp(y + 36, y - 36, f)]], 12, 'R');
  if (f >= .5) { const g = clamp((f - .5) * 2); thickPoly(k, [[mid + 6, y + 36], [lerp(mid + 6, mid + 30, g), lerp(y + 36, y - 36, g)]], 12, 'R'); }
}
// a curved arrow a -> b with control point c; the head is a solid triangle on the last tangent
export function curveArrow(k, a, c, b, w = 8, fill = 'K', f = 1) {
  const pts = q(a, c, b, 18), n = Math.max(2, Math.round(clamp(f) * 18));
  const part = pts.slice(0, n + 1);
  k.stroke(part.slice(0, Math.max(2, part.length - (f >= 1 ? 2 : 0))), w, { taper: [0, 0] });
  if (f >= 1) {
    const e = pts[18], p = pts[16], dx = e[0] - p[0], dy = e[1] - p[1], m = Math.hypot(dx, dy) || 1, ux = dx / m, uy = dy / m, nx = -uy, ny = ux, hl = 34, hw = 17;
    k.shape([[e[0] + ux * 6, e[1] + uy * 6], [e[0] - ux * hl + nx * hw, e[1] - uy * hl + ny * hw], [e[0] - ux * hl - nx * hw, e[1] - uy * hl - ny * hw]], fill, { w: LT, sharp: true });
  }
}
