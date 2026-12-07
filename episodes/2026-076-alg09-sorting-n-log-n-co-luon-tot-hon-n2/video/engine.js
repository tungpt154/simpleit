// engine.js — ALG-09 (swiss-motion): primitive dùng chung, khổ 1080×1920.
// Thư viện Lemo trên máy này không có demo/engine của style (sparse clone) → viết riêng theo STYLE.md §10:
// đường cong ease cubic-bezier(.7,0,.2,1), hiện chữ bằng clip-rise, đường kẻ vẽ tuyến tính, dao cắt, khối chữ flush-left có hợp nét mực căn x=540.
export const W = 1080, H = 1920, CX = 540, GX0 = 180, GX1 = 900, GW = 720;
export const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), lerp = (a, b, t) => a + (b - a) * t;
export const seg = (t, a, b) => clamp((t - a) / (b - a), 0, 1);
function bez(x1, y1, x2, y2) {
  return t => { if (t <= 0) return 0; if (t >= 1) return 1; let lo = 0, hi = 1, s = t;
    for (let i = 0; i < 28; i++) { const x = 3 * (1 - s) * (1 - s) * s * x1 + 3 * (1 - s) * s * s * x2 + s * s * s; if (x < t) lo = s; else hi = s; s = (lo + hi) / 2; }
    return 3 * (1 - s) * (1 - s) * s * y1 + 3 * (1 - s) * s * s * y2 + s * s * s; };
}
export const ease = bez(.7, 0, .2, 1);                 // đường cong chính xác duy nhất của phim (ngoài tuyến tính)
export const snap = (t, a, d) => ease(seg(t, a, a + d));  // hạ cánh đúng tại a + d
export const lin = (t, a, d) => seg(t, a, a + d);
export const hash = (i, j = 0) => { let h = (i * 374761393 + j * 668265263) | 0; h = (h ^ (h >>> 13)) * 1274126177 | 0; return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
export const P = { page: '#F2F0EA', paper: '#FFFFFF', ink: '#141414', g1: '#E4E1D8', g2: '#CBC7BB', g3: '#8D897E', sig: '#FF5A00' };
export const UI = "'Archivo',sans-serif", MONO = "'IBM Plex Mono',monospace";
export const dots = n => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');

// ───── ghi lại khối chữ/khung (cho check_center / check_layout) ─────
export const REC = [];
export const resetRec = () => { REC.length = 0; };
const lsFor = (size, ls) => ls ?? (size >= 90 ? -0.02 * size : size >= 50 ? -0.01 * size : 0);
export function ink(g, s, font, ls) {
  g.font = font; g.letterSpacing = ls + 'px'; const m = g.measureText(s);
  return { l: -m.actualBoundingBoxLeft, r: m.actualBoundingBoxRight, a: m.actualBoundingBoxAscent, d: m.actualBoundingBoxDescent, w: m.width };
}
// chữ trái, nét mực bắt đầu đúng tại x (căn quang học) — hoặc origin:true: x là gốc. o: {size, wt, fam, ls, col, a, rev, id, blk, grp, ctr}
export function text(g, s, x, yb, o = {}) {
  const size = o.size || 30, wt = o.wt || 500, fam = o.fam || UI, ls = lsFor(size, o.ls);
  const font = `${wt} ${size}px ${fam}`, m = ink(g, s, font, ls), r = o.rev ?? 1;
  if (r <= 0) return null;
  const x0 = o.origin ? x : x - m.l, a = o.a ?? 1, h = m.a + m.d + 10;
  g.save(); g.font = font; g.letterSpacing = ls + 'px'; g.textAlign = 'left'; g.textBaseline = 'alphabetic';
  if (r < 1) { g.beginPath(); g.rect(x0 + m.l - 10, yb - m.a - 5, m.r - m.l + 20, h); g.clip(); g.translate(0, (1 - ease(r)) * h); }
  g.globalAlpha = a; g.fillStyle = o.col || P.ink; g.fillText(s, x0, yb); g.restore();
  const box = { id: o.id || s, text: s, x0: x0 + m.l, x1: x0 + m.r, y0: yb - m.a, y1: yb + m.d, a: r >= 1 ? a : .4, grp: o.grp || 'txt', blk: o.blk || '', ctr: o.ctr ? 540 : null };
  if (o.rec !== false) REC.push(box); return box;
}
export const measure = (g, s, size, wt, fam = UI, ls) => ink(g, s, `${wt} ${size}px ${fam}`, lsFor(size, ls));
// khối nhiều dòng flush-left, cỡ chữ co cho dòng dài nhất = maxW (kiểu Swiss: chữ lấp đầy lưới), hợp nét mực căn đúng x=540
export function blockFit(g, lines, yb0, o = {}) {
  const wt = o.wt || 800, maxW = o.maxW || GW, w100 = Math.max(...lines.map(s => measure(g, s, 100, wt, UI, o.ls).r - measure(g, s, 100, wt, UI, o.ls).l));
  let size = Math.min(o.maxSize || 200, Math.floor(100 * maxW / w100 * 10) / 10);
  const wid = z => { const q = lines.map(s => measure(g, s, z, wt, UI, o.ls)); return Math.max(...q.map(m => m.r)) - Math.min(...q.map(m => m.l)); };
  while (wid(size) > maxW - .5) size = Math.round((size - .1) * 10) / 10;
  const ms = lines.map(s => measure(g, s, size, wt, UI, o.ls)); const minL = Math.min(...ms.map(m => m.l)), maxR = Math.max(...ms.map(m => m.r));
  const x0 = CX - (minL + maxR) / 2, step = o.step || Math.round(size * 1.16), out = [];
  lines.forEach((s, i) => { const r = o.rev ? o.rev(i) : 1; const b = text(g, s, x0, yb0 + i * step, { ...o, origin: true, size, wt, rev: r, id: (o.id || 'blk') + i, blk: o.id || 'blk', ctr: false }); out.push(b); });
  const all = out.every(b => b && b.a >= .99);
  if (all) REC.push({ id: 'blk:' + (o.id || 'blk'), text: lines.join(' / '), x0: x0 + minL, x1: x0 + maxR, y0: Math.min(...out.map(b => b.y0)), y1: Math.max(...out.map(b => b.y1)), a: 1, grp: 'frame', blk: '', ctr: 540 });
  return { size, step, x0, ink0: x0 + minL, ink1: x0 + maxR, yEnd: yb0 + (lines.length - 1) * step, lines: out };
}
// khối chữ nhỏ ngắt dòng theo bề rộng, flush-left tại x
export function wrap(g, s, maxW, size, wt, fam = UI) {
  const words = s.split(' '), lines = []; let cur = '';
  for (const w of words) { const t = cur ? cur + ' ' + w : w; if (cur && measure(g, t, size, wt, fam).w > maxW) { lines.push(cur); cur = w; } else cur = t; }
  if (cur) lines.push(cur); return lines;
}
export function note(g, s, x, yb0, o = {}) {
  const size = o.size || 30, step = o.step || Math.round(size * 1.32), lines = o.lines || wrap(g, s, o.maxW || GW, size, o.wt || 500);
  const out = lines.map((l, i) => text(g, l, x, yb0 + i * step, { ...o, size, id: (o.id || 'note') + i, blk: o.id || 'note', rev: o.rev ? o.rev(i) : (o.r ?? 1) }));
  return { lines, step, yEnd: yb0 + (lines.length - 1) * step, boxes: out };
}
// ───── hình phẳng ─────
export const rect = (g, x, y, w, h, col, a = 1) => { if (w <= 0 || h <= 0 || a <= 0) return; g.save(); g.globalAlpha = a; g.fillStyle = col; g.fillRect(x, y, w, h); g.restore(); };
// đường kẻ 720 vẽ tuyến tính (ruling pen) từ x=180; ghi khung khi đủ dài
export function rule(g, y, p, o = {}) {
  const th = o.th || 1, w = GW * clamp(p, 0, 1); if (w <= 0) return;
  rect(g, GX0, y - th / 2, w, th, o.col || P.ink, o.a ?? 1);
  if (p >= 1) REC.push({ id: o.id || 'rule' + y, text: '', x0: GX0, x1: GX1, y0: y - th / 2, y1: y + th / 2, a: 1, grp: 'frame', blk: '', ctr: 540 });
}
// khung chữ nhật (thanh/khối) ghi lại để kiểm tra chồng (grp 'bar'); cx = ghi tâm 540
export function bar(g, x, y, w, h, col, o = {}) {
  if (w <= 0.5) return; rect(g, x, y, w, h, col, o.a ?? 1);
  if (o.rec !== false) REC.push({ id: o.id || 'bar', text: '', x0: x, x1: x + w, y0: y, y1: y + h, a: o.a ?? 1, grp: 'bar', blk: o.blk || '', ctr: o.ctr ? 540 : null });
}
export function hatch(g, x, y, w, h, col = P.ink, a = 1) {
  if (w <= 1) return; g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.globalAlpha = a; g.strokeStyle = col; g.lineWidth = 3;
  for (let k = -h; k < w + h; k += 11) { g.beginPath(); g.moveTo(x + k, y + h); g.lineTo(x + k + h, y); g.stroke(); }
  g.restore();
}
export function vline(g, x, y0, y1, th, col, a = 1) { rect(g, x - th / 2, y0, th, y1 - y0, col, a); }
// khối code (mono), flush-left, hợp nét mực căn 540; hot(i) → 0..1 tô nền tín hiệu
export function codeBlock(g, lines, yb0, step, o = {}) {
  const size = o.size || 30, font = `${o.wt || 400} ${size}px ${MONO}`, ls = 0.6;
  const ms = lines.map(s => ink(g, s, font, ls)), idx = lines.map((s, i) => s.trim() ? i : -1).filter(i => i >= 0);
  const minL = Math.min(...idx.map(i => ms[i].l)), maxR = Math.max(...idx.map(i => ms[i].r)), x0 = CX - (minL + maxR) / 2, out = [];
  const px0 = x0 + minL - 14, pw = (maxR - minL) + 28;
  lines.forEach((s, i) => { const hot = o.hot ? o.hot(i) : 0; if (hot > 0) rect(g, px0, yb0 + i * step - size * .98, pw * hot, size * 1.38, P.sig); });
  lines.forEach((s, i) => { if (!s.trim()) return;
    g.save(); g.font = font; g.letterSpacing = ls + 'px'; g.textAlign = 'left'; g.textBaseline = 'alphabetic'; g.globalAlpha = o.a ?? 1; g.fillStyle = P.ink; g.fillText(s, x0, yb0 + i * step); g.restore();
    out.push({ id: (o.id || 'code') + i, text: s, x0: x0 + ms[i].l, x1: x0 + ms[i].r, y0: yb0 + i * step - ms[i].a, y1: yb0 + i * step + ms[i].d, a: o.a ?? 1, grp: 'code', blk: o.id || 'code', ctr: null }); });
  REC.push(...out, { id: 'blk:' + (o.id || 'code'), text: '', x0: x0 + minL, x1: x0 + maxR, y0: Math.min(...out.map(b => b.y0)), y1: Math.max(...out.map(b => b.y1)), a: 1, grp: 'frame', blk: '', ctr: 540 });
  return { x0, minL, maxR, ink0: x0 + minL, ink1: x0 + maxR, px0, pw, step, yb0, size };
}
// phụ đề = nhãn bảo tàng: tờ giấy trắng 720 rộng, vạch mực 2 px phía trên, chữ flush-left, hợp nét mực căn 540
export function subtitle(g, cue, t) {
  const lines = cue.text.replace(/ /g, ' ').split('\n'), size = 40, step = 52, y1 = 1440, h = lines.length * step + 36, y0 = y1 - h;
  const a = clamp((t - cue.t0) / .1, 0, 1) * (1 - seg(t, cue.t1 - .08, cue.t1)); if (a <= 0) return;
  const ms = lines.map(s => measure(g, s, size, 600)), minL = Math.min(...ms.map(m => m.l)), maxR = Math.max(...ms.map(m => m.r)), iw = maxR - minL;
  const pw = Math.min(GW, Math.round(iw + 64)), px0 = CX - pw / 2, x0 = CX - (minL + maxR) / 2, out = [];
  g.save(); g.globalAlpha = a; g.fillStyle = P.paper; g.fillRect(px0, y0, pw, h); g.fillStyle = P.ink; g.fillRect(px0, y0, pw, 2); g.restore();
  lines.forEach((s, i) => out.push(text(g, s, x0, y0 + 18 + 38 + i * step, { size, wt: 600, a, origin: true, id: 'sub' + i, blk: 'sub', grp: 'sub', rev: 1 })));
  REC.push({ id: 'blk:sub', text: lines.join(' / '), x0: x0 + minL, x1: x0 + maxR, y0: Math.min(...out.map(b => b.y0)), y1: Math.max(...out.map(b => b.y1)), a, grp: 'frame', blk: '', ctr: 540 },
           { id: 'sub_plate', text: '', x0: px0, x1: px0 + pw, y0, y1, a, grp: 'frame', blk: '', ctr: 540 });
}
