// The back of the sheet (B7-B13) of ds09: plain paper, black line and teal, ONE red accent at a time:
//   B7 the ring round the single Database · B8 the ✕ on it · B9 the dashed frame round the three identical boxes · B10 the frame round the two Replicas
//   B11 the ✕ on Primary · B12 the wire that keeps three machines in step · B13 the bracket where a Replica has not got the new line yet.
// Parts: { id, bbox, t:[a,b] print-in, out:[a,b] wash-out, dyn:[a,b] (rebuilt every 8 fps inside this window), draw(k, t, P) }. Parts never overlap another part's ink.
// Text lives in main.js (backTags): the labels and chips.   No digits on the diagrams: every counter is a picture.
// What is drawn is exactly what the script says (storyboard "Ghi chú cho motion-producer"): no failover, no promote, no cluster, no two-way copy, no units.
import { lerp, clamp, ss } from '/core/lib.js';
import { LW, LT, ell, q } from './kit.js';
import { Q } from './story.js';
import { thickPoly } from './props4.js';
import { checkMark, camIcon } from './props.js';
import { clientBox, slimArrow } from './props8.js';
import { bookInk, dbBox, coinStack, plusMark, dashedBracket, dashedGhostArrow, dashedInk, redLine, slotY, pageLeaf } from './props9.js';

const rev = (t, [a, b]) => clamp((t - a) / (b - a));
const bb = (x0, y0, x1, y1, m = 18) => [Math.floor(x0 - m), Math.floor(y0 - m), Math.ceil(x1 + m), Math.ceil(y1 + m)];
export const PARTS = [];
const part = p => PARTS.push(p);
const IN = (t, d = .25) => [t, t + d];
const { out7: O7, out8: O8, out9: O9, out10: O10, out11: O11, out12: O12 } = Q;
const boxBB = (x0, y0, x1, y1) => bb(x0 - 10, y0, x1 + 10, y1 + 10, 18);

// ───────────── B7: the one book becomes a small icon beside ONE Database; the ring round it is the red accent ─────────────
const DB7 = { x0: 350, y0: 580, x1: 680, y1: 880 };
part({
  id: 'book7', bbox: bb(100, 540, 420, 800, 14), t: IN(Q.book7[0], .3), out: O7, dyn: [Q.book7[0], Q.bookShrink[2] + .1],
  draw(k, t) {
    const sc = t >= Q.bookShrink[2] ? .45 : t >= Q.bookShrink[1] ? .55 : t >= Q.bookShrink[0] ? .75 : 1;
    const cx = lerp(265, 205, 1 - (sc - .45) / .55), cy = lerp(700, 670, (sc - .45) / .55) ;
    bookInk(k, cx, cy, sc);
  },
});
part({ id: 'link7', bbox: bb(270, 680, 350, 720, 10), t: IN(Q.dbIn[0] + .1, .2), out: O7, draw(k) { for (let x = 276; x < 344; x += 17) k.dot('K', x, 700, 3.4); } });
part({ id: 'db7', bbox: boxBB(DB7.x0, DB7.y0, DB7.x1, DB7.y1), t: Q.dbIn, out: O8, draw(k) { dbBox(k, DB7.x0, DB7.y0, DB7.x1, DB7.y1, { n: 3 }); } });
const RING7 = { cx: 515, cy: 735, rx: 235, ry: 205 };
part({
  id: 'ring7', bbox: bb(RING7.cx - RING7.rx, RING7.cy - RING7.ry, RING7.cx + RING7.rx, RING7.cy + RING7.ry, 22), t: [Q.ring7[0], Q.ring7[0] + .05], out: O7, dyn: [Q.ring7[0], Q.ring7[1] + .1],
  draw(k, t) {
    const f = clamp((t - Q.ring7[0]) / (Q.ring7[1] - Q.ring7[0])), n = Math.max(0, Math.round(f * 40));
    if (n < 2) return;
    const pts = Array.from({ length: n + 1 }, (_, i) => { const a = -Math.PI / 2 + i / 40 * Math.PI * 2; return [RING7.cx + Math.cos(a) * RING7.rx, RING7.cy + Math.sin(a) * RING7.ry]; });
    thickPoly(k, pts, 8, 'R');
  },
});

// ───────────── B8: three clients all lean on that one box; ✕ on it; the arrows go dashed; a dotted frame round the one machine ─────────────
const CLY = [580, 710, 840], TARGET = [640, 730, 820];
CLY.forEach((y, i) => {
  part({ id: 'cl8' + i, bbox: bb(100, y, 190, y + 80, 14), t: IN(Q.clients8[i], .2), out: O8, draw(k) { clientBox(k, 100, y); } });
  part({ id: 'ar8' + i, bbox: bb(190, Math.min(y + 31, TARGET[i]) - 14, 345, Math.max(y + 31, TARGET[i]) + 14, 12), t: IN(Q.arrows8[i], .2), out: [Q.dash8, Q.dash8 + .15], draw(k) { slimArrow(k, 198, y + 31, 342, TARGET[i], 7); } });
  part({ id: 'dar8' + i, bbox: bb(190, Math.min(y + 31, TARGET[i]) - 14, 345, Math.max(y + 31, TARGET[i]) + 14, 12), t: IN(Q.dash8, .2), out: O8, draw(k) { dashedInk(k, 198, y + 31, 336, TARGET[i], 6, 20, 14); } });
});
part({
  id: 'x8', bbox: bb(DB7.x0 + 10, DB7.y0 + 10, DB7.x1 - 10, DB7.y1 - 10, 16), t: [Q.x8[0], Q.x8[0] + .05], out: O8, dyn: [Q.x8[0], Q.x8[1] + .1],
  draw(k, t) {
    const f = clamp((t - Q.x8[0]) / (Q.x8[1] - Q.x8[0]));
    redLine(k, [DB7.x0 + 24, DB7.y0 + 22], [lerp(DB7.x0 + 24, DB7.x1 - 24, Math.min(1, f * 2)), lerp(DB7.y0 + 22, DB7.y1 - 22, Math.min(1, f * 2))], 10);
    if (f > .5) redLine(k, [DB7.x1 - 24, DB7.y0 + 22], [lerp(DB7.x1 - 24, DB7.x0 + 24, (f - .5) * 2), lerp(DB7.y0 + 22, DB7.y1 - 22, (f - .5) * 2)], 10);
  },
});
part({
  id: 'ring8', bbox: bb(DB7.x0 - 30, DB7.y0 - 24, DB7.x1 + 30, DB7.y1 + 34, 14), t: Q.ring8, out: O8,
  draw(k) {
    const x0 = DB7.x0 - 22, y0 = DB7.y0 - 14, x1 = DB7.x1 + 22, y1 = DB7.y1 + 26;
    [[x0, y0, x1, y0], [x1, y0, x1, y1], [x1, y1, x0, y1], [x0, y1, x0, y0]].forEach(([a, b, c, d]) => { const m = Math.hypot(c - a, d - b), n = Math.round(m / 17); for (let i = 0; i <= n; i++) k.dot('K', lerp(a, c, i / n), lerp(b, d, i / n), 3.2); });
  },
});

// ───────────── B9: redundancy — one box becomes three identical ones; the dashed red frame round them; three books below (the village) ─────────────
const R9 = [90, 380, 670], Y9 = [590, 890];
R9.forEach((x, i) => {
  const t = [Q.db9a, Q.copyB, Q.copyC][i];
  part({ id: 'db9' + i, bbox: boxBB(x, Y9[0], x + 230, Y9[1]), t, out: O9, draw(k) { dbBox(k, x, Y9[0], x + 230, Y9[1], { n: 3 }); } });
  part({ id: 'bk9' + i, bbox: bb(x + 115 - 60, 935, x + 115 + 70, 1030, 14), t: IN(Q.books9[i], .25), out: O9, draw(k) { bookInk(k, x + 115, 985, .3); } });
});
part({
  id: 'br9', bbox: bb(66, 566, 924, 914, 16), t: [Q.bracket9[0], Q.bracket9[0] + .05], out: O9, dyn: [Q.bracket9[0], Q.bracket9[1] + .5],
  draw(k, t) { dashedBracket(k, 72, 574, 918, 912, 7, 34, 18, clamp((t - Q.bracket9[0]) / .5)); },
});

// ───────────── B10 / B11 / B13 share one tree: Primary on top, two Replicas below, copying one way ─────────────
const PRIM = { x0: 340, y0: 480, x1: 620, y1: 720 }, REPL = [{ x0: 100, y0: 880, x1: 340, y1: 1100 }, { x0: 580, y0: 880, x1: 820, y1: 1100 }];
const CA = [{ a: [430, 726], b: [232, 872] }, { a: [530, 726], b: [700, 872] }];       // copy arrows, one way: from Primary down to each Replica
function tree(id, tIn, out, { n = 3, nR = [3, 3], lit = -1, withArrows = true } = {}) {
  part({ id: id + 'P', bbox: boxBB(PRIM.x0, PRIM.y0, PRIM.x1, PRIM.y1), t: IN(tIn[0], .2), out, draw(k) { dbBox(k, PRIM.x0, PRIM.y0, PRIM.x1, PRIM.y1, { n }); } });
  REPL.forEach((r, i) => part({ id: id + 'R' + i, bbox: boxBB(r.x0, r.y0, r.x1, r.y1), t: IN(tIn[0] + .12 * (i + 1), .2), out, draw(k) { dbBox(k, r.x0, r.y0, r.x1, r.y1, { n: nR[i], state: lit === i ? 'lit' : 'normal' }); } }));
}
// B10
tree('t10', Q.tree10, O10);
CA.forEach((c, i) => part({ id: 'ca10' + i, bbox: bb(Math.min(c.a[0], c.b[0]), 720, Math.max(c.a[0], c.b[0]), 880, 16), t: IN(Q.copyArrows[i], .22), out: O10, draw(k) { slimArrow(k, c.a[0], c.a[1], c.b[0], c.b[1], 8); } }));
part({
  id: 'cam10', bbox: bb(200, 690, 470, 900, 16), t: IN(Q.cam10[0], .2), out: O10, dyn: [Q.cam10[0], Q.cam10[1] + .1],
  draw(k, t, P) {
    const u = ss(clamp((t - Q.cam10[0]) / (Q.cam10[1] - Q.cam10[0]))), x = lerp(398, 292, u), y = lerp(782, 874, u);
    camIcon(k, x, y, .44, { pose: u < 1 ? 'run' : 'stand', dir: -1 });
  },
});
part({
  id: 'page10', bbox: bb(520, 700, 740, 890, 16), t: [Q.cam10b[0], Q.cam10b[0] + .05], out: O10, dyn: [Q.cam10b[0], Q.cam10b[1] + .1],
  draw(k, t) { const u = ss(clamp((t - Q.cam10b[0]) / (Q.cam10b[1] - Q.cam10b[0]))); pageLeaf(k, lerp(540, 686, u), lerp(740, 850, u), .2, 1); },
});
part({ id: 'fr10', bbox: bb(80, 856, 840, 1122, 16), t: Q.frame10, out: O10, draw(k) { dashedBracket(k, 84, 862, 836, 1120, 7, 34, 18); } });

// B11: the same tree; the reading arrow of one client; ✕ on Primary; the reading goes to a lit Replica (nothing drawn from a Replica towards Primary)
const CL11 = { x: 100, y: 640 };
tree('t11', Q.tree11, O11, { n: 3, nR: [3, 3] });
CA.forEach((c, i) => part({ id: 'ca11' + i, bbox: bb(Math.min(c.a[0], c.b[0]), 720, Math.max(c.a[0], c.b[0]), 880, 16), t: IN(Q.tree11[0] + .2, .22), out: O11, draw(k) { slimArrow(k, c.a[0], c.a[1], c.b[0], c.b[1], 8); } }));
part({ id: 'cl11', bbox: bb(CL11.x, CL11.y, CL11.x + 90, CL11.y + 80, 14), t: IN(Q.tree11[0] + .1, .2), out: O11, draw(k) { clientBox(k, CL11.x, CL11.y); } });
part({ id: 'rd11a', bbox: bb(190, 620, 345, 700, 12), t: IN(Q.tree11[0] + .3, .2), out: [Q.x11[1], Q.x11[1] + .12], draw(k) { slimArrow(k, 198, 672, 336, 640, 7); } });
part({ id: 'rd11b', bbox: bb(190, 620, 345, 700, 12), t: IN(Q.x11[1], .2), out: O11, draw(k) { dashedInk(k, 198, 672, 332, 642, 6, 20, 14); } });
part({
  id: 'x11', bbox: bb(PRIM.x0 + 6, PRIM.y0 + 6, PRIM.x1 - 6, PRIM.y1 - 6, 16), t: [Q.x11[0], Q.x11[0] + .05], out: O11, dyn: [Q.x11[0], Q.x11[1] + .1],
  draw(k, t) {
    const f = clamp((t - Q.x11[0]) / (Q.x11[1] - Q.x11[0]));
    redLine(k, [PRIM.x0 + 22, PRIM.y0 + 20], [lerp(PRIM.x0 + 22, PRIM.x1 - 22, Math.min(1, f * 2)), lerp(PRIM.y0 + 20, PRIM.y1 - 20, Math.min(1, f * 2))], 10);
    if (f > .5) redLine(k, [PRIM.x1 - 22, PRIM.y0 + 20], [lerp(PRIM.x1 - 22, PRIM.x0 + 22, (f - .5) * 2), lerp(PRIM.y0 + 20, PRIM.y1 - 20, (f - .5) * 2)], 10);
  },
});
part({ id: 'lit11', bbox: boxBB(REPL[0].x0, REPL[0].y0, REPL[0].x1, REPL[0].y1), t: IN(Q.readNew[0], .25), out: O11, draw(k) { dbBox(k, REPL[0].x0, REPL[0].y0, REPL[0].x1, REPL[0].y1, { n: 3, state: 'lit' }); } });
part({
  id: 'rd11c', bbox: bb(110, 700, 200, 890, 12), t: IN(Q.readNew[0] + .1, .25), out: O11, dyn: [Q.nudge11[0], Q.nudge11[1]],
  draw(k, t) { const pulse = t >= Q.nudge11[0] && Math.floor(t * 8) % 2 === 1; slimArrow(k, 142, 716, 142, 874, pulse ? 14 : 10); },
});
part({ id: 'ck11', bbox: bb(110, 565, 175, 625, 10), t: IN(Q.check11[0], .2), out: O11, draw(k) { checkMark(k, 142, 596, 22); } });

// ───────────── B12: the price — three machines (Primary + two Replicas), coins, and the wire that keeps them in step (red) ─────────────
const X12 = [90, 380, 670];
const t12 = [[Q.costPlaque[1] - .1, Q.costPlaque[1] + .1], Q.boxes12, [Q.boxes12[0] + .3, Q.boxes12[1] + .3]];
X12.forEach((x, i) => part({
  id: 'bx12' + i, bbox: boxBB(x, Y9[0], x + 230, Y9[1]), t: i === 0 ? [Q.costPlaque[1] + .05, Q.costPlaque[1] + .3] : IN(i === 1 ? Q.boxes12[0] : Q.boxes12[1], .22), out: O12, dyn: [Q.blink12[0], Q.blink12[1] + .1],
  draw(k, t) { dbBox(k, x, Y9[0], x + 230, Y9[1], { n: t >= Q.blink12[0] && Math.floor(t * 8) % 2 === 1 ? 4 : 3 }); },
}));
[355, 645].forEach((x, i) => part({ id: 'pl12' + i, bbox: bb(x - 30, 720, x + 30, 780, 8), t: IN(Q.plus12[i], .2), out: O12, draw(k) { plusMark(k, x, 750, 22); } }));
Q.coins.forEach((tt, i) => part({ id: 'co12' + i, bbox: bb(695, 940, 860, 1100, 14), t: IN(tt, .2), out: O12, draw(k) { coinStack(k, 775, 1090, i + 1); } }));
part({
  id: 'wire12', bbox: bb(190, 890, 800, 944, 12), t: Q.wire12, out: O12,
  draw(k) { thickPoly(k, [[205, 896], [205, 930], [785, 930], [785, 896]], 8, 'R'); thickPoly(k, [[495, 930], [495, 896]], 8, 'R'); },
});

// ───────────── B13: not like the village — the machine copies by itself, almost at once, but a Replica can be a line behind (the red bracket) ─────────────
const PN = t => t >= Q.prim13[3] ? 7 : t >= Q.prim13[2] ? 6 : t >= Q.prim13[1] ? 5 : t >= Q.prim13[0] ? 4 : 3;
const LAG = .125;
const RN = (t, i) => {
  const n = Math.min(6, PN(t - LAG));             // a Replica copies a moment after Primary
  return i === 0 && t >= Q.repl13L[0] ? 7 : n;     // the left one gets the last line later; the right one never does (the video ends there)
};
const D13 = 36;       // the plaque of B13 has two sub-lines at the end: the tree sits a little lower than in B10 / B11
const P13 = { ...PRIM, y0: PRIM.y0 + D13, y1: PRIM.y1 + D13 }, R13 = REPL.map(r => ({ ...r, y0: r.y0 + D13, y1: r.y1 + D13 })), CA13 = CA.map(c => ({ a: [c.a[0], c.a[1] + D13], b: [c.b[0], c.b[1] + D13] }));
part({ id: 'p13', bbox: boxBB(P13.x0, P13.y0, P13.x1, P13.y1), t: IN(Q.tree13[0], .2), dyn: [Q.dots13[0], Q.dots13[1] + .5], draw(k, t) { dbBox(k, P13.x0, P13.y0, P13.x1, P13.y1, { n: PN(t) }); } });
R13.forEach((r, i) => part({ id: 'r13' + i, bbox: boxBB(r.x0, r.y0, r.x1, r.y1), t: IN(Q.tree13[0] + .12 * (i + 1), .2), dyn: [Q.dots13[0], Q.dots13[1] + .5], draw(k, t) { dbBox(k, r.x0, r.y0, r.x1, r.y1, { n: RN(t, i) }); } }));
CA13.forEach((c, i) => part({ id: 'ca13' + i, bbox: bb(Math.min(c.a[0], c.b[0]), 720 + D13, Math.max(c.a[0], c.b[0]), 880 + D13, 16), t: IN(Q.tree13[0] + .3, .22), draw(k) { slimArrow(k, c.a[0], c.a[1], c.b[0], c.b[1], 8); } }));
const PH = t => 1.2 * (Math.min(t, 68.7) - Q.dots13[0]) + .35 * Math.max(0, t - 68.7);
part({
  id: 'dots13', bbox: bb(220, 724 + D13, 710, 880 + D13, 14), t: IN(Q.dots13[0], .05), dyn: [Q.dots13[0], Q.dots13[1] + .5],
  draw(k, t) {
    if (t < Q.dots13[0]) return;
    CA13.forEach(c => { for (let j = 0; j < 3; j++) { const u = (PH(t) + j / 3) % 1; k.dot('K', lerp(c.a[0], c.b[0], u), lerp(c.a[1], c.b[1], u), 7); } });
  },
});
part({ id: 'br13', bbox: bb(590, 1060 + D13, 810, 1100 + D13, 14), t: Q.bracket13, draw(k) { dashedBracket(k, 598, slotY(R13[1].y1, 6) - 14, 802, slotY(R13[1].y1, 6) + 14, 6, 26, 12); } });
