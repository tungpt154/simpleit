// The back of the sheet (B7-B12) of ds15 "Xóm Chợ quá đông": plain paper, black line and teal, ONE red accent at a time:
//   B7 the hot cell (solid vermilion) · B8 the red cap of the market column · B9 the red bars of the crowded run of keys · B10 the red arrows of "ask the whole hamlet"
//   B11 the hot cell again (the one key that is too hot) · B12 the red dots / arcs of the keys that change cell.
// Parts: { id, bbox, t:[a,b] print-in, out:[a,b] wash-out, dyn:[a,b] (rebuilt every 8 fps inside this window), draw(k, t, P) }.
// Text lives in main.js (backTags): the labels, digits and chips.   No digits on the diagrams except the cell numbers 1-5 (set by main.js). No units, no product names.
// What is drawn is exactly what the script says (storyboard "Ghi chú cho motion-producer"): one cell overloaded; load columns; a list of values vs a strip cut into runs;
// a mill that spreads the keys over five cells; one very hot key in one cell; "mod N": adding a cell moves most of the keys.
import { lerp, clamp, ss } from '/core/lib.js';
import { LW, LT, ell, q } from './kit.js';
import { Q } from './story.js';
import { thickPoly } from './props4.js';
import { dashedInk, thinBook } from './props9.js';
import { eyeIcon } from './props10.js';
import { baHaiIcon } from './props5.js';
import { warnTri } from './props11.js';
import { dashedRect13 } from './props13.js';
import { oShard15, soPhong15, cotTai15, dai15, vachNong15, coiXay15, banTinh15, theTen15, coHo15, arrow15, key15, MILL } from './props15.js';

const rev = (t, [a, b]) => clamp((t - a) / (b - a));
const bb = (x0, y0, x1, y1, m = 18) => [Math.floor(x0 - m), Math.floor(y0 - m), Math.ceil(x1 + m), Math.ceil(y1 + m)];
export const PARTS = [];
const part = p => PARTS.push(p);
const IN = (t, d = .25) => [t, t + d];
const cnt = (t, arr) => arr.filter(w => t >= w).length;

// geometry (shared with main.js, which sets the labels, digits and chips)
export const CX = [145, 315, 485, 655, 825];                                   // the five hamlets / cells
export const G = {
  C7: { y0: 650, y1: 950, w: 150 }, BK7: 1118, NM7: 1005,
  COL8: { base: 820, w: 100, h: [100, 180, 200, 200, 130], lim: 650 }, NM8: 858,
  L9: { name: 488, arrow: [515, 610], book: 665 }, BAND9: { x0: 80, x1: 880, y0: 930, y1: 1070 },
  MILL10: { cx: 380, by: 794, s: .7 }, CELL10: { y0: 880, y1: 1020, w: 150 }, CARD10: { cx: [230, 380, 530], cy: 495 }, ASK10: { cx: 480, cy: 1108 },
  MILL11: { cx: 600, by: 950, s: .7 }, CELL11: { y0: 1010, y1: 1110, w: 150 },
  AB12: { cx: 190, by: 720, s: .9 }, MILL12: { cx: 540, by: 720, s: .78 }, EYE12: { cx: 800, cy: 610 },
  CELL12: { y0: 880, y1: 1030, w: 110, cx: [118, 253, 388, 523, 658, 793] },
};
const mixy = (cx, w) => [cx - w / 2, cx + w / 2];

// ───────────── B7: five cells, one overloaded (solid vermilion). Arrows pile on it; the other cells get one each ─────────────
const KEEP_N = [3, 3, 0, 3, 3];
CX.forEach((cx, i) => {
  const [x0, x1] = mixy(cx, G.C7.w), hot = i === 2;
  part({
    id: 'cell7_' + i, bbox: bb(x0, G.C7.y0 - 80, x1, G.C7.y1 + 14, 14), t: IN(Q.cell7[i]), out: Q.out7, dyn: hot ? [Q.hotRed7[0] - .05, Q.out7[0] + .3] : null,
    draw(k, t, P) { oShard15(k, x0, G.C7.y0, x1, G.C7.y1, { state: hot && t >= Q.hotRed7[0] ? 'hot' : 'normal', n: KEEP_N[i], P }); },
  });
  part({
    id: 'bk7_' + i, bbox: bb(x0, G.BK7 - 70, x1, G.BK7 + 60, 12), t: IN(Q.cell7[i] + .25), out: Q.out7,
    draw(k) { if (hot) soPhong15(k, cx, G.BK7, .3, 3); else thinBook(k, cx, G.BK7, .5); },
  });
  if (!hot) part({ id: 'arr7_' + i, bbox: bb(cx - 20, 520, cx + 20, 650, 12), t: IN(Q.one7[0] + i * .03, .2), out: Q.out7, draw(k) { arrow15(k, cx, 540, cx, 640, 6); } });
});
[-62, -22, 22, 62].forEach((dx, j) => part({
  id: 'arrH7_' + j, bbox: bb(485 - 90, 440, 485 + 90, 620, 12), t: IN(Q.arr7[j], .2), out: Q.out7,
  draw(k) { arrow15(k, 485 + dx * 1.15, 470, 485 + dx * .45, 592, 7); },
}));

// ───────────── B8: five load columns, the market hamlet's goes over the frame ─────────────
const colH = (i, t) => {
  const h = G.COL8.h[i];
  if (i !== 2) return h;
  const base = t < Q.jump8[0] ? h : t < Q.jump8[1] ? h + 70 : h + 150;
  const pulse = Q.pulse8.some(w => t >= w && t < w + .125) ? 12 : 0;
  return base + (t >= Q.jump8[1] ? pulse : 0);
};
part({
  id: 'lim8', bbox: bb(60, G.COL8.lim - 10, 910, G.COL8.base + 10, 10), t: IN(Q.col8[0] - .1, .3), out: Q.out8,
  draw(k) { dashedInk(k, 70, G.COL8.lim, 900, G.COL8.lim, 5, 26, 16); k.stroke([[70, G.COL8.base + 2], [900, G.COL8.base + 2]], LW, { taper: [0, 0] }); },
});
CX.forEach((cx, i) => {
  const x0 = cx - G.COL8.w / 2, dynW = i === 2 ? [Q.jump8[0] - .05, Q.pulse8[3] + .3] : (i === 0 || i === 4) ? [Q.low8[0] - .05, Q.low8[2] + .3] : null;
  part({
    id: 'col8_' + i, bbox: bb(x0, G.COL8.base - 420, x0 + G.COL8.w, G.COL8.base + 4, 24), t: IN(Q.col8[i]), out: Q.out8, dyn: dynW,
    draw(k, t) {
      if ((i === 0 || i === 4) && t >= Q.low8[0] && t < Q.low8[2] + .3 && Math.floor(t * 8) % 2 === 1) return;      // the two quiet hamlets blink (fade)
      cotTai15(k, x0, G.COL8.base, G.COL8.w, colH(i, t), { red: i === 2 && t >= Q.jump8[1] });
    },
  });
});
part({ id: 'under8', bbox: bb(60, 880, 910, 894, 8), t: IN(Q.dot8[0], .3), out: Q.out8, draw(k) { dashedInk(k, 80, 887, 870, 887, 5, 8, 12); arrow15(k, 860, 887, 900, 887, 5); } });

// ───────────── B9: list of values (name -> one book each) above; a strip of keys cut into runs below ─────────────
CX.forEach((cx, i) => {
  part({
    id: 'li9_' + i, bbox: bb(cx - 60, G.L9.arrow[0] - 4, cx + 60, G.L9.book + 56, 10), t: IN(Q.list9[i]), out: Q.out9,
    draw(k) { arrow15(k, cx, G.L9.arrow[0], cx, G.L9.arrow[1], 6); if (i === 2) soPhong15(k, cx, G.L9.book, .3, 2); else thinBook(k, cx, G.L9.book, .5); },
  });
});
part({
  id: 'liP9', bbox: bb(485 - 24, G.L9.arrow[0] - 4, 485 + 24, G.L9.arrow[1] + 2, 8), t: [Q.pulse9[0], Q.pulse9[0] + .05], out: Q.out9, dyn: [Q.pulse9[0] - .02, Q.pulse9[2] + .2],
  draw(k, t) { if (Math.floor(t * 8) % 2 === 0) arrow15(k, 485, G.L9.arrow[0], 485, G.L9.arrow[1], 13); },
});
part({
  id: 'dai9', bbox: bb(G.BAND9.x0, G.BAND9.y0 - 20, G.BAND9.x1, G.BAND9.y1 + 20, 18), t: IN(Q.band9[0], .4), out: Q.out9, dyn: [Q.cut9[0] - .05, Q.redBars9 + .2],
  draw(k, t) { dai15(k, G.BAND9.x0, G.BAND9.y0, G.BAND9.x1, G.BAND9.y1, { cuts: cnt(t, Q.cut9), lit: t >= Q.ae9[0] ? 0 : -1, redBars: t >= Q.redBars9 }); },
});

// ───────────── B10: the mill spreads keys evenly over five cells; asking "the whole hamlet" goes to every cell (red) ─────────────
const M10 = G.MILL10, C10 = G.CELL10;
part({ id: 'mill10', bbox: bb(M10.cx - 150, M10.by - 260, M10.cx + 170, M10.by + 6, 16), t: IN(Q.mill10[0]), out: Q.out10, dyn: [Q.mill10[0], Q.out10[0] + .3], draw(k, t, P) { coiXay15(k, M10.cx, M10.by, M10.s, { P }); } });
G.CARD10.cx.forEach((cx, i) => part({
  id: 'card10_' + i, bbox: bb(cx - 100, 450, cx + 100, 600, 10), t: IN(Q.cards10[i]), out: Q.out10,
  draw(k) { theTen15(k, cx, G.CARD10.cy, 170, 76, i === 2); arrow15(k, cx + (M10.cx - cx) * .12, 540, cx + (M10.cx - cx) * .42, 600, 5); },
}));
CX.forEach((cx, i) => {
  const [x0, x1] = mixy(cx, C10.w), nn = [3, 4, 3, 4, 3][i];
  part({
    id: 'cell10_' + i, bbox: bb(x0, C10.y0 - 60, x1, C10.y1 + 14, 14), t: IN(Q.cells10[i]), out: Q.out10, dyn: [Q.lit10[0] - .02, Q.lit10[1] + .1],
    draw(k, t) { oShard15(k, x0, C10.y0, x1, C10.y1, { state: t >= Q.lit10[0] ? 'lit' : 'normal', n: nn }); },
  });
  part({ id: 'flag10_' + i, bbox: bb(x1 - 50, C10.y0 - 70, x1 + 4, C10.y0 + 2, 6), t: IN(Q.scatter10[i], .2), out: Q.out10, draw(k) { coHo15(k, x1 - 22, C10.y0, 1.0); } });
  part({
    id: 'red10_' + i, bbox: bb(Math.min(cx, G.ASK10.cx) - 20, C10.y1 - 4, Math.max(cx, G.ASK10.cx) + 20, G.ASK10.cy - 30, 12), t: IN(Q.red10[i], .2), out: Q.out10,
    draw(k) { arrow15(k, G.ASK10.cx + (cx - G.ASK10.cx) * .14, G.ASK10.cy - 40, cx, C10.y1 + 14, 7, true); },
  });
});
part({
  id: 'grain10', bbox: bb(M10.cx - 40, M10.by - 4, 860, C10.y0 + 10, 12), t: [Q.fall10[0], Q.fall10[0] + .05], out: Q.out10, dyn: [Q.fall10[0], Q.rain10[4] + .5],
  draw(k, t, P) {
    const st = Math.floor(t * 8);
    if (t < Q.rain10[0]) { Q.fall10.forEach((w, i) => { if (t >= w && t < w + .3) k.shape(ell(M10.cx + (i % 2 ? 6 : -6), M10.by + 6 + (t - w) * 160, 6, 6, 8), 'K', { w: LT - 2 }); }); return; }
    CX.forEach((cx, i) => {
      if (t < Q.rain10[i]) return;
      const f = clamp((t - Q.rain10[i]) / .35);
      for (let j = 0; j < 3; j++) { const u = clamp(f * 1.2 - j * .2); if (u <= 0) continue; const x = lerp(M10.cx, cx, u), y = lerp(M10.by + 6, C10.y0 + 14, u * u * .7 + u * .3) + ((st + j + i) % 2) * 3; k.shape(ell(x, y, 6, 6, 8), 'K', { w: LT - 2 }); }
    });
  },
});
part({ id: 'ask10', bbox: bb(G.ASK10.cx - 110, G.ASK10.cy - 50, G.ASK10.cx + 110, G.ASK10.cy + 50, 12), t: IN(Q.ask10[0]), out: Q.out10, draw(k) { theTen15(k, G.ASK10.cx, G.ASK10.cy, 200, 80, true); } });

// ───────────── B11: one key that is too hot goes through the mill and lands in ONE cell (the fourth), the others stay (almost) empty ─────────────
const M11 = G.MILL11, C11 = G.CELL11;
part({ id: 'mill11', bbox: bb(M11.cx - 150, M11.by - 260, M11.cx + 170, M11.by + 6, 16), t: IN(Q.mill11[0]), out: Q.out11, dyn: [Q.mill11[0], Q.out11[0] + .3], draw(k, t, P) { coiXay15(k, M11.cx, M11.by, M11.s, { P }); } });
CX.forEach((cx, i) => {
  const [x0, x1] = mixy(cx, C11.w), hot = i === 3;
  part({
    id: 'cell11_' + i, bbox: bb(x0, C11.y0 - 100, x1, C11.y1 + 14, 14), t: IN(Q.cells11[i]), out: Q.out11, dyn: hot ? [Q.hotCell11[0] - .05, Q.out11[0] + .3] : null,
    draw(k, t, P) { oShard15(k, x0, C11.y0, x1, C11.y1, { state: hot && t >= Q.hotCell11[0] ? 'hot' : 'normal', n: 1, over: hot, P }); },
  });
});
part({ id: 'line11', bbox: bb(560, M11.by - 2, 700, C11.y0 + 4, 14), t: Q.line11, out: Q.out11, draw(k) { arrow15(k, M11.cx - 12, M11.by + 2, CX[3] - 4, C11.y0 - 8, 9); } });
part({ id: 'hai11', bbox: bb(330, 440, 520, 610, 10), t: IN(Q.haiIcon[0]), out: Q.out11, draw(k) { baHaiIcon(k, 430, 600, .36, 1); } });
part({ id: 'card11', bbox: bb(500, 470, 700, 570, 10), t: IN(Q.card11[0]), out: Q.out11, draw(k) { theTen15(k, 600, 520, 180, 76, false); } });
part({
  id: 'bars11', bbox: bb(500, 590, 700, M11.by - 220, 12), t: [Q.bars11[0], Q.bars11[0] + .05], out: Q.out11, dyn: [Q.bars11[0], Q.hotCell11[0] + .3],
  draw(k, t) { const n = cnt(t, Q.bars11); vachNong15(k, 600, 620 + (4 - n) * 18, 722, Math.floor(t * 8)); },
});

// ───────────── B12: the abacus is not the mill (the mill is fast, "in the blink of an eye"); then 12 keys by "remainder": adding a cell moves most of them ─────────────
const A12 = G.AB12, ML12 = G.MILL12, E12 = G.EYE12, C12 = G.CELL12;
part({ id: 'ab12', bbox: bb(A12.cx - 170, A12.by - 200, A12.cx + 170, A12.by + 4, 14), t: IN(Q.ab12[0]), out: Q.part1Out, dyn: [Q.ab12[0], Q.mill12[0]], draw(k, t) { banTinh15(k, A12.cx, A12.by, A12.s, Math.floor((t - Q.ab12[0]) * 3)); } });
part({ id: 'mill12', bbox: bb(ML12.cx - 220, ML12.by - 290, ML12.cx + 190, ML12.by + 6, 16), t: IN(Q.mill12[0]), out: Q.part1Out, dyn: [Q.mill12[0], Q.part1Out[1]], draw(k, t, P) { coiXay15(k, ML12.cx, ML12.by, ML12.s, { speed: t >= Q.speed12[0], P }); } });
part({
  id: 'eye12', bbox: bb(E12.cx - 90, E12.cy - 70, E12.cx + 90, E12.cy + 70, 10), t: IN(Q.eye12[0]), out: Q.part1Out, dyn: [Q.eye12[0], Q.blink12[1] + .1],
  draw(k, t) { if (t >= Q.blink12[0] && t < Q.blink12[1]) k.stroke([[E12.cx - 62, E12.cy], [E12.cx + 62, E12.cy]], LW, { taper: [.1, .1] }); else eyeIcon(k, E12.cx, E12.cy, .8); },
});
// the cells (five, then the sixth as a dashed ghost that becomes real)
C12.cx.forEach((cx, i) => {
  const [x0, x1] = mixy(cx, C12.w);
  if (i < 5) part({ id: 'cell12_' + i, bbox: bb(x0, C12.y0 - 6, x1, C12.y1 + 14, 12), t: IN(Q.cells12[0] + i * .04), draw(k) { oShard15(k, x0, C12.y0, x1, C12.y1, { state: 'normal', n: 2 }); } });
  else part({ id: 'cell12_5', bbox: bb(x0, C12.y0 - 6, x1, C12.y1 + 14, 12), t: IN(Q.ghost6[0]), dyn: [Q.ghost6[0], Q.mod6[0] + .2], draw(k, t) { oShard15(k, x0, C12.y0, x1, C12.y1, { state: t >= Q.mod6[0] ? 'normal' : 'dashed', n: 2 }); } });
});
// the 12 keys (n = 0,1,5..14, no digits on the print): stacked above their cell by n mod 5, then by n mod 6; the 10 that change cell are the red accent
const NK = [0, 1, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14];
const stackPos = (mod) => { const h = Array(mod).fill(0); return NK.map(n => { const j = n % mod, s = h[j]++; return { j, s, x: C12.cx[j], y: 812 - s * 32 }; }); };
const SA = stackPos(5), SB = stackPos(6);
part({
  id: 'keys12', bbox: bb(60, 680, 900, C12.y0, 16), t: IN(Q.keys12[0]), dyn: [Q.keys12[0], Q.flipB[0]],
  draw(k, t) {
    const ph = cnt(t, Q.mod6), moved = NK.map((n, i) => SA[i].j !== SB[i].j);
    // arcs (the keys about to change cell): red
    if (ph === 1) NK.forEach((n, i) => { if (!moved[i]) return; const a = SA[i], b = SB[i], mx = (a.x + b.x) / 2, my = Math.min(a.y, b.y) - 60 - Math.abs(a.x - b.x) * .06; thickPoly(k, q([a.x, a.y - 12], [mx, my], [b.x, b.y - 12], 12), 4, 'R'); });
    // dots
    NK.forEach((n, i) => {
      const P = ph >= 2 ? SB[i] : SA[i];
      key15(k, P.x, P.y, 11, ph >= 2 && moved[i] ? 'R' : 'K');
    });
    // one arrow into every cell that has keys above it
    const S = ph >= 2 ? SB : SA, has = new Set(S.map(p => p.j));
    [...has].forEach(j => { if (j >= 5 && ph < 2) return; arrow15(k, C12.cx[j], 812 + 26, C12.cx[j], C12.y0 - 6, 6); });
    void ss;
  },
});
