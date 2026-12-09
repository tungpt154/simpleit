// SWE-11 · oscilloscope-math · 1080×1920 · 24 fps. render(t) thuần theo t. Mọi vị trí xung/cột/đường trên hình tính từ data.json (= research/code, có assert).
// Phần hạ tầng ánh sáng/chữ (lớp B/T/H/A, bloom, txt, beamWrite, sub) dùng lại từ EXP-01 (cùng style); cảnh viết riêng cho tập này.
const W = 1080, H = 1920, CX = 540;
let T, K, CUES, D;
export function setTimeline(tl) { T = tl; K = tl.K; CUES = tl.cues; LK = null; }
export function setData(d) { D = d; }
export const dur = () => T.dur;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const seg = (t, a, b) => clamp((t - a) / (b - a));
const ss = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const lerp = (a, b, x) => a + (b - a) * x;
const k = n => { if (!(n in K)) throw new Error("thiếu mốc K." + n); return K[n]; };
// [[t,v,ease?],...]: tuyến tính; phần tử thứ 3 = 1 thì đoạn tới mốc đó dùng ss
const pwl = pts => t => {
  if (t <= pts[0][0]) return pts[0][1];
  for (let i = 1; i < pts.length; i++) if (t <= pts[i][0]) { const x = seg(t, pts[i - 1][0], pts[i][0]); return lerp(pts[i - 1][1], pts[i][1], pts[i][2] ? ss(x) : x); }
  return pts[pts.length - 1][1];
};
const PAL = { beam: [77, 255, 136], text: [141, 255, 176], hot: [230, 255, 236], amber: [255, 181, 71] };
const rgba = (c, a) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
// ───────── lớp ánh sáng ─────────
const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const LB = mk(W, H), LT = mk(W, H), LH = mk(W, H), LA = mk(W, H);
const gB = LB.getContext('2d'), gT = LT.getContext('2d'), gH = LH.getContext('2d'), gA = LA.getContext('2d');
const h2 = mk(540, 960), h4 = mk(270, 480), h8 = mk(135, 240);
const x2 = h2.getContext('2d'), x4 = h4.getContext('2d'), x8 = h8.getContext('2d');
let NOISE = null;
function noiseTile() {
  const c = mk(256, 256), g = c.getContext('2d'), im = g.createImageData(256, 256); let s = 12345;
  for (let i = 0; i < 256 * 256; i++) { s = (s * 1664525 + 1013904223) >>> 0; const v = (s >>> 24) & 255; im.data[i * 4] = im.data[i * 4 + 1] = im.data[i * 4 + 2] = v; im.data[i * 4 + 3] = 255; }
  g.putImageData(im, 0, 0); return c;
}
function bloom(g, L, a0, a2, a4, a8) {
  x2.clearRect(0, 0, 540, 960); x2.drawImage(L, 0, 0, 540, 960);
  x4.clearRect(0, 0, 270, 480); x4.drawImage(h2, 0, 0, 270, 480);
  x8.clearRect(0, 0, 135, 240); x8.drawImage(h4, 0, 0, 135, 240);
  g.globalCompositeOperation = 'lighter';
  g.globalAlpha = a0; g.drawImage(L, 0, 0);
  g.globalAlpha = a2; g.filter = 'blur(2px)'; g.drawImage(h2, 0, 0, W, H);
  g.globalAlpha = a4; g.filter = 'blur(4px)'; g.drawImage(h4, 0, 0, W, H);
  g.globalAlpha = a8; g.filter = 'blur(6px)'; g.drawImage(h8, 0, 0, W, H);
  g.filter = 'none'; g.globalAlpha = 1;
}
// ───────── chữ ─────────
const FAM = { mono: 'JBMono', serif: 'STIX' };
let REC = [];
function fnt(g, fam, px, it, w) {
  g.font = `${it ? 'italic ' : ''}${w || 500} ${px}px ${FAM[fam]}`;
  g.letterSpacing = fam === 'mono' ? '0.4px' : '0px'; g.textBaseline = 'alphabetic'; g.textAlign = 'left';
}
const LAY = { T: gT, A: gA, H: gH, B: gB };
// align c = tâm NÉT MỰC tại x; l = mép mực trái tại x; r = mép mực phải tại x. p = tỉ lệ ký tự đã hiện (gõ)
function txt(L, s, x, y, o = {}) {
  const g = LAY[L]; const fam = o.fam || 'mono', px = o.px || 28;
  fnt(g, fam, px, o.it, o.w);
  const m0 = g.measureText(s); const m = { l: m0.actualBoundingBoxLeft, r: m0.actualBoundingBoxRight, a: m0.actualBoundingBoxAscent, d: m0.actualBoundingBoxDescent };
  const al = o.align || 'c';
  const x0 = al === 'c' ? x - (m.r - m.l) / 2 : al === 'l' ? x + m.l : x - m.r;
  const col = o.col || PAL.text, a = (o.a ?? 1);
  const n = o.p === undefined ? s.length : Math.floor(s.length * clamp(o.p) + (o.p >= 1 ? 1 : 0));
  if (a > 0.003 && n > 0) {
    g.fillStyle = rgba(col, a); g.fillText(s.slice(0, n), x0, y);
    if (o.p !== undefined && n < s.length) {
      fnt(gH, fam, px, o.it, o.w); const pre = gH.measureText(s.slice(0, n - 1)).width;
      gH.fillStyle = rgba(PAL.hot, a * .9); gH.fillText(s[n - 1], x0 + pre, y);
    }
  }
  if (o.id) REC.push({ id: o.id, text: s, x0: x0 - m.l, y0: y - m.a, x1: x0 + m.r, y1: y + m.d, a, grp: o.grp || '' });
  return { x0, m };
}
// chữ do chùm tia viết: mỗi glyph vẽ nét viền → tô → chớp trắng. xf(i) có thể trả {dx,dy,px,hold}
function beamWrite(spans, cx, y, fam, px, t, t0, o = {}) {
  const gl = []; let tot = 0;
  for (const sp of spans) for (const ch of sp.s) { fnt(gT, fam, px, sp.it); const w = gT.measureText(ch).width; gl.push({ ch, it: sp.it, w }); tot += w; }
  const xs = []; let x = cx - tot / 2; for (const q of gl) { xs.push(x); x += q.w; }
  const stag = o.stag ?? .035, tr = o.tr ?? .28, fl = o.fl ?? .22, rev = o.rev, n = gl.length;
  gl.forEach((q, i) => {
    if (q.ch === ' ') return;
    let p; if (rev) p = 1 - seg(t, t0 + (n - 1 - i) * stag, t0 + (n - 1 - i) * stag + tr + fl); else p = seg(t, t0 + i * stag, t0 + i * stag + tr + fl);
    const f = o.xf ? o.xf(i, q) : null; const gx = xs[i] + (f ? f.dx : 0), gy = y + (f ? f.dy : 0), gp = f && f.px ? f.px : px, ga = (f && f.a !== undefined ? f.a : 1) * (o.a ?? 1);
    if (p <= 0 || ga <= 0) return;
    const sp = tr / (tr + fl), ps = clamp(p / sp), pf = seg(p, sp, 1);
    if (!f && pf < 1) { fnt(gB, fam, px, q.it); gB.save(); gB.lineWidth = 1.7; gB.lineJoin = 'round'; gB.setLineDash([Math.max(.01, ps * px * 5), 1e5]); gB.strokeStyle = rgba(PAL.beam, .95 * (1 - .5 * pf)); gB.strokeText(q.ch, gx, gy); gB.restore(); }
    if (pf > 0 || f) { fnt(gT, fam, gp, q.it); gT.fillStyle = rgba(o.col || PAL.text, ga * (f ? 1 : ss(pf))); gT.fillText(q.ch, gx, gy); if (pf < 1 && !f) { fnt(gH, fam, px, q.it); gH.fillStyle = rgba(PAL.hot, .9 * (1 - pf)); gH.fillText(q.ch, gx, gy); } }
  });
  if (o.id && !o.norec) REC.push({ id: o.id, text: spans.map(s => s.s).join(''), x0: cx - tot / 2, y0: y - px * .78, x1: cx + tot / 2, y1: y + px * .22, a: o.a ?? 1, grp: o.grp || '' });
  return { xs, gl, tot };
}
const wrap = (L, fam, px, it, s, maxw) => { const g = LAY[L]; fnt(g, fam, px, it); const w = s.split(' '), R = []; let c = ''; for (const x of w) { const nn = c ? c + ' ' + x : x; if (g.measureText(nn).width > maxw && c) { R.push(c); c = x; } else c = nn; } if (c) R.push(c); if (R.length === 2) { for (let m = maxw; m > 200; m -= 10) { const w2 = s.split(' '); let L2 = [], c2 = ''; for (const x of w2) { const nn = c2 ? c2 + ' ' + x : x; if (g.measureText(nn).width > m && c2) { L2.push(c2); c2 = x; } else c2 = nn; } if (c2) L2.push(c2); if (L2.length > 2) break; R.length = 0; R.push(...L2); } } return R; };
const fx = v => { const r = Math.round(v * 10) / 10; return Number.isInteger(r) ? String(r) : r.toFixed(1).replace('.', ','); };
