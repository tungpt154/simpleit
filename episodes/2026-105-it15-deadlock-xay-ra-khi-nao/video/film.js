// film.js — IT-15 "Deadlock xảy ra khi nào?" (Lemo-Opuscar · iso-infographic · 1080×1920 · 24 fps)
// Một bảng nổi hình thoi: 2 luồng + 2 khoá nối thành vòng chờ; bảng trượt đi nhường thẻ code/kết quả rồi trở lại với vòng hở.
// Mốc thời gian từ timeline.json (K, Whisper); code/log từ onscreen.json (research/code/onscreen_iso.py chạy lại + assert); nhãn chữ là literal của storyboard.md.
import { Iso, person, tri, clamp, lerp, seg, ss, eo, eio, back, mix, hex, TAU, C30 } from './engine.js';
const W = 1080, H = 1920, CX = 540;
const cv = document.getElementById('c'), g = cv.getContext('2d');
let K = null, ON = null, TL = null, NOW = 0, DY = 0, BOX = [];
const EVL = [];                                   // sự kiện âm thanh (mix.py đọc events.json)
const ev = (t, type, o = {}) => EVL.push({ t: +t.toFixed(3), type, d: o.d ?? 0.1, pan: o.pan ?? 0, p: o.p ?? 0, v: o.v ?? 1 });

// ───────── màu: mỗi hue một nghĩa ─────────
const GROUND = '#EEEAE0', PAPER = '#FBFAF5', INK = '#2B2D33', INK2 = '#575C68', RULE = '#C9C3B3';
const T = { stone: tri('#A7A39A'), blue: tri('#4A8FD6'), grey: tri('#8A92A3'), amber: tri('#EDAE3A'), mint: tri('#35BE98'), coral: tri('#E5614B'), slate: tri('#4B5366'), navy: tri('#2A62A8'), b1: tri('#E6E0CF'), b2: tri('#C2BAA7'), b3: tri('#938B77') };
const CORAL = '#D8513B';
const triMix = (a, b, t) => a.map((c, i) => hex(mix(c, b[i], t)));
const FONTS = { sans: w => `${w} %spx BVP`, mono: () => `500 %spx JBM` };

// ───────── chữ: đo bằng nét mực (actualBoundingBox), ghi hộp cho check_center / check_layout ─────────
function inkM(s, font, ls = 0) { g.font = font; g.letterSpacing = ls + 'px'; const m = g.measureText(s); return { abl: m.actualBoundingBoxLeft, abr: m.actualBoundingBoxRight, asc: m.actualBoundingBoxAscent, desc: m.actualBoundingBoxDescent, w: m.actualBoundingBoxLeft + m.actualBoundingBoxRight }; }
const fontOf = (o, size) => o.mono ? `500 ${size}px JBM` : `${o.w || 400} ${size}px BVP`;
// TX: o = {id, s, x, y, size, w, mono, col, t0, d, align:'c'|'l', grp, halo, a, ls}; x = tâm nét mực (align c) hoặc mép trái nét mực (align l)
function TX(o) {
  if (NOW < o.t0) return null;
  const font = fontOf(o, o.size), ls = o.ls || 0, m = inkM(o.s, font, ls);
  const left = o.raw ? o.x - m.abl : o.align === 'l' ? o.x : o.x - m.w / 2, x = left + m.abl;           // gốc vẽ: nét mực bên trái = left
  const d = o.d ?? 0.3, k = clamp((NOW - o.t0) / d), al = clamp((NOW - o.t0) / 0.12) * (o.a ?? 1);
  const box = { id: o.id || o.s.slice(0, 12), text: o.s, x0: left, x1: left + m.w, y0: o.y - m.asc + DY, y1: o.y + m.desc + DY, a: al, done: k >= 1, grp: o.grp || 'txt', ctr: o.align === 'l' ? null : o.x, u: !!o.u, size: o.size };
  BOX.push(box);
  g.save(); g.globalAlpha = al; g.font = font; g.letterSpacing = ls + 'px'; g.textAlign = 'left'; g.textBaseline = 'alphabetic';
  if (k < 1) { g.beginPath(); g.rect(left - 6, o.y - o.size * 1.3, (m.w + 12) * ss(k), o.size * 1.8); g.clip(); }
  if (o.halo !== false) { g.lineJoin = 'round'; g.strokeStyle = o.haloCol || GROUND; g.lineWidth = 7; g.strokeText(o.s, x, o.y); }
  g.fillStyle = o.col || INK; g.fillText(o.s, x, o.y); g.restore();
  return { box, left, w: m.w, x };
}
const TC = (id, s, y, size, t0, o = {}) => TX({ id, s, x: CX, y, size, t0, ...o });                 // canh giữa x=540
// một dòng gồm nhiều đoạn (chữ + mũi tên vẽ bằng nét), canh giữa theo tổng nét mực
function RUNS(id, cx, y, items, t0, o = {}) {
  const gap = o.gap ?? 14; let tot = 0; const ms = items.map(it => { if (it.arrow) return { w: it.w || 54 }; const m = inkM(it.s, fontOf(it, it.size), it.ls || 0); return { w: m.w }; });
  ms.forEach(m => tot += m.w); tot += gap * (items.length - 1); let x = cx - tot / 2; const x00 = x; let asc = 0, desc = 0;
  items.forEach((it, i) => {
    if (it.arrow) { arrowH(x, y - (it.size || 36) * 0.32, ms[i].w, it.col || INK, clamp((NOW - t0) / 0.25), 3.2); }
    else { TX({ id: id + '_' + i, s: it.s, x, y, size: it.size, w: it.w, mono: it.mono, col: it.col, t0: it.t0 ?? t0, d: it.d ?? 0.25, align: 'l', grp: o.grp, halo: o.halo, haloCol: o.haloCol, ls: it.ls }); const m = inkM(it.s, fontOf(it, it.size), it.ls || 0); asc = Math.max(asc, m.asc); desc = Math.max(desc, m.desc); }
    x += ms[i].w + gap;
  });
  if (NOW >= t0) BOX.push({ id: id + '_u', text: items.map(i => i.s || '→').join(' '), x0: x00, x1: x00 + tot, y0: y - asc + DY, y1: y + desc + DY, a: 1, done: NOW >= t0 + 0.3, grp: o.grp || 'txt', ctr: cx, u: true });
  return { x0: x00, x1: x00 + tot };
}
function arrowH(x, y, w, col, k, lw = 3) {      // mũi tên → vẽ bằng nét
  if (k <= 0) return; g.save(); g.strokeStyle = col; g.lineWidth = lw; g.lineCap = 'round'; g.lineJoin = 'round'; const xe = x + w * eo(k);
  g.beginPath(); g.moveTo(x, y); g.lineTo(xe, y); g.stroke(); if (k > .6) { const h = 9 * eo(seg(k, .6, 1)); g.beginPath(); g.moveTo(xe - h, y - h); g.lineTo(xe, y); g.lineTo(xe - h, y + h); g.stroke(); } g.restore();
}
function rr(x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, w, h, r); }
// thẻ giấy: viền ink 2 px, đáy dày (khối phẳng ba sắc độ, chỉ lệch xuống để giữ đối xứng ngang)
function CARD(x, y, w, h, t0, o = {}) {
  if (NOW < t0) return 0; const k = eo((NOW - t0) / (o.d ?? 0.35)), e = o.e ?? 7; g.save(); g.globalAlpha = k;
  rr(x, y + e, w, h, 16); g.fillStyle = o.edge || '#CFC8B6'; g.fill();
  rr(x, y, w, h, 16); g.fillStyle = o.fill || PAPER; g.fill(); g.lineWidth = 2; g.strokeStyle = INK; g.stroke(); g.restore(); return k;
}
const mk = (cx, cy, k, cz = 0) => { const I = new Iso(g, 2 * cx, 2 * cy); I.cam = { x: 0, y: 0, z: cz, k }; return I; };
function isoRing(I, x, y, z, r, col, a, lw = 3.2) {
  if (a <= 0) return; const [sx, sy] = I.P(x, y, z), k = I.cam.k; g.save(); g.globalAlpha = a; g.strokeStyle = col; g.lineWidth = lw; g.beginPath(); g.ellipse(sx, sy, 1.2247 * r * k, 0.7071 * r * k, 0, 0, TAU); g.stroke(); g.restore();
}
function tick(cx, cy, s, col, k, lw = 5) { if (k <= 0) return; g.save(); g.strokeStyle = col; g.lineWidth = lw; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); const a = [cx - s * .5, cy], b = [cx - s * .15, cy + s * .38], c = [cx + s * .5, cy - s * .42]; g.moveTo(a[0], a[1]); if (k < .4) g.lineTo(lerp(a[0], b[0], k / .4), lerp(a[1], b[1], k / .4)); else { g.lineTo(b[0], b[1]); g.lineTo(lerp(b[0], c[0], (k - .4) / .6), lerp(b[1], c[1], (k - .4) / .6)); } g.stroke(); g.restore(); }
function cross(cx, cy, s, col, k, lw = 5) { if (k <= 0) return; g.save(); g.strokeStyle = col; g.lineWidth = lw; g.lineCap = 'round'; const r = s * .4; g.beginPath(); g.moveTo(cx - r, cy - r); g.lineTo(lerp(cx - r, cx + r, Math.min(1, k * 2)), lerp(cy - r, cy + r, Math.min(1, k * 2))); if (k > .5) { g.moveTo(cx + r, cy - r); g.lineTo(lerp(cx + r, cx - r, (k - .5) * 2), lerp(cy - r, cy + r, (k - .5) * 2)); } g.stroke(); g.restore(); }

// ───────── IT-15: đồ thị chờ khoá trên một bảng nổi hình thoi ─────────
const STONE = tri('#A7A39A'), CREAM = ['#FBF4E6', '#F2E6D0', '#D9C8A9'];
const MINT = '#1C8A6B', BLUEI = '#2F6FB8', AMBI = '#B97F10';
const S = 7.5;                                                      // cạnh hình vuông (đơn vị thế giới)
const NODE = { K1: [0, 0], B: [S, 0], K2: [S, S], A: [0, S] };       // trong khung hình: K1 trên, A trái, B phải, K2 dưới
const EDGES = [                                                     // vòng: A chờ K2, K2 do B giữ, B chờ K1, K1 do A giữ
  { id: 'wA', from: 'A', to: 'K2', kind: 'wait' }, { id: 'hB', from: 'K2', to: 'B', kind: 'hold' },
  { id: 'wB', from: 'B', to: 'K1', kind: 'wait' }, { id: 'hA', from: 'K1', to: 'A', kind: 'hold' }];
const cyOf = t => lerp(800, 640, eio(seg(t, K.beat3 - 0.5, K.beat3 + 0.6)));
const kOf = t => lerp(38 * (1 + 0.03 * ss(t / 3.8)), 34, eio(seg(t, K.beat3 - 0.5, K.beat3 + 0.6)));
function camOf(t) {                                                 // truck nhẹ theo vòng ở nhịp 2 (follow route)
  const seq = [[K.b2_A, 'A'], [K.b2_cho2 - 0.1, 'K2'], [K.b2_B - 0.1, 'B'], [K.b2_choB, 'K1'], [K.b2_khong, null]];
  let ox = 0, oy = 0; if (t >= K.beat2 - 0.3 && t < K.beat3) {
    let w = 0; for (let i = 0; i < seq.length; i++) { const [a, n] = seq[i], b = i + 1 < seq.length ? seq[i + 1][0] : a + 0.6; const e = ss(seg(t, a - 0.2, a + 0.4)) * (1 - ss(seg(t, b - 0.2, b + 0.4)) * (i + 1 < seq.length ? 1 : 1)); if (n) { ox += 0.12 * (NODE[n][0] - S / 2) * e; oy += 0.12 * (NODE[n][1] - S / 2) * e; } }
  } return [S / 2 + ox, S / 2 + oy];
}
function DI(t) { const cy = cyOf(t), I = mk(CX, cy, kOf(t)); const [cx_, cy_] = camOf(t); I.cam.x = cx_; I.cam.y = cy_; return I; }
const nodeP = (I, n, z = 0) => I.P(NODE[n][0], NODE[n][1], z);
function boardD(I) {                                               // bảng nổi hình thoi + tầng
  const m = 1.2, a = -m, w = S + 2 * m, th = 2.4;
  I.box(a, a, -th, w, w, th * .45, T.b3, { cull: false, layer: 0 }); I.box(a, a, -th * .55, w, w, th * .38, T.b2, { cull: false, layer: 0 }); I.box(a, a, -th * .17, w, w, th * .17, T.b1, { cull: false, layer: 0 });
  const [sx, sy] = I.P(S / 2, S / 2, -th); g.save(); const R = S * 1.5 * I.cam.k * 0.95; g.translate(sx, sy + 12); g.scale(1, .36); const gr = g.createRadialGradient(0, 0, 10, 0, 0, R); gr.addColorStop(0, 'rgba(60,50,40,.22)'); gr.addColorStop(1, 'rgba(60,50,40,0)'); g.fillStyle = gr; g.beginPath(); g.arc(0, 0, R, 0, TAU); g.fill(); g.restore();
}
function lockM(I, n, num, o = {}) {
  const [x, y] = NODE[n], tb = o.tri || STONE;
  I.box(x - .85, y - .65, 0, 1.7, 1.3, 1.25, tb, { cull: false });
  I.box(x - .6, y - .13, 1.25, .26, .26, .95, T.slate, { cull: false, bias: .05 }); I.box(x + .34, y - .13, 1.25, .26, .26, .95, T.slate, { cull: false, bias: .05 }); I.box(x - .6, y - .13, 2.2, 1.2, .26, .26, T.slate, { cull: false, bias: .06 });
  if (num !== '') I.text3(String(num), x - .27, y + .66, .98, { plane: 'xz', size: 1.0, tri: CREAM, weight: 700, font: 'BVP' });
}
function peopleM(I, n, o = {}) {
  const [x, y] = NODE[n]; I.bill(x, y, 0, gg => person(gg, { h: 4.2, body: n === 'A' ? '#4A8FD6' : '#EDAE3A', hat: n === 'A' ? 'cap' : null, hatColor: '#2A62A8', hair: n === 'B' ? '#5B3A2A' : null, face: n === 'A' ? 1 : -1, arm: o.arm ?? .3 }), { r: 3, bias: 0.3 });
}
// cạnh: vẽ nét trên mặt bảng; prog∈[0,1] độ dài; coral∈[0,1] phần đã đổi san hô; col nền
function edgeD(I, e, prog, coral, col = INK, o = {}) {
  if (prog <= 0) return; const p = o.pf || NODE[e.from], q = o.pt || NODE[e.to], dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy), r0 = o.r0 ?? 1.45, ux = dx / L, uy = dy / L;
  const a = [p[0] + ux * r0, p[1] + uy * r0], b = [q[0] - ux * r0, q[1] - uy * r0], pa = I.P(a[0], a[1], .12), pb = I.P(b[0], b[1], .12);
  const hx = lerp(pa[0], pb[0], prog), hy = lerp(pa[1], pb[1], prog), dash = e.kind === 'wait', lw = o.lw ?? (dash ? 6 : 8);
  g.save(); g.lineCap = 'round'; g.globalAlpha = o.alpha ?? 1; if (dash) g.setLineDash([16, 12]);
  g.strokeStyle = col; g.lineWidth = lw; g.beginPath(); g.moveTo(pa[0], pa[1]); g.lineTo(hx, hy); g.stroke();
  if (coral > 0) { g.strokeStyle = o.cc || CORAL; g.beginPath(); g.moveTo(pa[0], pa[1]); g.lineTo(lerp(pa[0], hx, coral), lerp(pa[1], hy, coral), 0); g.stroke(); }
  g.setLineDash([]);
  if (prog > .92 && !o.noArrow) { const ang = Math.atan2(pb[1] - pa[1], pb[0] - pa[0]), h = 20, ca = coral > .98; g.fillStyle = ca ? (o.cc || CORAL) : col; g.beginPath(); g.moveTo(pb[0], pb[1]); g.lineTo(pb[0] - h * Math.cos(ang - .45), pb[1] - h * Math.sin(ang - .45)); g.lineTo(pb[0] - h * Math.cos(ang + .45), pb[1] - h * Math.sin(ang + .45)); g.closePath(); g.fill(); }
  g.restore(); return { mid: [(pa[0] + pb[0]) / 2, (pa[1] + pb[1]) / 2] };
}
// tiện ích chữ có thời hạn (t1) và vị trí tâm
function TXV(o, t1) { if (NOW >= t1) return null; const fo = clamp((t1 - NOW) / 0.25); return TX({ ...o, a: (o.a ?? 1) * fo }); }
const TCV = (id, s, y, size, t0, t1, o = {}) => TXV({ id, s, x: CX, y, size, t0, ...o }, t1);
function FLAG(t) {                                                  // cờ "Ví dụ giả định": thẻ giấy viền đứt, giữ suốt phần nội dung
  const s = 'Ví dụ giả định', m = inkM(s, '600 30px BVP'), w = m.w + 64, x0 = CX - w / 2, y0 = 262, h = 52, t1 = K.beat11 - 0.1;
  if (t >= t1) return; const a = clamp((t1 - t) / 0.25);
  g.save(); g.globalAlpha = a; rr(x0, y0, w, h, 14); g.fillStyle = PAPER; g.fill(); g.setLineDash([9, 7]); g.lineWidth = 2.5; g.strokeStyle = INK; g.stroke(); g.setLineDash([]); g.restore();
  TX({ id: 'flag', s, x: CX, y: y0 + 36, size: 30, w: 600, t0: -1, d: 0.01, grp: 'flag', halo: false, a });
}
// danh sách bốn điều kiện (thẻ giấy)
const ROWS = ['Mutual exclusion', 'Hold and wait', 'No preemption', 'Circular wait'];
const CARD_XY = [190, 926, 700, 350];
function pill(i, t, st, t0) {                                       // st: 'slot'|'name'|'lit'|'done'|'off'
  const y = 1073 + i * 56 - 23, x = 230, w = 620, h = 46; const k = eo((t - t0) / 0.3); if (k <= 0) return;
  g.save(); g.globalAlpha = k; const lit = st === 'lit', off = st === 'off', done = st === 'done';
  rr(x, y + 4, w, h, 12); g.fillStyle = '#CFC8B6'; g.fill(); rr(x, y, w, h, 12); g.fillStyle = lit ? T.amber[0] : off ? '#DAD6CA' : done ? '#F4E6BE' : PAPER; g.fill(); g.lineWidth = 2; g.setLineDash(st === 'slot' ? [8, 6] : []); g.strokeStyle = INK; g.stroke(); g.setLineDash([]);
  g.beginPath(); g.arc(262, y + h / 2, 17, 0, TAU); g.fillStyle = off ? '#B8B2A6' : INK; g.fill(); g.restore();
  TX({ id: 'pn' + i, s: String(i + 1), x: 262, y: y + h / 2 + 11, size: 30, w: 700, col: PAPER, t0: t0, d: 0.15, grp: 'pill', halo: false, a: k });
  if (st !== 'slot') { TX({ id: 'pt' + i, s: ROWS[i], x: CX, y: y + h / 2 + 11, size: 32, w: 600, col: off ? '#7A766B' : INK, t0: t0, d: 0.2, grp: 'pill', halo: false, a: k }); if (off) { g.save(); g.strokeStyle = '#7A766B'; g.lineWidth = 3; g.beginPath(); const m = inkM(ROWS[i], '600 32px BVP'); g.moveTo(CX - m.w / 2 - 6, y + h / 2); g.lineTo(CX + m.w / 2 + 6, y + h / 2); g.stroke(); g.restore(); } }
}
const rowSt = (t, i, tStart, tEnd) => t < tStart ? 'name' : t < tEnd ? 'lit' : 'done';
// ───────── cảnh DIAMOND (nhịp 1–5) ─────────
function S1(t) {
  const I = DI(t), k = I.cam.k, cy = cyOf(t); if (t > K.beat3 - 0.5 && t < K.beat3 + 0.7) MOVING_ = true;
  boardD(I); I.flush();
  // cạnh
  const cho = K.b1_cho, pw = { wA: seg(t, cho, cho + 0.8), wB: seg(t, cho + 0.8, K.b1_gia - 0.1), hA: 1, hB: 1 };
  const run = ss(seg(t, K.b2_ditiep - 0.2, K.b2_dl + 0.15)) * 4, brk = ss(seg(t, K.b5_dl, K.b5_dl + 0.9));
  const w4 = (a, b) => ss(seg(t, a, a + 0.25)) * (1 - ss(seg(t, b - 0.25, b))), a3H = w4(K.b4_3 - 0.1, K.b4_4 - 0.1);
  const info = {}; EDGES.forEach((e, i) => {
    let p = pw[e.id], cc = clamp(run - i) * (1 - brk * (e.id === 'wA' ? 1 : .85));
    if (e.id === 'wA') p = pw.wA * (1 - 0.45 * brk);                    // cạnh chờ của A đứt giữa chừng khi thiếu một điều kiện
    const col = brk > 0 ? mix(INK, '#9A9588', brk) : INK;
    if (a3H > 0 && e.kind === 'hold') edgeD(I, e, 1, 0, '#F2C55C', { lw: 24, alpha: a3H * .8, noArrow: true });
    info[e.id] = edgeD(I, e, p, cc, brk > 0 ? hex(col) : INK);
  });
  // nút
  lockM(I, 'K1', 1); lockM(I, 'K2', 2); peopleM(I, 'A', { arm: .35 }); peopleM(I, 'B', { arm: .35 }); I.flush();
  // tracking ring theo điều kiện (nhịp 4)
  const R = (n, r, a) => { if (a > 0) isoRing(I, NODE[n][0], NODE[n][1], 0, r, INK, a, 3.4); };
  const a1 = w4(K.b4_mut - 0.3, K.b4_2 - 0.1), a2 = w4(K.b4_2 - 0.1, K.b4_3 - 0.1), a3 = w4(K.b4_3 - 0.1, K.b4_4 - 0.1);
  R('K1', 1.7, a1); R('K2', 1.7, a1); R('A', 1.6, a2); R('B', 1.6, a2);
  // nhãn nút
  const [ax, ay] = nodeP(I, 'A'), [bx, by] = nodeP(I, 'B'), [k1x, k1y] = nodeP(I, 'K1'), [k2x, k2y] = nodeP(I, 'K2');
  TX({ id: 'nA', s: 'Luồng A', x: ax, y: ay - 4.2 * k - 18, size: 32, w: 600, t0: -1, d: .01, grp: 'node' }); TX({ id: 'nB', s: 'Luồng B', x: bx, y: by - 4.2 * k - 18, size: 32, w: 600, t0: -1, d: .01, grp: 'node' });
  TX({ id: 'nK1', s: 'Khoá 1', x: k1x, y: k1y - 2.7 * k - 18, size: 32, w: 600, t0: -1, d: .01, grp: 'node' }); TX({ id: 'nK2', s: 'Khoá 2', x: k2x, y: k2y + 1.2 * k + 44, size: 32, w: 600, t0: -1, d: .01, grp: 'node' });
  // nhãn cạnh giữ / chờ (ra phía ngoài vòng)
  const ctr = I.P(S / 2, S / 2, 0), lab = (id, s, t0) => { const m = info[id]; if (!m || t < t0) return; const vx = m.mid[0] - ctr[0], vy = m.mid[1] - ctr[1], n = Math.hypot(vx, vy) || 1; TX({ id: 'e' + id, s, x: m.mid[0] + vx / n * 54, y: m.mid[1] + vy / n * 38 + 10, size: 30, w: 600, col: INK2, t0, d: .2, grp: 'edge', halo: true }); };
  lab('hA', 'giữ', 0); lab('hB', 'giữ', 0); lab('wA', 'chờ', cho + 0.5); lab('wB', 'chờ', cho + 1.3);
  // tiêu đề hook (khung 0 đủ chữ)
  if (t < K.beat2 - 0.2) { const o = clamp((K.beat2 - 0.05 - t) / 0.3); g.save(); g.globalAlpha = o; TC('title1', 'Deadlock', 400, 60, -1, { w: 600, d: 0.01, a: o }); TC('title2', 'xảy ra khi nào?', 474, 60, -1, { w: 600, d: 0.01, a: o }); g.restore(); }
  // hai dòng giữ/chờ (nhịp 2)
  TCV('l2a', 'A giữ khoá 1, chờ khoá 2', 1150, 36, K.b2_A - 0.1, K.beat3 - 0.35, { w: 600, grp: 'l2' });
  TCV('l2b', 'B giữ khoá 2, chờ khoá 1', 1210, 36, K.b2_B - 0.1, K.beat3 - 0.35, { w: 600, grp: 'l2' });
  if (t > K.b2_dl && t < K.beat3 + 0.2) { const o = ss(seg(t, K.b2_dl, K.b2_dl + 0.3)) * (1 - ss(seg(t, K.beat3 - 0.2, K.beat3 + 0.2))); TX({ id: 'dl', s: 'Deadlock', x: CX, y: cy + 20, size: 58, w: 700, col: CORAL, t0: K.b2_dl, d: .3, grp: 'dl', a: o, halo: true }); }
  // thẻ bốn điều kiện (nhịp 3–5)
  const c0 = K.beat3 + 0.5; if (t > c0 - 0.1 && t < K.beat6) {
    const kk = CARD(CARD_XY[0], CARD_XY[1], CARD_XY[2], CARD_XY[3], c0);
    TCV('h1', 'Cần đủ 4 điều kiện', 976, 38, c0 + 0.1, K.b5_dl - 0.7, { w: 700, grp: 'hdr' });
    TCV('h5', 'Thiếu 1 điều kiện, không deadlock', 976, 36, K.beat5 + 0.1, K.beat6 - 0.4, { w: 700, grp: 'hdr' });
    TCV('src', 'Coffman và cộng sự (1971), qua OSTEP', 1026, 30, K.b3_cof - 0.2, K.beat6 - 0.4, { col: INK2, grp: 'src' });
    const slotT = [14.9, 15.9, 16.9, 18.0], nm = [K.b4_1 - 0.05, K.b4_2 - 0.05, K.b4_3 - 0.05, K.b4_4 - 0.05], en = [K.b4_2 - 0.05, K.b4_3 - 0.05, K.b4_4 - 0.05, K.beat5];
    for (let i = 0; i < 4; i++) {
      let st = t < nm[i] ? 'slot' : rowSt(t, i, nm[i] + 0.7, en[i]); if (i === 3 && t >= K.b5_dl) st = 'off'; if (i !== 3 && t >= K.b5_dl) st = 'done';
      if (t < slotT[i]) continue; pill(i, t, st, slotT[i]);
    }
  }
}
// ───────── cảnh CODE (nhịp 6) ─────────
const CODE_X = 160, CODE_W = 760, CODE_L = 184;
function S6(t) {
  const L = ON.code, y0 = 470, ph = 54;
  TXV({ id: 'c_h', s: 'Python 3 (rút gọn)', x: CX, y: 440, size: 30, w: 600, col: INK2, t0: K.beat6 + 0.15, d: .3, grp: 'hdr' }, 1e9);
  CARD(CODE_X, y0, CODE_W, ph * L.length + 50, K.beat6 + 0.1);
  const hl = (i, ta, tb) => { const a = ss(seg(NOW, ta, ta + 0.2)) * (1 - ss(seg(NOW, tb - 0.2, tb))); if (a <= 0) return; g.save(); g.globalAlpha = a * .9; rr(CODE_X + 14, y0 + 22 + i * ph + 4, CODE_W - 28, ph - 6, 8); g.fillStyle = '#F6DC94'; g.fill(); g.restore(); };
  hl(4, K.b6_time - 0.25, K.b6_A - 0.1); hl(3, K.b6_slip - 0.3, K.b6_vi + 0.8);
  L.forEach((s0, i) => { const ind = s0.length - s0.trimStart().length, s = s0.trimStart(); TX({ id: 'code' + i, s, x: CODE_L + ind * 18.3, y: y0 + 22 + i * ph + 36, size: 30, mono: true, t0: K.beat6 + 0.5 + i * 0.28, d: .35, align: 'l', ls: 0.3, grp: 'code', halo: false, u: false }); });
  // hai hàng tuyến lấy khoá
  const rows = [['Luồng A', 'Khoá 1', 'Khoá 2', K.b6_A, '#4A8FD6'], ['Luồng B', 'Khoá 2', 'Khoá 1', K.b6_B, '#EDAE3A']];
  rows.forEach(([a, b, c, t0, col], r) => {
    const y = 960 + r * 96, w = 170, gap = 60, x0 = CX - (3 * w + 2 * gap) / 2, xs = [x0, x0 + w + gap, x0 + 2 * (w + gap)], names = [a, b, c], ts = [t0 - .05, t0 + .5, t0 + .85 + (r ? .25 : 0)];
    for (let j = 0; j < 3; j++) { const k = CARD(xs[j], y, w, 62, ts[j], { d: .3, fill: j === 0 ? tri(col)[0] : '#E6E2D6' }); if (k > 0) TX({ id: 'rt' + r + j, s: names[j], x: xs[j] + w / 2, y: y + 42, size: 30, w: 600, t0: ts[j], d: .2, grp: 'chip', halo: false }); if (j < 2) arrowH(xs[j] + w + 8, y + 31, gap - 16, INK, clamp((NOW - ts[j + 1] + .2) / 0.3), 3.4); }
  });
}
// ───────── cảnh KẾT QUẢ (nhịp 7) ─────────
function S7(t) {
  const y0 = 470, B = ON.bug, split = s => { const i = s.indexOf(' (van'); return [s.slice(0, i), s.slice(i + 1)]; };
  const [a1, a2] = split(B.a), [b1, b2] = split(B.b); assert2(a1 + ' ' + a2 === B.a && b1 + ' ' + b2 === B.b);
  TXV({ id: 'r_h', s: 'Kết quả bản lỗi', x: CX, y: 440, size: 30, w: 600, col: INK2, t0: K.beat7 + 0.15, d: .3, grp: 'hdr' }, 1e9);
  CARD(CODE_X, y0, CODE_W, 300, K.beat7 + 0.1);
  const LL = [[B.head, 0], [a1, 1], [a2, 1.0], [b1, 2], [b2, 2.0]], lh = 46, tx = 215;
  const lines = [B.head, a1, a2, b1, b2], ind = [0, 0, 1, 0, 1];
  lines.forEach((s, i) => TX({ id: 'log' + i, s, x: tx + ind[i] * 36, y: y0 + 56 + i * lh + (i > 0 ? 10 : 0), size: 30, mono: true, t0: K.beat7 + 0.35 + i * 0.12, d: .3, align: 'l', ls: 0.3, grp: 'code', halo: false }));
  [1, 3].forEach((li, q) => { g.save(); g.globalAlpha = clamp((NOW - K.beat7 - 0.5) / .3); g.fillStyle = CORAL; g.fillRect(CODE_X + 24, y0 + 56 + li * lh + 10 - 28, 8, 2 * lh - 14); g.restore(); });
  // chú thích riêng (không sửa log)
  const pl = (id, s, y, size, t0, col, w) => { const m = inkM(s, `600 ${size}px BVP`), pw = m.w + 64, k = eo((NOW - t0) / .35); if (k <= 0) return; g.save(); g.globalAlpha = k; rr(CX - pw / 2, y, pw, size + 38, 14); g.fillStyle = PAPER; g.fill(); g.setLineDash([9, 7]); g.lineWidth = 2.5; g.strokeStyle = col || INK; g.stroke(); g.restore(); TX({ id, s, x: CX, y: y + size + 12, size, w: 600, col: col || INK, t0, d: .3, grp: 'plate', halo: false }); };
  pl('p1', 'HẾT GIỜ (do timeout của ví dụ)', 820, 36, K.b7_hetgio - 0.1, INK);
  pl('p2', 'Timeout không sửa deadlock', 960, 40, K.b7_to2 - 0.1, CORAL);
  TX({ id: 'p3', s: 'chỉ giúp thoát khỏi chờ vô hạn', x: CX, y: 1100, size: 34, w: 400, col: INK2, t0: K.b7_thoat - 0.5, d: .4, grp: 'plate' });
}
function assert2(c) { if (!c) throw new Error('log split'); }
// ───────── cảnh SỬA (nhịp 8–10) ─────────
function D2(t) {
  const k0 = 34 * (1 + 0.03 * ss(seg(t, K.beat8, K.beat8 + 5)) - 0.03 * ss(seg(t, K.beat9, K.beat10))), I = mk(CX, 640, k0); I.cam.x = S / 2; I.cam.y = S / 2;
  boardD(I); I.flush();
  const bpos = [lerp(S, 3.0, eio(seg(t, K.b8_B + 0.15, K.b8_1 + 0.5))), 0], moving = t > K.b8_B + 0.1 && t < K.b8_1 + 0.6, bob = moving ? Math.abs(Math.sin(t * 9)) * 0.12 : 0;
  const retr = ss(seg(t, K.b8_B - 0.2, K.b8_B + 0.35)), cc0 = 1 - ss(seg(t, K.b8_B - 0.2, K.b8_1));
  const info = {};
  info.hA = edgeD(I, EDGES[3], 1, cc0, INK);
  info.hB = edgeD(I, EDGES[1], 1 - retr, cc0, INK);
  info.wA = edgeD(I, EDGES[0], 1 - ss(seg(t, K.b8_2 - 0.2, K.b8_2 + 0.3)), cc0, INK);
  info.wB = edgeD(I, EDGES[2], (1 - ss(seg(t, K.b8_ca, K.b8_ca + 0.6))) * (t > K.b8_B + 0.1 ? 1 : 1), cc0, INK, { pf: bpos, r0: t > K.b8_B + 0.8 ? 0.95 : 1.45, alpha: 1 });
  info.hA2 = edgeD(I, { from: 'K2', to: 'A', kind: 'hold' }, ss(seg(t, K.b8_2 + 0.2, K.b8_2 + 0.9)), 1, MINT, { cc: MINT });
  // thứ tự đúng 1 → 2: mũi tên bạc hà dọc K1→K2 ở giữa bảng
  const ordA = ss(seg(t, K.b8_moi, K.b8_vong)); if (ordA > 0) { const p1 = I.P(1.8, 1.8, .12), p2 = I.P(S - 1.8, S - 1.8, .12), hx = lerp(p1[0], p2[0], ordA), hy = lerp(p1[1], p2[1], ordA); g.save(); g.strokeStyle = MINT; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); g.moveTo(p1[0], p1[1]); g.lineTo(hx, hy); g.stroke(); if (ordA > .95) { const ang = Math.atan2(p2[1] - p1[1], p2[0] - p1[0]); g.fillStyle = MINT; g.beginPath(); g.moveTo(p2[0], p2[1]); g.lineTo(p2[0] - 22 * Math.cos(ang - .45), p2[1] - 22 * Math.sin(ang - .45)); g.lineTo(p2[0] - 22 * Math.cos(ang + .45), p2[1] - 22 * Math.sin(ang + .45)); g.closePath(); g.fill(); } g.restore(); }
  lockM(I, 'K1', 1); lockM(I, 'K2', 2); peopleM(I, 'A', { arm: .35 });
  I.bill(bpos[0], bpos[1], 0, gg => person(gg, { h: 4.2, body: '#EDAE3A', hair: '#5B3A2A', face: -1, arm: .3, bob }), { r: 3, bias: 0.3 }); I.flush();
  // nhãn
  const k = I.cam.k, [ax, ay] = nodeP(I, 'A'), [k1x, k1y] = nodeP(I, 'K1'), [k2x, k2y] = nodeP(I, 'K2'), bx = I.P(bpos[0], bpos[1], 0);
  TX({ id: 'nA', s: 'Luồng A', x: ax, y: ay - 4.2 * k - 18, size: 32, w: 600, t0: -1, d: .01, grp: 'node' }); const mB = ss(seg(t, K.b8_B + 0.5, K.b8_1 + 0.6)), lbx = bx[0] + 118 * mB, lby = bx[1] - 4.2 * k * lerp(1, .74, mB) - 18 * (1 - mB) + 10 * mB;
  TX({ id: 'nB', s: 'Luồng B', x: lbx, y: lby, size: 32, w: 600, t0: -1, d: .01, grp: 'node' });
  TX({ id: 'nK1', s: 'Khoá 1', x: k1x, y: k1y - 2.7 * k - 18, size: 32, w: 600, t0: -1, d: .01, grp: 'node' }); TX({ id: 'nK2', s: 'Khoá 2', x: k2x, y: k2y + 1.2 * k + 44, size: 32, w: 600, t0: -1, d: .01, grp: 'node' });
  // tick bạc hà khi cả hai lấy được
  const tk = (n, x, y, t0) => tick(x, y, 56, MINT, ss(seg(t, t0, t0 + 0.35)), 8);
  tk('A', ax - 94, ay - 4.2 * k - 28, K.b8_ca + 0.1); tk('B', lbx + 104, lby - 14, K.b8_ca + 0.5);
  // thẻ bên dưới
  const c0 = K.beat8 + 0.3; CARD(CARD_XY[0], CARD_XY[1], CARD_XY[2], CARD_XY[3], c0);
  const t8b = K.b8_ca - 0.6, t9 = K.beat9 - 0.2;
  TCV('d_t1', 'Sửa: A và B đều lấy', 980, 34, c0 + 0.1, t8b, { w: 700, grp: 'hdr' }); TCV('d_t2', 'khoá 1 rồi khoá 2', 1030, 34, c0 + 0.1, t8b, { w: 700, grp: 'hdr' });
  TCV('d_cap', 'thứ tự khoá của B', 1076, 30, K.b8_B - 0.2, t8b, { col: INK2, grp: 'cap' });
  const band = (y, col, t0, t1) => { const k = eo((NOW - t0) / .3) * (NOW < t1 ? 1 : 0); if (k <= 0) return; g.save(); g.globalAlpha = k; rr(CX - 230, y, 460, 44, 10); g.fillStyle = col; g.fill(); g.restore(); };
  band(1096, '#F6D6CF', K.b8_B, t8b); band(1148, '#CBEBDD', K.b8_1 - 0.4, t8b);
  TXV({ id: 'df1', s: '- ' + ON.tuple_bug, x: CX, y: 1128, size: 32, mono: true, col: '#A33A28', t0: K.b8_B, d: .3, ls: .3, grp: 'diff', halo: false }, t8b);
  TXV({ id: 'df2', s: '+ ' + ON.tuple_fix, x: CX, y: 1180, size: 32, mono: true, col: '#12684F', t0: K.b8_1 - 0.4, d: .3, ls: .3, grp: 'diff', halo: false }, t8b);
  TCV('d_r1', 'Kết quả bản sửa: cả hai lấy', 980, 34, t8b + 0.1, t9, { w: 700, grp: 'hdr' }); TCV('d_r2', 'được cả hai khoá', 1030, 34, t8b + 0.1, t9, { w: 700, grp: 'hdr' });
  [ON.fix.head, ON.fix.a, ON.fix.b].forEach((s, i) => TXV({ id: 'fx' + i, s, x: 333, y: 1110 + i * 52, size: 30, mono: true, t0: K.b8_ca - 0.1 + i * 0.25, d: .35, align: 'l', ls: .3, grp: 'code', halo: false }, t9));
  // phase 9–10: thẻ bốn điều kiện trở lại
  if (t > t9 - 0.1) {
    const h9a = K.b9_pha - 0.3, h9b = K.b9_thutu - 0.1, h10 = K.beat10 + 0.3, h10b = K.b10_pha - 0.15;
    TCV('e_h1', 'Phá circular wait', 976, 38, h9a, h9b, { w: 700, grp: 'hdr' });
    TCV('e_h2', 'Thứ tự khoá chỉ là quy ước', 976, 38, h9b, h10 - 0.1, { w: 700, grp: 'hdr' });
    TCV('e_h3', 'Đủ 4 điều kiện mới deadlock', 976, 38, h10, h10b, { w: 700, grp: 'hdr' });
    TCV('e_h4', 'Phá 1 điều kiện: tránh được', 976, 38, h10b, 1e9, { w: 700, grp: 'hdr', col: MINT });
    TCV('e_src', 'Nguồn: OSTEP, chương 32', 1026, 30, h10, 1e9, { col: INK2, grp: 'src' });
    for (let i = 0; i < 4; i++) {
      let st = 'done'; if (t >= K.b9_circ - 0.5 && i === 3) st = 'off'; if (t >= h10 - 0.1) st = t >= K.b10_du + i * 0.14 ? 'lit' : 'done'; if (t >= h10b && i === 3) st = 'off'; if (t >= h10b && i < 3) st = 'done';
      pill(i, t, st, t9 + 0.05 + i * 0.1);
    }
  }
}
// ───────── cảnh OUTRO ─────────
function S11(t) {
  const I = mk(CX, 560, 28); I.cam.x = 0; I.cam.y = 0; NODE.O = [0, 0]; lockM(I, 'O', '', { tri: T.mint }); I.flush();
  tick(CX, 410, 70, MINT, ss(seg(t, K.beat11 + 0.3, K.beat11 + 0.8)), 9);
  CARD(190, 720, 700, 250, K.beat11 + 0.1);
  TC('o1', 'Follow kênh và ấn thích', 810, 44, K.beat11 + 0.3, { w: 700, grp: 'outro', halo: false }); TC('o2', 'để không bỏ lỡ video mới!', 874, 44, K.beat11 + 0.6, { w: 700, grp: 'outro', halo: false });
  TC('tts', 'Giọng đọc tạo bằng TTS (AI)', 1040, 30, K.beat11 + 1.0, { col: INK2, grp: 'tts' });
}

const SCN = [];
// ───────── phụ đề: nhãn bản đồ ─────────
function SUB(t) {
  let c = TL.cues.find(c => c.burn && t >= c.t0 && t < c.t1 + 0.0) || (TL.cues.find(c => !c.burn && t >= c.t0 && t < c.t1)); if (!c) c = TL.cues.find(p => p.burn && t >= p.t1 && t < p.t1 + 0.12 && TL.cues.some(n => n.burn && n.t0 >= t && n.t0 - p.t1 < 0.25)); if (!c) return; if (!c.burn) return;
  const lines = c.text.split('\n').map(s => s.replace(/ /g, ' ')), size = 40, f = `400 ${size}px BVP`;
  const ms = lines.map(s => inkM(s, f)), w = Math.max(...ms.map(m => m.w)) + 56, h = lines.length === 2 ? 118 : 70, y1 = 1436, y0 = y1 - h;
  const prev = TL.cues.find(p => p.burn && Math.abs(p.t1 - c.t0) < 0.25), te = c.t0 === 0 || prev ? -1 : c.t0, a = clamp((t - te) / 0.15);
  g.save(); g.globalAlpha = a; rr(CX - w / 2, y0 + 5, w, h, 14); g.fillStyle = '#CFC8B6'; g.fill(); rr(CX - w / 2, y0, w, h, 14); g.fillStyle = PAPER; g.fill(); g.lineWidth = 2; g.strokeStyle = INK; g.stroke();
  // chip khối iso nhỏ ở giữa mép trên
  const I = new Iso(g, 2 * CX, 2 * (y0 - 6)); I.cam = { x: 0, y: 0, z: 0, k: 9 }; I.box(-1, -1, -1, 2, 2, 2, T.blue, { cull: false }); I.flush(); g.restore();
  lines.forEach((s, i) => { const y = lines.length === 2 ? y0 + 46 + i * 52 : y0 + 46; TX({ id: 'sub' + i, s, x: CX, y, size, w: 400, t0: te + 0.05, d: 0.25, grp: 'sub', haloCol: PAPER, halo: false }); });
}
// ───────── nền ─────────
function BG() {
  g.fillStyle = GROUND; g.fillRect(0, 0, W, H); g.save(); g.fillStyle = 'rgba(120,108,88,.16)';
  for (let r = 0; r < 60; r++) for (let c = -1; c < 14; c++) { const x = c * 86.6 + (r % 2 ? 43.3 : 0), y = r * 50 - 10; g.beginPath(); g.arc(x, y, 2.2, 0, TAU); g.fill(); } g.restore();
}
// ───────── dàn cảnh: bảng trượt lên / rời khung ─────────
function dyOf(sc, t) {
  const es = sc.a - 0.08, ee = es + 0.55, xs = sc.b - 0.34, xe = xs + 0.42; if (t < es || t > xe) return null;
  let dy = 0; if (sc.a > 0 && t < ee) dy += (1 - eo((t - es) / 0.55)) * 1000; if (t > xs) dy -= eio((t - xs) / 0.42) * 1100; return dy;
}
let MOVING_ = false;
function frame(t) {
  NOW = t; BOX = []; MOVING_ = false; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.letterSpacing = '0px'; BG();
  for (const sc of SCN) { const dy = dyOf(sc, t); if (dy === null) continue; if (Math.abs(dy) > 0.5) MOVING_ = true; DY = dy; g.save(); g.translate(0, dy); sc.fn(t); g.restore(); }
  DY = 0; FLAG(t); SUB(t);
}

async function boot() {
  TL = await (await fetch('timeline.json')).json(); K = TL.K; ON = await (await fetch('onscreen.json')).json();
  await Promise.all(['400', '600', '700'].map(w => document.fonts.load(`${w} 40px BVP`, 'Ag đồng ắằẳẵặấầẩẫậ ềểễệ ơờởỡợ ưừửữự'))); await document.fonts.load('500 30px JBM', 'def worker(name, first):');
  SCN.push({ a: 0, b: K.beat6, fn: S1 }, { a: K.beat6, b: K.beat7, fn: S6 }, { a: K.beat7, b: K.beat8, fn: S7 }, { a: K.beat8, b: K.beat11, fn: D2 }, { a: K.beat11, b: 1e9, fn: S11 });
  buildEvents();
  window.DUR = TL.dur; window.SUBS = TL.cues; window.EV = EVL;
  window.TEXTS = t => { frame(t); return BOX.map(b => ({ ...b })); }; window.MOVING = t => { frame(t); return MOVING_; };
  window.render = t => { frame(t); }; window.render(0); window.READY = true;
}
function buildEvents() {
  const E = EVL; E.length = 0; const k = K;
  // hook + nhịp 2: tick marimba theo cạnh vẽ; glock khi vòng khép
  ev(k.b1_cho, 'tick', { p: 60, v: .9 }); ev(k.b1_cho + 0.5, 'tick', { p: 64 }); ev(k.b1_cho + 0.9, 'tick', { p: 67, v: .9 }); ev(k.b1_cho + 1.4, 'tick', { p: 71 });
  ev(0.3, 'plink', { p: 72 }); ev(0.6, 'plink', { p: 75 });
  [k.b2_A, k.b2_cho2, k.b2_B, k.b2_choB].forEach((tt, i) => ev(tt, 'plink', { p: 64 + i * 3 }));
  ev(k.b2_khong, 'land', { v: .6 }); for (let i = 0; i < 4; i++) ev(k.b2_ditiep - 0.2 + i * 0.3, 'tick', { p: 62 + i * 3, v: 1.0 }); ev(k.b2_dl, 'glock', { p: 79 }); ev(k.b2_dl, 'land', { v: 1.0 });
  // nhịp 3-5
  ev(k.beat3 - 0.4, 'whoosh', { v: .5 }); [14.9, 15.9, 16.9, 18.0].forEach((tt, i) => ev(tt, 'pop', { p: 72 + i * 2 })); ev(k.b3_cof, 'plink', { p: 69 });
  [k.b4_1, k.b4_2, k.b4_3, k.b4_4].forEach((tt, i) => { ev(tt - 0.05, 'plink', { p: 67 + i * 2 }); ev(tt - 0.05, 'land', { v: .5 }); });
  ev(k.b5_dl, 'pop', { p: 55 }); ev(k.b5_dl + 0.3, 'glock', { p: 86 });
  // nhịp 6-7
  ev(k.beat6 - 0.4, 'whoosh', { v: .6 }); ON.code.forEach((_, i) => { for (let j = 0; j < 3; j++) ev(k.beat6 + 0.5 + i * 0.28 + j * 0.07, 'type'); });
  ev(k.b6_time - 0.2, 'plink', { p: 74 }); ev(k.b6_slip - 0.25, 'plink', { p: 71 });
  [0, .5, .85, 0, .5, 1.1].forEach((d, i) => ev((i < 3 ? k.b6_A : k.b6_B) + d, 'pop', { p: 69 + (i % 3) * 3 }));
  ev(k.beat7 - 0.4, 'whoosh', { v: .6 }); for (let i = 0; i < 5; i++) ev(k.beat7 + 0.35 + i * 0.12, 'type');
  ev(k.b7_hetgio - 0.1, 'land', { v: .9 }); ev(k.b7_to2 - 0.1, 'land', { v: 1.0 }); ev(k.b7_to2 - 0.1, 'glock', { p: 72 }); ev(k.b7_thoat - 0.5, 'plink', { p: 69 });
  // nhịp 8-10
  ev(k.beat8 - 0.4, 'whoosh', { v: .6 }); ev(k.b8_B, 'land', { v: .6 }); for (let i = 0; i < 4; i++) ev(k.b8_B + 0.2 + i * 0.22, 'tick', { p: 60 + i * 2, v: .7 });
  ev(k.b8_2 + 0.2, 'plink', { p: 76 }); ev(k.b8_vong, 'glock', { p: 84 }); ev(k.b8_ca + 0.1, 'glock', { p: 86 }); ev(k.b8_ca + 0.5, 'glock', { p: 91 });
  ev(k.b9_circ - 0.5, 'pop', { p: 55 }); ev(k.b9_quy - 0.3, 'plink', { p: 67 });
  for (let i = 0; i < 4; i++) ev(k.b10_du + i * 0.14, 'pop', { p: 72 + i * 2 }); ev(k.b10_pha, 'pop', { p: 55 }); ev(k.b10_tranh, 'glock', { p: 88 });
  ev(k.beat11, 'glock', { p: 91 });
  
  const cue = (n, t) => E.push({ t, type: 'cue', name: n }); ['b2', 'b3', 'b4', 'b5', 'b6', 'b7', 'b8', 'b9', 'b10', 'b11'].forEach((n, i) => cue(n, k['beat' + (i + 2)]));
  E.sort((a, b) => a.t - b.t);
}
boot();
