// Đông Hồ woodblock engine — adapted from the Lemo-Opuscar "ukiyoe" demo engine (MIT), see CREDITS.
// Changes vs. the base: portrait 1080×1920; giấy điệp (shell-powder paper) instead of washi; flat blocks only (no bokashi in the Đông Hồ look);
// thick carved line; 5 natural pigments; horizontal plaque + square stamp instead of a vertical Japanese slip + kanji seal.
// `?look=base` renders the same drawing with the base style's palette/paper/bokashi for the side-by-side comparison.
import { clamp, lerp, mulberry, hash, vnoise, ss, TAU } from '/core/lib.js';

export const W = 1080, H = 1920;
export const FR = { x0: 46, y0: 46, x1: 1034, y1: 1874 };
export const LOOK = new URLSearchParams(location.search).get('look') === 'base' ? 'base' : 'dh';
export const DH = LOOK === 'dh';

// Pigments. K = key block (carved line), R/Y/G/B = colour blocks. Đông Hồ: đen than tre, đỏ sỏi son, vàng hoa hòe, xanh chàm/gỉ đồng, trắng điệp (the paper).
export const PAL = DH ? {
  paper: '#eee8d6', paperD: '#ddd5bd',
  K: '#201d1b', R: '#c53a28', Y: '#e6b62b', G: '#2f7d6d', B: '#2f7d6d',
  white: '#f7f3e6', slip: '#f4eed9',
} : {
  paper: '#eee2c6', paperD: '#e2d3b0',
  K: '#231f1c', R: '#b8412f', Y: '#cf9f4a', G: '#8aa152', B: '#1d3a66',
  white: '#f6efdc', slip: '#f3e7c6', sky: '#8db0c6', skyL: '#bcd0d6', beniL: '#e3a08a',
};
export const mk = (w = W, h = H) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const hex = s => [parseInt(s.slice(1, 3), 16), parseInt(s.slice(3, 5), 16), parseInt(s.slice(5, 7), 16)];
export const rgba = (s, a = 1) => { const [r, g, b] = hex(s); return `rgba(${r},${g},${b},${a})`; };

// —— Noise field ——
function field(w, h, cell, seed) {
  const R = mulberry(seed), gw = Math.ceil(w / cell) + 2, gh = Math.ceil(h / cell) + 2, g = new Float32Array(gw * gh);
  for (let i = 0; i < g.length; i++) g[i] = R();
  const f = new Float32Array(w * h);
  for (let y = 0; y < h; y++) {
    const fy = y / cell, iy = fy | 0, ty = fy - iy, sy = ty * ty * (3 - 2 * ty);
    for (let x = 0; x < w; x++) {
      const fx = x / cell, ix = fx | 0, tx = fx - ix, sx = tx * tx * (3 - 2 * tx), o = iy * gw + ix;
      const a = g[o], b = g[o + 1], c = g[o + gw], d = g[o + gw + 1];
      f[y * w + x] = (a + (b - a) * sx) + ((c + (d - c) * sx) - (a + (b - a) * sx)) * sy;
    }
  }
  return f;
}
export function fbm(w, h, cells, seed, weights) {
  const out = new Float32Array(w * h); let tot = 0;
  cells.forEach((c, i) => { const wt = weights ? weights[i] : 1 / (i + 1); tot += wt; const f = field(w, h, c, seed + i * 101); for (let k = 0; k < out.length; k++) out[k] += f[k] * wt; });
  for (let k = 0; k < out.length; k++) out[k] /= tot;
  return out;
}

// —— Textures (built once) ——
export const TX = {};
function fibers(x, n, col, a, lw, seed, len = 60) {
  const R = mulberry(seed); x.strokeStyle = col; x.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    let px = R() * W, py = R() * H, ang = R() * TAU; const L = len * (.3 + R()), steps = 5;
    x.globalAlpha = a * (.4 + R() * .6); x.lineWidth = lw * (.5 + R()); x.beginPath(); x.moveTo(px, py);
    for (let s = 0; s < steps; s++) { ang += (R() - .5) * .9; px += Math.cos(ang) * L / steps; py += Math.sin(ang) * L / steps; x.lineTo(px, py); }
    x.stroke();
  }
  x.globalAlpha = 1;
}
export function buildTextures() {
  const hw = W >> 1, hh = H >> 1;
  // 1. paper
  {
    const c = mk(), x = c.getContext('2d');
    const w = 270, h = 480, m = fbm(w, h, [90, 30, 9, 3], 11), sm = mk(w, h), sx = sm.getContext('2d'), id = sx.createImageData(w, h);
    const [r, g, b] = hex(PAL.paper), amp = DH ? 16 : 22;
    for (let i = 0; i < w * h; i++) { const v = (m[i] - .5) * amp; id.data[i * 4] = r + v; id.data[i * 4 + 1] = g + v * .95; id.data[i * 4 + 2] = b + v * .85; id.data[i * 4 + 3] = 255; }
    sx.putImageData(id, 0, 0); x.imageSmoothingQuality = 'high'; x.drawImage(sm, 0, 0, W, H);
    if (DH) {
      // giấy điệp: dó paper brushed with a pine-needle broom — long, slightly curved streaks of lighter/darker paste
      const R = mulberry(7); x.lineCap = 'round';
      for (let i = 0; i < 170; i++) {
        const y0 = R() * H, x0 = -200 + R() * 700, len = 300 + R() * 700, sl = (R() - .5) * .5, wd = 8 + R() * 26;
        x.strokeStyle = R() < .5 ? `rgba(255,255,250,${.035 + R() * .06})` : `rgba(150,128,90,${.02 + R() * .03})`; x.lineWidth = wd;
        x.beginPath(); x.moveTo(x0, y0); x.bezierCurveTo(x0 + len * .3, y0 + len * sl + 18, x0 + len * .6, y0 + len * sl - 18, x0 + len, y0 + len * sl); x.stroke();
      }
      for (let i = 0; i < 260; i++) { // fine bristle lines inside the broom marks
        const y0 = R() * H, x0 = -60 + R() * 300, len = 300 + R() * 700, sl = (R() - .5) * .16;
        x.strokeStyle = R() < .5 ? `rgba(255,255,252,${.10 + R() * .12})` : `rgba(140,118,80,${.05 + R() * .06})`; x.lineWidth = .7 + R() * 1.3;
        x.beginPath(); x.moveTo(x0, y0); x.lineTo(x0 + len, y0 + len * sl); x.stroke();
      }
      fibers(x, 2400, '#fbf7ea', .22, 1, 7); fibers(x, 700, '#bfae88', .14, .8, 8);
      // điệp: crushed shell — small pearly flecks that catch the light
      for (let i = 0; i < 16000; i++) {
        const px = R() * W, py = R() * H, s = R() < .9 ? 1 + R() * 1.9 : 2.6 + R() * 3.8, k = R();
        x.fillStyle = k < .55 ? `rgba(255,255,255,${.45 + R() * .5})` : k < .75 ? `rgba(236,230,246,${.30 + R() * .4})` : k < .9 ? `rgba(228,243,238,${.30 + R() * .4})` : `rgba(250,232,226,${.3 + R() * .4})`;
        x.save(); x.translate(px, py); x.rotate(R() * TAU); x.beginPath(); x.moveTo(-s, -s * .45); x.lineTo(s * .9, -s * .5); x.lineTo(s, s * .55); x.lineTo(-s * .8, s * .5); x.closePath(); x.fill(); x.restore();
      }
      for (let i = 0; i < 2500; i++) { x.fillStyle = `rgba(150,130,96,${.05 + R() * .1})`; x.fillRect(R() * W, R() * H, .8 + R() * 1.4, .8 + R() * 1.4); }
      const gr = x.createRadialGradient(W / 2, H / 2, 560, W / 2, H / 2, 1250); gr.addColorStop(0, 'rgba(150,118,70,0)'); gr.addColorStop(1, 'rgba(150,112,62,.14)');
      x.fillStyle = gr; x.fillRect(0, 0, W, H);
    } else {
      fibers(x, 5200, '#fbf6e9', .30, 1, 7); fibers(x, 1500, '#c7b893', .16, .8, 8); fibers(x, 160, '#f9f3e3', .35, 1.6, 9, 140);
      const R = mulberry(5); for (let i = 0; i < 70; i++) { x.fillStyle = `rgba(150,110,60,${.03 + R() * .06})`; x.beginPath(); x.arc(R() * W, R() * H, .6 + R() * 2.2, 0, TAU); x.fill(); }
      const gr = x.createRadialGradient(W / 2, H / 2, 480, W / 2, H / 2, 1250); gr.addColorStop(0, 'rgba(160,120,60,0)'); gr.addColorStop(1, 'rgba(150,108,55,.16)');
      x.fillStyle = gr; x.fillRect(0, 0, W, H);
    }
    TX.paper = c;
  }
  // 1b. the BACK of a sheet (Engineering pages): plain dó paper without the shell coating — warmer, no flecks, long visible fibres
  {
    const c = mk(), x = c.getContext('2d');
    const w = 270, h = 480, m = fbm(w, h, [90, 30, 9, 3], 17), sm = mk(w, h), sx = sm.getContext('2d'), id = sx.createImageData(w, h);
    const [r, g, b] = hex(DH ? '#e8dcbf' : PAL.paper);
    for (let i = 0; i < w * h; i++) { const v = (m[i] - .5) * 26; id.data[i * 4] = r + v; id.data[i * 4 + 1] = g + v * .95; id.data[i * 4 + 2] = b + v * .8; id.data[i * 4 + 3] = 255; }
    sx.putImageData(id, 0, 0); x.imageSmoothingQuality = 'high'; x.drawImage(sm, 0, 0, W, H);
    fibers(x, 3600, '#f6eed8', .34, 1.2, 71, 90); fibers(x, 1200, '#b9a57c', .22, .9, 72, 80); fibers(x, 260, '#fbf5e2', .4, 1.8, 73, 200);
    const R = mulberry(75); for (let i = 0; i < 90; i++) { x.fillStyle = `rgba(150,110,60,${.03 + R() * .06})`; x.beginPath(); x.arc(R() * W, R() * H, .6 + R() * 2.4, 0, TAU); x.fill(); }
    const gr = x.createRadialGradient(W / 2, H / 2, 520, W / 2, H / 2, 1250); gr.addColorStop(0, 'rgba(160,120,60,0)'); gr.addColorStop(1, 'rgba(150,108,55,.2)');
    x.fillStyle = gr; x.fillRect(0, 0, W, H); TX.paperBack = c;
  }
  // 2. light fibres over the ink
  { const c = mk(), x = c.getContext('2d'); fibers(x, 1800, '#f4ead4', .09, .8, 21); fibers(x, 60, '#f4ead4', .13, 1.3, 22, 160); TX.fiber = c; }
  // 3. speckles where the ink did not take (used with destination-out)
  {
    const w = hw, h = hh, m = fbm(w, h, [60, 16], 31), R = mulberry(32), c = mk(w, h), x = c.getContext('2d'), id = x.createImageData(w, h);
    for (let i = 0; i < w * h; i++) { const p = .02 + .32 * Math.pow(m[i], 3.5); id.data[i * 4 + 3] = R() < p ? 90 + R() * 140 : 0; }
    x.putImageData(id, 0, 0); TX.speck = c;
  }
  // 4. wood grain
  {
    const w = W, h = H, m = fbm(w / 2, h / 2, [160, 48, 14], 41, [1, .45, .2]), c = mk(w, h), x = c.getContext('2d'), id = x.createImageData(w, h);
    const knots = [[300, 420], [760, 1300], [900, 260], [420, 1560]];
    for (let y = 0; y < h; y++) for (let X = 0; X < w; X++) {
      const i = y * w + X, mv = m[(y >> 1) * (w / 2) + (X >> 1)];
      let u = y * .028 + mv * 9 + Math.sin(X * .0031) * 1.4;
      for (const [kx, ky] of knots) { const d = Math.hypot((X - kx) * .5, y - ky); u += 2.2 * Math.exp(-d * d / 5000); }
      const f = u - Math.floor(u), d = Math.abs(f - .5) * 2, line = d > .8 ? Math.pow((d - .8) / .2, 1.6) : 0, band = .5 + .5 * Math.sin(u * .9);
      id.data[i * 4] = 24; id.data[i * 4 + 1] = 20; id.data[i * 4 + 2] = 30; id.data[i * 4 + 3] = (line * .38 + band * .18) * 255;
    }
    x.putImageData(id, 0, 0); TX.grain = c;
  }
  // 4b. rubbing marks (uneven pressure)
  {
    const c = mk(), x = c.getContext('2d'), R = mulberry(61);
    x.filter = 'blur(6px)'; x.lineCap = 'round';
    for (let i = 0; i < 200; i++) {
      const cx = R() * W, cy = R() * H, r = 30 + R() * 130, a0 = R() * TAU;
      x.strokeStyle = `rgba(0,0,0,${.05 + R() * .12})`; x.lineWidth = 12 + R() * 34; x.beginPath(); x.arc(cx, cy, r, a0, a0 + 1 + R() * 3.5); x.stroke();
    }
    for (let i = 0; i < 60; i++) {
      let px = R() * W, py = R() * H; x.strokeStyle = `rgba(0,0,0,${.04 + R() * .08})`; x.lineWidth = 16 + R() * 26; x.beginPath(); x.moveTo(px, py);
      for (let k = 0; k < 6; k++) { px += 40 + R() * 70; py += (k % 2 ? 1 : -1) * (26 + R() * 44); x.lineTo(px, py); } x.stroke();
    }
    x.filter = 'none'; TX.baren = c;
    const p = mk(), px = p.getContext('2d'); px.fillStyle = PAL.paper; px.fillRect(0, 0, W, H); px.globalCompositeOperation = 'destination-in'; px.drawImage(c, 0, 0); TX.barenPaper = p;
  }
  // 5. ink-take reveal masks, 12 levels
  {
    const w = hw, h = hh, m = fbm(w, h, [120, 40, 12, 3], 51, [1, .7, .45, .35]);
    TX.reveal = [];
    for (let k = 0; k <= 12; k++) {
      const thr = 1.35 - k / 12 * 1.75, c = mk(w, h), x = c.getContext('2d'), id = x.createImageData(w, h);
      for (let i = 0; i < w * h; i++) { const X = i % w, Y = (i / w) | 0, v = 1 - (Y / h * .75 + X / w * .25) + (m[i] - .5) * .55; id.data[i * 4 + 3] = clamp((v - thr) / .06) * 255; }
      x.putImageData(id, 0, 0); TX.reveal.push(c);
    }
  }
  TX.tmp = mk(); TX.tmp2 = mk();
}

// Make a colour block look printed: wood grain, uneven rubbing, speckles of unprinted paper
export function inkify(c, { speck = .5, grain = 0, gx = 0, gy = 0, baren = 0, bx = 0, by = 0 } = {}) {
  const x = c.getContext('2d'); x.save();
  if (grain) { x.globalCompositeOperation = 'source-atop'; x.globalAlpha = grain; x.drawImage(TX.grain, gx, gy, W, H); x.drawImage(TX.grain, gx, gy - H, W, H); }
  if (baren) { x.globalCompositeOperation = 'destination-out'; x.globalAlpha = baren; x.drawImage(TX.baren, bx, by); }
  if (speck) { x.globalCompositeOperation = 'destination-out'; x.globalAlpha = speck; x.drawImage(TX.speck, 0, 0, W, H); }
  x.restore(); return c;
}

// —— Paths and carved lines ——
export function smooth(x, p, closed = false) {
  const n = p.length; if (n < 2) return;
  if (!closed) {
    x.moveTo(p[0][0], p[0][1]);
    for (let i = 1; i < n - 1; i++) x.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2);
    x.lineTo(p[n - 1][0], p[n - 1][1]);
  } else {
    const m = i => [(p[i % n][0] + p[(i + 1) % n][0]) / 2, (p[i % n][1] + p[(i + 1) % n][1]) / 2];
    const s = m(n - 1); x.moveTo(s[0], s[1]);
    for (let i = 0; i < n; i++) { const e = m(i); x.quadraticCurveTo(p[i][0], p[i][1], e[0], e[1]); }
    x.closePath();
  }
}
export function poly(x, p) { x.moveTo(p[0][0], p[0][1]); for (let i = 1; i < p.length; i++) x.lineTo(p[i][0], p[i][1]); x.closePath(); }
export function dense(p, per = 8, closed = false) {
  const n = p.length, out = [], N = closed ? n : n - 1;
  const P = i => closed ? p[(i + n) % n] : p[clamp(i, 0, n - 1)];
  for (let i = 0; i < N; i++) {
    const a = P(i - 1), b = P(i), c = P(i + 1), d = P(i + 2);
    for (let s = 0; s < per; s++) {
      const t = s / per, t2 = t * t, t3 = t2 * t;
      out.push([.5 * (2 * b[0] + (-a[0] + c[0]) * t + (2 * a[0] - 5 * b[0] + 4 * c[0] - d[0]) * t2 + (-a[0] + 3 * b[0] - 3 * c[0] + d[0]) * t3),
      .5 * (2 * b[1] + (-a[1] + c[1]) * t + (2 * a[1] - 5 * b[1] + 4 * c[1] - d[1]) * t2 + (-a[1] + 3 * b[1] - 3 * c[1] + d[1]) * t3)]);
    }
  }
  if (!closed) out.push(p[n - 1]);
  return out;
}
// Carved line: variable-width filled stroke. Đông Hồ: thick, blunt and nearly even; base: fine and tapering.
export function carve(x, pts, w, { taper, seed = 1, jit, closed = false, per = 6, col } = {}) {
  if (taper === undefined) taper = DH ? [.06, .06] : [.25, .25];
  if (jit === undefined) jit = DH ? .14 : .22;
  const p = dense(pts, per, closed);
  // ds31: dense(closed=true) omits the repeated first vertex. Close the ribbon,
  // and use cyclic tangents at its seam; otherwise sharp rectangles lose a side.
  const ringN = p.length;
  if (closed && ringN > 1) p.push(p[0]);
  const n = p.length; if (n < 2) return;
  let L = [0]; for (let i = 1; i < n; i++) L.push(L[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]));
  const tot = L[n - 1] || 1, left = [], right = [];
  for (let i = 0; i < n; i++) {
    const a = closed ? p[(i - 1 + ringN) % ringN] : p[Math.max(0, i - 1)], b = closed ? p[(i + 1) % ringN] : p[Math.min(n - 1, i + 1)];
    let dx = b[0] - a[0], dy = b[1] - a[1]; const d = Math.hypot(dx, dy) || 1; dx /= d; dy /= d;
    const u = L[i] / tot;
    let prof = 1; if (!closed) { if (taper[0] > 0 && u < taper[0]) prof = Math.sin(u / taper[0] * Math.PI / 2); if (taper[1] > 0 && u > 1 - taper[1]) prof = Math.min(prof, Math.sin((1 - u) / taper[1] * Math.PI / 2)); }
    const ww = w * .5 * (.25 + .75 * prof) * (1 + jit * (vnoise(L[i] * .035 + seed * 13.1) - .5) * 2);
    left.push([p[i][0] - dy * ww, p[i][1] + dx * ww]); right.push([p[i][0] + dy * ww, p[i][1] - dx * ww]);
  }
  if (col) x.fillStyle = col;
  x.beginPath(); x.moveTo(left[0][0], left[0][1]); for (let i = 1; i < n; i++) x.lineTo(left[i][0], left[i][1]);
  for (let i = n - 1; i >= 0; i--) x.lineTo(right[i][0], right[i][1]); x.closePath(); x.fill();
}
export function wob(pts, amp = 2, seed = 1, f = .02) {
  return pts.map(([a, b]) => [a + (vnoise(a * f + b * f * .7 + seed * 7.3) - .5) * 2 * amp, b + (vnoise(b * f + a * f * .6 + seed * 3.1 + 50) - .5) * 2 * amp]);
}
export function line(x, pts, w = 2.6, col = PAL.K, closed = false) { x.strokeStyle = col; x.lineWidth = w; x.lineCap = 'round'; x.lineJoin = 'round'; x.beginPath(); smooth(x, pts, closed); x.stroke(); }
export function fillPath(x, pts, col, closed = true) { x.fillStyle = col; x.beginPath(); smooth(x, pts, closed); x.fill(); }

// bokashi (base look only): hand-wiped gradation, generated per pixel
export function bokashi(x, x0, y0, x1, y1, col, a0, a1, { rough = 22, seed = 3, col2, ease = 1 } = {}) {
  const X0 = Math.max(0, Math.floor(x0)), X1 = Math.min(W, Math.ceil(x1));
  const Y0 = Math.max(0, Math.floor(Math.min(y0, y1) - rough * 1.4)), Y1 = Math.min(H, Math.ceil(Math.max(y0, y1) + rough * 1.4));
  const w = X1 - X0, h = Y1 - Y0; if (w <= 0 || h <= 0) return;
  const c = mk(w, h), cx = c.getContext('2d'), id = cx.createImageData(w, h), d = id.data;
  const A = hex(col), B = hex(col2 || col);
  for (let i = 0; i < w; i++) {
    const X = X0 + i, off = (vnoise(X * .006 + seed) - .5) * 2 * rough + (vnoise(X * .03 + seed * 5) - .5) * rough * .35;
    for (let j = 0; j < h; j++) {
      const Y = Y0 + j; let u = (Y - (y0 + off)) / (y1 - y0); u = u < 0 ? 0 : u > 1 ? 1 : u; if (ease !== 1) u = Math.pow(u, ease);
      const a = a0 + (a1 - a0) * u, k = (j * w + i) * 4;
      d[k] = A[0] + (B[0] - A[0]) * u; d[k + 1] = A[1] + (B[1] - A[1]) * u; d[k + 2] = A[2] + (B[2] - A[2]) * u; d[k + 3] = a * 255;
    }
  }
  cx.putImageData(id, 0, 0); x.drawImage(c, X0, Y0);
}

// Print a layer onto the page with ink-take reveal ∈[0,1] and misregistration settling into register
export function stampLayer(dst, src, reveal = 1, reg = [0, 0], shift = [5, -4], op = 'source-over') {
  if (reveal <= 0) return;
  dst.save(); dst.globalCompositeOperation = op;
  if (reveal >= 1) { dst.drawImage(src, reg[0], reg[1]); dst.restore(); return; }
  const k = Math.min(12, Math.floor(reveal * 12.999)), t = TX.tmp, x = t.getContext('2d');
  const e = 1 - ss(clamp(reveal * 1.6)), ox = reg[0] + shift[0] * e, oy = reg[1] + shift[1] * e;
  x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'copy'; x.drawImage(src, ox, oy);
  x.globalCompositeOperation = 'destination-in'; x.drawImage(TX.reveal[k], 0, 0, W, H); x.globalCompositeOperation = 'source-over';
  dst.drawImage(t, 0, 0); dst.restore();
}

// Print a piece of immediate-mode drawing according to reveal
export function stampFn(dst, fn, reveal = 1, shift = [5, -4], op = 'source-over') {
  if (reveal <= 0) return;
  if (reveal >= 1) { dst.save(); dst.globalCompositeOperation = op; fn(dst); dst.restore(); return; }
  const t = TX.tmp2, x = t.getContext('2d'); x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, W, H);
  fn(x); stampLayer(dst, t, reveal, [0, 0], shift, op);
}

// —— Square stamp (ấn): chipped red square with a small pictogram cut out (a roof on two posts). No lettering. ——
const stampCache = {};
export function stampCanvas(size, { seed = 1, col = PAL.R } = {}) {
  const key = size + ':' + seed + col; if (stampCache[key]) return stampCache[key];
  const pad = 6, c = mk(size + pad * 2, size + pad * 2), x = c.getContext('2d'), R = mulberry(seed);
  const q = [[pad + R() * 2, pad + R() * 2], [pad + size - R() * 2, pad + R() * 2.5], [pad + size - R() * 2, pad + size - R() * 2], [pad + R() * 2.5, pad + size - R() * 2]];
  x.fillStyle = col; x.beginPath(); poly(x, q); x.fill();
  x.globalCompositeOperation = 'destination-out'; x.fillStyle = '#000'; x.strokeStyle = '#000'; x.lineCap = 'round'; x.lineJoin = 'round';
  const s = size, cx = pad + s / 2, cy = pad + s / 2;
  x.lineWidth = s * .075;
  x.beginPath(); x.moveTo(cx - s * .34, cy - s * .02); x.quadraticCurveTo(cx - s * .16, cy - s * .06, cx, cy - s * .30); x.quadraticCurveTo(cx + s * .16, cy - s * .06, cx + s * .34, cy - s * .02); x.stroke();   // curved roof
  x.beginPath(); x.moveTo(cx - s * .22, cy + s * .02); x.lineTo(cx - s * .22, cy + s * .32); x.moveTo(cx + s * .22, cy + s * .02); x.lineTo(cx + s * .22, cy + s * .32); x.stroke();      // two posts
  x.beginPath(); x.moveTo(cx - s * .30, cy + s * .34); x.lineTo(cx + s * .30, cy + s * .34); x.stroke();
  for (let i = 0; i < size * 1.4; i++) { x.globalAlpha = .2 + R() * .6; x.beginPath(); const ed = R() < .5; const px = ed ? pad + (R() < .5 ? R() * 4 : size - R() * 4) : pad + R() * size, py = ed ? pad + R() * size : pad + (R() < .5 ? R() * 4 : size - R() * 4); x.arc(px, py, .5 + R() * 1.8, 0, TAU); x.fill(); }
  for (let i = 0; i < size * 1.6; i++) { x.globalAlpha = .12 + R() * .3; x.beginPath(); x.arc(pad + R() * size, pad + R() * size, .4 + R() * 1.1, 0, TAU); x.fill(); }
  x.globalAlpha = 1; x.globalCompositeOperation = 'source-over';
  return stampCache[key] = c;
}
export function drawStamp(x, cx, cy, size, p = 1, opts = {}) {
  if (p <= 0) return;
  const c = stampCanvas(size, opts), s = p < 1 ? lerp(1.35, 1, ss(clamp(p / .55))) : 1, a = clamp(p / .35);
  x.save(); x.globalAlpha = a * .94; x.translate(cx, cy); x.rotate(opts.rot || 0); x.scale(s, s); x.globalCompositeOperation = 'multiply';
  x.drawImage(c, -c.width / 2, -c.height / 2); x.restore();
}

// —— Plaques ——
const FONT_T = DH ? "400 {s}px Alfa, NotoSansMono, NotoMath, NotoSym" : "700 {s}px NotoSerif";
export const fontT = s => FONT_T.replace('{s}', s);
export const fontB = (s, w = 700) => `${w} ${s}px NotoSerif, NotoMath, NotoSansMono, NotoSym`;   // ds59: NotoMath before NotoSansMono so → and ≠ get full-size math glyphs (Mono only supplies • then)
export const fontM = (s, w = 600) => `${w} ${s}px NotoSansMono, NotoMath, NotoSym, NotoSerif`;
// Title plaque. Đông Hồ: horizontal cream plaque, thick + thin ink border, stamp tab at the left. Base: vertical slip (stacked letters) with a pale red tab.
export function plaque(x, cx, y0, title, sub, { w = 760, stampP = 1 } = {}) {
  x.save();
  if (DH) {
    w = 760; const h = sub ? 168 : 112, x0 = cx - w / 2;
    x.fillStyle = PAL.slip; x.fillRect(x0, y0, w, h);
    x.strokeStyle = PAL.K; x.lineWidth = 7; x.strokeRect(x0, y0, w, h); x.lineWidth = 2.4; x.strokeRect(x0 + 10, y0 + 10, w - 20, h - 20);
    x.fillStyle = PAL.K; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = fontT(60); x.fillText(title, cx + 44, y0 + (sub ? 62 : h / 2 + 2));
    if (sub) { x.font = fontB(33, 700); x.fillText(sub, cx + 44, y0 + 122); }
    x.restore(); drawStamp(x, x0 + 68, y0 + h / 2, 92, stampP, { seed: 9 }); return { x0, y0, w, h };
  }
  // base: vertical slip
  const letters = [...title.replace(/ /g, ' ')], size = 46, gap = 1.08, sw = 84;
  const textH = letters.reduce((a, ch) => a + (ch === ' ' ? size * .45 : size * gap), 0), h = 54 + 14 + textH + 14, x0 = cx - sw / 2;
  x.fillStyle = PAL.slip; x.fillRect(x0, y0, sw, h);
  x.fillStyle = PAL.beniL; x.fillRect(x0, y0, sw, 54);
  x.strokeStyle = PAL.K; x.lineWidth = 3; x.strokeRect(x0, y0, sw, h); x.lineWidth = 1.2; x.strokeRect(x0 + 5, y0 + 5, sw - 10, h - 10);
  x.beginPath(); x.moveTo(x0 + 5, y0 + 54); x.lineTo(x0 + sw - 5, y0 + 54); x.stroke();
  x.fillStyle = PAL.K; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '500 22px NotoSerif'; x.fillText('1/30', cx, y0 + 28);
  let yy = y0 + 54 + 14 + size / 2; x.font = fontT(size);
  for (const ch of letters) { if (ch === ' ') { yy += size * .45; continue; } x.fillText(ch, cx, yy); yy += size * gap; }
  x.restore(); return { x0, y0, w: sw, h };
}
// Subtitle slip: cream, thick + thin border, small stamp at the left. Fully inside the platform safe zone.
export function subSlip(x, text, cy, { maxW = 880, size = 40 } = {}) {
  x.save(); x.font = fontB(size, 600);
  const words = text.split(' '); let lines = [text];
  if (x.measureText(text).width > maxW - 150) { // balanced two-line wrap
    let best = null;
    for (let k = 1; k < words.length; k++) { const a = words.slice(0, k).join(' '), b = words.slice(k).join(' '), m = Math.max(x.measureText(a).width, x.measureText(b).width); if (!best || m < best.m) best = { m, a, b }; }
    lines = [best.a, best.b];
  }
  const lh = size * 1.32, h = lines.length * lh + 44, w = Math.max(...lines.map(l => x.measureText(l).width)) + 150, cx = 500 + 0, x0 = cx - w / 2, y0 = cy - h / 2;
  x.fillStyle = PAL.slip; x.fillRect(x0, y0, w, h);
  x.strokeStyle = PAL.K; x.lineWidth = 5; x.strokeRect(x0, y0, w, h); x.lineWidth = 1.8; x.strokeRect(x0 + 8, y0 + 8, w - 16, h - 16);
  x.fillStyle = PAL.K; x.textAlign = 'center'; x.textBaseline = 'middle';
  lines.forEach((l, i) => x.fillText(l, x0 + 104 + (w - 150) / 2 - 0, y0 + 22 + lh * (i + .5) + 2));
  x.restore();
  drawStamp(x, x0 + 56, y0 + h / 2, Math.min(64, h - 30), 1, { seed: 4 });
  return { x0, y0, w, h };
}
