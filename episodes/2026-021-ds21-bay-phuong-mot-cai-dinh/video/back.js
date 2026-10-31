// The back of the sheet (B7-B12) of ds21 "Bảy phường cho một cái đinh": plain paper, black line and teal, ONE red accent at a time:
//   B7 the red frame of one service · B8 -(the big hourglass is black; the red accent is the ring on nothing)- · B9 the red ring on the shut cell · B10 -
//   B11 the red frame of the merged service (Rèn) · B12 the red ring on the shut cell of the call chain.
// Parts: { id, bbox, t:[a,b] print-in, out:[a,b] wash-out, dyn:[a,b] (rebuilt every 8 fps inside this window), draw(k, t, P) }.
// Text lives in main.js (backTags): the plaques, labels and chips.   No digits on the diagrams except the words of the script. No units, no product names.
// What is drawn is exactly what the script says: a microservice = a small service, running on its own, talking over the network, deployed on its own; a call over the network costs more than a call
// in the same place and a chain A -> B -> C adds up the delay; any call can fail because the other side is not available (one shut cell stalls the chain); every service adds deploy / monitoring / error handling;
// splitting by processing step makes services change together and call each other all the time (they should be one); split by independent business capability instead; the network is much faster than a courier but a request passes through very many calls.
import { clamp, lerp } from '/core/lib.js';
import { LW, LT, ell, q } from './kit.js';
import { thickPoly } from './props4.js';
import { dashedGhostArrow, dashedInk } from './props9.js';
import { redRing13 } from './props13.js';
import { arrow10, hourglass, eyeIcon } from './props10.js';
import { slimArrow } from './props8.js';
import { thinBook } from './props9.js';
import { wavyCable } from './props11.js';
import { Q } from './story.js';
import { cell21, bolt21 } from './props21.js';
import { CAST } from './cast.js';

const rev = (t, [a, b]) => clamp((t - a) / (b - a));
const bb = (x0, y0, x1, y1, m = 18) => [Math.floor(x0 - m), Math.floor(y0 - m), Math.ceil(x1 + m), Math.ceil(y1 + m)];
export const PARTS = [];
const part = p => PARTS.push(p);
const IN = (t, d = .25) => [t, t + d];
const OUT = (t, d = .26) => [t, t + d];

// ───────────── geometry (shared with main.js for the labels) ─────────────
export const GB = {
  SV7: [[320, 700], [680, 700], [320, 990], [680, 990]], SV7W: 200, SV7H: 190,
  CH8: { y: 880, w: 64, h: 60, x: i => 500 + (i - 3) * 118 }, PAIR8: { y: 620, cell: 84 },
  CH9: { y: 860, w: 116, h: 108, x: i => 500 + (i - 2) * 170 },
  SV10: { y: 640, w: 150, h: 140, x: i => 500 + (i - 1.5) * 195 },
  A11: { y: 740, w: 64, h: 60, x: i => 500 + (i - 3) * 118 },
  REN11: { cx: 500, cy: 700, w: 500, h: 150 }, IND11: { y: 960, w: 170, h: 150, xs: [250, 500, 750] },
  R12: { y: 610 }, CH12: { y: 900, w: 64, h: 60, x: i => 500 + (i - 3) * 118, shut: 5 },
};
const G = GB;

// two-way short arrow between x0 and x1 at height y (heads at both ends)
function twoWay(k, x0, x1, y, w = 5) {
  k.stroke([[x0 + 8, y], [x1 - 8, y]], w);
  k.shape([[x0, y], [x0 + 16, y - 9], [x0 + 16, y + 9]], 'K', { w: LT - 1.5, sharp: true });
  k.shape([[x1, y], [x1 - 16, y - 9], [x1 - 16, y + 9]], 'K', { w: LT - 1.5, sharp: true });
}

// ───────────── B7: MICROSERVICES: four small services, each a gate in a frame; one of them red; arrows over the network; one is deployed on its own ─────────────
G.SV7.forEach(([x, y], i) => part({ id: 'svc' + i, bbox: bb(x - 110, y - 100, x + 110, y + 100, 20), t: IN(Q.svc7[i], .28), out: OUT(Q.out8), draw(k) { cell21(k, x, y, G.SV7W, G.SV7H); } }));
part({ id: 'red7', bbox: bb(G.SV7[0][0] - 110, G.SV7[0][1] - 100, G.SV7[0][0] + 110, G.SV7[0][1] + 100, 24), t: IN(Q.red7[0], .3), out: OUT(Q.out8), draw(k) { const [x, y] = G.SV7[0]; cell21(k, x, y, G.SV7W, G.SV7H, { red: true }); } });
const NET7 = [[430, 700, 570, 700], [570, 990, 430, 990], [320, 810, 320, 880], [680, 880, 680, 810]];
NET7.forEach(([a, b, c, d], i) => part({ id: 'net' + i, bbox: bb(Math.min(a, c), Math.min(b, d), Math.max(a, c), Math.max(b, d), 30), t: IN(Q.net7[i], .24), out: OUT(Q.out8), draw(k) { slimArrow(k, a, b, c, d, 8); } }));
part({ id: 'ship7', bbox: bb(280, 440, 360, 590, 20), t: IN(Q.ship7[0], .28), out: OUT(Q.out8), draw(k) { arrow10(k, G.SV7[0][0], 452, G.SV7[0][0], 588, 10); } });

// ───────────── B8: network cost: a call over the network vs a call in the same place; a chain A -> B -> C... with a small hourglass on every arrow adding up to a big one ─────────────
{
  const P8 = G.PAIR8, c = P8.cell, y = P8.y;
  part({ id: 'pairN', bbox: bb(100, y - 100, 450, y + 60, 20), t: IN(Q.pairNet[0], .3), out: OUT(Q.out9), draw(k) { cell21(k, 150, y, c, c - 6); cell21(k, 410, y, c, c - 6); wavyCable(k, 198, y, 362, y, null, 3, 14); } });
  part({ id: 'hgN', bbox: bb(250, y - 150, 320, y - 50, 14), t: IN(Q.pairNet[0] + .25, .24), out: OUT(Q.out9), draw(k) { hourglass(k, 280, y - 90, .3, 2); } });
  part({ id: 'pairL', bbox: bb(540, y - 80, 860, y + 80, 20), t: IN(Q.pairLoc[0], .3), out: OUT(Q.out9), draw(k) {
    const x0 = 548, x1 = 850, y0 = y - 72, y1 = y + 72;
    dashedInk(k, x0, y0, x1, y0, 5, 20, 12); dashedInk(k, x1, y0, x1, y1, 5, 20, 12); dashedInk(k, x1, y1, x0, y1, 5, 20, 12); dashedInk(k, x0, y1, x0, y0, 5, 20, 12);
    cell21(k, 618, y, c, c - 6); cell21(k, 782, y, c, c - 6); slimArrow(k, 668, y, 732, y, 6);
  } });
  const C = G.CH8;
  for (let i = 0; i < 7; i++) part({ id: 'c8_' + i, bbox: bb(C.x(i) - 50, C.y - 50, C.x(i) + 50, C.y + 50, 14), t: IN(Q.cells8[i], .2), out: OUT(Q.out9), draw(k) { cell21(k, C.x(i), C.y, C.w, C.h); } });
  for (let i = 0; i < 6; i++) {
    part({ id: 'a8_' + i, bbox: bb(C.x(i) + 30, C.y - 30, C.x(i + 1) - 30, C.y + 30, 12), t: IN(Q.arrs8[i], .2), out: OUT(Q.out9), draw(k) { slimArrow(k, C.x(i) + 36, C.y, C.x(i + 1) - 36, C.y, 5); } });
    part({ id: 'h8_' + i, bbox: bb(C.x(i) + 30, C.y - 120, C.x(i + 1) - 30, C.y - 50, 12), t: IN(Q.hg8[i], .2), out: OUT(Q.out9), draw(k) { hourglass(k, (C.x(i) + C.x(i + 1)) / 2, C.y - 88, .3, 2); } });
  }
  part({ id: 'dn8', bbox: bb(450, C.y + 70, 550, 1060, 12), t: IN(Q.big8[0] - .1, .2), out: OUT(Q.out9), draw(k) { arrow10(k, 500, C.y + 78, 500, 1048, 9); } });
  part({ id: 'big8', bbox: bb(430, 1020, 570, 1210, 14), t: IN(Q.big8[0], .3), out: OUT(Q.out9), draw(k) { hourglass(k, 500, 1135, .72, 3); } });
}

// ───────────── B9: partial failure: a chain of five; the third is shut (red ring), the arrows after it are cut, the two cells behind it wait ─────────────
{
  const C = G.CH9, y = C.y;
  for (let i = 0; i < 5; i++) part({
    id: 'c9_' + i, bbox: bb(C.x(i) - 70, y - 70, C.x(i) + 70, y + 70, 14), t: IN(Q.cells9[i], .22), out: OUT(Q.out10),
    dyn: i === 2 ? [Q.shut9[0], Q.shut9[0] + .05] : null, draw(k, t) { cell21(k, C.x(i), y, C.w, C.h, { closed: i === 2 && t >= Q.shut9[0] }); },
  });
  for (let i = 0; i < 4; i++) {
    const x0 = C.x(i) + 66, x1 = C.x(i + 1) - 66;
    part({ id: 'a9_' + i, bbox: bb(x0 - 6, y - 30, x1 + 6, y + 30, 12), t: IN(Q.cells9[i] + .1, .2), out: i >= 2 ? OUT(Q.cut9[0], .14) : OUT(Q.out10), draw(k) { slimArrow(k, x0, y, x1, y, 7); } });
    if (i >= 2) part({ id: 'cut9_' + i, bbox: bb(x0 - 6, y - 30, x1 + 6, y + 30, 12), t: IN(Q.cut9[0] + .06, .2), out: OUT(Q.out10), draw(k) { dashedGhostArrow(k, x0, y, x1, y, 6); } });
  }
  part({ id: 'ring9', bbox: bb(C.x(2) - 90, y - 90, C.x(2) + 90, y + 90, 12), t: [Q.ring9[0], Q.ring9[0] + .05], out: OUT(Q.out10), dyn: [Q.ring9[0], Q.ring9[1] + .05], draw(k, t) { redRing13(k, C.x(2), y, 82, 74, clamp((t - Q.ring9[0]) / .3), 8); } });
  [3, 4].forEach((i, j) => part({ id: 'w9_' + i, bbox: bb(C.x(i) - 50, y - 160, C.x(i) + 50, y - 60, 12), t: IN(Q.wait9[j] ?? Q.wait9[0], .2), out: OUT(Q.out10), draw(k) { hourglass(k, C.x(i), y - 112, .42, 2); } }));
}

// ───────────── B10: operational overhead: every service gets more to run: a deploy arrow, an eye (monitoring), a book (errors) ─────────────
{
  const S = G.SV10, y = S.y;
  for (let i = 0; i < 4; i++) {
    part({ id: 'svc10_' + i, bbox: bb(S.x(i) - 90, y - 80, S.x(i) + 90, y + 80, 14), t: IN(Q.svc10[i], .24), out: OUT(Q.out11), draw(k) { cell21(k, S.x(i), y, S.w, S.h); } });
    part({ id: 'dep10_' + i, bbox: bb(S.x(i) - 40, y - 190, S.x(i) + 40, y - 60, 12), t: IN(Q.deploy10[Math.min(i, 2)] + (i === 3 ? .15 : 0), .22), out: OUT(Q.out11), draw(k) { arrow10(k, S.x(i), y - 172, S.x(i), y - 80, 8); } });
    part({ id: 'eye10_' + i, bbox: bb(S.x(i) - 70, y + 90, S.x(i) + 10, y + 190, 12), t: IN(Q.mon10[Math.min(i, 2)] + (i === 3 ? .15 : 0), .22), out: OUT(Q.out11), draw(k) { eyeIcon(k, S.x(i) - 44, y + 140, .6); } });
    part({ id: 'book10_' + i, bbox: bb(S.x(i) + 0, y + 90, S.x(i) + 100, y + 190, 12), t: IN(Q.err10[Math.min(i, 2)] + (i === 3 ? .15 : 0), .22), out: OUT(Q.out11), draw(k) { thinBook(k, S.x(i) + 52, y + 140, .46, 230, 120); } });
  }
}

// ───────────── B11: by processing step = seven cells calling each other all the time (they should be one); by business capability = one Rèn service + three independent ones ─────────────
{
  const A = G.A11, y = A.y;
  for (let i = 0; i < 7; i++) part({ id: 'a11_' + i, bbox: bb(A.x(i) - 50, y - 50, A.x(i) + 50, y + 50, 14), t: IN(Q.cells11[i], .2), out: OUT(Q.outA11[0], .2), draw(k) { cell21(k, A.x(i), y, A.w, A.h); } });
  for (let i = 0; i < 6; i++) part({ id: 'chat11_' + i, bbox: bb(A.x(i) + 30, y - 24, A.x(i + 1) - 30, y + 24, 10), t: IN(Q.chat11[i], .2), out: OUT(Q.outA11[0], .2), draw(k) { twoWay(k, A.x(i) + 34, A.x(i + 1) - 34, y, 5); } });
  const R = G.REN11, mx = i => R.cx + (i - 3) * 62;
  part({ id: 'ren11', bbox: bb(R.cx - R.w / 2, R.cy - R.h / 2, R.cx + R.w / 2, R.cy + R.h / 2, 24), t: IN(Q.merge11[0], .35), out: OUT(Q.out12), draw(k) { cell21(k, R.cx, R.cy, R.w, R.h, { red: true, plain: true }); } });
  part({ id: 'renin11', bbox: bb(R.cx - 220, R.cy - 40, R.cx + 220, R.cy + 40, 14), t: IN(Q.merge11[0] + .1, .3), out: OUT(Q.out12), draw(k) { for (let i = 0; i < 7; i++) cell21(k, mx(i), R.cy + 6, 48, 46); } });
  const I = G.IND11;
  I.xs.forEach((x, i) => part({ id: 'ind11_' + i, bbox: bb(x - 100, I.y - 90, x + 100, I.y + 90, 14), t: IN(Q.indep11[i], .28), out: OUT(Q.out12), draw(k) { cell21(k, x, I.y, I.w, I.h); } }));
}

// ───────────── B12: the network is much faster than a courier (a runner, an arrow, a bolt) - but a request passes through very many calls, and any call can fail ─────────────
{
  const y = G.R12.y;
  part({ id: 'run12', bbox: bb(120, y - 110, 300, y + 90, 14), t: IN(Q.runner12[0], .25), out: OUT(Q.flipB[0], .2), dyn: [Q.runner12[0], Q.flipB[0]], draw(k, t, P) { k.opt = {}; CAST.cam.draw(k, 200, y + 80 + [0, -3, 2][P % 3], .5, 1); } });
  part({ id: 'arr12', bbox: bb(300, y - 30, 420, y + 50, 14), t: IN(Q.runner12[0] + .15, .22), out: OUT(Q.flipB[0], .2), draw(k) { arrow10(k, 310, y + 12, 410, y + 12, 8); } });
  part({ id: 'bolt12', bbox: bb(440, y - 110, 560, y + 110, 14), t: IN(Q.bolt12[0], .25), out: OUT(Q.flipB[0], .2), draw(k) { bolt21(k, 500, y + 10, 2.4); } });
  const C = G.CH12, cy = C.y;
  for (let i = 0; i < 7; i++) part({
    id: 'c12_' + i, bbox: bb(C.x(i) - 50, cy - 50, C.x(i) + 50, cy + 50, 14), t: IN(Q.row12[i], .2), out: OUT(Q.flipB[0], .2),
    dyn: i === C.shut ? [Q.ring12[0], Q.ring12[0] + .05] : null, draw(k, t) { cell21(k, C.x(i), cy, C.w, C.h, { closed: i === C.shut && t >= Q.ring12[0] }); },
  });
  for (let i = 0; i < 6; i++) part({ id: 'b12_' + i, bbox: bb(C.x(i) + 30, cy - 40, C.x(i + 1) - 30, cy + 40, 10), t: IN(Q.bolts12[i], .2), out: OUT(Q.flipB[0], .2), draw(k) { bolt21(k, (C.x(i) + C.x(i + 1)) / 2, cy, .78); } });
  part({ id: 'ring12', bbox: bb(C.x(C.shut) - 80, cy - 80, C.x(C.shut) + 80, cy + 80, 12), t: [Q.ring12[0], Q.ring12[0] + .05], out: OUT(Q.flipB[0], .2), dyn: [Q.ring12[0], Q.ring12[1] + .05], draw(k, t) { redRing13(k, C.x(C.shut), cy, 56, 52, clamp((t - Q.ring12[0]) / .3), 8); } });
}
