// film.js — ALG-15 "Sliding Window: tối ưu một bài toán O(n²)" (Lemo-Opuscar · marker-paper · 1080×1920 · 24 fps)
// Mỗi nhịp lời đọc = một tờ giấy; đổi tờ bằng peel. Mực: đen = cấu trúc, xanh = cái đã cho, đỏ = cái cần tìm/kết quả (nét đỏ luôn là nét cuối trên tờ).
// Mốc thời gian lấy từ timeline.json (Whisper); số/code từ onscreen.json (make_onscreen.py chạy lại research/code + assert); nhãn là chữ nguyên văn của storyboard.md.
// Nét vẽ: ribbon marker (tay run chậm + "boil" 3 bản xoay trên 2 khung); chữ tay: Patrick Hand, hiện bằng mặt nạ quét (không mờ dần, không boil).
const W = 1080, H = 1920, CX = 540;
const cv = document.getElementById('c'); let g = cv.getContext('2d');
let K = null, ON = null, TL = null, NOW = 0, BOX = [], COLLECT = false, MOV = false, BV = 0;
const EVL = [];
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, t) => a + (b - a) * t, seg = (t, a, b) => clamp((t - a) / (b - a));
const ss = t => { t = clamp(t); return t * t * (3 - 2 * t); }, eo = t => 1 - Math.pow(1 - clamp(t), 3), eio = t => { t = clamp(t); return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
const hash = n => { n = Math.sin(n * 127.1 + 311.7) * 43758.5453; return n - Math.floor(n); };
const nz = x => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return lerp(hash(i), hash(i + 1), u); };
const sh = s => { let h = 7; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 100003; return h; };
const PAPER = '#FAF9F5', INK = '#1B1C20', BLUE = '#2456D6', RED = '#E23B2E', BACK = '#EFEBE1';
const ev = (t, type, o = {}) => { if (COLLECT) EVL.push({ t: +t.toFixed(3), type, d: o.d ?? 0.1, pan: o.pan ?? 0, p: o.p ?? 0, v: o.v ?? 1 }); };
const pan = x => +clamp((x - CX) / 540 * 0.6, -0.6, 0.6).toFixed(2);
const FONT = { hand: s => `${s}px PH`, mono: s => `500 ${s}px JBM`, sans: s => `400 ${s}px BVP` };

// ───────── giấy ─────────
let PAPERCV = null;
function bakePaper() {
  const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'); x.fillStyle = PAPER; x.fillRect(0, 0, W, H);
  const im = x.getImageData(0, 0, W, H), d = im.data; let s = 12345; const r = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
  for (let i = 0; i < d.length; i += 4) { const k = (r() - .5) * 3 - 3 * Math.hypot((i / 4 % W) / W - .1, (Math.floor(i / 4 / W)) / H - .05) / 1.2; d[i] += k; d[i + 1] += k; d[i + 2] += k * 1.1; }
  x.putImageData(im, 0, 0); x.strokeStyle = 'rgba(120,108,88,.07)'; x.lineWidth = 1;
  for (let i = 0; i < 260; i++) { const px = r() * W, py = r() * H, a = r() * 6.28, l = 6 + r() * 14; x.beginPath(); x.moveTo(px, py); x.lineTo(px + Math.cos(a) * l, py + Math.sin(a) * l); x.stroke(); }
  PAPERCV = c;
}

// ───────── chữ: đo bằng nét mực (actualBoundingBox) ─────────
function inkM(s, font, ls = 0) { g.font = font; g.letterSpacing = ls + 'px'; const m = g.measureText(s); return { abl: m.actualBoundingBoxLeft, abr: m.actualBoundingBoxRight, asc: m.actualBoundingBoxAscent, desc: m.actualBoundingBoxDescent, adv: m.width, w: m.actualBoundingBoxLeft + m.actualBoundingBoxRight }; }
// T: một dòng gồm nhiều đoạn (runs) cùng cỡ. o = {id, runs|s, x, y, size, t0, col, f:'hand'|'mono'|'sans', align:'c'|'l', cl, grp, d, maxW, ls, halo}
function T(o) {
  const runs = o.runs || [{ s: o.s, col: o.col, f: o.f }]; let size = o.size; const ls = o.ls ?? (o.f === 'mono' ? 0.4 : 0);
  const lay = sz => { const ms = runs.map(r => inkM(r.s, FONT[r.f || o.f || 'hand'](sz), (r.f || o.f) === 'mono' ? 0.4 : 0)); let adv = 0; const orig = []; ms.forEach(m => { orig.push(adv); adv += m.adv; });
    const last = ms.length - 1, inkL = -ms[0].abl, inkR = orig[last] + ms[last].abr; return { ms, orig, adv, inkL, inkR, w: inkR - inkL }; };
  let L = lay(size); if (o.maxW && L.w > o.maxW) { size = Math.floor(size * o.maxW / L.w * 10) / 10; L = lay(size); }
  const x0 = o.raw ? o.x : o.align === 'l' ? o.x - L.inkL : o.x - (L.inkL + L.inkR) / 2, left = x0 + L.inkL, right = x0 + L.inkR;
  const asc = Math.max(...L.ms.map(m => m.asc)), desc = Math.max(...L.ms.map(m => m.desc));
  const chars = runs.reduce((a, r) => a + r.s.length, 0), dur = o.d ?? clamp(chars / 16, 0.35, 2.0), t0 = o.t0, k = o.static ? 1 : clamp((NOW - t0) / dur);
  if (COLLECT) { if (!o.noev && t0 > 0 && !o.static) ev(t0, 'pen', { d: dur * 0.9, pan: pan((left + right) / 2), v: clamp(size / 50, .6, 1.3) }); return { left, right, size, x0 }; }
  if (NOW < t0) return { left, right, size, x0 };
  const done = k >= 1; BOX.push({ id: o.id, text: runs.map(r => r.s).join(''), x0: left, x1: right, y0: o.y - asc, y1: o.y + desc, a: 1, done, grp: o.grp || 'txt', cl: o.cl || null, ctr: o.align === 'l' ? null : o.x, size });
  g.save(); g.textAlign = 'left'; g.textBaseline = 'alphabetic'; g.lineJoin = 'round';
  if (!done) { g.beginPath(); g.rect(left - 8, o.y - size * 1.3, (right - left + 16) * ss(k), size * 1.8); g.clip(); }
  runs.forEach((r, i) => { const f = r.f || o.f || 'hand', mono = f === 'mono'; g.font = FONT[f](size); g.letterSpacing = (mono ? 0.4 : 0) + 'px'; const col = r.col || o.col || INK; g.fillStyle = col; g.strokeStyle = col; g.globalAlpha = 0.96;
    if (f === 'hand') { g.lineWidth = size * 0.032; g.strokeText(r.s, x0 + L.orig[i], o.y); } g.fillText(r.s, x0 + L.orig[i], o.y); });
  g.restore(); return { left, right, size, x0 };
}

// ───────── nét marker ─────────
function resample(pts, step = 4) { const out = [pts[0]], cum = [0]; for (let i = 1; i < pts.length; i++) { const [ax, ay] = pts[i - 1], [bx, by] = pts[i], d = Math.hypot(bx - ax, by - ay), n = Math.max(1, Math.ceil(d / step)); for (let j = 1; j <= n; j++) { out.push([lerp(ax, bx, j / n), lerp(ay, by, j / n)]); cum.push(cum[cum.length - 1] + d / n); } } return { p: out, c: cum }; }
// S: o = {id, pts, t0, t1, col, w, dash, cl, k, noev, nobox}
function S(o) {
  const t1 = o.t1 ?? o.t0 + 0.3, k0 = o.k ?? ss((NOW - o.t0) / Math.max(0.05, t1 - o.t0));
  if (COLLECT) { if (!o.noev && o.k === undefined) { ev(o.t0, 'tok', { pan: pan(o.pts[0][0]), v: .9 }); ev(o.t0 + .02, 'pen', { d: Math.max(.08, t1 - o.t0), pan: pan(o.pts[0][0]), v: .7 }); } return; }
  if (k0 <= 0) return;
  const { p, c } = resample(o.pts), Ltot = c[c.length - 1], Lk = Ltot * clamp(k0), w = o.w ?? 7, seed = sh(o.id || 'x'), col = o.col || INK;
  const pt = (i) => { const prev = p[Math.max(0, i - 1)], next = p[Math.min(p.length - 1, i + 1)]; let tx = next[0] - prev[0], ty = next[1] - prev[1]; const l = Math.hypot(tx, ty) || 1; tx /= l; ty /= l;
    const s = c[i], off = (nz(s / 90 + seed * .37) - .5) * 3.0 + (nz(s / 11 + seed * .91 + BV * 17.3) - .5) * 1.8; return [p[i][0] - ty * off, p[i][1] + tx * off]; };
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; const pushB = (x, y) => { x0 = Math.min(x0, x - w / 2); y0 = Math.min(y0, y - w / 2); x1 = Math.max(x1, x + w / 2); y1 = Math.max(y1, y + w / 2); };
  g.save(); g.globalCompositeOperation = 'multiply'; g.strokeStyle = col; g.fillStyle = col; g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round'; g.globalAlpha = 0.93;
  if (o.dash) { const [on, off] = o.dash; let s = 0; while (s < Lk) { const e = Math.min(Lk, s + on); g.beginPath(); let first = true; for (let i = 0; i < p.length; i++) { if (c[i] < s) continue; if (c[i] > e) break; const [x, y] = pt(i); pushB(x, y); first ? g.moveTo(x, y) : g.lineTo(x, y); first = false; } g.stroke(); s += on + off; } }
  else { g.beginPath(); let n = 0; for (let i = 0; i < p.length && c[i] <= Lk + 1e-6; i++) { const [x, y] = pt(i); pushB(x, y); n ? g.lineTo(x, y) : g.moveTo(x, y); n++; } if (n < 2) { const [x, y] = pt(0); g.lineTo(x + 0.01, y); } g.stroke();
    const [sx, sy] = pt(0); g.beginPath(); g.arc(sx, sy, w * 0.62, 0, 6.283); g.globalAlpha = 0.25; g.fill(); }
  g.restore();
  if (!o.nobox && x1 > x0) BOX.push({ id: o.id, text: '', x0, y0, x1, y1, a: 1, done: true, grp: 'ink', cl: o.cl || null, ctr: null, w: true });
}
const LINE = (id, a, b, t0, t1, o = {}) => S({ id, pts: [a, b], t0, t1, ...o });
function RECT(id, x, y, w, h, t0, t1, o = {}) { const d = (t1 - t0) / 4, e = o.over ?? 5, ps = [[[x - e, y], [x + w + e, y]], [[x + w, y - e], [x + w, y + h + e]], [[x + w + e, y + h], [x - e, y + h]], [[x, y + h + e], [x, y - e]]]; ps.forEach((pts, i) => S({ id: id + i, pts, t0: t0 + i * d, t1: t0 + (i + 1) * d, ...o })); }
function ELL(id, cx, cy, rx, ry, t0, t1, o = {}) { const n = 54, pts = []; for (let i = 0; i <= n; i++) { const a = -2.2 + (i / n) * 6.283 * 1.07, r = 1 + 0.035 * (i / n); pts.push([cx + Math.cos(a) * rx * r, cy + Math.sin(a) * ry * r]); } S({ id, pts, t0, t1, ...o }); }
function TICK(id, cx, cy, s, t0, t1, o = {}) { S({ id, pts: [[cx - s * .46, cy + s * .02], [cx - s * .14, cy + s * .38], [cx + s * .5, cy - s * .42]], t0, t1, w: 8, ...o }); }
function CROSS(id, cx, cy, s, t0, t1, o = {}) { const r = s * .4; S({ id: id + 'a', pts: [[cx - r, cy - r], [cx + r, cy + r]], t0, t1: t0 + (t1 - t0) / 2, w: 8, ...o }); S({ id: id + 'b', pts: [[cx + r, cy - r], [cx - r, cy + r]], t0: t0 + (t1 - t0) / 2, t1, w: 8, ...o }); }
function SCRIB(id, cx, cy, w, h, t0, t1, o = {}) { const pts = []; const n = 7; for (let i = 0; i <= n; i++) pts.push([cx + (i % 2 ? w / 2 : -w / 2) * (1 - 0.05 * (i % 3)), cy - h / 2 + (h * i) / n]); S({ id, pts, t0, t1, w: 6, ...o }); }
function ARROW(id, a, b, t0, t1, o = {}) { const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy), ux = dx / l, uy = dy / l, h = 15; const m = (t1 - t0) * .6; S({ id: id + 's', pts: [a, b], t0, t1: t0 + m, ...o });
  S({ id: id + 'h1', pts: [[b[0] - ux * h - uy * h * .6, b[1] - uy * h + ux * h * .6], b], t0: t0 + m, t1: t0 + m + (t1 - t0) * .2, ...o }); S({ id: id + 'h2', pts: [[b[0] - ux * h + uy * h * .6, b[1] - uy * h - ux * h * .6], b], t0: t0 + m + (t1 - t0) * .2, t1, ...o }); }
function BRACKET(id, x0, x1, y, t0, t1, o = {}) { S({ id, pts: [[x0, y - 12], [x0, y], [x1, y], [x1, y - 12]], t0, t1, w: 6, ...o }); }
function HATCH(id, x, y, w, h, t0, t1, o = {}) { const n = Math.round(w / 12); for (let i = 0; i <= n; i++) { const u = i / n, tt = t0 + (t1 - t0) * u; S({ id: id + i, pts: [[x + w * u, y + h], [x + w * u + 14, y]], t0: tt, t1: tt + .04, w: 4, noev: i % 2 === 1, ...o }); } }
function DOT(id, x, y, r, col, t0, o = {}) { if (COLLECT) { if (t0 > 0) ev(t0, 'pop', { pan: pan(x) }); return; } if (NOW < t0) return; const k = back(clamp((NOW - t0) / 0.2)); g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = col; g.globalAlpha = 0.95; g.beginPath(); g.arc(x, y, r * k, 0, 6.283); g.fill(); g.restore();
  BOX.push({ id, text: '', x0: x - r, x1: x + r, y0: y - r, y1: y + r, a: 1, done: true, grp: 'ink', cl: o.cl || null, ctr: null, w: true }); }
function back(t) { t = clamp(t) - 1; return 1 + t * t * (2.7 * t + 1.7); }
const CHIP = () => { const r = T({ id: 'chip', s: 'ví dụ giả định', x: CX, y: 303, size: 36, t0: -1, static: true, cl: 'chip', grp: 'chip' }); RECT('chipr', r.left - 22, 263, r.right - r.left + 44, 62, -1, -1 + 1e-6, { w: 4.5, cl: 'chip', k: 1 }); };

// ───────── tờ 1 · hook (đủ thông tin ở khung 0; nét nhấn theo lời) ─────────
function S1() {
  const o = { t0: -1, static: true }; T({ id: 't1a', s: 'Sliding Window:', x: CX, y: 345, size: 80, ...o, maxW: 640 }); T({ id: 't1b', s: 'tối ưu một bài toán O(n²)', x: CX, y: 446, size: 74, ...o, maxW: 700 });
  T({ id: 'giv', runs: [{ s: 'n = 100.000 · k = 50.000', col: BLUE }], x: CX, y: 540, size: 56, ...o });
  T({ id: 'lA', s: 'tính lại từng đoạn:', x: CX, y: 650, size: 46, ...o }); S({ id: 'barA', pts: [[200, 702], [880, 702]], t0: -1, k: 1, w: 12, cl: 'barA', noev: true });
  T({ id: 'nA', s: ON.hook[0] + ' phép cộng', x: CX, y: 790, size: 62, ...o });
  T({ id: 'lB', s: 'cộng mới, trừ cũ:', x: CX, y: 892, size: 46, ...o }); DOT('dotB', 214, 944, 9, RED, -1, { cl: 'dotB' });
  T({ id: 'nB', s: ON.hook[1] + ' phép cộng/trừ', x: CX, y: 1034, size: 62, col: RED, ...o, cl: 'nB' });
  T({ id: 'nm', s: 'chưa tính phép so sánh max', x: CX, y: 1110, size: 36, ...o });
  T({ id: 'g1', s: 'Mảng và số phần tử là ví dụ giả định', x: CX, y: 1178, size: 36, ...o }); T({ id: 'g2', s: 'số phép tính theo công thức, đã kiểm bằng code', x: CX, y: 1232, size: 36, ...o, maxW: 700 });
  T({ id: 'src', s: 'chạy thử ' + ON.py, x: CX, y: 1284, size: 34, ...o });
  // nét nhấn theo lời: gạch đen dưới số lớn ("2,5 tỉ"), vòng đỏ quanh chấm + gạch đỏ dưới 149.999 ("chưa tới 150")
  const rA = T({ id: 'nAm', s: ON.hook[0] + ' phép cộng', x: CX, y: 790, size: 62, t0: 99, static: true, noev: true }); // chỉ để đo
  S({ id: 'uA', pts: [[rA.left, 832], [rA.right, 832]], t0: K.b1_25 - .1, t1: K.b1_25 + .5, w: 7, cl: 'nAu' });
  const rB = T({ id: 'nBm', s: ON.hook[1] + ' phép cộng/trừ', x: CX, y: 1034, size: 62, t0: 99, static: true, noev: true });
  ELL('ringB', 214, 944, 17, 17, K.b1_chua, K.b1_chua + .45, { col: RED, w: 7, cl: 'dotB' }); S({ id: 'uB', pts: [[rB.left, 1062], [rB.right, 1062]], t0: K.b1_150 + .1, t1: K.b1_150 + .7, col: RED, w: 7, cl: 'nB' });
}

// ───────── tờ 2 · ví dụ nhỏ, 4 cửa sổ ─────────
const CELL = { x: 232, w: 86, g: 20, h: 86 }; const cellX = i => CELL.x + i * (CELL.w + CELL.g);
function cellsRow(id, y, t0, o = {}) { ON.tiny.forEach((v, i) => { const tt = t0 + i * 0.13; RECT(id + i, cellX(i), y, CELL.w, CELL.h, tt, tt + .26, { w: 6, cl: 'cells', ...o }); T({ id: id + 'n' + i, s: String(v), x: cellX(i) + CELL.w / 2, y: y + 62, size: 54, t0: tt + .2, col: BLUE, cl: 'cells', d: .2 }); }); }
function S2() {
  CHIP(); T({ id: 'arr', s: '[2, 1, 5, 1, 3, 2]', x: CX, y: 395, size: 54, t0: K.b2_6 - .5, col: BLUE, d: .9 }); T({ id: 'k3', s: 'k = 3', x: CX, y: 455, size: 50, t0: K.b2_3 - .4, col: BLUE });
  cellsRow('c', 500, K.b2_6 + .1);
  const win = [K.b2_4 - .05, K.b2_4 + .35, K.b2_4 + .75, K.b2_4 + 1.1]; const fp = j => cellX(j), FW = 3 * CELL.w + 2 * CELL.g, FH = CELL.h + 24;
  const fj = NOW < win[1] ? 0 : NOW < win[2] ? 1 : NOW < win[3] ? 2 : 3, prevj = Math.max(0, fj - 1), mv = fj === 0 ? 1 : ss((NOW - win[fj]) / 0.16), fx = lerp(fp(prevj), fp(fj), mv);
  if (COLLECT) { win.slice(1).forEach(t => ev(t, 'tok', { v: .8 })); RECT('f0', fp(0), 488, FW, FH, K.b2_3, K.b2_3 + .4, { w: 8, cl: 'cells', over: 0 }); }
  else if (NOW >= K.b2_3) { const kk = fj === 0 ? seg(NOW, K.b2_3, K.b2_3 + .4) : 1; const x = fx, y = 488, w = FW, h = FH; if (kk < 1) RECT('f0', x, y, w, h, K.b2_3, K.b2_3 + .4, { w: 8, cl: 'cells', over: 0 }); else RECT('fw', x, y, w, h, -1, -1 + 1e-6, { w: 8, k: 1, cl: 'cells', over: 0 }); }
  for (let j = 0; j < 4; j++) { const yb = 650 + j * 130, x0 = cellX(j) + 4, x1 = cellX(j + 2) + CELL.w - 4, cx = (x0 + x1) / 2, t = win[j];
    BRACKET('br' + j, x0, x1, yb, t + .05, t + .3, { cl: 'br' + j }); const r = T({ id: 'sum' + j, s: ON.sumtxt[j], x: cx, y: yb + 64, size: 46, t0: t + .25, d: .5, cl: 'row' + j });
    S({ id: 'u' + j, pts: [[r.left, yb + 90], [r.right, yb + 90]], t0: K.b2_cong - .15 + j * .2, t1: K.b2_cong + .02 + j * .2, w: 5, cl: 'row' + j }); }
  const r9 = [cellX(2) + 4, cellX(4) + CELL.w - 4]; const cx9 = (r9[0] + r9[1]) / 2;
  const sm = T({ id: 'sum2m', s: ON.sumtxt[2], x: cx9, y: 650 + 2 * 130 + 64, size: 46, t0: 99, static: true, noev: true });
  ELL('ring9', sm.right - 13, 650 + 2 * 130 + 64 - 15, 21, 25, K.b2_9 - .05, K.b2_9 + .35, { col: RED, w: 7, cl: 'row2' });
  T({ id: 'max9', s: 'max = 9', x: CX, y: 1210, size: 66, t0: K.b2_9 + .3, col: RED });
}

// ───────── tờ 3 · cộng mới, trừ cũ ─────────
function S3() {
  CHIP(); cellsRow('c', 440, K.beat3 + .1, {}); const fw = 3 * CELL.w + 2 * CELL.g, fy = 428, fh = CELL.h + 24, mvk = ss((NOW - K.b3_truot) / 0.3), fx = lerp(cellX(0), cellX(1), mvk);
  if (COLLECT) { ev(K.b3_truot, 'tok'); RECT('f0', cellX(0), fy, fw, fh, K.beat3 + .6, K.beat3 + 1.0, { w: 8, cl: 'cells', over: 0 }); } else if (NOW >= K.beat3 + .6) { if (NOW < K.b3_truot - .0 && seg(NOW, K.beat3 + .6, K.beat3 + 1.0) < 1) RECT('f0', fx, fy, fw, fh, K.beat3 + .6, K.beat3 + 1.0, { w: 8, cl: 'cells', over: 0 }); else RECT('fw', fx, fy, fw, fh, -1, -1 + 1e-6, { w: 8, k: 1, cl: 'cells', over: 0 }); }
  BRACKET('top', cellX(1) + 4, cellX(2) + CELL.w - 4, 412, K.b3_chung, K.b3_chung + .3, { cl: 'cells' });
  ARROW('in', [cellX(3) + CELL.w / 2, 360], [cellX(3) + CELL.w / 2, 410], K.b3_them, K.b3_them + .4, { cl: 'cells' });
  SCRIB('out', cellX(0) + CELL.w / 2, 483, 56, 72, K.b3_mat, K.b3_mat + .45, { cl: 'cells' });
  const bx0 = cellX(0) + 4, bx1 = cellX(2) + CELL.w - 4; BRACKET('br0', bx0, bx1, 596, K.beat3 + 1.0, K.beat3 + 1.3, { cl: 'br0' }); T({ id: 'sum0', s: ON.sumtxt[0], x: (bx0 + bx1) / 2, y: 662, size: 46, t0: K.beat3 + 1.2, d: .5, cl: 'row0' });
  T({ id: 'plus', runs: [{ s: '+ ' }, { s: '1', col: BLUE }, { s: ' (mới)' }], x: CX, y: 790, size: 50, t0: K.b3_them + .1 });
  T({ id: 'minus', runs: [{ s: '- ' }, { s: '2', col: BLUE }, { s: ' (rời đi)' }], x: CX, y: 868, size: 50, t0: K.b3_mat + .1 });
  T({ id: 'cap', s: 's += số mới - số cũ', f: 'mono', x: CX, y: 1060, size: 40, t0: K.b3_cong + .2, d: .8 });
  const e = ON.eq; T({ id: 'eq', runs: [{ s: e.slice(0, e.length - 1) }, { s: e.slice(-1), col: RED }], x: CX, y: 970, size: 72, t0: K.b3_vay + .1, d: .9 });
}

// ───────── tờ 4 · code ─────────
function S4() {
  CHIP(); const code = ON.code, pitch = 60, cx0 = 190, cw = 700, cy0 = 400, ch = code.length * pitch + 40;
  if (!COLLECT) { g.save(); g.fillStyle = '#FFFEFB'; g.globalAlpha = clamp((NOW - K.beat4) / .3); g.fillRect(cx0, cy0, cw, ch); g.strokeStyle = INK; g.lineWidth = 2; g.strokeRect(cx0, cy0, cw, ch); g.restore(); BOX.push({ id: 'codecard', text: '', x0: cx0, x1: cx0 + cw, y0: cy0, y1: cy0 + ch, a: 1, done: true, grp: 'card', cl: 'code', ctr: CX, w: true }); }
  code.forEach((ln, i) => { if (!ln.trim()) return; T({ id: 'code' + i, s: ln.replace(/ /g, ' '), f: 'mono', x: cx0 + 38, y: cy0 + 60 + i * pitch, size: 34, align: 'l', raw: true, t0: K.beat4 + .2 + i * .18, d: .35, cl: 'code' }); });
  const m = T({ id: 'hl', s: code[4].replace(/ /g, ' '), f: 'mono', x: cx0 + 38, y: cy0 + 60 + 4 * pitch, size: 34, align: 'l', raw: true, t0: 99, static: true, noev: true });
  const xl = m.left - 12, xr = m.right + 12, yy = cy0 + 60 + 4 * pitch; RECT('hlr', xl, yy - 38, xr - xl, 54, K.b4_dong - .1, K.b4_dong + .5, { col: RED, w: 7, cl: 'code', over: 6 });
  T({ id: 'sa', s: 'Python docs, collections, deque Recipes:', x: CX, y: 940, size: 36, t0: K.b4_tai - .3, maxW: 700, d: 1.1 }); T({ id: 'sb', s: 'moving_average', f: 'mono', x: CX, y: 996, size: 36, t0: K.b4_ten - .2, d: .6 }); T({ id: 'sc', s: '(cộng phần tử mới, trừ phần tử rời đi)', x: CX, y: 1052, size: 36, t0: K.b4_ten + .2, maxW: 700, d: .9 });
}

// ───────── tờ 5 · bảng số phép ─────────
function S5() {
  CHIP(); const hdr = ['n', 'k', 'tính lại', 'cửa sổ trượt'], rows = ON.table, SZ = 38, gap = 42;
  const cw = hdr.map((h, c) => Math.max(inkM(h, FONT.hand(SZ)).w, ...rows.map(r => inkM(r[c], FONT.hand(SZ)).w))), tot = cw.reduce((a, b) => a + b, 0) + gap * 3; let x = CX - tot / 2; const cx = cw.map(w => { const c = x + w / 2; x += w + gap; return c; });
  hdr.forEach((h, c) => T({ id: 'h' + c, s: h, x: cx[c], y: 416, size: SZ, t0: K.beat5 + .15, cl: 'hdr', d: .4 })); LINE('hr', [CX - tot / 2, 446], [CX + tot / 2, 446], K.beat5 + .2, K.beat5 + .6, { w: 5, cl: 'hr' });
  const yb = [532, 672, 812], tr = [K.b5_nk, K.b5_n2 - .3, K.b5_nua - 1.0];
  rows.forEach((r, i) => r.forEach((s, c) => T({ id: `r${i}c${c}`, s, x: cx[c], y: yb[i], size: SZ, t0: tr[i] + c * .08, d: .4, col: c < 2 ? BLUE : undefined, cl: 'r' + i + 'c' + c })));
  T({ id: 'nt0', s: 'k nhỏ: ~n·k, không phải n²', x: CX, y: yb[0] + 56, size: 34, t0: K.b5_n2 + .2, maxW: 700 });
  [1, 2].forEach(i => { const t = K.b5_nua + i * .35; const rk = T({ id: 'kk' + i, s: rows[i][1], x: cx[1], y: yb[i], size: SZ, t0: 99, static: true, noev: true }); ELL('kr' + i, cx[1], yb[i] - 15, (rk.right - rk.left) / 2 + 14, 32, t - .3, t + .1, { col: RED, w: 7, cl: 'r' + i + 'c1' }); T({ id: 'nt' + i, s: 'k cỡ nửa n', x: CX, y: yb[i] + 66, size: 34, t0: t, col: RED }); });
  T({ id: 'f1', s: 'tính lại ~ n·k · trượt ~ n', x: CX, y: 960, size: 44, t0: K.b5_sau - .35, d: .9 }); T({ id: 'f2', s: '(sau cửa sổ đầu: 2 phép/bước)', x: CX, y: 1012, size: 40, t0: K.b5_hai - .1, d: .8 });
  T({ id: 'l1', s: 'số phép cộng/trừ: các hàng n ≤ 10.000 do code đếm;', x: CX, y: 1096, size: 34, t0: K.b5_hai + .3, maxW: 700, d: .8 }); T({ id: 'l2', s: 'hàng n = 100.000 tính theo công thức, đã kiểm bằng code', x: CX, y: 1148, size: 34, t0: K.b5_kphu - .05, maxW: 700, d: .8 }); T({ id: 'l3', s: '· không phải thời gian chạy', x: CX, y: 1200, size: 34, t0: K.b5_tong - .4, maxW: 700, d: .7 });
}

// ───────── tờ 6 · mảng nhỏ: 8 = 8 ─────────
function S6() {
  CHIP(); T({ id: 'h6', runs: [{ s: '6', col: BLUE }, { s: ' số, ' }, { s: 'k = 3', col: BLUE }], x: CX, y: 480, size: 62, t0: K.b6_6 - .5 });
  LINE('ra', [195, 684], [415, 684], K.b6_ca - .3, K.b6_ca + .1, { w: 5, cl: 'rule' }); LINE('rb', [665, 684], [885, 684], K.b6_ca + .3, K.b6_ca + .7, { w: 5, cl: 'rule' });
  T({ id: 'a1', s: 'tính lại', x: 305, y: 650, size: 48, t0: K.b6_ca - .3 }); T({ id: 'a2', s: ON.tiny_ops[0] + ' phép', x: 305, y: 780, size: 84, t0: K.b6_ca + .5, d: .6 });
  T({ id: 'b1', s: 'cửa sổ trượt', x: 775, y: 650, size: 48, t0: K.b6_ca + .3 }); T({ id: 'b2', s: ON.tiny_ops[1] + ' phép', x: 775, y: 780, size: 84, t0: K.b6_ca + .9, d: .6 });
  T({ id: 'eqs', s: '=', x: CX, y: 780, size: 120, t0: K.b6_ca + 1.4, col: RED, d: .3 });
  T({ id: 'n1', s: 'độ phức tạp nói về n, k lớn,', x: CX, y: 940, size: 44, t0: K.b6_loi - .3, d: 1.0 }); T({ id: 'n2', s: 'không phải mảng nhỏ', x: CX, y: 996, size: 44, t0: K.b6_loi + .7, d: .9 });
}

// ───────── tờ 7a · điều kiện ─────────
function S7a() {
  CHIP(); T({ id: 'hd', s: 'Cách cộng mới, trừ cũ dùng được khi:', x: CX, y: 440, size: 44, t0: K.beat7 + .1, maxW: 700, d: 1.3 });
  const L = ['đoạn liên tiếp, độ dài k cố định', 'thêm rồi bỏ được: tổng, trung bình', 'số âm vẫn ổn'], tt = [K.b7_doan - .6, K.b7_gia - .2, K.b7_am - .05], sz = 42;
  const ic = 56, gp = 22, ws = L.map(s => inkM(s, FONT.hand(sz)).w);
  L.forEach((s, i) => { const y = 560 + i * 100, x0 = CX - (ic + gp + ws[i]) / 2; T({ id: 'ck' + i, s, x: x0 + ic + gp, y, size: sz, align: 'l', t0: tt[i], cl: 'ck' + i, d: i === 2 ? .6 : .9 }); TICK('tk' + i, x0 + ic / 2, y - 14, 50, tt[i] - .05, tt[i] + .3, { cl: 'ck' + i }); });
  T({ id: 'inf', s: 'suy luận, không phải định nghĩa chính thức', x: CX, y: 900, size: 36, t0: K.b7_gia + .9, maxW: 700, d: 1.0 });
  T({ id: 'fl1', s: 'với số thực (float), cộng trừ lặp', x: CX, y: 1010, size: 34, t0: K.b7_nhu + .1, d: .8 }); T({ id: 'fl2', s: 'có thể lệch so với tính lại', x: CX, y: 1062, size: 34, t0: K.b7_nhu + .6, d: .7 });
}

// ───────── tờ 7b · max: cặp phản chứng ─────────
function S7b() {
  CHIP(); const L = ['max của cửa sổ: không trừ được,', 'cần cách khác'], sz = 48, ic = 56, gp = 22, w0 = inkM(L[0], FONT.hand(sz)).w, x0 = CX - (ic + gp + w0) / 2;
  T({ id: 'mx0', s: L[0], x: x0 + ic + gp, y: 420, size: sz, align: 'l', t0: K.b7_mach - .05, cl: 'mx0', d: .9 }); T({ id: 'mx1', s: L[1], x: CX, y: 486, size: sz, t0: K.b7_mach + .9, cl: 'mx1', d: .6 }); CROSS('xx', x0 + ic / 2, 404, 50, K.b7_mach - .05, K.b7_mach + .3, { cl: 'mx0' });
  T({ id: 'k3b', s: 'k = 3', x: CX, y: 580, size: 46, t0: K.b7_khi - .3, col: BLUE });
  const grp = [{ a: ON.A, txt: ON.A_txt, cx: 361, nm: ON.newmax[0], tk: K.b7_mach + 1.0 }, { a: ON.B, txt: ON.B_txt, cx: 719, nm: ON.newmax[1], tk: K.b7_mach + 1.0 }], cwid = 70, cg = 6;
  grp.forEach((G, gi) => { const gx = G.cx - (4 * cwid + 3 * cg) / 2, cxo = i => gx + i * (cwid + cg), y = 690; T({ id: 'at' + gi, s: G.txt, x: G.cx, y: 650, size: 42, t0: G.tk, col: BLUE, d: .7 });
    G.a.forEach((v, i) => { RECT(`gc${gi}_${i}`, cxo(i), y, cwid, 70, G.tk + .2 + i * .08, G.tk + .42 + i * .08, { w: 5, cl: 'g' + gi }); T({ id: `gn${gi}_${i}`, s: String(v), x: cxo(i) + cwid / 2, y: y + 50, size: 44, t0: G.tk + .35 + i * .08, col: BLUE, d: .2, cl: 'g' + gi }); });
    BRACKET(`b1_${gi}`, cxo(0) + 4, cxo(2) + cwid - 4, 800, K.b7_khi + .7, K.b7_khi + 1.0, { cl: 'bb' + gi }); BRACKET(`b2_${gi}`, cxo(1) + 4, cxo(3) + cwid - 4, 846, K.b7_khi + 1.1, K.b7_khi + 1.5, { cl: 'bb' + gi, dash: [14, 9] });
    SCRIB(`sc${gi}`, cxo(0) + cwid / 2, y + 35, 44, 54, K.b7_khi + .15, K.b7_khi + .5, { cl: 'g' + gi });
    T({ id: 'nm' + gi, s: 'max mới là ' + G.nm, x: G.cx, y: 945, size: 44, t0: K.b7_chi + 1.0, col: RED, d: .6, cl: 'nm' + gi }); });
  T({ id: 'sm1', s: 'cùng max cũ 5, cùng số rời đi 5,', x: CX, y: 1050, size: 40, t0: K.b7_khi + 1.4, maxW: 700, d: 1.0 }); T({ id: 'sm2', s: 'cùng số mới 1', x: CX, y: 1110, size: 40, t0: K.b7_chi - .1, d: .6 });
}

// ───────── tờ 8 · chốt ─────────
function S8() {
  CHIP(); const sz = 62; T({ id: 'z1', s: 'Đừng tính lại phần chung', x: CX, y: 440, size: sz, t0: K.b8_dung - .1, maxW: 600, d: 1.4 });
  const z2 = T({ id: 'z2', s: 'chỉ cập nhật phần thay đổi', x: CX, y: 570, size: sz, t0: K.b8_chi - .15, maxW: 600, d: .9, cl: 'z2' });
  T({ id: 'zl1', s: 'cách này chỉ đúng khi cửa sổ liên tiếp', x: CX, y: 760, size: 38, t0: K.b8_chi + .6, maxW: 700, d: 1.0 }); T({ id: 'zl2', s: 'và giá trị cập nhật được bằng thêm rồi bỏ', x: CX, y: 824, size: 38, t0: K.b8_khi + .05, maxW: 700, d: 1.1 });
  const n = 8, cw = 64, cg = 6, gx = CX - (n * cw + (n - 1) * cg) / 2, cxo = i => gx + i * (cw + cg), y = 960;
  for (let i = 0; i < n; i++) RECT('s8c' + i, cxo(i), y, cw, 64, K.beat8 + .5 + i * .06, K.beat8 + .7 + i * .06, { w: 5, cl: 'strip' });
  BRACKET('s8a', cxo(0) + 4, cxo(4) + cw - 4, 930, K.b8_dung + .6, K.b8_dung + .9, { cl: 'sa' }); BRACKET('s8b', cxo(2) + 4, cxo(6) + cw - 4, 1060, K.b8_dung + 1.0, K.b8_dung + 1.3, { cl: 'sb' });
  HATCH('hat', cxo(2) + 2, y + 6, 3 * cw + 2 * cg - 4, 52, K.b8_dung + 1.4, K.b8_dung + 2.0, { cl: 'strip' });
  ELL('last', CX, 570 - 20, (z2.right - z2.left) / 2 + 34, 52, K.b8_chi + .75, K.b8_chi + 1.2, { col: RED, w: 8, cl: 'z2' });
}

// ───────── tờ 9 · outro (tờ trắng) ─────────
function S9() {
  T({ id: 'o1', s: 'Follow kênh và ấn thích', x: CX, y: 760, size: 72, t0: K.beat9 + .15, d: 1.0 }); T({ id: 'o2', s: 'để không bỏ lỡ video mới!', x: CX, y: 852, size: 72, t0: K.beat9 + 1.15, d: 1.3, maxW: 700 });
  T({ id: 'tts', s: 'Giọng đọc tạo bằng TTS (AI)', x: CX, y: 970, size: 38, t0: K.beat9 + 2.3, d: .8 });
}

// ───────── phụ đề: mảnh giấy rách ─────────
function SUB(t) {
  const c = TL.cues.find(c => c.burn && t >= c.t0 && t < c.t1 + 0.04); if (!c) return;
  const lines = c.text.split('\n').map(s => s.replace(/ /g, ' ')), size = 40, f = FONT.sans(size), ms = lines.map(s => inkM(s, f)), w = Math.max(...ms.map(m => m.w)) + 72, h = lines.length === 2 ? 118 : 72, y1 = 1436, y0 = y1 - h;
  const x0 = CX - w / 2, x1 = CX + w / 2, hs = (i, s) => (hash(i * 3.1 + s) - .5) * 9;
  g.save(); g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y0); let yy = y0; for (let i = 0; yy < y1 - 6; i++) { yy = Math.min(y1, yy + 12); g.lineTo(x1 + hs(i, 1), yy); } g.lineTo(x0, y1); yy = y1; for (let i = 0; yy > y0 + 6; i++) { yy = Math.max(y0, yy - 12); g.lineTo(x0 - hs(i, 2), yy); } g.closePath();
  g.fillStyle = '#FFFEFA'; g.globalAlpha = .96; g.fill(); g.globalAlpha = 1; g.lineWidth = 1; g.strokeStyle = 'rgba(27,28,32,.45)'; g.stroke(); g.restore();
  const prev = TL.cues.find(p => p.burn && Math.abs(p.t1 - c.t0) < 0.12);
  lines.forEach((s, i) => { const y = lines.length === 2 ? y0 + 48 + i * 50 : y0 + 49; const m = inkM(s, f); g.save(); g.font = f; g.letterSpacing = '0px'; g.fillStyle = INK; g.textAlign = 'left'; g.textBaseline = 'alphabetic'; g.fillText(s, CX - (m.abr - m.abl) / 2, y); g.restore();
    BOX.push({ id: 'sub' + i, text: s, x0: CX - m.w / 2, x1: CX + m.w / 2, y0: y - m.asc, y1: y + m.desc, a: 1, done: true, grp: 'sub', cl: null, ctr: CX }); });
}

// ───────── dàn tờ + peel ─────────
const PW = 0.3; let PC = [], SH = [];
function canvasOf(i) { if (!canvasOf.c) canvasOf.c = [0, 1].map(() => { const c = document.createElement('canvas'); c.width = W; c.height = H; return c; }); return canvasOf.c[i]; }
function drawSheet(ctx, fn) { const save = g; g = ctx; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.letterSpacing = '0px'; g.drawImage(PAPERCV, 0, 0); fn(); g = save; }
function frame(t) {
  NOW = t; BOX = []; MOV = false; BV = Math.floor(t * 12) % 3; g = cv.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.letterSpacing = '0px';
  let i = 0; for (let j = 0; j < PC.length; j++) if (t >= PC[j] - PW) i = j; // đang trong peel nếu t < PC[i] + PW và i ≥ 1
  const inPeel = i >= 1 && t < PC[i] + PW && t >= PC[i] - PW;
  if (!inPeel) { drawSheet(g, SH[i]); } else {
    MOV = true; const p = eio((t - (PC[i] - PW)) / (2 * PW)), A = canvasOf(0).getContext('2d'), B = canvasOf(1).getContext('2d'); drawSheet(A, SH[i - 1]); drawSheet(B, SH[i]);
    g.drawImage(canvasOf(1), 0, 0); const c = lerp(2.2, -0.3, p), fw = 0.09 * Math.sin(Math.PI * clamp(p)) + 0.012, nrm = [H, W], nl = Math.hypot(...nrm), u = [nrm[0] / nl, nrm[1] / nl], sc = Math.hypot(1 / W, 1 / H);
    const P = s => [W * s, 0], poly = s => { const [x, y] = P(s); g.beginPath(); g.moveTo(x - 3 * W, y + 3 * H); g.lineTo(x + 3 * W, y - 3 * H); g.lineTo(x + 3 * W - nrm[0] * 6, y - 3 * H - nrm[1] * 6); g.lineTo(x - 3 * W - nrm[0] * 6, y + 3 * H - nrm[1] * 6); g.closePath(); };
    const gradAt = (s, d0, d1) => { const [x, y] = P(s), mx = x - 3 * W + 3 * W, cy = y; const cxp = W * s / 2, cyp = H * s / 2; return g.createLinearGradient(cxp + u[0] * d0, cyp + u[1] * d0, cxp + u[0] * d1, cyp + u[1] * d1); };
    // bóng đổ lên tờ mới (≤ 0.16)
    g.save(); const sg = gradAt(c, 0, 60); sg.addColorStop(0, 'rgba(70,63,51,.16)'); sg.addColorStop(1, 'rgba(70,63,51,0)'); g.fillStyle = sg; g.fillRect(0, 0, W, H); g.restore();
    g.save(); poly(c - fw); g.clip(); g.drawImage(canvasOf(0), 0, 0); g.restore();
    // mặt sau của tờ cũ gập lên (dải hẹp)
    g.save(); poly(c); g.clip(); g.beginPath(); const [fx, fy] = P(c - fw); g.restore();
    g.save(); const [ax, ay] = P(c); const bandW = fw / sc; g.beginPath(); const [x0, y0] = P(c - fw), [x1, y1] = P(c); g.moveTo(x0 - 3 * W, y0 + 3 * H); g.lineTo(x0 + 3 * W, y0 - 3 * H); g.lineTo(x1 + 3 * W, y1 - 3 * H); g.lineTo(x1 - 3 * W, y1 + 3 * H); g.closePath(); g.clip();
    const bg = gradAt(c - fw, 0, bandW); bg.addColorStop(0, '#E3DFD3'); bg.addColorStop(.5, BACK); bg.addColorStop(1, '#F6F3EA'); g.fillStyle = bg; g.fillRect(0, 0, W, H); g.restore();
  }
  SUB(t);
}
async function boot() {
  TL = await (await fetch('timeline.json')).json(); K = TL.K; ON = await (await fetch('onscreen.json')).json();
  await Promise.all([document.fonts.load('40px PH', 'Ag đồng ắằẳẵặấầẩẫậềểễệơờởỡợưừửữự ²·≤'), document.fonts.load('400 40px BVP', 'Ag đồng ắằẳẵặấầẩẫậềểễệơờởỡợưừửữự'), document.fonts.load('500 30px JBM', 'def sliding(a, k): ắằ')]);
  bakePaper();
  const b = i => K['beat' + i];
  PC = [-1, b(2) - .12, b(3) - .12, b(4) - .12, b(5) - .12, b(6) - .12, b(7) - .12, K.peel7b, b(8) - .23, b(9) - .1];
  SH = [S1, S2, S3, S4, S5, S6, S7a, S7b, S8, S9]; window.PC = PC;
  buildEvents(); window.DUR = TL.dur; window.SUBS = TL.cues; window.EV = EVL;
  window.TEXTS = t => { frame(t); return BOX.map(x => ({ ...x })); }; window.MOVING = t => { frame(t); return MOV; };
  window.render = t => frame(t); window.render(0); window.READY = true;
}
function buildEvents() {
  EVL.length = 0; COLLECT = true; NOW = 1e9; BOX = []; BV = 0;
  SH.forEach((fn, i) => { drawSheetCollect(fn, PC[i]); }); COLLECT = false; NOW = 0;
  for (let i = 1; i < PC.length; i++) ev0(PC[i] - PW, 'peel', { d: 0.6 });
  const rd = [[K.b1_chua + .45, 'red'], [K.b2_9 + .35, 'red'], [K.b3_vay + 1.0, 'red'], [K.b4_dong + .5, 'red'], [K.b5_nua + .7, 'red'], [K.b6_ca + 1.7, 'red'], [K.b7_chi + 1.9, 'red'], [K.b8_chi + 1.2, 'last']]; rd.forEach(([t, ty]) => ev0(t, ty, {}));
  EVL.sort((a, b) => a.t - b.t);
}
function ev0(t, type, o = {}) { EVL.push({ t: +t.toFixed(3), type, d: o.d ?? 0.1, pan: o.pan ?? 0, p: o.p ?? 0, v: o.v ?? 1 }); }
function drawSheetCollect(fn, pc) { const n0 = EVL.length; fn(); /* chỉ giữ sự kiện sau khi tờ bắt đầu */ for (let i = EVL.length - 1; i >= n0; i--) if (EVL[i].t < pc + PW - .01 && pc > 0) EVL.splice(i, 1); }
boot();
