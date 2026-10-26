// The back of the sheet (B7-B12): a flat diagram in black line and teal with ONE red accent (the box everything passes through).
// Built from independent parts so each element can print in (and wash out) at its own moment. A part = { id, bbox, t:[a,b] print-in, out:[a,b] wash-out, dyn:[a,b] (rebuild every 8 fps inside this window), draw(k, t, P) }.
// No part overlaps another one's ink (carving only works inside a part), so arrows stop at the edge of what they point to.
import { lerp, clamp } from '/core/lib.js';
import { LW, LT, ell, q } from './kit.js';
import { CAST, drawCourier } from './cast.js';
import { Q } from './story.js';
import { arrow, letterBox } from './common.js';

const ROWS = [590, 690, 790, 890, 990];     // the five senders (rows of the diagram)
const PX = 190, BX0 = 410, BX1 = 640, BY0 = 536, BY1 = 1040;
const PERS = [['baHai', .23], ['danNonLa', .24], ['danQuaiThao', .23], ['beHaiBui', .34], ['danNonLa', .24]];
const bb = (x0, y0, x1, y1, m = 18) => [Math.floor(x0 - m), Math.floor(y0 - m), Math.ceil(x1 + m), Math.ceil(y1 + m)];
const arrowsT0 = i => Q.arrowsIn[0] + i * .3;

export const PARTS = [];
const part = p => PARTS.push(p);

// ── B7: the box (the elder, small, inside) ──
part({
  id: 'box', bbox: bb(BX0 - 8, BY0 - 8, BX1 + 8, BY1 + 8), t: Q.serverBox, out: [Q.boxSplit[0], Q.boxSplit[1]], dyn: Q.boxPulse,
  draw(k, t) {
    const { shape, rect } = k, e = (t >= Q.boxPulse[0] && t < Q.boxPulse[1] && Math.floor(t * 8) % 2 === 0) ? 6 : 0;
    rect(BX0 - e, BY0 - e, BX1 + e, BY1 + e, 'R', { w: LW + 1 });
    rect(BX0 + 22, BY0 + 22, BX1 - 22, BY1 - 22, null, { w: LT + 2 });
    CAST.cuBa.draw(k, (BX0 + BX1) / 2, BY1 - 26, .56, 1);
  },
});
// ── B8: five senders and five thick arrows (many in), one thin arrow out ──
PERS.forEach(([kind, s], i) => {
  part({
    id: 'person' + i, bbox: bb(PX - 54, ROWS[i] - 60, PX + 54, ROWS[i] + 54), t: [arrowsT0(i), arrowsT0(i) + .3], out: [Q.clear12[0], Q.clear12[1]], dyn: i === 0 ? [Q.returnArrow, 54.8] : null,
    draw(k, t, P) {
      const sh = i === 0 && t >= Q.returnArrow && t < 54.1 ? [0, -3, 2][P] : 0;
      CAST[kind].draw(k, PX + sh, ROWS[i] + 50, s, 1);
      if (i === 0 && t >= Q.returnArrow && t < 54.1) for (let d = 0; d < 3; d++) if ((P + d) % 3 !== 0 || d === 0) k.dot('K', PX - 14 + d * 14, ROWS[i] - 70, 3.4);   // "..." she waits
    },
  });
  part({
    id: 'arrow' + i, bbox: bb(250, ROWS[i] - 30, BX0, ROWS[i] + 30), t: [arrowsT0(i) + .1, arrowsT0(i) + .4], out: [Q.clear12[0], Q.clear12[1]],
    draw(k) { arrow(k, 252, ROWS[i], BX0 - 4, ROWS[i], 16, 'G'); },
  });
});
part({
  id: 'out', bbox: bb(BX1, 740, 880, 840), t: Q.arrowOut, out: [Q.boxSplit[0], Q.boxSplit[1]],
  draw(k) {
    const { shape, stroke } = k; arrow(k, BX1 + 4, 790, 790, 790, 7, 'G');
    shape(ell(838, 790, 30, 30, 14), null, { w: LT + 2 }); stroke([[824, 790], [834, 802], [854, 778]], LT + 3);   // "done"
  },
});
// ── B9: throughput (ticks around the thin arrow), the queue before the box, the clock ──
part({
  id: 'ticks', bbox: bb(670, 734, 770, 764), t: [Q.doneTicks, Q.doneTicks + .3], out: [Q.boxSplit[0], Q.boxSplit[1]],
  draw(k) { [0, 1, 2].forEach(i => k.stroke([[680 + i * 36, 760], [692 + i * 36, 740]], LT + 2)); },
});
part({
  id: 'queue', bbox: bb(250, 1046, 640, 1092), t: [Q.queueGrow[0] - .3, Q.queueGrow[0]], out: [Q.clockFast[1] + .1, Q.clockFast[1] + .5], dyn: [Q.queueGrow[0] - .3, Q.queueGrow[1] + .2],
  draw(k, t) {
    const n = 2 + Math.round(clamp((t - Q.queueGrow[0]) / (Q.queueGrow[1] - Q.queueGrow[0])) * 5);
    for (let i = 0; i < n; i++) letterBox(k, 610 - i * 56, 1070 + (i % 2) * 2, (i % 3 - 1) * .08, 1.1);
  },
});
part({
  id: 'clock', bbox: bb(70, 446, 180, 556), t: Q.latencyLabel, out: [Q.clockFast[1] + .05, Q.clockFast[1] + .45], dyn: Q.clockFast,
  draw(k, t) {
    const { shape, stroke } = k, cx = 125, cy = 498, a = ((t - Q.clockFast[0]) * 12 | 0) * (Math.PI / 6) * 1.0 - Math.PI / 2;
    shape(ell(cx, cy, 44, 44, 16), null, { w: LW });
    for (let i = 0; i < 12; i++) { const b = i / 12 * Math.PI * 2; stroke([[cx + Math.cos(b) * 35, cy + Math.sin(b) * 35], [cx + Math.cos(b) * 41, cy + Math.sin(b) * 41]], LT - 1); }
    stroke([[cx, cy], [cx + Math.cos(a) * 30, cy + Math.sin(a) * 30]], LT + 2); stroke([[cx, cy], [cx + Math.cos(a / 12) * 18, cy + Math.sin(a / 12) * 18]], LT + 2);
  },
});
// ── B10: the return arrow and the letter that goes there and back ──
part({
  id: 'return', bbox: bb(250, 620, BX0, 660), t: [Q.returnArrow, Q.returnArrow + .3], out: [Q.boxSplit[0], Q.boxSplit[1] + .1],
  draw(k) { arrow(k, BX0 - 4, 640, 254, 640, 7, 'G'); },
});
part({
  id: 'token', bbox: bb(250, 570, BX0 + 120, 660), t: [Q.letterLoop[0], Q.letterLoop[0] + .2], out: [Q.letterLoop[1], Q.letterLoop[1] + .2], dyn: Q.letterLoop,
  draw(k, t) {
    const u = clamp((t - Q.letterLoop[0]) / (Q.letterLoop[1] - Q.letterLoop[0])), eo = v => v;
    let x, y;
    if (u < .38) { x = lerp(262, 440, u / .38); y = 590; }
    else if (u < .62) { x = 480; y = 615; }
    else { x = lerp(440, 262, (u - .62) / .38); y = 640; }
    if (u >= .38 && u < .62) return;   // inside the box: hidden
    letterBox(k, x, y, 0, .8);
  },
});
// ── B11: the box splits into five parallel cells, each with a courier ──
const CELLY = ROWS;
part({
  id: 'cells', bbox: bb(BX0, CELLY[0] - 40, BX1, CELLY[4] + 40), t: Q.boxSplit, out: [Q.clear12[0], Q.clear12[1]],
  draw(k) {
    const { rect } = k;
    CELLY.forEach((y, i) => { rect(BX0, y - 38, BX1, y + 38, null, { w: LW }); drawCourier(['cam', 'quyt', 'dua', 'mit', 'na'][i], k, 470, y + 32, .22, 1, 'stand'); });
  },
});
part({
  id: 'outs', bbox: bb(BX1, CELLY[0] - 24, 900, CELLY[4] + 24), t: Q.cellsRun, out: [Q.clear12[0], Q.clear12[1]],
  draw(k) { CELLY.forEach((y, i) => { arrow(k, BX1 + 4, y, 820, y, 7, 'G'); k.shape(ell(850, y, 16, 16, 10), null, { w: LT + 1 }); k.stroke([[843, y], [849, y + 7], [859, y - 6]], LT + 1); }); },
});
part({
  id: 'cellrun', bbox: bb(BX0, CELLY[0] - 30, 840, CELLY[4] + 30), t: [Q.cellsRun[0], Q.cellsRun[0] + .2], out: [Q.cellsRun[1] + 1.6, Q.cellsRun[1] + 1.9], dyn: [Q.cellsRun[0], Q.cellsRun[1] + 1.8],
  draw(k, t) {
    const u = clamp((t - Q.cellsRun[0]) / 1.8);
    CELLY.forEach((y, i) => { const x = u < .5 ? lerp(272, 410 + 20, u / .5) : lerp(640 + 20, 800, (u - .5) / .5); if (u > .45 && u < .55) return; letterBox(k, x, y - 0, 0, .55); });
  },
});
part({
  id: 'chiefSmall', bbox: bb(690, 940, 880, 1050), t: [Q.boxSplit[1], Q.boxSplit[1] + .3], out: [Q.clear12[0], Q.clear12[1]],
  draw(k) { k.rect(700, 950, 870, 1034, null, { w: LW - 1 }); CAST.cuBa.draw(k, 785, 1030, .19, 1); },
});

// ── B12: the elder (tired) versus the machine; the limit bar; the letters that wait, and those that are dropped ──
const SX0 = 520, SX1 = 740;
part({
  id: 'tired', bbox: bb(90, 500, 290, 1000), t: [Q.clear12[1], Q.clear12[1] + .3], dyn: [Q.clear12[1], 67.2],
  draw(k, t, P) {
    k.opt = { open: P !== 1 };
    CAST.cuBa.draw(k, 190, 990, .7, 1); k.opt = {};
    // sweat drops fall from the temple (3 steps)
    [0, 1].forEach(i => { const y = 700 + ((P + i * 2) % 3) * 16; k.shape([[262, y], [268, y + 10], [262, y + 20], [256, y + 10]], null, { w: LT - .5, sharp: true }); });
  },
});
part({
  id: 'neq', bbox: bb(280, 730, 380, 860), t: [Q.noteNeq, Q.noteNeq + .3],
  draw(k) { const { rect, stroke } = k; rect(292, 780, 368, 796, 'K', { line: false }); rect(292, 812, 368, 828, 'K', { line: false }); stroke([[302, 850], [358, 742]], LW + 1); },
});
part({
  id: 'server', bbox: bb(SX0 - 16, 530, SX1 + 16, 1010), t: [Q.noteNeq, Q.noteNeq + .35],
  draw(k) {
    const { rect, cutDot, dot } = k;
    [0, 1, 2].forEach(i => { const y = 540 + i * 150; rect(SX0, y, SX1, y + 138, 'G', { w: LW }); rect(SX0 + 18, y + 18, SX1 - 18, y + 120, null, { w: LT + 1 }); dot('Y', SX1 - 56, y + 69, 12); dot('Y', SX1 - 92, y + 69, 12); });
    rect(SX0 - 16, 984, SX1 + 16, 1004, 'K', { w: LT });
  },
});
part({
  id: 'limit', bbox: bb(380, 776, 790, 836), t: Q.limitBar,
  draw(k) { const { rect } = k; rect(396, 796, 770, 816, 'R', { w: LT + 2 }); rect(388, 780, 404, 832, 'K', { w: LT, sharp: true }); rect(762, 780, 778, 832, 'K', { w: LT, sharp: true }); },
});
part({
  id: 'pile', bbox: bb(330, 640, 490, 1030), t: [Q.lettersPile[0] - .2, Q.lettersPile[0]], dyn: [Q.lettersPile[0] - .2, 68.0],
  draw(k, t, P) {
    // letters wait in a column beside the machine; up to the bar they stay, the ones above it are crossed out and fall away
    const n = Math.min(9, 1 + Math.floor((t - (Q.lettersPile[0] - .2)) / .2 + .0001));
    for (let i = 0; i < n; i++) {
      const y = 980 - i * 32, over = i >= 6;
      if (over) { const f = t >= Q.lettersDrop ? clamp((t - Q.lettersDrop - (i - 6) * .1) / .6) : 0; if (f >= 1) continue; const yy = y + f * f * 230 - (1 - f) * 0, xx = 410 - f * 90 * (i % 2 ? 1 : -.4); letterBox(k, xx, yy, (i % 2 ? 1 : -1) * (f * 1.6 + .1), .85); if (f < .15) k.stroke([[xx - 22, yy - 16], [xx + 22, yy + 16]], LT + 1.5), k.stroke([[xx + 22, yy - 16], [xx - 22, yy + 16]], LT + 1.5); }
      else letterBox(k, 410 + ((i % 3) - 1) * 4, y, ((i % 3) - 1) * .06, .85);
    }
  },
});
