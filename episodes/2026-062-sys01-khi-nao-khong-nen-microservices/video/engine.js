// engine.js — bộ vẽ "Rhythm Game Show" cho khung dọc 1080×1920 (canvas 2D, vector phẳng).
// Bất biến của style: màu phẳng + MỘT nét viền mực dày + bóng đổ cứng lệch; không gradient/blur/texture; pop bằng back-ease;
// mọi thứ là hàm thuần của t. Chép CẤU TRÚC bộ vẽ của demo (bean, burst, judge, stripes/dots/rays), viết lại cho canvas và khung dọc.
import { clamp, lerp, seg, ss, eo, ei, eio, back, mulberry, hash } from '/core/lib.js';
export { clamp, lerp, seg, ss, eo, ei, eio, back, mulberry, hash };

export const W = 1080, H = 1920, CX = 540;
export const K = {
  ol: '#1B1B1B', white: '#FFFFFF', cream: '#FFF6E5', yellow: '#FFD23F', orange: '#FF8C42', red: '#FF5A5F', pink: '#FF8FB1',
  green: '#5BD68A', lime: '#C6F16D', sky: '#8ED1FC', blue: '#4D7CFE', purple: '#6B4FBB', purpleD: '#46318F',
  teal: '#3FB8AF', tealD: '#2B8F88', navy: '#26264A', gray: '#C3CAD9', wood: '#C98A52', woodD: '#8E5530',
};
export const FAM = 'Baloo2';
export const OW = 8;
export const font = (px, wt = 800) => `${wt} ${px}px ${FAM}`;
export const TAU = Math.PI * 2;
export const deg = d => d * Math.PI / 180;

// ───────── sổ bố cục: mọi chữ và vật chính khai báo hộp (màn hình) để tools/layout.mjs kiểm chồng/tràn/căn giữa ─────────
export const LAY = [];
export const beginFrame = () => { LAY.length = 0; };
function regBox(g, id, grp, kind, x0, y0, x1, y1, extra = {}) {
  const m = g.getTransform(), P = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]].map(([x, y]) => [m.a * x + m.c * y + m.e, m.b * x + m.d * y + m.f]);
  LAY.push({ id, grp: grp || id, kind, x0: Math.min(...P.map(p => p[0])), x1: Math.max(...P.map(p => p[0])), y0: Math.min(...P.map(p => p[1])), y1: Math.max(...P.map(p => p[1])), ...extra });
}
export const reg = regBox;

// ───────── chữ: nét mực vẽ DƯỚI nét chữ (≈ 16% cỡ chữ), ôm tròn ─────────
export function txt(g, s, x, y, o = {}) {
  const { px = 44, fill = K.white, stroke = K.ol, sw = px * 0.16, align = 'center', id = null, grp = null, wt = 800, alpha = 1, noreg = false, sh = 0, shCol = K.ol, art = false } = o;
  if (alpha <= 0 || !s) return null;
  g.save(); g.globalAlpha *= alpha; g.font = font(px, wt); g.textAlign = align; g.textBaseline = 'alphabetic'; g.lineJoin = 'round'; g.lineCap = 'round'; g.miterLimit = 2;
  const m = g.measureText(s);
  if (align === 'center' && !o.adv) x -= (m.actualBoundingBoxRight - m.actualBoundingBoxLeft) / 2;   // tâm NÉT MỰC, không phải tâm ô ký tự (QA ALG-01 đã bắt)
  if (sh) { g.fillStyle = shCol; g.strokeStyle = shCol; g.lineWidth = sw; if (sw) g.strokeText(s, x + sh, y + sh); g.fillText(s, x + sh, y + sh); }
  if (sw > 0) { g.strokeStyle = stroke; g.lineWidth = sw; g.strokeText(s, x, y); }
  g.fillStyle = fill; g.fillText(s, x, y);
  const hw = sw / 2, box = { x0: x - m.actualBoundingBoxLeft - hw, x1: x + m.actualBoundingBoxRight + hw, y0: y - m.actualBoundingBoxAscent - hw, y1: y + m.actualBoundingBoxDescent + hw };
  if (!noreg) regBox(g, id || s, grp, 'text', box.x0, box.y0, box.x1, box.y1, { text: s });
  g.restore(); return { w: m.width, ...box, cx: (box.x0 + box.x1) / 2 };
}
export function tw(g, s, px, wt = 800) { g.save(); g.font = font(px, wt); const m = g.measureText(s); g.restore(); return m.width; }

// ───────── hình phẳng: viền mực + bóng cứng lệch ─────────
export function ink(g, w = OW) { g.strokeStyle = K.ol; g.lineWidth = w; g.lineJoin = 'round'; g.lineCap = 'round'; }
/** vẽ path hiện có: bóng cứng (cùng hình, màu mực, dịch sh) rồi hình màu + viền. pathFn(g) phải tự beginPath. */
export function solid(g, pathFn, fill, o = {}) {
  const { sw = OW, sh = 0, shCol = K.ol, noStroke = false } = o;
  if (sh) { g.save(); g.translate(sh, sh); pathFn(g); g.fillStyle = shCol; g.fill(); ink(g, sw); g.stroke(); g.restore(); }
  pathFn(g); g.fillStyle = fill; g.fill(); if (!noStroke && sw > 0) { ink(g, sw); g.stroke(); }
}
export const RR = (x, y, w, h, r) => g => { g.beginPath(); g.roundRect(x, y, w, h, Math.max(0, Math.min(r, w / 2, h / 2))); };
export const ELL = (cx, cy, rx, ry, rot = 0) => g => { g.beginPath(); g.ellipse(cx, cy, Math.max(.01, rx), Math.max(.01, ry), rot, 0, TAU); };
export function rrect(g, x, y, w, h, r, fill, o = {}) { solid(g, RR(x, y, w, h, r), fill, o); }
export function circle(g, x, y, r, fill, o = {}) { solid(g, ELL(x, y, r, r), fill, o); }
export function line(g, pts, col = K.ol, w = OW, o = {}) {
  g.save(); g.strokeStyle = col; g.lineWidth = w; g.lineJoin = 'round'; g.lineCap = 'round'; if (o.dash) g.setLineDash(o.dash);
  g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); g.restore();
}
export function star(g, cx, cy, n, r1, r2, rot = 0) { g.beginPath(); for (let i = 0; i < n * 2; i++) { const r = i % 2 ? r2 : r1, a = rot + i * Math.PI / n - Math.PI / 2; g[i ? 'lineTo' : 'moveTo'](cx + Math.cos(a) * r, cy + Math.sin(a) * r); } g.closePath(); }
export const tick = (cx, cy, s = 1) => g => { g.beginPath(); g.moveTo(cx - 14 * s, cy + 1 * s); g.lineTo(cx - 4 * s, cy + 12 * s); g.lineTo(cx + 15 * s, cy - 12 * s); };
export const cross = (cx, cy, s = 1) => g => { g.beginPath(); g.moveTo(cx - 12 * s, cy - 12 * s); g.lineTo(cx + 12 * s, cy + 12 * s); g.moveTo(cx + 12 * s, cy - 12 * s); g.lineTo(cx - 12 * s, cy + 12 * s); };

// ───────── bối cảnh: sọc chéo, chấm lệch, tia mặt trời ─────────
export function fillBg(g, col) { g.fillStyle = col; g.fillRect(-60, -60, W + 120, H + 120); }
export function stripes(g, col, w = 90, ang = -20, t = 0, speed = 40) {
  g.save(); g.translate(CX, H / 2); g.rotate(deg(ang)); g.fillStyle = col; const P = w * 2, off = (t * speed) % P;
  for (let x = -2400 - P + off; x < 2400; x += P) g.fillRect(x, -2400, w, 4800);
  g.restore();
}
export function dots(g, col, step = 96, r = 22, t = 0, speed = 14) {
  g.fillStyle = col; const o = (t * speed) % step;
  for (let j = -1, y = -step + o; y < H + step; y += step / 2, j++) for (let x = -step + ((j & 1) ? step / 2 : 0) + o; x < W + step; x += step) { g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); }
}
export function rays(g, cx, cy, n, col, rot = 0, R = 2200) {
  g.save(); g.translate(cx, cy); g.rotate(rot); g.fillStyle = col;
  for (let i = 0; i < n; i++) { const a = i * TAU / n, b = a + TAU / n / 2; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a) * R, Math.sin(a) * R); g.lineTo(Math.cos(b) * R, Math.sin(b) * R); g.closePath(); g.fill(); }
  g.restore();
}
export function floor(g, y, col, lineCol = K.ol) { g.fillStyle = col; g.fillRect(-60, y, W + 120, H - y + 60); g.fillStyle = lineCol; g.fillRect(-60, y - 4, W + 120, 8); }

// ───────── nhịp: hop theo phách, squash khi trúng ─────────
export const hop = (t, beat, h = 14, ph = 0) => { const f = (((t / beat) + ph) % 1 + 1) % 1; return Math.abs(Math.sin(Math.PI * f)) * h; };
export const wob = (t, t0, amt = .2, dur = .35) => (t < t0 || t > t0 + dur) ? 0 : amt * Math.exp(-(t - t0) * 9) * Math.cos(30 * (t - t0));
export const dropY = (t, t0, y, h = 700, d = .35) => t < t0 - d ? -9999 : t < t0 ? y - h * (1 - ei(seg(t, t0 - d, t0))) : y - Math.abs(Math.sin((t - t0) * 9)) * 26 * Math.exp(-(t - t0) * 7);
export const pop = (t, t0, d = .25, s = 1.5) => back(seg(t, t0, t0 + d), s);
export const popOut = (t, t1, d = .18) => 1 - ei(seg(t, t1, t1 + d));   // 1→0 ease-in

// ───────── nhân vật đồ chơi ─────────
const BODY = new Path2D('M -80 -20 C -88 -112 -52 -172 0 -172 C 52 -172 88 -112 80 -20 C 72 -2 -72 -2 -80 -20 Z');
/** Một thí sinh dạng hạt đậu. (x,y)=giữa hai bàn chân, s=tỉ lệ (1 ≈ 160×172 px).
 *  o: color, belly, acc ('antenna'|'sprout'|'bolt'|'hat'|'cap'|'q'|null), accCol, hey 0..1 (giơ tay), open (miệng há 0..1), sq (co dọc, 1=bình thường), lean (độ), face ('x'|'up'|'swirl'|null),
 *  armL/armR (độ, 0 = buông), sweat, grp/id (khai báo hộp bố cục), noreg */
export function bean(g, x, y, s, o = {}) {
  const { color = K.yellow, belly = K.cream, acc = 'antenna', accCol = K.red, hey = 0, open = 0, sq = 1, lean = 0, face = null, sweat = 0, id = 'bean', grp = null, noreg = false, outline = OW } = o;
  const sw = Math.max(3, outline * Math.min(1, s * 1.15));
  g.save(); g.translate(x, y); g.rotate(deg(lean)); g.scale(s * (2 - sq) ** .35, s * sq); g.lineJoin = 'round'; g.lineCap = 'round';
  const aL = o.armL ?? lerp(18, 158, hey), aR = o.armR ?? lerp(18, 158, hey);
  const arm = (sx, a) => { g.save(); g.translate(sx * 64, -62); g.rotate(sx * deg(-a)); solid(g, RR(-14, -4, 28, 68, 14), color, { sw: sw * .9 }); circle(g, 0, 70, 17, K.white, { sw: sw * .75 }); g.restore(); };
  arm(-1, aL); arm(1, aR);
  for (const fx of [-34, 34]) solid(g, ELL(fx, -8, 30, 15), color, { sw });
  g.fillStyle = color; g.fill(BODY); ink(g, sw); g.stroke(BODY);
  if (belly) { g.fillStyle = belly; g.beginPath(); g.ellipse(0, -48, 44, 32, 0, 0, TAU); g.fill(); }
  if (acc === 'antenna') { line(g, [[0, -172], [0, -212]], K.ol, 7); circle(g, 0, -222, 15, accCol, { sw: sw * .75 }); }
  else if (acc === 'sprout') { for (const sx of [-1, 1]) solid(g, g2 => { g2.beginPath(); g2.moveTo(0, -168); g2.bezierCurveTo(sx * 40, -176, sx * 44, -214, sx * 8, -206); g2.closePath(); }, K.green, { sw: sw * .7 }); }
  else if (acc === 'bolt') solid(g, g2 => { g2.beginPath(); g2.moveTo(6, -216); g2.lineTo(-16, -182); g2.lineTo(0, -182); g2.lineTo(-6, -156); g2.lineTo(18, -194); g2.lineTo(2, -194); g2.closePath(); }, K.white, { sw: sw * .7 });
  else if (acc === 'hat') solid(g, g2 => { g2.beginPath(); g2.moveTo(-40, -166); g2.lineTo(0, -246); g2.lineTo(40, -166); g2.closePath(); }, accCol, { sw: sw * .8 });
  else if (acc === 'cap') { solid(g, ELL(0, -170, 70, 26), accCol, { sw }); solid(g, RR(-54, -214, 108, 50, 24), accCol, { sw }); }
  else if (acc === 'q') txt(g, '?', 0, -176, { px: 64, fill: K.yellow, noreg: true });
  // mặt
  const eyeCol = K.ol;
  if (face === 'swirl') { for (const ex of [-28, 28]) { g.beginPath(); g.arc(ex, -112, 14, 0, TAU); g.fillStyle = K.white; g.fill(); ink(g, 5); g.stroke(); g.beginPath(); for (let i = 0; i < 24; i++) { const r = 1 + i * .5, a = i * .55; g[i ? 'lineTo' : 'moveTo'](ex + Math.cos(a) * r, -112 + Math.sin(a) * r); } g.stroke(); } }
  else if (face === 'x') line(g, [[-40, -124], [-16, -100]], eyeCol, 7), line(g, [[-16, -124], [-40, -100]], eyeCol, 7), line(g, [[16, -124], [40, -100]], eyeCol, 7), line(g, [[40, -124], [16, -100]], eyeCol, 7);
  else if (face === 'up') { g.strokeStyle = eyeCol; g.lineWidth = 7; for (const ex of [-28, 28]) { g.beginPath(); g.moveTo(ex - 12, -108); g.quadraticCurveTo(ex, -126, ex + 12, -108); g.stroke(); } }
  else for (const ex of [-28, 28]) { g.fillStyle = eyeCol; g.beginPath(); g.ellipse(ex, -112, 11, 16 * (o.blink ? .15 : 1), 0, 0, TAU); g.fill(); if (!o.blink) { g.fillStyle = K.white; g.beginPath(); g.arc(ex + 4, -118, 4, 0, TAU); g.fill(); } }
  g.fillStyle = K.pink; g.globalAlpha *= .85; for (const bx of [-54, 54]) { g.beginPath(); g.ellipse(bx, -86, 14, 8, 0, 0, TAU); g.fill(); } g.globalAlpha /= .85;
  if (open > .05) { g.fillStyle = K.ol; g.beginPath(); g.ellipse(0, -74, 17 * open + 4, 19 * open + 2, 0, 0, TAU); g.fill(); g.fillStyle = K.red; g.beginPath(); g.ellipse(0, -66 + (1 - open) * 4, 10 * open + 2, 7 * open + 1, 0, 0, TAU); g.fill(); }
  else { g.strokeStyle = eyeCol; g.lineWidth = 6; g.beginPath(); g.moveTo(-14, -80); g.quadraticCurveTo(0, o.frown ? -90 : -68, 14, -80); g.stroke(); }
  if (sweat) { g.fillStyle = K.sky; g.strokeStyle = K.ol; g.lineWidth = 4; const sy = -150 + (sweat * 20) % 20; g.beginPath(); g.moveTo(70, sy - 18); g.quadraticCurveTo(88, sy + 6, 70, sy + 12); g.quadraticCurveTo(52, sy + 6, 70, sy - 18); g.fill(); g.stroke(); }
  g.restore();
  if (!noreg) regBox(g, id, grp || id, 'art', x - 92 * s, y - (acc ? 252 : 176) * s * sq, x + 92 * s, y + 4 * s);
}
/** Monolith: một khối vuông bo góc, cùng bộ mặt/tay đồ chơi. (x,y)=giữa đáy. */
export function block(g, x, y, s, o = {}) {
  const { color = K.blue, belly = K.cream, hey = 0, open = 0, sq = 1, lean = 0, face = null, sweat = 0, id = 'monolith', grp = null, noreg = false, cells = 0, sw0 = OW } = o;
  const sw = Math.max(3, sw0 * Math.min(1, s * 1.1));
  g.save(); g.translate(x, y); g.rotate(deg(lean)); g.scale(s * (2 - sq) ** .35, s * sq); g.lineJoin = 'round';
  const aL = o.armL ?? lerp(14, 150, hey), aR = o.armR ?? lerp(14, 150, hey);
  const arm = (sx, a) => { g.save(); g.translate(sx * 112, -90); g.rotate(sx * deg(-a)); solid(g, RR(-15, -4, 30, 74, 15), color, { sw: sw * .9 }); circle(g, 0, 76, 18, K.white, { sw: sw * .75 }); g.restore(); };
  arm(-1, aL); arm(1, aR);
  for (const fx of [-56, 56]) solid(g, ELL(fx, -8, 38, 16), color, { sw });
  solid(g, RR(-114, -230, 228, 224, 40), color, { sw });
  solid(g, RR(-70, -112, 140, 78, 22), belly, { sw: sw * .7 });
  if (cells) { g.save(); g.beginPath(); g.roundRect(-70, -112, 140, 78, 22); g.clip(); line(g, [[-23, -112], [-23, -34]], K.ol, 5); line(g, [[23, -112], [23, -34]], K.ol, 5); line(g, [[-70, -73], [70, -73]], K.ol, 5); g.restore(); }
  solid(g, RR(-60, -262, 120, 40, 18), K.orange, { sw });   // mũ lưỡi trai dẹt: phụ kiện duy nhất
  if (face === 'swirl') { for (const ex of [-40, 40]) { g.beginPath(); g.arc(ex, -168, 16, 0, TAU); g.fillStyle = K.white; g.fill(); ink(g, 5); g.stroke(); } }
  else if (face === 'up') { g.strokeStyle = K.ol; g.lineWidth = 8; for (const ex of [-40, 40]) { g.beginPath(); g.moveTo(ex - 14, -158); g.quadraticCurveTo(ex, -180, ex + 14, -158); g.stroke(); } }
  else for (const ex of [-40, 40]) { g.fillStyle = K.ol; g.beginPath(); g.ellipse(ex, -168, 12, 18 * (o.blink ? .15 : 1), 0, 0, TAU); g.fill(); if (!o.blink) { g.fillStyle = K.white; g.beginPath(); g.arc(ex + 4, -175, 4.5, 0, TAU); g.fill(); } }
  g.fillStyle = K.pink; g.globalAlpha *= .85; for (const bx of [-76, 76]) { g.beginPath(); g.ellipse(bx, -140, 15, 9, 0, 0, TAU); g.fill(); } g.globalAlpha /= .85;
  if (open > .05) { g.fillStyle = K.ol; g.beginPath(); g.ellipse(0, -134, 18 * open + 4, 20 * open + 2, 0, 0, TAU); g.fill(); g.fillStyle = K.red; g.beginPath(); g.ellipse(0, -126 + (1 - open) * 4, 11 * open + 2, 8 * open + 1, 0, 0, TAU); g.fill(); }
  else { g.strokeStyle = K.ol; g.lineWidth = 7; g.beginPath(); g.moveTo(-16, -140); g.quadraticCurveTo(0, o.frown ? -150 : -126, 16, -140); g.stroke(); }
  if (sweat) { g.fillStyle = K.sky; g.strokeStyle = K.ol; g.lineWidth = 4; const sy = -214 + (sweat * 20) % 20; g.beginPath(); g.moveTo(104, sy - 18); g.quadraticCurveTo(122, sy + 6, 104, sy + 12); g.quadraticCurveTo(86, sy + 6, 104, sy - 18); g.fill(); g.stroke(); }
  g.restore();
  if (!noreg) regBox(g, id, grp || id, 'art', x - 152 * s, y - 266 * s * sq, x + 152 * s, y + 4 * s);
}
/** thẻ tên dưới chân thí sinh */
export function nameTag(g, name, x, y, o = {}) {
  const { px = 34, col = K.ol, id = 'tag:' + name, grp = null, alpha = 1 } = o; if (alpha <= 0) return;
  g.save(); g.globalAlpha *= alpha; const w = tw(g, name, px) + 40;
  rrect(g, x - w / 2, y, w, px + 22, (px + 22) / 2, col, { sw: 4, shCol: K.ol }); g.restore();
  g.save(); g.globalAlpha *= alpha; txt(g, name, x, y + px + 2, { px, fill: K.white, stroke: K.ol, sw: 0, id, grp: grp || id }); g.restore();
}

// ───────── UI: tia nổ, từ phán quyết, con dấu, thẻ, tấm telop ─────────
export function burst(g, x, y, t, t0, col = K.yellow, size = 1, dur = .32) {
  const p = (t - t0) / dur; if (p < 0 || p > 1) return;
  g.save(); g.translate(x, y); g.scale(size, size);
  const r1 = 60 + 90 * eo(p), a = 1 - p;
  g.globalAlpha *= a; solid(g, g2 => star(g2, 0, 0, 8, r1, r1 * .55, p * .6), col, { sw: 6 });
  g.beginPath(); g.arc(0, 0, 40 + 150 * eo(p), 0, TAU); g.strokeStyle = K.white; g.lineWidth = 10 * (1 - p) + 2; g.stroke();
  for (let i = 0; i < 8; i++) { const an = i * TAU / 8 + .2, r0 = 110 + 90 * eo(p), r2 = r0 + 40; line(g, [[Math.cos(an) * r0, Math.sin(an) * r0], [Math.cos(an) * r2, Math.sin(an) * r2]], K.ol, 7); }
  g.restore();
}
const _dx = {};
/** độ lệch ngang giữa tâm nét mực của khối chữ ĐÃ XOAY và gốc xoay (đo trên canvas phụ, có nhớ) — để tâm phán quyết đúng x=540 */
function inkDx(L, px, rot, gap) {
  const key = L.join('|') + px + rot; if (key in _dx) return _dx[key];
  const c = document.createElement('canvas'); c.width = 1000; c.height = 600; const q = c.getContext('2d'); q.translate(500, 300); q.rotate(deg(rot));
  q.font = font(px); q.textAlign = 'center'; q.lineJoin = 'round'; q.lineWidth = px * .17; q.fillStyle = '#000'; q.strokeStyle = '#000';
  const ms = L.map(x => q.measureText(x)), y0 = (Math.max(...ms.map(m => m.actualBoundingBoxAscent)) - Math.max(...ms.map(m => m.actualBoundingBoxDescent))) / 2;
  L.forEach((s, i) => { const yy = (i - (L.length - 1) / 2) * px * gap + y0, m = ms[i], xx = -(m.actualBoundingBoxRight - m.actualBoundingBoxLeft) / 2; q.strokeText(s, xx, yy); q.fillText(s, xx, yy); });
  const d = q.getImageData(0, 0, 1000, 600).data; let x0 = 1e9, x1 = -1;
  for (let yy = 0; yy < 600; yy++) for (let xx = 0; xx < 1000; xx++) if (d[(yy * 1000 + xx) * 4 + 3] > 128) { if (xx < x0) x0 = xx; if (xx > x1) x1 = xx; }
  return _dx[key] = 500 - (x0 + x1 + 1) / 2;
}
/** "từ phán quyết": chữ to có viền mực dày, nảy lên nghiêng −6°. lines = ['Chưa nên!'] hoặc 2 dòng. Trả về hộp mực. */
export function judge(g, lines, x, y, t, t0, o = {}) {
  const { px = 112, fill = K.pink, rot = -6, hold = 99, id = 'verdict', grp = 'verdict', gap = 1.02 } = o;
  const a = pop(t, t0, .28, 1.9), out = popOut(t, t0 + hold); if (a <= 0 || out <= 0) return null;
  const L = Array.isArray(lines) ? lines : [lines]; const dx0 = inkDx(L, px, rot, gap);
  g.save(); g.translate(x + dx0, y); g.rotate(deg(rot)); const sc = a * out; g.scale(sc, sc);
  let res = null;
  g.font = font(px); const ms = L.map(x => g.measureText(x)), y0 = (Math.max(...ms.map(m => m.actualBoundingBoxAscent)) - Math.max(...ms.map(m => m.actualBoundingBoxDescent))) / 2;   // tâm mực dọc của khối chữ về gốc xoay
  L.forEach((s, i) => { const yy = (i - (L.length - 1) / 2) * px * gap + y0; res = txt(g, s, 0, yy, { px, fill, sw: px * .17, sh: px * .09, id: id + i, grp }); });
  g.restore(); return res;
}
/** con dấu tròn nghiêng ("Ý MÌNH", "Ý KIẾN"): đóng xuống từ lớn → nhỏ */
export function stamp(g, label, x, y, t, t0, o = {}) {
  const { px = 38, col = K.red, fill = K.cream, rot = 10, id = 'stamp', grp = 'verdict', r = 0 } = o;
  const p = seg(t, t0, t0 + .16); if (p <= 0) return; const sc = lerp(1.12, 1, ei(p)) * (t > t0 + .16 ? 1 + .02 * Math.exp(-(t - t0 - .16) * 14) * Math.cos(34 * (t - t0 - .16)) : 1);
  const w = tw(g, label, px) + 46, h = px + 34;
  g.save(); g.translate(x, y); g.rotate(deg(rot)); g.scale(sc, sc); g.globalAlpha *= clamp(p * 2);
  rrect(g, -w / 2, -h / 2, w, h, h / 2, fill, { sw: 7, sh: 7 }); g.save(); g.strokeStyle = col; g.lineWidth = 4; g.beginPath(); g.roundRect(-w / 2 + 9, -h / 2 + 9, w - 18, h - 18, (h - 18) / 2); g.stroke(); g.restore();
  txt(g, label, 0, px * .36, { px, fill: col, sw: 0, id, grp });
  g.restore();
}
/** thẻ vòng: bảng kem bo góc, bóng cứng 14 px; title lớn + sub. Trả hộp mực tổng. */
export function roundCard(g, t, t0, title, sub, col, o = {}) {
  const { y = 345, w = 720, h = 200, id = 'card', out = 99, tagCol = null, titlePx = 64, subAt = t0 } = o;
  const a = pop(t, t0, .32, 1.7), ao = popOut(t, t0 + out); if (a <= 0 || ao <= 0) return;
  g.save(); g.translate(CX, y + h / 2); const sc = a * ao; g.scale(sc, sc); g.translate(-CX, -(y + h / 2));
  rrect(g, CX - w / 2, y, w, h, 44, K.cream, { sw: 10, sh: 14 });
  rrect(g, CX - w / 2 + 22, y + 20, w - 44, 12, 6, col, { sw: 0 });
  txt(g, title, CX, y + 104, { px: titlePx, fill: tagCol || K.ol, sw: 0, id: id + ':title', grp: id });
  if (sub) { const sa = pop(t, subAt, .25, 1.6); if (sa > 0) { g.save(); g.translate(CX, y + 150); g.scale(sa, sa); txt(g, sub, 0, 12, { px: 38, fill: K.ol, sw: 0, wt: 700, id: id + ':sub', grp: id }); g.restore(); } }
  g.restore();
}
/** tấm telop (nhãn) nền kem, chữ mực; x,y = tâm. */
export function plate(g, s, x, y, t, t0, o = {}) {
  const { px = 40, fill = K.cream, col = K.ol, out = 99, id = 'plate:' + s, grp = null, rot = 0, padX = 30, alpha = 1, h = px + 26 } = o;
  const a = pop(t, t0, .25, 1.6) * popOut(t, t0 + out) * alpha; if (a <= 0) return null;
  const w = tw(g, s, px, 800) + padX * 2;
  g.save(); g.translate(x, y); g.rotate(deg(rot)); g.scale(a, a);
  rrect(g, -w / 2, -h / 2, w, h, 22, fill, { sw: 6, sh: 8 }); txt(g, s, 0, px * .34, { px, fill: col, sw: 0, id, grp: grp || id });
  regBox(g, id + ':shadow', grp || id, 'shadow', -w / 2 - 3, -h / 2 - 3, w / 2 + 11, h / 2 + 11);   // viền 3 + bóng cứng 8 (QA lần 1)
  g.restore(); return { w, h };
}
/** đường dây có xung chạy: pts là mảng điểm; xung ở vị trí u∈[0,1] */
export function cable(g, pts, col = K.ol, w = 7) { line(g, pts, K.ol, w + 6); line(g, pts, col, w); }
export function pointOn(pts, u) {
  const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const d = clamp(u, 0, 1) * L[L.length - 1]; let i = 1; while (i < pts.length - 1 && L[i] < d) i++;
  const f = (d - L[i - 1]) / ((L[i] - L[i - 1]) || 1); return [lerp(pts[i - 1][0], pts[i][0], f), lerp(pts[i - 1][1], pts[i][1], f)];
}
export function pulse(g, pts, u, col = K.white, r = 11) { if (u < 0 || u > 1) return; const [x, y] = pointOn(pts, u); circle(g, x, y, r, col, { sw: 4 }); }
export function flash(g, a) { if (a <= 0) return; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = clamp(a); g.fillStyle = '#fff'; g.fillRect(0, 0, W, H); g.restore(); }
