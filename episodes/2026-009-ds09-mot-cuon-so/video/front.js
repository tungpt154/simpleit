// Front sheets (the village prints) of ds09 "Một cuốn sổ, một ngọn đèn dầu". Each scene = { id, bg(k), dyn(k, t, P), cam(t), tags(c, t)? }.
//   bg  : drawn once into raw colour blocks (cached); dyn: drawn every 8 fps step over a copy of bg.   t is already quantised to 1/8 s; P = step % 3.
//   tags: drawn onto the finished sheet every frame (set by main.js: the words on the sign, the little labels).
// Sheets: P two panels, market over the clerk's desk (B1, B5) · H the clerk's house (B2, B3) · L the lanes that run to one book (B4) ·
//         R three roofs, three books (B6) · Z the closing print: three books above, the market open again below (B14) · N the teaser: two open books (B15).
import { lerp, clamp, ss, eio } from '/core/lib.js';
import { LW, LT, ell, q } from './kit.js';
import { FR, PAL } from './print.js';
import { CAST, drawCourier } from './cast.js';
import { Q, TXT } from './story.js';
import { topBand, bottomBands } from './common.js';
import { reveal, stall, mailbox, qMark, thoughtBubble, tally, crossMark } from './props.js';
import { dotRow } from './props7.js';
import { thickBook, slimArrow, lampInk } from './props8.js';
import { baHaiIcon } from './props5.js';
import { lampTipped, oilSpill, fireOnBook, burntBook, thinBook, signBoard, anThu, nhaThuBa, farRoofs, ongLanhLie, roofHouse, roofDinh, bookAlcove, pageLeaf, moon, sunMark, headDot, miniRoof, ground9, dashedBracket } from './props9.js';

const rev = (t, [a, b]) => clamp((t - a) / (b - a));
const push = (a, b, s0, s1, fx = 540, fy = 960, fy1 = fy, fx1 = fx) => t => { const u = eio(clamp((t - a) / (b - a))); return { s: lerp(s0, s1, u), fx: lerp(fx, fx1, u), fy: lerp(fy, fy1, u) }; };
const stepVal = (t, arr, d = 0) => arr.reduce((v, [a, x]) => t >= a ? x : v, d);
const bob = P => [0, -2, 0][P % 3];
const panel = (k, p) => { k.rect(p.x0, p.y0, p.x1, p.y1, null, { w: LW }); k.rect(p.x0 + 8, p.y0 + 8, p.x1 - 8, p.y1 - 8, null, { w: LT - 1.4 }); };
const STALLO = { canopy: 'G', wood: null };       // the stall of bà Hai: teal canopy, paper wood (no red, no yellow next to her red bib)

// ───────────────────────────── the market stall with bà Hai and her customers ─────────────────────────────
// o: { cx, by, s (stall), hs (bà Hai), custX: [x...], cs (customer scale), dir (+1 = facing right = away from the stall), P, ba }
function market(k, o) {
  const { cx, by, s, hs, custX, cs, dir = -1, P = 0, ba = true, people = true } = o;
  stall(k, cx, by, s, 'back', STALLO);
  if (ba && people) { k.opt = {}; CAST.baHai.draw(k, cx + 8, by + bob(P), hs, 1); }
  stall(k, cx, by, s, 'front', STALLO);
  if (people) custX.forEach((x, i) => { k.opt = {}; CAST.danNonLa.draw(k, x + (dir > 0 ? 14 : 0), by + [4, -4, 2][i % 3] + bob(P + i), cs, dir); });
}
// the hanging sign: the state of the board at time t on sheet id ('P' B1 + B5, 'Z' B14): returns the top y of the board or null (not there)
export const SIGN = { cx: 660, w: 400, h: 96, P: { y: 540, top: 452 }, Z: { y: 826, top: 808 } };
export function signState(t, id) {
  t = Math.floor(t * 8 + 1e-6) / 8;
  if (id === 'P') {
    const drop = t < 5 ? Q.signDrop1 : Q.signDrop5, y = SIGN.P.y;
    if (t < drop[0]) return null;
    return { y: t < drop[1] ? y - 70 : t < drop[2] ? y - 35 : y, top: SIGN.P.top };
  }
  if (id === 'Z') {
    if (t >= Q.signUp14[1]) return null;
    return { y: t >= Q.signUp14[0] ? SIGN.Z.y - 22 : SIGN.Z.y, top: SIGN.Z.top };
  }
  return null;
}

// ───────────────────────────── P: two panels, the market above and the clerk's desk below (B1 hook, B5 the whole story of the night) ─────────────────────────────
const PT = { x0: 90, y0: 450, x1: 910, y1: 870 }, PB = { x0: 90, y0: 900, x1: 910, y1: 1280 };
const GT = 850, GB = 1262, DESK_Y = 1180;
const LAMP_ANG = [15, 48, 82];
function deskScene(k, t, P, b1) {
  anThu(k, 130, 860, DESK_Y, GB);
  const steps = b1 ? Q.lampSteps : Q.lamp5, tip = b1 || t >= steps[0], ang = t >= steps[2] ? LAMP_ANG[2] : t >= steps[1] ? LAMP_ANG[1] : t >= steps[0] ? LAMP_ANG[0] : 0;
  const oilT = b1 ? Q.oilAt : Q.oil5, oilStep = t >= oilT + .25 ? 3 : t >= oilT + .12 ? 2 : t >= oilT ? 1 : 0;
  const fireT = b1 ? Q.fireAt : Q.fire5, burning = t >= fireT;
  // the ledger: whole, or with the paper edge burning away (B5)
  const ch = b1 ? 0 : t >= Q.char5[2] ? 3 : t >= Q.char5[1] ? 2 : t >= Q.char5[0] ? 1 : 0;
  if (ch > 0) burntBook(k, 300, 1062, 1, ch, P); else thickBook(k, 300, 1062, 1);
  if (tip && ang > 0) lampTipped(k, 660, DESK_Y, .95, ang, P, -1); else lampInk(k, 660, DESK_Y, .95, P, true);
  if (oilStep > 0) oilSpill(k, 430 + (oilStep === 1 ? 24 : oilStep === 2 ? 8 : 0), 470, DESK_Y, oilStep);
  if (burning) fireOnBook(k, 432, 1148, 1.0, P);
}
function sickRoom(k, t, P) {
  const r = rev(t, Q.wipe5);
  reveal(k, [PB.x0, PB.y0, PB.x1, PB.y1], r, () => {
    k.shape([[PB.x0 + 10, PB.y0 + 10], [PB.x1 - 10, PB.y0 + 10], [PB.x1 - 10, PB.y1 - 10], [PB.x0 + 10, PB.y1 - 10]], null, { line: false, sharp: true });
    const sw = t >= Q.sweat5[0] ? 1 + Math.floor((t - Q.sweat5[0]) * 8) % 2 : 0;
    ongLanhLie(k, 335, 1170, .85, { sweat: sw });
    const n = t >= Q.letters5[2] ? 3 : t >= Q.letters5[1] ? 2 : t >= Q.letters5[0] ? 1 : 0, fall = t >= Q.letters5[2] ? 2 : t >= Q.letters5[1] ? 1 : 0;
    reveal(k, [680, 1040, 860, 1270], rev(t, Q.mailIn), () => mailbox(k, 770, GB, .95, { fill: null, roof: 'G', ink: true, n, fall }));
    if (t >= Q.qMark5) qMark(k, 770, 1010 + [0, -4, 0][P % 3], 1.3);
  });
}
export const Psheet = {
  id: 'P',
  bg(k) {
    topBand(k); bottomBands(k);
    panel(k, PT); panel(k, PB);
    k.stroke([[PT.x0 + 14, GT], [PT.x1 - 14, GT]], LT + 1);
    k.stroke([[PB.x0 + 14, GB], [PB.x1 - 14, GB]], LT + 1);
  },
  dyn(k, t, P) {
    const b1 = t < 5;
    // — top panel: the market —
    const night = !b1 && t >= Q.moonIn[0] && t < Q.suns[0] - .3;
    const out = !b1 && t >= 20.2 && t < 23.35;                // the night: nobody at the stall
    const back = !b1 && t >= 23.35 && t < 23.6;
    const turned = b1 ? t >= Q.turn1 : t >= Q.signDrop5[2] + .1;
    const mk = () => market(k, { cx: 290, by: GT, s: .9, hs: .6, custX: [600, 700, 790], cs: .46, dir: turned ? 1 : -1, P, people: !out });
    if (back) reveal(k, [90, 450, 910, 870], rev(t, [23.35, 23.6]), mk); else mk();
    if (night) moon(k, 830, 512, 30);
    if (!b1) Q.suns.forEach((w, i) => { if (t >= w) { const r = rev(t, [w, w + .25]); reveal(k, [580 + i * 60, 470, 640 + i * 60, 530], r, () => sunMark(k, 610 + i * 60, 497, 18, false)); } });
    const sg = signState(t, 'P');
    if (sg) signBoard(k, SIGN.cx, sg.y, SIGN.w, SIGN.h, sg.top);
    // — the arrow of "buying on credit thanks to the book": dots from the market down to the book (B5a on) —
    if (!b1 && t >= Q.dotArrow5[0]) {
      const r = rev(t, Q.dotArrow5), yEnd = lerp(862, 944, r);
      dotRow(k, 500, 862, 500, yEnd, 18, 3.6);
      if (r >= 1) k.shape([[500, 960], [486, 934], [514, 934]], 'K', { w: LT - 1.5, sharp: true });
    }
    // — bottom panel —
    if (b1 || t < Q.wipe5[0] + .12) deskScene(k, t, P, b1);
    if (!b1 && t >= Q.wipe5[0]) sickRoom(k, t, P);
    // the crossed-out dotted arrow (B5d): a ✕ on the line where the credit used to flow
    if (!b1 && t >= Q.cross5) crossMark(k, 500, 884, 20);
  },
  cam: t => {
    if (t < 2.5) return push(0, 2.5, 1.0, 1.05, 540, 960, 1020, 505)(t);
    return push(17.52, 25.76, 1.0, 1.02)(t);
  },
};

// ───────────────────────────── H: the clerk's house — ông Lành behind the desk, the one book (B2), the thin book (B3) ─────────────────────────────
const HB = { cx: 690 };
export const H = {
  id: 'H',
  bg(k) {
    topBand(k); bottomBands(k); ground9(k, 1210, 61);
    nhaThuBa(k, 80, 900, 540, 610, 1210);
  },
  dyn(k, t, P) {
    const b3 = t >= 8.5;
    if (!b3) reveal(k, [90, 462, 890, 530], rev(t, Q.roofsIn), () => farRoofs(k, 130, 850, 470, 9)); else farRoofs(k, 130, 850, 470, 9);
    mailbox(k, 170, 1210, .85, { fill: null, roof: 'G', ink: true });
    const nodding = (t >= Q.nod[0] && t < Q.nod[1] + .2) ? [0, 4, 0, 4][Math.floor(t * 8) % 4] : 0;
    reveal(k, [200, 760, 480, 1230], b3 ? 1 : rev(t, Q.lanhIn), () => { k.opt = { noLedger: true, robe: 'R', sleeve: 'R' }; CAST.ongLanh.draw(k, 330, 1215 + bob(P) + nodding, .95, 1); k.opt = {}; });
    anThu(k, 230, 860, 1090, 1210);
    if (!b3) {
      reveal(k, [540, 860, 860, 1100], rev(t, Q.bookIn), () => thickBook(k, HB.cx, 976, 1));
      if (t >= Q.tagIn[0]) slimArrow(k, HB.cx, 846, HB.cx, 868, 6);
    } else {
      const bs = t >= Q.bump3[1] ? 1.06 : t >= Q.bump3[0] ? 1.03 : 1;
      thinBook(k, HB.cx, 1090 - 6 - 60 * bs, bs);
      // the thought bubble: about six little heads (not counted)
      reveal(k, [260, 590, 680, 830], rev(t, Q.bubbleIn), () => {
        thoughtBubble(k, 470, 700, 190, 95, 372, 872);
        const HP = [[395, 668], [470, 668], [545, 668], [395, 732], [470, 732], [545, 732]];
        HP.forEach(([x, y], i) => { if (t >= Q.heads[i]) headDot(k, x, y, 18); });
      });
    }
  },
  cam: t => t < 3.4 ? push(2.54, 3.4, 1.08, 1.0)(t) : t < 8.6 ? push(3.4, 8.6, 1.0, 1.03)(t) : push(8.68, 12.7, 1.03, 1.05)(t),
};

// ───────────────────────────── L: the lanes that run to one very thick book (B4) ─────────────────────────────
const LANES = [
  { a: [345, 800], b: [505, 960] },       // from bà Hai's stall
  { a: [200, 940], b: [505, 1035] },      // from the first small house
  { a: [300, 1130], b: [505, 1108] },     // from the second small house
];
// runners: [courier id, lane, start time, offset behind the door]
const RUN = [['quyt', 0, Q.runners[0], 0], ['mit', 1, Q.runners[1], 0], ['na', 2, Q.runners[2], 0], ['dua', 1, Q.runners[3], -22]];
export const L = {
  id: 'L',
  bg(k) {
    topBand(k); bottomBands(k); ground9(k, 1210, 71);
    nhaThuBa(k, 520, 910, 780, 850, 1210);
    anThu(k, 560, 880, 1150, 1210);
    // two small houses (the other lanes), in ink and teal
    miniRoof(k, 110, 850, 140, 'nha'); k.rect(70, 904, 150, 990, null, { w: LW - 1 }); k.rect(96, 930, 124, 990, 'K', { w: LT });
    miniRoof(k, 230, 1030, 140, 'nha'); k.rect(190, 1084, 270, 1200, null, { w: LW - 1 }); k.rect(216, 1130, 244, 1200, 'K', { w: LT });
    k.stroke([[300, 802], [420, 802]], LT); k.stroke([[130, 996], [330, 996]], LT - 1);
  },
  dyn(k, t, P) {
    const bump = t >= Q.bump4[1] ? 1.12 : t >= Q.bump4[0] ? 1.06 : 1;
    stall(k, 220, 780, .7, 'back', STALLO);
    k.opt = {}; CAST.baHai.draw(k, 226, 780 + bob(P), .5, 1);
    stall(k, 220, 780, .7, 'front', STALLO);
    thickBook(k, 720, 1013 - (bump - 1) * 100, bump, 270, 250);
    // arrows into the book: one per lane
    Q.arrows4.forEach((w, i) => { const r = rev(t, [w, w + .22]); const L2 = LANES[i]; reveal(k, [L2.a[0] - 20, Math.min(L2.a[1], L2.b[1]) - 30, L2.b[0] + 20, Math.max(L2.a[1], L2.b[1]) + 30], r, () => slimArrow(k, L2.a[0], L2.a[1], L2.b[0] - 6, L2.b[1], 7)); });
    // runners
    RUN.forEach(([id, lane, t0, off], i) => {
      if (t < t0) return;
      const u = clamp((t - t0) / 1.1), la = LANES[lane], x = lerp(la.a[0], la.b[0] - 40 + off, ss(u)) , y = lerp(la.a[1], la.b[1], ss(u)) + 70;
      drawCourier(id, k, x, y + bob(P + i), .5, 1, u < 1 ? 'run' : 'stand');
    });
  },
  cam: push(12.82, 17.22, 1.0, 1.04, 540, 980, 1000, 600),
};

// ───────────────────────────── R: three roofs, three books, Cam between them (B6) ─────────────────────────────
const RR = { y0: 540, y1: 700, ledge: 868, road: 1210 };
const HOUSES = [{ cx: 200, w: 260 }, { cx: 500, w: 290 }, { cx: 785, w: 230 }];
const CAMPATH = t => {
  if (t < Q.camRun[0]) return null;
  if (t < Q.camStop1 - .02) return { x: lerp(150, 470, ss(rev(t, [Q.camRun[0], Q.camStop1 - .02]))), dir: 1, pose: 'run' };
  if (t < 30.2) return { x: 470, dir: 1, pose: 'hold' };
  if (t < Q.camStop2 - .02) return { x: lerp(470, 760, ss(rev(t, [30.2, Q.camStop2 - .02]))), dir: 1, pose: 'run' };
  if (t < 31.0) return { x: 760, dir: 1, pose: 'hold' };
  if (t < 31.4) return { x: lerp(760, 640, ss(rev(t, [31.0, 31.4]))), dir: -1, pose: 'run' };
  return { x: 640, dir: -1, pose: 'stand' };
};
export const R = {
  id: 'R',
  bg(k) {
    topBand(k); bottomBands(k); ground9(k, 1235, 81);
    dotRow(k, 100, RR.road, 880, RR.road, 22, 3.4);
  },
  dyn(k, t, P) {
    roofHouse(k, HOUSES[0].cx, RR.y0, RR.y1, HOUSES[0].w, RR.ledge); bookAlcove(k, HOUSES[0].cx, RR.ledge, .5);
    if (t >= Q.dinhIn[0]) reveal(k, [350, 500, 660, 900], rev(t, [Q.dinhIn[0], Q.dinhIn[0] + .4]), () => { roofDinh(k, HOUSES[1].cx, RR.y0, RR.y1, HOUSES[1].w, RR.ledge); bookAlcove(k, HOUSES[1].cx, RR.ledge, .5); });
    if (t >= Q.nhaBaIn[0]) reveal(k, [660, 480, 930, 900], rev(t, [Q.nhaBaIn[0], Q.nhaBaIn[0] + .4]), () => { roofHouse(k, HOUSES[2].cx, RR.y0 + 4, RR.y1, HOUSES[2].w, RR.ledge, { tree: true }); bookAlcove(k, HOUSES[2].cx, RR.ledge, .5); });
    // the new pages Cam copies in (a loose page sticks out of the book: đình after the first visit, nhà cụ after the second)
    if (t >= Q.newLine1) pageLeaf(k, HOUSES[1].cx + 44, 752, .25, .7);
    if (t >= Q.newLine2) pageLeaf(k, HOUSES[2].cx + 44, 752, .25, .7);
    // cụ Bá points toward the đình
    if (t < Q.cuBaOut[1]) {
      const rIn = rev(t, Q.cuBaIn), rOut = 1 - rev(t, Q.cuBaOut), r = Math.min(rIn, rOut);
      reveal(k, [60, 900, 340, 1280], r, () => { k.opt = { point: t >= 26.4 }; CAST.cuBa.draw(k, 190, 1262 + bob(P), .75, 1); k.opt = {}; });
    }
    if (t >= Q.moon6[0]) reveal(k, [90, 450, 180, 520], rev(t, Q.moon6), () => moon(k, 130, 485, 26));
    const c = CAMPATH(t);
    if (c) {
      const rIn = rev(t, [Q.camRun[0], Q.camRun[0] + .25]);
      reveal(k, [c.x - 120, 960, c.x + 120, 1230], rIn, () => drawCourier('cam', k, c.x, RR.road + bob(P), .66, c.dir, c.pose));
      // a drop of sweat when she is tired (6C)
      if (t >= Q.sweat6[0] && t < Q.sweat6[1]) { const dy = [0, 10][Math.floor(t * 8) % 2]; k.shape([[c.x + 60, 1030 + dy], [c.x + 68, 1046 + dy], [c.x + 60, 1060 + dy], [c.x + 52, 1046 + dy]], null, { w: LT, sharp: true }); }
    }
    // 6C: the three books have the same number of lines, the dotted road lights up (bold)
    if (t >= Q.sync6[0]) {
      const r = rev(t, Q.sync6);
      reveal(k, [90, 880, 920, 1230], r, () => {
        HOUSES.forEach(h => { for (let i = 0; i < 4; i++) k.stroke([[h.cx - 54 + i * 28, RR.ledge + 13], [h.cx - 36 + i * 28, RR.ledge + 13]], LT - .4); k.stroke([[h.cx, RR.ledge + 30], [h.cx, RR.road - 8]], LT + 1.5); });
        k.stroke([[100, RR.road], [880, RR.road]], LT + 3);
      });
    }
  },
  cam: push(26.06, 33.5, 1.0, 1.02),
};

// ───────────────────────────── Z: the closing print (B14): three books above, the market open again below ─────────────────────────────
const ZT = { x0: 90, y0: 450, x1: 910, y1: 780 }, ZB = { x0: 90, y0: 806, x1: 910, y1: 1175 };
const ZG = 1160;
export const Z = {
  id: 'Z',
  bg(k) {
    topBand(k); bottomBands(k);
    panel(k, ZT); panel(k, ZB);
    k.stroke([[ZB.x0 + 14, ZG], [ZB.x1 - 14, ZG]], LT + 1);
    dotRow(k, 130, 736, 870, 736, 22, 3);
  },
  dyn(k, t, P) {
    const LY = { y0: 496, y1: 568, ledge: 650 };
    roofHouse(k, 220, LY.y0, LY.y1, 190, LY.ledge); bookAlcove(k, 220, LY.ledge, .34);
    roofDinh(k, 500, LY.y0, LY.y1, 210, LY.ledge); bookAlcove(k, 500, LY.ledge, .34);
    roofHouse(k, 780, LY.y0, LY.y1, 190, LY.ledge); bookAlcove(k, 780, LY.ledge, .34);
    // the market, open again: customers walk up to the stall; the sign is pulled up
    const w = rev(t, Q.walk14), cust = [760 - 150 * ss(w), 850 - 150 * ss(w)];
    market(k, { cx: 300, by: ZG, s: .78, hs: .52, custX: cust, cs: .44, dir: -1, P });
    const sg = signState(t, 'Z');
    if (sg) signBoard(k, SIGN.cx, sg.y, SIGN.w, SIGN.h, sg.top);
  },
  cam: push(71.9, 75.02, 1.0, 1.02),
};

// ───────────────────────────── N: the teaser (B15): two open books side by side, the same row, different tally ─────────────────────────────
const NB = [{ x0: 90, x1: 470, kind: 'dinh', n: 3 }, { x0: 510, x1: 890, kind: 'nha', n: 7 }];
function openBook(k, x0, y0, x1, y1) {
  const mx = (x0 + x1) / 2;
  k.rect(x0 + 8, y0 + 10, x1 + 8, y1 + 10, 'K', { w: LT });
  k.rect(x0, y0, mx, y1, null, { w: LW }); k.rect(mx, y0, x1, y1, null, { w: LW });
  k.stroke([[mx, y0], [mx, y1]], LW);
  for (let i = 0; i < 3; i++) { k.stroke([[x0 + 28, y0 + 56 + i * 42], [mx - 28, y0 + 56 + i * 42]], LT - 1.8); k.stroke([[mx + 28, y0 + 56 + i * 42], [x1 - 28, y0 + 56 + i * 42]], LT - 1.8); }
}
export const N = {
  id: 'N',
  bg(k) { topBand(k); bottomBands(k); },
  dyn(k, t, P) {
    NB.forEach((b, i) => {
      const rb = rev(t, [Q.books15[0] + i * .12, Q.books15[1] + i * .12]);
      reveal(k, [b.x0 - 20, 690, b.x1 + 30, 1100], rb, () => openBook(k, b.x0, 700, b.x1, 1080));
      const rr = rev(t, i ? Q.roofR : Q.roofL);
      reveal(k, [b.x0, 540, b.x1, 700], rr, () => miniRoof(k, (b.x0 + b.x1) / 2, 570, b.kind === 'dinh' ? 230 : 210, b.kind));
      // the same row on both sides: bà Hai (ink and teal, no red), a short rule
      reveal(k, [b.x0 + 20, 800, b.x1 - 20, 920], rev(t, Q.baHai15), () => { baHaiIcon(k, b.x0 + 120, 912, .21, 1, { finger: true }); k.stroke([[b.x0 + 190, 880], [b.x1 - 40, 880]], LT); });
      // the tally of this book
      const wt = i ? Q.tallyR : Q.tallyL;
      reveal(k, [b.x0 + 60, 930, b.x1 - 40, 1030], rev(t, wt), () => tally(k, b.x0 + 100, 985, b.n, 1.25));
    });
    if (t >= Q.ring15[0]) { const r = rev(t, Q.ring15); dashedBracket(k, 110, 930, 870, 1040, 7, 34, 18, r); }
  },
  cam: push(75.32, 78.04, 1.0, 1.03),
};

export const FRONT = { P: Psheet, H, L, R, Z, N };
