// engine.js — IT-22 (spreadsheet): nền vẽ Canvas 2D tự viết (thư viện không kèm mã engine dùng lại được cho khung dọc).
// Mọi chữ căn theo tâm NÉT MỰC (actualBoundingBox); đăng ký hộp mực màn hình vào REG để tools/check.mjs kiểm chồng/tràn.
export const VW = 1080, VH = 1920, CX = 540;
export const C = { white: '#FFFFFF', ink: '#17120A', grid: '#DAD9D3', shell: '#DCDBD5', shell2: '#F1F0EB', shell3: '#ECEBE6', grey: '#5E5B52', mid: '#8C897F',
  lime: '#B8F25A', limeInk: '#2C4A00', red: '#E8382D', redPale: '#FFD9D4', indigo: '#2A2F6C', amber: '#FFB21F', amberPale: '#FFF0C2', blue: '#2F6FE0', note: '#FFF4C7' };
export const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const lerp = (a, b, u) => a + (b - a) * u;
function bezier(x1, y1, x2, y2) {
  const f = (a, b, t) => 3 * a * t * (1 - t) ** 2 + 3 * b * t * t * (1 - t) + t ** 3;
  return x => { if (x <= 0) return 0; if (x >= 1) return 1; let lo = 0, hi = 1, t = x; for (let i = 0; i < 40; i++) { t = (lo + hi) / 2; if (f(x1, x2, t) < x) lo = t; else hi = t; } return f(y1, y2, t); };
}
export const ease = bezier(.45, 0, .2, 1);
export const snap = (t, t0, d) => ease((t - t0) / d);
export const lin = (t, t0, d) => clamp((t - t0) / d);
export const S16 = 0.125;
export const FONT = 'Inter';
const ls = size => size >= 90 ? `${(-0.01 * size).toFixed(2)}px` : '0.02px';   // ≠ 0: không ghép ligature

export const REG = [];
export let CLIP = null;                      // [x0,y0,x1,y1] màn hình: hộp mực bị cắt theo vùng nhìn thấy
export const setClip = c => { CLIP = c; };
export const resetReg = () => { REG.length = 0; CLIP = null; };
const mc = new OffscreenCanvas(8, 8).getContext('2d');
const mcache = new Map();
export function measure(str, size, w) {
  const k = `${w}|${size}|${str}`; let r = mcache.get(k); if (r) return r;
  mc.font = `${w} ${size}px ${FONT}`; mc.letterSpacing = ls(size);
  const m = mc.measureText(str);
  r = { l: m.actualBoundingBoxLeft, r: m.actualBoundingBoxRight, a: m.actualBoundingBoxAscent, d: m.actualBoundingBoxDescent, w: m.actualBoundingBoxLeft + m.actualBoundingBoxRight, adv: m.width };
  mcache.set(k, r); return r;
}
export function fit(str, size, w, maxW, min = 30) { let s = size; while (s > min && measure(str, s, w).w > maxW) s -= 1; return s; }
const toScreen = (ctx, x, y) => { const m = ctx.getTransform(); return [m.a * x + m.e, m.d * y + m.f]; };
export function reg(ctx, id, kind, x0, y0, x1, y1, o = {}) {
  const [a, b] = toScreen(ctx, x0, y0), [c, d] = toScreen(ctx, x1, y1);
  let box = [Math.min(a, c), Math.min(b, d), Math.max(a, c), Math.max(b, d)];
  if (CLIP) { box = [Math.max(box[0], CLIP[0]), Math.max(box[1], CLIP[1]), Math.min(box[2], CLIP[2]), Math.min(box[3], CLIP[3])]; if (box[2] - box[0] < 1 || box[3] - box[1] < 1) return; }
  REG.push({ id, kind, box, ...o });
}
// chữ căn giữa theo mực tại cx; by = đường cơ sở. o.clipTo = số ký tự đã gõ (gõ dở: căn theo chữ cuối, bắt đầu từ mép trái cố định)
export function text(ctx, str, cx, by, size, w, color, o = {}) {
  const m = measure(str, size, w), x = o.left != null ? o.left : cx - (m.r - m.l) / 2;
  const shown = o.chars != null ? str.slice(0, o.chars) : str;
  if (!shown) return;
  ctx.save();
  ctx.font = `${w} ${size}px ${FONT}`; ctx.letterSpacing = ls(size); ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = color; ctx.fillText(shown, x, by);
  ctx.restore();
  const ms = o.chars != null ? measure(shown, size, w) : m;
  reg(ctx, o.id || str, 'text', x - ms.l, by - ms.a, x + ms.r, by + ms.d, { str: shown, size, on: o.on, grp: o.grp });
}
export const rect = (ctx, x, y, w, h, o = {}) => {
  ctx.save();
  if (o.fill) { ctx.fillStyle = o.fill; ctx.fillRect(x, y, w, h); }
  if (o.stroke) { ctx.strokeStyle = o.stroke; ctx.lineWidth = o.lw || 2; if (o.dash) ctx.setLineDash(o.dash); ctx.lineDashOffset = o.off || 0; const l = o.lw || 2; ctx.strokeRect(x + l / 2, y + l / 2, w - l, h - l); }
  ctx.restore();
  if (o.id) reg(ctx, o.id, 'shape', x, y, x + w, y + h, { deco: o.deco, parent: o.parent });
};
export const line = (ctx, x0, y0, x1, y1, color, lw = 2, o = {}) => {
  ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.lineCap = 'butt'; if (o.dash) { ctx.setLineDash(o.dash); ctx.lineDashOffset = o.off || 0; }
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); ctx.restore();
};
