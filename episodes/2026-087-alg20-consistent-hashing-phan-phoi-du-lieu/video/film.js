// film.js — ALG-20 "Consistent Hashing giúp phân phối dữ liệu ra sao?" (Lemo-Opuscar · risograph · 1080×1920 · 24 fps)
// 3 bản in: R = xanh Federal Blue (chữ, nút cũ, khung), G = vàng Sunflower (khoá giữ nguyên), B = san hô (đổi / nút mới E).
// render(t) thuần theo t; mốc từ timeline.json (K, Whisper); số/code/hình học vòng từ onscreen.json (make_onscreen.py chạy lại research/code + assert).
import { makeRiso } from './riso.js';
const W = 1080, H = 1920, CX = 540;
const out = document.getElementById('c'), print = makeRiso(out, W, H);
const plate = document.createElement('canvas'); plate.width = W; plate.height = H;
const g = plate.getContext('2d', { alpha: false });
const [TL, ON] = await Promise.all([fetch('timeline.json').then(r => r.json()), fetch('onscreen.json').then(r => r.json())]);
const K = TL.K, DUR = TL.dur;
await Promise.all(['400 30px BVP', '600 30px BVP', '700 30px BVP', '500 30px JBM'].map(f => document.fonts.load(f, 'Aáắằẳẵặâấầẩẫậđêếềểễệôốồổỗộơớờởỡợưứừửữự→')));
const INKS = [[61, 85, 136], [255, 181, 17], [255, 102, 94]], PAPER = [244, 238, 226];
const ik = (b, y, c) => `rgb(${Math.round(b * 255)},${Math.round(y * 255)},${Math.round(c * 255)})`;
const B = ik(1, 0, 0), Y = ik(0, 1, 0), C = ik(0, 0, 1), P = ik(0, 0, 0), BT = a => ik(a, 0, 0);
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), lerp = (a, b, t) => a + (b - a) * t, seg = (t, a, b) => clamp((t - a) / (b - a));
const eo = t => 1 - Math.pow(1 - clamp(t), 3), eio = t => { t = clamp(t); return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
let NOW = 0, BOX = [];
const TH = a => -Math.PI / 2 + a * 2 * Math.PI;
// ───────── chữ (đo bằng nét mực; ghi hộp cho check_center / check_layout) ─────────
function inkM(s, font, ls = 0) { g.font = font; g.letterSpacing = ls + 'px'; g.textAlign = 'left'; g.textBaseline = 'alphabetic'; const m = g.measureText(s); return { abl: m.actualBoundingBoxLeft, asc: m.actualBoundingBoxAscent, desc: m.actualBoundingBoxDescent, w: m.actualBoundingBoxLeft + m.actualBoundingBoxRight }; }
const fontOf = o => o.mono ? `700 ${o.size}px JBM` : `${o.w || 400} ${o.size}px BVP`;
function T(o) {            // o: s,x,y,size,w,mono,col,al('c'|'l'|'r'),t0,d,grp,id,u,strike
  const t0 = o.t0 ?? -1e9; if (NOW < t0) return null;
  const font = fontOf(o), ls = o.mono ? 0.5 : 0, m = inkM(o.s, font, ls), al = o.al || 'c';
  const left = al === 'l' ? o.x : al === 'r' ? o.x - m.w : o.x - m.w / 2, k = clamp((NOW - t0) / (o.d ?? 0.25));
  BOX.push({ id: o.id || o.s.slice(0, 14), text: o.s, x0: left, x1: left + m.w, y0: o.y - m.asc, y1: o.y + m.desc, a: 1, done: k >= 1, grp: o.grp || 'txt', ctr: al === 'c' ? o.x : null, u: !!o.u, size: o.size });
  if (o.nodraw) return { left, w: m.w, asc: m.asc, desc: m.desc };
  g.save(); if (k < 1) { g.beginPath(); g.rect(left - 8, o.y - o.size * 1.3, (m.w + 16) * eo(k), o.size * 1.8); g.clip(); }
  g.font = font; g.letterSpacing = ls + 'px'; g.textAlign = 'left'; g.textBaseline = 'alphabetic'; g.fillStyle = o.col || B; g.fillText(o.s, left + m.abl, o.y);
  if (o.strike) { g.fillRect(left - 6, o.y - o.size * 0.3, m.w + 12, 3); }
  g.restore(); return { left, w: m.w, asc: m.asc, desc: m.desc };
}
function arrowH(x, y, w, col, k = 1, lw = 4) {
  if (k <= 0) return; g.save(); g.strokeStyle = col; g.lineWidth = lw; g.lineCap = 'round'; g.lineJoin = 'round'; const xe = x + w * eo(k);
  g.beginPath(); g.moveTo(x, y); g.lineTo(xe, y); g.stroke(); if (k > .6) { const h = 10 * eo(seg(k, .6, 1)); g.beginPath(); g.moveTo(xe - h, y - h); g.lineTo(xe, y); g.lineTo(xe - h, y + h); g.stroke(); } g.restore();
}
// một dòng gồm nhiều đoạn chữ và mũi tên vẽ bằng nét, canh giữa theo tổng nét mực
function RUNS(id, cx, y, items, t0, o = {}) {
  if (NOW < t0) return; const gap = o.gap ?? 14;
  const ms = items.map(it => it.arrow ? { w: it.w || 54, asc: 0, desc: 0 } : inkM(it.s, fontOf(it), it.mono ? 0.5 : 0));
  let tot = ms.reduce((a, m) => a + m.w, 0) + gap * (items.length - 1), x = cx - tot / 2; const x00 = x; let asc = 0, desc = 0;
  items.forEach((it, i) => {
    if (it.arrow) arrowH(x, y - (o.size || 36) * 0.33, ms[i].w, it.col || B, clamp((NOW - t0) / 0.25), o.lw || 4);
    else { T({ ...it, id: id + '_' + i, x, y, al: 'l', t0, grp: o.grp, u: true }); asc = Math.max(asc, ms[i].asc); desc = Math.max(desc, ms[i].desc); }
    x += ms[i].w + gap;
  });
  BOX.push({ id: id + '_run', text: items.map(i => i.s || '→').join(' '), x0: x00, x1: x00 + tot, y0: y - asc, y1: y + desc, a: 1, done: NOW >= t0 + .3, grp: o.grp || 'txt', ctr: cx, u: true });
}
const rr = (x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
const disc = (x, y, r, f) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = f; g.fill(); };
const TAG = t0 => T({ s: 'mô phỏng, dữ liệu giả định', x: CX, y: 292, size: 30, w: 600, t0, id: 'tag' });
function legend(y, t0) {       // ô vuông san hô "khoá đổi nút" · ô vàng "khoá giữ nguyên" (hai nghĩa duy nhất của hai mực)
  if (NOW < t0) return; const a = 'khoá đổi nút', b = 'khoá giữ nguyên', sz = 30, sw = 28, gp = 12, mid = 56;
  const ma = inkM(a, `400 ${sz}px BVP`), mb = inkM(b, `400 ${sz}px BVP`), tot = sw + gp + ma.w + mid + sw + gp + mb.w; let x = CX - tot / 2;
  g.fillStyle = C; g.fillRect(x, y - sw + 4, sw, sw); g.strokeStyle = B; g.lineWidth = 3; g.strokeRect(x, y - sw + 4, sw, sw); x += sw + gp;
  T({ s: a, x, y, size: sz, al: 'l', t0, u: true, id: 'lg1' }); x += ma.w + mid;
  g.fillStyle = Y; g.fillRect(x, y - sw + 4, sw, sw); g.strokeStyle = B; g.strokeRect(x, y - sw + 4, sw, sw); x += sw + gp;
  T({ s: b, x, y, size: sz, al: 'l', t0, u: true, id: 'lg2' });
  BOX.push({ id: 'legend', text: a + ' ' + b, x0: CX - tot / 2, x1: CX + tot / 2, y0: y - sw + 4, y1: y + 8, a: 1, done: true, grp: 'leg', ctr: CX, u: true });
}
function BAR(x, y, w, h, frac, k) {   // san hô = khoá đổi nút (frac), vàng = giữ nguyên; lăn mực trái → phải
  g.save(); g.beginPath(); g.rect(x - 6, y - 6, (w + 12) * eo(k), h + 12); g.clip();
  g.fillStyle = C; g.fillRect(x, y, w * frac, h); g.fillStyle = Y; g.fillRect(x + w * frac, y, w * (1 - frac), h); g.restore();
  g.strokeStyle = B; g.lineWidth = 4; g.strokeRect(x, y, w, h);
}
// ───────── vòng ─────────
function wedge(cx, cy, r0, r1, a0, a1, f) { g.beginPath(); g.arc(cx, cy, r1, TH(a0), TH(a1)); g.arc(cx, cy, r0, TH(a1), TH(a0), true); g.closePath(); g.fillStyle = f; g.fill(); }
function runs(cx, cy, r0, r1, colorOf, a1max = 1) {      // gộp các ô cùng màu thành một cung
  const n = ON.bins; let s = 0, cur = colorOf(0);
  for (let i = 1; i <= n; i++) { const c = i < n ? colorOf(i) : null; if (c !== cur || i === n) { const e = Math.min(i / n + .0015, 1.0015); if (cur) wedge(cx, cy, r0, r1, s / n, Math.min(e, a1max + .0015), cur); s = i; cur = c; } }
}
const pt = (cx, cy, r, a) => [cx + r * Math.cos(TH(a)), cy + r * Math.sin(TH(a))];
function node(x, y, r, letter, f, size = 40) { disc(x, y, r, f); g.font = `700 ${size}px BVP`; g.letterSpacing = '0px'; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.fillStyle = P; g.fillText(letter, x, y + size * 0.36); }
function ARR(x0, y0, x1, y1, w, col, k = 1) {      // mũi tên thẳng, đầu tam giác đặc; k = tiến độ vẽ
  const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, e = eo(k), hx = x0 + dx * e, hy = y0 + dy * e, hl = w * 2.2 + 8, hw = w * 1.5 + 6;
  g.save(); g.strokeStyle = col; g.fillStyle = col; g.lineWidth = w; g.lineCap = 'butt'; g.beginPath(); g.moveTo(x0, y0); g.lineTo(hx - ux * hl * .6, hy - uy * hl * .6); g.stroke();
  if (k > .35) { g.beginPath(); g.moveTo(hx, hy); g.lineTo(hx - ux * hl - uy * hw, hy - uy * hl + ux * hw); g.lineTo(hx - ux * hl + uy * hw, hy - uy * hl - ux * hw); g.closePath(); g.fill(); } g.restore();
}
function codeCard(lines, y0, t0, id, pitch = 38, size = 32) {
  if (NOW < t0) return; const adv = (() => { g.font = `700 ${size}px JBM`; g.letterSpacing = '0.5px'; return g.measureText('M').width; })();
  const mx = Math.max(...lines.map(l => l.s.length)), bw = mx * adv, fw = Math.min(720, bw + 56), fx = CX - fw / 2, fh = lines.length * pitch + 36, k = clamp((NOW - t0) / .35);
  g.save(); g.beginPath(); g.rect(fx - 6, y0 - 6, (fw + 12) * eo(k), fh + 12); g.clip();
  rr(fx, y0, fw, fh, 14); g.fillStyle = P; g.fill(); g.strokeStyle = B; g.lineWidth = 4; g.stroke();
  const x = CX - bw / 2; lines.forEach((l, i) => { g.font = `700 ${size}px JBM`; g.letterSpacing = '0.5px'; g.textAlign = 'left'; g.textBaseline = 'alphabetic'; g.fillStyle = l.cont ? BT(.75) : B; g.fillText(l.s, x, y0 + 18 + (i + 1) * pitch - 10); });
  g.restore();
  BOX.push({ id, text: lines.map(l => l.s).join('\n'), x0: x, x1: x + bw, y0: y0 + 12, y1: y0 + fh - 12, a: 1, done: k >= 1, grp: 'code', ctr: null, u: false, size });
}
// ───────── âm thanh (mix.py đọc events.json) ─────────
const EV = []; const ev = (t, type, o = {}) => EV.push({ t: +t.toFixed(3), type, ...o });
// ───────── cảnh ─────────
const S = [0, K.beat2, K.beat3, K.beat4, K.beat5, K.beat6, K.beat7, K.beat8, K.beat9];
const TS = S.map((s, i) => i === 0 ? -1 : (i === 4 ? K.sil1_b : i === 5 ? K.sil2_b : i === 6 ? K.sil3_b : s - 0.22)), TW = 0.5;   // bắt đầu quét; ba chỗ có lặng thật: quét bắt đầu ngay sau lặng
const sceneAt = t => { let i = 0; S.forEach((s, j) => { if (t >= TS[j] && j > 0) i = j; }); return i; };
const kick = (t, t0, a) => t < t0 ? 0 : a * Math.exp(-(t - t0) / 0.09) * Math.cos((t - t0) * 6 * Math.PI);
function sc1() {
  const tt = ['Consistent Hashing', 'giúp phân phối', 'dữ liệu ra sao?'];
  const mw = Math.max(...tt.map(s => inkM(s, '700 100px BVP').w)), sz = Math.min(76, Math.floor(100 * 700 / mw));
  tt.forEach((s, i) => T({ s, x: CX, y: 340 + i * (sz * 1.3), size: sz, w: 700, id: 'ti' + i, grp: 'title' }));
  const rows = [[ON.res[0], ON.pct_mod, ON.frac_mod, 660], [ON.res[1], ON.pct_ring, ON.frac_ring, 820]];
  rows.forEach(([r, p, f, y], i) => {
    T({ s: r, x: 180, y, size: 38, mono: true, al: 'l', id: 'res' + i, grp: 'res' });
    T({ s: p, x: 900, y, size: 46, w: 700, al: 'r', id: 'pc' + i, grp: 'pc' });
    BAR(180, y + 24, 720, 56, f, seg(NOW, .25 + i * .15, 1.5 + i * .15));
  });
  legend(985, -1e9);
  const L = ['Mô phỏng, dữ liệu giả định:'];
  T({ s: 'Mô phỏng, dữ liệu giả định:', x: CX, y: 1075, size: 32, w: 600, id: 'n1' });
  RUNS('n2', CX, 1122, [{ s: '10.000 khoá, 4', size: 32, w: 600 }, { arrow: true, w: 46 }, { s: '5 nút,', size: 32, w: 600 }], -1e9, { size: 32, gap: 12, lw: 3.5 });
  T({ s: 'vòng 100 điểm/nút', x: CX, y: 1169, size: 32, w: 600, id: 'n3' });
  T({ s: 'chạy thử ' + ON.py, x: CX, y: 1232, size: 30, id: 'src' });
}
function sc2() {
  const t = NOW; TAG(-1e9);
  T({ s: 'nút = h(khoá) % N', x: CX, y: 385, size: 44, mono: true, t0: K.b2_ban - .25, id: 'f1' });
  T({ s: 'h % 4 → h % 5', x: CX, y: 462, size: 44, mono: true, t0: K.b2_doin - .1, id: 'f2' });
  T({ s: '(khoá đổi nút khi hai kết quả khác nhau)', x: CX, y: 520, size: 30, t0: K.b2_du, id: 'cap' });
  const tw = 30, gp = 6, x0 = CX - (20 * tw + 19 * gp) / 2, y1 = 600, y2 = 722, h = 40, t1 = K.b2_ban + .05, t2 = K.b2_doin + .2, tc = K.b2_du + .55;
  T({ s: 'h % 4', x: x0, y: 580, size: 30, mono: true, al: 'l', t0: t1, id: 'l4', u: false });
  T({ s: 'h % 5', x: x0, y: 702, size: 30, mono: true, al: 'l', t0: t2, id: 'l5' });
  for (let i = 0; i < 20; i++) {
    const x = x0 + i * (tw + gp), same = i % 4 === i % 5, ka = seg(t, t1 + i * .03, t1 + i * .03 + .12), kb = seg(t, t2 + i * .03, t2 + i * .03 + .12), kc = t >= tc;
    [[y1, ka], [y2, kb]].forEach(([y, k], r) => { if (k <= 0) return; const f = kc ? (same ? Y : C) : P; g.fillStyle = f; g.fillRect(x, y, tw, h); g.strokeStyle = B; g.lineWidth = 3; g.strokeRect(x, y, tw, h); });
    if (kc && !same && kb > 0) { g.strokeStyle = C; g.lineWidth = 4; g.beginPath(); g.moveTo(x + tw / 2, y1 + h + 6); g.lineTo(x + tw / 2, y2 - 6); g.stroke(); }
  }
  T({ s: 'minh hoạ, không phải số đo: h = 0..19', x: CX, y: 815, size: 30, t0: tc, id: 'mh' });
  const k = seg(t, K.b2_azure, K.b2_azure + .4);
  if (k > 0) { g.save(); g.globalAlpha = 1; rr(180, 870, 720, 222, 18); g.fillStyle = P; g.fill(); g.lineWidth = 4; g.strokeStyle = B; g.stroke(); g.restore(); }
  T({ s: '“adding or removing a shard', x: CX, y: 930, size: 34, w: 600, t0: K.b2_azure, id: 'q1' }); T({ s: 'reassigns most keys”', x: CX, y: 976, size: 34, w: 600, t0: K.b2_azure + .15, id: 'q2' });
  T({ s: '(Azure Architecture Center,', x: CX, y: 1028, size: 30, t0: K.b2_azure + .4, id: 's1' }); T({ s: 'Sharding pattern)', x: CX, y: 1073, size: 30, t0: K.b2_azure + .4, id: 's2' });
  T({ s: 'N/(N+1) = 80% khi N = 4', x: CX, y: 1156, size: 36, w: 700, t0: K.b2_hau - .3, id: 'nn' }); T({ s: '(N = số nút cũ)', x: CX, y: 1207, size: 32, t0: K.b2_hau - .1, id: 'nc' });
}
function sc3() {
  const t = NOW, cam = 0; TAG(-1e9);   // không trượt ngang: cụm A–E giữ tâm x=540
  T({ s: 'mod N: 7955 khoá đổi nút', x: CX, y: 385, size: 44, w: 700, id: 'm1' });
  RUNS('m2', CX, 447, [{ arrow: true, w: 50 }, { s: '5980 chuyển giữa các nút cũ', size: 38, w: 600 }], K.b3_5980 - .1, { size: 38 });
  const A = [540, 660], Bn = [770, 860], Cn = [540, 1060], D = [310, 860], E = [540, 860], r = 46; g.save(); g.translate(cam, 0);
  const pairs = [[A, Bn], [Bn, Cn], [Cn, D], [D, A]], tk = K.b3_5980 + .1;
  pairs.forEach(([p, q], i) => { const k = seg(t, tk + i * .15, tk + i * .15 + .45), dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L; if (k > 0) ARR(p[0] + ux * (r + 8), p[1] + uy * (r + 8), q[0] - ux * (r + 10), q[1] - uy * (r + 10), 16, C, k); });
  [[A, 0], [Cn, 1]].forEach(([p, i]) => { const k = seg(t, K.b3_moi + .15 + i * .2, K.b3_moi + .55 + i * .2); const s = p[1] < E[1] ? 1 : -1; if (k > 0) ARR(p[0], p[1] + s * (r + 8), E[0], E[1] - s * (r + 10), 6, C, k); });
  [[A, 'A', 0], [Bn, 'B', 1], [Cn, 'C', 2], [D, 'D', 3]].forEach(([p, l, i]) => { const k = seg(t, K.beat3 + .45 + i * .12, K.beat3 + .75 + i * .12); if (k > 0) node(p[0], p[1], r * (.6 + .4 * eo(k)), l, B); });
  if (t >= K.b3_moi) node(E[0], E[1], r * (.6 + .4 * eo(seg(t, K.b3_moi, K.b3_moi + .3))), 'E', C); g.restore();
}
function sc4() {
  const t = NOW, cx = CX, cy = 650, R = 215, bw = 30; TAG(-1e9);
  RUNS('h1', CX, 340, [{ s: 'h(key)', size: 38, mono: true }, { arrow: true, w: 50 }, { s: 'một điểm trên vòng', size: 38, w: 600 }], K.beat4 + .1, { size: 38 });
  const kr = seg(t, K.b4_tron - .5, K.b4_tron + .6);
  if (kr > 0) { g.save(); g.beginPath(); g.arc(cx, cy, R + 40, TH(0), TH(eo(kr)), false); g.lineTo(cx, cy); g.closePath(); g.clip(); g.beginPath(); g.arc(cx, cy, R - bw / 2, 0, 7); g.lineWidth = bw; g.strokeStyle = BT(.55); g.stroke(); g.restore(); }
  const kk = ON.key, tk = K.b4_khoa;
  if (t >= tk) { const [x, y] = pt(cx, cy, R - bw / 2, kk.a); const s = eo(seg(t, tk, tk + .25)); disc(x, y, 20 * s, B); disc(x, y, 14 * s, Y);
    T({ s: 'h(key)', x: x + 34, y: y + 10, size: 32, mono: true, al: 'l', t0: tk + .1, id: 'hk' }); }
  const ta = K.b4_di, k2 = seg(t, ta, K.b4_nut + .5);
  if (k2 > 0) { const span = ((kk.ta - kk.a + 1) % 1) * eo(k2), a1 = kk.a + span; g.save(); g.beginPath(); g.arc(cx, cy, R - bw / 2, TH(kk.a + .018), TH(a1), false); g.lineWidth = 12; g.lineCap = 'butt'; g.strokeStyle = B; g.stroke();
    const [hx, hy] = pt(cx, cy, R - bw / 2, a1), ang = TH(a1) + Math.PI / 2; g.translate(hx, hy); g.rotate(ang); g.beginPath(); g.moveTo(0, -4); g.lineTo(-20, -4 - 4); g.lineTo(0, 0); g.restore();
    g.save(); g.translate(hx, hy); g.rotate(ang); g.fillStyle = B; g.beginPath(); g.moveTo(26, 0); g.lineTo(-8, -20); g.lineTo(-8, 20); g.closePath(); g.fill(); g.restore(); }
  ON.pts1.forEach((p, i) => { const k = seg(t, K.b4_moi + i * .2, K.b4_moi + i * .2 + .3); if (k > 0) { const [x, y] = pt(cx, cy, R - bw / 2, p.a); { const [xi, yi] = pt(cx, cy, R - bw, p.a); node(xi, yi, 30 * (.6 + .4 * eo(k)), p.node, B, 34); } } });
  ['giá trị băm', 'lớn nhất quay về', 'nhỏ nhất'].forEach((s, i) => T({ s, x: CX, y: 620 + i * 45, size: 30, t0: K.b4_khoa + .6, id: 'wr' + i }));
  T({ s: 'minh hoạ: 1 điểm/nút', x: CX, y: 916, size: 30, t0: K.b4_moi, id: 'mh4' });
  codeCard(ON.code_lookup, 960, K.b4_moi, 'lk');
}
function sc5() {
  const t = NOW, cx = CX, cy = 700, R = 255, r0 = 195; TAG(-1e9);
  const sw0 = K.b5_doi - .35, sw1 = sw0 + 1.3, sx = t < sw0 ? -50 : lerp(cx - R - 20, cx + R + 20, eio(seg(t, sw0, sw1)));
  const push = eio(seg(t, K.b5_sangE - .25, K.b5_sangE + .45)) - eio(seg(t, K.b5_sangE + 1.0, K.b5_mp + .15)), s = 1 + 1.35 * push;
  const ev0 = ON.moved.reduce((best, m, i, a) => { if (!m) return best; let j = i; while (a[(j + 1) % a.length]) j++; return best; }, 0);
  // vòng: ô nút cũ = xanh 60% (bán sắc), ô đổi chủ = san hô sau khi bản san hô quét qua
  let fa = .0, fl = 0; { let bi = -1, bl = 0, i = 0; const n = ON.bins; while (i < n) { if (ON.moved[i]) { let j = i; while (j < n && ON.moved[j]) j++; if (j - i > bl) { bl = j - i; bi = i; } i = j; } else i++; } fa = (bi + bl / 2) / n; fl = bl; }
  const [fx, fy] = pt(cx, cy, (R + r0) / 2, fa);
  g.save(); g.beginPath(); g.rect(180, 430, 720, 560); g.clip(); g.translate(fx, fy); g.scale(s, s); g.translate(-fx, -fy);
  runs(cx, cy, r0, R, i => { const [x] = pt(cx, cy, (R + r0) / 2, (i + .5) / ON.bins); return ON.moved[i] && x < sx ? C : BT(.6); });
  ON.epts.forEach((a, i) => { const k = seg(t, K.beat5 + .35 + i * .004, K.beat5 + .55 + i * .004); if (k <= 0) return; const [x, y] = pt(cx, cy, R + 16, a); const filled = x < sx; g.beginPath(); g.arc(x, y, 6 / Math.sqrt(s), 0, 7); if (filled) { g.fillStyle = C; g.fill(); } else { g.lineWidth = 3 / Math.sqrt(s); g.strokeStyle = B; g.stroke(); } });
  g.restore();
  if (s > 1.02) { g.save(); g.strokeStyle = B; g.lineWidth = 4; g.strokeRect(182, 432, 716, 556); g.restore(); }
  // chú giải trong vòng
  const ly = [680, 735];
  { const m1 = inkM('nút cũ', '400 30px BVP'), m2 = inkM('nút E', '400 30px BVP'), tw = Math.max(m1.w, m2.w), lw0 = 28 + 14 + tw, lx = CX - lw0 / 2, tx = lx + 42;   // cụm chú giải (ô + chữ) đặt tâm x=540
    if (t >= K.beat5 + .3) { g.fillStyle = BT(.6); g.fillRect(lx, ly[0] - 25, 28, 28); g.strokeStyle = B; g.lineWidth = 3; g.strokeRect(lx, ly[0] - 25, 28, 28); T({ s: 'nút cũ', x: tx, y: ly[0], size: 30, al: 'l', t0: K.beat5 + .3, id: 'lc', u: true }); }
    if (t >= K.beat5 + .5) { const f = sx > CX - 84; g.beginPath(); g.rect(lx, ly[1] - 25, 28, 28); if (f) { g.fillStyle = C; g.fill(); } g.strokeStyle = B; g.lineWidth = 3; g.stroke(); T({ s: 'nút E', x: tx, y: ly[1], size: 30, al: 'l', t0: K.beat5 + .5, id: 'le', u: true }); } }
  T({ s: 'ring: ' + ON.res[1].split(':')[1].trim().split(' ')[0] + ' khoá chuyển', x: CX, y: 1056, size: 34, mono: true, t0: K.b5_2049 - .3, id: 'r1' });
  T({ s: '(mỗi nút 100 điểm)', x: CX, y: 1105, size: 30, mono: true, t0: K.b5_2049 - .3, id: 'r2' });
  T({ s: 'mod N: ' + ON.mod_old, x: CX, y: 1162, size: 32, mono: true, col: BT(.8), strike: true, t0: K.b5_khong - .2, id: 'st' });
  T({ s: 'chuyển giữa nút cũ: ' + ON.ring_old, x: CX, y: 1218, size: 34, mono: true, t0: K.b5_khong - .2, id: 'z0' });
  sc5.sx = (t < sw0 || t > sw1 + .02) ? 1e5 : sx;
}
sc5.sx = 1e5;
function sc6() {
  const t = NOW; TAG(-1e9);
  T({ s: '1/(N+1)', x: CX, y: 468, size: 130, w: 700, t0: K.beat6 + .1, id: 'big' });
  RUNS('u1', CX, 548, [{ s: '≈ 1/(N+1) là kỳ vọng,', size: 34, w: 600 }], K.b6_n, { size: 34 });
  RUNS('u2', CX, 592, [{ s: 'N = số nút cũ (N = 4', size: 34, w: 600 }, { arrow: true, w: 46 }, { s: '20%);', size: 34, w: 600 }], K.b6_n + .1, { size: 34, gap: 12, lw: 3.5 });
  T({ s: '20 bộ khoá giả định:', x: CX, y: 650, size: 32, t0: K.b6_kv, id: 'u3' });
  RUNS('u4', CX, 694, [{ s: `${ON.spread[0]}–${ON.spread[1]} (N = 4`, size: 32 }, { arrow: true, w: 44 }, { s: '5)', size: 32 }], K.b6_kv + .1, { size: 32, gap: 12, lw: 3.5 });
  T({ s: 'N = 99 → 100', x: CX, y: 790, size: 44, mono: true, t0: K.b6_tu, id: 'n99' });
  const rows = [['mod N: ' + ON.pct99_mod, ON.frac99_mod, 870, K.b6_99 - .1], ['vòng (100 điểm/nút): ' + ON.pct99_ring, ON.frac99_ring, 1020, K.b6_vong - .1]];
  rows.forEach(([s, f, y, t0], i) => { T({ s, x: 180, y, size: 34, mono: true, al: 'l', t0, id: 'r' + i, grp: 'res' }); if (t >= t0) BAR(180, y + 22, 720, 50, f, seg(t, t0 + .1, t0 + 1.1)); });
  legend(1150, K.b6_tu);
}
const WH = [0.28, 0.45, 0.62, 1.0]; // B D C A → 4 mức bán sắc (A..D)
const TINT = { A: BT(1), B: BT(.28), C: BT(.62), D: BT(.45) };
function sc7() {
  const t = NOW, cx = CX, cy = 545, R = 185, r0 = 139; TAG(-1e9);
  const push = 1 + .12 * seg(t, K.beat7, K.beat8), ts = K.b7_vn + .4, tsw = seg(t, ts, ts + 1.2), sa = eio(tsw);
  g.save(); g.translate(cx, cy); g.scale(push, push); g.translate(-cx, -cy);
  runs(cx, cy, r0, R, i => { const a = (i + .5) / ON.bins; return TINT[(tsw > 0 && a < sa) ? ON.old100[i] : ON.old1[i]]; });
  // ranh giới cung của vòng 1 điểm/nút (giấy), và điểm
  if (tsw < 1) ON.pts1.forEach(p => { if (p.a < sa) return; const [x1, y1] = pt(cx, cy, r0 - 2, p.a), [x2, y2] = pt(cx, cy, R + 2, p.a); g.strokeStyle = P; g.lineWidth = 5; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); const [x, y] = pt(cx, cy, r0 - 29, p.a); node(x, y, 17, p.node, B, 22); });
  if (tsw > 0) ON.pts100.forEach(([a, n]) => { if (a >= sa) return; const [x, y] = pt(cx, cy, R + 12, a); disc(x, y, 3.2, B); });
  g.restore();
  T({ s: '1 điểm/nút: nút nặng nhất = ' + ON.b1[0] + ' ×', x: CX, y: 818, size: 34, w: 600, t0: K.b7_1d, id: 'a1' });
  T({ s: 'trung bình (nút nhẹ nhất ' + ON.b1[1] + ')', x: CX, y: 867, size: 34, w: 600, t0: K.b7_1d + .15, id: 'a2' });
  T({ s: '100 điểm/nút (virtual node): ' + ON.b100[0], x: CX, y: 935, size: 34, w: 600, t0: K.b7_100 - .1, id: 'c1' });
  T({ s: '(nhẹ nhất ' + ON.b100[1] + ')', x: CX, y: 985, size: 34, w: 600, t0: K.b7_100 + .05, id: 'c2' });
  T({ s: 'đổi lại: vòng có ' + ON.pts400 + ' điểm thay vì ' + ON.pts4, x: CX, y: 1046, size: 34, w: 600, t0: K.b7_doi, id: 'd1' });
  codeCard(ON.code_build, 1072, K.b7_vn, 'bk', 36, 32);
}
function sc8() {
  const t = NOW; const x0 = K.beat8 + .1;
  T({ s: 'Chia dư:', x: CX, y: 420, size: 54, w: 700, t0: x0, id: 'k1' });
  RUNS('k2', CX, 492, [{ s: 'đổi N', size: 54, w: 700 }, { arrow: true, w: 60 }, { s: 'xáo gần hết', size: 54, w: 700 }], x0 + .2, { size: 54, gap: 16, lw: 5 });
  T({ s: 'Vòng băm + virtual node:', x: CX, y: 640, size: 54, w: 700, t0: K.b8_vong, id: 'k3' });
  T({ s: 'khoảng 1/(N+1) khoá', x: CX, y: 712, size: 54, w: 700, t0: K.b8_vong + .25, id: 'k4' });
  T({ s: '(N = số nút cũ),', x: CX, y: 790, size: 54, w: 700, t0: K.b8_vong + .5, id: 'k5' });
  const m = T({ s: 'chỉ sang nút mới', x: CX, y: 862, size: 54, w: 700, t0: K.b8_sang, id: 'k6' });
  if (m) { const k = seg(t, K.b8_sang + .1, K.b8_sang + .7); g.fillStyle = C; g.fillRect(m.left, 884, m.w * eo(k), 12); }
  T({ s: 'Mô phỏng, dữ liệu giả định', x: CX, y: 1160, size: 30, w: 600, t0: x0, id: 'l1' }); T({ s: 'kiến thức lập trình', x: CX, y: 1206, size: 30, w: 600, t0: x0, id: 'l2' });
}
function sc9() {
  const t0 = K.beat9, dx = 8, dy = 5;
  const ls = ['Follow kênh và ấn thích', 'để không bỏ lỡ video mới!'];
  ls.forEach((s, i) => { T({ s, x: CX + dx / 2 + 2, y: 700 + i * 76 + dy, size: 56, w: 700, col: C, t0, id: 'oc' + i, u: true, nodraw: false, grp: 'ghost' }); });
  ls.forEach((s, i) => T({ s, x: CX - dx / 2 + 2, y: 700 + i * 76, size: 56, w: 700, t0, id: 'o' + i, grp: 'outro' }));
  T({ s: 'Giọng đọc tạo bằng TTS (AI)', x: CX, y: 920, size: 32, w: 600, t0: t0 + .6, id: 'tts' });
}
const SCENES = [sc1, sc2, sc3, sc4, sc5, sc6, sc7, sc8, sc9];
// ───────── phụ đề: dải giấy (không mực), chữ xanh 40 px, đáy ≤ y 1440 ─────────
function SUB() {
  const c = TL.cues.filter(c => c.burn && NOW >= c.t0 && NOW <= c.t1 + .12).pop(); if (!c) return;   // giữ cụm thêm 0,12 s: không có khung thẻ rỗng ở ranh giới
  const lines = c.text.split('\n'), sz = 40, pitch = 52, font = `600 ${sz}px BVP`, ms = lines.map(l => inkM(l, font)), mw = Math.max(...ms.map(m => m.w)), h = lines.length * pitch + 24, y1 = 1430, y0 = y1 - h;
  rr(CX - mw / 2 - 28, y0, mw + 56, h, 12); g.fillStyle = P; g.fill();
  lines.forEach((l, i) => T({ s: l, x: CX, y: y0 + 12 + 38 + i * pitch, size: sz, w: 600, grp: 'sub', id: 'sub' + i }));
}
// ───────── khung ─────────
function frame(t) {
  NOW = t; BOX = [];
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-over'; g.fillStyle = P; g.fillRect(0, 0, W, H);
  const i = sceneAt(t), kk = i > 0 ? clamp((t - TS[i]) / TW) : 1;
  if (kk < 1) { const sx = eio(kk) * (W + 80) - 40;
    g.save(); g.beginPath(); g.rect(sx, 0, W, H); g.clip(); SCENES[i - 1](); g.restore();
    g.save(); g.beginPath(); g.rect(0, 0, sx, H); g.clip(); SCENES[i](); g.restore();
    g.fillStyle = BT(.4); g.fillRect(sx - 12, 0, 24, H); }
  else SCENES[i]();
  SUB();
  return { i, kk };
}
const OFFS = [[[0, 0], [3, -2], [-3, 2]], [[0, 0], [-3, 2], [2, -3]], [[0, 0], [3, 2], [-2, -3]], [[0, 0], [-2, -3], [3, 2]], [[0, 0], [3, -3], [-3, 3]], [[0, 0], [-3, -2], [3, 3]], [[0, 0], [2, 3], [-3, -2]], [[0, 0], [-3, 3], [3, -2]], [[0, 0], [3, 2], [-3, -3]]];
const ARRIVE = [0.2, K.b2_du + .55, K.b3_5980 + .1, K.b4_khoa, K.b5_doi - .35, K.b6_99 - .1, K.b7_100, K.b8_sang, K.beat9];   // lúc bản san hô/vàng "tới": lệch bản đá
window.DUR = DUR;
window.TEXTS = t => { frame(t); return BOX; };
window.MOVING = t => { const i = sceneAt(t); return i > 0 && t - TS[i] < TW; };
window.render = t => {
  const { i } = frame(t); const base = OFFS[i], kk = kick(t, ARRIVE[i], 11), kd = kick(t, ARRIVE[i], 8);
  const off = [base[0], [base[1][0] + kk, base[1][1] - kk * .5], [base[2][0] - kd * .7, base[2][1] + kd]];
  if (i > 0 && t - TS[i] < TW) { off[1][0] += 9 * (1 - (t - TS[i]) / TW); off[2][0] -= 9 * (1 - (t - TS[i]) / TW); }
  const gate = [1, i >= 7 ? (i === 7 ? 0 : 0) : 1, 1];
  print(plate, { inks: INKS, paper: PAPER, off, seed: Math.floor(t * 12) * 1.13 + 3, sheet: i * 7 + 1, boil: .3, period: 7, grain: .6, gate, sweep: [1e5, 1e5, i === 4 ? sc5.sx : 1e5] });
};
// sự kiện âm thanh (một lần, từ K)
(function build() {
  const e = ev; e(0.05, 'feed'); e(0.25, 'chunk', { v: .8 });
  for (let i = 0; i < 20; i++) { e(K.b2_ban + .05 + i * .03, 'tick', { p: 72 + (i % 5) }); e(K.b2_doin + .2 + i * .03, 'tick', { p: 69 + (i % 5) }); }
  e(K.b2_du + .55, 'chunk', { v: 1 }); e(K.b2_azure, 'rub');
  [0, 1, 2, 3].forEach(i => e(K.beat3 + .45 + i * .12, 'tick', { p: 76 }));
  e(K.b3_5980 + .1, 'chunk', { v: .9 }); [0, 1, 2, 3].forEach(i => e(K.b3_5980 + .1 + i * .15, 'rub')); e(K.b3_moi + .15, 'pop', { p: 79 });
  ON.pts1.forEach((p, i) => e(K.b4_moi + i * .2, 'pop', { p: 67 + i * 3 })); e(K.b4_khoa, 'pop', { p: 84 }); e(K.b4_nut, 'glock', { p: 79 });
  e(K.sil1_b + .0, 'feed'); e(K.sil1_b + .02, 'chunk', { v: 1.2 });
  for (let i = 0; i < 10; i++) e(K.beat5 + .35 + i * .05, 'tick', { p: 74 });
  const sw0 = K.b5_doi - .35; e(sw0, 'feed'); e(sw0 + .05, 'chunk', { v: 1.4 }); e(sw0 + .1, 'glock', { p: 86 }); [0, 1, 2, 3, 4, 5].forEach(i => e(sw0 + .15 + i * .2, 'tick', { p: 80 + i }));
  e(K.sil2_b + .0, 'feed'); e(K.sil2_b + .02, 'chunk', { v: .8 });
  e(K.b6_99 - .1, 'chunk', { v: .8 }); e(K.b6_vong - .1, 'tick', { p: 62 }); e(K.b6_tu, 'tick', { p: 79 });
  e(K.sil3_b + .0, 'feed'); e(K.sil3_b + .02, 'chunk', { v: .8 });
  e(K.b7_vn + .4, 'rub'); e(K.b7_vn + 1.5, 'rub'); e(K.b7_100, 'chunk', { v: 1.3 }); e(K.b7_100 + .05, 'glock', { p: 83 });
  e(TS[7], 'feed'); e(K.b8_sang, 'chunk', { v: .8 }); e(K.beat9, 'feed'); e(K.beat9 + .25, 'chunk', { v: .6 }); e(K.beat9 + .35, 'glock', { p: 74 });
  [TS[1], TS[2], TS[3]].forEach(t => e(t, 'feed'));
})();
window.EV = EV;
window.READY = true;
