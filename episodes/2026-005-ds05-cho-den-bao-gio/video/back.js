// The back of the sheet (B7-B11) of ds05: plain paper, black line and teal, ONE red accent at a time: the hour mark -> the red fan of the clock (B7),
// the resource bar running dry (B8), the fan and the knob (B9), the line and the tail on the chart (B10), the crossed-out order -> the fan -> the forge fire (B11).
// Parts: { id, bbox, t:[a,b] print-in, out:[a,b] wash-out, dyn:[a,b] (rebuilt every 8 fps inside this window), draw(k, t, P) }. Parts never overlap another part's ink.
// Layout (safe x 100-900): the caller (bà Hai) x100-260 | arrow / clock x266-570 | the forge x578-702 | the resource bar x740-800.
import { lerp, clamp, ss } from '/core/lib.js';
import { LW, LT, ell, q } from './kit.js';
import { Q } from './story.js';
import { arrow } from './common.js';
import { checkMark } from './props.js';
import { thickPoly, bambooSign } from './props4.js';
import {
  baHaiIcon, forgeSmall, clockFace, hangArrow, resBar, clampHand, sliderTrack, knob, histCols, HIST, HIST_CUTX, axis5, tickX, orderSheet, knifeIcon, arcPt,
} from './props5.js';

const rev = (t, [a, b]) => clamp((t - a) / (b - a));
const bb = (x0, y0, x1, y1, m = 18) => [Math.floor(x0 - m), Math.floor(y0 - m), Math.ceil(x1 + m), Math.ceil(y1 + m)];
export const PARTS = [];
const part = p => PARTS.push(p);
const box = (k, x0, y0, x1, y1, w = LW) => k.rect(x0, y0, x1, y1, null, { w });
const OUT8 = Q.out8, OUT9 = Q.out9, OUT10 = Q.out10, OUT11 = Q.out11;

// shared geometry of B7-B8 and B11
const AY = 830;                                   // the arrow line
const WHO = { x: 178, by: 892, s: .62 };          // bà Hai, small, in a frame x100-260, y640-900
const FORGE = { x: 640, by: 900, s: .62 };        // the forge, small, line only
const CLK = { x: 420, y: AY, r: 56 };             // the clock on the arrow

const who = (k, dir = 1) => { box(k, 100, 640, 260, 900); baHaiIcon(k, WHO.x, WHO.by, WHO.s, dir); };

// ───────────── B7: the caller, the forge, the sun that becomes a clock, the red fan, the request arrow ─────────────
part({ id: 'who7', bbox: bb(100, 640, 260, 900), t: Q.whoIn, out: OUT8, draw(k) { who(k); } });
part({ id: 'forge7', bbox: bb(570, 700, 710, 900), t: Q.forgeIn, out: OUT8, draw(k) { forgeSmall(k, FORGE.x, FORGE.by, FORGE.s, 0, { ink: true }); } });
part({
  id: 'clk7', bbox: bb(300, 460, 640, 910, 30), t: Q.sunIn, out: Q.noTimeoutOut, dyn: [Q.sunIn[0], Q.fanIn[1] + .1],
  draw(k, t, P) {
    const u = ss(rev(t, Q.sunToClock)), cx = lerp(500, CLK.x, u), cy = lerp(540, CLK.y, u), r = lerp(40, CLK.r, u);
    if (u < .4) {   // the arc of the village, a piece of it, and the red hour mark above the sun
      for (let i = -4; i <= 4; i++) k.dot('K', cx + i * 30, cy - 78 + i * i * 2.6, 3.2);
      thickPoly(k, [[cx, cy - 104], [cx, cy - 70]], 12, 'R');
    }
    const fan = rev(t, Q.fanIn), hand = u > .5 ? Math.min(1.25, .45 * Math.max(0, t - Q.sunToClock[1])) : 0;
    clockFace(k, cx, cy, r, { hand, sector: fan > 0 ? [0, 1.25 * fan] : null, rays: 1 - u, hands: u > .5 });
  },
});
part({ id: 'aL7', bbox: bb(262, AY - 12, 366, AY + 12), t: [Q.arrowReq[0], Q.arrowReq[0] + .25], out: Q.noTimeoutOut, draw(k) { thickPoly(k, [[266, AY], [364, AY]], 16, 'G'); } });
part({ id: 'aR7', bbox: bb(474, AY - 30, 576, AY + 30), t: [Q.arrowReq[1] - .25, Q.arrowReq[1]], out: Q.noTimeoutOut, draw(k) { arrow(k, 478, AY, 572, AY, 16, 'G'); } });

// ───────────── B8: no timeout — the arrow hangs and never arrives; the resource bar, the clamps, more hanging arrows ─────────────
const wob = (P, a = 6) => [0, a, -a][P % 3];
part({
  id: 'hang0', bbox: bb(262, AY - 60, 560, AY + 60), t: Q.hangIn, out: OUT8, dyn: [Q.hangIn[0], OUT8[0]],
  draw(k, t, P) { hangArrow(k, 266, AY, 520, wob(P, 7)); },
});
const HY = [700, 745, 790, 872], HX = [470, 500, 480, 455];
HY.forEach((y, i) => part({
  id: 'hang' + (i + 1), bbox: bb(262, y - 40, 560, y + 40), t: [Q.hang[i], Q.hang[i] + .2], out: OUT8, dyn: [Q.hang[i], OUT8[0]],
  draw(k, t, P) { hangArrow(k, 266, y, HX[i], wob(P + i, 6), 12); },
}));
const barLevel = t => t < Q.drain[0] ? 1 : t < Q.drain[1] ? .72 : t < Q.drain[2] ? .45 : .18;
part({
  id: 'bar', bbox: bb(740, 640, 800, 900, 24), t: Q.barIn, out: OUT8, dyn: [Q.barIn[0], OUT8[0]],
  draw(k, t) { resBar(k, 740, 640, 800, 900, barLevel(t), t >= Q.drain[0]); },
});
part({
  id: 'clamps', bbox: bb(640, 640, 900, 740, 20), t: [Q.clamp[0], Q.clamp[0] + .25], out: OUT8, dyn: [Q.clamp[0], OUT8[0]],
  draw(k, t, P) { const sq = Math.floor((t - Q.clamp[0]) * 4) % 2 === 0 ? 0 : 6; clampHand(k, 702 + sq, 690, 1); clampHand(k, 838 - sq, 690, -1); },
});

// ───────────── B9: choosing the value — the slider with its red knob, the fan breathes with it, the arrow, the cross, the loop, the pile ─────────────
const TK = { x0: 140, x1: 860, y: 860 };
const knobX = t => {
  if (t < Q.knobShake[0]) return 500;
  if (t < Q.knobRight[0]) return 500 + [0, 8, -8, 6][Math.floor((t - Q.knobShake[0]) * 8) % 4];
  if (t < Q.knobRight[1]) return lerp(500, 780, ss(rev(t, Q.knobRight)));
  if (t < Q.knobLeft[0]) return 780;
  if (t < Q.knobLeft[1]) return lerp(780, 220, ss(rev(t, Q.knobLeft)));
  return 220;
};
const fanAng = x => lerp(.45, 5.3, clamp((x - 220) / 560));
part({ id: 'b9_who', bbox: bb(100, 540, 230, 700), t: Q.sliderIn, out: OUT9, draw(k) { baHaiIcon(k, 150, 700, .36, 1); } });
part({ id: 'b9_forge', bbox: bb(790, 600, 870, 700), t: Q.sliderIn, out: OUT9, draw(k) { forgeSmall(k, 830, 700, .36, 0, { ink: true }); } });
part({
  id: 'b9_clock', bbox: bb(400, 540, 560, 700, 24), t: Q.sliderIn, out: OUT9, dyn: [Q.sliderIn[0], OUT9[0]],
  draw(k, t) { const a = fanAng(knobX(t)); clockFace(k, 480, 620, 74, { hand: a, sector: [0, a] }); },
});
part({
  id: 'b9_slider', bbox: bb(TK.x0 - 20, TK.y - 40, TK.x1 + 20, TK.y + 40, 24), t: Q.sliderIn, out: OUT9, dyn: [Q.sliderIn[0], OUT9[0]],
  draw(k, t) { sliderTrack(k, TK.x0, TK.x1, TK.y); knob(k, knobX(t), TK.y); },
});
part({ id: 'b9_aL', bbox: bb(186, 628, 400, 652), t: [Q.sliderIn[0] + .2, Q.sliderIn[1] + .1], out: OUT9, draw(k) { thickPoly(k, [[190, 640], [398, 640]], 14, 'G'); } });
part({ id: 'b9_aR', bbox: bb(556, 600, 790, 680), t: [Q.sliderIn[0] + .3, Q.sliderIn[1] + .2], out: Q.farewell, draw(k) { arrow(k, 558, 640, 786, 640, 14, 'G'); } });
part({ id: 'b9_aR2', bbox: bb(556, 600, 790, 680), t: [Q.knobLeft[0], Q.knobLeft[1]], out: OUT9, draw(k) { arrow(k, 558, 640, 786, 640, 14, 'G'); } });
part({ id: 'b9_x', bbox: bb(630, 600, 700, 680), t: Q.blockX, out: OUT9, draw(k) { tickX(k, 665, 640, 26); } });
part({
  id: 'b9_loop', bbox: bb(170, 660, 680, 800), t: Q.loopBack, out: OUT9,
  draw(k) { k.stroke(q([650, 690], [430, 800], [208, 722], 14), LT + 3); k.stroke([[236, 700], [206, 722], [238, 742]], LT + 3); },
});
[0, 1, 2].forEach(i => part({
  id: 'b9_pile' + i, bbox: bb(660, 520 + i * 70 - 30, 794, 520 + i * 70 + 30), t: [Q.pile[i], Q.pile[i] + .2], out: OUT9,
  draw(k) { arrow(k, 690, 560 + i * 62, 788, 560 + i * 62, 12, 'G'); },
}));

// ───────────── B10: the histogram (illustration only), the axis, the red line, the tail ─────────────
part({ id: 'ch_axis', bbox: bb(100, HIST.base + 8, 890, HIST.base + 36), t: [Q.chartIn[0], Q.chartIn[1]], out: OUT10, draw(k) { axis5(k, 110, 880, HIST.base + 16); } });
part({
  id: 'ch_cols', bbox: bb(HIST.x0, 400, HIST.x0 + 16 * HIST.step, HIST.base), t: [Q.cols[0], Q.cols[0] + .2], out: OUT10, dyn: [Q.cols[0], Q.tailFill[1]],
  draw(k, t) { const n = HIST.h.length; histCols(k, t < Q.tailFill[0] ? n * rev(t, Q.cols) : n + 1); },
});
part({ id: 'ch_line', bbox: bb(HIST_CUTX - 10, 450, HIST_CUTX + 10, HIST.base), t: Q.redLine, out: OUT10, draw(k) { thickPoly(k, [[HIST_CUTX, 470], [HIST_CUTX, HIST.base + 4]], 11, 'R'); } });

// ───────────── B11: the village (the order is crossed out = over), the machine (time is up = stop waiting, the request goes on), the forge (working / done) ─────────────
const F2 = { x: 810, by: 900, s: .8 };
const F1 = { x: 640, by: 900, s: .8 };
part({
  id: 'who11', bbox: bb(100, 640, 260, 900), t: [Q.villageIn[0], Q.villageIn[0] + .3], out: OUT11, dyn: [Q.turnAway - .1, OUT11[0]],
  draw(k, t) { box(k, 100, 640, 260, 900); baHaiIcon(k, WHO.x, WHO.by, WHO.s, t >= Q.turnAway ? -1 : 1, { finger: true }); },
});
part({
  id: 'forge11', bbox: bb(540, 680, 740, 910, 24), t: [Q.villageIn[0] + .15, Q.villageIn[0] + .45], out: OUT11, dyn: [Q.fireOn - .06, OUT11[0]],
  draw(k, t, P) { forgeSmall(k, F1.x, F1.by, F1.s, P, { ink: true, fire: t >= Q.fireOn }); },
});
part({ id: 'a11_0', bbox: bb(262, AY - 30, 552, AY + 30), t: [Q.villageIn[0] + .3, Q.villageIn[0] + .6], out: Q.arrowFade, draw(k) { arrow(k, 266, AY, 536, AY, 16, 'G'); } });
part({ id: 'sheet11', bbox: bb(140, 950, 300, 1070), t: [Q.villageIn[0] + .5, Q.villageIn[0] + .8], out: OUT11, draw(k) { orderSheet(k, 220, 1010, .9); } });
part({
  id: 'cross11', bbox: bb(140, 950, 300, 1070), t: Q.crossRed, out: Q.redOut, dyn: [Q.crossRed[0], Q.crossRed[1]],
  draw(k, t) { orderSheet(k, 220, 1010, .9, { cross: rev(t, Q.crossRed) }); },
});
part({
  id: 'clk11', bbox: bb(280, 520, 440, 680, 24), t: Q.clockIn, out: OUT11, dyn: [Q.clockIn[0], Q.sectorOut[1]],
  draw(k, t) {
    const a = 1.9, h = lerp(0, a, ss(rev(t, Q.handSweep)));
    clockFace(k, 360, 600, 60, { hand: h, sector: t < Q.sectorOut[0] ? [0, a] : null });
  },
});
part({
  id: 'a11_1', bbox: bb(262, AY - 30, 552, AY + 30), t: [Q.arrowGo[0], Q.arrowGo[0] + .1], out: OUT11, dyn: [Q.arrowGo[0], Q.arrowGo[1] + .05],
  draw(k, t) { const u = rev(t, Q.arrowGo), x1 = lerp(300, 536, u); if (u < 1) thickPoly(k, [[266, AY], [x1, AY]], 16, 'G'); else arrow(k, 266, AY, 536, AY, 16, 'G'); if (u > 0 && u < 1) arrow(k, x1 - 60, AY, x1, AY, 16, 'G'); },
});
part({
  id: 'forge2', bbox: bb(730, 640, 890, 910, 24), t: [Q.forge2[0], Q.forge2[0] + .3], out: OUT11,
  draw(k) { forgeSmall(k, F2.x, F2.by, F2.s, 0, { ink: true, fire: false }); knifeIcon(k, 810, 868, .8); checkMark(k, 810, 640, 24); },
});
