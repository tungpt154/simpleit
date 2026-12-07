// engine.js — SEC-09 (pictogram-motion): Canvas2D phẳng. Lưới ô 240 px, hoa văn hàng trượt, pictogram round-cap, chữ đo theo NÉT MỰC.
// Tự viết (thư viện Lemo không kèm engine.js cho style này): không chép từ demo. Mọi hàm thuần theo S.now.
export const W = 1080, H = 1920, CX = 540, CELL = 240, NCOL = 9;
export const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, t) => a + (b - a) * t, seg = (t, a, b) => clamp((t - a) / (b - a));
export const eo = x => x >= 1 ? 1 : x <= 0 ? 0 : 1 - Math.pow(2, -10 * x), eio = x => x <= 0 ? 0 : x >= 1 ? 1 : x < .5 ? Math.pow(2, 20 * x - 10) / 2 : (2 - Math.pow(2, -20 * x + 10)) / 2;
export const eback = x => { x = clamp(x); const c1 = 1.2, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
export const S = { g: null, now: 0, rec: null };
export const INK = '#14181F', CREAM = '#F3EBDD', AMBER = '#E8B23A';
const hex2 = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), toHex = a => '#' + a.map(v => Math.round(clamp(v, 0, 255)).toString(16).padStart(2, '0')).join('');
export const mix = (a, b, t) => { const A = hex2(a), B = hex2(b); return toHex(A.map((v, i) => v + (B[i] - v) * t)); };
export const rgba = (h, a) => { const [r, g, b] = hex2(h); return `rgba(${r},${g},${b},${a})`; };
export const lum = h => { const f = v => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }; const [r, g, b] = hex2(h); return .2126 * f(r) + .7152 * f(g) + .0722 * f(b); };
export const contrast = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
// năm tông mỗi hue: t0 tối nhất … t2 gốc … t4 nhạt nhất
const ramp = base => [mix(base, INK, .6), mix(base, INK, .3), base, mix(base, CREAM, .3), mix(base, CREAM, .6)];
export const PAL = {
  B: { name: 'đất nung', base: '#D9663A' }, A: { name: 'chàm', base: '#3F5BD8' }, C: { name: 'lục rêu', base: '#4F9A5F' }, N: { name: 'mực tối', base: '#1F2632' },
};
for (const k of 'BAC') { const P = PAL[k]; P.t = ramp(P.base); P.panel = mix(INK, P.base, .16); P.band = P.t[0]; P.line = P.t[3]; P.light = P.t[4]; P.accent = k === 'C' ? '#9BD7A5' : P.t[4]; }
PAL.N.t = ['#0F1319', '#171C25', '#1F2632', '#2C3544', '#3E495C']; PAL.N.panel = '#141A23'; PAL.N.band = '#0B0E13'; PAL.N.line = AMBER; PAL.N.light = '#566179'; PAL.N.accent = AMBER;
export const FONT = { sans: (w, s) => `${w} ${s}px IT, sans-serif`, mono: (w, s) => `${w} ${s}px JBM, monospace` };
export function init(canvas) { S.g = canvas.getContext('2d'); S.g.lineCap = 'round'; S.g.lineJoin = 'round'; }
export async function loadFonts() {
  const want = []; for (const w of [400, 500, 600, 700, 800, 900]) for (const s of [30, 40, 96]) want.push(`${w} ${s}px IT`);
  for (const w of [400, 500, 600, 700]) want.push(`${w} 34px JBM`);
  await Promise.all(want.map(f => document.fonts.load(f, 'Aàáảãạăằắẳẵặâầấẩẫậđèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵ≠→·0123456789')));
  await document.fonts.ready;
}
// ───────── chữ: đo và vẽ theo nét mực (actualBoundingBox), cùng letterSpacing lúc đo và lúc vẽ ─────────
export function ink(s, font, ls = 0) {
  const g = S.g; g.font = font; g.letterSpacing = ls + 'px'; const m = g.measureText(s);
  return { l: m.actualBoundingBoxLeft, r: m.actualBoundingBoxRight, a: m.actualBoundingBoxAscent, d: m.actualBoundingBoxDescent, w: m.actualBoundingBoxLeft + m.actualBoundingBoxRight };
}
const rec = b => { if (S.rec) S.rec.push(b); };
// T: một dòng chữ. o = { s, x, y(đường cơ sở), size, w, f:'sans'|'mono', col, al:'c'|'l'|'r', ls, t0, d, id, grp, ctr, u }
// al 'c': tâm nét mực = x · 'l': mép trái nét mực = x · 'r': mép phải nét mực = x.
export function T(o) {
  const f = o.f || 'sans', ls = o.ls ?? (f === 'mono' ? .3 : 0), font = f === 'mono' ? FONT.mono(o.w || 500, o.size) : FONT.sans(o.w || 700, o.size), g = S.g;
  const m = ink(o.s, font, ls), al = o.al || 'c';
  const x0 = al === 'c' ? o.x - (m.r - m.l) / 2 : al === 'l' ? o.x + m.l : al === 'o' ? o.x : o.x - m.r;   // 'o' = x là gốc chữ (giữ thụt đầu dòng của code)
  const p = o.t0 === undefined ? 1 : seg(S.now, o.t0, o.t0 + (o.d || .36)); if (p <= 0) return null;
  const e = eo(p), L = x0 - m.l, R = x0 + m.r, y0 = o.y - m.a, y1 = o.y + m.d, sc = o.scale || 1;
  g.save(); g.font = font; g.letterSpacing = ls + 'px'; g.textAlign = 'left'; g.textBaseline = 'alphabetic'; g.fillStyle = o.col || CREAM;
  if (p < 1) { g.beginPath(); g.rect(L - 6, y0 - 8, R - L + 12, y1 - y0 + 16); g.clip(); g.translate(0, (1 - e) * (y1 - y0 + 12)); }
  if (sc !== 1) { const cx = (L + R) / 2, cy = (y0 + y1) / 2; g.translate(cx, cy); g.scale(sc, sc); g.translate(-cx, -cy); }
  g.fillText(o.s, x0, o.y); g.restore();
  const b = { id: o.id || o.s.slice(0, 12), text: o.s, x0: L, x1: R, y0, y1, a: 1, done: p >= 1 && sc === 1, grp: o.grp || '', ctr: o.ctr === undefined ? (al === 'c' ? 540 : 0) : o.ctr, u: !!o.u, col: o.col || CREAM, size: o.size };
  rec(b); return b;
}
export const BOX = (id, x0, y0, x1, y1, grp = '', text = '[hình]', extra = {}) => { rec({ id, text, x0, x1, y0, y1, a: 1, done: true, grp, ctr: 0, u: false, ...extra }); };
export const GROUP = (id, x0, x1) => rec({ id, text: '[nhóm]', x0, x1, y0: 0, y1: 1, a: 1, done: true, grp: 'grp', ctr: 540, u: true });
// ───────── hình cơ bản (round-cap) ─────────
export const path = (pts, close = false) => { const g = S.g; g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); if (close) g.closePath(); };
export const disc = (x, y, r, col) => { const g = S.g; g.fillStyle = col; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); };
export const ring = (x, y, r, lw, col) => { const g = S.g; g.strokeStyle = col; g.lineWidth = lw; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.stroke(); };
export const bar = (x1, y1, x2, y2, lw, col) => { const g = S.g; g.strokeStyle = col; g.lineWidth = lw; g.lineCap = 'round'; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); };
export const rr = (x, y, w, h, r, fill, stroke, lw = 3, dash) => {
  const g = S.g; g.beginPath(); g.roundRect(x, y, w, h, r);
  if (fill) { g.fillStyle = fill; g.fill(); } if (stroke) { g.save(); g.strokeStyle = stroke; g.lineWidth = lw; if (dash) g.setLineDash(dash); g.stroke(); g.restore(); }
};
export const capsule = (cx, cy, w, h, col) => rr(cx - w / 2, cy - h / 2, w, h, h / 2, col);
export const half = (cx, cy, r, rot, col) => { const g = S.g; g.fillStyle = col; g.beginPath(); g.arc(cx, cy, r, rot * Math.PI / 2, rot * Math.PI / 2 + Math.PI); g.closePath(); g.fill(); };
export const quarter = (cx, cy, r, rot, col) => { const g = S.g; g.fillStyle = col; g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, r, rot * Math.PI / 2, rot * Math.PI / 2 + Math.PI / 2); g.closePath(); g.fill(); };
export function check(cx, cy, sz, p, col, lw = 10) {   // ✓ vẽ dần theo p
  const pts = [[cx - .5 * sz, cy + .02 * sz], [cx - .16 * sz, cy + .38 * sz], [cx + .55 * sz, cy - .4 * sz]], l1 = Math.hypot(pts[1][0] - pts[0][0], pts[1][1] - pts[0][1]), l2 = Math.hypot(pts[2][0] - pts[1][0], pts[2][1] - pts[1][1]), d = p * (l1 + l2);
  if (d <= 0) return; const g = S.g; g.strokeStyle = col; g.lineWidth = lw; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); g.moveTo(...pts[0]);
  if (d <= l1) g.lineTo(lerp(pts[0][0], pts[1][0], d / l1), lerp(pts[0][1], pts[1][1], d / l1)); else { g.lineTo(...pts[1]); const k = (d - l1) / l2; g.lineTo(lerp(pts[1][0], pts[2][0], k), lerp(pts[1][1], pts[2][1], k)); } g.stroke();
}
export function cross(cx, cy, sz, p, col, lw = 10) {
  const h = sz * .5, a = clamp(p * 2), b = clamp(p * 2 - 1); if (p <= 0) return;
  bar(cx - h, cy - h, lerp(cx - h, cx + h, a), lerp(cy - h, cy + h, a), lw, col); if (b > 0) bar(cx + h, cy - h, lerp(cx + h, cx - h, b), lerp(cy - h, cy + h, b), lw, col);
}
export function neq(cx, cy, sz, p, col, lw = 9) {   // ≠ : hai thanh + gạch chéo
  if (p <= 0) return; const h = sz * .5, k = eo(p); bar(cx - h * k, cy - h * .38, cx + h * k, cy - h * .38, lw, col); bar(cx - h * k, cy + h * .38, cx + h * k, cy + h * .38, lw, col); bar(cx - h * .3 * k, cy + h * .85 * k, cx + h * .3 * k, cy - h * .85 * k, lw, col);
}
export function arrow(x1, y1, x2, y2, lw, col, p = 1, head = 20) {
  if (p <= 0) return; const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, ex = x1 + dx * p, ey = y1 + dy * p;
  bar(x1, y1, ex, ey, lw, col); if (p > .12) { const a = .55; for (const s of [-1, 1]) bar(ex, ey, ex - head * (ux * Math.cos(a) - s * uy * Math.sin(a)), ey - head * (uy * Math.cos(a) + s * ux * Math.sin(a)), lw, col); }
}
// ───────── hoa văn lưới: các hàng cắt và trượt ngang ─────────
const rng = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const PATS = {};
export function pattern(key, seed) {
  if (PATS[key]) return PATS[key]; const R = rng(seed), rows = H / CELL, spec = [];
  for (let r = 0; r < rows; r++) { const row = []; for (let c = 0; c < NCOL; c++) { const u = R(); row.push({ k: u < .22 ? 0 : u < .36 ? 1 : u < .5 ? 2 : u < .58 ? 3 : u < .66 ? 4 : u < .72 ? 5 : u < .78 ? 6 : u < .84 ? 7 : u < .9 ? 9 : u < .94 ? 10 : 11, a: Math.floor(R() * 5), b: Math.floor(R() * 5), rot: Math.floor(R() * 4) }); } spec.push(row); }
  return PATS[key] = spec;
}
function cell(P, sp, x, y, low) {
  const g = S.g, c = x + CELL / 2, m = y + CELL / 2, R = CELL / 2, col = i => mix(P.base, P.t[i], low), bg = P.base;
  switch (sp.k) {
    case 0: disc(c, m, R, col(sp.a)); break;
    case 1: disc(c, m, R, col(sp.a)); disc(c, m, R / 2, col(sp.b)); break;
    case 2: half(c, m, R, sp.rot, col(sp.a)); break;
    case 3: quarter(sp.rot % 2 ? x + CELL : x, sp.rot > 1 ? y + CELL : y, CELL * .9, [0, 1, 2, 3][sp.rot], col(sp.a)); break;
    case 4: { const ox = sp.rot % 2 ? x + CELL : x, oy = sp.rot > 1 ? y + CELL : y; for (let i = 1; i <= 3; i++) { g.strokeStyle = col((sp.a + i) % 5); g.lineWidth = 16; g.beginPath(); g.arc(ox, oy, i * 36, sp.rot * Math.PI / 2, sp.rot * Math.PI / 2 + Math.PI / 2); g.stroke(); } break; }
    case 5: for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) disc(x + 40 + i * 80, y + 40 + j * 80, 14, col(sp.a)); break;
    case 6: for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) if ((i + j) % 2 === 0) { g.fillStyle = col(sp.a); g.fillRect(x + i * 60, y + j * 60, 60, 60); } break;
    case 7: for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) half(x + 40 + i * 80 + (j % 2 ? 40 : 0), y + 60 + j * 60, 40, 2, col((sp.a + j) % 5)); break;
    case 9: { disc(c, m, 44, col(sp.a)); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; bar(c + Math.cos(a) * 62, m + Math.sin(a) * 62, c + Math.cos(a) * 100, m + Math.sin(a) * 100, 12, col(sp.b)); } break; }
    case 10: disc(c, m, R * .8, col(sp.a)); disc(c + 38, m - 18, R * .66, bg); break;
    default: break;
  }
}
export function drawPattern(P, key, seed, rowOff, low = .5, clipY) {
  const g = S.g, spec = pattern(key, seed); g.save(); g.fillStyle = P.base; g.fillRect(0, 0, W, H);
  for (let r = 0; r < H / CELL; r++) {
    const total = NCOL * CELL, sh = ((rowOff(r) % total) + total) % total, ci = Math.floor(sh / CELL), fr = sh - ci * CELL;
    g.save(); g.beginPath(); g.rect(0, r * CELL, W, CELL); g.clip();
    for (let k = 0; k <= 5; k++) { const col = (((k - 1 - ci) % NCOL) + NCOL) % NCOL; cell(P, spec[r][col], (k - 1) * CELL + fr, r * CELL, low); }
    g.restore();
  }
  g.restore();
}
export function sunDisc(cx, cy, r, col, t) {
  const g = S.g; disc(cx, cy, r, col); g.save(); g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.clip();
  const x = cx - r - 80 + ((t * 70) % (2 * r + 160)); g.fillStyle = 'rgba(255,255,255,.16)'; g.beginPath(); g.moveTo(x, cy + r); g.lineTo(x + 46, cy + r); g.lineTo(x + 46 + r, cy - r); g.lineTo(x + r, cy - r); g.closePath(); g.fill(); g.restore();
}
// ───────── tấm đặc (chữ luôn nằm trên tấm) ─────────
export function panel(x, y, w, h, fill, o = {}) {
  const p = o.t0 === undefined ? 1 : seg(S.now, o.t0, o.t0 + (o.d || .3)); if (p <= 0) return 0; const e = eo(p), hh = h * e, yy = y + (h - hh) / 2, g = S.g;
  g.save(); rr(x, yy, w, hh, o.r ?? 22, fill, o.stroke, o.lw || 3, o.dash); g.restore();
  rec({ id: o.id || 'panel', text: '[tấm]', x0: x, x1: x + w, y0: yy, y1: yy + hh, a: 1, done: p >= 1 && !o.moving, grp: 'panel', ctr: o.ctr === undefined ? 540 : o.ctr, u: false });
  return p;
}
export function blockOrigin(L, size, w, f = 'mono') {   // gốc x chung cho khối code căn trái (thụt đầu dòng giữ nguyên): tâm nét mực của cả khối = 540
  const font = f === 'mono' ? FONT.mono(w, size) : FONT.sans(w, size), ms = L.map(l => ink(l, font, f === 'mono' ? .3 : 0)), maxL = Math.max(...ms.map(m => m.l)), maxR = Math.max(...ms.map(m => m.r));
  return { x0: CX - (maxR - maxL) / 2, w: maxR + maxL };
}
export const wrapCheck = (lines, full) => { if (lines.join(' ') !== full) throw new Error('chữ xuống dòng khác chuỗi gốc: ' + lines.join(' ') + ' | ' + full); return lines; };
