// Front sheets (the village prints) of ds02. Each scene = { id, bg(k), dyn(k, t, P), cam(t), tags?(c, t) }.
//   bg  : drawn once into raw colour blocks (cached); dyn: drawn every 8 fps step over a copy of bg (so every moving figure carves the ground correctly).
//   t   : already quantised to 1/8 s; P = step % 3 (the cast's own 3-phase cycle).
import { FR } from './print.js';
import { lerp, clamp, mulberry, ss, eio } from '/core/lib.js';
import { LW, LT, ell, q } from './kit.js';
import { CAST, drawCourier } from './cast.js';
import { Q } from './story.js';
import { topBand, bottomBands, cloud, sun, bamboo, banyan, dinh, yardGround, letterBox, fence } from './common.js';
import { reveal, sitterFan, quytIll, chong, deskSet, stackAt, dust, CELL_X } from './props.js';

const NL = 'danNonLa', BH = 'beHaiBui';
const bob = (i, P) => [0, -3, -1][(P + i) % 3];
const person = (k, kind, x, y, s, dir, i, P, still = false) => CAST[kind].draw(k, x, y + (still ? 0 : bob(i, P)), s, dir);
const rev = (t, [a, b]) => clamp((t - a) / (b - a));
const lin = (t, a, b, v0, v1) => lerp(v0, v1, clamp((t - a) / (b - a)));
const mix = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
const IDS = ['cam', 'dua', 'quyt', 'mit', 'na'];   // left → right: Cam, Dừa, Quýt (the one who falls ill, middle), Mít, Na

// ───────────────────────────── A: the lane and the banyan (B1 hook, B4 second half) ─────────────────────────────
const SIT = [['dua', 118, 1008], ['quyt', 232, 1024], ['mit', 342, 1008], ['na', 446, 1024]];
const CAMX = 600, CAMY = 1210;
// the heap of letters round Cam's legs: fixed positions, back rows first
const HEAP = (() => { const R = mulberry(31), a = []; for (let r = 0; r < 4; r++) for (let i = 0; i < 8 - r; i++) a.push({ x: CAMX + (i - (7 - r) / 2) * 38 + (R() - .5) * 14, y: 1098 + r * 32 + (R() - .5) * 8, rot: (R() - .5) * .9, s: 1.25 + R() * .3 }); return a; })();
const FLY = [[-170, -110, .0], [150, -150, 1.7], [-120, -250, 3.1], [190, -40, 4.4], [-30, -300, 5.5], [100, -240, 2.4]];
export const ngo = {
  id: 'ngo',
  bg(k) {
    topBand(k); bottomBands(k);
    cloud(k, 660, 520, .8); sun(k, 880, 560, 44, 0);
    bamboo(k, 990, 940, 600, 24, 22, 1); bamboo(k, 1024, 940, 680, 8, 18, 2);
    fence(k, 850, 936, 470, 1022, [[540, 660]], 4);      // the lane (ngõ) is the opening between two runs of bamboo
    banyan(k, 0, 0, -126, 1);
    yardGround(k, 936, 1566, 12);
  },
  dyn(k, t, P) {
    const queue = t >= Q.slide4[0];
    // the four others sit under the banyan, each with a fan swung at its own rhythm
    SIT.forEach(([id, x, y], i) => {
      drawCourier(id, k, x, y, .66, i < 3 ? 1 : -1, 'sit');
      sitterFan(k, id, x, y, .66, i < 3 ? 1 : -1, [-.55, 0, .5][(P + i * (i % 2 ? 1 : 2)) % 3] + (i % 2 ? .1 : -.1));
    });
    if (!queue) {
      drawCourier('cam', k, CAMX, CAMY + (P === 1 ? -3 : 0), .95, 1, P === 2 ? 'stand' : 'run');
      HEAP.forEach(h => letterBox(k, h.x, h.y, h.rot, h.s));
      FLY.forEach(([dx, dy, ph], i) => { const a = (Math.floor(t * 8) + i * 2) * .9 + ph; letterBox(k, CAMX + dx + Math.cos(a) * 14, CAMY + dy + Math.sin(a) * 12, a * .7, 1.2); });
    } else {
      drawCourier('cam', k, CAMX, CAMY + (P === 1 ? -3 : 0), .95, 1, P === 1 ? 'stand' : 'run');
      [0, 1, 2, 3, 4, 5].forEach(i => letterBox(k, CAMX - 150 + i * 56 + (i % 2) * 8, 1262 + (i % 3) * 8, (i - 2) * .12, 1.2));
      // the queue behind him: nine small villagers, appearing one after another, shuffling one step now and then
      for (let n = 9; n-- > 0;) {
        const ta = Q.slide4[1] + .1 + n * .13; if (t < ta) continue;
        const row = n % 2, i = n >> 1, step = Math.floor((t - ta) / 1.1) % 2, x = 700 + i * 46 + row * 22 - step * 8, y = 1196 - row * 46;
        person(k, n % 3 === 1 ? BH : NL, x, y, n % 3 === 1 ? .55 : .36, -1, n, P);
      }
    }
  },
  cam(t) {
    if (t < Q.slide12[0]) { const u = eio(clamp((t - .7) / 2.3)); return { s: lerp(1, 1.06, u), fx: lerp(540, 590, u), fy: lerp(960, 1020, u) }; }
    const u = eio(clamp((t - 16.3) / 2.1)); return { s: lerp(1, 1.04, u), fx: lerp(540, 590, u), fy: lerp(960, 1000, u) };
  },
};

// ───────────────────────────── B: the map — five gates in the bamboo run, the yard below (B2, B3, B4 first half) ─────────────────────────────
const GX = [160, 330, 500, 670, 840], GY = 668;
// villagers: home (hx,hy) = where they wander in B2, goal (gx,gy) = where they stand in B4 (they all know somebody), tg = courier they know, leave = which edge they walk off to in B3 (0 = stays)
const VIL = [
  { k: NL, h: [430, 800], g: [420, 830], tg: 1, leave: -1 }, { k: BH, h: [560, 870], g: [560, 900], tg: 3, leave: 1 }, { k: NL, h: [720, 800], g: [700, 800], tg: 2, leave: 0 },
  { k: NL, h: [860, 860], g: [850, 880], tg: 4, leave: 1 }, { k: BH, h: [470, 980], g: [480, 990], tg: 0, leave: -1 }, { k: NL, h: [650, 960], g: [640, 960], tg: 1, leave: 0 },
  { k: NL, h: [780, 940], g: [790, 950], tg: 3, leave: 1 }, { k: BH, h: [380, 900], g: [330, 880], tg: 0, leave: -1 }, { k: NL, h: [590, 780], g: [590, 790], tg: 2, leave: 0 },
  { k: NL, h: [120, 1100], g: [250, 780], tg: 0, leave: -1, late: true }, { k: BH, h: [900, 1000], g: [900, 960], tg: 4, leave: 1, late: true },
];
function villagerPose(v, i, t) {   // -> {x, y, dir, moving} or null
  const [hx, hy] = v.h, [gx, gy] = v.g, ph = i * 1.7, edge = v.leave < 0 ? -90 : 1170;
  const wander = amp => ({ x: hx + amp * Math.sin(t * .9 + ph), y: hy + 7 * Math.sin(t * .7 + ph * 2), dir: Math.cos(t * .9 + ph) > 0 ? 1 : -1, moving: true });
  if (v.late) { if (t < 12.2) return null; const u = rev(t, [12.2, 13.0]), p = mix([edge, hy], [gx, gy], eio(u)); return { x: p[0], y: p[1], dir: v.leave < 0 ? 1 : -1, moving: u < 1 }; }
  if (t < 9.0) return wander(26);
  if (v.leave === 0) { if (t < 12.2) return wander(10); const u = rev(t, [12.2, 13.0]), p = mix([hx + 10 * Math.sin(12.2 * .9 + ph), hy], [gx, gy], eio(u)); return { x: p[0], y: p[1], dir: gx < hx ? -1 : 1, moving: u < 1 }; }
  if (t < 9.9) { const u = rev(t, [9.0, 9.9]), p = mix([hx + 26 * Math.sin(9 * .9 + ph), hy], [edge, hy + 40], eio(u)); return { x: p[0], y: p[1], dir: v.leave, moving: true }; }
  if (t < 12.2) return null;
  const u = rev(t, [12.2, 13.0]), p = mix([edge, hy + 40], [gx, gy], eio(u)); return { x: p[0], y: p[1], dir: -v.leave, moving: u < 1 };
}
const tri = u => u < .5 ? u * 2 : (1 - u) * 2;
function runnerPose(i, t) {   // a courier running out of its gate and back (B3): null = standing
  const sch = { 0: [Q.runA, 1.8, -60], 4: [Q.runB, 1.8, 60], 3: [Q.runC, 1.0, 50] }[i]; if (!sch) return null;
  const [t0, d, dx] = sch, u = (t - t0) / d; if (u < 0 || u >= 1) return null;
  const f = tri(u); return { x: GX[i] + dx * f, y: GY + 230 * f, dir: u < .5 ? Math.sign(dx) : -Math.sign(dx) };
}
export const map = {
  id: 'map',
  bg(k) {
    topBand(k); bottomBands(k);
    bamboo(k, 70, 560, 330, 18, 20, 41); bamboo(k, 1010, 560, 360, -14, 18, 42);
    yardGround(k, 560, 1566, 77);
    fence(k, 470, 560, 62, 1022, GX.map(x => [x - 44, x + 44]), 6);
    banyan(k, 0, 0, 244, 1);
    k.at(800, 1250, .5, 1, () => dinh(k), 744, 1066);
  },
  dyn(k, t, P) {
    const items = [];   // painter's order by foot y
    // couriers
    IDS.forEach((id, i) => {
      const r = runnerPose(i, t);
      let pose = 'stand', x = GX[i], y = GY, dir = i < 2 ? 1 : i === 2 ? 1 : -1;
      if (r) { pose = 'run'; x = r.x; y = r.y; dir = r.dir; }
      else { const sw = rev(t, [Q.salute[i], Q.salute[i] + .4]); if (sw > 0 && sw < 1) pose = 'wave'; }
      items.push({ y: y + (r ? 4 : 0), fn: () => drawCourier(id, k, x, y + (r ? bob(i, P) : 0), .62, dir, pose) });
    });
    // villagers
    VIL.forEach((v, i) => { const p = villagerPose(v, i, t); if (!p) return; const steady = t >= 13.0 && !p.moving; let dir = p.dir; if (steady) dir = t >= Q.bendToCam[0] + .1 ? -1 : (GX[v.tg] < p.x ? -1 : 1); items.push({ y: p.y, fn: () => person(k, v.k, p.x, p.y, v.k === BH ? .5 : .36, dir, i, P, steady) }); });
    // the dotted lines "I know that one" (B4): drawn under the people, one after another; at the end they are bent toward Cam
    if (t >= Q.dotLines[0]) {
      const order = VIL.map((v, i) => i).filter(i => !VIL[i].late || true);
      order.forEach((i, li) => {
        const v = VIL[i], f = rev(t, [Q.dotLines[0] + li * .09, Q.dotLines[0] + li * .09 + .5]); if (f <= 0) return;
        const bend = ss(rev(t, Q.bendToCam)), end = mix([GX[v.tg], GY + 40], [GX[0], GY + 40], bend), a = [v.g[0], v.g[1] - 130], n = Math.max(6, Math.floor(Math.hypot(end[0] - a[0], end[1] - a[1]) / 26)), c = [(a[0] + end[0]) / 2 + (i % 2 ? 40 : -40), (a[1] + end[1]) / 2];
        const pts = q(a, c, end, n);
        pts.forEach((p, j) => { if (j / n <= f) k.dot('K', p[0], p[1], 4); });
      });
    }
    items.sort((a, b) => a.y - b.y).forEach(it => it.fn());
  },
  cam(t) {
    if (t < Q.slide12[1] + 1.5) return { s: 1, fx: 540, fy: 960 };
    if (t < 9.3) { const u = eio(clamp((t - 5.0) / 4.2)); return { s: lerp(1, 1.05, u), fx: lerp(540, 520, u), fy: lerp(960, 990, u) }; }
    if (t < 12.2) { const u = eio(clamp((t - 9.3) / 2.9)); return { s: lerp(1.05, 1.02, u), fx: 520, fy: lerp(990, 975, u) }; }
    return { s: 1.02, fx: 520, fy: 975 };
  },
};

// ───────────────────────────── D: Quýt's house (B5) ─────────────────────────────
const D_PILE_X = 720, D_PILE_Y = 1106;
export const house = {
  id: 'house',
  bg(k) {
    const { shape, rect, cut, cutDot, stroke } = k;
    topBand(k); bottomBands(k);
    rect(110, 572, 970, 1108, 'G', { w: LW });                              // the back wall, woven teal
    for (let i = 0; i < 16; i++) cut('G', [[130 + i * 52, 584], [130 + i * 52, 1100]], 2.4);
    for (let i = 0; i < 10; i++) cut('G', [[120, 600 + i * 52], [960, 600 + i * 52]], 2.2);
    shape(q([470, 760], [470, 580], [700, 580], 8).concat(q([700, 580], [930, 580], [930, 760], 8)), null, { w: LW, sharp: true });   // an open window in the wall: the sky where the suns walk
    shape([[40, 560], [120, 436], [960, 436], [1040, 560], [1012, 574], [68, 574]], 'R', { w: LW, sharp: true });
    for (let r = 0; r < 4; r++) for (let i = 0; i < 20; i++) { const x = 90 + i * 48 + (r % 2) * 24, y = 462 + r * 24; cut('R', q([x - 15, y + 6], [x, y - 8], [x + 15, y + 6], 4), 2.6); }
    rect(60, 574, 1020, 596, 'Y', { w: LT + 2 });
    for (let i = 0; i < 20; i++) cutDot('Y', 90 + i * 48, 585, 4);
    [92, 988].forEach(x => rect(x - 12, 590, x + 12, 1108, 'Y', { w: LT + 2 }));
    yardGround(k, 1108, 1566, 5);
  },
  dyn(k, t, P) {
    // suns on the arc, one after another (ba ngày)
    [[540, 722], [700, 662], [860, 722]].forEach(([x, y], i) => {
      const r = rev(t, [Q.suns[i], Q.suns[i] + .3]); reveal(k, [x - 80, y - 80, x + 80, y + 80], r, () => sun(k, x, y, 30, P, 14));
    });
    chong(k, 84, 1010, 640, 1108);
    quytIll(k, 366, 1010 + [0, -2, 0][P], 1.3, { sweat: P + 1 });
    // the pile of letters beside the bed: grows with every letter put down, and gathers dust
    const puts = Q.put.filter(tt => t >= tt + .25).length, n = 5 + puts;
    stackAt(k, D_PILE_X, D_PILE_Y, n, 112, 13, true);
    dust(k, D_PILE_X - 56, D_PILE_Y - n * 13 - 6, D_PILE_X + 56, D_PILE_Y + 2, Math.round(lerp(4, 46, ss(rev(t, Q.dustUp)))), 7);
    // the villager comes from the left and puts three letters on the pile
    const wx = t < Q.villagerIn[1] ? lin(t, Q.villagerIn[0], Q.villagerIn[1], -70, 520) : 520, moving = t < Q.villagerIn[1];
    if (t >= Q.villagerIn[0]) {
      person(k, NL, wx, 1236, .62, 1, 3, P, !moving);
      Q.put.forEach(tp => { const u = rev(t, [tp, tp + .25]); if (u > 0 && u < 1) letterBox(k, lerp(wx + 70, D_PILE_X, u), lerp(1100, D_PILE_Y - n * 13 - 10, u) - Math.sin(u * Math.PI) * 50, u * 1.2, 1.2); });
    }
  },
  cam(t) { return { s: lerp(1, 1.025, eio(clamp((t - 18.72) / 3.9))), fx: 480, fy: 960 }; },
};

// ───────────────────────────── E: the village yard with the sorting desk (B6, B13) ─────────────────────────────
const DESK = { x: 590, by: 1060, s: 1 };
const SORTER = { x: 590, y: 940, s: .95 };
const REST = [DESK.x + 105, DESK.by - 372];
// the sorting actions of B6: {t, cell, drop?}: the hand waits above a cell and lets the letter go (or skips)
const ACTS = [
  ...Q.fill1.map((t, i) => ({ t, cell: i, drop: true })),
  { t: Q.lowDrop, cell: 1, drop: true },
  { t: 30.81, cell: 2, drop: false }, { t: Q.skipDrop, cell: 3, drop: true },
];
const cellTop = i => [DESK.x + CELL_X[i] * DESK.s, DESK.by - 372];
function handAt(t) {   // -> [x, y, holding]
  let prev = null, next = null;
  for (const a of ACTS) { if (a.t <= t) prev = a; else { next = a; break; } }
  const rest = REST;
  if (!prev && !next) return [...rest, false];
  const pp = prev ? cellTop(prev.cell) : rest;
  if (!next) { const u = rev(t, [prev.t + .5, prev.t + .9]); return [...mix(pp, rest, eio(u)), false]; }
  const np = cellTop(next.cell), tm = Math.max(prev ? prev.t + .15 : 0, next.t - .3), u = rev(t, [tm, next.t - .05]);
  if (!prev && t < next.t - .7) return [...rest, false];
  const base = prev ? (t < prev.t + .12 ? pp : pp) : rest;
  return [...mix(base, np, eio(u)), true];
}
function stacksAt(t) {   // heights of the five stacks in B6
  const n = [0, 0, 0, 0, 0];
  Q.fill1.forEach((tt, i) => { if (t >= tt + .12) n[i] = 1; });
  const tgt = [5, 2, 6, 7, 4];
  if (t >= 28.06) for (let i = 0; i < 5; i++) n[i] = Math.round(lerp(1, tgt[i], clamp((t - (28.06 + i * .05)) / .2)));
  if (t >= Q.lowDrop + .12) n[1] += 1;
  if (t >= Q.skipDrop + .12) n[3] += 1;
  return n;
}
const GATH = [[60, 1250, NL], [1010, 1250, NL], [980, 1000, BH], [300, 1280, BH], [820, 1290, NL], [470, 1290, NL]];
const RUN13 = [['cam', 520, 1120, -1, 200], ['dua', 560, 1050, -1, 130], ['quyt', 620, 1120, 1, 230], ['mit', 660, 1050, 1, 150], ['na', 700, 1090, 1, 200]];
export const desk = {
  id: 'desk',
  bg(k) {
    topBand(k); bottomBands(k);
    cloud(k, 640, 500, .7); sun(k, 880, 520, 46, 0);
    bamboo(k, 990, 990, 640, 24, 22, 61); bamboo(k, 1024, 990, 700, 8, 18, 62);
    banyan(k, 0, 0, -60, 1.25);
    yardGround(k, 990, 1566, 15);
  },
  dyn(k, t, P) {
    const b13 = t > 70;
    // the clerk behind the desk (drawn first: the desk hides the lower body)
    const sAppear = b13 ? 1 : rev(t, Q.sorterIn);
    const n = b13 ? [5, 3, 6, 8, 4] : stacksAt(t);
    const card = b13 ? 2 : (t >= Q.sickCard ? 2 : -1);
    const flashI = (() => { for (const a of ACTS) if (a.drop && t >= a.t && t < a.t + .25) return a.cell; return -1; })();
    reveal(k, [SORTER.x - 120, 520, SORTER.x + 120, 1000], sAppear, () => CAST[NL].draw(k, SORTER.x, SORTER.y + (b13 ? bob(1, P) : 0), SORTER.s, 1));
    // the desk
    const dIn = b13 ? 1 : rev(t, Q.deskIn), cIn = b13 ? 1 : rev(t, Q.cabIn);
    reveal(k, [DESK.x - 230, 700, DESK.x + 230, 1070], Math.min(dIn, 1), () => deskSet(k, DESK.x, DESK.by, DESK.s, { n: cIn >= 1 ? n : [0, 0, 0, 0, 0], flash: flashI, card, bands: cIn > 0, P }));
    // the clerk's arm and the letter in the hand (above the desk)
    if (!b13 && sAppear >= 1) {
      const [hx, hy, holding] = handAt(t), sh = [SORTER.x + 52, 724], el = [(sh[0] + hx) / 2 + 22, (sh[1] + hy) / 2 + 30];
      k.limb([sh, el, [hx, hy]], [30, 26, 22], 'G'); k.hand(hx, hy, 14);
      if (holding) letterBox(k, hx + 4, hy - 18, -.2, 1.1);
    }
    // cụ Bá beside the banyan: points at the desk, then strokes his beard
    const pointing = !b13 && t >= Q.point[0] && t < Q.point[1] + 1.2;
    k.opt = b13 ? {} : pointing ? { point: true } : { stroke: [0, 1, 2, 1][Math.floor(t * 4) % 4] * (t > Q.sorterIn[1] ? 1 : 0), scroll: false };
    CAST.cuBa.draw(k, 250, 1135, .78, 1); k.opt = {};
    if (!b13) {
      // everybody brings their letters to the same desk (B6, last sentence)
      if (t >= Q.gather[0]) {
        const u = eio(rev(t, Q.gather)), tx = DESK.x, ty = DESK.by + 60;
        GATH.forEach(([x, y, kind], i) => {
          const du = clamp(u * 1.1 - i * .015), px = lerp(x, tx + (i - 2.5) * 52, du), py = lerp(y, ty + 190 + (i % 2) * 30, du);
          person(k, kind, px, py, kind === BH ? .5 : .36, tx > px ? 1 : -1, i, P, du >= 1);
        });
      }
      if (t >= Q.gatherLines[0]) GATH.forEach(([x, y], i) => {
        const f = rev(t, [Q.gatherLines[0] + i * .1, Q.gatherLines[0] + i * .1 + .6]); if (f <= 0) return;
        const a = [lerp(x, DESK.x + (i - 2.5) * 52, ss(rev(t, Q.gather))), y - 120], e = [DESK.x + (i - 2.5) * 40, DESK.by - 20], nn = 14, pts = q(a, [(a[0] + e[0]) / 2, (a[1] + e[1]) / 2 - 30], e, nn);
        pts.forEach((p, j) => { if (j / nn <= f && j % 1 === 0) k.dot('K', p[0], p[1], 4); });
      });
    } else {
      RUN13.forEach(([id, x0, y0, dir, v], i) => { const dt = Math.max(0, t - Q.run13); drawCourier(id, k, x0 + dir * v * dt, y0 - 20 + bob(i, P), .5, dir, 'run'); });
    }
  },
  cam(t) { if (t > 70) return { s: 1, fx: 540, fy: 960 }; return { s: lerp(1, 1.05, eio(clamp((t - 23.10) / 10.5))), fx: lerp(540, 575, eio(clamp((t - 23.10) / 10.5))), fy: 960 }; },
};

// ───────────────────────────── F: the forge (B14 teaser) ─────────────────────────────
export const forge = {
  id: 'forge',
  bg(k) {
    const { shape, rect, stroke, cut, cutDot, dot } = k;
    topBand(k); bottomBands(k);
    cloud(k, 300, 540, .7);
    bamboo(k, 70, 990, 640, 20, 20, 71); bamboo(k, 560, 990, 720, -16, 14, 72);
    yardGround(k, 990, 1566, 31);
    k.at(800, 1170, 1.5, 1, () => {
      shape([[650, 1290], [650, 1130], [704, 1082], [846, 1082], [900, 1130], [900, 1290]], 'R', { w: LW, sharp: true });
      for (let r = 0; r < 5; r++) for (let i = 0; i < 6; i++) cut('R', [[664 + i * 40 + (r % 2) * 20, 1112 + r * 36], [664 + i * 40 + (r % 2) * 20 + 30, 1112 + r * 36]], 2.6);
      shape([[706, 1290], [706, 1196], [730, 1168], [820, 1168], [844, 1196], [844, 1290]], 'K', { w: LT + 2, sharp: true });
      rect(840, 1042, 884, 1090, 'R', { w: LT + 2 });                       // chimney
      shape([[742, 1262], [808, 1262], [796, 1280], [756, 1280]], 'K', { w: LT + 1, sharp: true });   // the anvil
    }, 775, 1290);
  },
  dyn(k, t, P) {
    const { shape } = k;
    // the sun sinks slowly (12 fps), leaning to the right
    const u = rev(t, [76.82, 79.82]);
    sun(k, lerp(860, 900, u), lerp(540, 700, u), 50, P);
    // the fire in the door flickers (8 fps), smoke above the chimney
    k.at(800, 1170, 1.5, 1, () => {
      const f = [0, 8, -6][P];
      shape([[750, 1290], [760, 1262 + f], [775, 1240], [790, 1262 - f], [800, 1290]], 'R', { w: LT + 1, sharp: true });
      shape([[766, 1290], [775, 1266 - f], [784, 1290]], 'Y', { w: LT, sharp: true });
      for (let i = 0; i < 3; i++) k.stroke(q([862, 1036 - i * 30], [862 + [0, 10, -8][(P + i) % 3], 1018 - i * 30], [862, 1000 - i * 30], 4), LT, { taper: [.1, .5] });
    }, 775, 1290);
    CAST.bacThiet.draw(k, 820, 1168, .4, -1);   // the smith, small, inside the door
    // Cam waits outside, a letter in hand; he shifts his weight and turns his head toward the sky now and then
    const look = Math.floor((t - 76.82) / 1.3) % 2 === 1;
    drawCourier('cam', k, 400, 1240 + (P === 1 ? -3 : 0), 1.0, look ? -1 : 1, 'stand');
  },
  cam(t) { return { s: lerp(1, 1.04, eio(clamp((t - 76.78) / 3.12))), fx: 540, fy: 960 }; },
};

export const FRONT = { ngo, map, house, desk, forge };
