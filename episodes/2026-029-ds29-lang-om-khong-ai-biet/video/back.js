// The back of the sheet (B7-B11) of ds29 "Làng ốm mà không ai biết": plain paper, black line and teal, ONE red accent at a time:
//   B7 the red ring on the service that is broken · B8 (no red) · B9 the red path of one request through the services · B10 the red ring on the waiting user ·
//   B11 the red ring on the hourglass of the "200 OK" machine.
// Parts: { id, bbox, t:[a,b] print-in, out:[a,b] wash-out, dyn:[a,b] (rebuilt every 8 fps inside this window), draw(k, t, P) }.
// Text lives in main.js (backTags): the plaques, labels and chips.   No digits on the diagrams except "200 OK" (in the script). No units, no product names.
// What is drawn is exactly what the script says: observability = asking a system from the outside where it is broken and why; metrics = measurements at run time (like taking the pulse);
// logs = events with their time (like the duty book); traces = the path of one request through several services, tied together by one shared id (like the ribbon on the letter);
// four golden signals = latency, traffic, errors, saturation (how full); alert on what users feel, not only on a hot cause; a machine that still answers is not necessarily healthy,
// and a machine only tells what it was set up to record.
import { clamp, lerp } from '/core/lib.js';
import { LW, LT, ell, q } from './kit.js';
import { thickPoly } from './props4.js';
import { redRing13, bigX13, dashedRect13 } from './props13.js';
import { arrow10, hourglass, eyeIcon, penIcon } from './props10.js';
import { slimArrow } from './props8.js';
import { thinBook } from './props9.js';
import { pulseHand, qMark } from './props.js';
import { lantern } from './props4.js';
import { Q } from './story.js';
import { user25, tag29, letterRibbon29, sparkline29, logLines29, gauge29, trong29 as _t } from './props29.js';
import { forgeIcon, checkMark } from './props.js';

const rev = (t, [a, b]) => clamp((t - a) / (b - a));
const bb = (x0, y0, x1, y1, m = 18) => [Math.floor(x0 - m), Math.floor(y0 - m), Math.ceil(x1 + m), Math.ceil(y1 + m)];
export const PARTS = [];
const part = p => PARTS.push(p);
const IN = (t, d = .25) => [t, t + d];
const OUT = (t, d = .26) => [t, t + d];
const cnt = (t, arr) => arr.filter(w => t >= w).length;

// a service: a box with a teal header band and two ruled lines
function svc(k, x0, y0, x1, y1, ghost = false) {
  k.rect(x0, y0, x1, y1, null, { w: LW });
  if (ghost) return;
  k.rect(x0 + 8, y0 + 8, x1 - 8, y0 + 34, 'G', { w: LT - .6, sharp: true });
  k.stroke([[x0 + 22, y0 + 58], [x1 - 22, y0 + 58]], LT); k.stroke([[x0 + 22, y0 + 80], [x1 - 40, y0 + 80]], LT);
  k.dot('K', x1 - 24, y0 + 22, 5);
}

// ───────────── B7: observability: the village map becomes six services; someone outside asks where it is broken ─────────────
const S7 = [[340, 600], [660, 600], [660, 790], [340, 790], [340, 980], [660, 980]];   // top-left corners; boxes 150 x 120
const B7 = { x0: 300, y0: 560, x1: 880, y1: 1140 };
part({ id: 'bound7', bbox: bb(B7.x0, B7.y0, B7.x1, B7.y1, 16), t: IN(Q.bound7[0], .3), out: OUT(Q.out8), draw(k) { dashedRect13(k, B7.x0, B7.y0, B7.x1, B7.y1, 6, 26, 16); } });
S7.forEach(([x, y], i) => part({ id: 'svc7' + i, bbox: bb(x, y, x + 150, y + 120, 22), t: IN(Q.svc7[i], .22), out: OUT(Q.out8), draw(k) { svc(k, x, y, x + 150, y + 120); } }));
const A7 = [[[490, 660], [660, 660]], [[735, 720], [735, 790]], [[660, 850], [490, 850]], [[415, 910], [415, 980]], [[490, 1040], [660, 1040]]];
A7.forEach(([a, b], i) => part({ id: 'arr7' + i, bbox: bb(Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[0], b[0]), Math.max(a[1], b[1]), 26), t: IN(Q.arr7[i], .2), out: OUT(Q.out8), draw(k) { slimArrow(k, a[0] + 6, a[1], b[0] - (b[0] > a[0] ? 4 : -4), b[1] + (b[1] > a[1] ? -6 : 0) + (b[1] === a[1] ? 0 : 0), 7); } }));
part({ id: 'eye7', bbox: bb(80, 780, 230, 960, 16), t: IN(Q.eye7[0], .3), out: OUT(Q.out8), draw(k) { eyeIcon(k, 150, 880, .95); } });
part({ id: 'look7', bbox: bb(210, 800, 310, 960, 10), t: IN(Q.look7[0], .25), out: OUT(Q.out8), draw(k) { k.stroke([[220, 880], [292, 880]], 7); k.shape([[304, 880], [280, 866], [280, 894]], 'K', { w: 2, sharp: true }); } });
part({ id: 'ask7', bbox: bb(100, 640, 220, 780, 14), t: IN(Q.ask7[0], .25), out: OUT(Q.out8), draw(k) { qMark(k, 150, 730, 1.6); } });
part({ id: 'ring7', bbox: bb(560, 920, 900, 1160, 24), t: [Q.ring7[0], Q.ring7[0] + .04], out: OUT(Q.out8), dyn: [Q.ring7[0], Q.ring7[1] + .05], draw(k, t) { redRing13(k, 735, 1040, 118, 94, clamp((t - Q.ring7[0]) / .3), 9); } });

// ───────────── B8: the system emits signals: metrics (measurements, like the pulse) and logs (events with time, like the duty book) ─────────────
part({ id: 'svc8', bbox: bb(100, 740, 280, 940, 22), t: IN(Q.svc8[0], .3), out: OUT(Q.out9), draw(k) { svc(k, 110, 760, 270, 930); } });
part({ id: 'emit8a', bbox: bb(270, 640, 420, 840, 30), t: IN(Q.emit8[0], .25), out: OUT(Q.out9), draw(k) { arrow10(k, 276, 800, 410, 700, 8); } });
part({ id: 'emit8b', bbox: bb(270, 850, 420, 1060, 30), t: IN(Q.emit8[0] + .12, .25), out: OUT(Q.out9), draw(k) { arrow10(k, 276, 870, 410, 1040, 8); } });
part({ id: 'chart8', bbox: bb(440, 620, 880, 790, 14), t: IN(Q.chart8[0], .3), out: OUT(Q.out9), draw(k) { sparkline29(k, 470, 630, 860, 780); } });
part({ id: 'hand8', bbox: bb(420, 830, 520, 930, 10), t: IN(Q.hand8[0], .25), out: OUT(Q.out9), draw(k) { pulseHand(k, 440, 890, .95); } });
[0, 1, 2].forEach(i => part({ id: 'log8' + i, bbox: bb(440, 1000 + i * 46 - 24, 880, 1000 + i * 46 + 24, 8), t: IN(Q.logs8[i], .22), out: OUT(Q.out9), draw(k) { logLines29(k, 440, 1000 + i * 46, 1, 420 - (i === 1 ? 70 : 0), 50); } }));
part({ id: 'book8', bbox: bb(420, 1120, 540, 1210, 14), t: IN(Q.book8[0], .3), out: OUT(Q.out9), draw(k) { k.rect(420, 1120, 540, 1210, null, { w: LW, sharp: true }); k.rect(420, 1120, 438, 1210, 'R', { w: LT, sharp: true }); [0, 1, 2].forEach(i => k.stroke([[456, 1145 + i * 24], [520, 1145 + i * 24]], LT)); } });

// ───────────── B9: traces: one request crosses four services; the same id (a tag) travels with it, like the ribbon on the letter ─────────────
const S9X = [110, 320, 530, 740];
S9X.forEach((x, i) => part({ id: 'svc9' + i, bbox: bb(x, 540, x + 120, 660, 22), t: IN(Q.svc9[i], .22), out: OUT(Q.out10), draw(k) { svc(k, x, 540, x + 120, 660); } }));
[0, 1, 2].forEach(i => part({ id: 'arr9' + i, bbox: bb(S9X[i] + 124, 586, S9X[i + 1] - 4, 614, 24), t: IN(Q.arr9[i], .2), out: OUT(Q.out10), draw(k) { slimArrow(k, S9X[i] + 128, 600, S9X[i + 1] - 6, 600, 6); } }));
part({ id: 'path9', bbox: bb(100, 640, 880, 770, 22), t: IN(Q.path9[0], .5), out: OUT(Q.out10), dyn: [Q.path9[0], Q.path9[1] + .3], draw(k, t) {
  const f = clamp((t - Q.path9[0]) / (Q.path9[1] - Q.path9[0]));
  // the red path runs under the boxes: a horizontal line with a short tick up to each box
  const x1 = lerp(170, 800, f);
  thickPoly(k, [[170, 716], [x1, 716]], 9, 'R');
  S9X.forEach((x, i) => { if (x + 60 <= x1 + 1) thickPoly(k, [[x + 60, 716], [x + 60, 666]], 9, 'R'); });
} });
S9X.forEach((x, i) => part({ id: 'tag9' + i, bbox: bb(x + 60 - 28, 720, x + 60 + 28, 800, 8), t: IN(Q.tags9[i], .22), out: OUT(Q.out10), draw(k) { tag29(k, x + 60, 722, .95); } }));
part({ id: 'span9', bbox: bb(90, 900, 880, 1100, 12), t: IN(Q.span9[0], .25), out: OUT(Q.out10), dyn: [Q.span9[0], Q.tags9[3] + .3], draw(k, t) {
  S9X.forEach((x, i) => { if (t >= Q.span9[i]) { const y = 915 + i * 47, x0 = 160 + i * 140; if (t >= Q.tags9[i]) tag29(k, 118, y - 12, .4); k.rect(x0, y, x0 + 270, y + 34, 'G', { w: LT, sharp: true }); } });
} });
part({ id: 'tagEq9', bbox: bb(200, 1110, 760, 1280, 10), t: IN(Q.letter9[0], .3), out: OUT(Q.out10), draw(k) {
  tag29(k, 250, 1130, 1.2);
  k.stroke([[330, 1170], [420, 1170]], 8, {}); k.stroke([[330, 1200], [420, 1200]], 8, {});
  letterRibbon29(k, 540, 1170, 1.5, -.06);
} });

// ───────────── B10: the four golden signals; alert on what users feel (a waiting user, a drum), not only on one hot cause ─────────────
export const CELL = [[90, 450], [510, 450], [90, 740], [510, 740]];   // x0, y0 ; cells 380 x 250
CELL.forEach(([x, y], i) => {
  part({ id: 'frame10' + i, bbox: bb(x, y, x + 380, y + 250, 16), t: IN(Q.frame10[i], .22), out: OUT(Q.out11), draw(k) { k.rect(x, y, x + 380, y + 250, null, { w: LW }); k.rect(x + 8, y + 8, x + 372, y + 242, null, { w: LT - 1.4 }); } });
});
// icons inside the cells (printed when the signal is named)
part({ id: 'icon10a', bbox: bb(90, 510, 470, 700, 12), t: IN(Q.cell10[0], .25), out: OUT(Q.out11), draw(k) { hourglass(k, 280, 610, .95, 2); } });
part({ id: 'icon10b', bbox: bb(510, 510, 890, 700, 12), t: IN(Q.cell10[1], .25), out: OUT(Q.out11), draw(k) { [0, 1, 2].forEach(i => slimArrow(k, 545, 550 + i * 50, 700, 550 + i * 50, 7)); k.rect(740, 540, 850, 690, null, { w: LT + 1.5, sharp: true }); } });
part({ id: 'icon10c', bbox: bb(90, 800, 470, 990, 12), t: IN(Q.cell10[2], .25), out: OUT(Q.out11), draw(k) { k.shape(ell(280, 905, 62, 62, 18), null, { w: LT + 2 }); k.stroke([[250, 875], [310, 935]], 11); k.stroke([[310, 875], [250, 935]], 11); } });
part({ id: 'icon10d', bbox: bb(510, 800, 890, 990, 12), t: IN(Q.cell10[3], .25), out: OUT(Q.out11), draw(k) { gauge29(k, 650, 830, 750, 980, .88); } });
// the user who waits, the drum beaten for it, and the hot furnace that is not the reason by itself
part({ id: 'drum10', bbox: bb(70, 1010, 320, 1280, 30), t: IN(Q.drum10[0], .3), out: OUT(Q.out11), dyn: [Q.hit10[0], Q.hit10[1]], draw(k, t) { _t(k, 190, 1255, .7, { hit: Math.floor(t * 4) % 2, waves: t >= Q.hit10[0] ? 1 + (Math.floor(t * 4) % 2) : 0 }); } });
part({ id: 'wait10', bbox: bb(420, 1020, 620, 1280, 16), t: IN(Q.wait10[0], .3), out: OUT(Q.out11), draw(k) { user25(k, 520, 1215, 46); hourglass(k, 520, 1085, .5, 2); } });
part({ id: 'ring10', bbox: bb(390, 990, 650, 1290, 20), t: [Q.ring10[0], Q.ring10[0] + .04], out: OUT(Q.out11), dyn: [Q.ring10[0], Q.ring10[1] + .05], draw(k, t) { redRing13(k, 520, 1140, 100, 140, clamp((t - Q.ring10[0]) / .3), 9); } });
part({ id: 'forge10', bbox: bb(690, 1060, 880, 1270, 16), t: IN(Q.forge10[0], .3), out: OUT(Q.out11), draw(k) { forgeIcon(k, 790, 1255, .5, 0, true); [0, 1].forEach(i => k.stroke(q([770 + i * 40, 1100], [758 + i * 40, 1080], [772 + i * 40, 1058], 6), LT - .5, { taper: [0, .8] })); } });
part({ id: 'x10', bbox: bb(690, 1060, 880, 1270, 16), t: IN(Q.x10[0], .25), out: OUT(Q.out11), draw(k) { bigX13(k, 715, 1090, 865, 1250, 9); } });

// ───────────── B11: different from the village: a machine does not complain; "still answering" is not "healthy"; it only tells what it was set up to record ─────────────
// page 1 (66-70): the patrol's lantern (a shallow look) vs a machine that answers "200 OK" while the wait is long; page 2 (70-72): a machine that was set up to tell vs one that was not
const OA = [Q.rowAOut, Q.rowAOut + .26];
part({ id: 'lant11', bbox: bb(70, 560, 270, 880, 16), t: IN(Q.lantern11[0], .3), out: OA, draw(k) { lantern(k, 170, 590, 26, 1.8); } });
part({ id: 'chk11', bbox: bb(100, 880, 240, 980, 10), t: IN(Q.lantern11[0] + .25, .22), out: OA, draw(k) { checkMark(k, 170, 930, 42); } });
part({ id: 'mach11', bbox: bb(320, 640, 540, 900, 22), t: IN(Q.mach11[0], .3), out: OA, draw(k) { svc(k, 340, 690, 520, 890); } });
part({ id: 'bubble11', bbox: bb(330, 560, 540, 690, 14), t: IN(Q.bubble11[0], .3), out: OA, draw(k) { k.shape(ell(430, 625, 78, 42, 18), null, { w: LT + 1.5 }); k.shape([[404, 660], [392, 688], [430, 666]], null, { w: LT, sharp: true }); bigX13(k, 396, 598, 464, 652, 8); } });
part({ id: 'glass11', bbox: bb(640, 620, 900, 900, 14), t: IN(Q.glass11[0], .3), out: OA, draw(k) { hourglass(k, 760, 770, 1.15, 1); } });
part({ id: 'ring11', bbox: bb(610, 580, 910, 960, 24), t: [Q.ring11[0], Q.ring11[0] + .04], out: OA, dyn: [Q.ring11[0], Q.ring11[1] + .05], draw(k, t) { redRing13(k, 760, 770, 125, 165, clamp((t - Q.ring11[0]) / .3), 9); } });
part({ id: 'inst11', bbox: bb(100, 560, 320, 860, 22), t: IN(Q.inst11[0], .3), out: OUT(Q.flipB[0], .2), draw(k) { svc(k, 120, 620, 300, 820); } });
part({ id: 'emit11', bbox: bb(300, 540, 700, 880, 24), t: IN(Q.emit11[0], .25), out: OUT(Q.flipB[0], .2), draw(k) { arrow10(k, 310, 690, 440, 640, 8); arrow10(k, 310, 770, 440, 810, 8); sparkline29(k, 460, 570, 660, 690); logLines29(k, 460, 800, 2, 220, 56); } });
part({ id: 'ghost11', bbox: bb(100, 880, 700, 1090, 22), t: IN(Q.ghost11[0], .3), out: OUT(Q.flipB[0], .2), draw(k) { dashedRect13(k, 120, 910, 300, 1070, 6, 20, 14); qMark(k, 210, 990, 1.5); slimArrow(k, 470, 990, 318, 990, 7); eyeIcon(k, 560, 990, .62); } });
