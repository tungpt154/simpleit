// film.js — IT-16 "Mutex và Semaphore khác nhau?" (Lemo-Opuscar · microgame · 1080×1920 · 24 fps)
// Một sân khấu cố định (nền tia nắng, tiêu đề, từ lệnh, TV, ngòi nổ đếm giờ, phụ đề) + mỗi nhịp lời đọc là một "microgame" vẽ bằng một chất liệu khác
// (sáp màu, bản vẽ, pixel, terminal, riso, giấy cắt, Swiss). Mốc thời gian lấy từ timeline.json (Whisper); code/kết quả từ onscreen.json (make_onscreen.py chạy lại research/code + assert).
const W = 1080, H = 1920, CX = 540, TAU = Math.PI * 2;
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, t) => a + (b - a) * t, seg = (t, a, b) => clamp((t - a) / (b - a));
const ss = t => { t = clamp(t); return t * t * (3 - 2 * t); }, eo = t => 1 - Math.pow(1 - clamp(t), 3), eio = t => { t = clamp(t); return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
const back = (t, s = 1.8) => { t = clamp(t) - 1; return 1 + t * t * ((s + 1) * t + s); };
const hash = n => { n = Math.sin(n * 127.1 + 311.7) * 43758.5453; return n - Math.floor(n); };
const cv = document.getElementById('c'), g = cv.getContext('2d');
let K = null, ON = null, TL = null, NOW = 0, BOX = [], MOV = false;
const EVL = [];
const ev = (t, type, o = {}) => EVL.push({ t: +t.toFixed(3), type, d: o.d ?? 0.1, pan: o.pan ?? 0, p: o.p ?? 0, v: o.v ?? 1 });

// ───────── sân khấu: bảng màu ─────────
const C = { ground: '#0b3a46', ground2: '#114b59', mag: '#ff5d4a', gold: '#ffe14d', cyan: '#1fd1d1', tv: '#6a4bdc', tvSh: '#4429a8', ink: '#0a1f2a', white: '#ffffff', lav: '#bfe9ee', ok: '#2ecf6e', bad: '#ff4d4d', cream: '#fff8e7', scr: '#06161d' };
const SC = { x: 204, y: 594, w: 672, h: 612 };           // màn hình TV (tâm x = 540)
const Xs = x => SC.x + x, Ys = y => SC.y + y;

// ───────── chữ: đo bằng nét mực (actualBoundingBox), ghi hộp cho check_center / check_layout ─────────
function inkM(s, font, ls = 0) { g.font = font; g.letterSpacing = ls + 'px'; const m = g.measureText(s); return { abl: m.actualBoundingBoxLeft, abr: m.actualBoundingBoxRight, asc: m.actualBoundingBoxAscent, desc: m.actualBoundingBoxDescent, w: m.actualBoundingBoxLeft + m.actualBoundingBoxRight }; }
const fontOf = (o, size) => o.mono ? `${o.w || 500} ${size}px JBM` : `${o.w || 400} ${size}px BVP`;
function TX(o) {
  if (NOW < o.t0) return null;
  const font = fontOf(o, o.size), ls = o.ls ?? (o.mono ? 0.2 : 0), m = inkM(o.s, font, ls);
  const left = o.align === 'l' ? o.x : o.align === 'r' ? o.x - m.w : o.x - m.w / 2, x = left + m.abl;
  const d = o.d ?? 0.2, k = d <= 0 ? 1 : clamp((NOW - o.t0) / d), al = (d <= 0 ? 1 : clamp((NOW - o.t0) / 0.1)) * (o.a ?? 1);
  BOX.push({ id: o.id || o.s.slice(0, 12), text: o.s, x0: left, x1: left + m.w, y0: o.y - m.asc, y1: o.y + m.desc, a: al, done: k >= 1, grp: o.grp || 'txt', ctr: o.align === 'l' || o.align === 'r' ? null : o.x, u: !!o.u, size: o.size });
  g.save(); g.globalAlpha *= al; g.font = font; g.letterSpacing = ls + 'px'; g.textAlign = 'left'; g.textBaseline = 'alphabetic';
  if (k < 1) { g.beginPath(); g.rect(left - 6, o.y - o.size * 1.3, (m.w + 12) * ss(k), o.size * 1.8); g.clip(); }
  if (o.halo) { g.lineJoin = 'round'; g.strokeStyle = o.haloCol || C.ink; g.lineWidth = o.halo; g.strokeText(o.s, x, o.y); }
  if (o.glow) { g.shadowColor = o.col; g.shadowBlur = 10; }
  if (o.drop) { g.fillStyle = o.dropCol; g.fillText(o.s, x + o.drop, o.y + o.drop); }
  g.fillStyle = o.col || C.ink; g.fillText(o.s, x, o.y); g.restore();
  return { left, w: m.w, x, asc: m.asc, desc: m.desc };
}
const TS = (id, s, lx, ly, size, o = {}) => TX({ id, s, x: Xs(lx), y: Ys(ly), size, t0: -1, ...o });   // toạ độ cục bộ trên màn hình, mặc định canh giữa
function RB(id, x0, y0, x1, y1, grp = 'obj', u = false) { BOX.push({ id, text: '', x0, y0, x1, y1, a: 1, done: true, grp, ctr: null, u }); }
function rr(x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, w, h, r); }
const FONTS = ['400', '600', '700', '800', '900'];

// ───────── chất liệu: mỗi chất liệu là một cách vẽ khối/chấm/đường ─────────
const P = {
  term: { bg: '#140d03', ink: '#ffb000', dim: '#7a5200', tile: '#241806' },
  crayon: { bg: '#f2e7cf', ink: '#2b2622', tile: '#fff6df', red: '#d9432f', blue: '#2f6fb5', green: '#3a9a54', gold: '#f5b400' },
  blue: { bg: '#0f3f99', ink: '#ffffff', dim: '#8fb0f0', tile: '#0c3180', gold: '#ffc928' },
  pixel: { bg: '#1d2b53', ink: '#fff1e8', dim: '#5f574f', tile: '#c2c3c7', tile2: '#83769c', red: '#ff004d', gold: '#ffc928', green: '#00e436', blue: '#29adff' },
  paper: { bg: '#d9b98b', ink: '#3b2a1a', tile: '#fff2d6', teal: '#2a9d8f', orange: '#e76f51', gold: '#ffc928', sh: '#9c7b4f' },
  swiss: { bg: '#f2f0ea', ink: '#111111', red: '#e63329', rule: '#111111' },
  riso: { bg: '#f4ecd8', pink: '#ff48b0', blue: '#0078bf', ink: '#0078bf' },
};
const wob = (i, a = 1.6) => (hash(i) - .5) * 2 * a;
function crLine(x1, y1, x2, y2, col, lw, seed) {
  const L = Math.hypot(x2 - x1, y2 - y1), n = Math.max(2, Math.round(L / 16)); g.save(); g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = col;
  for (let pass = 0; pass < 2; pass++) { g.globalAlpha = pass ? .55 : .9; g.lineWidth = lw * (pass ? .7 : 1); g.beginPath();
    for (let i = 0; i <= n; i++) { const u = i / n, x = lerp(x1, x2, u) + wob(seed * 31 + i * 3 + pass * 97), y = lerp(y1, y2, u) + wob(seed * 17 + i * 5 + pass * 53); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); }
  g.restore();
}
function hatch(x, y, w, h, col, seed, sp = 7) {
  g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.strokeStyle = col; g.lineWidth = 3.4; g.lineCap = 'round'; g.globalAlpha = .85;
  for (let d = -h; d < w + h; d += sp) { g.beginPath(); g.moveTo(x + d + wob(seed + d, 1.2), y + h); g.lineTo(x + d + h + wob(seed + d + 7, 1.2), y); g.stroke(); } g.restore();
}
const snap = v => Math.round(v / 4) * 4;
// box(m, x, y, w, h, {fill, line, lw, seed, sh, r})  — một khối chữ nhật; dot(m, x, y, r, {...}); ln(m, x1, y1, x2, y2, {col, lw, seed})
function box(m, x, y, w, h, o = {}) {
  const lw = o.lw || 3, seed = o.seed || 1;
  if (m === 'crayon') { if (o.fill) { g.fillStyle = o.fill === 'none' ? 'transparent' : lightOf(o.fill); if (o.fill !== 'none') { g.globalAlpha *= .55; g.fillRect(x, y, w, h); g.globalAlpha /= .55; hatch(x, y, w, h, o.fill, seed); } } const c = o.line || P.crayon.ink; crLine(x, y, x + w, y, c, lw, seed); crLine(x + w, y, x + w, y + h, c, lw, seed + 1); crLine(x + w, y + h, x, y + h, c, lw, seed + 2); crLine(x, y + h, x, y, c, lw, seed + 3); }
  else if (m === 'pixel') { x = snap(x); y = snap(y); w = snap(w); h = snap(h); if (o.sh) { g.fillStyle = '#000'; g.globalAlpha *= .4; g.fillRect(x + 8, y + 8, w, h); g.globalAlpha /= .4; } g.fillStyle = o.line || '#000'; g.fillRect(x, y, w, h); g.fillStyle = o.fill || P.pixel.tile; g.fillRect(x + 4, y + 4, w - 8, h - 8); if (o.fill !== 'none') { g.fillStyle = 'rgba(255,255,255,.28)'; g.fillRect(x + 4, y + 4, w - 8, 4); g.fillStyle = 'rgba(0,0,0,.22)'; g.fillRect(x + 4, y + h - 8, w - 8, 4); } }
  else if (m === 'blue') { g.save(); if (o.fill && o.fill !== 'none') { g.fillStyle = o.fill; g.fillRect(x, y, w, h); } g.strokeStyle = o.line || '#fff'; g.lineWidth = lw; g.strokeRect(x, y, w, h); g.restore(); }
  else if (m === 'term') { g.save(); if (o.fill && o.fill !== 'none') { g.fillStyle = o.fill; g.fillRect(x, y, w, h); } g.shadowColor = o.line || P.term.ink; g.shadowBlur = o.glow === 0 ? 0 : 8; g.strokeStyle = o.line || P.term.ink; g.lineWidth = lw; g.strokeRect(x, y, w, h); g.restore(); }
  else { // plain / paper / swiss / riso
    const r = o.r ?? 10; g.save(); if (o.sh) { rr(x + o.sh, y + o.sh, w, h, r); g.fillStyle = o.shCol || 'rgba(0,0,0,.28)'; g.fill(); } if (o.fill && o.fill !== 'none') { rr(x, y, w, h, r); g.fillStyle = o.fill; g.fill(); } if (o.line !== null) { rr(x, y, w, h, r); g.strokeStyle = o.line || C.ink; g.lineWidth = lw; g.stroke(); } g.restore();
  }
}
function lightOf(c) { return c + '55'; }
function dot(m, x, y, r, o = {}) {
  const lw = o.lw || 3, seed = o.seed || 1;
  if (m === 'crayon') { g.save(); g.fillStyle = o.fill || 'none'; if (o.fill) { g.globalAlpha *= .8; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.globalAlpha /= .8; } g.strokeStyle = o.line || P.crayon.ink; g.lineWidth = lw; g.lineCap = 'round';
    for (let p = 0; p < 2; p++) { g.globalAlpha = p ? .5 : .9; g.beginPath(); for (let i = 0; i <= 20; i++) { const a = i / 20 * TAU + p * .4; const rr_ = r + wob(seed * 13 + i + p * 31, 1.4); const px = x + Math.cos(a) * rr_, py = y + Math.sin(a) * rr_; i ? g.lineTo(px, py) : g.moveTo(px, py); } g.stroke(); } g.restore(); }
  else if (m === 'pixel') { const R = Math.round(r / 4) * 4; g.fillStyle = o.line || '#000'; for (let yy = -R; yy < R; yy += 4) { const half = Math.sqrt(Math.max(0, R * R - (yy + 2) * (yy + 2))); const hw = Math.round(half / 4) * 4; g.fillRect(snap(x) - hw, snap(y) + yy, 2 * hw, 4); } g.fillStyle = o.fill || P.pixel.tile; const R2 = R - 4; for (let yy = -R2; yy < R2; yy += 4) { const half = Math.sqrt(Math.max(0, R2 * R2 - (yy + 2) * (yy + 2))); const hw = Math.round(half / 4) * 4; g.fillRect(snap(x) - hw, snap(y) + yy, 2 * hw, 4); } }
  else { g.save(); if (o.sh) { g.beginPath(); g.arc(x + o.sh, y + o.sh, r, 0, TAU); g.fillStyle = 'rgba(0,0,0,.28)'; g.fill(); } if (o.fill && o.fill !== 'none') { g.beginPath(); g.arc(x, y, r, 0, TAU); g.fillStyle = o.fill; g.fill(); } if (o.line !== null) { g.beginPath(); g.arc(x, y, r, 0, TAU); g.strokeStyle = o.line || (m === 'blue' ? '#fff' : m === 'term' ? P.term.ink : C.ink); g.lineWidth = lw; if (m === 'term') { g.shadowColor = P.term.ink; g.shadowBlur = 8; } g.stroke(); } g.restore(); }
}
function ln(m, x1, y1, x2, y2, o = {}) {
  const col = o.col || C.ink, lw = o.lw || 3;
  if (m === 'crayon') crLine(x1, y1, x2, y2, col, lw, o.seed || 1);
  else { g.save(); g.strokeStyle = col; g.lineWidth = lw; g.lineCap = m === 'pixel' ? 'butt' : 'round'; if (m === 'term') { g.shadowColor = col; g.shadowBlur = 8; } g.beginPath(); if (m === 'pixel') { g.moveTo(snap(x1), snap(y1)); g.lineTo(snap(x2), snap(y2)); } else { g.moveTo(x1, y1); g.lineTo(x2, y2); } g.stroke(); g.restore(); }
}
const numFont = m => (m === 'term' || m === 'blue' || m === 'pixel') ? { mono: 1, w: 700 } : { w: 800 };
// ô số: khối + số ở giữa (số là chữ lồng trong ô → u: không đo chồng)
function tile(m, cx, cy, w, h, num, o = {}) {
  const pal = P[m] || {}, fill = o.gold ? (m === 'crayon' ? P.crayon.gold : (pal.gold || C.gold)) : (o.fill ?? (m === 'term' ? P.term.tile : m === 'blue' ? '#0c3180' : m === 'pixel' ? P.pixel.tile : m === 'crayon' ? '#fff6df' : m === 'paper' ? P.paper.tile : '#fff'));
  g.save(); g.globalAlpha *= o.a ?? 1; box(m, cx - w / 2, cy - h / 2, w, h, { fill, line: o.line, lw: o.lw, seed: o.seed ?? (num * 3 + 1), sh: o.sh, r: o.r });
  const col = o.numCol || (m === 'term' ? (o.gold ? '#140d03' : P.term.ink) : m === 'blue' ? (o.gold ? '#0c3180' : '#fff') : m === 'pixel' ? '#1d2b53' : m === 'riso' ? P.riso.blue : C.ink);
  const sz = o.size || 36; if (num !== null) TX({ id: 'n' + num, s: String(num), x: cx, y: cy + sz * .36 + (o.ny || 0), size: sz, t0: -1, col, u: true, ...numFont(m) }); g.restore();
}
const tq = fps => Math.floor(NOW * fps) / fps;       // nhân vật bước hình theo nấc: 8 → 12 → 24 fps khi phim nhanh dần

// ───────── nền sân khấu ─────────
function BG() {
  g.fillStyle = C.ground; g.fillRect(0, 0, W, H); g.save(); g.translate(CX, 1000); g.rotate(NOW * 0.04); g.fillStyle = C.ground2;
  for (let i = 0; i < 28; i++) { const a0 = i / 28 * TAU, a1 = a0 + TAU / 56; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a0) * 1700, Math.sin(a0) * 1700); g.lineTo(Math.cos(a1) * 1700, Math.sin(a1) * 1700); g.closePath(); g.fill(); } g.restore();
  const gr = g.createRadialGradient(CX, 1000, 200, CX, 1000, 1200); gr.addColorStop(0, 'rgba(255,93,74,.08)'); gr.addColorStop(1, 'rgba(0,0,0,.35)'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
}

// ───────── đầu khung: tiêu đề + cờ "Ví dụ giả định" (nhịp 1 và nhịp 4–6) ─────────
function HEAD() {
  TX({ id: 'tit1', s: 'Mutex và Semaphore', x: CX, y: 298, size: 56, w: 800, t0: -1, col: C.white, halo: 9, grp: 'title' });
  TX({ id: 'tit2', s: 'khác nhau?', x: CX, y: 370, size: 56, w: 800, t0: -1, col: C.white, halo: 9, grp: 'title' });
  if (NOW < K.beat2 || (NOW >= K.beat4 && NOW < K.beat7)) TX({ id: 'lab', s: 'Ví dụ giả định', x: CX, y: 432, size: 32, w: 700, t0: -1, col: C.gold, grp: 'label' });
}
// ───────── nhân vật "luồng": mũ lưỡi trai đỏ + huy hiệu màu trước ngực (hai nét giữ qua mọi chất liệu) ─────────
function pawn(m, cx, by, s, tqq, o = {}) {
  const bob = o.still ? 0 : Math.sin(tqq * 7 + (o.ph || 0)) * 1.6, y = by + bob;
  const body = m === 'crayon' ? '#6aa0d8' : m === 'pixel' ? '#29adff' : m === 'paper' ? '#2a9d8f' : m === 'blue' ? '#0c3180' : '#6aa0d8';
  const skin = m === 'crayon' ? '#f4cfa3' : m === 'pixel' ? '#ffccaa' : m === 'blue' ? '#0f3f99' : '#ffd9b0';
  const cap = m === 'crayon' ? '#d9432f' : m === 'pixel' ? '#ff004d' : m === 'paper' ? '#e76f51' : m === 'blue' ? '#0f3f99' : '#e63329';
  const badge = o.badge || '#ffffff', sd = o.seed || 5, line = m === 'blue' ? '#fff' : undefined;
  g.save(); g.globalAlpha *= o.a ?? 1;
  box(m, cx - .17 * s, y - .17 * s, .12 * s, .17 * s, { fill: body, line, lw: 3, seed: sd, r: 3 }); box(m, cx + .05 * s, y - .17 * s, .12 * s, .17 * s, { fill: body, line, lw: 3, seed: sd + 1, r: 3 });
  box(m, cx - .24 * s, y - .56 * s, .48 * s, .4 * s, { fill: body, line, lw: 3, seed: sd + 2, r: 8 });
  dot(m, cx, y - .72 * s, .17 * s, { fill: skin, line, lw: 3, seed: sd + 3 });
  box(m, cx - .2 * s, y - .93 * s, .4 * s, .1 * s, { fill: cap, line, lw: 3, seed: sd + 4, r: 4 }); box(m, cx - .02 * s, y - .85 * s, .3 * s, .05 * s, { fill: cap, line, lw: 3, seed: sd + 5, r: 3 });
  dot(m, cx, y - .36 * s, .08 * s, { fill: badge, line: m === 'blue' ? '#fff' : undefined, lw: 2.5, seed: sd + 6 });
  g.restore();
  const bb = { x0: cx - .26 * s, x1: cx + .3 * s, y0: y - .95 * s, y1: y }; if (o.id) RB(o.id, bb.x0, bb.y0, bb.x1, bb.y1, 'pawn'); return bb;
}
let CMDL = [];
function CMD() {
  let cur = null; for (const c of CMDL) if (NOW >= c.t) cur = c; if (!cur || !cur.s) return;
  const k = cur.t <= 0.01 ? 1 : seg(NOW, cur.t, cur.t + 0.3), sc = cur.t <= 0.01 ? 1 : back(k, 2.4) * (k < 1 ? 1 : 1), size0 = 64;
  let m = inkM(cur.s, `900 ${size0}px BVP`); const size = Math.min(size0, size0 * 640 / m.w); m = inkM(cur.s, `900 ${size}px BVP`);
  const cy = 508, hw = m.w / 2 + 30, hh = 48;
  g.save(); g.translate(CX, cy); g.rotate(-0.045); g.scale(sc, sc);
  g.beginPath(); const N = 18; for (let i = 0; i < N * 2; i++) { const a = i / (N * 2) * TAU, rad = i % 2 ? .88 : 1; const px = Math.cos(a) * hw * rad, py = Math.sin(a) * hh * rad * (1 + (i % 2 ? 0 : .06)); i ? g.lineTo(px, py) : g.moveTo(px, py); } g.closePath(); g.fillStyle = C.mag; g.fill(); g.lineWidth = 6; g.strokeStyle = C.ink; g.lineJoin = 'round'; g.stroke();
  g.translate(-CX, -cy); g.restore();
  g.save(); g.translate(CX, cy); g.rotate(-0.045); g.scale(sc, sc); g.translate(-CX, -cy);
  TX({ id: 'cmd', s: cur.s, x: CX, y: cy + size * .34, size, w: 900, t0: -1, col: C.white, halo: 11, grp: 'cmd', drop: 4, dropCol: C.ink }); g.restore();
}
// ───────── TV ─────────
function TVbody() {
  const x = 180, y = 570, w = 720, h = 660;
  g.save(); rr(x, y, w, h, 46); g.fillStyle = C.tvSh; g.fill(); g.save(); rr(x, y, w, h, 46); g.clip(); rr(x - 11, y - 11, w, h, 46); g.fillStyle = C.tv; g.fill(); g.restore();
  rr(x, y, w, h, 46); g.lineWidth = 7; g.strokeStyle = C.ink; g.stroke(); g.restore();
  g.save(); rr(SC.x - 4, SC.y - 4, SC.w + 8, SC.h + 8, 24); g.fillStyle = C.scr; g.fill(); g.lineWidth = 6; g.strokeStyle = C.ink; g.stroke(); g.restore();
}
function FUSE(a, b) {
  const y = 1264, x0 = 180, x1 = 900, p = clamp((NOW - a) / (b - a)), xs = lerp(x1, x0, p);
  g.save(); g.lineCap = 'round'; g.strokeStyle = 'rgba(31,209,209,.28)'; g.lineWidth = 7; g.beginPath(); g.moveTo(x0, y); g.lineTo(xs, y); g.stroke();
  g.strokeStyle = C.cyan; g.lineWidth = 7; g.setLineDash([2, 14]); g.beginPath(); g.moveTo(xs, y); g.lineTo(x1, y); g.stroke(); g.setLineDash([]);
  const fl = 1 + Math.sin(NOW * 40) * .25, gr = g.createRadialGradient(xs, y, 0, xs, y, 22 * fl); gr.addColorStop(0, '#fff'); gr.addColorStop(.35, 'rgba(255,230,120,.9)'); gr.addColorStop(1, 'rgba(255,120,40,0)'); g.fillStyle = gr; g.beginPath(); g.arc(xs, y, 22 * fl, 0, TAU); g.fill(); g.restore();
}
// ───────── phụ đề: thẻ bo, viền tối, bóng cứng ─────────
function SUB() {
  const c = TL.cues.find(c => c.burn && NOW >= c.t0 && NOW < c.t1 + 0.04); if (!c) return;
  const lines = c.text.split('\n').map(s => s.replace(/ /g, ' ')), size = 40, f = `600 ${size}px BVP`;
  const ms = lines.map(s => inkM(s, f)), w = Math.max(...ms.map(m => m.w)) + 56, h = lines.length === 2 ? 118 : 70, y1 = 1436, y0 = y1 - h;
  g.save(); rr(CX - w / 2 + 6, y0 + 8, w, h, 20); g.fillStyle = C.ink; g.fill(); rr(CX - w / 2, y0, w, h, 20); g.fillStyle = C.cream; g.fill(); g.lineWidth = 4; g.strokeStyle = C.ink; g.stroke(); g.restore();
  lines.forEach((s, i) => TX({ id: 'sub' + i, s, x: CX, y: lines.length === 2 ? y0 + 46 + i * 52 : y0 + 46, size, w: 600, t0: -1, col: C.ink, grp: 'sub' }));
}
// ───────── vòng phim ─────────
let SCN = [];
function drawScr(sc, t) {
  const inP = sc.a <= 0 ? 1 : seg(t, sc.a, sc.a + 0.24), outP = seg(t, sc.b - 0.27, sc.b - 0.02);
  const s = lerp(1.12, 1, eo(inP)) * lerp(1, 0.86, eio(outP)), dim = (1 - ss(inP)) * .8 + ss(outP) * .8;
  if (inP < 1 || outP > 0) MOV = true;
  g.save(); rr(SC.x, SC.y, SC.w, SC.h, 20); g.clip(); g.translate(CX, SC.y + SC.h / 2); g.scale(s, s); g.translate(-CX, -(SC.y + SC.h / 2));
  sc.fn(t, sc.a, sc.b); g.restore();
  if (dim > 0.01) { g.save(); rr(SC.x, SC.y, SC.w, SC.h, 20); g.clip(); g.fillStyle = `rgba(6,22,29,${dim})`; g.fillRect(SC.x, SC.y, SC.w, SC.h); g.restore(); }
}
function frame(t) {
  NOW = t; BOX = []; MOV = false; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.letterSpacing = '0px'; g.shadowBlur = 0;
  BG(); HEAD(); CMD(); TVbody();
  const sc = SCN.find(s => t >= s.a && t < s.b) || SCN[SCN.length - 1];
  if (sc) { const off = sc.off ? seg(t, K.dur - 0.5, K.dur - 0.12) : 0;
    if (off > 0) { MOV = true; g.save(); rr(SC.x, SC.y, SC.w, SC.h, 20); g.clip(); g.translate(CX, SC.y + SC.h / 2); g.scale(1 + .0 * off, Math.max(0.012, 1 - eio(off))); g.translate(-CX, -(SC.y + SC.h / 2)); drawScr(sc, t); g.restore();
      g.save(); g.fillStyle = `rgba(255,255,255,${.9 * (1 - seg(off, .7, 1))})`; const hw = SC.w / 2 * (1 - eio(seg(off, .55, 1))); rr(CX - hw, SC.y + SC.h / 2 - 3, hw * 2, 6, 3); g.fill(); g.restore();
      g.save(); rr(SC.x, SC.y, SC.w, SC.h, 20); g.clip(); g.fillStyle = C.scr; g.globalAlpha = eio(seg(off, .5, 1)); g.fillRect(SC.x, SC.y, SC.w, SC.h); g.restore(); }
    else drawScr(sc, t);
    if (!sc.off) FUSE(sc.a, sc.b); }
  if (NOW >= K.beat10) TX({ id: 'tts', s: 'Giọng đọc tạo bằng TTS (AI)', x: CX, y: 1278, size: 30, w: 600, t0: K.beat10, col: C.lav, grp: 'tts' });
  SUB();
}

const fillScr = col => { g.fillStyle = col; g.fillRect(SC.x, SC.y, SC.w, SC.h); };
const scan = () => { g.save(); g.fillStyle = 'rgba(0,0,0,.16)'; for (let y = SC.y; y < SC.y + SC.h; y += 4) g.fillRect(SC.x, y, SC.w, 1.6); g.restore(); };
const TCX = 336;                                                             // tâm ngang của màn hình (cục bộ)
function grain(col, n = 160) { g.save(); g.fillStyle = col; for (let i = 0; i < n; i++) g.fillRect(SC.x + hash(i * 3.1) * SC.w, SC.y + hash(i * 7.7 + 2) * SC.h, 2, 2); g.restore(); }
function arrowDown(x, y0, y1, col, lw = 4) { g.save(); g.strokeStyle = col; g.lineWidth = lw; g.lineCap = 'round'; g.lineJoin = 'round'; g.shadowColor = col; g.shadowBlur = 8; g.beginPath(); g.moveTo(x, y0); g.lineTo(x, y1); g.moveTo(x - 10, y1 - 12); g.lineTo(x, y1); g.lineTo(x + 10, y1 - 12); g.stroke(); g.restore(); }
function stamp(kind, cx, cy, k, sz = 1) {   // ✓ / ✗ vẽ bằng nét (font không có glyph); sz = tỉ lệ kích cỡ
  if (k <= 0) return; const s = back(k, 2.6) * sz; g.save(); g.translate(cx, cy); g.scale(s, s); g.rotate(-0.12);
  g.beginPath(); g.arc(0, 0, 36, 0, TAU); g.fillStyle = kind === 'ok' ? C.ok : C.bad; g.fill(); g.lineWidth = 5; g.strokeStyle = C.ink; g.stroke();
  g.strokeStyle = '#fff'; g.lineWidth = 8; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); if (kind === 'ok') { g.moveTo(-14, 2); g.lineTo(-4, 13); g.lineTo(15, -12); } else { g.moveTo(-12, -12); g.lineTo(12, 12); g.moveTo(12, -12); g.lineTo(-12, 12); } g.stroke(); g.restore();
}

// ═════════ các microgame ═════════
const gridlines = () => { g.save(); g.strokeStyle = 'rgba(255,255,255,.13)'; g.lineWidth = 1; for (let x = SC.x; x <= SC.x + SC.w; x += 24) { g.beginPath(); g.moveTo(x, SC.y); g.lineTo(x, SC.y + SC.h); g.stroke(); } for (let y = SC.y; y <= SC.y + SC.h; y += 24) { g.beginPath(); g.moveTo(SC.x, y); g.lineTo(SC.x + SC.w, y); g.stroke(); } g.restore(); };
const kf = (arr, t) => { if (t <= arr[0][0]) return arr[0].slice(1); for (let i = 1; i < arr.length; i++) if (t < arr[i][0]) { const a = arr[i - 1], b = arr[i], k = eio(seg(t, a[0], b[0])); return [1, 2, 3].map(j => lerp(a[j], b[j], k)); } return arr[arr.length - 1].slice(1); };
const ADV = 18.2;                                                  // bước chữ JetBrains Mono 30 px (18 + letterSpacing 0,2)
// ── nhịp 1 · sáp màu: hai vế 1 chỗ / 3 chỗ (đủ thông tin từ khung 0) ──
function S1(t) {
  const m = 'crayon', PC = P.crayon; fillScr(PC.bg); grain('rgba(120,100,70,.18)');
  const q = tq(8), hop = (t0, d = .45) => Math.max(0, Math.sin(clamp((t - t0) / d) * Math.PI)) * 12;
  box(m, Xs(14), Ys(24), 308, 556, { line: PC.ink, lw: 4, seed: 3 }); box(m, Xs(350), Ys(24), 308, 556, { line: PC.ink, lw: 4, seed: 7 });
  const T = (id, s, lx, ly, size, o = {}) => TS(id, s, lx, ly, size, { w: 800, col: PC.ink, grp: 's1', ...o });
  T('s1l', 'Phòng họp', 168, 82, 38); T('s1r', '3 máy in', 504, 82, 38);
  tile(m, Xs(168), Ys(272), 88, 90, null, { gold: true, seed: 11 });
  pawn(m, Xs(168), Ys(227) - hop(K.b1_nguoi1 - .45), 84, q, { badge: '#2a9d8f', seed: 21, id: 'p1' });
  [404, 504, 604].forEach((cx, i) => { tile(m, Xs(cx), Ys(272), 88, 90, null, { gold: true, seed: 12 + i }); pawn(m, Xs(cx), Ys(227) - hop(K.b1_nguoi3 - 1.1 + i * .3), 84, q, { badge: ['#e76f51', '#2a9d8f', '#3a6fd8'][i], seed: 31 + i * 3, id: 'p' + (i + 2), ph: i }); });
  T('s1l2', '1 chỗ', 168, 410, 50); T('s1r2', '3 chỗ', 504, 410, 50);
  TS('s1l3', '→ mutex', 168, 490, 36, { mono: 1, w: 700, col: PC.ink, grp: 's1' }); TS('s1r3', '→ semaphore', 504, 490, 36, { mono: 1, w: 700, col: PC.ink, grp: 's1' });
  const ul = (cx, s, t0, sd) => { const k = eo(seg(t, t0, t0 + .35)); if (k > 0) { const mm = inkM(s, '700 36px JBM', .2); crLine(Xs(cx - mm.w / 2), Ys(514), Xs(cx - mm.w / 2 + mm.w * k), Ys(515), PC.red, 5, sd); } };
  ul(168, '→ mutex', K.b1_mutex, 9); ul(504, '→ semaphore', K.b1_sem, 10);
}
// ── nhịp 2 · bản vẽ kỹ thuật: vùng găng ──
function S2(t) {
  const m = 'blue'; fillScr(P.blue.bg); gridlines();
  const T = (id, s, ly, t0, o = {}) => TS(id, s, TCX, ly, 30, { mono: 1, w: 600, col: '#fff', t0, d: .4, grp: 's2', ...o });
  T('s2a', 'Mutex = loại trừ tương hỗ', 56, K.b2_mutex);
  const rx = 221, ry = 175, rw = 230, rh = 150, gy = 325;
  box(m, Xs(rx), Ys(ry), rw, rh, { line: '#fff', lw: 3 });
  const dc = seg(t, K.b2_tuc - .2, K.b2_tuc + .1); if (dc > 0) ln(m, Xs(rx), Ys(ry), Xs(rx), Ys(gy), { col: '#ffe14d', lw: 9 * dc });
  T('s2b', 'Vùng găng (critical section):', 392, K.b2_vung); T('s2b2', '1 luồng', 442, K.b2_vung + .3, { col: '#ffe14d', w: 700 });
  T('s2c', 'Các luồng khác: chờ', 500, K.b2_cac - .1);
  const pa = eio(seg(t, K.b2_khi + .1, K.b2_vung + .4)), xA = lerp(180, 336, pa), pb = eio(seg(t, K.b2_cac - .2, K.b2_cac + .5));
  const bump = t > K.b2_chan && t < K.b2_chan + .4 ? Math.sin(clamp((t - K.b2_chan) / .4) * Math.PI) * 7 : 0;
  const xB = lerp(60, 105, pb) + bump, xC = 668 - xB, q = tq(8);   // B chờ bên trái cửa, C chờ bên phải: hai bên đối xứng quanh phòng (x cục bộ 336 = 540), bù lệch mực mũ lưỡi trai
  pawn(m, Xs(xC), Ys(gy), 100, q, { badge: '#e76f51', seed: 51, id: 'pC', ph: 2 }); pawn(m, Xs(xB), Ys(gy), 100, q, { badge: '#e76f51', seed: 41, id: 'pB', ph: 1 });
  pawn(m, Xs(xA), Ys(gy) - Math.max(0, Math.sin(pa * Math.PI)) * 10, 100, q, { badge: '#2a9d8f', seed: 31, id: 'pA' });
}
// ── nhịp 3 · pixel: chìa khoá có chủ ──
function S3(t) {
  const m = 'pixel', PX = P.pixel; fillScr(PX.bg); g.save(); g.fillStyle = 'rgba(255,255,255,.05)'; for (let y = SC.y; y < SC.y + SC.h; y += 8) g.fillRect(SC.x, y, SC.w, 4); g.restore();
  const T = (id, s, ly, t0, o = {}) => TS(id, s, TCX, ly, 30, { mono: 1, w: 600, col: PX.ink, t0, d: .4, grp: 's3', ...o });
  T('s3a', 'Mutex POSIX:', 52, K.beat3 + .1, { w: 700 }); T('s3b', 'có chủ sở hữu (owner)', 94, K.b3_chu - .2);
  box(m, Xs(266), Ys(220), 140, 110, { fill: PX.tile2, line: '#000', sh: 1 });
  tile(m, Xs(336), Ys(172), 84, 60, 'A', { gold: true, size: 36, line: PX.green });
  const q = tq(8), pbx = lerp(552, 505, eio(seg(t, K.b3_khac - .1, K.b3_mo + .1))), hopB = Math.max(0, Math.sin(clamp((t - K.b3_mo) / .4) * Math.PI)) * 10;
  pawn(m, Xs(110), Ys(330), 100, q, { badge: PX.green, seed: 11, id: 'pA' }); pawn(m, Xs(pbx), Ys(330) - hopB, 100, q, { badge: '#ffa300', seed: 12, id: 'pB', ph: 2 });
  TS('s3q', '?', 440, 262, 64, { mono: 1, w: 800, col: PX.gold, t0: K.b3_kxd, d: .15, grp: 's3q' });
  stamp('bad', Xs(500), Ys(170), seg(t, K.b3_loi, K.b3_loi + .3));
  T('s3c', 'Luồng khác mở khoá →', 414, K.b3_khac); T('s3d', 'không xác định hoặc lỗi', 464, K.b3_kxd); T('s3e', '(tuỳ loại)', 514, K.b3_tuy - .1);
}
// ── nhịp 4 · terminal hổ phách: with lock, 4 luồng, kết quả thật ──
function S4(t) {
  const AMB = P.term.ink; fillScr(P.term.bg); const T = o => ({ mono: 1, col: AMB, glow: 1, grp: 's4', ...o });
  TS('s4py', ON.py, TCX, 46, 30, T({ w: 600, a: .8 }));
  const code = ON.code1, X0 = 118, YR = i => 100 + i * 40, on = (t > K.b4_moi) && t < K.b4_ket + .3, pl = .16 + .1 * Math.sin((t - K.b4_moi) * 8);
  code.forEach((row, i) => { const s = row.trim(); if (!s) return; const ind = row.length - row.trimStart().length, hl = (i === 8 || i === 9) && on, x = X0 + ind * ADV, ti = K.beat4 + .15 + i * .2;
    if (hl) { g.save(); g.fillStyle = `rgba(255,176,0,${pl})`; g.fillRect(Xs(x - 8), Ys(YR(i) - 27), s.length * ADV + 16, 38); g.restore(); }
    TS('s4c' + i, s, x, YR(i), 30, T({ align: 'l', w: hl ? 800 : 600, t0: ti, d: .15, col: hl ? '#ffe08a' : AMB })); });
  const lit = on ? Math.floor((t - K.b4_moi) / .3) % 4 : -1;
  [0, 1, 2, 3].forEach(i => tile('term', Xs(336 + (i - 1.5) * 100), Ys(512), 80, 50, i + 1, { gold: i === lit, size: 30 }));
  RB('s4thr', Xs(336 - 190), Ys(487), Xs(336 + 190), Ys(537), 's4thr');
  TS('s4o', ON.out1, TCX, 594, 40, T({ w: 700, t0: K.b4_400 - .15, d: .35 }));
  { const sk = seg(t, K.b4_400 + .5, K.b4_400 + .8), hw = inkM(ON.out1, '700 40px JBM', .2).w / 2; [-1, 1].forEach(sg => { stamp('ok', Xs(TCX + sg * (hw + 56)), Ys(568), sk, .8); if (sk > .5) RB('s4ok' + sg, Xs(TCX + sg * (hw + 56)) - 30, Ys(568) - 30, Xs(TCX + sg * (hw + 56)) + 30, Ys(568) + 30, 's4ok'); }); } scan();   // hai dấu ✓ hai bên dòng: cụm chữ + ✓ đối xứng quanh x=540
}
// ── nhịp 5 · riso: bộ đếm chỗ 3 → 0 → 3 ──
function S5(t) {
  const PR = P.riso; fillScr(PR.bg);
  g.save(); g.fillStyle = 'rgba(255,72,176,.10)'; for (let y = 0; y < SC.h; y += 9) for (let x = (y / 9 % 2) * 4.5; x < SC.w; x += 9) { g.beginPath(); g.arc(SC.x + x, SC.y + y, 1.5, 0, TAU); g.fill(); } g.restore();
  const T = (id, s, ly, size, t0, col, o = {}) => { TS(id + 'g', s, TCX + 3, ly + 3, size, { w: 800, col: col === PR.blue ? PR.pink : PR.blue, a: .3, t0, d: .35, u: true, ...o }); TS(id, s, TCX, ly, size, { w: 800, col, t0, d: .35, grp: 's5', ...o }); };
  const V = [[K.b5_acq + .3, 2], [K.b5_giam + .15, 1], [K.b5_rel + .3, 2], [K.b5_tang + .15, 1], [K.b5_ve + .1, 0], [K.b5_sem3 + .25, 3]];
  let val = 3, tl = -9; for (const [tt, v] of V) if (t >= tt) { val = v; tl = tt; }
  const pulse = 1 + .16 * Math.max(0, 1 - (t - tl) / .35);
  T('s5h', 'Semaphore = bộ đếm', 56, 40, K.beat5 + .1, PR.blue);
  box('riso', Xs(251), Ys(125), 170, 150, { fill: val === 0 ? '#ffc2e4' : '#fff', line: PR.blue, lw: 5, r: 14, sh: 8, shCol: 'rgba(255,72,176,.35)' });
  const ds = Math.round(110 * pulse); TX({ id: 's5n', s: String(val), x: Xs(TCX), y: Ys(200) + ds * .36, size: ds, w: 900, t0: -1, col: PR.blue, u: true });
  // ba thẻ chỗ (vàng): còn chỗ thì đặc, đã lấy thì rỗng
  let present = [1, 1, 1], since = [-9, -9, -9], cur = 3; for (const [tt, v] of [[-9, 3], ...V]) { if (tt > t) break; for (let i = 0; i < 3; i++) { const now = i < v ? 1 : 0; if (now !== present[i]) { present[i] = now; since[i] = tt; } } cur = v; }
  [-110, 0, 110].forEach((dx, i) => { const k = seg(t, since[i], since[i] + .3), cx = Xs(TCX + dx), cy = Ys(345);
    g.save(); g.strokeStyle = PR.blue; g.lineWidth = 4; g.setLineDash([6, 8]); g.beginPath(); g.arc(cx, cy, 40, 0, TAU); g.stroke(); g.setLineDash([]);
    const sc = present[i] ? (since[i] < 0 ? 1 : back(k, 2.2)) : 1 - eo(k);
    if (sc > .02) { g.translate(cx, cy); g.scale(sc, sc); g.beginPath(); g.arc(0, 0, 40, 0, TAU); g.fillStyle = '#ffd83a'; g.fill(); g.lineWidth = 5; g.strokeStyle = PR.blue; g.stroke(); } g.restore(); RB('s5tok' + i, cx - 40, cy - 40, cx + 40, cy + 40, 's5tok'); });
  T('s5a', 'acquire: đếm −1', 428, 32, K.b5_acq, PR.blue, { mono: 1, w: 700 }); T('s5r', 'release: đếm +1', 478, 32, K.b5_rel, PR.blue, { mono: 1, w: 700 });
  T('s5z', 'Đếm = 0 → chờ', 528, 32, K.b5_ve - .1, PR.blue, { mono: 1, w: 700 }); T('s5s', 'Semaphore(3)', 580, 34, K.b5_sem3, PR.blue, { mono: 1, w: 800 });
  const wa = seg(t, K.b5_acq2 - .15, K.b5_acq2 + .15) * (1 - seg(t, K.b5_sem3 + .2, K.b5_sem3 + .45)); if (wa > 0) pawn('riso', Xs(572), Ys(275), 100, tq(12), { badge: PR.pink, a: wa, id: 's5w', seed: 61 });
}
// ── nhịp 6 · giấy cắt: 8 luồng, 3 máy in ──
function S6(t) {
  const m = 'paper', PP = P.paper; fillScr(PP.bg); grain('rgba(90,60,30,.14)');
  box('plain', Xs(51), Ys(14), 570, 150, { fill: '#17102e', line: PP.ink, lw: 4, sh: 8, r: 16 });
  const c2 = ON.code2, rows = [[c2[0], K.b6_3], [c2[1], 1e9], [c2[2], K.b6_do - .1]];
  rows.forEach(([row, hlT], i) => { const s = row.trim(), ind = row.length - row.trimStart().length, hl = t >= hlT; TS('s6c' + i, s, 81 + ind * ADV, 50 + i * 44, 30, { align: 'l', mono: 1, w: hl ? 800 : 600, col: hl ? '#ffe14d' : '#f4eefc', t0: K.beat6 + .05 + i * .1, d: .15, grp: 's6c' }); });
  TS('s6p', '3 máy in', TCX, 200, 32, { w: 800, col: PP.ink, grp: 's6' });
  const PXs = [196, 336, 476], YP = 312, YQ = 500; PXs.forEach(cx => box(m, Xs(cx - 60), Ys(218), 120, 100, { fill: PP.tile, line: PP.ink, sh: 5, r: 10 }));
  const b = K.b6_3, YL = 400, tL1 = K.b6_do - .15, tE1 = b + 2.05, tE2 = tE1 + .75, tL2 = tE2 - .35;
  // hàng chờ luôn căn quanh x cục bộ 336 (= 540): khi một luồng rời hàng, các luồng còn lại dồn lại về giữa (không trôi sang phải)
  const TXT = [b, b + .55, b + 1.1, tE1, tE2, 1e9, 1e9, 1e9], PO = 1.6;   // PO: bù lệch mực của mũ lưỡi trai
  const gone = (i, tt) => isFinite(TXT[i]) && TXT[i] < 1e8 ? eio(seg(tt, TXT[i] + .1, TXT[i] + .4)) : 0;
  const qx = (j, tt) => { let r = 0, n = 0; for (let i = 0; i < 8; i++) { const a = 1 - gone(i, tt); n += a; if (i < j) r += a; } return 336 + (r - (n - 1) / 2) * 70 - PO; };
  const path = (j, tS, PXi) => [[tS, qx(j, tS), YQ, 1], [tS + .2, qx(j, tS), YL, 1], [tS + .45, PXs[PXi], YL, 1], [tS + .65, PXs[PXi], YP, 1]];
  const KF = {
    0: [...path(0, b, 0), [tL1, PXs[0], YP, 1], [tL1 + .35, PXs[0] - 70, YP, 0]],
    1: [...path(1, b + .55, 1), [tL2, PXs[1], YP, 1], [tL2 + .35, PXs[1] - 70, YP, 0]],
    2: path(2, b + 1.1, 2),
    3: [[tE1, qx(3, tE1), YQ, 1], [tE1 + .2, qx(3, tE1), YL, 1], [tE1 + .45, PXs[0], YL, 1], [tE1 + .65, PXs[0], YP, 1]],
    4: [[tE2, qx(4, tE2), YQ, 1], [tE2 + .2, qx(4, tE2), YL, 1], [tE2 + .45, PXs[1], YL, 1], [tE2 + .65, PXs[1], YP, 1]],
  };
  const la = 1 - seg(t, b - .35, b - .1); TS('s6w', '8 luồng', TCX, 400, 32, { w: 800, col: PP.ink, grp: 's6', a: la });
  for (let j = 7; j >= 0; j--) { const inQ = tt => tt < TXT[j], at = tt => inQ(tt) ? [qx(j, tt), YQ, 1] : kf(KF[j], tt), [x, y, al] = at(t); const pv = at(t - .05), mv = Math.abs(x - pv[0]) + Math.abs(y - pv[1]) > 1; pawn(m, Xs(x), Ys(y), 80, tq(12), { badge: '#fff', a: al, id: 'pw' + j, seed: 3 + j, ph: j, still: mv }); }
  TS('s6pk', ON.out2, TCX, 576, 36, { mono: 1, w: 800, col: PP.ink, t0: K.b6_dinh - .1, d: .4, grp: 's6' });
  { const sk = seg(t, K.b6_3b, K.b6_3b + .3), hw = inkM(ON.out2, '800 36px JBM', .2).w / 2; [-1, 1].forEach(sg => { const cx = Xs(TCX + sg * (hw + 56)); stamp('ok', cx, Ys(560), sk, .8); if (sk > .5) RB('s6ok' + sg, cx - 30, Ys(560) - 30, cx + 30, Ys(560) + 30, 's6ok'); }); }   // hai dấu ✓ đối xứng, cách đáy màn hình ≥ 20 px
}
// ── nhịp 7 · Swiss: giới hạn kết nối (ví dụ trong tài liệu Python) ──
function S7(t) {
  const PS = P.swiss; fillScr(PS.bg); const Tt = (id, s, ly, size, t0, o = {}) => TS(id, s, TCX, ly, size, { w: 800, col: PS.ink, t0, d: .35, grp: 's7', ...o });
  const rule = (ly, t0) => { const k = eo(seg(t, t0, t0 + .35)); if (k <= 0) return; g.save(); g.strokeStyle = PS.ink; g.lineWidth = 2.5; g.beginPath(); g.moveTo(Xs(TCX - 300 * k), Ys(ly)); g.lineTo(Xs(TCX + 300 * k), Ys(ly)); g.stroke(); g.fillStyle = PS.red; g.beginPath(); g.arc(Xs(TCX), Ys(ly), 12 * k, 0, TAU); g.fill(); g.restore(); };
  Tt('s7a', 'Giới hạn đồng thời', 78, 48, K.beat7 + .1); rule(118, K.beat7 + .4);
  Tt('s7b', 'Ví dụ trong tài liệu Python:', 184, 32, K.b7_tai, { w: 600 }); Tt('s7b2', 'giới hạn số kết nối', 234, 32, K.b7_tai + .25, { w: 600 }); Tt('s7b3', 'tới database server', 284, 32, K.b7_kn, { w: 600 });
  for (let i = 0; i < 5; i++) { const cx = 124 + i * 106, k = back(seg(t, K.b7_kn + .1 + i * .22, K.b7_kn + .35 + i * .22), 2); box('swiss', Xs(cx - 46), Ys(330), 92, 92, { fill: '#fff', line: PS.ink, lw: 3, r: 2 }); if (k > .02) dot('swiss', Xs(cx), Ys(376), 28 * k, { fill: PS.red, line: null }); }
  RB('s7row', Xs(78), Ys(330), Xs(594), Ys(422), 's7row', true);
  Tt('s7c', '5 ô', 486, 40, K.b7_db - .2); Tt('s7d', 'Nguồn: Python docs', 560, 30, K.b7_db + .1, { w: 600 });
}
// ── nhịp 8 · (a) terminal: semaphore nhị phân → (b) hai thẻ: có chủ / không chủ ──
function S8(t, a, b) {
  const tsw = K.b8_nhung - .25, swap = seg(t, tsw, tsw + .22); if (swap > 0 && swap < 1) MOV = true;
  g.save(); if (swap > 0) g.translate(-SC.w * eio(swap), 0); if (swap < 1) S8a(t); g.restore();
  if (swap > 0) { g.save(); g.translate(SC.w * (1 - eio(swap)), 0); S8b(t); g.restore(); }
}
function S8a(t) {
  const AMB = P.term.ink; fillScr(P.term.bg); const T = o => ({ mono: 1, col: AMB, glow: 1, grp: 's8a', ...o });
  TS('s8a1', 'Semaphore nhị phân', TCX, 64, 34, T({ w: 700, t0: K.beat8 + .1, d: .35 }));
  box('term', Xs(261), Ys(110), 150, 130, { line: AMB, lw: 3 });
  if (t >= K.b8_khoitao) TX({ id: 's8n', s: '1', x: Xs(TCX), y: Ys(175) + 36, size: 100, mono: 1, w: 800, t0: K.b8_khoitao, d: .2, col: AMB, glow: 1, u: true });
  const k = back(seg(t, K.b8_khoitao + .1, K.b8_khoitao + .4), 2); if (k > .02) { g.save(); g.translate(Xs(TCX), Ys(300)); g.scale(k, k); g.beginPath(); g.arc(0, 0, 30, 0, TAU); g.fillStyle = C.gold; g.fill(); g.lineWidth = 4; g.strokeStyle = AMB; g.stroke(); g.restore(); }
  RB('s8tok', Xs(TCX - 30), Ys(270), Xs(TCX + 30), Ys(330), 's8tok');
  TS('s8a2', 'khởi tạo 1', TCX, 400, 32, T({ t0: K.b8_khoitao })); TS('s8a3', 'dùng như khoá', TCX, 446, 32, T({ t0: K.b8_dung })); scan();
}
function S8b(t) {
  fillScr('#241047');
  const t0 = K.b8_nhung - .1, k = back(seg(t, t0, t0 + .3), 1.6);
  const card = (x, w, fill, ref) => { if (k <= 0) return; g.save(); g.translate(Xs(x + w / 2), Ys(234)); g.scale(k, k); box('plain', -w / 2, -210, w, 420, { fill, line: C.ink, lw: 5, sh: 10, shCol: '#0b0620', r: 22 }); g.restore(); };
  card(20, 300, C.cream); card(352, 300, '#ffffff');
  if (k > .95) {
    // chìa vàng = có chủ; vòng đứt = không có
    g.save(); g.translate(Xs(170), Ys(124)); g.beginPath(); g.arc(-12, 0, 24, 0, TAU); g.fillStyle = C.gold; g.fill(); g.lineWidth = 5; g.strokeStyle = C.ink; g.stroke(); g.fillStyle = C.gold; g.fillRect(8, -6, 46, 12); g.strokeRect(8, -6, 46, 12); g.restore();
    g.save(); g.strokeStyle = C.ink; g.lineWidth = 5; g.setLineDash([8, 10]); g.beginPath(); g.arc(Xs(502), Ys(124), 28, 0, TAU); g.stroke(); g.restore();
    RB('s8key', Xs(134), Ys(96), Xs(226), Ys(152), 's8k', true); RB('s8ring', Xs(474), Ys(96), Xs(530), Ys(152), 's8k', true);
    TS('s8l1', 'Mutex POSIX:', 170, 254, 34, { w: 800, col: C.ink, grp: 's8b', t0: t0 + .3 }); TS('s8l2', 'có chủ sở hữu', 170, 302, 34, { w: 800, col: C.ink, grp: 's8b', t0: t0 + .3 });
    TS('s8r1', 'Python Lock /', 502, 254, 34, { w: 800, col: C.ink, grp: 's8b', t0: K.b8_thuong - .15 }); TS('s8r2', 'semaphore:', 502, 302, 34, { w: 800, col: C.ink, grp: 's8b', t0: K.b8_thuong - .15 }); TS('s8r3', 'thường không', 502, 350, 34, { w: 800, col: C.ink, grp: 's8b', t0: K.b8_thuong });
  }
  const kp = back(seg(t, K.b8_tuy - .3, K.b8_tuy), 1.8); if (kp > .95) { const mm = inkM('Tuỳ thư viện', '900 52px BVP'), w = mm.w + 64; box('plain', Xs(TCX - w / 2), Ys(490), w, 92, { fill: C.mag, line: C.ink, lw: 5, sh: 8, shCol: '#0b0620', r: 46 }); RB('s8pill', Xs(TCX - w / 2), Ys(490), Xs(TCX + w / 2), Ys(582), 's8p', true);
    TS('s8p', 'Tuỳ thư viện', TCX, 555, 52, { w: 900, col: '#fff', grp: 's8b', halo: 6, haloCol: C.ink, t0: K.b8_tuy - .3 }); }
}
// ── nhịp 9 · về sân khấu: 1 luồng / tối đa N luồng / chủ sở hữu ──
function S9(t, a) {
  fillScr('#0f3640');
  const card = (y, h, t0, fill) => { const k = back(seg(t, t0, t0 + .3), 1.6); if (k <= 0) return 0; g.save(); g.translate(Xs(TCX), Ys(y + h / 2)); g.scale(k, k); box('plain', -320, -h / 2, 640, h, { fill, line: C.ink, lw: 5, sh: 10, shCol: '#06161d', r: 22 }); g.restore(); return k; };
  const seat = (cx, cy, w, h, on) => { box('plain', Xs(cx - w / 2), Ys(cy - h / 2), w, h, { fill: on ? C.gold : 'none', line: C.ink, lw: 4, r: 10 }); };
  if (card(14, 176, K.b9_mutex - .2, C.cream) > .95) { TS('s9a', 'Mutex: 1 luồng', TCX, 80, 42, { w: 800, col: C.ink, grp: 's9a', t0: K.b9_mutex - .1 }); seat(TCX, 138, 100, 56, true); RB('s9a_s', Xs(286), Ys(110), Xs(386), Ys(166), 's9a', true); }
  if (card(206, 176, K.b9_sem - .2, '#ffffff') > .95) { TS('s9b', 'Semaphore: tối đa N luồng', TCX, 272, 38, { w: 800, col: C.ink, grp: 's9b', t0: K.b9_sem - .1 }); [0, 1, 2].forEach(i => seat(TCX + (i - 1.5) * 104 - 0, 334, 90, 56, true)); box('plain', Xs(TCX + 1.5 * 104 - 45), Ys(306), 90, 56, { fill: 'none', line: C.ink, lw: 4, r: 10 });
    TX({ id: 's9n', s: 'N', x: Xs(TCX + 1.5 * 104), y: Ys(334) + 13, size: 36, w: 800, t0: K.b9_sem + .3, d: .2, col: C.ink, u: true }); RB('s9b_s', Xs(TCX - 1.5 * 104 - 45), Ys(306), Xs(TCX + 1.5 * 104 + 45), Ys(362), 's9b', true); }
  if (card(398, 176, K.b9_chu - .2, C.cream) > .95) { TS('s9c1', 'Chủ sở hữu:', TCX, 468, 38, { w: 800, col: C.ink, grp: 's9c', t0: K.b9_chu - .1 }); TS('s9c2', 'xem tài liệu thư viện', TCX, 526, 38, { w: 800, col: C.ink, grp: 's9c', t0: K.b9_doc - .1 }); }
}
// ── hết · outro ──
function S10(t, a) {
  fillScr('#0f3640'); const k = back(seg(t, a, a + .3), 1.6);
  g.save(); g.translate(CX, Ys(306)); g.scale(k, k); box('plain', -300, -190, 600, 380, { fill: C.cream, line: C.ink, lw: 5, sh: 10, shCol: '#06161d', r: 24 }); g.restore();
  if (k > .95) ['Follow kênh và ấn thích', 'để không bỏ lỡ', 'video mới!'].forEach((s, i) => TS('s10' + i, s, TCX, 250 + i * 64, 44, { w: 800, col: C.ink, grp: 's10' }));
}

async function boot() {
  TL = await (await fetch('timeline.json')).json(); K = TL.K; ON = await (await fetch('onscreen.json')).json();
  await Promise.all(FONTS.map(w => document.fonts.load(`${w} 40px BVP`, 'Ag đồng ắằẳẵặấầẩẫậ ềểễệ ơờởỡợ ưừửữự ≠'))); await document.fonts.load('600 30px JBM', 'def work(n): → − ? = + ( ) 0123456789'); await document.fonts.load('700 30px JBM', '0123456789 → − ?'); await document.fonts.load('800 30px JBM', '0123456789 ?');
  CMDL = [{ t: 0, s: 'CHỌN CÔNG CỤ!' }, { t: K.beat2, s: 'VÀO VÙNG GĂNG!' }, { t: K.beat3, s: 'AI MỞ KHOÁ?' }, { t: K.beat4, s: 'KHOÁ LẠI!' }, { t: K.beat5, s: 'ĐẾM CHỖ!' }, { t: K.beat6, s: 'GIÀNH MÁY IN!' }, { t: K.beat7, s: 'GIỚI HẠN!' }, { t: K.beat8, s: '' }, { t: K.sil2_b, s: 'CÓ CHỦ KHÔNG?' }, { t: K.beat9, s: '' }, { t: K.sil3_b, s: 'TÓM LẠI!' }, { t: K.beat10, s: '' }];
  SCN = [{ a: 0, b: K.beat2, fn: S1 }, { a: K.beat2, b: K.beat3, fn: S2 }, { a: K.beat3, b: K.beat4, fn: S3 }, { a: K.beat4, b: K.beat5, fn: S4 }, { a: K.beat5, b: K.beat6, fn: S5 }, { a: K.beat6, b: K.beat7, fn: S6 }, { a: K.beat7, b: K.beat8, fn: S7 }, { a: K.beat8, b: K.beat9, fn: S8 }, { a: K.beat9, b: K.beat10, fn: S9 }, { a: K.beat10, b: 1e9, fn: S10, off: true }];
  buildEvents(); window.DUR = TL.dur; window.SUBS = TL.cues; window.EV = EVL;
  window.TEXTS = t => { frame(t); return BOX.map(b => ({ ...b })); }; window.MOVING = t => { frame(t); return MOV; };
  window.render = t => { frame(t); }; window.render(0); window.READY = true;
}
function buildEvents() {
  const E = EVL; E.length = 0;
  CMDL.forEach(c => { if (c.s) ev(c.t + .02, 'stab', { p: 60 }); });
  for (let i = 2; i <= 10; i++) ev(K['beat' + i] - .26, 'whoosh', { v: .6 });
  // S1
  ev(K.b1_nguoi1 - .45, 'pop', { p: 72 }); [0, 1, 2].forEach(i => ev(K.b1_nguoi3 - 1.1 + i * .3, 'pop', { p: 74 + i * 3 })); ev(K.b1_mutex + .1, 'glock', { p: 84 }); ev(K.b1_sem + .1, 'glock', { p: 88 });
  // S2
  ev(K.b2_khi + .4, 'plink', { p: 70 }); ev(K.b2_vung + .4, 'land', { v: .7 }); ev(K.b2_tuc - .1, 'tick', { p: 60, v: .9 }); ev(K.b2_cac + .5, 'pop', { p: 69 }); ev(K.b2_chan + .05, 'bonk', { v: .8 });
  // S3
  ev(K.b3_chu, 'glock', { p: 83 }); ev(K.b3_mo + .1, 'pop', { p: 72 }); ev(K.b3_kxd, 'plink', { p: 64 }); ev(K.b3_loi, 'bonk', { v: .9 });
  // S4
  for (let i = 0; i < 10; i++) ev(K.beat4 + .15 + i * .2, 'tick', { p: 60 + (i % 5), v: .6 }); for (let i = 0; i < 6; i++) ev(K.b4_moi + .3 * i, 'tick', { p: 67 + (i % 4), v: .7 }); ev(K.b4_400, 'glock', { p: 88 }); ev(K.b4_400 + .5, 'pop', { p: 91 });
  // S5
  [K.b5_acq + .3, K.b5_giam + .15, K.b5_tang + .15, K.b5_ve + .1].forEach((tt, i) => ev(tt, 'pop', { p: 69 - i * 2 })); ev(K.b5_rel + .3, 'plink', { p: 76 }); ev(K.b5_sem3 + .25, 'glock', { p: 86 }); [0, 1, 2].forEach(i => ev(K.b5_sem3 + .3 + i * .1, 'pop', { p: 74 + i * 3 }));
  // S6
  [0, 1, 2].forEach(i => ev(K.b6_3 + .65 + [0, .55, 1.1][i], 'land', { v: .6 })); ev(K.b6_do - .15, 'pop', { p: 72 }); ev(K.b6_3 + 2.05 + .65, 'land', { v: .6 }); ev(K.b6_3 + 2.8 - .35, 'pop', { p: 70 }); ev(K.b6_3 + 2.8 + .65, 'land', { v: .6 }); ev(K.b6_3b, 'glock', { p: 90 });
  // S7
  for (let i = 0; i < 5; i++) ev(K.b7_kn + .2 + i * .22, 'tick', { p: 62 + i, v: .8 }); ev(K.b7_db, 'glock', { p: 86 });
  // S8
  ev(K.b8_khoitao + .2, 'pop', { p: 72 }); ev(K.b8_nhung - .25, 'whoosh', { v: .5 }); ev(K.b8_nhung + .2, 'land', { v: .6 }); ev(K.b8_lock, 'pop', { p: 70 }); ev(K.b8_tuy - .2, 'glock', { p: 88 });
  // S9, S10
  ev(K.b9_mutex - .1, 'land', { v: .6 }); ev(K.b9_sem - .1, 'land', { v: .6 }); ev(K.b9_chu - .1, 'land', { v: .6 }); ev(K.beat10 + .3, 'glock', { p: 91 }); ev(K.dur - .45, 'whoosh', { v: .5 });
  E.sort((a, b) => a.t - b.t);
}
boot();
