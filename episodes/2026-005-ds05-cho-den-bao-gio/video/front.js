// Front sheets (the village prints) of ds05 "Chờ đến bao giờ?". Each scene = { id, bg(k), dyn(k, t, P), cam(t), tags(c, t)? }.
//   bg  : drawn once into raw colour blocks (cached); dyn: drawn every 8 fps step over a copy of bg.   t is already quantised to 1/8 s; P = step % 3.
//   tags: drawn onto the finished sheet every frame (12 fps water drops and ripples, the route chips: plain strokes / text).
// Sheets: A hook · B send the letter · C one khắc · D half a morning · E night (two cells) · F the rule / too early (B6) · L closing · M late afternoon.
import { lerp, clamp, ss, eio } from '/core/lib.js';
import { LW, LT, ell, q } from './kit.js';
import { FR, PAL, fontB } from './print.js';
import { CAST, drawCourier } from './cast.js';
import { Q, TXT, W } from './story.js';
import { topBand, bottomBands, bamboo, letterBox, arrow } from './common.js';
import { reveal } from './props.js';
import { oilLamp } from './props4.js';
import {
  GROUND, STALL, ground5, lane5, stall5, basket5, sack5, waterClock, ARC, arcPt, sunArc, sunDisc, hourMark, dotsArc, bubble5, dots3k, knifeIcon, orderSheet,
  pantingCam, ferryCell, ferryRipples, PIER_Y, moon5, forgeSmall,
} from './props5.js';

const rev = (t, [a, b]) => clamp((t - a) / (b - a));
const bob = (i, P) => [0, -3, -1][(P + i) % 3];
const push = (a, b, s0, s1, fx = 540, fy = 960, fy1 = fy, fx1 = fx) => t => { const u = eio(clamp((t - a) / (b - a))); return { s: lerp(s0, s1, u), fx: lerp(fx, fx1, u), fy: lerp(fy, fy1, u) }; };

const BAHAI = { x: 540, by: GROUND + 4, s: 1.05 };
const CAMS = 1.1;                       // Cam at s 1.1 -> about 326 px tall
const ITEM = { basket: [420, 986], sack: [676, 986], clock: [748, 986] };
const QUEUE = [                         // the queue to the left of the counter, facing right; the last one is the front of the line
  { id: 'danNonLa', x: 130, by: 1232, s: .82 }, { id: 'beHaiBui', x: 206, by: 1238, s: .88 }, { id: 'danNonLa', x: 286, by: 1214, s: .82 },
];

function dayBase(k, seed) {
  topBand(k); bottomBands(k);
  ground5(k, seed);
  bamboo(k, 1012, 1000, 650, -12, 18, 61); bamboo(k, 66, 1000, 690, 16, 18, 62);
  lane5(k);
  stall5(k, STALL.cx, STALL.by, 1, 'back');
}
const baHai = (k, P, { shade = false, dir = 1, still = false } = {}) => {
  k.opt = shade ? { shade: true } : {};
  CAST.baHai.draw(k, BAHAI.x, BAHAI.by + (still ? 0 : [0, -2, 0][P % 3]), BAHAI.s, dir);
  k.opt = {};
};
const counter = (k, { basket = true, sack = true } = {}) => {
  stall5(k, STALL.cx, STALL.by, 1, 'front');
  if (basket) basket5(k, ...ITEM.basket, 1);
  if (sack) sack5(k, ...ITEM.sack, .85);
};
// customers: list of [index into QUEUE, extra] drawn back to front; `x` overrides the home position (walking), `dir` the facing
function customers(k, P, list) {
  list.forEach(([i, o = {}]) => {
    const c = QUEUE[i], x = o.x ?? c.x, dir = o.dir ?? 1, walking = o.walking;
    CAST[c.id].draw(k, x, c.by + (walking ? bob(i, P) : [0, -2, 0][(P + i) % 3] * (i % 2 ? -1 : 1)), c.s, dir);
  });
}
function sky(k, P, u, { mark = null, dashed = null } = {}) {
  sunArc(k);
  if (dashed) dotsArc(k, dashed[0], dashed[1]);
  sunDisc(k, u, P);
  if (mark !== null) hourMark(k, mark);
}
// Cam standing at the lane: pose 'run' | 'hold' | 'stand'
const camAt = (k, x, P, dir, pose, moving) => drawCourier('cam', k, x, GROUND - 6 + (moving ? bob(0, P) : [0, -2, 0][P % 3]), CAMS, dir, pose);
// a letter that flies in an arc from a to b during [t0, t1]
function fly(k, t, [t0, t1], a, b, arc = 60, rot = 1.2, s = 1.3) {
  const u = rev(t, [t0, t1]); if (u <= 0 || u >= 1) return;
  letterBox(k, lerp(a[0], b[0], u), lerp(a[1], b[1], u) - Math.sin(u * Math.PI) * arc, u * rot, s);
}

// ───────────────────────────── A: the hook — she looks out at the empty lane, the queue looks at her (B1) ─────────────────────────────
export const A = {
  id: 'A',
  bg(k) { dayBase(k, 12); },
  dyn(k, t, P) {
    sky(k, P, .18);
    baHai(k, P, { shade: true });
    counter(k);
    customers(k, P, [[0], [1], [2]]);
    // the thought bubble: a letter and "…"; the arrow from the queue to her
    const rb = rev(t, Q.bubbleA);
    reveal(k, [700, 590, 910, 790], rb, () => {
      bubble5(k, 800, 684, 90, 76, [640, 880]);
      letterBox(k, 768, 680, -.12, 1.8);
      dots3k(k, 850, 700, t >= Q.dotsA ? 1 + (Math.floor((t - Q.dotsA) * 2) % 3) : 0, 20, 5);
    });
    reveal(k, [160, 770, 380, 840], rev(t, Q.arrowA), () => arrow(k, 190, 806, 352, 806, 14, 'G'));
  },
  cam: push(0, W(2.56), 1.12, 1.08, 560, 940),
};

// ───────────────────────────── B: she sends a letter to the forge (B2) ─────────────────────────────
export const B = {
  id: 'B',
  bg(k) { dayBase(k, 15); },
  dyn(k, t, P) {
    sky(k, P, .26);
    const turn = t >= Q.replyTurn[0] && t < Q.replyTurn[1] + .6;
    baHai(k, P, { shade: turn });
    counter(k);
    // the front of the queue points at the knife; the others wait
    customers(k, P, [[0], [1], [2]]);
    const ask = rev(t, Q.askHand);
    if (ask > 0 && t < W(7.0)) {
      k.limb([[330, 1020], [356, 990], [350, 950]], [30, 26, 22], 'G'); k.hand(350, 944, 14);
    }
    reveal(k, [120, 700, 300, 830], rev(t, Q.knifeBubble), () => { if (t < W(8.6)) { bubble5(k, 205, 770, 78, 56, [275, 880]); knifeIcon(k, 205, 772, .9); } });
    // Cam comes to the end of the counter, takes the letter, runs off to the forge
    const inn = rev(t, Q.camIn), out = rev(t, Q.camRun);
    if (inn > 0 && out < 1) {
      const moving = inn < 1 || out > 0, x = out > 0 ? lerp(830, 1160, eio(out)) : lerp(1160, 830, eio(inn));
      camAt(k, x, P, out > 0 ? 1 : -1, moving ? 'run' : 'hold', moving);
    }
    fly(k, t, Q.letterPass, [655, 960], [800, 990], 50, 1);
    // she turns to the lane and imagines the reply; then "tell the customer"
    reveal(k, [700, 590, 910, 790], rev(t, Q.replyBubble), () => { if (t < W(11.0)) { bubble5(k, 800, 684, 90, 76, [640, 880]); letterBox(k, 800, 684, .1, 2.0); } });
    reveal(k, [160, 770, 380, 840], rev(t, Q.tellArrow), () => arrow(k, 352, 806, 190, 806, 14, 'G'));
  },
  tags(c, t) { routeStrip(c, t); },
  cam: push(W(2.86), W(10.86), 1.0, 1.03),
};

// route strip y 1240-1325: three chips joined by two drawn arrows (screen text, crisp)
function routeStrip(c, t) {
  const chips = [TXT.route_a, TXT.route_b, TXT.route_c], tin = Q.chip;
  c.save(); c.font = fontB(44, 700);
  const pad = 40, gap = 56, ws = chips.map(s => c.measureText(s).width + pad), total = ws.reduce((a, b) => a + b, 0) + gap * 2;
  let x = 500 - total / 2; const y0 = 1236, h = 74;
  chips.forEach((s, i) => {
    const r = clamp((t - tin[i]) / .3), w = ws[i];
    if (r > 0) {
      c.save(); c.globalAlpha = r;
      c.fillStyle = PAL.slip; c.fillRect(x, y0, w, h); c.strokeStyle = PAL.K; c.lineWidth = 4.5; c.strokeRect(x, y0, w, h); c.lineWidth = 1.6; c.strokeRect(x + 7, y0 + 7, w - 14, h - 14);
      c.fillStyle = PAL.K; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(s, x + w / 2, y0 + h / 2 + 2); c.restore();
    }
    if (i < 2 && t >= tin[i + 1] - .15) {   // the arrow into the next chip
      const ax = x + w + 8, ay = y0 + h / 2, a = clamp((t - (tin[i + 1] - .15)) / .25);
      c.save(); c.globalAlpha = a; c.strokeStyle = PAL.K; c.lineWidth = 6; c.lineCap = 'round'; c.lineJoin = 'round';
      c.beginPath(); c.moveTo(ax, ay); c.lineTo(ax + gap - 16, ay); c.moveTo(ax + gap - 32, ay - 12); c.lineTo(ax + gap - 14, ay); c.lineTo(ax + gap - 32, ay + 12); c.stroke(); c.restore();
    }
    x += w + gap;
  });
  c.restore();
}
// the water clock's drop at 12 fps (plain teal drop on the sheet): lies on the stall counter; stall-local (185, -206)
function clockDrop(c, t, on) {
  if (!on) return;
  const ph = Math.floor(t * 12 + 1e-6) % 4, x = ITEM.clock[0], y = ITEM.clock[1] - 42 + ph * 9;
  c.save(); c.fillStyle = PAL.G; c.beginPath(); c.arc(x, y, 4.6, 0, 7); c.fill(); c.restore();
}

// ───────────────────────────── C: one khắc — the water clock rises by one mark, Cam is back (B3) ─────────────────────────────
export const C = {
  id: 'C',
  bg(k) { dayBase(k, 18); },
  dyn(k, t, P) {
    sky(k, P, .36);
    baHai(k, P);
    counter(k);
    waterClock(k, ...ITEM.clock, 1, { lo: t >= Q.mark1 ? .25 : 0 });
    customers(k, P, [[0], [1], [2]]);
    const inn = rev(t, Q.camBack);
    if (inn > 0) {
      const moving = inn < 1, x = lerp(1160, 830, eio(inn));
      camAt(k, x, P, -1, moving ? 'run' : 'hold', moving);
    }
    if (t >= Q.hand[0]) { const r = rev(t, Q.hand); if (r < 1) fly(k, t, Q.hand, [800, 990], [650, 980], 40, -1); }
  },
  tags(c, t) { clockDrop(c, t, t >= Q.drip); },
  cam: push(W(11.16), W(13.40), 1.0, 1.03),
};

// ───────────────────────────── D: half a morning — the customers leave, she stays; Cam runs in her thought (B4) ─────────────────────────────
const leaveX = (i, t) => {   // i = queue index; the front leaves first
  const a = Q.leave[0] + (2 - i) * .42, u = rev(t, [a, a + .9]);
  return { x: lerp(QUEUE[i].x, -150, eio(u)), u };
};
export const D = {
  id: 'D',
  bg(k) { dayBase(k, 21); },
  dyn(k, t, P) {
    sky(k, P, .5);
    baHai(k, P);
    counter(k);
    waterClock(k, ...ITEM.clock, 1, { lo: .3 + .55 * rev(t, [W(13.9), W(17.8)]) });
    const L = [0, 1, 2].map(i => ({ i, ...leaveX(i, t) }));
    customers(k, P, L.filter(o => o.u < 1).map(o => [o.i, { x: o.x, dir: o.u > 0 ? -1 : 1, walking: o.u > 0 }]));
    const rb = rev(t, Q.bubbleD), ro = rev(t, Q.bubbleOutD);
    if (rb > 0 && ro < 1) reveal(k, [690, 580, 910, 800], rb, () => {
      bubble5(k, 800, 684, 100, 92, [640, 880]);
      drawCourier('cam', k, 800, 764, .5, 1, 'run');
    });
  },
  tags(c, t) { clockDrop(c, t, true); },
  cam: t => { const u = eio(rev(t, Q.tilt)), v = push(W(13.70), W(18.98), 1.0, 1.03)(t); return { s: lerp(v.s, 1.07, u), fx: lerp(540, 600, u), fy: lerp(960, 1010, u) }; },
};

// ───────────────────────────── E: night — two cells, the ferry (drawn) and the stall; the dotted path breaks (B5) ─────────────────────────────
const CELL_A = { x0: 100, y0: 450, x1: 900, y1: 830 };
const framed = (k, c, w = LW) => {
  k.rect(c.x0, c.y0, c.x1, c.y1, 'G', { w });
  k.rect(c.x0 + 10, c.y0 + 10, c.x1 - 10, c.y1 - 10, 'G', { w: LT - .5 });
};
const nightLine = (k, t) => {   // the dotted path from the ferry up to the market; it breaks in the middle
  const lo = rev(t, [Q.dotted[0], (Q.dotted[0] + Q.dotted[1]) / 2]), hi = rev(t, [(Q.dotted[0] + Q.dotted[1]) / 2, Q.dotted[1]]);
  for (let y = 1180; y > 892; y -= 24) if ((1180 - y) / 288 <= lo) k.cutDot('G', 850, y, 5.5);
  for (let y = 808; y > 574; y -= 24) if ((808 - y) / 234 <= hi) k.cutDot('G', 850, y, 5.5);
  if (t >= Q.broken) { k.shape(ell(850, 850, 27, 27, 16), null, { w: LT + 2 }); k.stroke([[836, 836], [864, 864]], LT + 4); k.stroke([[864, 836], [836, 864]], LT + 4); }
};
export const E = {
  id: 'E',
  bg(k) {
    k.rect(FR.x0 + 6, FR.y0 + 6, FR.x1 - 6, FR.y1 - 6, 'G', { line: false });
    topBand(k); bottomBands(k);
    for (let i = 0; i < 18; i++) k.cutDot('G', 90 + ((i * 197) % 880), 290 + ((i * 131) % 150), 2.6 + (i % 3));
    framed(k, CELL_A); framed(k, { x0: 100, y0: 860, x1: 900, y1: 1300 });
  },
  dyn(k, t, P) {
    // lower cell: the ferry landing; Cam sits on the end of the plank pier facing the market (left), in a ring of paper so the red scarf stays the first thing seen
    reveal(k, [96, 856, 904, 1304], rev(t, Q.ferryIn), () => {
      k.shape(ell(300, 1048, 186, 152, 28), null, { line: false });
      ferryCell(k, t, P, { tilt: -14 - (t >= Q.boatTilt[0] ? [0, 2, 4][Math.min(2, Math.floor((t - Q.boatTilt[0]) / .15))] : 0) });
      drawCourier('cam', k, 300, PIER_Y + [0, -2, 0][P % 3], 1.32, -1, 'sit');
    });
    // upper cell: the stall at night
    reveal(k, [96, 446, 904, 834], rev(t, Q.cellIn), () => {
      moon5(k, 800, 530, 32);
      for (let i = 0; i < 8; i++) k.cutDot('G', 640 + ((i * 53) % 230), 470 + ((i * 37) % 90), 2.6);
      const s = .6, cx = 400, by = 800, bx = cx + 15 * s;
      k.shape(ell(cx + 10, 660, 112, 98, 22), null, { line: false });
      stall5(k, cx, by, s, 'back', { roofFill: null });
      k.opt = {}; CAST.baHai.draw(k, bx, by + 4 * s + (t >= Q.ponder[0] ? [0, -2, 0][P % 3] : 0), .92 * s, 1);
      stall5(k, cx, by, s, 'front');
      basket5(k, cx - 85 * s, by - 206 * s, s);
      sack5(k, cx + 105 * s, by - 206 * s, s);
      oilLamp(k, cx + 160 * s, by - 206 * s, .7, P);
      k.stroke([[110, 800], [890, 800]], LT);
      const rp = rev(t, Q.ponder);
      if (rp > 0) { bubble5(k, 640, 640, 64, 50, [490, 690]); dots3k(k, 640, 642, 1 + (Math.floor((t - Q.ponder[0]) * 3) % 3), 17, 4.4); }
    });
    nightLine(k, t);
  },
  tags(c, t) { if (t >= Q.ferryIn[0] + .2) ferryRipples(c, t); },
  cam: push(W(19.28), W(24.56), 1.0, 1.02),
};

// ───────────────────────────── F: the rule, then the rule too early — and the lost letter (B6) ─────────────────────────────
const sunU = t => t < Q.sunUp[1] ? lerp(.14, .5, eio(rev(t, Q.sunUp))) : t < Q.sunPass[0] ? .5 : t < Q.sunB[0] ? lerp(.5, .58, rev(t, [Q.sunPass[0], Q.sunB[0] - .25]))
  : lerp(.2, .3, clamp((t - Q.sunB[0]) / (Q.sunB[1] - Q.sunB[0]))) + (t > Q.sunB[1] ? Math.min(.04, (t - Q.sunB[1]) * .02) : 0);
const tickU = t => t < Q.tickSlide[0] ? .5 : lerp(.5, .3, eio(rev(t, Q.tickSlide)));
export const F = {
  id: 'F',
  bg(k) { dayBase(k, 27); },
  dyn(k, t, P) {
    const B = t >= Q.sunB[0], C6 = t >= Q.crossB[0];
    sky(k, P, sunU(t), { mark: t >= Q.tick1[0] ? tickU(t) : null, dashed: t >= Q.dashed ? [.3, .5] : null });
    const turned = t >= Q.turnBack;
    baHai(k, P, { dir: turned ? -1 : 1, still: turned });
    counter(k, { sack: !(t >= Q.giveRice[0] && t < Q.giveRice[1] + .05) });
    // the order sheet: clean -> red stroke -> folded and gone (6A); a new one -> red stroke (6C)
    if (!B) {
      if (t < Q.foldSheet[1]) orderSheet(k, 566, 944, .64, { cross: rev(t, Q.crossA), folded: t >= Q.foldSheet[0] && t < Q.foldSheet[1] - .05 });
    } else if (t >= Q.custB[0] + .1) {
      orderSheet(k, 566, 944, .64, { cross: rev(t, Q.crossB), tilt: C6 ? .05 : 0 });
    }
    // customers: 6A one comes up, takes the rice; 6B two wait; 6C they stay
    if (!B) {
      const u = rev(t, Q.custA);
      if (t >= Q.custA[0]) customers(k, P, [[2, { x: lerp(-90, QUEUE[2].x, eio(u)), walking: u < 1 }]]);
      fly(k, t, Q.giveRice, [575, 985], [325, 1010], 40, 0, .5);
    } else {
      customers(k, P, [[1], [2]]);
    }
    // 6C: Cam runs in from the right, stops at the lane, holds the letter out, breathes hard
    const inn = rev(t, Q.camIn6);
    if (inn > 0) {
      const moving = inn < 1, x = lerp(1160, 830, eio(inn));
      camAt(k, x, P, -1, moving ? 'run' : 'hold', moving);
      if (!moving && t >= Q.breath) pantingCam(k, x, GROUND - 6, CAMS, -1, P);
    }
  },
  cam: push(W(24.86), W(33.74), 1.0, 1.03),
};

// ───────────────────────────── L: closing — she sells rice, the sun on the red notch, the folded order beside the stall, the seal (B12) ─────────────────────────────
export const L = {
  id: 'L',
  bg(k) { dayBase(k, 29); },
  dyn(k, t, P) {
    sky(k, P, .5, { mark: .5 });
    baHai(k, P);
    counter(k, { sack: !(t >= Q.giveRice12[0] && t < Q.giveRice12[1] + .05) });
    orderSheet(k, 566, 974, .8, { folded: true, cross: 1, tilt: -.05 });
    customers(k, P, [[1], [2]]);
    fly(k, t, Q.giveRice12, [575, 985], [325, 1010], 40, 0, .5);
  },
  cam: () => ({ s: 1, fx: 540, fy: 960 }),
};

// ───────────────────────────── M: late afternoon — past the red notch, the order crossed out, the forge far away with fire (B13) ─────────────────────────────
export const M = {
  id: 'M',
  bg(k) { dayBase(k, 33); },
  dyn(k, t, P) {
    const u = t < Q.sunPast[0] ? .5 : lerp(.5, .76, eio(rev(t, Q.sunPast)));
    sky(k, P, u, { mark: .5 });
    forgeSmall(k, 828, 962, .72, P, { fire: true });
    baHai(k, P, { shade: true });
    counter(k, { basket: true, sack: true });
    orderSheet(k, 490, 962, 1.0, { cross: 1, tilt: .07, flat: true, big: true });
    if (t >= Q.tap[0] && t < Q.tap[1] && Math.floor((t - Q.tap[0]) * 4) % 2 === 0) { k.stroke([[560, 926], [548, 912]], LT + 1); k.stroke([[580, 922], [584, 906]], LT + 1); k.stroke([[600, 926], [614, 914]], LT + 1); }
  },
  cam: push(W(72.80), W(75.84), 1.0, 1.06, 540, 960, 900, 640),
};

export const FRONT = { A, B, C, D, E, F, L, M, adapt: F };
