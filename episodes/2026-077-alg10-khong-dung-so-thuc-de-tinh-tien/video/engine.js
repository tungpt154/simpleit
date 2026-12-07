// engine.js — ALG-10 (sketchnote, 1080×1920, 24 fps): bút fineliner + bút dạ xám + một vàng, chữ viết theo xương glyph.
// Chép cấu trúc engine của styles/sketchnote/demo/index.html (STYLE.md §10) rồi đổi cho khổ dọc: trang là một cuộn dài, máy chạy dọc theo trang (x cố định = 540),
// chữ canh giữa theo NÉT MỰC (actualBoundingBox), kiểm vẽ ngoài khung (cull), lưới chấm + hạt giấy neo theo trang. Hai font: Itim (KB, chữ đậm) và Patrick Hand (PH, ghi chú/code) — cả hai có đủ tiếng Việt.
const W = 1080, H = 1920, FPS = 24, CX = 540;
const cv = document.getElementById('c'), ctx = cv.getContext('2d');
const OC = document.createElement('canvas'); OC.width = W; OC.height = H; const octx = OC.getContext('2d');
const PL = { paper: '#fbfaf6', ink: [30, 30, 34], ink2: '#5b5852', acc: [255, 205, 40], accA: 0.80, accD: [245, 170, 0], accS: [232, 140, 0],
  shd: [100, 100, 110], shd2: [80, 80, 92], shd3: [52, 52, 64], dot: [150, 144, 132] };
const rgba = (c, a) => `rgba(${c.map(v => Math.round(v)).join(',')},${a})`;
const hex = c => '#' + c.map(v => Math.round(v).toString(16).padStart(2, '0')).join('');
const PAPER = PL.paper, DOT = rgba(PL.dot, 0.55), INK = hex(PL.ink), INK2 = PL.ink2;
const YEL = rgba(PL.acc, PL.accA), YELD = rgba(PL.accD, 0.95), YELS = rgba(PL.accS, 0.22);
const GRY = rgba(PL.shd, 0.16), GRY2 = rgba(PL.shd2, 0.28), GRYD = rgba(PL.shd3, 0.45);
const TAU = Math.PI * 2;
let SEED = 1, BOIL = 0;
function rnd() { SEED |= 0; SEED = SEED + 0x6D2B79F5 | 0; let t = Math.imul(SEED ^ SEED >>> 15, 1 | SEED); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }
const rr = (a, b) => a + (b - a) * rnd();
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, t) => a + (b - a) * t;
const eio = t => { t = clamp(t); return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
const eo = t => 1 - Math.pow(1 - clamp(t), 3);
const BO = [0, 1, -0.8];

// ---------- hình học ----------
function resample(pts, step = 3) { const out = [pts[0].slice()]; for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i]; const n = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0) / step)); for (let k = 1; k <= n; k++) out.push([x0 + (x1 - x0) * k / n, y0 + (y1 - y0) * k / n]); } return out; }
function plen(pts) { let s = 0; for (let i = 1; i < pts.length; i++) s += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); return s; }
function noiseFn(amp) { const ks = [[amp, rr(0.003, 0.008), rr(0, TAU), rr(0.35, 0.7)], [amp * 0.5, rr(0.012, 0.022), rr(0, TAU), rr(0.35, 0.7)], [amp * 0.22, rr(0.035, 0.06), rr(0, TAU), rr(0.35, 0.7)]]; const b = BO[BOIL]; return s => ks.reduce((a, [A, f, p, d]) => a + A * Math.sin(f * s + p + d * b), 0); }
function jitter(pts, amp) { const P = resample(pts, 3), n = noiseFn(amp), out = []; let s = 0; for (let i = 0; i < P.length; i++) { if (i) s += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)]; let tx = b[0] - a[0], ty = b[1] - a[1]; const L = Math.hypot(tx, ty) || 1; tx /= L; ty /= L; const d = n(s); out.push([P[i][0] - ty * d, P[i][1] + tx * d]); } return out; }
const line = (x1, y1, x2, y2) => [[x1, y1], [x2, y2]];
function ell(cx, cy, rx, ry, a0 = 0, a1 = TAU, n = 90, rot = 0) { const p = [], c = Math.cos(rot), s = Math.sin(rot); for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n, x = rx * Math.cos(a), y = ry * Math.sin(a); p.push([cx + x * c - y * s, cy + x * s + y * c]); } return p; }
function rrect(x, y, w, h, r) { const p = []; const arc = (cx, cy, a0) => { for (let i = 0; i <= 8; i++) { const a = a0 + Math.PI / 2 * i / 8; p.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); } }; arc(x + w - r, y + r, -Math.PI / 2); arc(x + w - r, y + h - r, 0); arc(x + r, y + h - r, Math.PI / 2); arc(x + r, y + r, Math.PI); return p; }
function bez(p0, p1, p2, p3, n = 40) { const o = []; for (let i = 0; i <= n; i++) { const t = i / n, u = 1 - t; o.push([u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0], u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1]]); } return o; }
const shift = (pts, dx, dy) => pts.map(([x, y]) => [x + dx, y + dy]);
function pathOf(pts, close = true) { const p = new Path2D(); p.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) p.lineTo(pts[i][0], pts[i][1]); if (close) p.closePath(); return p; }
function bbox(pts) { let a = 1e9, b = 1e9, c = -1e9, d = -1e9; for (const [x, y] of pts) { a = Math.min(a, x); b = Math.min(b, y); c = Math.max(c, x); d = Math.max(d, y); } return [a, b, c, d]; }

// ---------- bút fineliner ----------
function inkDraw(pts, o, prog) {
  let { w = 3, amp = 1.5, passes = 2, col = INK, closed = false, alpha = 1, dash = null } = o; w *= 1.2; let base;
  if (closed) { base = resample(pts.concat([pts[0]]), 3); const st = Math.floor(rr(0, base.length)); base = base.slice(st).concat(base.slice(1, st + 1)); base = base.concat(base.slice(1, 2 + Math.floor(base.length * rr(0.02, 0.05)))); } else base = resample(pts, 3);
  ctx.save(); ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (let p = 0; p < passes; p++) {
    const P = jitter(base, amp * (p ? 1.4 : 1)); const n = Math.max(2, Math.floor(P.length * prog)); const wn = noiseFn(0.22); ctx.globalAlpha = alpha * (p ? 0.5 : 0.94); let s = 0;
    const CH = dash ? 2 : 6;
    for (let i = 0; i < n - 1; i += CH) {
      let on = true; if (dash) on = (s % (dash[0] + dash[1])) < dash[0];
      const end = Math.min(n - 1, i + CH); for (let j = i + 1; j <= end; j++) s += Math.hypot(P[j][0] - P[j - 1][0], P[j][1] - P[j - 1][1]);
      if (!on) continue;
      ctx.beginPath(); ctx.moveTo(P[i][0], P[i][1]); for (let j = i + 1; j <= end; j++) ctx.lineTo(P[j][0], P[j][1]);
      ctx.lineWidth = w * (p ? 0.62 : 1) * (1 + wn(i * 3)); ctx.stroke();
    }
  }
  ctx.restore();
}
// ---------- bút dạ ----------
function markerDraw(clips, o, prog) {
  const { col = GRY, w = 18, ang = -0.55, gap = 0.62, amp = 2.2, edge = true, op = 'multiply' } = o;
  const region = jitter(clips[0].concat([clips[0][0]]), amp); const [x0, y0, x1, y1] = bbox(region), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, R = Math.hypot(x1 - x0, y1 - y0) / 2 + w;
  const strokes = []; for (let o2 = -R; o2 < R; o2 += w * gap * rr(0.85, 1.15)) strokes.push([o2, w * rr(0.9, 1.08), rr(-4, 4), rr(-6, 6), rr(-6, 6), rr(-2, 2)]);
  ctx.save(); ctx.clip(pathOf(region));
  if (clips.length > 1) { const p = pathOf(region); for (let i = 1; i < clips.length; i++) p.addPath(pathOf(clips[i])); ctx.clip(p, 'evenodd'); }
  ctx.globalCompositeOperation = op; ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.translate(cx, cy); ctx.rotate(ang); const stop = -R + 2 * R * prog;
  for (const [o2, lw, bow, a, b, c] of strokes) { if (o2 >= stop) break; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(-R + a, o2); ctx.quadraticCurveTo(0, o2 + bow, R + b, o2 + c); ctx.stroke(); }
  ctx.restore();
  if (edge && prog >= 1) { ctx.save(); ctx.clip(pathOf(region)); ctx.globalCompositeOperation = 'multiply'; ctx.strokeStyle = col; ctx.globalAlpha = 0.45; ctx.lineWidth = 4; ctx.stroke(pathOf(region)); ctx.restore(); }
}
function mstrokeDraw(pts, o, prog) { const { col = YEL, w = 8, amp = 1 } = o; const P = jitter(pts, amp); const n = Math.max(2, Math.ceil(P.length * prog)); ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke(pathOf(P.slice(0, n), false)); ctx.restore(); }

// ---------- chữ viết tay theo xương glyph ----------
let GLY = null;
function textLayout(s, x, y, size, o = {}) {
  const { f = 'PH', align = 'left', jit = 1, sp = 0.98, rot = 0 } = o;
  ctx.save(); ctx.font = `${size}px ${f}`; ctx.letterSpacing = '0px';
  const ch = [...s.replace(/ /g, ' ')]; const ms = ch.map(c => ctx.measureText(c)); const G = GLY[f], chars = []; let L = 0, cx = 0;
  ch.forEach((c, i) => {
    const dy = rr(-1, 1) * jit * size * 0.03, r = rr(-1, 1) * jit * 0.045, k = rr(-1, 1);
    const sk = (G.g[c] || []).map(a => { const P = []; for (let j = 0; j < a.length; j += 2) P.push([a[j] * size, a[j + 1] * size]); return P; });
    const lens = sk.map(plen); const len = lens.reduce((a, b) => a + b, 0) + sk.length * size * 0.12;
    chars.push({ c, ox: cx, dy, r, sk, lens, len, L0: L, a: ms[i].actualBoundingBoxLeft, b: ms[i].actualBoundingBoxRight, w: ms[i].width * sp }); L += len; cx += ms[i].width * sp * (1 + k * 0.01);
  });
  ctx.restore();
  let i0 = 1e9, i1 = -1e9; for (const c of chars) if (c.c !== ' ') { i0 = Math.min(i0, c.ox - c.a); i1 = Math.max(i1, c.ox + c.b); }
  return { s, x, y, size, f, rot, chars, L, hw: G.hw * size, tot: cx, i0, i1, col: o.col || INK };
}
function textDraw(T, prog) {
  const target = prog * T.L; ctx.save(); ctx.translate(T.x, T.y); ctx.rotate(T.rot); ctx.font = `${T.size}px ${T.f}`; ctx.letterSpacing = '0px'; ctx.fillStyle = T.col; ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left';
  for (const C of T.chars) {
    if (C.L0 >= target) break; const part = target - C.L0; ctx.save(); ctx.translate(C.ox, C.dy); ctx.rotate(C.r);
    if (part >= C.len || !C.sk.length) { ctx.fillText(C.c, 0, 0); ctx.restore(); continue; }
    const m = ctx.getTransform(); octx.setTransform(1, 0, 0, 1, 0, 0); octx.clearRect(0, 0, W, H); octx.setTransform(m); octx.font = ctx.font; octx.letterSpacing = '0px'; octx.fillStyle = T.col; octx.textBaseline = 'alphabetic'; octx.textAlign = 'left'; octx.fillText(C.c, 0, 0);
    octx.globalCompositeOperation = 'destination-in'; octx.lineCap = 'round'; octx.lineJoin = 'round'; octx.lineWidth = T.hw * 2.9 + 1.5; octx.strokeStyle = '#000'; let left = part; octx.beginPath();
    for (let k = 0; k < C.sk.length && left > 0; k++) {
      const P = C.sk[k]; octx.moveTo(P[0][0], P[0][1]); if (P.length === 1) octx.lineTo(P[0][0] + 0.1, P[0][1]);
      for (let j = 1; j < P.length && left > 0; j++) { const d = Math.hypot(P[j][0] - P[j - 1][0], P[j][1] - P[j - 1][1]); if (d <= left) { octx.lineTo(P[j][0], P[j][1]); left -= d; } else { const u = left / d; octx.lineTo(P[j - 1][0] + (P[j][0] - P[j - 1][0]) * u, P[j - 1][1] + (P[j][1] - P[j - 1][1]) * u); left = 0; } }
      left -= T.size * 0.12;
    }
    octx.stroke(); octx.globalCompositeOperation = 'source-over'; ctx.restore(); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(OC, 0, 0); ctx.restore();
  }
  ctx.restore();
}

// ---------- dòng thời gian nét vẽ ----------
const EL = []; let BSEED = 1000, CURY = 0;   // CURY: toạ độ trang của gốc khối đang dựng (mọi hình vẽ theo toạ độ cục bộ của khối)
function addEl(t0, d, kind, draw, wx, yr) { const oy = CURY; EL.push({ t0, d: Math.max(d, 1 / FPS), kind, draw: p => { ctx.save(); ctx.translate(0, oy); draw(p); ctx.restore(); }, seed: (BSEED += 7919), wx, y0: yr ? yr[0] + oy : -1e9, y1: yr ? yr[1] + oy : 1e9 }); return t0 + d; }
const cen = pts => { const b = bbox(pts); return (b[0] + b[2]) / 2; }, yrOf = (pts, m = 14) => { const b = bbox(pts); return [b[1] - m, b[3] + m]; };
const INK_ = (pts, o, t0, d) => addEl(t0, d, 'pen', p => inkDraw(pts, o, p), cen(pts), yrOf(pts));
const MRK = (clips, o, t0, d) => addEl(t0, d, 'marker', p => markerDraw(clips, o, p), cen(clips[0]), yrOf(clips[0], 30));
const MST = (pts, o, t0, d) => addEl(t0, d, 'marker', p => mstrokeDraw(pts, o, p), cen(pts), yrOf(pts, (o.w || 8) + 10));
const FILL = (pts, t0) => addEl(t0, 0, 'fill', () => { ctx.save(); ctx.fillStyle = PAPER; ctx.fill(pathOf(pts)); ctx.restore(); }, cen(pts), yrOf(pts));
const PAGE_TEXTS = [];
// TXT: align 'center' = tâm NÉT MỰC tại x; 'left' = mép mực trái tại x; 'right' = mép mực phải tại x. d mặc định theo cg ký tự/giây.
function TXT(s, x, y, size, o, t0, d) {
  const T = textLayout(s, 0, y, size, o); const sh = o.align === 'center' ? (T.i0 + T.i1) / 2 : o.align === 'right' ? T.i1 : T.i0; T.x = x - sh;
  return placeText(T, s, size, o, t0, d);
}
function placeText(T, s, size, o, t0, d) {
  const n = [...s].filter(c => c !== ' ').length; const dd = d == null ? Math.max(0.12, n / (o.cg || 13)) : d;
  const oy = CURY; const end = addEl(t0, dd, 'write', p => textDraw(T, p), T.x + T.tot / 2, [T.y - size * 1.0, T.y + size * 0.4]);
  PAGE_TEXTS.push({ T, t0, d: dd, oy, id: o.id || ('t' + PAGE_TEXTS.length), grp: o.grp || 'txt', ctr: o.align === 'center' && x_is_c(T, o) }); return end;
}
const x_is_c = (T, o) => Math.abs((T.x + (T.i0 + T.i1) / 2) - CX) < 0.01;
// khối nhiều dòng canh trái trong một khối canh giữa: các dòng cùng mép trái; tâm nét mực của khối (từ mép trái nhất đến mép phải nhất) = cx
function BLOCK(lines, cx, y0, lh, size, o, t0s, ds) {
  const Ts = lines.map((s, i) => textLayout(s, 0, y0 + i * lh, size, { ...o, align: 'left' }));
  const m0 = Math.min(...Ts.map(T => T.i0)), m1 = Math.max(...Ts.map(T => T.i1)); const X = cx - (m0 + m1) / 2; const ends = [];
  Ts.forEach((T, i) => { T.x = X; ends.push(placeText(T, lines[i], size, { ...o, id: (o.id || 'b') + i, align: 'left' }, t0s[i], ds ? ds[i] : null)); }); PAGE_TEXTS[PAGE_TEXTS.length - 1].blk = true; return { Ts, X, w: m1 - m0, x0: X + m0, x1: X + m1, ends };
}
// khoảng x [a, b] (toạ độ trang) của các ký tự i0..i1-1 của một chữ đã đặt
const tokX = (T, i0, i1) => [T.x + T.chars[i0].ox - 4, T.x + T.chars[i1 - 1].ox + T.chars[i1 - 1].w + 2];

// ---------- bộ phận ----------
function dropShadow(pts, dx, dy, t0, d = 0.12, o = {}) { MRK([shift(pts, dx, dy), pts], { col: GRY2, w: 12, ...o }, t0, d); }
function boxC(cx, y, w, h, t0, d = 0.32, sh = true) { const p = rrect(cx - w / 2, y, w, h, 28); if (sh) dropShadow(p, 9, 10, t0 + d * 0.9); return INK_(p, { closed: true, w: 3.2, amp: 1.6 }, t0, d) + 0.12; }
function ribbon(cx, cy, w, h, t0, o = {}) {
  const { fill = YEL, arc = 3, d = 0.3, tl = h * 0.95 } = o; const dy = h * 0.34;
  for (const sd of [-1, 1]) { const xe = cx + sd * w / 2;
    const tp = [[xe - sd * h * 0.4, cy - h / 2 + dy], [xe + sd * tl, cy - h / 2 + dy], [xe + sd * (tl - h * 0.36), cy + dy], [xe + sd * tl, cy + h / 2 + dy], [xe - sd * h * 0.4, cy + h / 2 + dy]];
    FILL(tp, t0 + d * 0.5); MRK([tp], { col: GRY2, w: 14, ang: 0.9 }, t0 + d * 0.7, d * 0.3); INK_(tp, { closed: true, w: 2.8, amp: 0.9 }, t0 + d * 0.5, d * 0.35);
    MRK([[[xe, cy + h / 2 - 2], [xe, cy + h / 2 + dy], [xe - sd * h * 0.4, cy + h / 2 + dy]]], { col: GRYD, w: 8, edge: false }, t0 + d * 0.8, d * 0.2); }
  const body = [], N = 40; for (let i = 0; i <= N; i++) { const u = i / N; body.push([cx - w / 2 + w * u, cy - h / 2 - arc * Math.sin(Math.PI * u)]); } for (let i = N; i >= 0; i--) { const u = i / N; body.push([cx - w / 2 + w * u, cy + h / 2 - arc * Math.sin(Math.PI * u)]); }
  FILL(body, t0); if (fill) MRK([body], { col: fill, w: 20 }, t0 + d * 0.55, d * 0.45); INK_(body, { closed: true, w: 3.2, amp: 1 }, t0, d * 0.6); return t0 + d;
}
// mũi tên dày màu vàng từ (x1,y1) tới (x2,y2) (mọi hướng)
function fatArrow(x1, y1, x2, y2, t0, o = {}) {
  const h = o.h || 30, hh = o.hh || 36, hl = o.hl || 36, d = o.d || 0.22; const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, nx = -uy, ny = ux;
  const P = (a, b) => [x1 + ux * a + nx * b, y1 + uy * a + ny * b];
  const p = [P(0, -h / 2), P(L - hl, -h / 2 - 2), P(L - hl + 2, -hh), P(L, 0), P(L - hl + 2, hh), P(L - hl, h / 2 + 2), P(0, h / 2)];
  dropShadow(p, 5, 6, t0 + d, 0.08, { w: 10 }); FILL(p, t0); MRK([p], { col: YEL, w: 14 }, t0 + d * 0.6, d * 0.5); return INK_(p, { closed: true, w: 3, amp: 0.9 }, t0, d * 0.7) + d * 0.4;
}
function arrowHead(x, y, ang, s, o, t0, d = 0.05) { return INK_([[x + Math.cos(ang + 2.6) * s, y + Math.sin(ang + 2.6) * s], [x, y], [x + Math.cos(ang - 2.6) * s, y + Math.sin(ang - 2.6) * s]], { w: 3, amp: 0.5, passes: 1, ...o }, t0, d); }
function inkArrow(pts, o, t0, d) { const P = resample(pts, 3); const e = INK_(P, o, t0, d); const a = P[P.length - 1], b = P[Math.max(0, P.length - 6)]; return arrowHead(a[0], a[1], Math.atan2(a[1] - b[1], a[0] - b[0]), o.head || 14, { w: o.w || 3 }, e); }
// vàng quệt dưới/sau một đoạn chữ (luồng "0.1")
function swash(x0, x1, y, t0, d = 0.25, hgt = 30) { return MST([[x0, y], [(x0 + x1) / 2, y - 3], [x1, y + 2]], { col: YEL, w: hgt, amp: 1.4 }, t0, d); }
function circleAround(x0, x1, y0, y1, t0, d = 0.3, o = {}) { const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2; return INK_(ell(cx, cy, (x1 - x0) / 2 + 10, (y1 - y0) / 2 + 8, -0.5, -0.5 + TAU * 1.06, 70, -0.04), { w: 3.2, amp: 1.2, passes: 2, ...o }, t0, d); }
function wavyUnder(x0, x1, y, t0, d = 0.3) { const p = []; for (let i = 0; i <= 30; i++) { const u = i / 30; p.push([x0 + (x1 - x0) * u, y + Math.sin(u * 14) * 3]); } return INK_(p, { w: 2.6, amp: 0.4, passes: 1 }, t0, d); }
function tick(cx, cy, s, t0, d = 0.16) { return INK_([[cx - s * 0.5, cy], [cx - s * 0.12, cy + s * 0.42], [cx + s * 0.55, cy - s * 0.5]], { w: 5, amp: 0.5, passes: 2 }, t0, d); }
function cross(cx, cy, s, t0, d = 0.2) { INK_(line(cx - s * 0.4, cy - s * 0.4, cx + s * 0.4, cy + s * 0.4), { w: 5, amp: 0.4, passes: 2 }, t0, d * 0.5); return INK_(line(cx + s * 0.4, cy - s * 0.4, cx - s * 0.4, cy + s * 0.4), { w: 5, amp: 0.4, passes: 2 }, t0 + d * 0.5, d * 0.5); }

// ---------- máy ----------
let CAMK = [];   // [t, cy (toạ độ trang), z, ease]
function cam(t) {
  const K = CAMK, n = K.length; if (t <= K[0][0]) return { x: CX, y: K[0][1], z: K[0][2] }; if (t >= K[n - 1][0]) return { x: CX, y: K[n - 1][1], z: K[n - 1][2] };
  let i = 0; while (i < n - 2 && t >= K[i + 1][0]) i++; const a = K[i], b = K[i + 1]; let u = clamp((t - a[0]) / (b[0] - a[0]));
  u = b[3] === 'whip' ? (u < 0.5 ? 16 * u ** 5 : 1 - Math.pow(-2 * u + 2, 5) / 2) : eio(u);
  return { x: CX, y: lerp(a[1], b[1], u), z: Math.exp(lerp(Math.log(a[2]), Math.log(b[2]), u)) };
}
const toScreen = (c, x, y) => [(x - c.x) * c.z + W / 2, (y - c.y) * c.z + H / 2];
// ---------- giấy ----------
let GRAIN = null; const GT = 1024;
function makeGrain() { const g0 = document.createElement('canvas'); g0.width = g0.height = GT; const g = g0.getContext('2d'); SEED = 9; for (let i = 0; i < 9000; i++) { g.fillStyle = `rgba(90,80,60,${rr(0.015, 0.05)})`; g.fillRect(rr(0, GT), rr(0, GT), rr(0.8, 2.6), rr(0.8, 2.6)); } GRAIN = ctx.createPattern(g0, 'repeat'); }
function paper(c) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = PAPER; ctx.fillRect(0, 0, W, H); ctx.setTransform(c.z, 0, 0, c.z, W / 2 - c.x * c.z, H / 2 - c.y * c.z);
  const x0 = c.x - W / 2 / c.z, x1 = c.x + W / 2 / c.z, y0 = c.y - H / 2 / c.z, y1 = c.y + H / 2 / c.z;
  ctx.fillStyle = GRAIN; ctx.fillRect(x0, y0, x1 - x0, y1 - y0); ctx.fillStyle = DOT; const st = 26;
  for (let y = Math.floor((y0 - 13) / st) * st + 13; y < y1 + st; y += st) for (let x = Math.floor((x0 - 13) / st) * st + 13; x < x1 + st; x += st) { ctx.beginPath(); ctx.arc(x, y, 1.3, 0, TAU); ctx.fill(); }
}
// ---------- phụ đề (mảnh giấy dán băng washi, toạ độ màn hình) + nhãn trên cùng ----------
let TL = null; const QS = new URLSearchParams(location.search), NOSUB = !!QS.get('nosub'), FROM = +(QS.get('from') || 0);
const SUBBOT = 1436, SUBFONT = '40px PH', TABFONT = '31px PH';
const inkW = (s, font) => { ctx.font = font; ctx.letterSpacing = '0px'; const m = ctx.measureText(s); return [m.actualBoundingBoxLeft, m.actualBoundingBoxRight]; };
function slipGeom(lines) { const ws = lines.map(l => { const [a, b] = inkW(l, SUBFONT); return { a, b, w: a + b }; }); const cw = Math.max(...ws.map(x => x.w)) + 76, ch = 24 + lines.length * 50; return { ws, cw, ch, x0: CX - cw / 2, y0: SUBBOT - ch }; }
function slip(lines, a, rise, font, x0, y0, cw, ch, tapeRight, col) {
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.fillStyle = 'rgba(80,80,92,0.10)'; ctx.fill(pathOf(rrect(x0 + 4, y0 + 5 + rise, cw, ch, 10)));
  ctx.fillStyle = PAPER; ctx.globalAlpha = a * 0.95; ctx.fill(pathOf(rrect(x0, y0 + rise, cw, ch, 10)));
  ctx.globalAlpha = a; ctx.save(); ctx.translate(tapeRight ? x0 + cw - 30 : x0 + 30, y0 + 2 + rise); ctx.rotate(tapeRight ? 0.16 : -0.16); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = rgba(PL.shd, 0.22); ctx.fillRect(-34, -11, 68, 22); ctx.restore();
  ctx.restore();
}
function subtitles(t) {
  if (NOSUB || !TL) return; const L = TL.cues.find(l => l.burn && t >= l.t0 && t < l.t1); if (!L) return; const lines = L.text.split('\n').map(s => s.replace(/ /g, ' ')), g = slipGeom(lines);
  const a = clamp(Math.min(L.t0 <= 0 ? 1 : (t - L.t0) / 0.2, (L.t1 - t) / 0.2)), rise = (1 - eo(clamp((t - L.t0) / 0.3))) * 6; slip(lines, a, rise, SUBFONT, g.x0, g.y0, g.cw, g.ch, false);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.fillStyle = INK; ctx.font = SUBFONT; ctx.letterSpacing = '0px'; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  lines.forEach((l, i) => ctx.fillText(l, CX - (g.ws[i].b - g.ws[i].a) / 2, g.y0 + 12 + 42 + i * 50 + rise)); ctx.restore();
}
const TABTXT = 'Mọi số tiền trong video là ví dụ giả định';
function tab(t) {
  const c0 = cam(t), c1 = cam(t + 1 / FPS), spd = Math.abs(c1.y - c0.y) * c0.z; const a = clamp(1 - (spd - 6) / 14); if (a <= 0.02) return;; const [la, lb] = inkW(TABTXT, TABFONT), tw = la + lb, cw = tw + 64, ch = 46, x0 = CX - cw / 2, y0 = 262;   // nhãn cố định mờ đi khi trang trượt nhanh (không để dải cũ chạm nhãn)
  slip([TABTXT], a, 0, TABFONT, x0, y0, cw, ch, true);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.fillStyle = INK2; ctx.font = TABFONT; ctx.letterSpacing = '0px'; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; ctx.fillText(TABTXT, CX - (lb - la) / 2, y0 + 33 + 0); ctx.restore();
}
// ---------- khung chữ trên màn hình cho công cụ kiểm tra bố cục ----------
window.TEXTS = t => {
  t += FROM; const c = cam(t), out = [];
  PAGE_TEXTS.forEach(({ T, t0, d, oy, id, grp, ctr }) => { if (t < t0) return; const x0 = T.x + T.i0, x1 = T.x + T.i1, y0 = T.y - T.size * 0.78 + oy, y1 = T.y + T.size * 0.24 + oy; const [a0, b0] = toScreen(c, x0, y0), [a1, b1] = toScreen(c, x1, y1);
    out.push({ id, text: T.s, grp, ctr: ctr ? 540 : 0, x0: a0, y0: b0, x1: a1, y1: b1, a: t >= t0 + d ? 1 : 0.6, done: t >= t0 + d }); });
  if (!NOSUB && TL) { const L = TL.cues.find(l => l.burn && t >= l.t0 && t < l.t1); if (L) { const lines = L.text.split('\n').map(s => s.replace(/ /g, ' ')), g = slipGeom(lines); out.push({ id: 'sub', text: lines.join(' / '), grp: 'sub', ctr: 540, x0: g.x0, y0: g.y0, x1: g.x0 + g.cw, y1: SUBBOT, a: 1, done: true }); } }
  { const [la, lb] = inkW(TABTXT, TABFONT); if (t > 0.5) out.push({ id: 'tab', text: TABTXT, grp: 'tab', ctr: 540, x0: CX - (la + lb) / 2 - 32, y0: 262, x1: CX + (la + lb) / 2 + 32, y1: 308, a: 1, done: true }); }
  return out;
};
window.MOVING = t => { t += FROM; const a = cam(t), b = cam(t + 1 / FPS); return Math.abs(a.y - b.y) * a.z > 3 || Math.abs(Math.log(a.z / b.z)) > 0.002; };
const TO = +(QS.get('to') || 1e9);
function renderFilm(t) {
  const f = Math.round(t * FPS); BOIL = Math.floor(f / 2) % 3; const c = cam(t); paper(c); const hy = H / 2 / c.z + 60, vy0 = c.y - hy, vy1 = c.y + hy;
  for (const e of EL) { if (t < e.t0) continue; if (e.y1 < vy0 || e.y0 > vy1) continue; SEED = e.seed; e.draw(clamp((t - e.t0) / e.d)); }
  tab(t); subtitles(t);
}
window.render = t => renderFilm(t + FROM);
window.CAMAT = cam;
