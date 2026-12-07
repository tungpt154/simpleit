// engine.js — chép từ styles/spy-titles/demo (paper.js + glyph.js), đổi khổ 1080×1920 và bảng mực của tập SEC-03.
// Mực: đen #14161c · giấy hồng nhạt #f3d6cc · hot đỏ #d23a22 · secondary vàng chanh #f0d23a.
// Paper-cut + flat screen-print engine: 4 paper colours, scissor-rough edges (cut once in local coords, so the shape travels with the piece and does not "boil"), cut slits, paper shadows, paper texture
import { hash, vnoise, clamp } from '/core/lib.js';

export const W = 1080, H = 1920;
export const C = {
  ink: '#14161c', paper: '#f3d6cc', red: '#d23a22', mus: '#f0d23a',      // SEC-03: đen mực / giấy hồng nhạt / hot đỏ / secondary vàng chanh
  redD: '#9e2a17', musD: '#bfa327', paperD: '#e0b9ab', inkL: '#2b303b',
};
export const cv = document.getElementById('c');
export const gMain = cv.getContext('2d');
export let g = gMain;   // live binding: temporarily points at the layer while drawing a silhouette layer
export function setG(c) { g = c; }

// ── scene state: slit colour = current scene background (the backing board showing between pieces) ──
export const S = { bg: C.paper, gap: 2.4, shadow: true, shAlpha: .30 };
export function clear(col) { S.bg = col; const m = g.getTransform(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.fillStyle = col; g.fillRect(0, 0, W, H); g.setTransform(m); }   // keeps the camera transform

// scale of the current transform (slits/outlines must keep their width in screen pixels)
export function curScale(ctx = g) { const m = ctx.getTransform(); return Math.sqrt(Math.abs(m.a * m.d - m.b * m.c)) || 1; }

// ── scissor-rough edge: resample along the contour, low-frequency wobble by arc length + an occasional small nick; fixed seed → the same piece always has the same cut edge ──
const cache = new Map();
export function rough(pts, seed = 1, amp = 1.3, step = 10, closed = true) {
  const n = pts.length, out = [];
  let s = 0;
  const E = closed ? n : n - 1;
  for (let i = 0; i < E; i++) {
    const a = pts[i], b = pts[(i + 1) % n];
    const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1e-6;
    const nx = -dy / L, ny = dx / L;
    const k = Math.max(1, Math.round(L / step));
    for (let j = 0; j < k; j++) {
      const u = j / k, ss = s + u * L;
      // corners are not displaced (scissors are accurate at corners); the middle of each edge wobbles
      const w = j === 0 ? .25 : 1;
      let o = (vnoise(ss / (step * 2.3) + seed * 17.13) * 2 - 1) * amp * w;
      o += (vnoise(ss / (step * .55) + seed * 5.7) * 2 - 1) * amp * .35 * w;
      if (hash(Math.floor(ss / (step * 3)) + seed * 91.7) > .965 && j > 0) o -= amp * 1.6; // small nick
      out.push([a[0] + dx * u + nx * o, a[1] + dy * u + ny * o]);
    }
    s += L;
  }
  if (!closed) out.push(pts[n - 1]);
  return out;
}
export function roughC(key, fn, seed, amp, step) {  // cached version (for pieces whose shape never changes)
  let r = cache.get(key); if (!r) { r = rough(fn(), seed, amp, step); cache.set(key, r); } return r;
}
export function pathPoly(ctx, pts) { ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]); ctx.closePath(); }

// draw one paper piece: polys = one or more contours (evenodd cut-outs). opt: gap (slit in pixels, 0 = off), shadow, gapCol
export function piece(polys, col, opt = {}, ctx = g) {
  if (!Array.isArray(polys[0][0])) polys = [polys];
  const sc = curScale(ctx);
  ctx.beginPath(); for (const p of polys) pathPoly(ctx, p);
  if (S.inLayer && !opt.force) {   // inside a silhouette layer: pieces merge straight into one outer contour; opt.cut = cut a transparent slit all round
    if (opt.cut) { ctx.save(); ctx.globalCompositeOperation = 'destination-out'; ctx.lineJoin = 'round'; ctx.lineWidth = opt.cut * 2 / sc; ctx.stroke(); ctx.restore(); }
    ctx.fillStyle = col; ctx.fill('evenodd'); return;
  }
  const gap = opt.gap ?? S.gap;
  if (gap > 0 && opt.gapCol !== null) {
    ctx.lineJoin = 'round'; ctx.lineWidth = gap * 2 / sc; ctx.strokeStyle = opt.gapCol || S.bg; ctx.stroke();
  }
  if ((opt.shadow ?? S.shadow) && !ctx.__noShadow) {
    ctx.save();
    ctx.shadowColor = `rgba(20,12,6,${opt.shA ?? S.shAlpha})`; ctx.shadowBlur = (opt.shB ?? 5);
    ctx.shadowOffsetX = opt.shX ?? 2.5; ctx.shadowOffsetY = opt.shY ?? 3.5;
    ctx.fillStyle = col; ctx.fill('evenodd'); ctx.restore();
  } else { ctx.fillStyle = col; ctx.fill('evenodd'); }
}

// basic shapes (local coords, edges not yet cut)
export function rectP(x, y, w, h) { return [[x, y], [x + w, y], [x + w, y + h], [x, y + h]]; }
export function circP(cx, cy, r, n = 0, a0 = 0) { n = n || Math.max(18, Math.round(r * .9)); const o = []; for (let i = 0; i < n; i++) { const a = a0 + i / n * Math.PI * 2; o.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); } return o; }
export function ellP(cx, cy, rx, ry, n = 40, rot = 0) { const o = [], c = Math.cos(rot), s = Math.sin(rot); for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, x = Math.cos(a) * rx, y = Math.sin(a) * ry; o.push([cx + x * c - y * s, cy + x * s + y * c]); } return o; }
export function arcP(cx, cy, r, a0, a1, n = 24) { const o = []; for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n; o.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); } return o; }
// smoothed polyline (Chaikin); paper cut-outs need curves too
export function smooth(pts, it = 2, closed = true) {
  for (let k = 0; k < it; k++) {
    const o = [], n = pts.length, E = closed ? n : n - 1;
    if (!closed) o.push(pts[0]);
    for (let i = 0; i < E; i++) { const a = pts[i], b = pts[(i + 1) % n]; o.push([a[0] * .75 + b[0] * .25, a[1] * .75 + b[1] * .25], [a[0] * .25 + b[0] * .75, a[1] * .25 + b[1] * .75]); }
    if (!closed) o.push(pts[n - 1]);
    pts = o;
  }
  return pts;
}
export function xf(pts, x = 0, y = 0, s = 1, r = 0) { const c = Math.cos(r), sn = Math.sin(r); return pts.map(([a, b]) => [x + (a * c - b * sn) * s, y + (a * sn + b * c) * s]); }

// ── paper texture: generated once, multiplied over the whole frame at the end; a few specks of paper white where the ink missed are scattered in inked areas ──
let tex = null, speck = null;
function makeTex() {
  tex = document.createElement('canvas'); tex.width = W; tex.height = H;
  const t = tex.getContext('2d'), im = t.createImageData(W, H), d = im.data;
  let sd = 12345; const rnd = () => (sd = (sd * 1664525 + 1013904223) >>> 0) / 4294967296;
  // low-frequency mottling + fibres
  const low = new Float32Array((W / 8 + 2) * (H / 8 + 2)); const lw = W / 8 + 2;
  for (let i = 0; i < low.length; i++) low[i] = rnd();
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const gx = x / 8, gy = y / 8, ix = gx | 0, iy = gy | 0, fx = gx - ix, fy = gy - iy;
    const l = (low[iy * lw + ix] * (1 - fx) + low[iy * lw + ix + 1] * fx) * (1 - fy) + (low[(iy + 1) * lw + ix] * (1 - fx) + low[(iy + 1) * lw + ix + 1] * fx) * fy;
    const v = 255 - (l * 14 + rnd() * 12);
    const i4 = (y * W + x) * 4; d[i4] = v; d[i4 + 1] = v - 1; d[i4 + 2] = v - 4; d[i4 + 3] = 255;
  }
  t.putImageData(im, 0, 0);
  // fibres
  t.globalAlpha = .06; t.strokeStyle = '#6b5a40'; t.lineWidth = 1;
  for (let i = 0; i < 2600; i++) { const x = rnd() * W, y = rnd() * H, a = rnd() * 6.28, l = 6 + rnd() * 22; t.beginPath(); t.moveTo(x, y); t.quadraticCurveTo(x + Math.cos(a + .6) * l * .5, y + Math.sin(a + .6) * l * .5, x + Math.cos(a) * l, y + Math.sin(a) * l); t.stroke(); }
  // missed-ink white specks (screen blend, only visible on dark colours)
  speck = document.createElement('canvas'); speck.width = W; speck.height = H;
  const s2 = speck.getContext('2d'); s2.fillStyle = '#000'; s2.fillRect(0, 0, W, H);
  for (let i = 0; i < 9000; i++) { const x = rnd() * W, y = rnd() * H, r = rnd() < .9 ? .6 + rnd() * .9 : 1.5 + rnd() * 1.5; s2.fillStyle = `rgba(120,108,88,${.25 + rnd() * .5})`; s2.beginPath(); s2.arc(x, y, r, 0, 7); s2.fill(); }
  // horizontal squeegee streaks in the screen-printed ink layer (very faint)
  for (let y = 0; y < H; y += 3) { const a = vnoise(y / 37) * .05; s2.fillStyle = `rgba(90,80,64,${a})`; s2.fillRect(0, y, W, 3); }
}
export function paperFinish(amt = 1) {
  if (!tex) makeTex();
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.globalAlpha = amt; g.globalCompositeOperation = 'multiply'; g.drawImage(tex, 0, 0);
  g.globalAlpha = .55 * amt; g.globalCompositeOperation = 'screen'; g.drawImage(speck, 0, 0);
  g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
}

// text (plain canvas text, for small labels)
export function label(s, x, y, font, col, align = 'left', ls = 0) {
  g.save(); g.font = font; g.fillStyle = col; g.textAlign = align; g.textBaseline = 'alphabetic';
  if (ls) g.letterSpacing = ls + 'px';
  g.fillText(s, x, y); g.restore();
}

// ── silhouette layer: a character's pieces first merge into one outer contour in the layer (only the joint slits stay inside), then the whole is pasted onto the main canvas:
//    an outer 2.4px slit in the background colour (separating it from the letters/set behind) + one paper shadow ──
let LC = null, LT = null;
export function silhouette(fn, opt = {}) {
  if (!LC) { LC = document.createElement('canvas'); LC.width = W; LC.height = H; LT = document.createElement('canvas'); LT.width = W; LT.height = H; }
  const L = LC.getContext('2d'), T2 = LT.getContext('2d'), main = g;
  L.setTransform(1, 0, 0, 1, 0, 0); L.clearRect(0, 0, W, H); L.setTransform(main.getTransform());
  g = L; S.inLayer = true;
  try { fn(); } finally { g = main; S.inLayer = false; }
  const r = opt.outline ?? S.gap;
  main.save(); main.setTransform(1, 0, 0, 1, 0, 0);
  if (r > 0) {
    T2.setTransform(1, 0, 0, 1, 0, 0); T2.globalCompositeOperation = 'source-over'; T2.clearRect(0, 0, W, H); T2.drawImage(LC, 0, 0);
    T2.globalCompositeOperation = 'source-in'; T2.fillStyle = opt.outlineCol || S.bg; T2.fillRect(0, 0, W, H); T2.globalCompositeOperation = 'source-over';
    for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; main.drawImage(LT, Math.cos(a) * r, Math.sin(a) * r); }
  }
  if (opt.shadow ?? true) { main.shadowColor = `rgba(20,12,6,${opt.shA ?? .32})`; main.shadowBlur = 5; main.shadowOffsetX = 3; main.shadowOffsetY = 4; }
  main.globalAlpha = opt.alpha ?? 1;
  main.drawImage(LC, 0, 0);
  main.restore();
}
// joint slit: cut a thin transparent slit in the layer (x,y local coords; ang = slit direction; len in local units; w in screen pixels)
export function slit(x, y, ang, len, w = 1.7) {
  const sc = curScale();
  g.save(); g.translate(x, y); g.rotate(ang); g.globalCompositeOperation = 'destination-out';
  g.fillStyle = '#000'; g.fillRect(-len / 2, -w / 2 / sc, len, w / sc); g.restore();
}

// ───── glyph.js (League Gothic -> opentype.js -> chữ cắt lại) ─────
// Paper-cut letters: take OFL font outlines with opentype.js → flatten to polylines → "re-cut" every letter (rough edges, slight rotation, slight offset)

const FONTS = {};
export async function loadFonts() {
  const load = (u) => new Promise((res, rej) => window.opentype.load(u, (e, f) => e ? rej(e) : res(f)));
  FONTS.gothic = await load('fonts/LeagueGothic.ttf');
}

function flatten(cmds) {
  const contours = []; let cur = null, px = 0, py = 0;
  const seg = 8;
  for (const c of cmds) {
    if (c.type === 'M') { cur = [[c.x, c.y]]; contours.push(cur); px = c.x; py = c.y; }
    else if (c.type === 'L') { cur.push([c.x, c.y]); px = c.x; py = c.y; }
    else if (c.type === 'Q') { for (let i = 1; i <= seg; i++) { const t = i / seg, u = 1 - t; cur.push([u * u * px + 2 * u * t * c.x1 + t * t * c.x, u * u * py + 2 * u * t * c.y1 + t * t * c.y]); } px = c.x; py = c.y; }
    else if (c.type === 'C') { for (let i = 1; i <= seg; i++) { const t = i / seg, u = 1 - t; cur.push([u * u * u * px + 3 * u * u * t * c.x1 + 3 * u * t * t * c.x2 + t * t * t * c.x, u * u * u * py + 3 * u * u * t * c.y1 + 3 * u * t * t * c.y2 + t * t * t * c.y]); } px = c.x; py = c.y; }
  }
  // drop the duplicate closing point
  for (const k of contours) { const a = k[0], b = k[k.length - 1]; if (Math.hypot(a[0] - b[0], a[1] - b[1]) < .01) k.pop(); }
  return contours;
}

// Lay out one line: returns {ch, x, w, polys (local coords, baseline origin), cx} per letter; size = type height (cap height ≈ 0.75*size for League Gothic)
const gcache = new Map();
export function layout(str, size, opt = {}) {
  const f = FONTS[opt.font || 'gothic'];
  const sc = size / f.unitsPerEm, track = (opt.track ?? 0.02) * size;
  let x = 0; const out = [];
  for (let i = 0; i < str.length; i++) {
    const ch = str[i], gl = f.charToGlyph(ch), adv = gl.advanceWidth * sc;
    if (ch !== ' ') {
      const key = (opt.font || 'gothic') + ch + size.toFixed(1);
      let polys = gcache.get(key);
      if (!polys) { polys = flatten(gl.getPath(0, 0, size).commands); gcache.set(key, polys); }
      const bb = gl.getBoundingBox();
      out.push({ ch, x, w: adv, polys, x0: bb.x1 * sc, x1: bb.x2 * sc, top: -bb.y2 * sc, i, size });
    }
    x += adv + track;
  }
  return { letters: out, width: x - track };
}

// Cut one letter: seed = character + index → a fixed cut edge; jit = strength of the slight rotation/offset
export function cutLetter(L, seed, amp = 1.6) {
  const k = 'cut' + seed + L.ch + L.size + L.polys.length + amp;
  let r = gcache.get(k);
  if (!r) { r = L.polys.map((p, j) => rough(p, seed * 7 + j * 13, amp, 9)); gcache.set(k, r); }
  return r;
}

// Draw one line of paper-cut letters (origin = baseline at line start). opt: col, seed, jit (degrees), gap, shadow, each(L, i) → extra transform {dx,dy,rot,s,hide}
export function drawLine(lay, x, y, opt = {}) {
  const col = opt.col || '#000', seed = opt.seed || 1, jit = opt.jit ?? 1;
  for (const L of lay.letters) {
    const e = opt.each ? opt.each(L, L.i) : null; if (e && e.hide) continue;
    const r = (hash(seed * 31 + L.i * 7.3) - .5) * jit * Math.PI / 180 * 2 + (e?.rot || 0);
    const dy = (hash(seed * 11 + L.i * 3.1) - .5) * jit * 3 + (e?.dy || 0);
    const cx = x + L.x + (L.x0 + L.x1) / 2 + (e?.dx || 0), by = y + dy;
    g.save(); g.translate(cx, by); g.rotate(r); if (e?.s) g.scale(e.s, e.s); g.translate(-(L.x0 + L.x1) / 2, 0);
    piece(cutLetter(L, seed + L.i, opt.amp ?? 1.6), e?.col || col, { gap: opt.gap, shadow: opt.shadow, shA: opt.shA });
    g.restore();
  }
}
