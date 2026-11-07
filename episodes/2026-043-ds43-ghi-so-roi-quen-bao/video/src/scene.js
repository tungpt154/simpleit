// ds43 — Ghi sổ rồi, quên báo. Original episode art in the Đông Hồ style (whole-sheet colour blocks, one sheet per beat/phase).
// Every picture is code. Words on the sheets come from artLabels() and are copied from script.vi.md v1.4 (the "On-screen" column).
// Layout rules (tools/check-layout.mjs): art zone x 66–900, y below the title plate – 1288; separate elements keep ≥ 12 px apart;
// deliberate overlaps (a brush on a ledger, a person behind a desk) live inside ONE tag.
import { ell, q, LW, LT } from './kit.js';
import { CAST, drawCourier } from './cast.js';
import { PAL } from './print.js';
import { topBand, bottomBands, cloud, arrow as A } from './common.js';
import { house as H, ground as G, letter as L, page as Page, node as N, cross as X } from './props.js';

const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const sky = (k, list) => T(k, 'mây', () => list.forEach(([x, y, sc]) => cloud(k, x, y, sc)), { bg: true });
const gl = (k, y, x0, x1) => T(k, 'nền', () => k.stroke(q([x0, y + 4], [(x0 + x1) / 2, y - 4], [x1, y + 4], 14), LT + 1, { taper: [.3, .3] }), { bg: true });
const E = (a, b, p) => { const t = clamp((p - a) / (b - a)); return t * t * (3 - 2 * t); };   // smooth step of p between a and b
const T = (k, n, f, o) => k.tag(n, f, o);

// phases per beat (the sheet is carved again this many times over the beat; p = phase / (PH - 1))
export const PH = { 1: 12, 2: 16, 3: 16, 4: 18, 5: 20, 6: 14, 7: 22, 8: 22, 9: 24, 10: 18, 11: 28, 12: 22, 13: 10, 14: 14 };
export const BACK = [8, 9, 10, 11, 12];   // beats printed on the plain-dó reverse
export const SLIP = PAL.slip;
const FADE = '#8c867b';                    // pencil-grey ink for lines that "do not exist yet"

// ───────── pieces ─────────
const person = (k, id, x, y, s = .5, d = 1, name) => T(k, name || id, () => CAST[id].draw(k, x, y, s, d));
const helper = (k, x, y, s = .5, d = 1, pose = 'hold') => T(k, 'người đưa hộ', () => drawCourier('na', k, x, y, s, d, pose, { scarf: null, jacket: 'R', bag: 'G', hair: 'crop' }));
const mail = (k, x, y, s = .4) => T(k, 'lá tin', () => L(k, x, y, s));
const mbox = (k, x, y, sc = 1) => T(k, 'hòm thư', () => k.at(x, y, sc, 1, () => { k.rect(-83, -65, 83, 65, 'Y'); k.rect(-63, -35, 63, 37, null); k.stroke([[-50, -10], [50, -10]], 5); }));
const hut = (k, x, y, s) => T(k, 'xóm', () => H(k, x, y, s));
const deskOnly = (k, cx, top, w, legs = 1235) => { k.rect(cx - w / 2, top, cx + w / 2, top + 24, 'R'); [-1, 1].forEach(sd => k.stroke([[cx + sd * (w / 2 - 20), top + 24], [cx + sd * (w / 2 - 20), legs]], LW)); };
const tick = (k, x, y, r = 16) => k.stroke([[x - r, y], [x - r * .25, y + r * .8], [x + r, y - r * .85]], 8, { taper: [.2, .2] });
const redX = (k, x, y, r = 22) => X(k, x, y, r);
const brushPen = (k, x, y, len = 70) => { k.stroke([[x - len / 2, y + 8], [x + len / 2 - 12, y - 6]], 7); k.stroke([[x + len / 2 - 12, y - 6], [x + len / 2 + 8, y - 10]], 12, { taper: [0, .4] }); };
const cart = (k, x, y, s = 1, d = 1) => T(k, 'xe', () => k.at(x, y, s, d, () => {
  k.rect(-80, -90, 70, -40, 'Y'); k.rect(-70, -80, 60, -50, null, { w: 3 }); k.stroke([[70, -64], [130, -78]], LW);
  [-34, 38].forEach(a => { k.shape(ell(a, -24, 30, 30, 14), 'R', { w: LT + 2 }); k.cutDot('R', a, -24, 9); k.cut('R', [[a - 20, -24], [a + 20, -24]], 3); });
}));
const lockIcon = (k, x, y, s = 1) => T(k, 'khoá', () => k.at(x, y, s, 1, () => { k.stroke(q([-16, -2], [0, -34], [16, -2], 8), 7); k.rect(-24, -4, 24, 30, 'R', { w: LT + 2 }); k.cutDot('R', 0, 12, 5); }));
// a database table: coloured header strip (label sits above it), `rows` ruled rows, optional hatch = "not committed yet"
const tablePic = (k, x, y, w, rows, hatch = false, name = 'bảng', extra = null) => T(k, name, () => {
  const h = 40 + rows * 46;
  k.rect(x - w / 2, y, x + w / 2, y + h, 'G', { w: LW - 1 }); k.rect(x - w / 2 + 12, y + 42, x + w / 2 - 12, y + h - 12, null, { w: 3 });
  for (let i = 1; i < rows; i++) k.stroke([[x - w / 2 + 12, y + 42 + i * 46 - 6], [x + w / 2 - 12, y + 42 + i * 46 - 6]], 3);
  if (hatch) for (let i = 0; i < 12; i++) { const xx = x - w / 2 + 20 + i * (w - 40) / 11; k.cut('G', [[xx - 7, y + 6], [xx + 7, y + 34]], 3); }
  if (extra) extra();
});
const ring = (k, x0, y0, x1, y1, fill = 'G', t = 14, name = 'khung') => T(k, name, () => { k.rect(x0, y0, x1, y1, fill, { w: LW }); k.rect(x0 + t, y0 + t, x1 - t, y1 - t, null, { w: 3 }); });
const nodeBox = (k, x, y, w, h, name, inner) => T(k, name, () => { N(k, x, y, w, h); if (inner) inner(); });
const bookSpine = (k, x, y, fill, w = 54, h = 150) => T(k, 'sổ', () => { k.rect(x - w / 2, y - h, x + w / 2, y, fill, { w: LT + 2 }); k.rect(x - w / 2 + 8, y - h + 24, x + w / 2 - 8, y - h + 38, null, { w: 3 }); k.cut(fill, [[x, y - 36], [x, y - 14]], 3); });

// ───────── the sheets ─────────
// thin red frame that draws itself side by side (f = 0..1)
const ringGrow = (k, x0, y0, x1, y1, f, t = 18) => T(k, 'transaction', () => {
  const side = (a, b) => clamp((f - a) / (b - a));
  const top = side(0, .25), right = side(.25, .5), bot = side(.5, .75), left = side(.75, 1);
  if (top > 0) k.rect(x0, y0, lerp(x0, x1, top), y0 + t, 'R', { w: LT + 1 });
  if (right > 0) k.rect(x1 - t, y0, x1, lerp(y0, y1, right), 'R', { w: LT + 1 });
  if (bot > 0) k.rect(lerp(x1, x0, bot), y1 - t, x1, y1, 'R', { w: LT + 1 });
  if (left > 0) k.rect(x0, lerp(y1, y0, left), x0 + t, y1, 'R', { w: LT + 1 });
});

export function drawArt(k, id, phase, p) {
  T(k, 'viền', () => { topBand(k); bottomBands(k); }, { bg: true });
  if (!BACK.includes(id)) T(k, 'đất', () => G(k), { bg: true });

  // B1 — Chú Tào has laid down the brush; the ledger stays open at "xuất mười bao"; a letter is left on the desk; the four far xóm are quiet
  if (id === 1) {
    [130, 330, 530, 730].forEach(x => hut(k, x, 585, .3));
    hut(k, 285, 930, 1.4);
    T(k, 'bàn kho', () => { deskOnly(k, 315, 1075, 480); Page(k, 270, 1025, 350, 100); brushPen(k, 270, 1062, 130); });
    mail(k, 505, 1048, .27);
    const away = E(.15, 1, p);
    person(k, 'chuTao', lerp(690, 700, away), 1235, .85, 1);
    T(k, 'người gọi', () => { person(k, 'danNonLa', 850, 800, .36, -1); k.stroke(q([800, 806], [845, 797], [892, 806], 8), LT + 1, { taper: [.3, .3] }); });
  }

  // B2 — five xóm; kho + Chú Tào at the ledger; Cam at the trạm thư with the hòm thư
  if (id === 2) {
    sky(k, [[240, 520, .6], [700, 535, .5]]); gl(k, 736, 90, 860);
    [[130, .42], [300, .42], [470, .54], [640, .42], [810, .42]].forEach(([x, s]) => hut(k, x, 730, s));
    hut(k, 195, 1235, .8);
    if (p > .22) T(k, 'chú Tào ghi sổ', () => { person(k, 'chuTao', 410, 1235, .62, 1); Page(k, 420, 1140, 140, 56); });
    if (p > .5) mail(k, lerp(560, 640, E(.5, .85, p)), 1150, .27);
    if (p > .42) T(k, 'đường tin', () => A(k, 560, 1205, 660, 1205, 5));
    person(k, 'camLon', 800, 1235, .62, -1);
    T(k, 'trạm thư', () => { [0, 1, 2, 3, 4].forEach(i => mbox(k, 600 + i * 66, 975, .19)); });
  }

  // B3 — việc thưa | việc đông
  if (id === 3) {
    T(k, 'vách', () => k.stroke([[485, 520], [485, 1250]], 6, { taper: [0, 0] }));
    mbox(k, 270, 690, 1.0);
    if (p > .2) T(k, 'đường tin', () => { A(k, 270, 1000, 270, 820, 5); if (p > .2) mail(k, 270, lerp(960, 860, E(.2, .6, p)), .26); });
    T(k, 'chú Tào ghi sổ', () => { person(k, 'chuTao', 270, 1235, .5, 1); deskOnly(k, 270, 1160, 280); Page(k, 270, 1138, 160, 40); });
    const pull = E(.25, .85, p);
    person(k, 'chuTao', lerp(680, 712, pull), 780, .4, 1);
    person(k, 'danNonLa', 846, 780, .38, -1);
    if (p > .25) person(k, 'danQuaiThao', 565, 780, .38, 1);
    T(k, 'bàn bỏ lại', () => { deskOnly(k, 700, 860, 240, 950); Page(k, 640, 826, 110, 46); mail(k, 770, 836, .2); });
    gl(k, 786, 540, 890);
    hut(k, 610, 1235, .46);
    person(k, 'baThom', 815, 1235, .42, -1);
    if (p > .5) mail(k, 710, 1180, .2);
  }

  // B4 — report first, write after: the letter is gone, the ledger line is spoiled, the cart arrives at an empty line
  if (id === 4) {
    sky(k, [[300, 535, .6], [690, 520, .5]]); gl(k, 836, 90, 880);
    hut(k, 200, 830, .8);
    person(k, 'chuTao', 400, 830, .56, 1);
    person(k, 'camLon', 775, 830, .56, -1);
    mail(k, lerp(560, 640, E(.05, .4, p)), 720, .24);
    T(k, 'đường tin', () => A(k, 545, 790, 660, 790, 5));
    T(k, 'sổ kho hỏng', () => { Page(k, 330, 975, 400, 110); if (p > .35) { const f = E(.35, .6, p); k.stroke([[170, 935], [lerp(170, 500, f), lerp(935, 1015, f)]], 8, { taper: [.1, .1] }); if (f > .8) k.stroke([[500, 935], [170, 1015]], 8, { taper: [.1, .1] }); } });
    hut(k, 780, 1235, .55);
    cart(k, lerp(620, 330, E(.4, 1, p)), 1235, .7, -1);
  }

  // B5 — Cụ Bá's rule: one closed frame holds both lines and says "đã chốt"; an open frame holds nothing yet
  if (id === 5) {
    person(k, 'cuBa', 170, 1235, .6, 1);
    T(k, 'trang sổ', () => {
      Page(k, 585, 870, 570, 640);
      const f = E(.04, .32, p);
      T(k, 'node', () => { k.rect(330, 585, 850, 585 + 280 * f, 'G'); if (f > .95) k.rect(344, 599, 836, 851, null, { w: 3 }); });
      if (p > .4) T(k, 'node', () => { const b = (x0, y0, x1, y1) => k.rect(x0, y0, x1, y1, 'G', { w: LT + 1 }); b(332, 950, 346, 1146); b(332, 1132, 848, 1146); b(834, 1050, 848, 1146); b(332, 950, 600, 964); b(730, 950, 848, 964); });
    });
  }

  // B6 — a helper reads the "cần báo" lines, hands them to Cam, then strikes the line with one stroke
  if (id === 6) {
    T(k, 'sổ kho', () => { Page(k, 485, 650, 600, 270); if (p > .88) k.stroke([[290, 698], [290 + 390 * E(.88, 1, p), 692]], 7, { taper: [.1, .3] }); });
    T(k, 'chú Tào ghi sổ', () => { person(k, 'chuTao', 170, 1235, .68, 1); deskOnly(k, 190, 1150, 230); Page(k, 190, 1116, 160, 46); });
    const walk = p < .2 ? 0 : p < .5 ? E(.2, .5, p) : p < .62 ? 1 : 1 - E(.62, .85, p);
    const hx = lerp(440, 595, walk);
    helper(k, hx, 1235, .7, p < .55 ? 1 : -1, walk > 0 && walk < 1 ? 'run' : 'hold');
    person(k, 'camLon', 800, 1235, .7, -1);
  }

  // B7 — the round of the xóm; one letter reaches xóm Chè twice and the first one counts
  if (id === 7) {
    gl(k, 796, 90, 860);
    [130, 300, 470, 640, 810].forEach(x => hut(k, x, 790, .4));
    T(k, 'đường', () => k.stroke([[100, 672], [840, 672]], 4, { taper: [0, 0] }));
    const run = E(0, .5, p);
    helper(k, lerp(130, 810, run), 640, .33, 1, 'run');
    if (p > .35) mbox(k, 200, 1070, 1.0);
    if (p > .35) mail(k, 410, 1060, .55);
    if (p > .62) mail(k, 600, 1100, .55);
    if (p > .45) T(k, 'đã nhận', () => tick(k, 410, 985, 16));
    if (p > .5) person(k, 'baThom', 795, 1235, .6, -1);
  }

  // B8 — the reverse: one service writes to two places (dual-write); each way can break
  if (id === 8) {
    const s1 = E(.28, .4, p), s2 = E(.62, .72, p);
    nodeBox(k, 485, 620, 440, 150, 'service', () => person(k, 'chuTao', 335, 686, .25, 1, 'chú Tào mini'));
    nodeBox(k, 250, 910, 350, 150, 'database', () => Page(k, 150, 912, 90, 64));
    nodeBox(k, 715, 910, 350, 150, 'message broker', () => person(k, 'camLon', 592, 976, .25, 1, 'Cam mini'));
    T(k, 'mũi tên database', () => { A(k, 395, 722, 285, 808, 5); if (s2 > 0) redX(k, 340, 765); });
    T(k, 'mũi tên broker', () => { A(k, 575, 722, 685, 808, 5); if (s1 > 0) redX(k, 630, 765); });
  }

  // B9 — transactional outbox: orders + outbox inside ONE red frame
  if (id === 9) {
    ring(k, 88, 515, 872, 985, 'G', 14, 'database');
    const committed = p > .5;
    if (p > .05) ringGrow(k, 118, 600, 842, 950, E(.05, .3, p));
    if (p > .22) { tablePic(k, 290, 775, 290, 2, !committed, 'bảng orders', () => { if (p > .3) k.stroke([[210, 878], [370, 878]], 6); }); tablePic(k, 670, 775, 290, 2, !committed, 'bảng outbox', () => { if (p > .3) mail(k, 670, 878, .26); }); }
    if (committed) lockIcon(k, 790, 668, .9);
  }

  // B10 — message relay between database (outbox) and message broker; read, send, then one stroke through the row
  if (id === 10) {
    ring(k, 80, 490, 880, 735, 'G', 14, 'database');
    tablePic(k, 640, 575, 400, 2, false, 'bảng outbox', () => { mail(k, 520, 650, .2); if (p > .64) k.stroke([[470, 656], [470 + 340 * E(.64, .95, p), 650]], 7, { taper: [.1, .3] }); });
    nodeBox(k, 485, 890, 520, 140, 'message relay', () => helper(k, 305, 950, .21, 1, 'hold'));
    nodeBox(k, 485, 1130, 520, 140, 'message broker', () => person(k, 'camLon', 305, 1190, .21, 1, 'Cam mini'));
    const r = E(.1, .3, p), s = E(.32, .55, p), m = E(.58, .8, p);
    if (r > 0) T(k, 'đọc', () => A(k, 360, 762, 360, 800, 5));
    if (s > 0) T(k, 'gửi', () => A(k, 485, 982, 485, 1040, 5));
    if (m > 0) T(k, 'đánh dấu', () => A(k, 620, 800, 620, 762, 5));
  }

  // B11 — the relay sends Kho-17, falls over before it can strike the line, sends again; the receiver keeps the first
  if (id === 11) {
    const crash = p > .3 && p < .55;
    if (crash) T(k, 'relay hỏng', () => k.rect(215, 500, 755, 620, 'K', { w: LW })); else nodeBox(k, 485, 560, 540, 120, 'message relay', null);
    nodeBox(k, 485, 820, 540, 120, 'idempotent consumer', null);
    if (p > .12) T(k, 'đường gửi 1', () => A(k, 385, 644, 385, 736, 5));
    if (p > .55) T(k, 'đường gửi 2', () => A(k, 585, 644, 585, 736, 5));
    if (p > .66) {
      T(k, 'đường vào sổ', () => A(k, 485, 906, 485, 944, 5));
      T(k, 'sổ ID', () => { Page(k, 485, 1095, 420, 250); if (p > .7) tick(k, 610, 1110, 18); });
    }
    if (p > .8) T(k, 'lá thứ hai', () => mail(k, 810, 1040, .45));
  }

  // B12 — unlike the village: a half-written line stays on the page | a transaction has only two states
  if (id === 12) {
    T(k, 'vách', () => k.stroke([[485, 520], [485, 1250]], 6, { taper: [0, 0] }));
    T(k, 'trang sổ xóm', () => {
      Page(k, 270, 740, 340, 260);
      k.stroke([[115, 655], [425, 655]], 4);
      k.stroke(q([115, 710], [190, 696], [270, 712], 8), 5);
      k.dot('K', 272, 716, 6); k.dot('K', 292, 720, 4);
    });
    person(k, 'danNonLa', 270, 1235, .75, 1, 'người xóm');
    const on = p < .33 ? 0 : p < .66 ? 1 : 0;
    tablePic(k, 725, 590, 310, 2, false, 'khung đủ');
    T(k, 'khung trống', () => { k.rect(570, 925, 880, 1045, 'G', { w: LW - 1 }); k.rect(582, 937, 868, 1033, null, { w: 3 }); });
    T(k, 'ghim', () => A(k, 510, on ? 985 : 656, 548, on ? 985 : 656, 5));
    T(k, 'dấu', () => { if (!on) tick(k, 840, 630, 14); });
    T(k, 'mũi tên đổi', () => A(k, 725, 815, 725, 900, 5));
  }

  // B13 — back to the village: Chú Tào writes unhurried, the helper strikes the "cần báo" line, the four xóm receive; the red square seal
  if (id === 13) {
    sky(k, [[220, 540, .6], [660, 555, .55]]);
    gl(k, 796, 90, 880);
    [150, 370, 590, 810].forEach(x => hut(k, x, 790, .38));
    if (p > .4) [150, 370, 590, 810].forEach(x => mail(k, x, 850, .2));
    T(k, 'chú Tào ghi sổ', () => { person(k, 'chuTao', 195, 1235, .62, -1); deskOnly(k, 435, 1110, 280); Page(k, 435, 1068, 240, 76); if (p > .35) k.stroke([[340, 1076], [340 + 190 * E(.35, .9, p), 1070]], 7, { taper: [.1, .3] }); });
    helper(k, 650, 1235, .6, -1, 'hold');
  }

  // B14 — teaser: new households queue at the Thủ Bạ's house; a sixth book, pages copied over from the five
  if (id === 14) {
    const slide = E(0, .3, p);
    T(k, 'kệ sổ', () => { k.rect(100, 884, 450, 906, 'R'); ['R', 'G', 'Y', 'G', 'R'].forEach((f, i) => bookSpine(k, 140 + i * 68, 884, f)); });
    T(k, 'cuốn thứ sáu', () => { k.rect(540, 884, 640, 906, 'R'); bookSpine(k, 590, 884 - (1 - slide) * 150, 'Y', 54, 150); });
    if (p > .3) T(k, 'trang chép', () => { for (let i = 0; i < 3; i++) { const f = ((p * 2.2 + i / 3) % 1); const x = lerp(160 + i * 110, 590, f), y = 690 - Math.sin(f * Math.PI) * 120; k.rect(x - 22, y - 16, x + 22, y + 16, null, { w: LT + 1 }); k.stroke([[x - 14, y - 4], [x + 14, y - 4]], 3); k.stroke([[x - 14, y + 6], [x + 6, y + 6]], 3); } });
    person(k, 'danNonLa', 150, 1235, .5, 1);
    person(k, 'danQuaiThao', 290, 1235, .5, 1);
    person(k, 'beHaiBui', 420, 1235, .5, 1);
    person(k, 'ongLanh', 790, 1235, .62, -1);
  }
}

export function artLabels(id, p, phase) {
  const a = [];
  const add = (text, x, y, size = 44, col) => a.push({ text, x, y, size, col });
  if (id === 1) add('xuất mười bao', 270, 1022);
  if (id === 2) {
    [['Gốm', 130], ['Chè', 300], ['Chợ', 470], ['Chài', 640], ['Lụa', 810]].forEach(([t, x]) => add(t, x, 790));
    add('1. ghi sổ kho', 215, 940);
    if (p > .45) { add('2. đưa tin', 700, 860); add('cho đầu mối', 700, 915); }
  }
  if (id === 3) { add('Việc thưa', 275, 480); add('Việc đông', 690, 480); add('xóm Chè', 610, 1075); }
  if (id === 4) add('xóm Lụa', 780, 1065);
  if (id === 5) {
    add('xuất mười bao', 590, 655); add('cần báo · Kho-17', 590, 745);
    if (p > .5) add('đã chốt', 735, 820);
    if (p > .55) { add('xuất mười bao', 590, 1010, 44, FADE); add('cần báo · Kho-17', 590, 1085, 44, FADE); }
  }
  if (id === 6) { add('xuất mười bao', 485, 604); add('cần báo · Kho-17', 485, 694); }
  if (id === 7) {
    [['Chợ', 130], ['Gốm', 300], ['Chè', 470], ['Chài', 640], ['Lụa', 810]].forEach(([t, x]) => add(t, x, 850));
    if (p > .35) add('Kho-17', 410, 1142);
    if (p > .62) add('Kho-17', 600, 1182);
  }
  if (id === 8) {
    add('service', 520, 620); add('database', 305, 910); add('message', 740, 890); add('broker', 740, 940);
    if (p > .3) add('① ghi xong, chưa gửi → mất tin', 485, 1090);
    if (p > .62) { add('② gửi rồi, ghi hỏng →', 485, 1175); add('tin không có trong dữ liệu', 485, 1230); }
  }
  if (id === 9) {
    add('database', 210, 555);
    if (p > .1) add('transaction', 330, 660);
    if (p > .22) { add('orders', 290, 728); add('outbox', 670, 728); }
    if (p > .55) { add('cùng một transaction:', 485, 1050); add('có cả hai, hoặc không gì', 485, 1105); }
    if (p > .75) { add('không cần 2PC /', 485, 1175); add('distributed transaction', 485, 1230); }
  }
  if (id === 10) {
    add('database', 215, 535); add('outbox', 640, 533);
    add('message relay', 530, 890); add('message broker', 530, 1130);
    if (p > .1) add('đọc outbox', 205, 777);
    if (p > .32) add('gửi broker', 690, 1011);
    if (p > .58) add('đánh dấu', 750, 777);
  }
  if (id === 11) {
    add('message relay', 485, 560, 44, p > .3 && p < .55 ? SLIP : undefined); add('idempotent consumer', 485, 820);
    if (p > .12) add('Kho-17', 255, 692);
    if (p > .55) add('Kho-17', 735, 692);
    if (p > .66) add('ID đã xử lý', 485, 1020);
    if (p > .7) add('Kho-17', 470, 1110);
    if (p > .8) { add('Kho-17', 810, 1125, 44, FADE); add('bỏ qua', 810, 1180); }
  }
  if (id === 12) {
    add('Làng', 270, 505); add('database', 725, 505);
    add('dòng viết dở', 270, 800);
    add('đủ cả hai dòng', 725, 762); add('trống', 725, 985);
  }
  return a;
}
