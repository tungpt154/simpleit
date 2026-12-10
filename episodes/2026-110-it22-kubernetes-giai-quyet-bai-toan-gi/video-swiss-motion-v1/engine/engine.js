// engine.js — IT-22 (swiss-motion): nền tảng vẽ 2D canvas, tự viết (thư viện không có mã engine demo cho style này).
// Một đường cong duy nhất cho mọi snap: cubic-bezier(.7,0,.2,1); chuyển động tuyến tính cho đường đang vẽ và cho "ngoại lệ".
// Mọi chữ căn theo tâm NÉT MỰC (actualBoundingBox), có đăng ký hộp mực màn hình vào REG để tools/check.mjs kiểm chồng/tràn.
export const VW = 1080, VH = 1920, CX = 540;
export const C = { paper: '#F2F0EA', white: '#FFFFFF', ink: '#141414', g1: '#D9D6CE', g2: '#8C897F', g3: '#E6E3DA', sig: '#FF5A00' };
export const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const lerp = (a, b, u) => a + (b - a) * u;
function bezier(x1, y1, x2, y2) {
  const f = (a, b, t) => 3 * a * t * (1 - t) ** 2 + 3 * b * t * t * (1 - t) + t ** 3;
  return x => { if (x <= 0) return 0; if (x >= 1) return 1; let lo = 0, hi = 1, t = x; for (let i = 0; i < 40; i++) { t = (lo + hi) / 2; if (f(x1, x2, t) < x) lo = t; else hi = t; } return f(y1, y2, t); };
}
export const ease = bezier(.7, 0, .2, 1);
export const snap = (t, t0, d) => ease((t - t0) / d);          // 0 → 1 theo đường cong chính
export const lin = (t, t0, d) => clamp((t - t0) / d);          // tuyến tính
export const S16 = 0.125;                                      // móc kép ở 120 BPM
export const FONT = 'Archivo';
const ls = size => size >= 90 ? `${(-0.02 * size).toFixed(2)}px` : '0.02px';   // ≠ 0: tắt ligature (quy tắc của loạt)

export const REG = [];   // hộp mực màn hình của khung hiện tại
export const resetReg = () => { REG.length = 0; };
const mc = new OffscreenCanvas(8, 8).getContext('2d');
const mcache = new Map();
export function measure(str, size, w) {
  const k = `${w}|${size}|${str}`; let r = mcache.get(k); if (r) return r;
  mc.font = `${w} ${size}px ${FONT}`; mc.letterSpacing = ls(size);
  const m = mc.measureText(str);
  r = { l: m.actualBoundingBoxLeft, r: m.actualBoundingBoxRight, a: m.actualBoundingBoxAscent, d: m.actualBoundingBoxDescent, w: m.actualBoundingBoxLeft + m.actualBoundingBoxRight };
  mcache.set(k, r); return r;
}
// cỡ chữ lớn nhất ≤ size mà bề rộng nét mực ≤ maxW
export function fit(str, size, w, maxW) { let s = size; while (s > 24 && measure(str, s, w).w > maxW) s -= 2; return s; }

const toScreen = (ctx, x, y) => { const m = ctx.getTransform(); return [m.a * x + m.e, m.d * y + m.f]; };
export function reg(ctx, id, kind, x0, y0, x1, y1, o = {}) {
  const [a, b] = toScreen(ctx, x0, y0), [c, d] = toScreen(ctx, x1, y1);
  REG.push({ id, kind, box: [Math.min(a, c), Math.min(b, d), Math.max(a, c), Math.max(b, d)], ...o });
}

// Chữ căn giữa theo mực tại cx, đường cơ sở by; u = tiến độ vào (trồi từ dưới trong khung cắt), v = tiến độ ra (đi lên); k = nhát cắt (gập về đường giữa)
export function text(ctx, str, cx, by, size, w, color, o = {}) {
  const u = o.u ?? 1, v = o.v ?? 0, k = o.k ?? 0;
  if (u <= 0 || v >= 1 || k >= 1) return;
  const m = measure(str, size, w), x = cx - (m.r - m.l) / 2;
  const h = size * 1.3, top = by - size * 1.0, dy = (1 - u) * h - v * h;
  ctx.save();
  if (u < 1 || v > 0) { ctx.beginPath(); ctx.rect(x - m.l - 8, top, m.w + 16, h); ctx.clip(); }
  if (k > 0) { const my = by - size * .3; ctx.translate(0, my); ctx.scale(1, 1 - k); ctx.translate(0, -my); }
  ctx.font = `${w} ${size}px ${FONT}`; ctx.letterSpacing = ls(size); ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = color; ctx.fillText(str, x, by + dy);
  ctx.restore();
  // hộp mực nhìn thấy (giao với khung cắt)
  let y0 = by - m.a + dy, y1 = by + m.d + dy; if (u < 1 || v > 0) { y0 = Math.max(y0, top); y1 = Math.min(y1, top + h); }
  if (k > 0) { const my = by - size * .3; y0 = my + (y0 - my) * (1 - k); y1 = my + (y1 - my) * (1 - k); }
  if (y1 - y0 > 1) reg(ctx, o.id || str, 'text', x - m.l, y0, x + m.r, y1, { str, size, on: o.on, grp: o.grp, allowX: o.allowX });
}
export function rect(ctx, x, y, w, h, o = {}) {   // o: fill, stroke, lw, dash, id, deco, kid
  ctx.save();
  if (o.fill) { ctx.fillStyle = o.fill; ctx.fillRect(x, y, w, h); }
  if (o.stroke) { ctx.strokeStyle = o.stroke; ctx.lineWidth = o.lw || 2; if (o.dash) ctx.setLineDash(o.dash); ctx.lineDashOffset = o.off || 0; ctx.strokeRect(x + (o.lw || 2) / 2, y + (o.lw || 2) / 2, w - (o.lw || 2), h - (o.lw || 2)); }
  ctx.restore();
  if (o.id) reg(ctx, o.id, 'shape', x, y, x + w, y + h, { deco: o.deco, parent: o.parent });
}
export function line(ctx, x0, y0, x1, y1, color, lw = 2, o = {}) {
  ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.lineCap = 'butt'; if (o.dash) { ctx.setLineDash(o.dash); ctx.lineDashOffset = o.off || 0; }
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); ctx.restore();
}
// phần tử đã gập về đường giữa (nhát cắt): dùng thay chiều cao
export const collapse = (h, k) => h * (1 - k);

export class Cam {
  constructor(moves, zooms) { this.moves = moves; this.zooms = zooms; }   // moves: [t0,t1,fromWy,toWy]; zooms: [t0,t1,sFrom,sTo,sy,wy]
  at(t) {
    for (const z of this.zooms) if (t >= z[0] && t <= z[1]) return { s: lerp(z[2], z[3], ease((t - z[0]) / (z[1] - z[0]))), sy: z[4], wy: z[5] };
    let wy = this.moves.length ? this.moves[0][2] : 960;
    for (const m of this.moves) { if (t >= m[1]) wy = m[3]; else if (t > m[0]) { wy = lerp(m[2], m[3], ease((t - m[0]) / (m[1] - m[0]))); break; } else break; }
    return { s: 1, sy: 960, wy };
  }
}
export function apply(ctx, cam) { ctx.setTransform(cam.s, 0, 0, cam.s, CX * (1 - cam.s), cam.sy - cam.wy * cam.s); }
