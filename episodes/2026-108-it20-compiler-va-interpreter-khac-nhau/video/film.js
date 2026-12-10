// film.js — IT-20 "Compiler và Interpreter khác nhau?" (Lemo-Opuscar · sketchnote · 1080×1920 · 24 fps)
// Trang giấy = MỘT DẢI DỌC; "sợi chỉ vàng" = file source code đi xuống trang. Các khối: A hook · B compiler · C interpreter · D CPython ·
// E ví dụ · G cách cài đặt · H chốt, cách nhau 1750 px; toạ độ trong khối viết theo "toạ độ nghỉ" (y 250–1290 trên màn hình ở zoom 1) + OFF[khối].
// Mốc hành động lấy từ timeline.json (K: align Whisper). Chữ dữ liệu (code, kết quả, listing dis) lấy từ onscreen.json (tools/onscreen.py, có assert).
import { createEngine } from './engine.js';

export async function build(ctx, GLY, TL, ONS, CAL = {}) {
  const E = createEngine(ctx, GLY);
  const { W, H, FPS, YEL, YELD, GRYL, GRY, GRY2, INK, clamp, lerp, eio, eo, ell, rrect, bez, line, TAU,
    EL, INK_, MRK, MST, FILL, TXT, PAGE_TEXTS, box, ribbon, fatArrow, inkArrow, setSeed, setBoil, paper, subtitles } = E;
  const K = TL.K, DUR = TL.dur;
  const OFF = { A: 0, B: 1750, C: 3500, D: 5250, E: 7000, G: 8750, H: 10500 };
  const PRE = -10;                                    // phần đã viết sẵn trước phim (khung đầu hiện đủ thông tin)
  const CX = 540;
  const T_ = (s, x, y, size, o, t0, d) => { TXT(s, x, y, size, o, t0, d); return PAGE_TEXTS[PAGE_TEXTS.length - 1].T; };
  const MB = (o = {}) => ({ f: 'MB', align: 'center', jit: 0.7, ...o });
  const PH = (o = {}) => ({ f: 'PH', align: 'center', jit: 0.8, ...o });
  const CODE = (o = {}) => ({ f: 'PH', align: 'left', jit: 0.4, sp: 1.06, ...o });
  // vệt marker vàng sau các ký tự [i0, i1) của một dòng chữ
  function swash(T, i0, i1, dy, w, t0, d = 0.25, col = YEL) {
    const a = T.x + T.chars[i0].ox + (i0 === 0 ? T.inkL : 0), b = i1 >= T.chars.length ? T.x1 : T.x + T.chars[i1].ox;
    return MST(bez([a - 5, T.y + dy], [a + (b - a) * 0.3, T.y + dy - 4], [a + (b - a) * 0.7, T.y + dy + 3], [b + 5, T.y + dy - 1]), { w, col, amp: 1.2 }, t0, d);
  }
  const hline = (x0, x1, y, o, t0, d) => INK_(line(x0, y, x1, y), o, t0, d);

  // ====================================================== A · hook (đã viết sẵn khi phim bắt đầu)
  { const o = OFF.A, t = PRE;
    T_('Compiler và Interpreter', CX, 322 + o, 46, MB(), t, 0.5);
    const t2 = T_('khác nhau?', CX, 384 + o, 46, MB(), t + 0.2, 0.4);
    swash(t2, 0, 10, -16, 36, t + 0.5, 0.2);
    ribbon(CX, 456 + o, 400, 76, 'Ví dụ minh hoạ', 40, t + 0.6, { d: 0.3, tt: t + 0.7, td: 0.4 });
    box(190, 536 + o, 700, 322, t + 1, 0.3, { fill: GRYL, fw: 22 });
    const ys = [618, 698, 778], Tl = ONS.hook.lines.map((s, i) => T_(s, 236, ys[i] + o, 46, CODE(), t + 1.4 + i * 0.2, 0.5));
    const r3 = Tl[2].x1 + 34;
    MST(bez([226, ys[2] + o - 15], [380, ys[2] + o - 20], [560, ys[2] + o - 10], [r3, ys[2] + o - 15]), { w: 52, col: YEL, amp: 1.2 }, t + 2.2, 0.2);
    box(190, 944 + o, 700, 290, t + 2.6, 0.3, { fill: GRYL, fw: 22 });
    const to = T_(ONS.hook.out, CX, 1038 + o, 56, MB(), t + 3, 0.5);
    T_(ONS.hook.err, CX, 1128 + o, 42, PH({ sp: 1.04 }), t + 3.5, 0.5);
    // — nét bút theo lời —
    [0, 1].forEach(i => MRK([[[226, ys[i] + o - 40], [Tl[i].x1 + 30, ys[i] + o - 40], [Tl[i].x1 + 30, ys[i] + o + 14], [226, ys[i] + o + 14]]], { col: GRY2, w: 14, ang: 0.15, edge: false }, K.b1_hai + i * 0.45, 0.4));     // "hai dòng đầu in chữ"
    INK_(ell((226 + r3) / 2, ys[2] + o - 14, (r3 - 226) / 2 + 18, 44, -2.2, -2.2 + TAU * 1.04, 90), { w: 3.4, amp: 0.9 }, K.b1_ba, 0.8);                                                                // "dòng 3 sai cú pháp"
    inkArrow([[CX, 876 + o], [CX + 3, 904 + o], [CX, 930 + o]], { w: 3.6, amp: 0.4, head: 18 }, K.b1_chay, 0.45);                                                                                        // "chạy lên"
    hline(to.x0, to.x1, 1064 + o, { w: 3.4, amp: 0.7 }, K.b1_khong, 0.5);                                                                                                                              // "không dòng nào được in ra"
    MST(ell(CX, 1118 + o, 290, 36, -0.6, -0.6 + TAU * 1.02, 80), { w: 8, col: YELD, amp: 1.6 }, K.b1_vi, 0.7);                                                                                          // "vì sao?"
  }

  // ====================================================== B · COMPILER  (beat 2)
  { const o = OFF.B;
    ribbon(CX, 320 + o, 370, 90, 'COMPILER', 52, 7.95, { d: 0.5, tt: K.b2_comp - 0.05, td: 0.55 });
    box(320, 420 + o, 440, 96, K.b2_src - 0.3, 0.35, { fill: YEL });
    T_('source code', CX, 484 + o, 46, MB(), K.b2_src, 0.45);
    fatArrow(CX, 536 + o, CX, 606 + o, K.b2_dang - 0.55, { d: 0.3 });
    box(320, 620 + o, 440, 96, K.b2_dang - 0.35, 0.35);
    T_('dạng khác', CX, 684 + o, 46, MB(), K.b2_dang, 0.45);
    T_('(thường cấp thấp hơn)', CX, 772 + o, 36, PH(), K.b2_thuong, 0.9);
    const tk = T_('không chạy', CX, 856 + o, 50, MB(), K.b2_khong, 0.6);
    hline(tk.x0, tk.x1, 886 + o, { w: 3.4, amp: 0.8 }, K.b2_khong + 0.7, 0.4); hline(tk.x0 + 10, tk.x1 - 10, 896 + o, { w: 3, amp: 0.8 }, K.b2_khong + 0.95, 0.3);
    hline(240, 840, 940 + o, { w: 2, amp: 0.8, dash: [12, 9], passes: 1, alpha: 0.75 }, K.b2_go - 0.7, 0.4);
    box(200, 972 + o, 240, 92, K.b2_go - 0.3, 0.3);
    T_('go build', 320, 1034 + o, 44, CODE({ align: 'center' }), K.b2_go, 0.5);
    inkArrow([[452, 1018 + o], [490, 1016 + o], [520, 1018 + o]], { w: 3.6, amp: 0.5, head: 16 }, K.b2_go + 0.55, 0.3);
    box(540, 972 + o, 340, 92, K.b2_machine - 0.2, 0.3);
    T_('machine code', 710, 1034 + o, 44, CODE({ align: 'center' }), K.b2_machine, 0.6);
    const td = T_('dừng', CX, 1152 + o, 50, MB(), K.b2_dung, 0.4);
    hline(td.x0, td.x1, 1182 + o, { w: 3.4, amp: 0.8 }, K.b2_dung + 0.45, 0.3); hline(td.x0 + 8, td.x1 - 8, 1192 + o, { w: 3, amp: 0.8 }, K.b2_dung + 0.7, 0.25);
  }

  // ====================================================== C · INTERPRETER  (beat 3)
  { const o = OFF.C;
    ribbon(CX, 470 + o, 440, 90, 'INTERPRETER', 48, 17.4, { d: 0.45, tt: 17.55, td: 0.55 });
    box(320, 570 + o, 440, 96, K.b3_src - 0.35, 0.3, { fill: YEL });
    T_('source code', CX, 634 + o, 46, MB(), K.b3_src, 0.4);
    fatArrow(CX, 684 + o, CX, 756 + o, K.b3_src + 0.45, { d: 0.25 });
    box(300, 770 + o, 480, 96, K.b3_thuc - 0.25, 0.3);
    T_('thực thi ngay', CX, 834 + o, 46, MB(), K.b3_thuc, 0.5);
  }

  // ====================================================== D · CPython  (beat 4; beat 6 lặn vào hộp bytecode)
  let DW = null;     // cửa sổ nhỏ trong hộp bytecode
  { const o = OFF.D;
    ribbon(CX, 310 + o, 320, 90, 'CPython', 52, K.b4_thuc + 1.2, { d: 0.45, tt: K.b4_cp - 0.02, td: 0.5 });
    box(320, 395 + o, 440, 90, 22.05, 0.3, { fill: YEL });
    fatArrow(CX, 497 + o, CX, 556 + o, 22.2, { d: 0.25 });
    box(320, 570 + o, 440, 90, 22.3, 0.3);
    T_('compiler', CX, 633 + o, 46, MB(), K.b4_comp, 0.4);
    MRK([rrect(320, 570 + o, 440, 90, 24)], { col: GRY2, w: 18, edge: false }, K.b4_comp + 0.55, 0.3);
    T_('source code', CX, 458 + o, 46, MB(), K.b4_src, 0.35);
    fatArrow(CX, 672 + o, CX, 732 + o, 23.45, { d: 0.25 });
    box(270, 745 + o, 540, 320, 23.5, 0.4);
    T_('bytecode', CX, 802 + o, 46, MB(), K.b4_byte, 0.45);
    INK_(rrect(400, 830 + o, 280, 220, 10), { closed: true, w: 1.6, amp: 0.3, passes: 1, dash: [7, 5] }, K.b4_byte + 0.6, 0.45);   // cửa sổ: nơi sẽ lặn vào (beat 6)
    fatArrow(CX, 1081 + o, CX, 1136 + o, 24.55, { d: 0.25 });
    box(320, 1150 + o, 440, 90, 24.7, 0.3);
    T_('virtual machine', CX, 1212 + o, 44, MB(), K.b4_vm, 0.55);
    MRK([rrect(320, 1150 + o, 440, 90, 24)], { col: GRY2, w: 18, edge: false }, K.b4_vm + 0.65, 0.3);
    // — beat 6: bên trong cửa sổ, chữ nhỏ (đọc được khi lặn, z = 2,5) —
    const D = ONS.dis, x0 = 420, ys = [872, 918, 964];
    T_(D.call, x0, ys[0] + o, 22, CODE({ jit: 0.2 }), K.b6_dis + 0.05, 0.6);
    D.rows.forEach((r, i) => { T_(r[0], x0, ys[i + 1] + o, 22, CODE({ jit: 0.2 }), 41.35 + i * 0.5, 0.45); T_(r[1] + ' ' + r[2], 556, ys[i + 1] + o, 22, CODE({ jit: 0.2 }), 41.35 + i * 0.5 + 0.35, 0.3); });
    T_(D.label1, 540, 1008 + o, 17, PH({ jit: 0.2 }), K.b6_mh, 1.1);
    T_(D.label2, 540, 1036 + o, 17, PH({ jit: 0.2 }), 43.95, 0.6);
  }

  // ====================================================== E · quay lại ví dụ  (beat 5)
  { const o = OFF.E;
    ribbon(CX, 305 + o, 400, 76, 'Ví dụ minh hoạ', 40, 28.0, { d: 0.3, tt: 28.1, td: 0.5 });
    T_('Trong thử nghiệm của mình,', CX, 418 + o, 38, PH(), 28.3, 0.6);
    T_('file chạy trực tiếp', CX, 466 + o, 38, PH(), 28.9, 0.45);
    ribbon(CX, 530 + o, 330, 66, 'Lỗi cú pháp', 38, 29.0, { d: 0.3, tt: K.b5_loi, td: 0.45 });
    box(240, 604 + o, 600, 110, 29.7, 0.3, { fill: GRYL, fw: 22 });
    T_('không dòng nào chạy', CX, 780 + o, 40, PH(), K.b5_chay, 0.7);
    ribbon(CX, 880 + o, 330, 72, 'Lỗi lúc chạy', 38, 31.3, { d: 0.3, tt: K.b5_lk, td: 0.45 });
    T_('print(1/0) ở dòng 2', CX, 990 + o, 40, CODE({ align: 'center' }), K.b5_chia, 1.0);
    box(240, 1018 + o, 600, 150, 33.4, 0.3, { fill: GRYL, fw: 22 });
    T_(ONS.rt.out, 280, 1078 + o, 44, CODE(), K.b5_d1, 0.4);
    T_(ONS.rt.err, 280, 1136 + o, 44, CODE(), K.b5_loi2, 0.7);
    T_('dòng 1 vẫn in, rồi lỗi', CX, 1236 + o, 40, PH(), K.b5_d1 + 0.2, 1.2);
  }

  // ====================================================== G · nhiều cách cài đặt  (beat 7)
  { const o = OFF.G;
    T_('Một ngôn ngữ,', CX, 430 + o, 50, MB(), K.b7_cung + 0.25, 0.6);
    T_('nhiều cách cài đặt', CX, 496 + o, 50, MB(), K.b7_nhieu, 0.75);
    box(390, 570 + o, 300, 90, 47.9, 0.3);
    T_('Python', CX, 634 + o, 48, MB(), 48.15, 0.35);
    inkArrow(bez([470, 670 + o], [430, 702 + o], [392, 740 + o], [362, 786 + o]), { w: 3.4, amp: 0.6, head: 16 }, K.b7_cp - 0.35, 0.3);
    inkArrow(bez([610, 670 + o], [650, 702 + o], [688, 740 + o], [718, 786 + o]), { w: 3.4, amp: 0.6, head: 16 }, K.b7_cp - 0.15, 0.3);
    box(210, 800 + o, 300, 90, K.b7_cp - 0.3, 0.3);  T_('CPython', 360, 864 + o, 46, MB(), K.b7_cp, 0.55);
    box(570, 800 + o, 300, 90, K.b7_pypy - 0.3, 0.3); T_('PyPy', 720, 864 + o, 46, MB(), K.b7_pypy, 0.5);
    const tj = T_('JIT', 720, 985 + o, 54, MB(), K.b7_jit, 0.4);
    swash(tj, 0, 3, -18, 50, K.b7_jit + 0.4, 0.25);
    T_('= dịch trong', 720, 1045 + o, 38, PH(), 53.35, 0.7);
    T_('lúc chạy', 720, 1093 + o, 38, PH(), K.b7_chay - 0.3, 0.45);
  }

  // ====================================================== H · chốt  (beat 8, outro)
  { const o = OFF.H;
    box(200, 440 + o, 680, 560, 56.15, 0.45);
    const l1 = T_('compiler: dịch', CX, 575 + o, 56, MB(), K.b8_comp, 0.55);
    swash(l1, 10, 14, -18, 52, K.b8_dich + 0.2, 0.25);
    const l2 = T_('interpreter: chạy', CX, 735 + o, 56, MB(), K.b8_int, 0.65);
    swash(l2, 13, 17, -18, 52, K.b8_chay + 0.2, 0.25);
    const l3 = T_('CPython: cả hai', CX, 895 + o, 56, MB(), K.b8_cp, 0.6);
    swash(l3, 9, 15, -18, 52, K.b8_ca + 0.1, 0.3);
    T_('Giọng đọc tạo bằng TTS (AI)', CX, 1085 + o, 36, PH(), 60.4, 1.3);
  }

  // ====================================================== máy quay
  // khoá: [t, khối, c (y nghỉ của khối đặt ở y = 770 trên màn hình), zoom, ease]
  const A = (t, b, c, z, e) => ({ t, b, c, z, e });
  const KEYS = [
    A(-1, 'A', 759, 1.0), A(6.9, 'A', 759, 1.02),
    A(7.25, 'A', 759, 1.02), A(7.95, 'B', 727, 1.0, 'whip'),                        // lật lên giấy trống → khối B
    A(16.0, 'B', 727, 1.04), A(17.2, 'B', 727, 1.04), A(17.85, 'C', 625, 1.0, 'pan'),
    A(20.75, 'C', 625, 1.03), A(21.4, 'D', 330, 1.3, 'whip'),
    A(22.3, 'D', 450, 1.3), A(23.2, 'D', 600, 1.3), A(23.9, 'D', 800, 1.3), A(24.8, 'D', 1030, 1.3), A(25.6, 'D', 1050, 1.3), A(26.2, 'D', 752, 1.0),
    A(27.5, 'D', 752, 1.0), A(28.1, 'E', 758, 1.0, 'pan'),
    A(38.7, 'E', 758, 1.03), A(38.8, 'E', 758, 1.03), A(39.5, 'D', 752, 1.0, 'whip'),
    A(39.9, 'D', 752, 1.0), A(41.0, 'D', 940, 2.5),                                  // lặn vào cửa sổ trong hộp bytecode
    A(45.6, 'D', 940, 2.5), A(46.4, 'G', 745, 1.0, 'whip'),
    A(56.0, 'G', 745, 1.02), A(56.6, 'H', 770, 1.0, 'whip'),
    A(DUR, 'H', 770, 1.03)];
  const whip = u => u < 0.5 ? 16 * u ** 5 : 1 - Math.pow(-2 * u + 2, 5) / 2;
  const toKey = k => ({ y: OFF[k.b] + k.c, z: k.z, ox: CAL[k.b] || 0 });
  function cam(t) {
    let i = 0; while (i < KEYS.length - 2 && t >= KEYS[i + 1].t) i++;
    const a = KEYS[i], b = KEYS[i + 1];
    let u = clamp((t - a.t) / (b.t - a.t)); u = b.e === 'whip' ? whip(u) : eio(u);
    const ka = toKey(a), kb = toKey(b), z = Math.exp(lerp(Math.log(ka.z), Math.log(kb.z), u));
    const ay = lerp(ka.y, kb.y, u), ox = lerp(ka.ox, kb.ox, u);
    return { x: CX + ox, y: ay + 190 / z, z };
  }
  const toScreen = (c, x, y) => [(x - c.x) * c.z + W / 2, (y - c.y) * c.z + H / 2];

  // ====================================================== vẽ
  E.makeGrain();
  const QS = new URLSearchParams(location.search), NOSUB = !!QS.get('nosub');
  function render(t) {
    const f = Math.round(t * FPS); setBoil(Math.floor(f / 2) % 3);
    const c = cam(t);
    paper(c);
    ctx.setTransform(c.z, 0, 0, c.z, W / 2 - c.x * c.z, H / 2 - c.y * c.z);
    for (const e of EL) {
      if (t < e.t0) continue;
      if (Math.abs(e.wy - c.y) > (H / 2 + 520) / c.z) continue;      // ngoài khung: bỏ qua (hạt giống gắn theo phần tử nên không đổi nét khác)
      setSeed(e.seed);
      e.draw(clamp((t - e.t0) / e.d));
    }
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    // cú lặn: phần trang bên dưới (hộp "virtual machine", mũi tên) mờ dần vào giấy để không nằm dưới mảnh phụ đề
    const dm = Math.min(clamp((t - 40.0) / 0.4), clamp((46.3 - t) / 0.7));
    if (dm > 0) { const g = ctx.createLinearGradient(0, 1130, 0, 1290); g.addColorStop(0, 'rgba(251,250,246,0)'); g.addColorStop(1, `rgba(251,250,246,${dm})`);
      ctx.fillStyle = g; ctx.fillRect(0, 1130, W, 160); ctx.fillStyle = `rgba(251,250,246,${dm})`; ctx.fillRect(0, 1290, W, H - 1290); }
    if (!NOSUB) subtitles(TL.cues, t);
  }
  // sự kiện âm thanh: mỗi nét một sự kiện + các mốc chuyển cảnh
  const ev = EL.filter(e => e.kind !== 'fill' && e.t0 >= 0).map(e => { const c = cam(e.t0 + e.d / 2), x = toScreen(c, e.wx, 0)[0]; return { t: +e.t0.toFixed(4), type: e.kind, d: +e.d.toFixed(4), pan: +clamp(x / W * 2 - 1, -1, 1).toFixed(3) }; });
  const CUES = { whip_AB: 7.25, pan_BC: 17.2, whip_CD: 20.75, pan_DE: 27.5, whip_ED: 38.8, dive: 39.9, whip_DG: 45.6, whip_GH: 56.0, S1: [39.12, 39.46], S2: [59.54, 60.14] };
  for (const [k, v] of Object.entries(CUES)) ev.push({ t: Array.isArray(v) ? v[0] : v, type: 'cue', name: k, ...(Array.isArray(v) ? { t1: v[1] } : {}) });
  // chữ trên trang (để readcheck và đo): hộp màn hình, chỉ tính khi đã viết xong
  function texts(t) {
    const c = cam(t), out = [];
    PAGE_TEXTS.forEach(({ T, t0, d }, i) => {
      if (t < t0 + d) return;
      const [a0, b0] = toScreen(c, T.x0, T.y - T.size * 0.85), [a1, b1] = toScreen(c, T.x1, T.y + T.size * 0.3);
      out.push({ id: 'p' + i, text: T.s, x0: a0, y0: b0, x1: a1, y1: b1 });
    });
    return out;
  }
  return { dur: DUR, render, ev, cam, texts, OFF, KEYS, PAGE_TEXTS, toScreen };
}
