// film.js — ALG-08 "Recursion có thể làm chương trình crash?" · hologram-hud · 1080×1920 · 24 fps
// render(t) thuần theo t; mọi mốc lấy từ timeline.json (K), số/code từ onscreen.json. Chữ nhãn là literal của storyboard.md ("Chữ trên màn hình").
import { W, H, CX, clamp, lerp, seg, eio, eo, hash, COL, rgb, UI, MONO, REC, resetRec, ink, text, codeBlock, plate, typed, rollStr, monoCentered,
  mkCam, wire, boxSegs, ringSegs, drawPad, planeSegs, fillPoly, lockBox, glitch, subtitle, bgGrid, vignette, chrome } from './engine.js';
let TL, ON, K;
export function setData(tl, on) { TL = tl; ON = on; K = tl.K; setSB(); }
export const dur = () => TL.dur;
const HOT = COL.hot, HUE = COL.hue, ACC = COL.acc, SOFT = [150, 205, 228];
const kfs = (t, A) => { if (t <= A[0][0]) return A[0][1]; for (let i = 1; i < A.length; i++) if (t <= A[i][0]) return lerp(A[i - 1][1], A[i][1], eio(seg(t, A[i - 1][0], A[i][0]))); return A[A.length - 1][1]; };
// một phần tử màu ấm tại một thời điểm: ấm trong [t0, t0+hold], chớp trắng 3 khung đầu
const accOf = (t, t0, hold = .9) => (t >= t0 && t < t0 + hold) ? (t - t0 < 3 / 24 ? [255, 255, 255] : ACC) : null;

// ───────────────── bảng chữ ─────────────────
function tag(g, s, a = 1, o = {}) {
  const font = `500 30px ${UI}`, m = ink(g, s, font, .6), w = Math.ceil(m.r - m.l) + 44;
  plate(g, w, 262, 306, { a, id: 'tag', bd: .45, dash: !!o.dash, col: o.col }); text(g, s, CX, 262 + 31, { size: 30, wt: 500, ls: .6, col: o.col || SOFT, a, id: 'tag_t', plate: 'tag' });
}
// bảng nhiều dòng; r: {s,size,wt,fam,col,a,gap,fn(yb,a)}; trả y1
function rowsPlate(g, id, y0, rows, o = {}) {
  const w = o.w || 720, padY = o.padY ?? 17, a = o.a ?? 1; let y = y0 + padY; const L = [];
  for (const r of rows) { const sz = r.size || 30, lh = Math.round(sz * (r.lh || 1.3)); L.push({ r, yb: Math.round(y + sz * .98) }); y += lh + (r.gap || 0); }
  const y1 = Math.round(y + padY - 2); plate(g, w, y0, y1, { a, id, col: o.col, dash: o.dash, bd: o.bd });
  L.forEach(({ r, yb }, i) => { const ra = a * (r.a ?? 1); if (ra <= .01) return; if (r.fn) r.fn(yb, ra); else if (r.s) text(g, r.s, CX, yb, { size: r.size || 30, wt: r.wt || 500, fam: r.fam, col: r.col || HOT, a: ra, ls: r.ls, id: id + '_' + i, plate: id }); });
  return y1;
}
// chữ gồm nhiều đoạn (đoạn có màu riêng), cùng font mono; căn theo hợp nét mực. Trả hộp từng đoạn
function runs(g, parts, ctr, yb, o) {
  const size = o.size || 36, font = `${o.wt || 500} ${size}px ${MONO}`, ls = 1, full = parts.map(p => p.s).join(''), m = ink(g, full, font, ls);
  const x0 = ctr - (m.l + m.r) / 2 - (m.l - m.l); let x = x0 - 0; const boxes = []; let off = 0;
  g.save(); g.font = font; g.letterSpacing = ls + 'px'; g.textAlign = 'left'; g.textBaseline = 'alphabetic';
  const adv = m.w / full.length;
  for (const p of parts) { const w = adv * p.s.length; g.fillStyle = rgb(p.col || HOT, (o.a ?? 1) * (p.a ?? 1)); if (p.glow) { g.shadowColor = rgb(p.glow, .9); g.shadowBlur = 16; } else g.shadowBlur = 0;
    g.fillText(p.s, x0 + off, yb); boxes.push([x0 + off + m.l * 0, x0 + off + w]); off += w; }
  g.restore();
  REC.push({ id: o.id || full, text: full, x0: x0 + m.l, x1: x0 + m.r, y0: yb - m.a, y1: yb + m.d, a: o.a ?? 1, grp: 'txt', plate: o.plate || '', ctr: 540 });
  return { boxes, y0: yb - m.a, y1: yb + m.d, x0: x0 + m.l, x1: x0 + m.r };
}
function codePlate(g, id, y0, lines, o = {}) {
  const size = 34, step = 44, padY = 24, a = o.a ?? 1, y1 = y0 + padY * 2 + (lines.length - 1) * step + 34;
  plate(g, o.w || 720, y0, y1, { a, id, col: o.col, bd: o.bd }); codeBlock(g, lines, CX, y0 + padY + 30, step, { size, hot: o.hot, a, id, plate: id, lineA: o.lineA }); return y1;
}
const chk = (g, cx, cy, s, col, a) => { g.save(); g.strokeStyle = rgb(col, a); g.lineWidth = 4; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); g.moveTo(cx - s * .5, cy); g.lineTo(cx - s * .12, cy + s * .4); g.lineTo(cx + s * .5, cy - s * .4); g.stroke(); g.restore(); };

// ───────────────── cảnh (bảng chữ theo nhịp) ─────────────────
let SB;
const setSB = () => { SB = [0, 6.6, 12.4, 19.3, 27.7, 35.5, 42.75, 47.6, K.nine_in, K.ten_in, K.out0 - .075, 999]; };   // đầu cảnh; quét (sweep) quanh mỗi ranh
const SWD = [-.2, .3];
function sweepOf(t) { for (let i = 1; i < SB.length - 1; i++) { const b = SB[i], a0 = b + SWD[0], a1 = b + SWD[1]; if (t >= a0 && t <= a1) return { i, k: eio((t - a0) / (a1 - a0)) }; } return null; }
const sceneAt = t => { let s = 0; for (let i = 0; i < SB.length - 1; i++) if (t >= SB[i]) s = i; return s; };
export const moving = t => !!sweepOf(t);

const C = () => ON.code;
const SC = [];
// S1 · hook: đủ thông tin từ frame 0
SC[0] = (g, t) => {
  tag(g, 'FACT [E1 B, D]');
  let y = rowsPlate(g, 'title', 322, [{ s: 'Recursion có thể làm', size: 46, wt: 600 }, { s: 'chương trình crash?', size: 46, wt: 600 }], { padY: 15 });
  y = codePlate(g, 'code1', y + 14, C().ok);
  const c1 = accOf(t, K.lock1, .7), c2 = accOf(t, K.lock2, 99);
  const y1a = y + 14, y1b = y1a + 72, y2a = y1b + 12, y2b = y2a + 72;
  plate(g, 720, y1a, y1b, { id: 'res1' }); plate(g, 720, y2a, y2b, { id: 'res2' });
  const r1 = runs(g, [{ s: 'total(100) = ' }, { s: String(ON.v100), col: c1 || HOT, glow: c1 }], CX, y1a + 48, { size: 36, id: 'res1_t', plate: 'res1' });
  const r2 = runs(g, [{ s: 'total(100000) → ' }, { s: 'RecursionError', col: c2 || HOT, glow: c2 }], CX, y2a + 48, { size: 36, id: 'res2_t', plate: 'res2' });
  const pad = 14;
  lockBox(g, [r1.boxes[1][0] - pad, y1a + 10, r1.boxes[1][1] + pad, y1b - 10], t, K.lock1, K.lock1 + 1.3);
  lockBox(g, [r2.boxes[1][0] - pad, y2a + 10, r2.boxes[1][1] + pad, y2b - 10], t, K.lock2, K.lock2 + 99);
  rowsPlate(g, 'micro', y2b + 14, [{ s: 'Python 3.9.6 (CPython)', size: 30 }, { s: 'kết quả do code chạy ra', size: 30, col: SOFT }], { padY: 14 });
};
// S2 · chồng khối: lời gọi mới chiếm thêm một chỗ
SC[1] = (g, t) => {
  tag(g, 'FACT [S1 gián tiếp, E1 B, C]');
  const hp = clamp(1 - Math.abs(t - K.hotplus) / .6, 0, 1);
  rowsPlate(g, 'plus', 330, [{ fn: (yb, a) => runs(g, [{ s: 'n + total(n - 1)', col: hp > 0 ? HOT : [200, 236, 250], glow: hp > 0 ? HUE : null }], CX, yb, { size: 40, a, id: 'plus_t', plate: 'plus' }), size: 40 },
    { s: 'phép cộng chờ kết quả gọi bên dưới', size: 30, col: SOFT, gap: 4 }, { s: 'ví dụ minh hoạ n = 3', size: 30, col: [120, 170, 195] }]);
};
// S3 · trả ngược; thiếu điều kiện dừng
SC[2] = (g, t) => {
  tag(g, 'FACT [E1 B, C]');
  const bad = t >= K.bad_in;
  if (!bad) {
    const hs = clamp(1 - Math.abs(t - (K.lockstop + .25)) / .9, 0, 1) * seg(t, K.hotstop0 - .1, K.hotstop0 + .1), hot = i => (i === 1 || i === 2) ? (t >= K.hotstop0 && t < K.ret0 + .2 ? 1 : 0) : 0;
    const y = codePlate(g, 'code3', 330, C().ok, { hot });
    const rl = rollStr('0 → 1 → 3 → 6', t, 0, 0);   // chuỗi đích (số chỉ khoá lần lượt)
    const slots = [[K.ret0, '0'], [K.ret1, '1'], [K.ret2, '3'], [K.ret3, '6']];
    plate(g, 720, y + 14, y + 14 + 76, { id: 'chips' });
    const shown = ['0', ' → ', '1', ' → ', '3', ' → ', '6'], parts = [];
    slots.forEach(([tl, v], i) => { const ac = accOf(t, tl, .55); const on = t >= tl - .0; const scr = String(Math.floor(hash(i + 3, Math.floor(t * 24)) * 10)); if (i) parts.push({ s: ' → ', col: SOFT, a: t >= tl ? 1 : .22 }); parts.push({ s: on ? v : (t >= tl - .25 ? scr : v), col: ac || HOT, a: t >= tl - .25 ? 1 : .22, glow: ac }); });
    const r = runs(g, parts, CX, y + 14 + 52, { size: 40, id: 'chips_t', plate: 'chips' });
    slots.forEach(([tl], i) => lockBox(g, [r.boxes[i * 2][0] - 10, y + 14 + 12, r.boxes[i * 2][1] + 10, y + 14 + 64], t, tl, tl + .55));
  } else {
    const y = codePlate(g, 'code3b', 330, C().bad, { a: seg(t, K.bad_in, K.bad_in + .2) });
    rowsPlate(g, 'nostop', y + 14, [{ s: 'thiếu điều kiện dừng', size: 30, col: HOT }], { a: seg(t, K.bad_in + .15, K.bad_in + .4) });
  }
};
// S4 · giới hạn mặc định
SC[3] = (g, t) => {
  tag(g, 'FACT [S1, S3, S2, E1 A, C]');
  const a1 = seg(t, K.lim_in, K.lim_in + .15), s0 = 'sys.getrecursionlimit()', lock = rollStr(String(ON.limit), t, K.roll0, .09), lk = K.lock1000;
  const ac = accOf(t, lk - .0, 99) && t < K.err_in - .1 ? accOf(t, lk, 99) : null;
  let y = rowsPlate(g, 'lim', 330, [
    { fn: (yb, a) => text(g, typed(s0, t, K.lim_in, K.lim_in + .7), CX, yb, { size: 34, wt: 400, fam: MONO, col: [200, 236, 250], a, id: 'lim_c', plate: 'lim', noCtr: t < K.lim_in + .7 }), size: 34, a: a1 },
    { fn: (yb, a) => { if (t < K.roll0 - .05) return; const fin = '→ ' + String(ON.limit); const sh = '→ ' + lock.str; const b = monoCentered(g, sh, fin, CX, yb, { size: 64, col: ac || HOT, glow: ac, a }); REC.push({ id: 'lim_v', text: fin, x0: b.x0, x1: b.x1, y0: b.y0, y1: b.y1, a, grp: 'txt', plate: 'lim', ctr: lock.done ? 540 : null }); }, size: 64, lh: 1.25, a: a1 }], { a: a1 });
  const cap = seg(t, K.cap_in, K.cap_in + .2), note = seg(t, K.note_in, K.note_in + .2);
  y = rowsPlate(g, 'cap', y + 12, [{ s: 'giới hạn mặc định của CPython', size: 30, col: HOT, a: cap }, { s: 'giới hạn này ngăn đệ quy vô hạn', size: 30, col: SOFT, a: note, gap: 0 }, { s: 'làm tràn C stack', size: 30, col: SOFT, a: note }], { a: seg(t, K.cap_in, K.cap_in + .15) * (t > K.err_in ? 1 : 1) });
  const ea = seg(t, K.err_in, K.err_in + .12);
  if (ea > 0) rowsPlate(g, 'err', y + 12, [{ s: 'RecursionError:', size: 36, wt: 500, fam: MONO, col: ACC, a: 1 }, { s: ON.errC, size: 30, wt: 400, fam: MONO, col: [230, 240, 245] }], { a: ea, col: ACC, bd: .8 });
  lockBox(g, [CX - 150, 330 + 8, CX + 150, 330 + 156], t, lk, lk + .9);
};
// S5 · try / except
SC[4] = (g, t) => {
  tag(g, 'FACT [S2, E1 C]');
  const hot = i => (i === 2 && t >= K.catch && t < K.catch + 2.6) ? 1 : 0;
  let y = codePlate(g, 'code5', 330, ['try:', '    total_bad(10)', 'except RecursionError:'], { hot, a: seg(t, K.code5_in, K.code5_in + .25) });
  y = rowsPlate(g, 'inh', y + 12, [{ s: 'RecursionError kế thừa RuntimeError', size: 30, col: SOFT }], { a: seg(t, K.code5_in + .4, K.code5_in + .7) });
  const okA = seg(t, K.ok_in, K.ok_in + .2), t1 = accOf(t, K.tier1, .7);
  y = rowsPlate(g, 'ok', y + 12, [{ s: 'giới hạn mặc định: máy không sập', size: 34, wt: 600, col: HOT, a: okA }], { a: okA, col: HUE, bd: .9 });
  rowsPlate(g, 'tiers', y + 12, [{ s: 'không bắt → chương trình dừng với lỗi', size: 30, col: t1 || HOT, a: seg(t, K.tier1, K.tier1 + .2) }, { s: 'bắt được → chạy tiếp', size: 30, col: SOFT, a: seg(t, K.tier1 + .5, K.tier1 + .7) }], { a: seg(t, K.tier1, K.tier1 + .2) });
  lockBox(g, [CX - 246, 330 + 24 + 88 - 6, CX + 246, 330 + 24 + 88 + 44 - 4], t, K.catch, K.catch + 2.0);
};
// S6 · đúng nhưng quá sâu
SC[5] = (g, t) => {
  tag(g, 'FACT [E1 B, C, D, S1]');
  const ea = accOf(t, K.err6, 99), chkA = seg(t, K.chk, K.chk + .2);
  let y = rowsPlate(g, 'six', 330, [
    { fn: (yb, a) => runs(g, [{ s: 'total(100000)' }], CX, yb, { size: 40, a, id: 'six_t', plate: 'six' }), size: 40 },
    { fn: (yb, a) => { const s = 'có điều kiện dừng', m = ink(g, s, `500 30px ${UI}`, .4), tw = m.r - m.l, gx0 = CX - (24 + 14 + tw) / 2; text(g, s, gx0 + 38 + tw / 2, yb, { size: 30, col: HOT, a, id: 'six_c', plate: 'six', noCtr: true }); chk(g, gx0 + 12, yb - 9, 24, HUE, a); }, size: 30, a: chkA },
    { fn: (yb, a) => runs(g, [{ s: 'vẫn ' , col: SOFT }, { s: 'RecursionError', col: ea || HOT, glow: ea }], CX, yb, { size: 34, a, id: 'six_e', plate: 'six' }), size: 34, a: seg(t, K.err6, K.err6 + .15) }]);
  const kk = seg(t, K.n100k - .35, K.n100k + .45), cnt = kk >= 1 ? 100000 : Math.round(100000 * kk * kk * kk), ra = seg(t, K.n100k - .4, K.n100k - .2);   // đếm tăng đơn điệu, không số 0 đầu
  y = rowsPlate(g, 'deep', y + 12, [
    { fn: (yb, a) => { const fin = 'cỡ 100000 lời gọi lồng nhau', b = monoCentered(g, 'cỡ ' + cnt + ' lời gọi lồng nhau', fin, CX, yb, { size: 30, a, col: HOT }); REC.push({ id: 'deep_t', text: fin, x0: b.x0, x1: b.x1, y0: b.y0, y1: b.y1, a, grp: 'txt', plate: 'deep', ctr: kk >= 1 ? 540 : null }); }, size: 30, a: ra },
    { s: 'vượt xa', size: 30, col: SOFT, a: ra }, { s: 'giới hạn ≈ 1000', size: 30, col: HOT, a: ra }], { a: ra });
  rowsPlate(g, 'two', y + 12, [{ s: 'hai nguyên nhân khác nhau:', size: 30, col: SOFT }, { s: 'thiếu điều kiện dừng · dữ liệu quá sâu', size: 30 }], { a: seg(t, K.two, K.two + .2) });
};
// S7 · vòng lặp
SC[6] = (g, t) => {
  tag(g, 'FACT [E1 F, I]');
  const wl = (t >= K.whileHot && t < K.lock7 + .6) ? 1 : 0;
  let y = codePlate(g, 'code7', 330, C().loop, { hot: i => i === 2 ? wl : 0, a: seg(t, K.seven_in, K.seven_in + .25) });
  const rl = rollStr(String(ON.big), t, K.roll7, .06), ac = accOf(t, K.lock7, .9), ra = seg(t, K.roll7 - .2, K.roll7);
  const pre = 'total(100000) = ', fin = pre + ON.big, y0 = y + 14;
  plate(g, 720, y0, y0 + 76, { id: 'res7', a: ra });
  let rb = null; if (ra > 0) { const sh = t >= K.roll7 ? rl.str : '0'.repeat(String(ON.big).length); rb = runs(g, [{ s: pre }, { s: sh, col: ac || HOT, glow: ac }], CX, y0 + 50, { size: 36, a: ra, id: 'res7_t', plate: 'res7' }); }
  if (rb) lockBox(g, [rb.boxes[1][0] - 12, y0 + 8, rb.boxes[1][1] + 12, y0 + 68], t, K.lock7, K.lock7 + .8);
  rowsPlate(g, 'note7', y0 + 76 + 12, [{ s: 'cũng có thể dùng list làm stack riêng:', size: 30, col: SOFT }, { s: `cùng kết quả (${ON.big})`, size: 30, col: HOT }], { a: seg(t, K.note7, K.note7 + .2) });
};
// S8 · tail call
SC[7] = (g, t) => {
  tag(g, 'FACT [E1 G, S5, S6, S8]');
  let y = codePlate(g, 'code8', 330, C().tail, { a: seg(t, K.eight_in, K.eight_in + .25) });
  const ea = accOf(t, K.err8, 99) && t < K.tier1_8 ? accOf(t, K.err8, 99) : (t < K.tier1_8 ? null : null), ra = seg(t, K.err8, K.err8 + .12);
  const y1 = y + 12; plate(g, 720, y1, y1 + 66, { id: 'res8', a: ra });
  if (ra > 0) runs(g, [{ s: 'total(100000, 0) → ' }, { s: 'RecursionError', col: ea || HOT, glow: ea }], CX, y1 + 44, { size: 32, a: ra, id: 'res8_t', plate: 'res8' });
  y = y1 + 66;
  y = rowsPlate(g, 'tier2', y + 12, [{ s: 'hiện tại CPython chưa có', size: 30, col: HOT }, { s: 'tail call optimization (docs 3.14, S8)', size: 30, col: HOT }], { a: seg(t, K.tier2_8, K.tier2_8 + .2) });
  const tq = seg(t, K.tier1_8, K.tier1_8 + .2);
  rowsPlate(g, 'tier1', y + 12, [{ s: 'lý do 2009 của Guido (blog)', size: 30, col: HOT, a: tq }, { s: 'TRE is incompatible with', size: 30, fam: MONO, wt: 400, col: [220, 236, 245], a: seg(t, K.tier1_8 + .2, K.tier1_8 + .5) }, { s: 'nice stack traces.', size: 30, fam: MONO, wt: 400, col: [220, 236, 245], a: seg(t, K.tier1_8 + .2, K.tier1_8 + .5) }, { s: 'Guido van Rossum · Neopythonic · 2009', size: 30, col: [120, 170, 195], a: seg(t, K.tier1_8 + .4, K.tier1_8 + .7) }], { a: tq, dash: true });
};
// S9 · quan điểm
SC[8] = (g, t) => {
  tag(g, 'OPINION', 1, { dash: true, col: SOFT });
  const y = rowsPlate(g, 'op', 330, [{ s: 'Đệ quy không xấu', size: 52, wt: 600, a: seg(t, K.nine_in + .25, K.nine_in + .5) }, { s: 'đổi khi độ sâu có thể lớn', size: 44, wt: 500, col: SOFT, a: seg(t, K.row2_9, K.row2_9 + .2) }], { dash: true, col: SOFT, padY: 20, a: seg(t, K.nine_in, K.nine_in + .2) });
  rowsPlate(g, 'oplab', y + 12, [{ s: 'quan điểm của tác giả video', size: 30, col: SOFT }], { dash: true, col: SOFT, a: seg(t, K.nine_in + .1, K.nine_in + .35) });
};
// S10 · chốt
SC[9] = (g, t) => {
  tag(g, 'FACT [S1, S3, E1]');
  const a1 = seg(t, K.l1, K.l1 + .2), a2 = seg(t, K.l2, K.l2 + .2), a3 = seg(t, K.l3, K.l3 + .2), a4 = seg(t, K.l4, K.l4 + .2);
  const c2 = accOf(t, K.l2 + .05, .9), c3 = accOf(t, K.l3 + .05, 99) && t < K.hook_in ? accOf(t, K.l3 + .05, 99) : null;
  let y = rowsPlate(g, 'tk', 330, [{ s: 'Mỗi lời gọi chiếm', size: 40, wt: 600, a: a1, lh: 1.18 }, { s: 'một chỗ trên stack', size: 40, wt: 600, a: a1 },
    { fn: (yb, a) => runs(g, [{ s: 'CPython mặc định ≈ ' }, { s: '1000', col: c2 || HOT, glow: c2 }], CX, yb, { size: 38, a, id: 'tk_2', plate: 'tk' }), size: 38, a: a2 },
    { fn: (yb, a) => runs(g, [{ s: 'vượt → ' }, { s: 'RecursionError', col: c3 || HOT, glow: c3 }], CX, yb, { size: 38, a, id: 'tk_3', plate: 'tk' }), size: 38, a: a3 }], { padY: 20 });
  y = rowsPlate(g, 'tk2', y + 12, [{ s: 'điều kiện dừng đúng chưa đủ', size: 30, col: SOFT }, { s: 'nếu dữ liệu quá sâu', size: 30, col: SOFT }], { a: a4 });
  const ha = seg(t, K.hook_in, K.hook_in + .25);
  if (ha > 0) {
    const f1 = 'total(100) = ' + ON.v100, f2 = 'RecursionError', font = `400 30px ${MONO}`, m1 = ink(g, f1, font, 1), m2 = ink(g, f2, font, 1), w1 = m1.w + 40, w2 = m2.w + 40, gap = 16, tot = w1 + w2 + gap, x1c = CX - tot / 2 + w1 / 2, x2c = CX + tot / 2 - w2 / 2, yy = y + 14;
    const cacc = accOf(t, K.hook_in + .05, 1.2);
    for (const [xc, w, s, col, id] of [[x1c, w1, f1, HOT, 'h1'], [x2c, w2, f2, cacc || SOFT, 'h2']]) {
      g.save(); g.fillStyle = `rgba(3,10,16,${.9 * ha})`; g.fillRect(xc - w / 2, yy, w, 60); g.strokeStyle = rgb(HUE, .55 * ha); g.lineWidth = 1; g.strokeRect(xc - w / 2 + .5, yy + .5, w - 1, 59); g.restore();
      REC.push({ id: id + '_p', text: '', x0: xc - w / 2, x1: xc + w / 2, y0: yy, y1: yy + 60, a: ha, grp: 'plate', plate: id, ctr: null });
      text(g, s, xc, yy + 40, { size: 30, wt: 400, fam: MONO, col, a: ha, id, plate: id, noCtr: true });
    }
    REC.push({ id: 'hooks', text: '', x0: CX - tot / 2, x1: CX + tot / 2, y0: yy, y1: yy + 60, a: ha, grp: 'cluster', plate: '', ctr: 540 });
  }
};
// outro
SC[10] = (g, t) => {
  const a = seg(t, K.out0, K.out0 + .3), words = ON.outro.split(' ');
  const L = ['Follow kênh và ấn thích', 'để không bỏ lỡ video mới!'];
  rowsPlate(g, 'outro', 640, L.map(s => ({ s, size: 46, wt: 600 })), { a, padY: 24 });
  const ta = seg(t, K.tts0, K.tts0 + .3);
  rowsPlate(g, 'tts', 640 + 166 + 14, [{ s: 'Giọng đọc tạo bằng TTS (AI)', size: 30, col: SOFT }], { a: ta, padY: 12 });
};

// ───────────────── khung dây ─────────────────
const HT = 430;
const slabGeo = (N, ht = HT) => { const pitch = Math.min(120, ht / Math.max(N, 1)); return { pitch, h: pitch * .74 }; };
// vẽ một chồng tấm. st: {gs, N (thực), a, per(i)->{a,hot,p}, labels(i)->rows|null, geoN}
function stack(g, cam, t, st) {
  const N = st.N, { pitch, h } = slabGeo(st.geoN ?? Math.max(N, 4), st.ht), gs = st.gs ?? 1, n = Math.ceil(N - 1e-6), plates = [];
  for (let i = 0; i < n; i++) {
    const p = clamp(N - i, 0, 1), o = st.per ? st.per(i, p) : {}, a = (o.a ?? 1) * (st.a ?? 1); if (a <= .01) continue;
    const y0 = i * pitch + (o.dy || 0), y1 = y0 + h, segs = boxSegs(cam, 0, y0, y1, 170, 70, gs, o.p ?? p);
    wire(g, segs, { a: a * (o.dim ?? 1), w: pitch * gs < 30 ? 1.2 : 1.6, col: o.col }); if (o.hot) wire(g, segs, { a: o.hot * a, hot: true, w: 2 });
    if (st.labels) { const rows = st.labels(i, p); if (rows) plates.push({ i, rows, a, yc: cam.proj(0, (y0 + y1) / 2 * gs, 70 * gs)[1], o }); }
  }
  for (const pl of plates) {
    const nr = pl.rows.length, hh = nr === 1 ? 56 : 88, y0 = Math.round(pl.yc - hh / 2);
    plate(g, 270, y0, y0 + hh, { a: pl.a * .95, id: 'slab' + pl.i, bd: .7 });
    pl.rows.forEach((r, k) => text(g, r.s, CX, nr === 1 ? y0 + 38 : y0 + 36 + k * 36, { size: r.size || 32, wt: 500, fam: r.fam || MONO, col: r.col || HOT, a: pl.a * (r.a ?? 1), id: 'slab' + pl.i + '_' + k, plate: 'slab' + pl.i, ls: r.fam === UI ? .4 : 1 }));
  }
  return { pitch, h, topY: Math.max(0, n - 1) * pitch + h };
}
function dots(g, pts, a, col) { const V = []; for (const [p, s] of pts) { V.push([p[0] - s, p[1], p[0] + s, p[1], 1], [p[0], p[1] - s, p[0], p[1] + s, 1]); } wire(g, V, { a, col, w: 1.4 }); }

const baseK = () => [[0, 1215], [5.9, 1215], [6.7, 1245], [18.3, 1245], [19.6, 1262], [42, 1262], [43, 1245], [K.nine_in - 1.9, 1245], [K.nine_in, 1262], [K.ten_in, 1262], [K.ten_in + 1.6, 1250], [K.down0 - .875, 1250], [K.out0 + .625, 1235]];
const zoomK = () => [[0, 1], [6.5, 1], [7.2, 1.2], [16.3, 1.2], [17.6, 1], [42.4, 1], [43.2, 1.3], [47.5, 1.3], [48.2, 1.0], [K.nine_in - .075, 1.0], [K.nine_in + .325, 1.2], [K.ten_in - .175, 1.2], [K.ten_in + .625, 1.3], [K.down0 - .875, 1.3]];
function wireframe(g, t) {
  const yaw = t >= K.beat9 - .3 && t < K.beat10 + .2 ? .12 * (t - K.beat9 + .3) - .35 : .10 * Math.sin(t * .33);
  let baseY = kfs(t, baseK()); if (t >= K.slam && t < K.slam + .25) baseY += 7 * Math.sin((t - K.slam) * 90) * (1 - (t - K.slam) / .25);
  if (t >= K.glitch && t < K.glitch + .15) baseY += 5 * Math.sin((t - K.glitch) * 120);
  const cam = mkCam({ yaw, pitch: .42 + .015 * Math.sin(t * .2), dist: 1500, f: 1500 * kfs(t, zoomK()), baseY });
  const down = seg(t, K.down0, K.down0 + .8), dnA = 1 - .88 * down;     // power-down: chỉ còn bệ sáng
  const outro = t >= K.out0 - .2;
  drawPad(g, cam, t, { a: outro ? .9 : 1, R: 330 });
  // ── S1 mini
  if (t < K.erase1) {
    const a = 1 - seg(t, K.erase0, K.erase1);
    stack(g, cam, t, { N: 3, geoN: 4, gs: .55, a, per: (i) => ({ p: 1, hot: Math.max(0, 1 - Math.abs(t - (K.lock1 + .1)) / .4) * (i === 2 ? 1 : 0) }) });
    return;
  }
  // ── S2
  if (t < K.code3_in + .4 && t >= K.erase1 - .1) {
    const b = [K.scan0, K.sp2, K.sp3, K.sp4], w = [K.wait1, K.wait2, K.wait3];
    const N = (t >= b[3] ? 4 : t >= b[2] ? 3 : t >= b[1] ? 2 : 1);
    const per = (i) => { const born = b[i], p = seg(t, born, born + (i ? .3 : .6)), wait = i < 3 ? seg(t, w[i], w[i] + .25) : 0; return { p, dim: 1 - .5 * wait, hot: Math.max(0, 1 - (t - born) / .5) * (i ? 1 : 0) + (i === 3 && t >= K.stackbox && t < K.stackbox + .5 ? .7 : 0) * 0 }; };
    const labels = (i, p) => p < .5 ? null : [{ s: `total(${3 - i})` }].concat(i < 3 && t >= w[i] + .1 ? [{ s: 'chờ', fam: UI, size: 30, col: SOFT, a: seg(t, w[i] + .1, w[i] + .3) }] : []);
    const sp = scanPlane(g, cam, t, K.scan0, K.scan1, 520);
    const r = stack(g, cam, t, { N: 4, geoN: 4, per: (i) => { const o = per(i); return { ...o, a: (t >= b[i] ? 1 : 0) }; }, labels });
    if (t >= K.stackbox && t < K.stackbox + .6) { const k = seg(t, K.stackbox, K.stackbox + .6); const [x0, y0] = cam.proj(-190, r.topY + 10, 80), [x1, y1] = cam.proj(190, -8, 80); lockBox(g, [x0, y0, x1, y1], t, K.stackbox, K.stackbox + .6); }
    for (let i = 0; i < 4; i++) if (t >= b[i] && t < b[i] + .6 && i) { const [x0, y0] = cam.proj(-186, (i * slabGeo(4).pitch) + slabGeo(4).h + 6, 80), [x1, y1] = cam.proj(186, i * slabGeo(4).pitch - 6, 80); lockBox(g, [x0, y0, x1, y1], t, b[i], b[i] + .6); }
    return;
  }
  // ── S3 (trả ngược) → regrow
  if (t < K.regrow0) {
    const ret = [K.ret0, K.ret1, K.ret2, K.ret3], vals = ON.trace, G = slabGeo(4);
    const gone = i => (i === 3 ? seg(t, ret[0] + .2, ret[0] + .5) : i === 2 ? seg(t, ret[1] + .2, ret[1] + .5) : i === 1 ? seg(t, ret[2] + .2, ret[2] + .5) : 0);
    const labels = (i) => { const nm = { s: `total(${3 - i})` }; const rv = [3, 2, 1, 0].map((_, k) => 0); const idx = 3 - i; // i=3 → total(0)
      const rt = ret[idx] ?? 1e9; const shown = t >= rt - .0; return shown ? [nm, { s: `= ${vals[3 - i]}`, col: ACC === 0 ? HOT : HOT }] : [nm, { s: 'chờ', fam: UI, size: 30, col: SOFT }]; };
    const per = i => ({ a: 1 - gone(i), dy: gone(i) * 40, dim: t >= ret[3 - i] ? 1 : .55, hot: i === 3 && t >= K.lockstop && t < K.lockstop + .6 ? 1 - (t - K.lockstop) / .6 : 0 });
    const r = stack(g, cam, t, { N: 4, geoN: 4, per, labels: (i) => (1 - gone(i)) > .5 ? labels(i) : null });
    if (t >= K.lockstop && t < K.lockstop + .9) { const [x0, y0] = cam.proj(-186, 3 * G.pitch + G.h + 6, 80), [x1, y1] = cam.proj(186, 3 * G.pitch - 6, 80); lockBox(g, [x0, y0, x1, y1], t, K.lockstop, K.lockstop + .9); }
    return;
  }
  // ── regrow + S4 + S5
  if (t < K.beat6 - .6) {
    const A = K.regrow0, Nr = t < 18.375 ? lerp(1, 8.5, seg(t, A, 18.375)) : t < K.slam ? lerp(8.5, 36, eio(seg(t, 18.375, K.slam))) : 36;
    const over = t >= K.over0 ? (t < K.glitch ? eio(seg(t, K.over0, K.over0 + 1.0)) * 8 : (t < K.glitch + .05 ? 8 : 0)) : 0;
    const Ntot = Nr + over, G = slabGeo(36), geo = Ntot > 5 ? slabGeo(Math.max(Ntot > 36 ? 36 : Ntot, 4)) : slabGeo(4);
    const limY = 36 * (HT / 36) + 3, accOn = t >= K.lock1000 && t < K.err_in - .05;
    const ringCol = accOn ? ACC : HUE;
    const per = i => ({ hot: (t >= K.over0 && i >= 36) ? .9 : (t >= K.catch && t < K.catch + 1.5 && i >= 30 ? .5 : 0), a: 1, p: 1 });
    const r = stack(g, cam, t, { N: Ntot, geoN: Ntot > 5 ? 36 : 4, per, labels: t < K.regrow0 + .6 ? () => null : null });
    // mặt phẳng giới hạn
    if (t >= K.slam) {
      const drop = t < K.slam + .25 ? eo(1 - (t - K.slam) / .25) : 0, y = limY + drop * 600, P = planeSegs(cam, y, 330, 190, 1, 6);
      const warn = (t >= K.over0 && t < K.glitch) ? .5 + .5 * Math.sin((t - K.over0) * 24) : 0;
      wire(g, P.segs, { a: .95, col: ringCol, w: 2 }); if (t < K.slam + .4) { fillPoly(g, P.poly, HOT, .25 * (1 - (t - K.slam) / .4)); wire(g, ringSegs(cam, 330 * (1 + 1.6 * (t - K.slam) / .4), limY, 64), { a: .8 * (1 - (t - K.slam) / .4), hot: true }); }
      fillPoly(g, P.poly, ringCol, .07 + .1 * warn);
    }
    // gói lỗi chạy dọc hai thước hai bên vào except (S5)
    if (t >= K.pk0 && t < K.catch + .2) {
      const k = eio(seg(t, K.pk0, K.catch)), y0 = baseY - 480, y1 = 330 + 24 + 88 + 20;
      for (const sx of [-1, 1]) { const x = CX + sx * 372, yy = lerp(y0, y1, k); wire(g, [[x, lerp(y0, yy, 0), x, yy, 1]], { a: .35, hot: false }); dots(g, [[[x, yy], 9]], 1, ACC); wire(g, [[x, y1, x + (-sx) * 28 * 0, y1, 0]], { a: 0 }); }
      // nhánh vào hai đầu dòng except
      const s = seg(t, K.catch - .3, K.catch); if (s > 0) for (const sx of [-1, 1]) wire(g, [[CX + sx * 372, y1, lerp(CX + sx * 372, CX + sx * 235, s), y1, 1]], { a: .8, col: ACC });
    }
    return;
  }
  // ── S6: kéo ra → cột 100000
  if (t < K.seven_in - .4) {
    const gs = kfs(t, [[K.beat5_end + .1, 1], [37.3, .09]]), Ng = 36, colH = 5200;
    const tall = eio(seg(t, K.tall0, K.tall1)), hot6 = Math.max(0, 1 - Math.abs(t - (K.over6 + .15)) / .5);
    stack(g, cam, t, { N: Ng, geoN: 36, gs, a: 1 });
    const limY = (36 * (HT / 36) + 3);
    const P = planeSegs(cam, limY, 330, 190, gs, 4); wire(g, P.segs, { a: .9, w: 1.6 }); fillPoly(g, P.poly, HUE, .12);
    if (tall > 0) {
      const hh = colH * tall, ring = []; for (let y = 500; y < hh; y += 500) ring.push(...boxSegs(cam, 0, y, y + 1, 1000, 500, gs).slice(0, 4));
      wire(g, boxSegs(cam, 0, 0, hh, 1000, 500, gs), { a: .9, w: 1.6 }); wire(g, ring, { a: .4, dash: [6, 8], w: 1.1 }); if (hot6 > 0) wire(g, boxSegs(cam, 0, limY * 2, hh, 1000, 500, gs), { a: hot6, hot: true, w: 2.2 });
    }
    return;
  }
  // ── S7: một tấm + vòng lặp, hologram đặc một lần
  if (t < K.eight_in - .3) {
    const gs = kfs(t, [[K.beat6_end - .5, .09], [K.seven_in, 1]]), G = slabGeo(4), grow = seg(t, K.seven_in - .1, K.seven_in + .4);
    const sol = t >= K.solid ? 1 : 0, wave = seg(t, K.solid, K.solid + 1.2);
    const segs = boxSegs(cam, 0, 0, G.h, 170, 70, gs, 1);
    if (grow < 1 && gs < 1) { stack(g, cam, t, { N: 36, geoN: 36, gs, a: 1 - grow }); }
    wire(g, segs, { a: .6 + .4 * grow + (sol ? .4 : 0), w: sol ? 2.4 : 1.6 });
    if (sol) { const front = [[-170, 0, 70], [170, 0, 70], [170, G.h, 70], [-170, G.h, 70]].map(p => cam.proj(...p)), top = [[-170, G.h, -70], [170, G.h, -70], [170, G.h, 70], [-170, G.h, 70]].map(p => cam.proj(...p));
      for (const [poly, al] of [[front, .22], [top, .3]]) { g.save(); g.beginPath(); poly.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); g.clip(); fillPoly(g, poly, HUE, al * seg(t, K.solid, K.solid + .3)); g.globalCompositeOperation = 'lighter'; g.fillStyle = rgb(HUE, .22); for (let y = 0; y < H; y += 6) { const yy = y + ((t * 60) % 6); g.fillRect(0, yy, W, 2); } g.restore(); } }
    // vòng lặp quanh tấm
    const ra = grow * .9, rot = t * 1.4, R = 270, segsR = ringSegs(cam, R, G.h / 2, 64, rot, rot + Math.PI * 1.55);
    wire(g, segsR, { a: ra, w: 1.8 }); const bead = cam.proj(Math.cos(rot) * R, G.h / 2, Math.sin(rot) * R); dots(g, [[bead, 8]], ra, HOT);
    wire(g, ringSegs(cam, R * 1.08, G.h / 2, 64, -rot * .5, -rot * .5 + 3.8), { a: ra * .35, dash: [8, 8], w: 1.2 });
    return;
  }
  // ── S8: tail — tấm thay thế bị từ chối, chồng vẫn mọc
  if (t < K.sil2_a - .0) {
    const G = slabGeo(4, 230), N = t < K.reject + .6 ? 2 : 2 + 6 * eio(seg(t, K.reject + .6, K.reject + 4.5)), geoN = Math.max(N, 4);
    const per = i => ({ p: i === 0 ? 1 : seg(t, K.reject + .4, K.reject + .7), hot: i === 1 ? Math.max(0, 1 - (t - (K.reject + .4)) / .5) : 0 });
    stack(g, cam, t, { N, geoN, per, ht: 230 });
    if (t >= K.eight_in && t < K.reject + .9) {
      const k = t < K.reject ? eio(seg(t, K.reject - 1.4, K.reject)) : 1 - eio(seg(t, K.reject, K.reject + .5)), y = lerp(G.pitch * 1 + 140, G.pitch * 1 + 4, k);
      wire(g, boxSegs(cam, 0, y, y + G.h, 170, 70, 1, 1), { a: .8 * seg(t, K.eight_in, K.eight_in + .4) * (1 - seg(t, K.reject + .5, K.reject + .9)), dash: [8, 6], w: 1.5, hot: t >= K.reject && t < K.reject + .25 });
    }
    return;
  }
  // ── S9: cây (đệ quy trên cây/đồ thị), nét đứt: quan điểm, không phải dữ liệu
  if (t < K.ten_in) { treeDraw(g, cam, t); return; }
  // ── S10: tháp thu nhỏ + vạch, rồi tắt dần
  const gs = .62, Nn = clamp((t - K.l1) / .25, 0, 4), G = slabGeo(4), a = dnA * (1 - seg(t, K.out0 - .2, K.out0 + .2));
  if (a > .01) {
    stack(g, cam, t, { N: Nn, geoN: 4, gs, a, per: () => ({ hot: t >= K.l3 + .0 && t < K.l3 + .6 ? .8 : 0 }) });
    if (t >= K.l2) { const y = (3 * G.pitch + G.h + 40) + (t < K.l2 + .3 ? eo(1 - (t - K.l2) / .3) * 300 : 0), P = planeSegs(cam, y, 330, 190, gs, 4), c = (t >= K.l2 + .05 && t < K.l2 + .95) ? ACC : HUE; wire(g, P.segs, { a: .9 * a, col: c, w: 1.8 }); fillPoly(g, P.poly, c, .08 * a); }
    if (t >= K.l3 && t < K.l3 + .6) { const [x0, y0] = cam.proj(-186 * gs, (3 * G.pitch + G.h + 16) * gs, 80 * gs), [x1, y1] = cam.proj(186 * gs, (3 * G.pitch - 6) * gs, 80 * gs); lockBox(g, [x0, y0, x1, y1], t, K.l3, K.l3 + .6); }
  }
}
function scanPlane(g, cam, t, a0, a1, top) {
  if (t < a0 || t > a1 + .25) return; const k = seg(t, a0, a1), y = k * top, P = planeSegs(cam, y, 300, 170, 1, 5), f = 1 - seg(t, a1, a1 + .25);
  wire(g, P.segs, { a: .9 * f, hot: true, w: 1.6 }); fillPoly(g, P.poly, HUE, .12 * f);
}
// cây nhị phân + cạnh chéo (đồ thị)
function treeNodes() { const N = [], lv = [450, 330, 210, 90]; for (let L = 0; L < 4; L++) for (let i = 0; i < (1 << L); i++) { const x = (i - ((1 << L) - 1) / 2) * (640 / (1 << L)), z = (L % 2 ? 50 : -50) * (i % 2 ? 1 : -1); N.push({ L, i, x, y: lv[L], z, id: (1 << L) - 1 + i }); } return N; }
function treeDraw(g, cam, t) {
  const N = treeNodes(), lvT = [K.nine_in + .35, K.nine_in + 1.1, K.tree0, K.tree0 + .5], a = 1 - seg(t, K.ten_in - .45, K.ten_in);
  const V = [], nodes = [], dash = { dash: [7, 6] };
  for (const n of N) { const p = seg(t, lvT[n.L], lvT[n.L] + .3); if (p <= 0) continue; const P = cam.proj(n.x, n.y, n.z); nodes.push([P, 10 + 3 * (3 - n.L)]);
    if (n.L > 0) { const par = N[((n.id - 1) >> 1)], Q = cam.proj(par.x, par.y, par.z); V.push([Q[0], Q[1], lerp(Q[0], P[0], p), lerp(Q[1], P[1], p), cam.fog((P[2] + Q[2]) / 2)]); } }
  wire(g, V, { a: .8 * a, w: 1.5, ...dash }); dots(g, nodes, .9 * a, HUE);
  for (const [P, s] of nodes) { const B = [[P[0] - s, P[1] - s, P[0] + s, P[1] - s, 1], [P[0] + s, P[1] - s, P[0] + s, P[1] + s, 1], [P[0] + s, P[1] + s, P[0] - s, P[1] + s, 1], [P[0] - s, P[1] + s, P[0] - s, P[1] - s, 1]]; wire(g, B, { a: .7 * a, w: 1.2 }); }
  if (t >= K.graph0) { const e = [[7, 8], [9, 10], [11, 12], [13, 14], [8, 9], [10, 11], [12, 13], [3, 5], [4, 6], [14, 7]], G = [];
    e.forEach(([u, v], j) => { const p = seg(t, K.graph0 + .12 * j, K.graph0 + .12 * j + .3), A = cam.proj(N[u].x, N[u].y, N[u].z), B = cam.proj(N[v].x, N[v].y, N[v].z); G.push([A[0], A[1], lerp(A[0], B[0], p), lerp(A[1], B[1], p), .8]); });
    wire(g, G, { a: .55 * a, w: 1.2, dash: [3, 7], col: SOFT }); }
}

// ───────────────── khung hình ─────────────────
export function renderFilm(g, t, opt = {}) {
  resetRec(); const ty = t * 30;
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.shadowBlur = 0; g.letterSpacing = '0px';
  bgGrid(g, t, ty); wireframe(g, t); vignette(g);
  const dn = seg(t, K.down0, K.down0 + .8), chA = 1 - .9 * dn; chrome(g, t, ty, chA);
  const sw = sweepOf(t), cur = sceneAt(t), a = t >= K.down0 + 0 && cur === 9 ? 1 : 1;
  const draw = (i, clip) => { g.save(); if (clip) { g.beginPath(); g.rect(0, clip[0], W, clip[1] - clip[0]); g.clip(); } const A = (i === 9 ? 1 - seg(t, K.out0 - .2, K.out0 + .1) : 1); if (A > .01) SC[i](g, t); g.restore(); };
  if (sw) {
    const y = lerp(240, 1500, sw.k);
    draw(sw.i, [0, y]); draw(sw.i - 1, [y, H]);
    g.save(); g.globalCompositeOperation = 'lighter'; const gr = g.createLinearGradient(0, y - 30, 0, y + 4); gr.addColorStop(0, 'rgba(89,212,255,0)'); gr.addColorStop(1, 'rgba(160,230,255,.55)'); g.fillStyle = gr; g.fillRect(90, y - 30, W - 180, 34); g.fillStyle = 'rgba(230,250,255,.95)'; g.fillRect(90, y + 2, W - 180, 2); g.restore();
  } else draw(cur);
  // phụ đề (cụm burn); không có trong outro
  if (!opt.nosub) { const c = TL.cues.find(c => c.burn && t >= c.t0 - .05 && t < c.t1); if (c) subtitle(g, c, t, true); }
  if (t >= K.glitch && t < K.glitch + .13) glitch(g, t, K.glitch);
  if (t < .0001 && false) g.fillRect(0, 0, 1, 1);
}
export const subs = () => TL.cues.map(c => ({ t0: c.t0, t1: c.t1, text: c.text.replace(/ /g, ' ') }));
export function textsAt(g, t) { renderFilm(g, t, {}); return REC.map(r => ({ ...r })); }

// ───────────────── sự kiện âm thanh (events.mjs → events.json → mix.py) ─────────────────
export function buildEvents() {
  const E = [], add = (t, type, o = {}) => { if (TL.sil.some(([a, b]) => t >= a - .001 && t <= b + .001)) return; E.push({ t: +t.toFixed(3), type, ...o }); };
  add(K.lock1, 'lock', { n: 0 }); add(K.lock2, 'lock', { n: 1, big: 1 });
  add(K.erase0 + .05, 'sweep'); add(K.scan0, 'scan');
  [K.sp2, K.sp3, K.sp4].forEach((x, i) => add(x, 'spawn', { i })); add(K.stackbox, 'lock', { n: 2 });
  [K.wait1, K.wait2, K.wait3].forEach((x, i) => add(x, 'wait', { i }));
  add(SB[2] - .2 + .05, 'sweep'); add(K.lockstop, 'lock', { n: 3 });
  [K.ret0, K.ret1, K.ret2, K.ret3].forEach((x, i) => add(x, 'ret', { i }));
  add(K.bad_in, 'tick'); for (let q = 0; q < 12; q++) add(K.regrow0 + q * .17, 'spawn', { i: q % 4, soft: 1 });
  for (let q = 0; q < 16; q++) add(18.4 + q * .045 + 0, 'tick2', { i: q });
  add(K.slam, 'slam'); add(K.lim_in, 'blipk', { i: 0 }); add(K.roll0, 'roll', { d: K.lock1000 - K.roll0 + .36 }); add(K.lock1000, 'lock', { n: 4, big: 1 });
  add(K.cap_in, 'tick'); add(K.note_in, 'tick'); add(K.over0, 'rise', { d: K.glitch - K.over0 }); add(K.glitch, 'glitch'); add(K.err_in, 'err');
  add(SB[4] - .2 + .05, 'sweep'); add(K.pk0, 'whoosh'); add(K.catch, 'lock', { n: 5 }); add(K.ok_in, 'ok'); add(K.tier1, 'lock', { n: 6 });
  add(SB[5] - .2 + .05, 'sweep'); add(K.tall0, 'rise', { d: K.tall1 - K.tall0 }); add(K.n100k, 'roll', { d: .5 }); add(K.over6, 'lock', { n: 7 }); add(K.err6, 'err');
  add(SB[6] - .2 + .05, 'sweep'); add(K.whileHot, 'lock', { n: 8 }); add(K.roll7, 'roll', { d: K.lock7 - K.roll7 + .6 }); add(K.lock7, 'ignite');
  add(SB[7] - .2 + .05, 'sweep'); add(K.err8, 'err'); add(K.tier2_8, 'tick'); add(K.reject, 'tink'); add(K.tier1_8, 'lock', { n: 9 });
  add(K.nine_in + .35, 'blipk', { i: 1 }); add(K.nine_in + 1.1, 'blipk', { i: 2 }); add(K.tree0, 'blipk', { i: 3 }); add(K.tree0 + .5, 'blipk', { i: 4 }); add(K.graph0, 'blipk', { i: 5 });
  add(SB[9] - .2 + .05, 'sweep'); add(K.l1, 'spawn', { i: 0 }); add(K.l1 + .25, 'spawn', { i: 1 }); add(K.l1 + .5, 'spawn', { i: 2 }); add(K.l2, 'slam', { soft: 1 }); add(K.l3, 'lock', { n: 10 }); add(K.hook_in, 'lock', { n: 11 });
  add(K.down0, 'down'); add(K.out0, 'tick'); add(K.tts0, 'tick');
  return E.sort((a, b) => a.t - b.t);
}
