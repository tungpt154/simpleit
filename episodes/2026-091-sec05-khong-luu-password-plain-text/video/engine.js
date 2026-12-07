// engine.js — SEC-05 (visual-investigation, 1080×1920): bộ vẽ dùng chung. Viết mới cho khổ dọc (không chép mã của demo, vốn là 1920×1080 dùng footage).
// Mọi chữ đo bằng nét mực (actualBoundingBox) và ghi hộp vào S.box để check_center.mjs / check_layout.mjs kiểm; render(t) thuần theo t.
export const W = 1080, H = 1920, CX = 540;
export const C = { bg: '#0B0C0E', panel: '#141619', line: '#2E3238', text: '#ECEAE4', dim: '#8B9097', faint: '#4A4F57', acc: '#FF4A2E', paper: '#E4E0D4', ink: '#1D1D1B' };
export const S = { g: null, now: 0, box: [] };
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), lerp = (a, b, t) => a + (b - a) * t, seg = (t, a, b) => clamp((t - a) / (b - a));
export const eo = t => 1 - Math.pow(1 - clamp(t), 3), eio = t => { t = clamp(t); return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
export const FONT = { sans: (w, s) => `${w} ${s}px NS`, mono: (w, s) => `${w} ${s}px PM`, it: (w, s) => `italic ${w} ${s}px SS` };
export function init(canvas) { S.g = canvas.getContext('2d', { alpha: false }); }
export async function loadFonts() {
  const probe = 'Aáắằẳẵặâấầẩẫậđêếềểễệôốồổỗộơớờởỡợưứừửữựỳýỷỹỵ·|=.,:()+/_"';
  await Promise.all(['400 30px NS', '700 30px NS', '400 30px PM', '600 30px PM', 'italic 400 30px SS'].map(f => document.fonts.load(f, probe)));
}
// ───────── chữ ─────────
export function ink(s, font, ls = 0) {
  const g = S.g; g.font = font; g.letterSpacing = ls + 'px'; g.textAlign = 'left'; g.textBaseline = 'alphabetic';
  const m = g.measureText(s); return { abl: m.actualBoundingBoxLeft, asc: m.actualBoundingBoxAscent, desc: m.actualBoundingBoxDescent, w: m.actualBoundingBoxLeft + m.actualBoundingBoxRight };
}
const fontOf = o => (o.f === 'mono' ? FONT.mono(o.w || 400, o.size) : o.f === 'it' ? FONT.it(o.w || 400, o.size) : FONT.sans(o.w || 400, o.size));
const lsOf = o => o.f === 'mono' ? 0.5 : 0;
export const FADE = 0.08;                    // cắt vào: độ mờ lên trong ≤ 0,1 s
// T: một đoạn chữ. o: s, x, y (đường cơ sở), size, f, w, col, al('c'|'l'|'r'), t0, grp, id, u(bỏ qua khi kiểm chồng), nodraw, hl{k,col,txt}, t1 (hết hiện), a (độ mờ nhân)
export function T(o) {
  const g = S.g, now = S.now, t0 = o.t0 ?? -1e9; if (now < t0 || (o.t1 != null && now >= o.t1)) return null;
  const font = fontOf(o), ls = lsOf(o), m = ink(o.s, font, ls), al = o.al || 'c';
  const left = al === 'l' ? o.x : al === 'r' ? o.x - m.w : o.x - m.w / 2, a = clamp((now - t0) / FADE) * (o.a ?? 1);
  S.box.push({ id: o.id || o.s.slice(0, 14), text: o.s, x0: left, x1: left + m.w, y0: o.y - m.asc, y1: o.y + m.desc, a, done: a >= .999, grp: o.grp || 'txt', ctr: al === 'c' && !o.noctr ? o.x : null, u: !!o.u, size: o.size });
  const r = { left, w: m.w, asc: m.asc, desc: m.desc, a };
  if (o.nodraw) return r;
  g.save(); g.globalAlpha = a; g.font = font; g.letterSpacing = ls + 'px'; g.textAlign = 'left'; g.textBaseline = 'alphabetic';
  if (o.shadow) { g.shadowColor = 'rgba(0,0,0,.95)'; g.shadowBlur = 10; g.shadowOffsetY = 1; }
  g.fillStyle = o.col || C.text; g.fillText(o.s, left + m.abl, o.y);
  if (o.shadow) { g.fillText(o.s, left + m.abl, o.y); }
  g.restore();
  if (o.hl && o.hl.k > 0) hlBand(left, o.y, m, o, o.hl);
  return r;
}
// tô sáng: quét trái → phải; trên nền tối: dải đỏ + chữ đậm màu nền; trên giấy (paper) dải đỏ α 0,6 nằm dưới chữ mực
export function hlBand(left, y, m, o, h) {
  const g = S.g, k = eo(h.k), x0 = left - 10, w = (m.w + 20), hh = o.size * 1.18, y0 = y - o.size * 0.88;
  g.save(); g.beginPath(); g.rect(x0, y0 - 4, w * k, hh + 8); g.clip();
  if (h.paper) { g.globalAlpha = .62; g.fillStyle = C.acc; g.fillRect(x0, y0, w, hh); g.globalAlpha = 1; }
  else { g.fillStyle = C.acc; g.fillRect(x0, y0, w, hh); }
  g.font = fontOf(o); g.letterSpacing = lsOf(o) + 'px'; g.textAlign = 'left'; g.textBaseline = 'alphabetic'; g.fillStyle = h.paper ? C.ink : C.bg; g.fillText(h.txt ?? o.s, left + m.abl, y); g.restore();
}
// gạch chân đỏ mảnh dưới một đoạn chữ đã đo
export function underline(x0, x1, y, k, lw = 4) { if (k <= 0) return; const g = S.g; g.save(); g.fillStyle = C.acc; g.fillRect(x0, y, (x1 - x0) * eo(k), lw); g.restore(); }
// ───────── nét vẽ ─────────
function polyLen(p) { let L = 0; const s = []; for (let i = 1; i < p.length; i++) { const d = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); s.push(d); L += d; } return { L, s }; }
// đường gấp khúc vẽ dần theo k (0..1); dash [a,b]; head: mũi tên ở cuối khi k ≥ .85
export function path(p, col, lw, k, o = {}) {
  if (k <= 0) return; const g = S.g, { L, s } = polyLen(p), target = L * eo(k); let acc = 0;
  g.save(); g.strokeStyle = col; g.lineWidth = lw; g.lineCap = 'round'; g.lineJoin = 'round'; if (o.dash) g.setLineDash(o.dash);
  g.beginPath(); g.moveTo(p[0][0], p[0][1]); let last = p[0], dir = [0, 1];
  for (let i = 1; i < p.length; i++) {
    const d = s[i - 1]; if (acc + d <= target + 1e-6) { g.lineTo(p[i][0], p[i][1]); acc += d; last = p[i]; dir = [(p[i][0] - p[i - 1][0]) / d, (p[i][1] - p[i - 1][1]) / d]; }
    else { const f = (target - acc) / d; if (f > 0) { const q = [lerp(p[i - 1][0], p[i][0], f), lerp(p[i - 1][1], p[i][1], f)]; g.lineTo(q[0], q[1]); last = q; dir = [(p[i][0] - p[i - 1][0]) / d, (p[i][1] - p[i - 1][1]) / d]; } break; }
  }
  g.stroke(); g.setLineDash([]);
  if (o.head && k > .85) { const hs = o.head, a = Math.atan2(dir[1], dir[0]); g.beginPath(); g.moveTo(last[0] - Math.cos(a - .5) * hs, last[1] - Math.sin(a - .5) * hs); g.lineTo(last[0], last[1]); g.lineTo(last[0] - Math.cos(a + .5) * hs, last[1] - Math.sin(a + .5) * hs); g.stroke(); }
  g.restore();
}
// vòng khoanh theo chiều kim đồng hồ (bắt đầu từ trên)
export function ring(cx, cy, rx, ry, k, col = C.acc, lw = 3) {
  if (k <= 0) return; const g = S.g; g.save(); g.strokeStyle = col; g.lineWidth = lw; g.lineCap = 'round'; g.beginPath();
  g.ellipse(cx, cy, rx, ry, 0, -Math.PI / 2, -Math.PI / 2 + 2 * Math.PI * eo(k)); g.stroke(); g.restore();
}
// ✗ vẽ bằng hai nét chéo
export function cross(cx, cy, r, k, col = C.acc, lw = 6) { if (k <= 0) return; path([[cx - r, cy - r], [cx + r, cy + r]], col, lw, clamp(k * 2)); path([[cx + r, cy - r], [cx - r, cy + r]], col, lw, clamp(k * 2 - 1)); S.box.push({ id: 'x', text: '✗', x0: cx - r - lw / 2, x1: cx + r + lw / 2, y0: cy - r - lw / 2, y1: cy + r + lw / 2, a: k, done: k >= 1, grp: 'mark', ctr: null, u: false }); }
// ✓ trong ô đỏ (nét tick vẽ dần)
export function tickBox(cx, cy, s, k, col = C.acc) {
  if (k <= 0) return; const g = S.g, h = s / 2; g.save(); g.fillStyle = col; g.fillRect(cx - h, cy - h, s, s); g.restore();
  path([[cx - s * .26, cy + s * .02], [cx - s * .07, cy + s * .22], [cx + s * .28, cy - s * .2]], C.bg, Math.max(4, s * .11), clamp(k * 1.4 - .1));
  S.box.push({ id: 'ok', text: '✓', x0: cx - h, x1: cx + h, y0: cy - h, y1: cy + h, a: k, done: k >= 1, grp: 'mark', ctr: null, u: false });
}
export const rr = (x, y, w, h, r = 0) => { const g = S.g; g.beginPath(); g.roundRect(x, y, w, h, r); };
export function frame(x, y, w, h, o = {}) {      // khung chữ nhật cạnh sắc 1 px (panel + viền)
  const g = S.g; g.save(); if (o.fill !== null) { g.fillStyle = o.fill || C.panel; g.fillRect(x, y, w, h); }
  g.strokeStyle = o.col || C.line; g.lineWidth = o.lw || 1; if (o.dash) g.setLineDash(o.dash); g.strokeRect(x + .5, y + .5, w - 1, h - 1); g.restore();
}
export function paperCard(x, y, w, h, grain = 0.10) {
  const g = S.g; g.save(); g.fillStyle = C.paper; g.fillRect(x, y, w, h);
  g.globalAlpha = grain; g.fillStyle = C.ink; const rnd = mulberry(7);
  for (let i = 0; i < 520; i++) { g.fillRect(x + rnd() * w, y + rnd() * h, 1.4, 1.4); }          // hạt giấy tĩnh (chỉ trên thẻ giấy)
  g.restore();
}
function mulberry(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
// thẻ nguồn: dấu đỏ 6×24 + mono 30 px, cả cụm căn tâm cx (nét mực)
export function tag(cx, cy, s, t0, id) {
  const font = FONT.mono(400, 30), m = ink(s, font, .5); if (S.now < t0) return; const gap = 14, mk = 6, tot = mk + gap + m.w, x0 = cx - tot / 2, a = clamp((S.now - t0) / FADE), g = S.g;
  g.save(); g.globalAlpha = a; g.fillStyle = C.acc; g.fillRect(x0, cy - 12, mk, 24); g.restore();
  T({ s, x: x0 + mk + gap, y: cy + 10, size: 30, f: 'mono', col: C.dim, al: 'l', t0, id: id || 'tag', grp: 'tag' });
  S.box.push({ id: (id || 'tag') + '_grp', text: s, x0, x1: x0 + tot, y0: cy - 14, y1: cy + 16, a, done: a >= .999, grp: 'tag', ctr: cx, u: true });
}
// chip: viền mảnh (đỏ hoặc xám) quanh một dòng chữ; trả về hộp
export function chip(cx, cy, s, t0, o = {}) {
  const size = o.size || 30, f = o.f || 'mono', w = o.w || (f === 'mono' ? 400 : 700), font = f === 'mono' ? FONT.mono(w, size) : FONT.sans(w, size), m = ink(s, font, f === 'mono' ? .5 : 0);
  const padX = o.padX ?? 22, h = o.h ?? size + 24, bw = m.w + padX * 2; if (S.now < t0) return { w: bw, h };
  const a = clamp((S.now - t0) / FADE), g = S.g, x0 = cx - bw / 2, y0 = cy - h / 2;
  g.save(); g.globalAlpha = a;
  if (o.onPaper) { g.strokeStyle = C.ink; g.lineWidth = 2.5; rr(x0, y0, bw, h, 6); g.stroke(); } else if (o.paper) { g.fillStyle = C.paper; rr(x0, y0, bw, h, 6); g.fill(); } else { g.fillStyle = C.bg; rr(x0, y0, bw, h, 6); g.fill(); g.strokeStyle = o.col || C.acc; g.lineWidth = 2.5; rr(x0, y0, bw, h, 6); g.stroke(); }
  g.restore();
  T({ s, x: cx, y: cy + (m.asc - m.desc) / 2, size, f, w, col: o.paper ? C.ink : (o.tcol || C.text), t0, id: o.id || 'chip', grp: o.grp || 'chip' });
  S.box.push({ id: (o.id || 'chip') + '_box', text: s, x0, x1: x0 + bw, y0, y1: y0 + h, a, done: a >= .999, grp: o.grp || 'chip', ctr: cx, u: true });
  return { w: bw, h };
}
// khối chữ nhiều dòng căn trái trong khối, khối căn tâm cx theo nét mực của dòng rộng nhất. Trả vị trí trái và độ rộng
export function block(lines, cx, y0, pitch, size, f, o = {}) {
  const font = f === 'mono' ? FONT.mono(o.w || 400, size) : FONT.sans(o.w || 400, size), ls = f === 'mono' ? .5 : 0;
  const ms = lines.map(l => ink(l, font, ls)), bw = Math.max(...ms.map(m => m.w)), left = cx - bw / 2;
  S.box.push({ id: (o.id || 'blk') + '_grp', text: lines[0], x0: left, x1: left + bw, y0: y0 - ms[0].asc, y1: y0 + (lines.length - 1) * pitch + ms[lines.length - 1].desc, a: 1, done: true, grp: o.grp || 'blk', ctr: cx, u: true });
  return { left, w: bw, ms };
}
export function hatch(x, y, w, h, col, a = .25, gap = 12) { const g = S.g; g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.globalAlpha = a; g.strokeStyle = col; g.lineWidth = 2; for (let i = -h; i < w; i += gap) { g.beginPath(); g.moveTo(x + i, y + h); g.lineTo(x + i + h, y); g.stroke(); } g.restore(); }
export function dots(x, y, w, h, col, a = .35, gap = 12) { const g = S.g; g.save(); g.globalAlpha = a; g.fillStyle = col; for (let i = gap / 2; i < w; i += gap) for (let j = gap / 2; j < h; j += gap) { g.beginPath(); g.arc(x + i, y + j, 1.8, 0, 7); g.fill(); } g.restore(); }
// chớp trắng 4 khung tại mỗi cú cắt
export function flash(t, cuts, fps = 24) { const g = S.g; for (const c of cuts) { const k = (t - c) * fps; if (k >= -1e-6 && k < 4) { g.save(); g.globalAlpha = [.62, .38, .2, .08][Math.min(3, Math.floor(k + 1e-6))]; g.fillStyle = '#fff'; g.fillRect(0, 0, W, H); g.restore(); } } }
// độ rộng tiến (advance) của một chuỗi — dùng để tìm vị trí x của đoạn con trong dòng
export function adv(s, font, ls = 0) { const g = S.g; g.font = font; g.letterSpacing = ls + 'px'; return g.measureText(s).width; }
// tô sáng một đoạn con [i0,i1) của dòng s đã vẽ ở (left, y): quét trái→phải theo k (dải đỏ + chữ đảo màu; trên giấy: dải đỏ α .62 + chữ mực)
export function hlSub(o) {
  const g = S.g, font = o.f === 'mono' ? FONT.mono(o.w || 400, o.size) : o.f === 'it' ? FONT.it(o.w || 400, o.size) : FONT.sans(o.w || 400, o.size), ls = o.f === 'mono' ? .5 : 0, k = eo(o.k); if (k <= 0) return;
  const m = ink(o.s, font, ls), pre = adv(o.s.slice(0, o.i0), font, ls), sub = o.s.slice(o.i0, o.i1), sw = adv(sub, font, ls), x0 = o.left + pre - 8, w = sw + 16, y0 = o.y - o.size * .88, hh = o.size * 1.2;
  g.save(); g.beginPath(); g.rect(x0, y0 - 4, w * k, hh + 8); g.clip();
  if (o.paper) { g.globalAlpha = .62; g.fillStyle = C.acc; g.fillRect(x0, y0, w, hh); g.globalAlpha = 1; } else { g.fillStyle = C.acc; g.fillRect(x0, y0, w, hh); }
  g.font = font; g.letterSpacing = ls + 'px'; g.textAlign = 'left'; g.textBaseline = 'alphabetic'; g.fillStyle = o.paper ? C.ink : C.bg; g.fillText(sub, o.left + m.abl + pre, o.y); g.restore();
}
