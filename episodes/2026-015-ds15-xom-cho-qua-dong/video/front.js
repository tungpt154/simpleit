// Front sheets (the village prints) of ds15 "Xóm Chợ quá đông". Each scene = { id, bg(k), dyn(k, t, P), cam(t), tags(c, t)? }.
//   bg  : drawn once into raw colour blocks (cached); dyn: drawn every 8 fps step over a copy of bg.   t is already quantised to 1/8 s; P = step % 3.
//   tags: drawn onto the finished sheet every frame (set by main.js: labels, titles, chips).
// Sheets: H the hook (banyan + four keepers fanning · ông Lành ringed by the crowd) · S the five hamlets (five roofs, five books, five keepers) · V Thượng asleep, Bến in line ·
//         C the market hamlet (houses grow thick, the book swells, one cluster vs ten) · Q five houses: four empty, one with the whole village in line · R6 ông Lành's rule ·
//         K the closing print (five equal queues) · T the teaser (the store, chú Tào, the questions).
// Colour rules (storyboard): paper ground; yellow ONLY in the narrow strip of earth and the cast colours; houses, books, mills, signs are paper + ink + teal + thin red.
import { lerp, clamp, ss, eio } from '/core/lib.js';
import { LW, LT, ell, q } from './kit.js';
import { FR, PAL } from './print.js';
import { CAST } from './cast.js';
import { Q } from './story.js';
import { topBand, bottomBands, cloud } from './common.js';
import { reveal, qMark } from './props.js';
import { thinBook } from './props9.js';
import { roofHouse, ground9, anThu } from './props9.js';
import { queueRow, miniHouse, sun10, farRoofs10, pageLeaf10 } from './props10.js';
import { banyanInk } from './props7.js';
import { khoLuong13, baoGao13 } from './props13.js';
import { chieu15, quatTay15, giot15, zz15, vayNguoi15, soPhong15, nhaNho15, coHo15, nhaCo15, banTinh15, theTen15, arrow15 } from './props15.js';

const rev = (t, [a, b]) => clamp((t - a) / (b - a));
const win = (a, d = .3) => [a, a + d];
const push = (a, b, s0, s1, fx = 540, fy = 960, fy1 = fy, fx1 = fx) => t => { const u = eio(clamp((t - a) / (b - a))); return { s: lerp(s0, s1, u), fx: lerp(fx, fx1, u), fy: lerp(fy, fy1, u) }; };
const bob = P => [0, -2, 0][P % 3];
const cnt = (t, arr, base = 0) => base + arr.filter(w => t >= w).length;
const GROUND = 1236;

// the five keepers in the order of the hamlets (Thượng, Bến, Chợ, Đông, Đoài): ông Lành keeps the market hamlet's book (storyboard decision)
export const KEEPERS = ['giuSoNam', 'giuSoHai', 'ongLanh', 'giuSoBa', 'giuSoDinh'];
const KP = { giuSoDinh: { wx: 1, tall: 1, hx: 66 }, giuSoBa: { wx: .92, tall: 1.05, hx: 66 }, giuSoHai: { wx: 1, tall: 1, hx: 66 }, giuSoNam: { wx: 1.12, tall: .9, hx: 86 }, ongLanh: { wx: 1, tall: 1, hx: 66 } };
function keeper(k, id, cx, by, s, dir = 1, o = {}) {
  k.opt = id === 'ongLanh' ? { robe: 'R', sleeve: 'R', book: 'teal', ...o } : { ...o };
  CAST[id].draw(k, cx, by, s, dir); k.opt = {};
}
function fan(k, id, cx, by, s, ang) { const p = KP[id]; quatTay15(k, cx, by, s, 1, ang, p.wx, p.tall, p.hx); }
export const SXC = [140, 310, 480, 650, 820];   // the five hamlets, left to right (Chợ in the middle)
export const XOM = { cx: SXC, roof: [470, 580], ledge: 740, w: 150, nameY: 1030 };

// ───────────────────────────── H: the hook. Left: the banyan with four keepers on a bench, fanning. Right: ông Lành ringed by the crowd, the swollen book on his desk (B1) ─────────────────────────────
const FAN_AT = [[98, 'giuSoDinh'], [190, 'giuSoBa'], [282, 'giuSoHai'], [374, 'giuSoNam']];
export const H = {
  id: 'H',
  bg(k) { topBand(k); bottomBands(k); ground9(k, GROUND, 71); cloud(k, 640, 560, 1.15); cloud(k, 190, 600, .85); },
  dyn(k, t, P) {
    banyanInk(k, 246, 1240, .95, P);
    FAN_AT.forEach(([cx, id], i) => keeper(k, id, cx, 1238, .68, 1));
    chieu15(k, 54, 424, 1246, 120);
    FAN_AT.forEach(([cx, id], i) => { const st = Math.floor(t * 8), swing = t >= Q.fan1 ? Math.sin((st + i * 2) * 1.05) * .5 : -.12; fan(k, id, cx, 1238, .68, swing); });
    // ông Lành behind his desk, the swollen book on it; the crowd closes in
    k.opt = { noLedger: true, robe: 'R', sleeve: 'R' }; CAST.ongLanh.draw(k, 700, 1240 + bob(P + 1), 1.2, 1); k.opt = {};
    anThu(k, 648, 752, 1130, 1240);
    soPhong15(k, 700, 1060, .4, 3);
    vayNguoi15(k, 700, 1244, 5 + cnt(t, Q.crowd1), P, 1.25);
    Q.sweat1.forEach((w, i) => { if (t >= w) giot15(k, [772, 618, 782][i], [838, 860, 906][i] + (t - w) * 10 % 6, 1.1); });
  },
  cam: t => push(0, 3.06, 1.0, 1.04, 540, 960, 990, 552)(t),
};

// ───────────────────────────── S: the five hamlets. Five roofs, five books, five keepers (B2) ─────────────────────────────
const houseTop = (k, cx, vis) => reveal(k, [cx - 100, 440, cx + 100, 790], vis, () => { roofHouse(k, cx, XOM.roof[0], XOM.roof[1], XOM.w, XOM.ledge); });
export const S = {
  id: 'S',
  bg(k) { topBand(k); bottomBands(k); ground9(k, GROUND, 81); },
  dyn(k, t, P) {
    SXC.forEach((cx, i) => {
      houseTop(k, cx, rev(t, win(Q.roofs2[i], .25)));
      reveal(k, [cx - 90, 660, cx + 90, 750], rev(t, win(Q.book2[i], .25)), () => thinBook(k, cx, XOM.ledge - 32, .5));
      reveal(k, [cx - 70, 760, cx + 70, 1000], rev(t, win(Q.keep2[i], .25)), () => keeper(k, KEEPERS[i], cx, 985 + bob(P + i), .48, 1));
    });
    // villagers on both sides of the foot of the sheet: "more than five thousand people"
    [[80, 1], [140, 1], [200, 1], [250, 1], [720, -1], [780, -1], [840, -1], [890, -1]].forEach(([x, d], i) => {
      const w = Q.vill2[Math.floor(i / 2)]; if (t < w + (i % 2) * .08) return;
      k.opt = {}; CAST.danNonLa.draw(k, x, 1238 + [0, -3, 2][(i + P) % 3], .26, d);
    });
  },
  cam: t => push(3.34, 7.5, 1.0, 1.03, 540, 960, 985, 540)(t),
};

// ───────────────────────────── V: Thượng (the keeper nods off, a few people) and Bến (two short lines) (B3) ─────────────────────────────
export const V = {
  id: 'V',
  bg(k) { topBand(k); bottomBands(k); ground9(k, GROUND, 91); },
  dyn(k, t, P) {
    const A = 250, B = 690;
    roofHouse(k, A, 480, 610, 290, 840); roofHouse(k, B, 480, 610, 290, 840);
    thinBook(k, A, 840 - 40, .8); thinBook(k, B, 840 - 40, .8);
    // Thượng: the keeper dozes, a few people
    keeper(k, 'giuSoNam', A, 1075, .66, 1);
    if (t >= Q.zzOn) zz15(k, A + 60, 850 + [0, -6, -10, -6][Math.floor(t * 4) % 4], .9, 1 + (Math.floor(t * 4) % 2));
    const nTh = cnt(t, Q.thuong3, 0);
    [[110, 1], [380, -1], [150, 1], [350, -1]].slice(0, nTh).forEach(([x, d], i) => { k.opt = {}; CAST.danNonLa.draw(k, x, 1240 + [0, -3, 2][(i + P) % 3], .5, d); });
    // Bến: the keeper is busy; two short lines in front of the house
    keeper(k, 'giuSoHai', B, 1075 + bob(P), .66, 1);
    const nB = 3 + cnt(t, Q.ben3, 0);
    queueRow(k, 520, 1180, .42, Math.min(nB, 6), 56, -1, P);
    if (nB > 6) queueRow(k, 520, 1242, .5, nB - 6, 56, -1, P + 1);
  },
  cam: t => push(7.8, 10.38, 1.0, 1.03, 540, 960, 990, 560)(t),
};

// ───────────────────────────── C: the market hamlet. Houses grow thick round the market, the book swells, one dashed cluster against ten solid ones (B4) ─────────────────────────────
const HOMES = [[100, 790], [100, 915], [215, 800], [335, 835], [745, 770], [835, 770], [745, 890], [835, 890], [745, 1010], [835, 1010]];
export const C = {
  id: 'C',
  bg(k) { topBand(k); bottomBands(k); ground9(k, GROUND, 101); },
  dyn(k, t, P) {
    // the comparison: one ordinary cluster (dashed) and ten solid ones
    if (t >= Q.one4[0]) reveal(k, [60, 460, 230, 640], rev(t, Q.one4), () => nhaNho15(k, 140, 515, 84, true));
    const nTen = cnt(t, Q.ten4);
    for (let i = 0; i < nTen; i++) { const r = Math.floor(i / 5), c = i % 5; nhaNho15(k, 335 + c * 112, 480 + r * 120, 80, false); }
    // the market house with the swollen book
    const lvl = cnt(t, Q.fat4);
    roofHouse(k, 540, 790, 900, 270, 1110);
    soPhong15(k, 540, 1110 - 14 - 54 * (1 + lvl * .12), .46, lvl);
    // houses mushrooming round the market
    HOMES.forEach(([x, y], i) => { if (t >= Q.homes4[i]) miniHouse(k, x, y, 84); });
    // ông Lành (sweating) beside the book, people moving in
    k.opt = { noLedger: true, robe: 'R', sleeve: 'R' }; CAST.ongLanh.draw(k, 285, 1240 + bob(P), .78, 1); k.opt = {};
    Q.sweat4.forEach((w, i) => { if (t >= w) giot15(k, [320, 252, 330][i], [980, 996, 1030][i] + ((t - w) * 12) % 8, .9); });
    Q.mover4.forEach((w, i) => { if (t >= w) { k.opt = {}; CAST.danNonLa.draw(k, 640 + i * 52 + (t - w) * 8 % 8, 1240 + [0, -3, 2][(i + P) % 3], .38, -1); } });
  },
  cam: t => push(10.66, 15.3, 1.0, 1.03, 540, 960, 990, 540)(t),
};

// ───────────────────────────── Q: five houses, four with an idle keeper, one with the whole village waiting (B5) ─────────────────────────────
export const QQ = { roofY: [600, 700], ledge: 860, w: 130, by: 1090 };
// the line: [dx from the middle, foot y, scale]; the first ones form a thick knot in front of the middle house, the rest trail off both ways
const LINE = [[0, 1240, .46], [-52, 1244, .46], [52, 1244, .46], [-26, 1198, .42], [26, 1198, .42], [-104, 1244, .46], [104, 1244, .46], [0, 1156, .38], [-78, 1200, .42], [78, 1200, .42], [-156, 1244, .46], [156, 1244, .46], [-26, 1156, .38], [26, 1156, .38], [-230, 1244, .46], [230, 1244, .46], [-310, 1244, .46], [310, 1244, .46], [-390, 1244, .46], [390, 1244, .46]];
export const Q5 = {
  id: 'Q',
  bg(k) { topBand(k); bottomBands(k); ground9(k, GROUND, 111); },
  dyn(k, t, P) {
    SXC.forEach((cx, i) => {
      roofHouse(k, cx, QQ.roofY[0], QQ.roofY[1], QQ.w, QQ.ledge);
      thinBook(k, cx, QQ.ledge - 28, .45);
      keeper(k, KEEPERS[i], cx, QQ.by + bob(P + i), .5, 1);
      if (i !== 2) { chieu15(k, cx - 52, cx + 52, QQ.by + 2, 62); const st = Math.floor(t * 8); fan(k, KEEPERS[i], cx, QQ.by, .5, Math.sin((st + i * 2) * 1.0) * .45); }
    });
    // the yawns: little marks beside the idle keepers' heads
    if (t >= Q.yawn5[0]) [0, 1, 3, 4].forEach((i, j) => { if (t >= Q.yawn5[Math.min(2, j % 3)]) zz15(k, SXC[i] + 50, 905, .6, 2); });
    // the line: from both ways into the middle house
    const n = Math.min(LINE.length, 6 + cnt(t, Q.queue5) * 3);
    LINE.slice(0, n).map((r, i) => ({ r, i })).sort((a, b) => a.r[1] - b.r[1]).forEach(({ r: [dx, y, s], i }) => { k.opt = {}; CAST.danNonLa.draw(k, 480 + dx, y + [0, -3, 2][(i + P) % 3], s, dx < 0 ? 1 : dx > 0 ? -1 : 1); });
  },
  cam: t => push(15.6, 17.5, 1.0, 1.03, 540, 960, 1000, 540)(t),
};

// ───────────────────────────── R6: ông Lành changes the way of splitting. Name tag -> fixed rule -> a number 1-5; each household goes into the book of that number (B6) ─────────────────────────────
export const R6S = { books: SXC, bookY: 1175, houseY: 1030, tag: { cx: 760, cy: 620 }, abacus: { cx: 450, by: 700 }, chain: [760, 850, 940] };
const HOUSE_TO = [0, 1, 2, 3, 4, 1, 3];                         // seven households of the market hamlet -> a book each (illustration: the rule spreads them over all five)
const HOUSE_X = [120, 285, 480, 650, 820, 345, 690];
export const R6 = {
  id: 'R6',
  bg(k) { topBand(k); bottomBands(k); ground9(k, GROUND, 121); },
  dyn(k, t, P) {
    k.opt = { noLedger: true, robe: 'R', sleeve: 'R' }; CAST.ongLanh.draw(k, 150, 760 + bob(P + 1), .8, 1); k.opt = {};
    const ab = cnt(t, Q.ab6) + (t >= Q.nRule[0] && t < Q.nBook[0] ? Math.floor(t * 8) % 3 : 0);
    banTinh15(k, R6S.abacus.cx, R6S.abacus.by, .8, ab);
    if (t >= Q.tag6[0]) reveal(k, [650, 560, 880, 680], rev(t, Q.tag6), () => theTen15(k, R6S.tag.cx, R6S.tag.cy, 190, 86));
    // the five books, the households, the lines between them
    SXC.forEach((cx, i) => reveal(k, [cx - 80, 1130, cx + 80, 1230], rev(t, win(Q.books6[i], .25)), () => thinBook(k, cx, R6S.bookY, .5)));
    HOUSE_TO.forEach((b, i) => {
      if (t < Q.homes6[i] || t >= Q.costChip[0]) return;
      const x = HOUSE_X[i];
      reveal(k, [x - 50, 1000, x + 50, 1130], rev(t, win(Q.homes6[i], .2)), () => { nhaCo15(k, x, R6S.houseY, 64); });
      if (t >= Q.homes6[i] + .08) arrow15(k, x, 1118, lerp(x, SXC[b], .85), 1150, 4);
    });
    // the price: the question "the whole market hamlet" goes to all five books, the leaves turn one after another
    if (t >= Q.ask6[0]) { const f = ss(rev(t, Q.ask6)); SXC.forEach(cx => arrow15(k, 480 + (cx - 480) * .15, 940, lerp(480 + (cx - 480) * .15, cx, f), lerp(940, 1095, f), 5)); }
    Q.leaf6.forEach((w, i) => { if (t >= w) pageLeaf10(k, SXC[i] + 46, 1128 - [0, 8, 3, 8, 0][i], [-.5, .4, -.3, .5, -.4][i], .5); });
  },
  cam: t => push(17.74, 26.8, 1.0, 1.02, 540, 960, 985, 546)(t),
};

// ───────────────────────────── K: the closing print. Five keepers, five equal lines of three (B13) ─────────────────────────────
export const K = {
  id: 'K',
  bg(k) { topBand(k); bottomBands(k); ground9(k, GROUND, 131); },
  dyn(k, t, P) {
    SXC.forEach((cx, i) => {
      keeper(k, KEEPERS[i], cx, 880 + bob(P + i), .6, 1);
      anThu(k, cx - 56, cx + 56, 810, 884);
      thinBook(k, cx, 782, .42);
      const nq = 1 + cnt(t, Q.queue13);
      for (let j = nq - 1; j >= 0; j--) { k.opt = {}; CAST.danNonLa.draw(k, cx - 34 + j * 30, 1098 - j * 34 + [0, -3, 2][(i + j + P) % 3], .38 - j * .03, 1); }
    });
    k.stroke([[70, 1106], [890, 1106]], LW, { taper: [0, 0] });
  },
  cam: t => push(73.2, 76.0, 1.0, 1.02, 540, 960, 975, 546)(t),
};

// ───────────────────────────── T: the teaser. The store, chú Tào at the door; the whole market asks the store; the sun is high (B14) ─────────────────────────────
export const T = {
  id: 'T',
  bg(k) { topBand(k); bottomBands(k); ground9(k, GROUND, 141); },
  dyn(k, t, P) {
    reveal(k, [60, 560, 520, 1250], rev(t, Q.tease), () => {
      farRoofs10(k, 80, 860, 690, 8);
      khoLuong13(k, 250, 1238, .86);
      if (t >= Q.sack14[0]) baoGao13(k, 430, 1238, .9);
      k.opt = {}; CAST.chuTao.draw(k, 250, 1240 + bob(P), .8, 1);
      Q.sweat14.forEach((w, i) => { if (t >= w) giot15(k, [300, 196, 322][i], [960, 1000, 1030][i] + ((t - w) * 10) % 6, .9); });
    });
    reveal(k, [700, 440, 900, 600], rev(t, Q.tease), () => sun10(k, 800, 520, 48));
    const n = 3 + cnt(t, Q.crowd14);
    reveal(k, [440, 960, 900, 1260], rev(t, Q.tease), () => queueRow(k, 480, 1245, .5, n, 56, -1, P));
    Q.qT.forEach((w, i) => { if (t >= w) qMark(k, [560, 680, 790][i], [940, 920, 944][i] - ((t - w) * 6 % 6), 1.1); });
  },
  cam: t => push(76.3, 79.6, 1.0, 1.03, 540, 960, 985, 552)(t),
};

export const FRONT = { H, S, V, C, Q: Q5, R6, K, T };
