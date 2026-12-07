// film.js — ALG-10 "Vì sao không nên dùng số thực để tính tiền?" (Lemo-Opuscar · sketchnote · 1080×1920 · 24 fps)
// Trang = một cuộn giấy chấm dài; 10 khối xếp dọc cách nhau 1300 px, máy chạy dọc theo trang (x cố định 540). Toạ độ trong từng khối = toạ độ màn hình khi z = 1.
// Mốc thời gian lấy từ timeline.json (K); số/code trên hình lấy từ onscreen.json (do make_onscreen.py tính + assert); nhãn chữ là literal của storyboard.md.
let K = null, ON = null;
const OYB = i => (i - 1) * 1300, camY = (i, z, dy = 0) => OYB(i) + 810 + dy + 150 / z;
const lastT = () => PAGE_TEXTS[PAGE_TEXTS.length - 1].T;
const mw = (s, size, f) => { const [a, b] = inkW(s, `${size}px ${f}`); return a + b; };
const F = 'KB', P = 'PH';
const T_ = (s, y, size, f, t0, d, o = {}) => TXT(s, CX, y, size, { f, align: 'center', ...o }, t0, d);   // chữ canh giữa x=540
const tokAt = (T, sub, from = 0) => { const s = [...T.s]; const str = s.join(''); const i = [...str.slice(0, str.indexOf(sub, from))].length; return [i, i + [...sub].length]; };
const swashOn = (T, sub, t0, size, from = 0, d = 0.25) => { const [i0, i1] = tokAt(T, sub, from), [a, b] = tokX(T, i0, i1); return swash(a, b, T.y - size * 0.28, t0, d, size * 0.62); };

function buildPage() {
  SEED = 42; BSEED = 1000;
  // ───────── Khối 1 · hook: tiêu đề, hai dòng code + kết quả, nhãn ─────────
  CURY = OYB(1);
  ribbon(CX, 425, 620, 170, -6.0, { tl: 50, d: 0.5 });   // hook đã viết sẵn trước t=0: khung 0 đủ thông tin (quy tắc 1)
  T_('Vì sao không nên dùng', 412, 54, F, -5.5, 0.9, { jit: 0.5 }); T_('số thực để tính tiền?', 483, 54, F, -5.0, 0.9, { jit: 0.5 });
  boxC(CX, 610, 680, 430, -5.5, 0.55);
  T_(ON.code.p1, 700, 52, P, -4.5, 1.5, { jit: 0.5 }); { const T = lastT(); let from = 0; for (let k = 0; k < 3; k++) { const [i0, i1] = tokAt(T, '0.1', from); from = i1; const [a, b] = tokX(T, i0, i1); swash(a, b, T.y - 14, 1.0 + k * 0.35, 0.22, 34); } }
  T_(ON.out.sum, 785, 50, F, -4.0, 1.3, { jit: 0.4 }); { const T = lastT(); const n = [...T.s].length; const [a, b] = tokX(T, n - 1, n); circleAround(a, b, T.y - 40, T.y + 8, K.b1_kq + 1.45, 0.3); }
  INK_(line(250, 838, 830, 838), { w: 2, amp: 0.8, passes: 1, dash: [10, 8], alpha: 0.7 }, 3.7, 0.5);
  T_(ON.code.p2, 905, 52, P, -3.5, 1.7, { jit: 0.5 }); { const T = lastT(); let from = 0; for (let k = 0; k < 3; k++) { const [i0, i1] = tokAt(T, '0.1', from); from = i1; const [a, b] = tokX(T, i0, i1); swash(a, b, T.y - 14, 4.2 + k * 0.4, 0.22, 34); } }
  T_(ON.out.false, 990, 50, F, -3.0, 0.5, { jit: 0.4 });
  T_('chạy thử · ' + ON.py, 1110, 32, P, -2.5, 1.1, { col: INK2, jit: 0.4 });

  // ───────── Khối 2 · nguyên nhân ─────────
  CURY = OYB(2);
  ribbon(CX, 400, 330, 84, 8.25, { tl: 50, d: 0.4 }); T_('NGUYÊN NHÂN', 417, 46, F, 8.6, 0.8, { jit: 0.5 });
  boxC(CX, 515, 540, 110, K.b2_float - 0.05, 0.4); T_('float = nhị phân', 590, 56, F, K.b2_float + 0.25, 2.6, { jit: 0.5 });
  fatArrow(CX, 650, CX, 745, K.b2_nhiphan + 0.5, { h: 34, hh: 44, hl: 40 });
  T_('0.1 chỉ lưu gần đúng', 835, 56, F, K.b2_nhu, 1.9, { jit: 0.5 }); { const T = lastT(); swashOn(T, '0.1', K.b2_nhu + 0.3, 56, 0, 0.3); const [i0, i1] = tokAt(T, 'gần đúng'); const [a, b] = tokX(T, i0, i1); wavyUnder(a, b, T.y + 14, K.b2_gan + 0.3, 0.4); }
  T_('đa số số thập phân không lưu chính xác', 935, 34, P, K.b2_da, 1.3, { col: INK2, jit: 0.4 }); T_('được dạng nhị phân', 985, 34, P, K.b2_da + 1.0, 0.8, { col: INK2, jit: 0.4 });
  boxC(CX, 1030, 470, 72, K.b2_bug - 0.05, 0.35, false); T_('không phải bug của Python', 1078, 38, P, K.b2_bug + 0.2, 1.3, { jit: 0.5 });
  { const pill = rrect(CX - 190, 1150, 380, 52, 26); INK_(pill, { closed: true, w: 2.6, amp: 0.8 }, 9.6, 0.4); MRK([pill], { col: GRY, w: 12 }, 9.9, 0.2); T_('đã nói ở tập 0.1 + 0.2', 1187, 32, P, 10.1, 1.1, { jit: 0.4 }); }
  T_('Python docs', 1255, 30, P, 11.4, 0.7, { col: INK2, jit: 0.4 });

  // ───────── Khối 3 · không đảm bảo ─────────
  CURY = OYB(3);
  ribbon(CX, 400, 400, 84, 17.65, { tl: 50, d: 0.4 }); T_('KHÔNG ĐẢM BẢO', 417, 46, F, 18.0, 0.9, { jit: 0.5 });
  boxC(CX, 495, 680, 345, 18.2, 0.45); T_('float', 555, 46, F, 18.0, 0.4, { jit: 0.5 }); T_('1.000.000 × 0.10 =', 627, 50, P, 18.3, 0.8, { jit: 0.5 });
  T_(ON.f6, 715, 52, F, 19.05, 1.0, { jit: 0.4 }); { const T = lastT(); const [a, b] = tokX(T, 7, 18); circleAround(a, b, T.y - 40, T.y + 10, 20.1, 0.3); }
  T_('kết quả đo trên một máy, một thứ tự cộng', 775, 30, P, 19.3, 1.0, { col: INK2, jit: 0.3 }); T_('một lần chạy · ' + ON.py, 818, 30, P, 19.6, 0.8, { col: INK2, jit: 0.3 });
  boxC(CX, 880, 680, 150, 19.7, 0.4); T_('số nguyên cent', 935, 42, F, K.b3_nhung + 0.1, 0.7, { jit: 0.5 });
  { const w1 = mw(ON.cents, 48, P), w2 = mw(ON.cents_s, 48, P), g = 34, al = 90, tot = w1 + g + al + g + w2, x0 = CX - tot / 2, y = 1000;
    TXT(ON.cents, x0, y, 48, { f: P, align: 'left', jit: 0.4 }, 20.3, 0.6); inkArrow(line(x0 + w1 + g, y - 16, x0 + w1 + g + al, y - 16), { w: 3.4, amp: 0.8, head: 16 }, 20.85, 0.25); TXT(ON.cents_s, x0 + w1 + g + al + g, y, 48, { f: P, align: 'left', jit: 0.4 }, 21.0, 0.6); }
  T_('giỏ 5 mục giả định: float in ' + ON.basket + ', đúng', 1095, 32, P, 20.6, 0.9, { jit: 0.4 }); T_('nhưng không có gì đảm bảo', 1140, 32, P, 21.0, 0.7, { jit: 0.4 });

  // ───────── Khối 4 · cách 1: số nguyên đơn vị nhỏ nhất ─────────
  CURY = OYB(4);
  ribbon(CX, 400, 430, 84, 22.3, { tl: 50, d: 0.4 }); T_('CÁCH 1 · SỐ NGUYÊN', 417, 46, F, 22.6, 0.8, { jit: 0.5 });
  { const w1 = mw('19.99', 64, F), w2 = mw('1999 cent', 64, F), g = 36, al = 110, tot = w1 + g + al + g + w2, x0 = CX - tot / 2, y = 565;
    TXT('19.99', x0, y, 64, { f: F, align: 'left', jit: 0.4 }, K.b4_19 + 0.02, 0.7); fatArrow(x0 + w1 + g, y - 22, x0 + w1 + g + al, y - 22, K.b4_19 + 0.8, { h: 28, hh: 34, hl: 34 }); TXT('1999 cent', x0 + w1 + g + al + g, y, 64, { f: F, align: 'left', jit: 0.4 }, K.b4_1999 + 0.05, 0.9); }
  boxC(CX, 645, 580, 230, K.b4_cong - 0.25, 0.4); T_(ON.code.c1, 715, 50, P, K.b4_cong + 0.1, 1.2, { jit: 0.5 }); T_(ON.code.c2, 785, 50, P, K.b4_cong + 0.9, 0.9, { jit: 0.5 }); T_(ON.out.true, 862, 56, F, 29.05, 0.35, { jit: 0.4 });
  T_('chia vẫn cần quy tắc:', 945, 36, P, K.b4_chia + 0.05, 0.9, { col: INK2, jit: 0.4 }); T_('10000 cent / 3 =', 1015, 48, P, K.b4_chia + 0.8, 0.9, { jit: 0.5 });
  { const bw = 170, g = 56, x0 = CX - (3 * bw + 2 * g) / 2; ON.split.forEach((v, i) => { const cx = x0 + bw / 2 + i * (bw + g), t = 30.7 + i * 0.5; boxC(cx, 1050, bw, 84, t, 0.3, false); TXT(String(v), cx, 1108, 50, { f: F, align: 'center', jit: 0.4 }, t + 0.2, 0.5); PAGE_TEXTS[PAGE_TEXTS.length - 1].ctr = false; if (i < 2) { TXT('+', cx + (bw + g) / 2, 1105, 46, { f: F, align: 'center' }, t + 0.45, 0.2); PAGE_TEXTS[PAGE_TEXTS.length - 1].ctr = false; } }); }

  // ───────── Khối 5 · cách 2: Decimal từ chuỗi ─────────
  CURY = OYB(5);
  ribbon(CX, 395, 380, 80, 32.35, { tl: 50, d: 0.4 }); T_('CÁCH 2 · DECIMAL', 411, 44, F, 32.7, 0.9, { jit: 0.5 });
  boxC(CX, 490, 640, 250, 33.5, 0.4); T_(ON.code.d, 560, 50, P, K.b5_tao, 1.0, { jit: 0.5 }); { const T = lastT(); swashOn(T, '0.1', 34.5, 50, 0, 0.25); }
  T_(ON.code.p3, 630, 44, P, K.b5_ba + 0.05, 1.6, { jit: 0.5 }); T_(ON.out.true2, 700, 56, F, 36.55, 0.35, { jit: 0.4 });
  { const cw = 330, g = 24, cL = CX - cw / 2 - g / 2, cR = CX + cw / 2 + g / 2; const lab = (cx, s, t, ok) => { const w = mw(s, 40, P), sy = 38, tot = sy + 14 + w, x0 = cx - tot / 2; boxC(cx, 775, cw, 96, t, 0.3, false); if (ok) tick(x0 + sy / 2, 830, 40, t + 0.9, 0.2); else cross(x0 + sy / 2, 827, 40, t + 0.9, 0.3); TXT(s, x0 + sy + 14, 836, 40, { f: P, align: 'left', jit: 0.4 }, t + 0.25, 0.7); };
    lab(cL, 'Decimal("0.1")', 37.5, true); lab(cR, 'Decimal(0.1)', 38.3, false); }
  T_('Decimal(0.1) =', 950, 40, P, 39.2, 0.7, { jit: 0.4 });
  { const B = BLOCK(ON.long_lines, CX, 1015, 58, 46, { f: P, jit: 0.4, id: 'dig' }, [39.9, 40.8, 41.4], [0.95, 0.7, 0.6]); const T0 = B.Ts[0];
    const [a, b] = tokX(T0, 0, 3); swash(a, b, T0.y - 12, 40.0, 0.25, 30);
    [[T0.x + T0.chars[3].ox - 3, T0.y - 40, B.x1 + 4, T0.y + 12], ...B.Ts.slice(1).map(T => [B.x0 - 4, T.y - 40, B.x1 + 4, T.y + 12])].forEach(([x0, y0, x1, y1], i) => MRK([rrect(x0, y0, x1 - x0, y1 - y0, 8)], { col: GRY, w: 14, ang: 0.3 }, 41.3 + i * 0.25, 0.3)); }

  // ───────── Khối 6 · Decimal không tự làm tròn ─────────
  CURY = OYB(6);
  ribbon(CX, 395, 420, 80, 42.45, { tl: 50, d: 0.4 }); T_('CẦN TỰ LÀM TRÒN', 411, 44, F, 42.8, 1.0, { jit: 0.5 });
  T_('Decimal(1) / Decimal(3)', 520, 52, P, 44.3, 1.0, { jit: 0.5 }); fatArrow(CX, 560, CX, 650, 45.35, { h: 30, hh: 38, hl: 36 });
  T_(ON.third, 735, 50, P, 45.75, 1.15, { jit: 0.4 }); const T6 = lastT();
  T_('mặc định: 28 chữ số có nghĩa', 805, 36, P, 47.35, 0.8, { col: INK2, jit: 0.4 });
  boxC(CX, 900, 600, 96, 47.4, 0.35); T_('.quantize(Decimal("0.01"))', 964, 50, P, 47.55, 0.9, { jit: 0.5 });
  { const xc = T6.x + T6.chars[4].ox - 3, [x0, , x1] = [T6.x + T6.chars[4].ox, 0, T6.x + T6.i1];   // sau "0.33": cắt
    INK_(line(xc, 690, xc, 765), { w: 2.6, amp: 0.5, passes: 1, dash: [8, 6] }, 48.1, 0.3); MRK([rrect(xc + 2, T6.y - 44, T6.x + T6.i1 - xc + 6, 56, 8)], { col: GRY2, w: 14, ang: 0.3 }, 48.25, 0.3);
    inkArrow(bez([xc, 892], [xc, 850], [xc, 800], [xc, 774], 14), { w: 3, amp: 0.4, head: 14 }, 48.35, 0.3); }

  // ───────── Khối 7 · làm tròn = quyết định nghiệp vụ ─────────
  CURY = OYB(7);
  ribbon(CX, 395, 500, 80, 49.15, { tl: 50, d: 0.4 }); T_('QUYẾT ĐỊNH NGHIỆP VỤ', 411, 44, F, 49.45, 1.1, { jit: 0.5 });
  T_('Decimal("7.325")', 525, 50, P, K.b7_7 + 0.02, 1.0, { jit: 0.5 });
  boxC(CX, 560, 700, 330, K.b7_7 + 0.9, 0.5); const rows = [['ROUND_HALF_UP', ON.modes.HALF_UP], ['ROUND_DOWN', ON.modes.DOWN], ['ROUND_UP', ON.modes.UP], ['ROUND_HALF_EVEN', ON.modes.HALF_EVEN]];
  const xL = 215, xV = 600; const rowY = i => 628 + i * 78;
  rows.forEach(([m, v], i) => { TXT(m, xL, rowY(i), 42, { f: P, align: 'left', jit: 0.4 }, 52.0 + i * 0.4, 1.0); if (i < 3) INK_(line(236, rowY(i) + 28, 844, rowY(i) + 28), { w: 1.6, amp: 0.6, passes: 1, alpha: 0.6 }, 52.1 + i * 0.4, 0.3); });
  const vt = [53.55, 54.72, 55.05, 55.2]; rows.forEach(([m, v], i) => TXT(v, xV, rowY(i) + 2, 52, { f: F, align: 'left', jit: 0.4 }, vt[i], 0.32));
  T_('(mặc định)', rowY(3) + 2, 30, P, 55.3, 0.38, { col: INK2, jit: 0.3 }); { const T = lastT(); T.x = 735 - T.i0; PAGE_TEXTS[PAGE_TEXTS.length - 1].ctr = false; }
  { const W4 = mw('7.33', 52, F); circleAround(xV, xV + W4, rowY(0) - 40, rowY(0) + 8, 53.95, 0.3); circleAround(xV, xV + W4, rowY(1) - 40, rowY(1) + 8, 55.12, 0.3); }
  T_('Ví dụ giả định: 3 × 0.35, phí 8%', 957, 36, P, K.b7_lam2 + 0.05, 1.0, { jit: 0.4 });
  [['làm tròn từng dòng', ON.e2[0], 57.0], ['làm tròn trên tổng', ON.e2[1], 57.75]].forEach(([lab, v, t], i) => { const cx = CX + (i ? 175 : -175); boxC(cx, 1000, 330, 150, t, 0.35, false); T_(lab, 1055, 32, P, t + 0.2, 0.7, { jit: 0.4, id: 'lb' + i }); PAGE_TEXTS[PAGE_TEXTS.length - 1].T.x += cx - CX; T_(v, 1125, 56, F, t + 0.6, 0.45, { jit: 0.4 }); PAGE_TEXTS[PAGE_TEXTS.length - 1].T.x += cx - CX; PAGE_TEXTS.forEach(p => { if (p.id === 'lb' + i) p.ctr = false; }); PAGE_TEXTS[PAGE_TEXTS.length - 1].ctr = false; });

  T_('khuyến nghị: do quy tắc của hệ thống/nghiệp vụ quyết định,', 1215, 30, P, 58.1, 1.0, { col: INK2, jit: 0.3 }); T_('không phải mặc định thư viện', 1255, 30, P, 58.5, 0.7, { col: INK2, jit: 0.3 });
  // ───────── Khối 8 · đơn vị nhỏ nhất theo ISO 4217 ─────────
  CURY = OYB(8);
  ribbon(CX, 395, 410, 80, 59.55, { tl: 50, d: 0.4 }); T_('ĐƠN VỊ NHỎ NHẤT', 411, 44, F, 59.9, 1.0, { jit: 0.5 });
  T_('(chữ số thập phân của đơn vị nhỏ nhất)', 512, 32, P, K.b8_theo - 0.3, 1.3, { col: INK2, jit: 0.4 });
  boxC(CX, 550, 560, 470, K.b8_theo + 0.9, 0.5); INK_(line(CX, 568, CX, 1002), { w: 1.8, amp: 0.8, passes: 1, alpha: 0.6 }, K.b8_theo + 1.4, 0.5);
  const cur = ['USD', 'EUR', 'VND', 'JPY', 'KWD'], ty = [63.6, 64.15, 66.3, 66.85, 67.9], ry = i => 620 + i * 90;
  cur.forEach((c, i) => { if (i === 2 || i === 3) MRK([rrect(262, ry(i) - 52, 556, 78, 10)], { col: GRY, w: 16, ang: 0.2 }, ty[i] - 0.2, 0.35);
    T_(c, ry(i) + 14, 54, F, ty[i], 0.55, { jit: 0.4 }); PAGE_TEXTS[PAGE_TEXTS.length - 1].T.x -= 120; PAGE_TEXTS[PAGE_TEXTS.length - 1].ctr = false;
    T_(String(ON.iso[c]), ry(i) + 18, 64, F, ty[i] + 0.55, 0.3, { jit: 0.4 }); PAGE_TEXTS[PAGE_TEXTS.length - 1].T.x += 120; PAGE_TEXTS[PAGE_TEXTS.length - 1].ctr = false; });
  [2, 3].forEach((i, k) => { const T = PAGE_TEXTS.find(p => p.T.s === String(ON.iso[cur[i]]) && Math.abs(p.T.y - (ry(i) + 18)) < 1).T; circleAround(T.x + T.i0, T.x + T.i1, T.y - 54, T.y + 10, 68.6 + k * 0.1, 0.3); });
  T_('Theo ISO 4217: VND có 0 chữ số thập phân,', 1085, 34, P, 68.7, 1.3, { jit: 0.4 }); T_('lưu thẳng số đồng', 1135, 34, P, 69.9, 0.8, { jit: 0.4 });
  T_('ISO 4217 List One (SIX), công bố 2026-09-17', 1200, 30, P, K.b8_iso, 1.6, { col: INK2, jit: 0.3 });

  // ───────── Khối 9 · tóm lại ─────────
  CURY = OYB(9);
  ribbon(CX, 395, 210, 80, 72.3, { tl: 50, d: 0.4 }); T_('TÓM LẠI', 411, 44, F, 72.65, 0.6, { jit: 0.5 });
  T_('Kiến thức lập trình, không phải tư vấn', 1065, 32, P, 73.2, 1.3, { col: INK2, jit: 0.4 }); T_('tài chính, pháp lý hay kế toán', 1110, 32, P, 74.3, 1.0, { col: INK2, jit: 0.4 });
  boxC(CX, 495, 640, 285, 74.1, 0.5); T_('Số nguyên đơn vị nhỏ nhất,', 575, 48, F, K.b9_sn - 0.35, 1.3, { jit: 0.5 }); T_('hoặc', 640, 38, P, K.b9_hoac - 0.05, 0.4, { col: INK2, jit: 0.4 });
  T_('Decimal("chuỗi")', 725, 56, F, K.b9_hoac + 0.35, 1.3, { jit: 0.5 }); { const T = lastT(); swashOn(T, 'chuỗi', K.b9_hoac + 1.2, 56, 0, 0.3); }
  boxC(CX, 815, 640, 175, K.b9_coi - 0.1, 0.45); T_('làm tròn =', 885, 52, F, K.b9_coi + 0.05, 0.55, { jit: 0.5 }); T_('quyết định nghiệp vụ', 960, 52, F, 78.35, 0.85, { jit: 0.5 });
  { const T = lastT(); circleAround(T.x + T.i0, T.x + T.i1, T.y - 54, T.y + 14, 79.2, 0.4, { w: 3.8 }); swash(T.x + T.i0, T.x + T.i1, T.y - 6, 79.2, 0.3, 44); }

  // ───────── Khối 10 · outro + nhãn TTS ─────────
  CURY = OYB(10);
  boxC(CX, 555, 700, 230, 79.95, 0.5);
  T_('Follow kênh và ấn thích', 650, 56, F, 80.0, 1.25, { jit: 0.5 }); T_('để không bỏ lỡ video mới!', 730, 54, F, 81.2, 1.35, { jit: 0.5 });
  { const pill = rrect(CX - 235, 835, 470, 56, 28); INK_(pill, { closed: true, w: 2.6, amp: 0.8 }, K.tts0 - 0.3, 0.4); MRK([pill], { col: GRY, w: 12 }, K.tts0, 0.2); T_('Giọng đọc tạo bằng TTS (AI)', 876, 34, P, K.tts0 + 0.1, 1.0, { jit: 0.4 }); }
  T_('Kiến thức lập trình, không phải tư vấn', 975, 32, P, 80.5, 1.1, { col: INK2, jit: 0.4 }); T_('tài chính, pháp lý hay kế toán', 1020, 32, P, 81.2, 0.9, { col: INK2, jit: 0.4 });
  CURY = 0;
  // ───────── máy ─────────
  const seg = (i, ta, za, tb, zb, e) => [[ta, camY(i, za), za, e || 'eio'], [tb, camY(i, zb), zb, 'eio']];
  CAMK = [].concat(seg(1, 0, 1.0, 8.0, 1.03), seg(2, 8.85, 1.0, 17.5, 1.04, 'whip'), seg(3, 18.3, 1.0, 22.05, 1.02), seg(4, 22.95, 1.0, 31.9, 1.04), seg(5, 32.75, 1.0, 38.9, 1.0, 'whip'),
    [[39.5, OYB(5) + 1015 - 205 / 1.06, 1.06, 'eio'], [40.7, OYB(5) + 1073 - 205 / 1.06, 1.06, 'eio'], [41.8, OYB(5) + 1131 - 205 / 1.06, 1.06, 'eio']],
    seg(6, 42.85, 1.0, 48.5, 1.05), seg(7, 49.3, 1.0, 58.9, 1.02, 'whip'), seg(8, 59.9, 1.0, 71.6, 1.04), seg(9, 72.5, 1.0, 76.8, 1.0),
    [[78.0, OYB(9) + 905, 1.08, 'eio'], [79.5, OYB(9) + 905, 1.08, 'eio']], seg(10, 80.45, 1.0, 83.88, 1.0).map((k, j) => j ? k : k).map(k => [k[0], k[1] - 80, k[2], k[3]]));
}
function story() { return {}; }
async function boot() {
  document.documentElement.style.background = document.body.style.background = PAPER;
  GLY = await (await fetch('glyphs.json')).json(); TL = await (await fetch('timeline.json')).json(); K = TL.K; ON = await (await fetch('onscreen.json')).json();
  await Promise.all(['KB', 'PH'].map(f => document.fonts.load(`40px ${f}`, 'Ag đồng ắằẳẵặấầẩẫậ')));
  makeGrain(); buildPage();
  window.DUR = TL.dur - FROM; window.SUBS = TL.cues;
  window.EV = EL.filter(e => e.kind !== 'fill').map(e => { const c = cam(e.t0 + e.d / 2), x = toScreen(c, e.wx, 0)[0]; return { t: +e.t0.toFixed(4), type: e.kind, d: +e.d.toFixed(4), pan: +clamp((x / W) * 2 - 1, -1, 1).toFixed(3) }; });
  const cues = { b2: K.beat2, b3: K.beat3, b4: K.beat4, b5: K.beat5, b6: K.beat6, b7: K.beat7, b8: K.beat8, b9: K.beat9, b10: K.beat10, turn: K.b5_nhung, quant: K.b6_can, ride: 39.5, dive: 78.3, whip1: 8.0, whip2: 32.0, whip3: 48.5 };
  for (const [k, v] of Object.entries(cues)) window.EV.push({ t: v, type: 'cue', name: k });
  window.render(0); window.READY = true;
}
boot();
