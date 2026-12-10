// film.js — IT-14 "Context Switching có tốn chi phí?" (Lemo-Opuscar · hologram-hud · 1080×1920 · 30 fps)
// Khung dây ánh sáng CPU trên bệ chiếu; hộp khoá mục tiêu, mở từng lớp (thanh ghi → cache → TLB), nhãn kết luận lăn từ ký tự rác thành chữ.
// render(t) thuần theo t; mốc từ timeline.json (Whisper). Engine wireframe viết riêng (thư viện không kèm engine của style).
// Chữ đo bằng nét mực (actualBoundingBox); mọi khối chữ khai ctr=540 được check_center đo lại.
const W = 1080, H = 1920, CX = 540;
const cv = document.getElementById('c'), g = cv.getContext('2d');
let K = null, TL = null, NOW = 0, BOX = [], MOVING_ = false;
const EVL = [];
const ev = (t, type, o = {}) => EVL.push({ t: +t.toFixed(3), type, d: o.d ?? 0.1, pan: o.pan ?? 0, p: o.p ?? 0, v: o.v ?? 1 });
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, t) => a + (b - a) * t, seg = (t, a, b) => clamp((t - a) / (b - a));
const ss = t => { t = clamp(t); return t * t * (3 - 2 * t); }, eo = t => 1 - Math.pow(1 - clamp(t), 3), eio = t => { t = clamp(t); return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
const hash = n => { n = (n ^ 61) ^ (n >>> 16); n = (n + (n << 3)) | 0; n ^= n >>> 4; n = Math.imul(n, 0x27d4eb2d); n ^= n >>> 15; return (n >>> 0) / 4294967296; };
// ───────── màu: một hue lạnh (bạc hà) + một màu nhấn (cam, chỉ cho giá trị vừa khoá) ─────────
const MINT = [85, 240, 200], ACC = [255, 159, 46], HOT = [226, 255, 248];
const rgba = (c, a) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${clamp(a).toFixed(3)})`;
const mixc = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
// ───────── chữ ─────────
function inkM(s, font, ls = 0) { g.font = font; g.letterSpacing = ls + 'px'; const m = g.measureText(s); return { abl: m.actualBoundingBoxLeft, asc: m.actualBoundingBoxAscent, desc: m.actualBoundingBoxDescent, w: m.actualBoundingBoxLeft + m.actualBoundingBoxRight, adv: m.width }; }
const fontOf = (o, size) => o.mono ? `500 ${size}px JBM` : `${o.w || 500} ${size}px CP`;
const lsOf = o => o.ls ?? (o.mono ? 0.4 : 0.3);
function TX(o) {   // x = tâm nét mực (align c) hoặc mép trái nét mực (align l)
  if (NOW < o.t0) return null;
  const font = fontOf(o, o.size), ls = lsOf(o), m = inkM(o.s, font, ls), left = o.align === 'l' ? o.x : o.x - m.w / 2, ox = left + m.abl;
  const d = o.d ?? 0.3, k = o.mode === 'none' ? 1 : clamp((NOW - o.t0) / d), al = (o.a ?? 1) * (o.mode === 'none' ? 1 : ss(k));
  BOX.push({ id: o.id || o.s.slice(0, 12), text: o.s, x0: left, x1: left + m.w, y0: o.y - m.asc, y1: o.y + m.desc, a: al, done: k >= 1, grp: o.grp || 'txt', ctr: o.align === 'l' ? null : o.x, u: !!o.u, size: o.size });
  g.save(); g.font = font; g.letterSpacing = ls + 'px'; g.textAlign = 'left'; g.textBaseline = 'alphabetic'; g.fillStyle = rgba(o.col || HOT, al);
  g.fillText(o.s, ox, o.y + (1 - ss(k)) * 8); g.restore();
  return { left, w: m.w };
}
// chữ lăn: ký tự rác khoá từ phải sang trái; khung ccuối đổi màu nhấn + chớp trắng một khung
const GL = 'ABCDEFGHJKLMNPQRSTUVWXYZ0123456789#%&@*+=<>/';
function ROLL(id, s, cx, y, size, t0, dur, o = {}) {
  if (NOW < t0) return;
  const font = fontOf(o, size), ls = lsOf(o), n = s.length, full = inkM(s, font, ls), left = cx - full.w / 2;
  const fr = Math.floor(NOW * 30), tl = t0 + dur, k = clamp((NOW - t0) / dur), nlock = Math.floor(k * (n + 1)) , done = NOW >= tl;
  const flash = NOW >= tl && NOW < tl + 0.1, col = done ? (o.acc ? ACC : MINT) : MINT;
  let x = left; const adv = []; g.font = font; g.letterSpacing = ls + 'px';
  for (let i = 0; i < n; i++) { const a = g.measureText(s.slice(0, i + 1)).width, a0 = i ? g.measureText(s.slice(0, i)).width : 0; adv.push([a0, a - a0]); }
  g.save(); g.textBaseline = 'alphabetic'; g.textAlign = 'left';
  for (let i = 0; i < n; i++) {
    const ch = s[i], locked = i >= n - nlock || ch === ' ', cxl = left + full.abl + adv[i][0] + adv[i][1] / 2;
    let sh = ch; if (!locked) sh = GL[Math.floor(hash(fr * 131 + i * 17 + (o.seed || 0)) * GL.length)];
    g.font = font; g.letterSpacing = '0px'; const mw = g.measureText(sh).width;
    g.fillStyle = flash ? rgba(HOT, 1) : rgba(locked ? (done ? col : mixc(MINT, HOT, .4)) : MINT, locked ? 1 : .55);
    if (ch !== ' ') g.fillText(sh, cxl - mw / 2, y);
  }
  g.restore();
  BOX.push({ id, text: s, x0: left, x1: left + full.w, y0: y - full.asc, y1: y + full.desc, a: done ? 1 : .4, done, grp: o.grp || 'txt', ctr: cx, u: false, size });
  for (let q = 0; q < 1; q++) if (NOW > t0 && NOW <= tl) { }
}
// ───────── bảng tối, ngoặc góc ─────────
const shapeBox = (id, x0, y0, x1, y1, o = {}) => BOX.push({ id, text: id, x0, y0, x1, y1, a: 1, done: true, grp: o.grp || 'shape', ctr: o.ctr ?? null, u: !!o.u });
function PLATE(id, x, y, w, h, t0, o = {}) {
  if (NOW < t0) return 0; const k = ss((NOW - t0) / 0.3), hh = h * k, yy = y + (h - hh) / 2;
  g.save(); g.fillStyle = 'rgba(2,12,11,.86)'; g.fillRect(x, yy, w, hh); g.strokeStyle = rgba(o.col || MINT, .55 * (o.a ?? 1)); g.lineWidth = 1; g.strokeRect(x + .5, yy + .5, w - 1, hh - 1);
  g.strokeStyle = rgba(o.col || MINT, .95 * (o.a ?? 1)); g.lineWidth = 2; const c = 12;
  [[x, yy, 1, 1], [x + w, yy, -1, 1], [x, yy + hh, 1, -1], [x + w, yy + hh, -1, -1]].forEach(([px, py, sx, sy]) => { g.beginPath(); g.moveTo(px + sx * c, py); g.lineTo(px, py); g.lineTo(px, py + sy * c); g.stroke(); });
  g.restore(); shapeBox(id, x, y, x + w, y + h, { grp: 'plate', ctr: Math.abs(x + w / 2 - CX) < .6 ? CX : null }); return k;
}
function wrapLines(s, size, maxW, o = {}) {
  const words = s.split(' '), out = []; let cur = '';
  for (const w of words) { const t = cur ? cur + ' ' + w : w; if (cur && inkM(t, fontOf(o, size), lsOf(o)).w > maxW) { out.push(cur); cur = w; } else cur = t; }
  if (cur) out.push(cur); return out;
}
// một bảng thông tin (x 180–900, tâm 540). items: [{id,text,size,t0,roll,acc,col,w,mono,lines}] xếp từ trên xuống; trả vị trí.
const LHK = 1.3, PADV = 16;
function STACK(y0, items, o = {}) {
  let y = y0; const gap = o.gap ?? 12, PX = 180, PW = 720, res = [];
  for (const it of items) {
    const size = it.size || 34, lines = it.lines || wrapLines(it.text, size, PW - 56, it), lh = size * LHK, h = Math.round(lines.length * lh + PADV * 2 + (it.extra || 0));
    res.push({ y, h });
    if (NOW >= it.t0 - 0.05) {
      PLATE(it.id, PX, y, PW, h, it.t0 - 0.05, { col: it.pcol });
      lines.forEach((ln, i) => {
        const by = y + PADV + size * 0.98 + i * lh + (it.dy || 0);
        if (it.roll) ROLL(it.id + '_t', ln, CX, by, size, it.t0, it.rollD || 0.7, { w: it.w || 600, acc: it.acc, seed: it.seed || 1, mono: it.mono });
        else TX({ id: it.id + '_' + i, s: ln, x: CX, y: by, size, t0: it.t0 + 0.04 + i * 0.1, d: 0.3, col: it.col, w: it.w, mono: it.mono, grp: 'ptxt' });
      });
    }
    y += h + gap;
  }
  return res;
}
// ───────── camera + engine wireframe ─────────
let CAM = { yaw: 0, pitch: 60, s: 100, cx: CX, cy: 685, D: 9, tx: 0, ty: 0, tz: 0 };
function P3(x, y, z) {
  const yw = CAM.yaw * Math.PI / 180, pt = CAM.pitch * Math.PI / 180; x -= CAM.tx; y -= CAM.ty; z -= CAM.tz;
  const xr = x * Math.cos(yw) - y * Math.sin(yw), yr = x * Math.sin(yw) + y * Math.cos(yw), sy = z * Math.cos(pt) + yr * Math.sin(pt), dep = yr * Math.cos(pt) - z * Math.sin(pt), f = CAM.D / (CAM.D + dep);
  return { x: CAM.cx + CAM.s * xr * f, y: CAM.cy - CAM.s * sy * f, dep, f };
}
const fog = dep => lerp(1, 0.32, clamp((dep + 3) / 6));
let WAVE = -1;            // bán kính sóng quét (đơn vị thế giới); -1 = không có
function line3(a, b, o = {}) {
  const p = P3(a[0], a[1], a[2]), q = P3(b[0], b[1], b[2]); let al = (o.a ?? 1) * fog((p.dep + q.dep) / 2); if (al < .02) return;
  let col = o.c || MINT, w = o.w || 1.3;
  if (WAVE >= 0) { const r = Math.hypot((a[0] + b[0]) / 2, (a[1] + b[1]) / 2), bo = Math.exp(-Math.pow((r - WAVE) / 0.45, 2)); if (bo > .02) { col = mixc(col, HOT, bo); al = Math.min(1, al + bo * .7); w += bo; } }
  g.lineCap = 'round';
  if (al > .22 && o.glow !== false) { g.strokeStyle = rgba(col, al * .14); g.lineWidth = w + 4; g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(q.x, q.y); g.stroke(); }
  g.strokeStyle = rgba(col, al); g.lineWidth = w; if (o.dash) g.setLineDash(o.dash); g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(q.x, q.y); g.stroke(); if (o.dash) g.setLineDash([]);
}
function box3(cx, cy, cz, sx, sy, sz, o = {}) {
  const hx = sx / 2, hy = sy / 2, hz = sz / 2, c = [];
  for (const dz of [-1, 1]) for (const [dx, dy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) c.push([cx + dx * hx, cy + dy * hy, cz + dz * hz]);
  const col = o.hot ? mixc(o.c || MINT, HOT, o.hot) : (o.c || MINT), a = (o.a ?? 1) * (1 + (o.hot || 0) * .3);
  const E = [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]];
  if (o.fill) { const pts = [4, 5, 6, 7].map(i => P3(...c[i])); g.save(); g.fillStyle = rgba(o.fillc || col, o.fill * (o.a ?? 1)); g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p.x, p.y) : g.moveTo(p.x, p.y)); g.closePath(); g.fill(); g.restore(); }
  E.forEach(([i, j], q) => { if (o.top && q < 4 || o.notop && q > 3 && q < 8) return; line3(c[i], c[j], { a, c: col, w: o.w || 1.3, dash: o.dash }); });
  if (o.reg) { const ps = c.map(p => P3(...p)), x0 = Math.min(...ps.map(p => p.x)), x1 = Math.max(...ps.map(p => p.x)), y0 = Math.min(...ps.map(p => p.y)), y1 = Math.max(...ps.map(p => p.y)); if (a > .3) shapeBox(o.reg, x0, y0, x1, y1, { grp: 'wire' }); }
}
function bb3(cx, cy, cz, sx, sy, sz) { const ps = []; for (const dx of [-1, 1]) for (const dy of [-1, 1]) for (const dz of [-1, 1]) ps.push(P3(cx + dx * sx / 2, cy + dy * sy / 2, cz + dz * sz / 2)); return { x0: Math.min(...ps.map(p => p.x)), x1: Math.max(...ps.map(p => p.x)), y0: Math.min(...ps.map(p => p.y)), y1: Math.max(...ps.map(p => p.y)) }; }
function ring3(cx, cy, cz, r, o = {}) {
  const n = o.n || 72; let prev = null;
  for (let i = 0; i <= n; i++) { const an = i / n * Math.PI * 2 + (o.rot || 0), p = [cx + Math.cos(an) * r, cy + Math.sin(an) * r, cz]; if (prev && !(o.dash && (i % 2))) line3(prev, p, { a: o.a ?? 1, c: o.c, w: o.w || 1, glow: false }); prev = p; }
}
function dot3(x, y, z, r, o = {}) {
  const p = P3(x, y, z), al = (o.a ?? 1) * fog(p.dep), rr = r * CAM.s * p.f, col = o.hot ? mixc(MINT, HOT, o.hot) : (o.c || MINT);
  g.save(); if (o.fillA) { g.fillStyle = rgba(col, al * o.fillA); g.beginPath(); g.arc(p.x, p.y, rr, 0, 7); g.fill(); }
  g.strokeStyle = rgba(col, al); g.lineWidth = o.w || 1.5; g.beginPath(); g.arc(p.x, p.y, rr, 0, 7); g.stroke();
  if (al > .3) { g.strokeStyle = rgba(col, al * .15); g.lineWidth = 5; g.beginPath(); g.arc(p.x, p.y, rr, 0, 7); g.stroke(); } g.restore(); return p;
}
function pad(rot = 0, a = 1, ringsOnly = false) {
  ring3(0, 0, -.12, 3.55, { a: .85 * a, w: 1.6 }); ring3(0, 0, -.12, 3.35, { a: .5 * a, dash: true, n: 96, rot }); ring3(0, 0, -.12, 2.95, { a: .22 * a, n: 64 });
  for (let i = 0; i < 48; i++) { const an = i / 48 * Math.PI * 2 + rot * .5, r0 = 3.55, r1 = i % 4 ? 3.62 : 3.7; line3([Math.cos(an) * r0, Math.sin(an) * r0, -.12], [Math.cos(an) * r1, Math.sin(an) * r1, -.12], { a: .5 * a, glow: false }); }
  if (!ringsOnly) for (let i = 0; i < 8; i++) { const an = i / 8 * Math.PI * 2 + rot * .2; line3([0, 0, -.12], [Math.cos(an) * 2.9, Math.sin(an) * 2.9, -.12], { a: .07 * a, glow: false }); }
}
const CPOS = [[-.85, -.85], [.85, -.85], [-.85, .85], [.85, .85]];
function chip(o = {}) {
  const a = o.a ?? 1; box3(0, 0, .1, 3.8, 3.8, .2, { a: .75 * a, reg: 'chip' });
  for (let s = -4; s <= 4; s++) { const u = s * .4; [[u, 1.9, u, 2.1], [u, -1.9, u, -2.1], [1.9, u, 2.1, u], [-1.9, u, -2.1, u]].forEach(([x0, y0, x1, y1]) => line3([x0, y0, .1], [x1, y1, .1], { a: .45 * a, glow: false })); }
  CPOS.forEach((c, i) => { if (o.skip && o.skip.includes(i)) return; const h = (o.hot && o.hot[i]) || 0, sp = (o.spare && o.spare[i]) || 0; box3(c[0], c[1], .45, 1.45, 1.45, .5, { a: a * (.92 - .5 * sp), hot: h, reg: 'core' + i }); line3([c[0] - .5, c[1] - .5, .7], [c[0] + .5, c[1] + .5, .7], { a: .18 * a, glow: false }); });
  for (let i = 0; i < 4; i++) { const c = CPOS[i], d = CPOS[(i + 1) % 4 == 2 ? 3 : (i + 1) % 4]; }
  line3([0, -.85, .22], [0, .85, .22], { a: .3 * a, glow: false }); line3([-.85, 0, .22], [.85, 0, .22], { a: .3 * a, glow: false });
}
// các chấm luồng
const NTH = 40;
function dotsRing(r, rot, o = {}) {
  const act = o.act || {};
  for (let i = 0; i < NTH; i++) {
    if (act[i] && act[i].away) continue;
    const an = i / NTH * Math.PI * 2 + rot; let x = Math.cos(an) * r, y = Math.sin(an) * r, z = .4, hot = 0;
    dot3(x, y, z, o.rad || .13, { a: o.a ?? 1, fillA: .18, hot: o.hotAll || 0 });
  }
}
function flightPos(i, r, rot, tgt, k, hump = 1.1) {   // chấm i bay từ vòng tới tgt=[x,y,z]; k 0..1
  const an = i / NTH * Math.PI * 2 + rot, a = [Math.cos(an) * r, Math.sin(an) * r, .4], e = eio(k);
  return [lerp(a[0], tgt[0], e), lerp(a[1], tgt[1], e), lerp(a[2], tgt[2], e) + Math.sin(Math.PI * e) * hump];
}
// ───────── mục tiêu khoá, dẫn, tia ─────────
function LOCK(id, x0, y0, x1, y1, t0, o = {}) {
  if (NOW < t0) return; const k = eo((NOW - t0) / 0.22), over = lerp(1.9, 1, k), rot = lerp(Math.PI / 4, 0, k), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, w = (x1 - x0) / 2 * over, h = (y1 - y0) / 2 * over;
  const fl = NOW >= t0 + 0.22 && NOW < t0 + 0.22 + 0.1, al = lerp(.25, 1, k) * (o.a ?? 1);
  g.save(); g.translate(cx, cy); g.rotate(rot); g.strokeStyle = rgba(fl ? HOT : (o.c || MINT), al); g.lineWidth = fl ? 3 : 2; const c = Math.min(26, w * .5);
  [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([sx, sy]) => { g.beginPath(); g.moveTo(sx * w, sy * (h - c)); g.lineTo(sx * w, sy * h); g.lineTo(sx * (w - c), sy * h); g.stroke(); }); g.restore();
}
function LEAD(x0, y0, x1, y1, t0, o = {}) {
  if (NOW < t0) return; const k = eo((NOW - t0) / 0.5); g.save(); g.strokeStyle = rgba(o.c || MINT, .8 * (o.a ?? 1)); g.lineWidth = 1.5;
  const pts = [[x0, y0], [x0, lerp(y0, y1, .0) + (y1 - y0) * 0.35], [x1, y1]]; let tot = 0; const ls = []; for (let i = 0; i < 2; i++) { const l = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]); ls.push(l); tot += l; }
  let rem = tot * k; g.beginPath(); g.moveTo(...pts[0]); for (let i = 0; i < 2; i++) { const f = Math.min(1, rem / ls[i]); if (f <= 0) break; g.lineTo(lerp(pts[i][0], pts[i + 1][0], f), lerp(pts[i][1], pts[i + 1][1], f)); rem -= ls[i]; } g.stroke();
  if (k > .95) { g.beginPath(); g.arc(x1, y1, 6, 0, 7); g.stroke(); } g.restore();
}
function ARROW3(a, b, t0, d, o = {}) {   // mũi tên dọc đường a→b (thế giới), đầu mũi tên khi tới
  const k = clamp((NOW - t0) / d); if (k <= 0) return; const e = eo(k), m = [lerp(a[0], b[0], e), lerp(a[1], b[1], e), lerp(a[2], b[2], e) + (o.hump ? Math.sin(Math.PI * e) * o.hump : 0)];
  line3(a, m, { a: o.a ?? 1, c: o.c || HOT, w: o.w || 2 }); if (k > .85) { const p = P3(...m), q = P3(...a), an = Math.atan2(p.y - q.y, p.x - q.x); g.save(); g.strokeStyle = rgba(o.c || HOT, o.a ?? 1); g.lineWidth = 2; g.beginPath(); g.moveTo(p.x - 12 * Math.cos(an - .5), p.y - 12 * Math.sin(an - .5)); g.lineTo(p.x, p.y); g.lineTo(p.x - 12 * Math.cos(an + .5), p.y - 12 * Math.sin(an + .5)); g.stroke(); g.restore(); }
}
// ───────── nền + HUD ─────────
function BG() {
  g.fillStyle = '#020807'; g.fillRect(0, 0, W, H);
  const rg = g.createRadialGradient(CX, 700, 20, CX, 700, 760); rg.addColorStop(0, 'rgba(40,150,125,.20)'); rg.addColorStop(.6, 'rgba(15,60,52,.07)'); rg.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = rg; g.fillRect(0, 0, W, H);
  const off = (NOW * 6 + CAM.yaw * 2) % 54; g.fillStyle = 'rgba(85,240,200,.11)'; for (let x = -54 + off; x < W + 54; x += 54) for (let y = 0; y < H; y += 54) g.fillRect(Math.round(x), y, 2, 2);
  const vg = g.createRadialGradient(CX, 960, 520, CX, 960, 1250); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.72)'); g.fillStyle = vg; g.fillRect(0, 0, W, H);
}
function CHROME(a = 1) {
  g.save(); g.strokeStyle = rgba(MINT, .55 * a); g.lineWidth = 2; const c = 56;
  [[96, 214, 1, 1], [984, 214, -1, 1], [96, 1496, 1, -1], [984, 1496, -1, -1]].forEach(([x, y, sx, sy]) => { g.beginPath(); g.moveTo(x + sx * c, y); g.lineTo(x, y); g.lineTo(x, y + sy * c); g.stroke(); });
  g.lineWidth = 1; [[56, .5, 1], [1024, -.35, -1]].forEach(([x, sp, dir]) => { g.strokeStyle = rgba(MINT, .22 * a); g.beginPath(); g.moveTo(x, 260); g.lineTo(x, 1460); g.stroke(); const off = ((NOW * 22 * sp) % 40 + 40) % 40; for (let y = 260 + off; y < 1460; y += 40) { const L = ((Math.round((y - off - 260) / 40)) % 5 === 0) ? 18 : 9; g.beginPath(); g.moveTo(x, y); g.lineTo(x + dir * L, y); g.stroke(); } }); g.restore();
}
function SUB() {
  if (new URLSearchParams(location.search).get('nosub')) return;
  const c = TL.cues.find(c => c.burn && NOW >= c.t0 && NOW < c.t1) || TL.cues.find(p => p.burn && NOW >= p.t1 && NOW < p.t1 + 0.12 && TL.cues.some(n => n.burn && n.t0 >= NOW && n.t0 - p.t1 < 0.25)); if (!c) return;
  const lines = c.text.split('\n').map(s => s.replace(/ /g, ' ')), size = 40, f = `500 ${size}px CP`, ms = lines.map(s => inkM(s, f, 0.3)), w = Math.max(...ms.map(m => m.w)) + 72, h = lines.length === 2 ? 122 : 74, y1 = 1436, y0 = y1 - h, x0 = CX - w / 2;
  const k = ss((NOW - c.t0) / 0.15);
  g.save(); g.fillStyle = 'rgba(2,12,11,.9)'; g.fillRect(x0, y0, w, h); g.strokeStyle = rgba(MINT, .5); g.lineWidth = 1; g.strokeRect(x0 + .5, y0 + .5, w - 1, h - 1); g.strokeStyle = rgba(MINT, 1); g.lineWidth = 2;
  [[x0, y0, 1, 1], [x0 + w, y0, -1, 1], [x0, y1, 1, -1], [x0 + w, y1, -1, -1]].forEach(([px, py, sx, sy]) => { g.beginPath(); g.moveTo(px + sx * 14, py); g.lineTo(px, py); g.lineTo(px, py + sy * 14); g.stroke(); });
  const fr = Math.floor(NOW * 12); g.fillStyle = rgba(MINT, .75); for (let i = -4; i <= 4; i++) { const hh = 3 + 7 * hash(fr * 17 + Math.abs(i) * 5 + 3) * (1 - Math.abs(i) * .08); g.fillRect(CX + i * 14 - 3, y0 + 9 - hh / 2 + 3, 6, hh); } g.restore();
  shapeBox('subplate', x0, y0, x0 + w, y1, { ctr: CX, grp: 'subbox' });
  lines.forEach((s, i) => { const y = lines.length === 2 ? y0 + 56 + i * 50 : y0 + 52; TX({ id: 'sub' + i, s, x: CX, y, size, w: 500, t0: -1, mode: 'none', grp: 'sub' }); });
}
// ───────── tiêu đề + nhãn giả định ─────────
function TITLE(a = 1) {
  PLATE('title', 190, 256, 700, 54, -1, { a }); g.save(); g.globalAlpha = a; TX({ id: 'ttl', s: 'Context Switching có tốn chi phí?', x: CX, y: 295, size: 34, w: 600, t0: -1, mode: 'none', grp: 'title', a }); g.restore();
}
function ASSUME(t0, a = 1) {
  PLATE('assume', 190, 322, 700, 58, t0, { a }); TX({ id: 'asm', s: 'VÍ DỤ GIẢ ĐỊNH (không có số đo thời gian)', x: CX, y: 361, size: 30, w: 500, t0: t0 + .05, d: .2, grp: 'assume', a, col: mixc(MINT, HOT, .35) });
}
function MINHHOA() {   // nhãn ghi chú cho cảnh 3 và 5: hình chỉ minh hoạ, không đại diện CPU thật
  PLATE('mh', 290, 322, 500, 60, -1); TX({ id: 'mh_t', s: 'SƠ ĐỒ MINH HOẠ', x: CX, y: 364, size: 32, w: 500, t0: -1, mode: 'none', grp: 'assume', col: mixc(MINT, HOT, .35) });
}
// ═════════ cảnh ═════════
const STAGE = [0, 384, W, 602];
let SY1 = 986;
function stageBegin(y1 = 986) { SY1 = y1; g.save(); g.beginPath(); g.rect(0, 384, W, y1 - 384); g.clip(); }
function stageEnd() { const b = g.createLinearGradient(0, SY1 - 56, 0, SY1); b.addColorStop(0, 'rgba(2,8,7,0)'); b.addColorStop(1, 'rgba(2,8,7,1)'); g.fillStyle = b; g.fillRect(0, SY1 - 56, W, 56); const t = g.createLinearGradient(0, 384, 0, 430); t.addColorStop(0, 'rgba(2,8,7,1)'); t.addColorStop(1, 'rgba(2,8,7,0)'); g.fillStyle = t; g.fillRect(0, 384, W, 46); g.restore(); }
const idx = i => K['beat' + i];
const A = (t, t0, d = .4) => ss((t - t0) / d);
// S1 · hook
function S1() {
  TITLE(); ASSUME(-1);
  const rot = NOW * .035; CAM = { yaw: lerp(-18, -4, ss(NOW / 9.2)), pitch: 60, s: lerp(84, 92, ss(NOW / 9.2)), cx: CX, cy: 672, D: 9, tx: 0, ty: 0, tz: 0 };
  WAVE = NOW > .6 && NOW < 2.6 ? lerp(0, 4.4, (NOW - .6) / 2) : -1;
  stageBegin(); pad(NOW * .08);
  const act = {}, hot = {}, fl = [];
  const swapA = [[K.b1_cpu + .15, 5], [K.b1_cpu + 1.25, 23]];     // chấm 5 vào lõi 0, rồi chấm 23 thay
  swapA.forEach(([ta, i], q) => { const k = (NOW - ta) / .5; if (NOW >= ta) { act[i] = { away: NOW < ta + 1.0 + (q ? 99 : 0) }; } });
  // chấm 5: bay vào lõi 0 (6.15–6.65), chấm 23 vào thay (7.25–7.75) đồng thời chấm 5 bay ra
  const t5 = K.b1_cpu + .15, t23 = K.b1_cpu + 1.25, T0 = [CPOS[0][0], CPOS[0][1], .85];
  chip({ hot: { 0: (NOW > t5 + .5 && NOW < t23 + .6) ? .6 : (NOW >= t23 + .6 ? .6 : 0), 1: (NOW > K.b1_co && NOW < K.b1_co + .6) ? .5 * Math.sin(Math.PI * seg(NOW, K.b1_co, K.b1_co + .6)) : 0 } });
  dotsRing(3.15, rot, { act: { 5: { away: NOW >= t5 }, 23: { away: NOW >= t23 } } });
  const fp = (i, ta, tb, out) => { const k = seg(NOW, ta, tb); if (k <= 0) return; const p = flightPos(i, 3.15, rot, T0, out ? 1 - k : k, 1.2); dot3(p[0], p[1], p[2], .15, { hot: .8, fillA: .4 }); };
  if (NOW >= t5 && NOW < t23 + .45) fp(5, t5, t5 + .5); if (NOW >= t5 + .5) { if (NOW < t23) dot3(T0[0], T0[1], T0[2], .15, { hot: .8, fillA: .4 }); else fp(5, t23, t23 + .5, true); }
  if (NOW >= t23 + .5) dot3(T0[0], T0[1], T0[2], .15, { hot: .8, fillA: .4 }); else fp(23, t23, t23 + .5);
  stageEnd();
  STACK(1000, [
    { id: 'p1', text: '4 lõi · 40 luồng', size: 46, t0: -1, w: 600 },
    { id: 'p2', text: 'Nhanh hơn 4 luồng?', size: 40, t0: -1, w: 500 },
    { id: 'p3', text: 'Không tự động', size: 52, t0: K.b1_khong - .1, roll: true, acc: true, rollD: .75, seed: 3 },
  ]);
  CHROME();
}
// S2 · đổi qua đổi lại
function S2() {
  TITLE(); const e = NOW - idx(2), rot = NOW * .035;
  CAM = { yaw: lerp(-14, 8, ss(e / 6.4)), pitch: 52, s: 98, cx: CX, cy: 690, D: 9, tx: 0, ty: 0, tz: 0 }; WAVE = -1;
  stageBegin(); pad(NOW * .08);
  const T0 = [CPOS[0][0], CPOS[0][1], .95], sw = [12.0, 13.1, 14.2], occ = [5, 11, 26];   // chấm vào lõi 0 lần lượt
  chip({ hot: { 0: NOW > sw[0] + .4 ? .55 : 0 } });
  const away = {}; occ.forEach((d, q) => { if (NOW >= sw[q]) away[d] = { away: true }; });
  dotsRing(3.15, rot, { act: away });
  occ.forEach((d, q) => {
    const tin = sw[q], tout = sw[q + 1] ?? 99, kin = seg(NOW, tin, tin + .5), kout = seg(NOW, tout, tout + .5);
    if (NOW < tin) return; if (NOW < tin + .5) { const p = flightPos(d, 3.15, rot, T0, kin, 1.3); dot3(p[0], p[1], p[2], .15, { hot: .8, fillA: .4 }); }
    else if (NOW < tout) dot3(T0[0], T0[1], T0[2], .15, { hot: .8, fillA: .4 });
    else if (kout < 1) { const p = flightPos(d, 3.15, rot, T0, 1 - kout, 1.3); dot3(p[0], p[1], p[2], .15, { hot: .5, fillA: .3 }); }
  });
  sw.forEach(t => { if (NOW >= t && NOW < t + .7) { ARROW3([CPOS[0][0] - 1.2, CPOS[0][1] + .1, 1.1], [CPOS[0][0] + 1.2, CPOS[0][1] + .1, 1.1], t, .35, { hump: .0, a: 1 - seg(NOW, t + .45, t + .7) }); ARROW3([CPOS[0][0] + 1.2, CPOS[0][1] - .2, 1.1], [CPOS[0][0] - 1.2, CPOS[0][1] - .2, 1.1], t + .1, .35, { a: 1 - seg(NOW, t + .45, t + .7) }); } });
  stageEnd();
  const gl = Math.floor(K.b2_ctx * 30) + 0, f = Math.floor(NOW * 30); if (f >= gl && f < gl + 3) { g.drawImage(cv, 0, 560, W, 70, (f - gl - 1) * 18, 560, W, 70); g.drawImage(cv, 0, 800, W, 40, -(f - gl) * 14, 800, W, 40); }
  STACK(1000, [
    { id: 'q1', text: 'Luồng chạy được > số lõi', size: 40, t0: K.b2_so, w: 500 },
    { id: 'q2', text: '→ đổi qua lại', size: 40, t0: K.b2_cpu + .3, w: 500 },
    { id: 'q3', text: 'CONTEXT SWITCH', size: 56, t0: K.b2_ctx - .2, roll: true, acc: true, rollD: .4, seed: 7 },
  ]); CHROME();
}
// S3 · lưu / nạp thanh ghi
function S3() {
  TITLE(); MINHHOA(); const e = NOW - idx(3), tl = K.b3_luu - .45, c0 = [CPOS[0][0], CPOS[0][1]];
  CAM = { yaw: lerp(-14, -3, ss(e / 6)), pitch: 44, s: 118, cx: CX, cy: 700, D: 9, tx: 0, ty: 0, tz: .3 }; WAVE = -1;
  stageBegin(); pad(NOW * .08, .35, true);
  const lift = eio(seg(NOW, tl, tl + .6)) * (1 - eio(seg(NOW, K.b3_moi + .5, K.b3_moi + 1.1))) * 1.0;
  // thân lõi, nắp trượt theo trục z
  box3(0, 0, .2, 1.45, 1.45, .36, { a: .9, reg: 'core' }); box3(0, 0, .2 + .18 + .07 + lift, 1.45, 1.45, .14, { a: .85 - .35 * Math.min(1, lift), top: false });
  // bốn hàng thanh ghi: A (vạch liền) trong lõi rồi vào hộp trái; B (vạch đứt) từ khối phải vào
  const Lx = -1.95, Rx = 1.95, rowY = k => -.5 + k * .25, saveK = eio(seg(NOW, K.b3_luu + .1, K.b3_luu + 1.0)), loadK = eio(seg(NOW, K.b3_nap + .05, K.b3_nap + .85)), pcK = seg(NOW, K.b3_vitri - .1, K.b3_vitri + .15);
  const showRows = seg(NOW, tl + .2, tl + .7);
  box3(Lx, 0, .25, 1.3, 1.5, .5, { a: .55 * A(NOW, K.b3_luu - .3), dash: [6, 5], reg: 'boxL', hot: seg(NOW, K.b3_luu + .95, K.b3_luu + 1.05) * (1 - seg(NOW, K.b3_luu + 1.05, K.b3_luu + 1.3)) });
  if (saveK > .98) line3([Lx - .65, -.75, .52], [Lx + .65, -.75, .52], { a: .0 });
  box3(Rx, 0, .25, 1.3, 1.5, .5, { a: .45 * A(NOW, idx(3) + .3), dash: [3, 7], reg: 'boxR' });
  for (let r = 0; r < 5; r++) {
    const y = rowY(r), pc = r === 4;
    // A
    const ax = lerp(0, Lx, saveK), az = .43 + Math.sin(Math.PI * saveK) * .6, hotA = pc ? pcK * (1 - saveK * .0) : 0;
    if (showRows > 0 && NOW < K.b3_moi + .5 || showRows > 0) box3(ax, y, az, 1.0, .13, .08, { a: .95 * showRows * (1 - .35 * saveK), c: pc && pcK > 0 ? ACC : MINT, hot: pc ? 0 : 0, reg: undefined });
    // B
    const bx = lerp(Rx, 0, loadK), bz = .43 + Math.sin(Math.PI * loadK) * .6;
    if (NOW > K.b3_nap - .4) box3(bx, y, bz, 1.0, .13, .08, { a: .9 * A(NOW, K.b3_nap - .4), dash: [5, 4] });
  }
  stageEnd();
  const nonPC = tl;
  // nhãn PC trong sân khấu (bảng nhỏ phía trên, dẫn xuống hàng PC của hộp trái)
  const pcP = P3(Lx + .3, rowY(4), .5);
  if (NOW >= K.b3_vitri - .2) { PLATE('pclab', 270, 396, 540, 46, K.b3_vitri - .2); TX({ id: 'pct', s: 'PC = vị trí lệnh đang chạy', x: CX, y: 428, size: 34, t0: K.b3_vitri - .1, w: 500, grp: 'pclab', col: HOT }); LEAD(Math.max(300, Math.min(780, pcP.x)), 442, pcP.x, pcP.y - 8, K.b3_vitri + .1, { c: ACC }); }
  [['luu_lab', 'luồng cũ', P3(Lx, 0, 0).x, K.b3_luu + .9], ['moi_lab', 'luồng mới', P3(Rx, 0, 0).x, K.b3_nap - .3]].forEach(([id, s, x, t0]) => { if (NOW >= t0) TX({ id, s, x, y: 950, size: 34, t0, w: 500, grp: 'lab', col: MINT }); });
  STACK(1000, [
    { id: 'r1', text: 'LƯU thanh ghi luồng cũ (có PC)', size: 36, t0: K.b3_luu - .1, w: 500 },
    { id: 'r2', text: 'NẠP thanh ghi luồng mới', size: 36, t0: K.b3_nap - .1, w: 500 },
  ]);
  LOCK('lk3', 196, 520, 884, 880, idx(3) + .1, { a: 1 - seg(NOW, idx(3) + .9, idx(3) + 1.1) });
  CHROME();
}
// S4 · chi phí trực tiếp
function S4() {
  TITLE(); const e = NOW - idx(4);
  CAM = { yaw: 0, pitch: lerp(74, 62, ss(e / 6)), s: 124, cx: CX, cy: 690, D: 9, tx: 0, ty: 0, tz: 0 }; WAVE = -1;
  stageBegin(); pad(NOW * .08, .3, true);
  const segs = [[-2.55, -.85, 'code'], [-.85, .85, 'os'], [.85, 2.55, 'code']], tg = K.b4_hdh - .2;
  const cur = lerp(-2.55, 2.55, ss(seg(NOW, idx(4) + .3, K.b4_cpu + 1.8)));
  const inGap = NOW >= tg && NOW < K.b4_cpu + 1.3;
  segs.forEach(([x0, x1, kind], q) => {
    const a = A(NOW, idx(4) + .1 + q * .15, .35), cx = (x0 + x1) / 2, w = x1 - x0 - .06;
    if (kind === 'code') box3(cx, 0, .1, w, 1.0, .2, { a: a * (inGap ? .45 : 1), reg: 'seg' + q, fill: .06, hot: (cur > x0 && cur < x1) ? .4 : 0 });
    else { box3(cx, 0, .1, w, 1.0, .2, { a: a, c: ACC, dash: [4, 4], reg: 'segos', hot: inGap ? .4 + .4 * Math.sin(NOW * 22) ** 2 : 0 }); if (a > .5) for (let i = 1; i < 8; i++) line3([x0 + i * .21, -.48, .21], [x0 + i * .21 + .3, .48, .21], { a: .22 * a, c: ACC, glow: false }); }
  });
  if (NOW > idx(4) + .3 && NOW < K.b4_cpu + 1.9) { const p = P3(cur, -.62, .2); g.save(); g.strokeStyle = rgba(HOT, 1); g.lineWidth = 2.5; g.beginPath(); g.moveTo(p.x, p.y + 6); g.lineTo(p.x, p.y - 150); g.stroke(); g.restore(); }
  const y0 = P3(0, -.8, .2).y; if (NOW > idx(4) + .5) { line3([-2.55, -1.15, .1], [2.55, -1.15, .1], { a: .6 * A(NOW, idx(4) + .5) }); line3([2.55, -1.15, .1], [2.38, -1.03, .1], { a: .6 }); line3([2.55, -1.15, .1], [2.38, -1.27, .1], { a: .6 }); }
  stageEnd();
  const lb = (id, s, wx, t0) => { if (NOW >= t0) { const p = P3(wx, 0, .2); const yy = P3(0, -1.55, .1).y + 8; TX({ id, s, x: p.x, y: yy + 22, size: 34, t0, w: 500, grp: 'lab' }); } };
  lb('lab_c1', 'code', -1.7, idx(4) + .5); lb('lab_os', 'hệ điều hành', 0, K.b4_hdh - .1); lb('lab_c2', 'code', 1.7, idx(4) + .5);
  STACK(1000, [
    { id: 's1', text: 'CHI PHÍ TRỰC TIẾP', size: 52, t0: K.b4_truc - .35, roll: true, acc: true, rollD: .4, seed: 11 },
    { id: 's2', text: 'Hệ điều hành đang làm việc', size: 38, t0: K.b4_cv, w: 500 },
    { id: 's3', text: 'Code của bạn: tạm dừng', size: 38, t0: K.b4_cpu, w: 500 },
  ]); CHROME();
}
// S5 · chi phí gián tiếp (cache) + hai trạng thái working set
function cells(n, cols, pitch, ox, oy, z, fn) {   // lưới ô; fn(i,x,y) trả {a,dash,hot,fill,c}
  const rows = Math.ceil(n / cols); for (let i = 0; i < n; i++) { const r = Math.floor(i / cols), c = i % cols, x = ox + (c - (cols - 1) / 2) * pitch, y = oy - (r - (rows - 1) / 2) * pitch; const o = fn(i, x, y); if (o && o.a > .01) box3(x, y, z, pitch * .8, pitch * .8, .06, o); }
}
function S5() {
  TITLE(); MINHHOA(); const e = NOW - idx(5), tA = K.b5_lm - .4, tB = K.b5_lm + .35;     // 5a trước tA; 5b sau tB
  const swp = ss(seg(NOW, tA, tB));
  if (NOW < tB - .3) {                                                       // 5a
    CAM = { yaw: lerp(-8, 4, ss(e / 6.5)), pitch: 42, s: 120, cx: CX, cy: 668, D: 9, tx: 0, ty: -.1, tz: 0 }; WAVE = -1;
    stageBegin(); pad(NOW * .08, .3, true);
    const lid = eio(seg(NOW, K.b5_cache - .1, K.b5_cache + .5)) * 1.2, fade = 1 - seg(NOW, tA + .1, tA + .4);
    box3(0, .5, .06, 2.4, 2.4, .12, { a: fade, reg: 'cache' }); box3(0, .5, .22 + lid, 2.4, 2.4, .1, { a: fade * (1 - .6 * lid / 1.2), reg: 'cachelid' });
    const mine = [0, 1, 4, 5, 6, 9, 10, 11, 13, 14], hitIdx = 5;
    cells(16, 4, .52, 0, .5, .15, (i, x, y) => { const fillT = K.b5_cache2 + .1 + mine.indexOf(i) * .08; const isB = i === hitIdx && NOW > K.b5_nap + 1.5; if (isB) return { a: fade * .95, dash: [4, 3], hot: .6, fill: .25 }; if (mine.includes(i) && NOW > fillT) return { a: fade * .95, fill: .22 }; return { a: fade * .3, dash: [2, 5] }; });
    box3(0, -2.15, .1, 3.6, .8, .2, { a: fade * .85, reg: 'ram', fill: .05 });
    const hc = [0 + (hitIdx % 4 - 1.5) * .52, .5 - (Math.floor(hitIdx / 4) - 1.5) * .52, .3];
    // thăm dò của luồng mới
    const t1 = K.b5_moi + .2, k1 = seg(NOW, t1, t1 + .5), k2 = seg(NOW, K.b5_nap, K.b5_nap + .7), k3 = seg(NOW, K.b5_nap + .75, K.b5_nap + 1.45);
    if (NOW >= t1 && NOW < K.b5_nap + 1.5) {
      const from = [-2.3, 2.2, 1.6], mid = hc, ram = [0, -2.15, .4];
      let p; if (k2 <= 0) p = [lerp(from[0], mid[0], eo(k1)), lerp(from[1], mid[1], eo(k1)), lerp(from[2], mid[2], eo(k1))]; else if (k3 <= 0) p = [lerp(mid[0], ram[0], eio(k2)), lerp(mid[1], ram[1], eio(k2)), lerp(mid[2], ram[2], eio(k2)) + .5 * Math.sin(Math.PI * k2)]; else p = [lerp(ram[0], mid[0], eio(k3)), lerp(ram[1], mid[1], eio(k3)), lerp(ram[2], mid[2], eio(k3)) + .5 * Math.sin(Math.PI * k3)];
      dot3(p[0], p[1], p[2], .16, { hot: 1, fillA: .5, a: fade }); if (k2 > 0) { line3(mid, ram, { a: .5 * fade * (1 - k3), c: HOT, dash: [5, 5] }); line3(ram, mid, { a: .5 * fade * k3, c: HOT }); }
    }
    stageEnd();
    if (fade > .1) {
      if (NOW >= K.b5_cache2) TX({ id: 'lab_cache', s: 'cache', x: bb3(0, .5, .14, 2.4, 2.4, .3).x0 - 22 - 52, y: bb3(0, .5, .14, 2.4, 2.4, .3).y1 + 14 + 24, size: 34, t0: K.b5_cache2 - .3, w: 500, d: .1, col: HOT, grp: 'lab', a: fade });
      if (NOW >= K.b5_nap - .1) { TX({ id: 'lab_ram', s: 'bộ nhớ', x: CX, y: bb3(0, -2.15, .1, 3.6, .8, .2).y1 + 14 + 24, size: 34, t0: K.b5_bn - .3, w: 500, d: .1, col: HOT, grp: 'lab', a: fade }); }
      if (NOW >= t1 - .1) TX({ id: 'lab_new', s: 'luồng mới', x: Math.max(250, P3(-2.3, 2.2, 1.6).x), y: Math.max(424, P3(-2.3, 2.2, 1.6).y - 26), size: 34, t0: t1 - .1, w: 500, d: .1, col: HOT, grp: 'lab', a: fade * (1 - seg(NOW, t1 + .6, t1 + 1)) });
    }
    LOCK('lk5', 300, 450, 780, 690, idx(5) + .06, { a: 1 - seg(NOW, K.b5_cache + .1, K.b5_cache + .3) });
  } else {                                                                      // 5b: hai ô cache cạnh nhau, đối xứng quanh 540
    CAM = { yaw: 0, pitch: 84, s: 114, cx: CX, cy: 690, D: 9, tx: 0, ty: 0, tz: 0 }; WAVE = -1;
    stageBegin(); const a0 = A(NOW, tB - .45, .4), LX = -1.85, RX = 1.85, cy = .1;
    box3(LX, cy, .06, 2.2, 1.6, .1, { a: a0, reg: 'cL' }); box3(RX, cy, .06, 2.2, 1.6, .1, { a: a0 * (NOW > K.b5_vua - .2 ? 1 : .35), dash: NOW > K.b5_vua - .2 ? undefined : [6, 6], reg: 'cR' });
    const tl0 = K.b5_neu + .2, big = (i, x, y) => ({ ok: NOW > tl0 + i * .06 });
    cells(25, 5, .4, LX, cy - .1, .14, (i, x, y) => { if (NOW < tl0 + i * .05) return null; const out = Math.abs(y - cy) > .8 - .02 || Math.abs(x - LX) > 1.1 - .02; const ov = NOW > K.b5_lon && out; return { a: .95, hot: ov ? (.6 + .4 * Math.sin(NOW * 12) ** 2) : 0, dash: out ? [3, 3] : undefined, fill: out ? .08 : .2, c: out && ov ? HOT : MINT }; });
    const tr = K.b5_vua + .1; cells(9, 3, .4, RX, cy, .14, (i, x, y) => { if (NOW < tr + i * .06) return null; return { a: .95, fill: .2 }; });
    stageEnd();
    if (NOW >= tB) { TX({ id: 'lab_cL', s: 'cache', x: CX + LX * CAM.s, y: P3(0, cy + .9, 0).y - 24, size: 34, t0: tB, w: 500, grp: 'lab' }); TX({ id: 'lab_cR', s: 'cache', x: CX + RX * CAM.s, y: P3(0, cy + .9, 0).y - 24, size: 34, t0: tB, w: 500, grp: 'lab' }); }
    if (NOW >= K.b5_ws) { TX({ id: 'lab_ws', s: 'working set', x: CX + LX * CAM.s, y: P3(0, cy - 1.3, 0).y + 40, size: 34, t0: K.b5_ws - .1, w: 500, grp: 'lab' }); }
    if (NOW >= K.b5_vua) { TX({ id: 'lab_ws2', s: 'working set', x: CX + RX * CAM.s, y: P3(0, cy - 1.3, 0).y + 40, size: 34, t0: K.b5_vua, w: 500, grp: 'lab' }); }
  }
  // bảng thông tin
  if (NOW < tB + .2) STACK(1000, [
    { id: 'u1', text: 'CHI PHÍ GIÁN TIẾP: cache', size: 44, t0: K.b5_cache - .3, w: 600 },
    { id: 'u2', text: 'Cache còn dữ liệu luồng cũ', size: 38, t0: K.b5_cache2, w: 500 },
    { id: 'u3', text: '→ cache miss', size: 52, t0: K.b5_miss - .35, roll: true, acc: true, rollD: .7, seed: 13 },
  ]);
  if (NOW >= tB - .1) STACK(1000, [
    { id: 'v1', text: 'working set > cache → có cache miss', size: 36, t0: K.b5_lon - .2, w: 500 },
    { id: 'v2', text: 'working set vừa cache → gần như không (lmbench)', lines: ['working set vừa cache →', 'gần như không (lmbench)'], size: 36, t0: K.b5_vua - .1, w: 500 },
  ]);
  CHROME();
}
// S6 · hai nhánh: cùng tiến trình / khác tiến trình
function S6() {
  TITLE(); const e = NOW - idx(6), kx = ss(seg(NOW, K.b6_con - .8, K.b6_con - .1)), CXs = CX - 4 * kx;   // CXs: bù lệch phối cảnh của cột phải để bbox mực hai cột có tâm 540
  CAM = { yaw: 0, pitch: 80, s: 110, cx: CXs, cy: 690, D: 9, tx: 0, ty: 0, tz: 0 }; WAVE = -1;
  stageBegin(); const yT = 1.55, yP = .1, yL = -1.25, LX = -1.8 * kx, RX = 1.8 * kx;   // một cột: ở tâm 540; trượt sang trái trước khi cột phải hiện
  const aL = A(NOW, idx(6) + .1, .5), aR = A(NOW, K.b6_con - .8, .6), kShare = A(NOW, K.b6_chung, .5);
  // trái: một tiến trình chứa hai luồng, một page table dùng chung
  box3(LX, yT, .06, 2.7, 1.0, .1, { a: aL * .7, dash: [6, 5], reg: 'procL' });
  [-.55, .55].forEach((dx, q) => dot3(LX + dx, yT, .25, .16, { a: aL, hot: q ? .7 : .2, fillA: .4 }));
  box3(LX, yP, .08, 1.7, .8, .14, { a: aL, reg: 'ptL', fill: .08, hot: seg(NOW, K.b6_khong, K.b6_khong + .3) * .6 });
  [-.55, .55].forEach(dx => line3([LX + dx, yT - .2, .2], [LX + dx * .4, yP + .4, .2], { a: .6 * kShare, glow: false }));
  box3(LX, yL, .08, 2.0, .7, .12, { a: aL, reg: 'tlbL', fill: .1 }); for (let i = 1; i < 6; i++) line3([LX - 1.0 + i * (2.0 / 6), yL - .35, .14], [LX - 1.0 + i * (2.0 / 6), yL + .35, .14], { a: .45 * aL, glow: false });
  // phải: hai tiến trình, mỗi cái một page table; TLB mờ rồi xoá hoặc giữ (ASID)
  const swapK = eio(seg(NOW, K.b6_con + .3, K.b6_con + 1.2)), tlbDim = seg(NOW, K.b6_dung - .1, K.b6_dung + .5), tlbErase = seg(NOW, K.b6_xoa, K.b6_xoa + .6), tlbBack = seg(NOW, K.b6_giu - .3, K.b6_giu + .5);
  box3(RX - .7, yT, .06, 1.25, 1.0, .1, { a: aR * .7, dash: [6, 5], reg: 'procR1' }); box3(RX + .7, yT, .06, 1.25, 1.0, .1, { a: aR * .7, dash: [6, 5], reg: 'procR2' });
  dot3(RX - .7, yT, .25, .16, { a: aR * (1 - .6 * swapK), hot: .2, fillA: .4 }); dot3(RX + .7, yT, .25, .16, { a: aR, hot: .7 * swapK, fillA: .4 });
  box3(RX - .7, yP, .08, 1.25, .8, .14, { a: aR * (1 - .6 * swapK), reg: 'ptR1', fill: .06 }); box3(RX + .7, yP, .08, 1.25, .8, .14, { a: aR * (.35 + .65 * swapK), reg: 'ptR2', fill: .1, hot: swapK * .5 });
  box3(RX, yL, .08, 2.0, .7, .12, { a: aR, reg: 'tlbR', fill: .1 * (1 - tlbDim), dash: tlbDim > .5 && tlbBack < 1 ? [4, 4] : undefined });
  for (let i = 1; i < 6; i++) { const x = RX - 1.0 + i * (2.0 / 6); const alive = tlbDim < .5 ? 1 : (tlbErase > 0 && tlbBack <= 0 ? 0 : (tlbBack > 0 ? tlbBack : .35)); const hotv = tlbDim > 0 && tlbDim < 1 ? 0 : 0; line3([x, yL - .35, .14], [x, yL + .35, .14], { a: .45 * aR * alive, glow: false, c: tlbBack > 0 ? HOT : MINT, dash: tlbDim > .5 && tlbBack <= 0 ? [3, 3] : undefined }); }
  if (tlbDim > 0 && tlbBack <= 0 && tlbErase <= 0) { [[RX - 1.0, yL - .35], [RX + 1.0, yL + .35]].forEach(([x, y]) => 0); line3([RX - .95, yL - .3, .16], [RX + .95, yL + .3, .16], { a: .7 * tlbDim, c: HOT, glow: false }); line3([RX - .95, yL + .3, .16], [RX + .95, yL - .3, .16], { a: .7 * tlbDim, c: HOT, glow: false }); }
  stageEnd();
  // nhãn trong sân khấu (≥ 30 px) đối xứng quanh 540
  const labY = k => P3(0, k, 0).y;
  if (aL > .5) { TX({ id: 'lbL1', s: 'page table', x: CXs + LX * CAM.s, y: labY(yP - .4) + 38, size: 34, t0: idx(6) + .4, w: 500, grp: 'lab' }); TX({ id: 'lbL2', s: 'TLB', x: CXs + LX * CAM.s, y: labY(yL - .35) + 38, size: 34, t0: idx(6) + .5, w: 500, grp: 'lab' }); }
  if (aR > .5) { TX({ id: 'lbR1', s: 'page table', x: CXs + RX * CAM.s, y: labY(yP - .4) + 38, size: 34, t0: K.b6_con, w: 500, grp: 'lab' }); TX({ id: 'lbR2', s: 'TLB', x: CXs + RX * CAM.s, y: labY(yL - .35) + 38, size: 34, t0: K.b6_tlb - .1, w: 500, grp: 'lab' }); }
  if (NOW >= K.b6_giu - .4) TX({ id: 'asid', s: 'ASID', x: CXs + RX * CAM.s, y: labY(yL - .35) + 82, size: 34, t0: K.b6_giu - .4, w: 600, mono: true, grp: 'lab', col: HOT });
  if (NOW >= K.b6_tlb) LOCK('lk6', CXs + RX * CAM.s - 150, labY(yL + .45) - 4, CXs + RX * CAM.s + 150, labY(yL - .45) + 4, K.b6_tlb - .05, { a: 1 - seg(NOW, K.b6_tlb + .6, K.b6_tlb + .85) });
  STACK(1000, [
    { id: 'w1', text: 'Cùng tiến trình: chung địa chỉ → không đổi page table', lines: ['Cùng tiến trình: chung địa chỉ', '→ không đổi page table'], size: 34, t0: K.b6_cung - .1, w: 500 },
    { id: 'w2', text: 'Khác tiến trình: TLB không còn đúng → xoá TLB, hoặc dùng ASID (một số phần cứng)', lines: ['Khác tiến trình: TLB không còn đúng', '→ xoá TLB, hoặc dùng ASID', '(một số phần cứng)'], size: 34, t0: K.b6_con - .1, w: 500 },
  ]); CHROME();
}
// S7 · trở lại hình đầu, kết luận
function S7() {
  TITLE(); ASSUME(idx(7) - .1); const e = NOW - idx(7), rot = NOW * .035;
  CAM = { yaw: lerp(-8, 6, ss(e / 9.8)), pitch: 60, s: lerp(56, 62, ss(e / 9.8)), cx: CX, cy: 580, D: 9, tx: 0, ty: 0, tz: 0 }; WAVE = -1;
  stageBegin(770); pad(NOW * .08);
  const hotc = .5 * Math.sin(NOW * 3) ** 2 * seg(NOW, K.b7_chua, K.b7_chua + .6);
  chip({ hot: { 0: hotc, 1: hotc, 2: hotc, 3: hotc } }); dotsRing(3.15, rot, { hotAll: seg(NOW, K.b7_40, K.b7_40 + .5) * .5 }); stageEnd();
  LOCK('lk7', 212, 430, 868, 745, idx(7) + .1, { a: 1 - seg(NOW, idx(7) + .8, idx(7) + 1.0) });
  STACK(764, [
    { id: 'x1', text: 'Chưa chắc nhanh hơn', size: 54, t0: K.b7_chua - .3, roll: true, acc: true, rollD: .75, seed: 17 },
    { id: 'x2', text: 'Chi phí tuỳ: phần cứng · khối lượng công việc', lines: ['Chi phí tuỳ: phần cứng ·', 'khối lượng công việc'], size: 32, t0: K.b7_chi, w: 500 },
    { id: 'x3', text: 'Bộ lập lịch CFS của Linux: tránh over-schedule để khỏi "trash the cache" (tài liệu kernel.org)', size: 34, t0: K.b7_bo - .8, w: 500 },
    { id: 'x4', text: '(Luồng cấp hệ điều hành; không bàn goroutine, async)', lines: ['(Luồng cấp hệ điều hành;', 'không bàn goroutine, async)'], size: 34, t0: K.b7_cfs + 1.1, w: 400 },
  ]); CHROME();
}
// S8 · outro: bệ tắt dần
function S8() {
  const e = NOW - idx(8), dim = 1 - ss(e / 1.6);
  CAM = { yaw: 10, pitch: 60, s: 60, cx: CX, cy: 560, D: 9, tx: 0, ty: 0, tz: 0 }; WAVE = -1;
  stageBegin(770); pad(NOW * .04, .35 + .65 * dim); chip({ a: .1 + .9 * dim }); stageEnd();
  PLATE('o', 180, 800, 720, 190, idx(8) - .1);
  TX({ id: 'o1', s: 'Follow kênh và ấn thích', x: CX, y: 886, size: 50, t0: K.b8_follow, d: .7, w: 600, grp: 'out' });
  TX({ id: 'o2', s: 'để không bỏ lỡ video mới!', x: CX, y: 956, size: 46, t0: K.b8_kenh + .8, d: .7, w: 600, grp: 'out' });
  PLATE('tts', 270, 1010, 540, 56, K.tts0 - .2); TX({ id: 'tts', s: 'Giọng đọc tạo bằng TTS (AI)', x: CX, y: 1048, size: 32, t0: K.tts0, w: 500, grp: 'out' });
  CHROME(dim * .6 + .4);
}
// ═════════ dàn cảnh: mặt phẳng quét (đường sáng từ trên xuống) ═════════
const SCN = [];
function frame(t) {
  NOW = t; BOX = []; MOVING_ = false; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.letterSpacing = '0px'; g.globalCompositeOperation = 'source-over'; BG();
  let drawn = false;
  for (let i = 1; i < SCN.length; i++) {
    const a = SCN[i].a - 0.4, b = SCN[i].a + 0.15;
    if (t >= a && t < b) {
      MOVING_ = true; const u = eio((t - a) / (b - a)), ey = lerp(200, 1500, u);
      const bx = BOX; g.save(); g.beginPath(); g.rect(0, ey, W, H); g.clip(); SCN[i - 1].fn(); g.restore();
      g.save(); g.beginPath(); g.rect(0, 0, W, ey); g.clip(); SCN[i].fn(); g.restore();
      g.save(); const gr = g.createLinearGradient(0, ey - 60, 0, ey + 4); gr.addColorStop(0, 'rgba(85,240,200,0)'); gr.addColorStop(1, 'rgba(85,240,200,.35)'); g.fillStyle = gr; g.fillRect(0, ey - 60, W, 64); g.fillStyle = rgba(HOT, .95); g.fillRect(0, ey, W, 2); g.restore(); drawn = true; break;
    }
  }
  if (!drawn) { let cur = SCN[0]; for (let i = 1; i < SCN.length; i++) if (t >= SCN[i].a + 0.15) cur = SCN[i]; cur.fn(); }
  SUB();
}
async function boot() {
  TL = await (await fetch('timeline.json')).json(); K = TL.K;
  await Promise.all(['400', '500', '600'].map(w => document.fonts.load(`${w} 40px CP`, 'Ag đồng ắằẳẵặấầẩẫậ ềểễệ ơờởỡợ ưừửữự ĐƠƯ'))); await document.fonts.load('500 30px JBM', 'ASID 0123');
  SCN.push({ a: 0, fn: S1 }, { a: idx(2), fn: S2 }, { a: idx(3), fn: S3 }, { a: idx(4), fn: S4 }, { a: idx(5), fn: S5 }, { a: idx(6), fn: S6 }, { a: idx(7), fn: S7 }, { a: idx(8), fn: S8 });
  buildEvents();
  window.DUR = TL.dur; window.SUBS = TL.cues; window.EV = EVL;
  window.TEXTS = t => { frame(t); return BOX.map(b => ({ ...b })); }; window.MOVING = t => { frame(t); return MOVING_; };
  window.render = t => { frame(t); }; window.render(0); window.READY = true;
}
function buildEvents() {
  const E = EVL; E.length = 0; const lock = (t, v = 1) => ev(t, 'lock', { v });
  const roll = (t0, d, n = 9) => { for (let i = 0; i < n; i++) ev(t0 + i * d / n, 'rtick', { p: i, v: .5 }); };
  // S1
  roll(K.b1_khong - .1, .75); lock(K.b1_khong - .1 + .75, 1.1); ev(K.b1_cpu + .15 + .5, 'servo', { v: .6 }); ev(K.b1_cpu + 1.25 + .5, 'servo', { v: .6 }); ev(K.b1_co, 'blip', { p: 79, v: .6 });
  ev(.6, 'scan', { v: .5 });
  // S2
  [12.0, 13.1, 14.2].forEach(t => { ev(t + .45, 'servo', { v: .7 }); ev(t + .5, 'clack', { v: .6 }); });
  roll(K.b2_ctx - .2, .4); ev(K.b2_ctx - .1, 'glitch', { v: 1 }); lock(K.b2_ctx - .2 + .4, 1.3);
  // S3
  lock(idx(3) + .32, .9); ev(K.b3_luu - .45, 'servo', { v: .9 }); ev(K.b3_luu + 1.0, 'clack', { v: 1 }); ev(K.b3_luu + 1.0, 'lock', { v: .7 }); ev(K.b3_vitri + .1, 'blip', { p: 84, v: .9 }); ev(K.b3_nap + .05, 'servo', { v: .7 }); ev(K.b3_nap + .85, 'clack', { v: .8 }); ev(K.b3_moi + .5, 'servo', { v: .6 });
  // S4
  roll(K.b4_truc - .35, .4); lock(K.b4_truc - .35 + .4, 1.1); ev(K.b4_hdh - .2, 'low', { v: 1 }); ev(K.b4_cpu, 'blip', { p: 72, v: .5 });
  // S5
  lock(idx(5) + .28, 1.2); ev(K.b5_cache - .1, 'servo', { v: .7 }); for (let i = 0; i < 10; i++) ev(K.b5_cache2 + .1 + i * .08, 'tick', { p: 60 + i, v: .4 });
  ev(K.b5_moi + .7, 'thud', { v: .8 }); ev(K.b5_nap + .7, 'tick', { p: 70, v: .5 }); ev(K.b5_nap + 1.45, 'clack', { v: .8 });
  roll(K.b5_miss - .35, .7); lock(K.b5_miss - .35 + .7, 1.1);
  for (let i = 0; i < 25; i += 2) ev(K.b5_neu + .2 + i * .05, 'tick', { p: 56 + i * .4, v: .25 }); ev(K.b5_lon + .05, 'thud', { v: 1 }); ev(K.b5_miss2, 'blip', { p: 70, v: .5 });
  for (let i = 0; i < 9; i++) ev(K.b5_vua + .1 + i * .06, 'tick', { p: 66 + i, v: .3 });
  // S6
  ev(K.b6_chung + .3, 'clack', { v: .6 }); ev(K.b6_con + .3, 'servo', { v: .7 }); ev(K.b6_con + 1.15, 'clack', { v: .8 }); lock(K.b6_tlb - .05 + .22, .9); ev(K.b6_dung, 'snap', { v: .9 }); ev(K.b6_xoa + .1, 'snap', { v: 1 }); ev(K.b6_giu, 'blip', { p: 86, v: .9 });
  // S7
  lock(idx(7) + .32, 1.0); roll(K.b7_chua - .3, .75); lock(K.b7_chua - .3 + .75, 1.3); ev(K.b7_chi, 'tick', { p: 66, v: .5 }); ev(K.b7_bo - .8, 'tick', { p: 68, v: .5 }); ev(K.b7_cfs + 1.1, 'tick', { p: 70, v: .5 });
  // S8
  ev(K.beat8, 'blip', { p: 88, v: .8 }); ev(K.beat8 + .3, 'powerdown', { v: 1 });
  for (let i = 2; i <= 8; i++) { const t = K['beat' + i] - .3; if (!TL.sil.some(([a, b]) => t > a - .4 && t < b + .02)) ev(t, 'scan', { v: .7 }); }
  const cue = (n, t) => E.push({ t, type: 'cue', name: n }); for (let i = 2; i <= 8; i++) cue('b' + i, K['beat' + i]);
  E.sort((a, b) => a.t - b.t);
}
boot();
