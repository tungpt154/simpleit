// Front sheets (the village prints) of ds06 "Thư lạc hay chỉ đến chậm?". Each scene = { id, bg(k), dyn(k, t, P), cam(t), tags(c, t)? }.
//   bg  : drawn once into raw colour blocks (cached); dyn: drawn every 8 fps step over a copy of bg.   t is already quantised to 1/8 s; P = step % 3.
//   tags: drawn onto the finished sheet every frame (12 fps river ripples).
// Sheets: A hook · B the village / the forge far away · C three pictures · D the market in silence · G the forge yard (5A, 5C) · E the market "another day" (5B) · L closing · M teaser.
import { lerp, clamp, ss, eio } from '/core/lib.js';
import { LW, LT, ell, q } from './kit.js';
import { FR, PAL } from './print.js';
import { CAST, drawCourier } from './cast.js';
import { Q } from './story.js';
import { topBand, bottomBands, bamboo, letterBox } from './common.js';
import { reveal, checkMark, qMark, anvil, sparks } from './props.js';
import {
  GROUND, STALL, ground5, lane5, stall5, basket5, sack5, sunArc, sunDisc, hourMark, bubble5, dots3k, knifeIcon, orderSheet, forgeSmall,
} from './props5.js';
import { thietFigure, thietHand, loc, qBig, stampMark, stampFlat, dottedRect, flatLetter, wallPanel, YARD, knifeRack, knife, coolWisp, riverCell, riverRipples } from './props6.js';

const rev = (t, [a, b]) => clamp((t - a) / (b - a));
const push = (a, b, s0, s1, fx = 540, fy = 960, fy1 = fy, fx1 = fx) => t => { const u = eio(clamp((t - a) / (b - a))); return { s: lerp(s0, s1, u), fx: lerp(fx, fx1, u), fy: lerp(fy, fy1, u) }; };

const BAHAI = { x: 540, by: GROUND + 4, s: 1.05 };
const ITEM = { basket: [420, 986], sack: [676, 986] };
const NAS = 1.2;                         // Na at s 1.2 -> about 340 px tall (>= 300 as the storyboard asks)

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
function sky(k, P, u, { mark = null } = {}) { sunArc(k); sunDisc(k, u, P); if (mark !== null) hourMark(k, mark); }
// a small object that flies in an arc from a to b during [t0, t1] (fn draws it at x, y)
function fly(k, t, [t0, t1], a, b, fn, arc = 60) {
  const u = rev(t, [t0, t1]); if (u <= 0 || u >= 1) return;
  fn(lerp(a[0], b[0], u), lerp(a[1], b[1], u) - Math.sin(u * Math.PI) * arc, u);
}
const dot3 = (k, x, y, t0, t, P) => { if (t >= t0) dots3k(k, x, y, 1 + (Math.floor((t - t0) * 3) % 3), 20, 5); };

// ───────────────────────────── A: the hook — the sun stands on the red notch, she shades her eyes and looks down the lane (B1) ─────────────────────────────
export const A = {
  id: 'A',
  bg(k) { dayBase(k, 12); },
  dyn(k, t, P) {
    sky(k, P, t >= Q.sunStepA[0] + .1 ? .54 : .5, { mark: .5 });
    baHai(k, P, { shade: true });
    counter(k);
    orderSheet(k, 600, 937, .9);                                  // the order (tờ đơn) on the counter
    reveal(k, [700, 590, 910, 790], rev(t, Q.bubbleA), () => {   // her thought: the letter … then the letter drifting on water, a small "?"
      bubble5(k, 800, 684, 90, 76, [640, 880]);
      const d = rev(t, Q.driftA), lx = lerp(770, 812, d), ly = lerp(672, 700, d);
      letterBox(k, lx, ly, -.12 + d * .5, 1.8);
      if (d > 0) for (let i = 0; i < 3; i++) k.stroke(q([lx - 38 + i * 12, ly + 34 + i * 9], [lx - 22 + i * 12, ly + 26 + i * 9 - [0, 3, -3][(P + i) % 3]], [lx - 2 + i * 12, ly + 34 + i * 9], 5), LT, { taper: [.2, .2] });
      else dot3(k, 852, 702, Q.dotsA, t, P);
      if (t >= Q.qA) qMark(k, 858, 664, 1.05);
    });
  },
  cam: push(0, 2.8, 1.12, 1.08, 560, 940),
};

// ───────────────────────────── B: the village; she has an agreed hour; the forge far away (B2) ─────────────────────────────
export const B = {
  id: 'B',
  bg(k) { dayBase(k, 15); },
  dyn(k, t, P) {
    const u = t < Q.sunPass[0] ? .5 : lerp(.5, .6, eio(rev(t, Q.sunPass)));
    sky(k, P, u, { mark: .5 });
    baHai(k, P, { shade: t >= Q.lookLane[0] });
    counter(k, { sack: !(t >= Q.giveRice[0] && t < Q.giveRice[1] + .05) });
    // one customer comes up, takes rice, leaves (she gives up waiting and gets on with her day)
    const inn = rev(t, Q.custIn), out = rev(t, Q.custOut);
    if (inn > 0 && out < 1) {
      const x = out > 0 ? lerp(270, -150, eio(out)) : lerp(-90, 270, eio(inn)), moving = inn < 1 || out > 0;
      CAST.danNonLa.draw(k, x, 1232 + (moving ? [0, -3, -1][P % 3] : [0, -2, 0][P % 3]), .82, out > 0 ? -1 : 1);
    }
    fly(k, t, Q.giveRice, [575, 985], [325, 1010], (x, y) => sack5(k, x, y + 24, .3), 40);
    reveal(k, [700, 590, 930, 840], rev(t, Q.qBig), () => { bubble5(k, 815, 702, 98, 106, [640, 880]); qBig(k, 815, 706, 124); });   // the big question mark, in her thought
    reveal(k, [770, 830, 910, 980], rev(t, Q.forgeFar), () => forgeSmall(k, 842, 962, .45, P, { fire: true }));
  },
  cam: push(3.1, 10.22, 1.0, 1.03),
};

// ───────────────────────────── C: three things that may have happened — three pictures of equal weight (B3) ─────────────────────────────
export const CELLS = [{ x0: 100, y0: 450, x1: 900, y1: 710 }, { x0: 100, y0: 730, x1: 900, y1: 990 }, { x0: 100, y0: 1010, x1: 900, y1: 1270 }];
const frameCell = (k, c, n) => {
  k.rect(c.x0, c.y0, c.x1, c.y1, null, { w: LW });
  k.rect(c.x0 + 10, c.y0 + 10, c.x1 - 10, c.y1 - 10, null, { w: LT - .5 });
  for (let i = 0; i < n; i++) k.dot('K', c.x0 + 38 + i * 22, c.y0 + 34, 7);   // the carved dots 1 / 2 / 3 (no digits)
};
export const C = {
  id: 'C',
  bg(k) { topBand(k); bottomBands(k); },
  dyn(k, t, P) {
    const [c1, c2, c3] = CELLS;
    // 1 — the letter is lost on the way: it falls from the bridge into the river
    reveal(k, [c1.x0 - 4, c1.y0 - 4, c1.x1 + 4, c1.y1 + 4], rev(t, Q.cell1), () => { frameCell(k, c1, 1); riverCell(k, c1, t, P, { fall: rev(t, Q.letterFall) }); });
    // 2 — the forge is done, the answer is still on the ferry landing
    reveal(k, [c2.x0 - 4, c2.y0 - 4, c2.x1 + 4, c2.y1 + 4], rev(t, Q.cell2), () => {
      frameCell(k, c2, 2);
      forgeSmall(k, 235, 974, .6, P, { fire: false, smoke: false });
      anvil(k, 400, 974, .7); knifeIcon(k, 400, 912, .8);
      if (t >= Q.tickDone) checkMark(k, 400, 832, 20);
      if (t >= Q.naIn[0]) {
        reveal(k, [600, 740, 900, 990], rev(t, Q.naIn), () => {
          k.shape(ell(770, 872, 112, 96, 26), 'G', { line: false });
          k.rect(640, 970, 892, 988, null, { w: LT + 2 });
          drawCourier('na', k, 772, 968 + [0, -2, 0][P % 3], 1.0, -1, 'sit');
          letterBox(k, 706, 930, -.2, 1.3);
        });
      }
      const n = Math.floor(rev(t, Q.pathDots) * 14);
      for (let i = 0; i < n; i++) if ((i + P) % 2 === 0 || n > 13) k.cutDot('K', 330 + i * 22, 940, 4.2) || k.dot('K', 330 + i * 22, 940, 4.2);
    });
    // 3 — he is still hammering, the letter lies on the anvil
    reveal(k, [c3.x0 - 4, c3.y0 - 4, c3.x1 + 4, c3.y1 + 4], rev(t, Q.cell3), () => {
      frameCell(k, c3, 3);
      forgeSmall(k, 215, 1256, .6, P, { fire: true });
      const hit = (t >= Q.hit[0] && t < Q.hit[0] + .2) || (t >= Q.hit[1] && t < Q.hit[1] + .2);
      thietFigure(k, 540, 1256, .5, 1, { front: hit ? 'down' : 'up', P });
      anvil(k, 664, 1256, .8);
      flatLetter(k, 640, 1204, .42);
      if (hit) sparks(k, 696, 1196, P, 5);
    });
  },
  tags(c, t) { if (t > Q.cell1[0] + .3 && t < Q.washC[0] + .4) riverRipples(c, t, CELLS[0], t >= Q.letterFall[1] ? { st: Math.floor(Q.letterFall[1] * 12), x: 100 + 440, y: 450 + 260 - 46 } : null); },
  cam: push(10.52, 17.06, 1.0, 1.02),
};

// ───────────────────────────── D: from the market stall nothing can be told apart — three dotted pictures in the fog, an empty lane (B4) ─────────────────────────────
export const D = {
  id: 'D',
  bg(k) { dayBase(k, 21); },
  dyn(k, t, P) {
    sky(k, P, .58, { mark: .5 });
    baHai(k, P, { still: true, shade: false });
    counter(k);
    // fog drifting over the lane
    for (let i = 0; i < 3; i++) { const sh = [0, 7, 14][(P + i) % 3]; k.stroke(q([780 + sh, 1010 + i * 52], [880 + sh, 990 + i * 52], [1000 + sh, 1018 + i * 52], 8), LT, { taper: [.3, .3] }); }
    const r = rev(t, Q.cellsD);
    reveal(k, [630, 740, 900, 900], r, () => {
      [0, 1, 2].forEach(i => { const x0 = 636 + i * 88; dottedRect(k, x0, 770, x0 + 70, 880, 15, 2.8, 0); qMark(k, x0 + 35, 826, .85); });
    });
  },
  cam: push(17.06, 20.34, 1.0, 1.03),
};

// ───────────────────────────── G: the forge yard — the receipt rule runs smoothly (5A) and the price of it (5C) ─────────────────────────────
function yardBase(k, seed, wall) {
  topBand(k); bottomBands(k);
  ground5(k, seed);
  bamboo(k, 1012, 1000, 650, -12, 18, 63); bamboo(k, 66, 1000, 690, 16, 18, 64);
  if (wall) wallPanel(k, 365, 830, 505, 1190);
}
const NA_BY = GROUND - 6;
const TH = { cx: 640, by: 1190, s: 1.0 };
const SLIP = [548, 1046];            // the receipt slip on the left half of the anvil
const naAt = (k, x, P, dir, pose, moving) => drawCourier('na', k, x, NA_BY + (moving ? [0, -3, -1][P % 3] : [0, -2, 0][P % 3]), NAS, dir, pose);
const yardForge = (k, P) => forgeSmall(k, YARD.forge.cx, YARD.forge.by, YARD.forge.s, P, { fire: true });
const anvilY = k => anvil(k, YARD.anvil.cx, YARD.anvil.by, YARD.anvil.s);
export const G = {
  id: 'G',
  bg(k) { yardBase(k, 41, true); },
  dyn(k, t, P) {
    yardForge(k, P);
    if (t < Q.slide5ab[1]) {
      // ——— 5A: the receipt rule ———
      // Na runs in from the left, holds the letter out, takes the stamped slip back and runs off to the left
      const inn = rev(t, Q.naRun5), leave = rev(t, Q.naLeave);
      if (leave < 1) {
        const moving = inn < 1 || leave > 0, x = leave > 0 ? lerp(395, -120, eio(leave)) : lerp(-120, 395, eio(inn));
        const pose = leave > 0 ? 'run' : inn < 1 ? 'run' : 'hold';
        naAt(k, x, P, leave > 0 ? -1 : 1, pose, moving);
        if (leave === 0 && inn >= 1 && t < Q.naHand[1] - .01 && t < Q.naHand[0]) letterBox(k, 395 + 20 * NAS * .78 + 6, NA_BY - 176 * NAS * .78 - 4, -.1, 1.3);
        if (leave === 0 && t >= Q.naTake[0] && t < Q.naTake[1] + .2) { /* the slip is in her hand just after she takes it */ }
      }
      const press = t < Q.stampDown[0] ? 0 : t < Q.stampDown[1] ? rev(t, Q.stampDown) : t < Q.stampMark[1] + .1 ? 1 : 1 - rev(t, [Q.stampMark[1] + .1, Q.stampMark[1] + .3]);
      const front = t < Q.naHand[0] ? 'rest' : t < Q.naHand[1] ? 'reach' : t < Q.slipIn ? 'reach' : t < Q.naTake[0] ? 'stamp' : 'reach';
      thietFigure(k, TH.cx, TH.by, TH.s, -1, { front, press, P });
      anvilY(k);
      // the letter goes from Na's hand to bác Thiết's hand; then it lies away and the slip is on the anvil
      fly(k, t, Q.naHand, [425, 1020], loc(TH.cx, TH.by, TH.s, -1, thietHand('reach')), (x, y) => letterBox(k, x, y - 14, -.1, 1.3), 30);
      if (t >= Q.naHand[1] && t < Q.slipIn) { const [hx, hy] = loc(TH.cx, TH.by, TH.s, -1, thietHand('reach')); letterBox(k, hx - 10, hy - 18, -.1, 1.3); }
      if (t >= Q.slipIn && t < Q.naTake[0]) {
        k.shape([[SLIP[0] - 46, SLIP[1] + 4], [SLIP[0] + 46, SLIP[1] + 4], [SLIP[0] + 56, SLIP[1] - 12], [SLIP[0] - 36, SLIP[1] - 12]], null, { w: LT + 1, sharp: true });
        if (t >= Q.stampMark[0]) { const s = rev(t, Q.stampMark); stampFlat(k, SLIP[0] + 4, SLIP[1] - 4, lerp(40, 28, ss(s)), lerp(14, 10, ss(s))); }
      }
      if (t >= Q.naTake[0] && t < Q.naLeave[1]) {   // the slip with its round red seal, in Na's hand as she runs off
        const lv = rev(t, Q.naLeave), x = lerp(395, -120, eio(lv)), ax = x + 22 * NAS * .78 * (lv > 0 ? -1 : 1), ay = NA_BY - 166 * NAS * .78 - 10;
        k.shape([[ax - 28, ay - 22], [ax + 28, ay - 22], [ax + 28, ay + 22], [ax - 28, ay + 22]], null, { w: LT + 1, sharp: true });
        stampMark(k, ax, ay, 12);
      }
    } else {
      // ——— 5C: the price — two identical letters ———
      const inn = rev(t, Q.naIn5c), out = rev(t, Q.naOut5c), hand = rev(t, Q.naHand5c);
      if (out < 1 && t < Q.naOut5c[1]) {
        const moving = inn < 1 || out > 0, x = out > 0 ? lerp(395, -120, eio(out)) : lerp(-120, 395, eio(inn));
        naAt(k, x, P, out > 0 ? -1 : 1, out > 0 ? 'run' : inn < 1 ? 'run' : 'hold', moving);
      }
      const set = rev(t, Q.setSecond), lifted = t >= Q.lift5c[0];
      const front = t < Q.naHand5c[0] ? 'rest' : t < Q.setSecond[0] ? 'reach' : t < Q.lift5c[0] ? 'rest' : 'chest';
      const back = t >= Q.scratch5c[0] ? 'scratch' : 'rest';
      thietFigure(k, TH.cx, TH.by, TH.s, -1, { front, back, hold: lifted ? 2 : 0, P });
      anvilY(k);
      if (!lifted) flatLetter(k, 705, 1048, .9);            // the first letter is already there
      fly(k, t, Q.naHand5c, [425, 1020], loc(TH.cx, TH.by, TH.s, -1, thietHand('reach')), (x, y) => letterBox(k, x, y - 14, -.1, 1.3), 30);
      if (t >= Q.naHand5c[1] && t < Q.setSecond[0]) { const [hx, hy] = loc(TH.cx, TH.by, TH.s, -1, thietHand('reach')); letterBox(k, hx - 10, hy - 18, -.1, 1.3); }
      if (!lifted && t >= Q.setSecond[0]) { const a = loc(TH.cx, TH.by, TH.s, -1, thietHand('reach')); flyTo(k, set, a, [585, 1040]); }
      if (t >= Q.dots5c) dots3k(k, TH.cx, 742, 1 + (Math.floor((t - Q.dots5c) * 3) % 3), 28, 6);
    }
  },
  cam: t => t < Q.slide5ab[1] ? push(20.64, 24.74, 1.0, 1.03)(t) : push(26.92, 31.04, 1.0, 1.04)(t),
};
// the second letter goes down onto the anvil beside the first, identical to it
function flyTo(k, u, a, b) {
  if (u >= 1) { flatLetter(k, b[0], b[1] + 8, .9); return; }
  const x = lerp(a[0] - 10, b[0], eio(u)), y = lerp(a[1] - 18, b[1], eio(u)) - Math.sin(u * Math.PI) * 24;
  letterBox(k, x, y, -.1 * (1 - u), 1.3 + .1 * u);
}

// ───────────────────────────── E: the market "another day" — her hands are empty; she gives the second letter to Na (5B) ─────────────────────────────
export const E = {
  id: 'E',
  bg(k) { dayBase(k, 23); },
  dyn(k, t, P) {
    sky(k, P, .5, { mark: .5 });
    baHai(k, P);
    counter(k);
    // the outline of a receipt that has not come (dotted, blinking at 8 fps)
    if ((P + Math.floor(t * 8)) % 2 === 0 || t < Q.chipResend[0]) dottedRect(k, 556, 936, 628, 982, 13, 2.8, 0);
    wallPanel(k, 770, 800, 920, 1190);
    lane5(k);
    const go = rev(t, Q.naGo);
    const x = go > 0 ? lerp(850, 1160, eio(go)) : 850;
    drawCourier('na', k, x, NA_BY + (go > 0 ? [0, -3, -1][P % 3] : [0, -2, 0][P % 3]), NAS, go > 0 ? 1 : -1, go > 0 ? 'run' : 'hold');
    fly(k, t, Q.handLetter, [575, 985], [826, 1010], (lx, ly) => letterBox(k, lx, ly, -.1, 1.3), 50);
  },
  cam: push(24.74, 26.9, 1.0, 1.02),
};

// ───────────────────────────── L: closing — she holds the stamped receipt; the sun on the red notch (B11) ─────────────────────────────
export const L = {
  id: 'L',
  bg(k) { dayBase(k, 29); },
  dyn(k, t, P) {
    sky(k, P, .5, { mark: .5 });
    baHai(k, P);
    counter(k);
    // the receipt in her hand (held at chest height, plain paper behind it): a few lines and the round red seal
    k.shape([[434, 972], [506, 966], [510, 1052], [438, 1058]], null, { w: LT + 2, sharp: true });
    k.stroke([[448, 990], [492, 986]], LT - 1.2); k.stroke([[450, 1038], [490, 1034]], LT - 1.2);
    stampMark(k, 472, 1012, 14);
  },
  cam: () => ({ s: 1, fx: 540, fy: 960 }),
};

// ───────────────────────────── M: teaser — the forge yard, two identical letters side by side, two knives cooling (B12) ─────────────────────────────
export const M = {
  id: 'M',
  bg(k) { yardBase(k, 43, false); knifeRack(k); },
  dyn(k, t, P) {
    yardForge(k, P);
    knife(k, 440, 1092, 1.05); knife(k, 440, 1148, 1.05);
    coolWisp(k, 410, 1056, P); coolWisp(k, 410, 1112, P + 1);
    const f1 = rev(t, Q.letter1), f2 = rev(t, Q.letter2);
    const hand = loc(TH.cx, TH.by, TH.s, -1, thietHand('reach'));
    const front = (t >= Q.letter1[0] - .15 && t < Q.letter1[1] + .1) || (t >= Q.letter2[0] - .15 && t < Q.letter2[1] + .1) ? 'reach' : 'rest';
    thietFigure(k, TH.cx, TH.by, TH.s, -1, { front, P });
    anvilY(k);
    flyTo2(k, f1, hand, [585, 1040], t >= Q.letter1[0] - .15);
    flyTo2(k, f2, hand, [705, 1040], t >= Q.letter2[0] - .15);
  },
  cam: t => { const a = push(71.78, 74.34, 1.0, 1.03)(t), b = push(Q.pushAnvil[0], Q.pushAnvil[1], 1, 1.05, 540, 960, 1010, 600)(t); return t < Q.pushAnvil[0] ? a : { s: Math.max(a.s, b.s), fx: b.fx, fy: b.fy }; },
};
function flyTo2(k, u, a, b, started) {
  if (!started) return;
  if (u <= 0) { letterBox(k, a[0] - 10, a[1] - 18, -.1, 1.3); return; }
  flyTo(k, u, a, b);
}

export const FRONT = { A, B, C, D, G, E, L, M };
