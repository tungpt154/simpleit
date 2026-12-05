// AI-01 · RAG là gì? — Whiteboard Explainer, dọc 1080×1920, 24 fps. Một tấm bảng 2400×6300 chia 6 ô; máy quay đi giữa các ô.
// Mọi mốc giờ lấy từ timeline.json (K = mốc theo từ trong lời đọc thật, lưới móc kép 100 BPM).
import * as W from './engine/wb.js';
import { clamp, lerp, TAU, mulberry } from '/core/lib.js';

const { INK, VW, VH } = W;
const Q = new URLSearchParams(location.search);
const sstep = u => u * u * (3 - 2 * u);

export async function build(TLJ, ONS) {
  await W.loadFont('itim', 'fonts/itim-strokes.json');
  const K = TLJ.K, DUR = TLJ.dur, CUES = TLJ.cues;
  const T = n => { if (!(n in K)) throw new Error('no anchor ' + n); return K[n]; };

  // ───────── bố cục: 6 ô (tâm ô, cùng cỡ một khung 1080×1920). Bên trong ô viết theo toạ độ màn hình (x 180–900, y 250–1270)
  const CELL = { TL: [600, 1050], TR: [1800, 1050], MR: [1800, 3150], ML: [600, 3150], BL: [600, 5250], BR: [1800, 5250] };
  const P = (c, x, y) => [CELL[c][0] - 540 + x, CELL[c][1] - 960 + y];
  const rr = (c, x, y, w, h, r, o = {}) => { const [a, b] = P(c, x, y); return W.roundRect(a, b, w, h, r, o); };
  const ln = (c, x0, y0, x1, y1, o = {}) => { const [a, b] = P(c, x0, y0), [d, e] = P(c, x1, y1); return W.line(a, b, d, e, o); };
  const ci = (c, x, y, r, o = {}) => { const [a, b] = P(c, x, y); return W.circle(a, b, r, o); };
  const ar = (c, x0, y0, x1, y1, o = {}) => { const [a, b] = P(c, x0, y0), [d, e] = P(c, x1, y1); return W.arrow(a, b, d, e, o); };
  const GROUPS = [];                                                   // mọi nhóm chữ viết tay (để đo bố cục, lập bảng chữ)
  const txt = (id, c, str, x, y, o = {}) => {
    const [a, b] = P(c, x, y), s = W.text(str, a, b, { em: 56, ...o });
    GROUPS.push({ id, str, cell: c, strokes: s }); return s;
  };

  const tl = new W.Timeline();
  const PK = { black: [1300, 1750], black2: [-230, 1700], blue: [1300, 1150], blue2: [-230, 1050], orange: [1300, 1400] };
  const K1 = new W.Pen('black', INK.black, { park: PK.black, len: 280 }), K2 = new W.Pen('black2', INK.black, { park: PK.black2, len: 280 });
  const B1 = new W.Pen('blue', INK.blue, { park: PK.blue, len: 280 }), B2 = new W.Pen('blue2', INK.blue, { park: PK.blue2, len: 280 });
  const O = new W.Pen('orange', INK.orange, { park: PK.orange, len: 280 });
  const PENS = [K1, K2, B1, B2, O];
  const JOBS = [];   // lệnh vẽ xếp theo thời gian rồi mới chạy (mỗi bút phải được lập lịch tuần tự)
  const D = (pen, shapes, a, b, o = {}) => { JOBS.push({ pen, shapes, a, b, o, n: JOBS.length }); };
  const BL = INK.blue, OR = INK.orange;

  // ───────── vết mờ của bài cũ: chỉ hình (không chữ), 5–9 %
  const ghosts = [], gR = mulberry(661);
  for (let i = 0; i < 44; i++) {
    const x = gR() * 2200 + 100, y = gR() * 6000 + 150, k = gR(), o = { w: 12, alpha: .05 + gR() * .05, color: gR() < .25 ? '#8aa0c8' : '#9aa0a8' };
    if (k < .35) ghosts.push(W.circle(x, y, 40 + gR() * 110, o));
    else if (k < .65) ghosts.push(...W.arrow(x, y, x + (gR() - .5) * 500, y + (gR() - .5) * 300, o));
    else if (k < .85) ghosts.push(W.line(x, y, x + 200 + gR() * 400, y + (gR() - .5) * 80, o));
    else ghosts.push(W.curve([[x, y], [x + 80, y - 60], [x + 160, y + 30], [x + 240, y - 40], [x + 320, y + 20]], o));
  }

  // ═════════ TL · câu hỏi, lời đoán, tiêu đề (nhịp 1–2, kết ở nhịp 9)
  const tagStr = 'Ví dụ giả định', tagW = W.textWidth(tagStr, 50) + 76;
  D(K2, rr('TL', 540 - tagW / 2, 292, tagW, 82, 26, { w: 7 }), 0.12, 0.55);
  D(K2, txt('tag1', 'TL', tagStr, 540, 346, { em: 50, align: 'center' }), 0.6, 1.25);
  D(K1, rr('TL', 180, 405, 720, 215, 44, { w: 9 }), 0.15, 0.85);
  D(K1, W.curve([P('TL', 255, 620), P('TL', 262, 672), P('TL', 330, 620)], { w: 9 }), 0.9, 1.15);
  D(K1, txt('q1', 'TL', 'Công ty cho nghỉ phép', 540, 502, { em: 60, align: 'center' }), T('b1_cong') - 0.05, T('b1_may') - 0.02);
  D(K1, txt('q2', 'TL', 'mấy ngày?', 540, 585, { em: 60, align: 'center' }), T('b1_may'), T('b1_may') + 0.8);
  // con bot (chatbot) vẽ khi nói "chatbot" (0.92–1.36)
  D(K2, [rr('TL', 440, 700, 200, 120, 30, { w: 8 }), ln('TL', 540, 700, 540, 668, { w: 7 }), ci('TL', 540, 655, 10, { w: 6 }),
    ci('TL', 500, 748, 11, { w: 6 }), ci('TL', 580, 748, 11, { w: 6 }), ln('TL', 507, 790, 573, 790, { w: 7 }), rr('TL', 415, 832, 250, 56, 22, { w: 8 })], 1.35, 3.2);
  // lời đoán: mây "?" (xanh) — sẽ bị tẩy ở nhịp 2
  const cloud = (cx, cy, rx, ry) => { const p = []; for (let i = 0; i <= 70; i++) { const a = -2.4 + i / 70 * (TAU + .25), r = 1 + .1 * Math.sin(a * 7); p.push(...P('TL', cx + Math.cos(a) * rx * r, cy + Math.sin(a) * ry * r)); } return new W.Stroke(p, { w: 8, wav: 260 }); };
  D(B1, [ci('TL', 672, 850, 7, { w: 6 }), ci('TL', 693, 818, 10, { w: 6 })], T('b1_noibo') + .3, T('b1_noibo') + .75);
  D(B1, cloud(790, 770, 105, 78), T('b1_doan') - 0.55, T('b1_doan') + .05);
  D(B1, txt('qm', 'TL', '?', 790, 815, { em: 110, align: 'center', color: BL }), T('b1_doan') + .05, T('b1_doan') + .5);
  const [ex0, ey0] = P('TL', 745, 690);
  JOBS.push({ erase: [W.zigzag(ex0, ey0, 90, 150, 4), 6.65, 1.0, { width: 200, strength: .92 }], a: 6.65, n: JOBS.length });
  D(K1, txt('t1', 'TL', 'RAG:', 540, 1030, { em: 130, align: 'center' }), T('b2_rag') + .05, T('b2_tra') - .05);
  D(K1, txt('t2', 'TL', 'tra tài liệu trước', 540, 1115, { em: 60, align: 'center' }), T('b2_tra'), T('b2_roi') - .02);
  D(K1, txt('t3', 'TL', 'rồi mới trả lời', 540, 1190, { em: 60, align: 'center' }), T('b2_roi'), T('beat2_end') - .1);

  // ═════════ toàn cảnh: "1" "2" "3" khổng lồ + đường đi (nhịp 3 đầu)
  const num = (id, c, s) => txt(id, c, s, 180, 410, { em: 230, align: 'left', color: BL, w: 20 });
  const A0 = W.arrow(...P('TL', 905, 905), ...P('TR', 160, 330), { w: 9, curve: [...P('TL', 1020, 760)], head: 36 });
  const A1 = W.arrow(1800, 1330, 1800, 2390, { w: 9, head: 38 });
  const A2 = W.arrow(...P('MR', 170, 830), ...P('ML', 770, 560), { w: 9, curve: [...P('MR', -250, 700)], head: 36 });
  if (Q.has('noroute')) [...A0, ...A1, ...A2].forEach(s => { s.hide = () => true; });   // chỉ để đo tâm nội dung (ẩn đường nối giữa các ô)
  D(B1, A0, 9.8, 10.25);
  D(B1, num('n1', 'TR', '1.'), 10.3, 10.85);
  D(B2, num('n2', 'MR', '2.'), 10.9, 11.3);
  D(B1, num('n3', 'ML', '3.'), 10.95, 11.3);
  D(B2, A1, 11.32, 11.62); D(B1, A2, 11.35, 11.62);

  // ═════════ TR · Bước 1 — kho tài liệu (nhịp 3, 5, 6)
  D(K1, [txt('h1a', 'TR', 'Truy xuất', 350, 335, { em: 56 }), txt('h1b', 'TR', 'đoạn liên quan', 350, 402, { em: 56 })], T('b3_truy') - .05, T('b3_toi') + .05);
  const ROW = i => 480 + i * 140;                                              // đỉnh hàng thẻ (cao 118)
  D(K1, [ln('TR', 540, 1033, 540, 1078, { w: 8 }), rr('TR', 400, 1090, 320, 120, 24, { w: 8 })], T('b3_vi') + .05, T('b3_vi') + .6);
  D(O, txt('x1', 'TR', '✗', 815, 1190, { em: 110, align: 'center', color: OR }), T('b3_vi') + .8, T('b3_vi') + 1.3);
  D(K1, txt('dr', 'TR', 'prompt', 560, 1165, { em: 50, align: 'center' }), T('b3_prom') - .1, T('b3_prom') + .45);
  // b5: tẩy ngăn kéo, ghi chú, điểm
  const [er0x, er0y] = P('TR', 470, 1100);
  JOBS.push({ erase: [W.zigzag(er0x - 70, er0y + 10, 470, 100, 4), 22.9, 0.85, { width: 210, strength: .96 }], a: 22.9, n: JOBS.length });
  D(K1, [txt('nt1', 'TR', 'Mô phỏng đơn giản,', 540, 1212, { em: 44, align: 'center' }), txt('nt2', 'TR', 'không phải hệ RAG thật', 540, 1258, { em: 44, align: 'center' })], 24.0, T('b5_doan') + .3);
  ONS.docs.forEach((d, i) => D(B1, txt('s' + i, 'TR', `${d.score} |`, 215, ROW(i) + 85, { em: 84, align: 'left', color: BL }), 24.3 + i * .32, 24.55 + i * .32));
  D(O, [ci('TR', 237, ROW(0) + 59, 48, { w: 9, a0: -1.9, lap: .5 }), ci('TR', 237, ROW(0) + 59, 55, { w: 9, a0: -1.5, lap: .4 })], T('b5_6') - .05, T('b5_6') + .65);

  // ═════════ MR · Bước 2 — prompt (nhịp 4, 5)
  D(K1, [txt('h2a', 'MR', 'Ghép vào', 350, 335, { em: 56 }), txt('h2b', 'MR', 'prompt', 350, 402, { em: 56 })], T('b4_ghep') - .15, T('b4_prompt') + .4);
  D(K2, rr('MR', 180, 440, 720, 780, 40, { w: 9 }), T('b4_ghep') + .2, T('b4_prompt') + .3);
  const PL = ONS.prompt, LN0 = 540, LSTEP = 78, PT0 = 28.1;
  PL.forEach((s, i) => {
    const col = i >= 4 && i <= 6 ? OR : i >= 7 ? BL : undefined, pen = i >= 4 && i <= 6 ? O : i >= 7 ? B1 : K1;
    D(pen, txt('p' + i, 'MR', s, 215, LN0 + i * LSTEP, { em: 46, align: 'left', color: col }), PT0 + i * .3, PT0 + i * .3 + .29);
  });

  // ═════════ ML — Bước 3 — mô hình trả lời (nhịp 4, 6)
  D(K1, [txt('h3a', 'ML', 'Mô hình', 350, 335, { em: 56 }), txt('h3b', 'ML', 'trả lời', 350, 402, { em: 56 })], T('b4_mohinh') - .05, T('b4_dua') + .2);
  D(K2, [rr('ML', 330, 470, 420, 170, 36, { w: 9 }), txt('mh', 'ML', 'mô hình', 540, 575, { em: 62, align: 'center' })], T('b4_mohinh') + .1, T('b4_dua') + .35);
  D(B2, ar('ML', 540, 655, 540, 745, { w: 8, head: 30 }), T('b4_dua') + .35, T('b4_dua') + .6);
  D(K2, rr('ML', 540 - tagW / 2, 765, tagW, 82, 26, { w: 7 }), 31.0, 31.3);
  D(K2, txt('tag2', 'ML', tagStr, 540, 819, { em: 50, align: 'center' }), 31.3, 31.9);
  D(K1, rr('ML', 180, 890, 720, 270, 44, { w: 9 }), 31.15, 31.55);
  D(O, [txt('a1', 'ML', '12 ngày phép', 540, 1008, { em: 78, align: 'center', color: OR }), txt('a2', 'ML', 'mỗi năm', 540, 1108, { em: 78, align: 'center', color: OR })], 31.55, T('b6_nam') + .5);

  // ═════════ BL — nguồn thuật ngữ (nhịp 7)
  D(K1, [rr('BL', 180, 300, 720, 200, 18, { w: 8 }), txt('lw1', 'BL', 'Lewis et al.,', 540, 395, { em: 64, align: 'center' }), txt('lw2', 'BL', 'NeurIPS 2020', 540, 475, { em: 64, align: 'center' })], T('b7_thuat') + .7, T('b7_nam') + .8);
  D(K2, [rr('BL', 240, 590, 600, 130, 30, { w: 8 }), txt('bx1', 'BL', 'đã học sẵn', 540, 680, { em: 62, align: 'center' })], T('b7_bonho') - .05, T('b7_voi') - .02);
  D(B1, txt('pl', 'BL', '+', 540, 810, { em: 110, align: 'center', color: BL }), T('b7_voi') - .01, T('b7_voi') + .32);
  D(O, [rr('BL', 240, 840, 600, 130, 30, { w: 8 }), txt('bx2', 'BL', 'tra cứu ngoài', 540, 930, { em: 62, align: 'center', color: OR })], T('b7_ngoai') - .05, T('b7_ngaynay') - .1);
  D(B1, ar('BL', 540, 985, 540, 1065, { w: 8, head: 30 }), T('b7_ngaynay') + .1, T('b7_ngaynay') + .55);
  D(K1, [rr('BL', 330, 1075, 420, 120, 26, { w: 8 }), txt('pr7', 'BL', 'prompt', 470, 1150, { em: 54, align: 'center' })], T('b7_ngaynay') + .6, T('b7_dua') - .1);

  // ═════════ BR — giới hạn (nhịp 8)
  D(K1, txt('g1', 'BR', 'Giảm bịa,', 540, 350, { em: 84, align: 'center' }), T('b8_giam') - .05, T('b8_khong') - .02);
  D(O, txt('g2', 'BR', 'không triệt tiêu', 540, 450, { em: 84, align: 'center', color: OR }), T('b8_khong'), T('b8_khong') + .95);
  D(K1, [rr('BR', 330, 690, 420, 120, 26, { w: 8 }), txt('pr8', 'BR', 'prompt', 470, 765, { em: 54, align: 'center' })], T('b8_nc') + .4, T('b8_nc') + 1.5);
  const wave = (y, x0, x1) => { const p = []; for (let x = x0; x <= x1; x += 14) p.push(...P('BR', x, y + Math.sin((x - x0) / 26) * 9 + Math.sin((x - x0) / 9) * 3)); return new W.Stroke(p, { w: 7, jitter: .4 }); };
  D(B1, ar('BR', 540, 822, 540, 892, { w: 8, head: 28 }), T('b8_yeu') - .25, T('b8_yeu') + .1);
  D(K1, rr('BR', 190, 905, 700, 170, 40, { w: 9 }), T('b8_yeu') + .1, T('b8_tl') - .05);
  D(K1, [wave(955, 275, 640), wave(995, 275, 690), wave(1035, 275, 600)], T('b8_tl') - .05, T('b8_hoac') - .1);
  D(O, txt('x2', 'BR', '✗', 820, 1040, { em: 120, align: 'center', color: OR }), T('b8_hoac') + .05, T('b8_hoac') + .6);
  D(K1, txt('w1', 'BR', 'Truy xuất sai →', 540, 1160, { em: 62, align: 'center' }), T('b8_theo') + .05, T('b8_sai') - .05);
  D(O, txt('w2', 'BR', 'dễ trả lời sai', 540, 1240, { em: 62, align: 'center', color: OR }), T('b8_sai') - .02, T('b8_kho') + .55);

  // ═════════ kết: khoanh RAG, nhãn TTS
  const [rcx, rcy] = P('TL', 540, 986);
  // vòng khoanh dạng siêu elip (n=3): ôm chữ `RAG:` có khe ≥ 14 px ở cả bốn góc, cách dòng dưới ≥ 14 px, không chạm chân R / chấm hai chấm
  const sg = v => Math.sign(v) * Math.abs(v) ** (2 / 3);
  const ell = (rx, ry, a0) => new W.Stroke((() => { const p = []; for (let i = 0; i <= 56; i++) { const a = a0 + i / 56 * (TAU + .3); p.push(rcx + sg(Math.cos(a)) * rx, rcy + sg(Math.sin(a)) * ry); } return p; })(), { w: 9, wav: 280 });
  D(O, [ell(262, 66, -2.0), ell(268, 62, -1.7)], 70.45, 71.45);
  D(K1, txt('tts', 'TL', 'Giọng đọc tạo bằng TTS (AI)', 540, 1255, { em: 44, align: 'center' }), T('beat10') + .15, T('beat10') + 2.4);

  // ═════════ kết: tẩy từng vùng của bảng (nhìn từ xa), chỉ chừa cụm tiêu đề (nhịp 9)
  const sweep = (x0, x1, ys, rev = false) => { const p = []; ys.forEach((y, i) => p.push(...((i % 2 === 1) !== rev ? [[x1, y], [x0, y]] : [[x0, y], [x1, y]]))); return p; };
  const WIPE = { C: 65.65, Cdur: .6, B: 66.4, A: 67.15, Adur: 2.1 };
  const ROWS_A = [1850, 2650, 3450, 4250, 5050, 5850];
  // TL: thẻ nhãn, bong bóng, con bot (hàng cuối cách chữ RAG: ≥ 14 px), rồi gốc mũi tên nối ô (cách chữ ≥ 70 px)
  JOBS.push({ erase: [[...sweep(0, 1250, [420, 600, 780, 855], true), [1060, 1010], [1250, 1010]], WIPE.C, WIPE.Cdur, { width: 260, strength: 1 }], a: WIPE.C, n: JOBS.length });
  JOBS.push({ erase: [sweep(1100, 2500, [480, 760, 1040, 1320]), WIPE.B, 0.65, { width: 300, strength: 1 }], a: WIPE.B, n: JOBS.length });   // TR: kệ thẻ, điểm, ghi chú
  JOBS.push({ erase: [sweep(-100, 2500, ROWS_A), WIPE.A, WIPE.Adur, { width: 800, strength: 1 }], a: WIPE.A, n: JOBS.length });               // các ô còn lại
  const rowT = i => WIPE.A + WIPE.Adur * (i + .5) / ROWS_A.length;

  // ───────── thẻ tài liệu bằng nam châm (vật thể): khoá [t, x, y, w, h, nâng]
  const wp = (c, x, y) => P(c, x, y);
  class Card {
    constructor(o) { this.label = o.label ?? null; this.hero = !!o.hero; this.plus = !!o.plus; this.keys = o.keys; this.em = o.em ?? 46; this.id = o.id; }
    at(t) {
      const r = this.at0(t); if (!r || this.until == null) return r;
      if (t > this.until) return null;
      if (t > this.until - .3) r.lift = Math.max(r.lift, (t - this.until + .3) / .3);      // nam châm bị tẩy gạt khỏi bảng
      return r;
    }
    at0(t) {
      const k = this.keys; if (t < k[0][0]) return null;
      let i = 0; while (i < k.length - 1 && t >= k[i + 1][0]) i++;
      if (i === k.length - 1) return { x: k[i][1], y: k[i][2], w: k[i][3], h: k[i][4], lift: k[i][5] };
      const a = k[i], b = k[i + 1], u = sstep(clamp((t - a[0]) / (b[0] - a[0])));
      return { x: lerp(a[1], b[1], u), y: lerp(a[2], b[2], u), w: lerp(a[3], b[3], u), h: lerp(a[4], b[4], u), lift: lerp(a[5], b[5], u) };
    }
    draw(ctx, t, c) {
      const s = this.at(t); if (!s) return;
      const [sx, sy] = W.toScreen(c, s.x, s.y), z = c.z, w = s.w, h = s.h, lift = s.lift;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.save(); ctx.filter = `blur(${(5 + lift * 12) * z}px)`; ctx.fillStyle = `rgba(40,40,50,${.3 - lift * .1})`;
      ctx.beginPath(); ctx.roundRect(sx - w * z / 2 + (5 + lift * 16) * z, sy - h * z / 2 + (8 + lift * 24) * z, w * z, h * z, 14 * z); ctx.fill(); ctx.restore();
      ctx.save(); ctx.translate(sx, sy - lift * 16 * z); ctx.scale(z, z);
      const g = ctx.createLinearGradient(0, -h / 2, 0, h / 2); g.addColorStop(0, '#fcf9f0'); g.addColorStop(1, '#e4dcc8');
      ctx.fillStyle = g; ctx.strokeStyle = 'rgba(70,58,36,.5)'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, Math.min(14, h / 3)); ctx.fill(); ctx.stroke();
      ctx.save(); ctx.clip(); ctx.fillStyle = this.hero ? INK.orange : '#59616f'; ctx.fillRect(-w / 2, -h / 2, Math.min(18, w * .12), h); ctx.restore();
      ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.beginPath(); ctx.roundRect(-w / 2 + 6, -h / 2 + 4, w - 12, h * .32, Math.min(10, h / 4)); ctx.fill();
      if (this.label && w > 260) {
        ctx.fillStyle = '#23262c'; ctx.font = `${this.em}px Itim`; ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; ctx.fillText(this.label, -w / 2 + 44, h * .05);
      } else if (this.plus) {
        ctx.strokeStyle = '#23262c'; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-26, 0); ctx.lineTo(26, 0); ctx.moveTo(0, -26); ctx.lineTo(0, 26); ctx.stroke();
      } else if (w <= 260) {
        ctx.strokeStyle = 'rgba(35,38,44,.55)'; ctx.lineWidth = 4; ctx.lineCap = 'round';
        for (let i = -1; i <= 1; i++) { ctx.beginPath(); ctx.moveTo(-w * .26, i * h * .2); ctx.lineTo(w * .3, i * h * .2); ctx.stroke(); }
      }
      ctx.restore();
    }
  }
  const dropKeys = (t, x, y, w, h) => [[t, x, y, w, h, 1], [t + .3, x, y, w, h, 0]];
  const TRc = i => wp('TR', 620, ROW(i) + 59);
  const dock = wp('MR', 790, 470);
  const mk = (i, t) => { const [x, y] = TRc(i); return dropKeys(t, x, y, 540, 118); };
  const cards = [];
  {
    const [x0, y0] = TRc(0), tp = 26.55;
    const out = wp('TR', 1010, ROW(0) + 59), top = wp('MR', 1010, 330);
    cards.push(new Card({ label: ONS.docs[0].name, hero: true, keys: [...mk(0, T('b3_toi') + .15), [tp, x0, y0, 540, 118, 0], [tp + .3, x0, y0, 540, 118, 1], [tp + .8, out[0], out[1], 430, 100, 1],
      [tp + 1.5, top[0], top[1], 220, 70, 1], [tp + 1.95, dock[0], dock[1], 120, 50, 0]] }));
  }
  [1, 2, 3].forEach(i => cards.push(new Card({ label: ONS.docs[i].name, keys: mk(i, T('b3_toi') + .15 + i * .25) })));
  { const [x, y] = TRc(4); cards.push(new Card({ plus: true, keys: dropKeys(T('b6_kho'), x, y, 540, 118) })); }
  {  // BR: hai thẻ nhỏ; VPN bị mang nhầm vào prompt
    const a = wp('BR', 360, 562), b = wp('BR', 720, 562), dk = wp('BR', 690, 730), t8 = 49.88, tv = T('b8_6') - .2;
    cards.push(new Card({ label: ONS.docs[0].name, hero: true, em: 46, keys: dropKeys(t8, a[0], a[1], 340, 84) }));
    cards.push(new Card({ label: ONS.docs[1].name, em: 46, keys: [...dropKeys(t8 + .32, b[0], b[1], 340, 84), [tv, b[0], b[1], 340, 84, 0], [tv + .3, b[0], b[1], 340, 84, 1], [tv + .8, (b[0] + dk[0]) / 2 + 40, (b[1] + dk[1]) / 2, 220, 70, 1], [tv + 1.25, dk[0], dk[1], 100, 44, 0]] }));
  }
  {  // BL: một "chip" đoạn tìm được trượt vào prompt
    const a = wp('BL', 540, 905), dk = wp('BL', 690, 1135), ts = T('b7_dua');
    cards.push(new Card({ hero: true, keys: [[T('b7_ngoai') + 1.2, a[0] + 250, a[1], 90, 44, 1], [T('b7_ngoai') + 1.5, a[0] + 250, a[1], 90, 44, 0], [ts, a[0] + 250, a[1], 90, 44, 0], [ts + .3, a[0] + 250, a[1], 90, 44, 1], [ts + .95, dk[0], dk[1], 90, 44, 0]] }));
  }
  [1, 2, 3, 4].forEach(i => { cards[i].until = WIPE.B + .45; });     // thẻ ở kệ TR
  cards[0].until = rowT(1) - .1; cards[7].until = rowT(4) - .25; cards[5].until = cards[6].until = rowT(4) + .1;
  JOBS.sort((x, y) => x.a - y.a || x.n - y.n).forEach(j => j.erase ? tl.erase(...j.erase) : tl.draw(j.pen, j.shapes, j.a, { by: j.b, ...j.o }));
  const mags = [];   // sự kiện âm thanh nam châm
  cards.forEach(c => { c.keys.forEach((k, i) => { if (i && k[5] === 0 && c.keys[i - 1][5] > 0) mags.push({ t: k[0], type: 'magnet', big: (c.hero ? 1 : 0) }); if (i && k[5] > 0 && c.keys[i - 1][5] === 0) mags.push({ t: c.keys[i - 1][0] + .0, type: 'magnetOff' }); }); });
  mags.forEach(m => tl.cue(m.t, m.type, m.big ? { big: 1 } : {}));
  tl.end();

  // ───────── máy quay [t, x, y, zoom, rot, ease]
  const TLc = CELL.TL, TRc_ = CELL.TR, MRc = CELL.MR, MLc = CELL.ML, BLc = CELL.BL, BRc = CELL.BR;
  const OV = [1200, 3150, .31], OVU = [1200, 4989, .185];
  const cam = new W.Camera([
    [0, 599, TLc[1], 1.0],
    [T('b1_doan') - .3, 599, TLc[1], 1.0, 0, 'l'],
    [T('b1_doan') + .7, 599, TLc[1], 1.05, 0, 'io'],
    [6.6, 599, TLc[1], 1.05, 0, 'l'],
    [7.4, 599, TLc[1], 1.0, 0, 'io'],
    [9.7, 599, TLc[1], 1.0, 0, 'l'],
    [11.2, ...OV, 0, 'io'],                           // kéo ra toàn cảnh: lộ trình 1 → 2 → 3
    [11.62, ...OV, 0, 'l'],
    [12.4, 1804, TRc_[1], 1.0, 0, 'io'],                    // thả xuống ô 1
    [16.35, 1804, TRc_[1], 1.0, 0, 'l'],
    [17.15, 1798, MRc[1], 1.0, 0, 'io'],                    // đi theo mũi tên xuống ô 2
    [20.15, 1798, MRc[1], 1.0, 0, 'l'],
    [20.95, ...MLc, 1.0, 0, 'io'],                    // bám mũi tên sang ô 3
    [22.3, ...MLc, 1.0, 0, 'l'],
    [23.1, 1803.5, TRc_[1], 1.0, 0, 'io'],                    // quay về kho (gọi lại)
    [25.2, 1803.5, TRc_[1], 1.0, 0, 'l'],
    [27.2, 1803.5, TRc_[1], 1.0, 0, 'l'],
    [28.4, 1798, MRc[1], 1.0, 0, 'io'],                     // bám thẻ trượt xuống prompt
    [30.65, 1798, MRc[1], 1.0, 0, 'l'],
    [31.3, 601, MLc[1], 1.0, 0, 'io'],                     // whip sang câu trả lời
    [33.0, 601, MLc[1], 1.0, 0, 'l'],
    [33.75, 1795.5, TRc_[1], 1.0, 0, 'io'],                   // quay lại kho: thêm thẻ mới
    [35.1, 1795.5, TRc_[1], 1.0, 0, 'l'],
    [36.0, 1200, 2100, .42, 0, 'io'],                 // chia đôi: kho đã đổi, mô hình đứng yên
    [36.9, 1200, 2100, .42, 0, 'l'],
    [38.1, 598, BLc[1], 1.0, 0, 'io'],                     // sang nguồn thuật ngữ
    [T('b7_bai'), 598, BLc[1], 1.0, 0, 'l'],
    [48.4, 598, BLc[1], 1.0, 0, 'l'],
    [49.9, ...BRc, 1.0, 0, 'io'],                     // lướt chậm qua khoảng lặng
    [T('b8_hoac') - 1.5, ...BRc, 1.0, 0, 'l'],
    [64.45, ...BRc, 1.0, 0, 'l'],
    [65.55, ...OVU, 0, 'io'],                         // kéo ra: cả bảng nằm phía trên thẻ phụ đề (không chạm)
    [69.35, ...OVU, 0, 'l'],                          // tẩy xoá từng vùng, chỉ chừa tiêu đề
    [70.35, ...TLc, 1.0, 0, 'io'],                    // lao về tiêu đề: chỉ còn một cụm chữ
    [DUR, ...TLc, 1.0, 0, 'l'],
  ]);
  {  // âm thanh: mỗi chuyển máy quay lớn là một tiếng vút
    const ks = cam.k;
    for (let i = 0; i < ks.length - 1; i++) {
      const a = ks[i], b = ks[i + 1], dist = Math.hypot(a.x - b.x, a.y - b.y) * Math.min(a.z, b.z) + Math.abs(Math.log(a.z / b.z)) * 900;
      if (dist > 450 && b.t - a.t > .3) tl.cue(a.t, 'whoosh', { d: +(b.t - a.t).toFixed(2), v: +clamp(dist / 3500, .25, 1).toFixed(2) });
    }
  }
  tl.cue(72.8, 'cap'); tl.cue(T('beat10') + 2.55, 'capOn');

  // ───────── vật thể
  const board = new W.Board(tl, { ghosts });
  board.objs.push({ draw: (ctx, t, c) => { for (const k of cards) k.draw(ctx, t, c); } });
  board.objs.push({ draw: (ctx, t, c) => { for (const e of tl.erasers) W.drawEraser(ctx, e, t, c); } });
  if (!Q.has('nopens')) board.objs.push({ draw: (ctx, t, c) => { for (const p of PENS) W.drawMarker(ctx, p, W.penPose(p, t, cam), c, t); } });

  // ───────── phụ đề (nhãn trắng ngà, Pangolin 40 px, ≤ 2 dòng × 30 ký tự, đáy ≤ y 1440)
  const subs = CUES.filter(c => c.burn).map(c => ({ t0: c.t0, t1: c.t1, text: c.text.replace(/ /g, ' ') }));
  board.overlays.push({
    draw: (ctx, t) => {
      const s = subs.find(s => t >= s.t0 && t < s.t1); if (!s) return;
      const a = Math.min(1, (t - s.t0) / .12 + .0, (s.t1 - t) / .12);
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
  const noSub = Q.has('nosub'); if (noSub) board.overlays.length = 0;

  // ───────── khung hình, mờ chuyển động khi máy quay chạy nhanh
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

  // ───────── sự kiện cho mix (vị trí → pan, độ lớn theo zoom)
  const ev = tl.ev.slice();
  for (const e of ev) if (e.x != null) { const c = cam.at(e.t), [px, py] = W.toScreen(c, e.x, e.y); e.pan = +clamp((px - VW / 2) / 900, -.7, .7).toFixed(2); e.z = +c.z.toFixed(2); e.on = px > -100 && px < VW + 100 && py > -100 && py < VH + 100 ? 1 : 0; }
  ev.push({ t: 0, type: 'cues', S1: [T('beat8') - 1.3, T('beat8')], S2: [T('beat9_end'), T('beat10')], eraseBR: 0 });
  ev.sort((a, b) => a.t - b.t);

  // ───────── đo bố cục: hộp mực của mọi nhóm chữ đã bắt đầu viết (toạ độ màn hình tại t)
  const bboxOf = (strokes, t) => {
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9, started = false, done = true; const c = cam.at(t);
    for (const s of strokes) {
      if (s.t0 < t) started = true; if (s.t1 > t) done = false;
      for (const [x, y] of [[s.box[0], s.box[1]], [s.box[2], s.box[3]]]) { const [px, py] = W.toScreen(c, x, y); x0 = Math.min(x0, px); x1 = Math.max(x1, px); y0 = Math.min(y0, py); y1 = Math.max(y1, py); }
    }
    return { started, done, box: [x0, y0, x1, y1] };
  };
  const labelsOf = t => {
    const out = []; const c = cam.at(t);
    for (const g of GROUPS) { const b = bboxOf(g.strokes, t); if (b.started) out.push({ id: g.id, text: g.str, box: b.box, done: b.done, kind: 'ink' }); }
    for (const k of cards) { const s = k.at(t); if (s && k.label && s.w > 260) { const [sx, sy] = W.toScreen(c, s.x, s.y); out.push({ id: 'card:' + k.label, text: k.label, box: [sx - s.w * c.z / 2, sy - s.h * c.z / 2, sx + s.w * c.z / 2, sy + s.h * c.z / 2], done: true, kind: 'magnet' }); } }
    return out;
  };
  const erasedGroups = new Set(['qm']);
  return { dur: DUR, render, ev, subs, cam, tl, GROUPS, labelsOf, erasedGroups, cards, CELL };
}
