// engine.js — ALG-08 (hologram-hud): engine khung dây Canvas 2D cho khổ dọc 1080×1920.
// Thư viện Lemo trên máy này không có demo/engine/holo.js (sparse clone) → viết riêng theo bảng hàm của STYLE.md §10:
// chiếu phối cảnh + quỹ đạo, bệ chiếu, mặt phẳng quét, hộp khoá mục tiêu, cuộn số, bảng tối (plate), phụ đề HUD, glitch.
export const W = 1080, H = 1920, CX = 540;
export const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), lerp = (a, b, t) => a + (b - a) * t;
export const seg = (t, a, b) => clamp((t - a) / (b - a), 0, 1);
export const eio = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
export const eo = t => 1 - Math.pow(1 - t, 3);
export const hash = (i, j) => { let h = (i * 374761393 + j * 668265263) | 0; h = (h ^ (h >>> 13)) * 1274126177 | 0; return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
export const COL = { hue: [89, 212, 255], hot: [226, 248, 255], acc: [255, 143, 58], dim: [60, 120, 150] };
export const rgb = (c, a = 1) => `rgba(${c[0]},${c[1]},${c[2]},${clamp(a, 0, 1)})`;
export const UI = "'Chakra Petch','IBM Plex Mono',sans-serif", MONO = "'IBM Plex Mono','Chakra Petch',monospace";

// ───── ghi lại khối chữ/bảng (cho check_center / check_layout) ─────
export const REC = [];
export const resetRec = () => { REC.length = 0; };
export function ink(g, s, font, ls) {
  g.font = font; g.letterSpacing = ls + 'px'; const m = g.measureText(s);
  return { l: -m.actualBoundingBoxLeft, r: m.actualBoundingBoxRight, a: m.actualBoundingBoxAscent, d: m.actualBoundingBoxDescent, w: m.width };
}
// chữ căn giữa theo NÉT MỰC quanh ctr. o: {size, wt, fam(UI|MONO), ls, col, a, id, grp, plate, ctr(true: khai tâm=540)}
export function text(g, s, ctr, yb, o = {}) {
  const size = o.size || 30, wt = o.wt || 500, fam = o.fam || UI, ls = o.ls ?? (fam === MONO ? 1 : 0.4);
  const font = `${wt} ${size}px ${fam}`, m = ink(g, s, font, ls);
  const x = ctr - (m.l + m.r) / 2; const a = o.a ?? 1;
  g.save(); g.font = font; g.letterSpacing = ls + 'px'; g.textAlign = 'left'; g.textBaseline = 'alphabetic';
  g.fillStyle = rgb(o.col || COL.hot, a);
  if (o.glow) { g.shadowColor = rgb(o.glow, .9 * a); g.shadowBlur = o.glowBlur || 16; }
  g.fillText(s, x, yb); g.restore();
  const box = { id: o.id || s, text: s, x0: x + m.l, x1: x + m.r, y0: yb - m.a, y1: yb + m.d, a, grp: o.grp || 'txt', plate: o.plate || '', ctr: o.noCtr ? null : 540 };
  if (o.rec !== false) REC.push(box); return box;
}
// khối nhiều dòng căn trái (code mono): hợp nét mực của các dòng nằm đối xứng quanh ctr
export function codeBlock(g, lines, ctr, yb0, step, o = {}) {
  const size = o.size || 34, font = `${o.wt || 400} ${size}px ${MONO}`, ls = 1;
  let minL = 1e9, maxR = -1e9; const ms = lines.map(s => ink(g, s, font, ls));
  ms.forEach((m, i) => { if (!lines[i].trim()) return; const lead = (lines[i].length - lines[i].trimStart().length); const adv = ink(g, 'M', font, ls).w; const lo = lead * adv; minL = Math.min(minL, lo + (m.l > lo ? 0 : 0) + (m.l)); });
  // dùng nét mực thật của từng dòng (m.l đã tính phần đệm đầu dòng)
  minL = Math.min(...ms.map((m, i) => lines[i].trim() ? m.l : 1e9)); maxR = Math.max(...ms.map((m, i) => lines[i].trim() ? m.r : -1e9));
  const x0 = ctr - (minL + maxR) / 2; const out = [];
  lines.forEach((s, i) => {
    const hot = o.hot ? o.hot(i) : 0, a = (o.a ?? 1) * (o.lineA ? o.lineA(i) : 1);
    if (hot > 0) { g.save(); g.fillStyle = rgb(COL.hue, .16 * hot * a); g.fillRect(x0 + minL - 12, yb0 + i * step - size * .92, (maxR - minL) + 24, size * 1.28); g.restore(); }
    g.save(); g.font = font; g.letterSpacing = ls + 'px'; g.textAlign = 'left'; g.textBaseline = 'alphabetic';
    g.fillStyle = rgb(hot > 0 ? COL.hot : (o.col || [200, 236, 250]), a * (hot > 0 ? 1 : .88)); g.fillText(s, x0, yb0 + i * step); g.restore();
    out.push({ id: (o.id || 'code') + i, text: s, x0: x0 + ms[i].l, x1: x0 + ms[i].r, y0: yb0 + i * step - ms[i].a, y1: yb0 + i * step + ms[i].d, a, grp: 'code', plate: o.plate || '', ctr: null });
  });
  const u = out.filter(b => b.text.trim()); REC.push(...out);
  return { x0: x0 + minL, x1: x0 + maxR, minL, maxR, boxes: out, ux0: Math.min(...u.map(b => b.x0)), ux1: Math.max(...u.map(b => b.x1)) };
}
// bảng tối (plate): nền gần đen, viền 1 px, góc ngắt. Luôn đối xứng quanh x=540 (w = chiều rộng)
export function plate(g, w, y0, y1, o = {}) {
  const x0 = CX - w / 2, x1 = CX + w / 2, a = o.a ?? 1; if (a <= 0.001) return;
  g.save(); g.fillStyle = `rgba(3,10,16,${.9 * a})`; g.fillRect(x0, y0, w, y1 - y0);
  g.lineWidth = 1; g.strokeStyle = rgb(o.col || COL.hue, (o.bd ?? .55) * a); if (o.dash) g.setLineDash([8, 6]); g.strokeRect(x0 + .5, y0 + .5, w - 1, y1 - y0 - 1); g.setLineDash([]);
  const L = 14; g.strokeStyle = rgb(o.col || COL.hue, .95 * a); g.lineWidth = 2;
  for (const [cx, cy, dx, dy] of [[x0, y0, 1, 1], [x1, y0, -1, 1], [x0, y1, 1, -1], [x1, y1, -1, -1]]) { g.beginPath(); g.moveTo(cx + dx * L, cy); g.lineTo(cx, cy); g.lineTo(cx, cy + dy * L); g.stroke(); }
  g.restore();
  REC.push({ id: o.id || 'plate', text: '', x0, x1, y0, y1, a, grp: 'plate', plate: o.id || 'plate', ctr: 540 });
}
// tách chuỗi theo dòng: typed
export function typed(s, t, a, b) { if (t < a) return ''; if (t >= b) return s; const c = [...s]; return c.slice(0, Math.floor(seg(t, a, b) * c.length + 1e-6)).join(''); }

// ───── cuộn số: ký tự khoá từ phải sang trái; ký tự chưa khoá nhảy ngẫu nhiên theo khung (24 fps) ─────
export function rollStr(s, t, t0, step) {
  const n = s.length, fr = Math.floor(t * 24 + 1e-6); let locked = 0, last = -1;
  const out = [...s].map((ch, i) => {
    const k = n - 1 - i, tl = t0 + k * step; if (!/\d/.test(ch)) { locked++; return ch; }
    if (t >= tl) { locked++; last = Math.max(last, tl); return ch; }
    return String(Math.floor(hash(i + 7, fr) * 10));
  });
  const tEnd = t0 + (n - 1) * step; return { str: out.join(''), done: t >= tEnd, tEnd, started: t >= t0 - 1e-6 };
}
// vẽ chuỗi mono từng ký tự (không nhảy): căn theo nét mực của chuỗi ĐÍCH
export function monoCentered(g, shown, final, ctr, yb, o) {
  const size = o.size, font = `${o.wt || 500} ${size}px ${MONO}`, ls = 1, m = ink(g, final, font, ls), adv = ink(g, 'M', font, ls).w;
  const x0 = ctr - (m.l + m.r) / 2 - 0; g.save(); g.font = font; g.letterSpacing = ls + 'px'; g.textAlign = 'left'; g.textBaseline = 'alphabetic';
  g.fillStyle = rgb(o.col || COL.hot, o.a ?? 1); if (o.glow) { g.shadowColor = rgb(o.glow, .9); g.shadowBlur = 18; }
  [...shown].forEach((ch, i) => g.fillText(ch, x0 + i * (m.w / final.length), yb)); g.restore();
  return { x0: x0 + m.l, x1: x0 + m.r, y0: yb - m.a, y1: yb + m.d, adv, w: m.w };
}

// ───── máy quay quỹ đạo ─────
export function mkCam({ yaw = 0, pitch = .42, dist = 1500, f = 1500, baseY = 1235 }) {
  const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
  const proj = (x, y, z) => { const x1 = x * cy + z * sy, z1 = -x * sy + z * cy, y2 = y * cp - z1 * sp, z2 = y * sp + z1 * cp, k = f / (dist - z2); return [CX + x1 * k, baseY - y2 * k, z2, k]; };
  return { proj, yaw, pitch, baseY, fog: z => clamp(.4 + .6 * (z + 300) / 600, .28, 1) };
}
// đoạn thẳng cộng sáng (additive) + lớp glow rộng. segs: [[x0,y0,x1,y1,fa]]
export function wire(g, segs, o = {}) {
  const a = o.a ?? 1; if (a <= .002 || !segs.length) return;
  g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round'; if (o.dash) g.setLineDash(o.dash);
  const col = o.col || COL.hue;
  g.lineWidth = (o.w || 1.6) * 4; g.strokeStyle = rgb(col, .09 * a); g.beginPath(); for (const s of segs) { g.moveTo(s[0], s[1]); g.lineTo(s[2], s[3]); } g.stroke();
  g.lineWidth = o.w || 1.6;
  for (const s of segs) { g.strokeStyle = rgb(o.hot ? COL.hot : col, (o.hotA ?? .88) * a * (s[4] ?? 1)); g.beginPath(); g.moveTo(s[0], s[1]); g.lineTo(s[2], s[3]); g.stroke(); }
  g.restore();
}
export function boxSegs(cam, cx, y0, y1, hw, hd, gs = 1, p = 1) {
  const X = [-hw * gs, hw * gs], Z = [-hd * gs, hd * gs], Y = [y0 * gs, y1 * gs], V = [];
  const P = (i, j, k) => cam.proj(cx + X[i], Y[j], Z[k]);
  const E = [[0, 0, 0, 1, 0, 0], [0, 0, 1, 1, 0, 1], [0, 1, 0, 1, 1, 0], [0, 1, 1, 1, 1, 1], [0, 0, 0, 0, 1, 0], [1, 0, 0, 1, 1, 0], [0, 0, 1, 0, 1, 1], [1, 0, 1, 1, 1, 1], [0, 0, 0, 0, 0, 1], [1, 0, 0, 1, 0, 1], [0, 1, 0, 0, 1, 1], [1, 1, 0, 1, 1, 1]];
  const total = E.length * p;
  E.forEach((e, i) => { const q = clamp(total - i, 0, 1); if (q <= 0) return; const A = P(e[0], e[1], e[2]), B = P(e[3], e[4], e[5]); V.push([A[0], A[1], lerp(A[0], B[0], q), lerp(A[1], B[1], q), cam.fog((A[2] + B[2]) / 2)]); });
  return V;
}
export function ringSegs(cam, r, y = 0, n = 72, a0 = 0, a1 = Math.PI * 2, gs = 1, cx = 0) {
  const V = []; let prev = null;
  for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n, p = cam.proj(cx + Math.cos(a) * r * gs, y * gs, Math.sin(a) * r * gs); if (prev) V.push([prev[0], prev[1], p[0], p[1], cam.fog((prev[2] + p[2]) / 2)]); prev = p; }
  return V;
}
// bệ chiếu: vòng sáng, vòng nét đứt, vạch chia, tia; xoay chậm
export function drawPad(g, cam, t, o = {}) {
  const a = o.a ?? 1, R = o.R || 330, rot = t * .18;
  wire(g, ringSegs(cam, R), { a: .8 * a, w: 1.7 });
  wire(g, ringSegs(cam, R * .78, 0, 64, rot, rot + Math.PI * 2), { a: .5 * a, dash: [10, 8], w: 1.3 });
  wire(g, ringSegs(cam, R * .42), { a: .35 * a, w: 1.2 });
  const tk = [], rays = [];
  for (let i = 0; i < 72; i++) { const an = rot + i * Math.PI * 2 / 72, r0 = R, r1 = R * (i % 6 === 0 ? 1.1 : 1.045); const A = cam.proj(Math.cos(an) * r0, 0, Math.sin(an) * r0), B = cam.proj(Math.cos(an) * r1, 0, Math.sin(an) * r1); tk.push([A[0], A[1], B[0], B[1], cam.fog(A[2])]); }
  for (let i = 0; i < 12; i++) { const an = -rot * .6 + i * Math.PI / 6, A = cam.proj(Math.cos(an) * R * .42, 0, Math.sin(an) * R * .42), B = cam.proj(Math.cos(an) * R * .78, 0, Math.sin(an) * R * .78); rays.push([A[0], A[1], B[0], B[1], .5 * cam.fog(A[2])]); }
  wire(g, tk, { a: .55 * a, w: 1.2 }); wire(g, rays, { a: .2 * a, w: 1 });
}
// mặt phẳng chữ nhật nằm ngang (quét / giới hạn) ở độ cao y; lưới thưa
export function planeSegs(cam, y, hw, hd, gs = 1, grid = 6) {
  const c = [[-hw, -hd], [hw, -hd], [hw, hd], [-hw, hd]].map(([x, z]) => cam.proj(x * gs, y * gs, z * gs)), V = [];
  for (let i = 0; i < 4; i++) { const A = c[i], B = c[(i + 1) % 4]; V.push([A[0], A[1], B[0], B[1], 1]); }
  for (let i = 1; i < grid; i++) { const u = -hw + 2 * hw * i / grid, v = -hd + 2 * hd * i / grid;
    const a1 = cam.proj(u * gs, y * gs, -hd * gs), a2 = cam.proj(u * gs, y * gs, hd * gs), b1 = cam.proj(-hw * gs, y * gs, v * gs), b2 = cam.proj(hw * gs, y * gs, v * gs);
    V.push([a1[0], a1[1], a2[0], a2[1], .5], [b1[0], b1[1], b2[0], b2[1], .5]); }
  return { segs: V, poly: c };
}
export function fillPoly(g, poly, col, a) { g.save(); g.fillStyle = rgb(col, a); g.beginPath(); poly.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); g.fill(); g.restore(); }

// hộp khoá mục tiêu: to, xoay 45°, mờ → vào khít trong 0,2 s (cubic ease-out), chớp trắng 3 khung ở downbeat
export function lockBox(g, rect, t, t0, t1, o = {}) {
  if (t < t0 || t > t1) return;
  const d = .2, k = eo(clamp((t - t0) / d, 0, 1)), flash = t - t0 < 3 / 24 ? 1 : 0, fade = 1 - seg(t, t1 - .25, t1);
  const [x0, y0, x1, y1] = rect, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, w = (x1 - x0), h = (y1 - y0), s = lerp(1.9, 1, k), rot = (1 - k) * Math.PI / 4;
  g.save(); g.translate(cx, cy); g.rotate(rot); g.globalAlpha = (.25 + .75 * k) * fade;
  const hw = w / 2 * s, hh = h / 2 * s, L = Math.min(26, w / 4, h / 3);
  g.strokeStyle = rgb(flash ? [255, 255, 255] : (o.col || COL.hue), 1); g.lineWidth = 2.4; g.shadowColor = rgb(o.col || COL.hue, .9); g.shadowBlur = 10;
  for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { g.beginPath(); g.moveTo(sx * hw, sy * (hh - L)); g.lineTo(sx * hw, sy * hh); g.lineTo(sx * (hw - L), sy * hh); g.stroke(); }
  if (flash) { g.fillStyle = 'rgba(255,255,255,.12)'; g.fillRect(-hw, -hh, 2 * hw, 2 * hh); }
  g.restore();
}
// glitch ≤ 3 khung: cắt dải ngang dịch sang hai bên (dùng chính canvas)
export function glitch(g, t, t0) {
  const f = Math.floor((t - t0) * 24 + 1e-6); if (f < 0 || f > 2) return;
  const cv = g.canvas; const tmp = glitch.tmp || (glitch.tmp = document.createElement('canvas')); tmp.width = W; tmp.height = H; tmp.getContext('2d').drawImage(cv, 0, 0);
  g.save(); g.fillStyle = '#02060a'; for (let i = 0; i < 9; i++) { const y = Math.floor(hash(i, 91 + f) * 1500) + 200, h = 18 + Math.floor(hash(i, 17 + f) * 70), dx = (hash(i, 5 + f) - .5) * 90; g.fillRect(0, y, W, h); g.drawImage(tmp, 0, y, W, h, dx, y, W, h); }
  g.restore();
}
// phụ đề HUD: bảng tối + góc ngắt + "vạch giọng" nhảy theo lời; nội dung căn giữa x=540
export function subtitle(g, cue, t, now) {
  const lines = cue.text.replace(/ /g, ' ').split('\n'), y1 = 1436, lh = 48, h = lines.length * lh + 30, y0 = y1 - h, w = 720;
  const a = clamp((t - cue.t0 + .25) / .12, 0, 1) * (1 - seg(t, cue.t1 - .1, cue.t1));
  if (a <= 0) return; plate(g, w, y0, y1, { a, id: 'sub_plate', bd: .45 });
  lines.forEach((s, i) => text(g, s, CX, y0 + 15 + 36 + i * lh, { size: 40, wt: 500, col: [236, 248, 255], a, id: 'sub' + i, grp: 'sub', plate: 'sub_plate' }));
  const fr = Math.floor(t * 24), live = now ? 1 : .35;
  for (const side of [-1, 1]) for (let i = 0; i < 4; i++) { const hh = (6 + 18 * hash(i + (side > 0 ? 9 : 0), fr)) * live, x = CX + side * (w / 2 - 20 - i * 9) - 2;
    g.fillStyle = rgb(COL.hue, .75 * a); g.fillRect(x, (y0 + y1) / 2 - hh / 2, 3, hh); }
}
export function bgGrid(g, t, ty) {
  g.save(); const gr = g.createRadialGradient(CX, 1000, 100, CX, 1000, 1100); gr.addColorStop(0, '#08202c'); gr.addColorStop(.55, '#041018'); gr.addColorStop(1, '#010509'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  g.fillStyle = rgb(COL.hue, .13); const off = (ty * .06) % 60;
  for (let y = -60; y < H + 60; y += 60) for (let x = 0; x <= W; x += 60) g.fillRect(x - 1, y + off - 1, 2, 2);
  g.restore();
}
export function vignette(g) { g.save(); const gr = g.createRadialGradient(CX, 960, 520, CX, 960, 1250); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,.72)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.restore(); }
// khung góc + thước chạy (parallax nhanh hơn lưới): chỉ vạch, không chữ
export function chrome(g, t, ty, a = 1) {
  g.save(); g.strokeStyle = rgb(COL.hue, .7 * a); g.lineWidth = 2; const m = 56, L = 70;
  for (const [x, y, dx, dy] of [[m, m + 120, 1, 1], [W - m, m + 120, -1, 1], [m, H - m - 70, 1, -1], [W - m, H - m - 70, -1, -1]]) { g.beginPath(); g.moveTo(x + dx * L, y); g.lineTo(x, y); g.lineTo(x, y + dy * L); g.stroke(); }
  g.strokeStyle = rgb(COL.hue, .28 * a); g.lineWidth = 1; const off = (ty * .5) % 40;
  for (const x of [26, W - 26]) { g.beginPath(); g.moveTo(x, 330); g.lineTo(x, 1560); g.stroke(); for (let y = 330 - off; y < 1560; y += 40) { if (y < 330) continue; const big = Math.round((y + off) / 40) % 5 === 0; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (x < 100 ? 1 : -1) * (big ? 16 : 8), y); g.stroke(); } }
  g.restore();
}
