// Front sheets (the village prints) of ds12 "Hai cuốn sổ cùng làm chủ". Each scene = { id, bg(k), dyn(k, t, P), cam(t), tags(c, t)? }.
//   bg  : drawn once into raw colour blocks (cached); dyn: drawn every 8 fps step over a copy of bg.   t is already quantised to 1/8 s; P = step % 3.
//   tags: drawn onto the finished sheet every frame (set by main.js: the words on the signs, the labels, the chips).
// Sheets: H the hook, two houses two books two signs two seals (B1) · M after the flood, the news that stops half way (B2) · D3 the fork, two ways (B3) · T4 pay here, borrow there (B4) ·
//         S5 two pages, two numbers (B5) · V the vote of the five keepers (B6 a, b, c, e) · V2 the new book cover and the old page sent back (B6 d) · K14 the closing print (B14) · F the teaser (B15).
// Colour rules (storyboard): paper ground; yellow only in the narrow strip of earth and on a few figures (the keeper of Bá's house, bác Thiết's apron, Cam's bag);
// no yellow on roofs, books, mat, signs, baskets, stalls, water. Cam never stands within 300 px of ông Lành (red robe) nor in the same frame as bác Thiết.
import { lerp, clamp, ss, eio } from '/core/lib.js';
import { LW, LT, ell, q } from './kit.js';
import { FR, PAL } from './print.js';
import { CAST, drawCourier } from './cast.js';
import { Q } from './story.js';
import { topBand, bottomBands } from './common.js';
import { reveal, checkMark, dottedRing } from './props.js';
import { dotRow } from './props7.js';
import { thickBook } from './props8.js';
import { roofHouse, roofDinh, thinBook, ground9, dashedBracket, dashedGhostArrow } from './props9.js';
import { thickPoly } from './props4.js';
import { receipt, penIcon, flood, miniHouse, miniRoof10, farRoofs10, signBoard10, hourglass, pageLeaf10 } from './props10.js';
import { seal11, stakes, matWeave } from './props11.js';
import { phieuRow, soSanh, soKhoa, trangKhoa, thungThoc, khoLuong, quayCho, dongChay, bo } from './props12.js';

const rev = (t, [a, b]) => clamp((t - a) / (b - a));
const push = (a, b, s0, s1, fx = 540, fy = 960, fy1 = fy, fx1 = fx) => t => { const u = eio(clamp((t - a) / (b - a))); return { s: lerp(s0, s1, u), fx: lerp(fx, fx1, u), fy: lerp(fy, fy1, u) }; };
const bob = P => [0, -2, 0][P % 3];
const step8 = (t, ws) => ws.filter(w => t >= w).length;
// the five keepers, drawn with the very same bodies as cast.js. pose: hold | raise | shake | down | point ; extra = k.opt additions
const keeper = (k, id, cx, by, s, dir, pose = 'hold', extra = {}) => { k.opt = { pose, ...extra }; CAST[id].draw(k, cx, by, s, dir); k.opt = {}; };
const lanh = (k, cx, by, s, dir, o = {}) => { k.opt = { robe: 'R', sleeve: 'K', book: 'teal', ...o }; CAST.ongLanh.draw(k, cx, by, s, dir); k.opt = {}; };
const qRed = (k, cx, cy, s = 1) => {   // a vermilion question mark (the only red accent of B2)
  const pts = q([cx - 14 * s, cy - 18 * s], [cx, cy - 38 * s], [cx + 14 * s, cy - 18 * s], 6).concat(q([cx + 14 * s, cy - 18 * s], [cx + 6 * s, cy - 2 * s], [cx, cy + 4 * s], 5));
  thickPoly(k, pts, 9 * s, 'R'); k.shape(ell(cx, cy + 20 * s, 6 * s, 6 * s, 8), 'R', { w: 2 });
};
const drop = (k, x, y, s = 1) => k.shape([[x, y - 12 * s], [x + 7 * s, y + 4 * s], [x, y + 11 * s], [x - 7 * s, y + 4 * s]], 'G', { w: LT - 1, sharp: true });

// ───────────────────────────── H: two houses, two sign boards "Sổ chính", two books each with the red seal (B1) ─────────────────────────────
export const HK = { L: 240, R: 730, bookY: 826, signY: 660 };
export const H = {
  id: 'H',
  bg(k) {
    topBand(k); bottomBands(k); ground9(k, 1236, 51);
    roofHouse(k, HK.L, 470, 640, 360, 890); roofDinh(k, HK.R, 470, 640, 340, 890);
    thickBook(k, HK.L, HK.bookY, .53); thickBook(k, HK.R, HK.bookY, .53);
    signBoard10(k, HK.L, HK.signY, 270, 80); signBoard10(k, HK.R, HK.signY, 270, 80);
  },
  dyn(k, t, P) {
    // the two seals ("sổ chính") land one after the other: the red accent of the hook
    if (t >= Q.seal1a[0]) seal11(k, HK.L + 36, HK.bookY - 14, 40, rev(t, Q.seal1a));
    if (t >= Q.seal1b[0]) seal11(k, HK.R + 36, HK.bookY - 14, 40, rev(t, Q.seal1b));
    // ông Lành shakes his old book dry (three poses), then the brush; the keeper of the đình is already writing
    const sh = t < Q.penUp1[0] ? (Math.floor(t * 8) % 3) : -1;
    lanh(k, 240, 1250 + bob(P), .78, 1);
    keeper(k, 'giuSoDinh', 730, 1250 + bob(P + 1), .78, -1);
    if (sh >= 0 && t >= Q.shake1[0]) { [[196, 1150], [172, 1176], [210, 1190]].forEach(([x, y], i) => drop(k, x - sh * 6 + i * 2, y + ((sh + i) % 3) * 8, .9)); [[300, 790], [316, 830]].forEach(([x, y], i) => drop(k, x, y + ((sh + i) % 3) * 12, .8)); }
    const up = ss(rev(t, Q.penUp1));
    if (t >= Q.penUp1[0]) { penIcon(k, 352, lerp(1110, 1050, up), .62, -.7); penIcon(k, 622, lerp(1110, 1050, up), .62, 2.55); }
  },
  cam: t => push(0, 2.9, 1.0, 1.04, 540, 960, 940)(t),
};

// ───────────────────────────── M: after the flood — mud in the alley, the news that stops half way (B2) ─────────────────────────────
export const MK = { L: 225, R: 740, ledge: 840 };
export const M = {
  id: 'M',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1236, 81); },
  dyn(k, t, P) {
    reveal(k, [60, 460, 1000, 560], rev(t, Q.roofs2), () => farRoofs10(k, 90, 990, 480, 11));
    roofHouse(k, MK.L, 580, 700, 300, MK.ledge); roofDinh(k, MK.R, 580, 700, 300, MK.ledge);
    thickBook(k, MK.L, 783, .5); thickBook(k, MK.R, 783, .5);
    seal11(k, MK.L + 34, 770, 32); seal11(k, MK.R + 34, 770, 32);
    // the mud and the shallow pool in the alley, a few stakes leaning out of it
    flood(k, 1198, 60, 340, 1294, P);
    stakes(k, 100, 3, 90, 1090, 1230, 13);
    lanh(k, 470, 1250 + bob(P), .7, -1);
    keeper(k, 'giuSoDinh', 800, 1250 + bob(P + 1), .7, -1);
    // the news from the đình: a dashed arrow that stops half way, and a red question mark at its tip
    if (t >= Q.arr2[0]) { const r = ss(rev(t, Q.arr2)), x = lerp(590, 452, r); dashedGhostArrow(k, 590, 812, x, 812, 9); if (t >= Q.q2[0]) reveal(k, [370, 740, 470, 860], rev(t, Q.q2), () => qRed(k, 408, 800, 1.2)); }
    // two small brushes writing, one under each chip
    if (t >= Q.chipA2[0]) { const d = (Math.floor(t * 4) % 2) * 5; penIcon(k, MK.L, 1100 + d, .5, -.5); penIcon(k, MK.R, 1100 + (5 - d), .5, 2.6); }
  },
  cam: t => push(3.1, 6.7, 1.0, 1.03, 540, 960, 940)(t),
};

// ───────────────────────────── D3: the fork — two ways, nobody looks across (B3) ─────────────────────────────
const road = (k, pts, w) => thickPoly(k, pts, w, null);
export const D3 = {
  id: 'D3',
  bg(k) {
    topBand(k); bottomBands(k); ground9(k, 1236, 61);
    roofHouse(k, 200, 480, 600, 280, 760); roofDinh(k, 760, 480, 600, 280, 760);
    thickBook(k, 200, 704, .42); thickBook(k, 760, 704, .42);
    road(k, [[540, 1236], [540, 1150]], 70); road(k, [[540, 1160], [420, 1030], [320, 900]], 62); road(k, [[540, 1160], [660, 1030], [750, 900]], 62);
  },
  dyn(k, t, P) {
    const u = ss(step8(t, Q.walk3) / 4);
    const L = [['danNonLa', 0], ['danQuaiThao', 1], ['beHaiBui', 2]], x0 = 470, x1 = [120, 210, 300];
    L.forEach(([id, i]) => { k.opt = {}; CAST[id].draw(k, lerp(x0 - i * 14, x1[i], u), 1246 + bob(P + i), .5, -1); });
    L.forEach(([id, i]) => { k.opt = {}; CAST[id].draw(k, lerp(610 + i * 14, [700, 790, 880][i], u), 1246 + bob(P + i + 1), .5, 1); });
  },
  cam: t => push(7.0, 8.6, 1.0, 1.02, 540, 960, 960)(t),
};

// ───────────────────────────── T4: pay at the đình, borrow at ông Lành's — each book gets one more stroke (B4) ─────────────────────────────
const tallyTag = (k, x, y, n, fresh) => { for (let i = 0; i < n; i++) k.stroke([[x + i * 26, y - 40], [x + i * 26 + 3, y + 40]], (i === n - 1 && fresh) ? LT + 11 : LT + 4, { taper: [.1, .1] }); };
export const T4 = {
  id: 'T4',
  bg(k) {
    topBand(k); bottomBands(k); ground9(k, 1236, 71);
    roofHouse(k, 230, 470, 620, 340, 790); roofDinh(k, 730, 470, 620, 340, 790);
    thickBook(k, 230, 722, .55); thickBook(k, 730, 722, .55);
    seal11(k, 262, 706, 34); seal11(k, 762, 706, 34);
  },
  dyn(k, t, P) {
    const a = t < Q.cut4;
    // tally strips under the two ledges: 3 strokes each, +1 stroke (heavier) when the entry is written
    tallyTag(k, 690, 890, t >= Q.tally4a[0] ? 4 : 3, t >= Q.tally4a[0]);
    tallyTag(k, 190, 890, t >= Q.tally4b[0] ? 4 : 3, t >= Q.tally4b[0]);
    lanh(k, 150, 1250 + bob(P), .7, 1); keeper(k, 'giuSoDinh', 850, 1250 + bob(P + 1), .7, -1);
    if (a) {
      const u = ss(rev(t, Q.walk4a)), x = lerp(430, 590, u), w = t >= Q.walk4a[0] && t < Q.walk4a[1];
      k.opt = {}; CAST.bacThiet.draw(k, x, 1250 + (w ? [0, -4, -1][P % 3] : bob(P)), .7, 1);
      if (t < Q.put4[0]) thungThoc(k, x + 64, 1090, .5); else reveal(k, [640, 1130, 780, 1260], rev(t, Q.put4), () => thungThoc(k, 700, 1250, .8));
    } else {
      const u = ss(rev(t, Q.walk4b)), x = lerp(520, 340, u), w = t >= Q.walk4b[0] && t < Q.walk4b[1];
      k.opt = {}; CAST.bacThiet.draw(k, x, 1250 + (w ? [0, -4, -1][P % 3] : bob(P)), .7, -1);
      dotRow(k, 560, 1282, 400, 1282, 26, 4.2);
      if (t >= Q.sign4[0]) { pageLeaf10(k, 226, 1085 + (Math.floor(t * 4) % 2) * 5, -.1, .8); }
    }
  },
  cam: t => push(8.9, 12.3, 1.0, 1.02, 540, 960, 975)(t),
};

// ───────────────────────────── S5: two pages open side by side, the same line "Bác Thiết", a different number on each (B5) ─────────────────────────────
export const PG = { L: { x0: 90, y0: 520, x1: 470, y1: 1120 }, R: { x0: 520, y0: 520, x1: 900, y1: 1120 }, rowY: 590, boxY0: 680, boxY1: 1060 };
function pageBox(k, p, nStrokes, sc) {
  k.rect(p.x0 + 8, p.y0 + 10, p.x1 + 8, p.y1 + 10, 'K', { w: LT });
  k.rect(p.x0, p.y0, p.x1, p.y1, null, { w: LW });
  k.rect(p.x0, p.y0, p.x0 + 30, p.y1, 'R', { w: LW - 1 });
  for (let i = 0; i < 3; i++) k.cut('R', [[p.x0 + 6, p.y0 + 34 + i * 70], [p.x0 + 24, p.y0 + 34 + i * 70]], 3);
  k.stroke([[p.x0 + 50, PG.rowY + 34], [p.x1 - 24, PG.rowY + 34]], LT - .6);
  k.rect(p.x0 + 54, PG.boxY0, p.x1 - 26, PG.boxY1, null, { w: LT + 2 });
  const cx = (p.x0 + 54 + p.x1 - 26) / 2, cy = (PG.boxY0 + PG.boxY1) / 2, step = 17.5 * sc, w = (nStrokes - 1) * step, hh = 54 * sc;
  for (let i = 0; i < nStrokes; i++) k.stroke([[cx - w / 2 + i * step, cy - hh], [cx - w / 2 + i * step + 3, cy + hh]], LT + 5, { taper: [.1, .1] });
}
export const S5 = {
  id: 'S5',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1236, 91); },
  dyn(k, t, P) {
    const f = [.8, .8, 1.0, 1.12, 1.25][step8(t, Q.grow5) + (t >= Q.page5[0] ? 1 : 0)] ?? 1.25;
    const sc = 2.2 * (t < Q.grow5[0] ? .8 : f);
    reveal(k, [PG.L.x0 - 20, PG.L.y0 - 20, PG.L.x1 + 30, PG.L.y1 + 30], rev(t, Q.page5), () => pageBox(k, PG.L, 4, sc));
    reveal(k, [PG.R.x0 - 20, PG.R.y0 - 20, PG.R.x1 + 30, PG.R.y1 + 30], rev(t, [Q.page5[0] + .08, Q.page5[1] + .08]), () => pageBox(k, PG.R, 7, sc));
    if (t >= Q.ring5[0]) dashedBracket(k, 128, 664, 892, 1078, 8, 34, 18, rev(t, Q.ring5));
  },
  cam: t => push(12.56, 15.04, 1.0, 1.03, 540, 960, 945)(t),
};

// ───────────────────────────── V: the vote of the five keepers (B6 a, b, c, e) ─────────────────────────────
export const VK = { by: 1100, s: .8, x: { lanh: 150, tu: 320, dinh: 490, ba: 660, nam: 830 } };
const person = (t, i) => rev(t, [Q.person6[i], Q.person6[i] + .2]);
export function vState(t) {
  const e = t >= Q.washVV2b[1] - .05;   // B6 e: back from the new book, waiting for three votes
  const st = {};
  st.dinhRaise = !e && t >= Q.dinhHand[0];
  st.rowDn = e ? (t >= Q.fill6[2] ? 3 : t >= Q.fill6[1] ? 2 : t >= Q.fill6[0] ? 1 : 0) : (t >= Q.full6[0] ? 3 : t >= Q.ba6[1] ? 2 : t >= Q.dinhHand[1] ? 1 : 0);
  st.rowDShow = t >= Q.row6[0];
  st.baRaise = !e && t >= Q.ba6[0]; st.namRaise = !e && t >= Q.nam6[0];
  st.lanhUp = !e && t >= Q.lanhUp[0]; st.rowL = t >= Q.lanhRow[0]; st.rowLn = t >= Q.lanhVote[0] ? 1 : 0;
  st.shake = !e && t >= Q.shake6[0];
  return st;
}
export const V = {
  id: 'V',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1236, 91); roofDinh(k, 500, 458, 520, 700, 520); },
  dyn(k, t, P) {
    const { by, s, x } = VK, st = vState(t), e = t >= Q.washVV2b[1] - .05;
    matWeave(k, 90, 1104, 900, 1174);
    const BB = [[50, 740, 250, 1180], [220, 740, 420, 1180], [390, 740, 590, 1180], [560, 740, 760, 1180], [730, 740, 930, 1180]];
    const at = (i, fn) => reveal(k, BB[i], person(t, i), fn);
    at(0, () => st.lanhUp ? lanh(k, x.lanh, by + bob(P), s, 1, { pose: 'raise', lean: 6 }) : lanh(k, x.lanh, by + bob(P), s, 1));
    at(1, () => keeper(k, 'giuSoHai', x.tu, by + bob(P + 1), s, 1, st.shake ? 'shake' : 'hold'));
    at(2, () => keeper(k, 'giuSoDinh', x.dinh, by + bob(P + 2), s, 1, st.dinhRaise ? 'raise' : 'hold'));
    at(3, () => keeper(k, 'giuSoBa', x.ba, by + bob(P), s, -1, st.baRaise ? 'raise' : 'hold'));
    at(4, () => keeper(k, 'giuSoNam', x.nam, by + bob(P + 1), s, -1, st.namRaise ? 'raise' : 'hold'));
    // 6a: who the five are — a small sign above three heads, and two empty rings for "hai nhà nữa"
    if (t >= Q.icon6[0] && t < Q.iconOff) {
      const ic = (i, cx, fn) => reveal(k, [cx - 90, 700, cx + 90, 840], rev(t, [Q.icon6[i], Q.icon6[i] + .2]), () => { dottedRing(k, cx, 770, 68, 52, 24); fn(); });
      ic(0, x.lanh, () => penIcon(k, x.lanh, 772, .42, -.5));
      ic(1, x.dinh, () => miniHouse(k, x.dinh, 728, 70, 'dinh'));
      ic(2, x.ba, () => miniHouse(k, x.ba, 728, 70, 'nha'));
      Q.empty6.forEach((w, i) => { if (t >= w) dottedRing(k, i ? x.nam : x.tu, 770, 68, 52, 24); });
    }
    // the ballots over the heads of the two who ask
    if (st.rowDShow) phieuRow(k, x.dinh, 610, st.rowDn, st.rowDn >= 3 && !e);
    if (st.rowL) phieuRow(k, x.lanh, 610, st.rowLn, false);
    // the comparison bubbles, one at a time
    const cmp = (win, cx, tx, a, b, verdict, tv) => { if (t >= win[0] && t < win[1]) soSanh(k, cx, 596, a, b, t >= tv ? verdict : null, tx); };
    cmp([Q.cmp6a[0], Q.cmp6b[0]], 690, x.ba, 5, 5, 'check', Q.cmp6a[0] + .28);
    cmp([Q.cmp6b[0], Q.lanhUp[0]], 780, x.nam, 5, 5, 'check', Q.cmp6b[0] + .26);
    cmp([Q.cmp6c[0], Q.cmpOff], 316, x.tu, 5, 3, 'cross', Q.cmp6c[0] + .3);
    // 6e: the hourglass beside the empty ballots
    if (e && t >= Q.hg6[0]) hourglass(k, 640, 660, .5, step8(t, Q.fill6) === 0 ? 3 : step8(t, Q.fill6) === 1 ? 2 : step8(t, Q.fill6) === 2 ? 1 : 1);
  },
  cam: t => push(15.34, 30.2, 1.0, 1.02, 540, 960, 960)(t),
};

// ───────────────────────────── V2: the new book — cover "Khoá 2" with the seal; Cam sends the old page "Khoá 1" back to ông Lành (B6 d) ─────────────────────────────
export const V2K = { book: { x: 550, y: 650 }, ground: 1236 };
export const V2 = {
  id: 'V2',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1236, 93); },
  dyn(k, t, P) {
    const b = V2K.book;
    // the stand under the book
    [b.x - 120, b.x + 94].forEach(x => k.rect(x, 790, x + 26, V2K.ground, 'K', { w: LT, sharp: true }));
    k.rect(b.x - 190, 776, b.x + 190, 800, null, { w: LW - 1 });
    k.stroke([[b.x - 107, 1040], [b.x + 107, 1040]], LT);
    soKhoa(k, b.x, b.y, 1.2, (kk, cx, cy, sc) => thickBook(kk, cx, cy, sc), null);
    if (t >= Q.seal6[0]) seal11(k, b.x + 98 * 1.2, b.y - 70 * 1.2, 64, rev(t, Q.seal6));
    lanh(k, 200, 1250 + bob(P), .85, 1);
    keeper(k, 'giuSoDinh', b.x, 1250 + bob(P + 1), .8, 1, 'point', { noBook: false });
    // Cam comes in from the right pushing the old page; she stops, the page slides on alone
    const u = ss(rev(t, Q.camIn)), cx = lerp(1040, 790, u), run = t >= Q.camIn[0] && t < Q.camIn[1];
    if (t >= Q.camIn[0]) {
      drawCourier('cam', k, cx, 1250 + (run ? [0, -4, -1][P % 3] : bob(P)), .9, -1, run ? 'run' : 'stand');
      const sl = ss(rev(t, Q.slide6)), px = t < Q.slide6[0] ? cx - 150 : lerp(790 - 150, 400, sl);
      if (t >= Q.trang1[0]) reveal(k, [px - 120, 1020, px + 120, 1250], rev(t, Q.trang1), () => trangKhoa(k, px, 1125, .62, rev(t, Q.cross6)));
    }
  },
  cam: t => push(24.8, 28.5, 1.0, 1.02, 540, 960, 960)(t),
};
export const V2_BOOK_LABEL = () => ({ x: V2K.book.x + 12 * 1.2, y: V2K.book.y + 6 * 1.2 });
export const trangPos = t => { const cx = lerp(1040, 790, ss(rev(t, Q.camIn))), sl = ss(rev(t, Q.slide6)); const px = t < Q.slide6[0] ? cx - 150 : lerp(790 - 150, 400, sl); return { x: px, y: 1125 - 95 * .62 - 23 * .62 }; };

// ───────────────────────────── K14: the closing print — five books on the mat, the middle one is "Khoá 2"; its keeper points at it (B14) ─────────────────────────────
export const KK = { xs: [200, 350, 540, 730, 880], by: 960, s: .62, bookY: 996, bookS: .8 };
export const K14 = {
  id: 'K14',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1262, 101); roofDinh(k, 540, 470, 600, 700, 640); matWeave(k, 90, 966, 910, 1046); },
  dyn(k, t, P) {
    const ids = ['ongLanh', 'giuSoHai', 'giuSoDinh', 'giuSoBa', 'giuSoNam'];
    KK.xs.forEach((x, i) => reveal(k, [x - 110, 700, x + 110, 1060], rev(t, [Q.sheets14[i], Q.sheets14[i] + .25]), () => {
      const by = KK.by + bob(P + i);
      if (i === 0) lanh(k, x, by, KK.s, 1, { noLedger: true });
      else if (i === 2) keeper(k, ids[i], x, by, KK.s, 1, 'point', { noBook: true });
      else keeper(k, ids[i], x, by, KK.s, i > 2 ? -1 : 1, 'hold', { noBook: true });
    }));
    [0, 1, 3, 4].forEach(i => reveal(k, [KK.xs[i] - 70, 975, KK.xs[i] + 70, 1050], rev(t, [Q.sheets14[i] + .1, Q.sheets14[i] + .35]), () => thinBook(k, KK.xs[i], 1010, 1, 100, 64)));
    reveal(k, [420, 900, 660, 1100], rev(t, [Q.sheets14[2] + .1, Q.sheets14[2] + .4]), () => { soKhoa(k, 540, KK.bookY, KK.bookS, thickBook, null); });
    if (t >= Q.sheets14[2] + .3) seal11(k, 540 + 98 * KK.bookS, KK.bookY - 70 * KK.bookS, 50);
  },
  cam: t => push(68.98, 72.0, 1.0, 1.02, 540, 960, 975)(t),
};
export const K14_LABEL = { x: 540 + 12 * KK.bookS, y: KK.bookY + 6 * KK.bookS };

// ───────────────────────────── F: the teaser — a dirt road from xóm Đông (store) to xóm Chợ (stall), cut by fast water; Cam stands on the near bank (B15) ─────────────────────────────
const waterLevel = t => t >= Q.water15[2] ? 760 : t >= Q.water15[1] ? 940 : t >= Q.water15[0] ? 1130 : null;
export const FK = { store: { x0: 70, x1: 390, y0: 500, ground: 850 }, stall: { x0: 650, x1: 900, y0: 540, ground: 850 } };
export const F = {
  id: 'F',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1180, 111); },
  dyn(k, t, P) {
    reveal(k, [60, 440, 930, 1300], rev(t, Q.tease), () => {
      khoLuong(k, FK.store.x0, FK.store.y0, FK.store.x1, FK.store.ground);
      quayCho(k, FK.stall.x0, FK.stall.y0, FK.stall.x1, FK.stall.ground, thungThoc);
      signBoard10(k, 230, 682, 262, 62); signBoard10(k, 775, 668, 262, 62);
      k.stroke([[50, 852], [410, 852]], LT + 2, { taper: [.1, .1] }); k.stroke([[630, 852], [930, 852]], LT + 2, { taper: [.1, .1] });
    });
    const wl = waterLevel(t);
    if (wl !== null) { dongChay(k, 430, 660, wl, 1306, P); bo(k, 430, 1170, 1296, -1); bo(k, 660, 1170, 1296, 1); }
    const dir = 1, pose = t >= Q.arms15[0] ? 'wave' : 'stand';
    reveal(k, [90, 820, 470, 1300], rev(t, Q.tease), () => {
      drawCourier('cam', k, 270, 1270 + bob(P), 1.35, dir, pose);
      receipt(k, 270 - 118, 1270 - 232 + bob(P), .5, 0);
    });
  },
  cam: t => push(72.34, 75.1, 1.0, 1.03, 540, 960, 975)(t),
};

export const FRONT = { H, M, D3, T4, S5, V, V2, K14, F };
