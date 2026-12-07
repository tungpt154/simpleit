// film.js — SEC-10 "Vì sao không nên để API Key trong frontend?" · Lemo-Opuscar · instruction-manual · 1080×1920 · 30 fps
// Một tờ giấy dài (hàng cách nhau 2000 px); camera 2D chỉ tilt/push. Mọi mốc từ timeline.json; code/kết quả từ onscreen.json (onscreen_sec10.py); chữ từ text.vi.json.
// render(t) thuần theo t.
const J = async f => (await fetch(f)).json();
const [TL, ON, TX] = await Promise.all([J('timeline.json'), J('onscreen.json'), J('text.vi.json')]);
const K = TL.K, H = TL.H, DUR = TL.dur;
await Promise.all([document.fonts.load('500 40px IN'), document.fonts.load('700 96px IN'), document.fonts.load('600 30px IN'), document.fonts.load('500 34px JBM')]);
const W = 1080, HT = 1920, ROWH = 2000, C30 = Math.cos(Math.PI / 6), S30 = .5;
const INK = '#1E1D1B', PAPER = '#F4F1EA', PW = '#FBFAF6', RED = '#D23A2E', BLUE = '#2C66AC', LW = 2.6;
const COL = { w: { t: '#FFFFFF', l: '#ECE8DF', r: '#DCD7CC' }, y: { t: '#F7D35A', l: '#F2C230', r: '#DEAA1F' }, g: { t: '#CFCBC2', l: '#B5B1A8', r: '#9C988F' }, m: { t: '#D9D7D1', l: '#BDBAB3', r: '#A3A099' } };
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), sm = x => { x = cl(x); return x * x * (3 - 2 * x); }, io = x => { x = cl(x); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const lerp = (a, b, x) => a + (b - a) * x, seg = (t, a, b) => cl((t - a) / (b - a));
const al = (t, a, b, fi = .22, fo = .2) => (t < a || t > b) ? 0 : Math.min(1, (t - a) / fi) * Math.min(1, (b - t) / fo);
const settle = (x) => { x = cl(x); return x < 1 ? 1 - Math.pow(1 - x, 3) + Math.sin(x * Math.PI) * .03 * (1 - x) : 1; };

// ---------------------------------------------------------------- camera (hàng giấy)
const ROWS = [ [0, 0], [K.h1, 1], [K.h2_from, 2], [K.h3_from, 3], [K.h4_from, 4], [K.h5_from, 5], [K.h6_from, 6], [K.h7_from, 7], [K.h8 - .35, 8], [K.h9_from, 9] ];
const TRANS = [[K.h1 - .02, K.h1 + .3, 0, 1], [K.h2_from, K.h2, 1, 2], [K.h3_from, K.h3, 2, 3], [K.h4_from, K.h4, 3, 4], [K.h5_from, K.h5, 4, 5], [K.h6_from, K.h6, 5, 6], [K.h7_from, K.h7, 6, 7], [K.h8 - .35, K.h8, 7, 8], [K.h9_from, K.h9 + .1, 8, 9]];
function camY(t) { let r = 0, y = 0; for (const [a, b, r0, r1] of TRANS) { if (t >= b) y = r1 * ROWH; else if (t >= a) return lerp(r0, r1, io((t - a) / (b - a))) * ROWH; } return y; }
const moving = t => TRANS.some(([a, b]) => t > a && t < b);
const pushK = t => 1 + .028 * sm(seg(t, .4, K.h1)) ;   // hook: push ≤ 3 %
const viewT = t => { const k = t < K.h1 + .5 ? pushK(t) : 1; return { k, cy: camY(t) }; };

// ---------------------------------------------------------------- bbox ghi nhận
let REC = null, CUR = null;
const ext = (x, y) => { if (CUR) { CUR.x0 = Math.min(CUR.x0, x); CUR.y0 = Math.min(CUR.y0, y); CUR.x1 = Math.max(CUR.x1, x); CUR.y1 = Math.max(CUR.y1, y); } };
function grp(id, row, a, fn, o = {}) { if (a <= .001) return; const prev = CUR; CUR = { id, row, x0: 1e9, y0: 1e9, x1: -1e9, y1: -1e9, a, ...o }; fn(); if (REC && CUR.x1 > CUR.x0) REC.push(CUR); CUR = prev; }

// ---------------------------------------------------------------- hình đẳng cự
const pr = (v, x, y, z) => [v.cx + (x - z) * C30 * v.s, v.cy + (x + z) * S30 * v.s - y * v.s];
function path(g, pts, close = true) { g.beginPath(); pts.forEach((p, i) => { i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]); ext(p[0], p[1]); }); if (close) g.closePath(); }
function poly(g, pts, fill, stroke = true, lw = LW) { path(g, pts); if (fill) { g.fillStyle = fill; g.fill(); } if (stroke) { g.lineWidth = lw; g.strokeStyle = INK; g.lineJoin = 'round'; g.stroke(); } }
function box(g, v, x0, y0, z0, w, h, d, c = COL.w) {
  const P = (x, y, z) => pr(v, x, y, z);
  poly(g, [P(x0, y0, z0 + d), P(x0 + w, y0, z0 + d), P(x0 + w, y0 + h, z0 + d), P(x0, y0 + h, z0 + d)], c.l);
  poly(g, [P(x0 + w, y0, z0), P(x0 + w, y0, z0 + d), P(x0 + w, y0 + h, z0 + d), P(x0 + w, y0 + h, z0)], c.r);
  poly(g, [P(x0, y0 + h, z0), P(x0 + w, y0 + h, z0), P(x0 + w, y0 + h, z0 + d), P(x0, y0 + h, z0 + d)], c.t);
}
const line3 = (g, v, a, b, lw = LW) => { const p = pr(v, ...a), q = pr(v, ...b); path(g, [p, q], false); g.lineWidth = lw; g.strokeStyle = INK; g.lineCap = 'round'; g.stroke(); };
function dashed(g, pts, lw = 2.4, dash = [2, 9], col = INK) { g.save(); g.setLineDash(dash); g.lineCap = 'round'; path(g, pts, false); g.lineWidth = lw; g.strokeStyle = col; g.stroke(); g.restore(); }
function rrect(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); ext(x, y); ext(x + w, y + h); }
// mũi tên phẳng nằm trên mặt đất (XZ) từ a tới b
function groundArrow(g, v, y, a, b, sw = 5, hl = 18, hw = 14, fill = '#FFFFFF') {
  let dx = b[0] - a[0], dz = b[1] - a[1]; const L = Math.hypot(dx, dz); dx /= L; dz /= L; const nx = -dz, nz = dx;
  const hb = [b[0] - dx * hl, b[1] - dz * hl], P = (x, z) => pr(v, x, y, z);
  poly(g, [P(a[0] + nx * sw, a[1] + nz * sw), P(hb[0] + nx * sw, hb[1] + nz * sw), P(hb[0] + nx * hw, hb[1] + nz * hw), P(b[0], b[1]), P(hb[0] - nx * hw, hb[1] - nz * hw), P(hb[0] - nx * sw, hb[1] - nz * sw), P(a[0] - nx * sw, a[1] - nz * sw)], fill);
}
// nét ✗ / ✓ vẽ bằng nét
function crossMark(g, x, y, r, a = 1, col = RED) { g.save(); g.globalAlpha *= a; g.lineCap = 'round'; g.lineWidth = r * .26; g.strokeStyle = col; path(g, [[x - r, y - r], [x + r, y + r]], false); g.stroke(); path(g, [[x + r, y - r], [x - r, y + r]], false); g.stroke(); g.restore(); }
function tickMark(g, x, y, r, a = 1, col = BLUE) { g.save(); g.globalAlpha *= a; g.lineCap = 'round'; g.lineJoin = 'round'; g.lineWidth = r * .26; g.strokeStyle = col; path(g, [[x - r, y], [x - r * .3, y + r * .8], [x + r, y - r * .8]], false); g.stroke(); g.restore(); }

// chìa khoá: hình trong mặt phẳng XY (z cố định), đẩy khối theo z. (x,y,z) = đầu mũi chìa; u hướng +x, v hướng +y
function keyShape(g, v, x, y, z, col = COL.y, ks = 1, ex = 3) {
  const P = (u, w, zz) => pr(v, x + u * ks, y + w * ks, zz);
  const pathAt = zz => { const p = new Path2D(); const circ = (cu, cv, r, ccw) => { const n = 28; for (let i = 0; i <= n; i++) { const a = (ccw ? -1 : 1) * i / n * Math.PI * 2; const q = P(cu + Math.cos(a) * r, cv + Math.sin(a) * r, zz); i ? p.lineTo(q[0], q[1]) : p.moveTo(q[0], q[1]); ext(q[0], q[1]); } p.closePath(); };
    const rect = (u0, v0, u1, v1) => { const a = [P(u0, v0, zz), P(u1, v0, zz), P(u1, v1, zz), P(u0, v1, zz)]; a.forEach((q, i) => { i ? p.lineTo(q[0], q[1]) : p.moveTo(q[0], q[1]); ext(q[0], q[1]); }); p.closePath(); };
    circ(0, 40, 10.5, false); rect(-2.6, 0, 2.6, 32); rect(2.6, 0, 8, 6); rect(2.6, 12, 7, 17); circ(0, 40, 4, true); return p; };
  const n = 4, back = z - ex;
  g.lineJoin = 'round'; g.lineWidth = LW * 2; g.strokeStyle = INK;
  for (let i = 0; i <= n; i++) g.stroke(pathAt(back + ex * i / n));
  g.fillStyle = col.r; for (let i = 0; i < n; i++) g.fill(pathAt(back + ex * i / n), 'nonzero');
  const f = pathAt(z); g.fillStyle = col.t; g.fill(f, 'nonzero'); g.lineWidth = LW; g.stroke(f);
  // hạt kim loại: vệt sáng nhẹ trên vai
}
// khối tệp app.js (tấm dày) tâm (cx,cz) đáy y
function fileSlab(g, v, cx, y, cz, slot = true, c = COL.w) { const w = 40, d = 52, h = 4; box(g, v, cx - w / 2, y, cz - d / 2, w, h, d, c);
  for (let i = 0; i < 4; i++) { line3(g, v, [cx - w / 2 + 6, y + h, cz - d / 2 + 10 + i * 9], [cx + w / 2 - 6 - (i % 2) * 8, y + h, cz - d / 2 + 10 + i * 9], 1.6); }
  if (slot) { const sl = [pr(v, cx - 5.5, y + h, cz - 1.7), pr(v, cx + 5.5, y + h, cz - 1.7), pr(v, cx + 5.5, y + h, cz + 1.7), pr(v, cx - 5.5, y + h, cz + 1.7)]; poly(g, sl, INK, false); } }
function server(g, v, cx, y, cz, lv = 3, c = COL.w) { const w = 28, d = 28, hh = 17; for (let i = 0; i < lv; i++) { box(g, v, cx - w / 2, y + i * hh, cz - d / 2, w, hh - 1.5, d, c);
    for (let k = 0; k < 3; k++) line3(g, v, [cx - w / 2 + 4, y + i * hh + 4 + k * 3.4, cz + d / 2], [cx - w / 2 + 17, y + i * hh + 4 + k * 3.4, cz + d / 2], 1.6);
    const L = pr(v, cx + w / 2 - 5, y + i * hh + 8, cz + d / 2); g.beginPath(); g.arc(L[0], L[1], 3.6, 0, 7); g.fillStyle = '#fff'; g.fill(); g.lineWidth = 1.8; g.stroke(); ext(L[0] - 4, L[1] - 4); ext(L[0] + 4, L[1] + 4); }
  const top = y + lv * hh - 1.5, sl = [pr(v, cx - 6, top, cz - 1.5), pr(v, cx + 6, top, cz - 1.5), pr(v, cx + 6, top, cz + 1.5), pr(v, cx - 6, top, cz + 1.5)]; poly(g, sl, INK, false); return { top, slot: [cx, top, cz] }; }
function laptop(g, v, cx, y, cz, c = COL.w) { const w = 44, d = 32; box(g, v, cx - w / 2, y, cz - d / 2, w, 3, d, c);
  box(g, v, cx - w / 2, y + 3, cz - d / 2, w, 29, 2.6, c);
  const s = [pr(v, cx - w / 2 + 4, y + 7, cz - d / 2 + 2.6), pr(v, cx + w / 2 - 4, y + 7, cz - d / 2 + 2.6), pr(v, cx + w / 2 - 4, y + 29, cz - d / 2 + 2.6), pr(v, cx - w / 2 + 4, y + 29, cz - d / 2 + 2.6)]; poly(g, s, PW, true, 1.8);
  return { screen: pr(v, cx, y + 18, cz - d / 2 + 2.6) }; }
function crate(g, v, cx, y, cz, front = true, part = 0) { const w = 64, d = 50, h = 26;   // part 0 = lưng + đáy, 1 = thành trước
  if (part === 0) { box(g, v, cx - w / 2, y, cz - d / 2, w, 3, d, COL.w); box(g, v, cx - w / 2, y + 3, cz - d / 2, w, h, 3, COL.w); box(g, v, cx - w / 2, y + 3, cz - d / 2, 3, h, d, COL.w); }
  else { box(g, v, cx - w / 2, y + 3, cz + d / 2 - 3, w, h * .8, 3, COL.w); box(g, v, cx + w / 2 - 3, y + 3, cz - d / 2, 3, h * .8, d, COL.w); } }
function envelope(g, v, cx, y, cz) { const w = 15, d = 10; box(g, v, cx - w / 2, y, cz - d / 2, w, 1.4, d, COL.w); const t = y + 1.4; line3(g, v, [cx - w / 2, t, cz - d / 2], [cx, t, cz], 1.5); line3(g, v, [cx + w / 2, t, cz - d / 2], [cx, t, cz], 1.5); }
// người không mặt (đứng 3/4), tay ở bên phải bấm
function person(g, v, cx, cz, press = 0) {
  const P = (x, y, z) => pr(v, cx + x, y, cz + z), cap = (a, b, ra, rb, p) => { const A = P(...a), B = P(...b), s = v.s, dx = B[0] - A[0], dy = B[1] - A[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L, r1 = ra * s, r2 = rb * s;
    p.moveTo(A[0] + nx * r1, A[1] + ny * r1); p.lineTo(B[0] + nx * r2, B[1] + ny * r2); p.lineTo(B[0] - nx * r2, B[1] - ny * r2); p.lineTo(A[0] - nx * r1, A[1] - ny * r1); p.closePath(); p.moveTo(A[0] + r1, A[1]); p.arc(A[0], A[1], r1, 0, 7); p.moveTo(B[0] + r2, B[1]); p.arc(B[0], B[1], r2, 0, 7); ext(A[0] - r1, A[1] - r1); ext(A[0] + r1, A[1] + r1); ext(B[0] - r2, B[1] - r2); ext(B[0] + r2, B[1] + r2); };
  const part = (list, fill) => { const p = new Path2D(); list.forEach(a => cap(...a, p)); g.lineWidth = LW * 2; g.strokeStyle = INK; g.lineJoin = 'round'; g.stroke(p); g.fillStyle = fill; g.fill(p); };
  const wr = [14 + press * 3, 104 - press * 4, 8]; // cổ tay
  part([[[2, 6, -6], [3, 44, -7], 5, 4.6], [[3, 44, -7], [4, 86, -6], 4.6, 6.4]], COL.m.r.replace('#A3A099', '#9C988F'));   // chân sau
  part([[[2, 6, 7], [6, 46, 8], 5.2, 4.8], [[6, 46, 8], [4, 90, 6], 4.8, 7]], '#6B6862');                                     // chân trước
  part([[[4, 92, 0], [4, 130, 0], 11, 11.5]], '#CFCBC2');                                                                  // thân
  part([[[6, 124, 9], [10, 108, 12], 4.6, 4.2], [[10, 108, 12], wr, 4.2, 3.6]], '#CFCBC2');                                   // tay trước
  const hd = P(5, 152, 0); g.beginPath(); g.arc(hd[0], hd[1], 10.2 * v.s, 0, 7); g.fillStyle = '#FFFFFF'; g.lineWidth = LW; g.strokeStyle = INK; g.fill(); g.stroke(); ext(hd[0] - 10 * v.s, hd[1] - 10 * v.s); ext(hd[0] + 10 * v.s, hd[1] + 10 * v.s);
  g.beginPath(); g.arc(hd[0] - 1, hd[1] - 3, 10.6 * v.s, Math.PI * 1.05, Math.PI * 1.95); g.lineWidth = 7; g.stroke();
  const wp = P(...wr); const hp = new Path2D(); hp.arc(wp[0], wp[1], 3.4 * v.s, 0, 7); g.fillStyle = '#FFFFFF'; g.lineWidth = LW; g.fill(hp); g.stroke(hp); ext(wp[0] - 12, wp[1] - 12); ext(wp[0] + 12, wp[1] + 12); }

// ---------------------------------------------------------------- chữ
const TXT = [], measC = document.createElement('canvas').getContext('2d');
const FONT = (o) => `${o.wt || 500} ${o.size}px ${o.font === 'M' ? 'JBM' : 'IN'}`;
function ink(o, s) { measC.font = FONT(o); measC.letterSpacing = o.font === 'M' ? '.4px' : '0px'; const m = measC.measureText(s); return { abl: m.actualBoundingBoxLeft, abr: m.actualBoundingBoxRight, asc: m.actualBoundingBoxAscent, dsc: m.actualBoundingBoxDescent, w: m.width }; }
function T(id, row, key, x, y, size, t0, t1, o = {}) {
  if (row === 0 && t0 === 0) t0 = -1;
  const raw = typeof key === 'string' ? (TX[key] ?? key) : key, lines = Array.isArray(raw) ? raw : [raw];
  const e = { id, row, rev: o.rev, lines, x, y, size, t0, t1, wt: o.wt || 500, font: o.font, col: o.col || INK, align: o.align || 'c', pitch: o.pitch || Math.round(size * 1.32), fi: o.fi ?? .22, fo: o.fo ?? .2, grp: o.grp || 'txt', hl: o.hl, ctr: o.align === 'l' ? 0 : 540 };
  if (o.ctrx != null) e.ctr = o.ctrx;
  TXT.push(e); return e; }
function layoutT(e) { const ms = e.lines.map(s => ink(e, s)); e._ms = ms;
  if (e.align === 'l') { e.xs = e.lines.map(() => e.x); } else e.xs = ms.map(m => e.x - (m.abr - m.abl) / 2);
  const x0 = Math.min(...e.xs.map((x, i) => x - ms[i].abl)), x1 = Math.max(...e.xs.map((x, i) => x + ms[i].abr)); e.box = [x0, e.y - Math.max(...ms.map(m => m.asc)), x1, e.y + (e.lines.length - 1) * e.pitch + Math.max(...ms.map(m => m.dsc))]; }
function drawT(g, e, t, a0 = 1) { const a = al(t, e.t0, e.t1, e.fi, e.fo) * a0; if (a <= 0) return; g.save(); g.globalAlpha *= a; g.font = FONT(e); g.letterSpacing = e.font === 'M' ? '.4px' : '0px'; g.textBaseline = 'alphabetic'; g.textAlign = 'left';
  if (e.hl) { const hh = e.hl(t); if (hh > 0) { const m = e._ms[e.hlLine || 0], yy = e.y + (e.hlLine || 0) * e.pitch; g.fillStyle = '#F7D35A'; g.globalAlpha *= hh; g.fillRect(e.xs[e.hlLine || 0] - e._ms[e.hlLine || 0].abl - 10, yy - e.size * .86, m.abl + m.abr + 20, e.size * 1.2); g.globalAlpha /= hh; } }
  g.fillStyle = e.col; e.lines.forEach((s, i) => g.fillText(e.rev ? s.slice(0, e.rev(t)) : s, e.xs[i], e.y + i * e.pitch)); g.restore(); }
// bao đè: khung nét đứt / khung mực quanh tập chữ
function frame(g, es, t, pad, dash, a0 = 1, fill = null) { const a = Math.max(...es.map(e => al(t, e.t0, e.t1, e.fi, e.fo))) * a0; if (a <= 0) return; const x0 = Math.min(...es.map(e => e.box[0])) - pad, y0 = Math.min(...es.map(e => e.box[1])) - pad, x1 = Math.max(...es.map(e => e.box[2])) + pad, y1 = Math.max(...es.map(e => e.box[3])) + pad;
  g.save(); g.globalAlpha *= a; rrect(g, x0, y0, x1 - x0, y1 - y0, 14); if (fill) { g.fillStyle = fill; g.fill(); } g.lineWidth = 2.6; g.strokeStyle = INK; if (dash) g.setLineDash([12, 9]); g.stroke(); g.restore(); return [x0, y0, x1, y1]; }

// ---------------------------------------------------------------- vòng kính lúp
function lens(g, row, id, cx, cy, r, a, inner) { grp(id, row, a, () => { g.save(); g.globalAlpha *= a; g.beginPath(); g.arc(cx, cy, r, 0, 7); g.fillStyle = PW; g.fill(); g.lineWidth = 3.4; g.strokeStyle = INK; g.stroke(); ext(cx - r, cy - r); ext(cx + r, cy + r); g.restore(); }, { cont: true });
  g.save(); g.globalAlpha *= a; inner && inner(); g.restore(); }
const ring = (g, row, id, x, y, r, a) => grp(id, row, a, () => { g.save(); g.globalAlpha *= a; g.beginPath(); g.arc(x, y, r, 0, 7); g.lineWidth = 2.8; g.strokeStyle = INK; g.stroke(); ext(x - r, y - r); ext(x + r, y + r); g.restore(); });

// ================================================================ định nghĩa chữ
const L = (key, ...ls) => { assert(ls.join(' ') === TX[key], 'ngắt dòng sai ' + key); return ls; };
function assert(c, m) { if (!c) throw new Error(m); }
const mono = { font: 'M', align: 'l' };
const monoX = (lines, size = 34) => 540 - Math.max(...lines.map(s => ink({ size, font: 'M' }, s).abr)) / 2;
const win = (a, b) => ({ t0: a, t1: b });
const KEY = ON.key;
// ---- hàng 0
{ const e = T('code_bad', 0, ON.code_bad, monoX(ON.code_bad), 862, 34, 0, K.h1, { ...mono, pitch: 44, fi: .01, fo: .25, grp: 'code' }); e.hlLine = 1; e.hl = t => t < .15 ? 0 : (.25 + .75 * al(t, K.key_say - .2, K.key_say + 1.6, .25, .9)); }
T('lbl_js_bad', 0, 'lbl_js_bad', 540, 1170, 30, 0, K.h1, { fi: .01, fo: .25 });
T('stamp_fake', 0, 'stamp_fake', 540, 312, 32, 0, K.h1, { wt: 600, fi: .01, fo: .25 });
T('cap_user_read', 0, 'cap_user_read', 540, 385, 30, 0, K.h1, { fi: .01, fo: .25 });
T('file_name', 0, 'file_name', 540, 636, 30, 0, K.h1, { wt: 600, font: 'M', fi: .01, fo: .25 });
// ---- hàng 1
const r1a = [K.h1 + .1, H.b2_lens - .05], r1l = [H.b2_lens + .3, K.h2_from + .1], r1 = [K.h1 + .1, K.h2_from + .1];
const v1 = { cx: 520, cy: 700, s: 2.8 }, SRV1 = [-60, -10], LAP1 = [85, 30];
T('lbl_srv', 1, 'lbl_srv', pr(v1, SRV1[0], 0, SRV1[1])[0], 684, 32, K.h1 + .3, H.b2_lens - .05, { ctrx: 0 });
T('lbl_pc', 1, 'lbl_pc', pr(v1, LAP1[0], 0, LAP1[1])[0], 980, 32, K.h1 + .3, H.b2_lens - .05, { ctrx: 0 });
T('lbl_dl', 1, 'lbl_dl', 540, 1062, 34, K.h1 + .3, H.b2_lens - .05);
T('lbl_net', 1, 'lbl_net', 540, 1128, 32, H.b2_net, H.b2_lens - .05, { pitch: 42, fi: .1, fo: .1 }); TXT[TXT.length - 1].lines = L('lbl_net', 'Network trong DevTools: xem', 'request/response');
T('src_mdn', 1, 'src_mdn', 540, 1226, 30, H.b2_net, H.b2_lens - .05, { fi: .1, fo: .1 });
T('code_regex', 1, ON.code_regex, monoX(ON.code_regex), 668, 34, H.b2_lens + .3, r1[1], { ...mono, pitch: 44, grp: 'code' });
{ const e = T('res_regex', 1, ON.res_regex, 540, 880, 34, H.b2_res, r1[1], { font: 'M', wt: 600, grp: 'code' }); e.hl = t => al(t, H.b2_res, r1[1], .25, .3); e.hlLine = 0; }
T('chip_fake_prefix', 1, 'chip_fake_prefix', 540, 1137, 30, H.b2_res, r1[1], { grp: 'chip' });
// ---- hàng 2
const r2 = [K.h2 - .1, K.h3_from + .1];
T('cite_title', 2, 'cite_title', 540, 440, 36, H.b3_title, r2[1], { wt: 700 });
T('cite_body', 2, 'cite_body', 540, 500, 34, H.b3_body, r2[1], { pitch: 44 }); TXT[TXT.length - 1].lines = L('cite_body', 'Secret (gồm API key) không nằm trong', 'mã nguồn hoặc build artifact');
T('inf_note', 2, 'inf_note', 540, 652, 32, H.b3_inf, r2[1], { pitch: 42 }); TXT[TXT.length - 1].lines = L('inf_note', 'File JavaScript gửi đi = build', 'artifact: suy luận');
T('ref_cwe', 2, 'ref_cwe', 540, 778, 30, H.b3_cwe, r2[1]);
// ---- hàng 3
const r3a = [K.h3, K.b4b + .1], r3 = [K.h3, K.h4_from + .1], r3b = [K.b4b + .3, K.h4_from + .1];
T('lbl_key_server', 3, 'lbl_key_server', 540, 342, 36, H.b4_lbl, K.b4b, { wt: 600 });
T('code_good', 3, ON.code_good, monoX(ON.code_good), 852, 34, H.b4_code, K.b4b, { ...mono, pitch: 44, grp: 'code' });
T('cap_env', 3, 'cap_env', 540, 1066, 30, H.b4_env, K.b4b, { pitch: 40 }); TXT[TXT.length - 1].lines = L('cap_env', 'Ví dụ: biến môi trường,', 'kho quản lý secret');
const X4 = [310, 540, 798];
T('chain_pc', 3, 'chain_pc', X4[0], 685, 30, K.b4b + .4, r3[1], { ctrx: 0 }); T('chain_srv', 3, 'chain_srv', X4[1], 685, 30, K.b4b + .4, r3[1], { ctrx: 0 }); T('chain_svc', 3, 'chain_svc', X4[2], 685, 30, K.b4b + .4, r3[1], { ctrx: 0 });
T('lbl_new_file', 3, 'lbl_new_file', 540, 842, 32, H.b4b_new, r3[1]);
T('res_good', 3, ON.res_good, 540, 906, 34, H.b4b_new, r3[1], { font: 'M', grp: 'code' });
// ---- hàng 4
const r4 = [K.h4, K.h5_from + .1];
T('need_server', 4, 'need_server', 540, 440, 36, H.b5_need, r4[1], { pitch: 46 }); TXT[TXT.length - 1].lines = L('need_server', 'Server cũng cần: kiểm tra quyền', '+ giới hạn số lần gọi');
T('src_owasp5', 4, 'src_owasp5', 540, 1248, 30, H.b5_src, r4[1]);
const codesStr = ON.res_codes, cuts = [4, 9, 14, 20];
T('res_codes', 4, codesStr, 540, 1100, 34, H.b5_res[0], r4[1], { font: 'M', grp: 'code', fi: .02, rev: t => cuts.reduce((n, c, i) => t >= H.b5_res[i] ? c : n, 0) });
T('lbl_limit', 4, 'lbl_limit', 540, 1202, 30, H.b5_lim, r4[1]);
// ---- hàng 5
const r5 = [K.h5, K.h6_from + .1], XC = [345, 735];
T('card_public', 5, 'card_public', XC[0], 668, 32, H.b6_l, r5[1], { pitch: 42, ctrx: 0 }); TXT[TXT.length - 1].lines = L('card_public', 'Một số dịch vụ:', 'key công khai,', 'quyền hẹp');
T('card_secret', 5, 'card_secret', XC[1], 668, 32, H.b6_r, r5[1], { pitch: 42, ctrx: 0 }); TXT[TXT.length - 1].lines = L('card_secret', 'Key bí mật (secret):', 'không được', 'công khai');
T('read_docs', 5, 'read_docs', 540, 1010, 34, H.b6_book, r5[1]);
T('limit_neq', 5, 'limit_neq', 540, 1110, 36, H.b6_neq, r5[1], { wt: 600 });
// ---- hàng 6
const r6 = [K.h6, K.h7_from + .1];
T('rm_not_enough', 6, 'rm_not_enough', 540, 436, 36, H.b7_rm, K.b7b, { wt: 600 });
T('old_copy', 6, 'old_copy', 540, 948, 32, H.b7_old, K.b7b, { pitch: 42 }); TXT[TXT.length - 1].lines = L('old_copy', 'Bản cũ có thể đã bị', 'tải (suy luận)');
T('commit_note', 6, 'commit_note', 540, 1120, 30, H.b7_commit, K.b7b);
T('revoke', 6, 'revoke', 540, 436, 36, H.b7_rev, r6[1], { wt: 600 });
T('src_revoke', 6, 'src_revoke', 540, 1120, 30, H.b7_src, r6[1]);
// ---- hàng 7
const r7 = [K.h7, K.h8 - .3];
T('sum_secret', 7, 'sum_secret', 540, 447, 40, H.b8_sec, r7[1], { wt: 700 });
T('sum_not_file', 7, 'sum_not_file', 540, 508, 32, H.b8_not, r7[1]);
// ---- hàng 8
const r8 = [K.h8, K.h9_from + .1];
T('opinion', 8, 'opinion', 540, 705, 40, H.b8_op, r8[1], { pitch: 52 }); TXT[TXT.length - 1].lines = L('opinion', 'Theo mình: key này có', 'được phép công khai', 'không?');
// ---- chân trang "Ví dụ giả định" (rows 1–7), hàng 8 và 9
const FOOT = [[1, K.h1 + .3, K.h2_from + .1], [2, K.h2 + .1, K.h3_from + .1], [3, K.h3 + .1, K.h4_from + .1], [4, K.h4 + .1, K.h5_from + .1], [5, K.h5 + .1, K.h6_from + .1], [6, K.h6 + .1, K.h7_from + .1]];
FOOT.forEach(([r, a, b]) => T('stamp_foot' + r, r, 'stamp_fake', 540, 1304, 30, a, b, { grp: 'stamp', wt: 600 }));
T('stamp_fake8', 7, 'stamp_fake8', 540, 1304, 30, K.h7 + .1, K.h8 - .3, { grp: 'stamp', wt: 600 }); T('stamp_fake8b', 8, 'stamp_fake8', 540, 1304, 30, K.h8 + .1, K.h9_from + .1, { grp: 'stamp', wt: 600 });
T('stamp_fake9', 9, 'stamp_fake8', 540, 1250, 30, K.h9 + .1, DUR, { grp: 'stamp', wt: 600 });
T('tts_label', 9, 'tts_label', 540, 1304, 30, K.h9 + .2, DUR, { grp: 'stamp' });
// ---- số bước (góc trên trái, in trên giấy, di chuyển cùng trang)
const STEP = [[1, 1, K.h1 + .12], [2, 2, K.h2 - .2], [3, 3, K.h3], [4, 4, K.h4], [5, 5, K.h5], [6, 6, K.h6], [7, 7, K.h7]];
const stepRow = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7 };
TXT.forEach(layoutT);
{ const rc = TXT.find(e => e.id === 'res_codes'), pre = ink(rc, codesStr.slice(0, 16)).w, w3 = ink(rc, '429').w, d = T('lbl_denied', 4, 'lbl_denied', rc.xs[0] + pre + w3 / 2, 1152, 32, H.b5_res[3], r4[1], { ctrx: 0 }); layoutT(d); }
// ================================================================ vẽ từng hàng
const PX = (g, f) => f;
const ptOn = (row, id) => TXT.find(e => e.id === id);
function rowDraw(g, r, t) {
  if (r === 0) {
    const vh = { cx: 540, cy: 538, s: 2.2 }, T0 = 0;
    const fb = frame(g, [ptOn(0, 'stamp_fake')], t, 16, false, 1, PW);
    grp('file0', 0, 1, () => { fileSlab(g, vh, 0, 0, 0); keyShape(g, vh, 0, 4, 1.7, COL.y, 1, 3); });
    const hd = pr(vh, 0, 44, 0); ring(g, 0, 'ring0', hd[0], hd[1], 34, 1);
    const ptT = [[hd[0] + 34, hd[1]], [690, hd[1]], [690, 703]]; dashed(g, ptT);
    lens(g, 0, 'lens0', 540, 980, 315, 1, () => {});
    const e = ptOn(0, 'cap_user_read'), ua = al(t, K.user_read - .1, K.h1, .25, .25); if (ua > 0) { g.save(); g.globalAlpha *= ua; dashed(g, [[e.box[0], e.box[3] + 8], [lerp(e.box[0], e.box[2], sm(seg(t, K.user_read - .1, K.user_read + 1.1))), e.box[3] + 8]], 3, [1, 8]); g.restore(); }
  }
  if (r === 1) {
    const a1 = al(t, K.h1 + .1, H.b2_lens - .02, .3, .2);
    grp('srv1', 1, a1, () => { g.save(); g.globalAlpha *= a1; server(g, v1, SRV1[0], 0, SRV1[1], 3); g.restore(); });
    grp('lap1', 1, a1, () => { g.save(); g.globalAlpha *= a1; laptop(g, v1, LAP1[0], 0, LAP1[1]); g.restore(); });
    const pa = sm(seg(t, H.b2_arrow, H.b2_arrow + .6));
    const pf = 1 - sm(seg(t, H.b2_slide0 - .1, H.b2_slide0 + .25)); if (a1 > 0 && pa > 0 && pf > 0) grp('arr1', 1, a1 * pf, () => { g.save(); g.globalAlpha *= a1 * pf; groundArrow(g, v1, 0, [-14, -12], [lerp(-14, 28, pa), lerp(-12, 20, pa)], 4.5, 14, 11); g.restore(); });
    const s = io(seg(t, H.b2_slide0, H.b2_slide1)), P0 = [-6, -8], P1 = [30, 20], fx = lerp(P0[0], P1[0], s), fz = lerp(P0[1], P1[1], s), bump = settle(seg(t, H.b2_slide1, H.b2_slide1 + .35));
    const fa = al(t, K.h1 + .5, H.b2_lens - .02, .3, .2); const an = pr(v1, fx, 0, fz), fv = { cx: an[0], cy: an[1] - (1 - bump) * 0 - (s > 0 && s < 1 ? 6 : 0), s: v1.s * .6 };
    grp('file1', 1, fa, () => { g.save(); g.globalAlpha *= fa; fileSlab(g, fv, 0, 0, 0); keyShape(g, fv, 0, 4, 1.7, COL.y, 1, 3); g.restore(); });
    const rg = al(t, H.b2_ring, H.b2_lens, .25, .02); const ls = pr(v1, LAP1[0], 18, LAP1[1] - 16 + 2.6); ring(g, 1, 'ring1', ls[0], ls[1], 34, rg);
    const lp = sm(seg(t, H.b2_lens, H.b2_lens + .3)); frame(g, [ptOn(1, 'chip_fake_prefix')], t, 14, false, 1, PW); if (lp > 0) { const cx = lerp(ls[0], 540, lp), cy = lerp(ls[1], 760, lp), rr = lerp(34, 320, lp); lens(g, 1, 'lens1', cx, cy, rr, al(t, H.b2_lens, r1[1], .01, .25), () => {}); }
  }
  if (r === 2) {
    const tt = (a) => a, fr1 = frame(g, [ptOn(2, 'cite_title'), ptOn(2, 'cite_body')], t, 28, false, 1, PW);
    frame(g, [ptOn(2, 'inf_note')], t, 22, true, 1, null);
    const vc = { cx: 540, cy: 1030, s: 3 }, a = al(t, K.h2 + .05, r2[1], .3, .25);
    grp('crate', 2, a, () => { g.save(); g.globalAlpha *= a; crate(g, vc, 0, 0, 0, true, 0); const ap = pr(vc, 0, 3, 0); const fv = { cx: ap[0], cy: ap[1], s: 3 * .55 }; fileSlab(g, fv, 0, 0, 0);
      const f = io(seg(t, H.b3_fly0, H.b3_fly1)), A = [745, 900], B = [fv.cx, fv.cy - 4 * fv.s]; 
      if (t >= H.b3_fly0 - .4 && t < H.b3_fly1 + .02) dashed(g, [A, [lerp(A[0], B[0], 1), lerp(A[1], B[1], 1)]], 2.2, [2, 8]);
      const kx = lerp(A[0], B[0], f), ky = lerp(A[1], B[1], f) - Math.sin(f * Math.PI) * 70;
      if (t < H.b3_fly0 - .3) {} else keyShape(g, { cx: kx, cy: ky, s: fv.s }, 0, 0, 1.7, COL.y, 1, 3);
      if (t < H.b3_fly0 - .3) keyShape(g, { cx: A[0], cy: A[1], s: fv.s }, 0, 0, 1.7, COL.y, 1, 3);
      crate(g, vc, 0, 0, 0, true, 1);
      const xs = seg(t, H.b3_x, H.b3_x + .22); if (xs > 0) { const k = 1.5 - .5 * sm(xs); crossMark(g, 630, 935, 46 * k, Math.min(1, xs * 4)); }
      g.restore(); });
  }
  if (r === 3) {
    const v = { cx: 540, cy: 600, s: 2.6 }, a = al(t, K.h3 + .05, r3[1], .3, .25);
    const lap = K.b4b;
    grp('srv3', 3, a, () => { g.save(); g.globalAlpha *= a; const S = server(g, v, 0, 0, 0, 3); const sl = pr(v, 0, S.top, 0);
      // mũi tên nhỏ chỉ xuống khe, trước khi key bay vào
      const aa = al(t, H.b4_arrow, H.b4_fly1 + .1, .2, .2); if (aa > 0) { g.save(); g.globalAlpha *= aa; dashed(g, [[790, 470], [sl[0] + 4, sl[1] - 10]], 2.4, [2, 9]); g.restore(); }
      const f = io(seg(t, H.b4_fly0, H.b4_fly1)), A = [790, 470], B = [sl[0], sl[1] + 2];
      const col = t < H.b4_white ? COL.y : COL.w;
      const kx = lerp(A[0], B[0], f), ky = lerp(A[1], B[1], f);
      const ks = .55; if (t >= H.b4_fly0 - .5 || true) { const vk = { cx: kx, cy: ky, s: 2.6 }; keyShape(g, vk, 0, 0, 1.7, col, ks, 3); }
      g.restore(); });
    // key: chú ý — vẽ một lần ở trên
    const rg = al(t, H.b4_ring, H.b4_lens, .25, .02); const sk = pr(v, 0, 51, 0); ring(g, 3, 'ring3', sk[0] + 0, sk[1] - 26, 30, rg);
    const lp = sm(seg(t, H.b4_lens, H.b4_lens + .3)); if (lp > 0) { const cx = lerp(sk[0], 540, lp), cy = lerp(sk[1] - 26, 955, lp), rr = lerp(30, 290, lp); lens(g, 3, 'lens3', cx, cy, rr, al(t, H.b4_lens, K.b4b, .01, .25), () => {}); }
    // B4b
    const b = al(t, K.b4b + .1, r3[1], .3, .25);
    grp('lap3', 3, b, () => { g.save(); g.globalAlpha *= b; laptop(g, v, -51, 0, 51); g.restore(); });
    grp('svc3', 3, b, () => { g.save(); g.globalAlpha *= b; box(g, v, 57.3 - 13, 0, -57.3 - 13, 26, 40, 26, COL.w); line3(g, v, [57.3 - 13, 14, -57.3 + 13], [57.3 + 13, 14, -57.3 + 13]); line3(g, v, [57.3 - 13, 26, -57.3 + 13], [57.3 + 13, 26, -57.3 + 13]); g.restore(); });
    const a1 = sm(seg(t, H.b4b_a1, H.b4b_a1 + .4)), a2 = sm(seg(t, H.b4b_a2, H.b4b_a2 + .4));
    if (a1 > 0) grp('arr3a', 3, b, () => { groundArrow(g, v, 0, [-30, 30], [lerp(-30, -16, a1), lerp(30, 16, a1)], 4.5, 10, 11); });
    if (a2 > 0) grp('arr3b', 3, b, () => { groundArrow(g, v, 0, [16, -16], [lerp(16, 33, a2), lerp(-16, -33, a2)], 4.5, 10, 11); });
    const nf = al(t, H.b4b_new, r3[1], .3, .25); grp('new3', 3, nf, () => { g.save(); g.globalAlpha *= nf; fileSlab(g, { cx: 540, cy: 765, s: 1.6 }, 0, 0, 0, false); g.restore(); });
  }
  if (r === 4) rowGate(g, t);
  if (r === 5) rowCards(g, t);
  if (r === 6) rowOld(g, t);
  if (r === 7) rowSum(g, t);
  if (r === 8) rowOpinion(g, t);
  if (r === 9) rowEnd(g, t);
  // số bước
  const st = STEP.find(s => stepRow[s[0]] === r); if (st) { const a = al(t, st[2], 1e9, .2, 1); if (a > 0 && r > 0 || r === 1) { g.save(); g.globalAlpha *= Math.min(1, Math.max(0, (t - (st[2] - (r === 1 ? 0 : 0))) / .2)); g.font = '700 96px IN'; g.fillStyle = INK; g.textBaseline = 'alphabetic'; g.fillText(String(st[1]), 180, 345); const m = ink({ size: 96, wt: 700 }, String(st[1])); ext(180 - m.abl, 345 - m.asc); ext(180 + m.abr, 345 + m.dsc); g.restore(); } }
}
// ---- hàng 4: cổng + bộ đếm + người lạ (một nhóm máy trượt sang phải khi người lạ vào)
const v4 = { cx: 478, cy: 955, s: 2.1 };
function rowGate(g, t) {
  const slide = sm(seg(t, H.b5_slide, H.b5_slide + .5)), dx = lerp(0, 67.5, slide), a = al(t, K.h4 + .05, r4[1], .3, .25);
  const v = { cx: v4.cx + dx, cy: v4.cy, s: v4.s }, U = (u) => [u, 0], sv = [62, 0], g0 = [0, 0], back = [0, -15], front = [0, 15];
  grp('machine', 4, a, () => { g.save(); g.globalAlpha *= a;
    box(g, v, back[0] - 3, 0, back[1] - 3, 6, 34, 6, COL.w);
    let open = 0; H.b5_p.slice(0, 3).forEach(p => { open = Math.max(open, al(t, p + .05, p + .85, .2, .25)); }); if (t < H.b5_p[0]) open = Math.max(open, al(t, H.b5_bar, H.b5_bar + .9, .3, .3));
    const th = open * 55 * Math.PI / 180, ex0 = [front[0] + (back[0] - front[0]) * Math.cos(th), front[1] + (back[1] - front[1]) * Math.cos(th)], P = (p, y) => pr(v, p[0], y, p[1]), eh = 22 + Math.sin(th) * 42;
    poly(g, [P(front, 22), P(ex0, eh), P(ex0, eh + 5), P(front, 27)], '#FFFFFF');
    box(g, v, front[0] - 3, 0, front[1] - 3, 6, 34, 6, COL.w); line3(g, v, [front[0] - 3, 14, front[1] + 3], [front[0] + 3, 14, front[1] + 3], 2.4);
    const S = server(g, v, sv[0], 0, sv[1], 5);
    const dc = [sv[0], 50, sv[1] + 14.2], ndl = lerp(200, -20, sm(seg(t, H.b5_needle - .4, H.b5_needle)));
    const dp = []; for (let i = 0; i <= 32; i++) { const an = i / 32 * Math.PI * 2; dp.push(pr(v, dc[0] + Math.cos(an) * 8, dc[1] + Math.sin(an) * 8, dc[2])); } poly(g, dp, PW, true, 2);
    for (let k = 0; k < 4; k++) { const an = (200 - k * 73.3) * Math.PI / 180; line3(g, v, [dc[0] + Math.cos(an) * 6.2, dc[1] + Math.sin(an) * 6.2, dc[2]], [dc[0] + Math.cos(an) * 7.8, dc[1] + Math.sin(an) * 7.8, dc[2]], 1.8); }
    const an = ndl * Math.PI / 180; line3(g, v, [dc[0], dc[1], dc[2]], [dc[0] + Math.cos(an) * 5.8, dc[1] + Math.sin(an) * 5.8, dc[2]], 2.6);
    H.b5_p.forEach((p, i) => { const f = seg(t, p + .1, p + (i < 3 ? .85 : .5)); if (f <= 0 || (i < 3 && f >= 1)) return; const u = i < 3 ? lerp(-52, 52, io(f)) : lerp(-52, -12, sm(f)); const pp = U(u, 0); envelope(g, v, pp[0], 8 + Math.sin(f * Math.PI) * 6, pp[1]); });
    const xa = seg(t, H.b5_x, H.b5_x + .22); if (xa > 0) { const q = P(g0, 78); crossMark(g, q[0], q[1], 30 * (1.5 - .5 * sm(xa)), Math.min(1, xa * 4)); }
    g.restore(); });
  const pa = al(t, H.b5_slide + .1, r4[1], .35, .25);
  grp('stranger', 4, pa, () => { g.save(); g.globalAlpha *= pa; const press = H.b5_p.reduce((m, p) => Math.max(m, al(t, p, p + .3, .06, .2)), 0);
    person(g, v, -84, 0, press); box(g, v, -84 + 12, 0, 3, 10, 24, 10, COL.w); box(g, v, -84 + 12, 24, 3, 10, 1.5, 10, COL.m); g.restore(); });
}
// ---- hàng 5: hai loại key
function rowCards(g, t) {
  const aL = al(t, H.b6_l, r5[1], .3, .25), aR = al(t, H.b6_r, r5[1], .3, .25), aF = aL;
  grp('cardL', 5, aL, () => { g.save(); g.globalAlpha *= aL; rrect(g, 180, 400, 330, 380, 22); g.fillStyle = PW; g.fill(); g.lineWidth = 3; g.strokeStyle = INK; g.stroke(); g.restore(); }, { cont: true });
  grp('cardR', 5, aF, () => { g.save(); g.globalAlpha *= aF; rrect(g, 570, 400, 330, 380, 22); g.fillStyle = PW; g.fill(); g.lineWidth = 3; g.strokeStyle = INK; g.stroke(); g.restore(); }, { cont: true });
  // trái: chuồng rào + key công khai (vàng → trắng)
  const v = { cx: XC[0], cy: 555, s: 2.3 }, gap = sm(seg(t, H.b6_neq, H.b6_neq + .35));
  grp('fence', 5, aL, () => { g.save(); g.globalAlpha *= aL; const q = 22, post = (x, z) => box(g, v, x - 2, 0, z - 2, 4, 14, 4, COL.w);
    const rail = (a, b, h) => line3(g, v, [a[0], h, a[1]], [b[0], h, b[1]], 2.4);
    post(-q, -q); post(q, -q); rail([-q, -q], [q, -q], 11); rail([-q, -q], [-q, q], 11);
    keyShape(g, v, 0, 0, 1.7, t < H.b6_l + 1.0 ? COL.y : COL.w, 1, 3);
    post(-q, q); post(q, q);
    if (gap < .01) rail([q, -q], [q, q], 11); else { rail([q, -q], [q, -q + 16 * (1 - gap)], 11); rail([q, q - 16 * (1 - gap)], [q, q], 11); }
    rail([-q, q], [q, q], 11);
    g.restore(); });
  grp('tickL', 5, aL, () => tickMark(g, 468, 440, 17, aL));
  // phải: thùng kín + key bí mật (trắng)
  const v2 = { cx: XC[1], cy: 572, s: 2.3 };
  grp('bin', 5, aR, () => { g.save(); g.globalAlpha *= aR; keyShape(g, v2, 0, 14, -1, COL.w, 1, 3); box(g, v2, -20, 0, -20, 40, 26, 40, COL.w); box(g, v2, -22, 26, -22, 44, 4, 44, COL.m); g.restore(); });
  grp('crossR', 5, aR, () => crossMark(g, 862, 440, 17, aR));
  // cuốn tài liệu + vòng kính lúp nhỏ
  const ab = al(t, H.b6_book, r5[1], .3, .25);
  grp('book', 5, ab, () => { g.save(); g.globalAlpha *= ab; const vb = { cx: 534.5, cy: 905, s: 3.2 }; const open = sm(seg(t, H.b6_book, H.b6_book + .35));
    box(g, vb, -20, 0, -15, 40, 3, 30, COL.w); box(g, vb, -18, 3, -13, 17 * open + 1, 1.5, 26, COL.w); box(g, vb, 1, 3, -13, 17, 1.5, 26, COL.w);
    for (let i = 0; i < 3; i++) { line3(g, vb, [3, 4.5, -8 + i * 8], [16, 4.5, -8 + i * 8], 1.6); }
    const lp = pr(vb, 10, 5, 4); g.beginPath(); g.arc(lp[0] + 8, lp[1] - 10, 22, 0, 7); g.lineWidth = 2.6; g.strokeStyle = INK; g.stroke(); ext(lp[0] - 14, lp[1] - 32); ext(lp[0] + 30, lp[1] + 12); g.restore(); });
}
// ---- hàng 6: bản cũ, key mới
const v6 = { cx: 527.5, cy: 760, s: 2.6 };
function rowOld(g, t) {
  const a = al(t, K.h6 + .05, r6[1], .3, .25), U = u => [u, -u], FL = U(-46.7), LP = U(46.7);
  const swap = sm(seg(t, K.b7b, K.b7b + .3)), rise = sm(seg(t, H.b7_up, H.b7_up + .6));
  const fa = a * (1 - swap), sa = a * swap;
  grp('file6', 6, fa, () => { g.save(); g.globalAlpha *= fa; fileSlab(g, v6, FL[0], 0, FL[1], true); g.restore(); });
  grp('srv6', 6, sa, () => { g.save(); g.globalAlpha *= sa; server(g, v6, FL[0], 0, FL[1], 2); g.restore(); });
  const oldCol = t >= H.b7_x ? COL.g : COL.w;
  const ob = al(t, K.h6 + .1, K.b7b + 2.4, .3, .25);
  grp('lap6', 6, a, () => { g.save(); g.globalAlpha *= a; laptop(g, v6, LP[0], 0, LP[1]); g.restore(); });
  grp('old6', 6, Math.min(a, al(t, H.b7_old - .3, r6[1], .3, .25)), () => { g.save(); g.globalAlpha *= al(t, H.b7_old - .3, r6[1], .3, .25); const ov = { cx: pr(v6, LP[0] + 6, 0, LP[1] + 40)[0] - 0, cy: pr(v6, LP[0] + 6, 0, LP[1] + 40)[1], s: 1.5 };
    fileSlab(g, ov, 0, 0, 0, true); keyShape(g, ov, 0, 4, 1.7, oldCol, 1, 3); const xa = seg(t, H.b7_x, H.b7_x + .2); if (xa > 0) crossMark(g, ov.cx + 62, ov.cy - 40, 28 * (1.4 - .4 * sm(xa)), Math.min(1, xa * 4)); g.restore(); });
  // key vàng: nằm trong tệp → bay lên → (B7b) cắm vào máy chủ
  const sl = pr(v6, FL[0], 4, FL[1]);
  const slS = pr(v6, FL[0], 34 - 1.5, FL[1]);
  const hover = [sl[0], sl[1] - 118 * rise], hov2 = [slS[0], slS[1] - 56];
  const toS = sm(seg(t, H.b7_k0, H.b7_k1)), kp = t < H.b7_k0 ? hover : [lerp(hover[0], slS[0], toS), lerp(Math.min(hover[1], hov2[1]), slS[1], toS)];
  const bob = t > H.b7_up + .6 && t < H.b7_k0 ? Math.sin((t - H.b7_up) * 4) * 4 : 0;
  const kA = a;
  grp('key6', 6, kA, () => { g.save(); g.globalAlpha *= kA; keyShape(g, { cx: kp[0], cy: kp[1] + bob, s: 2.6 }, 0, 0, 1.7, t > H.b7_k1 + .05 ? COL.w : COL.y, 1, 3); g.restore(); });
  const da = al(t, K.h6 + .1, K.b7b + .2, .3, .2), dz = [LP[0] - 4, LP[1] + 44];
  if (da > 0) { g.save(); g.globalAlpha *= da; const x0 = 632.5, y0 = 585, x1 = 867.5, y1 = 905; rrect(g, x0, y0, x1 - x0, y1 - y0, 16); g.setLineDash([12, 9]); g.lineWidth = 2.6; g.strokeStyle = INK; g.stroke(); g.restore(); }
  const dl = al(t, K.h6 + .3, K.b7b, .3, .2); if (dl > 0) { g.save(); g.globalAlpha *= dl; const A = pr(v6, FL[0] + 12, 0, FL[1] - 12), B = pr(v6, LP[0] - 20, 0, LP[1] - 12); dashed(g, [[A[0] + 70, A[1] + 90], [B[0] - 62, B[1] + 90]], 2.4, [2, 9]); g.restore(); }
}
// ---- hàng 7: tóm tắt
function rowSum(g, t) {
  const v = { cx: 530, cy: 790, s: 2.6 }, a = al(t, K.h7 + .05, r7[1], .3, .25), U = u => [u, -u];
  grp('srv7', 7, a, () => { g.save(); g.globalAlpha *= a; const S = server(g, v, U(-55)[0], 0, U(-55)[1], 3); const sk = pr(v, U(-55)[0], S.top, U(-55)[1]); keyShape(g, { cx: sk[0], cy: sk[1] + 2, s: 2.6 }, 0, 0, 1.7, COL.w, .55, 3); g.restore(); });
  grp('lap7', 7, a, () => { g.save(); g.globalAlpha *= a; laptop(g, v, U(55)[0], 0, U(55)[1]); g.restore(); });
  const run = io(seg(t, H.b8_run0, H.b8_run1)), ar = sm(seg(t, H.b8_not, H.b8_not + .4));
  if (ar > 0) grp('arr7', 7, a, () => { groundArrow(g, v, 0, [U(14)[0], U(14)[1]], [lerp(14, 26, ar), -lerp(14, 26, ar)], 4.5, 9, 11); });
  const fu = lerp(0, 24, run), fp = pr(v, fu, 0, -fu);
  grp('file7', 7, a, () => { g.save(); g.globalAlpha *= a; fileSlab(g, { cx: fp[0], cy: fp[1], s: 1.9 }, 0, 0, 0, false); g.restore(); });
  grp('tick7', 7, a, () => tickMark(g, pr(v, U(-55)[0], 0, U(-55)[1])[0] + 100, 585, 20, al(t, H.b8_sec, r7[1], .3, .2)));
}
// ---- hàng 8: ý kiến + key vàng lơ lửng
function rowOpinion(g, t) {
  const a = al(t, K.h8 + .0, r8[1], .3, .25), op = ptOn(8, 'opinion'), fa = al(t, H.b8_op - .2, r8[1], .3, .25);
  if (fa > 0) { g.save(); g.globalAlpha *= fa; rrect(g, 260, 560, 560, 340, 18); g.setLineDash([12, 9]); g.lineWidth = 2.8; g.strokeStyle = INK; g.stroke(); g.restore(); }
  const bob = Math.sin((t - K.h8) * 3.2) * 4;
  grp('key8', 8, a, () => { g.save(); g.globalAlpha *= a; keyShape(g, { cx: 540, cy: 520 + bob, s: 3.2 }, 0, 0, 1.7, COL.y, 1, 3);
    g.beginPath(); g.moveTo(646, 436); g.bezierCurveTo(646, 396, 706, 396, 706, 436); g.bezierCurveTo(706, 466, 676, 466, 676, 488); g.lineWidth = 6; g.lineCap = 'round'; g.strokeStyle = INK; g.stroke(); ext(640, 394); ext(712, 492); g.beginPath(); g.arc(676, 516, 4, 0, 7); g.fillStyle = INK; g.fill(); g.restore(); });
}
// ---- hàng 9: mảnh vàng cuối
function rowEnd(g, t) {
  const f = settle(seg(t, H.b9_land0, H.b9_land1)), y = lerp(540, 880, f), a = al(t, K.h9 + .0, 1e9, .2, 1);
  grp('key9', 9, a, () => { g.save(); g.globalAlpha *= a; keyShape(g, { cx: 541.5, cy: y, s: 4 }, 0, 0, 1.7, COL.y, 1, 3); g.restore(); });
}
// ================================================================ giấy, phụ đề, render
const paper = document.createElement('canvas'); paper.width = W; paper.height = ROWH;
{ const g = paper.getContext('2d'); g.fillStyle = PAPER; g.fillRect(0, 0, W, ROWH); let s = 7; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 700; i++) { const x = rnd() * W, y = rnd() * ROWH, l = 6 + rnd() * 16, an = rnd() * 6.28; g.strokeStyle = `rgba(110,100,85,${.035 + rnd() * .04})`; g.lineWidth = .8; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(an) * l, y + Math.sin(an) * l); g.stroke(); } }
function drawPage(g, t) {
  const v = viewT(t); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = PAPER; g.fillRect(0, 0, W, HT);
  g.translate(540, 960); g.scale(v.k, v.k); g.translate(-540, -960);
  const k0 = Math.floor((v.cy - 1000) / ROWH), k1 = Math.ceil((v.cy + 1920) / ROWH);
  for (let k = k0; k <= k1; k++) g.drawImage(paper, 0, k * ROWH - v.cy);
  for (let r = 0; r <= 9; r++) { const oy = r * ROWH - v.cy; if (oy < -ROWH + 1 || oy > HT) continue; g.save(); g.translate(0, oy); CURROW = r;
    rowDraw(g, r, t); TXT.filter(e => e.row === r).forEach(e => { grp(e.id, r, al(t, e.t0, e.t1, e.fi, e.fo), () => { drawT(g, e, t); const b = e.box; ext(b[0], b[1]); ext(b[2], b[3]); }, { txt: e }); });
    g.restore(); }
  g.restore();
}
let CURROW = 0;
// dải phụ đề (căn tâm 540, nền giấy mềm, vạch vàng 8 px mép trái)
const SUBS = TL.cues.map(c => ({ ...c, lines: c.text.replace(/ /g, ' ').split('\n') }));
function subGeom(c) { const o = { size: 40, wt: 500 }, ms = c.lines.map(s => ink(o, s)), xs = ms.map(m => 540 - (m.abr - m.abl) / 2), x0 = Math.min(...xs.map((x, i) => x - ms[i].abl)), x1 = Math.max(...xs.map((x, i) => x + ms[i].abr));
  const n = c.lines.length, top = n === 2 ? 1333 : 1333 + 48, bot = 1440, bw = Math.min(720, Math.max(x1 - x0 + 64, 200)); return { ms, xs, x0, x1, n, top, bot, bx0: 540 - bw / 2, bx1: 540 + bw / 2, base0: top + (n === 2 ? 44 : 40) }; }
const SG = SUBS.map(subGeom);
function subAt(t) { const i = SUBS.findIndex(c => t >= c.t0 && t < c.t1); return i; }
function drawSub(g, t) { const i = subAt(t); if (i < 0) return; const c = SUBS[i], G = SG[i]; const a = (c.t0 === 0 ? 1 : Math.min(1, (t - c.t0) / .12)) * Math.min(1, (c.t1 - t) / .1);
  g.save(); g.globalAlpha = a; rrect(g, G.bx0, G.top, G.bx1 - G.bx0, G.bot - G.top, 14); g.fillStyle = PAPER; g.globalAlpha = a * .93; g.fill(); g.globalAlpha = a; g.fillStyle = '#F2C230'; g.fillRect(G.bx0 + 6, G.top + 10, 8, G.bot - G.top - 20);
  g.font = '500 40px IN'; g.letterSpacing = '0px'; g.fillStyle = INK; g.textAlign = 'left'; c.lines.forEach((s, k) => g.fillText(s, G.xs[k], G.base0 + k * 48)); g.restore(); }
const cv = document.getElementById('c'), ctx = cv.getContext('2d'), acc = document.createElement('canvas'); acc.width = W; acc.height = HT; const actx = acc.getContext('2d'), sub = document.createElement('canvas'); sub.width = W; sub.height = HT; const sctx = sub.getContext('2d');
window.render = t => {
  if (moving(t) && !window.NOBLUR) { actx.setTransform(1, 0, 0, 1, 0, 0); actx.clearRect(0, 0, W, HT); const n = 12; for (let k = 0; k < n; k++) { sctx.setTransform(1, 0, 0, 1, 0, 0); drawPage(sctx, t + ((k + .5) / n - .5) * (.5 / 30)); actx.globalAlpha = 1 / (k + 1); actx.drawImage(sub, 0, 0); } ctx.drawImage(acc, 0, 0); }
  else drawPage(ctx, t);
  drawSub(ctx, t); };
window.DUR = DUR; window.READY = false; window.MOVING = t => moving(t);
// ---- đo (check_layout / check_center): chữ + hộp bao của vật vẽ, toạ độ màn hình
const tmp = document.createElement('canvas'); tmp.width = W; tmp.height = HT; const tctx = tmp.getContext('2d');
window.TEXTS = t => { REC = []; drawPage(tctx, t); const R_ = REC; REC = null; const v = viewT(t), out = [];
  const M = (x, y, r) => [540 + (x - 540) * v.k, 960 + (r * ROWH + y - v.cy - 960) * v.k];
  for (const b of R_) { const [x0, y0] = M(b.x0, b.y0, b.row), [x1, y1] = M(b.x1, b.y1, b.row); const e = b.txt;
    out.push({ id: b.id, text: e ? e.lines.join(' / ') : b.id, x0, y0, x1, y1, a: b.a, done: b.a > .98, ctr: e ? e.ctr : 0, grp: e ? e.grp : (b.cont ? 'cont' : 'obj'), u: !!b.cont && false, obj: !e, cont: !!b.cont }); }
  const i = subAt(t); if (i >= 0) { const G = SG[i], c = SUBS[i]; c.lines.forEach((s, k) => { const m = G.ms[k]; out.push({ id: 'sub' + k, text: s, x0: G.xs[k] - m.abl, x1: G.xs[k] + m.abr, y0: G.base0 + k * 48 - m.asc, y1: G.base0 + k * 48 + m.dsc, a: 1, done: Math.min(1, (t - c.t0) / .12) > .98, ctr: 540, grp: 'sub' }); }); out.push({ id: 'subbed', text: 'bed', x0: G.bx0, y0: G.top, x1: G.bx1, y1: G.bot, a: 1, done: true, ctr: 540, grp: 'sub', bed: true }); }
  return out; };
window.TXTINFO = TXT.map(e => ({ id: e.id, t0: e.t0, t1: e.t1, fi: e.fi, fo: e.fo }));
window.render(0); window.READY = true;
