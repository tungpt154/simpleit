// Front sheets (the village prints) of ds10 "Hai cuốn sổ, hai con số". Each scene = { id, bg(k), dyn(k, t, P), cam(t), tags(c, t)? }.
//   bg  : drawn once into raw colour blocks (cached); dyn: drawn every 8 fps step over a copy of bg.   t is already quantised to 1/8 s; P = step % 3.
//   tags: drawn onto the finished sheet every frame (set by main.js: the words on the book, the little chips).
// Sheets: S the hook, bà Hai before the đình (B1) · R2 three roofs, three books (B2) · T night / morning (B3) · U the heap of pages (B4) ·
//         R56 one sheet for B5 (three books out of step) and B6 (the law) · R13 the closing print (B13) · F the teaser, the flood (B14).
import { lerp, clamp, ss, eio } from '/core/lib.js';
import { LW, LT, ell, q } from './kit.js';
import { FR, PAL } from './print.js';
import { CAST, drawCourier } from './cast.js';
import { Q } from './story.js';
import { topBand, bottomBands } from './common.js';
import { reveal, qMark, tally, checkMark } from './props.js';
import { dotRow } from './props7.js';
import { thickBook, slimArrow } from './props8.js';
import { baHaiIcon } from './props5.js';
import { anThu, nhaThuBa, roofHouse, roofDinh, bookAlcove, ground9, dashedBracket } from './props9.js';
import { miniHouse, receipt, bookBoard, penIcon, eyeIcon, pageHeap, queueRow, chanCao, flood, ledgerCard, lampDim, farRoofs10, signBoard10, arrow10, pageLeaf10, houseTree, moon10, sun10, miniRoof10 } from './props10.js';

const rev = (t, [a, b]) => clamp((t - a) / (b - a));
const push = (a, b, s0, s1, fx = 540, fy = 960, fy1 = fy, fx1 = fx) => t => { const u = eio(clamp((t - a) / (b - a))); return { s: lerp(s0, s1, u), fx: lerp(fx, fx1, u), fy: lerp(fy, fy1, u) }; };
const bob = P => [0, -2, 0][P % 3];
const panel = (k, p) => { k.rect(p.x0, p.y0, p.x1, p.y1, null, { w: LW }); k.rect(p.x0 + 8, p.y0 + 8, p.x1 - 8, p.y1 - 8, null, { w: LT - 1.4 }); };
const arrowHead = (k, x, y, ang, s = 1) => { const c = Math.cos(ang), sn = Math.sin(ang), P = ([a, b]) => [x + (a * c - b * sn) * s, y + (a * sn + b * c) * s]; k.shape([[0, 0], [-34, -17], [-34, 17]].map(P), 'K', { w: LT - 1, sharp: true }); };
// a dotted arrow from (x0, y0) to (x1, y1) with a head, r = how much of it is printed (0..1)
function dotArrow(k, x0, y0, x1, y1, r = 1, step = 17) {
  if (r <= 0) return;
  const xe = lerp(x0, x1, r), ye = lerp(y0, y1, r), ang = Math.atan2(y1 - y0, x1 - x0);
  dotRow(k, x0, y0, xe - Math.cos(ang) * 28, ye - Math.sin(ang) * 28, step, 4.6);
  if (r >= 1) arrowHead(k, x1, y1, ang);
}

// ───────────────────────────── S: bà Hai before the đình, the stamped receipt and the book that still says "còn nợ" (B1) ─────────────────────────────
export const BOOK = { x0: 520, y0: 800, x1: 790, y1: 1130 };
export const OWE = { x: (BOOK.x0 + BOOK.x1 - 30) / 2 - 4, y: BOOK.y0 + (BOOK.y1 - BOOK.y0) * .62 };
export const Ssheet = {
  id: 'S',
  bg(k) {
    topBand(k); bottomBands(k); ground9(k, 1232, 71);
    roofDinh(k, 470, 470, 650, 700, 1200);
  },
  dyn(k, t, P) {
    bookBoard(k, BOOK.x0, BOOK.y0, BOOK.x1, BOOK.y1, 1200);
    CAST.baHai.draw(k, 215, 1230 + bob(P), 1.0, 1);
    const sp = rev(t, Q.recStamp);
    receipt(k, 382, 872, 1.05, sp > 0 ? Math.max(.02, sp) : 0);
    dotArrow(k, 462, 950, 508, OWE.y + 8, rev(t, Q.fingerPt));
  },
  cam: t => push(0, 2.5, 1.0, 1.05, 540, 960, 1000, 562)(t),
};

// ───────────────────────────── R2: three roofs, three books, Cam between them (B2) ─────────────────────────────
const RR = { y0: 548, y1: 706, ledge: 868, road: 1200 };
const HOUSES = [{ cx: 200, w: 260 }, { cx: 500, w: 290 }, { cx: 785, w: 230 }];
function house(k, i, tree = false) {
  const h = HOUSES[i];
  if (tree) houseTree(k, h.cx, h.w, RR.y0 + 4, RR.ledge + 26);
  if (i === 1) roofDinh(k, h.cx, RR.y0, RR.y1, h.w, RR.ledge); else roofHouse(k, h.cx, RR.y0 + (tree ? 4 : 0), RR.y1, h.w, RR.ledge);
  bookAlcove(k, h.cx, RR.ledge, .5);
}
export const R2 = {
  id: 'R2',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1236, 81); dotRow(k, 100, RR.road, 880, RR.road, 22, 3.4); },
  dyn(k, t, P) {
    reveal(k, [90, 462, 890, 540], rev(t, Q.farIn), () => farRoofs10(k, 140, 840, 468, 8));
    reveal(k, [60, 520, 340, 900], rev(t, Q.house1), () => house(k, 0));
    reveal(k, [350, 500, 660, 900], rev(t, Q.house2), () => house(k, 1));
    reveal(k, [660, 440, 1010, 900], rev(t, Q.house3), () => house(k, 2, true));
    if (t >= Q.camRun[0] && t < Q.camRun[1] + .05) {
      const u = ss(rev(t, Q.camRun)), x = lerp(130, 830, u);
      drawCourier('cam', k, x, RR.road + bob(P), .6, 1, 'run');
      pageLeaf10(k, x + 66, RR.road - 142 + bob(P), -.2, .7);
    }
  },
  cam: t => t < 3.4 ? push(2.78, 3.4, 1.04, 1.0)(t) : push(3.4, 8.6, 1.0, 1.03)(t),
};

// ───────────────────────────── T: two panels, the night (Cam writes by the lamp, blows it out) and the morning (three books, one line of ink) (B3) ─────────────────────────────
const PT = { x0: 90, y0: 450, x1: 910, y1: 862 }, PB = { x0: 90, y0: 888, x1: 910, y1: 1285 };
const T_GROUND = 832;
export const T = {
  id: 'T',
  bg(k) { topBand(k); bottomBands(k); panel(k, PT); panel(k, PB); k.stroke([[PT.x0 + 14, T_GROUND], [PT.x1 - 14, T_GROUND]], LT + 1); },
  dyn(k, t, P) {
    // — the night —
    moon10(k, 800, 530, 40);
    const lampOn = t < Q.lampSteps[0] ? 1 : t < Q.lampSteps[1] ? .7 : t < Q.lampSteps[2] ? .4 : 0;
    const out = t >= Q.lampSteps[2];
    lampDim(k, 560, 772, .95, lampOn, P, out && t < Q.lampSteps[2] + .6);
    anThu(k, 350, 600, 772, T_GROUND);
    thickBook(k, 450, 718, .5);
    const nl = t >= Q.newLine3 ? 3 : 2;
    for (let i = 0; i < nl; i++) k.stroke([[420, 704 + i * 13], [488 - (i % 2) * 14, 704 + i * 13]], LT - 1.4);
    drawCourier('cam', k, 205, T_GROUND - 2 + bob(P), 1.2, 1, 'sit');
    // the brush dips to the book at the three dip times, rests near Cam's hand in between
    const down = Q.dip3.some(w => t >= w && t < w + .25);
    penIcon(k, down ? 392 : 330, down ? 742 : 792, .75, down ? -.9 : -.5);
    // Cam blows: three small puffs toward the lamp
    if (t >= Q.lampSteps[0] - .1 && t < Q.lampSteps[2] + .5) for (let i = 0; i < 3; i++) k.stroke(q([336 + i * 34, 744 + i * 4], [346 + i * 34, 734 + i * 4], [356 + i * 34, 744 + i * 4], 4), LT - .6, { taper: [.2, .2] });
    // — the morning (printed from top to bottom) —
    reveal(k, [PB.x0, PB.y0, PB.x1, PB.y1], rev(t, Q.panelWipe), () => {
      reveal(k, [700, 890, 890, 1010], rev(t, Q.sun3), () => sun10(k, 790, 950, 28));
      [210, 490, 770].forEach((x, i) => {
        reveal(k, [x - 110, 1000, x + 110, 1285], rev(t, [Q.book3[i], Q.book3[i] + .25]), () => {
          k.rect(x - 92, 1112, x + 92, 1134, null, { w: LW });
          thickBook(k, x, 1112 - 43 - 2, .42);
          ledgerCard(k, x - 70, 1270, 140, 4);
        });
      });
      const r = rev(t, Q.dots3);
      if (r > 0) { const w = r >= 1 ? LT + 3 : LT; dotRow(k, 210, 1000, 770, 1000, 20, 3.6); [210, 490, 770].forEach(x => k.stroke([[x, 996], [x, 1012]], w)); }
    });
  },
  cam: t => push(8.52, 12.38, 1.02, 1.04)(t),
};

// ───────────────────────────── U: the heap of pages grows, the sun goes down, the đình's book falls behind (B4) ─────────────────────────────
export const U = {
  id: 'U',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1196, 61); },
  dyn(k, t, P) {
    const h = t >= Q.heap4[2] ? 480 : t >= Q.heap4[1] ? 330 : t >= Q.heap4[0] ? 180 : 0;
    drawCourier('cam', k, 180, 1190 + bob(P) + (h >= 330 ? 3 : 0), 1.1, 1, 'hold');
    if (h > 0) pageHeap(k, 345, 1190, h, 124);
    // the sun goes down along the right edge
    const sy = t >= Q.sun4[2] ? 690 : t >= Q.sun4[1] ? 610 : t >= Q.sun4[0] ? 560 : 500;
    sun10(k, 820, sy, 40);
    // two books on their own cards: nhà ông Lành (many lines) and the đình (few)
    reveal(k, [440, 780, 920, 1070], rev(t, Q.cards4), () => {
      const a = t >= Q.addLine4[2] ? 7 : t >= Q.addLine4[1] ? 6 : t >= Q.addLine4[0] ? 5 : 4;
      miniRoof10(k, 560, 826, 210, 'nha'); ledgerCard(k, 480, 1040, 170, a);
      miniRoof10(k, 780, 826, 210, 'dinh'); ledgerCard(k, 700, 1040, 170, 3);
      // the bracket joins the two books where the lines differ
      if (t >= Q.bracket4[0]) { const r = rev(t, Q.bracket4); reveal(k, [440, 1040, 920, 1110], r, () => { k.stroke([[520, 1058], [520, 1086], [800, 1086], [800, 1058]], LT + 3); k.stroke([[660, 1086], [660, 1106]], LT + 3); }); }
    });
  },
  cam: t => push(12.66, 17.38, 1.0, 1.03, 540, 960, 1000, 552)(t),
};

// ───────────────────────────── R56: three books out of step (B5), then the law of ông Lành (B6) — one sheet, the actors change ─────────────────────────────
const R5 = { y0: 470, y1: 602, ledge: 740, by: 1240 };
const SIGNY = 814;
function roofs5(k, boldLeft) {
  roofHouse(k, 200, R5.y0, R5.y1, 260, R5.ledge); bookAlcove(k, 200, R5.ledge, .5);
  roofDinh(k, 500, R5.y0 + 26, R5.y1, 290, R5.ledge); bookAlcove(k, 500, R5.ledge, .5);
  roofHouse(k, 785, R5.y0 + 4, R5.y1, 230, R5.ledge); bookAlcove(k, 785, R5.ledge, .5);
  if (boldLeft > 0) reveal(k, [100, 600, 300, 760], boldLeft, () => { [[[118, 620], [282, 620]], [[282, 620], [282, 746]], [[282, 746], [118, 746]], [[118, 746], [118, 620]]].forEach(l => k.stroke(l, LT + 4)); });
}
export const R56 = {
  id: 'R56',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1244, 91); },
  dyn(k, t, P) {
    const b5 = t < Q.out5[1] + .02;
    roofs5(k, rev(t, Q.bold6));
    if (b5) {
      // — B5: four short scenes under the three roofs —
      const cin = rev(t, Q.chars5), cout = 1 - rev(t, Q.charsOut5), cr = Math.min(cin, cout);
      const walk = ss(rev(t, Q.walk5)), baX = lerp(170, 545, walk), baDir = 1;
      reveal(k, [60, 840, 940, 1300], cr, () => {
        // bà Hai (red bib) with the receipt; ông Lành (teal) under his own roof until she has gone
        CAST.baHai.draw(k, baX, R5.by + bob(P) - ((t > Q.walk5[0] && t < Q.walk5[1]) ? [0, 6, 0][P % 3] : 0), .9, baDir);
        const sp = rev(t, Q.recStamp5);
        receipt(k, baX + 134, R5.by - 338 + bob(P), .75, sp > 0 ? Math.max(.02, sp) : (t >= Q.recStamp5[0] ? 1 : 0));
        k.opt = { noLedger: true, robe: 'R', sleeve: 'R' }; CAST.ongLanh.draw(k, 350, R5.by + bob(P + 1), .9, -1); k.opt = {};
        if (t >= Q.point5[0]) dotArrow(k, baX + 140, R5.by - 410, 520, 790, rev(t, [Q.point5[0], Q.point5[1]]));
        // 5c: someone else writes straight into the book at the đình
        if (t >= Q.dan5[0]) {
          const dx = lerp(960, 770, ss(rev(t, Q.dan5))), pa = Q.dip5.some(w => t >= w && t < w + .25) ? Math.PI + .72 : Math.PI + .98;
          k.opt = {}; CAST.danNonLa.draw(k, dx, R5.by + bob(P + 2), .9, -1);
          penIcon(k, dx - 118, R5.by - 202, .85, pa);
          if (t >= Q.dip5[0]) dotArrow(k, dx - 155, R5.by - 380, 566, 790, rev(t, [Q.dip5[0], Q.dip5[0] + .5]));
        }
      });
      if (t >= Q.tally5) k.stroke([[462, 672], [540, 672]], LT + 2, { taper: [.1, .1] });
      // 5d: bà Hai (icon) beside each book, and the lines each book holds: they differ
      const N5 = [4, 2, 6], XI = [128, 430, 715], XC = [190, 490, 775];
      reveal(k, [60, 800, 920, 1030], 1 - rev(t, Q.out5), () => {
        XI.forEach((x, i) => {
          reveal(k, [x - 70, 800, XC[i] + 140, 1030], rev(t, [Q.cards5[i] - .1, Q.cards5[i] + .2]), () => { baHaiIcon(k, x, 1010, .5, 1, { finger: false }); ledgerCard(k, XC[i], 1010, 124, N5[i]); });
        });
        if (t >= Q.bracket5[0]) dashedBracket(k, 64, 796, 906, 1034, 7, 34, 18, rev(t, Q.bracket5));
      });
    } else {
      // — B6: the law —
      const lin = rev(t, Q.lanh6);
      reveal(k, [60, 960, 330, 1300], lin, () => { k.opt = { noLedger: true, robe: 'R', sleeve: 'R' }; CAST.ongLanh.draw(k, 150, R5.by + bob(P), .62, 1); k.opt = {}; });
      // the bus bar: copies go one way, from the main book to the other two
      const rc = rev(t, Q.copyArr6);
      reveal(k, [190, 740, 830, 810], ss(rc), () => {
        k.stroke([[200, 770], [200, 790]], LT + 4); k.stroke([[200, 790], [500, 790]], LT + 4); k.stroke([[500, 790], [785, 790]], LT + 4);
        k.stroke([[500, 790], [500, 778]], LT + 4); k.stroke([[785, 790], [785, 778]], LT + 4);
        arrowHead(k, 500, 770, -Math.PI / 2, 1.05); arrowHead(k, 785, 770, -Math.PI / 2, 1.05); arrowHead(k, 200, 760, -Math.PI / 2, 1.05);
      });
      // the hanging signs (no lettering): a brush = write here, an eye = look only
      const sd = (arr, i) => t >= arr[2] ? 0 : t >= arr[1] ? 22 : t >= arr[0] ? 52 : null;
      const s1 = sd(Q.signPen), eyeAt = [Q.signEye, Q.signEye];
      if (s1 !== null) { signBoard10(k, 200, SIGNY - s1, 200, 92, 790); penIcon(k, 190, SIGNY - s1 + 48, .75, -.35); }
      [[500, 0], [785, 1]].forEach(([x]) => { const s = sd(Q.signEye); if (s !== null) { signBoard10(k, x, SIGNY - s, 170, 92, 790); eyeIcon(k, x, SIGNY - s + 48, .6); } });
      // bà Hai (red bib) checks the first book; the line of people grows behind her
      const bin = rev(t, Q.ba6);
      reveal(k, [280, 960, 940, 1300], bin, () => {
        k.opt = {}; CAST.baHai.draw(k, 330, R5.by + bob(P + 1), .62, -1);
        const n = t >= Q.queue6[4] ? 8 : t >= Q.queue6[3] ? 7 : t >= Q.queue6[2] ? 6 : t >= Q.queue6[1] ? 5 : t >= Q.queue6[0] ? 4 : 3;
        queueRow(k, 418, R5.by, .5, n, 66, -1, P);
      });
      if (t >= Q.dotArr6[0]) dotArrow(k, 322, 1052, 270, 760, rev(t, Q.dotArr6), 18);
      if (t >= Q.check6[0]) reveal(k, [240, 560, 340, 640], rev(t, Q.check6), () => checkMark(k, 300, 588, 30));
    }
  },
  cam: t => push(17.68, 33.28, 1.0, 1.02)(t),
};

// ───────────────────────────── R13: the closing print — three roofs, three books with the same line (B13) ─────────────────────────────
export const R13 = {
  id: 'R13',
  bg(k) { topBand(k); bottomBands(k); },
  dyn(k, t, P) {
    const Y = { y0: 470, y1: 610, ledge: 770 };
    [[200, 260], [500, 290], [785, 230]].forEach(([cx, w], i) => {
      if (i === 2) houseTree(k, cx, w, Y.y0 + 4, Y.ledge + 26);
      if (i === 1) roofDinh(k, cx, Y.y0, Y.y1, w, Y.ledge); else roofHouse(k, cx, Y.y0 + (i === 2 ? 4 : 0), Y.y1, w, Y.ledge);
      bookAlcove(k, cx, Y.ledge, .55); ledgerCard(k, cx - 62, 1010, 124, 4);
      arrow10(k, cx, Y.ledge + 40, cx, 1010 - 130 - 6, 8);
    });
  },
  cam: t => push(69.76, 73.28, 1.0, 1.02)(t),
};

// ───────────────────────────── F: the teaser — the flood reaches the doorstep, the main book is up on a high shelf (B14) ─────────────────────────────
export const F = {
  id: 'F',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1228, 101); },
  dyn(k, t, P) {
    reveal(k, [70, 460, 640, 1230], rev(t, Q.houseF), () => {
      nhaThuBa(k, 90, 620, 506, 638, 1222);
      chanCao(k, 355, 838, 300, 1222);
      thickBook(k, 355, 838 - 77 - 3, .75);
    });
    reveal(k, [650, 1060, 920, 1230], rev(t, [Q.houseF[0] + .15, Q.houseF[1] + .15]), () => { miniHouse(k, 720, 1134, 130, 'nha'); miniHouse(k, 850, 1128, 150, 'dinh'); });
    const w = t >= Q.water[2] ? 1193 : t >= Q.water[1] ? 1226 : t >= Q.water[0] ? 1256 : null;
    if (w !== null) flood(k, w, 62, 1018, 1304, P);
  },
  cam: t => push(73.58, 75.78, 1.0, 1.03)(t),
};

export const FRONT = { S: Ssheet, R2, T, U, R56, R13, F };
