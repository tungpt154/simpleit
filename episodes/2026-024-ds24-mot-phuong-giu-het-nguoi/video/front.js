// Front sheets (the village prints) of ds24 "Một phường giữ hết người khuân vác". Each scene = { id, bg(k), dyn(k, t, P), cam(t), tags(c, t)? }.
//   bg  : drawn once into raw colour blocks (cached); dyn: drawn every 8 fps step over a copy of bg.   t is already quantised to 1/8 s; P = step % 3.
//   tags: drawn onto the finished sheet every frame (set by main.js: the words printed on the sheet).
// Sheets: H the hook (coal kiln with 20 porters sitting / the granary with its sacks, nobody to carry) · S the village (7,500) and the shared crew under the banyan ·
//         V an ordinary day (porters go and come) · N the coal kiln is slow, groups arrive and wait · C noon: 20 of 20 at the kiln / chú Tào and bà Hai wait ·
//         G the crew divided 6 · 8 · 6 (three team colours) · B the boat with bulkheads · Z the price (one team idles, the other is busy) · K the closing print · T the teaser (market of ten villages).
// Colour rules (storyboard): paper ground; yellow ONLY in the narrow strip of earth, the cast colours and the core of a flame; team tunics red (coal) / teal (granary) / black (forge).
import { lerp, clamp, ss, eio } from '/core/lib.js';
import { LW, LT, ell, q } from './kit.js';
import { FR, PAL } from './print.js';
import { CAST } from './cast.js';
import { Q } from './story.js';
import { topBand, bottomBands, cloud } from './common.js';
import { sun10 } from './props10.js';
const sky = (k, v = 0) => { cloud(k, 230 + v * 40, 620 + v * 30, 1.1); cloud(k, 760 - v * 30, 730 - v * 40, .9); };
import { reveal, qMark, checkMark, crossMark, dots3 } from './props.js';
import { ground9 } from './props9.js';
import { hourglass, farRoofs10 } from './props10.js';
import { banyanInk } from './props7.js';
import { khoLuong13, bigXR13, bigX13 } from './props13.js';
import { stall5, forgeSmall } from './props5.js';
import { dashedInk } from './props9.js';
import { thickPoly } from './props4.js';
import { arrow10 } from './props10.js';
import { porter24, ghostPorter24, sack24, sackPile24, loThan24, hull24, waves24, flag24, marketGate24, bubble24, dashedEll24, cauDao24 } from './props24.js';

const rev = (t, [a, b]) => clamp((t - a) / (b - a));
const push = (a, b, s0, s1, fx = 540, fy = 960, fy1 = fy, fx1 = fx) => t => { const u = eio(clamp((t - a) / (b - a))); return { s: lerp(s0, s1, u), fx: lerp(fx, fx1, u), fy: lerp(fy, fy1, u) }; };
const bob = P => [0, -2, 0][P % 3];
const cnt = (t, arr, base = 0) => base + arr.filter(w => t >= w).length;
const put = (k, who, cx, by, s, dir = 1, opt = {}) => { k.opt = opt; CAST[who].draw(k, cx, by, s, dir); k.opt = {}; };
const ease = u => u * u * (3 - 2 * u);
const seatsGrid = (x0, dx, y0, dy, cols, rows, stagger = 0) => { const a = []; for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) a.push([x0 + c * dx + (r % 2) * stagger, y0 + r * dy]); return a; };
const fanA = (P, i) => .5 + .35 * Math.sin((P + i) * 2.1);

// ───────────── H: the hook (B1). Left: the coal kiln with twenty porters sitting in front of it. Right: the granary with its sacks piled up, nobody to carry them ─────────────
export const H = {
  id: 'H',
  bg(k) {
    topBand(k); bottomBands(k); ground9(k, 1060, 71); sky(k, 0);
    k.stroke([[540, 700], [540, 1280]], LW + 5, { taper: [0, 0] });
  },
  dyn(k, t, P) {
    loThan24(k, 285, 1070, 1.05, { P, glow: true, smoke: 2 });
    seatsGrid(80, 88, 1100, 52, 5, 4, 44).forEach(([x, y], i) => porter24(k, x + 36, y, .4, { pose: 'sit', fan: i % 7 === 3 ? fanA(P, i) : null, pole: true }));
    khoLuong13(k, 735, 1090, .76);
    sackPile24(k, 650, 1290, 1.0, 6);
    put(k, 'chuTao', 842, 1290, .5, -1);
  },
  cam: t => push(0, 2.4, 1.0, 1.04, 540, 960, 1010, 540)(t),
};

// ───────────── S: the village (B2). Many roofs, the banyan with the shared crew of twenty under it, three people hold up call slips ─────────────
export const S = {
  id: 'S',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1190, 81); cloud(k, 800, 700, 1.0); sun10(k, 850, 640, 44); },
  dyn(k, t, P) {
    reveal(k, [60, 560, 900, 740], rev(t, Q.roofs2), () => k.at(540, 600, 1.35, 1, () => farRoofs10(k, 280, 800, 600, 7), 540, 600));
    reveal(k, [40, 600, 560, 1300], rev(t, Q.banyan2), () => banyanInk(k, 300, 1200, .9, P));
    const seats = seatsGrid(70, 92, 1150, 42, 5, 4, 46);
    seats.forEach(([x, y], i) => { const r = Math.floor(i / 5); reveal(k, [x - 80, y - 160, x + 90, y + 10], rev(t, [Q.crew2[r], Q.crew2[r] + .25]), () => porter24(k, x + 30, y, .38, { pose: 'sit', P: P + i })); });
    [['danNonLa', 630, 1], ['danQuaiThao', 745, -1], ['danNonLa', 850, -1]].forEach(([who, x, dir], i) => {
      reveal(k, [x - 80, 780, x + 80, 1280], rev(t, [Q.slips2[i] - .15, Q.slips2[i] + .1]), () => {
        put(k, who, x, 1270 + bob(P + i), .8, dir);
        const sy = 1270 - 430 * .8 - 70 + bob(P + i + 1);
        k.stroke([[x, sy + 62], [x, sy + 10]], LT + 1); k.rect(x - 30, sy - 22, x + 30, sy + 12, null, { w: LT + 1 }); k.dot('R', x, sy - 5, 7);
      });
    });
  },
  cam: t => push(2.7, 8.65, 1.0, 1.03, 540, 960, 1000, 540)(t),
};

// ───────────── V: an ordinary day (B3). Porters go to the three workshops when called and come back to the banyan ─────────────
export const V = {
  id: 'V',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1190, 91); sky(k, 1); },
  dyn(k, t, P) {
    banyanInk(k, 170, 1190, 1.0, P);
    seatsGrid(70, 84, 1170, 44, 3, 3, 42).forEach(([x, y], i) => porter24(k, x + 30, y, .36, { pose: 'sit', P: P + i }));
    loThan24(k, 560, 1150, .62, { P, glow: true, smoke: 1 });
    khoLuong13(k, 740, 1150, .38);
    forgeSmall(k, 850, 1150, .6, P, { fire: true });
    const tx = [470, 640, 790];
    [0, 1, 2].forEach(i => {
      const out0 = Q.go3[i], back0 = Q.back3[i], x0 = 300 + i * 25;
      let x = x0, pose = 'sit', load = 'none';
      if (t < out0) return;
      if (t < out0 + .75) { x = lerp(x0, tx[i], ease(rev(t, [out0, out0 + .75]))); pose = 'walk'; }
      else if (t < back0) { x = tx[i]; pose = 'stand'; }
      else if (t < back0 + .85) { x = lerp(tx[i], x0, ease(rev(t, [back0, back0 + .85]))); pose = 'walk'; load = ['coal', 'sack', 'coal'][i]; }
      else return;
      porter24(k, x, 1290 + bob(P + i), .4, { pose, dir: t >= back0 ? -1 : 1, load, P: P + i });
    });
  },
  cam: t => push(8.92, 12.9, 1.0, 1.03, 540, 960, 1000, 540)(t),
};

// ───────────── N: the coal kiln is slow (B4). Groups arrive, put their poles down and sit; the sand runs, nothing comes out ─────────────
export const SEAT4 = seatsGrid(70, 82, 1190, 52, 5, 3, 42);
export const N = {
  id: 'N',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1180, 101); sky(k, 2); },
  dyn(k, t, P) {
    reveal(k, [450, 640, 900, 1290], rev(t, Q.kiln4), () => loThan24(k, 650, 1200, 1.05, { P, glow: true, smoke: 1 }));
    if (t >= Q.sand4[0]) reveal(k, [560, 480, 760, 760], rev(t, [Q.sand4[0], Q.sand4[0] + .3]), () => hourglass(k, 650, 620, 1.25, t >= Q.sand4[2] ? 1 : t >= Q.sand4[1] ? 2 : 3));
    if (t >= Q.ghost4) reveal(k, [780, 1140, 900, 1230], rev(t, [Q.ghost4, Q.ghost4 + .25]), () => { dashedEll24(k, 846, 1186, 38, 22); dashedEll24(k, 836, 1160, 24, 15); });
    for (let g = 0; g < 3; g++) {
      const t0 = Q.arrive4[g];
      if (t < t0) continue;
      for (let c = 0; c < 5; c++) {
        const [sx, sy] = SEAT4[g * 5 + c], u = rev(t, [t0 + c * .06, t0 + c * .06 + .8]);
        if (u < 1) porter24(k, lerp(40, sx + 30, ease(u)), sy, .38, { pose: 'walk', P: P + c });
        else porter24(k, sx + 30, sy, .38, { pose: 'sit', P: P + c });
      }
    }
    if (t >= Q.dots4) dots3(k, 270, 940, 40, 1 + cnt(t, [Q.dots4 + .3, Q.dots4 + .6]), 8);
  },
  cam: t => push(13.14, 19.3, 1.0, 1.03, 540, 960, 1000, 548)(t),
};

// ───────────── C: noon (B5). Top: all twenty at the kiln. Bottom: chú Tào at the full granary, nobody to carry; bà Hai waits at the market; the switch of bác Thiết hangs unused ─────────────
export const PNL = { T: { x0: 70, y0: 560, x1: 890, y1: 905 }, B: { x0: 70, y0: 930, x1: 890, y1: 1292 } };
const panel = (k, p) => { k.rect(p.x0, p.y0, p.x1, p.y1, null, { w: LW }); k.stroke([[p.x0, p.y1], [p.x0, p.y0]], LW - .5, { taper: [0, 0] }); k.rect(p.x0 + 8, p.y0 + 8, p.x1 - 8, p.y1 - 8, null, { w: LT - 1.4 }); };
export const SEAT5 = seatsGrid(420, 88, 760, 40, 5, 4, 44);
export const C = {
  id: 'C',
  bg(k) { topBand(k); bottomBands(k); },
  dyn(k, t, P) {
    reveal(k, [60, 550, 900, 1300], rev(t, Q.panels5), () => {
      panel(k, PNL.T); panel(k, PNL.B);
      k.rect(PNL.T.x0 + 10, 892, PNL.T.x1 - 10, 898, 'Y', { line: false }); k.rect(PNL.B.x0 + 10, 1278, PNL.B.x1 - 10, 1284, 'Y', { line: false });
    });
    reveal(k, [80, 640, 400, 900], rev(t, Q.kiln5), () => loThan24(k, 230, 886, .62, { P, glow: true, smoke: 1 }));
    SEAT5.forEach(([x, y], i) => { const r = Math.floor(i / 5); reveal(k, [x - 50, y - 120, x + 90, y + 8], rev(t, [Q.rows5[r], Q.rows5[r] + .22]), () => porter24(k, x + 20, y, .26, { pose: 'sit', P: P + i })); });
    reveal(k, [75, 940, 330, 1280], rev(t, Q.kho5), () => { khoLuong13(k, 190, 1236, .5); sackPile24(k, 322, 1270, .55, 6); });
    reveal(k, [540, 960, 780, 1290], rev(t, Q.stall5), () => stall5(k, 665, 1250, .26));
    reveal(k, [340, 1000, 470, 1280], rev(t, Q.tao5), () => put(k, 'chuTao', 410, 1272 + bob(P), .4, 1, {}));
    reveal(k, [520, 960, 640, 1290], rev(t, Q.hai5), () => put(k, 'baHai', 580, 1272 + bob(P + 1), .4, 1));
    if (t >= Q.bub5[0]) reveal(k, [330, 960, 560, 1110], rev(t, Q.bub5), () => { bubble24(k, 470, 1040, 190, 130, 440, 1126); ghostPorter24(k, 470, 1092, .2); bigX13(k, 440, 996, 500, 1070, 8); });
    if (t >= Q.cd5[0]) reveal(k, [770, 1060, 890, 1260], rev(t, Q.cd5), () => { forgeSmall(k, 835, 1252, .34, P, { fire: false, smoke: false }); cauDao24(k, 835, 1186, .52, { open: true, tag: true }); });
    if (t >= Q.tick5[0]) reveal(k, [70, 960, 180, 1030], rev(t, Q.tick5), () => checkMark(k, 120, 990, 24));
    [0, 1, 2].forEach(i => { if (t >= Q.ghosts5[i]) reveal(k, [330 + i * 40, 1100, 400 + i * 40, 1280], rev(t, [Q.ghosts5[i], Q.ghosts5[i] + .22]), () => ghostPorter24(k, 280 + i * 62, 1275, .2)); });
  },
  cam: t => push(19.52, 25.8, 1.0, 1.02, 540, 960, 985, 548)(t),
};

// ───────────── G: the crew divided (B6). Three rows: the workshop and its own team, 6 · 8 · 6, tunics red / teal / black ─────────────
export const ROW6 = [{ y: 840, n: 6, team: 'R' }, { y: 1060, n: 8, team: 'G' }, { y: 1280, n: 6, team: 'K' }];
export const G = {
  id: 'G',
  bg(k) {
    topBand(k); bottomBands(k);
    ROW6.forEach(r => k.stroke([[90, r.y + 6], [890, r.y + 6]], LW, { taper: [0, 0] }));
  },
  dyn(k, t, P) {
    reveal(k, [80, 620, 330, 850], rev(t, Q.bld6[0]), () => loThan24(k, 205, 836, .55, { P, glow: true, smoke: 1 }));
    reveal(k, [80, 860, 330, 1070], rev(t, Q.bld6[1]), () => khoLuong13(k, 205, 1056, .46));
    reveal(k, [80, 1090, 330, 1290], rev(t, Q.bld6[2]), () => forgeSmall(k, 205, 1276, .55, P, { fire: true, smoke: true }));
    ROW6.forEach((r, ri) => {
      for (let i = 0; i < r.n; i++) {
        const x = 440 + i * (r.n === 8 ? 62 : 74), t0 = Q.team6[ri] + i * .07;
        reveal(k, [x - 50, r.y - 150, x + 50, r.y + 12], rev(t, [t0, t0 + .22]), () => porter24(k, x, r.y + bob(P + i), .3, { pose: 'stand', team: r.team, pole: false, P: P + i }));
      }
    });
  },
  cam: t => push(26.06, 31.0, 1.0, 1.03, 540, 960, 995, 548)(t),
};

// ───────────── B: the boat with bulkheads (B6). One compartment floods, the others stay dry and the boat floats ─────────────
export const BOAT = { x0: 100, x1: 890, y0: 650, y1: 1130, parts: [297, 495, 693] };
export const B = {
  id: 'B',
  bg(k) { topBand(k); bottomBands(k); },
  dyn(k, t, P) {
    waves24(k, 70, 880, 1050, P, 3);
    reveal(k, [60, 640, 920, 1130], rev(t, Q.hull6), () => {
      {
        const nPart = cnt(t, Q.parts6);
        const lvl = clamp((t - Q.flood6[0]) / (Q.flood6[1] - Q.flood6[0]));
        hull24(k, BOAT.x0, BOAT.y0, BOAT.x1, BOAT.y1, { parts: BOAT.parts.slice(0, nPart), flood: nPart >= 3 ? 1 : -1, level: lvl, P, hole: t >= Q.hole6 });
        // sacks in the dry compartments
        [0, 2, 3].forEach(c => { const xs = [BOAT.x0 + 70, ...BOAT.parts, BOAT.x1 - 70]; const cx = (xs[c] + xs[c + 1]) / 2 + (c === 0 ? 20 : 0); if (t >= Q.sacks6[c]) { sack24(k, cx - 30, BOAT.y1 - 12, .62); sack24(k, cx + 34, BOAT.y1 - 12, .62); } });
      }
    });
    [0, 2, 3].forEach((c, i) => { const xs = [BOAT.x0 + 70, ...BOAT.parts, BOAT.x1 - 70]; const cx = (xs[c] + xs[c + 1]) / 2; if (t >= Q.keep6[i]) reveal(k, [cx - 40, 520, cx + 40, 620], rev(t, [Q.keep6[i], Q.keep6[i] + .2]), () => checkMark(k, cx, 570, 28)); });
  },
  cam: t => push(30.62, 34.0, 1.0, 1.03, 540, 960, 995, 540)(t),
};

// ───────────── Z: the price (B6). Top: one team idle at its kiln (fans). Bottom: another team busy with sacks. A dashed arrow from the idle to the busy ends in a cross: cannot be borrowed ─────────────
export const Z = {
  id: 'Z',
  bg(k) { topBand(k); bottomBands(k); k.stroke([[90, 1002], [890, 1002]], LW, { taper: [0, 0] }); },
  dyn(k, t, P) {
    reveal(k, [70, 600, 460, 900], rev(t, Q.idle7), () => loThan24(k, 205, 880, .7, { P, glow: false, smoke: 0 }));
    seatsGrid(470, 100, 810, 56, 3, 2, 50).forEach(([x, y], i) => reveal(k, [x - 50, y - 130, x + 130, y + 8], rev(t, [Q.idle7[0] + i * .06, Q.idle7[0] + i * .06 + .22]), () => porter24(k, x + 22, y, .3, { pose: 'sit', team: 'R', fan: fanA(P, i), P: P + i })));
    reveal(k, [70, 1020, 360, 1292], rev(t, Q.busy7), () => { khoLuong13(k, 190, 1268, .5); });
    for (let i = 0; i < 8; i++) {
      const base = 350 + i * 66, ph = (t * 1.3 + i * .37) % 1, x = base + 22 * Math.sin(ph * Math.PI * 2);
      reveal(k, [x - 60, 1100, x + 60, 1290], rev(t, [Q.busy7[0] + i * .05, Q.busy7[0] + i * .05 + .22]), () => porter24(k, x, 1280 + bob(P + i), .3, { pose: 'walk', team: 'G', load: 'sack', P: P + i }));
    }
    if (t >= Q.noBorrow[0]) {
      reveal(k, [560, 900, 760, 1000], rev(t, Q.noBorrow), () => { for (let j = 0; j < 4; j++) dashedInk(k, 655, 905 + j * 25, 655, 905 + j * 25 + 15, 8, 15, 10); k.stroke([[625, 975], [655, 1008], [685, 975]], LT + 4); });
    }
    if (t >= Q.noX[0]) reveal(k, [610, 890, 710, 1000], rev(t, Q.noX), () => bigXR13(k, 618, 906, 692, 984, 12));
  },
  cam: t => push(33.95, 37.7, 1.0, 1.03, 540, 960, 995, 540)(t),
};

// ───────────── K: the closing print (B12). The kiln is still slow, but the granary team carries rice to the market ─────────────
export const K = {
  id: 'K',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 960, 121); cloud(k, 780, 520, 1.0); },
  dyn(k, t, P) {
    k.at(540, 640, 1.35, 1, () => farRoofs10(k, 280, 800, 640, 7), 540, 640);
    loThan24(k, 185, 1030, .95, { P, glow: false, smoke: 1 });
    seatsGrid(60, 92, 1035, 40, 3, 2, 46).forEach(([x, y], i) => porter24(k, x + 40, y, .36, { pose: 'sit', team: 'R', fan: i === 1 ? fanA(P, i) : null, P: P + i }));
    khoLuong13(k, 520, 1030, .5);
    stall5(k, 805, 1035, .36); put(k, 'baHai', 735, 1040 + bob(P), .5, 1);
    for (let i = 0; i < 4; i++) {
      const ph = (t * .75 + i * .25) % 1, x = lerp(560, 700, ph);
      porter24(k, x, 1050 + bob(P + i), .34, { pose: 'walk', dir: 1, team: 'G', load: 'sack', pole: true, P: P + i });
    }
  },
  cam: t => push(72.42, 75.4, 1.0, 1.02, 540, 960, 1000, 520)(t),
};

// ───────────── T: the teaser (B13). The market gate, ten pennants, the road packed with people ─────────────
export const CROWD15 = [['danNonLa', 1], ['danQuaiThao', -1], ['porter', 1], ['danNonLa', -1], ['porter', -1], ['danQuaiThao', 1], ['danNonLa', 1], ['porter', 1], ['danQuaiThao', -1], ['danNonLa', -1], ['porter', -1], ['danQuaiThao', 1], ['danNonLa', 1], ['porter', 1]];
export const T = {
  id: 'T',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1200, 131); },
  dyn(k, t, P) {
    for (let i = 0; i < 10; i++) {
      const x = 90 + i * 84, top = [600, 630, 580, 640, 595, 625, 585, 635, 600, 620][i];
      reveal(k, [x - 20, top - 20, x + 80, 1200], rev(t, [Q.flags15[i], Q.flags15[i] + .2]), () => flag24(k, x, 1200, top, i, [0, 3, -3][(P + i) % 3]));
    }
    reveal(k, [220, 800, 760, 1230], rev(t, Q.gate15), () => marketGate24(k, 490, 1215, 1.0));
    CROWD15.forEach(([who, dir], i) => {
      const row = i % 3, y = 1236 + row * 26, side = i % 2 ? 1 : -1, xt = 150 + (i * 59) % 700, xs = xt + side * 260;
      const u = rev(t, [Q.crowd15 + (i % 7) * .08, Q.crowd15 + (i % 7) * .08 + 1.0]);
      const x = lerp(xs, xt, ease(u)), a = clamp(u * 6);
      if (a <= 0) return;
      reveal(k, [x - 70, y - 220, x + 70, y + 12], a, () => { if (who === 'porter') porter24(k, x, y, .44, { pose: u < 1 ? 'walk' : 'stand', dir: side > 0 ? -1 : 1, pole: false, P: P + i }); else put(k, who, x, y + bob(P + i), .46, side > 0 ? -1 : 1); });
    });
  },
  cam: t => push(75.6, 78.4, 1.0, 1.03, 540, 960, 985, 540)(t),
};

export const FRONT = { H, S, V, N, C, G, B, Z, K, T };
