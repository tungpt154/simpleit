// Front sheets (the village prints) of ds17 "Bảng giá nói dối". Each scene = { id, bg(k), dyn(k, t, P), cam(t), tags(c, t)? }.
//   bg  : drawn once into raw colour blocks (cached); dyn: drawn every 8 fps step over a copy of bg.   t is already quantised to 1/8 s; P = step % 3.
// Sheets: H hook (bà Hai at the stall, the board behind, coins, red arrow down) · S the village (viewers at the board, quiet store) · V calm (bamboo calendar, board stands still)
//         D split frame (store: price changed / gate: board unchanged) · C debt (store ledger, stall, coins) · G two ways (rooster+wipe / runner) · K closing · T teaser.
// Layout: the store (kho lương, chú Tào) on the LEFT, the market (stall, price board) on the RIGHT. Yellow ONLY in the narrow strip of earth and cast colours.
import { lerp, clamp, ss, eio } from '/core/lib.js';
import { LW, LT, ell, q } from './kit.js';
import { FR, PAL } from './print.js';
import { CAST, drawCourier } from './cast.js';
import { Q } from './story.js';
import { topBand, bottomBands } from './common.js';
import { reveal, stall, tally } from './props.js';
import { ground9, sunMark, coinStack } from './props9.js';
import { queueRow, penIcon, redArrow, arrow10 } from './props10.js';
import { khoLuong13, baoGao13, panel13 } from './props13.js';
import { groundIn16 } from './props16.js';
import { bang17, cong17, lichTre17, gaGay17, gie17, soKho17 } from './props17.js';

const rev = (t, [a, b]) => clamp((t - a) / (b - a));
const push = (a, b, s0, s1, fx = 540, fy = 960, fy1 = fy, fx1 = fx) => t => { const u = eio(clamp((t - a) / (b - a))); return { s: lerp(s0, s1, u), fx: lerp(fx, fx1, u), fy: lerp(fy, fy1, u) }; };
const bob = P => [0, -2, 0][P % 3];
const NOCAN = { canopy: 'G', wood: null };
const cnt = (t, arr) => arr.filter(w => t >= w).length;
const stepX = (t, times, xs) => xs[Math.min(xs.length - 1, cnt(t, times))];
const R = (t, win) => rev(t, [win[0], win[0] + .3]);
const tao = (k, cx, by, s, dir = 1) => { k.opt = {}; CAST.chuTao.draw(k, cx, by, s, dir); };
const hai = (k, cx, by, s, dir = 1) => { k.opt = {}; CAST.baHai.draw(k, cx, by, s, dir); };
const run = (k, cx, by, s, dir, P) => drawCourier('cam', k, cx, by, s, dir, 'run');

// ───────────── H: the hook (B1). Bà Hai at her stall counting coins, the price board behind her ─────────────
export const H = {
  id: 'H',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1230, 71); },
  dyn(k, t, P) {
    cong17(k, 275, 1240, 690, 340, { by0: 880, by1: 1130, bw: 280, n: 4, s: 1.3 });
    stall(k, 690, 1238, .85, 'back', NOCAN);
    hai(k, 650, 1238 + bob(P), .85);
    stall(k, 690, 1238, .85, 'front', NOCAN);
    reveal(k, [720, 950, 880, 1150], R(t, Q.coins1), () => coinStack(k, 790, 1126, 3));
    reveal(k, [830, 880, 930, 1090], rev(t, Q.arrow1), () => redArrow(k, 880, 900, 880, 1070, 12));
  },
  cam: t => push(0, 2.5, 1.0, 1.04, 540, 960, 1020, 540)(t),
};

// ───────────── S: the village (B2). Many people read the board, the store is quiet, chú Tào takes his time ─────────────
export const S = {
  id: 'S',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1235, 81); },
  dyn(k, t, P) {
    reveal(k, [50, 900, 320, 1250], rev(t, Q.kho2), () => khoLuong13(k, 175, 1238, .64));
    const cx = stepX(t, Q.chuStep2, [300, 312, 324]);
    reveal(k, [240, 840, 400, 1250], rev(t, Q.chu2), () => tao(k, cx, 1242 + bob(P), .6, 1));
    reveal(k, [560, 600, 910, 1250], rev(t, Q.board2), () => cong17(k, 745, 1240, 700, 270, { by0: 900, by1: 1130, bw: 230, n: 4, s: 1.3 }));
    const n = cnt(t, Q.view2);
    if (n > 0) queueRow(k, 430, 1242, .5, n, 36, 1, P);
  },
  cam: t => push(2.7, 8.3, 1.0, 1.03, 540, 960, 1000, 520)(t),
};

// ───────────── V: calm (B3). A bamboo calendar turns month by month, the board stands still ─────────────
export const V = {
  id: 'V',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1230, 91); },
  dyn(k, t, P) {
    const f = cnt(t, Q.flips3);
    reveal(k, [60, 640, 600, 1250], rev(t, Q.cal3), () => lichTre17(k, 110, 780, 6, f, { gap: 78, w: 58, h: 230, mark: Math.min(5, f), ground: 1240 }));
    reveal(k, [560, 600, 910, 1250], rev(t, Q.board3), () => cong17(k, 755, 1240, 700, 280, { by0: 900, by1: 1130, bw: 240, n: 4, s: 1.3 }));
  },
  cam: t => push(8.52, 11.5, 1.0, 1.03, 540, 960, 1000, 560)(t),
};

// ───────────── D: split frame (B4). Left: the store ledger is corrected. Right: the board at the gate is unchanged ─────────────
export const PD = { L: { x0: 70, y0: 600, x1: 500, y1: 1290 }, R: { x0: 540, y0: 600, x1: 900, y1: 1290 } };
export const D = {
  id: 'D',
  bg(k) { topBand(k); bottomBands(k); },
  dyn(k, t, P) {
    reveal(k, [60, 440, 910, 1300], rev(t, Q.panels4), () => {
      panel13(k, PD.L); panel13(k, PD.R);
      groundIn16(k, PD.L.x0 + 10, PD.L.x1 - 10, 1238, 1280); groundIn16(k, PD.R.x0 + 10, PD.R.x1 - 10, 1238, 1280);
    });
    reveal(k, [440, 440, 560, 600], rev(t, Q.sun4), () => sunMark(k, 500, 520, 38, true));
    reveal(k, [75, 900, 330, 1250], rev(t, Q.kho4), () => khoLuong13(k, 195, 1240, .52));
    reveal(k, [300, 840, 470, 1250], rev(t, Q.chu4), () => tao(k, 395, 1242 + bob(P), .6, -1));
    // the store ledger: 4 strokes, struck out, 7 strokes written; the brush moves
    const st = t < Q.book4[0] ? -1 : t < Q.strike4[0] ? 0 : t < Q.new4[0] ? 1 : 2;
    if (st >= 0) reveal(k, [215, 700, 480, 900], R(t, Q.book4), () => {
      soKho17(k, 350, 800, 230, 150, { n: st < 2 ? 4 : 7, strike: st === 1 });
      penIcon(k, 400 + (st === 2 ? cnt(t, Q.new4) * 10 : 0), 735, .6, -.5);
    });
    reveal(k, [535, 740, 905, 1250], R(t, Q.board4), () => cong17(k, 722, 1240, 790, 300, { by0: 935, by1: 1140, bw: 258, n: 4, s: 1.3 }));
  },
  cam: t => push(11.78, 17.5, 1.0, 1.03, 540, 960, 1010, 590)(t),
};

// ───────────── C: the debt (B5). Top: at the store bà Hai takes rice on credit, the ledger shows the NEW price. Bottom: at the stall she sells by the OLD board ─────────────
export const PC = { T: { x0: 70, y0: 470, x1: 900, y1: 880 }, B: { x0: 70, y0: 910, x1: 900, y1: 1295 } };
export const C = {
  id: 'C',
  bg(k) { topBand(k); bottomBands(k); },
  dyn(k, t, P) {
    reveal(k, [60, 460, 910, 1300], rev(t, Q.panels5), () => {
      panel13(k, PC.T); panel13(k, PC.B);
      groundIn16(k, PC.T.x0 + 10, PC.T.x1 - 10, 842, 874); groundIn16(k, PC.B.x0 + 10, PC.B.x1 - 10, 1264, 1288);
    });
    // top panel: store, chú Tào, bà Hai (until she leaves for the stall), sack, ledger (new price), calendar
    reveal(k, [75, 700, 330, 850], rev(t, Q.kho5), () => khoLuong13(k, 200, 846, .5));
    reveal(k, [280, 600, 450, 850], rev(t, Q.tao5), () => tao(k, 335, 848 + bob(P), .5, 1));
    if (t < Q.bahaiMove) reveal(k, [400, 600, 560, 850], rev(t, Q.bahai5), () => hai(k, 450, 848 + bob(P + 1), .5, -1));
    if (t >= Q.bag5[0] && t < Q.bahaiMove) baoGao13(k, 395, 846, .5);
    reveal(k, [570, 500, 890, 760], R(t, Q.book5), () => { soKho17(k, 735, 620, 230, 140, { n: 7 }); penIcon(k, 790, 560, .55, -.5); });
    reveal(k, [570, 700, 890, 860], R(t, Q.cal5), () => lichTre17(k, 600, 724, 4, 3, { gap: 62, w: 44, h: 95, mark: 3 }));
    // bottom panel: the old board, the stall, bà Hai selling, a customer, coins and the red arrow
    reveal(k, [75, 940, 400, 1260], rev(t, Q.board5), () => cong17(k, 230, 1262, 960, 240, { by0: 1085, by1: 1240, bw: 190, n: 4, s: 1.1 }));
    reveal(k, [500, 1060, 760, 1270], rev(t, Q.stall5), () => stall(k, 640, 1268, .5, 'back', NOCAN));
    if (t >= Q.bahaiMove) hai(k, 625, 1268 + bob(P + 1), .5, 1);
    if (t >= Q.stall5[0]) stall(k, 640, 1268, .5, 'front', NOCAN);
    if (t >= Q.cust5[0]) reveal(k, [420, 1060, 540, 1270], R(t, Q.cust5), () => { k.opt = {}; CAST.danNonLa.draw(k, 480, 1268 + bob(P), .5, 1); });
    const nc = t < Q.coin5[0] ? 0 : t >= Q.coinLess ? 1 : 1 + cnt(t, Q.coin5.slice(1));
    if (nc > 0) reveal(k, [790, 1100, 900, 1275], R(t, Q.coin5), () => coinStack(k, 845, 1268, nc));
    reveal(k, [800, 940, 900, 1110], rev(t, Q.down5), () => redArrow(k, 850, 960, 850, 1090, 11));
  },
  cam: t => push(17.76, 23.3, 1.0, 1.02, 540, 960, 985, 560)(t),
};

// ───────────── G: two ways (B6). Cell 1: rooster crows, the board is wiped and copied again from the store. Cell 2: the store changes price, a runner wipes the line at the gate ─────────────
export const PG = { A: { x0: 70, y0: 465, x1: 900, y1: 830 }, B: { x0: 70, y0: 850, x1: 900, y1: 1295 } };
export const GB2 = { cx: 750, w: 260, topY: 880, ground: 1250, y0: 1020, y1: 1240, bw: 230 };
export const G = {
  id: 'G',
  bg(k) { topBand(k); bottomBands(k); },
  dyn(k, t, P) {
    reveal(k, [60, 455, 910, 1305], rev(t, Q.cell1), () => { panel13(k, PG.A); groundIn16(k, PG.A.x0 + 10, PG.A.x1 - 10, 796, 822); });
    // cell 1
    reveal(k, [100, 560, 300, 820], rev(t, Q.roo6), () => gaGay17(k, 195, 800 + bob(P), .95, Math.floor(t * 4) % 2 === 0));
    reveal(k, [330, 520, 450, 640], rev(t, Q.sun6), () => sunMark(k, 390, 590, 34, true));
    const wp = cnt(t, Q.wipe6), wiping = t >= Q.wipe6[0] && t < Q.redo6[0], er = t < Q.wipe6[0] ? 0 : t < Q.redo6[0] ? Math.min(1, wp / 4 + .2) : 0;
    reveal(k, [540, 560, 880, 830], rev(t, Q.board6a), () => {
      [610, 800].forEach(x => k.stroke([[x, 770], [x, 810]], LT + 1));
      bang17(k, 560, 590, 860, 770, { n: 4, s: 1.4, erase: wiping ? Math.min(1, (wp) / 3) : 0, faint: false });
    });
    if (t >= Q.kho6a[0]) reveal(k, [400, 740, 520, 810], rev(t, Q.kho6a), () => khoLuong13(k, 450, 806, .27));
    if (t >= Q.arr6a[0]) reveal(k, [490, 740, 560, 800], rev(t, Q.arr6a), () => arrow10(k, 492, 770, 556, 770, 8));
    if (wiping) gie17(k, stepX(t, Q.wipe6, [640, 700, 770, 820, 840]), 690 + (wp % 2) * 14, { yTop: 470 });
    // cell 2
    reveal(k, [60, 845, 910, 1305], rev(t, Q.cell2), () => { panel13(k, PG.B); groundIn16(k, PG.B.x0 + 10, PG.B.x1 - 10, 1246, 1286); });
    reveal(k, [75, 1000, 330, 1250], rev(t, Q.kho6), () => khoLuong13(k, 200, 1252, .52));
    const g = GB2, gone = t >= Q.rm6[0];
    reveal(k, [590, 870, 910, 1260], rev(t, Q.board6), () => cong17(k, g.cx, g.ground, g.topY, g.w, { by0: g.y0, by1: g.y1, bw: g.bw, n: 4, s: 1.1, dy: 24, erase: gone ? 1 : 0 }));
    // the runner: store -> gate (27.45-28.30), then back and forth again while "người càng phải chạy nhiều"
    const out1 = t >= Q.run6[0] && t < Q.run6b[0], out2 = t >= Q.run6b[0];
    if (out1) { const x = stepX(t, Q.run6, [330, 380, 430, 480, 530, 570]); run(k, x, 1250 + bob(P), .5, 1, P); }
    if (out2) { const i = cnt(t, Q.run6b), xs = [330, 420, 510, 570, 510, 420, 330, 330], dir = i <= 3 ? 1 : -1; run(k, xs[i], 1250 + bob(P), .5, dir, P); }
  },
  cam: t => push(23.5, 33.5, 1.0, 1.02, 540, 960, 985, 560)(t),
};

// ───────────── K: the closing print (B13). The board is fresh, the runner goes from the store to the gate ─────────────
export const GK = { cx: 765, w: 270, ground: 1050, topY: 640, y0: 790, y1: 1010, bw: 240 };
export const K = {
  id: 'K',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1030, 121); },
  dyn(k, t, P) {
    khoLuong13(k, 215, 1052, .6);
    tao(k, 360, 1052 + bob(P), .62, 1);
    const g = GK; cong17(k, g.cx, g.ground, g.topY, g.w, { by0: g.y0, by1: g.y1, bw: g.bw, n: 7, s: 1.3, dy: 24 });
    const x = stepX(t, Q.run13, [440, 490, 540, 590, 640, 600, 600]);
    if (t >= Q.run13[0]) run(k, x, 1052 + bob(P), .5, 1, P);
    k.opt = {}; CAST.danNonLa.draw(k, 525, 1052 + bob(P + 1), .42, 1);
  },
  cam: t => push(71.12, 74.1, 1.0, 1.02, 540, 960, 1000, 520)(t),
};

// ───────────── T: the teaser (B14). A hand wipes the board; the whole market turns towards the store ─────────────
export const GT = { cx: 800, w: 230, ground: 1240, topY: 600, y0: 780, y1: 1010, bw: 200 };
export const T = {
  id: 'T',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1230, 131); },
  dyn(k, t, P) {
    reveal(k, [40, 900, 420, 1250], rev(t, Q.tease), () => khoLuong13(k, 235, 1238, .9));
    const wp = cnt(t, Q.wipe14);
    reveal(k, [650, 560, 910, 1250], rev(t, Q.board14), () => {
      const g = GT; cong17(k, g.cx, g.ground, g.topY, g.w, { by0: g.y0, by1: g.y1, bw: g.bw, n: 4, s: 1.3, erase: Math.min(1, wp / 5) });
    });
    const n = cnt(t, Q.crowd14);
    if (n > 0) queueRow(k, 440, 1242, .48, n, 40, -1, P);
    if (t >= Q.wipe14[0] && t < Q.wipe14[5] + .3) gie17(k, stepX(t, Q.wipe14, [830, 800, 840, 800, 840, 820]), 880 + (wp % 2) * 20, { yTop: 640 });
    if (t >= Q.rush14[0]) reveal(k, [330, 880, 660, 960], rev(t, Q.rush14), () => redArrow(k, 640, 925, 400, 925, 12));
  },
  cam: t => push(74.38, 76.8, 1.0, 1.03, 540, 960, 985, 560)(t),
};

export const FRONT = { H, S, V, D, C, G, K, T };
