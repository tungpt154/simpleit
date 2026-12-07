// film.js — ALG-19 "Heap giúp lấy Top K nhanh như thế nào?" (Lemo-Opuscar · microgame · 1080×1920 · 24 fps)
// Một sân khấu cố định (nền tia nắng, tiêu đề, dòng lệnh, TV, ngòi nổ đếm giờ, phụ đề) + mỗi nhịp lời đọc là một "microgame" vẽ bằng một chất liệu khác
// (terminal, sáp màu, bản vẽ, pixel, Swiss, riso, giấy cắt). Mốc thời gian lấy từ timeline.json (Whisper); số/code từ onscreen.json (do make_onscreen.py chạy lại research/code + assert).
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
const C = { ground: '#2a0f5c', ground2: '#34146e', mag: '#ff2e88', gold: '#ffc928', cyan: '#1fd1d1', cyanSh: '#12a3a8', ink: '#150b2e', white: '#ffffff', lav: '#d3c2ff', ok: '#2ecf6e', bad: '#ff4d4d', cream: '#fff8e7', scr: '#0b0620' };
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
// nhân vật chính: chú gác cửa. Ba nét giữ qua mọi chất liệu: mũ lưỡi trai, chấm vàng trước ngực, dáng đứng trên ô (heap[0])
function hero(m, cx, by, s, tq, o = {}) {
  const bob = Math.sin(tq * 7) * 2, y = by + bob, pal = P[m] || {};
  const body = m === 'crayon' ? '#6aa0d8' : m === 'pixel' ? '#29adff' : m === 'paper' ? '#2a9d8f' : m === 'blue' ? '#0c3180' : '#6aa0d8';
  const skin = m === 'crayon' ? '#f4cfa3' : m === 'pixel' ? '#ffccaa' : m === 'paper' ? '#ffd9b0' : m === 'blue' ? '#0f3f99' : '#ffd9b0';
  const cap = m === 'crayon' ? '#d9432f' : m === 'pixel' ? '#ff004d' : m === 'paper' ? '#e76f51' : m === 'blue' ? '#0f3f99' : '#e63329';
  const gold = m === 'crayon' ? P.crayon.gold : C.gold, sd = o.seed || 5, line = m === 'blue' ? '#fff' : undefined;
  box(m, cx - .17 * s, y - .17 * s, .12 * s, .17 * s, { fill: body, line, lw: 3, seed: sd, r: 3 }); box(m, cx + .05 * s, y - .17 * s, .12 * s, .17 * s, { fill: body, line, lw: 3, seed: sd + 1, r: 3 });
  box(m, cx - .24 * s, y - .56 * s, .48 * s, .4 * s, { fill: body, line, lw: 3, seed: sd + 2, r: 8 });
  dot(m, cx, y - .72 * s, .17 * s, { fill: skin, line, lw: 3, seed: sd + 3 });
  box(m, cx - .2 * s, y - .93 * s, .4 * s, .1 * s, { fill: cap, line, lw: 3, seed: sd + 4, r: 4 }); box(m, cx - .02 * s, y - .85 * s, .3 * s, .05 * s, { fill: cap, line, lw: 3, seed: sd + 5, r: 3 });
  dot(m, cx, y - .38 * s, .075 * s, { fill: gold, line: m === 'blue' ? '#fff' : undefined, lw: 2.5, seed: sd + 6 });   // chấm vàng = heap[0]
  return { x0: cx - .26 * s, x1: cx + .3 * s, y0: y - .95 * s, y1: y };
}
const tq = fps => Math.floor(NOW * fps) / fps;       // nhân vật bước hình theo nấc: 8 → 12 → 24 fps khi phim nhanh dần

// ───────── nền sân khấu ─────────
function BG() {
  g.fillStyle = C.ground; g.fillRect(0, 0, W, H); g.save(); g.translate(CX, 1000); g.rotate(NOW * 0.04); g.fillStyle = C.ground2;
  for (let i = 0; i < 28; i++) { const a0 = i / 28 * TAU, a1 = a0 + TAU / 56; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a0) * 1700, Math.sin(a0) * 1700); g.lineTo(Math.cos(a1) * 1700, Math.sin(a1) * 1700); g.closePath(); g.fill(); } g.restore();
  const gr = g.createRadialGradient(CX, 1000, 200, CX, 1000, 1200); gr.addColorStop(0, 'rgba(255,46,136,.10)'); gr.addColorStop(1, 'rgba(0,0,0,.35)'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
}
function HEAD() {
  TX({ id: 'tit1', s: 'Heap giúp lấy Top K', x: CX, y: 298, size: 52, w: 800, t0: -1, col: C.white, halo: 9, grp: 'title' });
  TX({ id: 'tit2', s: 'nhanh như thế nào?', x: CX, y: 370, size: 52, w: 800, t0: -1, col: C.white, halo: 9, grp: 'title' });
  TX({ id: 'lab', s: 'Mọi dữ liệu trong video là ví dụ giả định', x: CX, y: 432, size: 30, w: 600, t0: -1, col: C.lav, grp: 'label' });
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
  g.save(); rr(x, y, w, h, 46); g.fillStyle = C.cyanSh; g.fill(); g.save(); rr(x, y, w, h, 46); g.clip(); rr(x - 11, y - 11, w, h, 46); g.fillStyle = C.cyan; g.fill(); g.restore();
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
  if (dim > 0.01) { g.save(); rr(SC.x, SC.y, SC.w, SC.h, 20); g.clip(); g.fillStyle = `rgba(11,6,32,${dim})`; g.fillRect(SC.x, SC.y, SC.w, SC.h); g.restore(); }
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
  if (NOW >= K.beat8) TX({ id: 'tts', s: 'Giọng đọc tạo bằng TTS (AI)', x: CX, y: 1278, size: 30, w: 600, t0: K.beat8, col: C.lav, grp: 'tts' });
  SUB();
}

// ═════════ các microgame ═════════
const fillScr = col => { g.fillStyle = col; g.fillRect(SC.x, SC.y, SC.w, SC.h); };
const scan = () => { g.save(); g.fillStyle = 'rgba(0,0,0,.16)'; for (let y = SC.y; y < SC.y + SC.h; y += 4) g.fillRect(SC.x, y, SC.w, 1.6); g.restore(); };
const TCX = 336;                                                             // tâm ngang của màn hình (cục bộ)
const ROWX = i => TCX + (i - 3.5) * 77;                                      // hàng 8 ô: tâm ô thứ i (ô rộng 70, hở 7)
const SLX = [182, 336, 490];                                                 // ba ô nhóm (rộng 140, hở 14) — đối xứng quanh 336
function grain(col, n = 160) { g.save(); g.fillStyle = col; for (let i = 0; i < n; i++) g.fillRect(SC.x + hash(i * 3.1) * SC.w, SC.y + hash(i * 7.7 + 2) * SC.h, 2, 2); g.restore(); }
function arrowDown(x, y0, y1, col, lw = 4) { g.save(); g.strokeStyle = col; g.lineWidth = lw; g.lineCap = 'round'; g.lineJoin = 'round'; g.shadowColor = col; g.shadowBlur = 8; g.beginPath(); g.moveTo(x, y0); g.lineTo(x, y1); g.moveTo(x - 10, y1 - 12); g.lineTo(x, y1); g.lineTo(x + 10, y1 - 12); g.stroke(); g.restore(); }
function stamp(kind, cx, cy, k) {   // ✓ / ✗ vẽ bằng nét (font không có glyph)
  if (k <= 0) return; const s = back(k, 2.6); g.save(); g.translate(cx, cy); g.scale(s, s); g.rotate(-0.12);
  g.beginPath(); g.arc(0, 0, 36, 0, TAU); g.fillStyle = kind === 'ok' ? C.ok : C.bad; g.fill(); g.lineWidth = 5; g.strokeStyle = C.ink; g.stroke();
  g.strokeStyle = '#fff'; g.lineWidth = 8; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); if (kind === 'ok') { g.moveTo(-14, 2); g.lineTo(-4, 13); g.lineTo(15, -12); } else { g.moveTo(-12, -12); g.lineTo(12, 12); g.moveTo(12, -12); g.lineTo(-12, 12); } g.stroke(); g.restore();
}
// hàng 8 ô điểm (dùng ở nhịp 1, 2, 4); order: vị trí hiện tại (theo chỉ số) của từng ô
function row8(m, cy, o = {}) {
  const sc = ON.scores, pos = o.pos || sc.map((_, i) => i); let x0 = 1e9, x1 = -1e9;
  sc.forEach((v, i) => { const cx = ROWX(pos[i]) + (o.dx?.[i] || 0), cyy = cy + (o.dy?.[i] || 0); tile(m, Xs(cx), Ys(cyy), 70, 70, v, { a: o.a?.[i] ?? 1, gold: o.gold?.[i], line: o.line?.[i], seed: i + 3, size: o.size || 36, fill: o.fill }); x0 = Math.min(x0, cx - 35); x1 = Math.max(x1, cx + 35); });
  RB('row8_' + m, Xs(x0), Ys(cy - 35 + (o.top || 0)), Xs(x1), Ys(cy + 35), 'row8');
}
const RANK = (() => { const s = [52, 91, 17, 88, 64, 95, 30, 77], r = [...s].sort((a, b) => b - a); return s.map(v => r.indexOf(v)); })();

// ── nhịp 1 · terminal hổ phách ──
function S1(t) {
  const AMB = P.term.ink; fillScr(P.term.bg); const T = o => ({ mono: 1, col: AMB, glow: 1, grp: 's1', ...o });
  TS('s1a', '1.000.000 điểm', TCX, 80, 46, T({ w: 700 }));
  arrowDown(CX, Ys(104), Ys(140), AMB);
  TS('s1b', 'cần 10 điểm cao nhất', TCX, 196, 34, T({}));
  TS('s1c', 'scores =', TCX, 246, 32, T({}));
  const p = ss(seg(t, K.b1_sap, K.b1_sap + 1.0)), kk = eo(seg(t, K.b1_khong, K.b1_khong + 0.3));
  const pos = ON.scores.map((_, i) => i), wv = Math.sin(Math.PI * clamp(p)), dy = ON.scores.map((_, i) => (RANK[i] < 3 ? -12 * kk : 0) + Math.sin(t * 16 + i * 1.3) * 6 * wv), al = ON.scores.map((_, i) => RANK[i] < 3 ? 1 : 1 - .55 * kk);
  row8('term', 319, { pos, dy, a: al, line: ON.scores.map((_, i) => RANK[i] < 3 && kk > .5 ? '#ffe08a' : undefined), top: -12 * kk });
  TS('s1k', 'k = 3', TCX, 424, 40, T({ w: 700 }));
  // đám đông "1 triệu điểm": các chấm rung; sau "Không nhất thiết" mờ đi
  const jit = 2 + 6 * Math.sin(Math.PI * clamp(p)) + 1.2 * Math.sin(t * 9); g.save(); g.fillStyle = AMB; g.globalAlpha = .55 * (1 - .6 * kk);
  for (let i = 0; i < 320; i++) { const x = Xs(36 + hash(i * 2.3) * 600) + Math.sin(t * 5 + i) * jit * .5, y = Ys(462 + hash(i * 3.7 + 1) * 122) + Math.cos(t * 6 + i * 1.7) * jit * .5; g.fillRect(x, y, 4, 4); } g.restore();
  scan();
}
// ── nhịp 2 · sáp màu ──
function S2(t) {
  const m = 'crayon', PC = P.crayon; fillScr(PC.bg); grain('rgba(120,100,70,.18)');
  const p = ss(seg(t, K.b2_sap + .1, K.b2_sap + 1.1)) * (1 - ss(seg(t, K.b2_khi - .1, K.b2_khi + .5)));
  const pos = ON.scores.map((_, i) => i), wig = ON.scores.map((_, i) => Math.sin(t * 14 + i * 2) * 6 * Math.sin(Math.PI * clamp(p)));
  row8(m, 59, { pos, dy: wig, size: 36 });
  const tx = (id, s, ly, size, o) => TS(id, s, TCX, ly, size, { w: 800, col: PC.ink, grp: 's2', ...o });
  const fin = 1 - seg(t, K.b2_giu - .3, K.b2_giu - .05);
  if (t >= K.b2_sap && t < K.b2_giu) { g.save(); g.globalAlpha = fin; const r = TS('s2a', 'sắp xếp hết ≈ n log n', TCX, 160, 44, { w: 800, col: PC.red, t0: K.b2_sap, d: .5, grp: 's2' }); if (r) { crLine(r.left, Ys(176), r.left + r.w, Ys(180), PC.red, 5, 4); } g.restore(); }
  if (t >= K.b2_giu - .05) {
    TS('s2b', 'giữ nhóm k điểm cao nhất', TCX, 150, 36, { w: 700, col: PC.ink, t0: K.b2_giu, d: .4, grp: 's2' });
    TS('s2c', 'so điểm mới với người yếu nhất', TCX, 206, 36, { w: 700, col: PC.ink, t0: K.b2_so, d: .4, grp: 's2' });
    const tq8 = tq(8), grp = [91, 52, 17], chipIn = eo(seg(t, K.b2_so + .2, K.b2_so + .6)), hop = Math.max(0, Math.sin(clamp((t - K.b2_yeu) / .5) * Math.PI)) * 14;
    grp.forEach((v, i) => tile(m, Xs(SLX[i]), Ys(385), 140, 110, v, { gold: i === 2, size: 46, seed: 20 + i }));
    const slotBox = [Xs(SLX[0] - 70), Ys(330), Xs(SLX[2] + 70), Ys(440)]; RB('s2slots', ...slotBox, 's2slots');
    const h = hero(m, Xs(SLX[2]), Ys(330) - hop, 84, tq8, { seed: 9 }); RB('s2hero', h.x0, h.y0, h.x1, Ys(330), 's2slots');
    if (chipIn > 0) { g.save(); g.globalAlpha = chipIn; tile(m, Xs(TCX), Ys(268), 100, 70, ON.steps[3].x, { size: 36, seed: 40 }); RB('s2chip', Xs(TCX - 50), Ys(233), Xs(TCX + 50), Ys(303), 's2chip'); TS('s2gt', '>', 413, 282, 44, { w: 800, col: PC.ink, t0: K.b2_yeu - .3, d: .2, grp: 's2' }); g.restore(); }
    TS('s2src', 'nguồn: tập ALG-09 · Python docs heapq', TCX, 546, 30, { w: 600, col: '#5a4a38', t0: K.b2_giu + .6, d: .4, grp: 's2' });
  }
}
// ── nhịp 3 · bản vẽ kỹ thuật ──
function S3(t, a) {
  const m = 'blue'; fillScr(P.blue.bg); g.save(); g.strokeStyle = 'rgba(255,255,255,.13)'; g.lineWidth = 1; for (let x = SC.x; x <= SC.x + SC.w; x += 24) { g.beginPath(); g.moveTo(x, SC.y); g.lineTo(x, SC.y + SC.h); g.stroke(); } for (let y = SC.y; y <= SC.y + SC.h; y += 24) { g.beginPath(); g.moveTo(SC.x, y); g.lineTo(SC.x + SC.w, y); g.stroke(); } g.restore();
  const T = (id, s, ly, t0) => TS(id, s, TCX, ly, 30, { mono: 1, w: 600, col: '#fff', t0, d: .45, grp: 's3' });
  T('s3a', 'min-heap: cha <= con', 52, K.beat3 + .05); T('s3b', '→ nhỏ nhất ở gốc heap[0]', 96, K.b3_nho); T('s3c', 'heapq = min-heap', 140, K.b3_heapq); T('s3d', 'k = 3 → heap giữ tối đa 3 phần tử', 184, K.b3_giu);
  const tr = ON.tree, tin = eo(seg(t, K.beat3 + .9, K.beat3 + 1.4)), cin = eo(seg(t, K.beat3 + 1.2, K.beat3 + 1.8)), pulse = Math.max(0, Math.sin(clamp((t - K.b3_giu - .5) / .8) * Math.PI));
  const R = [336, 360], Cc = [[206, 505], [466, 505]];
  g.save(); g.globalAlpha = cin; g.strokeStyle = '#fff'; g.lineWidth = 3; Cc.forEach(c => { g.beginPath(); g.moveTo(Xs(R[0]), Ys(R[1] + 46)); g.lineTo(Xs(c[0]), Ys(c[1] - 46)); g.stroke(); }); g.restore();
  if (tin > 0) { g.save(); g.globalAlpha = tin; tile('blue', Xs(R[0]), Ys(R[1]), 92, 92, tr[0], { gold: 1, size: 40, lw: 3 }); g.restore(); RB('s3root', Xs(R[0] - 46), Ys(R[1] - 46), Xs(R[0] + 46), Ys(R[1] + 46), 's3tree'); }
  if (cin > 0) Cc.forEach((c, i) => { g.save(); g.globalAlpha = cin; tile('blue', Xs(c[0]), Ys(c[1]), 92, 92, tr[i + 1], { size: 40, lw: 3, fill: '#0c3180' }); g.restore(); RB('s3c' + i, Xs(c[0] - 46), Ys(c[1] - 46), Xs(c[0] + 46), Ys(c[1] + 46), 's3tree'); });
  if (pulse > 0) { g.save(); g.strokeStyle = '#ffc928'; g.lineWidth = 3; g.globalAlpha = pulse; [R, ...Cc].forEach(c => g.strokeRect(Xs(c[0] - 46 - 8 * pulse), Ys(c[1] - 46 - 8 * pulse), 92 + 16 * pulse, 92 + 16 * pulse)); g.restore(); }
  TS('s3lab', 'heap[0] = người yếu nhất', TCX, 284, 30, { mono: 1, w: 700, col: P.blue.gold, t0: K.b3_tuc, d: .4, grp: 's3' });
}
// ── nhịp 4 · pixel: từng điểm đi qua cửa ──
const B4 = (() => { const T = [[25.0, 25.3], [25.5, 25.75], [25.95, 26.2], [26.55, 28.4], [29.2, 29.55], [29.78, 30.2], [31.16, 31.66], [31.7, 32.3]]; return T; })();
function S4(t, a) {
  const m = 'pixel', PX = P.pixel, st = ON.steps; fillScr(PX.bg); g.save(); g.fillStyle = 'rgba(255,255,255,.05)'; for (let y = SC.y; y < SC.y + SC.h; y += 8) g.fillRect(SC.x, y, SC.w, 4); g.restore();
  if (t >= K.b4_ket - .45) return S4code(t);
  // trạng thái theo thời gian
  const done = st.map((s, i) => t >= B4[i][1]), cur = st.findIndex((s, i) => t >= B4[i][0] && (i === 7 || t < B4[i + 1][0])), nApplied = done.filter(Boolean).length;
  const gb = nApplied ? st[nApplied - 1].group : [], ga = gb;                      // nhóm sau bước đã áp dụng
  const lastIdx = nApplied - 1, ap = lastIdx >= 0 ? clamp((t - B4[lastIdx][1]) / .3) : 1;
  const prevG = lastIdx > 0 ? st[lastIdx - 1].group : [];
  // hàng 8 ô (hàng đợi)
  const q = ON.scores; q.forEach((v, i) => { const active = i === cur && !done[i], proc = done[i]; tile(m, Xs(ROWX(i)), Ys(46), 70, 64, v, { a: proc ? .42 : 1, line: active ? PX.blue : undefined, lw: 4, size: 34, fill: active ? '#fff1e8' : undefined }); });
  RB('s4q', Xs(ROWX(0) - 35), Ys(14), Xs(ROWX(7) + 35), Ys(78), 's4q');
  TS('s4l', 'heap[0] sau mỗi điểm', TCX, 124, 30, { mono: 1, w: 700, col: PX.ink, grp: 's4', t0: a + .2, d: .3 });
  st.forEach((s, i) => { if (t >= B4[i][1]) { const pp = back(seg(t, B4[i][1], B4[i][1] + .25), 2.2); tile(m, Xs(ROWX(i)), Ys(170), 70 * Math.min(1, pp), 50, s.h0, { gold: 1, size: 32, line: undefined }); } else box(m, Xs(ROWX(i) - 35), Ys(145), 70, 50, { fill: '#2a3a6a', line: '#000' }); });
  RB('s4h', Xs(ROWX(0) - 35), Ys(145), Xs(ROWX(7) + 35), Ys(195), 's4h');
  // ba ô nhóm: ô rỗng nằm dưới; ô cũ rời đi → ô còn lại trượt → ô mới hiện (ba pha liên tiếp, không chồng)
  const cx = i => SLX[i];
  for (let i = 0; i < 3; i++) box(m, Xs(cx(i) - 70), Ys(300), 140, 110, { fill: '#16224a', line: '#5f574f' });
  const TL4 = (v, x, sc, goldF, a_ = 1) => tile(m, Xs(x), Ys(355), 140 * sc, 110 * sc, v, { gold: goldF, size: 46, lw: 4, ny: goldF ? -20 : 0, a: a_ });
  if (ap < 1 && lastIdx >= 0) {
    const stp = st[lastIdx], old = prevG, p1 = seg(ap, 0, .35), p2 = eio(seg(ap, .3, .7)), p3 = seg(ap, .65, 1);
    old.forEach((v, ib) => { const ia = ga.indexOf(v); if (ia < 0) TL4(v, cx(ib), 1 - p1, false); else TL4(v, lerp(cx(ib), cx(ia), p2), 1, false); });
    const ni = ga.indexOf(stp.x); if (ni >= 0 && p3 > 0) TL4(stp.x, cx(ni), back(p3, 2), false);
  } else ga.forEach((v, i) => TL4(v, cx(i), 1, i === ga.length - 1));
  RB('s4slots', Xs(cx(0) - 70), Ys(300), Xs(cx(2) + 70), Ys(410), 's4slot');
  // nhãn heap[0] trên ô nhỏ nhất
  if (ga.length) { const wi = ga.length - 1; if (ap >= 1) TX({ id: 's4h0', s: 'heap[0]', x: Xs(cx(wi)), y: Ys(388), size: 30, mono: 1, ls: -2.6, w: 700, t0: -1, col: '#1d2b53', u: true }); }
  // nhân vật đứng trên ô nhỏ nhất
  const hcx = ga.length ? cx(ga.length - 1) : cx(0); const prevH = prevG.length ? cx(prevG.length - 1) : cx(0); const hx = lastIdx <= 2 ? hcx : lerp(prevH, hcx, eio(ap));
  const hop = ap < 1 ? Math.sin(ap * Math.PI) * 8 : 0; if (t >= B4[2][1]) { const h = hero(m, Xs(hx), Ys(300) - hop, 84, tq(12), { seed: 11 }); RB('s4hero', h.x0, h.y0, h.x1, Ys(300), 's4slot'); }
  // chip điểm đang xét + dấu so sánh
  if (cur >= 0 && !(cur < 7 && false)) { const s = st[cur], arrive = eo(seg(t, B4[cur][0], B4[cur][0] + .22)), gone = done[cur] && s.act !== 'skip' ? ss(seg(t, B4[cur][1] + .02, B4[cur][1] + .2)) : 0;
    if (arrive > 0 && gone < 1 && (s.act === 'skip' || !done[cur] || gone < 1)) { g.save(); g.globalAlpha = (1 - gone); const sk = s.act === 'skip' && t > B4[cur][1] ? .6 : 1; tile(m, Xs(TCX), Ys(252), 100 * arrive, 70, s.x, { size: 36, a: sk, lw: 4 }); g.restore(); RB('s4chip', Xs(TCX - 50), Ys(217), Xs(TCX + 50), Ys(287), 's4chip'); }
    if (s.act !== 'push' && t >= B4[cur][0] + .22 && !(gone >= 1)) { const h0b = cur > 0 ? st[cur - 1].h0 : 0, sign = s.x > h0b ? '>' : '<', sx = (TCX + hx) / 2 + 6; TS('s4sg', sign, sx, 266, 44, { mono: 1, w: 800, col: s.x > h0b ? PX.green : PX.red, t0: B4[cur][0] + .22, d: .12, grp: 's4', a: 1 - gone }); }
  }
  // nhãn
  TS('s4g1', 'nhóm (xếp giảm dần để dễ nhìn,', TCX, 452, 30, { w: 600, col: PX.ink, grp: 's4', t0: a + .3, d: .3 }); TS('s4g2', 'không phải mảng heap thật)', TCX, 501, 30, { w: 600, col: PX.ink, grp: 's4', t0: a + .3, d: .3 });
  if (t >= K.b4_nho) TS('s4rj', 'bỏ ngay (so với heap[0] = 88)', TCX, 551, 30, { w: 700, col: '#ffccaa', grp: 's4', t0: K.b4_nho, d: .3 });
  const cap = t < B4[0][0] ? 'for x in nums:' : (cur >= 0 && st[cur].act === 'push') ? 'heapq.heappush(heap, x)' : (cur >= 0 && st[cur].act === 'replace' && t >= B4[cur][1] - .15) ? 'heapq.heapreplace(heap, x)' : 'elif x > heap[0]:';
  TS('s4cap', cap, TCX, 600, 30, { mono: 1, w: 600, col: '#fff1e8', grp: 's4cap', t0: -1, d: 0 });
}
function S4code(t) {
  const k = eo(seg(t, K.b4_ket - .45, K.b4_ket - .15)); g.save(); g.translate(0, (1 - k) * 640);
  box('plain', Xs(8), Ys(8), 656, 596, { fill: '#17102e', line: '#000', lw: 4, r: 18 }); RB('s4card', Xs(8), Ys(8), Xs(664), Ys(604), 's4card');
  const rows = [...ON.code.slice(0, 11).map((s, i) => i === 1 ? '' : s)]; rows.length = 0;
  const c = ON.code; const R = [c[0], '', c[2], c[3], c[4], c[5], c[6], c[7], c[8], c[9], '', ON.scoreswrap[0], ON.scoreswrap[1], c[12], ON.code14wrap[0], ON.code14wrap[1]];
  const KW = /^(import|def|for|in|if|elif|return|assert)$/, adv = 16.2 + 0.2, x0 = Xs(24), hl = clamp((t - K.b4_ket) / .3);
  g.font = '600 27px JBM'; g.letterSpacing = '0.2px'; g.textBaseline = 'alphabetic';
  R.forEach((row, i) => { const y = Ys(34 + i * 31);
    if ((i === 13) && t >= K.b4_ket) { g.fillStyle = `rgba(255,201,40,${.22 * hl})`; g.fillRect(Xs(14), y - 24, 644, 31); }
    let col = 0; row.split(/(\s+|[()\[\],:=<>]+|\w+)/).filter(Boolean).forEach(tok => { let c_ = '#f4eefc'; if (KW.test(tok)) c_ = '#ff77a8'; else if (/^\d+$/.test(tok)) c_ = '#4fe3e3'; else if (tok === 'heap' && row.includes('heap[0]')) c_ = '#f4eefc';
      g.fillStyle = c_; g.fillText(tok, x0 + col * adv, y); col += tok.length; });
    const j = row.indexOf('heap[0]'); if (j >= 0) { g.fillStyle = '#ffc928'; g.fillText('heap[0]', x0 + j * adv, y); } });
  TX({ id: 's4code', s: 'code', x: Xs(30), y: Ys(40), size: 28, mono: 1, t0: 1e9, u: true });
  const outs = [['[95,', K.b4_r95], ['91,', K.b4_r91], ['88]', K.b4_r88]]; let ox = x0; g.font = '700 34px JBM'; g.fillStyle = '#4fe3e3';
  outs.forEach(([s, tt], i) => { if (t >= tt) { g.fillText(s, ox, Ys(34 + 16 * 31 + 8)); } ox += (s.length + 1) * (20.4 + .2); });
  g.restore(); stamp('ok', Xs(606), Ys(562), seg(t, K.b4_r88 + .15, K.b4_r88 + .45));
  if (t >= K.b4_ket) { RB('s4stamp', Xs(566), Ys(526), Xs(646), Ys(598), 's4stamp', true); }
}
// ── nhịp 5 · Swiss (công thức) rồi riso (đếm) ──
function S5(t, a, b) {
  const swap = seg(t, K.b5_mot - .22, K.b5_mot - .0), isB = swap > 0; if (swap > 0 && swap < 1) MOV = true;
  g.save(); if (swap > 0) g.translate(-SC.w * eio(swap), 0); if (swap < 1) S5A(t, a); g.restore();
  if (swap > 0) { g.save(); g.translate(SC.w * (1 - eio(swap)), 0); S5B(t); g.restore(); }
}
function S5A(t, a) {
  const PS = P.swiss; fillScr(PS.bg); const Tt = (id, s, ly, size, t0, o = {}) => TS(id, s, TCX, ly, size, { w: 800, col: PS.ink, t0, d: .35, grp: 's5a', ...o });
  const rule = (ly, t0) => { const k = eo(seg(t, t0, t0 + .35)); if (k <= 0) return; g.save(); g.strokeStyle = PS.ink; g.lineWidth = 2.5; g.beginPath(); g.moveTo(Xs(TCX - 300 * k), Ys(ly)); g.lineTo(Xs(TCX + 300 * k), Ys(ly)); g.stroke(); g.fillStyle = PS.red; g.beginPath(); g.arc(Xs(TCX), Ys(ly), 13 * k, 0, TAU); g.fill(); g.restore(); };
  Tt('s5a1', 'mỗi lần chỉnh heap ≈ log k', 104, 40, a + .3); rule(150, a + .7);
  Tt('s5a2', 'tổng tối đa ≈ n log k', 252, 52, K.b5_suy + .15); Tt('s5a2b', '(suy ra, trường hợp xấu)', 304, 30, K.b5_suy + .15, { w: 600 }); rule(344, K.b5_suy + .6);
  Tt('s5a3', 'so với sắp xếp hết ≈ n log n', 424, 40, K.b5_so); rule(470, K.b5_so + .5);
}
function S5B(t) {
  const PR = P.riso; fillScr(PR.bg);
  g.save(); g.fillStyle = 'rgba(255,72,176,.10)'; for (let y = 0; y < SC.h; y += 9) for (let x = (y / 9 % 2) * 4.5; x < SC.w; x += 9) { g.beginPath(); g.arc(SC.x + x, SC.y + y, 1.5, 0, TAU); g.fill(); } g.restore();
  const T = (id, s, ly, size, t0, col, o = {}) => { TS(id + 'g', s, TCX + 3, ly + 3, size, { w: 800, col: col === PR.blue ? PR.pink : PR.blue, a: .3, t0, d: .35, u: true, ...o }); TS(id, s, TCX, ly, size, { w: 800, col, t0, d: .35, grp: 's5b', ...o }); };
  T('s5h', 'n = 100000, k = 10', 66, 44, K.b5_100, PR.blue);
  T('s5r1', 'ngẫu nhiên: 131 lần vào heap', 140, 36, K.b5_chi, PR.pink);
  const tk = eo(seg(t, K.b5_chi, K.b5_chi + .3)); const bx = Xs(56), bw = 560;
  if (tk > 0) { g.save(); g.globalAlpha = tk; g.strokeStyle = PR.blue; g.lineWidth = 4; g.strokeRect(bx, Ys(160), bw, 36); g.fillStyle = PR.pink; g.fillRect(bx + 2, Ys(162), Math.max(8, bw * ON.rnd / ON.n), 32); g.restore(); RB('s5bar1', bx, Ys(160), bx + bw, Ys(196), 's5b'); }
  TS('s5note', 'thanh nhỏ vẽ to hơn thật', TCX, 238, 30, { w: 600, col: PR.blue, t0: K.b5_chi + .3, d: .3, grp: 's5b' });
  T('s5r2', 'tăng dần: 100000 lần (= n)', 330, 36, K.b5_du, PR.blue);
  const fk = ss(seg(t, K.b5_cao - .3, K.b5_cao + .75)), tk2 = eo(seg(t, K.b5_du, K.b5_du + .3));
  if (tk2 > 0) { g.save(); g.globalAlpha = tk2; g.strokeStyle = PR.blue; g.lineWidth = 4; g.strokeRect(bx, Ys(350), bw, 36); g.fillStyle = PR.blue; g.globalCompositeOperation = 'multiply'; g.fillRect(bx, Ys(350), bw * fk, 36); g.restore(); RB('s5bar2', bx, Ys(350), bx + bw, Ys(386), 's5b'); }
  ['một lần chạy thử (seed 7,', 'Python 3.9.6), phụ thuộc dữ liệu', '· không phải benchmark'].forEach((s, i) => TS('s5t' + i, s, TCX, 464 + i * 42, 30, { w: 600, col: PR.blue, t0: K.b5_100, d: .4, grp: 's5b' }));
}
// ── nhịp 6 · giấy cắt ──
function S6(t, a) {
  const m = 'paper', PP = P.paper; fillScr(PP.bg); grain('rgba(90,60,30,.14)');
  const s1 = K.b6_muon - .12, s2 = K.b6_diem - .12; const ph = t < s1 ? 0 : t < s2 ? 1 : 2, sw = ph === 1 ? seg(t, s1, s1 + .2) : ph === 2 ? seg(t, s2, s2 + .2) : 0;
  if (sw > 0 && sw < 1) MOV = true;
  const draw = [S6a, S6b, S6c];
  [0, 1, 2].forEach(i => { if (i === ph || (i === ph - 1 && sw < 1)) { g.save(); if (i === ph - 1) g.translate(-SC.w * eio(sw), 0); else if (i === ph && ph > 0) g.translate(SC.w * (1 - eio(sw)), 0); draw[i](t, a); g.restore(); } });
}
function S6a(t, a) {
  const m = 'paper', PP = P.paper, T = (id, s, ly, t0, o = {}) => TS(id, s, TCX, ly, 38, { w: 800, col: PP.ink, t0, d: .4, grp: 's6a', ...o });
  T('s6a1', 'heap[0] = nhỏ nhất trong nhóm', 56, a + .3); T('s6a2', '≠ danh sách đã sắp xếp', 116, K.b6_khong);
  const pile = [[78, 298, 88, 1], [218, 338, 95, 0], [98, 390, 91, 0]];
  pile.forEach(([cx, cy, v, gd], i) => tile(m, Xs(cx), Ys(cy), 76, 76, v, { gold: gd, sh: 6, size: 36, line: PP.ink, fill: gd ? PP.gold : PP.tile }));
  RB('s6pile', Xs(40), Ys(260), Xs(256), Ys(428), 's6p');
  const h = hero(m, Xs(78), Ys(260), 84, tq(24), { seed: 21 }); RB('s6hero', h.x0, h.y0, h.x1, Ys(260), 's6p');
  const lad = [[448, 95, 170, PP.teal], [524, 91, 138, PP.orange], [600, 88, 106, PP.tile]];
  lad.forEach(([cx, v, hh, col]) => { const top = 430 - hh; box(m, Xs(cx - 32), Ys(top), 64, hh, { fill: col, line: PP.ink, sh: 6, r: 8 }); TX({ id: 'ln' + v, s: String(v), x: Xs(cx), y: Ys(top + 44), size: 32, w: 800, t0: -1, col: PP.ink, u: true }); });
  RB('s6lad', Xs(416), Ys(260), Xs(632), Ys(430), 's6l');
  TS('s6ne', '≠', TCX, 366, 84, { w: 900, col: PP.orange, grp: 's6a' });
  TS('s6l1', 'nhóm', 148, 484, 30, { w: 700, col: PP.ink, grp: 's6a' }); TS('s6l2', 'đã sắp xếp', 524, 484, 30, { w: 700, col: PP.ink, grp: 's6a' });
}
function S6b(t, a) {
  const PP = P.paper, c = ON.code, rows = c.slice(2, 10), lh = 33;
  TS('s6b1', 'muốn thứ tự →', TCX, 52, 34, { mono: 1, w: 700, col: PP.ink, t0: K.b6_muon, d: .4, grp: 's6b' }); TS('s6b2', 'sorted(heap, reverse=True)', TCX, 102, 34, { mono: 1, w: 700, col: PP.ink, t0: K.b6_muon + .2, d: .4, grp: 's6b' });
  box('plain', Xs(8), Ys(128), 656, 300, { fill: '#17102e', line: PP.ink, lw: 4, sh: 8, r: 16 }); RB('s6card', Xs(8), Ys(128), Xs(664), Ys(428), 's6c');
  g.font = '600 27px JBM'; g.letterSpacing = '0.2px'; const adv = 16.4, x0 = Xs(24), KW = /^(def|for|in|if|elif|return)$/, pulse = .5 + .5 * Math.sin((t - K.b6_muon) * 7);
  rows.forEach((row, i) => { const y = Ys(166 + i * lh); if (i === 7) { g.fillStyle = `rgba(255,201,40,${.18 + .22 * pulse})`; g.fillRect(Xs(14), y - 25, 644, 33); }
    let col = 0; row.split(/(\s+|[()\[\],:=<>]+|\w+)/).filter(Boolean).forEach(tok => { g.fillStyle = KW.test(tok) ? '#ff77a8' : /^\d+$/.test(tok) ? '#4fe3e3' : '#f4eefc'; g.fillText(tok, x0 + col * adv, y); col += tok.length; });
    const j = row.indexOf('heap[0]'); if (j >= 0) { g.fillStyle = '#ffc928'; g.fillText('heap[0]', x0 + j * adv, y); } });
  TS('s6b3', 'dòng 10 của code đầy đủ', TCX, 486, 30, { w: 700, col: PP.ink, t0: K.b6_muon + .5, d: .3, grp: 's6b' });
}
function S6c(t, a) {
  const m = 'paper', PP = P.paper, T = (id, s, ly, size, t0, o = {}) => TS(id, s, TCX, ly, size, { w: 800, col: PP.ink, t0, d: .4, grp: 's6c', ...o });
  T('s6c1', 'tuple trùng điểm →', 62, 34, K.b6_diem, { mono: 1, w: 700 }); T('s6c2', 'có thể cần bộ đếm tie-break', 118, 36, K.b6_co - .5); T('s6c3', '(theo docs)', 166, 30, K.b6_co, { w: 600 });
  [[236, 0], [436, 1]].forEach(([cx, i]) => { tile(m, Xs(cx), Ys(300), 120, 100, 88, { size: 46, sh: 6, line: PP.ink }); });
  RB('s6t', Xs(176), Ys(250), Xs(496), Ys(350), 's6t');
  [[296, 0], [496, 1]].forEach(([cx, d]) => { const k = back(seg(t, K.b6_co + .6 + d * .3, K.b6_co + .9 + d * .3), 2.5); g.save(); g.translate(Xs(cx), Ys(250)); g.scale(k, k); dot(m, 0, 0, 22, { fill: PP.orange, line: PP.ink, lw: 3 }); g.restore(); if (k > .6) TX({ id: 'bd' + d, s: String(d), x: Xs(cx), y: Ys(260), size: 30, w: 800, t0: -1, col: '#fff', u: true }); });
  TS('s6eq', '=', TCX, 322, 60, { w: 900, col: PP.orange, grp: 's6c', u: true });
}
// ── nhịp 7 · về sân khấu: hai thẻ ──
function S7(t, a) {
  fillScr('#241047');
  const card = (x, y, w, h, t0, fill) => { const k = back(seg(t, t0, t0 + .3), 1.6); if (k <= 0) return 0; g.save(); g.translate(Xs(x + w / 2), Ys(y + h / 2)); g.scale(k, k); box('plain', -w / 2, -h / 2, w, h, { fill, line: C.ink, lw: 5, sh: 10, shCol: '#0b0620', r: 22 }); g.restore(); return k; };
  const kB = card(16, 16, 640, 276, K.beat7 + .15, C.cream); if (kB > .95) {
    TS('s7b1', 'n nhỏ / k gần n →', TCX, 80, 40, { mono: 1, w: 700, col: C.ink, grp: 's7b', t0: K.beat7 + .4 }); TS('s7b2', 'sorted() thường đủ dùng', TCX, 138, 40, { w: 800, col: C.ink, grp: 's7b', t0: K.b7_theo - .3 });
    const pill = (id, s, ly, t0, fill) => { const m = inkM(s, '700 30px BVP'), w = m.w + 44, k = eo(seg(t, t0, t0 + .3)); if (k <= 0) return; g.save(); g.globalAlpha = k; box('plain', Xs(TCX - w / 2), Ys(ly - 32), w, 46, { fill, line: C.ink, lw: 3, r: 23 }); g.restore(); RB(id + 'b', Xs(TCX - w / 2), Ys(ly - 32), Xs(TCX + w / 2), Ys(ly + 14), 's7pill'); TX({ id, s, x: Xs(TCX), y: Ys(ly), size: 30, w: 700, t0, col: C.ink, u: true }); };
    pill('s7p1', 'n nhỏ: Theo mình', 196, K.b7_theo, C.lav); pill('s7p2', 'k gần n: theo docs', 260, K.b7_ca - .3, '#bff3f0'); }
  const kA = card(16, 308, 640, 288, K.b7_tom - .2, '#ffffff'); if (kA > .95) {
    TS('s7a1', 'k nhỏ so với n →', TCX, 388, 40, { mono: 1, w: 700, col: C.ink, grp: 's7a', t0: K.b7_tom }); TS('s7a2', 'min-heap cỡ k', TCX, 462, 56, { w: 900, col: C.ink, grp: 's7a', t0: K.b7_hay - .3 });
    TS('s7src', 'nguồn: Python docs heapq', TCX, 556, 30, { w: 600, col: '#5a4a78', grp: 's7a', t0: K.b7_hay }); }
}
// ── hết · outro ──
function S8(t, a) {
  fillScr('#241047'); const k = back(seg(t, a, a + .3), 1.6);
  g.save(); g.translate(CX, Ys(306)); g.scale(k, k); box('plain', -300, -190, 600, 380, { fill: C.cream, line: C.ink, lw: 5, sh: 10, shCol: '#0b0620', r: 24 }); g.restore();
  if (k > .95) ['Follow kênh và ấn thích', 'để không bỏ lỡ', 'video mới!'].forEach((s, i) => TS('s8' + i, s, TCX, 250 + i * 64, 44, { w: 800, col: C.ink, grp: 's8' }));
}

async function boot() {
  TL = await (await fetch('timeline.json')).json(); K = TL.K; ON = await (await fetch('onscreen.json')).json();
  await Promise.all(FONTS.map(w => document.fonts.load(`${w} 40px BVP`, 'Ag đồng ắằẳẵặấầẩẫậ ềểễệ ơờởỡợ ưừửữự ≈≠'))); await document.fonts.load('600 30px JBM', 'def top_k(nums, k): → ≠ ≈'); await document.fonts.load('700 30px JBM', '0123456789');
  CMDL = [{ t: 0, s: 'LẤY TOP 3!' }, { t: K.beat2, s: 'GIỮ NHÓM 3!' }, { t: K.beat3, s: 'NHỎ NHẤT Ở GỐC!' }, { t: K.beat4, s: 'CHẠY THỬ!' }, { t: K.beat5, s: 'TỐN BAO NHIÊU?' }, { t: K.b5_mot, s: 'ĐẾM LẦN VÀO!' }, { t: K.beat6, s: 'HAI LƯU Ý!' }, { t: K.beat7, s: 'KHÔNG LUÔN THẮNG!' }, { t: K.b7_tom, s: 'TÓM LẠI!' }, { t: K.beat8, s: null }].filter(c => true);
  CMDL.forEach(c => { if (c.s === null) c.s = ''; });
  SCN = [{ a: 0, b: K.beat2, fn: S1 }, { a: K.beat2, b: K.beat3, fn: S2 }, { a: K.beat3, b: K.beat4, fn: S3 }, { a: K.beat4, b: K.beat5, fn: S4 }, { a: K.beat5, b: K.beat6, fn: S5 }, { a: K.beat6, b: K.beat7, fn: S6 }, { a: K.beat7, b: K.beat8, fn: S7 }, { a: K.beat8, b: 1e9, fn: S8, off: true }];
  buildEvents(); window.DUR = TL.dur; window.SUBS = TL.cues; window.EV = EVL;
  window.TEXTS = t => { frame(t); return BOX.map(b => ({ ...b })); }; window.MOVING = t => { frame(t); return MOV; };
  window.render = t => { frame(t); }; window.render(0); window.READY = true;
}
function buildEvents() {
  const E = EVL; E.length = 0;
  CMDL.forEach(c => { if (c.s) ev(c.t + .02, 'stab', { p: 60 }); });
  for (let i = 2; i <= 8; i++) ev(K['beat' + i] - .26, 'whoosh', { v: .6 });
  // S1: sắp xếp → tick; ba ô lớn nhất bật lên
  for (let i = 0; i < 8; i++) ev(K.b1_sap + .1 + i * .11, 'tick', { p: 60 + i, v: .7, pan: -0.3 + i * .08 }); ev(K.b1_khong + .05, 'pop', { p: 79 });
  // S2
  ev(K.b2_sap, 'plink', { p: 70 }); [0, 1, 2].forEach(i => ev(K.b2_giu + .3 + i * .15, 'pop', { p: 72 + i * 3 })); ev(K.b2_so + .3, 'land', { v: .6 }); ev(K.b2_yeu + .1, 'plink', { p: 76 });
  // S3
  ev(K.beat3 + .95, 'pop', { p: 74 }); ev(K.beat3 + 1.3, 'pop', { p: 78 }); ev(K.beat3 + 1.45, 'pop', { p: 81 }); ev(K.b3_tuc, 'glock', { p: 86 }); ev(K.b3_giu + .5, 'glock', { p: 83 });
  // S4
  B4.forEach(([ar, ap], i) => { ev(ar + .05, 'tick', { p: 62 + i, v: .8 }); ev(ap, ON.steps[i].act === 'skip' ? 'bonk' : 'land', { v: .7 }); if (ON.steps[i].act !== 'skip') ev(ap + .02, 'pop', { p: 72 + i }); });
  ev(K.b4_ket - .45, 'whoosh', { v: .5 }); [K.b4_r95, K.b4_r91, K.b4_r88].forEach((tt, i) => ev(tt + .05, 'plink', { p: 79 + i * 2 })); ev(K.b4_r88 + .2, 'glock', { p: 91 });
  // S5
  ev(K.b5_suy + .15, 'pop', { p: 72 }); ev(K.b5_so, 'pop', { p: 69 }); ev(K.b5_mot - .22, 'whoosh', { v: .5 }); ev(K.b5_chi + .02, 'glock', { p: 88 }); for (let i = 0; i < 10; i++) ev(K.b5_cao - .3 + i * .1, 'tick', { p: 60 + i, v: .6 });
  // S6
  ev(K.b6_hip, 'pop', { p: 70 }); ev(K.b6_khong, 'bonk', { v: .8 }); ev(K.b6_muon - .12, 'whoosh', { v: .4 }); ev(K.b6_diem - .12, 'whoosh', { v: .4 }); ev(K.b6_co + .6, 'pop', { p: 76 }); ev(K.b6_co + .9, 'pop', { p: 79 });
  // S7, S8
  ev(K.beat7 + .4, 'land', { v: .6 }); ev(K.b7_theo, 'pop', { p: 74 }); ev(K.b7_ca - .3, 'pop', { p: 77 }); ev(K.b7_tom, 'glock', { p: 86 }); ev(K.beat8 + .3, 'glock', { p: 91 }); ev(K.dur - .45, 'whoosh', { v: .5 });
  E.sort((a, b) => a.t - b.t);
}
boot();
