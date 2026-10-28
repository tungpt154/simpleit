// The back of the sheet (B7-B13) of ds12 "Hai cuốn sổ cùng làm chủ": plain paper, black line and teal, ONE red accent at a time:
//   B7 the red // on the cut link · B8 the ring round the three filled dots · B9 the shared dot · B10a the crown of the Leader / B10b the three refusals ·
//   B11 the cross on the old arrow · B12 the cross on the write arrow · B13 the bracket round the three boxes.
// Parts: { id, bbox, t:[a,b] print-in, out:[a,b] wash-out, dyn:[a,b] (rebuilt every 8 fps inside this window), draw(k, t, P) }.
// Text lives in main.js (backTags): the labels and chips.   No digits on the diagrams: every "number" is a picture (lines, dots, slips). No units, no product names.
// What is drawn is exactly what the script says: split brain (two Primary), quorum (3 of 5), the shared voter, consensus + Raft (the voter refuses a shorter log), term + fencing, the price, and the log entry copied to a majority.
// Not drawn: witness, STONITH, CP/AP, how diverged data is merged.
import { lerp, clamp } from '/core/lib.js';
import { LW, LT, ell, q } from './kit.js';
import { Q } from './story.js';
import { thickPoly } from './props4.js';
import { checkMark } from './props.js';
import { dashedBracket } from './props9.js';
import { penIcon, miniHouse, ledgerBox, arrow10, eyeIcon } from './props10.js';
import { inkBar } from './props11.js';
import { dots11 } from './props11.js';
import { phieuTre, nodeBox, NB, voteDot, crown, cutLink, cutSlash, fenceV, plainBox, candBox, candFrame, inkRing, curveArrow, dashRect } from './props12.js';

const rev = (t, [a, b]) => clamp((t - a) / (b - a));
const bb = (x0, y0, x1, y1, m = 18) => [Math.floor(x0 - m), Math.floor(y0 - m), Math.ceil(x1 + m), Math.ceil(y1 + m)];
export const PARTS = [];
const part = p => PARTS.push(p);
const IN = (t, d = .25) => [t, t + d];
const BIG = (k, x0, y0, x1, y1, w = 9) => { thickPoly(k, [[x0, y0], [x1, y1]], w, 'K'); thickPoly(k, [[x1, y0], [x0, y1]], w, 'K'); };
const BIGR = (k, x0, y0, x1, y1, w = 11) => { thickPoly(k, [[x0, y0], [x1, y1]], w, 'R'); thickPoly(k, [[x1, y0], [x0, y1]], w, 'R'); };
const OUT = (a) => [a, a + .24];

// geometry (shared with main.js, which sets the labels)
export const G = {
  P7L: { x0: 110, y0: 520, x1: 400, y1: 760 }, P7R: { x0: 600, y0: 520, x1: 890, y1: 760 },
  DX: [140, 315, 490, 665, 840], DY: 700, DR: 58,
  NX: [110, 270, 430, 590, 750], NY: 640, LOGS: [5, 5, 5, 3, 3],
  SEND: { x0: 100, y0: 520, x1: 390, y1: 700 }, LEAD: { x0: 100, y0: 820, x1: 390, y1: 1000 }, RECV: { x0: 620, y0: 640, x1: 890, y1: 940 },
  FENCE: { x: 520, y0: 500, y1: 1010, gy0: 860, gy1: 940 },
  COV1: { x0: 150, y0: 720, x1: 350, y1: 796 }, COV2: { x0: 150, y0: 540, x1: 350, y1: 616 },
};
const { P7L, P7R, DX, DY, DR, NX, NY, LOGS, SEND, LEAD, RECV, FENCE, COV1, COV2 } = G;
const OUT7 = [34.40, 34.62];

// ───────────── B7 split brain: two Primary, each with its own write arrows; the link between them is cut ─────────────
part({ id: 'pri7L', bbox: bb(P7L.x0 - 10, P7L.y0, P7L.x1 + 10, P7L.y1 + 12), t: IN(Q.box7[0], .22), out: OUT7, dyn: [Q.tick7[0] - .1, Q.tick7[1] + .1], draw(k, t) { ledgerBox(k, P7L.x0, P7L.y0, P7L.x1, P7L.y1, { n: t >= Q.tick7[0] ? 5 : 4 }); } });
part({ id: 'pri7R', bbox: bb(P7R.x0 - 10, P7R.y0, P7R.x1 + 10, P7R.y1 + 12), t: IN(Q.boxR7[0], .22), out: OUT7, dyn: [Q.tick7[0] - .1, Q.tick7[1] + .1], draw(k, t) { ledgerBox(k, P7R.x0, P7R.y0, P7R.x1, P7R.y1, { n: t >= Q.tick7[0] ? 5 : 4 }); } });
part({ id: 'hseL', bbox: bb(140, 430, 240, 530, 12), t: IN(Q.house7[0], .2), out: OUT7, draw(k) { miniHouse(k, 190, 432, 90, 'nha'); } });
part({ id: 'hseR', bbox: bb(640, 430, 740, 530, 12), t: IN(Q.house7[0] + .1, .2), out: OUT7, draw(k) { miniHouse(k, 690, 432, 90, 'dinh'); } });
part({ id: 'crwL', bbox: bb(290, 440, 400, 520, 12), t: IN(Q.crown7[0], .2), out: OUT7, draw(k) { crown(k, 345, 488, 1.5); } });
part({ id: 'crwR', bbox: bb(790, 440, 900, 520, 12), t: IN(Q.crown7[0], .2), out: OUT7, draw(k) { crown(k, 845, 488, 1.5); } });
part({ id: 'wr7L', bbox: bb(170, 770, 350, 940, 14), t: IN(Q.wr7[0], .3), out: OUT7, draw(k) { arrow10(k, 205, 852, 205, 784, 8); arrow10(k, 300, 852, 300, 784, 8); penIcon(k, 255, 898, .5, -.3); } });
part({ id: 'wr7R', bbox: bb(660, 770, 840, 940, 14), t: IN(Q.wr7[0] + .1, .3), out: OUT7, draw(k) { arrow10(k, 695, 852, 695, 784, 8); arrow10(k, 790, 852, 790, 784, 8); penIcon(k, 745, 898, .5, -.3); } });
part({ id: 'cut7', bbox: bb(396, 590, 604, 690, 16), t: IN(Q.cut7[0], .2), out: OUT7, draw(k) { cutLink(k, 400, 600, 640); } });
part({ id: 'red7', bbox: bb(440, 580, 560, 700, 16), t: [Q.red7[0], Q.red7[0] + .05], out: OUT7, dyn: [Q.red7[0], Q.red7[1] + .1], draw(k, t) { cutSlash(k, 400, 600, 640, rev(t, Q.red7)); } });

// ───────────── B8-B9 quorum: five dots; three are filled (3 of 5), ringed in red; then two rings of three overlap on one dot, which holds one slip for one candidate ─────────────
const dotState = (i, t) => (i === 2 && t >= Q.red9[0]) ? 'red' : (i < 3 && t >= Q.fill8[i] && t < 39.0) ? 'black' : 'empty';
DX.forEach((x, i) => part({ id: 'dot' + i, bbox: bb(x - 64, DY - 64, x + 64, DY + 64, 14), t: IN(Q.dots8[i], .2), out: [45.40, 45.66], dyn: [Q.dots8[i], Q.red9[1] + .3], draw(k, t) { voteDot(k, x, DY, dotState(i, t), DR); } }));
part({ id: 'ring8', bbox: bb(40, 580, 600, 820, 20), t: [Q.ring8[0], Q.ring8[0] + .03], out: [39.0, 39.25], dyn: [Q.ring8[0], Q.ring8[1] + .1], draw(k, t) { inkRing(k, 315, DY, 252, 100, rev(t, Q.ring8), 9, 'R'); } });
part({ id: 'ringA', bbox: bb(40, 580, 600, 820, 20), t: [Q.ringA[0], Q.ringA[0] + .03], out: [45.40, 45.66], dyn: [Q.ringA[0], Q.ringA[1] + .1], draw(k, t) { inkRing(k, 315, DY, 258, 102, rev(t, Q.ringA), 8, 'G'); } });
part({ id: 'ringB', bbox: bb(390, 580, 940, 820, 20), t: [Q.ringB[0], Q.ringB[0] + .03], out: [45.40, 45.66], dyn: [Q.ringB[0], Q.ringB[1] + .1], draw(k, t) { inkRing(k, 665, DY, 258, 102, rev(t, Q.ringB), 8, 'G', -Math.PI / 2); } });
part({ id: 'candL', bbox: bb(200, 900, 360, 1040, 14), t: IN(Q.cand9[0], .2), out: [45.40, 45.66], draw(k) { candBox(k, 210, 910, 350, 1030); } });
part({ id: 'candR', bbox: bb(620, 900, 780, 1040, 14), t: IN(Q.cand9[0] + .06, .2), out: [45.40, 45.66], draw(k) { candBox(k, 630, 910, 770, 1030); } });
part({ id: 'slip9', bbox: bb(450, 770, 530, 880, 12), t: IN(Q.ballot9[0], .2), out: [45.40, 45.66], draw(k) { phieuTre(k, 490, 812, true, 1.3); } });
part({ id: 'arr9a', bbox: bb(340, 840, 480, 940, 14), t: IN(Q.arr9a[0], .2), out: [45.40, 45.66], draw(k) { arrow10(k, 470, 852, 356, 924, 8); } });
part({ id: 'ck9', bbox: bb(220, 850, 320, 910, 10), t: IN(Q.ck9, .2), out: [45.40, 45.66], draw(k) { checkMark(k, 270, 880, 24); } });
part({ id: 'arr9b', bbox: bb(500, 840, 640, 940, 14), t: IN(Q.arr9b[0], .2), out: [45.40, 45.66], draw(k) { arrow10(k, 510, 852, 624, 924, 8); } });
part({ id: 'x9', bbox: bb(520, 840, 620, 930, 14), t: IN(Q.x9[0], .2), out: [45.40, 45.66], draw(k) { BIG(k, 540, 860, 600, 920, 9); } });

// ───────────── B10 consensus / Raft: five machines (log 5/5/5/3/3). 10a: M1 wins with three ticks, including its own. 10b: M4, a shorter log, asks and is refused ─────────────
const OUT10 = [52.80, 53.04], W10 = [Q.wash10[0], Q.wash10[0] + .26];
NX.forEach((x, i) => part({ id: 'nd' + i, bbox: bb(x - 10, NY - 10, x + NB.w + 10, NY + NB.h + 12, 16), t: IN(Q.nodes10[i], .2), out: OUT10, draw(k) { nodeBox(k, x, NY, LOGS[i]); } }));
[0, 1, 2].forEach(i => part({ id: 'ck10' + i, bbox: bb(NX[i] + 70 - 34, NY - 100, NX[i] + 70 + 34, NY - 14, 10), t: IN(Q.ck10[i], .18), out: W10, draw(k) { checkMark(k, NX[i] + 70, NY - 52, 26); } }));
part({ id: 'crown10', bbox: bb(110, NY - 150, 250, NY - 60, 14), t: IN(Q.crown10[0], .2), out: W10, draw(k) { crown(k, 180, NY - 96, 1.6, true); } });
part({ id: 'cand10', bbox: bb(NX[3] - 14, NY - 14, NX[3] + NB.w + 14, NY + NB.h + 14, 14), t: IN(Q.cand10[0], .2), out: OUT10, draw(k) { candFrame(k, NX[3], NY); } });
part({ id: 'self10', bbox: bb(626, NY - 100, 694, NY - 14, 10), t: IN(Q.self10[0], .18), out: OUT10, draw(k) { checkMark(k, NX[3] + 70, NY - 52, 26); } });
part({ id: 'm5ck', bbox: bb(786, NY - 100, 854, NY - 14, 10), t: IN(Q.m5ck[0], .18), out: OUT10, draw(k) { checkMark(k, NX[4] + 70, NY - 52, 26); } });
[[0, 180], [1, 340], [2, 500], [4, 820]].forEach(([n, x], j) => part({ id: 'ask' + j, bbox: bb(Math.min(x, 660) - 20, NY + NB.h - 30, Math.max(x, 660) + 20, NY + NB.h + 200, 14), t: IN(Q.ask10[0] + j * .16, .25), out: OUT10, draw(k) { curveArrow(k, [660, NY + NB.h + 18], [(660 + x) / 2, NY + NB.h + 18 + (n === 4 ? 46 : Math.abs(660 - x) * .4)], [x, NY + NB.h + 18], 7, 'K'); } }));
[0, 1, 2].forEach(i => part({ id: 'no10' + i, bbox: bb(NX[i] + 70 - 36, NY - 104, NX[i] + 70 + 36, NY - 12, 10), t: IN(Q.no10[i], .2), out: OUT10, draw(k) { BIGR(k, NX[i] + 70 - 24, NY - 76, NX[i] + 70 + 24, NY - 28, 10); } }));

// ───────────── B11 term / fencing ─────────────
const OUT11 = [58.98, 59.22];
part({ id: 'cov2', bbox: bb(COV2.x0, COV2.y0, COV2.x1, COV2.y1, 14), t: IN(Q.mini11[0], .2), out: [55.12, 55.36], draw(k) { plainBox(k, COV2.x0, COV2.y0, COV2.x1, COV2.y1); } });
part({ id: 'cov1', bbox: bb(COV1.x0, COV1.y0, COV1.x1, COV1.y1, 14), t: IN(Q.mini11[0] - .1, .2), out: [55.12, 55.36], draw(k) { plainBox(k, COV1.x0, COV1.y0, COV1.x1, COV1.y1); } });
part({ id: 'up11', bbox: bb(230, 612, 280, 722, 14), t: [Q.up11[0], Q.up11[0] + .05], out: [55.12, 55.36], dyn: [Q.up11[0], Q.up11[1] + .1], draw(k, t) { const f = rev(t, Q.up11); arrow10(k, 255, 716, 255, lerp(716, 622, f), 8); } });
part({ id: 'snd', bbox: bb(SEND.x0, SEND.y0, SEND.x1, SEND.y1 + 12, 16), t: IN(Q.scene11[0], .25), out: OUT11, draw(k) { plainBox(k, SEND.x0, SEND.y0, SEND.x1, SEND.y1); } });
part({ id: 'lead', bbox: bb(LEAD.x0, LEAD.y0, LEAD.x1, LEAD.y1 + 12, 16), t: IN(Q.scene11[0] + .08, .25), out: OUT11, draw(k) { plainBox(k, LEAD.x0, LEAD.y0, LEAD.x1, LEAD.y1); } });
part({ id: 'recv', bbox: bb(RECV.x0, RECV.y0, RECV.x1, RECV.y1 + 12, 16), t: IN(Q.scene11[0] + .16, .25), out: OUT11, draw(k) { plainBox(k, RECV.x0, RECV.y0, RECV.x1, RECV.y1); } });
part({ id: 'fence', bbox: bb(FENCE.x - 30, FENCE.y0 - 10, FENCE.x + 30, FENCE.y1 + 10, 14), t: IN(Q.scene11[0] + .1, .25), out: OUT11, dyn: [Q.chipFence[0] - .1, Q.chipFence[1] + .1], draw(k, t) { fenceV(k, FENCE.x, FENCE.y0, FENCE.y1, FENCE.gy0, FENCE.gy1, t >= Q.chipFence[0]); } });
part({ id: 'eye', bbox: bb(690, 520, 820, 610, 14), t: IN(Q.eye11[0], .25), out: OUT11, draw(k) { eyeIcon(k, 755, 568, .8); } });
part({
  id: 'old11', bbox: bb(380, 520, 520, 700, 16), t: [Q.old11[0], Q.old11[0] + .03], out: OUT11, dyn: [Q.old11[0], Q.x11[1] + .1],
  draw(k, t) {
    if (t < Q.bounce11[0]) { const f = rev(t, Q.old11); arrow10(k, 394, 610, lerp(430, 496, f), 610, 9); }
    else { arrow10(k, 480, 610, 408, 610, 9); [-1, 0, 1].forEach(j => k.stroke([[FENCE.x - 20, 610 + j * 26], [FENCE.x - 40, 610 + j * 36]], LT + 1, { taper: [0, .5] })); }
  },
});
part({ id: 'x11', bbox: bb(430, 570, 510, 650, 14), t: IN(Q.x11[0], .2), out: OUT11, draw(k) { BIGR(k, 440, 580, 490, 640, 11); } });
part({ id: 'new11', bbox: bb(380, 860, 640, 940, 16), t: [Q.new11[0], Q.new11[0] + .03], out: OUT11, dyn: [Q.new11[0], Q.new11[1] + .1], draw(k, t) { const f = rev(t, Q.new11); arrow10(k, 394, 900, lerp(440, 612, f), 900, 9); } });

// ───────────── B12 the price: five dots; three go dark, two grow faint; the write arrow stalls ─────────────
const OUT12 = [63.12, 63.36];
const dot12 = (i, t) => (i < 3 && t >= Q.off12[i]) ? 'off' : (i >= 3 && t >= Q.dim12[0]) ? 'dim' : 'black';
DX.forEach((x, i) => part({ id: 'd12' + i, bbox: bb(x - 64, DY - 64, x + 64, DY + 64, 14), t: IN(Q.dots12[i], .2), out: OUT12, dyn: [Q.dots12[i], Q.dim12[1] + .2], draw(k, t) { voteDot(k, x, DY, dot12(i, t), DR); } }));
part({ id: 'wr12', bbox: bb(450, 800, 620, 1000, 16), t: [Q.wr12[0], Q.wr12[0] + .03], out: OUT12, dyn: [Q.wr12[0], Q.wr12[1] + .1], draw(k, t) { const f = rev(t, Q.wr12); arrow10(k, 490, 990, 490, lerp(960, 860, f), 8); penIcon(k, 580, 960, .5, -.9); } });
part({ id: 'dt12', bbox: bb(450, 790, 530, 850, 12), t: IN(Q.dotsPulse[0], .2), out: OUT12, dyn: [Q.dotsPulse[0], OUT12[0]], draw(k, t) { dots11(k, 490, 818, 1 + (Math.floor(t * 4) % 3), 26); } });
part({ id: 'x12', bbox: bb(450, 870, 530, 950, 14), t: IN(Q.x12[0], .2), out: OUT12, draw(k) { BIGR(k, 460, 880, 520, 940, 11); } });

// ───────────── B13 different from the village: one new line is copied; it counts as done once a majority (3 of 5) has it ─────────────
const OUT13 = [68.30, 68.50];
const ink13 = [Q.ink13a[0], Q.ink13b[0], Q.ink13c[0]];
NX.forEach((x, i) => part({ id: 'n13' + i, bbox: bb(x - 10, NY - 10, x + NB.w + 10, NY + NB.h + 12, 16), t: IN(Q.nodes13[i], .2), out: OUT13, dyn: [Q.ink13a[0] - .1, Q.ink13c[1] + .1],
  draw(k, t) {
    nodeBox(k, x, NY, 0);
    if (i < 3) { if (t >= ink13[i]) inkBar(k, x + 76, NY + 150, 88, 16); } else { for (let s = x + 34; s < x + 100; s += 24) k.stroke([[s, NY + 150], [s + 14, NY + 150]], LT + 1, { taper: [0, 0] }); }
  } }));
part({ id: 'crown13', bbox: bb(110, NY - 150, 250, NY - 60, 14), t: IN(Q.nodes13[0] + .2, .2), out: OUT13, draw(k) { crown(k, 180, NY - 96, 1.6, false); } });
part({ id: 'arc13b', bbox: bb(170, NY - 100, 360, NY, 14), t: [Q.arc13b[0], Q.arc13b[0] + .03], out: OUT13, dyn: [Q.arc13b[0], Q.arc13b[1] + .1], draw(k, t) { curveArrow(k, [200, NY - 6], [260, NY - 84], [320, NY - 6], 7, 'K', rev(t, Q.arc13b)); } });
part({ id: 'arc13c', bbox: bb(330, NY - 100, 520, NY, 14), t: [Q.arc13c[0], Q.arc13c[0] + .03], out: OUT13, dyn: [Q.arc13c[0], Q.arc13c[1] + .1], draw(k, t) { curveArrow(k, [360, NY - 6], [420, NY - 84], [480, NY - 6], 7, 'K', rev(t, Q.arc13c)); } });
part({ id: 'brk13', bbox: bb(80, NY - 200, 610, NY + 270, 20), t: [Q.brk13[0], Q.brk13[0] + .03], out: OUT13, dyn: [Q.brk13[0], Q.brk13[1] + .1], draw(k, t) { dashedBracket(k, 92, NY - 170, 586, NY + 252, 7, 34, 18, rev(t, Q.brk13)); } });
part({ id: 'ck13', bbox: bb(590, NY - 130, 690, NY - 50, 10), t: IN(Q.done13[0], .2), out: OUT13, draw(k) { checkMark(k, 635, NY - 90, 32); } });
