// Front sheets (the village prints) of ds29 "Làng ốm mà không ai biết". Each scene = { id, bg(k), dyn(k, t, P), cam(t), tags(c, t)? }.
//   bg  : drawn once into raw colour blocks (cached); dyn: drawn every 8 fps step over a copy of bg.   t is already quantised to 1/8 s; P = step % 3.
// Sheets: H the hook (the patrol says "all well" while the market queue stretches) · S the market is slow · V the round of the patrol (forge, granary, ferry) · C bà Hai waits ·
//         P1 Thầy Phúc takes the pulse of the village map · P2 stations with duty books and the ribboned letter · P3 the drum · R the route of a letter, stuck at the ferry ·
//         K the closing print (ferry mended, busy market) · T the teaser (the granary on fire at night).
// Colour rules: paper ground; yellow ONLY in the narrow strip of earth, the cast colours and the core of a flame; roofs red/teal.
import { lerp, clamp, ss, eio } from '/core/lib.js';
import { LW, LT, ell, q } from './kit.js';
import { FR, PAL } from './print.js';
import { CAST } from './cast.js';
import { Q } from './story.js';
import { topBand, bottomBands, sun, cloud } from './common.js';
import { reveal, qMark, pulseHand } from './props.js';
import { ground9, moon } from './props9.js';
import { hourglass, farRoofs10, penIcon } from './props10.js';
import { redRing13 } from './props13.js';
import { clockIcon, lantern } from './props4.js';
import { checkMark } from './props.js';
import { put, stall25, sack25, thung25, booth29, mapBoard29, ecg29, boat29, waves29, trong29, khoCay29, letterRibbon29, letterPlain29 } from './props29.js';
import { forgeBuilding, granaryHouse } from './props.js';

const rev = (t, [a, b]) => clamp((t - a) / (b - a));
const push = (a, b, s0, s1, fx = 540, fy = 960, fy1 = fy, fx1 = fx) => t => { const u = eio(clamp((t - a) / (b - a))); return { s: lerp(s0, s1, u), fx: lerp(fx, fx1, u), fy: lerp(fy, fy1, u) }; };
const bob = P => [0, -2, 0][P % 3];
const cnt = (t, arr, base = 0) => base + arr.filter(w => t >= w).length;
const lerpT = (t, a, b, x0, x1) => lerp(x0, x1, eio(clamp((t - a) / (b - a))));
const putO = (k, who, cx, by, s, dir, opt) => { k.opt = opt; CAST[who].draw(k, cx, by, s, dir); k.opt = {}; };
const FIG = (k, t, P, win, f, i = 0) => { const [who, x, by, s, dir] = f; reveal(k, [x - 120 * s * 1.5, by - 440 * s, x + 120 * s * 1.5, by + 10], rev(t, win), () => put(k, who, x, by + bob(P + i), s, dir)); };
const rope = (k, y0, x0, x1, sag = 24) => k.stroke(q([x0, y0], [(x0 + x1) / 2, y0 + sag], [x1, y0], 14), LT - .4, { taper: [.1, .1] });

// ───────────── H: the hook (B1). Anh Tuần smiles with his lantern; behind him the market queue stretches away ─────────────
const QH_BACK = [['danNonLa', 400], ['danQuaiThao', 460], ['danNonLa', 520], ['beHaiBui', 580], ['danQuaiThao', 640], ['danNonLa', 690]];
const QH_FRONT = [['danQuaiThao', 330], ['danNonLa', 410], ['danNonLa', 490], ['danQuaiThao', 570]];
export const H = {
  id: 'H',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1235, 71); },
  dyn(k, t, P) {
    reveal(k, [60, 760, 330, 1250], rev(t, Q.stall1), () => { stall25(k, 235, 1240, .66, 0); put(k, 'baHai', 245, 1214 + bob(P), .6, 1); });
    QH_BACK.forEach(([w, x], i) => { if (t >= Q.queue1[Math.min(i, 5)] - .0) FIG(k, t, P, [Q.queue1[Math.min(i, 5)], Q.queue1[Math.min(i, 5)] + .2], [w, x, 1204, .62, -1], i); });
    QH_FRONT.forEach(([w, x], i) => FIG(k, t, P, [Q.queue1[i] + .1, Q.queue1[i] + .3], [w, x, 1262, .78, -1], i + 2));
    reveal(k, [400, 620, 700, 900], rev(t, Q.glass1), () => hourglass(k, 520, 760, 1.3, 2));
    reveal(k, [560, 600, 900, 1300], rev(t, Q.anh1), () => put(k, 'anhTuan', 735, 1292 + bob(P), 1.24, 1));
  },
  cam: t => push(0, 2.64, 1.0, 1.04, 540, 960, 1030, 520)(t),
};

// ───────────── S: the market is slow (B2): the stall of bà Hai without business, customers wait ─────────────
export const S = {
  id: 'S',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1235, 81); cloud(k, 760, 560, .9); },
  dyn(k, t, P) {
    reveal(k, [90, 880, 900, 1030], rev(t, Q.roofs2), () => farRoofs10(k, 150, 850, 840, 6));
    reveal(k, [110, 640, 560, 1250], rev(t, Q.stall2), () => { stall25(k, 330, 1240, .9, 0); thung25(k, 240, 1240 - 190 * .9, .55); });
    reveal(k, [200, 760, 460, 1250], rev(t, Q.hai2), () => put(k, 'baHai', 345, 1218 + bob(P), .84, 1));
    [['danNonLa', 605, .84], ['danQuaiThao', 690, .84], ['danNonLa', 765, .84], ['beHaiBui', 825, .7]].forEach(([w, x, s], i) => FIG(k, t, P, [Q.cust2[i], Q.cust2[i] + .25], [w, x, 1262, s, -1], i));
    reveal(k, [560, 560, 860, 800], rev(t, Q.glass2), () => hourglass(k, 700, 680, 1.3, 2));
  },
  cam: t => push(2.94, 6.78, 1.0, 1.03, 540, 960, 1000, 540)(t),
};

// ───────────── V: the round of the patrol (B3): forge, granary, ferry; every house has a lit lantern and a person ─────────────
export const V = {
  id: 'V',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1235, 91); },
  dyn(k, t, P) {
    reveal(k, [60, 900, 940, 1000], rev(t, Q.rope3), () => rope(k, 800, 80, 880, 26));
    reveal(k, [60, 1000, 330, 1250], rev(t, Q.forge3), () => { forgeBuilding(k, 185, 1226, .95, P, { fire: true }); putO(k, 'bacThiet', 315, 1232, .6, -1, {}); });
    reveal(k, [330, 1000, 720, 1250], rev(t, Q.kho3), () => { granaryHouse(k, 540, 1224, .62); put(k, 'chuTao', 540, 1232 + bob(P), .56, 1); });
    reveal(k, [650, 1050, 890, 1260], rev(t, Q.ben3), () => { waves29(k, 680, 870, 1236, 3, 24, P); boat29(k, 770, 1252, .52, { oars: 2, load: 1 }); put(k, 'danNonLa', 700, 1236 + bob(P + 1), .56, 1); });
    [[185, 0], [540, 1], [790, 2]].forEach(([x, i]) => { if (t >= Q.lamp3[i]) reveal(k, [x - 60, 790, x + 60, 960], rev(t, [Q.lamp3[i], Q.lamp3[i] + .2]), () => lantern(k, x, 812, 14, .85)); });
    [[185, 0], [540, 1], [790, 2]].forEach(([x, i]) => { if (t >= Q.ok3[i]) reveal(k, [x - 60, 670, x + 60, 770], rev(t, [Q.ok3[i], Q.ok3[i] + .2]), () => checkMark(k, x, 715, 36)); });
    // Anh Tuần: walks to the forge, the granary, the ferry; at the end he stops and reports
    const [a0, a1, a2, a3, a4] = Q.anhWalk;
    const x = t < a1 ? lerpT(t, a0, a1, 100, 250) : t < a2 ? lerpT(t, a1, a2, 250, 560) : t < a3 ? lerpT(t, a2, a3, 560, 665) : 665;
    const moving = t < a3 + .05;
    if (t >= a0) put(k, 'anhTuan', x, 1300 + (moving ? bob(P) * 2 : bob(P)), .88, 1);
  },
  cam: t => push(7.08, 12.12, 1.0, 1.03, 540, 960, 1000, 540)(t),
};

// ───────────── C: bà Hai waits from morning to noon (B4); nobody knows where the slowness is ─────────────
export const C = {
  id: 'C',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1240, 111); },
  dyn(k, t, P) {
    const u = rev(t, Q.sun4);
    sun(k, lerp(170, 700, u), lerp(680, 560, Math.sin(u * Math.PI / 2)), 40, P, 14);
    reveal(k, [60, 780, 640, 1250], rev(t, Q.stall4), () => stall25(k, 340, 1244, 1.0, 0));
    reveal(k, [200, 820, 460, 1250], rev(t, Q.hai4), () => putO(k, 'baHai', 345, 1230 + bob(P), .96, 1, { shade: true }));
    reveal(k, [540, 660, 800, 900], rev(t, Q.glass4), () => hourglass(k, 640, 770, 1.0, 3 - Math.min(2, Math.floor(rev(t, [13.0, 14.0]) * 3))));
    [['danNonLa', 665, 1, -1], ['danQuaiThao', 745, 1, -1], ['beHaiBui', 815, 1, -1]].forEach(([w, x, , dir], i) => FIG(k, t, P, [Q.vill4[i], Q.vill4[i] + .25], [w, x, 1262, .8, dir], i));
    Q.q4.forEach((tt, i) => { if (t >= tt) reveal(k, [[665, 745, 815][i] - 40, 780, [665, 745, 815][i] + 40, 870], rev(t, [tt, tt + .2]), () => qMark(k, [665, 745, 815][i], 850, 1.15)); });
  },
  cam: t => push(12.42, 15.46, 1.0, 1.03, 540, 960, 1000, 540)(t),
};

// ───────────── P1: Thầy Phúc takes the pulse of the village (miniature map); a station counts jobs and the wait (B5, first half) ─────────────
export const P1 = {
  id: 'P1',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1245, 121); },
  dyn(k, t, P) {
    reveal(k, [60, 780, 340, 1260], rev(t, Q.phuc1), () => put(k, 'thayPhuc', 180, 1262 + bob(P), 1.1, 1));
    reveal(k, [380, 880, 700, 1260], rev(t, Q.map1), () => mapBoard29(k, 400, 940, 680, 1120, { lit: -1 }));
    const e = cnt(t, Q.ecg1);
    if (e > 0) reveal(k, [380, 740, 720, 900], rev(t, [Q.ecg1[0], Q.ecg1[0] + .3]), () => ecg29(k, 390, 830, 280, Math.min(e, 3), 44));
    reveal(k, [690, 960, 910, 1260], rev(t, Q.booth1), () => booth29(k, 790, 1248, .86, { board: cnt(t, Q.tally1), lamp: false }));
    reveal(k, [700, 760, 900, 1000], rev(t, Q.glass1b), () => hourglass(k, 790, 880, .75, 3 - Math.min(2, Math.floor(rev(t, [19.71, 20.5]) * 3))));
  },
  cam: t => push(15.76, 20.6, 1.0, 1.02, 540, 960, 1000, 520)(t),
};

// ───────────── P2: three stations, each with a duty book; a letter tied with the ribbon passes through them (B5, middle) ─────────────
export const P2 = {
  id: 'P2',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1245, 131); },
  dyn(k, t, P) {
    const XS = [175, 480, 785], passed = i => t >= Q.passP2[i];
    XS.forEach((x, i) => reveal(k, [x - 130, 960, x + 130, 1262], rev(t, [Q.boothP2[i], Q.boothP2[i] + .2]), () => {
      booth29(k, x, 1248, .95, { book: t >= Q.bookP2[i] ? (passed(i) ? 3 : 1) : 0, pen: t >= Q.penP2[i] ? 1 : 0, lamp: false });
    }));
    // the duty book, open and big: event + time per line (printed one by one), gone when the letter comes
    if (t >= Q.bookP2[0] && t < Q.letterP2[0] - .05) {
      const rr = Math.min(rev(t, [Q.bookP2[0], Q.bookP2[0] + .3]), 1 - rev(t, [Q.letterP2[0] - .25, Q.letterP2[0] - .05]));
      reveal(k, [250, 560, 830, 960], rr, () => {
        k.rect(262, 600, 534, 930, null, { w: LW, sharp: true }); k.rect(546, 600, 818, 930, null, { w: LW, sharp: true });
        k.rect(530, 596, 550, 934, 'R', { w: LT, sharp: true });
        [Q.rowsBook[0], Q.rowsBook[1], Q.rowsBook[2], Q.rowsBook[3]].forEach((tt, i) => {
          if (t < tt) return; const pg = i < 2 ? 0 : 1, y = 660 + (i % 2) * 120 + (i >= 2 ? 0 : 0), x0 = 290 + pg * 284;
          k.shape(ell(x0 + 26, y, 24, 24, 14), null, { w: LT + 1 }); k.stroke([[x0 + 26, y], [x0 + 26, y - 14]], LT); k.stroke([[x0 + 26, y], [x0 + 38, y + 5]], LT);
          k.stroke([[x0 + 70, y - 10], [x0 + 232, y - 10]], LT + 1.5); k.stroke([[x0 + 70, y + 14], [x0 + 190, y + 14]], LT + 1.5);
        });
      });
    }
    // the letter with the ribbon, big and above the stations, then travelling
    if (t >= Q.letterP2[0]) {
      const x = t < Q.passP2[0] ? 175 : t < Q.passP2[1] ? lerpT(t, Q.passP2[0], Q.passP2[1], 175, 480) : lerpT(t, Q.passP2[1], Q.passP2[2], 480, 785);
      reveal(k, [x - 150, 560, x + 150, 880], rev(t, Q.letterP2), () => letterRibbon29(k, x, 700 + bob(P) * 2, 2.4, -.08));
    }
    [0, 1, 2].forEach(i => { if (passed(i)) reveal(k, [XS[i] - 60, 880, XS[i] + 60, 960], rev(t, [Q.passP2[i], Q.passP2[i] + .2]), () => checkMark(k, XS[i], 925, 30)); });
  },
  cam: t => push(20.6, 26.2, 1.0, 1.02, 540, 960, 1000, 540)(t),
};

// ───────────── P3: Anh Tuần and the drum; villagers waiting; every station writes more (B5, end) ─────────────
export const P3 = {
  id: 'P3',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1245, 141); },
  dyn(k, t, P) {
    reveal(k, [60, 820, 300, 1262], rev(t, Q.anhP3), () => put(k, 'anhTuan', 175, 1268 + bob(P), 1.1, 1));
    const hit = t >= Q.hitP3[0] && t < Q.hitP3[1] ? Math.floor(t * 4) % 2 : 0, waves = t >= Q.hitP3[0] ? 1 + (Math.floor(t * 4) % 2) : 0;
    reveal(k, [260, 980, 540, 1262], rev(t, Q.trongP3), () => trong29(k, 420, 1256, 1.15, { hit, waves }));
    [['danNonLa', 635, -1], ['danQuaiThao', 725, -1], ['beHaiBui', 805, -1]].forEach(([w, x, d], i) => FIG(k, t, P, [Q.villP3[0] + i * .12, Q.villP3[0] + i * .12 + .25], [w, x, 1272, .76, d], i));
    if (t >= Q.glassP3[0]) reveal(k, [600, 740, 880, 960], rev(t, [Q.glassP3[0], Q.glassP3[0] + .3]), () => hourglass(k, 730, 850, 1.0, 3 - Math.min(2, Math.floor(rev(t, Q.glassP3) * 3))));
  },
  cam: t => push(26.2, 28.95, 1.0, 1.02, 540, 960, 1000, 520)(t),
};

// ───────────── P4: every station writes more (B5, last words) ─────────────
export const P4 = {
  id: 'P4',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1245, 145); },
  dyn(k, t, P) {
    [170, 470, 770].forEach((x, i) => booth29(k, x, 1248, .95, { book: 2 + (t >= Q.penP4[i] ? 2 : 0), pen: t >= Q.penP4[i] ? 1 : 0, board: 3 }));
    // the big duty book fills up: more and more lines, every station writes
    k.rect(262, 610, 534, 960, null, { w: LW, sharp: true }); k.rect(546, 610, 818, 960, null, { w: LW, sharp: true }); k.rect(530, 606, 550, 964, 'R', { w: LT, sharp: true });
    Q.rowsP4.forEach((tt, i) => {
      if (t < tt) return; const pg = i < 3 ? 0 : 1, y = 690 + (i % 3) * 100, x0 = 290 + pg * 284;
      reveal(k, [x0 - 10, y - 40, x0 + 250, y + 40], rev(t, [tt, tt + .2]), () => {
        k.shape(ell(x0 + 26, y, 24, 24, 14), null, { w: LT + 1 }); k.stroke([[x0 + 26, y], [x0 + 26, y - 14]], LT); k.stroke([[x0 + 26, y], [x0 + 38, y + 5]], LT);
        k.stroke([[x0 + 70, y - 10], [x0 + 232, y - 10]], LT + 1.5); k.stroke([[x0 + 70, y + 14], [x0 + 190, y + 14]], LT + 1.5);
      });
    });
  },
  cam: t => push(28.9, 30.6, 1.0, 1.02, 540, 960, 1000, 520)(t),
};

// ───────────── R: the route of a letter (B6): booth, booth, then stuck at the ferry; the ferry has one oar ─────────────
export const TRAIL = [[180, 860], [240, 800], [310, 765], [390, 765], [460, 790], [515, 835], [550, 890], [565, 960]];
export const R = {
  id: 'R',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1100, 151); },
  dyn(k, t, P) {
    [180, 405].forEach((x, i) => reveal(k, [x - 130, 780, x + 130, 1120], rev(t, [Q.boothR[i], Q.boothR[i] + .2]), () => booth29(k, x, 1108, .95, { book: 2, board: 0 })));
    reveal(k, [540, 800, 890, 1160], rev(t, Q.benR), () => { waves29(k, 560, 860, 1052, 4, 24, P); boat29(k, 715, 1124, .86, { oars: 1, load: t >= Q.loadR[0] ? 2 : 0 }); });
    // dotted trail of the letter (red dots), the letter at its head
    const n = cnt(t, Q.trail);
    for (let i = 0; i < Math.min(n, TRAIL.length); i++) k.dot('R', TRAIL[i][0], TRAIL[i][1], 10);
    const li = Math.min(n, TRAIL.length) - 1;
    if (li >= 0 && t < Q.pileR[0] + .25) letterRibbon29(k, TRAIL[li][0], TRAIL[li][1] - 80 + bob(P) * 2, 1.5, -.1);
    // the letters pile up at the ferry landing
    [[470, 1090, .1], [520, 1094, -.12], [570, 1090, .08]].forEach(([x, y, r], i) => { if (t >= Q.pileR[i]) reveal(k, [x - 70, y - 130, x + 70, y + 90], rev(t, [Q.pileR[i], Q.pileR[i] + .2]), () => letterRibbon29(k, x, y - 40 - i * 36, 1.25, r)); });
    if (t >= Q.pileR[0]) reveal(k, [420, 560, 640, 780], rev(t, [Q.pileR[0], Q.pileR[0] + .3]), () => hourglass(k, 520, 660, 1.1, 2));
    if (t >= Q.ringR[0] && t < Q.ringOar[0]) redRing13(k, 650, 985, 250, 165, rev(t, Q.ringR), 9);
    if (t >= Q.ringOar[0] && t < Q.ringOff) redRing13(k, 650, 1062, 95, 85, rev(t, Q.ringOar), 9);
  },
  cam: t => push(30.87, 36.3, 1.0, 1.02, 540, 960, 1000, 560)(t),
};

// ───────────── K: the closing print (B12): the ferry is mended (two oars, full of letters), the market is busy ─────────────
export const K = {
  id: 'K',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 955, 161); },
  dyn(k, t, P) {
    reveal(k, [60, 520, 420, 1030], rev(t, Q.stall12), () => { stall25(k, 300, 1012, .9, 0); put(k, 'baHai', 312, 992 + bob(P), .82, 1); sack25(k, 170, 1012 - 190 * .9, .42, 0, false); sack25(k, 440, 1012 - 190 * .9, .42, 0, false); });
    [['danNonLa', 585, -1], ['danQuaiThao', 650, 1], ['beHaiBui', 700, -1]].forEach(([w, x, d], i) => FIG(k, t, P, [Q.cust12[i], Q.cust12[i] + .25], [w, x, 1022, .66, d], i));
    reveal(k, [650, 700, 890, 1080], rev(t, Q.boat12), () => { waves29(k, 700, 860, 965, 3, 22, P); boat29(k, 765, 1042, .52, { oars: 2, load: 4 }); });
  },
  cam: t => push(72.25, 75.4, 1.0, 1.02, 540, 960, 1000, 520)(t),
};

// ───────────── T: the teaser (B13). Night: the granary is on fire, the drum is beaten ─────────────
export const T = {
  id: 'T',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1100, 171); },
  dyn(k, t, P) {
    reveal(k, [40, 400, 700, 1120], rev(t, Q.tease), () => khoCay29(k, 350, 1100, 1.15, P, { fire: t >= Q.flame13[0] }));
    if (t >= Q.moon13[0]) reveal(k, [660, 540, 910, 780], rev(t, Q.moon13), () => { moon(k, 820, 650, 56); [[690, 590], [900, 620], [860, 740], [750, 700], [650, 640]].forEach(([x, y]) => k.dot('K', x, y, 4)); });
    reveal(k, [650, 860, 900, 1120], rev(t, Q.drum13), () => trong29(k, 765, 1106, .8, { hit: Math.floor(t * 6) % 2, waves: 1 }));
  },
  cam: t => push(75.7, 77.75, 1.0, 1.04, 540, 960, 1000, 520)(t),
};

export const FRONT = { H, S, V, C, P1, P2, P3, P4, R, K, T };
