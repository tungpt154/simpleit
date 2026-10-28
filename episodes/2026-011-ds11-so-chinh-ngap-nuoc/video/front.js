// Front sheets (the village prints) of ds11 "Sổ chính ngập nước". Each scene = { id, bg(k), dyn(k, t, P), cam(t), tags(c, t)? }.
//   bg  : drawn once into raw colour blocks (cached); dyn: drawn every 8 fps step over a copy of bg.   t is already quantised to 1/8 s; P = step % 3.
//   tags: drawn onto the finished sheet every frame (set by main.js: the words on the book, the labels, the chips).
// Sheets: S the hook, bác Thiết with empty hands before the đình (B1) · R2 two houses, two books, the copy arrow (B2) · L the flood: roof only, stakes, the dò that cannot pass (B3) ·
//         P3 three panels, three days (B4) · N Cam and the wet slip, the book with missing lines (B5) · R6 the new law (B6) · R13 the closing print, the water goes down (B13) · F the teaser (B14).
// Colour rules (storyboard): paper ground; yellow only in the narrow strip of earth and on figures; water = flood (teal with paper bands); flooded roofs and boats are paper + ink + red.
import { lerp, clamp, ss, eio } from '/core/lib.js';
import { LW, LT, ell, q } from './kit.js';
import { FR, PAL } from './print.js';
import { CAST, drawCourier } from './cast.js';
import { Q } from './story.js';
import { topBand, bottomBands } from './common.js';
import { reveal, checkMark, crossMark } from './props.js';
import { dotRow } from './props7.js';
import { thickBook } from './props8.js';
import { roofHouse, roofDinh, thinBook, ground9, dashedBracket, dashedInk } from './props9.js';
import { thickPoly, bigCross } from './props4.js';
import { receipt, penIcon, eyeIcon, queueRow, flood, miniHouse, ledgerBox, arrow10, pageLeaf10, sun10, signBoard10, hourglass } from './props10.js';
import { seal11, nhaNgap, stakes, gatePosts, dongDo, thietShrug, camWet, wetSlip, lens, pageOpen, bookOpen, matWeave, ongLanhWade } from './props11.js';

const rev = (t, [a, b]) => clamp((t - a) / (b - a));
const push = (a, b, s0, s1, fx = 540, fy = 960, fy1 = fy, fx1 = fx) => t => { const u = eio(clamp((t - a) / (b - a))); return { s: lerp(s0, s1, u), fx: lerp(fx, fx1, u), fy: lerp(fy, fy1, u) }; };
const bob = P => [0, -2, 0][P % 3];
const panel = (k, p) => { k.rect(p.x0, p.y0, p.x1, p.y1, null, { w: LW }); k.rect(p.x0 + 8, p.y0 + 8, p.x1 - 8, p.y1 - 8, null, { w: LT - 1.4 }); };
const arrowHead = (k, x, y, ang, s = 1) => { const c = Math.cos(ang), sn = Math.sin(ang), P = ([a, b]) => [x + (a * c - b * sn) * s, y + (a * sn + b * c) * s]; k.shape([[0, 0], [-34, -17], [-34, 17]].map(P), 'K', { w: LT - 1, sharp: true }); };
// a dotted arrow from (x0, y0) to (x1, y1) with a head, r = how much of it is printed (0..1)
function dotArrow(k, x0, y0, x1, y1, r = 1, step = 17, head = true) {
  if (r <= 0) return;
  const xe = lerp(x0, x1, r), ye = lerp(y0, y1, r), ang = Math.atan2(y1 - y0, x1 - x0);
  dotRow(k, x0, y0, xe - Math.cos(ang) * (head ? 28 : 0), ye - Math.sin(ang) * (head ? 28 : 0), step, 4.6);
  if (r >= 1 && head) arrowHead(k, x1, y1, ang);
}
// a big black cross (the "no" mark) with a heavier weight
const xMark = (k, x, y, r = 40, w = 11) => { k.stroke([[x - r, y - r], [x + r, y + r]], w, { taper: [.1, .1] }); k.stroke([[x + r, y - r], [x - r, y + r]], w, { taper: [.1, .1] }); };
const redRing = (k, cx, cy, rx, ry, f, w = 8) => { const n = Math.round(f * 44); if (n < 2) return; thickPoly(k, Array.from({ length: n + 1 }, (_, i) => { const a = -Math.PI / 2 + i / 44 * Math.PI * 2; return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]; }), w, 'R'); };
const GAPLY = 1232;

// the ledger on its easel in front of the đình (v3: the ruled row is tall enough for two lines of lettering); returns the centre of that row
function bookBoard11(k, x0, y0, x1, y1, ground) {
  [x0 + 36, x1 - 70].forEach(x => k.rect(x, y1, x + 22, ground, 'K', { w: LT }));
  k.stroke([[x0 + 36, y1 + 60], [x1 - 48, y1 + 60]], LT);
  k.rect(x0 - 10, y0 - 10, x1 + 4, y1 + 12, null, { w: LW });
  k.rect(x0, y0, x1 - 30, y1, null, { w: LT + 1 });
  k.rect(x1 - 30, y0 - 10, x1 + 4, y1 + 12, 'R', { w: LW - 1 });
  for (let i = 0; i < 4; i++) k.cut('R', [[x1 - 22, y0 + 20 + i * 62], [x1 - 6, y0 + 20 + i * 62]], 3);
  for (let i = 0; i < 4; i++) k.stroke([[x0 + 30 + i * 18, y0 + 34], [x0 + 32 + i * 18, y0 + 78]], LT + 2, { taper: [.1, .1] });
  k.stroke([[x0 + 30, y0 + 108], [x1 - 56, y0 + 108]], LT - 1);
  const oy = y0 + (y1 - y0) * .62;
  k.stroke([[x0 + 22, oy + 62], [x1 - 50, oy + 62]], LT - 1); k.stroke([[x0 + 22, oy - 62], [x1 - 50, oy - 62]], LT - 1);
  return { x: (x0 + x1 - 30) / 2, y: oy };
}

// ───────────────────────────── S: bác Thiết with empty hands before the đình, the book that says "còn nợ" ringed in red (B1) ─────────────────────────────
export const BOOK = { x0: 450, y0: 790, x1: 810, y1: 1120 };
export const OWE = { x: (BOOK.x0 + BOOK.x1 - 30) / 2, y: BOOK.y0 + (BOOK.y1 - BOOK.y0) * .62 };
export const Ssheet = {
  id: 'S',
  bg(k) { topBand(k); bottomBands(k); ground9(k, GAPLY, 71); roofDinh(k, 560, 470, 650, 680, 1200); },
  dyn(k, t, P) {
    bookBoard11(k, BOOK.x0, BOOK.y0, BOOK.x1, BOOK.y1, 1232);
    thietShrug(k, 250, 1232 + bob(P), .85, 1, t < Q.shrugIn[0] ? 0 : P);
    redRing(k, OWE.x + 2, OWE.y, 192, 82, rev(t, Q.ringOwe));
  },
  cam: t => push(0, 3.4, 1.0, 1.05, 540, 960, 1000, 556)(t),
};

// ───────────────────────────── R2: two houses, two books, one copy arrow (B2) ─────────────────────────────
const H2 = { y0: 490, y1: 650, ledge: 820 };
export const R2 = {
  id: 'R2',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1236, 81); },
  dyn(k, t, P) {
    reveal(k, [60, 450, 420, 1000], rev(t, Q.house1), () => {
      roofHouse(k, 235, H2.y0, H2.y1, 330, H2.ledge);
      thickBook(k, 235, 736, .72);
      if (t >= Q.seal2[0]) seal11(k, 296, 702, 50, rev(t, Q.seal2));
      signBoard10(k, 330, 872, 170, 84, H2.ledge + 26); penIcon(k, 322, 914, .62, -.35);
    });
    reveal(k, [540, 440, 930, 1000], rev(t, Q.house2), () => {
      roofDinh(k, 735, H2.y0, H2.y1, 340, H2.ledge);
      thinBook(k, 735, 764, .8);
      signBoard10(k, 740, 872, 170, 84, H2.ledge + 26); eyeIcon(k, 740, 914, .5);
    });
    reveal(k, [60, 900, 400, 1260], rev(t, Q.lanh2), () => { k.opt = { noLedger: true, robe: 'R', sleeve: 'R' }; CAST.ongLanh.draw(k, 170, 1232 + bob(P), .55, 1); k.opt = {}; });
    reveal(k, [405, 700, 560, 780], rev(t, Q.arr2), () => arrow10(k, 412, 740, 552, 740, 10));
  },
  cam: t => t < 4.3 ? push(3.66, 4.3, 1.04, 1.0)(t) : push(4.3, 8.0, 1.0, 1.03)(t),
};

// ───────────────────────────── L: the flood. Roof only, stakes of the alley, the gate, the dò that cannot pass (B3) ─────────────────────────────
const waterL = t => t >= Q.water3[2] ? 820 : t >= Q.water3[1] ? 880 : t >= Q.water3[0] ? 940 : 1000;
export const Lsheet = {
  id: 'L',
  bg(k) { topBand(k); bottomBands(k); },
  dyn(k, t, P) {
    // far roofs and the house of ông Lành (only the roof shows, paper + red ridge), the stakes and the gate: all drawn before the water
    miniHouse(k, 180, 486, 100, 'nha'); miniHouse(k, 300, 480, 90, 'nha');
    nhaNgap(k, 250, 600, 760, 340, 1010);
    stakes(k, 450, 2, 52, 704, 1010);
    gatePosts(k, 640, 130, 700, 1010);
    flood(k, waterL(t), 56, 1026, 1290, P);
    // the dò comes in from the right, rises with the water and leans on the gate post
    const u = ss(rev(t, Q.boat3)), x = lerp(1010, 768, u), wl = waterL(t) + 14 + bob(P);
    if (u > 0) dongDo(k, x, wl, .86, u >= 1 ? 'stuck' : 'drift', P, 1);
    // the way is shut: a dotted line from the dò to the house with a big black cross over it
    if (t >= Q.cross3[0]) { dotArrow(k, 850, 636, 436, 648, 1, 24, false); const r = rev(t, Q.cross3); reveal(k, [560, 560, 730, 740], r, () => xMark(k, 644, 646, 56, 13)); }
  },
  cam: t => push(8.2, 10.0, 1.0, 1.04, 540, 960, 930, 556)(t),
};

// ───────────────────────────── P3: three panels, three days (B4) ─────────────────────────────
export const PN = [{ x0: 80, y0: 265, x1: 900, y1: 585 }, { x0: 80, y0: 610, x1: 900, y1: 930 }, { x0: 80, y0: 955, x1: 900, y1: 1290 }];
const stripY = (k, x0, x1, y) => k.shape([[x0, y], [x1, y - 2], [x1, y + 22], [x0, y + 22]], 'Y', { line: false, sharp: true });
export const P3 = {
  id: 'P3',
  bg(k) { topBand(k); bottomBands(k); PN.forEach(p => panel(k, p)); },
  dyn(k, t, P) {
    // K1: the market waits. The flooded house on the left, bà Hai and two villagers on dry ground, the hourglass
    reveal(k, [PN[0].x0, PN[0].y0, PN[0].x1, PN[0].y1], rev(t, Q.k1), () => {
      nhaNgap(k, 215, 392, 452, 200, 580); flood(k, 510, 98, 440, 574, P);
      k.stroke([[470, 572], [884, 572]], LT + 1);
      CAST.baHai.draw(k, 640, 568 + bob(P), .43, -1);
      k.opt = {}; CAST.danNonLa.draw(k, 760, 568 + bob(P + 1), .4, -1); CAST.danNonLa.draw(k, 836, 568 + bob(P + 2), .4, -1);
      hourglass(k, 540, 516, .56, t >= Q.sand4[2] ? 0 : t >= Q.sand4[1] ? 1 : t >= Q.sand4[0] ? 2 : 3);
    });
    // K2: nobody can write. A villager with the brush, a blank page, the way to the house crossed out
    reveal(k, [PN[1].x0, PN[1].y0, PN[1].x1, PN[1].y1], rev(t, Q.k2), () => {
      nhaNgap(k, 215, 737, 797, 200, 925); flood(k, 855, 98, 440, 920, P);
      k.stroke([[470, 917], [884, 917]], LT + 1);
      k.opt = {}; CAST.danNonLa.draw(k, 600, 913 + bob(P), .44, -1);
      const down = t >= Q.penDown4[0] && t < Q.cross4[1];
      penIcon(k, down ? 536 : 548, down ? 806 : 770, .56, down ? 2.55 : 2.2);
      pageLeaf10(k, 790, 836, .08, 2.0);
      const r = rev(t, Q.cross4);
      if (r > 0) { dotArrow(k, 530, 790, 470, 790, 1, 20, false); reveal(k, [440, 740, 560, 850], r, () => xMark(k, 500, 790, 30, 9)); }
    });
    // K3: day 3 — cụ Bá points at the book of the đình and the seal goes on it
    reveal(k, [PN[2].x0, PN[2].y0, PN[2].x1, PN[2].y1], rev(t, Q.k3), () => {
      stripY(k, 96, 884, 1262);
      roofDinh(k, 700, 1058, 1112, 300, 1218);
      thickBook(k, 700, 1163, .45);
      if (t >= Q.seal4[0]) seal11(k, 738, 1138, 38, rev(t, Q.seal4));
      const pt = t >= Q.point4[0] && t < Q.stroke4[0];
      k.opt = pt ? { point: true } : { stroke: t >= Q.stroke4[0] ? [1, 2, 0][Math.floor((t - Q.stroke4[0]) * 8) % 3] || 0 : 0 };
      CAST.cuBa.draw(k, 400, 1262 + bob(P), .5, 1); k.opt = {};
    });
  },
  cam: t => push(10.26, 15.9, 1.0, 1.02, 540, 960, 975, 548)(t),
};

// ───────────────────────────── N: Cam and the wet slip; the book of the đình with the lines it never got (B5) ─────────────────────────────
export const LENS = { x: 710, y: 625, r: 165 };
export const PGE = { x0: 90, y0: 450, x1: 470, y1: 740 };
export const SLIP = { x: 706, y: 612 };
export const Nsheet = {
  id: 'N',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1236, 91); },
  dyn(k, t, P) {
    reveal(k, [PGE.x0 - 20, PGE.y0 - 20, PGE.x1 + 30, PGE.y1 + 30], rev(t, Q.page5), () => {
      pageOpen(k, PGE.x0, PGE.y0, PGE.x1, PGE.y1, 4, 3, t >= Q.blank5[2] ? 3 : t >= Q.blank5[1] ? 2 : t >= Q.blank5[0] ? 1 : 0);
    });
    if (t >= Q.bracket5[0]) dashedBracket(k, 70, 618, 490, 726, 7, 34, 18, rev(t, Q.bracket5));
    // Cam, wet, under the page; the slip in the lens
    reveal(k, [60, 880, 640, 1300], rev(t, Q.cam5), () => {
      drawCourier('cam', k, 330, 1262 + bob(P), 1.2, 1, 'stand'); camWet(k, 330, 1262 + bob(P), 1.2, 1, P);
    });
    reveal(k, [LENS.x - LENS.r - 10, LENS.y - LENS.r - 10, LENS.x + LENS.r + 10, LENS.y + LENS.r + 10], rev(t, Q.lens5), () => { lens(k, LENS.x, LENS.y, LENS.r); wetSlip(k, LENS.x + 2, LENS.y + 6, 1.0, P); });
    if (t >= Q.dot5a[0]) dotArrow(k, 392, 1130, 650, 800, rev(t, Q.dot5a), 18);
    if (t >= Q.dot5b[0]) dotArrow(k, 548, 700, 500, 690, rev(t, Q.dot5b), 16);
  },
  cam: t => push(16.16, 20.3, 1.0, 1.03, 540, 960, 985, 548)(t),
};

// ───────────────────────────── R6: the new law — three houses, the sign, a line of people, Cam between the đình and cụ Bá's house (B6) ─────────────────────────────
const R6 = { y0: 500, y1: 630, ledge: 760, by: 1250 };
export const SIGN6 = { cx: 490, y: 790 };
export const R6sheet = {
  id: 'R6',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1262, 91); roofDinh(k, 490, R6.y0, R6.y1, 300, R6.ledge); },
  dyn(k, t, P) {
    // nhà ông Lành under water (the roof only), his old book dashed, crossed out
    nhaNgap(k, 190, R6.y0, R6.y1, 240, 1010);
    ledgerBox(k, 112, 652, 268, 756, { state: 'ghost' });
    if (t >= Q.cross6[0]) reveal(k, [100, 640, 290, 770], rev(t, Q.cross6), () => xMark(k, 190, 704, 40, 11));
    flood(k, 790, 66, 322, 1010, P);
    // cụ Bá's house, his thin book
    roofHouse(k, 786, R6.y0 + 4, R6.y1, 220, R6.ledge, { tree: true });
    thinBook(k, 786, 706, .62);
    // the book of the đình is now the main book: the seal
    thickBook(k, 490, 702, .5); seal11(k, 520, 678, 36);
    // the law sign comes down in three steps; the three suns on it
    const sd = t >= Q.sign6[2] ? 0 : t >= Q.sign6[1] ? 26 : t >= Q.sign6[0] ? 58 : null;
    if (sd !== null) {
      signBoard10(k, SIGN6.cx, SIGN6.y - sd, 300, 92, R6.ledge + 26);
      Q.sun6.forEach((w, i) => { if (t >= w) sun10(k, 410 + i * 80, SIGN6.y - sd + 46, 17); });
    }
    // cụ Bá raises his hand
    k.opt = t >= Q.bá6[0] ? { point: true } : {}; CAST.cuBa.draw(k, 856, R6.by + bob(P), .55, -1); k.opt = {};
    // a villager writes a line in the book of the đình
    const man = rev(t, Q.man6) * (1 - rev(t, [26.30, 26.55]));
    if (man > 0 && man < 1.001) {
      const x = lerp(700, 622, ss(rev(t, Q.man6))), pa = (t >= Q.dip6[0] && t < Q.dip6[1] + .1) ? 2.55 : 2.25;
      k.opt = {}; CAST.danNonLa.draw(k, x, R6.by + bob(P + 1), .5, -1); penIcon(k, x - 66, R6.by - 118, .6, pa);
      if (t >= Q.dip6[0]) dotArrow(k, x - 80, R6.by - 190, 538, 730, rev(t, [Q.dip6[0], Q.dip6[0] + .3]), 16);
    }
    if (t >= Q.line6) k.stroke([[462, 726], [520, 726]], LT + 2, { taper: [.1, .1] });
    // Cam: đình -> nhà cụ Bá with a page, back with the stamped receipt
    const run1 = t >= Q.cam6a[0] && t < Q.cam6a[1], run2 = t >= Q.cam6b[0] && t < Q.cam6b[1] + .3;
    if (run1) { const u = ss(rev(t, Q.cam6a)), x = lerp(640, 770, u); drawCourier('cam', k, x, R6.by + bob(P), .62, 1, 'run'); pageLeaf10(k, x + 40, R6.by - 120 + bob(P), -.2, .5); }
    if (t >= Q.leaf6[0] && t < Q.cam6b[0] && !run1) { drawCourier('cam', k, 770, R6.by + bob(P), .62, -1, 'stand'); pageLeaf10(k, 786, 764, -.1, .5); }
    if (run2) { const u = ss(rev(t, Q.cam6b)), x = lerp(770, 640, u); drawCourier('cam', k, x, R6.by + bob(P), .62, -1, 'run'); receipt(k, x - 56, R6.by - 128 + bob(P), .42, rev(t, Q.recStamp6)); }
    if (t >= Q.check6[0] && t < 31) reveal(k, [540, 640, 640, 740], rev(t, Q.check6), () => checkMark(k, 574, 690, 26));
    if (t >= Q.leaf6[0]) { k.stroke([[756, 702], [800, 702]], LT + 1.6, { taper: [.1, .1] }); k.stroke([[758, 716], [790, 716]], LT + 1.6, { taper: [.1, .1] }); }
    // the line of people in front of the đình, longer and longer
    const n = t >= Q.queue6[3] ? 8 : t >= Q.queue6[2] ? 7 : t >= Q.queue6[1] ? 6 : t >= Q.queue6[0] ? 5 : 4;
    queueRow(k, 330, R6.by, .46, n, 44, 1, P);
  },
  cam: t => push(20.54, 30.9, 1.0, 1.02, 540, 960, 975, 546)(t),
};

// ───────────────────────────── R13: the closing print — the water goes down, the book of the đình lies open on the mat (B13) ─────────────────────────────
const waterR = t => t >= Q.water13[2] ? 1090 : t >= Q.water13[1] ? 1030 : t >= Q.water13[0] ? 970 : 930;
export const R13 = {
  id: 'R13',
  bg(k) {
    topBand(k); bottomBands(k); ground9(k, 1262, 101);
    roofDinh(k, 580, 500, 650, 500, 940);
    matWeave(k, 340, 760, 820, 920); bookOpen(k, 400, 770, 760, 902, 5); seal11(k, 722, 800, 48);
  },
  dyn(k, t, P) {
    roofHouse(k, 150, 560, 680, 190, 1040);
    flood(k, waterR(t), 66, 900, 1180, P);
  },
  cam: t => push(69.6, 73.5, 1.0, 1.02, 540, 960, 975, 546)(t),
};

// ───────────────────────────── F: the teaser — the water is going down; ông Lành wades home and shakes his old book; someone is already writing at the đình; Cam looks both ways (B14) ─────────────────────────────
export const F = {
  id: 'F',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1232, 111); },
  dyn(k, t, P) {
    reveal(k, [60, 440, 920, 1300], rev(t, Q.tease), () => {
      roofHouse(k, 205, 480, 630, 270, 800);
      roofDinh(k, 735, 480, 630, 330, 800);
      // the book of the đình on its easel, the seal on it, and a villager writing
      bookBoard11(k, 660, 800, 890, 950, 1232); seal11(k, 740, 850, 44);
      k.opt = {}; CAST.danNonLa.draw(k, 748, 1240 + bob(P + 1), .7, -1);
      const dip = Q.dan14.some(w => t >= w && t < w + .2);
      penIcon(k, 748 - 96, 1240 - 218 + (dip ? 8 : 0), .72, dip ? 2.5 : 2.2);
      if (t >= Q.dan14[0]) k.stroke([[690, 870], [740, 870]], LT + 2, { taper: [.1, .1] });
      if (t >= Q.dan14[2]) k.stroke([[692, 890], [734, 890]], LT + 2, { taper: [.1, .1] });
      // Cam: big, in front of the paper, looking left and right, the receipt in her hand
      const dir = t >= Q.lookR ? 1 : t >= Q.lookL ? -1 : 1;
      drawCourier('cam', k, 500, 1270 + bob(P), 1.35, dir, 'stand');
      receipt(k, 500 + dir * 128, 1270 - 232 + bob(P), .62, 1);
      // ông Lành wades home
      const wu = ss(rev(t, Q.wade)), lx = lerp(330, 252, wu), ly = 1240 + bob(P + 2) + (t >= Q.wade[0] && t < Q.wade[1] ? [0, -6, 0][P % 3] : 0);
      ongLanhWade(k, lx, ly, .85, 1);
      const sk = t >= Q.shake14[2] ? 2 : t >= Q.shake14[1] ? 1 : t >= Q.shake14[0] ? 0 : -1, off = [[-8, -18], [6, 6], [-4, -10]][sk < 0 ? 0 : sk];
      const bx = lx - 78 + off[0], by = ly - 150 + off[1];
      if (t >= Q.wade[0]) {
        thickBook(k, bx, by, .4); seal11(k, bx + 22, by - 18, 28);
        if (sk >= 0) for (let i = 0; i < 3; i++) k.shape(q([bx - 60 + i * 52, by + 50 + off[1]], [bx - 54 + i * 52, by + 62 + off[1]], [bx - 60 + i * 52, by + 70 + off[1]], 4).concat(q([bx - 60 + i * 52, by + 70 + off[1]], [bx - 66 + i * 52, by + 62 + off[1]], [bx - 60 + i * 52, by + 50 + off[1]], 4)), 'G', { w: LT - 1.4 });
      }
      flood(k, t >= Q.wade[0] ? 1204 : 1182, 66, 396, 1300, P);
    });
  },
  cam: t => push(73.82, 77.4, 1.0, 1.03, 540, 960, 985, 552)(t),
};

export const FRONT = { S: Ssheet, R2, L: Lsheet, P3, N: Nsheet, R6: R6sheet, R13, F };
