// The back of the sheet (B7-B12) of ds10 "Hai cuốn sổ, hai con số": plain paper, black line and teal, ONE red accent at a time:
//   B7 the ring round the hourglass · B8 the frame round Leader · B9 the ring round the old lines, then the dashed frame round all three groups of lines
//   B10 the read arrow that goes back to Leader · B11 the frame round Leader · B12 the ring round the big hourglass of the overloaded Follower.
// Parts: { id, bbox, t:[a,b] print-in, out:[a,b] wash-out, dyn:[a,b] (rebuilt every 8 fps inside this window), draw(k, t, P) }.
// Text lives in main.js (backTags): the labels and chips.   No digits on the diagrams: every "number" is a picture (tally lines).
// What is drawn is exactly what the script says (storyboard "Ghi chú cho motion-producer"): one Leader takes every write; copies go one way; no failover, no promote,
// no second leader, no units, no product names.
import { lerp, clamp, ss, TAU } from '/core/lib.js';
import { LW, LT, ell, q } from './kit.js';
import { Q } from './story.js';
import { thickPoly } from './props4.js';
import { checkMark, camIcon, qMark } from './props.js';
import { baHaiIcon } from './props5.js';
import { dashedBracket, dashedInk } from './props9.js';
import { hourglass, hourglassTick, penIcon, pageHeap, redArrow, miniHouse, ledgerBox, arrow10, pageLeaf10 } from './props10.js';
const dbBox = (k, x0, y0, x1, y1, o) => ledgerBox(k, x0, y0, x1, y1, o), slimArrow = arrow10;

const rev = (t, [a, b]) => clamp((t - a) / (b - a));
const bb = (x0, y0, x1, y1, m = 18) => [Math.floor(x0 - m), Math.floor(y0 - m), Math.ceil(x1 + m), Math.ceil(y1 + m)];
export const PARTS = [];
const part = p => PARTS.push(p);
const IN = (t, d = .25) => [t, t + d];
const boxBB = (b) => bb(b.x0 - 10, b.y0, b.x1 + 10, b.y1 + 10, 18);
const stepN = (t, ts, n0) => ts.reduce((n, w) => (t >= w ? n + 1 : n), n0);

// geometry of the diagram (shared with main.js, which sets the labels)
export const G = {
  LEAD: { x0: 340, y0: 490, x1: 620, y1: 670 },
  REP: { x0: 340, y0: 900, x1: 620, y1: 1070 },
  F1: { x0: 80, y0: 826, x1: 350, y1: 996 },
  F2: { x0: 570, y0: 826, x1: 840, y1: 996 },
  CL: { x: 160, by: 672 },
};
const { LEAD, REP, F1, F2, CL } = G;
const CA = [{ a: [430, 686], b: [215, 816] }, { a: [530, 686], b: [705, 816] }];   // copy arrows, one way: from Leader down to each Follower
const cabb = (c) => bb(Math.min(c.a[0], c.b[0]), 680, Math.max(c.a[0], c.b[0]), 832, 18);

// ───────────── B7: one Primary, one Replica, one copy arrow, Cam carrying pages, an hourglass (= the lag) with a red ring ─────────────
part({ id: 'lead', bbox: boxBB(LEAD), t: IN(Q.box7[0], .22), dyn: [Q.writeN[0] - .05, Q.writeN[2] + .1],
  draw(k, t) { dbBox(k, LEAD.x0, LEAD.y0, LEAD.x1, LEAD.y1, { icon: false, n: stepN(t, Q.writeN, 3) }); } });
part({ id: 'rep7', bbox: boxBB(REP), t: IN(Q.rep7[0], .22), out: [Q.split8[0], Q.split8[1]], draw(k) { dbBox(k, REP.x0, REP.y0, REP.x1, REP.y1, { icon: false, n: 3 }); } });
part({ id: 'roofP', bbox: bb(640, 548, 770, 640, 12), t: IN(Q.box7[0] + .1, .2), out: Q.out7, draw(k) { miniHouse(k, 705, 560, 116, 'nha'); } });
part({ id: 'roofR', bbox: bb(640, 928, 770, 1020, 12), t: IN(Q.rep7[0] + .1, .2), out: Q.out7, draw(k) { miniHouse(k, 705, 940, 116, 'dinh'); } });
part({ id: 'arr7', bbox: bb(460, 676, 500, 900, 14), t: IN(Q.arr7[0], .2), out: [Q.split8[0], Q.split8[1]], draw(k) { slimArrow(k, 480, 684, 480, 894, 9); } });
part({
  id: 'cam7', bbox: bb(340, 680, 480, 900, 14), t: IN(Q.cam7[0] - .1, .15), out: Q.out7, dyn: [Q.cam7[0], Q.cam7[3] + .1],
  draw(k, t) {
    const i = stepN(t, Q.cam7.slice(1), 0), y = [838, 850, 862, 878][i];
    camIcon(k, 392, y, .5, { pose: 'hold', dir: 1 });
    pageHeap(k, 442, y - 4, 44, 30);
  },
});
part({
  id: 'hg7', bbox: bb(590, 700, 740, 890, 14), t: IN(Q.hour7[0], .2), out: Q.out7, dyn: [Q.hour7[0], Q.ring7[1] + 3],
  draw(k, t, P) { hourglass(k, 655, 790, .85, [3, 2, 1, 2][Math.floor(t * 2) % 4]); },
});
part({
  id: 'ring7', bbox: bb(582, 690, 730, 892, 20), t: [Q.ring7[0], Q.ring7[0] + .05], out: Q.out7, dyn: [Q.ring7[0], Q.ring7[1] + .1],
  draw(k, t) {
    const f = clamp((t - Q.ring7[0]) / (Q.ring7[1] - Q.ring7[0])), n = Math.max(0, Math.round(f * 40));
    if (n < 2) return;
    const pts = Array.from({ length: n + 1 }, (_, i) => { const a = -Math.PI / 2 + i / 40 * TAU; return [655 + Math.cos(a) * 58, 790 + Math.sin(a) * 80]; });
    thickPoly(k, pts, 8, 'R');
  },
});

// ───────────── B8: Primary becomes Leader, the Replica splits in two Followers; the client writes to Leader; the copies go one way; the red frame ─────────────
part({ id: 'f1a', bbox: boxBB(F1), t: IN(Q.fol8[0] + .1, .22), out: Q.ghost10, dyn: [Q.catchN[0] - .05, Q.catchN[2] + .1],
  draw(k, t) { dbBox(k, F1.x0, F1.y0, F1.x1, F1.y1, { icon: false, n: stepN(t, Q.catchN, 3) }); } });
part({ id: 'f2a', bbox: boxBB(F2), t: IN(Q.fol8[1] + .1, .22), out: Q.ghost10, dyn: [Q.copyN[0] - .05, Q.copyN[2] + .1],
  draw(k, t) { dbBox(k, F2.x0, F2.y0, F2.x1, F2.y1, { icon: false, n: stepN(t, Q.copyN, 3) }); } });
CA.forEach((c, i) => part({ id: 'ca8' + i, bbox: cabb(c), t: IN(Q.copy8[i], .22), out: Q.ghost10, draw(k) { slimArrow(k, c.a[0], c.a[1], c.b[0], c.b[1], 8); } }));
part({
  id: 'client', bbox: bb(100, 480, 240, 680, 16), t: IN(Q.client8[0], .2), out: Q.out10, dyn: [Q.client10[0], Q.client10[1] + .1],
  draw(k, t) { baHaiIcon(k, CL.x, CL.by, lerp(.4, .48, ss(rev(t, Q.client10))), 1, { finger: false }); },
});
part({ id: 'wr8', bbox: bb(210, 565, 340, 605, 12), t: IN(Q.wr8[0], .2), out: [Q.dashW, Q.dashW + .15], draw(k) { slimArrow(k, 220, 585, 334, 585, 8); } });
part({ id: 'wrd', bbox: bb(210, 565, 340, 605, 12), t: IN(Q.dashW, .2), out: [Q.out9[0] - .3, Q.out9[0]], draw(k) { dashedInk(k, 220, 585, 330, 585, 6, 20, 14); } });
part({
  id: 'penB', bbox: bb(210, 470, 340, 590, 14), t: IN(Q.pen8, .2), out: [Q.out9[0] - .3, Q.out9[0]], dyn: [Q.penDown[0] - .05, Q.penDown[2] + .1],
  draw(k, t) { const i = stepN(t, Q.penDown, 0); penIcon(k, 272, 530, .72, [-.4, -.1, .25, .5][i]); },
});
part({
  id: 'frame8', bbox: bb(LEAD.x0 - 30, LEAD.y0 - 22, LEAD.x1 + 30, LEAD.y1 + 32, 16), t: [Q.frame8[0], Q.frame8[0] + .05], out: Q.out8, dyn: [Q.frame8[0], Q.frame8[1] + .1],
  draw(k, t) { dashedBracket(k, LEAD.x0 - 20, LEAD.y0 - 12, LEAD.x1 + 20, LEAD.y1 + 26, 7, 34, 18, clamp((t - Q.frame8[0]) / (Q.frame8[1] - Q.frame8[0]))); },
});
part({
  id: 'rd8', bbox: bb(100, 676, 200, 826, 14), t: IN(Q.rd8[0], .2), out: Q.ghost10, dyn: [Q.rd9[0], Q.rd9[1]],
  draw(k, t) { const pulse = t >= Q.rd9[0] && Math.floor(t * 8) % 2 === 1; slimArrow(k, 150, 816, 150, 690, pulse ? 14 : 9); },
});
part({ id: 'qm8', bbox: bb(60, 730, 130, 800, 10), t: IN(Q.q8t, .2), out: Q.out8, draw(k) { qMark(k, 98, 756, 1); } });

// ───────────── B9: the numbers are tally lines. Follower (left) holds fewer; it catches up once the writing stops ─────────────
part({
  id: 'ringOld', bbox: bb(F1.x0 + 20, 880, F1.x1 - 20, 936, 16), t: IN(Q.ringOld[0], .2), out: [Q.ringOldOff, Q.ringOldOff + .2],
  draw(k) { const pts = Array.from({ length: 41 }, (_, i) => { const a = i / 40 * TAU; return [215 + Math.cos(a) * 112, 910 + Math.sin(a) * 34]; }); thickPoly(k, pts, 7, 'R'); },
});
part({
  id: 'br9', bbox: bb(60, 472, 862, 1020, 16), t: [Q.bracket9[0], Q.bracket9[0] + .05], out: [Q.out9[0] - .3, Q.out9[0]], dyn: [Q.bracket9[0], Q.bracket9[1] + .1],
  draw(k, t) { dashedBracket(k, 64, 476, 858, 1018, 7, 34, 18, clamp((t - Q.bracket9[0]) / (Q.bracket9[1] - Q.bracket9[0]))); },
});

// ───────────── B10: Followers fade (dashed outlines); the write goes to Leader and the read comes back to Leader (red) ─────────────
part({ id: 'f1g', bbox: boxBB(F1), t: IN(Q.ghost10[0], .25), out: Q.out10, draw(k) { dbBox(k, F1.x0, F1.y0, F1.x1, F1.y1, { icon: false, state: 'ghost' }); } });
part({ id: 'f2g', bbox: boxBB(F2), t: IN(Q.ghost10[0], .25), out: Q.out10, draw(k) { dbBox(k, F2.x0, F2.y0, F2.x1, F2.y1, { icon: false, state: 'ghost' }); } });
part({ id: 'wr10', bbox: bb(210, 565, 340, 605, 12), t: IN(Q.wr10[0], .2), out: Q.out10, draw(k) { slimArrow(k, 220, 585, 334, 585, 8); } });
part({ id: 'pen10', bbox: bb(210, 470, 340, 590, 14), t: IN(Q.pen10, .2), out: Q.out10, draw(k) { penIcon(k, 272, 530, .72, -.4); } });
part({
  id: 'rd10', bbox: bb(200, 600, 345, 650, 14), t: IN(Q.rd10[0], .2), out: Q.out10, dyn: [Q.nudge10[0], Q.nudge10[1]],
  draw(k, t) { const pulse = t >= Q.nudge10[0] && Math.floor(t * 8) % 2 === 1; redArrow(k, 336, 628, 226, 628, pulse ? 12 : 8); },
});
part({ id: 'ck10', bbox: bb(110, 690, 190, 760, 10), t: IN(Q.check10[0], .2), out: Q.out10, draw(k) { checkMark(k, 150, 722, 30); } });

// ───────────── B11: every write is queued at Leader: a row of pages grows; the red frame ─────────────
part({ id: 'wr11', bbox: bb(60, 585, 340, 615, 12), t: IN(Q.costPlaque[0] + .1, .2), out: Q.out11, draw(k) { slimArrow(k, 70, 604, 334, 604, 8); } });
part({
  id: 'q11', bbox: bb(60, 520, 330, 600, 12), t: IN(Q.queue11[0] - .1, .15), out: Q.out11, dyn: [Q.queue11[0], Q.queue11[2] + .1],
  draw(k, t) { const n = stepN(t, Q.queue11, 0) * 2; for (let i = 0; i < n; i++) pageLeaf10(k, 304 - i * 42, 556 + [0, 4, -3][i % 3], [-.12, .1, -.05][i % 3], 1.2); },
});
part({
  id: 'frame11', bbox: bb(LEAD.x0 - 30, LEAD.y0 - 22, LEAD.x1 + 30, LEAD.y1 + 32, 16), t: [Q.frame11[0], Q.frame11[0] + .05], out: Q.out11, dyn: [Q.frame11[0], Q.frame11[1] + .1],
  draw(k, t) { dashedBracket(k, LEAD.x0 - 20, LEAD.y0 - 12, LEAD.x1 + 20, LEAD.y1 + 26, 7, 34, 18, clamp((t - Q.frame11[0]) / (Q.frame11[1] - Q.frame11[0]))); },
});

// ───────────── B12: the copy runs by itself (dots on both arrows). Left Follower: an hourglass shrunk to a tick, still one grain. Right Follower: overloaded ─────────────
part({ id: 'f1b', bbox: boxBB(F1), t: IN(Q.differsPlaque[1] + .05, .22), draw(k) { dbBox(k, F1.x0, F1.y0, F1.x1, F1.y1, { icon: false, n: 6 }); } });
part({ id: 'f2b', bbox: boxBB(F2), t: IN(Q.differsPlaque[1] + .15, .22), draw(k) { dbBox(k, F2.x0, F2.y0, F2.x1, F2.y1, { icon: false, n: 3 }); } });
CA.forEach((c, i) => part({ id: 'ca12' + i, bbox: cabb(c), t: IN(Q.differsPlaque[1] + .3, .22), draw(k) { slimArrow(k, c.a[0], c.a[1], c.b[0], c.b[1], 8); } }));
const PHL = t => 1.3 * (t - Q.run12[0]);
const PHR = t => t < Q.heap12[0] ? 1.3 * (t - Q.run12[0]) : 1.3 * (Q.heap12[0] - Q.run12[0]) + .4 * (t - Q.heap12[0]);
part({
  id: 'dots12', bbox: bb(200, 676, 720, 836, 14), t: IN(Q.run12[0], .05), dyn: [Q.run12[0], Q.run12[1] + .3],
  draw(k, t) {
    if (t < Q.run12[0]) return;
    CA.forEach((c, i) => { for (let j = 0; j < 3; j++) { const u = ((i ? PHR(t) : PHL(t)) + j / 3) % 1; k.dot('K', lerp(c.a[0], c.b[0], u), lerp(c.a[1], c.b[1], u), 7); } });
  },
});
part({
  id: 'hgL', bbox: bb(90, 670, 200, 830, 14), t: IN(Q.differsPlaque[1] + .2, .2), dyn: [Q.shrink12[0] - .1, Q.run12[1] + .3],
  draw(k, t) {
    const i = stepN(t, Q.shrink12, 0);
    if (i < 3) hourglass(k, 140, 752, [.95, .82, .72][i], 2);
    else hourglassTick(k, 140, 752, .66, Math.floor(t * 8) % 3);
  },
});
part({
  id: 'pulse12', bbox: bb(90, 700, 200, 800, 14), t: [Q.pulse12[0], Q.pulse12[0] + .05], dyn: [Q.pulse12[0], Q.run12[1] + .3],
  draw(k, t) { const on = Q.pulse12.some(w => t >= w && t < w + .3); if (on) k.shape(ell(140, 752, 54, 54, 18), null, { w: LT + 1 }); },
});
part({
  id: 'heap12', bbox: bb(570, 660, 700, 810, 14), t: IN(Q.heap12[0] - .05, .15), dyn: [Q.heap12[0], Q.heap12[2] + .1],
  draw(k, t) { const n = stepN(t, Q.heap12, 0); pageHeap(k, 626, 804, [0, 44, 66, 110][n] || 44, 62); },
});
part({
  id: 'hgR', bbox: bb(730, 640, 905, 826, 14), t: IN(Q.big12[0] - .05, .2), dyn: [Q.big12[0], Q.big12[2] + .1],
  draw(k, t) { const n = stepN(t, Q.big12, 0); hourglass(k, 815, 735, [.5, .62, .76, .9][n], 2); },
});
part({
  id: 'ring12', bbox: bb(740, 636, 892, 826, 20), t: [Q.ring12[0], Q.ring12[0] + .05], dyn: [Q.ring12[0], Q.ring12[1] + .1],
  draw(k, t) {
    const f = clamp((t - Q.ring12[0]) / (Q.ring12[1] - Q.ring12[0])), n = Math.max(0, Math.round(f * 40));
    if (n < 2) return;
    const pts = Array.from({ length: n + 1 }, (_, i) => { const a = -Math.PI / 2 + i / 40 * TAU; return [815 + Math.cos(a) * 60, 735 + Math.sin(a) * 84]; });
    thickPoly(k, pts, 8, 'R');
  },
});
