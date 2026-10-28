// The back of the sheet (B7-B12) of ds14 "Cuốn sổ dày quá": plain paper, black line and teal, ONE red accent at a time:
//   B7 the red ring round the overloaded box, then the red dashed frame round the five boxes · B8 the red frame round their headers · B9 the red arrow from the key to box four
//   B10 the red ring round the sixth box · B11 the late red arrow · B12 the red ≠ then the red ring round one box and its copy.
// Parts: { id, bbox, t:[a,b] print-in, out:[a,b] wash-out, dyn:[a,b] (rebuilt every 8 fps inside this window), draw(k, t, P) }.
// Text lives in main.js (backTags): the labels and chips.   No digits on the diagrams: every "number" is a picture (lines, bars). No units, no product names, no hashing or ranges.
// What is drawn is exactly what the script says (storyboard "Ghi chú cho motion-producer"): one overloaded machine (arrows of work = load, not size), split into five boxes with one village book each;
// the same header, different lines; only ONE box is asked (the key = the hamlet); each box carries a part of the work, a sixth is added; a question to all five, four answer early and one late; a copy behind each box.
import { lerp, clamp, ss } from '/core/lib.js';
import { LW, LT, ell, q } from './kit.js';
import { Q } from './story.js';
import { thickPoly } from './props4.js';
import { dashedBracket, bookInk, dbBox, dashedInk } from './props9.js';
import { ledgerBox, pageLeaf10, hourglass, redArrow } from './props10.js';
import { slimArrow } from './props8.js';
import { redRing13, dashedRect13 } from './props13.js';
import { inkBar } from './props11.js';
import { boxLines14, ghostBox14, litBox14 } from './props14.js';

const rev = (t, [a, b]) => clamp((t - a) / (b - a));
const bb = (x0, y0, x1, y1, m = 18) => [Math.floor(x0 - m), Math.floor(y0 - m), Math.ceil(x1 + m), Math.ceil(y1 + m)];
export const PARTS = [];
const part = p => PARTS.push(p);
const IN = (t, d = .25) => [t, t + d];

// geometry of the diagrams (shared with main.js, which sets the labels)
export const BX = [150, 290, 430, 570, 710, 850];        // centres of the boxes (the sixth is the one added in B10)
export const BWH = 56;                                      // half width of a box
export const BY = { a: [640, 830], b: [760, 950] };       // rows of boxes: B7-B10 and B12 (a), B11 (b)
export const NLINES = [3, 5, 2, 6, 4, 3];                  // lines written in each box (a picture of "different rows")
const bx0 = i => BX[i] - BWH, bx1 = i => BX[i] + BWH;
export const G = { BIG: { x0: 350, y0: 560, x1: 650, y1: 900 } };
const { BIG } = G;

// ───────────── B7: sharding. One overloaded machine (work arrows pour in), a red ring, then it splits into five boxes, one village book beside each, a red dashed frame round them ─────────────
part({
  id: 'big7', bbox: bb(BIG.x0, BIG.y0, BIG.x1, BIG.y1, 20), t: IN(Q.db7[0], .3), out: [Q.split7[2] + .05, Q.split7[2] + .2], dyn: [Q.split7[0] - .05, Q.split7[2] + .1],
  draw(k, t) { if (t < Q.split7[0]) dbBox(k, BIG.x0, BIG.y0, BIG.x1, BIG.y1, { n: 6 }); else if (t < Q.split7[2]) dbBox(k, BIG.x0, BIG.y0, BIG.x1, BIG.y1, { state: 'ghost' }); },
});
const A7 = [[150, 612, 344, 672], [150, 840, 344, 788], [850, 612, 656, 672], [850, 840, 656, 788]];
A7.forEach(([sx, sy, ex, ey], i) => part({
  id: 'ar7' + i, bbox: bb(Math.min(sx, ex) - 40, Math.min(sy, ey) - 20, Math.max(sx, ex) + 40, Math.max(sy, ey) + 20, 18), t: IN(Q.ar7[i], .2), out: [Q.split7[0], Q.split7[0] + .15],
  draw(k) { slimArrow(k, sx, sy, ex, ey, 9); const a = Math.atan2(ey - sy, ex - sx); inkBar(k, sx + (ex > sx ? 44 : -44), sy + (ey - sy) * .2, 62, 16, a); },
}));
part({
  id: 'ring7', bbox: bb(300, 520, 700, 940, 14), t: [Q.ring7[0], Q.ring7[0] + .05], out: [Q.split7[0], Q.split7[0] + .15], dyn: [Q.ring7[0], Q.ring7[1] + .1],
  draw(k, t) { redRing13(k, 500, 728, 182, 186, rev(t, Q.ring7), 9); },
});
const splitAt = i => i === 2 ? Q.split7[0] : (i === 1 || i === 3) ? Q.split7[1] : Q.split7[2];
for (let i = 0; i < 5; i++) {
  part({ id: 'box' + i, bbox: bb(bx0(i) - 8, BY.a[0], bx1(i) + 8, BY.a[1] + 12, 16), t: IN(splitAt(i), .25), out: Q.out10, draw(k) { ledgerBox(k, bx0(i), BY.a[0], bx1(i), BY.a[1], { n: 0 }); } });
  part({ id: 'bk7' + i, bbox: bb(BX[i] - 48, 862, BX[i] + 48, 950, 10), t: IN(Q.bk7[i], .2), out: Q.out7, draw(k) { bookInk(k, BX[i], 905, .32); } });
}
part({ id: 'br7', bbox: bb(76, 598, 784, 858, 16), t: [Q.br7[0], Q.br7[0] + .05], out: Q.brOut8, dyn: [Q.br7[0], Q.br7[1] + .1], draw(k, t) { dashedBracket(k, 76, 598, 784, 858, 8, 34, 18, rev(t, Q.br7)); } });

// ───────────── B8: shard. Same header on all five (the red frame goes down to the headers), different lines in each ─────────────
part({ id: 'hb8', bbox: bb(76, 626, 784, 730, 16), t: [Q.hb8[0], Q.hb8[0] + .05], out: Q.hbOut, dyn: [Q.hb8[0], Q.hb8[1] + .1], draw(k, t) { dashedBracket(k, 80, 628, 780, 728, 7, 30, 16, rev(t, Q.hb8)); } });
for (let i = 0; i < 5; i++) part({ id: 'ln8' + i, bbox: bb(bx0(i), BY.a[0] + 70, bx1(i), BY.a[1], 8), t: IN(Q.ln8[i], .25), out: Q.out10, draw(k) { boxLines14(k, bx0(i), BY.a[0], bx1(i), NLINES[i]); } });

// ───────────── B9: partition key = the hamlet. ONLY box four is asked: one red arrow from the key, box four lit (light teal) ─────────────
part({ id: 'lit9', bbox: bb(bx0(3), BY.a[0], bx1(3), BY.a[1], 8), t: Q.lit9, out: Q.out9, draw(k) { litBox14(k, bx0(3), BY.a[0], bx1(3), BY.a[1]); } });
part({
  id: 'arr9', bbox: bb(BX[3] - 30, 520, BX[3] + 30, 650, 18), t: [Q.arr9[0], Q.arr9[0] + .05], out: Q.out9, dyn: [Q.arr9[0], Q.arr9[1] + .1],
  draw(k, t) { const f = Math.max(.3, rev(t, Q.arr9)); redArrow(k, BX[3], 538, BX[3], 538 + 94 * f, 10); },
});

// ───────────── B10: each box carries a part of the work (a bar of work and a small arrow over each); a sixth box is added (dashed -> solid); the key must be divisible ─────────────
for (let i = 0; i < 6; i++) {
  const w = i < 5 ? Q.ar10[i] : Q.ar6_10[0];
  part({ id: 'ar10' + i, bbox: bb(BX[i] - 44, 520, BX[i] + 44, 640, 8), t: IN(w, .2), out: Q.out10, draw(k) { inkBar(k, BX[i], 545, 66, 16); slimArrow(k, BX[i], 566, BX[i], 626, 9); } });
}
part({
  id: 'six', bbox: bb(bx0(5) - 8, BY.a[0], bx1(5) + 8, BY.a[1] + 12, 16), t: IN(Q.six10[0], .25), out: Q.out10, dyn: [Q.six10[1] - .05, Q.six10[1] + .2],
  draw(k, t) { ledgerBox(k, bx0(5), BY.a[0], bx1(5), BY.a[1], { n: 0, state: t < Q.six10[1] ? 'ghost' : 'normal' }); },
});
part({ id: 'ring6', bbox: bb(BX[5] - 110, 600, BX[5] + 110, 880, 14), t: [Q.ring6[0], Q.ring6[0] + .05], out: Q.out10, dyn: [Q.ring6[0], Q.ring6[1] + .1], draw(k, t) { redRing13(k, BX[5], 738, 86, 128, rev(t, Q.ring6), 8); } });
part({ id: 'keybox', bbox: bb(BX[5] - 56, 868, BX[5] + 56, 940, 10), t: Q.keyBox, out: Q.out10, draw(k) { dashedRect13(k, BX[5] - 46, 872, BX[5] + 46, 936, 6, 20, 13); } });

// ───────────── B11: cross-shard query. A question (a page) goes to all five boxes; four answers come back early, one (the last box) late: red, with an hourglass ─────────────
const LEAF = { x: 430, y: 505 }, LX = i => LEAF.x + (i - 2) * 20;   // the question leaf; each arrow leaves it from its own point on the lower edge
for (let i = 0; i < 5; i++) {
  part({ id: 'bx11' + i, bbox: bb(bx0(i) - 8, BY.b[0], bx1(i) + 8, BY.b[1] + 12, 16), t: IN(Q.bx11[i], .25), out: Q.out11, draw(k) { ledgerBox(k, bx0(i), BY.b[0], bx1(i), BY.b[1], { n: 0 }); boxLines14(k, bx0(i), BY.b[0], bx1(i), NLINES[i]); } });
  part({ id: 'go11' + i, bbox: bb(Math.min(LX(i), BX[i]) - 30, 560, Math.max(LX(i), BX[i]) + 30, 760, 10), t: IN(Q.go11[i], .15), out: Q.out11, draw(k) { slimArrow(k, LX(i) - 6, 568, BX[i] - 8, 748, 8); } });
}
part({ id: 'leaf11', bbox: bb(LEAF.x - 50, LEAF.y - 60, LEAF.x + 50, LEAF.y + 60, 14), t: Q.leaf11, out: Q.out11, draw(k) { pageLeaf10(k, LEAF.x, LEAF.y, -.06, 1.6); } });
for (let i = 0; i < 4; i++) part({ id: 'bk11' + i, bbox: bb(Math.min(LX(i) + 30, BX[i] + 16) - 30, 560, Math.max(LX(i) + 30, BX[i] + 16) + 30, 760, 10), t: IN(Q.back11[i], .15), out: Q.out11, draw(k) { slimArrow(k, BX[i] + 18, 748, LX(i) + 12, 580, 8); } });
part({
  id: 'late11', bbox: bb(LX(4), 560, BX[4] + 40, 760, 18), t: [Q.late11[0], Q.late11[0] + .05], out: Q.out11, dyn: [Q.late11[0], Q.late11[1] + .1],
  draw(k, t) { const f = Math.max(.3, rev(t, Q.late11)), sx = BX[4] + 18, sy = 748, ex = LX(4) + 12, ey = 580; redArrow(k, sx, sy, lerp(sx, ex, f), lerp(sy, ey, f), 10); },
});
part({
  id: 'hg11', bbox: bb(810, 790, 930, 950, 10), t: Q.hg11, out: Q.out11, dyn: [Q.sand11[0] - .05, Q.sand11[2] + .2],
  draw(k, t) { hourglass(k, 868, 880, .8, 3 - Q.sand11.filter(w => t >= w).length); },
});

// ───────────── B12: shard != replica. Red ≠ above the first two boxes; then a dashed copy behind every box, and a red ring round one box and its copy ─────────────
for (let i = 0; i < 5; i++) {
  part({ id: 'bx12' + i, bbox: bb(bx0(i) - 8, BY.a[0], bx1(i) + 8, BY.a[1] + 12, 16), t: IN(Q.bx12[i], .25), draw(k) { ledgerBox(k, bx0(i), BY.a[0], bx1(i), BY.a[1], { n: 0 }); boxLines14(k, bx0(i), BY.a[0], bx1(i), NLINES[i]); } });
  part({ id: 'gh12' + i, bbox: bb(bx0(i), BY.a[0], bx1(i) + 24, BY.a[1] + 30, 12), t: IN(Q.gh12[i], .25), draw(k) { ghostBox14(k, bx0(i), BY.a[0], bx1(i), BY.a[1]); } });
}
const NQ = (BX[0] + BX[1]) / 2;   // the ≠ sits above the first two boxes
part({
  id: 'neq12', bbox: bb(NQ - 60, 520, NQ + 60, 630, 14), t: IN(Q.neq12[0], .3), out: Q.neqOut,
  draw(k) { thickPoly(k, [[NQ - 40, 558], [NQ + 40, 558]], 11, 'R'); thickPoly(k, [[NQ - 40, 594], [NQ + 40, 594]], 11, 'R'); thickPoly(k, [[NQ + 24, 532], [NQ - 24, 622]], 11, 'R'); },
});
part({ id: 'ring12', bbox: bb(BX[2] - 130, 600, BX[2] + 130, 890, 14), t: [Q.ring12[0], Q.ring12[0] + .05], dyn: [Q.ring12[0], Q.ring12[1] + .1], draw(k, t) { redRing13(k, BX[2] + 10, 748, 90, 130, rev(t, Q.ring12), 8); } });
