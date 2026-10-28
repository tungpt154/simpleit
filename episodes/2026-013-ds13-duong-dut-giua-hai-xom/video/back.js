// The back of the sheet (B7-B12) of ds13 "Đường đứt giữa hai xóm": plain paper, black line and teal, ONE red accent at a time:
//   B7 the two red slashes where the cable is cut · B8 the red weight on one pan of the level scale · B9 the red ≠ then the red ✕ on the sign · B10 the red strike through "chọn 2 trong 3"
//   B11 the red ring round the part that is made good · B12 the red tick of the timeout dial.
// Parts: { id, bbox, t:[a,b] print-in, out:[a,b] wash-out, dyn:[a,b] (rebuilt every 8 fps inside this window), draw(k, t, P) }.
// Text lives in main.js (backTags): the labels, letters and chips.   No digits on the diagrams: every "number" is a picture (tally lines). No units, no product names.
// What is drawn is exactly what the script says (storyboard "Ghi chú cho motion-producer"): two groups of machines, one cut cable; the level scale (beam always level);
// both sides write, then one side is barred; C-A-P cells (P arrives by itself); per-operation choices; a machine that only sees the other side being slow.
import { lerp, clamp, ss, TAU } from '/core/lib.js';
import { LW, LT, ell, q } from './kit.js';
import { Q } from './story.js';
import { thickPoly } from './props4.js';
import { stall } from './props.js';
import { dashedGhostArrow, dashedInk, redLine } from './props9.js';
import { penIcon, eyeIcon, ledgerBox, ledgerCard, arrow10, flood } from './props10.js';
import { timeoutDial, dots11 } from './props11.js';
import { dotRow } from './props7.js';
import { slimArrow } from './props8.js';
import {
  khoLuong13, baoGao13, cumMay13, cableDut13, nuocIcon13, canCap13, celCAP13, waterInCell13, iconBanDuLieu13, iconTraLoi13,
  giayRuong13, bienDong13, rao13, doiChieu13, redRing13, bigX13, dashedRect13, CAN,
} from './props13.js';

const rev = (t, [a, b]) => clamp((t - a) / (b - a));
const bb = (x0, y0, x1, y1, m = 18) => [Math.floor(x0 - m), Math.floor(y0 - m), Math.ceil(x1 + m), Math.ceil(y1 + m)];
export const PARTS = [];
const part = p => PARTS.push(p);
const IN = (t, d = .25) => [t, t + d];
const NOCAN = { canopy: 'G', wood: null };

// geometry of the diagrams (shared with main.js, which sets the labels and letters)
export const G = {
  A7: { x0: 64, y0: 660, x1: 350, y1: 980 }, B7: { x0: 610, y0: 660, x1: 896, y1: 980 }, CAB7: { y: 820, xm: 480, gap: 160 }, W7: { x0: 430, y0: 730, x1: 530, y1: 930 },
  LTR_Y: 505,                                              // B8: the letters C / A stand above the beam ends
  BAND8: { x0: 100, y0: 1010, x1: 880, y1: 1084 },
  A9: { x0: 100, y0: 590, x1: 350, y1: 810 }, B9: { x0: 630, y0: 590, x1: 880, y1: 810 }, W9: { x0: 415, y0: 670, x1: 565, y1: 790 }, CAB9: { y: 730, xm: 490, gap: 180 },
  CELC: { x0: 100, y0: 450, x1: 320, y1: 700 }, CELA: { x0: 370, y0: 450, x1: 590, y1: 700 }, CELP: { x0: 640, y0: 450, x1: 860, y1: 700 },
  M12A: { x0: 100, y0: 560, x1: 300, y1: 760 }, M12B: { x0: 640, y0: 560, x1: 840, y1: 760 }, W12: { x0: 430, y0: 600, x1: 550, y1: 760 },
};
const { A7, B7, CAB7, W7, A9, B9, W9, CAB9, CELC, CELA, CELP, M12A, M12B, W12, BAND8 } = G;

// ───────────── B7: network partition. Two groups of machines (the store hamlet, the market hamlet), the cable between them is cut, the water lies in the cut; two red slashes ─────────────
part({ id: 'icoK7', bbox: bb(120, 560, 300, 660, 12), t: IN(Q.clA[0], .2), out: Q.out7, draw(k) { khoLuong13(k, 207, 650, .22); } });
part({ id: 'icoQ7', bbox: bb(690, 560, 820, 660, 12), t: IN(Q.clB[0], .2), out: Q.out7, draw(k) { stall(k, 753, 652, .2, 'all', NOCAN); } });
part({ id: 'clA7', bbox: bb(A7.x0 - 10, A7.y0, A7.x1 + 10, A7.y1 + 12, 16), t: IN(Q.clA[0], .3), out: Q.out7, draw(k) { cumMay13(k, A7.x0, A7.y0, A7.x1, A7.y1, { n1: 2, n2: 2 }); } });
part({ id: 'clB7', bbox: bb(B7.x0 - 10, B7.y0, B7.x1 + 10, B7.y1 + 12, 16), t: IN(Q.clB[0], .3), out: Q.out7, draw(k) { cumMay13(k, B7.x0, B7.y0, B7.x1, B7.y1, { n1: 2, n2: 2 }); } });
part({
  id: 'cab7', bbox: bb(340, 780, 620, 860, 20), t: [Q.cable7[0], Q.cable7[1]], out: Q.out7, dyn: [Q.cable7[1], Q.cut7[1] + .1],
  draw(k, t) {
    const y = CAB7.y, xa = A7.x1, xb = B7.x0, open = t < Q.cut7[0] ? 0 : clamp((t - Q.cut7[0]) / (Q.cut7[1] - Q.cut7[0]));
    if (open <= 0) {
      k.stroke([[xa, y], [xb, y]], 8, { taper: [0, 0] });
      k.rect(xa - 14, y - 12, xa + 4, y + 12, 'K', { w: 3, sharp: true }); k.rect(xb - 4, y - 12, xb + 14, y + 12, 'K', { w: 3, sharp: true });
    } else cableDut13(k, xa, xb, y, CAB7.gap, { open });
  },
});
part({ id: 'wat7', bbox: bb(W7.x0, W7.y0, W7.x1, W7.y1, 14), t: IN(Q.water7[0], .3), out: Q.out7, dyn: [Q.nhap7, Q.out7[0] + .3], draw(k, t, P) { nuocIcon13(k, W7.x0, W7.y0, W7.x1, W7.y1, P); } });
part({ id: 'red7', bbox: bb(440, 740, 530, 900, 14), t: IN(Q.red7[0], .25), out: Q.out7, draw(k) { thickPoly(k, [[456, 756], [480, 884]], 12, 'R'); thickPoly(k, [[484, 756], [508, 884]], 12, 'R'); } });

// ───────────── B8: the level scale. The beam is ALWAYS level; one red weight sits on one pan at a time; the other pan is a dashed empty shadow ─────────────
part({
  id: 'can8', bbox: bb(90, 480, 910, 990, 14), t: Q.can8, out: Q.out8, dyn: [Q.wA8[0] - .05, Q.wC8[1] + .1],
  draw(k, t) {
    const on = t < Q.wA8[0] ? null : t < Q.wC8[0] ? 'A' : 'C', f = on === 'A' ? rev(t, Q.wA8) : on === 'C' ? rev(t, Q.wC8) : 1;
    canCap13(k, CAN.px, CAN.base, on, f);
  },
});
part({
  id: 'cut8', bbox: bb(BAND8.x0, BAND8.y0, BAND8.x1, BAND8.y1, 14), t: Q.onlyCut, out: Q.out8,
  draw(k) { k.rect(BAND8.x0, BAND8.y0, BAND8.x1, BAND8.y1, null, { w: LW }); k.rect(BAND8.x0 + 8, BAND8.y0 + 8, BAND8.x1 - 8, BAND8.y1 - 8, null, { w: LT - 1.4 }); cableDut13(k, 128, 306, 1047, 80, { open: 1 }); },
});

// ───────────── B9: both sides keep writing, so they differ (red ≠); to stay equal one side must refuse (a bar across box B and a red ✕ on a sign) ─────────────
const boxN = (t, n0, n1) => { const f = clamp((t - Q.wr9[0]) / (Q.wr9[1] - Q.wr9[0])); return Math.round(lerp(n0, n1, f)); };
part({ id: 'boxA9', bbox: bb(A9.x0 - 10, A9.y0, A9.x1 + 10, A9.y1 + 12, 16), t: IN(Q.box9[0], .25), out: Q.out9, dyn: [Q.wr9[0] - .02, Q.wr9[1] + .2], draw(k, t) { ledgerBox(k, A9.x0, A9.y0, A9.x1, A9.y1, { n: t < Q.wr9[0] ? 2 : boxN(t, 2, 6) }); } });
part({ id: 'boxB9', bbox: bb(B9.x0 - 10, B9.y0, B9.x1 + 10, B9.y1 + 12, 16), t: IN(Q.box9[0] + .05, .25), out: Q.out9, dyn: [Q.wr9[0] - .02, Q.wr9[1] + .2], draw(k, t) { ledgerBox(k, B9.x0, B9.y0, B9.x1, B9.y1, { n: t < Q.wr9[0] ? 2 : boxN(t, 2, 3) }); } });
part({
  id: 'pens9', bbox: bb(120, 480, 880, 660, 14), t: IN(Q.pen9[0], .2), out: Q.out9, dyn: [Q.pen9[0], Q.sign9[1] + .1],
  draw(k, t) {
    const st = Math.floor(t * 8 + 1e-6), dip = st % 2 === 0 ? 8 : 0, stopB = t >= Q.rao9[0];
    penIcon(k, 232, 542 + dip, .72, 2.2); penIcon(k, 752, 542 + (stopB ? 0 : dip), .72, 2.2);
  },
});
part({ id: 'wat9', bbox: bb(W9.x0, W9.y0, W9.x1, W9.y1, 14), t: IN(Q.box9[0] + .1, .25), out: Q.out9, dyn: [Q.box9[0] + .1, Q.out9[0] + .3], draw(k, t, P) { nuocIcon13(k, W9.x0, W9.y0, W9.x1, W9.y1, P); } });
part({ id: 'cab9', bbox: bb(340, 690, 640, 770, 16), t: IN(Q.box9[0] + .1, .25), out: Q.out9, draw(k) { cableDut13(k, A9.x1, B9.x0, CAB9.y, CAB9.gap, { open: 1 }); } });
part({
  id: 'neq9', bbox: bb(440, 580, 545, 680, 14), t: [Q.neq9[0], Q.neq9[1]], out: Q.neqOff,
  draw(k) { thickPoly(k, [[452, 613], [528, 613]], 10, 'R'); thickPoly(k, [[452, 643], [528, 643]], 10, 'R'); thickPoly(k, [[512, 590], [468, 668]], 10, 'R'); },
});
part({
  id: 'rao9', bbox: bb(620, 610, 900, 790, 14), t: [Q.rao9[0], Q.rao9[0] + .05], out: Q.out9, dyn: [Q.rao9[0], Q.rao9[1] + .1],
  draw(k, t) { const y = t >= Q.rao9[1] ? 710 : 650; rao13(k, 632, y, 880); },
});
part({ id: 'sig9', bbox: bb(640, 830, 880, 980, 14), t: IN(Q.sign9[0], .25), out: Q.out9, draw(k) { bienDong13(k, 760, 870, 220, 92, 826, true); } });

// ───────────── B10: three cells C - A - P. P is water that arrives by itself (not a choice); later the water goes down but the cell stays; C and A light up together; then only C is loosened (dashed) ─────────────
const cellMid = c => (c.x0 + c.x1) / 2;
part({
  id: 'celC', bbox: bb(CELC.x0, CELC.y0, CELC.x1, CELC.y1, 14), t: Q.cellC, out: Q.out10, dyn: [Q.lit10[0], Q.dashC[1]],
  draw(k, t) {
    celCAP13(k, CELC.x0, CELC.y0, CELC.x1, CELC.y1, t >= Q.dashC[0] ? 'dashed' : t >= Q.lit10[0] ? 'lit' : 'normal');
    iconBanDuLieu13(k, cellMid(CELC), CELC.y1 - 78, .34, false);
  },
});
part({
  id: 'celA', bbox: bb(CELA.x0, CELA.y0, CELA.x1, CELA.y1, 14), t: Q.cellA, out: Q.out10, dyn: [Q.lit10[0], Q.lit10[1]],
  draw(k, t) {
    celCAP13(k, CELA.x0, CELA.y0, CELA.x1, CELA.y1, t >= Q.lit10[0] ? 'lit' : 'normal');
    iconTraLoi13(k, cellMid(CELA) - 12, CELA.y1 - 82, false, .5);
  },
});
part({
  id: 'celP', bbox: bb(CELP.x0, CELP.y0 - 50, CELP.x1, CELP.y1, 14), t: Q.cellP, out: Q.out10, dyn: [Q.water10[0], Q.recede10[2] + .1],
  draw(k, t, P) {
    celCAP13(k, CELP.x0, CELP.y0, CELP.x1, CELP.y1, 'normal');
    if (t >= Q.water10[0]) {
      const r = Q.recede10.filter(w => t >= w).length, lvl = [1, .66, .4, .2][r];
      waterInCell13(k, CELP.x0, CELP.y0, CELP.x1, CELP.y1, lvl, r === 0, P);
    }
  },
});
part({
  id: 'spd10', bbox: bb(322, 520, 368, 610, 8), t: Q.speed10, out: Q.out10,
  draw(k) { [[526, 36], [558, 28], [590, 34]].forEach(([y, w]) => k.stroke([[326, y], [326 + w, y]], 7, { taper: [0, .4] })); },
});

// ───────────── B11: per-operation choices. Left A (a sack with a limit line), right C (the field paper with a bar: stop). Below: two books that differ, compared, then equal (the made-good part ringed) ─────────────
part({ id: 'sack11', bbox: bb(200, 540, 410, 760, 12), t: Q.icon11, out: Q.out11, draw(k) { baoGao13(k, 310, 742, 2.4); } });
part({
  id: 'lim11', bbox: bb(210, 620, 420, 700, 10), t: Q.limit11, out: Q.out11,
  draw(k) { k.stroke([[222, 668], [400, 668]], 7, { taper: [0, 0] }); k.stroke([[222, 650], [222, 686]], 7); k.stroke([[400, 650], [400, 686]], 7); },
});
part({ id: 'land11', bbox: bb(600, 540, 900, 760, 12), t: Q.icon11b, out: Q.out11, draw(k) { giayRuong13(k, 755, 665, 1.15); } });
part({
  id: 'bar11', bbox: bb(610, 500, 900, 740, 12), t: [Q.bar11[0], Q.bar11[0] + .05], out: Q.out11, dyn: [Q.bar11[0], Q.bar11[2] + .1],
  draw(k, t) { const y = t >= Q.bar11[2] ? 664 : t >= Q.bar11[1] ? 612 : 560; rao13(k, 640, y, 870); },
});
part({
  id: 'bk11', bbox: bb(90, 880, 820, 1050, 14), t: Q.books11, out: Q.out11, dyn: [Q.match11[0] - .02, Q.match11[0] + .1],
  draw(k, t) { ledgerCard(k, 100, 1030, 240, t >= Q.match11[0] ? 5 : 3); ledgerCard(k, 560, 1030, 240, 5); },
});
part({ id: 'dc11', bbox: bb(340, 920, 560, 1020, 10), t: [Q.dc11[0], Q.dc11[0] + .05], out: Q.out11, dyn: [Q.dc11[0], Q.dc11[1] + .1], draw(k, t) { doiChieu13(k, 450, 965, 190, rev(t, Q.dc11)); } });
part({ id: 'ring11', bbox: bb(80, 940, 360, 1030, 14), t: [Q.ring11[0], Q.ring11[0] + .05], out: Q.out11, dyn: [Q.ring11[0], Q.ring11[1] + .1], draw(k, t) { redRing13(k, 222, 983, 134, 30, rev(t, Q.ring11), 7); } });

// ───────────── B12: the machine does not see the water; it only sees the other side being slow, and sets its own limit ─────────────
part({ id: 'm12a', bbox: bb(M12A.x0 - 10, M12A.y0, M12A.x1 + 10, M12A.y1 + 12, 16), t: IN(Q.mach12[0], .25), draw(k) { ledgerBox(k, M12A.x0, M12A.y0, M12A.x1, M12A.y1, { n: 4 }); } });
part({ id: 'm12b', bbox: bb(M12B.x0 - 10, M12B.y0, M12B.x1 + 10, M12B.y1 + 12, 16), t: IN(Q.mach12[0] + .05, .25), draw(k) { ledgerBox(k, M12B.x0, M12B.y0, M12B.x1, M12B.y1, { n: 4 }); } });
part({ id: 'w12', bbox: bb(W12.x0, W12.y0, W12.x1, W12.y1, 14), t: IN(Q.mach12[0] + .1, .25), dyn: [Q.mach12[0] + .1, Q.red12[1] + .3], draw(k, t, P) { nuocIcon13(k, W12.x0, W12.y0, W12.x1, W12.y1, P); } });
part({
  id: 'eye12', bbox: bb(120, 780, 460, 900, 14), t: IN(Q.eye12[0], .25),
  draw(k) { eyeIcon(k, 250, 842, .72); dotRow(k, 306, 826, 424, 756, 22, 4.4); },
});
part({ id: 'eyeX12', bbox: bb(190, 800, 320, 890, 10), t: IN(Q.eyeX12[0], .2), draw(k) { bigX13(k, 212, 806, 288, 880, 9); } });
part({ id: 'req12', bbox: bb(190, 890, 740, 960, 12), t: IN(Q.req12[0], .3), draw(k) { slimArrow(k, 200, 925, 712, 925, 9); } });
part({
  id: 'rep12', bbox: bb(440, 950, 760, 1020, 12), t: [Q.rep12[0], Q.rep12[0] + .05], dyn: [Q.rep12[0], Q.rep12[1] + .1],
  draw(k, t) { const u = rev(t, Q.rep12); dashedGhostArrow(k, 730, 985, lerp(700, 470, ss(u)), 985, 7); },
});
part({ id: 'dots12', bbox: bb(300, 950, 450, 1020, 10), t: [Q.dots12[0], Q.dots12[0] + .05], dyn: [Q.dots12[0], 74.3], draw(k, t) { dots11(k, 380, 985, 1 + (Math.floor(t * 4) % 3), 26); } });
part({
  id: 'dial12', bbox: bb(630, 1010, 870, 1150, 22), t: IN(Q.dial12[0], .25), dyn: [Q.dial12[0], Q.red12[1] + .1],
  draw(k, t) { const n = Q.needle12.filter(w => t >= w).length; timeoutDial(k, 750, 1130, 100, [0.06, .3, .55, .78, .97, .97][n], t >= Q.red12[0]); },
});
