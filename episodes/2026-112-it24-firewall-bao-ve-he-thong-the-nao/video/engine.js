// engine.js — IT-24 (security-xray, Canvas 2D). Vẽ "ảnh X-quang hai năng lượng" bằng mã: vật liệu = màu (cam hữu cơ, xanh lục hỗn hợp, xanh dương kim loại, đen = không xuyên qua),
// màn hình console tối, đường quét (curtain), lưới + hạt nhiễu. Không dùng three.js: ảnh X-quang ở đây là phép cộng màu trong suốt (additive) của các lớp phẳng.
export const W = 1080, H = 1920;
export const C = {
  bg: '#050A13', belt: '#0C1626', panel: '#091221', line: '#2A3E5C', text: '#EEF4FF', dim: '#8FA3C4',
  org: [255, 133, 26], mix: [115, 235, 51], met: [46, 122, 255],
  amber: '#FFB23A', refuse: '#FF4A40', clear: '#60E88C', mach: '#7CC8FF',
};
export const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const lerp = (a, b, u) => a + (b - a) * u;
export const ease = { io: u => u * u * (3 - 2 * u), out: u => 1 - (1 - u) ** 3, in: u => u * u * u, lin: u => u };
// ramp(t, a, b, fn): 0 trước a, 1 sau b
export const ramp = (t, a, b, fn = ease.io) => fn(clamp((t - a) / Math.max(1e-6, b - a)));
export const rgba = (c, a) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;

// ───────── đo mực: mọi chữ vẽ qua T() và ghi hộp mực (toạ độ màn hình, sau máy quay) vào BOXES để kiểm bố cục
export const BOXES = [];
export const FONT = { sans: 'BVP', mono: 'JBM' };
export function font(kind = 'sans', px = 30, w = 600) { return kind === 'mono' ? `${w >= 600 ? 700 : 400} ${px}px ${FONT.mono}` : `${w} ${px}px ${FONT.sans}`; }
// T(ctx, str, x, y, {kind, px, w, color, a, align:'c'|'l'|'r', id}) — align 'c' căn theo tâm NÉT MỰC (actualBoundingBox), baseline giữa
export function T(ctx, str, x, y, o = {}) {
  const { kind = 'sans', px = 30, w = 600, color = C.text, a = 1, align = 'c', id = null, ls = kind === 'mono' ? .5 : 0, reg = true } = o;
  if (a <= 0.01) return null;
  ctx.save(); ctx.font = font(kind, px, w); ctx.letterSpacing = ls + 'px'; ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; ctx.fillStyle = color; ctx.globalAlpha *= a;
  const m = ctx.measureText(str), abl = m.actualBoundingBoxLeft, abr = m.actualBoundingBoxRight;
  const inkW = abr + abl;
  let x0 = align === 'c' ? x - (abr - abl) / 2 : align === 'l' ? x + abl : x - abr;     // x0 = điểm neo; mực trải từ x0 - abl đến x0 + abr
  ctx.fillText(str, x0, y);
  const box = [x0 - abl, y - m.actualBoundingBoxAscent, x0 + abr, y + m.actualBoundingBoxDescent];
  if (reg) {
    const M = ctx.getTransform(), p = (px_, py_) => [M.a * px_ + M.c * py_ + M.e, M.b * px_ + M.d * py_ + M.f];
    const [ax, ay] = p(box[0], box[1]), [bx, by] = p(box[2], box[3]);
    BOXES.push({ id: id || str, text: str, box: [Math.min(ax, bx), Math.min(ay, by), Math.max(ax, bx), Math.max(ay, by)], a: ctx.globalAlpha, px: px * M.a });   // globalAlpha đã gồm a và alpha của nhóm cha
  }
  ctx.restore();
  return { w: inkW, box };
}
export function measure(ctx, str, o = {}) { const { kind = 'sans', px = 30, w = 600, ls = kind === 'mono' ? .5 : 0 } = o; ctx.save(); ctx.font = font(kind, px, w); ctx.letterSpacing = ls + 'px'; const m = ctx.measureText(str); ctx.restore(); return m.actualBoundingBoxLeft + m.actualBoundingBoxRight; }

export function rr(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }
export function plate(ctx, x, y, w, h, o = {}) {
  const { r = 14, fill = C.panel, stroke = C.line, lw = 2, a = 1, glow = 0, dash = null } = o;
  ctx.save(); ctx.globalAlpha *= a;
  rr(ctx, x, y, w, h, r); ctx.fillStyle = fill; ctx.fill();
  if (glow) { ctx.shadowColor = stroke; ctx.shadowBlur = glow; }
  if (dash) ctx.setLineDash(dash);
  ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); ctx.restore();
}

// ───────── nền console: nền tối + đai chuyền + hạt + vạch quét (hạt đổi theo khung)
let _grain = null;
function grainCanvas() {
  if (_grain) return _grain; const c = new OffscreenCanvas(256, 256), g = c.getContext('2d'), id = g.createImageData(256, 256); let s = 1234567;
  for (let i = 0; i < id.data.length; i += 4) { s = (s * 1664525 + 1013904223) >>> 0; const v = (s >>> 24); id.data[i] = id.data[i + 1] = id.data[i + 2] = 255; id.data[i + 3] = v > 232 ? 26 : v > 200 ? 10 : 0; }
  g.putImageData(id, 0, 0); _grain = c; return c;
}
export function backdrop(ctx, t) {
  const g = ctx.createRadialGradient(W / 2, H * .42, 100, W / 2, H * .45, 1250); g.addColorStop(0, '#0B1526'); g.addColorStop(1, '#03060C');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
}
export function overlayFX(ctx, t) {
  ctx.save();
  ctx.fillStyle = 'rgba(0,0,0,.10)'; for (let y = 0; y < H; y += 4) ctx.fillRect(0, y, W, 1.2);
  const fr = Math.floor(t * 24), gc = grainCanvas();
  ctx.globalAlpha = .4; const pat = ctx.createPattern(gc, 'repeat');   // hạt cố định (không đổi theo khung): giữ bitrate thấp ctx.fillStyle = pat; ctx.fillRect(-256, -256, W + 512, H + 512);
  ctx.restore();
  const v = ctx.createRadialGradient(W / 2, H / 2, 700, W / 2, H / 2, 1250); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.45)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
}
// đai chuyền: dải nền sáng hơn + con lăn trôi theo chiều từ phải sang trái
export function belt(ctx, x, y, w, h, off = 0, a = 1) {
  ctx.save(); ctx.globalAlpha *= a; rr(ctx, x, y, w, h, 10); ctx.fillStyle = C.belt; ctx.fill(); ctx.clip();
  ctx.strokeStyle = 'rgba(120,160,210,.10)'; ctx.lineWidth = 2;
  for (let k = -2; k < w / 46 + 2; k++) { const xx = x + ((k * 46 - off) % (w + 92)); ctx.beginPath(); ctx.moveTo(xx, y); ctx.lineTo(xx, y + h); ctx.stroke(); }
  ctx.restore();
}

// ───────── vật thể X-quang. mode: 'norm' | 'grey' (bản xem trước xám chưa quét)
function X(ctx, mode, col, a) { return mode === 'grey' ? `rgba(150,162,180,${a * .38})` : rgba(col, a); }
// gói tin: phần đầu (kim loại, xanh dương) + dữ liệu (hữu cơ, cam); chỗ chồng lên nhau chuyển xanh lục. lock ∈[0,1]: dữ liệu mã hoá → đen (không xuyên qua)
export function xrayPacket(ctx, cx, cy, w, h, o = {}) {
  const { mode = 'norm', lock = 0, a = 1, seed = 1 } = o;
  ctx.save(); ctx.translate(cx, cy); ctx.globalAlpha *= a;
  const hx = -w * .40, hw = w * .80;
  const hdr = [hx, -h * .36, hw, h * .26], pay = [-w * .36, -h * .14, w * .72, h * .50];
  // phần dữ liệu: cam; mã hoá thì đen dần
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  rr(ctx, ...pay, 18); ctx.fillStyle = X(ctx, mode, C.org, .62 * (1 - lock)); ctx.fill();
  ctx.save(); rr(ctx, ...pay, 18); ctx.clip();
  let s = seed * 9301;
  for (let i = 0; i < 7; i++) { s = (s * 16807) % 2147483647; const u = (s % 1000) / 1000; s = (s * 16807) % 2147483647; const v = (s % 1000) / 1000; ctx.beginPath(); ctx.arc(pay[0] + u * pay[2], pay[1] + v * pay[3], 14 + 8 * v, 0, 7); ctx.fillStyle = X(ctx, mode, [255, 200, 120], .13 * (1 - lock)); ctx.fill(); }
  ctx.restore(); ctx.restore();
  if (lock > 0) { rr(ctx, ...pay, 18); ctx.fillStyle = `rgba(2,4,10,${.96 * lock})`; ctx.fill(); }
  ctx.save(); rr(ctx, ...pay, 18); ctx.lineWidth = 2.5; ctx.strokeStyle = mode === 'grey' ? 'rgba(170,180,195,.35)' : lock > .5 ? `rgba(120,130,150,${.55})` : 'rgba(255,196,128,.85)'; ctx.stroke(); ctx.restore();
  // phần đầu: xanh dương (kim loại), viền sáng
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; rr(ctx, ...hdr, 8); ctx.fillStyle = X(ctx, mode, C.met, .78); ctx.fill(); ctx.restore();
  rr(ctx, ...hdr, 8); ctx.lineWidth = 2.5; ctx.strokeStyle = mode === 'grey' ? 'rgba(170,180,195,.35)' : 'rgba(150,196,255,.95)'; ctx.stroke();
  // chỗ chồng: xanh lục
  const oy0 = pay[1], oy1 = hdr[1] + hdr[3];
  if (oy1 > oy0 && lock < .9) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = X(ctx, mode, C.mix, .75 * (1 - lock)); ctx.fillRect(pay[0] + 4, oy0, pay[2] - 8, oy1 - oy0); ctx.restore(); }
  // vạch khe trên phần đầu (các trường)
  ctx.strokeStyle = mode === 'grey' ? 'rgba(170,180,195,.3)' : 'rgba(10,20,50,.55)'; ctx.lineWidth = 2;
  for (const k of [-.18, .06, .26]) { ctx.beginPath(); ctx.moveTo(w * k, hdr[1] + 5); ctx.lineTo(w * k, hdr[1] + hdr[3] - 5); ctx.stroke(); }
  ctx.restore();
}
// gói tin đầy đủ trong khay: khung + ảnh. state: idle|review|allow|deny. curtain: x (toạ độ cục bộ −w/2..w/2) nếu đang quét
export function packetCard(ctx, cx, cy, w, h, o = {}) {
  const { state = 'idle', a = 1, lock = 0, seed = 1, curtain = null, pulse = 0 } = o;
  const col = { idle: C.line, review: C.amber, allow: C.clear, deny: C.refuse }[state];
  ctx.save(); ctx.globalAlpha *= a;
  plate(ctx, cx - w / 2, cy - h / 2, w, h, { fill: '#060C17', stroke: col, lw: state === 'idle' ? 2 : 3.5, glow: state === 'idle' ? 0 : 14 + 10 * pulse });
  ctx.save(); rr(ctx, cx - w / 2 + 2, cy - h / 2 + 2, w - 4, h - 4, 12); ctx.clip();
  if (curtain == null) xrayPacket(ctx, cx, cy, w * .92, h * .86, { lock, seed });
  else {
    const cxl = cx + curtain;
    ctx.save(); ctx.beginPath(); ctx.rect(cx - w, cy - h, cxl - (cx - w), 2 * h); ctx.clip(); xrayPacket(ctx, cx, cy, w * .92, h * .86, { lock, seed }); ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.rect(cxl, cy - h, cx + w, 2 * h); ctx.clip(); xrayPacket(ctx, cx, cy, w * .92, h * .86, { mode: 'grey', seed }); ctx.restore();
    ctx.fillStyle = 'rgba(160,220,255,.95)'; ctx.shadowColor = C.mach; ctx.shadowBlur = 12; ctx.fillRect(cxl - 1.5, cy - h / 2, 3, h);
  }
  ctx.restore(); ctx.restore();
}
// máy chủ: ảnh X-quang của một giá máy (3 tấm kim loại, cáp hữu cơ, đèn xanh)
export function xrayServer(ctx, cx, cy, w, h, o = {}) {
  const { a = 1, mode = 'norm' } = o; ctx.save(); ctx.translate(cx, cy); ctx.globalAlpha *= a;
  ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 3; i++) { const y = -h / 2 + 4 + i * (h / 3); rr(ctx, -w / 2, y, w, h / 3 - 8, 6); ctx.fillStyle = X(ctx, mode, C.met, .62); ctx.fill(); ctx.strokeStyle = mode === 'grey' ? 'rgba(170,180,195,.3)' : 'rgba(150,196,255,.85)'; ctx.lineWidth = 2; ctx.stroke(); }
  ctx.globalCompositeOperation = 'source-over';
  ctx.globalCompositeOperation = 'lighter';
  ctx.beginPath(); ctx.moveTo(w * .30, -h / 2 + 4); ctx.bezierCurveTo(w * .46, -h * .2, w * .12, h * .1, w * .38, h / 2 - 4); ctx.strokeStyle = X(ctx, mode, C.org, .8); ctx.lineWidth = 6; ctx.stroke();
  ctx.globalCompositeOperation = 'source-over';
  for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(-w * .38, -h / 2 + 4 + i * (h / 3) + (h / 3 - 8) / 2, 4, 0, 7); ctx.fillStyle = mode === 'grey' ? 'rgba(170,180,195,.4)' : C.clear; ctx.fill(); }
  ctx.restore();
}
// mũi tên (vẽ bằng nét): từ (x0,y0) tới (x1,y1)
export function arrow(ctx, x0, y0, x1, y1, o = {}) {
  const { color = C.dim, lw = 4, head = 14, a = 1, dash = null } = o; ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = lw; ctx.lineCap = 'round';
  if (dash) ctx.setLineDash(dash);
  const ang = Math.atan2(y1 - y0, x1 - x0); ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1 - Math.cos(ang) * head * .6, y1 - Math.sin(ang) * head * .6); ctx.stroke();
  ctx.setLineDash([]); ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x1 - Math.cos(ang - .45) * head, y1 - Math.sin(ang - .45) * head); ctx.lineTo(x1 - Math.cos(ang + .45) * head, y1 - Math.sin(ang + .45) * head); ctx.closePath(); ctx.fill(); ctx.restore();
}
export function cross(ctx, x, y, r, color, lw = 5, a = 1) { ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x - r, y - r); ctx.lineTo(x + r, y + r); ctx.moveTo(x + r, y - r); ctx.lineTo(x - r, y + r); ctx.stroke(); ctx.restore(); }
export function tick(ctx, x, y, r, color, lw = 5, a = 1) { ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(x - r, y); ctx.lineTo(x - r * .3, y + r * .75); ctx.lineTo(x + r, y - r * .7); ctx.stroke(); ctx.restore(); }

// máy quay: keys [t, ax, ay, z, ease]; zoom quanh điểm neo a: screen = a + (p − a)·z
export class Cam {
  constructor(keys) { this.k = keys.map(([t, x, y, z, e]) => ({ t, x, y, z, e: e || 'io' })); }
  at(t) {
    const k = this.k; if (t <= k[0].t) return k[0]; if (t >= k[k.length - 1].t) return k[k.length - 1];
    let i = 0; while (k[i + 1].t < t) i++; const a = k[i], b = k[i + 1], u = ease[b.e === 'l' ? 'lin' : b.e](clamp((t - a.t) / (b.t - a.t)));
    return { x: lerp(a.x, b.x, u), y: lerp(a.y, b.y, u), z: Math.exp(lerp(Math.log(a.z), Math.log(b.z), u)) };
  }
  apply(ctx, t) { const c = this.at(t); ctx.translate(c.x, c.y); ctx.scale(c.z, c.z); ctx.translate(-c.x, -c.y); return c; }   // zoom quanh điểm neo (x,y): ở z=1 là phép đồng nhất
}
