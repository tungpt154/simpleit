// art.js — ALG-07 (paper-popup): giấy cắt vẽ bằng Canvas2D. Mọi vật là thẻ phẳng viền trắng; kích thước thật tính bằng mét (PPM điểm ảnh/mét).
import { mulberry, TAU } from './lib.js';
import { cv, finishCut, sh, blob, crescent, paperFill, INK, GRAIN, rr } from './paper.js';

export const PPM = 5200;
export const FONT = '"Baloo 2"';
export const COL = { t1: '#e8554a', t2: '#ffd23f', t3: '#5aa9e6', tx: '#c9c2b4', kraft: '#e8a05a', kraftS: '#c07a3a', kraftD: '#7a4a26', blue: '#4fa3c7', blueS: '#2f7fa6', cream: '#fff6e0' };
const TOKCOL = { 1: COL.t1, 2: COL.t2, 3: COL.t3, x: COL.tx };

// item = { c, w, h, ax, ay }: the canvas (with white border) and its size in metres; the anchor is the bottom centre of the art (ay = 1 - …)
export function cut(wm, hm, draw, o = {}) {
  const b = o.border ?? 11, pad = b + 10, W = Math.ceil(wm * PPM + 2 * pad), H = Math.ceil(hm * PPM + 2 * pad);
  const art = cv(W, H), x = art.getContext('2d'); x.translate(pad, pad); draw(x, wm * PPM, hm * PPM);
  const c = finishCut(art, b, { grainA: o.grainA ?? .8 });
  const ay = o.mid ? .5 : (pad + hm * PPM) / H;
  return { c, w: W / PPM, h: H / PPM, ax: .5, ay };
}
const lw = 7, lw2 = 4;
const outline = (x, fill, w = lw) => sh(x, fill, w);

// ---------- numbered plate ("thẻ") ----------
export function token(n, d = .036) {
  const col = TOKCOL[n] ?? COL.tx, D = d * PPM, label = n === 'x' ? 'x' : String(n);
  return cut(d, d, (x, w, h) => {
    const r = w / 2;
    x.beginPath(); x.arc(r, r, r - 3, 0, TAU); outline(x, col, lw);
    crescent(x, () => { x.beginPath(); x.arc(r, r, r - 3, 0, TAU); }, 'rgba(90,50,20,.22)', -r * .10, -r * .12, 'rgba(0,0,0,0)');
    x.beginPath(); x.arc(r, r, r * .78, 0, TAU); x.lineWidth = lw2; x.strokeStyle = 'rgba(58,42,36,.55)'; x.stroke();
    x.fillStyle = INK; x.textAlign = 'center'; x.textBaseline = 'alphabetic'; x.font = `800 ${Math.round(r * 1.25)}px ${FONT}`;
    x.fillText(label, r, r + r * .43);
  }, { mid: true });
}
// small badge for the graph (traversal order)
export function badge(n, col, d = .0165) {
  return cut(d, d, (x, w) => {
    const r = w / 2; x.beginPath(); x.arc(r, r, r - 3, 0, TAU); outline(x, col, 5);
    x.fillStyle = INK; x.textAlign = 'center'; x.font = `800 ${Math.round(r * 1.25)}px ${FONT}`; x.fillText(String(n), r, r + r * .43);
  }, { mid: true, border: 7 });
}

// ---------- the stack box: open at the top, floor, two walls ----------
export function stackBox() {
  const w = .068, h = .134;
  return cut(w, h, (x, W, H) => {
    rr(x, 0, 0, W, H, 18); outline(x, COL.kraft, lw);
    const wall = W * .15, floor = H * .06;
    rr(x, wall, 8, W - 2 * wall, H - floor - 8, 8); outline(x, COL.kraftD, lw2 + 1);
    x.save(); rr(x, wall, 8, W - 2 * wall, H - floor - 8, 8); x.clip();
    x.fillStyle = 'rgba(0,0,0,.18)'; x.fillRect(wall, 8, 14, H); x.restore();
    x.beginPath(); x.moveTo(8, H * .5); x.lineTo(W * .08, H * .5); x.moveTo(W - 8, H * .5); x.lineTo(W * .92, H * .5); x.lineWidth = 3; x.strokeStyle = 'rgba(58,42,36,.4)'; x.stroke();
    // down-arrow "vào / ra" tab on top
    x.fillStyle = INK; for (const sx of [wall * .5, W - wall * .5]) { x.beginPath(); x.moveTo(sx - 9, 22); x.lineTo(sx + 9, 22); x.lineTo(sx, 40); x.closePath(); x.fill(); }
  });
}
// ---------- the queue tunnel: two rails, open in front, arrows pointing left (front of the line) ----------
export function tunnel(L = .27, h = .058) {
  return cut(L, h, (x, W, H) => {
    rr(x, 0, 0, W, H, 16); outline(x, COL.blue, lw);
    const rail = H * .22; rr(x, 14, rail, W - 28, H - 2 * rail, 8); outline(x, COL.blueS, lw2 + 1);
    x.save(); rr(x, 14, rail, W - 28, H - 2 * rail, 8); x.clip(); x.fillStyle = 'rgba(0,0,0,.22)'; x.fillRect(14, rail, W, 12); x.restore();
    x.strokeStyle = 'rgba(255,255,255,.75)'; x.lineWidth = 6; x.lineCap = 'round'; x.lineJoin = 'round';
    for (let i = 0; i < 7; i++) { const cx = W * (.12 + i * .13), cy = rail * .5; x.beginPath(); x.moveTo(cx + 9, cy - 8); x.lineTo(cx - 5, cy); x.lineTo(cx + 9, cy + 8); x.stroke(); }
    for (let i = 0; i < 7; i++) { const cx = W * (.12 + i * .13), cy = H - rail * .5; x.beginPath(); x.moveTo(cx + 9, cy - 8); x.lineTo(cx - 5, cy); x.lineTo(cx + 9, cy + 8); x.stroke(); }
  });
}
// ---------- rack of three slots (list) and a rail (deque) ----------
export function rack(col = COL.blue, colS = COL.blueS, L = .17, h = .052) {
  return cut(L, h, (x, W, H) => {
    rr(x, 0, 0, W, H, 14); outline(x, col, lw);
    const sl = H * .8, gap = (W - 3 * sl) / 4;
    for (let i = 0; i < 3; i++) { rr(x, gap + i * (sl + gap), (H - sl) / 2, sl, sl, 10); outline(x, colS, lw2); }
  });
}
// ---------- graph card (A→B, A→C, B→D, C→E) ----------
export const GNODE = { A: [.5, .14], B: [.27, .5], C: [.73, .5], D: [.27, .86], E: [.73, .86] };
export function graphCard(S = .25) {
  return cut(S, S, (x, W, H) => {
    rr(x, 0, 0, W, H, 22); outline(x, '#fffaf0', lw);
    x.save(); rr(x, 0, 0, W, H, 22); x.clip(); x.fillStyle = 'rgba(120,90,200,.07)'; for (let i = 1; i < 6; i++) { x.fillRect(0, H * i / 6, W, 2); x.fillRect(W * i / 6, 0, 2, H); } x.restore();
    const P = k => [GNODE[k][0] * W, GNODE[k][1] * H], R = W * .085;
    x.lineCap = 'round'; x.lineJoin = 'round';
    for (const [a, b] of [['A', 'B'], ['A', 'C'], ['B', 'D'], ['C', 'E']]) {
      const [ax, ay] = P(a), [bx, by] = P(b), d = Math.hypot(bx - ax, by - ay), ux = (bx - ax) / d, uy = (by - ay) / d, sx = ax + ux * R, sy = ay + uy * R, ex = bx - ux * (R + 6), ey = by - uy * (R + 6);
      x.beginPath(); x.moveTo(sx, sy); x.lineTo(ex, ey); x.lineWidth = 8; x.strokeStyle = INK; x.stroke();
      x.beginPath(); x.moveTo(ex, ey); x.lineTo(ex - ux * 22 - uy * 13, ey - uy * 22 + ux * 13); x.lineTo(ex - ux * 22 + uy * 13, ey - uy * 22 - ux * 13); x.closePath(); x.fillStyle = INK; x.fill();
    }
    for (const k of 'ABCDE') {
      const [px, py] = P(k); x.beginPath(); x.arc(px, py, R, 0, TAU); outline(x, '#b8a2ee', lw);
      x.fillStyle = INK; x.textAlign = 'center'; x.font = `800 ${Math.round(R * 1.2)}px ${FONT}`; x.fillText(k, px, py + R * .43);
    }
  });
}
// ---------- word cards and boxes for the "behaviour" spread ----------
export function wordCard(s, col, w = .074, h = .03) {
  return cut(w, h, (x, W, H) => { rr(x, 0, 0, W, H, 14); outline(x, col, lw); x.fillStyle = INK; x.textAlign = 'center'; x.font = `800 ${Math.round(H * .62)}px ${FONT}`; x.fillText(s, W / 2, H * .5 + H * .21); });
}
export function bigBox(s, col, colS, w = .11, h = .085) {
  return cut(w, h, (x, W, H) => {
    rr(x, 0, 0, W, H, 16); outline(x, col, lw);
    rr(x, W * .08, H * .12, W * .84, H * .76, 10); outline(x, colS, lw2);
    x.fillStyle = INK; x.textAlign = 'center'; x.font = `800 ${Math.round(H * .34)}px ${FONT}`; x.fillText(s, W / 2, H * .5 + H * .12);
  });
}

// ---------- scenery ----------
export function hill(w, h, c1, c2, seed, bumps = 2) {
  return cut(w, h, (x, W, H) => {
    const R = mulberry(seed); x.beginPath(); x.moveTo(0, H);
    const n = 24; for (let i = 0; i <= n; i++) { const u = i / n; x.lineTo(u * W, H - H * (Math.sin(u * Math.PI) ** .8) * (.78 + .22 * Math.sin(u * TAU * bumps + R() * 2))); }
    x.lineTo(W, H); x.closePath(); outline(x, c1, lw);
    crescent(x, () => { x.beginPath(); x.moveTo(0, H); for (let i = 0; i <= n; i++) { const u = i / n; x.lineTo(u * W, H - H * (Math.sin(u * Math.PI) ** .8) * (.78 + .22 * Math.sin(u * TAU * bumps))); } x.lineTo(W, H); x.closePath(); }, c2, -W * .02, -H * .05, c1);
  });
}
export function roundTree(h, c1, c2, seed) {
  return cut(h * .6, h, (x, W, H) => {
    x.beginPath(); x.rect(W * .44, H * .55, W * .12, H * .45); outline(x, '#8a5a34', 5);
    blob(x, W / 2, H * .34, W * .46, H * .34, .05, seed); outline(x, c1, lw);
    crescent(x, () => blob(x, W / 2, H * .34, W * .46, H * .34, .05, seed), c2, -W * .04, -H * .04, c1);
  });
}
export function flower(h, col, seed) {
  return cut(h * .6, h, (x, W, H) => {
    x.beginPath(); x.moveTo(W / 2, H); x.quadraticCurveTo(W * .45, H * .6, W / 2, H * .4); x.lineWidth = 6; x.strokeStyle = '#3f8f3a'; x.stroke();
    for (let i = 0; i < 5; i++) { const a = i / 5 * TAU; x.beginPath(); x.arc(W / 2 + Math.cos(a) * W * .22, H * .3 + Math.sin(a) * W * .22, W * .2, 0, TAU); outline(x, col, 4); }
    x.beginPath(); x.arc(W / 2, H * .3, W * .13, 0, TAU); outline(x, '#ffd23f', 4);
  }, { border: 8 });
}
export function cloud(w, seed) {
  return cut(w, w * .5, (x, W, H) => { x.beginPath(); x.moveTo(W * .1, H * .9); x.arc(W * .25, H * .62, H * .3, Math.PI * .9, Math.PI * 1.9); x.arc(W * .5, H * .38, H * .36, Math.PI * 1.1, Math.PI * 1.95); x.arc(W * .76, H * .6, H * .3, Math.PI * 1.2, Math.PI * .1); x.closePath(); outline(x, '#ffffff', 5); }, { border: 9 });
}

// ---------- page art (portrait page 0.30 × 0.36 m → PW×PH px) ----------
export const PW = 1536, PH = 1843;
export const gx = (xm, BW) => (xm / BW + .5) * PW, gz = (zm, BD) => zm / BD * PH;
function page(fn) { const c = cv(PW, PH), x = c.getContext('2d'); fn(x); x.save(); x.globalAlpha = .7; x.fillStyle = x.createPattern(GRAIN, 'repeat'); x.fillRect(0, 0, PW, PH); x.restore(); return c; }
function grad(x, stops) { const g = x.createLinearGradient(0, 0, 0, PH); stops.forEach(([o, c]) => g.addColorStop(o, c)); x.fillStyle = g; x.fillRect(0, 0, PW, PH); }
function dotsOn(x, seed, n, cols, r0 = 5, r1 = 11) { const R = mulberry(seed); for (let i = 0; i < n; i++) { x.beginPath(); x.arc(R() * PW, R() * PH, r0 + R() * (r1 - r0), 0, TAU); x.fillStyle = cols[(R() * cols.length) | 0]; x.fill(); } }
function stripes(x, n = 9, a = .08) { for (let i = 0; i < n; i++) { x.fillStyle = i % 2 ? `rgba(255,255,255,${a})` : `rgba(0,0,0,${a * .5})`; x.fillRect(0, PH * i / n, PW, PH / n); } }
function softClouds(x, seed, n = 6) { const R = mulberry(seed); for (let i = 0; i < n; i++) { const cx = R() * PW, cy = PH * (.1 + R() * .5), w = 180 + R() * 240; x.fillStyle = 'rgba(255,255,255,.55)'; for (let k = 0; k < 5; k++) { x.beginPath(); x.ellipse(cx + (k - 2) * w * .22, cy - Math.sin(k / 4 * Math.PI) * w * .12, w * .2, w * .13, 0, 0, TAU); x.fill(); } } }
// slot rings (where finished tokens are placed), on the ground page
function rings(x, BW, BD, zc, xs, r = .0205, col = 'rgba(58,42,36,.5)') {
  for (const xm of xs) { x.beginPath(); x.ellipse(gx(xm, BW), gz(zc, BD), r / BW * PW, r / BD * PH * .5, 0, 0, TAU); x.lineWidth = 7; x.setLineDash([22, 16]); x.strokeStyle = col; x.stroke(); x.setLineDash([]); }
}
export function pages(BW, BD) {
  const P = {};
  P.sky0 = page(x => { grad(x, [[0, '#bfe3d4'], [.7, '#dff2d9'], [1, '#eef8dd']]); });
  P.ground0 = page(x => { grad(x, [[0, '#86c763'], [1, '#a2d77c']]); stripes(x, 10, .06); dotsOn(x, 5, 160, ['#ffffff', '#ffe066', '#ff9ec1']); rings(x, BW, BD, .285, [-.05, 0, .05]); });
  P.sky1 = page(x => { grad(x, [[0, '#fbd9a0'], [.75, '#fde9c4'], [1, '#fff3da']]); });
  P.ground1 = page(x => { grad(x, [[0, '#e9b56c'], [1, '#f3cd8e']]); stripes(x, 8, .06); dotsOn(x, 9, 200, ['#fff3d0', '#c9792e', '#f2c14e']); });
  P.sky2 = page(x => { grad(x, [[0, '#d9cbf3'], [.75, '#eee6fb'], [1, '#f7f2fd']]); });
  P.ground2 = page(x => { grad(x, [[0, '#b9a4e6'], [1, '#d3c4f1']]); stripes(x, 9, .06); dotsOn(x, 19, 180, ['#ffffff', '#ffd9f0', '#8d79d6']); });
  P.sky3 = page(x => { grad(x, [[0, '#b9e3dc'], [.75, '#dff3ee'], [1, '#f1faf6']]); });
  P.ground3 = page(x => { grad(x, [[0, '#9fd6c8'], [1, '#bfe6da']]); stripes(x, 9, .06); dotsOn(x, 23, 150, ['#ffffff', '#e8f8f2', '#6fb9a6']); });
  return P;
}
