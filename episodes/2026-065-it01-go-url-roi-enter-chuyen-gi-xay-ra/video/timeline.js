// Đạo diễn IT-01 (transit-map, 1080x1920, 30 fps): mọi mốc thời gian lấy từ timeline.json (tools/prepare.py, từ lời đọc thật).
// Chữ trên hình = cột On-screen của script + nhãn phim đã liệt kê ở storyboard.md ("Chữ trên màn hình"). Không gõ lại: các chuỗi dưới đây
// được tools/check_text.py đối chiếu với bảng đó.
import { clamp, lerp, seg, ss, eio, eo, ei, back, track, env } from '/core/lib.js';

const TLJ = await (await fetch('timeline.json')).json();
export const K = TLJ.K, CUES = TLJ.cues, DUR = TLJ.dur;
const g = v => v * 100;                       // G -> đơn vị thế giới
const INK = '#1b1c1e', PAPER = '#f2eee5', MUTED = '#77736b', GREY = '#a29d92';
const RED = '#e3002b', GREEN = '#1f9d57', NAVY = '#24346e', VIOLET = '#7a5fa8';
const F = (w, px) => `${w} ${px}px Inter`;
const ZR = 100 * (1920 / 1080);               // px thật mỗi G ứng với z = 1 (px tham chiếu mỗi đơn vị)
const zOf = pxPerG => pxPerG / ZR;
const bs = n => K['beat' + n], be = n => K['beat' + n + '_end'];

export const SHEET = [g(-6.9), g(-9.5), g(6.9), g(17)];
// 4 vòng đầu đã rõ; nhịp VO: 108 BPM
export const noRoundel = ['Y', 'H', 'P', 'C', 'D1', 'D2'];

// ------------------------------------------------------------ đầu bút (pha vẽ)
// đỏ: mỗi chặng rời ga trước ~1,2 s và tới đúng lúc "Vòng N" (đầu nhịp)
const leave = (n, d) => be(n) - d;
export const PHASES = [
  // nền trang trí: vẽ sẵn ngay từ đầu (trước frame 0), không bút
  { path: 'D1', a: 'DA1', b: 'DA4', t0: -9, t1: -8, year: 0 },
  { path: 'D2', a: 'DB1', b: 'DB4', t0: -9, t1: -8, year: 0 },
  // Yêu cầu: 5 chặng
  { path: 'Y', a: 'S1', b: 'S2', t0: leave(2, 1.45), t1: bs(3), lin: false, year: 0 },
  { path: 'Y', a: 'S2', b: 'S3', t0: leave(3, 1.0), t1: bs(4), year: 0 },
  { path: 'Y', a: 'S3', b: 'S4', t0: leave(4, 1.5), t1: bs(5), year: 0 },
  { path: 'Y', a: 'S4', b: 'S5', t0: leave(5, 1.15), t1: bs(6), year: 0 },
  // https (xanh lá): rời ga 1 ở "Riêng https", đi chậm từng chặng, ĐẾN ga 4 đúng lúc "bắt tay thêm 1 lần nữa"
  { path: 'H', a: 'S1', b: 'S4', t0: K.b2_rieng + 0.3, t1: K.b5_them, year: 0,
    keys: [[K.b2_rieng + 0.3, 'S1'], [bs(3) + 2.6, 'HW1'], [bs(4) + 0.5, 'HW3'], [bs(4) + 6.0, 'HW4'], [bs(5) + 0.1, 'HW2'], [K.b5_them, 'S4']] },
  // Phản hồi (navy): rời ga 5 ở "200 OK", tới ga 6 ở "Vòng 6"
  { path: 'P', a: 'S5', b: 'S6', t0: K.b6_ok, t1: bs(7), year: 0 },
  // Cache (tím): đi tắt 1 -> CACHE -> 5 ở nhịp 8
  { path: 'C', a: 'S1', b: 'S5', t0: K.b8_nhanh, t1: bs(9) + 0.9, year: 0,
    keys: [[K.b8_nhanh, 'S1'], [K.b8_nhanh + 1.5, 'CW1'], [K.b8_cache - 0.25, 'CA'], [bs(9) + 0.9, 'S5']] },
];
// đường nền đã vẽ xong từ đầu: ép đầu bút = cuối
PHASES[0].keys = undefined;

export const drops = { S4: true };
// vòng mực của ga 4 khi tuyến https tới: hai màu đỏ + xanh lá + mực
export function dropRing(c, n, k2, { capsule, INK }) {
  if (k2 < 0) return;
  if (k2 < 1.0) { const v = k2 / 1.0;
    c.save(); c.globalAlpha *= (1 - v) * .8; c.lineWidth = 7; c.strokeStyle = INK; c.beginPath(); c.arc(n.cx, n.cy, 30 + 110 * eo(v), 0, 7); c.stroke();
    [[GREEN, 1.15], [RED, 1.0]].forEach(([col, sp], i) => { c.lineWidth = 5; c.strokeStyle = col; c.beginPath(); c.arc(n.cx, n.cy, 26 + 80 * eo(clamp(v * sp)) - 10 * i, 0, 7); c.stroke(); });
    c.restore(); }
  capsule(c, n, 1 + .18 * Math.exp(-k2 * 14) * Math.cos(k2 * 40), 7);
}

// ------------------------------------------------------------ máy ảnh
// khoá: [t, [x(G), y(G), px/G, tilt°, heading°, khẩu độ]]. Nghỉ (rest) luôn heading 0 và aim x = tâm ink đo được.
const CX = 0;
const AIM = await (await fetch('aim.json')).json();   // x (G) và px/G của từng khung nghỉ: chỉnh bằng tools/calibrate.py để tâm mực = 540
const ax = n => AIM[n][0], az = n => AIM[n][1];
const KEYS = [
  [0, [CX, 3.55, 86, 6, 0, 1]],
  [K.b1_http, [CX, 3.55, 86.5, 9, 0, 3]],
  [K.beat1_end + 0.0, [CX, 3.55, 87, 10, 0, 3]],
  // vòng 1: lại gần ga 1; a = trước khi thẻ vào, b = thẻ đã vào (camera trôi nhẹ để tâm mực vẫn ở 540)
  [bs(2) + 1.5, [ax('v1a'), 0.7, az('v1a'), 18, 0, 6]],
  [K.b2_https - .65, [ax('v1a'), 0.7, az('v1a'), 18, 0, 6]],
  [K.b2_https + .15, [ax('v1b'), 0.7, az('v1b'), 18, 0, 6]],
  [leave(2, 2.0), [ax('v1b'), 0.7, az('v1b'), 18, 0, 6]],
  // vòng 2
  [bs(3) + 0.7, [ax('v2a'), 1.85, az('v2a'), 18, 0, 6]],
  [K.b3_hoi - .6, [ax('v2a'), 1.85, az('v2a'), 18, 0, 6]],
  [K.b3_hoi + .2, [ax('v2b'), 1.85, az('v2b'), 18, 0, 6]],
  [K.b3_trung + 0.2, [ax('v2b'), 1.85, az('v2b'), 18, 0, 6]],
  // vòng 3
  [bs(4) + 0.8, [ax('v3'), 3.3, az('v3'), 12, 0, 4]],
  [K.beat4_end - 2.0, [ax('v3'), 3.3, az('v3'), 12, 0, 4]],
  [K.beat4_end - 1.55, [ax('v4a'), 3.62, az('v4a'), 18, 0, 6]],   // xong trước 40,3 s; nghỉ ở ga 4 cho tới khi ga rơi
  // vòng 4: ga 4, thả thấp khi tuyến https tới
  [K.b5_them - 0.95, [ax('v4a'), 3.62, az('v4a'), 20, 0, 7]],
  [K.b5_them + 0.25, [0.7, 3.75, 188, 47, 0, 17]],
  [K.b5_them + 1.15, [ax('v4b'), 3.9, az('v4b'), 44, 0, 15]],
  [K.b5_mahoa + 0.5, [ax('v4b'), 4.35, az('v4b'), 22, 0, 6]],
  [leave(5, 1.4), [ax('v4b'), 4.35, az('v4b'), 22, 0, 6]],
  // vòng 5
  [bs(6) + 0.7, [ax('v5a'), 4.55, az('v5a'), 16, 0, 5]],
  [K.b6_gui - .6, [ax('v5a'), 4.55, az('v5a'), 16, 0, 5]],
  [K.b6_gui + .2, [ax('v5b'), 4.55, az('v5b'), 16, 0, 5]],
  [K.beat6_end - 0.4, [ax('v5b'), 4.55, az('v5b'), 16, 0, 5]],
  // vòng 6
  [bs(7) + 0.8, [ax('v6a'), 7.3, az('v6a'), 10, 0, 3]],
  [K.b7_html - .9, [ax('v6a'), 7.3, az('v6a'), 10, 0, 3]],
  [K.b7_html - .1, [ax('v6b'), 7.3, az('v6b'), 8, 0, 3]],
  [K.beat7_end + .45, [ax('v6b'), 7.3, az('v6b'), 4, 0, 1]],
  // thực tế nhanh hơn: kéo lùi trong khoảng lặng của lời (69,1–69,7), a = trước thẻ, b = thẻ đã vào
  [K.beat8 + .5, [ax('v8a'), 3.9, az('v8a'), 8, 0, 2]],
  [K.b8_nhanh + .3, [ax('v8a'), 3.9, az('v8a'), 8, 0, 2]],
  [K.b8_nhanh + 1.1, [ax('v8'), 3.9, az('v8'), 8, 0, 2]],
  [K.beat8_end, [ax('v8'), 3.9, az('v8'), 6, 0, 1]],
  // tổng kết: nâng lên toàn mạng; 'rec' = chỉ có mạng, 'fin' = có khối kết (thấy mép giấy và mặt bàn)
  [K.beat9 + 1.0, [ax('rec'), 3.7, az('rec'), 14, 0, 3]],
  [K.beat9_end - .3, [ax('rec'), 3.7, az('rec'), 14, 0, 3]],
  [K.beat9_end + 1.2, [ax('fin'), 5.45, az('fin'), 22, 0, 4]],
  [DUR, [ax('fin'), 5.5, az('fin'), 22, 0, 4]],
];
const camT = track(KEYS);
export function camera(t) {
  const [x, y, z, tilt, head, ap] = camT(t);
  return { x: g(x), y: g(y), z: zOf(z), tilt, head, ap, far: 6 };
}

// ------------------------------------------------------------ nhãn ga theo cảnh
export const LABEL_PREF = { S1: 'n', S2: 'e', S3: 'e', S4: 'e', S5: 'w', S6: 'w', CA: 'e' };
export const labelSize = (n, z) => { const k = labelScale(z || zOf(108)); if (n.id === 'CA') return [22 * k, 25 * k]; return n.tier === 1 ? [28 * k, 33 * k] : [28 * k, 32 * k]; };
// nhãn bị ẩn khi khối chữ của vòng khác chiếm chỗ (không bao giờ chồng chữ)
export function labelAlpha(n, t, z) {
  if (n.id === 'CA') return seg(t, K.b8_nhanh + .8, K.b8_nhanh + 1.4) * (1 - seg(t, K.beat9 - .2, K.beat9 + .4));
  let a = 1;
  if (n.id === 'S4') a = Math.min(a, 1 - env(t, K.b4_tcp - 1.2, be(4) - .9, .5, .5));
  if (n.id === 'S3') a = Math.min(a, 1 - env(t, K.b3_hoi - .6, be(3) - .8, .4, .4) * 0); // S3 nhãn nằm trái khối R2: không chồng
  if (n.id === 'S3') a = Math.min(a, 1 - env(t, K.b5_them, be(5) + .2, .4, .4));
  // pha cảnh cuối: nhãn phóng to theo độ lùi (xem labelScale), không ẩn
  return a;
}
export const preprint = (n, t) => n.id === 'CA' ? 0 : 1;

// ------------------------------------------------------------ chữ + khối
function T(c, H, id, s, x, y, size, wt, col, a = 1, align = 'left', halo = false) {
  c.save(); c.globalAlpha *= a; c.font = F(wt, size); c.textAlign = align; c.textBaseline = 'middle'; c.fillStyle = col;
  if (halo) { c.lineJoin = 'round'; c.strokeStyle = 'rgba(242,238,229,.92)'; c.lineWidth = 5; c.strokeText(s, x, y); }
  c.fillText(s, x, y); const w = c.measureText(s).width; c.restore();
  const x0 = align === 'left' ? x : align === 'right' ? x - w : x - w / 2;
  if (id) H.regW(id, s, x0, y - size * .58, x0 + w, y + size * .58, a, 12);
  return w;
}
function block(c, x, y, w, h, a, accent = INK, bar = 10) {
  if (a >= .5) (window.__cardsW ||= []).push([x, y, x + w, y + h]);   // để đo tâm cụm (tools/text_center.mjs)
  c.save(); c.globalAlpha *= a;
  c.shadowColor = 'rgba(0,0,0,.28)'; c.shadowBlur = 22; c.shadowOffsetX = 6; c.shadowOffsetY = 9;
  c.fillStyle = '#f7f3eb'; c.beginPath(); c.roundRect(x, y, w, h, 7); c.fill();
  c.shadowColor = 'transparent'; c.strokeStyle = '#6b665c'; c.lineWidth = 1.8; c.beginPath(); c.roundRect(x, y, w, h, 7); c.stroke();   // viền mực: tâm mực của thẻ ổn định ngay khi thẻ vào
  c.fillStyle = accent; c.beginPath(); c.roundRect(x, y, bar, h, [7, 0, 0, 7]); c.fill();
  c.restore();
}
function lockIcon(c, x, y, s, open, col, a) {   // ổ khoá: thân + quai; open 1 = mở, 0 = đóng
  c.save(); c.globalAlpha *= a; c.translate(x, y); c.scale(s, s);
  c.lineWidth = .16; c.lineCap = 'round'; c.strokeStyle = col;
  c.beginPath(); const lift = -.34 * open; c.moveTo(-.38, -.1 + lift * .3); c.lineTo(-.38, -.42 + lift); c.arc(0, -.42 + lift, .38, Math.PI, 0); c.lineTo(.38, -.1 + lift * .3); c.stroke();
  c.fillStyle = col; c.beginPath(); c.roundRect(-.62, -.12, 1.24, .9, .14); c.fill();
  c.fillStyle = PAPER; c.beginPath(); c.arc(0, .28, .12, 0, 7); c.fill(); c.fillRect(-.045, .3, .09, .26);
  c.restore();
}
const row = (t, t0, dur = .4) => seg(t, t0, t0 + dur);

// ------------------------------------------------------------ đồng hồ đếm (điểm) — màn hình, px thật
const LAND = [[0, 0], [K.b2_mahoa + .7, 1], [K.b3_trung + .45, 2], [K.b4_qua + .95, 3], [be(5) - .5, 4], [K.b6_html + 1.0, 5], [K.b7_chu + .5, 6]];
const SPIN = .55;
function counterVal(t) {   // [giá trị đang hiện, tiến độ lăn 0..1 tới giá trị tiếp theo, giá trị trước]
  let cur = 0, prev = 0, p = 1;
  for (let i = 1; i < LAND.length; i++) { const [tl, v] = LAND[i]; if (t >= tl - SPIN) { cur = v; prev = LAND[i - 1][1]; p = seg(t, tl - SPIN, tl); } }
  return { cur, prev, p };
}
function drawCounter(c, t, H) {
  const W0 = 456, X = 540 - W0 / 2, Y = 266, Hh = 92;
  (window.__plates ||= []).push({ id: 'counter', x0: X - 10, y0: Y - 8, x1: X + W0 + 10, y1: Y + Hh + 6 + 14, a: 1 });
  c.save(); c.shadowColor = 'rgba(0,0,0,.4)'; c.shadowBlur = 18; c.shadowOffsetY = 6;
  c.fillStyle = '#1d1b1a'; c.beginPath(); c.roundRect(X, Y, W0, Hh, 14); c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = 'rgba(255,255,255,.10)'; c.lineWidth = 2; c.beginPath(); c.roundRect(X + 3, Y + 3, W0 - 6, Hh - 6, 12); c.stroke();
  for (const [sx, sy] of [[X + 14, Y + 14], [X + W0 - 14, Y + 14], [X + 14, Y + Hh - 14], [X + W0 - 14, Y + Hh - 14]]) { c.fillStyle = '#4b4743'; c.beginPath(); c.arc(sx, sy, 4.6, 0, 7); c.fill(); c.strokeStyle = '#201e1d'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(sx - 3, sy + 2); c.lineTo(sx + 3, sy - 2); c.stroke(); }
  c.font = F(700, 32); c.fillStyle = '#e9e1cf'; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText('ĐIỂM', X + 44, Y + Hh / 2 + 1);
  H.regS('counter-label', 'ĐIỂM', X + 44, Y + 24, X + 44 + c.measureText('ĐIỂM').width, Y + 68);
  // trống: một chữ số
  const dx = X + 214, dw = 62, dh = 66, dy = Y + (Hh - dh) / 2;
  const { cur, prev, p } = counterVal(t);
  c.save(); c.beginPath(); c.roundRect(dx, dy, dw, dh, 8); c.clip();
  c.fillStyle = '#efe7d3'; c.fillRect(dx, dy, dw, dh);
  const roll = p < 1 ? eio(p) : 1, off = (1 - roll) * dh;
  c.fillStyle = INK; c.font = F(800, 54); c.textAlign = 'center'; c.textBaseline = 'middle';
  if (p < 1) { c.globalAlpha = .55 + .45 * roll; c.filter = `blur(${(3.2 * Math.sin(Math.PI * roll)).toFixed(1)}px)`; }
  c.fillText(String(cur), dx + dw / 2, dy + dh / 2 + 3 - off);
  if (p < 1) c.fillText(String(prev), dx + dw / 2, dy + dh / 2 + 3 + dh - off);
  c.filter = 'none'; c.globalAlpha = 1;
  const gl = c.createLinearGradient(0, dy, 0, dy + dh); gl.addColorStop(0, 'rgba(0,0,0,.28)'); gl.addColorStop(.25, 'rgba(0,0,0,0)'); gl.addColorStop(.75, 'rgba(0,0,0,0)'); gl.addColorStop(1, 'rgba(0,0,0,.28)');
  c.fillStyle = gl; c.fillRect(dx, dy, dw, dh); c.restore();
  c.font = F(700, 38); c.fillStyle = '#e9e1cf'; c.textAlign = 'left'; c.fillText('/ 6', dx + dw + 18, Y + Hh / 2 + 2);
  if (p >= 1) H.regS('counter', cur + ' / 6', dx, dy, dx + dw + 18 + 62, dy + dh);
  c.restore();
}
// ------------------------------------------------------------ phụ đề đốt vào hình (px thật)
const NOSUB = new URLSearchParams(location.search).has('nosub');
function drawSubs(c, t, H) {
  if (NOSUB) return;
  const cue = CUES.find(q => q.burn && t >= q.t0 && t < q.t1); if (!cue) return;
  const a = Math.min(seg(t, cue.t0, cue.t0 + .12), 1 - seg(t, cue.t1 - .1, cue.t1));
  const lines = cue.text.replace(/ /g, ' ').split('\n'), lh = 52, pw = 28, ph = 20;
  c.save(); c.globalAlpha = a; c.font = F(600, 40); c.textAlign = 'center'; c.textBaseline = 'middle';
  const wmax = Math.max(...lines.map(s => c.measureText(s).width)), w = wmax + pw * 2, h = lines.length * lh + ph * 2 - 8;
  const bottom = 1412, y0 = bottom - h; (window.__plates ||= []).push({ id: 'caption', x0: 540 - w / 2 - 12, y0: y0 - 8, x1: 540 + w / 2 + 12, y1: bottom + 5 + 14, a });
  c.shadowColor = 'rgba(0,0,0,.35)'; c.shadowBlur = 16; c.shadowOffsetY = 5; c.fillStyle = 'rgba(29,27,26,.94)'; c.beginPath(); c.roundRect(540 - w / 2, y0, w, h, 14); c.fill(); c.shadowColor = 'transparent';
  c.fillStyle = '#f1ead9'; lines.forEach((s, i) => c.fillText(s, 540, y0 + ph - 4 + lh / 2 + i * lh));
  c.restore();
  H.regS('sub-' + cue.t0.toFixed(2), cue.text.replace(/\n/g, ' '), 540 - wmax / 2, y0 + 8, 540 + wmax / 2, bottom - 8, a);
}
export function fadeB(t) {   // mực dưới dải phụ đề mờ dần: phụ đề không đè lên nhãn/đường
  const cue = CUES.find(q => q.burn && t >= q.t0 - .2 && t < q.t1 + .2); if (!cue) return 0;
  return Math.min(seg(t, cue.t0 - .2, cue.t0), 1 - seg(t, cue.t1, cue.t1 + .2)) * seg(t, K.beat1_end, K.beat2);
}
export function overlay(c, t, H) {
  window.__plates = [];
  window.__cards = (window.__cardsW || []).map(([x0, y0, x1, y1]) => { const q = [[x0, y0], [x1, y0], [x0, y1], [x1, y1]].map(([x, y]) => H.toScreen(H.b, x, y)); return q.some(p => !p) ? null : { x0: Math.min(...q.map(p => p[0])), x1: Math.max(...q.map(p => p[0])), y0: Math.min(...q.map(p => p[1])), y1: Math.max(...q.map(p => p[1])) }; }).filter(Boolean);
  window.__cardsW = [];
  // tuyến không trượt dưới tấm đồng hồ: dải giấy phủ mờ dần phía trên y≈395 (chỉ khi camera đang ở bản đồ, không phủ mặt bàn ở khung kết)
  const fa = seg(t, K.beat2 + .4, K.beat2 + 1.0) * (1 - seg(t, K.beat9 - .5, K.beat9 + .1));
  if (fa > .01) { const gr = c.createLinearGradient(0, 250, 0, 396); gr.addColorStop(0, 'rgba(231,227,218,' + (.97 * fa).toFixed(3) + ')'); gr.addColorStop(1, 'rgba(231,227,218,0)');
    c.fillStyle = gr; c.fillRect(0, 0, 1080, 396); c.fillStyle = 'rgba(231,227,218,' + (.97 * fa).toFixed(3) + ')'; c.fillRect(0, 0, 1080, 250); }
  drawCounter(c, t, H);
  drawSubs(c, t, H);
}

// ------------------------------------------------------------ cartouche (tiêu đề in trên tờ giấy) + khối kết
const CART = { x0: -2.8, x1: 2.8, top: -3.15 }, BAR = 3.63;   // chữ trong [x0,x1]; thanh mực rộng ±BAR (đối xứng quanh x=0 để tâm cụm = 540)
const cartVis = t => 1 - ss(seg(t, K.beat1_end - .3, K.beat1_end + .5)) ;
function cartouche(c, t, H) {
  const av = clamp(cartVis(t)); if (av <= .01) return;
  const X0 = g(CART.x0), X1 = g(CART.x1), Y = g(CART.top);
  c.save(); c.globalAlpha *= av;
  c.fillStyle = INK; c.fillRect(g(-BAR), Y, g(2 * BAR), g(.09)); if (av > .5) (window.__cardsW ||= []).push([g(-BAR), Y, g(BAR), Y + g(.09)]);
  // dòng 1: URL (tách đoạn để gạch chân theo VO)
  const parts = [['https', GREEN, K.b2_https - .15], ['://', null, 0], ['example.com', INK, K.b2_host - .15], ['/index.html', INK, K.b2_path - .15]];
  c.font = F(800, 32); c.textBaseline = 'middle'; c.textAlign = 'left'; let x = X0 + g(.18); const yT = Y + g(.5);
  const full = parts.map(p => p[0]).join(''); const wFull = c.measureText(full).width;
  for (const [s, col, tt] of parts) {
    c.fillStyle = INK; c.fillText(s, x, yT); const w = c.measureText(s).width;
    if (col) { const u = seg(t, tt, tt + .35) * (1 - seg(t, be(2) - 1.2, be(2) - .7)); if (u > 0) { c.fillStyle = col; c.fillRect(x, yT + 22, w * u, 6); } }
    x += w;
  }
  H.regW('cart-url', full, X0 + g(.18), yT - 19, X0 + g(.18) + wFull, yT + 19, 1, 12);
  // dòng 2: DNS · TCP · TLS · HTTP (+ gạch chân theo hook) và huy hiệu 6 BƯỚC
  const yN = Y + g(1.02); c.font = F(700, 29); c.textBaseline = 'middle'; x = X0 + g(.18);
  const words = [['DNS', K.b1_dns], ['·', 0], ['TCP', K.b1_tcp], ['·', 0], ['TLS', K.b1_tls], ['·', 0], ['HTTP', K.b1_http]];
  const noteFull = 'DNS · TCP · TLS · HTTP'; let nx0 = x;
  for (const [s, tt] of words) {
    const sp = c.measureText(' ').width; if (s === '·') { c.fillStyle = MUTED; c.fillText(s, x, yN); x += c.measureText(s).width + sp * 2; continue; }
    const w = c.measureText(s).width; c.fillStyle = '#4a4740'; c.fillText(s, x, yN);
    const u = seg(t, tt - .05, tt + .25) * (1 - seg(t, tt + 1.2, tt + 1.8)); if (u > 0) { c.fillStyle = RED; c.fillRect(x, yN + 18, w * u, 5); }
    x += w + sp * 2;
  }
  H.regW('cart-note', noteFull, nx0, yN - 15, x - c.measureText(' ').width * 2, yN + 15, 1, 12);
  // huy hiệu 6 BƯỚC (đập nhịp ở "6 vòng")
  const bw = g(1.45), bh = g(.4), bx = X1 - g(.15) - bw, by = yN - bh / 2, pulse = 1 + .08 * Math.exp(-Math.max(0, t - K.b1_six) * 6) * (t >= K.b1_six ? 1 : 0);
  c.save(); c.translate(bx + bw / 2, yN); c.scale(pulse, pulse); c.fillStyle = INK; c.beginPath(); c.roundRect(-bw / 2, -bh / 2, bw, bh, bh / 2); c.fill();
  c.fillStyle = '#f2eee5'; c.font = F(800, 29); c.textAlign = 'center'; c.fillText('6 BƯỚC', 0, 2); c.restore();
  H.regW('cart-badge', '6 BƯỚC', bx + g(.2), by + g(.06), bx + bw - g(.2), by + bh - g(.06), 1, 12);
  // dòng 3: ghi chú in xám
  T(c, H, 'cart-foot', 'Sơ đồ minh hoạ', X0 + g(.18), Y + g(1.45), 30, 600, MUTED, 1, 'left');
  c.restore();
}
// khối chữ kết (in trên lề tờ giấy)
function endBlock(c, t, H) {
  const t0 = K.beat9_end + .4; if (t < t0) return;
  const cx = 0, items = [
    ['6 BƯỚC:', 62, 800, INK, t0, 8.0],
    ['URL → DNS → TCP → TLS → HTTP → VẼ', 50, 800, INK, t0 + .35, 8.85],
    ['Follow kênh và ấn thích', 50, 700, '#33312d', K.beat10 + .0, 10.2],
    ['để không bỏ lỡ video mới!', 50, 700, '#33312d', K.beat10 + 1.0, 11.05],
    ['Giọng đọc tạo bằng TTS (AI)', 46, 600, MUTED, K.beat10 + 2.1, 12.2],
  ];
  c.save();
  const a0 = seg(t, t0, t0 + .4); c.globalAlpha = a0; c.fillStyle = INK; c.fillRect(g(-3.55), g(7.4), g(7.1), g(.09)); c.globalAlpha = 1;
  for (const [s, sz, wt, col, tt, y] of items) { const u = seg(t, tt, tt + .5); if (u <= 0) continue; T(c, H, 'end-' + s.slice(0, 8), s, g(cx), g(y), g(sz / 100), wt, col, u, 'center'); }
  const u2 = seg(t, K.beat10, K.beat10 + .5); if (u2 > 0) { c.globalAlpha = u2; c.fillStyle = INK; c.fillRect(g(-3.55), g(9.6), g(7.1), g(.05)); }
  c.restore();
}
export function furniture(c, t, view, H) { cartouche(c, t, H); endBlock(c, t, H); }

// ------------------------------------------------------------ chú thích từng vòng (khối tự đo theo chữ thật)
const MEAS = document.createElement('canvas').getContext('2d');
const mw = (s, size, wt) => { MEAS.font = F(wt, size); return MEAS.measureText(s).width; };
function R1(c, t, H) {
  const t0 = K.b2_https - .55, t1 = be(2) - 1.0; const a = env(t, t0, t1, .4, .5); if (a <= 0) return;
  const rows = [['scheme:', 'https', K.b2_https - .15, GREEN], ['host:', 'example.com', K.b2_host - .15, INK], ['path:', '/index.html', K.b2_path - .15, INK]];
  const wrow = Math.max(...rows.map(([k, v]) => mw(k, 24, 600) + 10 + mw(v, 24, 800)));
  const X = g(.2), Y = g(-.1), Wd = 30 + wrow + 28 + 44, Ht = g(1.75);
  block(c, X, Y, Wd, Ht, a, GREEN);
  rows.forEach(([k, v, tt, col], i) => {
    const u = row(t, tt), yy = Y + g(.42) + i * g(.54); if (u <= 0) return;
    const xx = X + 30 + (1 - eo(u)) * -18; const wk = T(c, H, null, k, xx, yy, 24, 600, MUTED, a * u);
    H.regW('r1-' + k, k + ' ' + v, xx, yy - 14, xx + wk + 10 + mw(v, 24, 800), yy + 14, a * u, 12);   // hộp chữ liền
    T(c, H, null, v, xx + wk + 10, yy, 24, 800, col, a * u);
  });
  const u = row(t, K.b2_https + .3, .5); if (u > 0) lockIcon(c, X + Wd - 30, Y + g(.42) - 4, 22, 1, GREEN, a * u * .4);
}
function stamp(c, H, t, t0, x, y, rot = -.12) {
  const u = seg(t, t0, t0 + .22); if (u <= 0) return; const a = (1 - seg(t, t0 + 2.6, t0 + 3.4));
  const sc = lerp(2.0, 1, eo(u)); c.save(); c.translate(x, y); c.rotate(rot); c.scale(sc, sc); c.globalAlpha *= clamp(u * 3) * a;
  c.strokeStyle = RED; c.fillStyle = RED; c.lineWidth = 5; c.beginPath(); c.roundRect(-g(.62), -g(.27), g(1.24), g(.54), 9); c.stroke();
  c.lineWidth = 2; c.beginPath(); c.roundRect(-g(.56), -g(.21), g(1.12), g(.42), 6); c.stroke();
  c.font = F(800, 34); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('TRÚNG', 0, 2); c.restore();
  H.regW('stamp-trung', 'TRÚNG', x - g(.5), y - g(.15), x + g(.5), y + g(.15), a * clamp(u * 3), 12);
}
function R2(c, t, H) {
  const t0 = K.b3_hoi - .5, t1 = be(3) + .4; const a = env(t, t0, t1, .4, .6); if (a <= 0) return;
  const SZ = 23, qS = '"example.com ở đâu?"', aS = '"Địa chỉ IP đây!"';
  const wIP = mw('203.0.113.7', 25, 800), wVD = mw('ví dụ', 20, 600) + 26;
  const wmax = Math.max(mw(qS, SZ, 800), mw(aS, SZ, 800), mw('Máy chủ DNS', 21, 600), wIP + 16 + wVD + 14);
  const X = g(.2), Y = g(.88), Wd = 30 + wmax + 26, Ht = g(2.2);
  block(c, X, Y, Wd, Ht, a, NAVY);
  const u1 = row(t, K.b3_hoi - .1), u2 = row(t, K.b3_dap - .15), u3 = row(t, K.b3_ip - .45);
  if (u1 > 0) { T(c, H, 'r2-tag1', 'Trình duyệt', X + 30, Y + g(.28), 21, 600, MUTED, a * u1);
    T(c, H, 'r2-q', qS, X + 30, Y + g(.62), SZ, 800, INK, a * u1); }
  if (u2 > 0) { c.save(); c.globalAlpha *= a * u2; c.strokeStyle = GREY; c.lineWidth = 2; c.setLineDash([5, 6]); c.beginPath(); c.moveTo(X + 30, Y + g(.9)); c.lineTo(X + Wd - 26, Y + g(.9)); c.stroke(); c.restore();
    T(c, H, 'r2-tag2', 'Máy chủ DNS', X + 30, Y + g(1.12), 21, 600, MUTED, a * u2);
    T(c, H, 'r2-a', aS, X + 30, Y + g(1.45), SZ, 800, INK, a * u2); }
  if (u3 > 0) { const yy = Y + g(1.78); c.save(); c.globalAlpha *= a * u3; c.fillStyle = '#e8e2d3'; c.beginPath(); c.roundRect(X + 22, yy - 20, wIP + 16, 40, 6); c.fill(); c.restore();
    T(c, H, 'r2-ip', '203.0.113.7', X + 30, yy, 25, 800, NAVY, a * u3);
    const tx = X + 30 + wIP + 16 + 14; c.save(); c.globalAlpha *= a * u3; c.strokeStyle = MUTED; c.lineWidth = 2; c.beginPath(); c.roundRect(tx, yy - 17, wVD, 34, 17); c.stroke(); c.restore();
    T(c, H, 'r2-vd', 'ví dụ', tx + wVD / 2, yy, 20, 600, MUTED, a * u3, 'center'); }
  stamp(c, H, t, K.b3_trung - .05, X + Wd * .45, Y + Ht + g(.55));
}
function arrow(c, x0, x1, y, col, a, head = 10) {
  c.save(); c.globalAlpha *= a; c.strokeStyle = col; c.fillStyle = col; c.lineWidth = 4; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x0, y); c.lineTo(x1 - Math.sign(x1 - x0) * head * .6, y); c.stroke();
  c.beginPath(); const s = Math.sign(x1 - x0); c.moveTo(x1, y); c.lineTo(x1 - s * head * 1.5, y - head * .8); c.lineTo(x1 - s * head * 1.5, y + head * .8); c.closePath(); c.fill(); c.restore();
}
function R3(c, t, H) {
  const t0 = K.b4_tcp + .0, t1 = be(4) - 1.3; const a = env(t, t0, t1, .4, .5); if (a <= 0) return;
  const wp1 = mw('Trình duyệt', 22, 700) + 28, wp2 = mw('Máy chủ', 22, 700) + 28;
  const gapL = Math.max(g(1.85), (wp1 + wp2) / 2 + 30);
  const X = g(.2), xl = X + 28 + wp1 / 2, xr = xl + gapL, Wd = xr + wp2 / 2 + 28 - X, Y = g(1.95), Ht = g(3.2);
  block(c, X, Y, Wd, Ht, a, RED);
  const up = row(t, K.b4_tcp + .3);
  if (up > 0) {
    for (const [cx, s, id, w] of [[xl, 'Trình duyệt', 'r3-bd', wp1], [xr, 'Máy chủ', 'r3-mc', wp2]]) {
      c.save(); c.globalAlpha *= a * up; c.fillStyle = INK; c.beginPath(); c.roundRect(cx - w / 2, Y + g(.2), w, 42, 8); c.fill(); c.restore();
      T(c, H, id, s, cx, Y + g(.2) + 21, 22, 700, '#f2eee5', a * up, 'center');
      c.save(); c.globalAlpha *= a * up * .55; c.strokeStyle = GREY; c.lineWidth = 2; c.setLineDash([4, 6]); c.beginPath(); c.moveTo(cx, Y + g(.2) + 42); c.lineTo(cx, Y + g(2.5)); c.stroke(); c.restore();
    }
  }
  const steps = [['1 Chào', 'SYN', K.b4_chao - .1, 1], ['2 Đáp', 'SYN-ACK', K.b4_dap - .1, -1], ['3 Xác nhận', 'ACK', K.b4_xacnhan - .1, 1]];
  steps.forEach(([lab, sub, tt, dir], i) => {
    const u = row(t, tt, .45); if (u <= 0) return; const yy = Y + g(1.12) + i * g(.64);
    const xa = (dir > 0 ? xl : xr) + dir * 10, xb = (dir > 0 ? xr : xl) - dir * 10, xe = lerp(xa, xb, eo(u));
    arrow(c, xa, xe, yy, i === 1 ? NAVY : RED, a);
    T(c, H, 'r3-' + (i + 1), lab, (xl + xr) / 2, yy - g(.2), 22, 800, INK, a * u, 'center', true);
    T(c, H, 'r3-s' + (i + 1), sub, (xl + xr) / 2, yy + g(.19), 18, 600, MUTED, a * u, 'center');
  });
  const uf = row(t, K.b4_xong - .1, .5);
  if (uf > 0) { T(c, H, 'r3-f1', '(HTTP/3 dùng QUIC,', X + 28, Y + g(2.78), 20, 600, MUTED, a * uf); T(c, H, 'r3-f2', 'không TCP)', X + 28, Y + g(3.04), 20, 600, MUTED, a * uf); }
}
function R4(c, t, H) {
  const t0 = be(4) - 1.85, t1 = be(5) - .6; const a = env(t, t0, t1, .45, .5);   // thẻ TLS vào ngay khi thẻ TCP rời (chéo mờ), để cụm vòng 4 ổn định trước khi lời nói tới
  const lk = clamp(1 - seg(t, K.b5_them + .35, K.b5_them + .75)), ul = row(t, K.b5_tls, .5);
  if (a > 0 || t < K.beat6) { const aL = Math.min(ul, 1 - seg(t, K.beat6 - .3, K.beat6 + .3)); if (aL > 0) lockIcon(c, g(-.6), g(4.02), 26, lk, NAVY, aL); }
  if (a <= 0) return;
  const wm = Math.max(mw('Mã hoá + xác thực server', 21, 800), mw('bản mới: 1.3', 20, 600));
  const X = g(0), Y = g(4.5), Wd = 30 + wm + 26, Ht = g(.95);
  block(c, X, Y, Wd, Ht, a, NAVY);
  const u1 = row(t, be(4) - 1.75), u2 = u1;
  if (u1 > 0) T(c, H, 'r4-1', 'bản mới: 1.3', X + 30, Y + g(.3), 20, 600, MUTED, a * u1);
  if (u2 > 0) T(c, H, 'r4-2', 'Mã hoá + xác thực server', X + 30, Y + g(.68), 21, 800, INK, a * u2);
}
function card(c, H, id, s, x, y, w, col, a) {
  block(c, x, y, w, g(.5), a, col, 9);
  T(c, H, id, s, x + 28, y + g(.26), 24, 800, INK, a);
}
function R5(c, t, H) {
  const t0 = K.b6_http - .1, t1 = be(6) + .3; const a = env(t, t0, t1, .4, .6); if (a <= 0) return;
  const X = g(.15), Y = g(4.35);
  const u1 = row(t, K.b6_gui - .3, .5), u2 = row(t, K.b6_tra, .5);
  const w1 = 28 + mw('GET /index.html', 24, 800) + 22, w2 = 28 + mw('200 OK + HTML', 24, 800) + 22;
  if (u1 > 0) card(c, H, 'r5-req', 'GET /index.html', X + (1 - eo(u1)) * -g(.7), Y + g(.2), w1, RED, a * u1);
  if (u2 > 0) card(c, H, 'r5-res', '200 OK + HTML', X + (1 - eo(u2)) * g(.7), Y + g(.9), w2, NAVY, a * u2);
}
function R6(c, t, H) {
  const t0 = K.b7_hienthi, t1 = be(7) + .6; const a = env(t, K.b7_html - .6, t1, .5, .6); if (a <= 0) return;
  const X = g(-.6), Y = g(6.1), Wd = Math.max(g(3.1), mw('+ CSS → bố cục → vẽ', 24, 800) + g(.5)), Ht = g(3.15);
  block(c, X, Y, Wd, Ht, a, INK);
  const uH = row(t, K.b7_html - .2, .5), uD = row(t, K.b7_dom - .1, .6), uC = row(t, K.b7_css - .1, .5), uL = row(t, K.b7_css + .9, .5), uP = row(t, K.b7_ve - .1, .6), uT = row(t, K.b7_chu - .25, .6);
  const ya = Y + g(.5), yb = Y + g(2.0), P = (u) => [X + g(u)];
  if (uH > 0) { c.save(); c.globalAlpha *= a * uH; c.fillStyle = '#fff'; c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.roundRect(X + g(.35), ya - g(.2), g(.5), g(.62), 5); c.fill(); c.stroke();
    c.strokeStyle = GREY; c.lineWidth = 3; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(X + g(.45), ya - g(.04) + i * g(.14)); c.lineTo(X + g(.75), ya - g(.04) + i * g(.14)); c.stroke(); } c.restore(); }
  if (uD > 0) { arrow(c, X + g(1.0), X + g(1.0) + g(.4) * eo(uD), ya + g(.1), INK, a * uD, 8);
    const nodes = [[2.0, -.12], [1.7, .18], [2.3, .18], [1.55, .5], [1.85, .5], [2.3, .5]], edges = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5]];
    c.save(); c.globalAlpha *= a * uD; c.strokeStyle = INK; c.lineWidth = 3;
    edges.forEach(([p, q]) => { c.beginPath(); c.moveTo(X + g(nodes[p][0]), ya + g(nodes[p][1])); c.lineTo(X + g(nodes[q][0]), ya + g(nodes[q][1])); c.stroke(); });
    nodes.forEach(([nx, ny], i) => { c.fillStyle = i === 0 ? INK : '#fff'; c.beginPath(); c.roundRect(X + g(nx) - 12, ya + g(ny) - 12, 24, 24, 4); c.fill(); c.stroke(); }); c.restore();
    T(c, H, 'r6-dom', 'HTML → DOM', X + Wd / 2, ya + g(.95), 26, 800, INK, a * uD, 'center'); }
  if (uC > 0) { c.save(); c.globalAlpha *= a * uC; [[RED, 0], [GREEN, 1], [NAVY, 2]].forEach(([col, i]) => { c.fillStyle = col; c.fillRect(X + g(.35) + i * 17, yb - g(.2), 12, g(.5)); }); c.restore(); }
  if (uL > 0) { arrow(c, X + g(.95), X + g(.95) + g(.3) * eo(uL), yb + g(.05), INK, a * uL, 8);
    c.save(); c.globalAlpha *= a * uL; c.strokeStyle = INK; c.lineWidth = 3;
    [[1.4, -.2, .5, .22], [1.4, .08, .22, .22], [1.68, .08, .22, .22]].forEach(([rx, ry, rw, rh]) => { c.beginPath(); c.rect(X + g(rx), yb + g(ry), g(rw), g(rh)); c.stroke(); }); c.restore(); }
  if (uP > 0) { arrow(c, X + g(2.0), X + g(2.0) + g(.25) * eo(uP), yb + g(.05), INK, a * uP, 8);
    c.save(); c.globalAlpha *= a * uP; c.fillStyle = '#fff'; c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.roundRect(X + g(2.32), yb - g(.28), g(.48), g(.62), 5); c.fill(); c.stroke();
    c.fillStyle = INK; c.fillRect(X + g(2.4), yb - g(.16), g(.32) * eo(uT), 7); c.fillStyle = GREY; c.fillRect(X + g(2.4), yb + g(.02), g(.26) * eo(uT), 4); c.fillRect(X + g(2.4), yb + g(.14), g(.3) * eo(uT), 4); c.restore(); }
  if (uL > 0) T(c, H, 'r6-css', '+ CSS → bố cục → vẽ', X + Wd / 2, yb + g(.82), 24, 800, INK, a * uL, 'center');
}
function R8(c, t, H) {
  // veil lên vòng 2, 3, 4 (còn ~20%) và khối chữ cạnh đường tắt
  const u = row(t, K.b8_nhanh + .4, .6) * (1 - seg(t, K.beat9 - .2, K.beat9 + .4)); if (u <= 0) return;
  const x0 = g(-1.75), x1 = g(.85), y0 = g(.72), y1 = g(3.95);
  c.save(); c.globalAlpha = .8 * u; c.fillStyle = PAPER; c.filter = 'blur(12px)';   // mép mềm
  c.beginPath(); c.roundRect(x0, y0, x1 - x0, y1 - y0, 26); c.fill(); c.restore();
  const a = env(t, K.b8_nhanh + .6, K.beat9 + .1, .5, .5); if (a <= 0) return;
  const X = g(1.75), Y = g(3.3);
  block(c, X, Y, 30 + Math.max(mw('NHANH HƠN', 32, 800), mw('DNS và kết nối thường', 24, 600)) + 26, g(1.95), a, VIOLET);
  T(c, H, 'r8-1', 'THỰC TẾ:', X + g(.3), Y + g(.38), 32, 800, INK, a);
  T(c, H, 'r8-2', 'NHANH HƠN', X + g(.3), Y + g(.78), 32, 800, INK, a);
  const u2 = row(t, K.b8_dung - .5, .5);
  if (u2 > 0) { T(c, H, 'r8-3', 'DNS và kết nối thường', X + g(.3), Y + g(1.3), 24, 600, '#4a4740', a * u2); T(c, H, 'r8-4', 'được dùng lại', X + g(.3), Y + g(1.62), 24, 600, '#4a4740', a * u2); }
}
// vòng nháy ở hook (DNS, TCP, TLS, HTTP) và nhịp sáu ga ở "6 vòng"; "bạn ở đây" ở ga 1
function ring(c, n, u, col, maxR = 70) { if (u <= 0 || u >= 1) return; c.save(); c.globalAlpha *= (1 - u) * .9; c.strokeStyle = col; c.lineWidth = 6 * (1 - u) + 2; c.beginPath(); c.arc(n.cx, n.cy, 18 + maxR * eo(u), 0, 7); c.stroke(); c.restore(); }
function hookFx(c, t, H, SN) {
  [['S2', K.b1_dns], ['S3', K.b1_tcp], ['S4', K.b1_tls], ['S5', K.b1_http]].forEach(([id, tt]) => ring(c, SN[id], (t - tt) / 1.0, RED, 80));
  ['S1', 'S2', 'S3', 'S4', 'S5', 'S6'].forEach((id, i) => ring(c, SN[id], (t - (K.b1_six + .04 * 0 + i * .17)) / .8, INK, 56));
  // "bạn ở đây": chấm đỏ nhấp nháy tại ga 1 cho tới khi bút rời
  const home = SN.S1, k = leaveStart; if (t < k + .2) {
    const a = 1 - seg(t, k - .1, k + .2), ph = (t * 1.2) % 1; c.save(); c.globalAlpha = a;
    c.beginPath(); c.arc(home.cx, home.cy, 17, 0, 7); c.fillStyle = RED; c.fill(); c.lineWidth = 5; c.strokeStyle = '#fff'; c.stroke();
    c.globalAlpha = a * (1 - ph) * .7; c.lineWidth = 4; c.strokeStyle = RED; c.beginPath(); c.arc(home.cx, home.cy, 17 + 40 * ph, 0, 7); c.stroke(); c.restore(); }
}
const leaveStart = leave(2, 1.45);
// đường chấm "dự kiến" in sẵn dọc tuyến đỏ + phản hồi, mờ dần khi bút đi qua
function ghost(c, t, H) {
  for (const key of ['Y', 'P']) {
    const path = H.PATHS[key]; const ph = H.PH.filter(o => o.path === path);
    let head = 0; for (const o of ph) head = Math.max(head, t >= o.t0 ? Math.max(o.s0, H.phaseHead(o, t)) : 0);
    const stS = path.st.map(q => q.s); c.save(); c.fillStyle = INK; c.globalAlpha = .55;
    for (let s = 12; s < path.total - 6; s += 9) {
      if (s < head - 4) continue; if (stS.some((q, i) => window.NET.ST[path.st[i].id][4] < 9 && Math.abs(q - s) < 24)) continue;
      const q = H.pointAt(path, s); c.beginPath(); c.arc(q[0], q[1], 1.9, 0, 7); c.fill(); }
    c.restore();
  }
}
// vòng terminus ở ga 6 (đích) và nhịp kết
function terminus(c, t, SN) {
  const n = SN.S6, t0 = K.b7_chu + .35; if (t < t0) return; const k = t - t0, sc = lerp(2.4, 1, eo(seg(k, 0, .4)));
  c.save(); c.translate(n.cx, n.cy); c.scale(sc, sc); c.globalAlpha *= clamp(k * 6);
  c.beginPath(); c.arc(0, 0, 15, 0, 7); c.fillStyle = '#fff'; c.fill(); c.lineWidth = 6; c.strokeStyle = INK; c.stroke(); c.lineWidth = 4; c.strokeStyle = NAVY; c.beginPath(); c.arc(0, 0, 10, 0, 7); c.stroke(); c.restore();
  if (k < .9) { c.save(); c.globalAlpha *= (1 - k / .9) * .7; c.lineWidth = 5; c.strokeStyle = INK; c.beginPath(); c.arc(n.cx, n.cy, 20 + 150 * eo(k / .9), 0, 7); c.stroke(); c.restore(); }
}
// nhịp sáu ga ở phần tổng kết, theo lời đọc: Tách URL, hỏi DNS, mở kết nối, bắt tay TLS, gửi HTTP, vẽ trang
function recap(c, t, SN) {
  [['S1', K.b9_tach], ['S2', K.b9_hoi], ['S3', K.b9_mo], ['S4', K.b9_bat], ['S5', K.b9_gui], ['S6', K.b9_ve]].forEach(([id, tt]) => ring(c, SN[id], (t - tt) / 1.0, RED, 90));
}
let SN = null;
export function init(H) { SN = H.SNODE; }
export function annotations(c, t, view, H) {
  ghost(c, t, H);
  hookFx(c, t, H, H.SNODE);
  R1(c, t, H); R2(c, t, H); R3(c, t, H); R4(c, t, H); R5(c, t, H); R6(c, t, H); R8(c, t, H);
  terminus(c, t, H.SNODE); recap(c, t, H.SNODE);
}
// nhãn ga phóng to theo độ lùi camera (như "hub" của style): kích thước giữ >= ~28 px thật
export const labelScale = z => clamp(Math.pow(108 / (z * ZR), .85), 1, 1.8);

// ------------------------------------------------------------ sự kiện âm thanh (ngoài các sự kiện stop/depart/drop do engine xuất)
const cue = (t, type, extra = {}) => ({ t: +t.toFixed(3), type, ...extra });
export const cues = [
  ...['b1_dns', 'b1_tcp', 'b1_tls', 'b1_http'].map(k => cue(K[k], 'flash', { v: 1 })),
  ...[0, 1, 2, 3, 4, 5].map(i => cue(K.b1_six + i * .17, 'sixth', { i })),
  cue(K.b2_https - .15, 'row'), cue(K.b2_host - .1, 'row'), cue(K.b2_path - .1, 'row'),
  cue(K.b3_hoi - .1, 'row'), cue(K.b3_dap - .15, 'row'), cue(K.b3_ip - .45, 'row'), cue(K.b3_trung - .05, 'stamp'),
  cue(K.b4_tcp + .3, 'row'), cue(K.b4_chao - .1, 'tick', { i: 0 }), cue(K.b4_dap - .1, 'tick', { i: 1 }), cue(K.b4_xacnhan - .1, 'tick', { i: 2 }), cue(K.b4_xong - .1, 'row'),
  cue(K.b5_tls + .2, 'row'), cue(K.b5_them + .35, 'lock'), cue(K.b5_mahoa - .3, 'row'),
  cue(K.b6_gui - .3, 'card', { dir: 1 }), cue(K.b6_tra, 'card', { dir: -1 }),
  cue(K.b7_html - .2, 'row'), cue(K.b7_dom - .1, 'row'), cue(K.b7_css - .1, 'row'), cue(K.b7_css + .9, 'row'), cue(K.b7_ve - .1, 'row'), cue(K.b7_chu - .25, 'type'),
  cue(K.b8_nhanh + .4, 'veil'),
  ...['b9_tach', 'b9_hoi', 'b9_mo', 'b9_bat', 'b9_gui', 'b9_ve'].map((k, i) => cue(K[k], 'recap', { i })),
  cue(K.beat9_end + .4, 'print', { i: 0 }), cue(K.beat9_end + .75, 'print', { i: 1 }), cue(K.beat10, 'print', { i: 2 }), cue(K.beat10 + 1.0, 'print', { i: 3 }), cue(K.beat10 + 2.1, 'print', { i: 4 }),
  ...LAND.slice(1).map(([tl, v]) => cue(tl - SPIN, 'ratchet', { v })),
  ...LAND.slice(1).map(([tl, v]) => cue(tl, 'land', { v })),
];

export const DATA = { DUR, SHEET, PHASES, camera, LABEL_PREF, labelSize, labelAlpha, preprint, noRoundel, drops, dropRing, furniture, annotations, overlay, fadeB, cues, init };
