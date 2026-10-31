// Front sheets (the village prints) of ds19 "Mười bao gạo đi nửa đường". Each scene = { id, bg(k), dyn(k, t, P), cam(t), tags(c, t)? }.
//   bg  : drawn once into raw colour blocks (cached); dyn: drawn every 8 fps step over a copy of bg.   t is already quantised to 1/8 s; P = step % 3.
//   tags: drawn onto the finished sheet every frame (the words and numbers on the ledgers, the labels under them).
// Sheets: H the hook (two ledgers, the cart with a snapped axle) · S the village (roofs, five desks, two stores) · U one ledger, one line (ông Lành) · W two ledgers, the cart goes out and comes back ·
//         X bà Hai adds two ledgers · Y way one (the step-by-step road with the way back; the extra line in the ledger) · Z way two (pencil, one call, the empty stool) · K the closing print · T the teaser (the forge).
// Layout (storyboard): xóm Đông (the store that sends the rice) on the LEFT, xóm Đoài (the store that is short) on the RIGHT, in every sheet.
// Colour rules (storyboard): paper ground; yellow ONLY in the narrow strip of earth and the cast colours; ledgers, carts, stores, stones are paper + ink + teal; the only red on the front is the sum "−10" in X.
import { lerp, clamp, ss, eio } from '/core/lib.js';
import { LW, LT, ell, q } from './kit.js';
import { FR, PAL, stampFn, fontB } from './print.js';
import { CAST } from './cast.js';
import { Q, TXT } from './story.js';
import { topBand, bottomBands } from './common.js';
import { reveal, qMark, checkMark } from './props.js';
import { ground9 } from './props9.js';
import { hourglass, arrow10, farRoofs10 } from './props10.js';
import { khoLuong13, baoGao13, noiKhong13 } from './props13.js';
import { table, hoe } from './props7.js';
import { knife } from './props6.js';
import { forgeBuilding } from './props.js';
import { soLed19, ledRow19, pencilLine19, xeBo19, ghe19, da19, quayLai19, bongThoai19, banLe19, knife19, hoe19 } from './props19.js';

const rev = (t, [a, b]) => clamp((t - a) / (b - a));
const push = (a, b, s0, s1, fx = 540, fy = 960, fy1 = fy, fx1 = fx) => t => { const u = eio(clamp((t - a) / (b - a))); return { s: lerp(s0, s1, u), fx: lerp(fx, fx1, u), fy: lerp(fy, fy1, u) }; };
const bob = P => [0, -2, 0][P % 3];
const cnt = (t, arr, base = 0) => base + arr.filter(w => t >= w).length;
const stepX = (t, times, xs) => xs[cnt(t, times)];
const SC = (c, fn, r) => { if (r > 0) stampFn(c, fn, r, [4, -4]); };

// ───────── words on the print (sheet space, so they move with the print) ─────────
function txt(c, s, x, cy, { size = 48, weight = 700, align = 'left', color = PAL.K, alpha = 1 } = {}) {
  c.save(); c.font = fontB(size, weight); c.fillStyle = color; c.textAlign = align; c.textBaseline = 'middle'; c.globalAlpha = alpha; c.fillText(s, x, cy + 2); c.restore();
}
const label = (c, s, cx, cy) => txt(c, s, cx, cy, { size: 44, align: 'center' });

// ───────── ledgers (geometry shared with the tags) ─────────
const LD = (x0, y0, x1, y1, rows) => ({ x0, y0, x1, y1, rows, row: i => ledRow19(x0, y0, x1, y1, rows, i) });
const drawLed = (k, b, r = 1) => reveal(k, [b.x0 - 14, b.y0 - 14, b.x1 + 24, b.y1 + 30], r, () => soLed19(k, b.x0, b.y0, b.x1, b.y1, { rows: b.rows }));
// a ledger entry: text at the start of a row (tx), reveal r
const entry = (c, b, i, s, r, o = {}) => SC(c, x => txt(x, s, b.row(i).tx, b.row(i).cy, { size: 54, ...o }), r);
const labelsLR = (c, L, R, y) => { label(c, TXT.lbl_dong, (L.x0 + L.x1) / 2 + 12, y); label(c, TXT.lbl_doai, (R.x0 + R.x1) / 2 + 12, y); };

// ───────────── H: the hook (B1). Two ledgers; between them and the ground the cart with a snapped axle and all the sacks on it ─────────────
const H_L = LD(100, 580, 430, 780, 2), H_R = LD(560, 580, 890, 780, 2);
export const H = {
  id: 'H',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1230, 71); },
  dyn(k, t, P) {
    drawLed(k, H_L); drawLed(k, H_R);
    xeBo19(k, 378, 1240, .95, 1, { broken: true, step: 0 });
  },
  tags(c, t) {
    labelsLR(c, H_L, H_R, 840);
    entry(c, H_L, 0, TXT.neg10, rev(t, Q.rowDong1));
    entry(c, H_R, 0, '—', rev(t, Q.rowDoai1), { alpha: .9 });
  },
  cam: t => push(0, 1.7, 1.0, 1.04, 540, 960, 1010, 520)(t),
};

// ───────────── S: the village (B2). Roofs (5.000 people), five desks (one ledger each), two stores: Đông full, Đoài nearly empty ─────────────
export const DESK_X = [130, 290, 450, 610, 770];
const bench = (k, cx, by, s) => {
  k.at(cx, by, s, 1, () => { k.rect(-58, -66, -44, 0, 'K', { w: LT }); k.rect(44, -66, 58, 0, 'K', { w: LT }); k.rect(-72, -88, 72, -64, null, { w: LW - 1 }); k.stroke([[-60, -76], [60, -76]], LT - 1.2, { taper: [.2, .2] }); });
  k.at(cx, by - 88 * s - 36 * s, s * .9, 1, () => { k.rect(-34, -36, 34, 36, null, { w: LW - 1 }); k.rect(-34, -36, -20, 36, 'K', { w: LT }); for (let i = 0; i < 3; i++) k.stroke([[-10, -18 + i * 18], [24, -18 + i * 18]], LT - 1, { taper: [.2, .2] }); });
};
const BAGS_D = [[120, 1240], [172, 1240], [224, 1240], [276, 1240], [146, 1196], [198, 1196], [250, 1196]];
export const S = {
  id: 'S',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1235, 81); },
  dyn(k, t, P) {
    [0, 1, 2, 3].forEach(i => reveal(k, [60 + i * 230, 560, 300 + i * 230, 700], rev(t, [Q.roofs2[i], Q.roofs2[i] + .25]), () => farRoofs10(k, 110 + i * 230, 330 + i * 230, 640, 3)));
    DESK_X.forEach((cx, i) => reveal(k, [cx - 90, 760, cx + 90, 930], rev(t, [Q.desk2[i], Q.desk2[i] + .25]), () => bench(k, cx, 930, 1)));
    reveal(k, [40, 980, 410, 1260], rev(t, Q.khoDong2), () => khoLuong13(k, 230, 1235, .62));
    BAGS_D.forEach(([x, y], i) => { if (t >= Q.bagsDong2[Math.min(i, 5)] + (i === 6 ? .12 : 0)) baoGao13(k, x + 100, y, .8); });
    reveal(k, [540, 980, 900, 1260], rev(t, Q.khoDoai2), () => khoLuong13(k, 720, 1235, .62));
    if (t >= Q.bagDoai2) baoGao13(k, 800, 1240, .8);
  },
  tags(c, t) {
    SC(c, x => label(x, TXT.lbl_dong, 230, 995), rev(t, Q.khoDong2));
    SC(c, x => label(x, TXT.lbl_doai, 720, 995), rev(t, Q.khoDoai2));
  },
  cam: t => push(1.98, 7.5, 1.0, 1.03, 540, 960, 1000, 560)(t),
};

// ───────────── U: one ledger, one line (B3). Ông Lành beside a writing table ─────────────
export const U_B = LD(100, 760, 740, 990, 3);
export const U = {
  id: 'U',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1235, 91); },
  dyn(k, t, P) {
    table(k, 70, 780, 1000, 1240);
    reveal(k, [740, 780, 940, 1260], rev(t, Q.lanh3), () => { k.opt = { noLedger: true, robe: 'R', sleeve: 'R' }; CAST.ongLanh.draw(k, 842, 1240 + bob(P), .62, -1); k.opt = {}; });
    drawLed(k, U_B, rev(t, Q.book3));
    if (t >= Q.under3[0]) { const r = U_B.row(0); reveal(k, [U_B.x0 + 56, r.cy + 10, U_B.x1, r.cy + 40], rev(t, [Q.under3[0], Q.under3[1]]), () => k.stroke([[U_B.x0 + 56, r.cy + r.dy / 2 + 4], [U_B.x1 - 26, r.cy + r.dy / 2 + 4]], LT + 3, { taper: [.1, .1] })); }
  },
  tags(c, t) {
    const r0 = U_B.row(0);
    SC(c, x => txt(x, 'Đông −10', r0.tx, r0.cy, { size: 50 }), rev(t, Q.text3a));
    SC(c, x => { x.font = fontB(50, 700); const w = x.measureText('Đông −10').width; txt(x, ' · Đoài +10', r0.tx + w, r0.cy, { size: 50 }); }, rev(t, Q.text3b));
    if (t >= Q.check3[0]) SC(c, x => { x.save(); x.strokeStyle = PAL.K; x.lineWidth = 8; x.lineCap = 'round'; x.lineJoin = 'round'; x.beginPath(); x.moveTo(U_B.x1 - 90, U_B.y0 + 60); x.lineTo(U_B.x1 - 66, U_B.y0 + 90); x.lineTo(U_B.x1 - 28, U_B.y0 + 36); x.stroke(); x.restore(); }, rev(t, Q.check3));
  },
  cam: t => push(7.8, 12.28, 1.0, 1.03, 540, 960, 1000, 520)(t),
};

// ───────────── W: two ledgers, the cart goes out of xóm Đông and comes back (B4) ─────────────
export const W_L = LD(90, 580, 440, 780, 2), W_R = LD(550, 580, 890, 780, 2);
const CART_MID = 125 * .55;                                                  // the middle of the cart in local x, at s = .45
const goVis = t => stepX(t, Q.go4, [380, 405, 430, 455, 475]);
const backVis = t => stepX(t, Q.back4, [475, 455, 435, 415, 395, 380]);
export const W = {
  id: 'W',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1165, 101); },
  dyn(k, t, P) {
    drawLed(k, W_L, rev(t, Q.bookL4)); drawLed(k, W_R, rev(t, Q.bookR4));
    const rs = rev(t, Q.scene4);
    reveal(k, [40, 920, 300, 1190], rs, () => khoLuong13(k, 170, 1170, .5));
    reveal(k, [660, 920, 930, 1190], rs, () => khoLuong13(k, 790, 1170, .5));
    if (t >= Q.cart4[0]) {
      const r = rev(t, Q.cart4), moving = t >= Q.go4[0] && t < Q.stop4, back = t >= Q.back4[0], broken = t >= Q.snap4;
      const vis = back ? backVis(t) : goVis(t), dir = back ? -1 : 1, cx = vis - dir * CART_MID;
      reveal(k, [cx - 330, 880, cx + 330, 1190], r, () => xeBo19(k, cx, 1175, .55, dir, { broken, step: (moving || (back && t < Q.back4[4])) ? P : 0 }));
    }
    if (t >= Q.dash4[0]) reveal(k, [W_R.x0 + 56, W_R.row(0).cy - 20, W_R.x1, W_R.row(0).cy + 40], rev(t, Q.dash4), () => pencilLine19(k, W_R.x0 + 70, W_R.x0 + 200, W_R.row(0).cy + 6));
    if (t >= Q.qm4[0]) reveal(k, [W_R.x0 + 210, W_R.y0, W_R.x1 + 20, W_R.y1], rev(t, Q.qm4), () => qMark(k, W_R.x1 - 56, W_R.row(0).cy + 4, 1.1));
  },
  tags(c, t) {
    labelsLR(c, W_L, W_R, 840);
    entry(c, W_L, 0, TXT.neg10, rev(t, Q.rowL4));
  },
  cam: t => push(12.58, 19.7, 1.0, 1.03, 540, 960, 1000, 540)(t),
};

// ───────────── X: bà Hai adds the two ledgers and finds −10 (B5) ─────────────
export const X_L = LD(70, 600, 330, 800, 2), X_R = LD(640, 600, 900, 800, 2);
export const X_SLATE = { x0: 385, y0: 640, x1: 585, y1: 760 };
export const X = {
  id: 'X',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1235, 111); },
  dyn(k, t, P) {
    drawLed(k, X_L, rev(t, Q.books5)); drawLed(k, X_R, rev(t, Q.books5));
    reveal(k, [380, 880, 620, 1260], rev(t, Q.baHai5), () => { k.opt = {}; CAST.baHai.draw(k, 495, 1240 + bob(P), .78, 1); });
    if (t >= Q.arrows5[0]) reveal(k, [330, 650, 640, 760], rev(t, Q.arrows5), () => {
      arrow10(k, 334, 700, 392, 700, 8); arrow10(k, 636, 700, 578, 700, 8);
      k.rect(X_SLATE.x0, X_SLATE.y0, X_SLATE.x1, X_SLATE.y1, null, { w: LW }); k.rect(X_SLATE.x0 + 8, X_SLATE.y0 + 8, X_SLATE.x1 - 8, X_SLATE.y1 - 8, null, { w: LT - 1.4 });
    });
    if (t >= Q.qm5[0]) reveal(k, [440, 800, 560, 900], rev(t, Q.qm5), () => qMark(k, 500, 880, 1.3));
    if (t >= Q.cart5[0]) reveal(k, [560, 1050, 900, 1260], rev(t, Q.cart5), () => xeBo19(k, 640, 1240, .36, 1, { broken: true }));
    if (t >= Q.check5[0]) reveal(k, [820, 1100, 920, 1200], rev(t, Q.check5), () => checkMark(k, 856, 1140, 26));
    if (t >= Q.pen5[0]) reveal(k, [X_R.x0 + 56, X_R.row(0).cy - 20, X_R.x1, X_R.row(0).cy + 40], rev(t, Q.pen5), () => pencilLine19(k, X_R.x0 + 70, X_R.x0 + 190, X_R.row(0).cy + 6));
  },
  tags(c, t) {
    labelsLR(c, X_L, X_R, 850);
    entry(c, X_L, 0, TXT.neg10, 1);
    entry(c, X_R, 0, '—', 1, { alpha: .9 });
    SC(c, x => txt(x, TXT.neg10, (X_SLATE.x0 + X_SLATE.x1) / 2, (X_SLATE.y0 + X_SLATE.y1) / 2, { size: 72, align: 'center', color: PAL.R }), rev(t, Q.sum5));
  },
  cam: t => push(20.0, 24.24, 1.0, 1.03, 540, 960, 1000, 540)(t),
};

// ───────────── Y: way one (B6). Ledger of xóm Đông: "−10", then a NEW line "+10 (hoàn)"; below, the step-by-step road with the way back ─────────────
export const Y_B = LD(110, 540, 810, 800, 2);
const STONES = [330, 475, 620];
const yBack = t => stepX(t, Q.back6, [780, 700, 620, 540, 460, 380]);
export const Y = {
  id: 'Y',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1185, 121); },
  dyn(k, t, P) {
    drawLed(k, Y_B, rev(t, Q.book6));
    k.opt = {};
    reveal(k, [30, 960, 280, 1210], rev(t, Q.book6), () => khoLuong13(k, 150, 1190, .45));
    reveal(k, [670, 960, 930, 1210], rev(t, Q.book6), () => khoLuong13(k, 800, 1190, .45));
    STONES.forEach((x, i) => reveal(k, [x - 90, 1130, x + 90, 1260], rev(t, [Q.stones6[i], Q.stones6[i] + .2]), () => da19(k, x, 1178, 130, 38)));
    [[STONES[1], STONES[0]], [STONES[2], STONES[1]], [STONES[0], 250]].forEach(([a, b], i) => reveal(k, [Math.min(a, b) - 30, 1170, Math.max(a, b) + 60, 1290], rev(t, [Q.ret6[i], Q.ret6[i] + .25]), () => quayLai19(k, a - 10, b, 1196, 32, 7)));
    if (t >= Q.cart6[0]) {
      const vis = yBack(t), cx = vis + 125 * .4;
      reveal(k, [cx - 280, 940, cx + 280, 1210], rev(t, Q.cart6), () => xeBo19(k, cx, 1190, .4, -1, { broken: true, step: t < Q.back6[4] ? P : 0 }));
    }
    Q.bags6.forEach((tb, i) => { if (t >= tb) baoGao13(k, 258 + i * 34, 1190, .6); });
  },
  tags(c, t) {
    label(c, TXT.lbl_dong, (Y_B.x0 + Y_B.x1) / 2 + 12, 850);
    entry(c, Y_B, 0, TXT.neg10, 1);
    entry(c, Y_B, 1, TXT.pos10_hoan, rev(t, Q.row2_6));
  },
  cam: t => push(24.54, 30.86, 1.0, 1.03, 540, 960, 1000, 540)(t),
};

// ───────────── Z: way two (B7). Two ledgers with PENCIL lines; chú Tào calls "ghi", the lines are inked; then the stool is empty ─────────────
export const Z_L = LD(90, 600, 440, 790, 2), Z_R = LD(540, 600, 890, 790, 2);
export const Z = {
  id: 'Z',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1235, 131); },
  dyn(k, t, P) {
    drawLed(k, Z_L, rev(t, Q.books7)); drawLed(k, Z_R, rev(t, Q.books7));
    reveal(k, [60, 940, 300, 1260], rev(t, Q.keep7), () => { k.opt = { noLedger: true, robe: 'R', sleeve: 'R' }; CAST.ongLanh.draw(k, 170, 1240 + bob(P), .62, 1); k.opt = {}; });
    reveal(k, [680, 940, 900, 1260], rev(t, Q.keep7), () => { k.opt = {}; CAST.giuSoDinh.draw(k, 790, 1240 + bob(P + 1), .62, -1); });
    ghe19(k, 575, 1240, 1);
    { const r = t < Q.taoOut[0] ? rev(t, Q.tao7) : 1 - rev(t, Q.taoOut); if (r > 0) reveal(k, [330, 900, 560, 1260], r, () => { k.opt = {}; CAST.chuTao.draw(k, 440, 1240 + bob(P), .62, 1); }); }
    if (t >= Q.say7[0] && t < Q.say7off) reveal(k, [330, 840, 560, 1000], rev(t, Q.say7), () => bongThoai19(k, 420, 905, 200, 84, 432, 985));
    // pencil lines (dashed) until chú Tào calls and again when he is gone; ink strokes between
    const inked = t >= Q.ink7[0] && t < Q.rewind7[0];
    [Z_L, Z_R].forEach((b, i) => {
      const r = b.row(0), x0 = b.x0 + 62, x1 = b.x0 + 62 + 200, pr = i ? Q.pencilR : Q.pencilL;
      if (t >= pr[0] && !inked) reveal(k, [x0 - 10, r.cy + 10, x1 + 10, r.cy + 44], rev(t, pr), () => pencilLine19(k, x0, x1, r.cy + r.dy / 2 - 6));
      if (inked) reveal(k, [x0 - 10, r.cy + 10, x1 + 10, r.cy + 44], rev(t, Q.ink7), () => k.stroke([[x0, r.cy + r.dy / 2 - 6], [x1, r.cy + r.dy / 2 - 6]], LT + 9, { taper: [.05, .05] }));
    });
    if (t >= Q.glass7[0]) reveal(k, [480, 860, 680, 1090], rev(t, Q.glass7), () => hourglass(k, 575, 1010, .62, t < Q.hold7[0] ? 2 : 1));
  },
  tags(c, t) {
    labelsLR(c, Z_L, Z_R, 835);
    if (t >= Q.say7[0] && t < Q.say7off) SC(c, x => txt(x, TXT.say_ghi, 420, 905, { size: 50, align: 'center' }), rev(t, [Q.say7[0] + .1, Q.say7[1] + .1]));
    const inked = t >= Q.ink7[0] && t < Q.rewind7[0];
    [[Z_L, TXT.neg10, Q.pencilL], [Z_R, TXT.pos10, Q.pencilR]].forEach(([b, s, w]) => {
      const a = inked ? 1 : .32;
      SC(c, x => txt(x, s, b.row(0).tx, b.row(0).cy, { size: 54, alpha: a }), rev(t, w));
    });
  },
  cam: t => push(31.16, 38.92, 1.0, 1.03, 540, 960, 1000, 540)(t),
};

// ───────────── K: the closing print (B13). Both ledgers have their line; the cart rolls on and the sacks come off at xóm Đoài ─────────────
export const K_L = LD(100, 520, 430, 720, 2), K_R = LD(540, 520, 868, 720, 2);
const kVis = t => stepX(t, Q.go13, [330, 370, 410, 450, 490, 520]);
export const K = {
  id: 'K',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1040, 141); },
  dyn(k, t, P) {
    drawLed(k, K_L); drawLed(k, K_R);
    khoLuong13(k, 170, 1045, .5); khoLuong13(k, 790, 1045, .5);
    const vis = t >= Q.cart13[0] ? kVis(t) : 330, cx = vis - 62, moving = t >= Q.go13[0] && t < Q.go13[4] + .2;
    xeBo19(k, cx, 1050, .5, 1, { broken: false, bags: t < Q.bags13[0] ? 10 : t < Q.bags13[1] ? 8 : t < Q.bags13[2] ? 5 : 2, step: moving ? P : 0, flip: moving ? P * .25 : 0 });
    Q.bags13.forEach((tb, i) => { if (t >= tb) baoGao13(k, 640 + i * 40, 1050, .6); });
  },
  tags(c, t) {
    labelsLR(c, K_L, K_R, 780);
    entry(c, K_L, 0, TXT.neg10, 1); entry(c, K_R, 0, TXT.pos10, rev(t, Q.rows13));
  },
  cam: t => push(77.76, 82.4, 1.0, 1.02, 540, 960, 1000, 520)(t),
};

// ───────────── T: the teaser (B14). The forge is red with fire; knife, hoe, pot, hinge around bác Thiết ─────────────
export const T = {
  id: 'T',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1230, 151); },
  dyn(k, t, P) {
    reveal(k, [440, 820, 880, 1260], rev(t, Q.tease), () => forgeBuilding(k, 660, 1240, 1.5, P, { fire: t >= Q.fire14[0] }));
    reveal(k, [230, 840, 470, 1260], rev(t, Q.tease), () => { k.opt = {}; CAST.bacThiet.draw(k, 340, 1240 + bob(P), .78, 1); });
    const it = Q.items14;
    if (t >= it[0]) reveal(k, [60, 1120, 230, 1250], rev(t, [it[0], it[0] + .25]), () => noiKhong13(k, 130, 1240, .8, 0));
    if (t >= it[1]) reveal(k, [50, 1010, 270, 1105], rev(t, [it[1], it[1] + .25]), () => knife19(k, 150, 1060, 1.3));
    if (t >= it[2]) reveal(k, [50, 930, 270, 1020], rev(t, [it[2], it[2] + .25]), () => hoe19(k, 135, 975, 1.2));
    if (t >= it[3]) reveal(k, [60, 870, 240, 930], rev(t, [it[3], it[3] + .25]), () => banLe19(k, 150, 900, .85));
  },
  cam: t => push(82.46, 85.18, 1.0, 1.03, 540, 960, 1000, 520)(t),
};

export const FRONT = { H, S, U, W, X, Y, Z, K, T };
