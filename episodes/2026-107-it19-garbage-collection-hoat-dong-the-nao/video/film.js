// IT-19 · Garbage Collection hoạt động thế nào? — Whiteboard Explainer, dọc 1080×1920, 24 fps.
// Bảng 3800×6300, 9 vùng xếp lưới 3×3 theo rắn (A B C / F E D / G H I = nhịp 1..9). Mọi mốc giờ lấy từ timeline.json (K = mốc theo từ).
import * as W from './engine/wb.js';
import { clamp, lerp, TAU, mulberry } from '/core/lib.js';

const { INK, VW, VH } = W;
const Q = new URLSearchParams(location.search);
const sstep = u => u * u * (3 - 2 * u);

export async function build(TLJ, ONS) {
  await W.loadFont('itim', 'fonts/itim-strokes.json');
  const K = TLJ.K, DUR = TLJ.dur, CUES = TLJ.cues;
  const T = n => { if (!(n in K)) throw new Error('no anchor ' + n); return K[n]; };

  // ───────── bố cục: tâm vùng (cùng cỡ một khung 1080×1920). Trong vùng viết theo toạ độ màn hình (x 180–900, y 250–1270)
  const CELL = { A: [600, 1050], B: [1900, 1050], C: [3200, 1050], D: [3200, 3150], E: [1900, 3150], F: [600, 3150], G: [600, 5250], H: [1900, 5250], I: [3200, 5250] };
  const P = (c, x, y) => [CELL[c][0] - 540 + x, CELL[c][1] - 960 + y];
  const rr = (c, x, y, w, h, r, o = {}) => { const [a, b] = P(c, x, y); return W.roundRect(a, b, w, h, r, o); };
  const ln = (c, x0, y0, x1, y1, o = {}) => { const [a, b] = P(c, x0, y0), [d, e] = P(c, x1, y1); return W.line(a, b, d, e, o); };
  const ci = (c, x, y, r, o = {}) => { const [a, b] = P(c, x, y); return W.circle(a, b, r, o); };
  const ar = (c, x0, y0, x1, y1, o = {}) => { const [a, b] = P(c, x0, y0), [d, e] = P(c, x1, y1); return W.arrow(a, b, d, e, o); };
  const GROUPS = [];
  const txt = (id, c, str, x, y, o = {}) => {
    const [a, b] = P(c, x, y), s = W.text(str, a, b, { em: 56, ...o });
    const lx0 = s.x0 - (CELL[c][0] - 540), lx1 = lx0 + s.width;
    if (lx0 < 176 || lx1 > 904) throw new Error(`chữ ngoài vùng an toàn x: ${id} "${str}" ${lx0.toFixed(0)}–${lx1.toFixed(0)}`);
    GROUPS.push({ id, str, cell: c, strokes: s }); return s;
  };
  const tw = (str, em) => W.textWidth(str, em);

  const tl = new W.Timeline();
  const PK = { black: [1300, 1750], black2: [-230, 1700], blue: [1300, 1150], blue2: [-230, 1050], orange: [1300, 1400] };
  const K1 = new W.Pen('black', INK.black, { park: PK.black, len: 280 }), K2 = new W.Pen('black2', INK.black, { park: PK.black2, len: 280 });
  const B1 = new W.Pen('blue', INK.blue, { park: PK.blue, len: 280 }), B2 = new W.Pen('blue2', INK.blue, { park: PK.blue2, len: 280 });
  const O = new W.Pen('orange', INK.orange, { park: PK.orange, len: 280 });
  const PENS = [K1, K2, B1, B2, O];
  const JOBS = [];
  // o.pre: đã viết xong TRƯỚC frame 0 (quy tắc 1: hook hiện đủ chữ/số/code từ frame đầu, không viết dần)
  const D = (pen, shapes, a, b, o = {}) => { if (o.pre) { a = -60 + JOBS.length * 1.6; b = a + 1.4; } JOBS.push({ pen, shapes, a, b, o, n: JOBS.length }); };

  const eraseAt = (cell, pts, a, dur, o = {}) => { const path = pts.map(([x, y]) => P(cell, x, y)); JOBS.push({ erase: [path, a, dur, { strength: 1, ...o }], a, n: JOBS.length }); };
  const BL = INK.blue, OR = INK.orange;
  const wp = (c, x, y) => P(c, x, y);
  const blk = (c, cx, cy, w, h, o = {}) => rr(c, cx - w / 2, cy - h / 2, w, h, 24, { w: 9, ...o });

  // ───────── vết mờ của bài cũ: chỉ hình, 5–9 %
  const ghosts = [], gR = mulberry(1907);
  for (let i = 0; i < 100; i++) {
    const x = gR() * 3600 + 100, y = gR() * 6000 + 150, k = gR(), o = { w: 12, alpha: .05 + gR() * .05, color: gR() < .25 ? '#8aa0c8' : '#9aa0a8' };
    if (k < .35) ghosts.push(W.circle(x, y, 40 + gR() * 110, o));
    else if (k < .65) ghosts.push(...W.arrow(x, y, x + (gR() - .5) * 500, y + (gR() - .5) * 300, o));
    else if (k < .85) ghosts.push(W.line(x, y, x + 200 + gR() * 400, y + (gR() - .5) * 80, o));
    else ghosts.push(W.curve([[x, y], [x + 80, y - 60], [x + 160, y + 30], [x + 240, y - 40], [x + 320, y + 20]], o));
  }

  // ═════════ A · nhịp 1: hook — code, hai khối trỏ vòng, hai nhãn tên (nam châm) bị gỡ mà khối vẫn còn
  const lab1 = 'Ví dụ minh hoạ, Python ' + ONS.py, lab2 = 'đã ' + ONS.disable;
  D(K2, rr('A', 195, 285, 690, 140, 30, { w: 8 }), 0.05, 0.4, { pre: 1 });
  D(K2, txt('a_l1', 'A', lab1, 540, 345, { em: 44, align: 'center' }), 0.4, 0.85, { pre: 1 });
  D(K2, txt('a_l2', 'A', lab2, 540, 400, { em: 44, align: 'center' }), 0.85, 1.25, { pre: 1 });
  D(K1, [blk('A', 330, 965, 200, 130), blk('A', 750, 965, 200, 130)], 0.05, 0.6, { pre: 1 });
  D(K1, txt('a_c1', 'A', ONS.hook[0], 215, 520, { em: 54, align: 'left' }), 0.65, 1.3, { pre: 1 });
  D(K1, txt('a_c2', 'A', ONS.hook[1], 215, 600, { em: 54, align: 'left' }), 1.35, 2.0, { pre: 1 });
  D(B1, [...ar('A', 450, 945, 630, 945, { w: 8, head: 28 }), ...ar('A', 630, 990, 450, 990, { w: 8, head: 28 })], 0.6, 1.1, { pre: 1 });
  const a_r1 = 'còn sống:', a_rx = 215 + tw(a_r1, 60) + 24;
  D(K1, txt('a_r1', 'A', a_r1, 215, 740, { em: 60, align: 'left' }), 4.3, 4.9, { pre: 1 });
  D(O, txt('a_r2', 'A', ONS.hook_result, a_rx, 740, { em: 60, align: 'left', color: OR }), T('b1_chung') + .1, T('b1_song') + .5, { pre: 1 });

  // ═════════ B · nhịp 2: định nghĩa — không còn truy cập được thì có thể bị thu hồi
  D(K1, txt('b_t1', 'B', 'GARBAGE', 540, 340, { em: 92, align: 'center' }), T('b2_gar') - .05, T('b2_gar') + .7);
  D(K1, txt('b_t2', 'B', 'COLLECTION', 540, 440, { em: 92, align: 'center' }), T('b2_gar') + .7, T('b2_tuc') + .05);
  D(K2, [rr('B', 330, 520, 420, 90, 24, { w: 8 }), txt('b_pr', 'B', 'chương trình', 540, 582, { em: 52, align: 'center' })], T('b2_tuc') + .2, T('b2_tuc') + 1.1);
  D(B1, ar('B', 540, 625, 540, 692, { w: 8, head: 28 }), T('b2_tuc') + 1.15, T('b2_tuc') + 1.5);
  D(K2, blk('B', 540, 755, 200, 100), T('b2_tuc') + 1.5, T('b2_quy') + .35);
  D(K1, [blk('B', 320, 1012, 180, 120), blk('B', 760, 1012, 180, 120)], T('b2_quy') + .4, T('b2_doi') - .1);
  D(B2, [...ar('B', 425, 990, 655, 990, { w: 8, head: 28 }), ...ar('B', 655, 1035, 425, 1035, { w: 8, head: 28 })], T('b2_doi') - .1, T('b2_khong') + .15);
  D(K1, txt('b_x1', 'B', 'không còn truy cập được', 540, 890, { em: 50, align: 'center' }), T('b2_khong') - .05, T('b2_khong') + 1.0);
  const ringB = W.dashed([P('B', 190, 925), P('B', 890, 925), P('B', 890, 1100), P('B', 190, 1100), P('B', 190, 925)], { w: 8, dash: 34, gap: 22, smooth: 0, color: OR });
  D(O, ringB, T('b2_khong') + 1.1, T('b2_thi') - .05);
  D(O, txt('b_x2', 'B', '→ có thể bị thu hồi', 540, 1195, { em: 54, align: 'center', color: OR }), T('b2_thi'), T('beat2_end') - .05);

  // ═════════ C · nhịp 3: truy vết — đi từ gốc, đánh dấu, tẩy cái không được đánh dấu
  const N = { n1: [330, 700], n2: [750, 700], n3: [540, 890], n4: [330, 1070], n5: [750, 1070] }, NR = 55;
  D(K1, txt('c_h', 'C', 'CÁCH 1: TRUY VẾT', 540, 330, { em: 58, align: 'center' }), T('b3_truy') - .35, T('b3_di') - .1);
  D(K1, [rr('C', 217, 410, 190, 80, 22, { w: 8 }), txt('c_g', 'C', 'gốc', 312, 468, { em: 52, align: 'center' })], T('b3_di') + .05, T('b3_goc') + .45);
  D(K2, txt('c_n', 'C', 'gốc: cách hiểu chung', 450, 460, { em: 44, align: 'left' }), T('b3_thuong') + .0, T('b3_thuong') + 1.9);
  D(K1, [ci('C', ...N.n1, NR, { w: 8 }), ci('C', ...N.n2, NR, { w: 8 }), ci('C', ...N.n3, NR, { w: 8 }), ci('C', ...N.n4, NR, { w: 8 }), ci('C', ...N.n5, NR, { w: 8 })], T('b3_thuong') + .5, T('b3_thuong') + 1.9);
  D(K1, [...ar('C', 312, 498, 325, 638, { w: 7, head: 26 }), ...ar('C', 400, 496, 712, 656, { w: 7, head: 26 }), ...ar('C', 360, 752, 500, 850, { w: 7, head: 26 }), ...ar('C', 720, 752, 580, 850, { w: 7, head: 26 })], T('b3_thuong') + 1.95, T('b3_danh') - .1);
  D(K2, [...ar('C', 398, 1050, 682, 1050, { w: 7, head: 26 }), ...ar('C', 682, 1092, 398, 1092, { w: 7, head: 26 })], T('b3_thuong') + 1.9, T('b3_danh') - .1);
  // đánh dấu: tô lại bằng xanh, theo thứ tự đi từ gốc
  D(B1, rr('C', 217, 410, 190, 80, 22, { w: 10 }), T('b3_danh') - .05, T('b3_danh') + .3);
  D(B1, ci('C', ...N.n1, NR, { w: 10 }), T('b3_danh') + .35, T('b3_danh') + .7);
  D(B1, ci('C', ...N.n2, NR, { w: 10 }), T('b3_danh') + .75, T('b3_danh') + 1.1);
  D(B1, ci('C', ...N.n3, NR, { w: 10 }), T('b3_danh') + 1.15, T('b3_danh') + 1.5);
  eraseAt('C', [[120, 1070], [980, 1070], [120, 1070]], T('b3_thu') - .15, 1.0, { width: 150 });
  D(K1, txt('c_f', 'C', 'mark-and-sweep (McCarthy, 1960)', 540, 1215, { em: 44, align: 'center' }), T('b3_mark') - .05, T('b3_nam') + .8);

  // ═════════ D · nhịp 4: đếm tham chiếu — số đếm 2 → 1 → 0, khối bị tẩy
  const DB = [540, 815];
  D(K1, txt('d_h', 'D', 'CÁCH 2: ĐẾM THAM CHIẾU', 540, 330, { em: 54, align: 'center' }), T('b4_dem') - .8, T('b4_dem') + .45);
  D(K2, [ci('D', 250, 570, 40, { w: 8 }), ci('D', 830, 570, 40, { w: 8 })], T('b4_moi') - .05, T('b4_moi') + .55);
  D(K1, blk('D', ...DB, 280, 190), T('b4_moi') + .55, T('b4_bo') - .1);
  D(K1, txt('d_l', 'D', 'bộ đếm', 540, 690, { em: 46, align: 'center' }), T('b4_bo') - .1, T('b4_bo') + .7);
  D(B1, [...ar('D', 297, 645, 383, 790, { w: 8, head: 28 }), ...ar('D', 783, 645, 697, 790, { w: 8, head: 28 })], T('b4_bo') + .1, T('b4_bo') + .9);
  D(B2, txt('d_2', 'D', '2', 540, 862, { em: 130, align: 'center', color: BL }), T('b4_bo') + .95, T('b4_bo') + 1.5);
  const t0d = T('b4_bo2') - .6;
  eraseAt('D', [[302, 658], [368, 780]], t0d, .35, { width: 70 });                 // gỡ mũi tên trái
  eraseAt('D', [[480, 812], [600, 812]], t0d + .4, .3, { width: 120 });            // xoá số 2
  D(B2, txt('d_1', 'D', '1', 540, 862, { em: 130, align: 'center', color: BL }), t0d + .72, t0d + 1.0);
  eraseAt('D', [[778, 658], [712, 780]], t0d + 1.05, .35, { width: 70 });           // gỡ mũi tên phải
  eraseAt('D', [[480, 812], [600, 812]], t0d + 1.45, .3, { width: 120 });           // xoá số 1
  D(B2, txt('d_0', 'D', '0', 540, 862, { em: 130, align: 'center', color: BL }), t0d + 1.77, t0d + 2.05);
  eraseAt('D', [[320, 690], [760, 690], [320, 770], [760, 770], [320, 850], [760, 850], [320, 920]], t0d + 2.3, .85, { width: 110 });   // khối giải phóng
  D(O, txt('d_f', 'D', 'về 0 → giải phóng', 540, 1030, { em: 54, align: 'center', color: OR }), T('b4_giai') + .3, T('b4_cpy') - .1);
  D(K2, [rr('D', 380, 1120, 320, 100, 26, { w: 8 }), txt('d_c', 'D', 'CPython', 540, 1190, { em: 60, align: 'center' })], T('b4_cpy') - .05, T('b4_cpy') + 1.0);

  // ═════════ E · nhịp 5: điểm yếu — chu trình, mỗi bên đếm = 1
  D(K1, txt('e_h', 'E', 'ĐIỂM YẾU: CHU TRÌNH', 540, 330, { em: 56, align: 'center' }), T('b5_nhung') + .2, T('b5_chu') + .75);
  D(K1, rr('E', 230, 560, 180, 140, 28, { w: 9 }), T('b5_A') - .15, T('b5_A') + .2);
  D(K1, txt('e_a', 'E', 'A', 320, 655, { em: 90, align: 'center' }), T('b5_A') + .2, T('b5_A') + .45);
  D(B1, ar('E', 425, 605, 655, 605, { w: 8, head: 28 }), T('b5_A') + .35, T('b5_B') - .1);
  D(K1, rr('E', 670, 560, 180, 140, 28, { w: 9 }), T('b5_B') - .1, T('b5_B') + .2);
  D(K1, txt('e_b', 'E', 'B', 760, 655, { em: 90, align: 'center' }), T('b5_B') + .2, T('b5_B') + .45);
  D(B2, ar('E', 655, 655, 425, 655, { w: 8, head: 28 }), T('b5_B') + .3, T('b5_nen') - .05);
  D(B1, txt('e_1a', 'E', '1', 320, 840, { em: 90, align: 'center', color: BL }), T('b5_nen') + .1, T('b5_nen') + .45);
  D(B2, txt('e_1b', 'E', '1', 760, 840, { em: 90, align: 'center', color: BL }), T('b5_nen') + .5, T('b5_nen') + .85);
  D(K1, txt('e_c', 'E', 'mỗi bên đếm = 1', 540, 950, { em: 50, align: 'center' }), T('b5_ve0') + .1, T('b5_du') + .9);
  const ringE = W.dashed([P('E', 200, 530), P('E', 880, 530), P('E', 880, 730), P('E', 200, 730), P('E', 200, 530)], { w: 8, dash: 34, gap: 22, smooth: 0, color: OR });
  D(O, ringE, T('b5_vi') + .5, T('b5_bo') + .6);
  D(K1, txt('e_p', 'E', '+ bộ phát hiện chu trình', 540, 1090, { em: 52, align: 'center' }), T('b5_co') - .1, T('b5_bo') + .85);
  D(K2, txt('e_q', 'E', '(CPython)', 540, 1165, { em: 52, align: 'center' }), T('b5_bo') + .5, T('b5_bo') + 1.0);

  // ═════════ F · nhịp 6: "màn hình" chạy ví dụ — kết quả lấy từ onscreen.json
  D(K1, rr('F', 195, 300, 690, 740, 40, { w: 9 }), T('b6_trong') + .15, T('b6_trong') + .85);
  D(K1, txt('f_t', 'F', 'Ví dụ minh hoạ', 540, 372, { em: 44, align: 'center' }), T('b6_trong') + .8, T('b6_tat') - .15);
  D(K2, txt('f_n', 'F', 'đã tắt GC tự động để minh hoạ', 540, 1135, { em: 44, align: 'center' }), T('b6_tat') - .15, T('b6_bang') + .1);
  D(K1, txt('f_d', 'F', ONS.disable, 235, 500, { em: 56, align: 'left' }), T('b6_bang') - .1, T('b6_dis') + .85);
  const f_s = 'sau del:', f_sx = 235 + tw(f_s, 56) + 24;
  D(K1, txt('f_a', 'F', f_s, 235, 620, { em: 56, align: 'left' }), T('b6_sau'), T('b6_sau') + .65);
  D(O, txt('f_a2', 'F', ONS.after_del, f_sx, 620, { em: 56, align: 'left', color: OR }), T('b6_hai') + .1, T('b6_hai') + 1.0);
  const f_cl = ONS.collect, f_ax = 235 + tw(f_cl, 56) + 24;
  D(K1, txt('f_c', 'F', f_cl, 235, 740, { em: 56, align: 'left' }), T('b6_goi') - .05, T('b6_col') + .0);
  D(B1, txt('f_c2', 'F', '→ ' + ONS.collect_ret, f_ax, 740, { em: 56, align: 'left', color: BL }), T('b6_col') + .02, T('b6_col') + .4);
  D(B2, txt('f_v', 'F', 'Python ' + ONS.py, 235, 810, { em: 44, align: 'left', color: BL }), T('b6_col') + .02, T('b6_col') + .5);
  const f_z = 'sau collect:', f_zx = 235 + tw(f_z, 56) + 24;
  D(K2, txt('f_z', 'F', f_z, 235, 930, { em: 56, align: 'left' }), T('b6_col') + .02, T('b6_col') + .5);
  D(O, txt('f_z2', 'F', ONS.after_collect, f_zx, 930, { em: 56, align: 'left', color: OR }), T('b6_col') + .45, T('b6_col') + .8);

  // ═════════ G · nhịp 7: list vẫn giữ tham chiếu → gc.collect() không thu
  D(K1, txt('g_c1', 'G', ONS.keep[0], 540, 760, { em: 52, align: 'center' }), T('b7_gc') + .85, T('b7_gc') + 1.45);
  D(K2, [rr('G', 410, 300, 260, 90, 22, { w: 8 }), txt('g_k', 'G', 'keep', 540, 365, { em: 56, align: 'center' })], T('b7_neu') - .05, T('b7_list') + .75);
  D(B1, ar('G', 540, 402, 540, 490, { w: 8, head: 28 }), T('b7_list') + .8, T('b7_doi') - .15);
  D(K2, [blk('G', 540, 555, 200, 110), txt('g_z', 'G', 'z', 540, 580, { em: 70, align: 'center' })], T('b7_doi') - .15, T('b7_doi') + .6);
  D(K1, txt('g_c2', 'G', ONS.keep[1], 540, 850, { em: 52, align: 'center' }), T('b7_nen') - .65, T('b7_nen') - .05);
  const g_s = 'còn sống:', g_x0 = v => 540 - (tw(g_s, 52) + 24 + tw(v, 52)) / 2, g_sx = v => g_x0(v) + tw(g_s, 52) + 24;
  D(K1, txt('g_a', 'G', g_s, g_x0(ONS.keep_alive), 940, { em: 52, align: 'left' }), T('b7_nen') - .05, T('b7_nen') + .5);
  D(O, txt('g_a2', 'G', ONS.keep_alive, g_sx(ONS.keep_alive), 940, { em: 52, align: 'left', color: OR }), T('b7_nen') + .5, T('b7_nen') + .85);
  D(K1, txt('g_c3', 'G', ONS.keep[2], 540, 1040, { em: 52, align: 'center' }), T('b7_col') + .2, T('b7_col') + .65);
  eraseAt('G', [[340, 452], [740, 452], [340, 540], [740, 540], [340, 625], [740, 625]], 62.8, .5, { width: 90 });
  D(K2, txt('g_b', 'G', g_s, g_x0(ONS.keep_gone), 1130, { em: 52, align: 'left' }), T('b7_col') + .65, T('b7_col') + .95);
  D(O, txt('g_b2', 'G', ONS.keep_gone, g_sx(ONS.keep_gone), 1130, { em: 52, align: 'left', color: OR }), T('b7_col') + .95, T('b7_col') + 1.25);

  // ═════════ H · nhịp 8: tắt được bộ thu chu trình — công tắc gc, núm nam châm trượt sang tắt
  D(K1, [txt('h_t1', 'H', 'TẮT ĐƯỢC BỘ THU', 540, 340, { em: 70, align: 'center' }), txt('h_t2', 'H', 'CHU TRÌNH', 540, 430, { em: 70, align: 'center' })], T('b8_cho') + .2, T('b8_tat') + 1.3);
  D(K2, [rr('H', 330, 620, 420, 150, 75, { w: 9 }), txt('h_g', 'H', 'gc tự động', 540, 580, { em: 72, align: 'center' })], T('b8_cho') + .2, T('b8_tat') + .75);
  D(K1, txt('h_d', 'H', ONS.disable, 540, 895, { em: 64, align: 'center' }), T('b8_tat') + 1.4, T('b8_neu') + .15);
  D(O, txt('h_w1', 'H', 'chỉ khi chắc', 540, 1025, { em: 54, align: 'center', color: OR }), T('b8_neu') + .2, T('b8_chac') + .55);
  D(O, txt('h_w2', 'H', 'không có chu trình', 540, 1100, { em: 54, align: 'center', color: OR }), T('b8_chac') + .6, T('b8_khong') + 1.0);

  // ═════════ I · nhịp 9: tóm lại
  D(K1, txt('i_a', 'I', 'GC thu cái', 540, 330, { em: 60, align: 'center' }), T('b9_gc') + .05, T('b9_khong') - .1);
  D(O, [txt('i_b', 'I', 'KHÔNG CÒN', 540, 435, { em: 84, align: 'center', color: OR }), txt('i_c', 'I', 'TRUY CẬP ĐƯỢC', 540, 540, { em: 84, align: 'center', color: OR })], T('b9_khong') - .05, T('b9_duoc') + .25);
  D(K2, [rr('I', 455, 615, 170, 70, 22, { w: 8 }), txt('i_k', 'I', 'keep', 540, 668, { em: 46, align: 'center' })], T('b9_duoc') - .2, T('b9_con') - .2);
  D(B1, ar('I', 540, 695, 540, 745, { w: 8, head: 26 }), T('b9_duoc') + .3, T('b9_con') - .05);
  D(K1, [blk('I', 540, 805, 170, 110), blk('I', 290, 805, 170, 110), blk('I', 790, 805, 170, 110)], T('b9_duoc') + .2, T('b9_con') + .15);
  eraseAt('I', [[160, 760], [380, 760], [160, 850], [380, 850]], T('b9_con') - .1, .7, { width: 120 });   // hai khối cô lập hai bên, đối xứng quanh x=540
  eraseAt('I', [[700, 760], [920, 760], [700, 850], [920, 850]], T('b9_con') - .1, .7, { width: 120 });
  D(K1, txt('i_d', 'I', 'còn giữ tham chiếu', 540, 1015, { em: 56, align: 'center' }), T('b9_con') + .65, T('b9_thi') + .35);
  D(O, txt('i_e', 'I', '→ còn sống', 540, 1095, { em: 56, align: 'center', color: OR }), T('b9_thi') + .35, T('beat9_end') + .1);
  D(K1, txt('tts', 'I', 'Giọng đọc tạo bằng TTS (AI)', 540, 1235, { em: 44, align: 'center' }), T('beat10') + .15, T('beat10') + 2.4);

  // ───────── nam châm: hai nhãn tên (x, y) ở A, núm công tắc ở H
  class Card {
    constructor(o) { this.label = o.label ?? null; this.keys = o.keys; this.em = o.em ?? 46; this.round = !!o.round; this.hero = !!o.hero; }
    at(t) {
      const k = this.keys; if (t < k[0][0]) return null; if (this.until != null && t > this.until) return null;
      let i = 0; while (i < k.length - 1 && t >= k[i + 1][0]) i++;
      if (i === k.length - 1) return { x: k[i][1], y: k[i][2], w: k[i][3], h: k[i][4], lift: k[i][5] };
      const a = k[i], b = k[i + 1], u = sstep(clamp((t - a[0]) / (b[0] - a[0])));
      return { x: lerp(a[1], b[1], u), y: lerp(a[2], b[2], u), w: lerp(a[3], b[3], u), h: lerp(a[4], b[4], u), lift: lerp(a[5], b[5], u) };
    }
    draw(ctx, t, c) {
      const s = this.at(t); if (!s) return;
      const [sx, sy] = W.toScreen(c, s.x, s.y), z = c.z, w = s.w, h = s.h, lift = s.lift;
      const path = (g, x, y, ww, hh) => { g.beginPath(); if (this.round) g.ellipse(x + ww / 2, y + hh / 2, ww / 2, hh / 2, 0, 0, TAU); else g.roundRect(x, y, ww, hh, Math.min(14, hh / 3)); };
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.save(); ctx.filter = `blur(${(5 + lift * 12) * z}px)`; ctx.fillStyle = `rgba(40,40,50,${.3 - lift * .1})`;
      path(ctx, sx - w * z / 2 + (5 + lift * 16) * z, sy - h * z / 2 + (8 + lift * 24) * z, w * z, h * z); ctx.fill(); ctx.restore();
      ctx.save(); ctx.translate(sx, sy - lift * 16 * z); ctx.scale(z, z);
      const g = ctx.createLinearGradient(0, -h / 2, 0, h / 2);
      if (this.hero) { g.addColorStop(0, '#f6a98c'); g.addColorStop(.5, INK.orange); g.addColorStop(1, '#a4492f'); } else { g.addColorStop(0, '#fcf9f0'); g.addColorStop(1, '#e4dcc8'); }
      ctx.fillStyle = g; ctx.strokeStyle = 'rgba(70,58,36,.5)'; ctx.lineWidth = 2.5;
      path(ctx, -w / 2, -h / 2, w, h); ctx.fill(); ctx.stroke();
      if (!this.hero) { ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.beginPath(); ctx.roundRect(-w / 2 + 6, -h / 2 + 4, w - 12, h * .32, Math.min(10, h / 4)); ctx.fill(); }
      else { ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.beginPath(); ctx.ellipse(-w * .15, -h * .22, w * .18, h * .09, -.5, 0, TAU); ctx.fill(); }
      if (this.label) { ctx.fillStyle = '#23262c'; ctx.font = `${this.em}px Itim`; ctx.textBaseline = 'middle'; ctx.textAlign = 'center'; ctx.fillText(this.label, 0, h * .05); }
      ctx.restore();
    }
  }
  const cards = [];
  {
    const a = wp('A', 330, 835), b = wp('A', 750, 835), td = T('b1_del') + .05;
    cards.push(new Card({ label: 'x', em: 50, keys: [[0, a[0], a[1], 100, 64, 0], [td, a[0], a[1], 100, 64, 0], [td + .25, a[0], a[1], 100, 64, 1], [td + .85, a[0] - 560, a[1] - 40, 100, 64, 1]] }));
    cards.push(new Card({ label: 'y', em: 50, keys: [[0, b[0], b[1], 100, 64, 0], [td + .15, b[0], b[1], 100, 64, 0], [td + .4, b[0], b[1], 100, 64, 1], [td + 1.0, b[0] + 560, b[1] - 40, 100, 64, 1]] }));
  }
  {
    const on = wp('H', 670, 695), off = wp('H', 410, 695), t0 = T('b8_tat') + .45;
    cards.push(new Card({ round: true, hero: true, keys: [[t0, on[0], on[1], 110, 110, 1], [t0 + .3, on[0], on[1], 110, 110, 0], [t0 + .65, on[0], on[1], 110, 110, 0], [t0 + .8, on[0], on[1], 110, 110, 1], [t0 + 1.25, off[0], off[1], 110, 110, 1], [t0 + 1.5, off[0], off[1], 110, 110, 0]] }));
  }
  cards[0].until = cards[0].keys[3][0] + .05; cards[1].until = cards[1].keys[3][0] + .05;
  JOBS.sort((x, y) => x.a - y.a || x.n - y.n).forEach(j => j.erase ? tl.erase(...j.erase) : tl.draw(j.pen, j.shapes, j.a, { by: j.b, ...j.o }));
  const mags = [];
  cards.forEach(c => { c.keys.forEach((k, i) => { if (i && k[5] === 0 && c.keys[i - 1][5] > 0) mags.push({ t: k[0], type: 'magnet', big: c.hero ? 1 : 0 }); if (i && k[5] > 0 && c.keys[i - 1][5] === 0) mags.push({ t: c.keys[i - 1][0], type: 'magnetOff' }); }); });
  mags.forEach(m => tl.cue(m.t, m.type, m.big ? { big: 1 } : {}));
  for (const st of tl.strokes) if (st.t1 < 0) { st.t0 = -2; st.t1 = -1.9; }
  tl.ev = tl.ev.filter(e => e.t >= 0);
  tl.end();

  // ───────── máy quay [t, x, y, zoom, rot, ease]
  const C = CELL, OV = [1900, 3150, .27];
  const cam = new W.Camera([
    [0, ...C.A, 1.0],
    [5.9, ...C.A, 1.02, 0, 'l'],
    [7.0, ...C.B, 1.0, 0, 'io'],                       // whip sang B
    [14.1, ...C.B, 1.0, 0, 'l'],
    [14.85, ...C.C, 1.0, 0, 'io'],                     // trượt sang C
    [21.0, ...C.C, 1.0, 0, 'l'],
    [23.0, C.C[0], C.C[1], 1.05, 0, 'io'],             // đẩy nhẹ khi đọc chú thích cuối
    [26.5, C.C[0], C.C[1], 1.05, 0, 'l'],
    [27.4, ...C.D, 1.0, 0, 'io'],                      // xuống D
    [31.3, ...C.D, 1.0, 0, 'l'],
    [32.0, C.D[0], C.D[1] - 90, 1.22, 0, 'io'],        // đẩy vào bộ đếm
    [34.0, C.D[0], C.D[1] - 90, 1.22, 0, 'l'],
    [34.8, ...C.D, 1.0, 0, 'io'],
    [37.7, ...C.D, 1.0, 0, 'l'],
    [38.55, ...C.E, 1.0, 0, 'io'],                     // trượt trái sang E
    [46.85, ...C.E, 1.0, 0, 'l'],
    [47.55, ...C.F, 1.0, 0, 'io'],                     // sang F
    [56.55, ...C.F, 1.0, 0, 'l'],
    [57.25, ...C.G, 1.0, 0, 'io'],                     // whip xuống G
    [63.35, ...C.G, 1.0, 0, 'l'],
    [63.95, ...C.H, 1.0, 0, 'io'],                     // sang H
    [67.3, ...C.H, 1.0, 0, 'l'],
    [67.9, ...OV, 0, 'io'],                            // kéo ra: cả bảng như một bản đồ
    [68.05, ...OV, 0, 'l'],
    [68.75, ...C.I, 1.0, 0, 'io'],                      // thả xuống I
    [DUR, C.I[0], C.I[1], 1.03, 0, 'l'],
  ]);
  {
    const ks = cam.k;
    for (let i = 0; i < ks.length - 1; i++) {
      const a = ks[i], b = ks[i + 1], dist = Math.hypot(a.x - b.x, a.y - b.y) * Math.min(a.z, b.z) + Math.abs(Math.log(a.z / b.z)) * 900;
      if (dist > 450 && b.t - a.t > .3) tl.cue(a.t, 'whoosh', { d: +(b.t - a.t).toFixed(2), v: +clamp(dist / 3500, .25, 1).toFixed(2) });
    }
  }
  tl.cue(72.8, 'cap'); tl.cue(T('beat10') + 2.55, 'capOn');

  // ───────── vật thể
  const board = new W.Board(tl, { ghosts, W: 3800, H: 6300 });
  board.objs.push({ draw: (ctx, t, c) => { for (const k of cards) k.draw(ctx, t, c); } });
  board.objs.push({ draw: (ctx, t, c) => { for (const e of tl.erasers) W.drawEraser(ctx, e, t, c); } });
  if (!Q.has('nopens')) board.objs.push({ draw: (ctx, t, c) => { for (const p of PENS) W.drawMarker(ctx, p, W.penPose(p, t, cam), c, t); } });

  // ───────── phụ đề (nhãn trắng ngà, Pangolin 40 px, ≤ 2 dòng × 30 ký tự, đáy ≤ y 1440)
  const subs = CUES.filter(c => c.burn).map(c => ({ t0: c.t0, t1: c.t1, text: c.text.replace(/ /g, ' ') }));
  board.overlays.push({
    draw: (ctx, t) => {
      const s = subs.find(s => t >= s.t0 && t < s.t1); if (!s) return;
      const a = Math.min(1, (t - s.t0) / .12, (s.t1 - t) / .12);
      const rows = s.text.split('\n'); ctx.font = '40px Pangolin';
      const wd = Math.max(...rows.map(r => ctx.measureText(r).width)) + 64, h = 40 + rows.length * 52, y0 = 1440 - h;
      ctx.globalAlpha = a * .92; ctx.fillStyle = '#fdfcf8'; ctx.shadowColor = 'rgba(30,30,40,.2)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 4;
      ctx.beginPath(); ctx.roundRect(VW / 2 - wd / 2, y0, wd, h, 16); ctx.fill();
      ctx.shadowColor = 'transparent'; ctx.globalAlpha = a;
      ctx.fillStyle = INK.orange; ctx.fillRect(VW / 2 - wd / 2 + 24, y0 + h - 14, 38, 5);
      ctx.fillStyle = '#23262c'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      rows.forEach((r, i) => ctx.fillText(r, VW / 2, y0 + 20 + 26 + i * 52 - 2));
    }
  });
  if (Q.has('nosub')) board.overlays.length = 0;

  const off = new OffscreenCanvas(VW, VH), oc = off.getContext('2d');
  function render(ctx, t) {
    const dt = 1 / 24, a = cam.at(t), b = cam.at(Math.max(0, t - dt));
    const sp = Math.hypot((a.x - b.x) * a.z, (a.y - b.y) * a.z) + Math.abs(Math.log(a.z / b.z)) * 900;
    const N = sp > 14 ? Math.min(12, Math.ceil(sp * .5 / 4)) : 1;
    if (N === 1) { board.render(ctx, t, cam); return; }
    const ov = board.overlays; board.overlays = [];
    for (let i = 0; i < N; i++) { board.render(oc, t - dt * .5 * i / (N - 1), cam); ctx.globalAlpha = 1 / (i + 1); ctx.drawImage(off, 0, 0); }
    ctx.globalAlpha = 1; board.overlays = ov;
    for (const o of ov) { ctx.save(); o.draw(ctx, t); ctx.restore(); }
  }

  const ev = tl.ev.slice();
  for (const e of ev) if (e.x != null) { const c = cam.at(e.t), [px, py] = W.toScreen(c, e.x, e.y); e.pan = +clamp((px - VW / 2) / 900, -.7, .7).toFixed(2); e.z = +c.z.toFixed(2); e.on = px > -100 && px < VW + 100 && py > -100 && py < VH + 100 ? 1 : 0; }
  ev.push({ t: 0, type: 'cues', S1: [53.25, 53.9], S2: [T('beat9_end') + .01, T('beat10') - .01] });
  ev.sort((a, b) => a.t - b.t);

  const bboxOf = (strokes, t) => {
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9, started = false, done = true; const c = cam.at(t);
    for (const s of strokes) {
      if (s.t0 < t) started = true; if (s.t1 > t) done = false;
      for (const [x, y] of [[s.box[0], s.box[1]], [s.box[2], s.box[3]]]) { const [px, py] = W.toScreen(c, x, y); x0 = Math.min(x0, px); x1 = Math.max(x1, px); y0 = Math.min(y0, py); y1 = Math.max(y1, py); }
    }
    return { started, done, box: [x0, y0, x1, y1] };
  };
  const labelsOf = t => {
    const out = []; for (const g of GROUPS) { const b = bboxOf(g.strokes, t); if (b.started) out.push({ id: g.id, text: g.str, box: b.box, done: b.done, kind: 'ink' }); } return out;
  };
  return { dur: DUR, render, ev, subs, cam, tl, GROUPS, labelsOf, cards, CELL };
}
