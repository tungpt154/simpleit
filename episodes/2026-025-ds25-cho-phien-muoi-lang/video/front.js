// Front sheets (the village prints) of ds25 "Chợ phiên mười làng". Each scene = { id, bg(k), dyn(k, t, P), cam(t), tags(c, t)? }.
//   bg  : drawn once into raw colour blocks (cached); dyn: drawn every 8 fps step over a copy of bg.   t is already quantised to 1/8 s; P = step % 3.
//   tags: drawn onto the finished sheet every frame (set by main.js: the words printed on the sheet).
// Sheets: H the hook (the crowd jams the gate, the stall is pushed over) · S the street fills, ten flags · V the normal market (in, buy, out) · N ten times the people, the gate jams ·
//         C one group fills the stall, the others wait · G the bamboo tube of tokens at the gate · K the closing print (the gate open, an even stream) · T the teaser (courtyard, the empty rice pot).
// Colour rules (storyboard): paper ground; yellow ONLY in the narrow strip of earth, the cast colours and the core of a flame; gate roofs red, stall roofs and bamboo teal.
import { lerp, clamp, ss, eio } from '/core/lib.js';
import { LW, LT, ell, q } from './kit.js';
import { FR, PAL } from './print.js';
import { CAST } from './cast.js';
import { Q } from './story.js';
import { topBand, bottomBands, bamboo, dinh } from './common.js';
import { reveal, qMark } from './props.js';
import { ground9 } from './props9.js';
import { hourglass, arrow10, farRoofs10 } from './props10.js';
import { redRing13 } from './props13.js';
import { put, gateCho25, phuon25, sack25, thung25, stall25, counterPt, ganh25, tube25, tok25, board25, mam25, noiCom25 } from './props25.js';

const rev = (t, [a, b]) => clamp((t - a) / (b - a));
const push = (a, b, s0, s1, fx = 540, fy = 960, fy1 = fy, fx1 = fx) => t => { const u = eio(clamp((t - a) / (b - a))); return { s: lerp(s0, s1, u), fx: lerp(fx, fx1, u), fy: lerp(fy, fy1, u) }; };
const bob = P => [0, -2, 0][P % 3];
const cnt = (t, arr, base = 0) => base + arr.filter(w => t >= w).length;
const lerpT = (t, a, b, x0, x1) => lerp(x0, x1, eio(clamp((t - a) / (b - a))));
// a figure that appears with the sweep reveal: [who, x, by, s, dir]
const FIG = (k, t, P, win, f, i = 0) => { const [who, x, by, s, dir] = f; reveal(k, [x - 120 * s * 1.5, by - 440 * s, x + 120 * s * 1.5, by + 10], rev(t, win), () => put(k, who, x, by + bob(P + i), s, dir)); };

// ───────────── H: the hook (B1). Everybody pushes into the gate, poles cross, the stall is shoved over and the sacks fall ─────────────
const CROWD_H = [   // back row then front row: [who, x, by, s, dir]
  ['danNonLa', 470, 1212, .56, 1], ['danQuaiThao', 570, 1214, .56, -1], ['danNonLa', 670, 1212, .56, 1], ['danQuaiThao', 770, 1214, .56, -1], ['beHaiBui', 860, 1212, .56, -1],
  ['danNonLa', 420, 1256, .7, 1], ['danQuaiThao', 540, 1258, .7, -1], ['danNonLa', 650, 1256, .7, 1], ['danNonLa', 760, 1258, .7, -1],
];
export const H = {
  id: 'H',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1235, 71); },
  dyn(k, t, P) {
    phuon25(k, 130, 1000, 700, 'R', P); phuon25(k, 885, 1000, 720, 'G', P + 1, -1);
    gateCho25(k, 590, 1236, 1.15);
    const tilt = -.02 - .15 * ss(rev(t, Q.tilt1));
    const SCX = 225, SBY = 1240, SS = .6;
    put(k, 'baHai', SCX + 10, SBY - 24 + bob(P), .54, 1);
    stall25(k, SCX, SBY, SS, tilt);
    [-110, 0, 110].forEach((lx, i) => {
      if (t < Q.fall1[i]) { const [x, y] = counterPt(SCX, SBY, SS, tilt, lx); sack25(k, x, y, .52, tilt, false); }
      else { const u = ss(rev(t, [Q.fall1[i], Q.fall1[i] + .22])), [x0, y0] = counterPt(SCX, SBY, SS, tilt, lx); sack25(k, lerp(x0, [390, 430, 110][i], u), lerp(y0, [1270, 1282, 1282][i], u), .52, lerp(tilt, [1.4, -1.2, 1.55][i], u), i === 2); }
    });
    CROWD_H.slice(0, 5).forEach((f, i) => put(k, f[0], f[1], f[2] + bob(P + i), f[3], f[4]));
    ganh25(k, 840, 1262 + bob(P), .62, -1, -.35);
    CROWD_H.slice(5).forEach((f, i) => put(k, f[0], f[1], f[2] + bob(P + i + 1), f[3], f[4]));
    ganh25(k, 500, 1268 + bob(P + 2), .62, 1, .4, 'danQuaiThao');
  },
  cam: t => push(0, 2.4, 1.0, 1.04, 540, 960, 1030, 560)(t),
};

// ───────────── S: the village street fills with people (B2); ten flags go up (ten villages); the old gatekeeper sits by the gate ─────────────
const STREET = [   // four waves of people on the street, revealed one after the other
  [['danNonLa', 120, 1262, .5, 1], ['danQuaiThao', 240, 1256, .46, 1], ['beHaiBui', 330, 1262, .5, 1]],
  [['danQuaiThao', 470, 1258, .5, 1], ['danNonLa', 560, 1264, .52, -1], ['danNonLa', 660, 1258, .46, -1]],
  [['danNonLa', 770, 1262, .5, -1], ['danQuaiThao', 850, 1256, .46, -1], ['danNonLa', 430, 1228, .4, 1], ['danQuaiThao', 600, 1226, .4, -1]],
  [['beHaiBui', 200, 1228, .4, 1], ['danNonLa', 320, 1226, .4, 1], ['danQuaiThao', 720, 1228, .4, -1], ['danNonLa', 810, 1226, .4, -1]],
];
export const S = {
  id: 'S',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1235, 81); },
  dyn(k, t, P) {
    for (let i = 0; i < 10; i++) if (t >= Q.flags2[i]) reveal(k, [90 + i * 82 - 14, 760, 90 + i * 82 + 90, 1000], rev(t, [Q.flags2[i], Q.flags2[i] + .12]), () => phuon25(k, 90 + i * 82, 1000, 790 + (i % 3) * 14, i % 2 ? 'G' : 'R', P + i));
    reveal(k, [330, 700, 900, 1250], rev(t, Q.gate2), () => gateCho25(k, 600, 1236, .95));
    reveal(k, [40, 880, 330, 1250], rev(t, Q.cong2), () => put(k, 'ongCong', 170, 1242 + bob(P), .72, 1));
    STREET.forEach((wave, w) => wave.forEach((f, i) => FIG(k, t, P, [Q.street2[w], Q.street2[w] + .25], f, i + w)));
  },
  cam: t => push(2.7, 7.0, 1.0, 1.03, 540, 960, 1000, 540)(t),
};

// ───────────── V: the normal market (B3): few people, one at a time: in, buy, out ─────────────
export const V = {
  id: 'V',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1235, 91); },
  dyn(k, t, P) {
    reveal(k, [200, 760, 700, 1250], rev(t, Q.gate3), () => gateCho25(k, 430, 1236, .98));
    reveal(k, [60, 880, 240, 1250], rev(t, Q.cong3), () => put(k, 'ongCong', 110, 1244 + bob(P), .62, 1));
    reveal(k, [580, 640, 900, 1250], rev(t, Q.stall3), () => { stall25(k, 745, 1240, .58); thung25(k, 670, 1240 - 190 * .58, .5); sack25(k, 820, 1240 - 190 * .58, .46, 0, false); });
    // A comes in through the gate, B buys at the stall, then B goes out with the sack
    const [a0, a1, a2, a3, a4] = Q.walk3;
    const xA = t < a2 ? lerpT(t, a0, a2, 190, 560) : 560;
    if (t >= a0 - .1) put(k, 'danNonLa', xA, 1252 + bob(P + 1), .66, 1);
    const xB = t < a3 ? 690 : lerpT(t, a3 + .2, a4 + .25, 690, 330);
    const haveSack = t >= a3;
    put(k, 'danQuaiThao', xB, 1256 + bob(P), .66, haveSack ? -1 : 1);
    if (haveSack) { sack25(k, xB - 30, 1256 - 150 * .66, .36, -.5, false); }
    if (t >= Q.stall3[1] && !haveSack) sack25(k, 820, 1240 - 190 * .58, .46, 0, false);
  },
  cam: t => push(7.24, 9.6, 1.0, 1.03, 540, 960, 1000, 540)(t),
};

// ───────────── N: ten times the people (B4). Crowds press on the gate from both sides; the people inside cannot get out; the gate jams (red ring) ─────────────
const WAVES4 = [
  [['danNonLa', 110, 1260, .58, 1], ['danQuaiThao', 190, 1262, .58, 1], ['danNonLa', 270, 1258, .58, 1], ['beHaiBui', 150, 1228, .49, 1], ['danNonLa', 230, 1226, .49, 1], ['danQuaiThao', 310, 1228, .49, 1],
   ['danNonLa', 880, 1260, .58, -1], ['danQuaiThao', 800, 1262, .58, -1], ['danNonLa', 720, 1258, .58, -1], ['beHaiBui', 840, 1228, .49, -1], ['danNonLa', 760, 1226, .49, -1], ['danQuaiThao', 690, 1228, .49, -1]],
  [['danQuaiThao', 330, 1262, .58, 1], ['danNonLa', 395, 1256, .55, 1], ['danNonLa', 170, 1196, .43, 1], ['danQuaiThao', 250, 1198, .43, 1], ['beHaiBui', 330, 1196, .43, 1],
   ['danNonLa', 650, 1262, .58, -1], ['danQuaiThao', 585, 1256, .55, -1], ['danQuaiThao', 800, 1196, .43, -1], ['danNonLa', 730, 1198, .43, -1], ['beHaiBui', 650, 1196, .43, -1]],
  [['danNonLa', 440, 1266, .61, 1], ['danQuaiThao', 520, 1268, .61, -1], ['danNonLa', 480, 1232, .46, 1], ['danNonLa', 540, 1228, .46, -1], ['danQuaiThao', 395, 1218, .43, 1], ['danNonLa', 600, 1218, .43, -1],
   ['danNonLa', 110, 1192, .38, 1], ['danQuaiThao', 860, 1192, .38, -1]],
];
export const N = {
  id: 'N',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1235, 101); },
  dyn(k, t, P) {
    reveal(k, [150, 700, 850, 1250], rev(t, Q.gate4), () => gateCho25(k, 500, 1236, 1.05));
    // the people inside the market, wanting to get out (between the posts, behind the gate)
    reveal(k, [380, 960, 620, 1236], rev(t, Q.gate4), () => { put(k, 'danNonLa', 440, 1200 + bob(P), .42, -1); put(k, 'danQuaiThao', 545, 1198 + bob(P + 1), .42, -1); });
    WAVES4.forEach((wave, w) => wave.forEach((f, i) => FIG(k, t, P, [Q.crowd4[w], Q.crowd4[w] + .22], f, i + w)));
    Q.push4.forEach((tt, i) => { if (t >= tt) reveal(k, [60, 940, 940, 1020], rev(t, [tt, tt + .22]), () => { const left = i % 2 === 0, y = 1010 + (i >> 1) * 0; arrow10(k, left ? 90 + (i >> 1) * 40 : 910 - (i >> 1) * 40, y - (i >> 1) * 36, left ? 300 + (i >> 1) * 40 : 700 - (i >> 1) * 40, y - (i >> 1) * 36, 9); }); });
    if (t >= Q.ring4[0]) redRing13(k, 500, 1130, 150, 150, rev(t, Q.ring4), 9);
  },
  cam: t => push(9.86, 13.8, 1.0, 1.03, 540, 960, 1000, 540)(t),
};

// ───────────── C: one group fills the stall (B5); the others stand outside the whole session ─────────────
const GROUP5 = [['danNonLa', 300, 1272, .7, 1], ['danNonLa', 372, 1276, .7, 1], ['danNonLa', 444, 1272, .7, 1], ['danNonLa', 516, 1276, .7, -1], ['danNonLa', 588, 1272, .7, -1]];
const OTHERS5 = [['danQuaiThao', 130, 1262, .5, 1], ['beHaiBui', 215, 1264, .5, 1], ['danQuaiThao', 835, 1262, .5, -1]];
export const C = {
  id: 'C',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1240, 111); },
  dyn(k, t, P) {
    reveal(k, [250, 700, 740, 1250], rev(t, Q.stall5), () => {
      reveal(k, [560, 840, 760, 1250], rev(t, Q.hai5), () => put(k, 'baHai', 640, 1236 + bob(P), .66, -1));
      stall25(k, 495, 1250, .88);
      thung25(k, 400, 1250 - 190 * .88, .62); sack25(k, 540, 1250 - 190 * .88, .52, 0, false);
    });
    GROUP5.forEach((f, i) => FIG(k, t, P, [Q.group5[i], Q.group5[i] + .22], f, i));
    OTHERS5.forEach((f, i) => FIG(k, t, P, [Q.others5[i], Q.others5[i] + .22], f, i + 2));
    const hs = t >= Q.hg5[0] ? [3, 2, 1, 0][cnt(t, Q.hg5) - 1] : -1;
    if (hs >= 0) { hourglass(k, 170, 900, .85, hs); hourglass(k, 850, 900, .85, hs); }
  },
  cam: t => push(14.08, 17.88, 1.0, 1.03, 540, 960, 1000, 540)(t),
};

// ───────────── G: the bamboo tube of tokens at the gate (B6) ─────────────
export const TUBE6 = { cx: 610, by: 1240, s: 1.3 };
export const BOARD6 = { x0: 505, y0: 680 };
export function tubeRows6(t) {   // how many of the 12 rows are filled
  if (t < Q.tube6[0]) return 0;
  let r = 7;
  r += cnt(t, Q.drops6.map(x => x + .2));
  if (t >= Q.tok6[0] + .22) r -= 1;
  if (t >= Q.empty6[0]) r = Math.round(r * (1 - clamp((t - Q.empty6[0]) / .4)));
  return r;
}
export const G = {
  id: 'G',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1240, 121); },
  dyn(k, t, P) {
    reveal(k, [60, 700, 560, 1250], rev(t, Q.gate6), () => gateCho25(k, 330, 1238, .9));
    reveal(k, [700, 820, 905, 1250], rev(t, Q.cong6), () => put(k, 'ongCong', 800, 1246 + bob(P), .62, -1));
    reveal(k, [TUBE6.cx - 110, 760, TUBE6.cx + 140, 1250], rev(t, Q.tube6), () => tube25(k, TUBE6.cx, TUBE6.by, TUBE6.s, { rows: tubeRows6(t), notch: t >= Q.notch6[0] }));
    // five tokens drop into the tube one by one
    Q.drops6.forEach(tt => { if (t >= tt && t < tt + .2) { const u = (t - tt) / .2; tok25(k, TUBE6.cx, lerp(840, 960, u * u), .8, .2); } });
    // one token goes from the tube to the person at the gate (the payment)
    if (t >= Q.tok6[0] && t < Q.tok6[0] + .26) { const u = (t - Q.tok6[0]) / .26; tok25(k, lerp(TUBE6.cx, 440, u), lerp(960, 990, u) - 80 * Math.sin(u * Math.PI), .8, u * 2); }
    // the person who pays at the gate stays there until "hết thẻ thì chờ" and the long wait; he leaves shaking his head
    const stay = Q.away6[0];
    if (t >= Q.pay6[0]) {
      const x = t < stay ? 430 : [430, 395, 360, 325, 290][clamp(cnt(t, Q.away6), 0, 4)];
      reveal(k, [x - 80, 800, x + 80, 1250], rev(t, [Q.pay6[0], Q.pay6[1]]), () => put(k, 'danNonLa', x, 1252 + bob(P + 1), .8, t < stay ? 1 : -1));
      if (t >= stay) {  }
      if (t >= Q.wait6[0] && t < Q.hedge6[0] + .4) hourglass(k, x, 800, .6, [3, 2, 1][clamp(Math.floor((t - Q.wait6[0]) / .35), 0, 2)]);
    }
    // the others who wait behind him, and the bamboo hedge with the people who sit out the wait
    if (t >= Q.hedge6[0]) {
      reveal(k, [50, 760, 240, 1250], rev(t, Q.hedge6), () => { [70, 112, 154].forEach((x, i) => bamboo(k, x, 1236, 790 + i * 22, i % 2 ? 10 : -10, 18, 40 + i, true)); });
      reveal(k, [90, 880, 300, 1250], rev(t, Q.sit6), () => { put(k, 'danQuaiThao', 225, 1256 + bob(P + 2), .62, 1); put(k, 'beHaiBui', 135, 1258 + bob(P), .6, 1); });
      if (t >= Q.hg6[0]) hourglass(k, 180, 930, .6, [3, 2, 1][clamp(Math.floor((t - Q.hg6[0]) / .3), 0, 2)]);
    }
    if (t >= Q.board6[0]) reveal(k, [BOARD6.x0 - 10, BOARD6.y0 - 10, BOARD6.x0 + 410, BOARD6.y0 + 280], rev(t, Q.board6), () => {
      const f1 = [2, 4, 6, 8, 10][clamp(cnt(t, Q.boxes6) - 1, 0, 4)];
      board25(k, BOARD6.x0, BOARD6.y0, [cnt(t, Q.boxes6) ? f1 : 0, 4, 2]);
    });
  },
  cam: t => push(18.14, 30.22, 1.0, 1.02, 540, 960, 985, 560)(t),
};

// ───────────── K: the closing print (B13). The gate stands open, people go through one by one at an even pace, the tube stands beside the old man ─────────────
export const K = {
  id: 'K',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 955, 131); },
  dyn(k, t, P) {
    for (let i = 0; i < 10; i++) phuon25(k, 90 + i * 82, 800, 650 + (i % 3) * 12, i % 2 ? 'G' : 'R', P + i);
    gateCho25(k, 500, 1004, .92);
    put(k, 'ongCong', 130, 1012 + bob(P), .62, 1);
    tube25(k, 850, 1010, .8, { rows: 6 });
    const xs = [250, 370, 490, 610, 730];
    xs.forEach((x, i) => { if (i < 2) put(k, 'danNonLa', x, 1016 + bob(P + i), .64, 1); else if (i === 2) put(k, 'danQuaiThao', x, 1016 + bob(P + i), .64, 1); else put(k, i === 3 ? 'danNonLa' : 'beHaiBui', x, 1016 + bob(P + i), .64, 1); });
  },
  cam: t => push(73.2, 75.62, 1.0, 1.02, 540, 960, 1000, 520)(t),
};

// ───────────── T: the teaser (B14). The communal courtyard: trays of food, the cooks' fire, the big rice pot nearly empty ─────────────
export const T = {
  id: 'T',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1000, 141); },
  dyn(k, t, P) {
    reveal(k, [40, 520, 960, 1040], rev(t, Q.tease), () => { k.at(500, 1020, .82, 1, () => dinh(k), 720, 1066); });
    [[130, 1075], [320, 1065], [510, 1075], [170, 1235], [360, 1230], [540, 1235]].forEach(([x, y], i) => {
      if (t >= Q.mam14[i]) reveal(k, [x - 150, y - 140, x + 150, y + 6], rev(t, [Q.mam14[i], Q.mam14[i] + .2]), () => mam25(k, x, y, i < 3 ? .85 : 1.0));
    });
    reveal(k, [570, 780, 940, 1250], rev(t, Q.pot14), () => noiCom25(k, 760, 1240, 1.2, P, { steam: t >= Q.steam14 }));
    
  },
  cam: t => push(76.0, 78.6, 1.0, 1.04, 540, 960, 1000, 560)(t),
};

export const FRONT = { H, S, V, N, C, G, K, T };
