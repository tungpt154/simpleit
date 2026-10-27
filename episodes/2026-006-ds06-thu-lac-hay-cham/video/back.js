// The back of the sheet (B6-B10) of ds06: plain paper, black line and teal, ONE red accent at a time:
//   B6 the round receipt seal on the way back · B7 the stop bar + flag at the very end · B8 the red fan of the clock, then the two torn ends of the reply
//   B9 the seal, then the frame round the two copies · B10 the second result.
// Parts: { id, bbox, t:[a,b] print-in, out:[a,b] wash-out, dyn:[a,b] (rebuilt every 8 fps inside this window), draw(k, t, P) }. Parts never overlap another part's ink.
// Layout (safe x 100-900): the sender (bà Hai) x100-260 | arrows x276-626 | the receiver (the forge + bác Thiết, small, ink) x640-860.
import { lerp, clamp, ss } from '/core/lib.js';
import { LW, LT, ell, q } from './kit.js';
import { Q } from './story.js';
import { arrow } from './common.js';
import { checkMark, qMark } from './props.js';
import { thickPoly } from './props4.js';
import { baHaiIcon, forgeSmall, clockFace, bubble5, knifeIcon } from './props5.js';
import { thietFigure, stampMark, qBig, machine, resultBox, dashedArrow } from './props6.js';
import { letterBlk } from './props.js';

const rev = (t, [a, b]) => clamp((t - a) / (b - a));
const bb = (x0, y0, x1, y1, m = 18) => [Math.floor(x0 - m), Math.floor(y0 - m), Math.ceil(x1 + m), Math.ceil(y1 + m)];
export const PARTS = [];
const part = p => PARTS.push(p);
const box = (k, x0, y0, x1, y1, w = LW) => k.rect(x0, y0, x1, y1, null, { w });
const OUT6 = Q.out6, OUT7 = Q.out7, OUT8 = Q.out8, OUT9 = Q.out9;
const win = (a, b) => [a, b];
const IN = (w, d = .25) => [w[0], w[0] + d];

const WHO = { x: 178, by: 892, s: .62 };
const who = k => { box(k, 100, 640, 260, 900); baHaiIcon(k, WHO.x, WHO.by, WHO.s, 1, { finger: false }); };
const recv = k => {
  box(k, 640, 640, 860, 900);
  forgeSmall(k, 702, 892, .55, 0, { ink: true, smoke: false });
  thietFigure(k, 806, 892, .4, -1, { mono: true });
};

// ───────────── B6: ack — the letter goes, the receipt (round red seal) comes back ─────────────
part({ id: 'who6', bbox: bb(100, 640, 260, 900), t: Q.whoIn, out: OUT7, draw(k) { who(k); } });
part({ id: 'recv6', bbox: bb(640, 640, 860, 900), t: Q.recvIn, out: OUT7, draw(k) { recv(k); } });
part({ id: 'fwd6', bbox: bb(270, 690, 632, 750), t: Q.arrowFwd, out: OUT7, draw(k) { arrow(k, 276, 720, 626, 720, 16, 'G'); } });
part({ id: 'back6', bbox: bb(270, 808, 632, 872), t: Q.arrowBack, out: OUT6, draw(k) { arrow(k, 626, 840, 276, 840, 16, null); } });
part({ id: 'seal6', bbox: bb(410, 800, 490, 880), t: Q.stampAck, out: OUT6, draw(k) { stampMark(k, 450, 840, 36); } });

// ───────────── B7: retry — a second, dashed arrow follows the first; a counter of three dots; at the end a stop bar and a flag ─────────────
part({ id: 'dash7', bbox: bb(270, 760, 632, 822), t: Q.dashArrow, out: OUT7, draw(k) { dashedArrow(k, 276, 626, 790, 16, 0, 'G'); } });
part({
  id: 'spark7', bbox: bb(420, 670, 480, 770), t: IN([Q.spark[0], 0], .1), out: [Q.spark[1] - .1, Q.spark[1]], dyn: [Q.spark[0], Q.spark[1]],
  draw(k, t, P) { if (P % 2 === 0) k.stroke([[438, 688], [458, 712], [444, 718], [464, 748]], LT + 3, { taper: [.1, .3] }); else k.stroke([[444, 686], [454, 708], [442, 722], [458, 750]], LT + 2, { taper: [.1, .3] }); },
});
part({ id: 'chk7', bbox: bb(676, 592, 724, 640), t: IN(Q.checkRetry, .2), out: OUT7, draw(k) { checkMark(k, 700, 616, 22); } });
part({
  id: 'cnt7', bbox: bb(380, 962, 620, 1022, 12), t: [Q.limitIn, Q.limitIn + .25], out: OUT7, dyn: [Q.limitIn, Q.dots[2] + .1],
  draw(k, t) { for (let i = 0; i < 3; i++) { k.shape(ell(410 + i * 90, 990, 20, 20, 16), null, { w: LT + 2 }); if (t >= Q.dots[i]) k.dot('K', 410 + i * 90, 990, 13); } },
});
part({ id: 'bar7', bbox: bb(556, 666, 576, 846), t: Q.barrier, out: OUT7, draw(k) { thickPoly(k, [[566, 676], [566, 836]], 18, 'R'); } });
part({
  id: 'flag7', bbox: bb(100, 552, 230, 720, 14), t: Q.flag, out: OUT7, dyn: [Q.flag[0], OUT7[0]],
  draw(k, t, P) {
    k.stroke([[120, 712], [120, 566]], LT + 3);
    const w = [0, 6, -5][P % 3];
    k.shape([[124, 566], [206 + w, 586 - w * .4], [124, 616 + w * .3]], 'R', { w: LT + 1, sharp: true });
    k.cut('R', [[150, 582], [150, 593]], 6); k.cutDot('R', 150, 603, 3.4);     // the "!" is cut out of the red
  },
});

// ───────────── B8: timeout is not failure — the clock runs out (red fan), then, in a thought, the request has arrived and only the reply is lost ─────────────
part({ id: 'who8', bbox: bb(100, 640, 260, 900), t: Q.who8, out: OUT8, draw(k) { who(k); } });
part({
  id: 'clk8', bbox: bb(110, 500, 250, 632, 14), t: [Q.clock8[0], Q.clock8[0] + .3], out: OUT8, dyn: [Q.clock8[0], Q.done8[1] + .1],
  draw(k, t) {
    const a = 1.25 * ss(rev(t, Q.fan8)), fan = t < Q.done8[0];      // the fan goes back to ink when the request is done (the red accent moves on)
    clockFace(k, 180, 565, 52, { hand: a, sector: fan && a > .02 ? [0, a] : null, rays: 0 });
  },
});
part({ id: 'q8', bbox: bb(270, 550, 330, 660, 12), t: IN(Q.q8, .3), out: OUT8, draw(k) { qBig(k, 296, 606, 84); } });
part({ id: 'bub8', bbox: bb(250, 540, 892, 1020, 10), t: Q.bubble8, out: OUT8, draw(k) { bubble5(k, 600, 780, 280, 230, [200, 690]); } });
part({
  id: 'req8', bbox: bb(380, 836, 690, 906), t: [Q.req8[0], Q.req8[0] + .1], out: OUT8, dyn: [Q.req8[0], Q.req8[1] + .05],
  draw(k, t) { const x1 = lerp(420, 650, ss(rev(t, Q.req8))); if (x1 > 500) arrow(k, 400, 870, x1, 870, 16, 'G'); else thickPoly(k, [[400, 870], [x1, 870]], 16, 'G'); },
});
part({
  id: 'forge8', bbox: bb(680, 790, 810, 940, 12), t: Q.forge8, out: OUT8, dyn: [Q.forge8[0], Q.done8[1] + .2],
  draw(k, t) { forgeSmall(k, 745, 930, .5, 0, { ink: t < Q.done8[0], smoke: false }); },
});
part({ id: 'chk8', bbox: bb(721, 746, 769, 794), t: IN(Q.done8, .2), out: OUT8, draw(k) { checkMark(k, 745, 770, 20); } });
part({
  id: 'rep8', bbox: bb(530, 770, 700, 830, 14), t: [Q.rep8[0], Q.rep8[0] + .1], out: OUT8, dyn: [Q.rep8[0], OUT8[0]],
  draw(k, t, P) {
    const x1 = lerp(690, 612, ss(rev(t, Q.rep8)));
    thickPoly(k, [[690, 800], [x1, 800]], 16, 'G');
    if (t >= Q.gap8 && P % 2 === 0) { thickPoly(k, [[606, 780], [616, 820]], 9, 'R'); thickPoly(k, [[556, 780], [546, 820]], 9, 'R'); }   // the two torn ends (not a cross)
  },
});
part({
  id: 'ghost8', bbox: bb(410, 770, 560, 830, 12), t: IN(Q.ghost8, .3), out: OUT8,
  draw(k) { for (let x = 548; x > 450; x -= 20) k.dot('K', x, 800, 4.2); k.stroke([[466, 778], [432, 800], [466, 822]], LT + 2); },
});

// ───────────── B9: at-least-once — resend until the seal comes back; the message arrives; it may arrive twice ─────────────
part({ id: 'who9', bbox: bb(100, 640, 260, 900), t: Q.who9, out: OUT9, draw(k) { who(k); } });
part({ id: 'recv9', bbox: bb(640, 640, 860, 900), t: IN(Q.who9, .3), out: OUT9, draw(k) { recv(k); } });
part({ id: 'fwd9', bbox: bb(270, 668, 632, 732), t: Q.arrowFwd9, out: OUT9, draw(k) { arrow(k, 276, 700, 626, 700, 16, 'G'); } });
part({
  id: 'dash9', bbox: bb(270, 736, 632, 798), t: [Q.dash9[0], Q.dash9[0] + .15], out: OUT9, dyn: [Q.dash9[0], Q.stampAck9[1]],
  draw(k, t) { dashedArrow(k, 276, 626, 766, 16, Math.floor((t - Q.dash9[0]) * 8) * 11, 'G'); },     // the dashes march until the seal comes back, then stand still
});
part({ id: 'back9', bbox: bb(270, 798, 632, 862), t: Q.arrowBack9, out: OUT9, draw(k) { arrow(k, 626, 830, 276, 830, 16, null); } });
part({ id: 'seal9', bbox: bb(410, 790, 490, 870), t: Q.stampAck9, out: OUT9, draw(k) { stampMark(k, 450, 830, 36); } });
part({
  id: 'msg9', bbox: bb(280, 676, 640, 724), t: [Q.msgGo[0], Q.msgGo[0] + .1], out: [Q.msgGo[1] - .05, Q.msgGo[1] + .12], dyn: [Q.msgGo[0], Q.msgGo[1]],
  draw(k, t) { letterBlk(k, lerp(310, 600, ss(rev(t, Q.msgGo))), 700, 0, 1.4); },
});
part({ id: 'chk9', bbox: bb(676, 592, 724, 640), t: IN([Q.check9, 0], .2), out: OUT9, draw(k) { checkMark(k, 700, 616, 22); } });
part({ id: 'copy1', bbox: bb(530, 900, 592, 960), t: IN([Q.copy1, 0], .2), out: OUT9, draw(k) { letterBlk(k, 562, 934, 0, 1.4); } });
part({ id: 'copy2', bbox: bb(450, 900, 512, 960), t: IN([Q.copy2, 0], .2), out: OUT9, draw(k) { letterBlk(k, 482, 934, 0, 1.4); } });
part({ id: 'frame9', bbox: bb(424, 888, 616, 980, 8), t: Q.frame9, out: OUT9, draw(k) { k.rect(430, 892, 612, 976, 'R', { w: LT }); k.rect(438, 900, 604, 968, null, { line: false }); } });

// ───────────── B10: the village knows two identical letters at a glance; the machine does not ─────────────
part({
  id: 'thiet10', bbox: bb(100, 560, 330, 900, 14), t: Q.thietIn, out: Q.thietOut, dyn: [Q.thietIn[0], Q.thietOut[1]],
  draw(k, t, P) { box(k, 100, 560, 330, 900); thietFigure(k, 215, 888, .7, 1, { mono: true, frown: t >= Q.frown, P }); },
});
part({ id: 'letters10', bbox: bb(120, 918, 310, 984), t: Q.lettersIn, out: Q.thietOut, draw(k) { letterBlk(k, 160, 950, 0, 1.6); letterBlk(k, 270, 950, 0, 1.6); } });
part({ id: 'eq10', bbox: bb(190, 930, 240, 970, 10), t: IN([Q.eqIn, 0], .2), out: Q.thietOut, draw(k) { k.stroke([[196, 940], [234, 940]], LT + 3); k.stroke([[196, 960], [234, 960]], LT + 3); } });
part({ id: 'machine10', bbox: bb(520, 560, 740, 872, 18), t: Q.machineIn, draw(k) { machine(k, 520, 560, 220, 300); } });
const qx = (t) => {
  const r1 = rev(t, Q.run1), r2 = rev(t, Q.run2);
  return { a: t < Q.run1[0] ? 450 : lerp(450, 508, ss(r1)), aOn: !(r1 >= 1), b: t < Q.run1[1] ? 380 : t < Q.run2[0] ? lerp(380, 450, ss(rev(t, [Q.run1[1], Q.run1[1] + .25]))) : lerp(450, 508, ss(r2)), bOn: !(r2 >= 1) };
};
part({
  id: 'queue10', bbox: bb(340, 670, 520, 730, 12), t: IN(Q.queueIn, .25), out: null, dyn: [Q.queueIn[0], Q.run2[1] + .1],
  draw(k, t) { const s = qx(t); if (s.aOn) letterBlk(k, s.a, 700, 0, 1.6); if (s.bOn) letterBlk(k, s.b, 700, 0, 1.6); },
});
part({ id: 'res1', bbox: bb(760, 650, 860, 730, 14), t: IN([Q.res1, 0], .2), draw(k) { resultBox(k, 760, 650, false); } });
part({ id: 'res2', bbox: bb(760, 770, 860, 850, 14), t: IN([Q.res2, 0], .2), draw(k) { resultBox(k, 760, 770, true); } });
