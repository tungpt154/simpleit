// The back of the sheet (B7-B11) of ds08: plain paper, black line and teal, ONE red accent at a time:
//   B7 the part of the health bar that sank · B8 the ceiling line · B9 the ring round the third cluster, then the dashed frame round the spread-out tries
//   B10 the ✗ on the fifth cell, then the ring round the empty place of the rice · B11 the frame round the 64 ticks.
// Parts: { id, bbox, t:[a,b] print-in, out:[a,b] wash-out, dyn:[a,b] (rebuilt every 8 fps inside this window), draw(k, t, P) }. Parts never overlap another part's ink.
// Text lives in main.js (backTags): the chips of B8 and B11.   No digits on the diagrams: every counter is a picture.
import { lerp, clamp, ss } from '/core/lib.js';
import { LW, LT, ell, q } from './kit.js';
import { Q } from './story.js';
import { thickPoly } from './props4.js';
import { letterBlk } from './props.js';
import { miniBridge, serverBox, clientBox, slimArrow, lotJar, lotRoll, waitBar, cell, grainPile } from './props8.js';

const rev = (t, [a, b]) => clamp((t - a) / (b - a));
const bb = (x0, y0, x1, y1, m = 18) => [Math.floor(x0 - m), Math.floor(y0 - m), Math.ceil(x1 + m), Math.ceil(y1 + m)];
export const PARTS = [];
const part = p => PARTS.push(p);
const box = (k, x0, y0, x1, y1, w = LW) => k.rect(x0, y0, x1, y1, null, { w });
const IN = (t, d = .25) => [t, t + d];
const O7 = Q.out7, O8 = Q.out8, O9 = Q.out9, O10 = Q.out10;
const redLine = (k, a, b, w = 8) => thickPoly(k, [a, b], w, 'R');
const redRing = (k, cx, cy, rx, ry, w = 8) => { const p = ell(cx, cy, rx, ry, 30); p.push(p[0]); thickPoly(k, p, w, 'R'); };
function redDash(k, x0, y0, x1, y1, w = 7, dash = 34, gap = 18) {
  const per = [[x0, y0, x1, y0], [x1, y0, x1, y1], [x1, y1, x0, y1], [x0, y1, x0, y0]];
  per.forEach(([a, b, c, d]) => { const m = Math.hypot(c - a, d - b), ux = (c - a) / m, uy = (d - b) / m; for (let s = 0; s < m - 4; s += dash + gap) { const e = Math.min(m, s + dash); redLine(k, [a + ux * s, b + uy * s], [a + ux * e, b + uy * e], w); } });
}

// ───────────── B7: retry storm — a bridge becomes a server; clients crowd it; the health bar rises and sinks (red) ─────────────
const SRV = { x0: 640, y0: 560, x1: 860, y1: 840 }, HB = { x0: 640, y0: 892, x1: 860, y1: 952 };
part({ id: 'bridge7', bbox: bb(630, 540, 870, 790, 18), t: Q.bridgeIn, out: Q.bridgeOut, draw(k) { miniBridge(k, 640, 680, 220); } });
part({ id: 'server7', bbox: bb(SRV.x0, SRV.y0, SRV.x1, SRV.y1 + 10, 18), t: Q.serverIn, out: O7, draw(k) { serverBox(k, SRV.x0, SRV.y0, SRV.x1, SRV.y1); } });
for (let i = 0; i < 8; i++) {
  const x0 = 100 + (i % 2) * 116, y0 = 560 + Math.floor(i / 2) * 86;
  part({ id: 'cl7' + i, bbox: bb(x0, y0, x0 + 84, y0 + 72, 14), t: IN(Q.clientsIn[0] + i * .09, .2), out: O7, draw(k) { clientBox(k, x0, y0); } });
}
// arrows from the clients to the server: 14 rows, three waves (3, then 5 more, then 6 more)
const AY = j => 590 + j * 23.5;
[[Q.aw1, [2, 6, 10]], [Q.aw2, [0, 4, 8, 12, 13]], [Q.aw3, [1, 3, 5, 7, 9, 11]]].forEach(([w, rows], n) => {
  part({ id: 'aw7' + n, bbox: bb(320, 570, 632, 920, 16), t: w, out: O7, draw(k) { rows.forEach(j => slimArrow(k, 326, AY(j), 622, AY(j), 7)); } });
});
// the health bar: three small rises, then the drop; the part that was lost is red
const HLV = t => t >= Q.hDrop[0] ? lerp(.72, .16, ss(rev(t, Q.hDrop))) : t >= Q.hRise[2] ? .72 : t >= Q.hRise[1] ? .55 : t >= Q.hRise[0] ? .38 : .2;
part({
  id: 'health7', bbox: bb(HB.x0, HB.y0, HB.x1, HB.y1, 16), t: IN(Q.serverIn[0] + .15, .25), out: O7, dyn: Q.health,
  draw(k, t) {
    const w = HB.x1 - HB.x0 - 14, lv = HLV(t), x0 = HB.x0 + 7, y0 = HB.y0 + 7, y1 = HB.y1 - 7;
    box(k, HB.x0, HB.y0, HB.x1, HB.y1);
    if (lv > .02) k.rect(x0, y0, x0 + w * lv, y1, 'G', { w: LT });
    if (t >= Q.hDrop[0] && lv < .71) k.rect(x0 + w * lv, y0, x0 + w * .72, y1, 'R', { w: LT });
    for (let i = 1; i < 5; i++) k.stroke([[HB.x0 + i * (HB.x1 - HB.x0) / 5, HB.y1], [HB.x0 + i * (HB.x1 - HB.x0) / 5, HB.y1 + 12]], LT - .5);
  },
});

// ───────────── B8: exponential backoff — the waits grow, then stop at a ceiling ─────────────
const BASE = 1000, CX8 = i => 160 + i * 120, H8 = [40, 80, 160, 320, 320, 320];
part({ id: 'axis8', bbox: bb(120, BASE - 4, 880, BASE + 24, 14), t: IN(Q.backoffTitle[0] + .1, .25), out: O8, draw(k) { k.stroke([[130, BASE + 8], [860, BASE + 8]], LT + 3); k.stroke([[838, BASE - 6], [862, BASE + 8], [838, BASE + 22]], LT + 3); } });
[Q.cols[0], Q.cols[1], Q.cols[2], Q.cols[3], Q.col5[0], Q.col6[0]].forEach((tt, i) => {
  part({ id: 'col8' + i, bbox: bb(CX8(i), BASE - H8[i], CX8(i) + 80, BASE, 14), t: IN(tt, .2), out: O8, draw(k) { k.rect(CX8(i), BASE - H8[i], CX8(i) + 80, BASE, 'G', { w: LW - 1 }); if (H8[i] >= 80) k.stroke([[CX8(i), BASE - H8[i] * .5], [CX8(i) + 80, BASE - H8[i] * .5]], LT - 1); } });
});
part({
  id: 'ceil8', bbox: bb(120, 660, 880, 700, 12), t: [Q.ceil[0], Q.ceil[0] + .04], out: O8, dyn: [Q.ceil[0], Q.ceil[1] + .1],
  draw(k, t) { const x1 = lerp(130, 862, rev(t, Q.ceil)); for (let s = 130; s < x1 - 4; s += 48) redLine(k, [s, 680], [Math.min(x1, s + 32), 680], 8); },
});

// ───────────── B9: jitter — five clients try at exactly the same moments (clusters); with a random extra they spread out ─────────────
const CL9 = [300, 470, 740], UY = i => 520 + i * 50, DY = i => 888 + i * 50;
const OFF9 = [[-70, 40, -60], [20, -85, 30], [-35, 60, -10], [75, -20, 70], [-10, 85, -80]];
const rows9 = (k, y0) => { for (let i = 0; i < 5; i++) { const y = y0 + i * 50; clientBox(k, 98, y - 20, 40, 32); k.stroke([[150, y], [862, y]], LT - 1.8); } };
part({ id: 'up9', bbox: bb(90, 490, 870, 750, 14), t: Q.upAxis, out: O9, draw(k) { rows9(k, 520); } });
CL9.forEach((cx, j) => part({ id: 'upcl9' + j, bbox: bb(cx - 20, 496, cx + 20, 744, 12), t: [Q.cl1, Q.cl2, Q.cl3][j], out: O9, draw(k) { for (let i = 0; i < 5; i++) k.dot('K', cx, UY(i), 12); } }));
part({ id: 'ring9', bbox: bb(CL9[2] - 56, 460, CL9[2] + 56, 780, 16), t: Q.ring, out: Q.ringOff, draw(k) { redRing(k, CL9[2], 620, 50, 146, 8); } });
part({ id: 'lot9', bbox: bb(470, 750, 640, 850, 14), t: Q.lot, out: O9, draw(k) { lotJar(k, 520, 846, .7, { rolls: 3 }); lotRoll(k, 596, 806, -.4, 1); } });
part({ id: 'down9', bbox: bb(90, 858, 870, 1118, 14), t: Q.downAxis, out: O9, draw(k) { rows9(k, 888); } });
part({
  id: 'dots9', bbox: bb(210, 862, 840, 1114, 14), t: IN(Q.downAxis[0] + .1, .2), out: O9, dyn: [Q.scatter[0] - .05, Q.scatter[1] + .1],
  draw(k, t) { const s = ss(rev(t, Q.scatter)); for (let i = 0; i < 5; i++) CL9.forEach((cx, j) => k.dot('K', cx + OFF9[i][j] * s, DY(i), 12)); },
});
part({ id: 'rframe9', bbox: bb(190, 846, 840, 1108, 14), t: Q.rframe, out: O9, draw(k) { redDash(k, 200, 856, 830, 1100, 7); } });

// ───────────── B10: retry limit (five cells, the fifth is locked and crossed) and retry budget (the rice on the board runs out) ─────────────
const CX10 = [200, 340, 480, 620, 760];
CX10.forEach((cx, i) => part({ id: 'cell10' + i, bbox: bb(cx - 54, 494, cx + 54, 606, 12), t: IN(Q.cells10[i], .15), out: O10, draw(k) { cell(k, cx, 550, 40, 'full'); } }));
part({ id: 'lock10', bbox: bb(690, 520, 830, 580, 8), t: IN(Q.lock10, .12), out: O10, draw(k) { k.rect(CX10[4] - 52, 544, CX10[4] + 52, 556, 'K', { w: LT }); } });
part({ id: 'x10', bbox: bb(CX10[4] - 60, 490, CX10[4] + 60, 610, 10), t: IN(Q.xRed[0], .15), out: [Q.xRed[1], Q.xRed[1] + .15], draw(k) { redLine(k, [CX10[4] - 46, 504], [CX10[4] + 46, 596], 10); redLine(k, [CX10[4] + 46, 504], [CX10[4] - 46, 596], 10); } });
const BD = { x0: 140, y0: 700, x1: 860, y1: 1100 };
part({
  id: 'board10', bbox: bb(BD.x0, BD.y0, BD.x1, BD.y1, 16), t: Q.board, out: O10,
  draw(k) {
    box(k, BD.x0, BD.y0, BD.x1, BD.y1, LW + 1); k.stroke([[360, BD.y0 + 16], [360, BD.y1 - 16]], LT);
    [0, 1, 2].forEach(i => waitBar(k, 172, 738 + i * 26, [30, 60, 120][i], 16, 'G'));            // the three waiting bars, small
    lotJar(k, 252, 930, .6, { rolls: 2 });
    for (let i = 0; i < 5; i++) cell(k, 182 + i * 38, 1040, 13, i < 4 ? 'full' : 'lock');
  },
});
const GN = t => t >= Q.riceSteps[3] ? 0 : t >= Q.riceSteps[2] ? 3 : t >= Q.riceSteps[1] ? 6 : t >= Q.riceSteps[0] ? 9 : 12;
part({ id: 'rice10', bbox: bb(440, 800, 800, 960, 14), t: IN(Q.rice[0], .2), out: O10, dyn: [Q.rice[0], Q.riceSteps[3] + .2], draw(k, t) { grainPile(k, 610, 880, GN(t), 1.5); } });
part({ id: 'ring10', bbox: bb(440, 790, 780, 970, 14), t: Q.emptyRing, out: O10, draw(k) { redRing(k, 610, 880, 150, 70, 8); } });
part({ id: 'ret10', bbox: bb(400, 1000, 860, 1080, 14), t: Q.retBack, out: O10, draw(k) { slimArrow(k, 800, 1040, 430, 1040, 9); letterBlk(k, 826, 1040, 0, 1.5); } });

// ───────────── B11: not like the village — every layer retries: 1 → 4 → 16 → 64 ticks (the red frame) ─────────────
const T2 = [150, 335, 520, 705], T2C = T2.map(x => x + 75), T3X = i => 152 + i * 44, T3C = i => T3X(i) + 18;
part({ id: 'tier1', bbox: bb(440, 470, 640, 540, 14), t: Q.tier1, draw(k) { box(k, 440, 470, 640, 540); k.dot('K', 540, 505, 9); } });
part({ id: 'tier2', bbox: bb(150, 600, 855, 680, 14), t: Q.tier2, draw(k) { T2.forEach(x => { box(k, x, 600, x + 150, 680, LW - 1); k.dot('K', x + 75, 640, 8); }); } });
part({ id: 'tier3', bbox: bb(152, 740, 850, 810, 12), t: Q.tier3, draw(k) { for (let i = 0; i < 16; i++) box(k, T3X(i), 740, T3X(i) + 36, 810, LT + 1); } });
part({ id: 'mult1', bbox: bb(210, 540, 800, 600, 14), t: Q.mult1, draw(k) { T2C.forEach(x => slimArrow(k, 540, 546, x, 596, 6)); } });
part({ id: 'mult2', bbox: bb(210, 680, 800, 742, 14), t: Q.mult2, draw(k) { T2C.forEach((cx, g) => { for (let m = 0; m < 4; m++) slimArrow(k, cx, 686, T3C(g * 4 + m), 736, 4.5); }); } });
Q.ticks.forEach((tt, g) => part({
  id: 'tick11' + g, bbox: bb(T3X(g * 4), 810, T3X(g * 4 + 3) + 36, 960, 12), t: IN(tt, .22),
  draw(k) { for (let m = 0; m < 4; m++) { const cx = T3C(g * 4 + m); k.stroke([[cx, 812], [cx, 872]], LT - 1.6); for (let n = 0; n < 4; n++) k.stroke([[cx - 15 + n * 10, 882], [cx - 15 + n * 10, 950]], LT + 1); } },
}));
part({ id: 'dest11', bbox: bb(430, 985, 650, 1085, 16), t: IN(Q.ticks[3], .3), draw(k) { serverBox(k, 440, 985, 640, 1075); } });
part({ id: 'red11', bbox: bb(130, 862, 870, 962, 14), t: Q.red11, draw(k) { const p = [[140, 866], [860, 866], [860, 960], [140, 960], [140, 866]]; thickPoly(k, p, 8, 'R'); } });
