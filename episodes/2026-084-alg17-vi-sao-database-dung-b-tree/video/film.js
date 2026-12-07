// film.js — ALG-17 "Vì sao nhiều database dùng B-Tree cho index?" (Lemo-Opuscar · iso-infographic · 1080×1920 · 24 fps)
// Mỗi nhịp lời đọc = một "bảng" (cảnh) trượt lên từ dưới; bảng cũ trượt lên và rời khung (máy nghiêng xuống qua các tầng).
// Mốc thời gian lấy từ timeline.json (K, Whisper); số/code từ onscreen.json (do make_onscreen.py chạy lại research/code + assert); nhãn chữ là literal của storyboard.md.
import { Iso, tri, clamp, lerp, seg, ss, eo, eio, back, mix, hex, TAU, C30 } from './engine.js';
const W = 1080, H = 1920, CX = 540;
const cv = document.getElementById('c'), g = cv.getContext('2d');
let K = null, ON = null, TL = null, NOW = 0, DY = 0, BOX = [];
const EVL = [];                                   // sự kiện âm thanh (mix.py đọc events.json)
const ev = (t, type, o = {}) => EVL.push({ t: +t.toFixed(3), type, d: o.d ?? 0.1, pan: o.pan ?? 0, p: o.p ?? 0, v: o.v ?? 1 });

// ───────── màu: mỗi hue một nghĩa ─────────
const GROUND = '#EEEAE0', PAPER = '#FBFAF5', INK = '#2B2D33', INK2 = '#575C68', RULE = '#C9C3B3';
const T = { blue: tri('#4A8FD6'), grey: tri('#8A92A3'), amber: tri('#EDAE3A'), mint: tri('#35BE98'), coral: tri('#E5614B'), slate: tri('#4B5366'), navy: tri('#2A62A8'), b1: tri('#E6E0CF'), b2: tri('#C2BAA7'), b3: tri('#938B77') };
const CORAL = '#D8513B';
const triMix = (a, b, t) => a.map((c, i) => hex(mix(c, b[i], t)));
const FONTS = { sans: w => `${w} %spx BVP`, mono: () => `500 %spx JBM` };

// ───────── chữ: đo bằng nét mực (actualBoundingBox), ghi hộp cho check_center / check_layout ─────────
function inkM(s, font, ls = 0) { g.font = font; g.letterSpacing = ls + 'px'; const m = g.measureText(s); return { abl: m.actualBoundingBoxLeft, abr: m.actualBoundingBoxRight, asc: m.actualBoundingBoxAscent, desc: m.actualBoundingBoxDescent, w: m.actualBoundingBoxLeft + m.actualBoundingBoxRight }; }
const fontOf = (o, size) => o.mono ? `500 ${size}px JBM` : `${o.w || 400} ${size}px BVP`;
// TX: o = {id, s, x, y, size, w, mono, col, t0, d, align:'c'|'l', grp, halo, a, ls}; x = tâm nét mực (align c) hoặc mép trái nét mực (align l)
function TX(o) {
  if (NOW < o.t0) return null;
  const font = fontOf(o, o.size), ls = o.ls || 0, m = inkM(o.s, font, ls);
  const left = o.raw ? o.x - m.abl : o.align === 'l' ? o.x : o.x - m.w / 2, x = left + m.abl;           // gốc vẽ: nét mực bên trái = left
  const d = o.d ?? 0.3, k = clamp((NOW - o.t0) / d), al = clamp((NOW - o.t0) / 0.12) * (o.a ?? 1);
  const box = { id: o.id || o.s.slice(0, 12), text: o.s, x0: left, x1: left + m.w, y0: o.y - m.asc + DY, y1: o.y + m.desc + DY, a: al, done: k >= 1, grp: o.grp || 'txt', ctr: o.align === 'l' ? null : o.x, u: !!o.u, size: o.size };
  BOX.push(box);
  g.save(); g.globalAlpha = al; g.font = font; g.letterSpacing = ls + 'px'; g.textAlign = 'left'; g.textBaseline = 'alphabetic';
  if (k < 1) { g.beginPath(); g.rect(left - 6, o.y - o.size * 1.3, (m.w + 12) * ss(k), o.size * 1.8); g.clip(); }
  if (o.halo !== false) { g.lineJoin = 'round'; g.strokeStyle = o.haloCol || GROUND; g.lineWidth = 7; g.strokeText(o.s, x, o.y); }
  g.fillStyle = o.col || INK; g.fillText(o.s, x, o.y); g.restore();
  return { box, left, w: m.w, x };
}
const TC = (id, s, y, size, t0, o = {}) => TX({ id, s, x: CX, y, size, t0, ...o });                 // canh giữa x=540
// một dòng gồm nhiều đoạn (chữ + mũi tên vẽ bằng nét), canh giữa theo tổng nét mực
function RUNS(id, cx, y, items, t0, o = {}) {
  const gap = o.gap ?? 14; let tot = 0; const ms = items.map(it => { if (it.arrow) return { w: it.w || 54 }; const m = inkM(it.s, fontOf(it, it.size), it.ls || 0); return { w: m.w }; });
  ms.forEach(m => tot += m.w); tot += gap * (items.length - 1); let x = cx - tot / 2; const x00 = x; let asc = 0, desc = 0;
  items.forEach((it, i) => {
    if (it.arrow) { arrowH(x, y - (it.size || 36) * 0.32, ms[i].w, it.col || INK, clamp((NOW - t0) / 0.25), 3.2); }
    else { TX({ id: id + '_' + i, s: it.s, x, y, size: it.size, w: it.w, mono: it.mono, col: it.col, t0: it.t0 ?? t0, d: it.d ?? 0.25, align: 'l', grp: o.grp, halo: o.halo, haloCol: o.haloCol, ls: it.ls }); const m = inkM(it.s, fontOf(it, it.size), it.ls || 0); asc = Math.max(asc, m.asc); desc = Math.max(desc, m.desc); }
    x += ms[i].w + gap;
  });
  if (NOW >= t0) BOX.push({ id: id + '_u', text: items.map(i => i.s || '→').join(' '), x0: x00, x1: x00 + tot, y0: y - asc + DY, y1: y + desc + DY, a: 1, done: NOW >= t0 + 0.3, grp: o.grp || 'txt', ctr: cx, u: true });
  return { x0: x00, x1: x00 + tot };
}
function arrowH(x, y, w, col, k, lw = 3) {      // mũi tên → vẽ bằng nét
  if (k <= 0) return; g.save(); g.strokeStyle = col; g.lineWidth = lw; g.lineCap = 'round'; g.lineJoin = 'round'; const xe = x + w * eo(k);
  g.beginPath(); g.moveTo(x, y); g.lineTo(xe, y); g.stroke(); if (k > .6) { const h = 9 * eo(seg(k, .6, 1)); g.beginPath(); g.moveTo(xe - h, y - h); g.lineTo(xe, y); g.lineTo(xe - h, y + h); g.stroke(); } g.restore();
}
function rr(x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, w, h, r); }
// thẻ giấy: viền ink 2 px, đáy dày (khối phẳng ba sắc độ, chỉ lệch xuống để giữ đối xứng ngang)
function CARD(x, y, w, h, t0, o = {}) {
  if (NOW < t0) return 0; const k = eo((NOW - t0) / (o.d ?? 0.35)), e = o.e ?? 7; g.save(); g.globalAlpha = k;
  rr(x, y + e, w, h, 16); g.fillStyle = o.edge || '#CFC8B6'; g.fill();
  rr(x, y, w, h, 16); g.fillStyle = o.fill || PAPER; g.fill(); g.lineWidth = 2; g.strokeStyle = INK; g.stroke(); g.restore(); return k;
}
const mk = (cx, cy, k, cz = 0) => { const I = new Iso(g, 2 * cx, 2 * cy); I.cam = { x: 0, y: 0, z: cz, k }; return I; };
function isoRing(I, x, y, z, r, col, a, lw = 3.2) {
  if (a <= 0) return; const [sx, sy] = I.P(x, y, z), k = I.cam.k; g.save(); g.globalAlpha = a; g.strokeStyle = col; g.lineWidth = lw; g.beginPath(); g.ellipse(sx, sy, 1.2247 * r * k, 0.7071 * r * k, 0, 0, TAU); g.stroke(); g.restore();
}
function tick(cx, cy, s, col, k, lw = 5) { if (k <= 0) return; g.save(); g.strokeStyle = col; g.lineWidth = lw; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); const a = [cx - s * .5, cy], b = [cx - s * .15, cy + s * .38], c = [cx + s * .5, cy - s * .42]; g.moveTo(a[0], a[1]); if (k < .4) g.lineTo(lerp(a[0], b[0], k / .4), lerp(a[1], b[1], k / .4)); else { g.lineTo(b[0], b[1]); g.lineTo(lerp(b[0], c[0], (k - .4) / .6), lerp(b[1], c[1], (k - .4) / .6)); } g.stroke(); g.restore(); }
function cross(cx, cy, s, col, k, lw = 5) { if (k <= 0) return; g.save(); g.strokeStyle = col; g.lineWidth = lw; g.lineCap = 'round'; const r = s * .4; g.beginPath(); g.moveTo(cx - r, cy - r); g.lineTo(lerp(cx - r, cx + r, Math.min(1, k * 2)), lerp(cy - r, cy + r, Math.min(1, k * 2))); if (k > .5) { g.moveTo(cx + r, cy - r); g.lineTo(lerp(cx + r, cx - r, (k - .5) * 2), lerp(cy - r, cy + r, (k - .5) * 2)); } g.stroke(); g.restore(); }

// ───────── khối trang (page) ─────────
const PS = 5.2, PT = 0.8, PST = 1.15;               // chân trang · dày · bước tầng
function slab(I, x, y, z, base, o = {}) {           // một trang: khối + các ô khoá trên mặt trước (+y)
  const s = o.s ?? PS, d = o.d ?? PS, th = o.th ?? PT, tr = o.lit ? triMix(base, o.litCol || T.mint, o.lit) : base;
  I.box(x, y, z, s, d, th, tr, { cull: false });
  const n = o.keys || 0; if (n > 0) { const cw = o.cw ?? 0.62, gp = o.gap ?? 0.2, tot = n * cw + (n - 1) * gp, x0 = x + (s - tot) / 2; for (let i = 0; i < n; i++) I.box(x0 + i * (cw + gp), y + d, z + 0.17, cw, 0.07, th - 0.34, o.kt || T.amber, { cull: false, bias: 0.05 }); }
}
function board(I, hx, o = {}) {                      // tấm bảng nổi + lớp tầng đất ở mép + bóng
  const [sx, sy] = I.P(0, 0, -(o.th ?? 2.6)); g.save(); const gr = g.createRadialGradient(sx, sy + hx * I.cam.k * .55, 10, sx, sy + hx * I.cam.k * .55, hx * I.cam.k * 1.55); gr.addColorStop(0, 'rgba(60,50,40,.2)'); gr.addColorStop(1, 'rgba(60,50,40,0)');
  g.fillStyle = gr; g.save(); g.translate(sx, sy + hx * I.cam.k * .7); g.scale(1, .34); g.beginPath(); g.arc(0, 0, hx * I.cam.k * 1.55, 0, TAU); g.fill(); g.restore(); g.restore();
  const th = o.th ?? 2.6; I.box(-hx, -hx, -th, 2 * hx, 2 * hx, th * .45, T.b3, { cull: false, layer: 0 }); I.box(-hx, -hx, -th * .55, 2 * hx, 2 * hx, th * .38, T.b2, { cull: false, layer: 0 }); I.box(-hx, -hx, -th * .17, 2 * hx, 2 * hx, th * .17, T.b1, { cull: false, layer: 0 });
}
function tower(I, cx, cy, n, base, o = {}) {         // tháp n trang: số khối = số tầng
  const lit = o.lit || (() => 0), z0 = o.z0 ?? 0;
  for (let i = 0; i < n; i++) { const zi = z0 + (n - 1 - i) * PST, dz = o.dz ? o.dz(i) : 0; if (dz === null) continue; slab(I, cx - PS / 2, cy - PS / 2, zi + dz, base, { keys: o.keys, lit: lit(i), litCol: o.litCol, s: PS, d: PS, kt: o.kt, cw: o.cw, gap: o.gap }); }
}
const PNOTE = [60, 62, 64, 67, 69, 72, 74, 76, 79, 81];  // gam ngũ cung (nốt marimba)

// ───────── cảnh ─────────
// S1 · hook: hai tháp trang. Khung 0 đã đủ chữ + số (quy tắc 1).
function S1(t) {
  const k = 18 * (1 + 0.03 * ss(t / 7.3)), I = mk(CX, 925, k);
  board(I, 8.5);
  const TXc = 5.6, left = (i) => { const u = i / 19, tt = K.b1_ring + 0.02 + (K.b1_20 + 0.5 - K.b1_ring) * (1 - Math.pow(1 - u, 1.6)); return tt; }, rightT = [K.b1_chi + 0.06, K.b1_3 - 0.02, K.b1_tang + 0.04];
  tower(I, -TXc, TXc, 20, T.grey, { keys: 1, cw: 0.9, litCol: T.slate, lit: i => ss((t - left(i)) / 0.12) });       // i = 0 là trang gốc (trên cùng)
  tower(I, TXc, -TXc, 3, T.blue, { keys: 5, litCol: T.navy, lit: i => ss((t - rightT[i]) / 0.12) });
  I.flush();
  // vòng "đang ở đây" chạy xuống từng trang
  for (let i = 0; i < 20; i++) { const a = 1 - clamp((t - left(i)) / 0.3); if (t >= left(i) && a > 0) isoRing(I, -TXc, TXc, (19 - i) * PST + PT, 1.1 + 1.3 * (1 - a), '#1C8A6B', a * .9); }
  for (let i = 0; i < 3; i++) { const a = 1 - clamp((t - rightT[i]) / 0.5); if (t >= rightT[i] && a > 0) isoRing(I, TXc, -TXc, (2 - i) * PST + PT, 1.1 + 1.6 * (1 - a), '#1C8A6B', a * .9); }
  // tiêu đề, ghi chú
  TC('title1', 'Vì sao nhiều database', 302, 56, -1, { w: 600, d: 0.01 }); TC('title2', 'dùng B-Tree cho index?', 372, 56, -1, { w: 600, d: 0.01 });
  TC('note', '1.000.000 khoá · fan-out là ví dụ giả định', 428, 30, -1, { col: INK2, d: 0.01 });
  // chú giải giữa hai tháp
  TC('leg1', '1 khối ~', 670, 30, -1, { w: 600, d: 0.01 }); TC('leg2', '1 trang', 712, 30, -1, { w: 600, d: 0.01 }); TC('leg3', '(mô hình)', 754, 30, -1, { w: 600, d: 0.01 });
  // hai cột nhãn dưới bảng, đối xứng quanh 540
  const cl = CX - 168, cr = CX + 168;
  TX({ id: 'l_a', s: 'Nhị phân cân bằng:', x: cl, y: 1176, size: 30, w: 600, t0: -1, d: 0.01 });
  TX({ id: 'r_a1', s: 'Nhiều nhánh', x: cr, y: 1146, size: 30, w: 600, t0: -1, d: 0.01 }); TX({ id: 'r_a2', s: '(giả định 100', x: cr, y: 1186, size: 30, w: 600, t0: -1, d: 0.01 }); TX({ id: 'r_a3', s: 'nhánh/nút):', x: cr, y: 1226, size: 30, w: 600, t0: -1, d: 0.01 });
  RUNS('l_n', cl, 1290, [{ s: '20', size: 60, w: 400, col: INK }, { s: 'tầng', size: 30, w: 600, col: INK }], -1, { gap: 14 });
  RUNS('r_n', cr, 1290, [{ s: '3', size: 60, w: 400, col: INK }, { s: 'tầng', size: 30, w: 600, col: INK }], -1, { gap: 14 });
}
// S2 · ba database
function S2(t) {
  const items = [['PostgreSQL:', ['CREATE INDEX mặc định', '= B-tree'], K.b2_pg - 0.1], ['MySQL InnoDB:', ['trừ spatial, index là B-tree'], K.b2_inno - 0.1], ['SQLite:', ['index là b-tree'], K.b2_sql - 0.1]];
  items.forEach(([nm, dt, t0], i) => {
    const y = 300 + i * 235, k = CARD(180, y, 720, 205, t0, {}); if (!k) return;
    const I = mk(280, y + 100, 15); const rise = (1 - back(clamp((NOW - t0) / 0.5), 1.8)) * 40;
    for (let j = 0; j < 3; j++) I.cyl(0, 0, j * 1.45 - rise / 15, 2.3, 1.0, T.blue, { cull: false, n: 28 });
    I.flush();
    TX({ id: 'nm' + i, s: nm, x: 380, y: y + 80, size: 40, w: 600, t0: t0 + 0.12, align: 'l', haloCol: PAPER }); dt.forEach((ln, j) => TX({ id: 'dt' + i + j, s: ln, x: 380, y: y + 126 + j * 46, size: 32, w: 400, t0: t0 + 0.25 + j * 0.1, align: 'l', haloCol: PAPER }));
  });
  TC('src2', 'docs PostgreSQL 19, MySQL 8.4, SQLite', 1066, 30, K.b2_vay + 0.05, { col: INK2 }); TC('lab2', 'một số database phổ biến, không phải tất cả', 1116, 30, K.beat2 + 0.9, { w: 600 });
}
// S3 · một nút = một trang
function S3(t) {
  const k = 29, I = mk(CX, 840, k), zp = 6.6, keys = 5;
  const rise = 1 - eo(clamp((NOW - (K.beat3 + 0.1)) / 0.7));       // trang nổi lên
  const dz = rise * 10;
  I.box(-7.2, -3.2, -0.6, 14.4, 6.4, 0.6, T.b1, { cull: false, layer: 0 }); I.box(-7.2, -3.2, -1.5, 14.4, 6.4, 0.9, T.b2, { cull: false, layer: 0 });
  // trang chính (cha)
  const pw = 10, pd = 4.2;
  slab(I, -pw / 2, -pd / 2, zp + dz, T.blue, { s: pw, d: pd, th: 1.1, keys: 0 });
  const kt = clamp((NOW - K.b3_nhieu) / 1.0);                      // khoá hiện ra theo "nhiều khoá"
  for (let i = 0; i < keys; i++) { const a = back(clamp(kt * 1.6 - i * 0.18), 2.0); if (a > 0.01) I.box(-pw / 2 + 0.9 + i * 1.95, -0.5, zp + dz + 1.1, 1.2, 1.0, 0.45 * a, T.amber, { cull: false }); }
  // trụ con trỏ + K+1 trang con
  const pk = clamp((NOW - (K.b3_nhanh - 0.1)) / 1.0);
  for (let i = 0; i <= keys; i++) { const px = -pw / 2 + 0.0 + i * 1.95 + 0.0 + 0.0 - 0.0; const cxp = -pw / 2 + 0.0 + (i) * 1.95; const a = clamp(pk * 1.8 - i * 0.15);
    const xp = -4.9 + i * 1.96; if (a <= 0) continue; const hgt = (zp - 1.0) * eo(a);
    I.box(xp - 0.14, -0.14, zp + dz - hgt, 0.28, 0.28, hgt, T.mint, { cull: false });
    const land = clamp(a * 1.2 - 0.1), by = back(land, 2.0); I.box(xp - 0.8, -0.8, 0.0, 1.6, 1.6, 0.5 * by, T.blue, { cull: false });
  }
  I.flush();
  TC('t3a', 'trang cố định (PostgreSQL: thường 8 kB)', 318, 32, K.b3_trang, { w: 600 });
  TC('t3b', 'Giải thích: mỗi nút ~ một trang', 1190, 32, K.b3_moi, { w: 600 });
  // pin: "K khoá" và "K+1 con trỏ"
  if (kt > 0.4) { TX({ id: 'pk', s: 'K khoá', x: 740, y: 560, size: 32, w: 600, t0: K.b3_nhieu + 0.3, align: 'l' }); }
  if (pk > 0.5) { TX({ id: 'pp', s: 'K+1 con trỏ', x: 720, y: 780, size: 32, w: 600, t0: K.b3_nhanh + 0.2, align: 'l' }); }
}
// S4 · code + phép tính
const CODEX = 215, CODEY = 342, LH = 46;
function S4(t) {
  const x0 = 180, cy0 = 296; CARD(x0, cy0, 720, 462, K.beat4 - 0.05, { fill: '#F6F4EC' });
  ON.code.forEach((ln, i) => { const t0 = K.beat4 + 0.1 + i * 0.2; if (!ln) return;
    if (i <= 5 && NOW > K.b4_100b - 0.1) { /* khối levels: viền xanh */ }
    TX({ id: 'cd' + i, s: ln, x: CODEX, y: CODEY + i * LH + 22, size: 32, mono: true, t0, d: 0.22, align: 'l', raw: true, haloCol: '#F6F4EC', ls: 0.4 }); });
  // thanh nhấn hai hàm
  const hb = (i0, i1, tm, col) => { if (NOW < tm) return; const a = ss((NOW - tm) / 0.3); g.save(); g.globalAlpha = a * .22; g.fillStyle = col; rr(x0 + 14, CODEY + i0 * LH + 4, 692, (i1 - i0 + 1) * LH - 4, 8); g.fill(); g.restore(); };
  hb(0, 5, K.b4_100b - 0.15, '#4A8FD6'); hb(7, 8, K.b4_nhi - 0.1, '#7B8394');
  // hai dòng tính
  const eq = (y, parts, icon, tm) => { const k = CARD(180, y, 720, 100, tm, { e: 6 }); if (!k) return; icon(); RUNS('eq' + y, 585, y + 64, [{ s: parts[0], size: 36, w: 600, mono: false }, { arrow: true, w: 50, col: INK }, { s: parts[1], size: 36, w: 600 }], tm + 0.12, { gap: 16, haloCol: PAPER }); };
  eq(790, ON.eq1, () => { const I = mk(250, 850, 9); for (let i = 0; i < 3; i++) slab(I, -1.6, -1.6, (2 - i) * 1.5 - 2.2, T.blue, { s: 3.2, d: 3.2, th: 0.9, keys: 3, cw: .5, gap: .15 }); I.flush(); }, K.b4_100b - 0.1);
  eq(918, ON.eq2, () => { const I = mk(250, 969, 2.8); for (let i = 0; i < 20; i++) slab(I, -1.6, -1.6, (19 - i) * 1.15 - 11, T.grey, { s: 3.2, d: 3.2, th: 0.7 }); I.flush(); }, K.b4_nhi - 0.15);
  // bảng đầu ra: hàng tiêu đề + hàng 1000000
  TABLE(1050, [ON.header, ON.row6], K.b4_trieu - 0.3, 1, 2);
  TC('lab4', 'cây đầy lý tưởng · fan-out giả định', 1226, 30, K.b4_trong, { col: INK2 });
}
// bảng lưới: cột canh giữa, mỗi ô là một chuỗi nguyên văn của output.txt
const COLW = [236, 250, 110, 110];
function TABLE(y, rows, t0, hiRow, hiCol, o = {}) {
  const rh = 52, x0 = CX - 353, w = 706; if (NOW < t0) return;
  CARD(x0, y, w, rows.length * rh, t0, { e: 6, fill: PAPER });
  let xs = [x0]; COLW.forEach(c => xs.push(xs[xs.length - 1] + c));
  g.save(); g.strokeStyle = RULE; g.lineWidth = 1.5; for (let c = 1; c < 4; c++) { g.beginPath(); g.moveTo(xs[c], y + 6); g.lineTo(xs[c], y + rows.length * rh - 6); g.stroke(); } for (let r = 1; r < rows.length; r++) { g.beginPath(); g.moveTo(x0 + 10, y + r * rh); g.lineTo(x0 + w - 10, y + r * rh); g.stroke(); } g.restore();
  rows.forEach((row, r) => row.forEach((cell, c) => { const tr = (o.tr && o.tr[r]) || t0 + 0.1 + r * 0.15; const hi = (r === hiRow && c === hiCol), cx = (xs[c] + xs[c + 1]) / 2, cy = y + r * rh + 35;
    if (hi && NOW >= tr) { const a = ss((NOW - tr - 0.3) / 0.3); g.save(); g.globalAlpha = a * .28; g.fillStyle = c === 3 ? '#4A8FD6' : '#4A8FD6'; rr(xs[c] + 4, y + r * rh + 5, COLW[c] - 8, rh - 10, 8); g.fill(); g.restore(); }
    TX({ id: `tb${r}_${c}`, s: cell, x: cx, y: cy, size: 30, mono: true, w: r === 0 ? 700 : 500, t0: tr, d: 0.2, ctr: null, haloCol: PAPER, col: r === 0 ? INK2 : INK, ls: 0 }); }));
}
// S5 · 1 tỉ khoá + gốc đầy tách
function S5(t) {
  TABLE(296, [ON.header, ON.row6, ON.row9], K.beat5 - 0.05, 2, 3, { tr: [K.beat5, K.beat5 + 0.05, K.b5_ti] });
  // hai bục đối xứng quanh x=540 (cùng cỡ, cùng k): trái = tháp 3 → 4 tầng (cột F=500), phải = gốc đầy → tách
  const LX = CX - 180, RX = CX + 180, KK = 16, HX = 5.4;
  const I = mk(LX, 800, KK), add = clamp((NOW - (K.b5_4 - 0.84)) / 0.5);
  board(I, HX, { th: 1.6 });
  for (let i = 0; i < 4; i++) { const zi = (3 - i) * PST; if (i === 0 && add <= 0) continue; const dz = i === 0 ? (1 - back(add, 2.0)) * 8 : 0; if (i === 0 && add < 1 && dz > 7.9) continue; slab(I, -PS / 2, -PS / 2, zi + dz, T.blue, { keys: 5 }); }
  I.flush();
  const four = NOW >= K.b5_4 - 0.54; // đổi nhãn khi lời nói 1 tỷ khoá đã xong và sắp nói 4 tầng (~41,8 s)
  RUNS('tw_n', LX, 1030, [{ s: four ? '4' : '3', size: 56, w: 400 }, { s: 'tầng', size: 30, w: 600 }], K.beat5 + 0.3, { gap: 14 });
  TX({ id: 'tw_k', s: four ? '1.000.000.000 khoá' : '1.000.000 khoá', x: LX, y: 1086, size: 30, w: 600, t0: K.beat5 + 0.3, col: INK2 });
  RUNS('rt_n', RX, 1030, [{ s: '500', size: 56, w: 400 }, { s: 'nhánh/nút', size: 30, w: 600 }], K.beat5 + 0.3, { gap: 14 });
  TX({ id: 'rt_k', s: 'fan-out giả định', x: RX, y: 1086, size: 30, w: 600, t0: K.beat5 + 0.3, col: INK2 });
  // cột phải: gốc đầy → tách → gốc mới rơi xuống
  const I2 = mk(RX, 800, KK); board(I2, HX, { th: 1.6 });
  const tS = K.b5_cay + 0.0, tSep = clamp((NOW - tS) / 0.5), tDrop = K.b5_them - 0.35, drop = clamp((NOW - tDrop) / 0.5);
  const sp = 1.9 * eo(tSep);
  if (tSep <= 0) slab(I2, -2.6, -2.6, 0.2, T.blue, { keys: 5 }); else { slab(I2, -2.6 - sp, -2.6, 0.2, T.blue, { s: 2.6, d: 5.2, keys: 2, cw: .5, gap: .16 }); slab(I2, sp, -2.6, 0.2, T.blue, { s: 2.6, d: 5.2, keys: 2, cw: .5, gap: .16 }); }
  if (drop > 0) { const z = 0.2 + 2.2 + (1 - eo(drop)) * 9, sq = drop > 0.98 ? 1 - 0.18 * Math.sin(clamp((NOW - (tDrop + 0.5)) / 0.25) * Math.PI) : 1; slab(I2, -1.8, -1.8, z, T.blue, { keys: 1, cw: .7, s: 3.6, d: 3.6, th: 0.8 * sq }); }
  I2.flush();
  TC('cap5', 'chỉ thêm tầng khi nút gốc đầy', 1150, 32, K.b5_cay, { w: 600 });
  TX({ id: 'n5a', s: 'fan-out 100 và 500 là giả định,', x: CX, y: 1208, size: 30, t0: K.beat5 + 0.2, col: INK2 }); TX({ id: 'n5b', s: 'không phải số của sản phẩm nào', x: CX, y: 1250, size: 30, t0: K.beat5 + 0.4, col: INK2 });
}
// S6 · cây đầy là giả định
function S6(t) {
  CARD(CX - 340, 284, 680, 52, K.beat6, { e: 5, fill: '#FBE3DC' }); TC('tag6', 'số tầng tính cho cây đầy · giả định', 320, 30, K.beat6 + 0.1, { w: 700, col: CORAL, haloCol: '#FBE3DC', ctr: 540 });
  TC('s6a', 'InnoDB (clustered, chèn ngẫu nhiên):', 396, 34, K.b6_inno, { w: 600 }); TC('s6b', 'trang đầy 1/2 đến 15/16', 450, 34, K.b6_inno + 0.15, { w: 600 });
  const I = mk(CX, 610, 30), cell = 1.05, gp = 0.2, tot = 4 * cell + 3 * gp;
  I.box(-4.2, -4.2, -0.6, 8.4, 8.4, 0.6, T.b2, { cull: false, layer: 0 }); I.box(-3.2, -3.2, 0, 6.4, 6.4, 0.8, T.blue, { cull: false, layer: 0 }); // layer 0: nếu không, ô ở phía sau bị mặt khay che (sắp xếp theo độ sâu)
  // số ô đầy dao động trong [8,15] (ô đầu hiện trước nhãn 0,1 s), chốt 8 (1/2) → 15 (15/16)
  const seq = [[K.b6_inno - 0.1, 12], [K.b6_inno + 0.4, 12], [K.b6_inno + 0.8, 9], [K.b6_inno + 1.3, 14], [K.b6_inno + 1.8, 10], [K.b6_inno + 2.3, 13], [K.b6_inno + 2.9, 11], [K.b6_inno + 3.4, 9], [K.b6_nua - 0.1, 8], [K.b6_15 + 0.02, 15]];
  let n = 0; for (const [tm, v] of seq) if (NOW >= tm) n = v;
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) { const idx = r * 4 + c, x = -tot / 2 + c * (cell + gp), y = -tot / 2 + r * (cell + gp); I.box(x, y, 0.8, cell, cell, 0.06, T.b3, { cull: false }); if (idx < n) I.box(x + .06, y + .06, 0.86, cell - .12, cell - .12, 0.35, T.amber, { cull: false }); }
  I.flush();
  RUNS('s6c', CX, 842, [{ s: 'khoá dài', size: 32, w: 600 }, { arrow: true, w: 46 }, { s: 'ít nhánh/nút', size: 32, w: 600 }], K.b6_khoa - 0.1, { gap: 14 });
  RUNS('s6d', CX, 890, [{ arrow: true, w: 46 }, { s: 'có thể nhiều tầng hơn', size: 32, w: 600 }], K.b6_khoa + 0.35, { gap: 14 });
  // hai tháp nhỏ: khoá ngắn 3 tầng; khoá dài 3 tầng + một tầng bóng
  const grow = ss((NOW - K.b6_nhieu) / 0.5), I2 = mk(CX - 170, 1090, 17), I3 = mk(CX + 170, 1090, 17);
  if (NOW > K.b6_khoa) {
    for (let i = 0; i < 3; i++) slab(I2, -PS / 2, -PS / 2, (2 - i) * PST - 2, T.blue, { keys: 5, cw: .55, gap: .15 }); I2.flush();
    for (let i = 0; i < 3; i++) slab(I3, -PS / 2, -PS / 2, (2 - i) * PST - 2, T.blue, { keys: 3, cw: 1.0, gap: .3 }); const ga = back(clamp((NOW - (K.b6_nhieu + 0.05)) / 0.6), 1.9); if (ga > 0.02) slab(I3, -PS / 2, -PS / 2, 3 * PST - 2 + (1 - ga) * 6, T.grey, { keys: 3, cw: 1.0, gap: .3 }); I3.flush();
  }
  TX({ id: 's6e', s: 'MySQL 8.4 docs', x: CX, y: 1262, size: 30, t0: K.b6_inno + 0.3, col: INK2 });
}
// S7 · B-tree giữ thứ tự, hash không
function S7(t) {
  CARD(180, 284, 720, 330, K.beat7, { e: 6 }); CARD(180, 664, 720, 330, K.beat7 + 0.15, { e: 6 });
  RUNS('s7a', CX, 340, [{ s: 'B-tree:', size: 32, w: 700 }, { s: '=', size: 32, mono: true }, { s: '<', size: 32, mono: true }, { s: '>', size: 32, mono: true }, { s: 'BETWEEN', size: 32, mono: true }, { s: 'ORDER BY', size: 32, mono: true }], K.beat7 + 0.1, { gap: 20, haloCol: PAPER });
  RUNS('s7b', CX, 720, [{ s: 'Hash:', size: 32, w: 700 }, { s: 'chỉ', size: 32, w: 600 }, { s: '=', size: 32, mono: true }], K.b7_hash - 0.1, { gap: 16, haloCol: PAPER });
  // B-tree: các khoá xếp thứ tự (bậc thang), một khoảng được khoanh
  const I = mk(CX, 520, 34); const n = 10;
  for (let i = 0; i < n; i++) { const h = 0.6 + i * 0.2, inR = i >= 3 && i <= 6, rg = ss((NOW - K.b7_khoang) / 0.4); I.box(-4.1 + i * 0.82, -0.4, 0, 0.7, 0.8, h, inR && rg > 0 ? triMix(T.amber, T.mint, rg) : T.amber, { cull: false }); }
  I.flush();
  if (NOW > K.b7_khoang) { const a = ss((NOW - K.b7_khoang) / 0.4); isoRing(I, -4.6 + 3 * 0.92 + 1.8, 0, 0.2, 2.6, '#1C8A6B', a * .0); }
  // hash: khối rải, chỉ một cái khoanh
  const J = mk(CX, 880, 34), pts = [[-3.2, -1.0], [-1.7, 1.1], [-0.3, -1.3], [1.3, 0.8], [2.8, -0.6], [-2.4, 0.1], [0.8, -0.1], [2.2, 1.4]];
  pts.forEach(([x, y], i) => J.box(x - 0.4, y - 0.4, 0, 0.8, 0.8, 0.9, T.amber, { cull: false })); J.flush();
  const hh = clamp((NOW - K.b7_chi) / 0.4); isoRing(J, pts[3][0], pts[3][1], 0.9, 0.9, '#1C8A6B', hh, 3.4);
  if (NOW > K.b7_tim) { tick(CX + 300, 340 - 10, 40, '#1C8A6B', clamp((NOW - K.b7_tim) / 0.3)); }
  TX({ id: 's7c', s: 'docs PostgreSQL, MySQL', x: CX, y: 1060, size: 30, t0: K.b7_lay + 0.1, col: INK2 });
}
// S8 · chốt: hai tháp lần nữa, tháp nhị phân xám đi
function S8(t) {
  const k = lerp(16, 15, ss((t - K.beat8) / 4)), I = mk(CX, 930, k); board(I, 8.5, { th: 2.6 });
  const dim = ss((NOW - K.b8_moi) / 0.6); I.desat = dim; I.keep = false;
  tower(I, -5.6, 5.6, 20, T.grey, { keys: 1, cw: 0.9 }); I.keep = true; I.desat = dim;
  tower(I, 5.6, -5.6, 3, T.blue, { keys: 5, litCol: T.navy, lit: () => ss((NOW - K.b8_nen) / 0.4) }); I.flush();
  RUNS('s8a', CX, 340, [{ s: 'Nhiều nhánh + mỗi nút một trang', size: 38, w: 600 }], K.b8_nhieu - 0.1);
  RUNS('s8b', CX, 396, [{ arrow: true, w: 54 }, { s: 'cây thấp, ít trang phải đi qua', size: 38, w: 600 }], K.b8_nen - 0.1, { gap: 14 });
  TC('s8c', 'Số liệu là ví dụ giả định, không phải đo thực tế', 1236, 30, K.b8_ho - 0.5, { col: INK2 });
}
// S9 · outro
function S9(t) {
  CARD(180, 560, 720, 250, K.beat9 - 0.1, { e: 8 }); TC('o1', 'Follow kênh và ấn thích', 660, 54, K.b9_follow, { w: 600, haloCol: PAPER, d: 0.9 }); TC('o2', 'để không bỏ lỡ video mới!', 740, 50, K.b9_kenh + 0.9, { w: 600, haloCol: PAPER, d: 0.9 });
  CARD(CX - 235, 880, 470, 62, K.tts0 - 0.2, { e: 5, fill: '#F2EFE5' }); TC('tts', 'Giọng đọc tạo bằng TTS (AI)', 922, 32, K.tts0, { haloCol: '#F2EFE5', col: INK2 });
}
const SCN = [];
// ───────── phụ đề: nhãn bản đồ ─────────
function SUB(t) {
  let c = TL.cues.find(c => c.burn && t >= c.t0 && t < c.t1 + 0.0) || (TL.cues.find(c => !c.burn && t >= c.t0 && t < c.t1)); if (!c) c = TL.cues.find(p => p.burn && t >= p.t1 && t < p.t1 + 0.12 && TL.cues.some(n => n.burn && n.t0 >= t && n.t0 - p.t1 < 0.25)); if (!c) return; if (!c.burn) return;
  const lines = c.text.split('\n').map(s => s.replace(/ /g, ' ')), size = 40, f = `400 ${size}px BVP`;
  const ms = lines.map(s => inkM(s, f)), w = Math.max(...ms.map(m => m.w)) + 56, h = lines.length === 2 ? 118 : 70, y1 = 1436, y0 = y1 - h;
  const prev = TL.cues.find(p => p.burn && Math.abs(p.t1 - c.t0) < 0.25), te = c.t0 === 0 || prev ? -1 : c.t0, a = clamp((t - te) / 0.15);
  g.save(); g.globalAlpha = a; rr(CX - w / 2, y0 + 5, w, h, 14); g.fillStyle = '#CFC8B6'; g.fill(); rr(CX - w / 2, y0, w, h, 14); g.fillStyle = PAPER; g.fill(); g.lineWidth = 2; g.strokeStyle = INK; g.stroke();
  // chip khối iso nhỏ ở giữa mép trên
  const I = new Iso(g, 2 * CX, 2 * (y0 - 6)); I.cam = { x: 0, y: 0, z: 0, k: 9 }; I.box(-1, -1, -1, 2, 2, 2, T.blue, { cull: false }); I.flush(); g.restore();
  lines.forEach((s, i) => { const y = lines.length === 2 ? y0 + 46 + i * 52 : y0 + 46; TX({ id: 'sub' + i, s, x: CX, y, size, w: 400, t0: te + 0.05, d: 0.25, grp: 'sub', haloCol: PAPER, halo: false }); });
}
// ───────── nền ─────────
function BG() {
  g.fillStyle = GROUND; g.fillRect(0, 0, W, H); g.save(); g.fillStyle = 'rgba(120,108,88,.16)';
  for (let r = 0; r < 60; r++) for (let c = -1; c < 14; c++) { const x = c * 86.6 + (r % 2 ? 43.3 : 0), y = r * 50 - 10; g.beginPath(); g.arc(x, y, 2.2, 0, TAU); g.fill(); } g.restore();
}
// ───────── dàn cảnh: bảng trượt lên / rời khung ─────────
function dyOf(sc, t) {
  const es = sc.a - 0.08, ee = es + 0.55, xs = sc.b - 0.34, xe = xs + 0.42; if (t < es || t > xe) return null;
  let dy = 0; if (sc.a > 0 && t < ee) dy += (1 - eo((t - es) / 0.55)) * 1000; if (t > xs) dy -= eio((t - xs) / 0.42) * 1100; return dy;
}
let MOVING_ = false;
function frame(t) {
  NOW = t; BOX = []; MOVING_ = false; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.letterSpacing = '0px'; BG();
  for (const sc of SCN) { const dy = dyOf(sc, t); if (dy === null) continue; if (Math.abs(dy) > 0.5) MOVING_ = true; DY = dy; g.save(); g.translate(0, dy); sc.fn(t); g.restore(); }
  DY = 0; SUB(t);
}
async function boot() {
  TL = await (await fetch('timeline.json')).json(); K = TL.K; ON = await (await fetch('onscreen.json')).json();
  await Promise.all(['400', '600', '700'].map(w => document.fonts.load(`${w} 40px BVP`, 'Ag đồng ắằẳẵặấầẩẫậ ềểễệ ơờởỡợ ưừửữự'))); await document.fonts.load('500 30px JBM', 'def levels(n, fanout):');
  const b = i => K['beat' + i];
  SCN.push({ a: 0, b: b(2), fn: S1 }, { a: b(2), b: b(3), fn: S2 }, { a: b(3), b: b(4), fn: S3 }, { a: b(4), b: b(5), fn: S4 }, { a: b(5), b: b(6), fn: S5 }, { a: b(6), b: b(7), fn: S6 }, { a: b(7), b: b(8), fn: S7 }, { a: b(8), b: b(9), fn: S8 }, { a: b(9), b: 1e9, fn: S9 });
  buildEvents();
  window.DUR = TL.dur; window.SUBS = TL.cues; window.EV = EVL;
  window.TEXTS = t => { frame(t); return BOX.map(b => ({ ...b })); }; window.MOVING = t => { frame(t); return MOVING_; };
  window.render = t => { frame(t); }; window.render(0); window.READY = true;
}
function buildEvents() {
  const E = EVL; E.length = 0;
  // S1: tick marimba mỗi khối sáng (trái 20, phải 3)
  for (let i = 0; i < 20; i++) { const u = i / 19, tt = K.b1_ring + 0.02 + (K.b1_20 + 0.5 - K.b1_ring) * (1 - Math.pow(1 - u, 1.6)); ev(tt, 'tick', { p: 55 + Math.round(i * 0.9), v: .8, pan: -0.4 }); }
  [K.b1_chi + 0.06, K.b1_3 - 0.02, K.b1_tang + 0.04].forEach((tt, i) => ev(tt, 'glock', { p: [79, 83, 86][i], pan: 0.4 }));
  // S2: plink thẻ
  [K.b2_pg - 0.1, K.b2_inno - 0.1, K.b2_sql - 0.1].forEach((tt, i) => ev(tt + 0.2, 'plink', { p: 72 + i * 3 }));
  // S3: trang nổi lên, khoá, trụ
  ev(K.beat3 + 0.55, 'land', { v: .9 }); for (let i = 0; i < 5; i++) ev(K.b3_nhieu + 0.15 + i * 0.12, 'pop', { p: 76 + i * 2 }); for (let i = 0; i <= 5; i++) ev(K.b3_nhanh - 0.1 + 0.15 + i * 0.12, 'land', { v: .5, p: 0 });
  // S4: gõ code, bảng
  ON.code.forEach((ln, i) => { if (ln) for (let j = 0; j < 3; j++) ev(K.beat4 + 0.1 + i * 0.2 + j * 0.06, 'type'); });
  ev(K.b4_100b - 0.05, 'plink', { p: 74 }); ev(K.b4_nhi - 0.05, 'plink', { p: 71 }); ev(K.b4_trieu - 0.3 + 0.35, 'pop', { p: 79 });
  // S5: hàng 1e9, thêm tầng, gốc tách, gốc mới rơi
  ev(K.b5_ti, 'pop', { p: 79 }); ev(K.b5_4 - 0.84 + 0.4, 'land', { v: .8 }); ev(K.b5_cay + 0.15, 'whoosh', { v: .5 }); ev(K.b5_them - 0.35 + 0.5, 'land', { v: 1.1 }); ev(K.b5_them - 0.35 + 0.5, 'glock', { p: 86 });
  // S6: tick thanh trang đầy
  [[0.4, 3], [0.8, 6], [1.3, 5], [1.8, 9], [2.3, 7], [2.9, 11], [3.4, 9]].forEach(([d]) => ev(K.b6_inno + d, 'tick', { p: 64 })); ev(K.b6_nua - 0.1, 'pop', { p: 76 }); ev(K.b6_15 + 0.02, 'glock', { p: 88 }); ev(K.b6_nhieu + 0.5, 'land', { v: .6 });
  // S7
  for (let i = 3; i <= 6; i++) ev(K.b7_khoang + (i - 3) * 0.1, 'tick', { p: 62 + i * 2 }); ev(K.b7_chi + 0.1, 'pop', { p: 83 });
  // S8, S9
  ev(K.b8_moi, 'whoosh', { v: .4 }); ev(K.b8_nen, 'glock', { p: 83 }); ev(K.beat9, 'glock', { p: 86 });
  // chuyển bảng
  for (let i = 2; i <= 9; i++) ev(K['beat' + i] - 0.4, 'whoosh', { v: .6 });
  // cue
  const cue = (n, t) => E.push({ t, type: 'cue', name: n }); ['b2', 'b3', 'b4', 'b5', 'b6', 'b7', 'b8', 'b9'].forEach((n, i) => cue(n, K['beat' + (i + 2)]));
  E.sort((a, b) => a.t - b.t);
}
boot();
