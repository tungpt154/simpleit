// Front sheets (the village prints) of ds20 "Lò rèn làm đủ thứ". Each scene = { id, bg(k), dyn(k, t, P), cam(t), tags(c, t)? }.
//   bg  : drawn once into raw colour blocks (cached); dyn: drawn every 8 fps step over a copy of bg.   t is already quantised to 1/8 s; P = step % 3.
//   tags: drawn onto the finished sheet every frame (set by main.js: the words printed on the sheet).
// Sheets: H the hook (cold forge, steam, a cracked pot) · S the forge works (four heaps) · V the crew close together · N the village grows (more fire for the pot, the mold, the cracked knife) ·
//         C the two halves (the wait / the wall of molds) · G the workshop in section · K the closing print · T the teaser (seven guild signs, an anvil on a pole).
// Colour rules (storyboard): paper ground; yellow ONLY in the narrow strip of earth, the cast colours and the core of a flame; forge walls / roofs teal, pots / hinges black.
import { lerp, clamp, ss, eio } from '/core/lib.js';
import { LW, LT, ell, q } from './kit.js';
import { FR, PAL } from './print.js';
import { CAST } from './cast.js';
import { Q } from './story.js';
import { topBand, bottomBands } from './common.js';
import { reveal, qMark } from './props.js';
import { ground9, dashedGhostArrow } from './props9.js';
import { hourglass, arrow10, farRoofs10 } from './props10.js';
import { panel13, redRing13 } from './props13.js';
import { thickPoly } from './props4.js';
import {
  icon20, crack20, heap20, forge20, fire20, steam20, heat20, mold20, wallMolds20, bubble20, sign20, carryAnvil20,
  xShell, xWall, xSign, xItem, xMallet, xHearth, xFire, xOwn, xBox, xuong20,
} from './props20.js';

const rev = (t, [a, b]) => clamp((t - a) / (b - a));
const push = (a, b, s0, s1, fx = 540, fy = 960, fy1 = fy, fx1 = fx) => t => { const u = eio(clamp((t - a) / (b - a))); return { s: lerp(s0, s1, u), fx: lerp(fx, fx1, u), fy: lerp(fy, fy1, u) }; };
const bob = P => [0, -2, 0][P % 3];
const cnt = (t, arr, base = 0) => base + arr.filter(w => t >= w).length;
const stepX = (t, times, xs) => xs[cnt(t, times)];        // position after `n` step times has passed (xs has times.length + 1 entries)
const put = (k, who, cx, by, s, dir = 1) => { k.opt = {}; CAST[who].draw(k, cx, by, s, dir); };

// ───────────── H: the hook (B1). The forge is cold and steaming, Bác Thiết sits with folded arms, a cracked pot, the other goods lie half made ─────────────
export const H = {
  id: 'H',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1230, 71); },
  dyn(k, t, P) {
    forge20(k, 300, 1238, 1.6, { steam: true, P });
    icon20(k, 'knife', 100, 1176, .55); icon20(k, 'hoe', 98, 1226, .55);
    icon20(k, 'pot', 612, 1186, 1.5);
    if (t >= Q.crack1[0]) crack20(k, 612 + 8, 1186 + 4, 1.5);
    icon20(k, 'hinge', 505, 1236, .45);
    put(k, 'bacThietSit', 792, 1246 + bob(P), .75, -1);
  },
  cam: t => push(0, 2.3, 1.0, 1.05, 540, 960, 1010, 540)(t),
};

// ───────────── S: the forge works (B2). Fire in the forge, Bác Thiết at the anvil side, four heaps of goods arrive one by one ─────────────
export const S = {
  id: 'S',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1235, 81); },
  dyn(k, t, P) {
    reveal(k, [60, 880, 480, 1250], rev(t, Q.forge2), () => forge20(k, 285, 1240, 1.9, { fire: 1, P }));
    reveal(k, [380, 800, 600, 1250], rev(t, Q.thiet2), () => put(k, 'bacThiet', 560, 1245 + bob(P), 1.0, -1));
    const H4 = [['knife', 705, 1080], ['hoe', 835, 1080], ['pot', 705, 1240], ['hinge', 835, 1240]];
    H4.forEach(([kind, x, y], i) => reveal(k, [x - 90, y - 110, x + 90, y + 14], rev(t, [Q.heap2[i], Q.heap2[i] + .25]), () => heap20(k, kind, x, y, .9)));
  },
  cam: t => push(2.54, 7.8, 1.0, 1.03, 540, 960, 1000, 540)(t),
};

// ───────────── V: the crew close together (B3). Three at the forge, an iron bar goes from hand to hand ─────────────
export const V = {
  id: 'V',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1230, 91); },
  dyn(k, t, P) {
    reveal(k, [60, 880, 380, 1250], rev(t, Q.forge3), () => forge20(k, 250, 1238, 1.7, { fire: 1, P }));
    reveal(k, [380, 900, 800, 1250], rev(t, Q.crew3), () => {
      put(k, 'danNonLa', 480, 1242 + bob(P + 1), .85, 1);
      put(k, 'bacThiet', 610, 1245 + bob(P), .95, 1);
      put(k, 'danNonLa', 750, 1242 + bob(P + 2), .85, -1);
    });
    if (t >= Q.crew3[1]) {
      const x = stepX(t, Q.bar3, [530, 530, 610, 690]), y = 1000;
      k.stroke([[x - 52, y + 6], [x + 52, y - 6]], LT + 7, { taper: [.1, .1] });
      k.dot('R', x + 54, y - 6, 9);
    }
  },
  cam: t => push(8.04, 9.94, 1.0, 1.03, 540, 960, 1000, 540)(t),
};

// ───────────── N: the village grows (B4). More roofs; more fire for the pot means the whole forge burns; a new mold, and the knife batch cracks ─────────────
export const ITEM4 = { pot: 590, knife: 690, hoe: 790, hinge: 880, y: 1205 };
export const N = {
  id: 'N',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1235, 101); },
  dyn(k, t, P) {
    const nr = t >= Q.roofs4[2] ? 8 : t >= Q.roofs4[1] ? 5 : t >= Q.roofs4[0] ? 3 : 0;
    if (nr) farRoofs10(k, 90, 880, 700, nr);
    const big = t >= Q.big4[0];
    reveal(k, [60, 880, 400, 1250], rev(t, Q.forge4), () => {
      forge20(k, 265, 1240, 1.8, { fire: big ? 2 : 1, P });
      put(k, 'bacThiet', 500, 1245 + bob(P), .8, -1);
    });
    const ri = rev(t, Q.items4), y = ITEM4.y;
    reveal(k, [480, 1090, 910, 1250], ri, () => {
      icon20(k, 'pot', ITEM4.pot, y, .65); icon20(k, 'knife', ITEM4.knife, y, .65); icon20(k, 'hoe', ITEM4.hoe, y, .65);
      if (t < Q.mold4[0]) icon20(k, 'hinge', ITEM4.hinge, y, .65);
    });
    if (t >= Q.up4[0] && t < Q.big4[0] + .6) reveal(k, [550, 1000, 630, 1150], rev(t, Q.up4), () => arrow10(k, ITEM4.pot, 1150, ITEM4.pot, 1040, 9));
    if (t >= Q.heat4[0]) { heat20(k, 540, 900, 1100, P); }
    if (t >= Q.mold4[0]) reveal(k, [770, 1090, 930, 1250], rev(t, Q.mold4), () => mold20(k, ITEM4.hinge, 1240, .72));
    if (t >= Q.link4[0]) reveal(k, [670, 1110, 830, 1190], rev(t, Q.link4), () => dashedGhostArrow(k, 800, 1160, 690, 1160, 6));
    if (t >= Q.crack4[0]) crack20(k, ITEM4.knife + 4, y - 2, .85, false);
  },
  cam: t => push(10.18, 15.6, 1.0, 1.03, 540, 960, 1010, 540)(t),
};

// ───────────── C: the two halves (B5). Left: the forge is cold, bà Hai waits for her knife; right: a wall of molds, the new hand has to learn them all ─────────────
export const PNL = { L: { x0: 70, y0: 600, x1: 570, y1: 1290 }, R: { x0: 590, y0: 600, x1: 900, y1: 1290 } };
export const BUB5 = { cx: 460, cy: 880, w: 210, h: 124, tx: 488, ty: 1030 };
export const C = {
  id: 'C',
  bg(k) { topBand(k); bottomBands(k); },
  dyn(k, t, P) {
    const rp = rev(t, Q.panels5);
    reveal(k, [60, 590, 910, 1300], rp, () => {
      panel13(k, PNL.L); panel13(k, PNL.R);
      k.rect(PNL.L.x0 + 10, 1238, PNL.L.x1 - 10, 1280, 'Y', { line: false }); k.rect(PNL.R.x0 + 10, 1238, PNL.R.x1 - 10, 1280, 'Y', { line: false });
    });
    reveal(k, [80, 780, 320, 1250], rev(t, Q.forge5), () => forge20(k, 170, 1245, .95, { steam: true, P }));
    reveal(k, [250, 1100, 350, 1250], rev(t, Q.pot5), () => { icon20(k, 'pot', 300, 1218, .8); crack20(k, 304, 1222, .8); });
    reveal(k, [330, 1000, 450, 1250], rev(t, Q.thiet5), () => put(k, 'bacThietSit', 390, 1252 + bob(P), .5, -1));
    reveal(k, [420, 1000, 560, 1250], rev(t, Q.hai5), () => put(k, 'baHai', 490, 1245 + bob(P + 1), .5, -1));
    if (t >= Q.bub5[0]) reveal(k, [BUB5.cx - 120, BUB5.cy - 70, BUB5.cx + 120, BUB5.ty + 8], rev(t, Q.bub5), () => { bubble20(k, BUB5.cx, BUB5.cy, BUB5.w, BUB5.h, BUB5.tx, BUB5.ty); icon20(k, 'knife', BUB5.cx, BUB5.cy, .8); });
    const hs = t >= Q.hg5[0] ? [3, 2, 1, 0][cnt(t, Q.hg5) - 1] : -1;
    if (hs >= 0) hourglass(k, 520, 740, .55, hs);
    const rows = cnt(t, Q.wall5);
    if (rows > 0) wallMolds20(k, 618, 640, 2, 4, 120, 92, rows * 2);
    reveal(k, [650, 960, 880, 1250], rev(t, Q.new5), () => put(k, 'danNonLa', 760, 1247 + bob(P), .55, -1));
    if (t >= Q.qm5[0]) reveal(k, [720, 1000, 800, 1100], rev(t, Q.qm5), () => qMark(k, 765, 1010, .9));
  },
  cam: t => push(15.84, 20.0, 1.0, 1.02, 540, 960, 985, 548)(t),
};

// ───────────── G: the workshop in section (B6) ─────────────
export const WS = { ox: 70, oy: 940, s: 1 };
export const G = {
  id: 'G',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1040, 111); },
  dyn(k, t, P) {
    const o = { ...WS, P, own: t >= Q.own6[0] ? (t >= Q.chim6[0] ? 2 : 1) : 0 };
    reveal(k, xBox(o, -70, -470, 760, 20), rev(t, Q.shell6), () => xShell(k, o));
    if (t >= Q.hearth6[0]) reveal(k, xBox(o, -20, 10, 710, 104), rev(t, Q.hearth6), () => xHearth(k, o, t >= Q.seam6[0]));
    [0, 1, 2].forEach(i => { if (t >= Q.items6[0]) reveal(k, xBox(o, BAY_X[i] - 20, -90, BAY_X[i] + 220, 0), rev(t, Q.items6), () => xItem(k, o, i)); });
    [0, 1].forEach(i => { if (t >= Q.walls6[i]) reveal(k, xBox(o, 200 + 234 * i, -360, 260 + 234 * i, 4), rev(t, [Q.walls6[i], Q.walls6[i] + .25]), () => xWall(k, o, i, t >= Q.doors6[i])); });
    [0, 1, 2].forEach(i => { if (t >= Q.signs6[i]) reveal(k, xBox(o, BAY_X[i] + 40, -340, BAY_X[i] + 190, -240), rev(t, [Q.signs6[i], Q.signs6[i] + .2]), () => xSign(k, o, i)); });
    if (t >= Q.hearth6[1]) {
      const mode = t >= Q.fireOff6 && t < Q.fireOn6 ? 'off' : 'on';
      xFire(k, o, mode, t >= Q.seam6[0]);
    }
    if (t >= Q.mallet6[0] && t < Q.fireOn6 + .4) reveal(k, xBox(o, 360, -180, 480, -60), rev(t, Q.mallet6), () => xMallet(k, o));
    if (o.own >= 1) reveal(k, xBox(o, 480, -300, 700, 4), rev(t, Q.own6), () => xOwn(k, o, o.own));
    if (t >= Q.lash6[0]) { const n = cnt(t, Q.lash6); LASH.slice(0, n).forEach(([x, y]) => lashing20(k, o, x, y)); }
    // the worker who goes through the door, and Bác Thiết at the right end
    if (t >= Q.worker6[0]) {
      const x = stepX(t, Q.walk6.slice(0, 4), [190, 235, 285, 345, 415]);
      reveal(k, [x - 60, 700, x + 60, 950], rev(t, [Q.worker6[0], Q.worker6[1]]), () => put(k, 'danNonLa', x, 936 + bob(P + 1), .5, 1));
    }
    reveal(k, [760, 900, 940, 1150], rev(t, Q.thiet6), () => put(k, 'bacThiet', 850, 1132 + bob(P), .5, -1));
  },
  cam: t => push(20.3, 32.1, 1.0, 1.02, 540, 960, 985, 560)(t),
};
const BAY_X = [0, 234, 468];
// rope lashings on the partitions (positions in the workshop's local frame)
const LASH = [[227, -250], [227, -110], [461, -250], [461, -110]];
function lashing20(k, o, x, y) {
  k.at(o.ox, o.oy, o.s, 1, () => { k.stroke([[x - 14, y - 12], [x + 14, y + 12]], LT + 3); k.stroke([[x + 14, y - 12], [x - 14, y + 12]], LT + 3); k.stroke([[x - 16, y], [x + 16, y]], LT + 1); });
}

// ───────────── K: the closing print (B14). The workshop in bays, even fire, the pot bay with its own forge and chimney ─────────────
export const WK = { ox: 130, oy: 858, s: .8 };
export const K = {
  id: 'K',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 940, 121); },
  dyn(k, t, P) {
    const o = { ...WK, P, own: 2, fire: 'on' };
    xuong20(k, o);
    put(k, 'danNonLa', 130 + 110 * .8, 855 + bob(P + 1), .42, 1);
    put(k, 'danNonLa', 130 + 400 * .8, 855 + bob(P + 2), .42, -1);
    put(k, 'bacThiet', 830, 1042 + bob(P), .55, -1);
    // the seal of the series in the corner of the print
  },
  cam: t => push(72.62, 76.5, 1.0, 1.02, 540, 960, 1000, 520)(t),
};

// ───────────── T: the teaser (B15). Guild signs sprout across the hamlets; two bearers carry an anvil on a pole ─────────────
export const SIGNS15 = { xs: [120, 238, 356, 474, 592, 710, 828], top: [860, 800, 880, 790, 850, 810, 870], kinds: ['knife', 'hoe', 'pot', 'hinge', 'nail', 'hammer', 'tongs'] };
export const T = {
  id: 'T',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1230, 131); },
  dyn(k, t, P) {
    reveal(k, [60, 600, 900, 760], rev(t, Q.tease), () => farRoofs10(k, 90, 880, 610, 9));
    SIGNS15.xs.forEach((x, i) => {
      const top = SIGNS15.top[i];
      reveal(k, [x - 70, top - 20, x + 70, 1240], rev(t, [Q.signs15[i], Q.signs15[i] + .25]), () => sign20(k, x, 1232, top, SIGNS15.kinds[i], 100, 88));
    });
    const xa = stepX(t, Q.walk15, [1010, 930, 850, 770, 690, 610, 530, 450, 370]), xb = xa + 250, sw = [0, -3, 2][P % 3];
    reveal(k, [200, 900, 1100, 1250], rev(t, Q.tease), () => {
      put(k, 'danNonLa', xa, 1246 + bob(P), .5, -1); put(k, 'danQuaiThao', xb, 1246 + bob(P + 1), .5, -1);
      carryAnvil20(k, xa + 4, xb - 4, 1124, sw);
    });
  },
  cam: t => push(76.5, 78.9, 1.0, 1.03, 540, 960, 985, 560)(t),
};

export const FRONT = { H, S, V, N, C, G, K, T };
