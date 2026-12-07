// film.js — ALG-09 "Sorting O(n log n) có luôn tốt hơn O(n²)?" (swiss-motion, 1080×1920, 24 fps)
// render(t) thuần theo t. Mỗi nhịp lời đọc là một "tờ" (page) trên lưới 12 cột × 720 px (x 180–900); chuyển tờ = lau giấy 0,42 s (dao ở mép lau).
// Chữ chỉ hiện đúng như storyboard (bảng "Chữ trên màn hình"); mọi số lấy từ onscreen.json (do code tính, có assert).
import { W, H, CX, GX0, GX1, GW, clamp, lerp, seg, ease, snap, lin, hash, P, UI, MONO, dots, REC, resetRec, ink, text, measure, blockFit, wrap, note, rect, rule, bar, hatch, vline, codeBlock, subtitle } from './engine.js';
let TL, ON, K, T;
export function setData(tl, on) {
  TL = tl; ON = on; K = tl.K;
  const sw = K.wipe;
  // mốc phức hợp (dùng chung cho hình và âm thanh)
  T = {
    sw, hs: [K.H1, K.H2, K.H3, K.H4, K.H5, K.H6, K.H7, K.H8, K.H9, K.H10],
    ticks3: [K.p3_sw1 - .22, K.p3_sw2 - .22, K.p3_stop],       // ba phép so sánh của mover
    swap3: [K.p3_sw1, K.p3_sw2],                               // hai lần đổi chỗ
    sweepN: 9, tierCut: i => K.p4_cut0 + i * K.p4_cut_dt, tierJoin: i => K.p4_join0 + (4 - i) * K.p4_join_dt,
    runs8: [K.p8_runs, K.p8_runs + .26, K.p8_runs + .52, K.p8_runs + .78],
  };
}
export const dur = () => TL.dur;
export const subs = () => TL.cues.filter(c => c.burn);
const NUM = (a, b) => `${a}`;

// ───── nền: tờ giấy + lưới 12 cột (hairline rất nhạt) ─────
const COLW = 49, GUT = 12;
function bg(g, o = {}) {
  g.fillStyle = P.page; g.fillRect(0, 0, W, H);
  g.save(); g.fillStyle = P.g1; g.globalAlpha = o.ga ?? .55;
  for (let c = 0; c <= 12; c++) { const x = c < 12 ? GX0 + c * (COLW + GUT) : GX1; g.fillRect(Math.round(x) - .5, 232, 1, 1070); }
  g.restore();
}
// băng 1.000 phần tử: nền xám + vạch chia mỗi 100 + cặp tín hiệu ở x=540 (đúng giữa; hơi lệch khỏi lưới)
function strip(g, y, o = {}) {
  const a = o.a ?? 1; rect(g, GX0, y, GW, 56, P.g1, a);
  for (let i = 1; i < 10; i++) rect(g, GX0 + GW * i / 10 - .5, y + 40, 1, 16, P.g3, a);
  const jit = o.jit || 0;
  rect(g, 536, y + 8 + jit, 8, 56, P.sig, a * (o.pa ?? 1));
}
// ───── thanh dữ liệu: nền xám (dải) + phần đen ─────
function hbar(g, x, y, w, h, full, fill, col = P.ink, id) { rect(g, x, y, full, h, P.g1); if (fill > .5) bar(g, x, y, fill, h, col, { id: id || 'hb' + y, blk: 'hbar' }); }

// ═════ P1 — hook: đủ thông tin từ khung đầu ═════
function P1(g, t) {
  bg(g);
  blockFit(g, ['Sorting O(n log n)', 'có luôn tốt hơn O(n²)?'], 316, { id: 'title', wt: 800, ctr: true, maxSize: 80, step: 80 });
  rule(g, 430, 1, { th: 2, id: 'r0' });
  const sz = 168, lsN = -.02 * sz;
  const cards = [['Insertion sort · O(n²)', ON.hook_ins, ON.hook_ins_v, 486, K.b1_ins, K.p1_bar1_0, K.p1_bar1_1], ['Merge sort · O(n log n)', ON.hook_merge, ON.hook_merge_v, 776, K.b1_merge, K.p1_bar2_0, K.p1_bar2_1]];
  cards.forEach(([lab, num, v, y, tl, b0, b1], i) => {
    text(g, lab, GX0, y, { size: 34, wt: 700, id: 'lab' + i, blk: 'card' + i });
    const nb = text(g, num, GX0, y + 152, { size: sz, wt: 800, ls: lsN, id: 'num' + i, blk: 'card' + i });
    text(g, 'phép so sánh', nb.x1 + 30, y + 152, { size: 34, wt: 600, id: 'cap' + i, blk: 'card' + i });
    const w = GW * v / ON.hook_merge_v;
    rect(g, GX0, y + 182, GW, 34, P.g1);
    bar(g, GX0, y + 182, w, 34, P.ink, { id: 'hbar' + i, blk: 'card' + i });
    const e = lin(t, b0, b1 - b0);           // vạch tín hiệu dưới số vẽ tuyến tính khi lời nói tới số đó
    if (e > 0) rect(g, GX0, y + 164, nb.x1 - nb.x0 > 0 ? (nb.x1 - GX0) * e : 0, 5, P.ink, 1);
    rule(g, y + 252, 1, { th: 1, id: 'r1' + i });
  });
  const j = (t >= K.p1_pair0 && t < K.p1_pair1) ? Math.sin(lin(t, K.p1_pair0, K.p1_pair1 - K.p1_pair0) * Math.PI) * 7 : 0;
  strip(g, 1058, { jit: j });
  note(g, '', GX0, 1160, { size: 30, id: 'n1', wt: 500, lines: ['n = 1.000, đã sắp xếp, chỉ 1 cặp kề nhau bị đổi chỗ ·', 'ví dụ dựng sẵn · số phép so sánh do code đếm'] });
}

// ═════ P2 — định nghĩa một phép so sánh ═════
function P2(g, t) {
  bg(g); const t0 = K.H1 + K.wipe;
  blockFit(g, ['1 phép so sánh', '= 1 lần so thứ tự', 'hai phần tử'], 340, { id: 'def', wt: 800, ctr: true, rev: i => lin(t, [K.p2_l1, K.p2_l2, K.p2_l3][i], .22) });
  rule(g, 590, lin(t, K.p2_l1, .5), { th: 2, id: 'r0' });
  const by = 930, hA = 130, hB = 215;                                    // hai phần tử = hai thanh (khối có khối lượng)
  const e = snap(t, K.p2_bars, .42);
  bar(g, GX0 + 24, by - hA * e, 150, hA * e, P.ink, { id: 'bA', blk: 'pair' }); bar(g, GX0 + 224, by - hB * e, 150, hB * e, P.ink, { id: 'bB', blk: 'pair' });
  const k = lin(t, K.p2_ask0, K.p2_ask1 - K.p2_ask0);                   // dấu hỏi thứ tự: đường tín hiệu vẽ tuyến tính
  if (k > 0) { const pts = [[GX0 + 99, by - hA - 14], [GX0 + 99, by - hB - 40], [GX0 + 299, by - hB - 40], [GX0 + 299, by - hB - 14]], L = [pts[0][1] - pts[1][1], 200, 26], tot = L[0] + L[1] + L[2]; let d = k * tot;
    g.save(); g.strokeStyle = P.sig; g.lineWidth = 6; g.lineCap = 'butt'; g.beginPath(); g.moveTo(pts[0][0], pts[0][1]);
    for (let s = 0; s < 3 && d > 0; s++) { const f = Math.min(1, d / L[s]), a = pts[s], b = pts[s + 1]; g.lineTo(a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f); d -= L[s]; } g.stroke(); g.restore(); }
  if (t >= K.p2_cnt) { const w = measure(g, '1', 300, 800); text(g, '1', GX1 - w.r, by, { size: 300, wt: 800, id: 'cnt', blk: 'cnt', a: snap(t, K.p2_cnt, .12), origin: true }); }
  rule(g, 964, lin(t, K.p2_bars, .5), { th: 1, id: 'r1' });
  const chips = [[K.p2_chip1, 'ví dụ dựng sẵn'], [K.p2_chip2, 'đếm phép so sánh, không đo giây'], [K.p2_chip3, '(code dùng < hoặc <=: cùng một lần hỏi)']];
  chips.forEach(([c, s], i) => { const r = lin(t, c, .22); rect(g, GX0, 1018 + i * 52 - 14, 14, 14, P.ink, r > 0 ? 1 : 0); text(g, s, GX0 + 34, 1018 + i * 52, { size: 30, wt: 500, rev: r, id: 'chip' + i, blk: 'chips' }); });
}

// ═════ P3 — insertion sort: code + băng ô ═════
const VALS = [30, 50, 70, 90, 110, 80, 130, 150, 170, 190];
function P3(g, t) {
  bg(g);
  const hot = i => (i === 6 || i === 7) ? snap(t, K.p3_hl0, .3) * (1 - snap(t, K.p3_hl1, .3)) : 0;
  codeBlock(g, ON.code, 300, 40, { id: 'code', size: 30, hot });
  rule(g, 752, 1, { th: 1, id: 'r0' });
  const by = 960, bw = 62, gap = (GW - 10 * bw) / 9, X = i => GX0 + i * (bw + gap);
  // trạng thái: mover (giá trị 80) bắt đầu ở ô 5, lùi 2 bước; ô còn lại dịch phải một ô
  const s1 = snap(t, T.swap3[0], .24), s2 = snap(t, T.swap3[1], .24), pos = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
  // vị trí hiển thị của từng phần tử (theo chỉ số gốc): 4 → 5 → 6? (phần tử 110 sang phải ở bước 1, 90 ở bước 2); mover 5 → 4 → 3
  const px = i => i === 5 ? 5 - s1 - s2 : i === 4 ? 4 + s1 : i === 3 ? 3 + s2 : i;
  const sweeping = t >= K.p3_sweep0 - .1;
  for (let i = 0; i < 10; i++) {
    const h = VALS[i], x = X(px(i)), isM = i === 5 && !sweeping;
    if (!sweeping) bar(g, x, by - h, bw, h, isM ? P.sig : P.ink, { id: 'a' + i, rec: false });
  }
  const sorted = [30, 50, 70, 80, 90, 110, 130, 150, 170, 190], cur = clamp(Math.floor(lin(t, K.p3_sweep0, K.p3_sweep1 - K.p3_sweep0) * 9 + 1e-6) + 1, 1, 9);
  if (sweeping) { sorted.forEach((h, i) => bar(g, X(i), by - h, bw, h, P.ink, { id: 's' + i, rec: false }));
  }
  rect(g, GX0, by, GW, 2, P.ink);                                      // đường nền
  // dấu so sánh (tick đen dưới đường nền, ở khe giữa hai ô) — stage A: 3 lần; stage B: 9 lần
  const gapX = k => X(k) + bw + gap / 2 - 3;
  if (!sweeping) { [[T.ticks3[0], 4], [T.ticks3[1], 3], [T.ticks3[2], 2]].forEach(([tt, k], i) => { if (t >= tt) rect(g, gapX(k), by + 12, 6, 24, i === 2 ? P.sig : P.ink); });
  }
  else { const step = (K.p3_sweep1 - K.p3_sweep0) / 9; for (let k = 1; k <= 9; k++) if (t >= K.p3_sweep0 + (k - 1) * step) rect(g, gapX(k - 1), by + 12, 6, 24, k === cur && t < K.p3_sweep1 ? P.sig : P.ink); }
  // dao "break": vạch tín hiệu cắt ngang khe khi dừng
  if (!sweeping && t >= K.p3_stop) { const k = lin(t, K.p3_stop, .18); rect(g, gapX(2) - 1, by + 36 - 130 * k, 8, 130 * k, P.sig); }
  text(g, 'đã sắp xếp: n - 1 phép so sánh', GX0, 1062, { size: 40, wt: 800, rev: lin(t, K.p3_sub1, .22), id: 's1', blk: 'sub3' });
  text(g, `n = ${ON.n} → ${ON.srt_ins}`, GX0, 1124, { size: 40, wt: 800, rev: lin(t, K.p3_sub2, .22), id: 's2', blk: 'sub3' });
  text(g, `1 cặp đứng sai chỗ: ${ON.hook_ins}`, GX0, 1184, { size: 30, wt: 500, rev: lin(t, K.p3_cap, .22), id: 's3', blk: 'sub3' });
}

// ═════ P4 — merge sort: chia đôi rồi trộn ═════
function P4(g, t) {
  bg(g);
  blockFit(g, [`${ON.n} → 500 → 250 → …`], 336, { id: 'head', wt: 800, ctr: true, rev: i => lin(t, K.p4_head, .22) });
  rule(g, 372, lin(t, K.p4_head, .5), { th: 2, id: 'r0' });
  for (let k = 0; k < 5; k++) {
    const y = 404 + k * 68, n = 2 ** k;
    const cut = k === 0 ? 0 : snap(t, T.tierCut(k), .25), join = k === 0 ? 0 : snap(t, T.tierJoin(k), .22), open = Math.max(0, cut - join);
    const gapw = 10 * open, sw = (GW - gapw * (n - 1)) / n, appear = k === 0 ? 1 : lin(t, T.tierCut(k) - .1, .1);
    if (appear <= 0) continue;
    const merged = join > .5 ? 1 : 0;
    for (let s = 0; s < n; s++) rect(g, GX0 + s * (sw + gapw), y, sw + (s < n - 1 && gapw < .5 ? 1 : 0), 46, merged || k === 0 ? P.ink : P.g2);
  }
  text(g, '…', GX0, 760, { size: 46, wt: 700, rev: lin(t, T.tierCut(4) + .2, .2), id: 'dots', blk: 'tiers' });
  rule(g, 800, 1, { th: 1, id: 'r1' });
  text(g, `đã sắp xếp, n = ${ON.n}:`, GX0, 856, { size: 36, wt: 600, rev: lin(t, K.p4_sub, .22), id: 'sa', blk: 'sub4' });
  const rv = lin(t, K.p4_sub + .12, .22);
  const m1 = measure(g, ON.srt_merge, 50, 800);
  if (rv > 0) rect(g, GX0 - 8, 872, m1.r - m1.l + 14, 70, P.sig, snap(t, K.p4_sub + .12, .2));
  text(g, `${ON.srt_merge} ≈ 1/2 n lg n (≈ ${ON.half})`, GX0, 922, { size: 50, wt: 800, rev: rv, id: 'sb', blk: 'sub4' });
  text(g, 'lg = log cơ số 2', GX0, 1004, { size: 30, wt: 500, rev: lin(t, K.p4_lg, .22), id: 'sc', blk: 'sub4n' });
  note(g, "bản thuần túy, không kiểm tra 'đã sắp xếp' trước", GX0, 1058, { size: 30, id: 'sd', r: lin(t, K.p4_note, .22) });
}

// ═════ P5 — dữ liệu ngẫu nhiên: số bị đếm lên tuyến tính, thanh nghịch cảnh ═════
const NB = 40;
function P5(g, t) {
  bg(g);
  const e = lin(t, K.p5_shuf0, K.p5_shuf1 - K.p5_shuf0), base = 378, bw = 12, gp = (GW - NB * bw) / (NB - 1);
  const perm = Array.from({ length: NB }, (_, i) => i).sort((a, b) => hash(a, 7) - hash(b, 7));
  for (let i = 0; i < NB; i++) { const hA = 22 + i * 2.2, hB = 22 + perm[i] * 2.2; bar(g, GX0 + i * (bw + gp), base - lerp(hA, hB, e), bw, lerp(hA, hB, e), P.ink, { id: 'sh' + i, rec: false }); }
  rect(g, GX0, base, GW, 2, P.ink); rule(g, 410, 1, { th: 1, id: 'r0' });
  const m100 = measure(g, ON.rnd_ins, 100, 800), nsz = Math.floor(100 * (GW - 4) / (m100.r - m100.l) * 10) / 10;
  const rows = [['Insertion sort', ON.rnd_ins_v, 460, K.p5_la, K.p5_roll1_0, K.p5_roll1_1, P.sig], ['Merge sort', ON.rnd_merge_v, 770, K.p5_lb, K.p5_roll2_0, K.p5_roll2_1, P.ink]];
  rows.forEach(([lab, v, y, ta, r0, r1, col], i) => {
    text(g, lab, GX0, y, { size: 34, wt: 700, rev: lin(t, ta, .22), id: 'pl' + i, blk: 'p5c' + i });
    const k = t >= r1 ? 1 : lin(t, r0, r1 - r0);
    if (t >= r0) text(g, dots(v * k), GX0, y + 160, { size: nsz, wt: 800, id: 'pn' + i, blk: 'p5c' + i });
    const w = GW * v / ON.rnd_ins_v * k; rect(g, GX0, y + 188, GW, 36, P.g1);
    bar(g, GX0, y + 188, Math.max(w, k > 0 ? 1 : 0), 36, col, { id: 'pb' + i, blk: 'p5c' + i });
    if (i === 0) rule(g, y + 266, 1, { th: 1, id: 'r1' });
  });
  rule(g, 1040, 1, { th: 1, id: 'r2' });
  text(g, `n² / 4 = ${ON.n2_4}`, GX0, 1096, { size: 40, wt: 800, rev: lin(t, K.p5_sub1 + .35, .22), id: 'q1', blk: 'p5s' });
  text(g, 'trung bình ~ n²/4 phép so sánh (insertion)', GX0, 1142, { size: 30, wt: 500, rev: lin(t, K.p5_sub1 + .6, .22), id: 'q2', blk: 'p5s' });
  text(g, 'n = 1.000, ngẫu nhiên (seed 1) · ví dụ dựng sẵn', GX0, 1190, { size: 30, wt: 500, rev: lin(t, K.p5_note, .22), id: 'q3', blk: 'p5s' });
  text(g, 'hai thanh cùng một thang', GX0, 1238, { size: 30, wt: 500, rev: lin(t, K.p5_scale, .22), id: 'q4', blk: 'p5s' });
}

// ═════ P6 — Big O: hai đường cong tách xa ═════
function P6(g, t) {
  bg(g);
  blockFit(g, ['Big O: tốc độ tăng', 'khi n lớn,', 'bỏ hằng số'], 340, { id: 'bo', wt: 800, ctr: true, rev: i => lin(t, [K.p6_l1, K.p6_l2, K.p6_l3][i], .22) });
  rule(g, 590, lin(t, K.p6_l1, .5), { th: 2, id: 'r0' });
  const x0 = GX0, y0 = 1180, cw = GW, ch = 480, ax = lin(t, K.p6_axes, .4);
  rect(g, x0, y0, cw * ax, 2, P.ink); rect(g, x0, y0 - ch * ax - 20, 2, ch * ax + 20, P.ink);
  const f1 = u => u * u, f2 = u => .15 * u * Math.log2(1 + 8 * u), k = lin(t, K.p6_c0, K.p6_c1 - K.p6_c0), N = 120;
  const path = (f, col, w) => { g.save(); g.strokeStyle = col; g.lineWidth = w; g.lineJoin = 'round'; g.beginPath(); for (let i = 0; i <= N * k; i++) { const u = i / N; g.lineTo(x0 + cw * u, y0 - ch * f(u)); } g.stroke(); g.restore(); };
  path(f1, P.ink, 6); path(f2, P.g3, 6);
  // chú giải
  const lg = lin(t, K.p6_c0 + .2, .2);
  rect(g, x0 + 24, 752, 44, 6, P.ink, lg > 0 ? 1 : 0); text(g, 'n²', x0 + 86, 764, { size: 36, wt: 700, rev: lg, id: 'g1', blk: 'leg' });
  rect(g, x0 + 24, 812, 44, 6, P.g3, lg > 0 ? 1 : 0); text(g, 'n log n', x0 + 86, 824, { size: 36, wt: 700, rev: lg, id: 'g2', blk: 'leg' });
  const gp = snap(t, K.p6_gap, .3);                                    // khe giữa hai đường ở bên phải: vạch tín hiệu
  if (gp > 0) { const yA = y0 - ch * f1(1), yB = y0 - ch * f2(1); rect(g, GX1 - 6, yA, 6, (yB - yA) * gp, P.sig); }
  text(g, 'đồ thị minh hoạ, không theo số liệu', GX0, 1236, { size: 30, wt: 500, rev: lin(t, K.p6_c1 - .8, .22), id: 'g3', blk: 'p6n' });
}

// ═════ P7 — trung bình 200 seed ═════
function P7(g, t) {
  bg(g);
  text(g, 'trung bình 200 seed (ngẫu nhiên)', GX0, 300, { size: 36, wt: 700, rev: lin(t, K.p7_head, .22), id: 'h', blk: 'p7h' });
  rule(g, 336, lin(t, K.p7_head, .5), { th: 2, id: 'r0' });
  const scale = 520 / ON.d16.insv;
  const grp = [['n = 8', ON.d8, 428, [K.p7_a0, K.p7_a1], [K.p7_b0, K.p7_b1]], ['n = 16', ON.d16, 774, [K.p7_c0, K.p7_c1], [K.p7_d0, K.p7_d1]]];
  grp.forEach(([lab, d, y, ti, tm], gi) => {
    text(g, lab, GX0, y, { size: 64, wt: 800, rev: lin(t, ti[0] - .25, .22), id: 'n' + gi, blk: 'g' + gi });
    [['insertion', d.insv, d.ins, y + 54, ti, P.ink], ['merge', d.mergev, d.merge, y + 160, tm, P.sig]].forEach(([nm, v, s, yy, tt, col], r) => {
      text(g, nm, GX0, yy, { size: 30, wt: 600, rev: lin(t, tt[0] - .12, .22), id: `nm${gi}${r}`, blk: 'g' + gi });
      const k = snap(t, tt[0], tt[1] - tt[0]), w = v * scale * k;
      rect(g, GX0, yy + 14, GW, 42, P.g1, lin(t, tt[0] - .12, .1)); bar(g, GX0, yy + 14, w, 42, col, { id: `b${gi}${r}`, blk: 'g' + gi });
      if (k >= 1) text(g, s, GX0 + w + 22, yy + 50, { size: 44, wt: 800, id: `v${gi}${r}`, blk: 'g' + gi, rev: 1 });
    });
    rule(g, y + 252 + (gi ? 0 : 0), lin(t, ti[0], .4), { th: 1, id: 'rr' + gi });
  });
  // dải "gần đúng thứ tự": bậc thang tăng dần, một cặp kề nhau đổi chỗ (tín hiệu)
  const bd = lin(t, K.p7_band, .5), n = 30, bw = 16, gp = (GW - n * bw) / (n - 1), base = 1160;
  for (let i = 0; i < n * bd; i++) { const h = 20 + i * 2.6, sw = (i === 14 || i === 15); const hh = sw ? 20 + (i === 14 ? 15 : 14) * 2.6 : h; bar(g, GX0 + i * (bw + gp), base - hh, bw, hh, sw ? P.sig : P.ink, { id: 'bd' + i, rec: false }); }
  if (bd > 0) rect(g, GX0, base, GW, 2, P.ink);
  note(g, 'đếm phép so sánh; chi phí phụ (gọi hàm, mảng tạm) không nằm trong số này', GX0, 1214, { size: 30, id: 'pn', r: lin(t, K.p7_note, .22) });
}

// ═════ P8a — Python: lai merge + insertion ═════
function P8a(g, t) {
  bg(g);
  text(g, 'Python', GX0, 330, { size: 84, wt: 800, rev: lin(t, K.p8_name, .22), id: 'nm', blk: 'p8n' });
  rule(g, 372, lin(t, K.p8_name, .5), { th: 2, id: 'r0' });
  const hy = 404, e = lin(t, K.p8_hyb, .6);                           // thanh lai: nửa trộn (đen) | nửa insertion (gạch chéo)
  rect(g, GX0, hy, GW, 56, P.g1, e > 0 ? 1 : 0); rect(g, GX0, hy, 396 * e, 56, P.ink); if (e > .55) hatch(g, GX0 + 396 + 4, hy, Math.min(320, (GW * e - 400)), 56);
  text(g, 'Timsort: nhận "run" có sẵn', GX0, 540, { size: 38, wt: 700, rev: lin(t, K.p8_t1, .22), id: 't1', blk: 'p8t' });
  const ry = 570, segs = [196, 144, 232, 148];                         // bốn "run" tự nhiên
  if (t >= K.p8_t1) {
    const one = snap(t, K.p8_one, .3); let x = GX0; rect(g, GX0, ry, GW, 56, P.g1);
    segs.forEach((w, i) => { const on = t >= T.runs8[i], gapw = 8 * (1 - one), ww = w - (i < 3 ? gapw : 0) + (one > .95 || !on ? 0 : 0); const x1 = x + (i < 3 ? 0 : 0);
      rect(g, x, ry, ww + (one > .5 ? 1 : 0), 56, on ? P.ink : P.g2); x += w; });
    if (one > 0) { const ts = 36; for (let i = 0; i < ts; i++) rect(g, GX0 + (i + .5) * GW / ts - 1.5, ry + 66, 3, 14, P.ink, one); }
  }
  note(g, '', GX0, 706, { size: 34, wt: 600, step: 44, lines: ['sorted() đã sắp xếp, n = 1.000:', '999 phép so sánh'], r: lin(t, K.p8_t2, .22), id: 't2' });
  text(g, 'đoạn ngắn: binary insertion sort', GX0, 850, { size: 34, wt: 600, rev: lin(t, K.p8_t3, .22), id: 't3', blk: 'p8t' });
  // binary insertion: 8 ô, ba khoảng co lại 8 → 4 → 2 → 1 (tín hiệu)
  const cy = 882, cw = 36; if (t >= K.p8_t3) { for (let i = 0; i < 8; i++) rect(g, GX0 + i * (cw + 8), cy, cw, 44, P.ink, lin(t, K.p8_t3 + .1, .2));
    [[0, 8, 0], [4, 8, 1], [4, 6, 2], [5, 6, 3]].forEach(([a, b, s]) => { const tt = K.p8_bs + s * .5; if (t >= tt) { const y = cy + 54 + s * 10; rect(g, GX0 + a * (cw + 8), y, (b - a) * (cw + 8) - 8, 6, P.sig); } }); }
  const fy = 1030, k = lin(t, K.p8_fn1, .22);
  note(g, '', GX0, fy, { size: 30, wt: 700, lines: ['chi tiết cài đặt, đổi theo phiên bản,', 'không phải quy luật chung'], r: k, id: 'f0', a: .7 });
  note(g, '', GX0, fy + 94, { size: 30, lines: ['CPython main: MAX_MINRUN = 64', '(trần độ dài đoạn, không phải ngưỡng', 'chuyển sang insertion)'], id: 'f1', r: lin(t, K.p8_fn1 + .2, .22), a: .8 });
  text(g, 'listsort.txt', GX0, fy + 94 + 40 * 3 + 20, { size: 30, wt: 500, fam: MONO, rev: lin(t, K.p8_fn1 + .4, .22), id: 'f2', blk: 'fn2', a: .8 });
}

// ═════ P8b — Java ═════
function P8b(g, t) {
  bg(g);
  text(g, 'Java', GX0, 330, { size: 84, wt: 800, rev: lin(t, K.p8b_name, .22), id: 'nm', blk: 'p8n' });
  rule(g, 372, lin(t, K.p8b_name, .5), { th: 2, id: 'r0' });
  note(g, 'Java (mảng số nguyên thủy): insertion sort cho phần nhỏ, ngưỡng riêng', GX0, 452, { size: 38, wt: 700, id: 'jt', r: lin(t, K.p8b_t, .22) });
  const by = 640, e = lin(t, K.p8b_vis, .6);                           // mảng đen, vài đoạn nhỏ gạch chéo = phần nhỏ dùng insertion
  rect(g, GX0, by, GW, 56, P.g1, e > 0 ? 1 : 0); rect(g, GX0, by, GW * e, 56, P.ink);
  [[120, 60], [340, 60], [560, 80]].forEach(([x, w]) => { if (GW * e > x + w) { rect(g, GX0 + x, by, w, 56, P.page); hatch(g, GX0 + x, by, w, 56); } });
  const fy = 1030, k = lin(t, K.p8b_fn, .22);
  note(g, '', GX0, fy, { size: 30, wt: 700, lines: ['chi tiết cài đặt, đổi theo phiên bản,', 'không phải quy luật chung'], r: k, id: 'f0', a: .7 });
  note(g, '', GX0, fy + 94, { size: 30, lines: ['OpenJDK master, DualPivotQuicksort: 44 / 65', '(điều kiện thực: size < 65 + bits)'], id: 'f1', r: lin(t, K.p8b_fn + .2, .22), a: .8 });
  text(g, 'DualPivotQuicksort.java', GX0, fy + 94 + 40 * 2 + 20, { size: 30, wt: 500, fam: MONO, rev: lin(t, K.p8b_fn + .4, .22), id: 'f2', blk: 'fn2', a: .8 });
}

// ═════ P9 — tóm lại ═════
function P9(g, t) {
  bg(g);
  blockFit(g, ['dữ liệu ngẫu nhiên,', 'n lớn:', 'O(n log n) thắng'], 336, { id: 'tk', wt: 800, ctr: true, rev: i => lin(t, [K.p9_s1, K.p9_s1 + .3, K.p9_s3][i], .22) });
  rule(g, 566, lin(t, K.p9_s1, .5), { th: 2, id: 'r0' });
  note(g, 'Nhưng: hằng số và hình dạng dữ liệu vẫn quan trọng', GX0, 640, { size: 52, wt: 700, id: 'nh', lines: ['Nhưng: hằng số và', 'hình dạng dữ liệu', 'vẫn quan trọng'], step: 62, r: lin(t, K.p9_s2, .22) });
  rule(g, 860, lin(t, K.p9_s2, .5), { th: 1, id: 'r1' });
  const pair = (cap, y, k0, a, b, ca, cb, tt) => {
    text(g, cap, GX0, y, { size: 30, wt: 600, rev: lin(t, tt, .22), id: 'pc' + y, blk: 'pair' + y });
    [['insertion', a, y + 56, ca], ['merge', b, y + 108, cb]].forEach(([nm, w, yy, col]) => { text(g, nm, GX0, yy, { size: 30, wt: 500, rev: lin(t, tt, .22), id: 'pm' + yy, blk: 'pair' + y });
      rect(g, 316, yy - 30, 400, 36, P.g1, lin(t, tt, .1)); bar(g, 316, yy - 30, Math.max(w * snap(t, tt + .1, .5), 0), 36, col, { id: 'pbb' + yy, blk: 'pair' + y }); });
  };
  pair(`${ON.n} số gần sắp xếp: ${ON.hook_ins} vs ${ON.hook_merge}`, 900, 0, 400 * ON.hook_ins_v / ON.hook_merge_v, 400, P.sig, P.ink, K.p9_pair1);
  pair(`ngẫu nhiên: ${ON.rnd_ins} vs ${ON.rnd_merge}`, 1080, 0, 400, Math.max(14, 400 * ON.rnd_merge_v / ON.rnd_ins_v), P.ink, P.sig, K.p9_pair2);
  text(g, 'mỗi cặp một thang', GX0, 1240, { size: 30, wt: 500, rev: lin(t, K.p9_pair1 + .5, .22), id: 'sc', blk: 'p9s' });
}

// ═════ P10 — kết: lưới trống, câu outro ═════
function P10(g, t) {
  g.fillStyle = P.page; g.fillRect(0, 0, W, H);
  const e = lin(t, K.o_empty0, K.o_empty1 - K.o_empty0);
  g.save(); g.fillStyle = P.g1; for (let c = 0; c < 12; c++) { const x = GX0 + c * (COLW + GUT), d = Math.abs(c - 5.5) / 5.5, k = clamp((e * 1.6 - (1 - d) * .6), 0, 1); const h = 1070 * (1 - ease(k)); g.fillRect(x, 232 + (1070 - h) / 2, COLW, h); } g.restore();
  g.save(); g.fillStyle = P.g2; g.globalAlpha = .5; for (let c = 0; c <= 12; c++) { const x = GX0 + c * (COLW + GUT) - (c ? GUT / 2 : 0); g.fillRect(Math.round(x) - .5, 232, 1, 1070); } g.restore();
  const W3 = TL.outroWords, lines = ['Follow kênh và', 'ấn thích để không', 'bỏ lỡ video mới!'], idx = [0, 3, 7];
  const ms = lines.map(s => measure(g, s, 84, 800)), size = (() => { const w100 = Math.max(...lines.map(s => { const m = measure(g, s, 100, 800); return m.r - m.l; })); return Math.floor(100 * (GW - 14) / w100 * 10) / 10; })();
  const mm = lines.map(s => measure(g, s, size, 800)), minL = Math.min(...mm.map(m => m.l)), maxR = Math.max(...mm.map(m => m.r)), x0 = CX - (minL + maxR) / 2, out = [];
  lines.forEach((s, li) => { const ws = s.split(' '); ws.forEach((w, wi) => { const pre = ws.slice(0, wi).join(' ') + (wi ? ' ' : ''), px = x0 + (wi ? measure(g, pre, size, 800).w : 0), r = lin(t, W3[idx[li] + wi], .22);
    const b = text(g, w, px, 640 + li * Math.round(size * 1.16), { size, wt: 800, origin: true, rev: r, id: `ow${li}_${wi}`, blk: 'out' }); out.push(b); }); });
  if (out.every(b => b && b.a >= .99)) { const l = out.map(b => b.x0), r = out.map(b => b.x1); REC.push({ id: 'blk:outro', text: lines.join(' / '), x0: Math.min(...l), x1: Math.max(...r), y0: Math.min(...out.map(b => b.y0)), y1: Math.max(...out.map(b => b.y1)), a: 1, grp: 'frame', blk: '', ctr: 540 }); }
  rule(g, 560, lin(t, TL.outroWords[0], .5), { th: 2, id: 'r0' });
  text(g, 'Giọng đọc tạo bằng TTS (AI)', GX0, 1236, { size: 30, wt: 500, rev: lin(t, K.tts0, .22), id: 'tts', blk: 'tts' });
}
const PAGES = [P1, P2, P3, P4, P5, P6, P7, P8a, P8b, P9, P10];
const pageAt = t => { let k = 0; for (let i = 0; i < 10; i++) if (t >= T.hs[i] + T.sw) k = i + 1; return k; };
const wipeAt = t => { for (let i = 0; i < 10; i++) if (t >= T.hs[i] && t < T.hs[i] + T.sw) return i; return -1; };
export const moving = t => wipeAt(t) >= 0;

export function renderFilm(g, t, o = {}) {
  resetRec(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.letterSpacing = '0px';
  const w = wipeAt(t);
  if (w >= 0) { PAGES[w](g, t); const k = ease(lin(t, T.hs[w], T.sw)), edge = H * (1 - k);
    g.save(); g.beginPath(); g.rect(0, edge, W, H - edge); g.clip(); PAGES[w + 1](g, t); g.restore();
    if (k > 0 && k < 1) { rect(g, 0, edge - 1, W, 3, P.ink); } }
  else PAGES[pageAt(t)](g, t);
  if (!o.nosub) { const c = TL.cues.find(c => c.burn && t >= c.t0 && t < c.t1); if (c) subtitle(g, c, t); }
}
export function textsAt(g, t) { renderFilm(g, t, {}); return REC.map(b => ({ ...b })); }

// ───── sự kiện âm thanh (foley) từ cùng mốc thời gian ─────
export function buildEvents() {
  const ev = [], E = (type, t, o = {}) => ev.push({ type, t: +t.toFixed(3), ...o });
  T.hs.forEach(h => E('paper', h, { d: T.sw }));
  const rev = (t0, v = 1) => E('clack', t0, { v });
  // P1
  E('clack', .06, { v: .8 }); E('thunk', .3); E('thunk', .5); E('hit', K.p1_pair0, { f: 1 }); E('tss', K.p1_bar1_0, { d: K.p1_bar1_1 - K.p1_bar1_0 }); E('tss', K.p1_bar2_0, { d: K.p1_bar2_1 - K.p1_bar2_0 });
  // P2
  [K.p2_l1, K.p2_l2, K.p2_l3, K.p2_chip1, K.p2_chip2, K.p2_chip3].forEach(rev); E('snap', K.p2_bars, { v: .9 }); E('tss', K.p2_ask0, { d: K.p2_ask1 - K.p2_ask0 }); E('thunk', K.p2_cnt);
  // P3
  E('knife', K.p3_hl0); T.ticks3.forEach(tt => E('tick', tt)); T.swap3.forEach(tt => E('snap', tt, { v: .8 })); E('knife', K.p3_stop);
  for (let k = 0; k < 9; k++) E('tick', K.p3_sweep0 + k * (K.p3_sweep1 - K.p3_sweep0) / 9); [K.p3_sub1, K.p3_sub2, K.p3_cap].forEach(rev);
  // P4
  rev(K.p4_head); for (let i = 1; i < 5; i++) E('knife', T.tierCut(i)); for (let i = 4; i >= 1; i--) E('snap', T.tierJoin(i), { v: .7 }); [K.p4_sub, K.p4_lg, K.p4_note].forEach(rev); E('thunk', K.p4_sub + .12);
  // P5
  E('glide', K.p5_shuf0, { d: K.p5_shuf1 - K.p5_shuf0, f0: 220, f1: 660 }); rev(K.p5_la); E('glide', K.p5_roll1_0, { d: K.p5_roll1_1 - K.p5_roll1_0, f0: 180, f1: 880 }); rev(K.p5_sub1 + .35); rev(K.p5_lb); E('glide', K.p5_roll2_0, { d: K.p5_roll2_1 - K.p5_roll2_0, f0: 180, f1: 300 }); rev(K.p5_note); rev(K.p5_scale);
  // P6
  [K.p6_l1, K.p6_l2, K.p6_l3].forEach(rev); E('tss', K.p6_axes, { d: .4 }); E('tss', K.p6_c0, { d: K.p6_c1 - K.p6_c0 }); E('thunk', K.p6_gap);
  // P7
  rev(K.p7_head); [[K.p7_a0, K.p7_a1], [K.p7_b0, K.p7_b1], [K.p7_c0, K.p7_c1], [K.p7_d0, K.p7_d1]].forEach(([a, b]) => { E('snap', b, { v: .8 }); }); E('snap', K.p7_band + .5, { v: .6 }); rev(K.p7_note);
  // P8
  E('snap', K.p8_hyb + .6, { v: .6 }); [K.p8_name, K.p8_t1, K.p8_t2, K.p8_t3, K.p8_fn1, K.p8b_name, K.p8b_t, K.p8b_fn].forEach(rev); T.runs8.forEach(tt => E('knife', tt)); E('snap', K.p8_one + .3, { v: .8 }); [0, .5, 1, 1.5].forEach(d => E('tick', K.p8_bs + d)); E('snap', K.p8b_vis + .6, { v: .6 });
  // P9
  [K.p9_s1, K.p9_s3, K.p9_s2, K.p9_pair1, K.p9_pair2].forEach(rev); E('snap', K.p9_pair1 + .6, { v: .7 }); E('snap', K.p9_pair2 + .6, { v: .7 });
  // P10
  E('knife', K.o_empty0); E('knife', K.o_empty0 + .3); TL.outroWords.forEach(tt => E('clack', tt, { v: .8 })); rev(K.tts0);
  return ev.sort((a, b) => a.t - b.t);
}
