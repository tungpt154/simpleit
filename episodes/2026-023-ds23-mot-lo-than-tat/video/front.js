// Front sheets (the village prints) of ds23 "Một lò than tắt, cả làng đứng chờ". Each scene = { id, bg(k), dyn(k, t, P), cam(t), tags(c, t)? }.
//   bg  : drawn once into raw colour blocks (cached); dyn: drawn every 8 fps step over a copy of bg.   t is already quantised to 1/8 s; P = step % 3.
//   tags: drawn onto the finished sheet every frame (set by main.js: the words printed on the sheet).
// Sheets: H the hook (the whole chain stands still: cold coal kiln, forge, cart, market stall, people in line) · S the four guilds (than, rèn, nồi, sửa xe) and the order slips ·
//         V morning (the coal is slow, the forge hand waits at the kiln door) · N noon (the cart hands wait at the forge for nails and hinges) · C evening (the market is empty; camera pulls
//         back along the chain) · G the knife switch (cầu dao) at the forge door · K the closing print (kiln under repair; forge, cart, market all working) · T the teaser (twenty porters wait at the kiln).
// Colour rules (storyboard): paper ground; yellow ONLY in the narrow strip of earth, the cast colours and the core of a flame / the sun; kiln and forge walls / roofs teal, pots / hinges / coal black.
import { lerp, clamp, ss, eio } from '/core/lib.js';
import { LW, LT, ell, q } from './kit.js';
import { FR, PAL } from './print.js';
import { CAST } from './cast.js';
import { Q } from './story.js';
import { topBand, bottomBands, sun } from './common.js';
import { reveal, qMark, anvil, mailbox, stall, checkMark } from './props.js';
import { ground9, dashedGhostArrow } from './props9.js';
import { hourglass, arrow10, farRoofs10 } from './props10.js';
import { stall5, basket5, orderSheet } from './props5.js';
import { granary7 } from './props7.js';
import { lantern } from './props4.js';
import { redRing13 } from './props13.js';
import {
  icon20, forge20, fire20, steam20, heat20, bubble20, sign20,
  kiln23, cart23, cauDao23, tagPlank23, fails23, porter23,
} from './props23.js';

const rev = (t, [a, b]) => clamp((t - a) / (b - a));
const push = (a, b, s0, s1, fx = 540, fy = 960, fy1 = fy, fx1 = fx) => t => { const u = eio(clamp((t - a) / (b - a))); return { s: lerp(s0, s1, u), fx: lerp(fx, fx1, u), fy: lerp(fy, fy1, u) }; };
const bob = P => [0, -2, 0][P % 3];
const cnt = (t, arr, base = 0) => base + arr.filter(w => t >= w).length;
const stepX = (t, times, xs) => xs[cnt(t, times)];        // position after `n` step times has passed (xs has times.length + 1 entries)
const put = (k, who, cx, by, s, dir = 1) => { k.opt = {}; CAST[who].draw(k, cx, by, s, dir); };
const W2 = ['danNonLa', 'danQuaiThao'];

// ───────────── the chain: kiln -> forge on the upper row, cart -> market stall on the lower row ─────────────
// geometry: g1, g2 = ground (feet) of the upper / lower row.  mode: 'hook' (all idle, cold) | 'ok' (kiln under repair, the rest working)
export const CHAIN = g1 => ({ kiln: [200, g1, .8], forge: [640, g1, .8], pplA: [380, 450, 520], pplB: [780, 840] });
function stallPieces(k, x, gy, s, part, goods) {
  stall5(k, x, gy, s, part);
  if (goods && part !== 'back') { basket5(k, x - 74 * s, gy - 206 * s, s * 1.15, { heap: true }); basket5(k, x + 74 * s, gy - 206 * s, s * 1.15, { heap: true }); }
}
export function chain23(k, t, P, { g1 = 840, g2 = 1250, mode = 'hook', person = null } = {}) {
  const ok = mode === 'ok';
  // upper row: the kiln (cold and hissing / under repair) and the forge (cold / working)
  kiln23(k, 230, g1, .8, { fire: 0, steam: !ok, P, scaffold: ok });
  if (ok) { put(k, 'bacThiet', 330, g1 + 6 + bob(P), .42, -1); icon20(k, 'hammer', 296, g1 - 150, .5); }
  forge20(k, 640, g1, .8, { fire: ok ? 1 : 0, P, smoke: ok });
  anvil(k, 790, g1, .55);
  // lower row: the cart (idle / mended), the market stall (empty / full)
  cart23(k, 190, g2, .62, { broken: false, P });
  stallPieces(k, 620, g2, .52, 'back', false);
  put(k, 'baHai', 620, g2 - 60, .5, -1);
  stallPieces(k, 620, g2, .52, 'front', ok);
}
// a person standing in line (alternating the two villagers); `r` = reveal 0..1
function stander(k, i, x, by, r, P, s = .48, dir = -1) {
  reveal(k, [x - 70, by - 240, x + 70, by + 16], r, () => put(k, W2[i % 2], x, by + bob(P + i), s, dir));
}

// ───────────── H: the hook (B1). Everything stands still; the line of people grows while the voice says "cả làng đứng chờ" ─────────────
export const PPL = { L1: [340, 410, 480, 735, 800, 865], L2: [370, 440, 735, 800, 865] };
export const H_POS = { g1: 840, g2: 1250 };
export const H = {
  id: 'H',
  bg(k) { topBand(k); bottomBands(k); ground9(k, H_POS.g1 + 8, 61); ground9(k, H_POS.g2 + 8, 62); },
  dyn(k, t, P) {
    chain23(k, t, P, { ...H_POS, mode: 'hook' });
    const L1 = PPL.L1, L2 = PPL.L2;
    L1.forEach((x, i) => stander(k, i, x, H_POS.g1 + 62, rev(t, [Q.ppl1[i], Q.ppl1[i] + .15]), P, .44, -1));
    L2.forEach((x, i) => stander(k, i + 6, x, H_POS.g2 + 62, rev(t, [Q.ppl1[i + 6], Q.ppl1[i + 6] + .15]), P, .44, -1));
  },
  cam: t => push(0, 2.4, 1.0, 1.04, 540, 960, 1060, 540)(t),
};

// ───────────── S: the four guilds (B2). One forge and Bác Thiết, the village grows; then the forge turns into four guilds with their signs, mailboxes and order slips ─────────────
export const HAM = { x: [240, 620, 240, 620], gy: [880, 880, 1250, 1250], kinds: ['coal', 'hammer', 'pot', 'wheel'], mail: [395, 790, 395, 800] };
export const S = {
  id: 'S',
  bg(k) { topBand(k); bottomBands(k); ground9(k, HAM.gy[0] + 8, 81); ground9(k, HAM.gy[2] + 8, 82); },
  dyn(k, t, P) {
    if (t < Q.bigOff) {
      const nr = t >= Q.roofs2[2] ? 9 : t >= Q.roofs2[1] ? 6 : t >= Q.roofs2[0] ? 3 : 0;
      if (nr) farRoofs10(k, 90, 880, 700, nr);
      reveal(k, [60, 780, 480, 1250], rev(t, Q.bigForge), () => forge20(k, 280, 1240, 1.7, { fire: 1, P }));
      reveal(k, [420, 800, 660, 1250], rev(t, Q.thiet2), () => put(k, 'bacThiet', 560, 1245 + bob(P), 1.0, -1));
      if (t >= Q.strike2[0]) anvil(k, 760, 1240, 1.1);
      return;
    }
    const rv = i => rev(t, [Q.ham2[i], Q.ham2[i] + .22]), X = HAM.x, G = HAM.gy;
    reveal(k, [X[0] - 150, G[0] - 300, X[0] + 150, G[0] + 110], rv(0), () => { kiln23(k, X[0], G[0], .85, { fire: 1, P, heap: true }); sign20(k, X[0], G[0] + 96, G[0] + 12, 'coal', 104, 84); });
    reveal(k, [X[1] - 130, G[1] - 300, X[1] + 130, G[1] + 110], rv(1), () => { forge20(k, X[1], G[1], .9, { fire: 1, P }); anvil(k, X[1] + 130, G[1], .5); sign20(k, X[1], G[1] + 96, G[1] + 12, 'hammer', 104, 84); });
    reveal(k, [X[2] - 130, G[2] - 220, X[2] + 130, G[2] + 110], rv(2), () => { [-44, 0, 44].forEach(dx => k.stroke([[X[2] + dx, G[2]], [X[2] + dx * .6, G[2] - 46]], LT + 4)); icon20(k, 'pot', X[2], G[2] - 100, 1.6); fire20(k, X[2], G[2] - 6, .6, 1, P); sign20(k, X[2], G[2] + 96, G[2] + 12, 'pot', 104, 84); });
    reveal(k, [X[3] - 160, G[3] - 220, X[3] + 230, G[3] + 110], rv(3), () => { cart23(k, X[3] - 40, G[3], .8, { P }); sign20(k, X[3], G[3] + 96, G[3] + 12, 'wheel', 104, 84); });
    // mailboxes (ink) and the order slips that fly between them
    HAM.mail.forEach((x, i) => { if (t >= Q.mail2[i]) reveal(k, [x - 40, G[i] - 220, x + 40, G[i] + 10], rev(t, [Q.mail2[i], Q.mail2[i] + .2]), () => mailbox(k, x, G[i] + 4, .5, { fill: null, roof: 'R', ink: true })); });
    if (t >= Q.slips2[0]) {
      const pos = i => [HAM.mail[i], G[i] - 120];
      [[0, 1], [3, 2], [1, 3]].forEach(([a, b], i) => {
        const u = clamp((t - Q.slips2[i]) / .5); if (u <= 0) return;
        const [ax, ay] = pos(a), [bx, by] = pos(b);
        if (u >= 1) { orderSheet(k, bx, by - 60 + 6, .34, { folded: true }); return; }
        orderSheet(k, lerp(ax, bx, u), lerp(ay, by, u) - Math.sin(u * Math.PI) * 110, .4, { tilt: -.5 + u });
      });
    }
  },
  cam: t => push(2.7, 9.0, 1.0, 1.03, 540, 960, 1000, 540)(t),
};

// ───────────── V: morning (B3). A low sun; the kiln burns small; a slow carrier brings a little coal; the forge hand waits at the kiln door ─────────────
export const V = {
  id: 'V',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1235, 91); },
  dyn(k, t, P) {
    reveal(k, [640, 700, 900, 900], rev(t, Q.sun3), () => sun(k, 770, 700, 56, P, 14));
    reveal(k, [60, 780, 520, 1250], rev(t, Q.kiln3), () => kiln23(k, 310, 1238, 1.35, { fire: 1, P, heap: true }));
    const n = cnt(t, Q.carry3), cx = lerp(870, 790, n / Q.carry3.length);
    if (t >= Q.carry3[0]) reveal(k, [cx - 90, 900, cx + 90, 1260], rev(t, [Q.carry3[0], Q.carry3[0] + .25]), () => { put(k, 'danQuaiThao', cx, 1246 + bob(P + n), .6, -1); });
    if (t >= Q.hg3[0]) reveal(k, [540, 600, 700, 800], rev(t, Q.hg3), () => hourglass(k, 620, 720, 1.0, [3, 2, 1, 0][Math.min(3, cnt(t, Q.sand3))]));
    reveal(k, [520, 820, 700, 1250], rev(t, Q.worker3), () => put(k, 'danNonLa', 610, 1246 + bob(P + 1), .88, -1));
    if (t >= Q.dots3[0]) { const m = cnt(t, Q.dots3); for (let i = 0; i < m; i++) k.dot('K', 600 + i * 28, 640, 6); }
  },
  cam: t => push(9.32, 13.2, 1.0, 1.03, 540, 960, 1000, 520)(t),
};

// ───────────── N: noon (B4). The sun is overhead; the forge is cold; the cart hands queue at its door for nails and hinges; the cart stands broken ─────────────
export const N_POS = { forgeX: 765, cartX: 195, g: 1238, q: [640, 560, 480] };
export const N = {
  id: 'N',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1235, 101); },
  dyn(k, t, P) {
    reveal(k, [440, 520, 640, 700], rev(t, Q.sun4), () => sun(k, 500, 620, 58, P, 14));
    reveal(k, [560, 700, 900, 1250], rev(t, Q.forge4), () => { forge20(k, N_POS.forgeX, N_POS.g, 1.15, { fire: 0, P }); anvil(k, 890, N_POS.g, .5); });
    reveal(k, [60, 1000, 360, 1250], rev(t, Q.cart4), () => cart23(k, N_POS.cartX, N_POS.g, .78, { broken: true, P }));
    N_POS.q.forEach((x, i) => reveal(k, [x - 70, 960, x + 70, 1256], rev(t, [Q.queue4[i], Q.queue4[i] + .2]), () => put(k, W2[i % 2], x, 1246 + bob(P + i), .62, 1)));
    if (t >= Q.worker4[0]) { /* the first in line carries the thought */ }
    if (t >= Q.bub4[0]) reveal(k, [380, 730, 700, 1000], rev(t, Q.bub4), () => {
      bubble20(k, 520, 820, 250, 140, N_POS.q[0] - 10, 990);
      if (t >= Q.nail4[0]) icon20(k, 'nail', 475, 820, .85);
      if (t >= Q.hinge4[0]) icon20(k, 'hinge', 570, 820, .7);
    });
  },
  cam: t => push(13.54, 16.3, 1.0, 1.03, 540, 960, 1000, 560)(t),
};

// ───────────── C: evening (B5). The camera starts on the empty market stall and pulls back along the chain to the cold kiln ─────────────
export const C_POS = { g1: 840, g2: 1250 };
export const C = {
  id: 'C',
  bg(k) { topBand(k); bottomBands(k); ground9(k, C_POS.g1 + 8, 71); ground9(k, C_POS.g2 + 8, 72); },
  dyn(k, t, P) {
    reveal(k, [440, 440, 680, 700], rev(t, Q.sun5), () => sun(k, 560, 560, 50, P, 14));
    chain23(k, t, P, { ...C_POS, mode: 'hook' });
    const L1 = PPL.L1, L2 = PPL.L2.slice(0, 2), CU = PPL.L2.slice(2);
    L1.forEach((x, i) => stander(k, i, x, C_POS.g1 + 62, rev(t, [Q.ppl5[Math.min(5, i)], Q.ppl5[Math.min(5, i)] + .15]), P, .46, -1));
    L2.forEach((x, i) => stander(k, i + 6, x, C_POS.g2 + 62, rev(t, [Q.ppl5[Math.min(5, i)], Q.ppl5[Math.min(5, i)] + .15]), P, .46, -1));
    CU.forEach((x, i) => stander(k, i + 8, x, C_POS.g2 + 62, rev(t, [Q.cust5[i], Q.cust5[i] + .15]), P, .46, -1));
    if (t >= Q.ring5[0]) reveal(k, [60, 560, 420, 900], rev(t, Q.ring5), () => ringKiln(k, P));
  },
  cam: t => {   // 16.64-17.9 the empty stall at the right; 17.9-19.9 still; 20.04-21.4 pulls back to the whole chain
    const u = eio(clamp((t - 19.55) / 1.3));
    return { s: lerp(1.3, 1.0, u), fx: lerp(690, 540, u), fy: lerp(1200, 1040, u) };
  },
};
function ringKiln(k, P) {   // a red ring round the cold kiln (one accent)
  redRing13(k, 240, C_POS.g1 - 105, 150, 150, 1, 8);
}

// ───────────── G: the knife switch (B6) ─────────────
export const G_POS = { g1: 830, g2: 1245, kilnX: 215, forgeX: 255, thietX: 425, daoX: 580, rackX: 725, custX: 855 };
export const TAGP = { cx: 255, cy: 1128, w: 190, h: 70, topY: 1080 };
function rack23(k, cx, by, s) {   // a small table with three ready-made knives lying on it
  k.at(cx, by, s, 1, () => {
    k.rect(-100, -150, 100, -128, null, { w: LW - 1 });
    k.rect(-82, -128, -62, 0, 'K', { w: LT }); k.rect(62, -128, 82, 0, 'K', { w: LT });
    k.stroke([[-62, -60], [62, -60]], LT);
  });
  [-52, 0, 52].forEach((dx, i) => icon20(k, 'knife', cx + dx * s * 1.1, by - 168 * s + (i % 2) * 6, s * .78));
}
export const G = {
  id: 'G',
  bg(k) { topBand(k); bottomBands(k); ground9(k, G_POS.g1 + 8, 111); ground9(k, G_POS.g2 + 8, 112); },
  dyn(k, t, P) {
    const { g1, g2 } = G_POS, open = t >= Q.open6 && t < Q.close6;
    reveal(k, [40, g1 - 300, 400, g1 + 20], rev(t, Q.thiet6), () => kiln23(k, G_POS.kilnX, g1, .85, { fire: t >= Q.close6 ? 1 : 0, steam: t < Q.close6, P, heap: true }));
    reveal(k, [120, g2 - 300, 390, g2 + 10], rev(t, Q.thiet6), () => forge20(k, G_POS.forgeX, g2, 1.1, { fire: 0, P }));
    reveal(k, [350, g2 - 300, 500, g2 + 20], rev(t, Q.thiet6), () => put(k, 'bacThiet', G_POS.thietX, g2 + 6 + bob(P), .62, 1));
    if (t >= Q.dao6[0]) reveal(k, [470, g2 - 330, 700, g2 + 10], rev(t, Q.dao6), () => cauDao23(k, G_POS.daoX, g2, 1.5, { open }));
    // three failures: late coal, three crosses over the kiln
    const nf = t < Q.back6 ? cnt(t, Q.fail6) : 0; if (nf) fails23(k, 110, 560, nf, 80, 30);
    if (t >= Q.tag6[0] && t < Q.back6) reveal(k, [TAGP.cx - 120, TAGP.topY - 20, TAGP.cx + 120, TAGP.cy + 50], rev(t, Q.tag6), () => tagPlank23(k, TAGP.cx, TAGP.cy, TAGP.w, TAGP.h, TAGP.topY));
    if (t >= Q.rack6[0]) reveal(k, [G_POS.rackX - 80, g2 - 330, G_POS.rackX + 80, g2 + 10], rev(t, Q.rack6), () => rack23(k, G_POS.rackX, g2, .8));
    // the sun has moved (a morning has passed)
    if (t >= Q.sun6[0]) reveal(k, [680, 560, 860, 720], rev(t, Q.sun6), () => sun(k, 770, 640, 42, P, 12));
    // the customer: arrives, is told "tạm hết"; at the end turns and goes
    const away = cnt(t, Q.away6);
    if (t >= Q.cust6[0]) {
      const x = G_POS.custX + (away ? 14 + 3 * away : 0);
      reveal(k, [x - 80, g2 - 300, x + 70, g2 + 20], rev(t, Q.cust6), () => put(k, 'danQuaiThao', x, g2 + 8 + bob(P + 2), .6, away ? 1 : -1));
    }
    // the young hand with a lantern walks to the kiln along the upper row
    if (t >= Q.young6[0] && t < Q.back6 + .8) {
      const n = cnt(t, Q.walk6), x = lerp(560, 400, n / Q.walk6.length);
      reveal(k, [x - 80, g1 - 300, x + 60, g1 + 20], rev(t, Q.young6), () => { put(k, 'danNonLa', x, g1 + 8 + bob(P + n), .56, -1); lantern(k, x - 52, g1 - 150, 24, .5); });
    }
    // coal arrives again
    if (t >= Q.back6) reveal(k, [330, g1 - 80, 450, g1 + 10], rev(t, [Q.back6, Q.back6 + .3]), () => icon20(k, 'coal', 390, g1 - 4, .9));
  },
  cam: t => push(22.0, 34.1, 1.0, 1.02, 540, 960, 1000, 530)(t),
};

// ───────────── K: the closing print (B13). The kiln is being mended, the forge, the cart and the market work ─────────────
export const K_POS = { g1: 690, g2: 1010 };
export const K = {
  id: 'K',
  bg(k) { topBand(k); bottomBands(k); ground9(k, K_POS.g1 + 8, 121); ground9(k, K_POS.g2 + 8, 122); },
  dyn(k, t, P) {
    chain23(k, t, P, { ...K_POS, mode: 'ok' });
    // people at the forge (working), the cart hand, customers at the stall
    const L2 = [[380, 0], [760, 1], [820, 0], [880, 1]];
    put(k, 'danNonLa', 480, K_POS.g1 + 60 + bob(P + 1), .46, -1);
    L2.forEach(([x, i], n) => put(k, W2[i], x, K_POS.g2 + 58 + bob(P + n), .44, -1));
    // a cart hand mends the wheel, with a hammer
    icon20(k, 'hammer', 330, K_POS.g2 - 40, .5);
  },
  cam: t => push(73.76, 77.4, 1.0, 1.02, 540, 960, 900, 520)(t),
};

// ───────────── T: the teaser (B14). Twenty porters wait in front of the kiln; the rice store stands open and empty ─────────────
export const T_POS = { g: 1238, rows: [1020, 1108, 1196, 1284], x0: 335, dx: 100, s: .54 };
export const T = {
  id: 'T',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 960, 131); ground9(k, 1250, 132); },
  dyn(k, t, P) {
    reveal(k, [40, 900, 330, 1260], rev(t, Q.kiln15), () => kiln23(k, 170, T_POS.g, .85, { fire: 1, P, heap: false }));
    reveal(k, [500, 640, 900, 990], rev(t, Q.gran15), () => granary7(k, 700, 972, .6));
    T_POS.rows.forEach((by, r) => {
      for (let i = 0; i < 5; i++) {
        const n = r * 5 + i, x = T_POS.x0 + i * T_POS.dx + (r % 2) * 22;
        reveal(k, [x - 70, by - 130, x + 110, by + 10], rev(t, [Q.porters15[n], Q.porters15[n] + .12]), () => porter23(k, x, by + bob(P + n), T_POS.s, -1));
      }
    });
  },
  cam: t => push(77.64, 80.8, 1.0, 1.03, 540, 960, 1030, 560)(t),
};

export const FRONT = { H, S, V, N, C, G, K, T };
