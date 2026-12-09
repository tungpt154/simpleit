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
const R = [1228, 1272, 1316];
function row(i, s, o = {}) { if (o.p !== undefined && o.p <= 0) return null; return txt('T', s, CX, o.y ?? R[i], { px: o.px || 30, fam: o.fam || 'mono', col: o.col, a: o.a, p: o.p, id: o.id || ('r' + i), grp: 'ro' }); }
function typed(t, t0, per = .018, n = 30) { return clamp((t - t0) / (per * n)); }
function sub(g, t) {
  let c = null; for (const q of CUES) if (q.burn !== false && t >= q.t0 && t < q.t1) c = q; if (!c) return;
  const a = (c.t0 <= 0 ? 1 : ss(seg(t, c.t0, c.t0 + .12))) * (1 - ss(seg(t, c.t1 - .1, c.t1)));
  const L = c.text.replace(/ /g, ' ').split('\n'); g.setLineDash([]); g.globalCompositeOperation = 'source-over';
  const y1 = 1426;
  g.fillStyle = `rgba(1,5,3,${.72 * a})`; g.fillRect(150, 1338, 780, 102);
  g.fillStyle = `rgba(141,255,176,${.8 * a})`; g.fillRect(CX - 110, 1344, 220, 2);
  L.forEach((s, i) => { g.font = `500 40px ${FAM.serif}`; g.letterSpacing = '0px'; g.textBaseline = 'alphabetic'; g.textAlign = 'left'; const m = g.measureText(s); const x0 = CX - (m.actualBoundingBoxRight - m.actualBoundingBoxLeft) / 2; const y = y1 + (i - (L.length - 1)) * 44 - (L.length === 1 ? 22 : 0);
    g.fillStyle = `rgba(206,255,222,${a})`; g.fillText(s, x0, y); REC.push({ id: 'sub' + i, text: s, x0: x0 - m.actualBoundingBoxLeft, y0: y - m.actualBoundingBoxAscent, x1: x0 + m.actualBoundingBoxRight, y1: y + m.actualBoundingBoxDescent, a, grp: 'sub' }); });
}

// ───────── mốc thời gian ─────────
const kd = (n, f) => (n in K ? K[n] : f);                 // mốc có thể thiếu → dự phòng
const B2OFF = [.15, 1.5, 3.2];                               // ba xung của "Tạm thời" (lỗi, lỗi, thành công) so với b2_trans
function ta4() { const u = kd('b4_up', K.beat4 + 2.4); return [u, u + .5, u + 1, u + 1.5, u + 2, kd('b4_ceil', K.beat4 + 4.6) + .1]; }
function ta5() { return [kd('b5_fail', K.beat5 + 2), kd('b5_1', K.beat5 + 3.6), kd('b5_3', K.beat5 + 4), kd('b5_7', K.beat5 + 4.4), kd('b5_15', K.beat5 + 4.8)]; }
const B_ = n => k('beat' + n), E_ = n => k('beat' + n + '_end');
let LK = null;
// ───────── hình học ─────────
const PX0 = 180, PX1 = 900, PY0 = 556, PY1 = 1150, XA = 210, XB = 880;
const LAY_A = { Y: [668, 796, 924], ph: 50, sumY: 1136 }, LAY_B = { Y: [800, 1000, 1100], ph: 90, sumY: 1136 }, LAY_C = { Y: [900, 900, 900], ph: 150, sumY: 1136 };
const lkf = () => [[0, LAY_A], [B_(2) - .35, LAY_A], [B_(2) + .15, LAY_B], [B_(4) - .3, LAY_B], [B_(5) - .01, LAY_A], [B_(7) - .3, LAY_A], [B_(7) + .3, LAY_C], [B_(9), LAY_C]];
function layout(t) {
  LK = LK || lkf(); let i = 1; while (i < LK.length - 1 && t > LK[i][0]) i++;
  const [ta, a] = LK[i - 1], [tb, b] = LK[i]; const x = ss(seg(t, ta, tb));
  return { Y: a.Y.map((y, j) => lerp(y, b.Y[j], x)), ph: lerp(a.ph, b.ph, x), sumY: lerp(a.sumY, b.sumY, x) };
}
// cửa sổ thời gian [0, b]: log-nội suy
const winKF = () => [[0, 4], [B_(3) - .3, 4], [B_(3), 3.6], [B_(5) - .01, 3.6], [B_(5), 16.5], [kd('b6_jit', B_(6)) - .1, 16.5], [kd('b6_jit', B_(6)) + 1.7, 6.5], [B_(7) - .2, 6.5], [B_(7) + .5, 130], [B_(8) - .2, 130], [B_(8) + .5, 16.5], [E_(9), 16.5]];
let WK = null;
function winB(t) {
  WK = WK || winKF(); let i = 1; while (i < WK.length - 1 && t > WK[i][0]) i++;
  const [ta, a] = WK[i - 1], [tb, b] = WK[i]; const x = ss(seg(t, ta, tb)); return Math.exp(lerp(Math.log(a), Math.log(b), x));
}
const xOf = (s, wb) => XA + s / wb * (XB - XA);
const iv = (t, a, b, f = .3) => (a <= 0 ? 1 : ss(seg(t, a, a + f))) * (1 - ss(seg(t, b - f, b)));
// kênh nào hiện lúc nào (từ đầu nhịp tới đầu nhịp sau, để chồng mờ qua khoảng lặng)
const chOn = (i, t) => {
  const r = [[[0, B_(4)]], [[0, B_(4)], [B_(5), B_(7)]], [[0, B_(2)], [B_(5), B_(7)]], [[0, B_(2)], [B_(5), B_(7)]]][i === 0 ? 0 : i];
  if (i === 0) return Math.max(iv(t, 0, B_(4)), iv(t, B_(5), B_(9)));
  if (i === 1) return Math.max(iv(t, 0, B_(4)), iv(t, B_(5), B_(7)));
  return Math.max(iv(t, 0, B_(2)), iv(t, B_(5), B_(7)));      // i=2 hoặc 3 (3 = kênh tải)
};
const flagA = t => Math.max(iv(t, 0, B_(2)), iv(t, B_(4), B_(9)));        // huy hiệu "Ví dụ giả định": nhịp 1 và 4–8
const plotA = t => iv(t, B_(4) - .05, B_(5) - .02) * 1;                    // đồ thị cột (nhịp 4)
const fanA = t => iv(t, B_(9) - .05, T.dur + 1, .4);                        // họ đường trần (nhịp 9 → hết)
const nfmt = v => (Math.abs(v - Math.round(v)) < 1e-9 ? String(Math.round(v)) : String(Math.round(v * 10) / 10));
const LVT = [50, 20, 10, 5, 2, 1, .5, .2, .1], LV_ALL = [20, 10, 5, 2, 1, .5, .2, .1];
const lvA = n => { const up = ss((n - 3) / 3), dn = ss((n - 12) / 14); return up * (1 - dn) * .5 + dn * (1 - ss((n - 90) / 60)) * .2; };
const labLevel = span => { for (const s of LVT) if (span / s >= 5) return s; return .1; };
// ───────── xung ─────────
function line(g, x0, y0, x1, y1, w, col, a) { if (a < .004) return; g.strokeStyle = rgba(col, a); g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); }
function dot(g, x, y, r, col, a) { if (a < .004) return; g.fillStyle = rgba(col, a); g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
// xung: i=kênh, s=giây (toạ độ cửa sổ), ta=lúc hiện, h=tỉ lệ cao, a=độ sáng nền
function pulse(i, s, ta, t, wb, L, o = {}) {
  const grow = seg(t, ta, ta + .14); if (grow <= 0) return; const x = xOf(s, wb); if (x < XA - 3 || x > XB + 3) return;
  const y = L.Y[i], h = L.ph * (o.h ?? 1) * ss(grow), a = (o.a ?? 1) * chOn(i, t), fl = Math.exp(-(t - ta) / .38) * (o.fl ?? 1);
  line(gB, x, y, x, y - h, 3.2, o.col || PAL.beam, .95 * a * (o.dim ?? 1), o.dash);
  line(gH, x, y, x, y - h, 1.6, PAL.hot, a * .85 * fl);
  dot(gH, x, y - h, 4.6, PAL.hot, a * (.5 + .5 * fl) * (o.dim ?? 1)); if (fl > .2) dot(gH, x, y - h, 9 * fl, PAL.hot, a * .25 * fl);
}
const SU = 26;                                               // 1 xung trùng = 26 px cột tải (tối đa 4 xung trùng ở nhịp 6)
function sumSpike(L, x, n, a) { const u = SU; line(gB, x, L.sumY, x, L.sumY - u * n, 4, PAL.beam, .95 * a); dot(gH, x, L.sumY - u * n, 4.6, PAL.hot, a * .9); }
// vạch hổ phách dọc đánh dấu "trùng nhau": cắt bỏ các đoạn đi qua nhãn kênh (chừa ≥ 12 px)
function ambLine(x, y0, y1, a, L) {
  const boxes = []; for (let i = 0; i < 3; i++) if (x < 352) boxes.push([L.Y[i] - L.ph - 22 - 26 - 12, L.Y[i] - L.ph - 22 + 8 + 12]);
  if (x < 270) boxes.push([L.sumY - 4 * SU - 38 - 26 - 12, L.sumY - 4 * SU - 38 + 8 + 12]);
  boxes.sort((p, q) => p[0] - q[0]); let y = y0;
  for (const [b0, b1] of boxes) { if (b1 <= y || b0 >= y1) continue; if (b0 > y) line(gA, x, y, x, b0, 1.3, AMB, a); y = Math.max(y, b1); }
  if (y < y1) line(gA, x, y, x, y1, 1.3, AMB, a);
}
// ───────── khung scope ─────────
function frame(t, L, wb) {
  gB.strokeStyle = rgba(PAL.text, .3); gB.lineWidth = 1.2; gB.strokeRect(PX0 + .5, PY0 + .5, PX1 - PX0, PY1 - PY0);
  const pa = plotA(t), fa = fanA(t), tl = 1 - Math.max(pa, fa);   // trục thời gian chỉ khi không ở chế độ đồ thị
  if (tl > .02) {
    const g = gT; g.save(); g.beginPath(); g.rect(PX0, PY0 + 40, PX1 - PX0, PY1 - PY0 - 40); g.clip(); g.lineWidth = 1.3; g.setLineDash([1.3, 5.5]);
    for (const st of LV_ALL) { const a = lvA(wb / st) * tl * .8; if (a < .012) continue; g.strokeStyle = rgba(PAL.text, a); g.beginPath();
      for (let u = 0; u <= wb + 1e-6; u += st) { const x = Math.round(xOf(u, wb)) + .5; g.moveTo(x, PY0 + 40); g.lineTo(x, PY1); } g.stroke(); }
    g.restore(); g.setLineDash([]);
    for (let i = 0; i < 4; i++) { const a = chOn(i, t) * tl; if (a < .01) continue; const y = i < 3 ? L.Y[i] : L.sumY;
      line(gT, XA, y, XB, y, 1.5, PAL.text, .55 * a); }
    txt('T', `1 ô = ${nfmt(labLevel(wb))} s`, PX1 - 4, 536, { px: 30, align: 'r', a: .9 * tl, id: 'scale', grp: 'hud' });
  }
}
// ───────── dải chữ & tiêu đề ─────────
const TL1 = 412, TL2 = 468;                                  // hai dòng tiêu đề (serif 42)
function ttl(s, y, t, t0, o = {}) { const a = (o.a ?? 1); if (a < .01) return; txt('T', s, CX, y, { fam: 'serif', px: o.px || 42, col: o.col || PAL.hot, a, p: o.nop ? undefined : typed(t, t0, o.per ?? .03, s.length), id: o.id, grp: 'ttl', it: o.it, w: 600 }); }
const AMB = PAL.amber;
// ───────── khung chính ─────────
export function renderFilm(g, t, o = {}) {
  REC = []; for (const q of [gB, gT, gH, gA]) { q.setTransform(1, 0, 0, 1, 0, 0); q.globalCompositeOperation = 'source-over'; q.clearRect(0, 0, W, H); q.setLineDash([]); q.globalAlpha = 1; }
  const L = layout(t), wb = winB(t);
  // — huy hiệu "Ví dụ giả định" (nhịp 1, 4–8)
  const fa_ = flagA(t); if (fa_ > .01) { gB.strokeStyle = rgba(PAL.beam, .9 * fa_); gB.lineWidth = 1.8; gB.beginPath(); gB.roundRect(180, 250, 720, 70, 8); gB.stroke();
    txt('T', 'Ví dụ giả định', CX, 298, { fam: 'serif', px: 38, w: 600, id: 'flag', grp: 'flag', col: PAL.hot, a: fa_ }); }
  frame(t, L, wb);
  scenes(t, L, wb);
  // ───────── hợp ánh sáng (giống EXP-01) ─────────
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.fillStyle = '#010402'; g.fillRect(0, 0, W, H);
  const gr = g.createRadialGradient(CX, 900, 60, CX, 900, 1250); gr.addColorStop(0, 'rgba(11,36,18,.9)'); gr.addColorStop(.6, 'rgba(6,20,10,.55)'); gr.addColorStop(1, 'rgba(1,4,2,0)'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  bloom(g, LB, 1, .55, .5, .45); bloom(g, LA, 1, .5, .45, .35); bloom(g, LH, 1, .5, .55, .5); bloom(g, LT, 1, .12, .1, .05);
  g.globalCompositeOperation = 'source-over';
  const vg = g.createRadialGradient(CX, 960, 520, CX, 960, 1250); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.6)'); g.fillStyle = vg; g.fillRect(0, 0, W, H);
  NOISE = NOISE || noiseTile(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = .01; const ox = (Math.floor(t * 4) * 53) % 256, oy = (Math.floor(t * 4) * 97) % 256;
  for (let x = -ox; x < W; x += 256) for (let y = -oy; y < H; y += 256) g.drawImage(NOISE, x, y);
  g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
  if (!o.nosub) sub(g, t);
}
export const textsAt = (g, t) => { renderFilm(g, t, {}); return REC.filter(r => r.a > .35); };
// ───────── các cảnh ─────────
const CLI = ['client 1', 'client 2', 'client 3'];
function chLabel(i, s, y, a, o = {}) { if (a < .01) return; txt('T', s, o.x ?? 190, y, { px: 30, align: 'l', a, col: o.col, p: o.p, id: o.id || ('cl' + i), grp: 'chl', fam: o.fam, w: o.w }); }
function scenes(t, L, wb) {
  const B1 = B_(1), B2 = B_(2), B3 = B_(3), B4 = B_(4), B5 = B_(5), B6 = B_(6), B7 = B_(7), B8 = B_(8), B9 = B_(9), B10 = B_(10);
  const a1 = iv(t, 0, B2), a2 = iv(t, B2 - .1, B3), a3 = iv(t, B3 - .1, B4), a5 = iv(t, B5 - .1, B6), a6 = iv(t, B6 - .1, B7), a7 = iv(t, B7 - .1, B8), a8 = iv(t, B8 - .1, B9), a9 = iv(t, B9 - .1, B10);
  const lab = (i, y0) => (L.Y[i] - L.ph - 22);
  // ===== nhịp 1: 503, ba client thử lại ngay cùng lúc =====
  if (a1 > .01) {
    const P1 = [.3, 1.0, 1.7, 2.4, 3.1, 3.8], d1 = E_(1) - B1;
    beamWrite([{ s: '503 Service Unavailable' }], CX, 450, 'serif', 56, t, -9, { id: 'h503', grp: 'ttl', a: a1 });
    for (let i = 0; i < 3; i++) chLabel(i, CLI[i], lab(i), a1 * chOn(i, t));
    P1.forEach(s => { const ts = B1 + s / 4 * d1; for (let i = 0; i < 3; i++) pulse(i, s, -9 + 0 * ts, t, wb, L, { a: a1, fl: 0 }); });
    // chùm quét: một vạch sáng chạy qua, mỗi xung nó đi qua thì chớp
    const sw = clamp((t - B1) / d1), sx_ = xOf(sw * 4, wb);
    if (t >= B1 && t < B2) { line(gH, sx_, PY0 + 50, sx_, PY1 - 6, 1.6, PAL.hot, .35 * a1); P1.forEach(s => { const ts = B1 + s / 4 * d1, fl = Math.exp(-(t - ts) / .3); if (t >= ts && fl > .05) for (let i = 0; i < 3; i++) dot(gH, xOf(s, wb), L.Y[i] - L.ph, 8 * fl + 4, PAL.hot, a1 * .3 * fl); }); }
    P1.forEach(s => { sumSpike(L, xOf(s, wb), 3, a1 * chOn(3, t)); ambLine(xOf(s, wb), L.Y[0] - L.ph - 4, L.sumY - 3 * SU - 6, .5 * a1 * chOn(3, t), L); });
    chLabel(3, 'tải', L.sumY - 4 * SU - 38, a1 * chOn(3, t), { id: 'clS' });
    row(0, 'Thử lại ngay → có thể quá tải thêm', { px: 30, id: 'r1', col: PAL.hot, a: a1 });
  }
  // ===== nhịp 2: lỗi tạm thời (thử lại thành công) và lỗi vĩnh viễn (dừng) =====
  if (a2 > .01) {
    const tt = kd('b2_trans', B2 + 1), tp = kd('b2_perm', B2 + 4.5);
    ttl('Tạm thời: 408, 429, 5xx (thường đáng thử)', TL1, t, B2 + .4, { a: a2, id: 't2a', px: 38, per: .018 });
    ttl('Vĩnh viễn: sai quyền, yêu cầu sai', TL2, t, tp - .2, { a: a2, id: 't2b', px: 38, per: .02, col: PAL.text });
    chLabel(0, 'Tạm thời', lab(0), a2 * chOn(0, t), { id: 'c2a', fam: 'serif', col: PAL.hot }); chLabel(1, 'Vĩnh viễn', lab(1), a2 * chOn(1, t), { id: 'c2b', fam: 'serif', col: PAL.hot });
    // kênh 1: xung 1 (lỗi, ngắn), 2 (lỗi, ngắn), 3 (thành công: cao, chớp)
    const q0 = [[.4, .45], [1.6, .45], [2.8, 1]].map(([s, h], j) => ({ s, h, ta: tt + B2OFF[j] }));
    q0.forEach(q => pulse(0, q.s, q.ta, t, wb, L, { a: a2, h: q.h, fl: q.h > .9 ? 1.4 : .6 }));
    // kênh 2: một xung, rồi dừng: dấu chéo hổ phách
    const tq = tp + .15; pulse(1, .4, tq, t, wb, L, { a: a2, fl: .8 });
    const xx = xOf(1.5, wb), cy = L.Y[1] - 22, e = ss(seg(t, tq + .5, tq + .8));
    if (e > 0) { line(gA, xx - 13, cy - 13, xx + 13, cy + 13, 3, AMB, .95 * e * a2); line(gA, xx + 13, cy - 13, xx - 13, cy + 13, 3, AMB, .95 * e * a2); }
  }
  // ===== nhịp 3: idempotent — gửi nhiều lần, trạng thái đứng yên / tăng dần =====
  if (a3 > .01) {
    const ti = kd('b3_idem', B3 + 1), tn = kd('b3_no', B3 + 5);
    ttl('Không chắc → nên tránh tự thử lại', TL1, t, kd('b3_unsure', tn + 3), { a: a3, id: 't3', per: .025 });
    chLabel(0, 'Idempotent', lab(0), a3 * chOn(0, t), { id: 'c3a', fam: 'serif', col: PAL.hot }); chLabel(1, 'Không idempotent', lab(1), a3 * chOn(1, t), { id: 'c3b', fam: 'serif', col: PAL.hot });
    const P = [.6, 1.6, 2.6];
    for (let i = 0; i < 2; i++) {
      const t0 = i ? tn : ti, pa = P.map((s, j) => ({ s, ta: t0 + .1 + j * (i ? .85 : .85) })); const ap = pa.filter(q => t >= q.ta);
      pa.forEach(q => pulse(i, q.s, q.ta, t, wb, L, { a: a3, h: .32, fl: .8 }));
      // đường trạng thái: bậc thang (idempotent: 1 bậc rồi phẳng; không idempotent: thêm một bậc mỗi lần)
      const lv = ap.map((q, j) => (i ? j + 1 : 1) * L.ph / 3); const pts = [[XA, 0]]; ap.forEach((q, j) => { pts.push([xOf(q.s, wb), j ? lv[j - 1] : 0], [xOf(q.s, wb), lv[j]]); }); pts.push([XB, lv.length ? lv[lv.length - 1] : 0]);
      for (let j = 1; j < pts.length; j++) { const hot_ = i && t >= tn + .1; line(gB, pts[j - 1][0], L.Y[i] - pts[j - 1][1], pts[j][0], L.Y[i] - pts[j][1], 2.8, PAL.beam, .95 * a3 * chOn(i, t)); }
    }
  }
  // ===== nhịp 4: cột mức chờ tối đa 1,2,4,8,16,30 (trần) =====
  const pa_ = plotA(t);
  if (pa_ > .01) {
    const V = D.ceil, base = 1120, hs = 430 / 30, xs = i => 290 + i * 100, TA = ta4();
    ttl('Mức chờ tối đa:', TL1, t, B4 + .1, { a: pa_, id: 't4a', px: 40, per: .03 });
    ttl('1 → 2 → 4 → 8 → 16 → 30 s (trần)', TL2, t, B4 + .6, { a: pa_, id: 't4b', px: 40, per: .03 });
    // dòng tiêu đề gõ theo cột: hiện nguyên khối nhưng bám cột; (xem bên dưới)
    gT.strokeStyle = rgba(PAL.text, .55 * pa_); gT.lineWidth = 1.5; gT.beginPath(); gT.moveTo(XA, base); gT.lineTo(W - XA, base); gT.stroke();
    const capY = base - 30 * hs, ca = ss(seg(t, TA[5] - .3, TA[5] + .3));
    gT.save(); gT.setLineDash([10, 7]); gT.strokeStyle = rgba(PAL.text, .6 * pa_ * ca); gT.lineWidth = 1.6; gT.beginPath(); gT.moveTo(XA, capY); gT.lineTo(W - XA, capY); gT.stroke(); gT.restore(); gT.setLineDash([]);
    txt('T', 'trần', XA, capY - 14, { px: 30, align: 'l', a: pa_ * ca, id: 'cap', grp: 'cap' });
    V.forEach((v, i) => { const gr_ = ss(seg(t, TA[i], TA[i] + .35)); if (gr_ <= 0) return; const x = xs(i), hh = v * hs * gr_, fl = Math.exp(-(t - TA[i]) / .4);
      line(gB, x, base, x, base - hh, 5, PAL.beam, .95 * pa_); line(gH, x, base, x, base - hh, 1.8, PAL.hot, .8 * pa_ * fl); dot(gH, x, base - hh, 5.5, PAL.hot, pa_ * (.55 + .45 * fl));
      txt('T', nfmt(v), x, base - hh - 16, { px: 30, a: pa_ * gr_, id: 'bv' + i, grp: 'bv', col: i === 5 ? PAL.hot : PAL.text }); });
    // lát mỏng nối cột: khoảng cách thành "chờ" — con trỏ hổ phách đo cột 8 → 16 (nhân đôi)
    const ring = (i, t0, a) => { const e = ss(seg(t, t0, t0 + .25)); if (e > .01) { gA.strokeStyle = rgba(AMB, .9 * e * pa_ * a); gA.lineWidth = 1.8; gA.beginPath(); gA.arc(xs(i), base - V[i] * hs, 13, 0, 7); gA.stroke(); } };
    ring(0, kd('b4_1', B4 + 5), 1); ring(1, kd('b4_dbl', B4 + 6), 1); ring(5, kd('b4_cap', B4 + 7), 1);
    row(0, 'Tham số giả định', { px: 30, id: 'r4', col: AMB, a: pa_ * ss(seg(t, kd('b4_par', B4 + 7), kd('b4_par', B4 + 7) + .3)), p: typed(t, kd('b4_par', B4 + 7), .022, 16) });
  }
  // ===== nhịp 5: ba client cùng lỗi ở giây 0, cùng thử lại ở giây 1, 3, 7, 15 (nhịp 6: các lần thử lại tản ra) =====
  if (a5 > .01 || a6 > .01) {
    const aa = Math.max(a5, a6), mv = ss(seg(t, kd('b6_jit', B6), kd('b6_jit', B6) + 1.7)), TAs = ta5();
    for (let i = 0; i < 3; i++) chLabel(i, CLI[i], lab(i), aa * chOn(i, t));
    chLabel(3, 'tải', L.sumY - 4 * SU - 38, aa * chOn(3, t), { id: 'clS' });
    const pos = (i, j) => (j === 0 ? 0 : lerp(D.plain[j - 1], D.jit[i][j - 1], mv));     // j=0: lần gọi đầu (giây 0), j=1..4: các lần thử lại
    for (let i = 0; i < 3; i++) for (let j = 0; j < 5; j++) pulse(i, pos(i, j), TAs[j], t, wb, L, { a: aa, fl: 1 });
    // tải cộng dồn: số xung gần nhau (±0,05 s) tại mỗi vị trí
    for (let j = 0; j < 5; j++) for (let i = 0; i < 3; i++) { const s_ = pos(i, j); let n = 0; for (let ii = 0; ii < 3; ii++) for (let jj = 0; jj < 5; jj++) if (t >= TAs[jj] + .05 && Math.abs(pos(ii, jj) - s_) < .05) n++;
      if (t >= TAs[j] + .05 && !(i && Math.abs(pos(i - 1, j) - s_) < .05)) { const x = xOf(s_, wb); sumSpike(L, x, n, aa * chOn(3, t) * ss(seg(t, TAs[j], TAs[j] + .2)));
        if (n >= 2) ambLine(x, L.Y[0] - L.ph - 4, L.sumY - n * SU - 6, .6 * aa * (1 - mv) * chOn(3, t), L); } }
    // chữ số mốc dưới băng tải (nhịp 5)
    for (let j = 0; j < 4; j++) txt('T', String(D.plain[j]), xOf(D.plain[j], wb), 1182, { px: 30, a: a5 * ss(seg(t, TAs[j + 1], TAs[j + 1] + .3)) * (1 - mv), id: 'tk' + j, grp: 'tick' });
    ttl('3 client: tại giây 1, 3, 7, 15', TL1, t, kd('b5_3c', B5 + 1.5), { a: a5, id: 't5', per: .03 });
    row(0, 'Vẫn đồng loạt', { px: 30, id: 'r5a', col: PAL.hot, a: a5, p: typed(t, kd('b5_same', B5 + 3.6), .03, 14) });
    row(1, 'AWS: "clusters of calls"', { px: 30, id: 'r5b', col: PAL.text, a: iv(t, B5 - .1, kd('b6_jit', B6) + .9), p: typed(t, kd('b5_same', B5 + 3.6) + .45, .026, 24) });
  }
  // ===== nhịp 6: jitter — các lần gọi tản ra =====
  if (a6 > .01) {
    const tj = kd('b6_jit', B6 + 1), tv = kd('b6_vals', B6 + 3), ts_ = kd('b6_sc', E_(6) - 1.8);
    ttl('Jitter = ngẫu nhiên (minh hoạ, giả định)', TL1, t, B6 + .1, { a: a6, id: 't6', px: 38, per: .022 });
    for (let i = 0; i < 3; i++) { const vs = D.jit_show[i].join(' · ');
      txt('T', vs, 900 - 18, lab(i), { px: 30, align: 'r', a: a6 * chOn(i, t) * ss(seg(t, tv + i * .5, tv + i * .5 + .2)), p: typed(t, tv + i * .5, .03, vs.length), id: 'v6' + i, grp: 'chl' }); }
    row(0, 'Giây thử lại (cộng dồn), mỗi dòng một client:', { px: 34, id: 'r6a', fam: 'serif', col: PAL.text, a: a6 * ss(seg(t, tv - .3, tv)) });
    row(2, 'Tản ra', { y: 1306, px: 34, id: 'r6b', fam: 'serif', col: PAL.hot, a: a6, p: typed(t, ts_, .06, 6) });
  }
  // ===== nhịp 7: Retry-After =====
  if (a7 > .01) {
    const th = kd('b7_hdr', B7 + 1), tf = kd('b7_fmt', B7 + 5), to = kd('b7_op', B7 + 9);
    beamWrite([{ s: 'Retry-After: 120' }], CX, 450, 'mono', 52, t, B7 + .15, { stag: .03, id: 't7', grp: 'ttl', a: a7, col: PAL.hot });
    const y = L.Y[0]; pulse(0, 0, th, t, wb, L, { a: a7, h: .55, fl: 1 });
    chLabel(0, 'client 1', lab(0), a7 * chOn(0, t), { id: 'c7' });
    // dải chờ do server gợi ý: con trỏ hổ phách 0 → 120 (vẽ dần)
    const pr = ss(seg(t, th + .3, th + 2.2)), x0 = xOf(0, wb), x1 = lerp(x0, xOf(120, wb), pr), yb = y + 28;
    if (pr > 0) { line(gA, x0, yb, x1, yb, 2, AMB, .9 * a7); line(gA, x0, yb - 8, x0, yb + 8, 2, AMB, .9 * a7); line(gA, x1, yb - 8, x1, yb + 8, 2, AMB, .9 * a7 * pr); }
    pulse(0, 1, th + .5, t, wb, L, { a: a7 * (1 - ss(seg(t, th + 2.2, th + 2.7)) * .85), h: .45, dim: .55, fl: 0 });
    pulse(0, 120, th + 2.2, t, wb, L, { a: a7, fl: 1.2 });
    row(0, 'số giây hoặc ngày giờ', { px: 30, id: 'r7a', col: PAL.text, a: a7, p: typed(t, tf, .025, 21) });
    row(2, 'Theo mình: nên cân nhắc dùng', { y: 1306, px: 30, id: 'r7b', col: AMB, a: a7, p: typed(t, to, .025, 28) });
  }
  // ===== nhịp 8: giới hạn 5 lần gọi =====
  if (a8 > .01) {
    const tl = kd('b8_lim', B8 + 1.5), te = kd('b8_err', E_(8) - 1.5), S = [0, 1, 3, 7, 15];
    ttl('Tối đa 5 lần gọi, gồm lần đầu (giả định)', TL1, t, B8 + .1, { a: a8, id: 't8', px: 38, per: .02 });
    chLabel(0, 'client 1', lab(0), a8 * chOn(0, t), { id: 'c8' });
    S.forEach((s, j) => pulse(0, s, tl + j * Math.min(.9, (te - tl - .6) / 5), t, wb, L, { a: a8, h: j === 4 ? 1 : .8, fl: 1 }));
    const x15 = xOf(15, wb), e = ss(seg(t, te, te + .35));
    if (e > 0) { const cx = xOf(16, wb) - 6, cy = L.Y[0] - 16; line(gA, cx - 12, cy - 12, cx + 12, cy + 12, 3, AMB, .95 * e * a8); line(gA, cx + 12, cy - 12, cx - 12, cy + 12, 3, AMB, .95 * e * a8); }
    dot(gH, 200, 536, 6, t >= te ? AMB : PAL.hot, .95 * a8);
    row(0, 'Hết lượt → báo lỗi', { px: 30, id: 'r8', col: AMB, a: a8, p: typed(t, te, .03, 18) });
  }
  // ===== nhịp 9 + outro: họ đường trần, không số =====
  const fa = fanA(t);
  if (fa > .01) {
    const base = 1120, x = n => 276 + n * 88, ly = v => base - (Math.log(v) - Math.log(.5)) / (Math.log(120) - Math.log(.5)) * 430;
    const dim = 1 - .62 * ss(seg(t, B10 - .3, B10 + .5)), TA = [B9 + .2, kd('b9_cur', B9 + 1.2), B9 + 2.2];
    gT.strokeStyle = rgba(PAL.text, .4 * fa * dim); gT.lineWidth = 1.4; gT.beginPath(); gT.moveTo(XA, base); gT.lineTo(W - XA, base); gT.stroke();
    const DS = [[14, 8], null, [3, 7]];
    D.fan.forEach((cv, c) => { const p = seg(t, TA[c], TA[c] + 1.3), n = Math.min(6, p * 6); gB.save(); gB.setLineDash(DS[c] || []); gB.strokeStyle = rgba(PAL.beam, .95 * fa * dim * (c === 1 ? 1 : .8)); gB.lineWidth = c === 1 ? 3 : 2.4; gB.lineJoin = 'round'; gB.beginPath();
      for (let q = 0; q <= Math.floor(n); q++) { const yy = ly(cv[q]); q ? gB.lineTo(x(q), yy) : gB.moveTo(x(0), yy); } if (n < 6 && n > Math.floor(n)) { const q = Math.floor(n), f = n - q; gB.lineTo(lerp(x(q), x(q + 1), f), lerp(ly(cv[q]), ly(cv[q + 1]), f)); } gB.stroke(); gB.restore();
      for (let q = 0; q <= Math.floor(n); q++) dot(gH, x(q), ly(cv[q]), 4.2, PAL.hot, .7 * fa * dim); });
    // con trỏ hổ phách trượt qua họ đường: đây là việc "chỉnh"
    const ca = ss(seg(t, B9 + 2.7, B9 + 3.2)) * fa * dim, cn = lerp(1.6, 4.4, ss(seg(t, B9 + 2.7, E_(9)))), cxp = x(cn);
    if (ca > .01) { gA.save(); gA.setLineDash([2, 5]); gA.strokeStyle = rgba(AMB, .75 * ca); gA.lineWidth = 1.4; gA.beginPath(); gA.moveTo(cxp, PY0 + 60); gA.lineTo(cxp, base); gA.stroke(); gA.restore(); gA.setLineDash([]);
      D.fan.forEach(cv => { const q = Math.floor(cn), f = cn - q, yy = lerp(ly(cv[q]), ly(cv[q + 1]), f); gA.strokeStyle = rgba(AMB, .9 * ca); gA.lineWidth = 1.6; gA.beginPath(); gA.arc(cxp, yy, 10, 0, 7); gA.stroke(); }); }
    if (t < B10) { ttl('Theo mình: không có con số chuẩn', TL1, t, B9 + .1, { a: a9, id: 't9', px: 40, per: .025, col: AMB }); row(0, 'Chỉnh theo dịch vụ', { px: 30, id: 'r9', col: PAL.hot, a: a9, p: typed(t, kd('b9_adj', B9 + 5), .03, 18) }); }
  }
  // ===== outro =====
  if (t >= B10) {
    const ls = ['Follow kênh và ấn thích để', 'không bỏ lỡ video mới!'];
    ls.forEach((q, i) => beamWrite([{ s: q }], CX, 426 + i * 52, 'serif', 44, t, B10 + .1 + i * .5, { stag: .02, id: 'outro' + i, grp: 'ttl', col: PAL.hot }));
    row(2, 'Giọng đọc tạo bằng TTS (AI)', { px: 30, a: ss(seg(t, B10, B10 + .4)), id: 'tts', col: PAL.text });
  }
}
// ───────── sự kiện âm thanh (tín hiệu nghe được: mỗi xung = một nốt của kênh; xung trùng nhau thành hợp âm) ─────────
export function buildEvents() {
  const E = [], B = B_, kk = kd;
  const pl = (ch, ta, v = 1) => E.push({ t: +ta.toFixed(3), type: 'pulse', ch, v });
  const P1 = [.3, 1.0, 1.7, 2.4, 3.1, 3.8], d1 = E_(1) - B(1);
  P1.forEach(s => { for (let i = 0; i < 3; i++) pl(i, B(1) + s / 4 * d1, .8); });
  const tt = kk('b2_trans', B(2) + 1), tp = kk('b2_perm', B(2) + 4.5);
  [0, 1, 2].forEach(j => pl(0, tt + B2OFF[j], j === 2 ? 1.2 : .6)); pl(1, tp + .15, .8); E.push({ t: tp + .65, type: 'stop' });
  const ti = kk('b3_idem', B(3) + 1), tn = kk('b3_no', B(3) + 5);
  [0, 1, 2].forEach(j => { pl(0, ti + .1 + j * .85, .5); pl(1, tn + .1 + j * .85, .5 + j * .2); });
  const TA4 = ta4();
  TA4.forEach((ta, i) => E.push({ t: ta, type: 'bar', i }));
  const TAs = ta5();
  TAs.forEach(ta => { for (let i = 0; i < 3; i++) pl(i, ta, 1); E.push({ t: ta, type: 'cluster' }); });
  const tj = kk('b6_jit', B(6)); E.push({ t: tj, type: 'knob' }); for (let q = 0; q < 5; q++) E.push({ t: tj + .1 + q * .3, type: 'knobclick' });
  E.push({ t: tj, type: 'sweep', d: 1.7 });
  // sau tản: các nốt rải (cùng thứ tự thời gian với hình)
  const rain = []; for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) rain.push([D.jit[i][j], i]); rain.sort((a, b) => a[0] - b[0]);
  rain.forEach(([s, i], q) => pl(i, tj + 1.8 + q * .26, .55));
  const th = kk('b7_hdr', B(7) + 1); pl(0, th, .9); E.push({ t: th + .3, type: 'sweep', d: 1.9 }); pl(0, th + 2.2, 1.1);
  const tl = kk('b8_lim', B(8) + 1.5), te = kk('b8_err', E_(8) - 1.5);
  [0, 1, 2, 3, 4].forEach(j => pl(0, tl + j * Math.min(.9, (te - tl - .6) / 5), .8)); E.push({ t: te, type: 'stop' });
  E.push({ t: B(9) + .05, type: 'lock' }, { t: B(10) + .1, type: 'ding' });
  return E;
}
export const subs = () => CUES.map(c => ({ t0: c.t0, t1: c.t1, text: c.text.replace(/ /g, ' ') }));
