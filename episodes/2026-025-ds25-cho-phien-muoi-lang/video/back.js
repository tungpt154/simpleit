// The back of the sheet (B7-B12) of ds25 "Chợ phiên mười làng": plain paper, black line and teal, ONE red accent at a time:
//   B7 the red limiter wall · B8 the red X on the request refused by the empty bucket · B9 the red X on the arrow beyond the capacity · B10 the red X at the gate, then the red 429 card ·
//   B11 the red X on the heavy user's bucket · B12 the red ring on the counter that disagrees.
// Parts: { id, bbox, t:[a,b] print-in, out:[a,b] wash-out, dyn:[a,b] (rebuilt every 8 fps inside this window), draw(k, t, P) }.
// Text lives in main.js (backTags): the plaques, labels and chips.   No digits on the diagrams. No units, no product names.
// What is drawn is exactly what the script says: rate limiting = only some requests pass in a stretch of time; token bucket = a request takes one token, tokens are added steadily,
// an empty bucket refuses; burst = as many requests at once as there are tokens in a full bucket; refused -> 429 (+ Retry-After); one bucket per user + a quota for the whole period;
// no bamboo in the machine, only a counter, and several machines must keep their counters equal.
import { clamp } from '/core/lib.js';
import { LW, LT, ell, q } from './kit.js';
import { thickPoly } from './props4.js';
import { dashedInk } from './props9.js';
import { redRing13, bigX13 } from './props13.js';
import { arrow10, hourglass } from './props10.js';
import { serverBox, clientBox, slimArrow } from './props8.js';
import { Q } from './story.js';
import { tube25, tok25, user25, wall25, stopArrow25, machine25, syncLink25 } from './props25.js';

const rev = (t, [a, b]) => clamp((t - a) / (b - a));
const bb = (x0, y0, x1, y1, m = 18) => [Math.floor(x0 - m), Math.floor(y0 - m), Math.ceil(x1 + m), Math.ceil(y1 + m)];
export const PARTS = [];
const part = p => PARTS.push(p);
const IN = (t, d = .25) => [t, t + d];
const OUT = (t, d = .26) => [t, t + d];
const cnt = (t, arr) => arr.filter(w => t >= w).length;
const redX = (k, x, y, r = 30) => { thickPoly(k, [[x - r, y - r], [x + r, y + r]], 10, 'R'); thickPoly(k, [[x + r, y - r], [x - r, y + r]], 10, 'R'); };

export const GB = {
  W7: { cx: 500, y0: 600, y1: 1160, s0: 820, s1: 980 },
  API: { x0: 650, y0: 620, x1: 880, y1: 1140 },
  T8: { cx: 300, by: 1190, s: 1.7 },
  T9: { cx: 200, by: 1190, s: 1.6 }, W9: { cx: 560, y0: 640, y1: 1235, s0: 740, s1: 1165 },
  U11: [{ x: 130, y: 690 }, { x: 130, y: 870 }, { x: 130, y: 1050 }],
};
const A9Y = [1124, 1038, 951, 865, 778];        // aligned with the rows of the full 5-row tube of B9

// ───────────── B7: a request is an arrow; a wall with one slit lets only some through to the API box ─────────────
part({ id: 'api7', bbox: bb(GB.API.x0, GB.API.y0, GB.API.x1, GB.API.y1, 22), t: IN(Q.apiIn[0], .3), out: OUT(Q.out8), draw(k) { serverBox(k, GB.API.x0, GB.API.y0, GB.API.x1, GB.API.y1); } });
const R7Y = [660, 740, 860, 940, 1020, 1100];
R7Y.forEach((y, i) => part({ id: 'req7' + i, bbox: bb(110, y - 30, 440, y + 30, 8), t: IN(Q.reqs7[i], .2), out: OUT(Q.out8), draw(k) { arrow10(k, 120, y, 430, y, 8); } }));
part({ id: 'wall7', bbox: bb(460, GB.W7.y0, 540, GB.W7.y1, 24), t: IN(Q.limIn[0], .3), out: OUT(Q.out8), draw(k) { wall25(k, GB.W7.cx, GB.W7.y0, GB.W7.y1, GB.W7.s0, GB.W7.s1); } });
part({ id: 'wallRed7', bbox: bb(460, GB.W7.y0, 540, GB.W7.y1, 24), t: IN(Q.redLim[0], .3), out: OUT(Q.out8), draw(k) { wall25(k, GB.W7.cx, GB.W7.y0, GB.W7.y1, GB.W7.s0, GB.W7.s1, { red: true }); } });
[860, 940].forEach((y, i) => part({ id: 'pass7' + i, bbox: bb(520, y - 30, 650, y + 30, 8), t: IN(Q.pass7[i], .22), out: OUT(Q.out8), draw(k) { arrow10(k, 515, y, 645, y, 8); } }));
part({ id: 'glass7', bbox: bb(440, 1180, 560, 1290, 10), t: IN(Q.glass7[0], .25), out: OUT(Q.out8), draw(k) { hourglass(k, 500, 1235, .5, 2); } });

// ───────────── B8: token bucket: the bamboo tube is the bucket, the tags are the tokens. Take one, add steadily (the hourglass = regular time), empty -> refused ─────────────
const T8 = GB.T8;
const rows8 = t => t >= Q.empty8[0] ? 0 : 8 - (t >= Q.takeTok[0] + .3 ? 1 : 0) + cnt(t, Q.refill8.map(x => x + .2));
part({
  id: 'bucket8', bbox: bb(T8.cx - 100, 640, T8.cx + 120, 1200, 20), t: IN(Q.bucket8[0], .3), out: OUT(Q.out9), dyn: [Q.takeTok[0], Q.empty8[0] + .1],
  draw(k, t) { tube25(k, T8.cx, T8.by, T8.s, { rows: rows8(t), N: 8 }); },
});
part({ id: 'client8', bbox: bb(640, 880, 840, 1030, 14), t: IN(Q.bucket8[0] + .1, .3), out: OUT(Q.out9), draw(k) { clientBox(k, 660, 900, 150, 110); } });
part({ id: 'takeReq', bbox: bb(420, 930, 660, 990, 10), t: IN(Q.takeReq[0], .22), out: OUT(Q.empty8[0] - .1, .1), draw(k) { arrow10(k, 650, 960, 430, 960, 8); } });
part({
  id: 'takeTok', bbox: bb(340, 740, 640, 1130, 14), t: [Q.takeTok[0], Q.takeTok[0] + .04], out: OUT(Q.takeTok[0] + .45, .1), dyn: [Q.takeTok[0], Q.takeTok[0] + .45],
  draw(k, t) { const u = clamp((t - Q.takeTok[0]) / .4); tok25(k, 380 + 200 * u, 1100 - 200 * u - 40 * Math.sin(u * Math.PI), .9, u * 2); },
});
Q.refill8.forEach((tt, i) => part({
  id: 'refill8' + i, bbox: bb(T8.cx - 90, 580, T8.cx + 110, 740, 10), t: [tt, tt + .04], out: OUT(tt + .3, .1), dyn: [tt, tt + .26],
  draw(k, t) { const u = clamp((t - tt) / .26); tok25(k, T8.cx, 600 + 70 * u * u, .9, .2); arrow10(k, T8.cx + 90, 580, T8.cx + 90, 650, 7); },
}));
part({ id: 'glass8', bbox: bb(620, 640, 760, 800, 10), t: IN(Q.chipRefill[0], .3), out: OUT(Q.out9), draw(k) { hourglass(k, 690, 720, .9, 2); } });
part({ id: 'xReq8', bbox: bb(400, 900, 700, 1020, 24), t: IN(Q.xReq8[0], .25), out: OUT(Q.out9), draw(k) { stopArrow25(k, 650, 960, 460); redX(k, 410, 960, 26); } });

// ───────────── B9: burst: a full tube lets as many requests in at once as it has tokens; the one beyond is stopped ─────────────
const T9 = GB.T9, W9 = GB.W9;
part({ id: 'full9', bbox: bb(T9.cx - 100, 690, T9.cx + 120, 1210, 20), t: IN(Q.full9[0], .3), out: OUT(Q.out10), draw(k) { tube25(k, T9.cx, T9.by, T9.s, { rows: 5, N: 5 }); } });
part({ id: 'wall9', bbox: bb(W9.cx - 40, W9.y0, W9.cx + 40, W9.y1, 24), t: IN(Q.lim9[0], .3), out: OUT(Q.out10), draw(k) { wall25(k, W9.cx, W9.y0, W9.y1, W9.s0, W9.s1); } });
A9Y.forEach((y, i) => part({ id: 'req9' + i, bbox: bb(320, y - 30, 810, y + 30, 8), t: IN(Q.reqs9[i], .2), out: OUT(Q.out10), draw(k) { arrow10(k, 330, y, 800, y, 8); } }));
part({ id: 'eq9', bbox: bb(270, 760, 330, 1140, 10), t: IN(Q.eq9[0], .3), out: OUT(Q.out10), draw(k) { A9Y.forEach(y => k.stroke([[272, y], [322, y]], LT + 2)); k.stroke([[272, A9Y[4]], [272, A9Y[0]]], LT + 2); } });
part({ id: 'sixth9', bbox: bb(320, 640, 700, 740, 24), t: IN(Q.sixth9[0], .25), out: OUT(Q.out10), draw(k) { stopArrow25(k, 330, 690, 515); redX(k, 640, 690, 24); } });

// ───────────── B10: refused -> HTTP 429 ; Too Many Requests ; Retry-After ─────────────
part({ id: 'cli10', bbox: bb(100, 700, 260, 840, 14), t: IN(Q.http10[0] - .1, .25), out: OUT(Q.out11), draw(k) { clientBox(k, 120, 720, 120, 90); } });
part({ id: 'srv10', bbox: bb(690, 620, 880, 880, 22), t: IN(Q.http10[0] - .05, .25), out: OUT(Q.out11), draw(k) { serverBox(k, 700, 630, 870, 860); } });
part({ id: 'wall10', bbox: bb(450, 600, 550, 880, 24), t: IN(Q.http10[0] - .05, .25), out: OUT(Q.out11), draw(k) { wall25(k, 500, 610, 870, 740, 740); } });
part({ id: 'req10', bbox: bb(250, 720, 470, 790, 8), t: IN(Q.http10[0], .22), out: OUT(Q.out11), draw(k) { stopArrow25(k, 260, 750, 440); } });
part({ id: 'xGate10', bbox: bb(450, 700, 560, 800, 24), t: IN(Q.xGate10[0], .25), out: OUT(Q.back10[0], .2), draw(k) { redX(k, 500, 750, 26); } });
part({ id: 'back10', bbox: bb(250, 800, 470, 870, 8), t: IN(Q.back10[0], .22), out: OUT(Q.out11), draw(k) { arrow10(k, 440, 835, 260, 835, 8); } });
part({ id: 'glass10', bbox: bb(700, 1060, 820, 1190, 10), t: IN(Q.glass10[0], .25), out: OUT(Q.out11), draw(k) { hourglass(k, 760, 1125, .6, 2); } });

// ───────────── B11: one bucket per user, a quota for the whole period; the heavy user is stopped at their own bucket ─────────────
const U = GB.U11;
U.forEach((u, i) => {
  part({ id: 'user11' + i, bbox: bb(u.x - 55, u.y - 65, u.x + 55, u.y + 55, 10), t: IN(Q.users11[i], .25), out: OUT(Q.out12), draw(k) { user25(k, u.x, u.y, 44); } });
  part({
    id: 'tube11' + i, bbox: bb(240, u.y - 120, 380, u.y + 125, 14), t: IN(Q.tubes11[i], .25), out: OUT(Q.out12), dyn: i === 0 ? [Q.xHeavy[0], Q.xHeavy[0] + .5] : null,
    draw(k, t) { tube25(k, 310, u.y + 105, .7, { rows: i === 0 && t >= Q.xHeavy[0] ? 0 : 4, N: 6 }); },
  });
  part({ id: 'in11' + i, bbox: bb(190, u.y - 24, 270, u.y + 24, 8), t: IN(Q.tubes11[i] + .1, .2), out: OUT(Q.out12), draw(k) { slimArrow(k, 195, u.y, 262, u.y, 6); } });
});
part({ id: 'api11', bbox: bb(480, 640, 580, 1180, 22), t: IN(Q.users11[0], .3), out: OUT(Q.out12), draw(k) { serverBox(k, 490, 650, 570, 1170); } });
[1, 2].forEach(i => part({ id: 'pass11' + i, bbox: bb(370, U[i].y - 30, 490, U[i].y + 30, 8), t: IN(Q.pass11[0] + (i - 1) * .2, .22), out: OUT(Q.out12), draw(k) { arrow10(k, 375, U[i].y, 485, U[i].y, 8); } }));
Q.heavy11.forEach((tt, i) => part({ id: 'hv' + i, bbox: bb(190, U[0].y - 80, 290, U[0].y + 80, 8), t: IN(tt, .12), out: OUT(Q.xHeavy[0], .2), draw(k) { slimArrow(k, 195, U[0].y - 52 + i * 26, 262, U[0].y - 52 + i * 26, 5); } }));
part({ id: 'xHeavy', bbox: bb(250, U[0].y - 80, 370, U[0].y + 80, 18), t: IN(Q.xHeavy[0], .25), out: OUT(Q.out12), draw(k) { redX(k, 310, U[0].y, 32); } });
// the quota: a meter (ten segments, most of them used, the limit edge in red) and an arrow along the whole period
part({
  id: 'meter11', bbox: bb(610, 640, 890, 800, 16), t: IN(Q.quotaMeter[0], .3), out: OUT(Q.out12), draw(k) {
    k.rect(620, 690, 880, 790, null, { w: LW });
    for (let i = 0; i < 10; i++) k.rect(630 + i * 24, 700, 650 + i * 24, 780, i < 7 ? 'G' : null, { w: LT - .6, sharp: true });
    k.rect(872, 686, 880, 794, 'R', { w: 1, sharp: true });
  },
});
part({ id: 'period11', bbox: bb(610, 850, 890, 950, 16), t: IN(Q.period11[0], .3), out: OUT(Q.out12), draw(k) { arrow10(k, 630, 900, 880, 900, 8); [630, 880].forEach(x => k.stroke([[x, 865], [x, 935]], LT + 2)); } });

// ───────────── B12: there is no bamboo: only a counter in a machine; several machines must agree ─────────────
part({ id: 'tube12', bbox: bb(120, 640, 260, 880, 16), t: IN(Q.tube12[0], .25), out: OUT(Q.flipB[0], .2), dyn: [Q.gone12[0], Q.gone12[0] + .3], draw(k, t) { tube25(k, 190, 860, .7, { rows: 6, N: 8, ghost: t >= Q.gone12[0] }); if (t >= Q.gone12[0]) bigX13(k, 130, 700, 250, 830, 8); } });
part({ id: 'arrA12', bbox: bb(260, 730, 420, 790, 10), t: IN(Q.machine12[0] - .1, .2), out: OUT(Q.flipB[0], .2), draw(k) { arrow10(k, 270, 760, 410, 760, 8); } });
part({ id: 'mac12', bbox: bb(420, 650, 610, 860, 16), t: IN(Q.machine12[0], .3), out: OUT(Q.flipB[0], .2), draw(k) { machine25(k, 430, 660, 600, 850, 0); } });
part({ id: 'cnt12', bbox: bb(430, 710, 600, 850, 8), t: IN(Q.count12[0], .25), out: OUT(Q.flipB[0], .2), draw(k) { machine25(k, 430, 660, 600, 850, 4); } });
part({ id: 'user12', bbox: bb(680, 680, 800, 820, 12), t: IN(Q.user12[0], .25), out: OUT(Q.flipB[0], .2), draw(k) { user25(k, 740, 770, 40); slimArrow(k, 690, 770, 622, 770, 6); } });
const MX = [110, 380, 650], MT = [4, 4, 3];
MX.forEach((x, i) => part({ id: 'macs12' + i, bbox: bb(x, 940, x + 170, 1150, 16), t: IN(Q.macs12[i], .3), out: OUT(Q.flipB[0], .2), draw(k) { machine25(k, x, 950, x + 170, 1140, MT[i]); } }));
[0, 1].forEach(i => part({ id: 'sync12' + i, bbox: bb(MX[i] + 85, 1160, MX[i + 1] + 85, 1230, 14), t: IN(Q.sync12[i], .3), out: OUT(Q.flipB[0], .2), draw(k) { syncLink25(k, MX[i] + 85, 1195, MX[i + 1] + 85, 1195); } }));
part({ id: 'ring12', bbox: bb(650, 960, 830, 1130, 14), t: [Q.ring12[0], Q.ring12[0] + .05], out: OUT(Q.flipB[0], .2), dyn: [Q.ring12[0], Q.ring12[1] + .05], draw(k, t) { redRing13(k, 740, 1060, 94, 62, clamp((t - Q.ring12[0]) / .3), 8); } });
