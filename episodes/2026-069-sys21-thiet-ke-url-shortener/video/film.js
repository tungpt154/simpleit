// film.js — SYS-21 "Thiết kế URL Shortener trong 90 giây" · Dark Tech Keynote, 1080×1920, 24 fps.
// Mọi mốc thời gian lấy từ timeline.json (tools/prepare.py: mốc từ lời đọc thật). render(t) là hàm thuần của t.
// Mọi chữ lấy từ text.vi.json; số/mã lấy từ onscreen.json (research/code/onscreen_sys21.py, có assert).
// Bố cục: trục x=540 (đo bằng NÉT MỰC), cụm chính trong x=180–900, nội dung y≈280–1260, toast phụ đề y≈1296–1440.
import * as E from './engine.js';
const { W, H, PAL, clamp, lerp, seg, ss, eo, ei, eio, back, hash } = E;
E.setAccent('#A371F7');   // màu nhấn series SYS; STYLE.md: một màu nhấn, dành cho phần tử chính của khung

let T, K, CUES, TX, ON;
export function setTimeline(tl) { T = tl; K = tl.K; CUES = tl.cues; }
export function setTexts(tx, on) { TX = tx; ON = on; }
export const dur = () => T.dur;
export const REC = { on: false, list: [] };   // bộ ghi hộp bao cho tools/check-layout.mjs (chỉ bật khi kiểm)

const CX = 540, X0 = 180, CW = 720;
const font = E.font;
const RED = PAL.red;

// ───────── ghi hộp bao (kiểm bố cục) ─────────
function box(g, kind, x0, y0, x1, y1, o = {}) {
  if (!REC.on) return;
  const al = g.globalAlpha * (o.alpha ?? 1); if (al < .12) return;
  const m = g.getTransform(), P = [[x0, y0], [x1, y0], [x0, y1], [x1, y1]].map(([x, y]) => [m.a * x + m.c * y + m.e, m.b * x + m.d * y + m.f]);
  REC.list.push({ kind, grp: o.grp || '', name: o.name || '', want: o.cx == null ? null : m.a * o.cx + m.e, x0: Math.min(...P.map(p => p[0])), x1: Math.max(...P.map(p => p[0])), y0: Math.min(...P.map(p => p[1])), y1: Math.max(...P.map(p => p[1])), a: al });
}
// ───────── chữ: căn theo tâm NÉT MỰC (actualBoundingBox), đo cùng letterSpacing lúc vẽ ─────────
const lsOf = (fam, ls) => (fam === 'mono' ? (ls || .5) : (ls || 0)) + 'px';   // mono: letterSpacing ≠ 0 để tắt ligature (== phải hiện 2 ký tự)
function ink(g, s, px, wt = 500, fam = 'ui', ls = 0) {
  g.save(); g.font = font(px, wt, fam); g.letterSpacing = lsOf(fam, ls);
  const m = g.measureText(s); g.restore();
  return { l: m.actualBoundingBoxLeft, r: m.actualBoundingBoxRight, a: m.actualBoundingBoxAscent, d: m.actualBoundingBoxDescent, w: m.actualBoundingBoxLeft + m.actualBoundingBoxRight, adv: m.width };
}
/** Vẽ chữ. align 'ink' (mặc định): tâm nét mực tại cx; 'left': mép trái nét mực tại cx; 'right': mép phải. Trả {x0,x1,w}. */
function txt(g, s, cx, y, o = {}) {
  const { px = 40, wt = 500, fam = 'ui', color = PAL.text, align = 'ink', alpha = 1, ls = 0, grp = '', name = '' } = o;
  if (!s || alpha <= 0) return null;
  const k = ink(g, s, px, wt, fam, ls);
  const x = align === 'ink' ? cx - (k.r - k.l) / 2 : align === 'left' ? cx + k.l : cx - k.r;
  g.save(); g.globalAlpha *= alpha; g.font = font(px, wt, fam); g.letterSpacing = lsOf(fam, ls); g.fillStyle = color; g.textAlign = 'left'; g.textBaseline = 'alphabetic';
  g.fillText(s, x, y);
  box(g, 'text', x - k.l, y - k.a, x + k.r, y + k.d, { grp, name: name || s, cx: align === 'ink' ? cx : null });
  g.restore(); return { x0: x - k.l, x1: x + k.r, w: k.w };
}
/** Chữ nhiều màu trên một dòng, căn tâm nét mực của cả dòng. parts = [[chuỗi, màu], …] (mono: bước ký tự đều nên cộng dồn chính xác). */
function txtc(g, parts, cx, y, o = {}) {
  const { px = 40, wt = 500, fam = 'ui', alpha = 1, ls = 0, grp = '' } = o, full = parts.map(p => p[0]).join('');
  const k = ink(g, full, px, wt, fam, ls), x0 = cx - (k.r - k.l) / 2;
  g.save(); g.globalAlpha *= alpha; g.font = font(px, wt, fam); g.letterSpacing = lsOf(fam, ls); g.textAlign = 'left'; g.textBaseline = 'alphabetic';
  let pre = '';
  for (const [s, c] of parts) { g.fillStyle = c; g.fillText(s, x0 + g.measureText(pre).width, y); pre += s; }
  box(g, 'text', x0 - k.l, y - k.a, x0 + k.r, y + k.d, { grp, name: full, cx });
  g.restore(); return { x0: x0 - k.l, x1: x0 + k.r, w: k.w };
}
const split2 = (s, m) => { const i = s.indexOf(m); return [s.slice(0, i).trimEnd(), s.slice(i).trimStart()]; };   // ngắt dòng tiêu đề trước dấu hiệu m (không đổi chữ)

// ───────── thành phần UI ─────────
const A = (t, t0, d = .26) => eo(seg(t, t0, t0 + d));                          // vào: rise + fade
function rise(g, t, t0, fn, o = {}) {
  const a = A(t, t0, o.d ?? .26) * (o.alpha ?? 1); if (a <= .001) return;
  g.save(); g.globalAlpha *= a; g.translate(0, (1 - a) * (o.dy ?? 14)); fn(a); g.restore();
}
function card(g, cx, cy, w, h, o = {}) {
  const { alpha = 1, r = 22, fill = PAL.surf, edge = null, edgeA = 1, glow = 0, grp = '', shadow = 1, name = '' } = o;
  if (alpha <= 0) return;
  g.save(); g.globalAlpha *= alpha;
  if (glow > 0) E.glow(g, cx, cy, Math.max(w, h) * .75, edge || PAL.accent, .16 * glow);
  E.panel(g, cx - w / 2, cy - h / 2, w, h, { r, fill, shadow, stroke: edge ? E.rgba(edge, .65 * edgeA) : PAL.line, cheap: shadow < 1 });
  box(g, 'card', cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2, { grp, name: name || 'card', cx });
  g.restore();
}
function arrow(g, x0, y0, x1, y1, o = {}) {
  const { color = PAL.dim, alpha = 1, lw = 4, hd = 13, prog = 1, grp = '' } = o;
  if (alpha <= 0 || prog <= 0) return;
  const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, e = L * prog;
  g.save(); g.globalAlpha *= alpha; g.strokeStyle = color; g.fillStyle = color; g.lineWidth = lw; g.lineCap = 'round'; g.lineJoin = 'round';
  const bx = x0 + ux * Math.max(0, e - (prog >= 1 ? hd : 0)), by = y0 + uy * Math.max(0, e - (prog >= 1 ? hd : 0));
  g.beginPath(); g.moveTo(x0, y0); g.lineTo(bx, by); g.stroke();
  if (prog >= 1) { g.beginPath(); g.moveTo(x1, y1); g.lineTo(x1 - ux * hd * 1.15 - uy * hd * .62, y1 - uy * hd * 1.15 + ux * hd * .62); g.lineTo(x1 - ux * hd * 1.15 + uy * hd * .62, y1 - uy * hd * 1.15 - ux * hd * .62); g.closePath(); g.fill(); }
  box(g, 'icon', Math.min(x0, x1) - (uy ? hd * .7 : 0), Math.min(y0, y1) - (ux ? hd * .7 : 0), Math.max(x0, x1) + (uy ? hd * .7 : 0), Math.max(y0, y1) + (ux ? hd * .7 : 0), { grp, name: 'arrow' });
  g.restore();
}
function checkIcon(g, cx, cy, s, color, alpha = 1, grp = '') {
  g.save(); g.globalAlpha *= alpha; g.strokeStyle = color; g.lineWidth = 5; g.lineCap = 'round'; g.lineJoin = 'round';
  g.beginPath(); g.moveTo(cx - s * .38, cy + s * .02); g.lineTo(cx - s * .1, cy + s * .3); g.lineTo(cx + s * .4, cy - s * .3); g.stroke();
  box(g, 'icon', cx - s / 2, cy - s / 2, cx + s / 2, cy + s / 2, { grp, name: 'check' }); g.restore();
}
function crossIcon(g, cx, cy, s, color, alpha = 1, grp = '') {
  g.save(); g.globalAlpha *= alpha; g.strokeStyle = color; g.lineWidth = 5; g.lineCap = 'round';
  g.beginPath(); g.moveTo(cx - s * .3, cy - s * .3); g.lineTo(cx + s * .3, cy + s * .3); g.moveTo(cx + s * .3, cy - s * .3); g.lineTo(cx - s * .3, cy + s * .3); g.stroke();
  box(g, 'icon', cx - s / 2, cy - s / 2, cx + s / 2, cy + s / 2, { grp, name: 'cross' }); g.restore();
}
/** Dòng ✓/✗ + chữ, cả dòng căn tâm nét mực tại 540. Trả {x0,x1}. */
function row(g, y, ok, s, t, t0, o = {}) {
  const px = o.px ?? 44, k = ink(g, s, px, 600), IC = 40, VI = ok ? 36 : 29, GAP = 20, total = VI + GAP + k.w, L = CX - total / 2;   // VI = bề rộng NÉT MỰC của ký hiệu (không phải hộp 40)
  let res = { x0: L, x1: L + total };
  rise(g, t, t0, () => {
    (ok ? checkIcon : crossIcon)(g, L + VI / 2 - (ok ? .4 : 0), y - px * .34, IC, ok ? PAL.text : (o.color ?? RED), 1, o.grp || '');
    txt(g, s, L + VI + GAP, y, { px, wt: 600, align: 'left', color: PAL.text, alpha: o.alpha ?? 1, grp: o.grp || '' });
  }, { alpha: o.alpha ?? 1 });
  return res;
}
/** Con dấu "Ý MÌNH" — lệch chủ ý khỏi trục (cạnh dòng/thẻ), mép phải ≤ 900. left = mép trái. */
function stamp(g, left, cy, t, t0, o = {}) {
  const a = A(t, t0, .22) * (o.alpha ?? 1); if (a <= 0) return;
  const px = 30, k = ink(g, TX.b_opinion, px, 700, 'mono', .5), w = k.w + 22, h = 48, cx = left + w / 2, sc = 1 + (1 - a) * .25;
  g.save(); g.globalAlpha *= a; g.translate(cx, cy); g.rotate(-.03); g.scale(sc, sc);
  g.strokeStyle = 'rgba(232,234,240,.75)'; g.lineWidth = 2.5; E.rr(g, -w / 2, -h / 2, w, h, 9); g.stroke();
  box(g, 'stamp', -w / 2, -h / 2, w / 2, h / 2, { grp: 'stamp' });
  txt(g, TX.b_opinion, 0, px * .36, { px, wt: 700, fam: 'mono', ls: .5, color: PAL.text, grp: 'stamp' });
  g.restore();
  return { x0: left, x1: left + w };
}
const ALPHA = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
const glyphAt = (i, t) => ALPHA[Math.floor(hash(Math.floor(t * 24) * 13.7 + i * 91.3) * 62)];
/** Ô ký tự (một ký tự mono trong ô vuông). lit 0..1: màu nhấn. */
function cell(g, cx, cy, sz, ch, o = {}) {
  const { lit = 0, alpha = 1, px = 40, dim = 1, grp = '', sc = 1, cheap = false } = o;
  if (alpha <= 0) return;
  g.save(); g.globalAlpha *= alpha; g.translate(cx, cy); g.scale(sc, sc);
  const h = sz / 2;
  if (lit > 0 && !cheap) E.glow(g, 0, 0, sz * 1.15, PAL.accent, .2 * lit);
  g.fillStyle = lit > 0 ? E.mix(PAL.surf2, '#2B2152', lit) : PAL.surf2; E.rr(g, -h, -h, sz, sz, 12); g.fill();
  g.lineWidth = 1.5; g.strokeStyle = lit > 0 ? E.rgba(PAL.accent, .3 + .55 * lit) : PAL.line; E.rr(g, -h + .75, -h + .75, sz - 1.5, sz - 1.5, 12); g.stroke();
  box(g, 'card', -h, -h, h, h, { grp: grp || 'cells', name: 'cell' });
  txt(g, ch, 0, px * .36, { px, wt: 600, fam: 'mono', color: lit > 0 ? E.mix(PAL.text, PAL.accent, lit * .7) : E.mix(PAL.dim, PAL.text, dim), grp: grp || 'cells', name: ch });
  g.restore();
}
/** Hàng ô mã căn giữa tại cx. locks[i] = giây khoá ký tự i (trước đó: nhiễu glyph); lit(i) → 0..1. */
function code(g, cx, cy, str, t, o = {}) {
  const { sz = 64, gap = 10, locks = null, lit = () => 0, alpha = 1, start = -1e9, px = 40, sc = 1, dim = 1 } = o, n = str.length, tot = n * sz + (n - 1) * gap;
  for (let i = 0; i < n; i++) {
    const x = cx - tot / 2 + sz / 2 + i * (sz + gap), lk = locks ? locks[i] : -1e9;
    if (t < start) continue;
    const ch = t >= lk ? str[i] : glyphAt(i, t), d = t - lk, bounce = locks && d >= 0 && d < .3 ? -sz * .1 * Math.exp(-d * 14) * Math.cos(d * 40) : 0;
    const l = typeof lit === 'function' ? lit(i) : lit;
    cell(g, x, cy + bounce, sz, ch, { lit: l, alpha: alpha * (locks && t < lk ? .8 : 1), px, sc, dim: t < lk ? .7 : dim, grp: o.grp });
  }
  return tot;
}
const codeLocks = (t0, step = .075, n = 7) => Array.from({ length: n }, (_, i) => t0 + i * step);
/** Khối có nhãn (thẻ + chữ) */
function block(g, cx, cy, w, h, s, o = {}) {
  const { px = 44, alpha = 1, edge = null, edgeA = 1, glow = 0, color = PAL.text, wt = 600, grp = '', fam = 'ui', r = 20, fill = PAL.surf2, sc = 1 } = o;
  if (alpha <= 0) return;
  g.save(); g.globalAlpha *= alpha; g.translate(cx, cy); g.scale(sc, sc); g.translate(-cx, -cy);
  card(g, cx, cy, w, h, { edge, edgeA, glow, r, fill, grp, shadow: o.shadow ?? .6, name: 'block ' + s });
  txt(g, s, cx, cy + px * .34, { px, wt, fam, color, grp });
  g.restore();
}
/** Điểm sáng chạy dọc đoạn (ánh sáng quét, không phải màu nhấn) */
function packet(g, x0, y0, x1, y1, p, o = {}) {
  if (p <= 0 || p >= 1) return;
  const x = lerp(x0, x1, p), y = lerp(y0, y1, p), a = Math.sin(Math.PI * p) ** .6 * (o.alpha ?? 1);
  E.glow(g, x, y, 46, o.color || '#FFFFFF', .5 * a);
  g.save(); g.globalAlpha *= a; g.fillStyle = o.color || '#fff'; E.rr(g, x - 8, y - 8, 16, 16, 5); g.fill(); g.restore();
}
function lockIcon(g, cx, cy, s, open, o = {}) {   // ổ khoá vẽ bằng nét; open 0..1 (quai nhấc lên)
  const { alpha = 1, color = PAL.text } = o, bw = s * .72, bh = s * .52, by = cy + s * .08;
  g.save(); g.globalAlpha *= alpha; g.strokeStyle = color; g.fillStyle = E.rgba(color, .1); g.lineWidth = 6; g.lineCap = 'round';
  const lift = open * s * .2, sw = bw * .62;
  g.beginPath(); g.moveTo(cx - sw / 2, by); g.lineTo(cx - sw / 2, by - s * .2 - lift); g.arc(cx, by - s * .2 - lift, sw / 2, Math.PI, 0); g.lineTo(cx + sw / 2, by - s * .2 - lift + (open > .5 ? 0 : 0)); g.lineTo(cx + sw / 2, by - (open > .5 ? s * .12 : 0)); g.stroke();
  E.rr(g, cx - bw / 2, by, bw, bh, 12); g.fill(); g.stroke();
  g.fillStyle = color; g.beginPath(); g.arc(cx, by + bh * .45, 6, 0, E.TAU); g.fill();
  box(g, 'icon', cx - bw / 2 - 4, by - s * .2 - lift - sw / 2 - 4, cx + bw / 2 + 4, by + bh + 4, { grp: 'lock', name: 'lock' });
  g.restore();
}

// ───────── nền, camera, chuyển cảnh ─────────
function stage(g, cam, o = {}) {
  const p = cam.proj(CX, 960);
  E.bg(g, { cy: H * .3, dark: o.dark ?? 0 }); E.grid(g, { ox: p.x, oy: p.y, scale: cam.zoom, alpha: o.grid ?? 1 });
}
const OFF = 70;   // cả cụm nội dung hạ 70 px (cân giữa dọc giữa vùng UI trên và toast dưới); nền/lưới theo máy
const cam0 = c => E.camera({ ...c, y: c.y - OFF });
/** Chuyển cảnh = phần tử UI nở ra (STYLE §6): cảnh mới trong khung bo góc lớn dần từ `src`; mở ~80 % ở mốc beat. */
function expand(g, t, t0, src, drawNew, drawOld) {
  const p = eo(seg(t, t0 - .06, t0 + .26));
  if (p >= 1) return drawNew();
  drawOld();
  const [sx, sy, sw, sh] = src, x = lerp(sx, 0, p), y = lerp(sy, 0, p), w = lerp(sw, W, p), h = lerp(sh, H, p);
  g.save(); E.rr(g, x, y, w, h, lerp(22, 0, p)); g.clip(); drawNew(); g.restore();
  g.save(); g.strokeStyle = `rgba(255,255,255,${.12 * (1 - p)})`; g.lineWidth = 1; E.rr(g, x + .5, y + .5, w - 1, h - 1, lerp(22, 0, p)); g.stroke(); g.restore();
}

// ═════════ S1 — hook (B1, 0–9,02): link dài → link ngắn, trọn khung từ frame 0 ═════════
const LONG = { cy: 471, w: 720, h: 222 }, SHORT = { cy: 750, w: 620, h: 104 };
const CH = { c1: 900, c2: 990, w: 640, h: 76 };
function s1(g, t) {
  const cam = cam0({ x: CX, y: 960, zoom: 1 }); stage(g, cam); cam.apply(g);
  const code7 = ON.code;
  txt(g, TX.b1_tag, CX, 300, { px: 30, fam: 'mono', color: PAL.dim, ls: 3 });
  // thẻ link dài: khối 3 dòng, căn tâm khối theo dòng dài nhất
  const lw = Math.max(...[TX.b1_long1, TX.b1_long2, TX.b1_long3].map(s => ink(g, s, 36, 500, 'mono').w)), lx = CX - lw / 2;
  const flashL = Math.max(0, 1 - Math.abs(t - 8.95) * 3.5) * seg(t, K.b1_chuyen, K.b1_chuyen + .8);   // viền sáng khi mũi tên ngược về link dài
  card(g, CX, LONG.cy, LONG.w, LONG.h, { edge: '#FFFFFF', edgeA: .3 * flashL, name: 'link dài' });
  [TX.b1_long1, TX.b1_long2, TX.b1_long3].forEach((s, i) => txt(g, s, lx, LONG.cy - 54 + 12 + i * 54, { px: 36, fam: 'mono', align: 'left', color: i === 0 ? PAL.text : PAL.dim, grp: 'longtxt' }));
  // mũi tên xuống (tạo) và lên (tra): đối xứng quanh 540
  const downT = seg(t, .35, 1.35), upT = seg(t, K.b1_chuyen, K.b1_chuyen + .9);
  arrow(g, CX - 70, 612, CX - 70, 684, { color: lerp(0, 1, ss(downT)) > .5 ? '#E8EAF0' : PAL.dim, alpha: .9 });
  arrow(g, CX + 70, 684, CX + 70, 612, { color: upT > 0 ? '#E8EAF0' : PAL.mute, alpha: upT > 0 ? .9 : .7 });
  packet(g, CX - 70, 614, CX - 70, 682, downT);
  packet(g, CX + 70, 682, CX + 70, 614, upT);
  // thẻ link ngắn: example.com/ + mã (màu nhấn)
  const flashS = Math.max(0, 1 - Math.abs(t - 1.5) * 2.5);
  card(g, CX, SHORT.cy, SHORT.w, SHORT.h, { edge: PAL.accent, edgeA: .25 + .6 * flashS, glow: .4 + flashS, name: 'link ngắn' });
  txtc(g, [[TX.b1_short_host, PAL.dim], [code7, PAL.accent]], CX, SHORT.cy + 15, { px: 44, wt: 600, fam: 'mono', grp: 'shorttxt' });
  // hai nhãn việc
  const lit1 = seg(t, K.b1_tao - .1, K.b1_tao + .15) * (1 - seg(t, K.b1_tra - .1, K.b1_tra + .1)), lit2 = seg(t, K.b1_tra - .1, K.b1_tra + .15);
  [[CH.c1, TX.b1_label_create, lit1], [CH.c2, TX.b1_label_lookup, lit2]].forEach(([y, s, l]) => {
    card(g, CX, y, CH.w, CH.h, { r: 38, fill: E.mix(PAL.surf, '#262C3B', l), edge: '#FFFFFF', edgeA: .55 * l, shadow: .5, name: 'chip' });
    txt(g, s, CX, y + 15, { px: 44, wt: 600, color: E.mix(PAL.dim, PAL.text, Math.max(.35, l)), grp: 'chiptxt' });
  });
}

// ═════════ S2 — B2: mã làm khoá ═════════
const TBL = { cy: 650, w: 680, h: 240, c1: 305, c2: 642, div: 411 };
function s2(g, t) {
  const u = t - K.beat2, cam = cam0({ x: CX, y: 960, zoom: 1 + .02 * ss(seg(t, K.beat2, K.beat2_end)) }); stage(g, cam); cam.apply(g);
  rise(g, t, K.beat2 + .05, () => txt(g, TX.b2_corner, CX, 312, { px: 30, fam: 'mono', color: PAL.dim, ls: 3 }));
  rise(g, t, K.beat2 + .12, () => txt(g, TX.b2_assump, CX, 405, { px: 54, wt: 600 }));
  // thẻ link ngắn → mở rộng thành bảng khoá–giá trị
  const m = ss(seg(t, K.b2_luu - .5, K.b2_luu - .1)), w = lerp(SHORT.w, TBL.w, m), h = lerp(SHORT.h, TBL.h, m), cy = lerp(SHORT.cy - 70, TBL.cy, m);
  const keyL = ss(seg(t, K.b2_khoa - .15, K.b2_khoa + .2));
  rise(g, t, K.beat2 + .3, () => {
    card(g, CX, cy, w, h, { edge: PAL.accent, edgeA: .25 + .5 * keyL, name: 'bảng' });
    if (m < .5) txtc(g, [[TX.b1_short_host, PAL.dim], [ON.code, PAL.accent]], CX, cy + 15, { px: 44, wt: 600, fam: 'mono', alpha: 1 - m * 2, grp: 'tbl' });
  });
  if (m > .5) {
    const a = (m - .5) * 2, X1 = CX - CW / 2, ky = TBL.cy - TBL.h / 2;
    g.save(); g.globalAlpha *= a;
    // cột khoá (mã) tô sáng
    if (keyL > 0) { g.save(); g.globalAlpha *= keyL; g.fillStyle = E.rgba(PAL.accent, .13); E.rr(g, CX - TBL.w / 2 + 8, ky + 8, TBL.div - (CX - TBL.w / 2) - 12, TBL.h - 16, 16); g.fill(); g.restore(); }
    g.fillStyle = PAL.line; g.fillRect(TBL.div, ky + 24, 1, TBL.h - 48); g.fillRect(CX - TBL.w / 2 + 24, TBL.cy - 12, TBL.w - 48, 1);
    txt(g, TX.b2_col_key, TBL.c1, TBL.cy - 40, { px: 32, fam: 'mono', color: E.mix(PAL.dim, PAL.accent, keyL), grp: 'tbl' });
    txt(g, TX.b2_col_val, TBL.c2, TBL.cy - 40, { px: 32, fam: 'mono', color: PAL.dim, grp: 'tbl' });
    const n = Math.floor(clamp((t - K.b2_luu) * 14, 0, ON.code.length));
    txt(g, ON.code.slice(0, n), TBL.c1, TBL.cy + 62, { px: 36, wt: 600, fam: 'mono', color: E.mix(PAL.text, PAL.accent, keyL), grp: 'tbl' });
    arrow(g, TBL.div - 12, TBL.cy + 50, TBL.div + 12, TBL.cy + 50, { color: PAL.dim, alpha: seg(t, K.b2_luu + .4, K.b2_luu + .6), lw: 3, hd: 9, grp: 'tbl' });
    txt(g, TX.b2_val, TBL.c2, TBL.cy + 62, { px: 30, fam: 'mono', color: PAL.text, alpha: seg(t, K.b2_ma - .1, K.b2_ma + .25), grp: 'tbl' });
    g.restore();
  }
  rise(g, t, K.b2_khoa - .1, () => txt(g, TX.b2_key_note, CX, 900, { px: 58, wt: 600 }));
}

// ═════════ S3 — B3: 62 ký tự → 7 ô → 62^7 ═════════
const GRID = { cols: 10, sz: 64, pitch: 72, y0: 560 };
const gridPos = i => {   // 62 ô xếp theo hàng; hàng cuối (2 ô) căn giữa
  const r = Math.floor(i / GRID.cols), inRow = r === 6 ? 2 : GRID.cols, c = i % GRID.cols;
  return [CX + (c - (inRow - 1) / 2) * GRID.pitch, GRID.y0 + r * GRID.pitch];
};
const ORDER = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
function s3(g, t) {
  const cam = cam0({ x: CX, y: lerp(960, 905, ss(seg(t, K.b3_7, K.b3_35 + .8))), zoom: 1 + .06 * ss(seg(t, K.b3_7 + .2, K.beat3_end)) }); stage(g, cam); cam.apply(g);
  const tCol = K.b3_7 - .15, tGrp = [K.b3_thuong, K.b3_hoa, K.b3_so];
  const grpOf = i => (i < 26 ? 0 : i < 52 ? 1 : 2);
  if (t < K.b3_7 + .55) {
    for (let i = 0; i < 62; i++) {
      const [x, y] = gridPos(i), t0 = K.beat3 + .08 + i * .02, r = Math.floor(i / GRID.cols);   // ô đầu tiên hiện ngay đầu nhịp (không để khung trống)
      const sel = i < 7 && t >= tCol;   // 7 ô đầu giữ lại; các ô còn lại rơi và tắt theo hàng
      const fall = sel ? 0 : ss(seg(t, tCol + (r === 0 ? 0 : r * .04), tCol + .32 + (r === 0 ? 0 : r * .04)));
      const al = eo(seg(t, t0, t0 + .18)) * (1 - fall);
      if (al <= 0) continue;
      const gI = grpOf(i), lit = Math.max(0, 1 - Math.abs(t - tGrp[gI] - .12) * 2.6) * (gI === 1 ? .85 : 1);
      let px = x, py = y + fall * 70;
      if (sel) { const m = ss(seg(t, tCol, tCol + .35)); px = lerp(x, CX + (i - 3) * 74, m); }
      cell(g, px, py, GRID.sz, ORDER[i], { alpha: al, lit: lit * .9, dim: [.62, .8, 1][gI], grp: 'grid', cheap: true, sc: 1 });
    }
    rise(g, t, K.b3_62 + .1, () => txt(g, TX.b3_alphabet, CX, 1105, { px: 46, wt: 600, alpha: 1 - ss(seg(t, tCol, tCol + .25)) }));
  }
  if (t >= K.b3_7 + .55) {   // 7 ô sau khi gom: hàng riêng, nhiễu glyph rồi khoá thành mã
    const cy = GRID.y0, lk = codeLocks(K.b3_7 + .3, .075);
    code(g, CX, cy, ON.code, t, { locks: lk, lit: i => (t >= lk[i] ? ss(seg(t, lk[i], lk[i] + .3)) * .9 : 0), grp: 'code7' });
  }
  // số lớn
  const p0 = K.b3_mu;
  rise(g, t, p0 - .1, () => txt(g, TX.b3_power_l1, CX, 735, { px: 76, wt: 600, fam: 'disp', ls: -3 }));
  if (t >= p0) {
    const s = ON.p7, locks = [...s].map((c, i) => p0 + .25 + (s.length - 1 - i) * .04);
    scrCenter(g, s, CX, 845, t, locks, { px: 76 });
  }
  rise(g, t, K.b3_35 - .05, () => txt(g, TX.b3_approx, CX, 960, { px: 54, wt: 600 }));
  rise(g, t, K.b3_35 + .6, () => txt(g, TX.b3_note, CX, 1055, { px: 30, fam: 'mono', color: PAL.dim }));
}
/** Số quan trọng: vẽ thẳng giá trị đúng (không nhiễu glyph), từng ký tự cách tracking như engine.scramble; a = độ mờ. */
function plainNum(g, s, x, y, a, o = {}) {
  const { px = 76, wt = 600, fam = 'disp', tracking = -.04, color = PAL.text } = o;
  if (a <= 0) return;
  g.save(); g.font = font(px, wt, fam); g.textBaseline = 'alphabetic'; g.fillStyle = color; g.globalAlpha *= a;
  let cx = x; [...s].forEach(c => { g.fillText(c, cx, y); cx += g.measureText(c).width + tracking * px; });
  g.restore();
}
/** Dãy số khoá từ nhiễu glyph, căn tâm NÉT MỰC (đo từng ký tự như engine.scramble vẽ). */
function scrCenter(g, s, cx, y, t, locks, o = {}) {
  const { px = 76, wt = 600, fam = 'disp', tracking = -.04, color = PAL.text } = o;
  g.save(); g.font = font(px, wt, fam); const ws = [...s].map(c => g.measureText(c)); g.restore();
  const adv = ws.map(m => m.width + tracking * px), pos = adv.reduce((a, w, i) => (a.push(i ? a[i - 1] + adv[i - 1] : 0), a), []);
  const l = -ws[0].actualBoundingBoxLeft, r = pos[s.length - 1] + ws[s.length - 1].actualBoundingBoxRight, x = cx - (l + r) / 2;
  plainNum(g, s, x, y, ss(seg(t, locks[locks.length - 1] - .25, locks[locks.length - 1] - .05)), { px, wt, fam, color, tracking });   // số quan trọng: KHÔNG nhiễu glyph
  box(g, 'text', x + l, y - px * .72, x + r, y + 2, { grp: 'num', name: s, cx });
}

// ═════════ S4 — B4: cách 1, ID tăng dần → base62 ═════════
function s4(g, t) {
  const cam = cam0({ x: CX, y: lerp(960, 990, ss(seg(t, K.b4_khong - .2, K.b4_khong + 1.6))), zoom: 1 }); stage(g, cam); cam.apply(g);   // tilt xuống nhẹ khi ba dòng ✓/✗ vào
  const [l1, l2] = split2(TX.b4_title, ' →'), dimTop = 1 - .4 * ss(seg(t, K.b4_khong - .1, K.b4_khong + .25));
  rise(g, t, K.beat4 + .05, () => { txt(g, l1, CX, 330, { px: 48, wt: 600, alpha: dimTop, grp: 'ttl4' }); txt(g, l2, CX, 392, { px: 48, wt: 600, alpha: dimTop, grp: 'ttl4' }); });
  const idS = ON.id, idLocks = [...idS].map((c, i) => K.b4_id + .1 + (idS.length - 1 - i) * .035);
  rise(g, t, K.b4_id - .1, () => card(g, CX, 560, 520, 100, { alpha: dimTop, name: 'ô ID' }));
  if (t >= K.b4_id) { g.save(); g.globalAlpha *= dimTop; scrMono(g, idS, CX, 575, t, idLocks, { px: 46, color: PAL.text }); g.restore(); }
  const aP = seg(t, K.b4_base - .2, K.b4_base + .35);
  arrow(g, CX, 626, CX, 702, { prog: aP, color: PAL.accent, alpha: dimTop, grp: 'arr4' });
  packet(g, CX, 626, CX, 702, seg(t, K.b4_base - .1, K.b4_base + .5), { color: PAL.accent });
  const lk = codeLocks(K.b4_base + .45, .075);
  if (t >= K.b4_base + .3) code(g, CX, 770, ON.code, t, { locks: lk, lit: i => (t >= lk[i] ? .85 * dimTop : 0), alpha: dimTop, grp: 'code4' });
  rise(g, t, K.b4_doan - .15, () => txt(g, TX.b4_next, CX, 880, { px: 30, fam: 'mono', color: PAL.dim, ls: 1 }));
  row(g, 985, true, TX.b4_ok, t, K.b4_khong, { grp: 'r4a' });
  const r2 = row(g, 1075, false, TX.b4_bad1, t, K.b4_doan, { grp: 'r4b' });
  stamp(g, 758, 1058, t, K.b4_doan + .1);
  row(g, 1165, false, TX.b4_bad2, t, K.b4_nhieu, { grp: 'r4c' });
}
/** Chuỗi mono khoá từ nhiễu glyph (số/chữ), căn tâm nét mực. */
function scrMono(g, s, cx, y, t, locks, o = {}) {
  const { px = 46, color = PAL.text } = o;
  g.save(); g.font = font(px, 500, 'mono'); g.letterSpacing = '0.5px'; const ws = [...s].map(c => g.measureText(c)); g.restore();
  const adv = ws.map(m => m.width), pos = adv.reduce((a, w, i) => (a.push(i ? a[i - 1] + adv[i - 1] : 0), a), []);
  const l = -ws[0].actualBoundingBoxLeft, r = pos[s.length - 1] + ws[s.length - 1].actualBoundingBoxRight, x = cx - (l + r) / 2;
  g.save(); g.font = font(px, 500, 'mono'); g.letterSpacing = '0.5px'; g.textBaseline = 'alphabetic'; g.fillStyle = color;
  [...s].forEach((c, i) => { const d = t - locks[i]; g.globalAlpha *= 1; const ch = c; g.save(); g.globalAlpha *= ss(seg(d, -.2, 0)); g.fillText(ch, x + pos[i], y + (d >= 0 && d < .3 ? -px * .1 * Math.exp(-d * 14) * Math.cos(d * 40) : 0)); g.restore(); });
  g.restore();
  box(g, 'text', x + l, y - px * .72, x + r, y + 4, { grp: 'num', name: s, cx });
}

// ═════════ S5 — B5: cách 2, băm URL → cắt 7 ký tự → mô phỏng 15 trùng ═════════
function s5(g, t) {
  const tB = K.b5_trung - .4, p1 = ss(seg(t, tB, tB + .3)), p2 = ss(seg(t, tB + .25, tB + .55));   // p1: dồn sang ngang + co; p2: lên cùng một hàng (hai pha: không khối nào cắt khối khác)
  const cam = cam0({ x: CX, y: 960, zoom: lerp(1.07, 1, ss(seg(t, K.beat5, K.beat5 + 1.6))) }); stage(g, cam); cam.apply(g);   // kéo lùi chậm khi ba khối vào
  const [l1, l2] = split2(TX.b5_title, ' →');
  rise(g, t, K.beat5 + .05, () => { txt(g, l1, CX, 330, { px: 48, wt: 600, grp: 'ttl5' }); txt(g, l2, CX, 392, { px: 48, wt: 600, grp: 'ttl5' }); });
  const items = [[TX.b5_step_url, 360, K.beat5 + .2], [TX.b5_step_hash, 360, K.b5_bam - .1], [TX.b5_step_cut, 360, K.b5_cat - .1]];
  const hw = [150, 150, 230], gap = 60, tot = hw.reduce((a, b) => a + b, 0) + gap * 2;
  let hx = CX - tot / 2;
  const hxs = hw.map((w, i) => { const x = hx + w / 2; hx += w + gap; return x; });
  items.forEach(([s, bw, t0], i) => {
    const vy = [560, 720, 880][i], hy = 540, x = lerp(CX, hxs[i], p1), w = lerp(bw, hw[i], p1), y = lerp(vy, hy, p2), h = lerp(96, 80, p2);
    rise(g, t, t0, () => block(g, x, y, w, h, s, { px: lerp(44, 40, p1), edge: i === 2 && t > K.b5_cat ? PAL.accent : null, edgeA: .5, glow: i === 2 ? .5 : 0 }));
    if (i < 2) {
      const a = seg(t, items[i + 1][2] + .05, items[i + 1][2] + .25);
      arrow(g, CX, vy + 60, CX, vy + 100, { alpha: a * (1 - seg(p1, 0, .4)), grp: 'pv' + i });
      const ax = hxs[i] + hw[i] / 2 + gap / 2; arrow(g, ax - 18, hy, ax + 18, hy, { alpha: a * seg(p2, .7, 1), lw: 3, hd: 10, grp: 'ph' + i });
    }
  });
  // mô phỏng
  const sy = 690;
  rise(g, t, K.b5_mp - .1, () => { card(g, CX, sy, 700, 64, { r: 32, fill: PAL.surf2, shadow: .5, name: 'chip mô phỏng', edge: '#FFFFFF', edgeA: .25 }); txt(g, TX.b5_sim_tag, CX, sy + 11, { px: 32, fam: 'mono', color: PAL.text, grp: 'simtag' }); });
  const rc = 895, k15 = seg(t, K.b5_15 - .1, K.b5_15 + .4);
  rise(g, t, K.b5_10 - .1, () => {
    card(g, CX, rc, 720, 240, { edge: PAL.accent, edgeA: .25 + .6 * k15, glow: k15 * .8, name: 'thẻ kết quả' });
    txt(g, `${ON.sim_n} URL ${TX.b5_result_l1}`, CX, rc - 48, { px: 52, wt: 600, grp: 'res' });
  });
  if (t >= K.b5_15 - .5) {
    const s15 = String(ON.sim_hit), k2 = ink(g, TX.b5_result_l2, 56, 600), kk = (() => { g.save(); g.font = font(140, 600, 'disp'); const w = [...s15].map(c => g.measureText(c).width).reduce((a, b) => a + b, 0) - .04 * 140 * (s15.length - 1); g.restore(); return w; })();
    const gapW = 26, tot2 = kk + gapW + k2.w, x2 = CX - tot2 / 2;
    const a15 = ss(seg(t, K.b5_15 + .05, K.b5_15 + .3)); plainNum(g, s15, x2, rc + 80, a15, { px: 140, wt: 600, fam: 'disp', color: PAL.accent });   // không nhiễu: số 15 hiện thẳng cùng lúc với 'trùng mã'
    box(g, 'text', x2, rc + 80 - 100, x2 + kk, rc + 82, { grp: 'res', name: '15' });
    txt(g, TX.b5_result_l2, x2 + kk + gapW, rc + 80, { px: 56, wt: 600, align: 'left', alpha: a15, grp: 'res' });
  }
  rise(g, t, K.b5_15 + .5, () => { txt(g, TX.b5_foot1, CX, 1075, { px: 30, fam: 'mono', color: PAL.dim, grp: 'foot' }); txt(g, TX.b5_foot2, CX, 1120, { px: 30, fam: 'mono', color: PAL.dim, grp: 'foot' }); });
}

// ═════════ S6 — B6: cách 3, ngẫu nhiên + kiểm tra trùng ═════════
const RCODE1 = 'q7Zk0Pe', RCODE2 = 'M4tH8wC';   // hai chuỗi ngẫu nhiên giả (không phải số liệu)
function s6(g, t) {
  const cam = cam0({ x: CX, y: 960, zoom: 1 }); stage(g, cam); cam.apply(g);
  const [l1, l2] = split2(TX.b6_title, ' +');
  rise(g, t, K.beat6 + .05, () => { txt(g, l1, CX, 330, { px: 48, wt: 600, grp: 'ttl6' }); txt(g, l2, CX, 392, { px: 48, wt: 600, grp: 'ttl6' }); });
  stamp(g, 758, 388, t, K.b6_theo);
  const t1 = K.b6_chuoi + .3, tAsk = K.b6_kt, tDup = K.b6_kt + .55, t2 = tDup + .35, tPass = t2 + .5;
  const lk1 = codeLocks(t1, .05), lk2 = codeLocks(t2, .05);
  const dupFlash = Math.max(0, 1 - Math.abs(t - tDup - .15) * 3), passFlash = seg(t, tPass, tPass + .25);
  // hàng ô ngẫu nhiên
  if (t >= K.b6_chuoi - .1) {
    const strs = t < t2 ? RCODE1 : RCODE2, lk = t < t2 ? lk1 : lk2;
    rise(g, t, K.b6_chuoi - .1, () => code(g, CX, 560, strs, t, { locks: lk, lit: () => (t >= tPass ? ss(passFlash) * .9 : 0), grp: 'code6' }));
  }
  // thẻ hỏi + vòng lặp bên phải
  rise(g, t, tAsk - .1, () => {
    card(g, CX, 740, 400, 90, { edge: RED, edgeA: dupFlash, glow: dupFlash * .7, fill: PAL.surf2, shadow: .6, name: 'thẻ hỏi' });
    txt(g, TX.b6_loop_ask, CX, 740 + 15, { px: 44, wt: 600, grp: 'ask' });
  });
  const lp = seg(t, tDup, tDup + .45) * (t < tPass ? 1 : 1 - seg(t, tPass, tPass + .2));
  if (lp > 0) {
    g.save(); g.strokeStyle = RED; g.lineWidth = 4; g.lineCap = 'round'; g.lineJoin = 'round'; g.globalAlpha *= .9;
    const pts = [[756, 740], [852, 740], [852, 560], [808, 560]], segs = [96, 180, 44], tot = 320; let rem = tot * lp;
    g.beginPath(); g.moveTo(...pts[0]);
    for (let i = 1; i < pts.length && rem > 0; i++) { const L = segs[i - 1], f = Math.min(1, rem / L); g.lineTo(lerp(pts[i - 1][0], pts[i][0], f), lerp(pts[i - 1][1], pts[i][1], f)); rem -= L; }
    g.stroke();
    if (lp >= 1) { g.fillStyle = RED; g.beginPath(); g.moveTo(808, 560); g.lineTo(826, 550); g.lineTo(826, 570); g.closePath(); g.fill(); }
    box(g, 'icon', 756, 734, 858, 746, { grp: 'loop', name: 'vòng lặp ngang dưới' }); box(g, 'icon', 846, 554, 858, 746, { grp: 'loop', name: 'vòng lặp dọc' }); box(g, 'icon', 808, 550, 858, 570, { grp: 'loop', name: 'vòng lặp ngang trên' });
    g.restore();
  }
  row(g, 975, true, TX.b6_ok, t, K.b6_kho, { grp: 'r6a' });
  row(g, 1065, false, TX.b6_bad, t, K.b6_moi, { grp: 'r6b' });
}

// ═════════ S7 — B7: server tra mã rồi redirect; 301 / 302 ═════════
function s7(g, t) {
  const tB = K.b7_301 - .55, p1 = ss(seg(t, tB, tB + .3)), p2 = ss(seg(t, tB + .25, tB + .55));   // luồng thu lên trên (hai pha)
  const turn = ss(seg(t, K.b7_can - .1, K.b7_can + .3));
  const cam = cam0({ x: CX, y: lerp(960, 975, ss(seg(t, K.beat7 + .2, K.b7_server + 1.6))) - 12 * ss(seg(t, K.b7_luot, K.b7_can)), zoom: 1 }); stage(g, cam); cam.apply(g);   // tilt xuống theo gói tin rồi về
  rise(g, t, K.beat7 + .05, () => txt(g, TX.b7_flow_title, CX, 340, { px: 48, wt: 600, grp: 'ttl7' }));
  const names = [TX.b7_browser, TX.b7_server, TX.b7_target];
  const vy = [560, 720, 880], vw = 380, hw = [236, 150, 196], hgap = 54, htot = hw.reduce((a, b) => a + b, 0) + hgap * 2, hy = 450;
  let hx = CX - htot / 2; const hxs = hw.map((w, i) => { const x = hx + w / 2; hx += w + hgap; return x; });
  const tin = [K.beat7 + .15, K.b7_server - .2, K.b7_redirect + .1];
  names.forEach((s, i) => {
    const x = lerp(CX, hxs[i], p1), w = lerp(vw, hw[i], p1), y = lerp(vy[i], hy, p2), h = lerp(96, 76, p2);
    const act = i === 1 && t > K.b7_server + .2 && t < K.b7_redirect + .1 ? 1 : 0;
    rise(g, t, tin[i], () => block(g, x, y, w, h, s, { px: lerp(44, 32, p1), edge: act ? '#FFFFFF' : null, edgeA: .5 }));
    if (i < 2) {
      const a = seg(t, tin[i + 1] - .1, tin[i + 1] + .1);
      arrow(g, CX, vy[i] + 60, CX, vy[i + 1] - 60, { alpha: a * (1 - seg(p1, 0, .4)), grp: 'fv' + i });
      const ax = hxs[i] + hw[i] / 2 + hgap / 2; arrow(g, ax - 15, hy, ax + 15, hy, { alpha: a * seg(p2, .7, 1), lw: 3, hd: 10, grp: 'fh' + i });
    }
  });
  if (p1 < .01) { packet(g, CX, vy[0] + 60, CX, vy[1] - 60, seg(t, K.b7_server - .5, K.b7_server + .1)); packet(g, CX, vy[1] + 60, CX, vy[2] - 60, seg(t, K.b7_redirect + .15, K.b7_redirect + .75)); }
  // 301 / 302
  const pick = turn, d301 = 1 - .62 * pick, a301 = d301;
  rise(g, t, K.b7_301 - .1, () => {
    const hot = ss(seg(t, K.b7_301, K.b7_301 + .3)) * (1 - pick);
    card(g, CX, 700, 720, 190, { edge: '#FFFFFF', edgeA: .35 * hot, alpha: a301, name: 'thẻ 301' });
    txt(g, TX.b7_301, CX, 690, { px: 56, wt: 600, alpha: a301, grp: 'c301' });
    txt(g, TX.b7_301_cache, CX, 757, { px: 38, wt: 500, color: PAL.dim, alpha: a301 * seg(t, K.b7_cache - .1, K.b7_cache + .25), grp: 'c301' });
  });
  const fade302 = t < K.b7_luot ? 1 : 1 - .5 * (1 - pick);
  rise(g, t, K.b7_302 - .1, () => {
    card(g, CX, 905, 720, 120, { edge: PAL.accent, edgeA: pick, glow: pick, alpha: fade302, name: 'thẻ 302' });
    txt(g, TX.b7_302, CX, 925, { px: 56, wt: 600, alpha: fade302, color: E.mix(PAL.text, '#FFFFFF', pick), grp: 'c302' });
  });
  // đếm thiếu (trước bước ngoặt: màu lỗi), rồi thành "Cần đếm → 302"
  const cA = seg(t, K.b7_luot - .1, K.b7_luot + .25) * (1 - turn);
  if (cA > 0) {
    row(g, 1062, false, TX.b7_301_count, t, K.b7_luot - .1, { alpha: 1 - turn, grp: 'cnt' });
    g.save(); g.globalAlpha *= cA;   // bộ đếm giả: ba vạch, vạch cuối nét đứt (không số)
    [-44, 0].forEach(dx => { g.strokeStyle = PAL.text; g.lineWidth = 6; g.lineCap = 'round'; g.beginPath(); g.moveTo(CX + dx - 14, 1118); g.lineTo(CX + dx - 14, 1158); g.stroke(); });
    g.strokeStyle = RED; g.setLineDash([6, 8]); g.beginPath(); g.moveTo(CX + 44 - 14, 1118); g.lineTo(CX + 44 - 14, 1158); g.stroke(); g.setLineDash([]);
    box(g, 'icon', CX - 62, 1112, CX + 34, 1164, { grp: 'tally', name: 'đếm' });
    g.restore();
  }
  rise(g, t, K.b7_can - .05, () => { txt(g, TX.b7_pick, CX, 1062, { px: 48, wt: 600, grp: 'pick' }); });
  stamp(g, 748, 1050, t, K.b7_can + .1);
}

// ═════════ S8 — B8: cache-aside ═════════
function s8(g, t) {
  const u = t - K.beat8, c2 = K.b8_sua - .1;
  const z = lerp(1.08, 1, 1 - Math.pow(1 - seg(t, K.beat8 - .05, K.beat8 + .4), 3));   // kéo lùi nhanh một nhịp (whip pull-out)
  const cam = cam0({ x: CX, y: 960, zoom: z }); stage(g, cam); cam.apply(g);
  const f1 = 1 - seg(t, c2 - .18, c2), f2 = seg(t, c2, c2 + .18);
  txt(g, TX.b8_hot, CX, 360, { px: 54, wt: 600, alpha: f1 * eo(seg(t, K.beat8, K.beat8 + .18)), grp: 'cue1' });
  txt(g, TX.b8_invalidate, CX, 360, { px: 54, wt: 600, alpha: f2, grp: 'cue2' });
  const hot = ss(seg(t, K.beat8 + .1, K.beat8 + .4)) * (1 - f2), clr = f2 ? Math.max(0, 1 - Math.abs(t - c2 - .35) * 3.5) : 0;
  const ys = [600, 760, 920];
  rise(g, t, K.beat8 + .02, () => block(g, CX, ys[0], 380, 96, TX.b8_req, { shadow: .6 }));
  rise(g, t, K.beat8 + .06, () => block(g, CX, ys[1], 380, 96, TX.b8_cache, { edge: PAL.accent, edgeA: hot * .9 + clr, glow: hot, alpha: 1 - .55 * clr }));
  rise(g, t, K.beat8 + .1, () => block(g, CX, ys[2], 380, 96, TX.b8_store, {}));
  rise(g, t, K.beat8 + .12, () => { arrow(g, CX, ys[0] + 62, CX, ys[1] - 62, { grp: 'a81' }); arrow(g, CX - 70, ys[1] + 62, CX - 70, ys[2] - 62, { grp: 'a82' }); arrow(g, CX + 70, ys[2] - 62, CX + 70, ys[1] + 62, { grp: 'a83' }); });
  const miss = seg(t, K.beat8 + .5, K.beat8 + 1.3);
  packet(g, CX - 70, ys[1] + 62, CX - 70, ys[2] - 62, miss); packet(g, CX + 70, ys[2] - 62, CX + 70, ys[1] + 62, seg(t, K.beat8 + 1.0, K.beat8 + 1.6));
  rise(g, t, K.beat8 + .3, () => txt(g, TX.b8_miss, CX, 1060, { px: 32, fam: 'mono', color: PAL.dim }));
}

// ═════════ S9 — B9: mặt trái ═════════
function s9(g, t) {
  const m = ss(seg(t, K.b9_linh - .55, K.b9_linh - .15));   // B9a → B9b
  const cam = cam0({ x: CX, y: 960, zoom: 1 + .06 * ss(seg(t, K.beat9 + .3, K.b9_linh - .6)) * (1 - m) }); stage(g, cam); cam.apply(g);
  rise(g, t, K.beat9 + .05, () => txt(g, TX.b9_title, CX, 345, { px: 68, wt: 700 }));
  const open = ss(seg(t, K.b9_quet, K.b9_quet + .3)) * (1 - ss(seg(t, K.b9_linh - .05, K.b9_linh + .12)));
  const cyC = lerp(500, 455, m), cyL = lerp(650, 590, m), ls = lerp(1, .75, m);
  rise(g, t, K.b9_nc - .1, () => {
    code(g, CX, cyC, ON.code.slice(0, 5), t, { lit: () => .85 * (1 - m * .5), sz: lerp(64, 56, m), px: lerp(40, 36, m), grp: 'code9' });
  });
  rise(g, t, K.b9_nc + .15, () => lockIcon(g, CX, cyL, 120 * ls, open));
  // phát hiện (3 dòng) → mờ khi sang B9b
  const lines = split3(TX.b9_finding), fa = 1 - m;
  const lt = [K.b9_nc, K.b9_quet - .3, K.b9_quet + .4];
  lines.forEach((s, i) => rise(g, t, lt[i], () => txt(g, s, CX, 838 + i * 62, { px: 46, wt: 500, alpha: fa, grp: 'find' })));
  rise(g, t, K.b9_token, () => txt(g, TX.b9_source, CX, 1075, { px: 30, fam: 'mono', color: PAL.dim, grp: 'src' }));   // nguồn giữ suốt B9 (QA lần 1: trước đây chỉ hiện ~0,5 s)
  // B9b: hai khối phòng thủ
  const [d1a, d1b] = split2(TX.b9_def1, ' cần');
  rise(g, t, K.b9_linh + .1, () => { card(g, CX, 780, 700, 170, { name: 'thẻ phòng thủ 1' }); txt(g, d1a, CX, 765, { px: 46, wt: 600, grp: 'd1' }); txt(g, d1b, CX, 830, { px: 46, wt: 600, grp: 'd1' }); });
  rise(g, t, K.b9_kt - .1, () => { card(g, CX, 960, 700, 110, { name: 'thẻ phòng thủ 2' }); txt(g, TX.b9_def2, CX, 975, { px: 46, wt: 600, grp: 'd2' }); });
}
const split3 = s => { const p = s.split(' '); return [p.slice(0, 5).join(' '), p.slice(5, 9).join(' '), p.slice(9).join(' ')]; };

// ═════════ S10 — B10: tóm lại ═════════
function s10(g, t) {
  const cam = cam0({ x: CX, y: 960, zoom: 1 }); stage(g, cam); cam.apply(g);
  const lit1 = ss(seg(t, K.b10_sinh - .1, K.b10_sinh + .2)), lit2 = ss(seg(t, K.b10_tra - .1, K.b10_tra + .2)), end = seg(t, K.beat11 - .6, K.beat11 - .05);
  rise(g, t, K.beat10 + .05, () => code(g, CX, 430, ON.code, t, { lit: () => .0, dim: .8, alpha: .9, grp: 'code10' }));
  [[TX.b10_gen, 620, lit1], [TX.b10_lookup, 800, lit2]].forEach(([s, y, l], i) => {
    rise(g, t, K.beat10 + .12 + i * .08, () => block(g, CX, y, 660, 130, s, { px: 54, color: E.mix(PAL.dim, PAL.text, .35 + .65 * l), edge: PAL.accent, edgeA: l, glow: l * .6, alpha: 1 - end * .0 }));
  });
  rise(g, t, K.beat10 + .5, () => txt(g, TX.b10_src, CX, 1010, { px: 32, fam: 'mono', color: PAL.dim, ls: 1 }));
}

// ═════════ S11 — outro ═════════
function s11(g, t) {
  const t0 = K.beat11, off = T.dur - .7, crt = ei(seg(t, off, off + .25));
  const cam = cam0({ x: CX, y: 960, zoom: lerp(1.04, 1, ss(seg(t, t0, t0 + 1.6))) }); stage(g, cam, { grid: lerp(1, 1.3, seg(t, t0, t0 + 1)) }); cam.apply(g);
  // đóng gói: mỗi nhịp tắt một ô từ phải sang trái, còn lại ô đầu (a) rồi CRT-off
  const tp = T.dur - 1.9, bt = 60 / T.bpm, alive = i => i === 0 ? 1 : 1 - ss(seg(t, tp + (6 - i) * bt * .5, tp + (6 - i) * bt * .5 + .2));
  const lk = codeLocks(t0 + .1, .075);
  g.save(); g.translate(CX, 640); g.scale(1, 1 - crt * .97); g.translate(-CX, -640);
  for (let i = 0; i < 7; i++) {
    const a = alive(i) * (1 - seg(t, off + .2, off + .3)); if (a <= 0) continue;
    const x = CX - (7 * 74 - 10) / 2 + 32 + i * 74;
    cell(g, x, 640, 64, ON.code[i], { lit: t >= lk[i] ? .9 : 0, alpha: a * clamp((t - lk[i] + .1) * 6), grp: 'code11' });
  }
  g.restore();
  const ta = clamp((t - t0 - .2) * 4) * (1 - seg(t, off - .3, off));
  txt(g, TX.outro_l1, CX, 860, { px: 52, wt: 600, alpha: ta, grp: 'o1' });
  txt(g, TX.outro_l2, CX, 930, { px: 52, wt: 600, alpha: ta, grp: 'o1' });
  txt(g, TX.tts_label, CX, 1030, { px: 32, fam: 'mono', color: PAL.dim, alpha: clamp((t - t0 - .3) * 4) * (1 - seg(t, T.dur - .3, T.dur)), grp: 'o2' });
}

// ───────── Toast phụ đề (STYLE §4), 2 dòng, căn tâm 540 ─────────
function toast(g, t) {
  const c = CUES.find(c => c.burn && t >= c.t0 && t < c.t1); if (!c) return;
  const a = Math.min(clamp((t - c.t0) / .16), clamp((c.t1 - t) / .12));
  const lines = c.text.split('\n'), px = 40, lh = px * 1.3;
  g.save(); g.font = font(px, 500);
  const tw = Math.max(...lines.map(l => g.measureText(l).width)), w = Math.min(CW, tw + px * 2.6), h = lines.length * lh + px * 1.0;
  const x = CX - w / 2, y = 1440 - h + (1 - eo(a)) * 12;
  g.globalAlpha = eo(a);
  g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 40; g.shadowOffsetY = 10;
  g.fillStyle = 'rgba(12,14,19,.80)'; E.rr(g, x, y, w, h, 30); g.fill(); g.shadowColor = 'transparent';
  g.strokeStyle = 'rgba(255,255,255,.09)'; g.lineWidth = 1; E.rr(g, x + .5, y + .5, w - 1, h - 1, 30); g.stroke();
  box(g, 'toast', x, y, x + w, y + h, { grp: 'toast', name: 'phụ đề' });
  g.fillStyle = PAL.accent; g.beginPath(); g.arc(x + px * .8, y + px * .5 + lh / 2, px * .13, 0, E.TAU); g.fill();
  g.fillStyle = PAL.text; g.textAlign = 'center'; g.textBaseline = 'middle';
  lines.forEach((l, i) => g.fillText(l, CX + px * .3, y + px * .5 + lh * (i + .5) + 1));
  g.restore();
}

// ───────── Lịch cảnh ─────────
const SC = () => [
  [0, s1, null], [K.beat2, s2, [230, 698, 620, 104]], [K.beat3, s3, [180, 530, 230, 240]], [K.beat4, s4, [286, 522, 508, 76]], [K.beat5, s5, [286, 738, 508, 64]],
  [K.beat6, s6, [180, 775, 720, 240]], [K.beat7, s7, [340, 695, 400, 90]], [K.beat8, s8, [180, 845, 720, 120]], [K.beat9, s9, [360, 712, 360, 96]],
  [K.beat10, s10, [190, 905, 700, 110]], [K.beat11, s11, [220, 735, 660, 130]],
];
export function renderFilm(g, t, o = {}) {
  g.setTransform(1, 0, 0, 1, 0, 0);
  const sc = SC(); let k = 0; while (k + 1 < sc.length && t >= sc[k + 1][0] - .06) k++;
  const [t0, f, src] = sc[k];
  const draw = () => { g.save(); f(g, t); g.restore(); g.setTransform(1, 0, 0, 1, 0, 0); };
  if (k > 0) {
    const pf = sc[k - 1][1];
    expand(g, t, t0, src, draw, () => { g.save(); pf(g, Math.min(t, t0 - .07)); g.restore(); g.setTransform(1, 0, 0, 1, 0, 0); });
  } else draw();
  E.vignette(g, .5);
  if (!o.nosub) toast(g, t);
}

// ───────── Sự kiện âm thanh (mix.py đọc events.json) ─────────
export function buildEvents() {
  const ev = [], add = (t, type, x = {}) => ev.push({ t: +t.toFixed(4), type, ...x });
  const lockEv = (t0, step, n = 7) => Array.from({ length: n }, (_, i) => add(t0 + i * step, 'note', { i }));   // mỗi ô mã khoá = một nốt của motif
  // B1: nhạc vào; tick khi viền chạm thẻ ngắn; mỗi nhãn một tick
  add(.35, 'whoosh', { v: .5 }); add(1.4, 'tick'); add(K.b1_tao - .05, 'tick'); add(K.b1_tra - .05, 'tick'); add(K.b1_chuyen, 'whoosh', { v: .5 }); add(K.b1_chuyen + .8, 'tick', { v: .6 });
  // B2
  add(K.beat2 - .1, 'expand'); add(K.beat2 + .2, 'tick', { v: .6 }); add(K.b2_luu - .35, 'tick'); [...ON.code].forEach((c, i) => add(K.b2_luu + i / 14, 'key')); add(K.b2_khoa, 'thunk');
  // B3
  add(K.beat3 - .1, 'expand'); for (let i = 0; i < 62; i += 3) add(K.beat3 + .08 + i * .02, 'digit', { v: .7 });
  [K.b3_thuong, K.b3_hoa, K.b3_so].forEach((t, i) => add(t, 'tick', { v: .5 + .15 * i }));
  add(K.b3_7 - .15, 'whoosh', { v: .6 }); lockEv(K.b3_7 + .3, .075);
  [...ON.p7].forEach((c, i) => c !== '.' && add(K.b3_mu + .25 + (ON.p7.length - 1 - i) * .04, 'digit', { v: .8 })); add(K.b3_35 - .05, 'thunk');
  // B4
  add(K.beat4 - .1, 'expand'); add(K.b4_id, 'tick'); [...ON.id].forEach((c, i) => add(K.b4_id + .1 + (ON.id.length - 1 - i) * .035, 'digit', { v: .7 }));
  add(K.b4_base - .2, 'whoosh', { v: .5 }); lockEv(K.b4_base + .45, .075);
  add(K.b4_khong, 'tick'); add(K.b4_doan, 'buzz'); add(K.b4_nhieu, 'buzz', { v: .8 });
  // B5
  add(K.beat5 - .1, 'expand'); add(K.beat5 + .2, 'tick'); add(K.b5_bam - .1, 'tick'); add(K.b5_cat - .1, 'thunk', { v: .5 }); add(K.b5_trung - .4, 'whoosh', { v: .5 });
  add(K.b5_mp - .1, 'tick'); add(K.b5_10 - .1, 'tick'); add(K.b5_15 + .1, 'thunk', { v: 1.2 });
  // B6
  add(K.beat6 - .1, 'expand'); add(K.b6_theo, 'tick', { v: .7 }); const t1 = K.b6_chuoi + .3; lockEv(t1, .05).forEach(() => 0);
  add(K.b6_kt, 'tick'); add(K.b6_kt + .55, 'buzz', { v: .7 }); lockEv(K.b6_kt + .9, .05); add(K.b6_kt + 1.4, 'ding'); add(K.b6_kho, 'tick'); add(K.b6_moi, 'buzz', { v: .7 });
  // B7
  add(K.beat7 - .1, 'expand'); add(K.beat7 + .15, 'tick'); add(K.b7_server - .2, 'tick'); add(K.b7_server - .5, 'whoosh', { v: .4 }); add(K.b7_redirect + .1, 'tick'); add(K.b7_redirect + .15, 'whoosh', { v: .4 });
  add(K.b7_301 - .55, 'whoosh', { v: .5 }); add(K.b7_301 - .1, 'tick'); add(K.b7_302 - .1, 'tick'); add(K.b7_cache, 'tick', { v: .6 }); add(K.b7_luot, 'buzz', { v: .8 }); add(K.b7_can, 'thunk');
  // B8
  add(K.beat8 - .1, 'expand'); add(K.beat8 + .1, 'tick'); add(K.beat8 + .5, 'tick', { v: .6 }); add(K.b8_sua, 'tick');
  // B9: im lặng thật (nhạc + foley = 0) từ b9_nc tới b9_linh-0,35; âm đầu tiên sau đó là "click" của ổ khoá
  add(K.beat9 - .1, 'expand'); add(K.beat9 + .1, 'tick', { v: .6 }); add(K.b9_linh - .02, 'click'); add(K.b9_linh + .1, 'tick', { v: .8 }); add(K.b9_kt - .1, 'tick');
  add(K.b9_nc, 'quiet0'); add(K.b9_linh - .35, 'quiet1');
  // B10
  add(K.beat10 - .1, 'expand'); add(K.beat10 + .12, 'tick', { v: .6 }); add(K.b10_sinh - .1, 'thunk', { v: .6 }); add(K.b10_tra - .1, 'thunk', { v: .6 });
  add(K.beat10_end, 'quiet0'); add(K.beat11 - .02, 'quiet1');   // 77,72–78,30: không SFX, không nhạc (chuyển sang outro)
  // Outro: motif đủ 7 nốt rồi bớt từng nốt; CRT-off ở cuối
  add(K.beat11 - .1, 'expand', { v: .6 }); lockEv(K.beat11 + .1, .075);
  add(T.dur - .7, 'crt');
  return ev.sort((a, b) => a.t - b.t);
}
export const subs = () => CUES.map(c => ({ t0: c.t0, t1: c.t1, text: c.text.replace(/ /g, ' ') }));
