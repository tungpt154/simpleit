// SWE-02 · Soi lại lần chạy — Sports Telestrator (Lemo-Opuscar) trên khung dọc 1080×1920, 30 fps.
// render(t) thuần theo t. Mọi mốc lấy từ timeline.json (prepare.py). Tọa độ tuyệt đối trên màn hình.
const stage = document.querySelector('#stage');
const ctx = stage.getContext('2d');
const W = 1080, H = 1920, CX = 540;
const Y = '#FFD400', C = '#3FD8FF', R = '#FF3B30', CH = '#F4F1E8', BOARD = '#0C1411', INK = '#080C0E';
const GREY = '#A9B3AE';
const TL = await fetch('timeline.json').then(r => r.json());
const { duration, cues, K, wipes, segs, src: SRC, onscreen: ON } = TL;
const FPS = TL.fps;
const q = new URLSearchParams(location.search);
const sample = 'Đđ Àà Ảả Ạạ Ắắ Ặặ Ấấ Ậậ Ếế Ệệ Ốố Ộộ Ớớ Ợợ Ứứ Ựự ĐÃ XUẤT BÁO CÁO TỆP THÀNH CÔNG TUA LẠI PHÂN TÍCH CHIẾU ĐANG BẢN SỬA CHẠY KHUNG';
await Promise.all([
  document.fonts.load('600 40px Inter', sample), document.fonts.load('800 40px Inter', sample), document.fonts.load('900 40px Inter', sample),
  document.fonts.load('500 36px JetBrains', sample), document.fonts.load('700 36px JetBrains', sample),
  document.fonts.load('italic 800 40px Barlow', sample), document.fonts.load('600 40px BarlowS', sample),
]);

// ───────────── tiện ích ─────────────
const clamp = v => Math.max(0, Math.min(1, v));
const smooth = v => { const x = clamp(v); return x * x * (3 - 2 * x); };
const easeOut = v => 1 - Math.pow(1 - clamp(v), 3);
const easeIO = v => { const x = clamp(v); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const lerp = (a, b, k) => a + (b - a) * k;
const at = (t, t0, d = .3) => smooth((t - t0) / d);
const win = (t, a, b, fi = .2, fo = .2) => Math.min(smooth((t - a) / fi), 1 - smooth((t - b) / fo));   // 0..1 trong [a,b]
const hash = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };

let layout = [];
let CAM = { s: 1, ox: 0, oy: 0, on: false };   // phép biến đổi của lớp đoạn quay (đóng băng/nhích máy)
const camPt = (x, y) => CAM.on ? [CX + (x - CX) * CAM.s + CAM.ox, 845 + (y - 845) * CAM.s + CAM.oy] : [x, y];
function reg(kind, g, text, l, r, tp, b) {
  const [a1, b1] = camPt(l, tp), [a2, b2] = camPt(r, b);
  layout.push({ kind, g, text, left: a1, right: a2, top: b1, bottom: b2 });
}

function setFont(c, spec) {
  const { size = 40, weight = 600, family = 'Inter', italic = false, ls = 0 } = spec;
  c.font = `${italic ? 'italic ' : ''}${weight} ${size}px ${family}`;
  c.letterSpacing = ls ? `${ls}px` : (family === 'JetBrains' ? '0.1px' : '0px');
}
// vẽ chữ + ghi ô mực vào layout (g: nhóm cùng khối; track=false thì không ghi)
function tx(c, value, x, y, o = {}) {
  const { color = CH, align = 'center', alpha = 1, g = 'x', track = true, outline = 0 } = o;
  if (alpha < .04 || !value) return 0;
  setFont(c, o);
  c.textAlign = align; c.textBaseline = 'middle';
  const m = c.measureText(value);
  c.save(); c.globalAlpha *= alpha;
  if (outline) { c.lineWidth = outline; c.strokeStyle = 'rgba(0,0,0,.7)'; c.lineJoin = 'round'; c.strokeText(value, x, y); }
  c.fillStyle = color; c.fillText(value, x, y); c.restore();
  if (track && alpha > .2) reg('text', g, value, x - m.actualBoundingBoxLeft, x + m.actualBoundingBoxRight, y - m.actualBoundingBoxAscent, y + m.actualBoundingBoxDescent);
  return m.width;
}
function tw(value, spec) { setFont(ctx, spec); return ctx.measureText(value).width; }
function fit(value, spec, maxW) { let s = spec.size; while (s > 20 && tw(value, { ...spec, size: s }) > maxW) s -= 1; return { ...spec, size: s }; }
function rr(c, x, y, w, h, r, fill, stroke, lw = 1, alpha = 1) {
  c.save(); c.globalAlpha *= alpha; c.beginPath(); c.roundRect(x, y, w, h, r);
  if (fill) { c.fillStyle = fill; c.fill(); }
  if (stroke) { c.lineWidth = lw; c.strokeStyle = stroke; c.stroke(); }
  c.restore();
}
function frameBox(kind, g, l, r, tp, b) { reg(kind, g, '', l, r, tp, b); }

// ───────────── nền bảng ─────────────
function board() {
  ctx.fillStyle = BOARD; ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = 'rgba(244,241,232,.045)'; ctx.lineWidth = 1; ctx.beginPath();
  for (let x = 0; x <= W; x += 60) { ctx.moveTo(x + .5, 0); ctx.lineTo(x + .5, H); }
  for (let y = 0; y <= H; y += 60) { ctx.moveTo(0, y + .5); ctx.lineTo(W, y + .5); }
  ctx.stroke();
}

// ───────────── nét marker ─────────────
function strokePts(c, pts, upto, color, w, dashed) {
  const n = Math.max(2, Math.floor(pts.length * upto));
  const p = pts.slice(0, n);
  if (upto < 1) { const f = pts.length * upto - Math.floor(pts.length * upto); if (n < pts.length) p.push([lerp(pts[n - 1][0], pts[n][0], f), lerp(pts[n - 1][1], pts[n][1], f)]); }
  const path = () => { c.beginPath(); c.moveTo(p[0][0], p[0][1]); for (const q2 of p.slice(1)) c.lineTo(q2[0], q2[1]); };
  c.save(); c.lineJoin = 'round'; c.lineCap = 'round'; if (dashed) c.setLineDash([w * 2.2, w * 1.6]);
  path(); c.lineWidth = w + 6; c.strokeStyle = 'rgba(0,0,0,.55)'; c.stroke();
  c.shadowColor = color; c.shadowBlur = 18; path(); c.lineWidth = w; c.strokeStyle = color; c.stroke(); c.shadowBlur = 0;
  path(); c.lineWidth = Math.max(1.5, w * .28); c.strokeStyle = 'rgba(255,255,255,.75)'; c.stroke();
  c.restore();
}
function arrowHead(c, from, to, color, size = 26, alpha = 1) {
  const a = Math.atan2(to[1] - from[1], to[0] - from[0]);
  c.save(); c.globalAlpha *= alpha; c.translate(to[0], to[1]); c.rotate(a);
  c.beginPath(); c.moveTo(0, 0); c.lineTo(-size, -size * .55); c.lineTo(-size * .72, 0); c.lineTo(-size, size * .55); c.closePath();
  c.fillStyle = color; c.shadowColor = color; c.shadowBlur = 14; c.strokeStyle = 'rgba(0,0,0,.55)'; c.lineWidth = 5; c.stroke(); c.fill(); c.restore();
}
function ringPts(cx, cy, rx, ry, seed) {
  const pts = [];
  for (let i = 0; i <= 64; i++) {
    const a = -Math.PI / 2 + i / 60 * Math.PI * 2;
    const k = 1 + .025 * Math.sin(3 * a + seed) + .015 * Math.sin(5 * a + seed * 2);
    pts.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]);
  }
  return pts;
}
function ring(c, cx, cy, rx, ry, color, p, alpha = 1, seed = 1) {
  if (p <= 0 || alpha <= .02) return;
  c.save(); c.globalAlpha *= alpha; strokePts(c, ringPts(cx, cy, rx, ry, seed), easeOut(p), color, 6, false); c.restore();
}
function patch(c, x, y, w, h, p, alpha = 1) {
  if (p <= 0 || alpha <= .02) return;
  c.save(); c.globalAlpha *= alpha;
  c.beginPath(); c.rect(x, y, w * easeOut(p), h); c.clip();
  c.fillStyle = 'rgba(255,59,48,.36)'; c.fillRect(x, y, w, h);
  c.setLineDash([16, 10]); c.lineWidth = 4; c.strokeStyle = R; c.shadowColor = R; c.shadowBlur = 14; c.strokeRect(x + 2, y + 2, w - 4, h - 4);
  c.restore();
}

// ───────────── mã nguồn trên màn hình ─────────────
const CODE = ON.code;
ctx.font = '500 36px JetBrains'; ctx.letterSpacing = '0.1px';
const ADV = ctx.measureText('M').width;
const LB = Math.max(...CODE.bad.map(s => s.length)), LF = Math.max(...CODE.fixed.map(s => s.length));
function inkShift(text) { ctx.font = '500 36px JetBrains'; ctx.letterSpacing = '0.1px'; const m = ctx.measureText(text); return (m.actualBoundingBoxRight - m.actualBoundingBoxLeft) / 2; }
const longest = a => a.reduce((x, y) => y.length > x.length ? y : x, '');
const X0B = CX - inkShift(longest(CODE.bad)), X0F = CX - inkShift(longest(CODE.fixed));
const YB = [508, 572, 636, 700, 764, 828], YF0 = 700, YF1 = 764;
const FIXMAP = [0, 2, 5];                      // dòng của bản sửa → chỉ số dòng của bản lỗi
const morphQ = p => easeIO((p - .35) / .65);
const x0Of = p => lerp(X0B, X0F, morphQ(p));
function yOf(i, p) { const k = morphQ(p); if (i === 0) return lerp(YB[0], YF0, k); if (i === 2) return lerp(YB[2], YF1, k); return YB[i]; }
function indentOf(i, p) { return [0, 4, 8 - 4 * morphQ(p), 4, 8, 4][i]; }
function lineText(i, p) { return i === 0 && p > .5 ? CODE.fixed[0] : CODE.bad[i]; }
function lineBox(i, p) {
  const text = lineText(i, p).trimStart();
  const x = x0Of(p) + indentOf(i, p) * ADV;
  return { x, y: yOf(i, p), w: text.length * ADV, text };
}
const KW = new Set(['def', 'try', 'except', 'pass']);
function codeLine(c, text, x, y, alpha, g, dim = 1) {
  if (alpha < .04) return;
  const parts = text.match(/"[^"]*"|\w+|\s+|[^\w\s]/g) || [];
  let cx0 = x;
  c.save(); c.globalAlpha *= alpha * dim;
  for (const part of parts) {
    const w = part.length * ADV;
    if (!/^\s+$/.test(part)) {
      const color = KW.has(part) ? '#D9D2BF' : part[0] === '"' ? '#C9E4B5' : part === 'print' ? '#E6E0CF' : CH;
      setFont(c, { size: 36, weight: KW.has(part) ? 700 : 500, family: 'JetBrains' });
      c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillStyle = color; c.fillText(part, cx0, y);
    }
    cx0 += w;
  }
  c.restore();
  setFont(c, { size: 36, family: 'JetBrains' });
  const m = c.measureText(text);
  if (alpha * dim > .2) reg('text', g, text, x - m.actualBoundingBoxLeft, x + m.actualBoundingBoxRight, y - m.actualBoundingBoxAscent, y + m.actualBoundingBoxDescent);
}

// ───────────── trạng thái của đoạn quay theo (clip, giây nguồn) ─────────────
const KEYS = {   // (rời, đến, dòng theo chỉ số bản lỗi)
  bad: [[0, 0, 0], [.55, .9, 1], [1.25, 1.6, 2], [3.33, 3.93, 3], [4.15, 4.45, 4], [5.1, 5.4, 5]],
  denied: [[0, 0, 0], [.1, .5, 2]],
  ok: [[0, 0, 0], [.05, .35, 2], [.85, 1.1, 5]],
};
function ptrAt(clip, s) {   // [từ dòng, đến dòng, tiến độ] theo giây nguồn (chỉ số dòng của bản lỗi)
  const keys = KEYS[clip]; let from = keys[0][2], to = from, f = 0;
  for (let i = 1; i < keys.length; i++) {
    const [leave, arrive, idx] = keys[i];
    if (s >= arrive) { from = to = idx; f = 0; }
    else { if (s > leave) { to = idx; f = easeIO((s - leave) / (arrive - leave)); } break; }
  }
  return [from, to, f];
}
const ptrY = (pt, p) => lerp(yOf(pt[0], p), yOf(pt[1], p), pt[2]);
function clipState(clip, s) {
  const st = { success: 0, file: 0, out: [], outColor: CH, ptr: ptrAt(clip, s), bolt: null };
  if (clip === 'bad') {
    st.success = smooth((s - 6.0) / .5);
    const n = Math.round(clamp((s - 5.45) / .4) * ON.message.length); st.out = [ON.message.slice(0, n)];
    if (s > 3.33 && s < 3.93) st.bolt = { p: (s - 3.33) / .6, kind: 'hop' };
    st.spark = s >= 3.33 ? clamp((s - 3.33) / .45) : -1;
  } else if (clip === 'denied') {
    const a = Math.round(clamp((s - 1.6) / .25) * ON.error.kind.length), b = Math.round(clamp((s - 1.85) / .25) * ON.error.reason.length);
    st.out = [ON.error.kind.slice(0, a), ON.error.reason.slice(0, b)]; st.outColor = C;
    if (s > .9 && s < 1.5) st.bolt = { p: (s - .9) / .6, kind: 'up' };
    st.spark = s >= .9 ? clamp((s - .9) / .45) : -1;
  } else {
    st.file = smooth((s - .58) / .5); st.success = smooth((s - 1.6) / .5);
    const n = Math.round(clamp((s - 1.15) / .4) * ON.message.length); st.out = [ON.message.slice(0, n)];
    st.spark = -1;
  }
  return st;
}
function segAt(t) { let s = null; for (const g of segs) if (t >= g.t0 - 1e-6 && t < g.t1 + 1e-6 && (!s || g.t0 >= s.t0)) s = g; return s; }
function footageSeg(t) {
  const sc = t < wipes[0] ? 'f1' : 'f2';
  const cand = segs.filter(g => (sc === 'f1' ? g.t1 <= wipes[0] + 1e-6 : g.t0 >= wipes[1] - 1e-6));
  let s = cand[0]; for (const g of cand) if (t >= g.t0 - 1e-6) s = g; return s;
}
function srcTime(sg, t) {
  const k = sg.t1 > sg.t0 ? clamp((t - sg.t0) / (sg.t1 - sg.t0)) : 1;
  return lerp(sg.s0, sg.s1, sg.ease === 'io' ? easeIO(k) : k);
}
const morphP = t => clamp((t - (K.del + .3)) / 1.0);

// ───────────── lớp đoạn quay (A: ảnh, B: nét vẽ) ─────────────
const FY0 = 400, FY1 = 1290, FH = FY1 - FY0;
const LA = document.createElement('canvas'); LA.width = W; LA.height = FH; const A = LA.getContext('2d');
const LB2 = document.createElement('canvas'); LB2.width = W; LB2.height = FH; const B = LB2.getContext('2d');

function glyph(c, kind, x, y, color) {
  c.save(); c.fillStyle = color; c.translate(x, y);
  const tri = (dx, dir) => { c.beginPath(); c.moveTo(dx - dir * 8, -11); c.lineTo(dx + dir * 8, 0); c.lineTo(dx - dir * 8, 11); c.closePath(); c.fill(); };
  if (kind === 'freeze') { c.fillRect(-9, -11, 7, 22); c.fillRect(2, -11, 7, 22); }
  else if (kind === 'rew') { tri(-8, -1); tri(8, -1); }
  else tri(0, 1);
  c.restore();
}

function drawFootage(t, sg, s, st, p, fz) {
  // --- lớp A: nền + mã + con trỏ + đầu ra ---
  A.save(); A.setTransform(1, 0, 0, 1, 0, -FY0);
  A.fillStyle = '#0F1715'; A.fillRect(0, FY0, W, FH);
  A.fillStyle = 'rgba(244,241,232,.03)'; for (let y = FY0 + 20; y < FY1; y += 64) A.fillRect(0, y, W, 1);
  const x0 = x0Of(p);
  // dòng hiện hành
  const py = ptrY(st.ptr, p);
  A.fillStyle = 'rgba(255,212,0,.09)'; A.fillRect(0, py - 30, W, 60);
  // bản lỗi / bản sửa: các dòng
  const L = [];
  const fade = k => 1 - clamp(p / .35) * 1 * k;
  const nm = clamp((p - .4) / .2);
  L.push([0, CODE.bad[0], 1 - nm], [0, CODE.fixed[0], nm]);
  L.push([1, CODE.bad[1], 1 - clamp(p / .35)], [2, CODE.bad[2], 1], [3, CODE.bad[3], 1 - clamp(p / .35)], [4, CODE.bad[4], 1 - clamp(p / .35)], [5, CODE.bad[5], 1]);
  for (const [i, text, al] of L) {
    if (al < .04) continue;
    const y = yOf(i, p), x = x0 + indentOf(i, p) * ADV;
    let dim = 1;
    if (i === 5 && fz && fz.noRun) dim = 1 - .55 * fz.noRun;
    codeLine(A, text.trimStart(), x, y, al, 'code', dim);
    if (i === 5 && dim < 1) {   // viền đứt quanh dòng không chạy
      A.save(); A.globalAlpha *= fz.noRun; A.setLineDash([10, 8]); A.lineWidth = 3; A.strokeStyle = CH;
      A.beginPath(); A.roundRect(x - 16, y - 32, text.trimStart().length * ADV + 32, 62, 14); A.stroke(); A.restore();
    }
  }
  // con trỏ (bóng vàng) + vệt
  if (!(sg.glyph === 'rew')) for (let k = 5; k >= 1; k--) {
    const sp = ptrAt(sg.clip, s - k * .045), yy = ptrY(sp, p);
    A.beginPath(); A.arc(118, yy, 13 - k * 1.7, 0, 7); A.fillStyle = `rgba(255,212,0,${.34 - k * .05})`; A.fill();
  }
  A.save(); A.shadowColor = Y; A.shadowBlur = 22; A.beginPath(); A.arc(118, py, 14, 0, 7); A.fillStyle = Y; A.fill(); A.restore();
  A.beginPath(); A.arc(114, py - 4, 4.5, 0, 7); A.fillStyle = 'rgba(255,255,255,.85)'; A.fill();
  // khung đầu ra
  rr(A, 180, 872, 720, 132, 16, 'rgba(5,9,8,.9)', 'rgba(244,241,232,.2)', 2);
  st.out.forEach((line, i) => {
    if (!line) return;
    const full = i === 0 && sg.clip === 'denied' ? ON.error.kind : (sg.clip === 'denied' ? ON.error.reason : ON.message);
    const wFull = full.length * ADV, xs = CX - wFull / 2;
    const y = st.out.length === 1 ? 938 : 908 + i * 58;
    setFont(A, { size: 36, family: 'JetBrains' }); A.textAlign = 'left'; A.textBaseline = 'middle'; A.fillStyle = st.outColor; A.fillText(line, xs, y);
    const m = A.measureText(line);
    reg('text', 'out', line, xs - m.actualBoundingBoxLeft, xs + m.actualBoundingBoxRight, y - m.actualBoundingBoxAscent, y + m.actualBoundingBoxDescent);
  });
  // tia lỗi (bolt) và tia lửa
  const lb = lineBox(2, p);
  const ex = lineBox(3, p);
  if (st.spark >= 0 && st.spark < 1) {
    const sx = lb.x + lb.w + 84, sy = yOf(2, p), k = st.spark;
    A.save(); A.strokeStyle = C; A.lineWidth = 5; A.shadowColor = C; A.shadowBlur = 6; A.globalAlpha = 1 - k;
    for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2 + .3; A.beginPath(); A.moveTo(sx + Math.cos(a) * (14 + 26 * k), sy + Math.sin(a) * (14 + 26 * k) * .3); A.lineTo(sx + Math.cos(a) * (26 + 40 * k), sy + Math.sin(a) * (26 + 40 * k) * .3); A.stroke(); }
    A.restore();
  }
  if (st.bolt) {
    let pts;
    if (st.bolt.kind === 'hop') { const a = [lb.x + lb.w + 30, yOf(2, p)], b = [ex.x + ex.w + 30, yOf(3, p)]; pts = [a, [880, lerp(a[1], b[1], .35)], [880, lerp(a[1], b[1], .7)], b]; }
    else pts = UP_PATH(p);
    const pos = pathAt(pts, easeIO(st.bolt.p));
    for (let k = 4; k >= 0; k--) { const pp = pathAt(pts, easeIO(Math.max(0, st.bolt.p - k * .05))); A.beginPath(); A.arc(pp[0], pp[1], 12 - k * 1.8, 0, 7); A.fillStyle = `rgba(63,216,255,${.4 - k * .06})`; A.fill(); }
    A.save(); A.shadowColor = C; A.shadowBlur = 24; A.beginPath(); A.arc(pos[0], pos[1], 14, 0, 7); A.fillStyle = C; A.fill(); A.restore();
  }
  A.restore();
}
function pathAt(pts, k) {
  const d = []; let tot = 0;
  for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); d.push(l); tot += l; }
  let r = clamp(k) * tot;
  for (let i = 0; i < d.length; i++) { if (r <= d[i]) return [lerp(pts[i][0], pts[i + 1][0], r / d[i]), lerp(pts[i][1], pts[i + 1][1], r / d[i])]; r -= d[i]; }
  return pts[pts.length - 1];
}
const CARD = { y0: 464, y1: 614, x0: 220, x1: 860 };
function UP_PATH(p) { const lb = lineBox(2, p); return [[lb.x + lb.w + 28, YF1], [950, YF1], [950, 540], [CARD.x1 + 22, 540]]; }

// ───────────── nét vẽ của người bình luận (lớp B) ─────────────
function drawNotes(t, sc, p, fz) {
  B.save(); B.setTransform(1, 0, 0, 1, 0, -FY0);
  if (sc === 'f1') {
    // vòng quanh dòng kết quả (hook)
    const m = ON.message, w = m.length * ADV;
    ring(B, CX, 938, w / 2 + 44, 36, Y, (t - K.ring_msg) / .4, win(t, K.ring_msg, 4.1, .01, .25), 1);
    // vòng quanh write_report()
    const lb = lineBox(2, 0);
    ring(B, lb.x + lb.w / 2, lb.y, lb.w / 2 + 40, 31, Y, (t - (K.P0 + 1.05)) / .4, win(t, K.P0 + 1.05, K.resume1, .01, .25), 2);
    // mũi tên lơ từ nhãn lỗi tới write_report()
    const a = win(t, K.strike + .3, K.nofile, .01, .25);
    if (a > .02) {
      const pts = [[880, 1010], [880, lb.y], [lb.x + lb.w + 60, lb.y]];
      B.save(); B.globalAlpha *= a; strokePts(B, pts, easeOut((t - K.strike - .3) / .5), C, 6, false); if (t > K.strike + .7) arrowHead(B, pts[1], pts[2], C); B.restore();
    }
    // mảng đỏ ở chỗ tệp chưa tạo
    patch(B, 174, 866, 732, 144, (t - K.nofile) / .35, win(t, K.nofile, K.resume1, .01, .25));
    // vòng quanh except
    const ex = lineBox(3, 0);
    ring(B, ex.x + ex.w / 2, ex.y, ex.w / 2 + 40, 31, Y, (t - (K.F_EXC + .1)) / .4, win(t, K.F_EXC + .1, K.resume2 + .2, .01, .25), 3);
    // mảng đỏ phủ pass
    const ps = lineBox(4, 0), xx = X0B - 22, ww = LB * ADV + 44;
    patch(B, xx, ps.y - 31, ww, 62, (t - K.skip) / .35, win(t, K.skip, K.R2 + 1.2, .01, .4));
  } else {
    const df = lineBox(0, 0);
    ring(B, df.x + df.w / 2, df.y, df.w / 2 + 40, 31, Y, (t - K.fnlabel) / .4, win(t, K.fnlabel, K.del + .1, .01, .25), 4);
    // mảng đỏ phủ khối try/except/pass rồi mờ
    const a = win(t, K.del, K.del + .5, .01, .35);
    patch(B, X0B - 22, YB[1] - 31, LB * ADV + 44, 62, (t - K.del) / .25, a);
    patch(B, X0B - 22, YB[3] - 31, LB * ADV + 44, 128, (t - K.del - .08) / .25, a);
    // đường lỗi bay lên tầng gọi (nét đứt lơ) và thẻ tầng gọi
    const ua = win(t, K.up, K.REW2 - .05, .01, .2);
    if (ua > .02) {
      const pts = UP_PATH(1);
      B.save(); B.globalAlpha *= ua; strokePts(B, pts, easeOut((t - K.up) / .55), C, 6, true); if (t > K.up + .5) arrowHead(B, pts[2], pts[3], C); B.restore();
    }
    callerCard(t, win(t, K.up, K.FLAT0 + .3, .2, .1));
  }
  B.restore();
}
function callerCard(t, a) {
  if (a < .02) return;
  const lit = at(t, K.caller, .3);
  const al = clamp(a * (.65 + .35 * lit));
  B.save(); B.globalAlpha *= al;
  rr(B, CARD.x0, CARD.y0, CARD.x1 - CARD.x0, CARD.y1 - CARD.y0, 20, 'rgba(8,12,14,.92)', null);
  B.setLineDash(lit < .5 ? [14, 9] : []); B.lineWidth = 5; B.strokeStyle = Y; B.shadowColor = Y; B.shadowBlur = 8 * lit; B.beginPath(); B.roundRect(CARD.x0, CARD.y0, CARD.x1 - CARD.x0, CARD.y1 - CARD.y0, 20); B.stroke();
  B.restore();
  reg('frame', 'caller', '', CARD.x0, CARD.x1, CARD.y0, CARD.y1);
  tx(B, 'Tầng gọi', CX, 500, { size: 38, weight: 800, color: Y, alpha: al, g: 'caller' });
  tx(B, 'báo lỗi cho người dùng', CX, 549, { size: 32, weight: 600, alpha: at(t, K.caller + .5, .3) * al, g: 'caller' });
  tx(B, 'hoặc chọn cách xử lý phù hợp', CX, 592, { size: 32, weight: 600, alpha: at(t, K.caller2, .3) * al, g: 'caller' });
}

// ───────────── ghép lớp: đóng băng, nhích máy, đèn rọi ─────────────
function focusRect(t, sc, p) {
  if (sc === 'f1') {
    if (t >= K.strike && t < K.resume1) { const b = lineBox(2, 0); return [b.x + b.w / 2, b.y, b.w / 2 + 80, 50, K.strike]; }
    if (t >= K.F_EXC && t < K.resume2) { const b = lineBox(3, 0); return [b.x + b.w / 2, b.y, b.w / 2 + 80, 50, K.F_EXC]; }
    if (t >= K.F_PASS && t < K.R2) { const b = lineBox(4, 0); return [CX, b.y, LB * ADV / 2 + 60, 50, K.F_PASS]; }
  }
  return null;
}
function flashAt(t, sg) { return sg.freeze && t >= sg.t0 ? Math.max(0, .55 * (1 - (t - sg.t0) / .1)) : 0; }

function footageScene(t, mode) {   // mode: 'full' vẽ nhãn và đóng gói; trả về ảnh lớp để làm phẳng
  const sc = t < wipes[0] + .001 ? 'f1' : 'f2';
  const sg = footageSeg(t);
  const s = srcTime(sg, t);
  const p = sc === 'f2' ? morphP(t) : 0;
  const st = clipState(sg.clip, s);
  const fz = { noRun: sc === 'f2' ? win(t, K.norun, K.REW2 - .05, .25, .2) : 0 };
  // phép biến đổi lớp
  const dt = t - sg.t0, frozen = sg.glyph === 'freeze';
  let scale = 1, ox = 0;
  if (sg.freeze) scale = 1 + .035 * (1 - easeOut(dt / .35)) + .012 * clamp(dt / (sg.t1 - sg.t0));
  else if (frozen && sc === 'f1' && t < K.rewind0) scale = 1 + .022 * easeIO(clamp((t - .8) / (K.rewind0 - .8)));
  else if (frozen && t > K.BAD_END && sc === 'f1') scale = 1;
  if (sc === 'f2' && t >= K.caller) scale = lerp(1, .965, at(t, K.caller, .7));
  if (sg.glyph === 'rew') ox = (hash(Math.floor(t * 30)) - .5) * 26;
  CAM = { s: scale, ox, oy: 0, on: true };
  layout = layout.filter(b => true);
  drawFootage(t, sg, s, st, p, fz);
  B.clearRect(0, 0, W, FH); drawNotes(t, sc, p, fz);
  // ghép
  ctx.save(); ctx.beginPath(); ctx.rect(0, FY0, W, FH); ctx.clip();
  ctx.fillStyle = '#0F1715'; ctx.fillRect(0, FY0, W, FH);
  ctx.translate(CX + ox, 845); ctx.scale(scale, scale); ctx.translate(-CX, -845);
  const cold = (sg.glyph === 'freeze' || sg.freeze) ? 1 : 0;
  ctx.filter = cold ? 'saturate(.62)' : 'none';
  ctx.drawImage(LA, 0, FY0); ctx.filter = 'none';
  if (cold) { ctx.fillStyle = 'rgba(90,130,190,.06)'; ctx.fillRect(0, FY0, W, FH); }
  const fr = focusRect(t, sc, p);
  if (fr) {   // đèn rọi: tối ngoài elip
    const a = at(t, fr[4], .3) * .38;
    ctx.save(); ctx.beginPath(); ctx.rect(0, FY0, W, FH); ctx.ellipse(fr[0], fr[1], fr[2], fr[3], 0, 0, Math.PI * 2, true);
    ctx.fillStyle = `rgba(4,7,6,${a})`; ctx.fill('evenodd'); ctx.restore();
  }
  ctx.drawImage(LB2, 0, FY0);
  ctx.restore();
  // viền khung: vignette + mép
  ctx.save(); ctx.beginPath(); ctx.rect(0, FY0, W, FH); ctx.clip();
  const vg = ctx.createRadialGradient(CX, 845, 300, CX, 845, 760); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, `rgba(0,0,0,${cold ? .5 : .28})`);
  ctx.fillStyle = vg; ctx.fillRect(0, FY0, W, FH);
  const fl = flashAt(t, sg); if (fl > 0) { ctx.fillStyle = `rgba(255,255,255,${fl})`; ctx.fillRect(0, FY0, W, FH); }
  // nhiễu băng khi tua
  if (sg.glyph === 'rew') {
    for (let i = 0; i < 4; i++) { const yy = FY0 + ((t * 900 * (1 + i * .35) + i * 233) % FH); ctx.fillStyle = `rgba(255,255,255,${.28 - i * .04})`; ctx.fillRect(0, yy, W, 7 + i * 3); }
  }
  ctx.restore();
  CAM = { s: 1, ox: 0, oy: 0, on: false };
  // thanh đồng hồ khung (trong đoạn quay, không dính nhích máy)
  clockBar(sg, s, p);
  ctx.fillStyle = Y; ctx.fillRect(0, FY0 - 3, W, 3); ctx.fillRect(0, FY1, W, 3);
  return { sg, s, st, p };
}
function clockBar(sg, s, p) {
  ctx.fillStyle = 'rgba(5,9,8,.82)'; ctx.fillRect(0, FY0, W, 52);
  const f = Math.round(s * FPS);
  const color = sg.glyph === 'rew' ? C : CH;
  const gk = sg.glyph === 'slow' ? 'play' : sg.glyph, gx = { play: 203, freeze: 204, rew: 211 }[gk];   // mép trái mực cố định x=195 (đối xứng với mép phải 885)
  glyph(ctx, gk, gx, FY0 + 26, color);
  const label = 'KHUNG ' + String(f).padStart(3, '0') + (sg.glyph === 'slow' ? ' ½' : '');
  tx(ctx, label, gx + 28, FY0 + 27, { size: 28, weight: 500, family: 'JetBrains', align: 'left', g: 'clock', color });
  const name = p > .5 ? 'export_fixed' : 'export_bad';
  tx(ctx, `Trích hàm xuất · ${name}`, 888, FY0 + 27, { size: 26, weight: 500, family: 'JetBrains', align: 'right', g: 'clock', color: GREY });
}

// ───────────── nhãn phát hiện (vùng y 1018–1168) ─────────────
const LZ0 = 1018, LZ1 = 1156;
function labelCard(t, o) {   // o: {t0,t1,color,l1,l2,s1,c2}
  const a = win(t, o.t0, o.t1, .22, .2); if (a < .03) return null;
  const s1 = o.s1 || 40, s2 = 32;
  const f1 = { size: s1, weight: o.w1 || 800 }, f2 = { size: s2, weight: 600 };
  const w1 = tw(o.l1, f1), w2 = o.l2 ? tw(o.l2, f2) : 0;
  const w = Math.min(716, Math.max(w1, w2) + 2 * (30 + 10));
  const h = o.l2 ? (s1 + s2 + 40) : (s1 + 28);
  return { a, w, h, o, f1, f2, s1, off: (1 - easeOut((t - o.t0) / .25)) * 16 };
}
function labels(t, list) {
  const cards = list.map(o => labelCard(t, o)).filter(Boolean);
  let bottom = LZ1;
  for (const c of cards.reverse()) {   // thẻ đến sau nằm dưới
    const y = bottom - c.h + c.off, x = CX - c.w / 2;
    ctx.save(); ctx.globalAlpha = c.a;
    rr(ctx, x, y, c.w, c.h, 16, 'rgba(8,12,14,.93)', 'rgba(244,241,232,.16)', 1.5);
    rr(ctx, x, y, 10, c.h, 5, c.o.color);
    ctx.restore();
    if (c.a > .35) frameBox('frame', 'label' + c.o.l1, x, x + c.w, y, y + c.h);
    const ty = c.o.l2 ? y + 14 + c.s1 / 2 + 2 : y + c.h / 2 + 1;
    tx(ctx, c.o.l1, CX, ty, { ...c.f1, color: c.o.c1 || CH, alpha: c.a, g: 'label' + c.o.l1 });
    if (c.o.l2) tx(ctx, c.o.l2, CX, y + c.h - 14 - 16, { ...c.f2, color: c.o.c2 || GREY, alpha: c.a, g: 'label' + c.o.l1 });
    bottom = y - 12 - c.off;
  }
}
const LAB1 = [
  { t0: -1, t1: K.rewind0 - .25, color: Y, l1: 'Tệp đâu rồi?', l2: 'Tệp chưa được tạo', s1: 62, w1: 900, c2: '#FF7A70' },
  { t0: K.P0 + 1.0, t1: K.strike - .05, color: Y, l1: 'Ghi báo cáo' },
  { t0: K.strike + .05, t1: K.nofile, color: C, l1: 'PermissionError', l2: 'Không có quyền ghi', c1: C },
  { t0: K.nofile + .25, t1: K.resume1, color: R, l1: 'Tệp chưa được tạo' },
  { t0: K.F_EXC + .05, t1: K.resume2 + .3, color: Y, l1: 'Bắt lỗi ở đây' },
  { t0: K.noact, t1: K.R2 + 1.0, color: R, l1: 'Lỗi bị bỏ qua' },
];
const LAB2 = [
  { t0: K.fnlabel, t1: K.del, color: Y, l1: 'Không tự sửa quyền ghi' },
  { t0: K.up, t1: K.norun - .35, color: Y, l1: 'Để lỗi truyền lên' },
  { t0: K.FD0 + 1.75, t1: K.REW2 - .05, color: CH, l1: 'Trích kết quả' },
  { t0: K.norun, t1: K.REW2 - .05, color: CH, l1: 'Dòng báo thành công không chạy', s1: 36 },
  { t0: K.FO0 + .62, t1: K.caller + .6, color: Y, l1: 'Tệp đã được tạo' },
];

// ───────────── gói truyền hình: bug, chip, thanh tỉ số ─────────────
const MODES = { analysis: ['PHÂN TÍCH', Y], live: ['ĐANG CHIẾU', R], replay: ['CHIẾU LẠI', C], fix: ['CHẠY BẢN SỬA', C] };
const BUG = { size: 40, weight: 800, italic: true, family: 'Barlow', ls: 1 };
function bug(mode) {
  const name = 'SOI LẠI LẦN CHẠY', wN = tw(name, BUG) + 40;
  const cs = { size: 34, weight: 800, italic: true, family: 'Barlow', ls: 2 };
  const wC = Math.max(...Object.values(MODES).map(m => tw(m[0], cs))) + 66;
  const total = wN + 8 + wC, x = CX - total / 2, y = 262, h = 58;
  rr(ctx, x, y, wN, h, 4, Y); frameBox('frame', 'bug', x, x + total, y, y + h);
  tx(ctx, name, x + wN / 2, y + h / 2 + 2, { ...BUG, color: INK, g: 'bug' });
  rr(ctx, x + wN + 8, y, wC, h, 4, 'rgba(8,12,14,.92)', 'rgba(244,241,232,.2)', 1.5);
  const [label, col] = MODES[mode];
  ctx.beginPath(); ctx.arc(x + wN + 8 + 26, y + h / 2, 8, 0, 7); ctx.fillStyle = col; ctx.fill();
  tx(ctx, label, x + wN + 8 + 44 + (wC - 44 - 22) / 2, y + h / 2 + 2, { ...cs, color: col, g: 'bug' });
}
function chip() {
  const s = { size: 30, weight: 700 }, w = tw('Ví dụ giả định', s) + 56, x = CX - w / 2, y = 336, h = 46;
  rr(ctx, x, y, w, h, 23, 'rgba(8,12,14,.9)', 'rgba(244,241,232,.5)', 2);
  frameBox('frame', 'chip', x, x + w, y, y + h);
  tx(ctx, 'Ví dụ giả định', CX, y + h / 2 + 1, { ...s, color: CH, g: 'chip' });
}
function scoreBar(success, file) {
  const x = 180, y = 1182, w = 720, h = 100;
  rr(ctx, x, y, w, h, 6, 'rgba(8,12,14,.94)', 'rgba(244,241,232,.2)', 1.5);
  ctx.fillStyle = Y; ctx.fillRect(x, y, w, 4);
  frameBox('frame', 'bar', x, x + w, y, y + h);
  const ls = { size: 30, weight: 600, family: 'BarlowS', ls: 2 };
  tx(ctx, 'BÁO THÀNH CÔNG', 360, y + 24, { ...ls, color: GREY, g: 'bar' });
  tx(ctx, 'TỆP ĐÃ TẠO', 720, y + 24, { ...ls, color: GREY, g: 'bar' });
  tx(ctx, '–', CX, y + 66, { size: 60, weight: 800, italic: true, family: 'Barlow', g: 'bar', color: GREY });
  for (const [v, cx0] of [[success, 360], [file, 720]]) {
    const a = Math.floor(v + 1e-6), f = v - a;
    const o = { size: 58, weight: 800, italic: true, family: 'Barlow', color: CH, g: 'bar' };
    if (f < .001) tx(ctx, String(a), cx0, y + 69, o);
    else {
      ctx.save(); ctx.beginPath(); ctx.rect(cx0 - 60, y + 38, 120, 58); ctx.clip();
      tx(ctx, String(a), cx0, y + 69 - f * 34, { ...o, alpha: 1 - f, track: false });
      tx(ctx, String(a + 1), cx0, y + 69 + (1 - f) * 34, { ...o, color: Y, alpha: f, track: false });
      ctx.restore();
      ctx.fillStyle = `rgba(255,212,0,${.5 * Math.sin(Math.PI * f)})`; ctx.fillRect(cx0 - 160, y + 4, 320, h - 4);
    }
  }
}

// ───────────── phụ đề ─────────────
function caption(cue, t) {
  const lines = cue.text.split('\n'), h = lines.length === 1 ? 82 : 128, w = 720;
  const top = 1438 - h;
  ctx.save(); ctx.globalAlpha = .8 + .2 * smooth((t - cue.t0) / .16);
  rr(ctx, CX - w / 2, top, w, h, 6, 'rgba(0,0,0,.72)'); ctx.fillStyle = Y; ctx.fillRect(CX - w / 2, top, w, 4);
  ctx.restore();
  frameBox('caption', 'caption', CX - w / 2, CX + w / 2, top, top + h);
  lines.forEach((line, i) => tx(ctx, line, CX, top + (lines.length === 1 ? 43 : 40 + i * 48), { size: 40, weight: 600, g: 'caption' }));
}

// ───────────── bảng số (data card) ─────────────
function dataBoard(t) {
  board();
  const t0 = wipes[0];
  const title = 'Cùng một lần chạy', ts = { size: 44, weight: 800 }, wT = tw(title, ts) + 76;
  const a0 = at(t, t0 + .1, .25);
  ctx.save(); ctx.globalAlpha = a0;
  rr(ctx, CX - wT / 2, 440, wT, 76, 14, 'rgba(8,12,14,.93)', 'rgba(244,241,232,.16)', 1.5); rr(ctx, CX - wT / 2, 440, 10, 76, 5, Y);
  ctx.restore();
  frameBox('frame', 'title', CX - wT / 2, CX + wT / 2, 440, 516);
  tx(ctx, title, CX, 479, { ...ts, alpha: a0, g: 'title' });
  const rows = [
    { l: ['Thông báo thành công'], note: ON.message, n: ON.bad.success, y: 690, at: t0 + .4, circ: null },
    { l: ['Tệp được tạo'], note: 'chưa được tạo', n: ON.bad.file, y: 890, at: K.row2 - .5, circ: K.row2 + .2 },
    { l: ['PermissionError', 'trong kết quả'], note: 'Thông báo không nhắc đến quyền ghi', n: ON.bad.permission, y: 1090, at: K.row3, circ: K.circle3 },
  ];
  for (const r of rows) {
    const k = at(t, r.at, .4); if (k < .02) continue;
    ctx.save(); ctx.globalAlpha = k; ctx.fillStyle = 'rgba(244,241,232,.2)'; ctx.fillRect(190, r.y - 90, 700, 2); ctx.restore();
    const g = 'row' + r.y, off = (1 - easeOut((t - r.at) / .4)) * -26;
    const two = r.l.length === 2;
    r.l.forEach((s, i) => tx(ctx, s, 190 + off, r.y - 36 + (two ? i * 44 - 16 : 0), { size: 40, weight: 800, align: 'left', alpha: k, g, color: s === 'PermissionError' ? C : CH }));
    tx(ctx, r.note, 190 + off, r.y + (two ? 52 : 30), { size: 31, weight: 600, align: 'left', alpha: k, g, color: GREY });
    tx(ctx, String(r.n), 884 - off * 0, r.y - 8, { size: 150, weight: 800, italic: true, family: 'Barlow', align: 'right', alpha: k, g, color: Y });
    if (r.circ !== null) {
      const cp = (t - r.circ) / .4;
      ctx.save(); ring(ctx, 842, r.y - 32, 62, 70, R, cp, 1, 5 + r.y); ctx.restore();
    }
  }
}
function stampBoard(t) {
  board();
  const t0 = K.FLAT1;
  const f = { size: 66, weight: 900 };
  const l1 = 'Báo xong', l2 = 'sau khi ghi xong';
  const fs = fit(l2, f, 600);
  const w = Math.min(716, Math.max(tw(l1, fs), tw(l2, fs)) + 84), h = 250;
  const k = clamp((t - K.stamp) / .35);
  // ô trống chờ con dấu (nét đứt vàng, không chữ): điểm nhấn trong lúc VO đọc "Với việc bắt buộc như ghi báo cáo"
  if (k <= 0) {
    const sa = at(t, K.FLAT1 + .2, .35) * (0.55 + 0.25 * Math.sin((t - K.FLAT1) * 5));
    if (sa > .01) {
      ctx.save(); ctx.globalAlpha = sa; ctx.strokeStyle = Y; ctx.lineWidth = 6; ctx.setLineDash([22, 16]);
      ctx.strokeRect(CX - w / 2, 840 - h / 2, w, h); ctx.restore();
      frameBox('frame', 'stampslot', CX - w / 2, CX + w / 2, 840 - h / 2, 840 + h / 2);
    }
  }
  if (k > 0) {
    const dy = -(1 - easeOut(k)) * 320 + (k > .75 ? -10 * Math.sin((k - .75) * 4 * Math.PI) : 0);
    const cy = 840 + dy;
    ctx.save(); ctx.globalAlpha = Math.min(1, k * 5);
    rr(ctx, CX - w / 2, cy - h / 2, w, h, 12, 'rgba(8,12,14,.96)', Y, 6);
    ctx.restore();
    frameBox('frame', 'stamp', CX - w / 2, CX + w / 2, cy - h / 2, cy + h / 2);
    tx(ctx, l1, CX, cy - 46, { ...fs, color: Y, g: 'stamp', alpha: Math.min(1, k * 5) });
    tx(ctx, l2, CX, cy + 46, { ...fs, color: CH, g: 'stamp', alpha: Math.min(1, k * 5) });
    if (k > .6 && k < .9) { ctx.fillStyle = `rgba(255,255,255,${.3 * Math.sin((k - .6) / .3 * Math.PI)})`; ctx.fillRect(0, 0, W, H); }
  }
}
function outro(t) {
  board();
  const w = 716, h = 330, y = 760, a = at(t, wipes[2] + .15, .3);
  ctx.save(); ctx.globalAlpha = a;
  rr(ctx, CX - w / 2, y, w, h, 18, 'rgba(8,12,14,.94)', 'rgba(244,241,232,.16)', 1.5); rr(ctx, CX - w / 2, y, 12, h, 6, Y);
  ctx.restore();
  frameBox('frame', 'cta', CX - w / 2, CX + w / 2, y, y + h);
  const f1 = fit('Follow kênh và ấn thích', { size: 56, weight: 800 }, 600), f2 = fit('để không bỏ lỡ video mới!', { size: 56, weight: 800 }, 600);
  const sz = Math.min(f1.size, f2.size);
  tx(ctx, 'Follow kênh và ấn thích', CX, y + 82, { size: sz, weight: 800, alpha: a, g: 'cta' });
  tx(ctx, 'để không bỏ lỡ video mới!', CX, y + 156, { size: sz, weight: 800, alpha: a, g: 'cta', color: Y });
  ctx.fillStyle = 'rgba(244,241,232,.2)'; ctx.globalAlpha = a; ctx.fillRect(CX - 260, y + 214, 520, 2); ctx.globalAlpha = 1;
  tx(ctx, 'Giọng đọc tạo bằng TTS (AI)', CX, y + 274, { size: 36, weight: 600, color: GREY, alpha: a, g: 'cta' });
}

// ───────────── làm phẳng đoạn quay xuống bảng ─────────────
const SNAP = document.createElement('canvas'); SNAP.width = W; SNAP.height = FH; const SC2 = SNAP.getContext('2d');
function flatten(t) {
  const k = clamp((t - K.FLAT0) / (K.FLAT1 - K.FLAT0));
  stampBoard(-1);
  // ảnh nguồn: đoạn quay đã vẽ ở thời điểm FLAT0
  ctx.save();
  const th = easeIO(k) * 1.25, D = 1500, ck = Math.cos(th), sk = Math.sin(th);
  ctx.globalAlpha = 1 - smooth((k - .55) / .45);
  const N = 6;
  for (let y = 0; y < FH; y += N) {
    const ys = (y + N / 2) - FH / 2;
    const z = 1 + ys * sk / D;
    const sy = ys * ck / z, scale = 1 / z;
    ctx.drawImage(SNAP, 0, y, W, N, CX - W * scale / 2, 845 + sy - N * ck * scale / 2, W * scale, Math.max(1, N * ck * scale + 1));
  }
  ctx.restore();
}

// ───────────── quét vàng ─────────────
function wipeBand(t, w) {
  const k = (t - (w - .17)) / .34; if (k < 0 || k > 1) return;
  const xc = lerp(-340, W + 340, k), sl = .36, x = (y, off) => xc + off + (960 - y) * sl;
  ctx.save();
  ctx.beginPath(); ctx.moveTo(x(0, -200), 0); ctx.lineTo(x(0, 200), 0); ctx.lineTo(x(H, 200), H); ctx.lineTo(x(H, -200), H); ctx.closePath();
  ctx.fillStyle = Y; ctx.fill();
  for (const sgn of [-1, 1]) { ctx.beginPath(); ctx.moveTo(x(0, sgn * 200), 0); ctx.lineTo(x(0, sgn * 235), 0); ctx.lineTo(x(H, sgn * 235), H); ctx.lineTo(x(H, sgn * 200), H); ctx.closePath(); ctx.fillStyle = 'rgba(8,12,14,.92)'; ctx.fill(); }
  ctx.restore();
}
const wipeLine = (t, w) => { const k = (t - (w - .17)) / .34, xc = lerp(-340, W + 340, clamp(k)), sl = .36; return y => xc + (960 - y) * sl; };

// ───────────── cảnh ─────────────
let snapT = -1;
function sceneIndex(t) { return t < wipes[0] ? 0 : t < wipes[1] ? 1 : t < K.FLAT0 ? 2 : t < wipes[2] ? 3 : 4; }
function modeOf(t, idx) {
  if (idx === 1 || idx === 3) return 'analysis';
  const sg = footageSeg(t); return sg.mode;
}
function drawScene(i, t) {
  if (i === 0 || i === 2) {
    board();
    const r = footageScene(t);
    const s = r.st;
    labels(t, i === 0 ? LAB1 : LAB2);
    scoreBar(s.success, s.file);
    bug(modeOf(t, i)); chip();
    if (i === 0 && r.sg.glyph === 'rew') {   // ◀◀ TUA LẠI trong vùng nhãn
      const a = win(t, K.rewind0, K.P0, .05, .1);
      const rf = { size: 96, weight: 800, italic: true, family: 'Barlow', ls: 3 };
      const rw = tw('TUA LẠI', rf), GAP = 36, AW = 96, rtot = AW + GAP + rw, rx0 = CX - rtot / 2;
      ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = C; ctx.translate(rx0 + AW / 2, 1092);
      for (const dx of [-26, 26]) { ctx.beginPath(); ctx.moveTo(dx + 22, -34); ctx.lineTo(dx - 22, 0); ctx.lineTo(dx + 22, 34); ctx.closePath(); ctx.fill(); }
      ctx.restore();
      tx(ctx, 'TUA LẠI', rx0 + AW + GAP + rw / 2, 1094, { size: 96, weight: 800, italic: true, family: 'Barlow', color: C, alpha: a, g: 'rew', ls: 3 });
    }
  } else if (i === 1) { dataBoard(t); scoreBar(ON.bad.success, ON.bad.file); bug('analysis'); chip(); }
  else if (i === 3) { stampBoard(t); scoreBar(ON.ok.success, ON.ok.file); bug('analysis'); chip(); }
  else outro(t);
}
function render(t) {
  layout = [];
  ctx.resetTransform(); ctx.globalAlpha = 1; ctx.filter = 'none';
  const w = wipes.find(x => Math.abs(t - x) < .17);
  const idx = sceneIndex(t);
  if (t >= K.FLAT0 && t < K.FLAT1) {
    // chụp đoạn quay tại FLAT0 một lần, rồi nghiêng
    drawScene(2, K.FLAT0 - 1e-4); layout = [];
    SC2.clearRect(0, 0, W, FH); SC2.drawImage(stage, 0, FY0, W, FH, 0, 0, W, FH); SC2.fillStyle = '#0F1715'; SC2.fillRect(0, 1176 - FY0, W, FH - (1176 - FY0));
    board(); flatten(t); scoreBar(ON.ok.success, ON.ok.file); bug('analysis'); chip();
  } else if (w !== undefined) {
    const prev = sceneIndex(w - .18), next = sceneIndex(w + .18);
    drawScene(prev, Math.min(t, w - 1e-3));
    const line = wipeLine(t, w);
    ctx.save(); ctx.beginPath(); ctx.moveTo(-10, 0); ctx.lineTo(line(0), 0); ctx.lineTo(line(H), H); ctx.lineTo(-10, H); ctx.closePath(); ctx.clip();
    layout = layout.filter(b => false);
    drawScene(next, Math.max(t, w + 1e-3));
    ctx.restore();
    layout = [];
  } else drawScene(idx, t);
  const cue = cues.find(c => c.burn && c.t0 <= t && t < c.t1);
  if (cue && !q.has('nosub')) caption(cue, t);
  if (w !== undefined) wipeBand(t, w);
}

window.DUR = duration;
window.render = render;
window.inspectLayout = t => { render(t); return layout.slice(); };
window.READY = true;
