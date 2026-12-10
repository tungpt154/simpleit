// film.js — IT-13 "Virtual Memory hoạt động thế nào?" (Lemo-Opuscar · blueprint · 1080×1920 · 24 fps)
// Một tờ cyanotype DÀI, đọc từ trên xuống: máy lướt dọc qua 8 "hình" theo nhịp lời; sườn trung tâm (đường tâm dài–ngắn) nối các hình.
// Mọi mốc từ timeline.json (K, Whisper). Chữ trên hình = storyboard.md mục "Chữ trên màn hình". Mỗi hình (stage k) có hệ toạ độ (u,v) = pixel khung 1080×1920 khi máy ở vị trí nghỉ.
// Mã nét cố định: process A = gạch chéo 45°, process B = gạch chéo 135° (không dùng màu).
import { W, H, g, f, ov, inkC, fxC, ovC, setCam, clear, proj, nibs, line, knock, fillV, hatch, circ, ell, LW, S, cam, camMatrix, NIBS } from './draw.js';
import { makePaper } from './paper.js';
const out = document.getElementById('c'), comp = makePaper(out, W, H);
const TAU = Math.PI * 2, clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, t) => a + (b - a) * t;
const seg = (t, a, b) => clamp((t - a) / (b - a)), eo = t => 1 - Math.pow(1 - clamp(t), 3);
const eio = t => { t = clamp(t); return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
const piece = (t, pts) => { if (t <= pts[0][0]) return pts[0][1]; for (let i = 1; i < pts.length; i++) if (t <= pts[i][0]) return lerp(pts[i - 1][1], pts[i][1], seg(t, pts[i - 1][0], pts[i][0])); return pts[pts.length - 1][1]; };
let K = null, TL = null, NOW = 0, MOVING_ = false, BOX = [];
const EVL = []; const ev = (t, type, o = {}) => EVL.push({ t: +t.toFixed(3), type, d: o.d ?? 0.1, pan: o.pan ?? 0, p: o.p ?? 0, v: o.v ?? 1 });

// ───────── tờ giấy: một cuộn dọc, 8 hình xếp từ trên xuống ─────────
const Y0 = 400, DY = 1500, XC = 700, SW = 2400, SH = 13200, NST = 8;
const YK = k => Y0 + DY * k, PX = (k, u, v) => [XC - 540 + u, YK(k) + v];
const FONTP = s => `400 ${s}px PH`, FONTM = s => `500 ${s}px JBM`;

// ───────── chữ: đo nét mực, ghi hộp (toạ độ màn hình) cho check_center / check_layout ─────────
// o: {size, mono, align:'c'|'l', p (tiến độ viết 0–1), v (độ sáng), ls, id, grp, ctr, inn (nằm trong khung id này), kn (nền giấy sau chữ), nib}
function inkM(s, font, ls) { g.font = font; g.letterSpacing = ls + 'px'; const m = g.measureText(s); g.letterSpacing = '0px'; return { abl: m.actualBoundingBoxLeft, abr: m.actualBoundingBoxRight, asc: m.actualBoundingBoxAscent, desc: m.actualBoundingBoxDescent, w: m.actualBoundingBoxLeft + m.actualBoundingBoxRight }; }
function T(k, s, u, v, o = {}) {
  const size = o.size ?? 32, p = o.p ?? 1; if (p <= 0 || !s) return null;
  const font = o.mono ? FONTM(size) : FONTP(size), ls = o.ls || 0, m = inkM(s, font, ls);
  const left = o.align === 'l' ? u : u - m.w / 2, x = left + m.abl;
  const [a0, b0] = S(...PX(k, left, v - m.asc)), [a1, b1] = S(...PX(k, left + m.w, v + m.desc)), z = cam.z;
  const box = { id: o.id || s.slice(0, 14), text: s, x0: a0, y0: b0, x1: a1, y1: b1, a: 1, done: p >= 1, grp: o.grp || 'txt', ctr: o.ctr ? 540 : null, inn: o.inn || null, size: size * z, mono: !!o.mono };
  if (a1 > -50 && a0 < W + 50) BOX.push(box);
  const [px, py] = PX(k, x, v);
  if (o.kn) { const pd = o.knp ?? 8; knock([PX(k, left - pd, v - m.asc - pd), PX(k, left + m.w + pd, v - m.asc - pd), PX(k, left + m.w + pd, v + m.desc + pd), PX(k, left - pd, v + m.desc + pd)]); }
  camMatrix(g, px, py); g.font = font; g.letterSpacing = ls + 'px'; g.textAlign = 'left'; g.textBaseline = 'alphabetic';
  const vv = o.v ?? 1, c = vv * 255 | 0; g.fillStyle = `rgb(${c},${c},${c})`;
  if (p < 1) { g.save(); g.beginPath(); g.rect(-m.abl - 4, -size * 1.4, m.w * p + 8, size * 2.2); g.clip(); g.fillText(s, 0, 0); g.restore(); if (o.nib !== false) NIBS.push([px - m.abl + m.w * p, py - size * .32, 0]); }
  else g.fillText(s, 0, 0);
  g.setTransform(1, 0, 0, 1, 0, 0); g.letterSpacing = '0px'; return { box, left, w: m.w, m };
}
// một dòng gồm nhiều đoạn (chữ / mono / mũi tên vẽ bằng nét: Patrick Hand không có glyph →), canh giữa theo tổng nét mực
function RUN(k, id, items, cx, v, o = {}) {
  const gap = o.gap ?? 10; const ms = items.map(it => it.arrow ? { w: it.w || 46 } : inkM(it.s, it.mono ? FONTM(it.size) : FONTP(it.size), it.ls || 0));
  let tot = gap * (items.length - 1); ms.forEach(m => tot += m.w); let x = cx - tot / 2; const x00 = x; const p = o.p ?? 1;
  const L = []; let acc = 0; items.forEach((it, i) => { L.push([acc, acc + ms[i].w]); acc += ms[i].w + gap; });
  items.forEach((it, i) => {
    const pi = clamp((p * tot - L[i][0]) / (L[i][1] - L[i][0]));
    if (it.arrow) { if (pi > 0) ARW(k, [x, v - (o.size || 32) * .3], [x + ms[i].w, v - (o.size || 32) * .3], pi, { w: LW.thin, head: 10, v: o.v }); }
    else if (pi > 0) T(k, it.s, x, v, { size: it.size, mono: it.mono, align: 'l', p: pi, v: o.v, grp: o.grp, id: id + '_' + i, inn: o.inn, nib: pi < 1 });
    x += ms[i].w + gap;
  });
  if (p >= 1) { const [a0, b0] = S(...PX(k, x00, v - 24)), [a1, b1] = S(...PX(k, x00 + tot, v + 8)); if (a1 > -50 && a0 < W + 50) BOX.push({ id: id + '_U', text: id, x0: a0, y0: b0, x1: a1, y1: b1, a: 1, done: true, grp: (o.grp || 'run') + 'U', ctr: o.ctr === false ? null : 540, u: true, size: 99 }); }
  return { w: tot };
}
function LN(k, pts, o = {}) { line(pts.map(([u, v]) => PX(k, u, v)), o); }
function ARW(k, a, b, p, o = {}) {      // mũi tên vẽ bằng nét
  if (p <= 0) return; const [u0, v0] = a, [u1, v1] = b, L = Math.hypot(u1 - u0, v1 - v0) || 1, dx = (u1 - u0) / L, dy = (v1 - v0) / L, h = o.head ?? 12;
  const e = [u0 + (u1 - u0) * Math.min(1, p), v0 + (v1 - v0) * Math.min(1, p)];
  LN(k, [a, e], { w: o.w ?? LW.det, v: o.v, nib: false });
  if (p >= 1) { LN(k, [[u1 - dx * h - dy * h * .55, v1 - dy * h + dx * h * .55], [u1, v1], [u1 - dx * h + dy * h * .55, v1 - dy * h - dx * h * .55]], { w: o.w ?? LW.det, v: o.v, nib: false }); }
}
// khung (nét ngoài + nét trong tuỳ chọn) — ghi hộp để kiểm bố cục
function FRAME(k, id, u0, v0, u1, v1, o = {}) {
  const p = o.p ?? 1; if (p <= 0) return; const pts = [[u0, v0], [u1, v0], [u1, v1], [u0, v1]];
  if (o.kn !== false) knock(pts.map(([u, v]) => PX(k, u, v)));
  LN(k, pts, { w: o.w ?? LW.det, closed: true, u: p, v: o.v });
  if (o.dbl && p >= 1) LN(k, [[u0 + 7, v0 + 7], [u1 - 7, v0 + 7], [u1 - 7, v1 - 7], [u0 + 7, v1 - 7]], { w: LW.hair, closed: true, v: o.v });
  const [a0, b0] = S(...PX(k, u0, v0)), [a1, b1] = S(...PX(k, u1, v1));
  if (a1 > -50 && a0 < W + 50) BOX.push({ id, text: id, x0: a0, y0: b0, x1: a1, y1: b1, a: 1, done: p >= 1, grp: o.grp || id, ctr: o.ctr ? 540 : null, shape: true, size: 99 });
}
// vùng gạch chéo mã nét (A = 45°, B = 135°): mặt giấy được knock trước
function HAT(k, who, u0, v0, u1, v1, p = 1, sp = 9, v = .8) {
  if (p <= 0) return; const pts = [PX(k, u0, v0), PX(k, u1, v0), PX(k, u1, v1), PX(k, u0, v1)];
  knock(pts); hatch(pts, { sp, ang: who === 'A' ? -Math.PI / 4 : Math.PI / 4, v, w: LW.hair, u: p });
}
const RECT = (k, u0, v0, u1, v1) => [PX(k, u0, v0), PX(k, u1, v0), PX(k, u1, v1), PX(k, u0, v1)];

// ───────── camera: lướt dọc xuống trong lúc lời đọc nghỉ ─────────
let PANS = [], ZOOMS = [];
function camAt(t) {
  let s = 0; for (const p of PANS) s = t >= p.t1 ? p.to : t >= p.t0 ? lerp(p.from, p.to, eio((t - p.t0) / (p.t1 - p.t0))) : s;
  const panning = PANS.some(p => t > p.t0 && t < p.t1);
  const z = piece(t, ZOOMS);
  const bump = t >= K.stamp ? Math.exp(-(t - K.stamp) / 0.07) * Math.sin((t - K.stamp) * 90) * 5 : 0;
  return { x: XC, y: YK(0) + DY * s + 270 + 690 / z + bump, z, panning, s };   // zoom quanh v=270 (đầu hình) để đầu hình không tràn ra ngoài vùng an toàn
}

// ───────── thành phần chung ─────────
function hdr(k, fig, t0, o = {}) {
  const p = seg(NOW, t0, t0 + .5);
  if (o.tag) T(k, 'Ví dụ giả định', 540, 280, { size: 30, v: .82, ctr: true, id: 'tag' + k, grp: 'hdr' });
  if (p > 0) { T(k, fig, 540, 334, { size: 40, ls: 6, p, ctr: true, id: 'fig' + k, grp: 'hdr' }); if (p >= 1) { LN(k, [[430, 348], [650, 348]], { w: LW.thin }); LN(k, [[430, 354], [650, 354]], { w: LW.hair }); } }
}
const SIL = () => TL.sil;
const inSil = t => SIL().some(([a, b]) => t >= a && t < b);
// sườn trung tâm: đoạn đường tâm nối hình k → k+1 (vẽ khi máy lướt), chấm là "địa chỉ" đi xuống
function spine() {
  for (let k = 0; k < NST - 1; k++) { const a = PANS[k]; if (!a) continue; const q = seg(NOW, a.t0 - .3, a.t1); if (q <= 0) continue;
    LN(k, [[540, 1262], [540, 1262 + (DY - 1262 + 236) * Math.min(1, q * 1.15)]], { w: LW.thin, dash: 'center', nib: false, v: .85 });
    const dq = seg(NOW, a.t0, a.t1); if (dq > 0 && dq < 1) { const [x, y] = PX(k, 540, 1262 + (DY - 1262 + 236) * eio(dq)); fillV(circ(x, y, 9, 20), 1); line(circ(x, y, 17, 24), { w: LW.thin, nib: false }); } }
}

// ───────── FIG. 1 · hook (đủ thông tin từ khung 0) ─────────
function stage1() {
  const k = 0, t = NOW; hdr(k, 'FIG. 1', -1, { tag: true });
  const cards = [{ id: 'A', cx: 355, u0: 190, u1: 520, val: '"xin chào"' }, { id: 'B', cx: 725, u0: 560, u1: 890, val: '"42"' }];
  const pc = seg(t, K.b1_addr - .1, K.b1_addr + .6), pu = seg(t, K.b1_khac - .6, K.b1_khac + .5);
  cards.forEach(c => {
    FRAME(k, 'card' + c.id, c.u0, 430, c.u1, 820, { dbl: true, grp: 'card' + c.id, w: LW.det });
    T(k, 'Process ' + c.id, c.cx, 505, { size: 42, id: 'pn' + c.id, grp: 'card' + c.id, inn: 'card' + c.id });
    T(k, 'địa chỉ', c.cx, 560, { size: 30, v: .9, id: 'ad' + c.id, grp: 'card' + c.id, inn: 'card' + c.id });
    T(k, '0x1000', c.cx, 632, { size: 44, mono: true, ls: 0.01, id: 'hx' + c.id, grp: 'card' + c.id, inn: 'card' + c.id });
    ARW(k, [c.cx, 664], [c.cx, 716], 1, { w: LW.det });
    T(k, c.val, c.cx, 780, { size: 44, id: 'vl' + c.id, grp: 'card' + c.id, inn: 'card' + c.id });
    if (pc > 0) LN(k, ell(c.cx, 616, 96, 31, 0, 48).map(([a, b]) => [a, b]), { w: LW.thin, u: pc, nib: false });
    if (pu > 0) { LN(k, [[c.cx - 80, 800], [c.cx + 80, 800]], { w: LW.thin, u: pu, nib: false }); }
  });
  // 'Sao không đè lên nhau?' chỉ còn ở phụ đề (bỏ bản lặp trên hình, QA m3)
}
function stampFx(t) {
  const q = (t - K.stamp); if (q < 0) return; const k = 0, s = 1 + .22 * Math.exp(-q / .05), a = Math.min(1, q / .04);
  const [px, py] = PX(k, 540, 1120); f.globalCompositeOperation = 'lighter'; camMatrix(f, px, py, -.1); f.scale(s, s);
  f.strokeStyle = `rgba(0,0,255,${a})`; f.lineWidth = 9; f.strokeRect(-290, -62, 580, 124); f.lineWidth = 3; f.strokeRect(-277, -49, 554, 98);
  f.fillStyle = `rgba(0,0,255,${a})`; f.font = '400 62px PH'; f.textAlign = 'center'; f.textBaseline = 'middle'; f.letterSpacing = '4px'; f.fillText('VÍ DỤ GIẢ ĐỊNH', 2, 6); f.letterSpacing = '0px'; f.setTransform(1, 0, 0, 1, 0, 0);
  const [sx0, sy0] = S(px - 310, py - 80), [sx1, sy1] = S(px + 310, py + 80); BOX.push({ id: 'stamp', text: 'stamp', x0: sx0, y0: sy0, x1: sx1, y1: sy1, a: 1, done: true, grp: 'stamp', shape: true, size: 99, ctr: 540 });
}

// ───────── FIG. 2 · không gian ảo của hai process, một thanh RAM ─────────
const BAR = { u0: 200, u1: 880, n: 10 }, CW_ = (BAR.u1 - BAR.u0) / BAR.n;        // thanh RAM: 10 ô, mỗi ô 68 px
const cellU = i => BAR.u0 + CW_ * i;
const SHARE = ['A', 'B', 'A', null, 'B', 'A', null, 'B', 'A', 'B'];                // ô 2 = A, ô 7 = B (dùng lại ở FIG. 3, 7)
function stage2() {
  const k = 1, t = NOW; hdr(k, 'FIG. 2', K.beat2 + .25);
  const p1 = seg(t, K.b2_diachi - .05, K.b2_ao + .5); T(k, 'Địa chỉ in ra = địa chỉ ảo', 540, 410, { size: 40, p: p1, ctr: p1 >= 1, id: 'd1', grp: 'd1' });
  const pb = seg(t, K.b2_moi - .1, K.b2_moi + .7);
  [{ id: 'A', u0: 215, u1: 475, who: 'A', sx: 215 }, { id: 'B', u0: 605, u1: 865, who: 'B', sx: 851 }].forEach(b => {
    if (pb <= 0) return; FRAME(k, 'blk' + b.id, b.u0, 465, b.u1, 725, { p: pb, grp: 'blk' + b.id, w: LW.det });
    if (pb >= 1) { const sx0 = b.id === 'A' ? b.u0 : b.u1 - 24, sx1 = b.id === 'A' ? b.u0 + 24 : b.u1; HAT(k, b.who, sx0, 465, sx1, 725, 1, 8); LN(k, [[sx0, 465], [sx1, 465], [sx1, 725], [sx0, 725]], { w: LW.thin, closed: true, nib: false });
      T(k, 'Process ' + b.id, (b.u0 + b.u1) / 2, 608, { size: 36, p: seg(t, K.b2_moi + .2, K.b2_moi + .9), id: 'bp' + b.id, grp: 'blk' + b.id, inn: 'blk' + b.id }); }
  });
  const p2 = seg(t, K.b2_moi + .35, K.b2_nhu - .2); T(k, 'Mỗi process: không gian địa chỉ riêng', 540, 800, { size: 34, p: p2, ctr: p2 >= 1, id: 'd2', grp: 'd2' });
  const p3 = seg(t, K.b2_nhu, K.b2_nhu + 1.2); T(k, 'như thể có bộ nhớ riêng', 540, 852, { size: 32, v: .9, p: p3, ctr: p3 >= 1, id: 'd3', grp: 'd3' });
  const p4 = seg(t, K.b2_he, K.b2_he + 2.2); T(k, 'Hệ điều hành + phần cứng chia sẻ RAM', 540, 1160, { size: 32, p: p4, ctr: p4 >= 1, id: 'd4', grp: 'd4' });
  const pr = seg(t, K.b2_chia - .1, K.b2_chia + .7); if (pr > 0) { RAMBAR(k, 'ram2', 940, 1020, pr, SHARE, seg(t, K.b2_chia + .3, K.b2_chia + 1.5)); }
  const pl = seg(t, K.b2_ram, K.b2_ram + .6); T(k, 'RAM', 540, 1095, { size: 40, p: pl, ctr: pl >= 1, id: 'rl2', grp: 'rl2' });
}
// thanh RAM: khung + 10 ô; cells = mảng 'A'|'B'|null; fillP = tiến độ tô gạch chéo (theo thứ tự ô)
function RAMBAR(k, id, v0, v1, p, cells, fillP) {
  FRAME(k, id, BAR.u0, v0, BAR.u1, v1, { p, w: LW.det, grp: id });
  if (p < 1) return;
  for (let i = 1; i < BAR.n; i++) LN(k, [[cellU(i), v0], [cellU(i), v1]], { w: LW.thin, nib: false, v: .8 });
  const nA = cells.filter(c => c).length; let n = 0;
  cells.forEach((c, i) => { if (!c) return; const q = clamp(fillP * (nA + 1) - n); n++; if (q > 0) HAT(k, c, cellU(i) + 3, v0 + 3, cellU(i + 1) - 3, v1 - 3, q, 8, .85); });
}

// ───────── FIG. 3 · bảng trang ─────────
function stage3() {
  const k = 2, t = NOW; hdr(k, 'FIG. 3', K.beat3 + .2, { tag: true });
  const BV0 = 900, BV1 = 980;
  const pbar = seg(t, K.b3_trang - .1, K.b3_trang + .8);
  if (pbar > 0) { FRAME(k, 'ram3', BAR.u0, BV0, BAR.u1, BV1, { p: Math.min(1, pbar * 1.3), w: LW.det, grp: 'ram3' }); if (pbar >= 1 || NOW > K.b3_trang + .8) for (let i = 1; i < BAR.n; i++) { const q = seg(t, K.b3_trang + .6 + i * .05, K.b3_trang + .8 + i * .05); LN(k, [[cellU(i), BV0], [cellU(i), BV0 + (BV1 - BV0) * q]], { w: LW.thin, nib: false, v: .8, u: 1 }); } }
  const pRam = seg(t, K.b3_khung, K.b3_khung + .5); T(k, 'RAM', 200, 876, { size: 32, align: 'l', p: pRam, id: 'rl3', grp: 'rl3' });
  const pt = seg(t, K.b3_moi + .1, K.b3_moi + 1.4); T(k, 'Bảng trang (mô hình đơn giản hoá)', 540, 412, { size: 38, p: pt, ctr: pt >= 1, id: 'ttl3', grp: 'ttl3' });
  const pc = seg(t, K.b3_ghi, K.b3_ghi + 1.6); if (pc > 0) RUN(k, 'cap3', [{ s: 'trang ảo', size: 30 }, { arrow: true, w: 44 }, { s: 'khung RAM', size: 30 }], 540, 458, { p: pc, size: 30, grp: 'cap3' });
  const TB = [{ id: 'A', who: 'A', u0: 200, u1: 470, hs: 200, he: 214, c0: 'num' , dot: 420, num: 285 }, { id: 'B', who: 'B', u0: 610, u1: 880, hs: 866, he: 880, c0: 'num', dot: 660, num: 795 }];
  const ptb = seg(t, K.b3_bang - .1, K.b3_bang + .9);
  TB.forEach(b => {
    if (ptb <= 0) return; FRAME(k, 'tb' + b.id, b.u0, 490, b.u1, 655, { p: ptb, w: LW.det, grp: 'tb' + b.id });
    if (ptb < 1) return;
    LN(k, [[b.u0, 540], [b.u1, 540]], { w: LW.thin, nib: false }); LN(k, [[b.u0, 595], [b.u1, 595]], { w: LW.thin, nib: false });
    const hx0 = b.id === 'A' ? b.u0 : b.hs, hx1 = b.id === 'A' ? b.he : b.u1; HAT(k, b.who, hx0, 490, hx1, 540, 1, 7); LN(k, [[hx0, 490], [hx1, 490], [hx1, 540], [hx0, 540]], { w: LW.thin, closed: true, nib: false });
    const ph = seg(t, K.b3_bang + .2, K.b3_bang + 1.1); T(k, 'Bảng trang của ' + b.id, (b.u0 + b.u1) / 2, 527, { size: 30, p: ph, id: 'th' + b.id, grp: 'tb' + b.id, inn: 'tb' + b.id });
    const p1 = seg(t, K.b3_ghi + .5, K.b3_ghi + 1.2); T(k, '…', (b.u0 + b.u1) / 2, 578, { size: 32, p: p1, id: 'dt' + b.id, grp: 'tb' + b.id, inn: 'tb' + b.id });
    const p2 = seg(t, K.b3_ghi + .8, K.b3_ghi + 1.5); T(k, '0x1000', b.num, 636, { size: 32, mono: true, ls: .01, p: p2, id: 'rw' + b.id, grp: 'tb' + b.id, inn: 'tb' + b.id });
    if (p2 >= 1) { LN(k, [[b.id === 'A' ? 370 : 710, 595], [b.id === 'A' ? 370 : 710, 655]], { w: LW.thin, nib: false }); const [dx, dy] = PX(k, b.dot, 625); fillV(circ(dx, dy, 8, 18), 1); }
  });
  // thước 4 KiB dưới ô thứ 2 (khung RAM của A) + dòng x86-64
  const p4 = seg(t, K.b3_x86, K.b3_x86 + .8); T(k, 'x86-64: trang thường là 4 KiB', 540, 1075, { size: 34, p: seg(t, K.b3_x86, K.b3_4kib + .8), ctr: seg(t, K.b3_x86, K.b3_4kib + .8) >= 1, id: 'x86', grp: 'x86' });
  const pm = seg(t, K.b3_4kib - .1, K.b3_4kib + .5); if (pm > 0) { const a = cellU(2), b = cellU(3), vv = 1018; LN(k, [[a, vv], [a + (b - a) * pm, vv]], { w: LW.thin, nib: false }); if (pm >= 1) { LN(k, [[a, vv - 9], [a, vv + 9]], { w: LW.thin, nib: false }); LN(k, [[b, vv - 9], [b, vv + 9]], { w: LW.thin, nib: false }); } }
  // hai 0x1000 được khoanh, hai mũi tên tới hai khung khác nhau
  const pq = seg(t, K.b3_hai - .1, K.b3_hai + .6); if (pq > 0) TB.forEach(b => LN(k, ell(b.num, 622, 70, 27, 0, 40), { w: LW.thin, u: pq, nib: false }));
  const pa = seg(t, K.b3_non - .05, K.b3_non + 1.0);
  [[TB[0], cellU(2) + CW_ / 2, 'A'], [TB[1], cellU(7) + CW_ / 2, 'B']].forEach(([b, cxx, who]) => {
    if (pa <= 0) return;
    LN(k, [[b.dot, 625], [b.dot, 740]], { w: LW.det, u: Math.min(1, pa * 2), nib: false });
    ARW(k, [b.dot, 740], [cxx, 893], clamp(pa * 2 - 1), { w: LW.det, head: 13 });
    const ph = seg(t, K.b3_non + .8, K.b3_non + 1.6); const ci = who === 'A' ? 2 : 7; if (ph > 0) HAT(k, who, cellU(ci) + 3, BV0 + 3, cellU(ci + 1) - 3, BV1 - 3, ph, 8, .85);
  });
  const ps = seg(t, K.b3_hai2, K.b3_hai2 + 1.6); T(k, 'A và B: cùng 0x1000, hai khung khác nhau', 540, 1135, { size: 32, p: ps, ctr: ps >= 1, id: 'ab3', grp: 'ab3' });
  const pn = seg(t, K.b3_ghi + 2.2, K.b3_ghi + 4.0); T(k, 'mô hình đơn giản hoá: thực tế bảng trang nhiều tầng', 540, 1195, { size: 30, v: .85, p: pn, ctr: pn >= 1, id: 'nt3', grp: 'nt3' });
}

// ───────── FIG. 4 · CPU → MMU (có TLB) → bảng trang ─────────
function stage4() {
  const k = 3, t = NOW; hdr(k, 'FIG. 4', K.beat4 + .2);
  const pc = seg(t, K.b4_truy - .25, K.b4_truy + .5);
  FRAME(k, 'cpu', 440, 400, 640, 475, { p: pc, w: LW.det, grp: 'cpu' }); T(k, 'CPU', 540, 453, { size: 44, p: seg(t, K.b4_truy - .1, K.b4_truy + .5), ctr: true, id: 'cpuT', grp: 'cpu', inn: 'cpu' });
  const pa = seg(t, K.b4_truy, K.b4_truy + .6); ARW(k, [540, 475], [540, 545], pa, { w: LW.det }); T(k, 'truy cập', 566, 520, { size: 30, align: 'l', p: seg(t, K.b4_truy + .1, K.b4_truy + .7), id: 'tc', grp: 'tc' });
  const pm = seg(t, K.b4_phan - .1, K.b4_phan + .8);
  FRAME(k, 'mmu', 240, 550, 840, 905, { p: pm, dbl: true, w: LW.det, grp: 'mmu' });
  T(k, 'MMU (phần cứng) dịch', 540, 605, { size: 40, p: seg(t, K.b4_phan + .2, K.b4_phan + 1.6), ctr: true, id: 'mmuT', grp: 'mmu', inn: 'mmu' });
  const pt = seg(t, K.b4_cpu - .1, K.b4_cpu + .7);
  FRAME(k, 'tlb', 320, 645, 760, 880, { p: pt, w: LW.thin, grp: 'mmu', v: .95 }); const pl = seg(t, K.b4_ten, K.b4_ten + 1.6);
  T(k, 'TLB = bộ nhớ đệm bản dịch', 540, 690, { size: 32, p: pl, ctr: pl >= 1, id: 'tlbT', grp: 'mmu', inn: 'tlb' });
  const ph = seg(t, K.b4_cpu + .5, K.b4_cpu + 1.4);
  if (ph > 0) RUN(k, 'tlbH', [{ s: 'ảo', size: 30 }, { arrow: true, w: 44 }, { s: 'vật lý', size: 30 }], 540, 738, { p: ph, size: 30, grp: 'mmu', inn: 'tlb', v: .9 });
  for (let i = 0; i < 3; i++) { const q = seg(t, K.b4_cpu + 1.1 + i * .25, K.b4_cpu + 1.6 + i * .25); if (q > 0) { const v0 = 765 + i * 38; LN(k, [[390, v0], [490, v0], [490, v0 + 22], [390, v0 + 22]], { w: LW.thin, closed: true, u: q, nib: false }); ARW(k, [498, v0 + 11], [570, v0 + 11], q, { w: LW.thin, head: 9 }); LN(k, [[578, v0], [688, v0], [688, v0 + 22], [578, v0 + 22]], { w: LW.thin, closed: true, u: q, nib: false }); } }
  const pb = seg(t, K.b4_he - .1, K.b4_he + .6);
  ARW(k, [540, 905], [540, 975], pb, { w: LW.det });
  FRAME(k, 'bt', 390, 980, 690, 1055, { p: pb, w: LW.det, grp: 'bt' }); T(k, 'Bảng trang', 540, 1034, { size: 40, p: seg(t, K.b4_he + .1, K.b4_he + .7), ctr: true, id: 'btT', grp: 'bt', inn: 'bt' });
  const po = seg(t, K.b4_he + .35, K.b4_he + 1.4); ARW(k, [540, 1100], [540, 1062], seg(t, K.b4_he + .8, K.b4_he + 1.2), { w: LW.thin, head: 10 });
  T(k, 'Hệ điều hành lập bảng', 540, 1150, { size: 34, p: po, ctr: po >= 1, id: 'os4', grp: 'os4' });
}

// ───────── FIG. 5 · page fault: bốn bước, vòng "chạy lại lệnh" ─────────
const FLIP = () => K.b5_roi + .05;
function stage5() {
  const k = 4, t = NOW; hdr(k, 'FIG. 5', K.beat5 + .05);
  const pcell = seg(t, K.sil2_b + .05, K.sil2_b + .6), flip = t >= FLIP(), pf = t >= K.b5_pf;
  const pl = seg(t, K.sil2_b + .3, K.sil2_b + 1.0); T(k, 'dòng bảng trang', 540, 405, { size: 30, v: .9, p: pl, ctr: pl >= 1, id: 'dbt', grp: 'dbt' });
  FRAME(k, 'cell', 340, 430, 740, 510, { p: pcell, w: pf ? LW.out : LW.det, grp: 'cell', dbl: pf });
  const s5 = flip ? 'present = 1' : 'present = 0', pw = flip ? seg(t, FLIP(), FLIP() + .45) : seg(t, K.sil2_b + .4, K.sil2_b + 1.2);
  T(k, s5, 540, 484, { size: 40, mono: true, p: pw, ctr: pw >= 1, id: 'pres', grp: 'cell', inn: 'cell' });
  if (flip && t < FLIP() + .7) { const q = seg(t, FLIP(), FLIP() + .7); LN(k, ell(540, 470, 150 + 40 * q, 50 + 14 * q, 0, 48), { w: LW.thin, v: 1 - q, nib: false }); }
  const ST = [
    { id: 's1', v0: 565, t0: K.b5_neu + .7, t1: K.b5_ram + 1.0, items: [{ s: 'Trang chưa có trong RAM', size: 32 }, { arrow: true, w: 44 }, { s: 'page fault', size: 32 }] },
    { id: 's2', v0: 700, t0: K.b5_he, t1: K.b5_tim + .9, items: [{ s: 'OS: tìm khung trống', size: 32 }] },
    { id: 's3', v0: 835, t0: K.b5_nap - .15, t1: K.b5_cap + 1.2, items: [{ s: 'nạp từ swap hoặc cấp trang mới', size: 32 }] },
    { id: 's4', v0: 970, t0: K.b5_roi - .05, t1: K.b5_chay + .8, items: [{ s: 'chạy lại lệnh', size: 32 }] }];
  ST.forEach((s, i) => {
    const pa = seg(t, s.t0 - .1, s.t0 + .35); if (pa > 0) ARW(k, [540, s.v0 - (i ? 55 : 55)], [540, s.v0 - 2], pa, { w: LW.thin, head: 10 });
    const pb = seg(t, s.t0, s.t0 + .5); if (pb <= 0) return;
    FRAME(k, s.id, 205, s.v0, 875, s.v0 + 80, { p: pb, w: LW.det, grp: s.id });
    if (pb >= 1) { const [bx, by] = PX(k, 248, s.v0 + 40); knock(circ(bx, by, 22, 24).map(([a, b]) => [a, b]).map(([a, b]) => [a, b]).map(q => q)); line(circ(bx, by, 22, 32), { w: LW.thin, nib: false }); T(k, String(i + 1), 248, s.v0 + 51, { size: 30, id: 'n' + s.id, grp: s.id, inn: s.id, nib: false }); }
    const pt = seg(t, s.t0 + .2, s.t1); if (pt > 0) RUN(k, s.id + 't', s.items, 540, s.v0 + 52, { p: pt, size: 32, grp: s.id, inn: s.id, ctr: true });
  });
  // vòng "chạy lại lệnh": từ bước 4 quay lên ô present
  const pLoop = seg(t, K.b5_chay + .1, K.b5_chay + 1.1);
  if (pLoop > 0) { const L = [[875, 1010], [892, 1010], [892, 470], [748, 470]]; LN(k, L, { w: LW.det, u: Math.min(1, pLoop * 1.05) }); if (pLoop >= 1) LN(k, [[748 + 16, 470 - 9], [748, 470], [748 + 16, 470 + 9]], { w: LW.det, nib: false });
    // bản đối xứng bên trái (quanh x=540) để cụm hình căn giữa: hai nhánh cùng quay về ô present
    const LM = L.map(([a, b]) => [1080 - a, b]); LN(k, LM, { w: LW.det, u: Math.min(1, pLoop * 1.05) }); if (pLoop >= 1) LN(k, [[1080 - 748 - 16, 470 - 9], [1080 - 748, 470], [1080 - 748 - 16, 470 + 9]], { w: LW.det, nib: false }); }
  const pe = seg(t, K.b5_voi, K.b5_voi + 1.6); T(k, 'Truy cập hợp lệ ≠ lỗi chương trình', 540, 1175, { size: 34, p: pe, ctr: pe >= 1, id: 'ok5', grp: 'ok5' });
}

// ───────── FIG. 6 · bộ nhớ ảo lớn hơn RAM, swap, thrashing ─────────
function hourglass(k, cx, v0, p) {
  if (p <= 0) return; const w = 70, h = 54; const u = clamp(p);
  LN(k, [[cx - w / 2, v0], [cx + w / 2, v0]], { w: LW.det, u, nib: false }); LN(k, [[cx - w / 2, v0 + 2 * h], [cx + w / 2, v0 + 2 * h]], { w: LW.det, u, nib: false });
  LN(k, [[cx - w / 2 + 6, v0], [cx + 3, v0 + h], [cx - 3, v0 + h], [cx - w / 2 + 6, v0 + 2 * h]], { w: LW.det, u, nib: false }); LN(k, [[cx + w / 2 - 6, v0], [cx - 3, v0 + h], [cx + 3, v0 + h], [cx + w / 2 - 6, v0 + 2 * h]], { w: LW.det, u, nib: false });
  if (u >= 1) { const sand = (NOW * .5) % 1; hatch([PX(k, cx - 24, v0 + 2 * h - 4), PX(k, cx + 24, v0 + 2 * h - 4), PX(k, cx, v0 + 2 * h - 4 - 40 * (.2 + .6 * sand))], { sp: 5, w: LW.hair, v: .9 }); }
}
// 'chậm rõ rệt' + đồng hồ cát viết sớm (trong lúc lời đọc 'thrashing…') để hiện trọn, đứng yên ≥ 1,5 s trước khi lướt sang FIG. 7 (PAN7_T0)
let PAN7_T0 = 0;   // đặt trong boot() = K.beat7 + .6
const CHAM0 = () => K.b6_thr + .43;
function stage6() {
  const k = 5, t = NOW; hdr(k, 'FIG. 6', K.beat6 + .2);
  const p0 = seg(t, K.beat6 + .35, K.b6_ram + .2); T(k, 'Bộ nhớ ảo có thể lớn hơn RAM', 540, 410, { size: 40, p: p0, ctr: p0 >= 1, id: 't6', grp: 't6' });
  const pv = seg(t, K.b6_lon - .8, K.b6_lon + .5), VV0 = 455, VV1 = 535;
  if (pv > 0) { FRAME(k, 'vbar', 190, VV0, 890, VV1, { p: pv, w: LW.det, grp: 'vbar' }); if (pv >= 1) { for (let i = 1; i < 7; i++) LN(k, [[190 + 100 * i, VV0], [190 + 100 * i, VV1]], { w: LW.thin, nib: false, v: .7 }); hatch(RECT(k, 541, VV0 + 2, 888, VV1 - 2), { sp: 9, w: LW.hair, v: .55 }); }
    T(k, 'bộ nhớ ảo', 540, 508, { size: 36, kn: true, knp: 12, p: seg(t, K.b6_lon - .3, K.b6_lon + .6), ctr: true, id: 'vl6', grp: 'vl6', inn: 'vbar' }); }
  const pr = seg(t, K.b6_ram - .2, K.b6_ram + .5), BV0 = 650, BV1 = 730;
  FRAME(k, 'ramb', 190, BV0, 540, BV1, { p: pr, w: LW.det, grp: 'ram6' }); T(k, 'RAM', 365, 702, { size: 40, p: seg(t, K.b6_ram, K.b6_ram + .5), ctr: false, id: 'rm6', grp: 'ram6', inn: 'ramb' });
  const ps = seg(t, K.b6_chua - .5, K.b6_chua + .3);
  FRAME(k, 'swpb', 540, BV0, 890, BV1, { p: ps, w: LW.det, grp: 'ram6', v: 1 }); T(k, 'swap', 715, 702, { size: 40, p: seg(t, K.b6_chua - .2, K.b6_chua + .4), id: 'sw6', grp: 'ram6', inn: 'swpb' });
  if (pr >= 1) LN(k, [[540, VV1 + 6], [540, BV0 - 6]], { w: LW.thin, dash: 'phantom', nib: false });
  // một trang rời RAM sang swap
  const pg = seg(t, K.b6_day - .1, K.b6_swap + .1), pgx = lerp(455, 618, eio(pg));
  if (t >= K.b6_chua - .1) { const a = seg(t, K.b6_chua - .1, K.b6_chua + .2), q = [PX(k, pgx - 19, 671), PX(k, pgx + 19, 671), PX(k, pgx + 19, 709), PX(k, pgx - 19, 709)]; knock(q); line(q, { w: LW.det, closed: true, u: a, nib: false }); }
  const pt = seg(t, K.b6_chua, K.b6_swap + .5);
  if (pt > 0) RUN(k, 'pgsw', [{ s: 'Trang chưa cần dùng', size: 34 }, { arrow: true, w: 46 }, { s: 'swap', size: 34 }], 540, 872, { p: pt, size: 34, grp: 'pgsw' });
  // thrashing: các đường RAM ⇄ swap dày dần
  for (let i = 0; i < 5; i++) { const dv = 22 + i * 13, q = seg(t, K.b6_paging + i * .45, K.b6_paging + i * .45 + .45); if (q <= 0) continue; const L = i % 2 ? [[715, BV1], [715, BV1 + dv], [365, BV1 + dv], [365, BV1]] : [[365, BV1], [365, BV1 + dv], [715, BV1 + dv], [715, BV1]]; LN(k, L, { w: LW.thin, u: q, nib: false, v: .95 }); if (q >= 1) { const e = L[3]; LN(k, [[e[0] - 8, e[1] + 14], [e[0], e[1]], [e[0] + 8, e[1] + 14]], { w: LW.thin, nib: false }); } }
  const pn = seg(t, K.b6_nhung, K.b6_thr + .5); if (pn > 0) RUN(k, 'thr1', [{ s: 'Nhu cầu vượt RAM', size: 34 }, { arrow: true, w: 46 }, { s: 'thrashing:', size: 34 }], 540, 1015, { p: pn, size: 34, grp: 'thr1' });
  const pc = seg(t, CHAM0(), CHAM0() + .5); T(k, 'chậm rõ rệt', 540, 1068, { size: 34, p: pc, ctr: pc >= 1, id: 'thr2', grp: 'thr2' });
  hourglass(k, 540, 1105, seg(t, CHAM0() + .05, CHAM0() + .5));
}

// ───────── FIG. 7 · tóm tắt: A, B → bảng trang → RAM (vòng về hook) ─────────
function stage7() {
  const k = 6, t = NOW; hdr(k, 'FIG. 7', PAN7_T0 + .55);
  const pa = seg(t, K.b7_moi - .1, K.b7_moi + .6), BV0 = 810, BV1 = 890;
  [{ id: 'A', cx: 360, who: 'A', sx0: 270, sx1: 294 }, { id: 'B', cx: 720, who: 'B', sx0: 786, sx1: 810 }].forEach(b => {
    FRAME(k, 'pr' + b.id, b.cx - 90, 420, b.cx + 90, 500, { p: pa, w: LW.det, grp: 'pr' + b.id });
    if (pa >= 1) { HAT(k, b.who, b.sx0, 420, b.sx1, 500, 1, 7); LN(k, [[b.sx0, 420], [b.sx1, 420], [b.sx1, 500], [b.sx0, 500]], { w: LW.thin, closed: true, nib: false }); T(k, b.id, b.cx, 479, { size: 48, p: seg(t, K.b7_moi + .1, K.b7_moi + .6), id: 'pl' + b.id, grp: 'pr' + b.id, inn: 'pr' + b.id }); }
    const pb = seg(t, K.b7_bang - .1, K.b7_bang + .8);
    ARW(k, [b.cx, 500], [b.cx, 580], seg(t, K.b7_moi + .3, K.b7_moi + .8), { w: LW.det });
    FRAME(k, 'bt7' + b.id, b.cx - 110, 585, b.cx + 110, 665, { p: pb, w: LW.det, grp: 'bt7' + b.id }); T(k, 'bảng trang', b.cx, 638, { size: 32, p: seg(t, K.b7_bang + .1, K.b7_bang + .8), id: 'bq' + b.id, grp: 'bt7' + b.id, inn: 'bt7' + b.id });
    const cxx = cellU(b.id === 'A' ? 2 : 7) + CW_ / 2, pc = seg(t, K.b7_ram - .4, K.b7_ram + .5); ARW(k, [b.cx, 665], [cxx, 800], pc, { w: LW.det, head: 13 });
  });
  const pr = seg(t, K.b7_ram - .5, K.b7_ram + .3);
  if (pr > 0) { RAMBAR(k, 'ram7', BV0, BV1, pr, ['', '', 'A', '', '', '', '', 'B', '', ''].map(x => x || null), seg(t, K.b7_ram + .4, K.b7_ram + 1.3)); }
  const pl = seg(t, K.b7_ram, K.b7_ram + .5); T(k, 'RAM', 540, 955, { size: 40, p: pl, ctr: pl >= 1, id: 'rl7', grp: 'rl7' });
  const p1 = seg(t, K.b7_moi, K.b7_ram + 1.6); if (p1 > 0) RUN(k, 'sum7', [{ s: 'Ảo riêng', size: 44 }, { arrow: true, w: 54 }, { s: 'bảng trang', size: 44 }, { arrow: true, w: 54 }, { s: 'RAM', size: 44 }], 540, 1060, { p: p1, size: 44, grp: 'sum7' });
  const p2 = seg(t, K.b7_pf, K.b7_nap + 1.3); T(k, 'page fault: nạp khi cần', 540, 1135, { size: 40, p: p2, ctr: p2 >= 1, id: 'pf7', grp: 'pf7' });
}

// ───────── FIG. 8 · outro ─────────
function stage8() {
  const k = 7, t = NOW, a = seg(t, K.beat8 - .1, K.beat8 + .4); if (a <= 0) return; hdr(k, 'FIG. 8', K.beat8 - .2);
  FRAME(k, 'outro', 190, 540, 890, 930, { dbl: true, ctr: true, grp: 'outro', p: seg(t, K.beat8, K.beat8 + .5), w: LW.det });
  const p1 = seg(t, K.beat8 + .1, K.beat8 + .9), p2 = seg(t, K.b8_follow + 1.2, K.b8_follow + 2.3);
  T(k, 'Follow kênh và ấn thích', 540, 690, { size: 60, p: p1, ctr: p1 >= 1, id: 'o1', grp: 'o', inn: 'outro' }); T(k, 'để không bỏ lỡ video mới!', 540, 772, { size: 60, p: p2, ctr: p2 >= 1, id: 'o2', grp: 'o', inn: 'outro' });
  if (a >= 1 && p2 >= 1) { LN(k, [[240, 830], [840, 830]], { w: LW.hair }); T(k, 'Giọng đọc tạo bằng TTS (AI)', 540, 892, { size: 34, p: seg(t, K.beat8 + 1.5, K.beat8 + 2.3), ctr: true, v: .92, id: 'tts', grp: 'tts', inn: 'outro' }); }
}
const STAGES = [stage1, stage2, stage3, stage4, stage5, stage6, stage7, stage8];

// ───────── phụ đề: thẻ "NOTE n" căn tâm 540 ở đáy ─────────
function subtitle(t) {
  let q = -1; TL.cues.forEach((c, i) => { if (c.burn && t >= c.t0 && t < c.t1 + .045) q = i; }); if (q < 0) return; const c = TL.cues[q], lines = c.text.replace(/ /g, ' ').split('\n'), n = TL.cues.slice(0, q + 1).filter(x => x.burn).length;
  const u = c.t0 === 0 ? 1 : clamp((t - c.t0) / .35), c2 = ov; c2.setTransform(1, 0, 0, 1, 0, 0); c2.font = '400 40px PH'; c2.letterSpacing = '0px';
  const ms = lines.map(l => c2.measureText(l)), wmax = Math.max(...ms.map(m => m.width)), bw = Math.max(wmax + 64, 360), lh = 48, bh = 28 + lh * lines.length, x0 = 540 - bw / 2, y1 = 1438, y0 = y1 - bh;
  c2.fillStyle = 'rgba(13,30,66,.88)'; c2.fillRect(x0, y0, bw, bh); c2.strokeStyle = 'rgba(232,240,250,.95)'; c2.lineWidth = 2.2; c2.strokeRect(x0, y0, bw, bh); c2.lineWidth = 1; c2.strokeRect(x0 + 6, y0 + 6, bw - 12, bh - 12);
  const tw = 136, ty0 = y0 - 22, th = 40; c2.fillStyle = 'rgba(13,30,66,.96)'; c2.fillRect(540 - tw / 2, ty0, tw, th); c2.lineWidth = 1.6; c2.strokeRect(540 - tw / 2, ty0, tw, th);
  c2.fillStyle = '#e8f0fa'; c2.font = '400 30px PH'; c2.textAlign = 'center'; c2.textBaseline = 'middle'; c2.letterSpacing = '2px'; c2.fillText('NOTE ' + n, 540, ty0 + th / 2 + 2); c2.letterSpacing = '0px';
  c2.font = '400 40px PH'; c2.textAlign = 'left'; c2.textBaseline = 'alphabetic'; const al = u;
  lines.forEach((l, i) => { const m = ms[i], lx = 540 - (m.actualBoundingBoxLeft + m.actualBoundingBoxRight) / 2 + m.actualBoundingBoxLeft, ly = y0 + 14 + 38 + i * lh; c2.save(); c2.beginPath(); c2.rect(lx - m.actualBoundingBoxLeft - 3, ly - 44, (m.actualBoundingBoxLeft + m.actualBoundingBoxRight + 6) * al, 60); c2.clip(); c2.fillText(l, lx, ly); c2.restore();
    BOX.push({ id: 'sub' + i, text: l, x0: 540 - (m.actualBoundingBoxLeft + m.actualBoundingBoxRight) / 2, x1: 540 + (m.actualBoundingBoxLeft + m.actualBoundingBoxRight) / 2, y0: ly - m.actualBoundingBoxAscent, y1: ly + m.actualBoundingBoxDescent, a: 1, done: u >= 1, grp: 'sub', ctr: 540, u: false }); });
  BOX.push({ id: 'subbox', text: 'subbox', x0, x1: x0 + bw, y0: ty0, y1, a: 1, done: true, grp: 'sub', ctr: 540, shape: true, size: 99 });
}

// ───────── khung hình ─────────
function frame(t) {
  NOW = t; BOX = []; const c = camAt(t); MOVING_ = c.panning;
  setCam({ x: c.x, y: c.y, z: c.z }); proj.k = 0; clear();
  const sc = (c.y - 270 - 690 / c.z - Y0) / DY;
  for (let k = 0; k < NST; k++) { if (Math.abs(sc - k) > .97) continue; STAGES[k](); }
  spine();
  subtitle(t > 0 ? t : 0.001);
  stampFx(t); nibs();
  comp(inkC, fxC, ovC, { sheet: [SW, SH], cam, seed: 7, fade: 0 });
}

// ───────── sự kiện âm thanh ─────────
function buildEvents() {
  const E = EVL; E.length = 0;
  // FIG.1
  ev(K.b1_addr + .05, 'pen', { d: .5, v: .8 }); ev(K.b1_addr + .6, 'pen', { d: .5, v: .8 }); ev(K.b1_khac - .5, 'hatch', { d: .6 }); ev(K.b1_khac + .1, 'pen', { d: .5 }); ev(K.stamp, 'stamp');
  PANS.forEach((p, i) => { ev(p.t0 + .03, 'pan', { d: p.t1 - p.t0, v: .8 }); ev(p.t1 - .04, 'land', { v: .55 }); });
  // FIG.2
  ev(K.b2_diachi, 'letters', { d: 1.3 }); ev(K.b2_moi, 'pen', { d: .7 }); ev(K.b2_moi + .7, 'hatch', { d: .6 }); ev(K.b2_moi + .4, 'letters', { d: 1.2 }); ev(K.b2_nhu, 'letters', { d: 1.0 }); ev(K.b2_he, 'letters', { d: 2.0, v: .8 });
  ev(K.b2_chia, 'pen', { d: .7 }); for (let i = 0; i < 6; i++) ev(K.b2_chia + .4 + i * .2, 'hatch', { d: .3, v: .8 }); ev(K.b2_ram, 'letters', { d: .5 });
  // FIG.3
  ev(K.b3_trang, 'pen', { d: .8 }); for (let i = 1; i < 10; i++) ev(K.b3_trang + .6 + i * .05, 'tick', { p: 62 + (i % 5) * 2, v: .35 });
  ev(K.b3_moi + .1, 'letters', { d: 1.3 }); ev(K.b3_bang, 'pen', { d: .9 }); ev(K.b3_bang, 'pen', { d: .9 }); ev(K.b3_ghi, 'letters', { d: 1.5 }); ev(K.b3_ghi + .5, 'letters', { d: .8 });
  ev(K.b3_x86, 'letters', { d: 2.0 }); ev(K.b3_4kib - .1, 'pen', { d: .5 }); ev(K.b3_hai, 'pen', { d: .5 }); ev(K.b3_non, 'pen', { d: 1.0 }); ev(K.b3_non + .8, 'hatch', { d: .8 }); ev(K.b3_hai2, 'letters', { d: 1.6 }); ev(K.b3_ghi + 2.2, 'letters', { d: 1.8, v: .7 });
  ev(K.b3_non + 1.0, 'click', { p: 66 }); ev(K.b3_non + 1.4, 'click', { p: 70 });
  // FIG.4
  ev(K.b4_truy - .2, 'pen', { d: .5 }); ev(K.b4_truy, 'pen', { d: .5 }); ev(K.b4_truy + .1, 'letters', { d: .6 }); ev(K.b4_phan - .1, 'pen', { d: .9 }); ev(K.b4_phan + .2, 'letters', { d: 1.4 });
  ev(K.b4_he - .1, 'pen', { d: .6 }); ev(K.b4_he + .1, 'letters', { d: .6 }); ev(K.b4_he + .8, 'pen', { d: .4 }); ev(K.b4_he + .35, 'letters', { d: 1.0 });
  ev(K.b4_cpu - .1, 'pen', { d: .7 }); for (let i = 0; i < 3; i++) ev(K.b4_cpu + 1.1 + i * .25, 'click', { p: 67 + i * 2 }); ev(K.b4_ten, 'letters', { d: 1.5 });
  // FIG.5
  ev(K.sil2_b + .05, 'pen', { d: .5 }); ev(K.sil2_b + .3, 'letters', { d: .7 }); ev(K.sil2_b + .4, 'letters', { d: .8 }); ev(K.b5_pf, 'thud'); ev(K.b5_neu + .7, 'pen', { d: .5 }); ev(K.b5_neu + .8, 'letters', { d: 1.4 });
  [0, 1, 2, 3].forEach(i => { }); ev(K.b5_he, 'pen', { d: .5 }); ev(K.b5_he + .2, 'letters', { d: 1.1 }); ev(K.b5_nap - .15, 'pen', { d: .5 }); ev(K.b5_nap, 'letters', { d: 1.6 }); ev(K.b5_roi - .05, 'pen', { d: .5 });
  ev(FLIP(), 'flip'); ev(K.b5_roi + .2, 'letters', { d: 1.0 }); ev(K.b5_chay + .1, 'pen', { d: 1.0 }); ev(K.b5_chay + 1.1, 'loop'); ev(K.b5_voi, 'letters', { d: 1.6 });
  // FIG.6
  ev(K.beat6 + .35, 'letters', { d: 1.8 }); ev(K.b6_lon - .8, 'pen', { d: 1.0 }); ev(K.b6_lon + .5, 'hatch', { d: .8 }); ev(K.b6_ram - .2, 'pen', { d: .6 }); ev(K.b6_chua - .5, 'pen', { d: .6 }); ev(K.b6_chua, 'letters', { d: 1.2 }); ev(K.b6_day, 'page', { d: .9 });
  ev(K.b6_nhung, 'letters', { d: 2.0 }); for (let i = 0; i < 5; i++) ev(K.b6_paging + i * .45, 'pen', { d: .4, v: .7 }); for (let i = 0; i < 10; i++) ev(K.b6_paging + .2 + i * .22, 'click', { p: 60 + (i % 4) * 2, v: .5 + i * .04 }); ev(CHAM0(), 'letters', { d: .6 }); ev(CHAM0() + .05, 'pen', { d: .5 });
  // FIG.7, 8
  ev(K.b7_moi, 'pen', { d: .5 }); ev(K.b7_moi + .3, 'pen', { d: .5 }); ev(K.b7_bang, 'pen', { d: .7 }); ev(K.b7_ram - .4, 'pen', { d: .8 }); ev(K.b7_ram, 'hatch', { d: .8 }); ev(K.b7_moi + .2, 'letters', { d: 2.2, v: .8 }); ev(K.b7_pf, 'letters', { d: 1.6 });
  ev(K.beat8, 'pen', { d: .6 }); ev(K.beat8 + .1, 'letters', { d: 1.0 }); ev(K.b8_follow + 1.2, 'letters', { d: 1.0 });
  E.sort((a, b) => a.t - b.t);
}

async function boot() {
  TL = await (await fetch('timeline.json')).json(); K = TL.K;
  await Promise.all([document.fonts.load('400 40px PH', 'Ag đồng ắằẳẵặấầẩẫậ ềểễệ ơờởỡợ ưừửữự ·≠…'), document.fonts.load('500 30px JBM', 'present = 01 0x1000 ()_')]);
  const pan = (a, b, from) => ({ t0: a, t1: b, from, to: from + 1 });
  PAN7_T0 = +(K.beat7 + .6).toFixed(3);
  const pe = (n, o) => +(K['beat' + n + '_end'] - o).toFixed(3);   // mốc lướt FIG bám cuối nhịp (lệch so với cuối nhịp như bản trước)
  const P = [pe(1, .11), pe(2, .08), pe(3, .11), pe(4, .19), pe(5, .17), null, pe(7, .16)];
  PANS = [pan(P[0], P[0] + .6, 0), pan(P[1], P[1] + .6, 1), pan(P[2], P[2] + .6, 2), pan(P[3], P[3] + .6, 3), pan(P[4], P[4] + .6, 4), pan(PAN7_T0, PAN7_T0 + .6, 5), pan(P[6], P[6] + .6, 6)];
  ZOOMS = [[0, 1], [P[0] - .15, 1.02], [P[0], 1.02], [P[0] + .6, 1.0], [K.b3_khung - .9, 1.0], [K.b3_non - .3, 1.04], [P[2] - .28, 1.04], [P[2] + .6, 1.0], [K.b5_pf - .8, 1.0], [K.b5_pf + .4, 1.06], [K.b5_he - .23, 1.06], [K.b5_tim + .25, 1.0], [K.sil3_a, 1.0], [K.b6_cham - .25, .97], [PAN7_T0, .97], [PAN7_T0 + .6, 1.0], [TL.dur, 1.0]];
  buildEvents();
  window.DUR = TL.dur; window.SUBS = TL.cues; window.EV = EVL;
  window.TEXTS = t => { frame(t); return BOX.map(b => ({ ...b })); }; window.MOVING = t => { frame(t); return MOVING_; };
  window.render = t => { frame(t); }; window.render(0); window.READY = true;
}
boot();
