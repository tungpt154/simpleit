// engine.js — IT-23 · pictogram-motion (Canvas2D phẳng, 1080×1920). Bộ nguyên liệu: bảng màu 5 sắc × 5 tông, nền lưới (đĩa, nửa đĩa, vòng, hoạ tiết) có hàng trượt,
// pictogram hình học một độ dày nét (cổng = proxy, người không mặt, hộp backend, viên request), chữ đo bằng nét mực, sổ đăng ký hộp bao cho kiểm bố cục.
// Mọi thứ là hàm thuần của t. Không dùng 3D, không đổ bóng, không gradient (trừ vệt sáng ở scene nếu có).
import { clamp, lerp, TAU, mulberry } from '/core/lib.js';

export const W = 1080, H = 1920, CELL = 180, ROWS = 11;
export const CREAM = '#F6EFDC', INK = '#14161C', WARN = '#FF7A3D', OK = '#3DDC97', OPIN = '#F2C14E';
// Năm sắc + một trung tính tối; mỗi sắc 5 tông (t0 tối nhất → t4 sáng nhất). T0 chỉ dành cho tấm nền, thẻ và dải phụ đề (không có trong hoạ tiết).
export const HUES = {
  teal:   { t: ['#0B3B45', '#13596A', '#1E7F8F', '#4FA9B6', '#B7E2E4'], fg: CREAM, req: '#FFC857', light: false },
  violet: { t: ['#241848', '#3A2C80', '#5543AE', '#8D7CD6', '#D6CFF2'], fg: CREAM, req: '#FFC857', light: false },
  green:  { t: ['#0D3320', '#195733', '#2A8047', '#6FB887', '#C9E8CF'], fg: CREAM, req: '#FFC857', light: false },
  gold:   { t: ['#3F2B00', '#6E4C00', '#A87800', '#D9A42A', '#F6DE95'], fg: CREAM, req: '#FFD76A', light: false },
  night:  { t: ['#090B10', '#10151D', '#1A212C', '#2D384A', '#5A6B80'], fg: CREAM, req: '#FFC857', light: false },
};
export const FOREGROUND = [CREAM, INK, WARN, OK, OPIN, '#FFC857', '#FFD76A'];   // màu "mực" dùng khi đo tâm trên MP4

export const sstep = u => { u = clamp(u); return u * u * (3 - 2 * u); };
export const eio = u => { u = clamp(u); return u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2; };
export const eo = u => 1 - Math.pow(1 - clamp(u), 3);
export const back = (u, s = 1.9) => { u = clamp(u) - 1; return 1 + u * u * ((s + 1) * u + s); };
export const seg = (t, a, b) => clamp((t - a) / (b - a));
export { clamp, lerp, TAU, mulberry };

// ───────── sổ đăng ký hộp bao (cho tools/check-layout.mjs); chỉ ghi khi REG.on
export const REG = { on: false, list: [], group: null };
export function reg(id, x0, y0, x1, y1, kind = 'text', group = null) {
  if (!REG.on) return;
  REG.list.push({ id, box: [x0, y0, x1, y1], kind, group: group || REG.group });
}

// ───────── chữ: đo và căn bằng NÉT MỰC (actualBoundingBox), kể cả letterSpacing
const FF = { sans: 'InterTight', mono: 'JBMono' };
export function font(ctx, o = {}) {
  ctx.font = `${o.w || 600} ${o.size || 34}px ${o.mono ? FF.mono : FF.sans}`;
  ctx.letterSpacing = o.mono ? '0.4px' : (o.ls ? o.ls + 'px' : '0px');   // mono: ≠ 0 để tắt ligature
  ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left';
}
function metr(ctx, s, o) { font(ctx, o); const m = ctx.measureText(s); return { adv: m.width, l: m.actualBoundingBoxLeft, r: m.actualBoundingBoxRight, a: m.actualBoundingBoxAscent, d: m.actualBoundingBoxDescent }; }
export function inkW(ctx, s, o) { const m = metr(ctx, s, o); return m.l + m.r; }
// text(ctx, 'chuỗi', x, baseline, {size, w, mono, fill, align:'c'|'l'|'r', alpha, id}) — x là TÂM (c), mép mực trái (l) hoặc phải (r)
export function text(ctx, s, x, y, o = {}) {
  const m = metr(ctx, s, o), iw = m.l + m.r, al = o.align || 'c';
  const x0 = al === 'c' ? x - iw / 2 : al === 'l' ? x : x - iw;     // mép mực trái
  const a = o.alpha == null ? 1 : o.alpha;
  if (a > 0.02) {
    ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = o.fill || CREAM; font(ctx, o);
    ctx.fillText(s, x0 + m.l, y); ctx.restore();
    reg(o.id || s, x0, y - m.a, x0 + iw, y + m.d, 'text');
  }
  return { x0, x1: x0 + iw, y0: y - m.a, y1: y + m.d, w: iw };
}
// runs: [{s, mono, size, w, fill}] một dòng gồm nhiều đoạn, tâm mực cả dòng ở cx
export function runs(ctx, rs, cx, y, o = {}) {
  const ms = rs.map(r => metr(ctx, r.s, { ...o, ...r })); const adv = ms.map(m => m.adv);
  const tot = adv.reduce((a, b) => a + b, 0), last = ms.length - 1;
  const inkL = ms[0].l, inkR = tot - adv[last] + ms[last].r;       // mép mực trái/phải của cả dòng so với gốc
  const al = o.align || 'c';
  const left = al === 'c' ? cx - (inkR + inkL) / 2 + inkL : al === 'l' ? cx + inkL : cx - inkR + inkL;   // gốc vẽ của đoạn đầu
  const a = o.alpha == null ? 1 : o.alpha; let x = left, asc = 0, dsc = 0;
  for (let i = 0; i < rs.length; i++) {
    asc = Math.max(asc, ms[i].a); dsc = Math.max(dsc, ms[i].d);
    if (a > 0.02) { ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = rs[i].fill || o.fill || CREAM; font(ctx, { ...o, ...rs[i] }); ctx.fillText(rs[i].s, x, y); ctx.restore(); }
    x += adv[i];
  }
  const box = [left - inkL, y - asc, left - inkL + inkL + inkR, y + dsc];
  if (a > 0.02) reg(o.id || rs.map(r => r.s).join(''), box[0], box[1], box[2], box[3], 'text');
  return { x0: box[0], x1: box[2], y0: box[1], y1: box[3], w: inkL + inkR };
}
// hai cột chữ cạnh nhau, dịch chung để mép mực trái của A và mép mực phải của B đối xứng quanh 540 (mỗi cột vẫn gần đúng tâm cột)
export function pairShift(ctx, cxA, sA, cxB, sB, o) {
  const wA = inkW(ctx, sA, o), wB = inkW(ctx, sB, o);
  return (W - ((cxA - wA / 2) + (cxB + wB / 2))) / 2;
}

export function rr(ctx, x, y, w, h, r) {
  r = Math.min(r, w / 2, h / 2); ctx.beginPath();
  ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}
// tấm nền / thẻ: hộp có thể chứa chữ và pictogram (kind 'box': phần tử bên trong được phép chồng)
export function panel(ctx, x, y, w, h, fill, o = {}) {
  const a = o.alpha == null ? 1 : o.alpha; if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = fill; rr(ctx, x, y, w, h, o.r == null ? 36 : o.r); ctx.fill();
  if (o.stroke) { ctx.strokeStyle = o.stroke; ctx.lineWidth = o.lw || 6; if (o.dash) ctx.setLineDash(o.dash); rr(ctx, x, y, w, h, o.r == null ? 36 : o.r); ctx.stroke(); }
  ctx.restore(); reg(o.id || 'panel', x, y, x + w, y + h, 'box');
}

// ───────── nền lưới: ô 180 px, đĩa / nửa đĩa / phần tư / vòng / hoạ tiết; chu kỳ đúng 1080 để hàng trượt tuần hoàn
export function buildPattern(hue, seed) {
  const th = HUES[hue], T = th.t, R = mulberry(seed);
  const cv = new OffscreenCanvas(W, ROWS * CELL), c = cv.getContext('2d');
  c.fillStyle = T[1]; c.fillRect(0, 0, W, ROWS * CELL);
  const tone = () => T[1 + Math.floor(R() * 3)], C = CELL, h = C / 2;
  for (let r = 0; r < ROWS; r++) for (let q = 0; q < 6; q++) {
    const x = q * C, y = r * C, k = R(), col = tone(), rot = Math.floor(R() * 4);
    c.save(); c.translate(x + h, y + h); c.rotate(rot * Math.PI / 2); c.fillStyle = col; c.strokeStyle = col; c.lineCap = 'round';
    if (k < .22) { c.beginPath(); c.arc(0, 0, h, 0, TAU); c.fill(); if (R() < .5) { c.fillStyle = tone(); c.beginPath(); c.arc(0, 0, h * .5, 0, TAU); c.fill(); } }
    else if (k < .40) { c.beginPath(); c.arc(0, 0, h, Math.PI, TAU); c.fill(); }                                   // nửa đĩa
    else if (k < .52) { c.beginPath(); c.moveTo(-h, h); c.arc(-h, h, C, -Math.PI / 2, 0); c.closePath(); c.fill(); }   // phần tư (góc ô)
    else if (k < .64) { c.lineWidth = h * .22; for (let i = 1; i <= 3; i++) { c.beginPath(); c.arc(-h, h, h * .32 * i + h * .1, -Math.PI / 2, 0); c.stroke(); } }   // cung đồng tâm
    else if (k < .74) { for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) { c.beginPath(); c.arc(i * h * .5, j * h * .5, h * .13, 0, TAU); c.fill(); } }  // lưới chấm
    else if (k < .82) { c.beginPath(); c.moveTo(-h * .6, h * .6); c.lineTo(h * .6, h * .6); c.lineTo(0, -h * .6); c.closePath(); c.fill(); }                    // tam giác
    c.restore();
  }
  return cv;
}
// hàng i dịch ngang px (lấy theo bước ô và thời gian); vẽ pattern theo từng dải hàng
export function drawPattern(ctx, pat, offs) {
  for (let r = 0; r < ROWS; r++) {
    const o = (((offs[r] || 0) % W) + W) % W, y = r * CELL, hh = Math.min(CELL, H - y);
    ctx.drawImage(pat, 0, y, W, hh, o, y, W, hh); ctx.drawImage(pat, 0, y, W, hh, o - W, y, W, hh);
  }
}

// ───────── pictogram (nét tròn đầu, một độ dày theo tỷ lệ)
const line = (ctx, x0, y0, x1, y1, lw, col) => { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); };
export { line };
export function disc(ctx, x, y, r, col) { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); }
// người dùng: đầu đĩa, thân thanh tròn đầu, không mặt. (cx, top) là đỉnh đầu; chiều cao h
export function figure(ctx, cx, top, h, col, o = {}) {
  const u = h / 100, a = o.alpha == null ? 1 : o.alpha; if (a <= .01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = col;
  disc(ctx, cx, top + 15 * u, 15 * u, col);
  line(ctx, cx, top + 50 * u, cx, top + 67 * u, 30 * u, col);
  for (const s of [-1, 1]) { line(ctx, cx + s * 19 * u, top + 43 * u, cx + s * 25 * u, top + 70 * u, 9 * u, col); line(ctx, cx + s * 8 * u, top + 74 * u, cx + s * 8 * u, top + 94 * u, 11 * u, col); }
  ctx.restore(); reg(o.id || 'client', cx - 30.5 * u, top, cx + 30.5 * u, top + 99.5 * u, 'pic');
}
// cổng = proxy: vòm (nét) + đĩa "khe nhận" ở giữa. lit>0: đĩa sáng phía sau. k: phóng
export function gate(ctx, cx, cy, w, h, col, o = {}) {
  const a = o.alpha == null ? 1 : o.alpha; if (a <= .01) return; const k = o.k || 1, lw = w * .16, rr_ = w / 2 - lw / 2, base = cy + h / 2;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(cx, cy); ctx.scale(k, k); ctx.translate(-cx, -cy);
  if (o.lit) { ctx.globalAlpha *= clamp(o.lit); disc(ctx, cx, cy + h * .05, h * .78, o.litCol || '#FFFFFF22'); ctx.globalAlpha /= clamp(o.lit) || 1; }
  ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(cx - rr_, base - lw / 2); ctx.lineTo(cx - rr_, cy - h / 2 + rr_ + lw / 2); ctx.arc(cx, cy - h / 2 + rr_ + lw / 2, rr_, Math.PI, TAU); ctx.lineTo(cx + rr_, base - lw / 2); ctx.stroke();
  disc(ctx, cx, cy + h * .12, lw * .72, o.slot || col);                                    // khe nhận request
  ctx.restore();
  const kk = o.k || 1; reg(o.id || 'gate', cx - w / 2 * kk, cy - h / 2 * kk, cx + w / 2 * kk, cy + h / 2 * kk, 'pic');
}
// backend: hộp có hai khe và đĩa chữ cái. off: xám, có ký hiệu nguồn
export function server(ctx, cx, cy, w, h, letter, o = {}) {
  const a = o.alpha == null ? 1 : o.alpha; if (a <= .01) return;
  const fill = o.off ? '#6C7686' : (o.fill || CREAM), ink = o.ink || INK;
  ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = fill; rr(ctx, cx - w / 2, cy - h / 2, w, h, h * .2); ctx.fill();
  const bx = cx - w / 2 + w * .12;
  line(ctx, bx + h * .05, cy - h * .2, bx + w * .34, cy - h * .2, h * .12, ink); line(ctx, bx + h * .05, cy + h * .2, bx + w * .34, cy + h * .2, h * .12, ink);
  disc(ctx, cx + w * .22, cy, h * .3, ink);
  font(ctx, { size: h * .36, w: 900 }); const m = ctx.measureText(letter); ctx.fillStyle = fill; ctx.fillText(letter, cx + w * .22 - (m.actualBoundingBoxRight - m.actualBoundingBoxLeft) / 2 + m.actualBoundingBoxLeft, cy + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2);
  ctx.restore(); reg(o.id || 'server' + letter, cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2, 'pic');
}
// viên request
export function pill(ctx, cx, cy, w, h, col, o = {}) {
  const a = o.alpha == null ? 1 : o.alpha; if (a <= .01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = col; rr(ctx, cx - w / 2, cy - h / 2, w, h, h / 2); ctx.fill();
  if (o.dot) disc(ctx, cx + w / 2 - h / 2, cy, h * .22, o.dot);
  ctx.restore(); if (!o.noreg) reg(o.id || 'pill', cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2, 'pic');
}
// mũi tên (thanh + mũi tròn đầu) từ (x0,y0) tới (x1,y1); p: phần đã vẽ 0..1
export function arrow(ctx, x0, y0, x1, y1, col, o = {}) {
  const p = o.p == null ? 1 : o.p, lw = o.lw || 8, a = o.alpha == null ? 1 : o.alpha; if (p <= .01 || a <= .01) return;
  const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, ex = x0 + dx * p, ey = y0 + dy * p, hs = o.head || 20;
  ctx.save(); ctx.globalAlpha *= a; if (o.dash) ctx.setLineDash(o.dash);
  line(ctx, x0, y0, ex - ux * (p > .98 ? hs * .5 : 0), ey - uy * (p > .98 ? hs * .5 : 0), lw, col); ctx.setLineDash([]);
  if (p > .98 && !o.nohead) { line(ctx, ex, ey, ex - ux * hs - uy * hs * .7, ey - uy * hs + ux * hs * .7, lw, col); line(ctx, ex, ey, ex - ux * hs + uy * hs * .7, ey - uy * hs - ux * hs * .7, lw, col); }
  ctx.restore();
  if (!o.noreg) reg(o.id || 'arrow', Math.min(x0, ex) - lw, Math.min(y0, ey) - lw, Math.max(x0, ex) + lw, Math.max(y0, ey) + lw, 'line');
}
// đường gấp khúc nét tròn đầu; p: tỉ lệ độ dài đã vẽ
export function poly(ctx, pts, col, o = {}) {
  const lw = o.lw || 8, p = o.p == null ? 1 : o.p, a = o.alpha == null ? 1 : o.alpha; if (p <= .01 || a <= .01) return;
  let tot = 0; const ls = []; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); ls.push(d); tot += d; }
  let rem = tot * p; ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; if (o.dash) ctx.setLineDash(o.dash);
  ctx.beginPath(); ctx.moveTo(...pts[0]);
  for (let i = 1; i < pts.length && rem > 0; i++) { const d = ls[i - 1], f = Math.min(1, rem / d); ctx.lineTo(pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * f, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * f); rem -= d; }
  ctx.stroke(); ctx.restore();
}
export function polyAt(pts, p) {   // điểm tại tỉ lệ p của đường gấp khúc
  let tot = 0; const ls = []; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); ls.push(d); tot += d; }
  let rem = tot * clamp(p); for (let i = 1; i < pts.length; i++) { const d = ls[i - 1]; if (rem <= d || i === pts.length - 1) { const f = d ? Math.min(1, rem / d) : 1; return [pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * f, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * f]; } rem -= d; }
}
// dấu X (chặn) và công tắc nguồn
export function cross(ctx, cx, cy, r, col, lw = 10, alpha = 1) { if (alpha <= .01) return; ctx.save(); ctx.globalAlpha *= alpha; line(ctx, cx - r, cy - r, cx + r, cy + r, lw, col); line(ctx, cx - r, cy + r, cx + r, cy - r, lw, col); ctx.restore(); reg('cross', cx - r - lw / 2, cy - r - lw / 2, cx + r + lw / 2, cy + r + lw / 2, 'pic'); }
export function power(ctx, cx, cy, r, col, lw = 9, alpha = 1) { if (alpha <= .01) return; ctx.save(); ctx.globalAlpha *= alpha; ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(cx, cy, r, -Math.PI * .3, Math.PI * 1.3 + 0 - Math.PI * .0, false); ctx.arc(cx, cy, r, -Math.PI * .3 + 0, Math.PI * 1.3, false); ctx.stroke(); line(ctx, cx, cy - r * 1.15, cx, cy - r * .1, lw, col); ctx.restore(); }
// biểu tượng công dụng (vẽ trong ô vuông tâm (cx,cy), cạnh s)
export const icons = {
  fork(ctx, cx, cy, s, col) { const u = s / 100; line(ctx, cx, cy + 42 * u, cx, cy, 11 * u, col); line(ctx, cx, cy, cx - 34 * u, cy - 38 * u, 11 * u, col); line(ctx, cx, cy, cx + 34 * u, cy - 38 * u, 11 * u, col); disc(ctx, cx, cy + 42 * u, 11 * u, col); disc(ctx, cx - 34 * u, cy - 38 * u, 14 * u, col); disc(ctx, cx + 34 * u, cy - 38 * u, 14 * u, col); },
  balance(ctx, cx, cy, s, col) { const u = s / 100; disc(ctx, cx, cy - 38 * u, 13 * u, col); for (const dx of [-40, 0, 40]) { line(ctx, cx, cy - 30 * u, cx + dx * u, cy + 18 * u, 9 * u, col); rr(ctx, cx + dx * u - 14 * u, cy + 24 * u, 28 * u, 26 * u, 6 * u); ctx.fillStyle = col; ctx.fill(); } },
  stack(ctx, cx, cy, s, col) { const u = s / 100; for (const dy of [-34, 0, 34]) { ctx.fillStyle = col; rr(ctx, cx - 44 * u, cy + dy * u - 12 * u, 88 * u, 24 * u, 12 * u); ctx.fill(); } },
  lock(ctx, cx, cy, s, col) { const u = s / 100; ctx.strokeStyle = col; ctx.lineWidth = 11 * u; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(cx, cy - 8 * u, 24 * u, Math.PI, TAU); ctx.lineTo(cx + 24 * u, cy + 6 * u); ctx.moveTo(cx - 24 * u, cy - 8 * u); ctx.lineTo(cx - 24 * u, cy + 6 * u); ctx.stroke(); ctx.fillStyle = col; rr(ctx, cx - 38 * u, cy + 4 * u, 76 * u, 50 * u, 12 * u); ctx.fill(); },
  tag(ctx, cx, cy, s, col) { const u = s / 100; ctx.fillStyle = col; rr(ctx, cx - 44 * u, cy - 26 * u, 88 * u, 52 * u, 14 * u); ctx.fill(); },
};
// thanh vạch tiến độ (HUD): n vạch, cur = vạch hiện tại (cao), đã qua mờ, chưa tới rất mờ; tâm x=540
export function ticks(ctx, n, cur, col, y = 262) {
  const w = 10, gap = 16, tot = n * w + (n - 1) * gap; let x = 540 - tot / 2;
  for (let i = 0; i < n; i++) { ctx.save(); ctx.globalAlpha = i === cur ? 1 : i < cur ? .5 : .22; ctx.fillStyle = col; const h = i === cur ? 28 : 16; rr(ctx, x, y + (28 - h) / 2, w, h, 5); ctx.fill(); ctx.restore(); x += w + gap; }
  reg('ticks', 540 - tot / 2, y, 540 + tot / 2, y + 28, 'pic');
}
