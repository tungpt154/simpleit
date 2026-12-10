// engine.js — EXP-03 (thermal-camera, Canvas 2D). Ảnh nhiệt mô phỏng bằng mã: trường "nhiệt" độ phân giải cảm biến thấp (6 px màn hình / điểm), palette iron, nhiễu thời gian, sọc cột, bóng góc, phóng lớn có làm mượt.
// Ở phim này "nhiệt" = mức việc (số bước VM của SQLite) — thang màu minh hoạ, KHÔNG phải °C. Không dùng three.js.
export const W = 1080, H = 1920;
export const C = {
  bg: '#05010F', panel: '#0B0618', line: '#E8E4F0', text: '#FFFFFF', dim: '#D9D1EA', halo: 'rgba(2,0,10,.88)',
  ok: '#7DFFA0', iso: '#2BD14A',
  vis: '#EDEAE2', visInk: '#23202B',    // ảnh thường (ánh sáng nhìn thấy): thẻ trang đơn hàng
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
  const { kind = 'sans', px = 30, w = 600, color = C.text, a = 1, align = 'c', id = null, ls = kind === 'mono' ? .5 : 0, reg = true, halo = true } = o;
  if (a <= 0.01) return null;
  ctx.save(); ctx.font = font(kind, px, w); ctx.letterSpacing = ls + 'px'; ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; ctx.fillStyle = color; ctx.globalAlpha *= a; if (halo) { ctx.shadowColor = C.halo; ctx.shadowBlur = 7; }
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


// ───────── palette iron (STYLE.md §3): đen → chàm → tím → đỏ tía → cam → vàng → trắng. Sáng hơn = nhiều việc hơn (thang minh hoạ).
const STOPS = [[0, '#000008'], [.14, '#120554'], [.30, '#4D0894'], [.46, '#991294'], [.62, '#DB3352'], [.78, '#FA7812'], [.90, '#FFBF21'], [1, '#FFFADB']];
const hex = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
export const PAL = (() => {
  const L = new Uint8ClampedArray(256 * 3);
  for (let i = 0; i < 256; i++) {
    const v = i / 255; let k = 0; while (k < STOPS.length - 2 && v > STOPS[k + 1][0]) k++;
    const [a, ca] = STOPS[k], [b, cb] = STOPS[k + 1], u = clamp((v - a) / (b - a)), A = hex(ca), B = hex(cb);
    for (let c = 0; c < 3; c++) L[i * 3 + c] = A[c] + (B[c] - A[c]) * u;
  }
  return L;
})();
export const palCss = v => { const i = Math.round(clamp(v) * 255) * 3; return `rgb(${PAL[i]},${PAL[i + 1]},${PAL[i + 2]})`; };
const hash = (x, y, f) => { let h = (x * 374761393 + y * 668265263 + f * 2147483647) | 0; h = (h ^ (h >>> 13)) * 1274126177 | 0; return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };

// ───────── cảm biến: SENS px màn hình = 1 điểm cảm biến. Nhiễu thời gian mới mỗi khung, sọc cột cố định, bóng góc.
export const SENS = 6;
const _cv = {};
function layer(name, w, h) { if (!_cv[name]) { const c = new OffscreenCanvas(w, h), g = c.getContext('2d', { willReadFrequently: true }); _cv[name] = { c, g, id: g.createImageData(w, h) }; } return _cv[name]; }
const colBias = x => (hash(x, 7, 0) - .5) * .018;

// nền toàn khung (không có vật thể nóng): lạnh, bóng góc, hơi gợn
export function ambient(ctx, t, lvl = 1) {
  const w = W / SENS, h = H / SENS, L = layer('amb', w, h), d = L.id.data, fr = Math.floor(t * 30);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const dx = (x / w - .5), dy = (y / h - .5), r2 = dx * dx * 1.2 + dy * dy * .75;
    let v = (.085 - .06 * r2 * 2.2) * lvl + (hash(x, y, fr) - .5) * .02 + colBias(x) + .012 * Math.sin(y * .21 + x * .05 + fr * .02);
    const i = Math.round(clamp(v) * 255) * 3, o = (y * w + x) * 4; d[o] = PAL[i]; d[o + 1] = PAL[i + 1]; d[o + 2] = PAL[i + 2]; d[o + 3] = 255;
  }
  L.g.putImageData(L.id, 0, 0);
  ctx.save(); ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high'; ctx.drawImage(L.c, 0, 0, W, H); ctx.restore();
}

// cửa sổ đo (hộp vùng của máy): lưới 30×15 ô. cell(r, c) → {v: 0..1, on: 0..1 (độ hiện)}. cam = {z, x, y} phóng lớn trong cửa sổ.
export const WIN = { x: 180, y: 600, w: 720, h: 384, cols: 30, rows: 15, pitch: 24 };
export function gridWindow(ctx, t, cell, cam = null, o = {}) {
  const w = WIN.w / SENS, h = WIN.h / SENS, L = layer('win', w, h), d = L.id.data, fr = Math.floor(t * 30), P = WIN.pitch / SENS;
  const base = new Float32Array(w * h).fill(.11);
  for (let r = 0; r < WIN.rows; r++) for (let c = 0; c < WIN.cols; c++) {
    const k = cell(r, c); if (!k || k.on <= 0) continue;
    const v = .2 + (k.v - .2) * clamp(k.on) + (hash(c, r, 5) - .5) * .02 * k.on;
    for (let yy = 0; yy < P - 1; yy++) for (let xx = 0; xx < P - 1; xx++) base[(r * P + yy) * w + c * P + xx] = v;
  }
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    let v = base[y * w + x] + (hash(x, y, fr) - .5) * .022 + colBias(x + 3);
    const i = Math.round(clamp(v) * 255) * 3, p = (y * w + x) * 4; d[p] = PAL[i]; d[p + 1] = PAL[i + 1]; d[p + 2] = PAL[i + 2]; d[p + 3] = 255;
  }
  L.g.putImageData(L.id, 0, 0);
  ctx.save(); rr(ctx, WIN.x, WIN.y, WIN.w, WIN.h, 6); ctx.clip();
  if (cam) { ctx.translate(cam.x, cam.y); ctx.scale(cam.z, cam.z); ctx.translate(-cam.x, -cam.y); }
  ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high'; ctx.drawImage(L.c, WIN.x, WIN.y, WIN.w, WIN.h);
  ctx.restore();
}
// toạ độ ô trên màn hình (không có phóng lớn)
export const cellXY = (r, c) => [WIN.x + c * WIN.pitch + WIN.pitch / 2 - 1, WIN.y + 12 + r * WIN.pitch + WIN.pitch / 2 - 1];
export const camMap = (cam, x, y) => cam ? [cam.x + (x - cam.x) * cam.z, cam.y + (y - cam.y) * cam.z] : [x, y];
export function winBox(ctx, a = 1) { ctx.save(); ctx.globalAlpha *= a; ctx.shadowColor = C.halo; ctx.shadowBlur = 6; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 2; ctx.strokeRect(WIN.x - 1, WIN.y - 1, WIN.w + 2, WIN.h + 2); ctx.restore(); }

// vạch quét: vạch trắng mảnh + vầng ấm ở phía đã nóng (phía trên)
export function scanLine(ctx, y, a = 1) {
  if (y < WIN.y - 2 || y > WIN.y + WIN.h + 2) return;
  ctx.save(); ctx.globalAlpha *= a; rr(ctx, WIN.x, WIN.y, WIN.w, WIN.h, 6); ctx.clip();
  const g = ctx.createLinearGradient(0, y - 70, 0, y); g.addColorStop(0, 'rgba(250,120,18,0)'); g.addColorStop(1, 'rgba(250,150,40,.28)'); ctx.fillStyle = g; ctx.fillRect(WIN.x, y - 70, WIN.w, 70);
  ctx.fillStyle = '#FFFFFF'; ctx.shadowColor = '#FFE9C0'; ctx.shadowBlur = 10; ctx.fillRect(WIN.x, y - 1.5, WIN.w, 3); ctx.restore();
}
// cầu chữ thập (spot): 4 vạch, mép ngoài trắng + viền tối
export function crosshair(ctx, x, y, r, a = 1, lw = 3) {
  ctx.save(); ctx.globalAlpha *= a; ctx.shadowColor = C.halo; ctx.shadowBlur = 5; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = lw; ctx.lineCap = 'butt';
  const g = r * .45; ctx.beginPath(); for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { ctx.moveTo(x + dx * g, y + dy * g); ctx.lineTo(x + dx * r, y + dy * r); } ctx.stroke(); ctx.restore();
}
export function scaleBar(ctx, x, y, w, h = 22, a = 1) {
  ctx.save(); ctx.globalAlpha *= a; const g = ctx.createLinearGradient(x, 0, x + w, 0);
  for (const [p, c] of STOPS) g.addColorStop(p, c);
  rr(ctx, x, y, w, h, 3); ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
}
export function overlayFX(ctx, t) {
  const v = ctx.createRadialGradient(W / 2, H / 2, 760, W / 2, H / 2, 1280); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.5)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
}
export function backdrop(ctx, t, lvl) { ambient(ctx, t, lvl); }
