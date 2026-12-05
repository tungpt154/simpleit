// EXP-01 · oscilloscope-math · 1080×1920 · 24 fps. render(t) thuần theo t; mọi số trên hình tính từ data.json (= retry_sim.py).
const W = 1080, H = 1920, CX = 540;
let T, K, CUES, D, S;
export function setTimeline(tl) { T = tl; K = tl.K; CUES = tl.cues; CKF = null; HD = null; }
export function setData(d) { D = d; S = d.offered; }
export const dur = () => T.dur;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const seg = (t, a, b) => clamp((t - a) / (b - a));
const ss = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const lerp = (a, b, x) => a + (b - a) * x;
const k = n => { if (!(n in K)) throw new Error('thiếu mốc K.' + n); return K[n]; };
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
// ───────── hình học scope ─────────
// Khung scope 180–900 (tâm 540). Vùng vẽ dữ liệu 180–SX1; dải 856–900 trong khung dành cho nhãn A–E.
const PX0 = 180, PX1 = 900, SX1 = 856, PY0 = 556, PY1 = 1156, PW = PX1 - PX0, PH = PY1 - PY0;
const sx = (c, t) => PX0 + (t - c.t0) / (c.t1 - c.t0) * (SX1 - PX0);
const sy = (c, v) => PY1 - (v - c.v0) / (c.v1 - c.v0) * PH;
const TE = 44.5;
const at = (a, i) => a[Math.min(a.length - 1, Math.max(0, Math.floor(i + 1e-6)))];
let CKF = null, HD = null, HOLES = [];
function cardAl(t) { const a = ss(seg(t, k('beat7') + .1, k('beat7') + .5)) * (1 - ss(seg(t, k('stop') - .05, k('stop') + .5))); const t1 = k('b7_aws') - .2, t2 = k('beat7') + .7; return { a, t1, t2, aw: a * ss(seg(t, t1 - .2, t1 + .2)), gg: a * ss(seg(t, t2, t2 + .3)) * .6 }; }
const holeClip = g => { if (!HOLES.length) return; g.beginPath(); g.rect(0, 0, W, H); HOLES.forEach(r => g.rect(r[0] - 6, r[1] - 6, r[2] + 12, r[3] + 12)); g.clip('evenodd'); };
function camKF() {
  const full = [0, 45, 0, 2400], z5 = [0, 45, 0, 480], md = [0, 45, 0, 600], pu = [3.5, 21.5, 0, 2400], dv = [9, 20, 90, 120];
  return [[0, full], [k('b3_push0'), full], [k('b3_push1'), pu], [k('b4_15') + .6, pu], [k('beat4_end') - .5, full], [k('beat5'), full], [k('beat5') + 1.6, z5],
    [k('beat7') - .01, z5], [k('beat7') + 1.2, md], [k('run') - .01, md], [k('run') + .9, z5], [k('b8_dive0'), z5], [k('b8_dive1'), dv], [k('b8_dive2'), dv], [k('b8_dive3'), z5], [k('end'), z5]];
}
function cam(t) {
  CKF = CKF || camKF(); let i = 1; while (i < CKF.length - 1 && t > CKF[i][0]) i++;
  const [ta, a] = CKF[i - 1], [tb, b] = CKF[i]; const x = ss(seg(t, ta, tb));
  const ax = (u0, u1, w0, w1) => { const c = lerp((u0 + u1) / 2, (w0 + w1) / 2, x), s = Math.exp(lerp(Math.log(u1 - u0), Math.log(w1 - w0), x)); return [c - s / 2, c + s / 2]; };
  const [t0, t1] = ax(a[0], a[1], b[0], b[1]), [v0, v1] = ax(a[2], a[3], b[2], b[3]); return { t0, t1, v0, v1 };
}
function heads() {
  if (HD) return HD;
  HD = {
    A: pwl([[0, TE], [k('rewind'), TE], [k('rewind') + 1.5, 0, 1], [k('beat2'), 0], [k('beat2_end'), 7], [k('b3_req'), 9], [k('beat3_end'), 10], [k('b4_10'), 10], [k('b4_15'), 15], [k('beat4_end') - .4, TE, 1]]),
    B: pwl([[k('beat5') + 1.3, 9], [k('b5_4'), 15], [k('b5_335'), TE]]),
    C: pwl([[k('beat6') + .15, 9], [k('beat6_end') - .9, TE]]),
    D: pwl([[k('beat6') + .15, 9], [k('beat6_end') - .9, TE]]),
    E: pwl([[k('run') + .15, 9], [k('run') + 4.3, TE]]),
  };
  HD.start = { A: 0, B: k('beat5') + 1.3, C: k('beat6') + .15, D: k('beat6') + .15, E: k('run') + .15 };
  return HD;
}
const SER = ['A', 'B', 'C', 'D', 'E'];
function alphaOf(s, t) {                           // độ sáng từng đường theo cảnh
  const hold = seg(t, k('stop') - .4, k('stop')) * (1 - seg(t, k('run'), k('run') + .5));
  const s7 = seg(t, k('beat7') - .1, k('beat7') + .6) * (1 - seg(t, k('stop'), k('stop') + .5));
  let a = 1;
  if (s === 'A') a = 1 - .72 * ss(seg(t, k('beat5'), k('beat5') + 1.4));
  else if (s === 'B' || s === 'C' || s === 'D') a = 1 - .88 * s7 - (t >= k('beat8') ? .35 : 0);
  if (s !== 'E' && t >= k('beat9') - .3) a = (s === 'D') ? 1 : .3;
  if (s === 'A') a *= 1 - .8 * s7;
  return a;
}
// ───────── lưới ─────────
const LVV = [400, 200, 100, 50, 20, 10, 5, 2, 1, .5], LVT = [10, 5, 2, 1, .5, .2, .1];
const lvA = n => { const up = ss((n - 3) / 3), dn = ss((n - 12) / 14), fa = dn * (1 - ss((n - 90) / 60)); return up * (1 - dn) * .5 + fa * .2; };
const labLevel = (span, L) => { for (const s of L) if (span / s >= 5) return s; return L[L.length - 1]; };
const nfmt = v => (Math.abs(v - Math.round(v)) < 1e-9 ? String(Math.round(v)) : String(Math.round(v * 10) / 10).replace('.', ','));
function drawGrid(c, t, A) {
  const g = gT; g.save(); g.beginPath(); g.rect(PX0, PY0, PW, PH); g.clip(); holeClip(g);
  g.lineWidth = 1.3; g.setLineDash([1.3, 5.5]);
  for (const st of LVV) { const a = lvA((c.v1 - c.v0) / st) * A; if (a < .012) continue; g.strokeStyle = rgba(PAL.text, a);
    g.beginPath(); for (let v = Math.ceil(c.v0 / st) * st; v <= c.v1 + 1e-6; v += st) { const y = Math.round(sy(c, v)) + .5; g.moveTo(PX0, y); g.lineTo(PX1, y); } g.stroke(); }
  for (const st of LVT) { const a = lvA((c.t1 - c.t0) / st) * A; if (a < .012) continue; g.strokeStyle = rgba(PAL.text, a);
    g.beginPath(); for (let u = Math.ceil(c.t0 / st) * st; u <= c.t1 + 1e-6; u += st) { const x = Math.round(sx(c, u)) + .5; g.moveTo(x, PY0); g.lineTo(x, PY1); } g.stroke(); }
  g.restore(); g.setLineDash([]);
  if (c.v0 <= 0.0001) {                              // trục đặc + vạch 0,2 ô
    const y = Math.round(sy(c, 0)) + .5; g.strokeStyle = rgba(PAL.text, .62 * A); g.lineWidth = 1.6; g.beginPath(); g.moveTo(PX0, y); g.lineTo(PX1, y); g.stroke();
    const st = labLevel(c.t1 - c.t0, LVT) / 5; g.lineWidth = 1.2; g.beginPath(); for (let u = Math.ceil(c.t0 / st) * st; u <= c.t1 + 1e-6; u += st) { const x = Math.round(sx(c, u)) + .5; if (x >= PX0 && x <= PX1) { g.moveTo(x, y); g.lineTo(x, y - 8); } } g.stroke();
  }
  g.strokeStyle = rgba(PAL.text, .35 * A); g.lineWidth = 1.2; g.strokeRect(PX0 + .5, PY0 + .5, PW, PH);
  const lv = labLevel(c.v1 - c.v0, LVV), lt = labLevel(c.t1 - c.t0, LVT);
  if (A > .4) {
    for (let v = Math.ceil(c.v0 / lv) * lv; v <= c.v1 - lv * .3; v += lv) txt('T', nfmt(v), PX0 + 8, sy(c, v) - 8, { px: 26, align: 'l', a: .85 * A, id: 'v' + v, grp: 'grid' });
    for (let u = Math.ceil(c.t0 / lt) * lt; u <= c.t1 + 1e-6; u += lt) { const x = sx(c, u); if (x > PX0 + 12 && x < SX1 - 12) txt('T', nfmt(u), x, PY1 + 32, { px: 26, a: .85 * A, id: 't' + u, grp: 'grid' }); }
  }
  return { lv, lt };
}
// ───────── đường tải (bậc thang: giá trị giây i giữ trong [i, i+1)) ─────────
function stair(arr, ta, tb) {                       // điểm [t, v] của đường từ giây ta tới tb
  const P = []; for (let i = Math.floor(ta + 1e-9); i <= Math.floor(Math.min(tb, 44.9999)); i++) { const a = Math.max(ta, i), b = Math.min(tb, i + 1); if (b > a || (b === a && i === Math.floor(tb))) { P.push([a, arr[i]]); P.push([b, arr[i]]); } }
  return P;
}
function strokePts(g, P, c, w, col, a, dash) {
  if (P.length < 2 || a < .004) return; g.save(); g.beginPath(); g.rect(PX0, PY0, PW, PH); g.clip(); holeClip(g); g.lineCap = 'round'; g.lineJoin = 'round'; g.lineWidth = w;
  if (dash) { g.setLineDash(dash); g.strokeStyle = rgba(col, a); g.beginPath(); P.forEach(([u, v], i) => i ? g.lineTo(sx(c, u), sy(c, v)) : g.moveTo(sx(c, u), sy(c, v))); g.stroke(); }
  else for (let i = 1; i < P.length; i++) { const vert = Math.abs(P[i][0] - P[i - 1][0]) < 1e-9; g.strokeStyle = rgba(col, a * (vert ? .58 : 1)); g.beginPath(); g.moveTo(sx(c, P[i - 1][0]), sy(c, P[i - 1][1])); g.lineTo(sx(c, P[i][0]), sy(c, P[i][1])); g.stroke(); }
  g.restore();
}
const DASH = { A: null, B: null, C: [16, 8], D: [3, 7], E: null };
const WID = { A: 2.8, B: 2.3, C: 2.3, D: 2.6, E: 2.9 };
function drawSeries(s, c, t) {
  const H_ = heads(); if (t < H_.start[s] - .01) return null;
  const tau = Math.min(TE, H_[s](t)), a = alphaOf(s, t); if (a < .01 || tau <= 0) return { tau };
  const arr = S[s]; const P = stair(arr, s === 'A' ? 0 : 0, tau);
  const lo = s === 'A' ? 0 : 9;                       // B..E trùng A tới giây ~9: chỉ vẽ từ giây 8 (cùng giá trị 100)
  const Pd = s === 'A' ? P : stair(arr, 8, tau);
  strokePts(gB, Pd, c, WID[s], PAL.beam, .95 * a, DASH[s]);
  if (s === 'E') strokePts(gH, Pd, c, 1.2, PAL.hot, .45 * a);
  // đầu vẽ trắng nóng + vệt hậu quang (vẽ dưới khung hình: lấy mẫu giờ lùi)
  const sp = Math.abs(H_[s](t) - H_[s](t - .05)); const mv = sp > 1e-4 && tau < TE - 1e-6;
  if (mv) { const tr = []; for (let q = 14; q >= 0; q--) tr.push(Math.min(TE, H_[s](t - q * .012))); const Q = [];
    for (let q = 1; q < tr.length; q++) { const seg_ = stair(arr, tr[q - 1], tr[q]); strokePts(gH, seg_, c, 2.4, PAL.hot, (q / tr.length) ** 2 * .85 * a); } }
  return { tau, mv };
}
// ───────── dải chữ ─────────
const R = [1228, 1272, 1316];
function row(i, s, o = {}) { return txt('T', s, CX, R[i], { px: o.px || 28, col: o.col, a: o.a, p: o.p, id: o.id || ('r' + i), grp: 'ro' }); }
function typed(t, t0, per = .018, n = 30) { return clamp((t - t0) / (per * n)); }
function sub(g, t) {
  let c = null; for (const q of CUES) if (q.burn !== false && t >= q.t0 && t < q.t1) c = q; if (!c) return;
  const a = (c.t0 <= 0 ? 1 : ss(seg(t, c.t0, c.t0 + .12))) * (1 - ss(seg(t, c.t1 - .1, c.t1)));
  const L = c.text.replace(/ /g, ' ').split('\n'); g.setLineDash([]); g.globalCompositeOperation = 'source-over';
  const y1 = 1426;
  g.fillStyle = `rgba(1,5,3,${.72 * a})`; g.fillRect(150, 1338, 780, 102);
  g.fillStyle = `rgba(141,255,176,${.8 * a})`; g.fillRect(CX - 110, 1344, 220, 2);
  L.forEach((s, i) => { g.font = `500 40px ${FAM.serif}`; g.letterSpacing = '0px'; g.textBaseline = 'alphabetic'; g.textAlign = 'left'; const m = g.measureText(s); const x0 = CX - (m.actualBoundingBoxRight - m.actualBoundingBoxLeft) / 2; const y = y1 + (i - (L.length - 1)) * 44;
    g.fillStyle = `rgba(206,255,222,${a})`; g.fillText(s, x0, y); REC.push({ id: 'sub' + i, text: s, x0: x0 - m.actualBoundingBoxLeft, y0: y - m.actualBoundingBoxAscent, x1: x0 + m.actualBoundingBoxRight, y1: y + m.actualBoundingBoxDescent, a, grp: 'sub' }); });
}
// ───────── khung chính ─────────
export function renderFilm(g, t, o = {}) {
  REC = []; for (const q of [gB, gT, gH, gA]) { q.setTransform(1, 0, 0, 1, 0, 0); q.globalCompositeOperation = 'source-over'; q.clearRect(0, 0, W, H); q.setLineDash([]); q.globalAlpha = 1; }
  const c = cam(t), HDs = heads(); { const q = cardAl(t); HOLES = []; if (q.aw > .01) HOLES.push([180, 600, 720, 250]); if (q.gg > .01) HOLES.push([180, 940, 720, 170]);
    if (t >= k('rewind') + 1.0) { const bm = sx(c, (D.OUT_START + D.OUT_END) / 2); HOLES.push([bm - 46, PY0 + 10, 92, 36]); } }   // nền trống dưới nhãn "5 giây": đường/con trỏ không cắt chữ
  const mid = ss(seg(t, k('beat7') - .1, k('beat7') + .6)) * (1 - ss(seg(t, k('stop') + .1, k('stop') + .6)));   // đồ thị mờ sau thẻ trích
  const gridA = 1 - .86 * mid;
  const hideLab = mid > .3;
  // — cờ giả định (từ frame 0 tới hết)
  gB.strokeStyle = rgba(PAL.beam, .9); gB.lineWidth = 1.8; gB.beginPath(); gB.roundRect(180, 250, 720, 90, 8); gB.stroke();
  txt('T', 'Tình huống giả định —', CX, 289, { fam: 'serif', px: 36, w: 600, id: 'flag1', grp: 'flag', col: PAL.hot });
  txt('T', 'mô phỏng, không phải sự cố có thật', CX, 327, { fam: 'serif', px: 36, w: 600, id: 'flag2', grp: 'flag', col: PAL.hot });
  // — lưới + đèn RUN/STOP + TIME/DIV, V/DIV
  const running = !(t < k('rewind') || (t >= k('stop') && t < k('run')) || t >= k('beat9') + .2 + 0);
  const stopped = t < k('rewind') - .05 || (t >= k('stop') && t < k('run')) || t >= k('beat9');
  const lv = drawGrid(c, t, gridA);
  const lampCol = stopped ? PAL.amber : PAL.beam; const lt = stopped ? 'STOP' : 'RUN';
  txt('T', lt, 202, 536, { px: 28, col: lampCol, align: 'l', id: 'lamp', grp: 'hud', a: .95 });
  gH.fillStyle = rgba(stopped ? PAL.amber : PAL.hot, .95); gH.beginPath(); gH.arc(186, 527, 6, 0, 7); gH.fill();
  txt('T', `TIME/DIV ${nfmt(lv.lt)} s · V/DIV ${nfmt(lv.lv)}`, PX1, 536, { px: 28, align: 'r', id: 'scale', grp: 'hud', a: .9 * (1 - ss(seg(t, k('rewind') - .05, k('rewind') + .25)) * (1 - ss(seg(t, k('rewind') + .95, k('rewind') + 1.25)))) });
  // — băng lỗi 10–15 (amber)
  const bx0 = sx(c, D.OUT_START), bx1 = sx(c, D.OUT_END);
  gA.save(); gA.beginPath(); gA.rect(PX0, PY0, PW, PH); gA.clip(); holeClip(gA); gA.fillStyle = rgba(PAL.amber, .075 * (1 - .85 * mid)); gA.fillRect(bx0, PY0, bx1 - bx0, PH);
  gA.strokeStyle = rgba(PAL.amber, .65 * (1 - .85 * mid)); gA.lineWidth = 1.4; gA.setLineDash([3, 6]); gA.beginPath(); gA.moveTo(bx0, PY0); gA.lineTo(bx0, PY1); gA.moveTo(bx1, PY0); gA.lineTo(bx1, PY1); gA.stroke(); gA.restore(); gA.setLineDash([]);
  // — đường 150 (sức chứa khoẻ) khi mô hình được nêu
  const capA = ss(seg(t, k('b4_model'), k('b4_model') + .6)) * (1 - ss(seg(t, k('beat5') + .3, k('beat5') + 1.0)));
  if (capA > .01) { gT.save(); gT.beginPath(); gT.rect(PX0, PY0, PW, PH); gT.clip(); gT.strokeStyle = rgba(PAL.text, .55 * capA); gT.lineWidth = 1.6; gT.setLineDash([10, 6]); const y = sy(c, D.CAPACITY); gT.beginPath(); gT.moveTo(PX0, y); gT.lineTo(PX1, y); gT.stroke(); gT.restore(); gT.setLineDash([]);
    txt('T', String(D.CAPACITY), PX1 - 8, sy(c, D.CAPACITY) - 10, { px: 26, align: 'r', a: capA, id: 'cap', grp: 'cap' }); }
  // — mốc 100 req/s (tải bình thường) ở toàn cảnh, trước khi vặn núm
  const bl = (1 - ss(seg(t, k('beat5') - .2, k('beat5') + .3))) * (t < k('beat5') + .5 ? 1 : 0);
  if (bl > .01 && c.v0 <= 0.001 && c.v1 >= 400) { const y = Math.round(sy(c, 100)) + .5; gT.save(); gT.beginPath(); gT.rect(PX0, PY0, PW, PH); gT.clip(); holeClip(gT); gT.strokeStyle = rgba(PAL.text, .42 * bl); gT.lineWidth = 1.3; gT.setLineDash([4, 7]); gT.beginPath(); gT.moveTo(PX0, y); gT.lineTo(PX1, y); gT.stroke(); gT.restore(); gT.setLineDash([]);
    txt('T', '100 req/s', 700, y - 10, { px: 24, align: 'r', a: .8 * bl, id: 'base100', grp: 'base' }); }
  // — các đường tải
  const info = {}; for (const s of SER) info[s] = drawSeries(s, c, t);
  // — con trỏ amber (đầu vẽ của chính sách đang nói tới)
  let act = 'A'; if (t >= k('beat5')) act = 'B'; if (t >= k('beat6')) act = 'C'; if (t >= k('run')) act = 'E';
  const hA = HDs[act](t), tauC = Math.min(TE, hA), curA = (t < k('stop') || t >= k('run')) ? 1 : 0.4;
  let cursorT = tauC;
  const dv = t >= k('b8_dive0') && t < k('b8_dive3');
  if (act === 'E' && t >= k('b8_dive0')) cursorT = pwl([[k('b8_dive0'), TE], [k('b8_dive1'), 13], [k('b8_dive1') + .6, 13], [k('b8_dive2'), 17], [k('b8_dive3'), 17], [k('b8_dive3') + 1.2, TE, 1]])(t);
  if (t >= k('beat9') - 1.0) cursorT = TE;
  const curOn = !hideLab && !(act !== 'A' && t < HDs.start[act] + .02) && (t < k('beat7') || t >= k('run'));
  const val = (s, tt) => at(S[s], tt);
  const cs = act; const cv = val(cs, cursorT), cxp = sx(c, cursorT), cyp = sy(c, cv);
  if (curOn) {
    gA.save(); gA.beginPath(); gA.rect(PX0, PY0, PW, PH); gA.clip(); holeClip(gA); gA.strokeStyle = rgba(PAL.amber, .72); gA.lineWidth = 1.4; gA.setLineDash([2, 5]); gA.beginPath(); gA.moveTo(cxp, PY0); gA.lineTo(cxp, PY1); gA.stroke(); gA.restore(); gA.setLineDash([]);
    gH.fillStyle = rgba(PAL.hot, .98); gH.beginPath(); gH.arc(cxp, cyp, 5.5, 0, 7); gH.fill();
    gA.strokeStyle = rgba(PAL.amber, .9); gA.lineWidth = 1.6; gA.beginPath(); gA.arc(cxp, cyp, 10, 0, 7); gA.stroke();
  }
  // — nhãn A–E ở lề phải (xếp so le, có đường dẫn)
  if (!hideLab && t < k('end') + 1) {
    const L = []; for (const s of SER) { const inf = info[s]; if (!inf || inf.tau < 20) continue; const a = alphaOf(s, t); if (a < .15) continue; if (t >= k('beat9') - .3 && s !== 'D' && s !== 'E') continue; const v = at(S[s], Math.min(inf.tau, TE)); L.push({ s, y: sy(c, v), a }); }
    L.sort((p, q) => p.y - q.y); L.forEach(q => { q.ly = clamp(q.y, PY0 + 32, PY1 - 8); });
    for (let it = 0; it < 6; it++) { for (let i = 1; i < L.length; i++) if (L[i].ly - L[i - 1].ly < 38) L[i].ly = L[i - 1].ly + 38; const over = L.length ? L[L.length - 1].ly - (PY1 - 8) : 0; if (over > 0) for (let i = L.length - 1; i >= 0; i--) { L[i].ly -= over; if (i && L[i].ly - L[i - 1].ly >= 38) break; } }
    for (const q of L) { const inf = info[q.s]; const ex = sx(c, Math.min(inf.tau, TE));
      gB.strokeStyle = rgba(PAL.beam, .5 * q.a); gB.lineWidth = 1.2; gB.beginPath(); gB.moveTo(Math.min(ex, SX1) + 2, clamp(q.y, PY0, PY1)); gB.lineTo(SX1 + 8, q.ly - 8); gB.lineTo(SX1 + 14, q.ly - 8); gB.stroke();
      txt('T', q.s, 888, q.ly, { px: 30, a: q.a, col: q.s === 'E' ? PAL.hot : PAL.text, id: 'lab' + q.s, grp: 'lab' }); }
  }
  // — lưới 100 client (cảnh 2–3)
  const gridOn = ss(seg(t, k('beat2'), k('beat2') + .5)) * (1 - ss(seg(t, k('beat3_end') - .6, k('beat3_end'))));
  if (gridOn > .01) {
    for (let i = 0; i < D.N; i++) { const cx_ = 290 + (i % 10) * 18, cy_ = 604 + Math.floor(i / 10) * 18; const ph = ((i * 0.618) % 1);
      const simT = HDs.A(t); const pulse = Math.max(0, 1 - ((simT + ph) % 1) * 3.5);
      gB.fillStyle = rgba(PAL.beam, gridOn * (.35 + .5 * pulse)); gB.beginPath(); gB.arc(cx_, cy_, 2.2 + pulse * 1.4, 0, 7); gB.fill();
      if (pulse > .35) { gH.fillStyle = rgba(PAL.hot, gridOn * pulse * .8); gH.beginPath(); gH.arc(cx_, cy_, 1.4, 0, 7); gH.fill(); }
      const rq = ss(seg(t, k('b3_req') + (i % 10) * .02 + Math.floor(i / 10) * .03, k('b3_req') + .5 + (i % 10) * .02 + Math.floor(i / 10) * .03));
      if (rq > 0) { gA.fillStyle = rgba(PAL.amber, gridOn * rq * .85); gA.beginPath(); gA.arc(cx_ + 7, cy_ + 7, 2.4, 0, 7); gA.fill(); } }
  }
  // — khối giả định mô hình (cảnh 4): ở vùng tiêu đề (thay pseudo-code + công thức), không đè lên đồ thị
  const mA = ss(seg(t, k('b4_model'), k('b4_model') + .4)) * (1 - ss(seg(t, k('beat5') - .4, k('beat5') + .3)));
  if (mA > .01) { const lines = ['Giả định mô hình:', `khoẻ xử lý ${D.CAPACITY} req/s; quá tải (>${D.CAPACITY})`, `chỉ còn ${D.OVERLOAD_GOODPUT} req/s`];
    lines.forEach((s_, i) => txt('T', s_, CX, 404 + i * 44, { px: 30, a: mA, p: typed(t, k('b4_model') + i * .45, .02, s_.length), id: 'mod' + i, grp: 'mod', col: i ? PAL.text : PAL.hot })); }
  // — vùng tiêu đề / công thức
  titleZone(t, c);
  // — ô đọc
  readouts(t, c, info, cursorT);
  // — thẻ trích dẫn (cảnh 7)
  cards(t);
  // — nhãn đo (amber) cảnh 8–9
  measure(t, c, info);
  // ───────── hợp ánh sáng ─────────
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.fillStyle = '#010402'; g.fillRect(0, 0, W, H);
  const gr = g.createRadialGradient(CX, 900, 60, CX, 900, 1250); gr.addColorStop(0, 'rgba(11,36,18,.9)'); gr.addColorStop(.6, 'rgba(6,20,10,.55)'); gr.addColorStop(1, 'rgba(1,4,2,0)'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  bloom(g, LB, 1, .55, .5, .45); bloom(g, LA, 1, .5, .45, .35); bloom(g, LH, 1, .5, .55, .5); bloom(g, LT, 1, .12, .1, .05);
  g.globalCompositeOperation = 'source-over';
  const vg = g.createRadialGradient(CX, 960, 520, CX, 960, 1250); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.6)'); g.fillStyle = vg; g.fillRect(0, 0, W, H);
  NOISE = NOISE || noiseTile(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = .01; const ox = (Math.floor(t * 4) * 53) % 256, oy = (Math.floor(t * 4) * 97) % 256;   // hạt đổi 4 lần/giây: giữ bitrate thấp
  for (let x = -ox; x < W; x += 256) for (let y = -oy; y < H; y += 256) g.drawImage(NOISE, x, y);
  g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
  if (!o.nosub) sub(g, t);
}
export const textsAt = (g, t) => { renderFilm(g, t, {}); return REC.filter(r => r.a > .35); };
// ───────── tiêu đề, công thức ─────────
function titleZone(t, c) {
  const rw = k('rewind');
  if (t < rw + 1.1) {                                         // "Dịch vụ lỗi 5 giây" — đủ chữ từ frame 0; "5 giây" bay thành nhãn băng lỗi
    const f = ss(seg(t, rw, rw + .9)); const un = ss(seg(t, rw - .05, rw + .6));
    const bxm = sx(c, (D.OUT_START + D.OUT_END) / 2);
    const sp = [{ s: 'Dịch vụ lỗi ' }, { s: '5 giây', it: 1 }];
    const L = beamWrite(sp, CX, 440, 'serif', 66, t, -9, { id: 'title', xf: (i, q) => { if (i < 12) return { dx: 0, dy: 0, a: 1 - un }; const e = f; return { dx: (bxm - 360) * e * 1 - 0, dy: (PY0 + 30 - 440) * e, px: lerp(66, 28, e), a: 1 - ss(seg(t, rw + .7, rw + 1.0)) }; }, norec: t >= rw });
    if (t >= rw) REC.push({ id: 'title', text: 'Dịch vụ lỗi 5 giây', x0: 0, y0: 0, x1: 0, y1: 0, a: 0, grp: 'title' });
  }
  const lab = ss(seg(t, rw + .8, rw + 1.1)); if (lab > .01) txt('T', '5 giây', sx(c, (D.OUT_START + D.OUT_END) / 2), PY0 + 34, { px: 28, col: PAL.amber, a: lab * (1 - .5 * ss(seg(t, k('beat7'), k('beat7') + .5)) * (1 - ss(seg(t, k('run'), k('run') + .5)))), id: 'band5', grp: 'band' });
  // pseudo-code + công thức (cảnh 3–4)
  const t3 = k('b3_code'), tf = k('b3_formula'), out = ss(seg(t, k('b4_model') - .1, k('b4_model') + .3));
  if (t >= k('beat3') && out < .99) {
    txt('T', 'pseudo-code', CX, 377, { px: 26, a: .75 * ss(seg(t, k('beat3'), k('beat3') + .4)) * (1 - out), id: 'pc-tag', grp: 'ttl' });
    const code = 'lỗi -> thử lại ngay (không giới hạn)'; const p = seg(t, t3 - .35, t3 + 1.7);
    if (p > 0) txt('T', code, CX, 422, { px: 32, p, col: PAL.hot, a: 1 - out, id: 'code', grp: 'ttl' });
    if (t >= tf) beamWrite([{ s: 'L', it: 1 }, { s: '(' }, { s: 't', it: 1 }, { s: ') = ' + D.N + ' + ' }, { s: 'R', it: 1 }, { s: '(' }, { s: 't', it: 1 }, { s: ')' }], CX, 486, 'serif', 56, t, tf, { stag: .06, a: 1 - out, id: 'formula', grp: 'ttl' });
  }
  // suy ra từ định nghĩa (cảnh 5–6)
  const dA = ss(seg(t, k('beat5') + 1.0, k('beat5') + 1.5)) * (1 - ss(seg(t, k('beat7') - .1, k('beat7') + .3))); const dB = dA;
  if (dA > .01) {
    txt('T', 'suy ra từ định nghĩa', CX, 378, { px: 26, a: .75 * dA, id: 'der-tag', grp: 'ttl' });
    const s = `Tối đa ${3} lần thử → tối đa ${3 + 1} lần gọi/request (nếu mọi lần đều lỗi)`; const ls = wrap('T', 'serif', 36, 0, s, 700);
    ls.forEach((q, i) => txt('T', q, CX, 428 + i * 46, { fam: 'serif', px: 36, a: dA, p: typed(t, k('beat5') + 1.0 + i * .5, .014, q.length), id: 'der' + i, grp: 'ttl', col: PAL.hot }));
  }
  // kết luận (cảnh 9) + outro (cảnh 10)
  const t9 = k('b9_gh'), o10 = k('beat10');
  if (t >= t9 - .4 && t < o10) {
    txt('T', 'Khuyến nghị của mình', CX, 384, { px: 26, col: PAL.amber, a: ss(seg(t, k('b9_kn'), k('b9_kn') + .4)), id: 'kn-tag', grp: 'ttl' });
    const ls = wrap('T', 'serif', 40, 0, 'Giới hạn lần + giãn cách chưa chắc đủ → thêm ngân sách retry', 700);
    ls.forEach((q, i) => beamWrite([{ s: q }], CX, 438 + i * 50, 'serif', 40, t, t9 + i * .5, { stag: .018, id: 'rec' + i, grp: 'ttl', col: PAL.hot }));
  }
  if (t >= o10) {
    const ls = ['Follow kênh và ấn thích để', 'không bỏ lỡ video mới!'];
    ls.forEach((q, i) => beamWrite([{ s: q }], CX, 426 + i * 52, 'serif', 44, t, o10 + .1 + i * .5, { stag: .02, id: 'outro' + i, grp: 'ttl', col: PAL.hot }));
  }
}
// ───────── ô đọc ─────────
function readouts(t, c, info, cursorT) {
  const rw = k('rewind');
  const iA = Math.floor(Math.min(TE, pwlHeadA(t)) + 1e-6);
  if (t < k('beat2')) {                                 // hook + tua: giá trị tại con trỏ
    const L = at(S.A, iA); row(0, `Giây ${iA}: ${L} req/s ≈ ${fx(L / D.N)}× (mô phỏng)`, { px: 30, col: PAL.hot, id: 'hook' });
  }
  if (t >= k('beat2') && t < k('beat3')) { const s1 = `${D.N} client × 1 req/s = ${D.N * 1} req/s`; const p = typed(t, k('beat2') + .3, .02, 40);
    row(0, s1, { p, id: 'b2a' }); row(1, '(mô phỏng)', { p: seg(t, k('beat2') + 1.1, k('beat2') + 1.4), id: 'b2b' }); }
  if (t >= k('beat3') && t < k('beat4')) row(0, 'L: tải vào · R: lượt thử lại đến', { p: typed(t, k('b3_formula') + .5, .02, 34), a: ss(seg(t, k('b3_formula'), k('b3_formula') + .3)), id: 'b3a' });
  if (t >= k('beat4') && t < k('beat5')) {
    const hA = pwlHeadA(t);
    if (t < k('b4_15')) row(0, 'Giây 10: dịch vụ lỗi (5 giây) (mô phỏng)', { p: typed(t, k('b4_10'), .02, 40), id: 'b4a', col: PAL.amber });
    else row(0, 'Giây 15: dịch vụ khoẻ lại — tải vẫn tăng', { p: typed(t, k('b4_15'), .02, 40), id: 'b4a2' });
    const seq = []; for (let q = 10; q <= 15; q++) if (hA >= q - .001 + 0) seq.push(S.A[q]); if (seq.length) {
      const full = [10, 11, 12, 13, 14, 15].map(q => S.A[q]); const l1 = full.slice(0, 5).join(' → '), l2 = '→ ' + full[5] + ' req/s (mô phỏng)';
      const cnt = Math.min(6, Math.max(0, Math.floor(hA - 9 + 1e-6))); const part = full.slice(0, cnt).join(' → ');
      if (cnt <= 5) row(1, part, { id: 'b4c' }); else { row(1, l1, { id: 'b4c' }); row(2, l2, { p: seg(t, k('b4_15'), k('b4_15') + .6), id: 'b4d' }); } }
  }
  if (t >= k('beat5') + 1.3 && t < k('beat6')) {
    const pk = Math.max(...S.B), end = S.B[44];
    row(0, `B: đỉnh ${pk} req/s (${fx(pk / D.N)}×), vẫn ≈${end} sau`, { p: typed(t, k('b5_4') - .3, .02, 40), a: ss(seg(t, k('b5_4') - .4, k('b5_4'))), id: 'b5a' });
    row(1, 'khi dịch vụ khoẻ (mô phỏng)', { p: typed(t, k('b5_335') - .6, .02, 30), a: ss(seg(t, k('b5_335') - .7, k('b5_335') - .5)), id: 'b5b' });
  }
  if (t >= k('beat6') && t < k('beat7') - .2) {
    const e6 = k('beat7') - .2, f6 = (t0, n) => ({ p: typed(t, t0, .02, n), a: ss(seg(t, t0 - .1, t0 + .1)) });
    row(0, 'C: backoff ·', { ...f6(k('beat6') + .45, 12), id: 'b6a' });
    row(1, 'D: backoff + jitter —', { ...f6(k('beat6') + 2.2, 21), id: 'b6b' });
    row(2, 'vẫn kẹt ≈330 (mô phỏng)', { ...f6(k('b6_ket') - .5, 23), id: 'b6c' });
  }
  if (t >= k('run') && t < k('beat9') - .3) {
    const late = t >= k('b8_phu');
    if (!late) { row(0, 'E: backoff + jitter + ngân sách retry', { p: typed(t, k('run') + .3, .02, 40), id: 'b8a', col: PAL.hot });
      const pk = Math.max(...S.E); row(1, `→ đỉnh ${pk} req/s → về ${S.E[44]} (mô phỏng)`, { p: typed(t, k('b8_112') - .3, .02, 40), a: ss(seg(t, k('b8_112') - .35, k('b8_112') - .25)), id: 'b8b' }); }
    else { row(0, 'Phụ thuộc cách dịch vụ xử lý', { p: typed(t, k('b8_phu'), .02, 30), id: 'b8c' }); row(1, 'khi quá tải (giả định của mô hình)', { p: typed(t, k('b8_phu') + .5, .02, 36), id: 'b8d' }); }
    if (t >= k('b8_hetns')) row(2, 'Hết ngân sách = không thử lại', { p: typed(t, k('b8_hetns'), .02, 30), col: PAL.amber, id: 'b8e' });
  }
  if (t >= k('beat9') - .3) {
    const a = ss(seg(t, k('beat9') - .05, k('beat9') + .3)); const d = S.D[44] - S.E[44];
    row(0, 'Giây 44 (mô phỏng)', { a, p: typed(t, k('beat9'), .02, 20), id: 'b9a', col: PAL.amber });
    row(1, `D = ${S.D[44]} · E = ${S.E[44]} · Δ = ${d} req/s`, { a, p: typed(t, k('beat9') + .4, .02, 34), id: 'b9b', col: PAL.amber });
    if (t < k('beat10')) row(2, 'Tình huống giả định — số liệu từ mô phỏng', { a: ss(seg(t, k('b9_hay'), k('b9_hay') + .3)), p: typed(t, k('b9_hay'), .02, 42), id: 'b9c' });
    else row(2, 'Giọng đọc tạo bằng TTS (AI)', { a: ss(seg(t, k('beat10'), k('beat10') + .4)), id: 'tts', col: PAL.text });
  }
}
const pwlHeadA = t => heads().A(t);
// ───────── thẻ trích dẫn ─────────
function cards(t) {
  const { a, t1, t2, aw, gg } = cardAl(t);
  if (a < .01) return;
  const box = (y0, y1, al) => { gB.strokeStyle = rgba(PAL.beam, .85 * al); gB.lineWidth = 1.8; gB.beginPath(); gB.roundRect(180, y0, 720, y1 - y0, 8); gB.stroke(); gT.fillStyle = 'rgba(1,5,3,' + (.88 * al) + ')'; gT.globalCompositeOperation = 'source-over'; };
  // thẻ AWS (được đọc) và thẻ Google SRE (chỉ hình, nhẹ hơn)
  if (aw > .01) { gA.fillStyle = 'rgba(0,0,0,0)'; box(600, 850, aw);
    txt('T', "AWS Builders' Library:", CX, 654, { px: 28, a: aw, col: PAL.amber, id: 'aws-tag', grp: 'card' });
    const ls = wrap('T', 'serif', 42, 0, 'khi lỗi do quá tải, retry làm tăng tải có thể làm tệ hơn đáng kể', 640);
    ls.forEach((q, i) => beamWrite([{ s: q }], CX, 724 + i * 54, 'serif', 42, t, t1 + .2 + i * .6, { stag: .016, a: aw, id: 'aws' + i, grp: 'card', col: PAL.hot })); }
  if (gg > .01) { box(940, 1110, gg);
    txt('T', 'Google SRE:', CX, 990, { px: 28, a: gg, col: PAL.amber, id: 'g-tag', grp: 'card' });
    const ls = wrap('T', 'serif', 36, 0, 'retry có thể giữ backend ở trạng thái quá tải', 660);
    ls.forEach((q, i) => txt('T', q, CX, 1050 + i * 44, { fam: 'serif', px: 36, a: gg, id: 'g' + i, grp: 'card', p: typed(t, t2 + .2 + i * .4, .016, q.length) })); }
}
// ───────── đo (amber) ─────────
function measure(t, c, info) {
  const a = ss(seg(t, k('beat9'), k('beat9') + .4)); if (a < .01) return;
  const yB = sy(c, S.D[44]), yE = sy(c, S.E[44]), x = sx(c, 41.2);
  gA.save(); gA.beginPath(); gA.rect(PX0, PY0, PW, PH); gA.clip(); gA.strokeStyle = rgba(PAL.amber, .75 * a); gA.lineWidth = 1.5; gA.setLineDash([2, 5]);
  gA.beginPath(); gA.moveTo(PX0, yB); gA.lineTo(PX1, yB); gA.moveTo(PX0, yE); gA.lineTo(PX1, yE); gA.stroke(); gA.setLineDash([]);
  gA.lineWidth = 2; gA.beginPath(); gA.moveTo(x, yB + 4); gA.lineTo(x, yE - 4); gA.moveTo(x - 7, yB + 4); gA.lineTo(x + 7, yB + 4); gA.moveTo(x - 7, yE - 4); gA.lineTo(x + 7, yE - 4); gA.stroke(); gA.restore();
  txt('T', `Δ = ${S.D[44] - S.E[44]}`, x - 24, (yB + yE) / 2 + 8, { px: 30, align: 'r', col: PAL.amber, a, id: 'delta', grp: 'meas' });
  txt('T', String(S.D[44]), PX1 + 36, yB + 10, { px: 26, col: PAL.amber, a: a * 0, id: 'mB' });
}
// ───────── sự kiện âm thanh ─────────
export function buildEvents() {
  const E = []; const H_ = heads();
  E.push({ t: .05, type: 'blip', v: .8 });
  E.push({ t: k('rewind'), type: 'relay' }, { t: k('rewind') + .05, type: 'rewind', d: 1.5 });
  for (let i = 0; i < 10; i++) E.push({ t: k('beat2') + .3 + i * .42, type: 'blip', v: .5 });
  for (let i = 0; i < 12; i++) E.push({ t: k('b3_formula') + .05 + i * .06, type: 'tick' });
  for (let i = 0; i < 20; i++) E.push({ t: k('b3_code') - .35 + i * .08, type: 'tick' });
  E.push({ t: k('b3_req'), type: 'dup' });
  E.push({ t: k('b4_10'), type: 'fail' }, { t: k('b4_15'), type: 'recover' });
  for (let q = 11; q <= 15; q++) E.push({ t: k('b4_10') + (q - 10) * (k('b4_15') - k('b4_10')) / 5, type: 'step', n: q - 10 });
  E.push({ t: k('beat5'), type: 'dive', d: 1.6 });
  for (let i = 0; i < 5; i++) E.push({ t: k('beat5') + .1 + i * .28, type: 'knob' });
  E.push({ t: k('b5_4'), type: 'peak' }, { t: k('b5_335'), type: 'ding', v: .6 });
  E.push({ t: k('beat6') + .15, type: 'sweep' }, { t: k('b6_330') + .1, type: 'ding', v: .5 });
  E.push({ t: k('beat7') + .1, type: 'pull' }, { t: k('b7_aws'), type: 'ding', v: .5 });
  E.push({ t: k('stop'), type: 'stop' }, { t: k('run'), type: 'run' });
  E.push({ t: k('b8_dive0'), type: 'dive', d: 1.1 }, { t: k('b8_dive3'), type: 'pull' }, { t: k('b8_112'), type: 'peak' });
  for (let i = 0; i < 4; i++) E.push({ t: k('b8_dive0') + .1 + i * .25, type: 'knob' });
  E.push({ t: k('b8_hetns'), type: 'ding', v: .5 });
  E.push({ t: k('beat9') + .02, type: 'lock' }, { t: k('beat10') + .1, type: 'ding', v: .7 });
  // tín hiệu nghe được: tần số theo giá trị tải tại đầu vẽ (cùng mảng với hình)
  const tone = (s, t0, t1) => { const pts = []; for (let t = t0; t <= t1; t += 1 / 12) pts.push([+t.toFixed(3), 110 * Math.sqrt(at(S[s], Math.min(TE, H_[s](t))) / D.N)]); E.push({ t: t0, type: 'tone', s, pts }); };
  tone('A', k('beat2'), k('beat4_end')); tone('B', H_.start.B, k('b5_335')); tone('C', H_.start.C, k('beat6_end') - .9); tone('E', H_.start.E, H_.start.E + 4.15);
  return E;
}
export const subs = () => CUES.map(c => ({ t0: c.t0, t1: c.t1, text: c.text.replace(/ /g, ' ') }));
