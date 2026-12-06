// film.js — ALG-05 "Hash Map tìm dữ liệu O(1) bằng cách nào?" (Lemo-Opuscar, style blueprint, 1080×1920, 24 fps)
// render(t) thuần theo t. Mọi mốc lấy từ timeline.json (K); mọi con số trên hình lấy từ onscreen.json (do code tính + assert).
// Cả phim là một tờ giấy cyanotype; máy chỉ pan ngang giữa các hình (FIG.), cắt cứng ở đầu nhịp 4/7/9, đẩy vào bảng ở nhịp 6, quét mặt cắt ở nhịp 8.
import { W, H, clamp, lerp, seg, eio, eo, ss, hash, mix, UI, MONO, HAND, P } from './engine.js';
let TL, ON, K, g, REC = [], Z = 1;
export const dur = () => TL.dur;
export function setData(tl, on) { TL = tl; ON = on; K = tl.K; }
const INK = P.ink, DEEP = P.deep;
const LW = w => w * Math.pow(Z, -0.35);                      // bề rộng nét trên màn = w × zoom^0.65
const COLX = i => 182 + i * 90, COLC = i => 182 + i * 90 + 43; // 8 cột, rộng 86, bước 90 → x 182–898, tâm 540
const SX = [0, 1200, 2400, 3600, 4800, 6000, 7200, 8400, 9600];  // gốc x của 9 tờ: 0 hook, 1 FIG.2–3, 2 FIG.4, 3 FIG.5, 4 FIG.6, 5 FIG.7, 6 FIG.8, 7 FIG.9, 8 outro
const CEN = SX.map(x => x + 540);
const LOCAL_FOCUS = { 2: [405, 560], 4: [540, 640] };

// ───────── camera ─────────
function camAt(t) {
  const pan = (a, b, p, q) => lerp(CEN[a], CEN[b], eio(seg(t, K[p], K[q])));
  let s, x, z = 1;
  if (t < K.P1_0) { s = 0; x = CEN[0]; } else if (t < K.P1_1) { s = 0; x = pan(0, 1, 'P1_0', 'P1_1'); } else if (t < K.cutB4) { s = 1; x = CEN[1]; }
  else if (t < K.P5_0) { s = 2; x = CEN[2]; z = 1 + 0.5 * (1 - eio(seg(t, K.pull0, K.pull1))); } else if (t < K.P5_1) { s = 2; x = pan(2, 3, 'P5_0', 'P5_1'); }
  else if (t < K.P6_0) { s = 3; x = CEN[3]; } else if (t < K.P6_1) { s = 3; x = pan(3, 4, 'P6_0', 'P6_1'); }
  else if (t < K.cutB7) { s = 4; x = CEN[4]; z = 1 + 0.05 * eio(seg(t, K.push0, K.push1)) - 0.05 * eio(seg(t, K.pull_0, K.pull_1)); }
  else if (t < K.P8_0) { s = 5; x = CEN[5]; } else if (t < K.P8_1) { s = 5; x = pan(5, 6, 'P8_0', 'P8_1'); } else if (t < K.cutB9) { s = 6; x = CEN[6]; }
  else if (t < K.P10_0) { s = 7; x = CEN[7]; } else { s = 7; x = pan(7, 8, 'P10_0', 'P10_1'); }
  let cx = x, cy = 960;
  const f = LOCAL_FOCUS[s];
  if (f && Math.abs(z - 1) > 1e-6 && x === CEN[s]) { cx = x - 540 + f[0] - (f[0] - 540) / z; cy = f[1] - (f[1] - 960) / z; }
  return { x: cx, y: cy, z };
}
export function moving(t) {
  const c = camAt(t); if (Math.abs(c.z - 1) > 1e-4) return true;
  return [['P1_0', 'P1_1'], ['P5_0', 'P5_1'], ['P6_0', 'P6_1'], ['P8_0', 'P8_1'], ['P10_0', 'P10_1']].some(([a, b]) => t >= K[a] && t <= K[b]);
}

// ───────── giấy cyanotype (vẽ một lần, lát gương theo chiều ngang nên không thấy mối) ─────────
let PAPER = null;
function makePaper() {
  const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d');
  const gr = x.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#1a3a80'); gr.addColorStop(.5, '#22488f'); gr.addColorStop(1, '#183776'); x.fillStyle = gr; x.fillRect(0, 0, W, H);
  const gw = 30, gh = 54, sm = document.createElement('canvas'); sm.width = gw; sm.height = gh; const sx = sm.getContext('2d'), id = sx.createImageData(gw, gh);
  for (let j = 0; j < gh; j++) for (let i = 0; i < gw; i++) { const v = hash(i, j), k = (j * gw + i) * 4; id.data[k] = v > .5 ? 120 : 8; id.data[k + 1] = v > .5 ? 170 : 22; id.data[k + 2] = v > .5 ? 235 : 70; id.data[k + 3] = Math.abs(v - .5) * 52; }
  sx.putImageData(id, 0, 0); x.imageSmoothingEnabled = true; x.drawImage(sm, 0, 0, W, H);
  for (let n = 0; n < 900; n++) { const px = hash(n, 1) * W, py = hash(n, 2) * H, a = hash(n, 3) * Math.PI, l = 6 + hash(n, 4) * 22; x.strokeStyle = hash(n, 5) > .5 ? 'rgba(200,225,255,.05)' : 'rgba(5,18,60,.07)'; x.lineWidth = 1; x.beginPath(); x.moveTo(px, py); x.lineTo(px + Math.cos(a) * l, py + Math.sin(a) * l); x.stroke(); }
  for (let n = 0; n < 260; n++) { x.fillStyle = hash(n, 9) > .6 ? 'rgba(220,235,255,.08)' : 'rgba(4,14,50,.10)'; x.fillRect(hash(n, 7) * W, hash(n, 8) * H, 1.5, 1.5); }
  for (const y of [640, 1280]) { x.fillStyle = 'rgba(210,230,255,.07)'; x.fillRect(0, y, W, 2); x.fillStyle = 'rgba(4,14,50,.16)'; x.fillRect(0, y + 2, W, 2); }
  PAPER = c;
}
function drawPaper(cam) {
  if (!PAPER) makePaper();
  const u = cam.x * cam.z, n0 = Math.floor(u / 1080);
  for (let n = n0; n <= n0 + 1; n++) {
    const px = n * 1080 - u; g.save();
    if (((n % 2) + 2) % 2) { g.translate(px + 1080, 0); g.scale(-1, 1); } else g.translate(px, 0);
    g.drawImage(PAPER, 0, 0); g.restore();
  }
}

// ───────── nguyên liệu vẽ ─────────
function rr(x, y, w, h, r = 6) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
function onScreen(x0, x1) { return x1 > -40 && x0 < W + 40; }
function T(id, s, x, y, o = {}) {   // chữ: x,y là toạ độ tờ; ghi hộp nét mực (toạ độ màn) vào REC cho các công cụ kiểm
  const size = o.size || 30, wt = o.wt || 400, fam = o.fam || UI, a = o.a === undefined ? 1 : o.a; if (a <= .001 || !s) return;
  g.font = `${wt} ${size}px ${fam}`; g.letterSpacing = (o.ls || 0) + 'px'; g.textBaseline = 'middle'; g.textAlign = 'left';
  const m = g.measureText(s), abl = m.actualBoundingBoxLeft, abr = m.actualBoundingBoxRight, al = o.al || 'center';
  const xL = o.raw ? x : al === 'center' ? x - (abr - abl) / 2 : al === 'left' ? x + abl : x - abr;
  const full = [...s]; let shown = s; if (o.prog !== undefined && o.prog < 1) shown = full.slice(0, Math.floor(o.prog * full.length + 1e-6)).join('');
  if (shown) { g.fillStyle = o.col || INK; g.globalAlpha = a; g.fillText(shown, xL, y); g.globalAlpha = 1; }
  const tr = g.getTransform(), x0 = tr.a * (xL - abl) + tr.e, x1 = tr.a * (xL + abr) + tr.e;
  if (onScreen(x0, x1)) REC.push({ id, text: s, x0, x1, y0: tr.d * (y - m.actualBoundingBoxAscent) + tr.f, y1: tr.d * (y + m.actualBoundingBoxDescent) + tr.f, a: shown ? a : 0, grp: o.grp || 't', ctr: shown === s && al === 'center' && o.ctr !== false && Math.abs(x - 540) < .01 ? 540 : 0 });
  g.letterSpacing = '0px';
}
function F(id, x0, y0, x1, y1, o = {}) {   // khung chữ nhật (ghi tâm để đo)
  const a = o.a === undefined ? 1 : o.a, p = o.p === undefined ? 1 : o.p; if (a <= .001 || p <= 0) return;
  if (o.f) { g.save(); g.globalAlpha = a * o.f; g.fillStyle = INK; rr(x0, y0, x1 - x0, y1 - y0, o.r === undefined ? 8 : o.r); g.fill(); g.restore(); }
  const r = o.r === undefined ? 8 : o.r;
  if (p >= 1) { g.save(); g.globalAlpha = a; g.strokeStyle = INK; g.lineWidth = LW(o.w || 2); if (o.dash) g.setLineDash(o.dash); rr(x0, y0, x1 - x0, y1 - y0, r); g.stroke(); g.restore(); }
  else poly([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], { p, a, w: o.w || 2, close: true });
  const tr = g.getTransform(), X0 = tr.a * x0 + tr.e, X1 = tr.a * x1 + tr.e;
  if (o.rec !== false && onScreen(X0, X1) && p >= 1) REC.push({ id, text: '', x0: X0, x1: X1, y0: tr.d * y0 + tr.f, y1: tr.d * y1 + tr.f, a, grp: 'frame', ctr: Math.abs((x0 + x1) / 2 - 540) < .01 ? 540 : 0 });
}
function poly(pts, o = {}) {   // nét vẽ dần theo chiều dài cung, có đầu bút sáng
  const p = o.p === undefined ? 1 : o.p, a = o.a === undefined ? 1 : o.a; if (p <= 0 || a <= .001) return;
  const Pn = o.close ? [...pts, pts[0]] : pts, ls = []; let L = 0;
  for (let i = 0; i < Pn.length - 1; i++) { const d = Math.hypot(Pn[i + 1][0] - Pn[i][0], Pn[i + 1][1] - Pn[i][1]); ls.push(d); L += d; }
  const target = L * Math.min(p, 1); let acc = 0, end = null;
  g.save(); g.globalAlpha = a; g.strokeStyle = o.col || INK; g.lineWidth = LW(o.w || 2); g.lineCap = 'round'; g.lineJoin = 'round'; if (o.dash) g.setLineDash(o.dash);
  g.beginPath(); g.moveTo(Pn[0][0], Pn[0][1]);
  for (let i = 0; i < ls.length; i++) { if (acc + ls[i] <= target + 1e-6) { g.lineTo(Pn[i + 1][0], Pn[i + 1][1]); acc += ls[i]; end = Pn[i + 1]; } else { const f = (target - acc) / ls[i]; end = [lerp(Pn[i][0], Pn[i + 1][0], f), lerp(Pn[i][1], Pn[i + 1][1], f)]; g.lineTo(end[0], end[1]); break; } }
  g.stroke(); g.restore();
  if (p < 1 && end && o.nib !== false) { g.save(); const gr = g.createRadialGradient(end[0], end[1], 0, end[0], end[1], 14); gr.addColorStop(0, 'rgba(255,255,255,.9)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.globalAlpha = a; g.beginPath(); g.arc(end[0], end[1], 14, 0, 7); g.fill(); g.restore(); }
}
function arrow(x0, y0, x1, y1, o = {}) {
  const p = o.p === undefined ? 1 : o.p; if (p <= 0) return; poly([[x0, y0], [x1, y1]], { ...o, p });
  if (p >= 1) { const a = Math.atan2(y1 - y0, x1 - x0), L = 16; g.save(); g.globalAlpha = o.a === undefined ? 1 : o.a; g.fillStyle = INK; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x1 - L * Math.cos(a - .42), y1 - L * Math.sin(a - .42)); g.lineTo(x1 - L * Math.cos(a + .42), y1 - L * Math.sin(a + .42)); g.closePath(); g.fill(); g.restore(); }
}
function glowDot(x, y, r, a) { if (a <= 0) return; g.save(); const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, `rgba(255,255,255,${.7 * a})`); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.restore(); }
function chip(id, s, cx, cy, o = {}) {   // thẻ khoá 74×48
  const w = 74, h = 48, a = o.a === undefined ? 1 : o.a, f = o.f || 0; if (a <= .001) return;
  g.save(); if (o.clip) { g.beginPath(); g.rect(...o.clip); g.clip(); }
  if (f > 0) { g.globalAlpha = a * f; g.fillStyle = INK; rr(cx - w / 2, cy - h / 2, w, h, 6); g.fill(); }
  g.globalAlpha = a; g.strokeStyle = INK; g.lineWidth = LW(o.w || 2); if (o.dash) g.setLineDash([6, 5]); rr(cx - w / 2, cy - h / 2, w, h, 6); g.stroke(); g.setLineDash([]);
  if (!o.noText && !o.norec) T(id, s, cx, cy + 1, { fam: MONO, size: 30, ls: .4, a, col: mix(INK, DEEP, f), grp: 'chip' });
  else if (!o.noText) { g.font = `400 30px ${MONO}`; g.letterSpacing = '.4px'; g.textBaseline = 'middle'; g.textAlign = 'center'; g.fillStyle = mix(INK, DEEP, f); g.globalAlpha = a; g.fillText(s, cx, cy + 1); g.letterSpacing = '0px'; }
  g.restore();
}
function column(i, top, h, o = {}) {   // thùng hở miệng
  const p = o.p === undefined ? 1 : o.p, a = o.a === undefined ? 1 : o.a;
  poly([[COLX(i), top], [COLX(i), top + h], [COLX(i) + 86, top + h], [COLX(i) + 86, top]], { p, a, w: o.hl ? 3 : 2, dash: o.dash ? [8, 7] : null });
  if (o.hl) { g.save(); g.globalAlpha = a * o.hl * .13; g.fillStyle = INK; g.fillRect(COLX(i), top, 86, h); g.restore(); }
}
function balloon(i, y, o = {}) {
  const a = o.a === undefined ? 1 : o.a, p = o.p === undefined ? 1 : o.p, f = o.f || 0; if (a <= .001 || p <= 0) return;
  const cx = COLC(i); g.save(); g.globalAlpha = a; g.strokeStyle = INK; g.lineWidth = LW(2); g.beginPath(); g.arc(cx, y, 28, 0, Math.PI * 2 * Math.min(p, 1)); g.stroke();
  if (f > 0) { g.globalAlpha = a * f; g.fillStyle = INK; g.beginPath(); g.arc(cx, y, 28, 0, 7); g.fill(); } g.restore();
  if (p >= 1) T('bal' + i, String(i), cx, y + 1, { wt: 600, size: 30, a, col: mix(INK, DEEP, f), grp: 'bal' });
}
function hatch(x, y, w, h, a, gap = 12) {
  g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.globalAlpha = a; g.strokeStyle = INK; g.lineWidth = LW(1.1); g.beginPath();
  for (let d = -h; d < w; d += gap) { g.moveTo(x + d, y + h); g.lineTo(x + d + h, y); } g.stroke(); g.restore();
}
function ease(x) { return eio(clamp(x, 0, 1)); }
const P_ = (t, a, b) => seg(t, K[a] !== undefined ? K[a] : a, K[b] !== undefined ? K[b] : b);
const num = v => (typeof v === 'string' ? K[v] : v);
const pr = (t, a, b) => seg(t, num(a), num(b));
const fadeIn = (t, a, d = .25) => clamp((t - num(a)) / d, 0, 1);

// khung tờ: viền đôi, vạch tâm, vạch chia
function sheet(sn, t) {
  const a = 1; g.save(); g.strokeStyle = INK; g.lineCap = 'butt';
  g.globalAlpha = .85; g.lineWidth = LW(3); g.strokeRect(70, 70, 940, 1780); g.globalAlpha = .6; g.lineWidth = LW(1.2); g.strokeRect(86, 86, 908, 1748);
  g.globalAlpha = .5; g.lineWidth = LW(1.2); g.beginPath();
  for (let x = 190; x < 1010; x += 120) { g.moveTo(x, 70); g.lineTo(x, 86); g.moveTo(x, 1834); g.lineTo(x, 1850); }
  for (let y = 190; y < 1850; y += 120) { g.moveTo(70, y); g.lineTo(86, y); g.moveTo(994, y); g.lineTo(1010, y); }
  g.moveTo(540, 70); g.lineTo(540, 112); g.moveTo(540, 1808); g.lineTo(540, 1850); g.moveTo(70, 960); g.lineTo(112, 960); g.moveTo(968, 960); g.lineTo(1010, 960); g.stroke(); g.restore();
}
function header(t, tA, text, id = 'hdr', a = 1, prog) {
  const p = prog === undefined ? pr(t, tA, num(tA) + .55) : prog; if (p <= 0) return;
  g.font = `400 46px ${HAND}`; const m = g.measureText(text), hw = (m.actualBoundingBoxRight + m.actualBoundingBoxLeft) / 2 + 28;
  T(id, text, 540, 300, { fam: HAND, size: 46, ls: 1, prog: p, a });
  poly([[540 - hw, 332], [540 + hw, 332]], { p: clamp(p * 1.4, 0, 1), a: a * .8, w: 1.4, nib: false });
}
function block(sn, status, tS, t, tType) {
  if (tType === undefined) tType = num(tS) + .3;
  const y0 = 1165, y1 = 1265, a = fadeIn(t, tS, .3); if (a <= 0) return;
  F('blk', 180, y0, 900, y1, { a, r: 4, w: 1.6 });
  poly([[420, y0], [420, y1]], { a: a * .8, w: 1.2, nib: false });
  T('blk_l1', 'HASH TABLE', 300, y0 + 32, { wt: 600, size: 30, ls: 1.2, a, grp: 'blk' }); T('blk_l2', `HÌNH ${sn} / 9`, 300, y0 + 72, { size: 30, a: a * .8, grp: 'blk' });
  T('blk_r1', 'TÌNH TRẠNG', 660, y0 + 32, { size: 30, a: a * .62, ls: 1, grp: 'blk' });
  T('blk_r2', status, 660, y0 + 72, { wt: 600, size: 30, a, grp: 'blk', prog: clamp((t - tType) / .5, 0, 1) });
}
const keyOf = i => ON.keys[i];
const exLine = i => { const k = keyOf(i); return `${k.k} → ${k.sum} → ${k.sum} mod 8 = ${k.b} → ô ${k.b}`; };

// ───────── Tờ 0: mở đầu — hai con số, đủ thông tin từ khung 0 ─────────
function sheet0(t) {
  sheet(0, t);
  T('title1', 'Hash Map tìm dữ liệu', 540, 326, { fam: HAND, size: 68, ls: 1 }); T('title2', 'O(1) bằng cách nào?', 540, 418, { fam: HAND, size: 68, ls: 1 });
  poly([[250, 470], [830, 470]], { w: 1.6, a: .85, nib: false }); poly([[250, 478], [830, 478]], { w: 1.0, a: .6, nib: false });
  const pl = clamp((t - 2.5) / .3, 0, 1) * (1 - clamp((t - 3.6) / .6, 0, 1)), pr_ = ease((t - K.hl_tab) / .5);
  // thẻ trái: tìm lần lượt
  F('card_l', 190, 500, 530, 800, { r: 8 }); if (pl > 0) glowDot(360, 650, 160, pl * .5);
  T('l_h1', 'Tìm lần lượt', 360, 538, { wt: 600 }); T('l_h2', '(list)', 360, 582, { a: .8 });
  T('l_num', ON.hook_seq, 360, 654, { wt: 700, size: 100, ls: -1 }); T('l_u1', 'lần so sánh', 360, 732, {}); T('l_u2', '(trung bình)', 360, 770, { a: .8 });
  // thẻ phải: bảng băm — tô trắng khi chốt đáp án
  F('card_r', 550, 500, 890, 800, { r: 8, f: pr_ }); const cr = mix(INK, DEEP, pr_);
  T('r_h1', 'Bảng băm', 720, 538, { wt: 600, col: cr }); T('r_h2', '(hash table)', 720, 582, { a: .8, col: cr });
  T('r_num', ON.hook_tab, 720, 654, { wt: 700, size: 100, ls: -1, col: cr }); T('r_u1', 'lần so sánh', 720, 732, { col: cr }); T('r_u2', '(trung bình)', 720, 770, { a: .8, col: cr });
  // nhãn điều kiện
  T('n1', `n = ${ON.N} khoá mẫu user0…user999`, 540, 856, { size: 30 }); T('n2', 'bảng 4.096 ô · hàm băm nhân 31', 540, 900, { size: 30 }); T('n3', 'số lần so sánh do code đếm', 540, 944, { size: 30, a: .85 });
  // dải ô mờ phía dưới (vẽ dần)
  const sp = pr(t, 'strip0', 'strip1');
  for (let i = 0; i < 8; i++) column(i, 985, 135, { p: ease(clamp(sp * 1.5 - i * .06, 0, 1)), a: .3 });
  block(1, 'bản nháp', -1, t);
}

// ───────── Tờ 1: FIG. 2 (từ khoá đến ô) và FIG. 3 (tra khoá) ─────────
const ROWY = 364, ROWX = i => 288 + 37 + i * 86, BOX = [180, 415, 900, 535], CT = 580, CH = 280;
const slotY = (top, s, h) => top + h - 32 - s * 56;   // xếp từ đáy thùng lên
function dropState(i, t, colTop, slot, startY = ROWY, t0 = null) {
  const k = keyOf(i), T0 = t0 === null ? K['d_' + k.k] : t0, p = (t - T0) / K.DROP, rest = slotY(colTop, slot, CH), bx = COLC(k.b);
  if (p < 0) return { x: ROWX(i), y: startY, phase: 0 };
  if (p >= 1) return { x: bx, y: rest, phase: 4 };
  if (p < .3) return { x: ROWX(i), y: startY + 82 * eio(p / .3), phase: 1 };
  if (p < .45) return { phase: 2 };
  const q = (p - .45) / .55; return { x: bx, y: lerp(BOX[3] - 30, rest, q * q * (1.4 - .4 * q)), phase: 3 };
}
function sceneA(t) {
  sheet(1, t);
  const a2 = 1 - seg(t, K.fig3 + .2, K.fig3 + .4);
  header(t, 'hdr2', 'FIG. 2 · KHOÁ → Ô', 'hdr2', a2);
  if (t >= K.fig3 && t < K.fig3 + .45) { g.font = `400 46px ${HAND}`; const m = g.measureText('FIG. 2 · KHOÁ → Ô'), hw = m.width / 2 + 14; poly([[540 - hw, 300], [540 + hw, 300]], { p: pr(t, K.fig3, K.fig3 + .2), a: a2, w: 2, nib: false }); }
  if (t >= K.fig3 + .35) header(t, K.fig3 + .35, 'FIG. 3 · TRA KHOÁ', 'hdr3');
  // hàng khoá
  const dropped = i => i < 5 && t >= K['d_' + keyOf(i).k] + .02;
  for (let i = 0; i < 6; i++) {
    const a = fadeIn(t, K.chip0 + i * .12, .2), k = keyOf(i);
    if (i < 5 && dropped(i)) { chip('ghost' + i, k.k, ROWX(i), ROWY, { a: .38, dash: true, noText: true }); continue; }
    const ds = i < 5 ? dropState(i, t, CT, 0) : { phase: 0, x: ROWX(i), y: ROWY };
    if (ds.phase === 0) chip('row' + i, k.k, ROWX(i), ROWY, { a, f: i === 5 ? 0 : 0 });
    else if (ds.phase === 1) chip('mv' + i, k.k, ds.x, ds.y, { clip: [0, 0, W, BOX[1]], norec: ds.y > BOX[1] - 30 });
  }
  // hộp hàm băm
  const bp = pr(t, 'box0', num('box0') + .5), boxA = 1;
  F('hbox', BOX[0], BOX[1], BOX[2], BOX[3], { p: bp, r: 10, rec: true });
  const inB = t < K.fig3;
  const fT = clamp((t - K.f0) / (K.f1 - K.f0), 0, 1), s3 = t >= K.fig3 + .15;
  if (!s3) {
    T('hform', 'khoá → số → số mod 8 → ô', 540, 455, { fam: MONO, size: 30, ls: .4, prog: fT });
    let ci = 0; for (let i = 0; i < 5; i++) if (t >= K['d_' + keyOf(i).k] - .02) ci = i;
    const tt0 = ci === 0 ? K.ex0 : K['d_' + keyOf(ci).k] - .02, tt1 = ci === 0 ? K.ex1 : tt0 + .3;
    T('hex', exLine(ci), 540, 500, { fam: MONO, size: 30, ls: .4, prog: clamp((t - tt0) / (tt1 - tt0), 0, 1) });
  } else {
    T('hget', 'get("dog")', 540, 455, { fam: MONO, size: 30, ls: .4, prog: pr(t, 'get0', 'get1') });
    T('hcalc', `${keyOf(1).sum} mod 8 = ${keyOf(1).b} → nhảy tới ô ${keyOf(1).b}`, 540, 500, { fam: MONO, size: 30, ls: .4, prog: pr(t, 'calc0', 'calc1') });
  }
  // dải ô
  const cp = pr(t, 'cells0', 'cells1'), hl2 = s3 ? ease((t - K.hl2) / .3) : 0, dimO = s3 ? ease((t - K.hl2) / .4) * .55 : 0;
  for (let i = 0; i < 8; i++) {
    const cpi = clamp(cp * 1.8 - i * .09, 0, 1); column(i, CT, CH, { p: ease(cpi), a: 1 - (i === 3 || true ? 0 : 0) - (i === 2 ? 0 : dimO), hl: i === 2 ? hl2 : 0 });
    balloon(i, CT + CH + 40, { p: clamp(cpi * 1.2 - .2, 0, 1), a: 1 - (i === 2 ? 0 : dimO), f: i === 2 ? hl2 : 0 });
  }
  // chip rơi / nằm trong ô
  for (let i = 0; i < 5; i++) {
    const k = keyOf(i), ds = dropState(i, t, CT, 0), isDog = i === 1;
    if (ds.phase === 3) chip('fl' + i, k.k, ds.x, ds.y, { clip: [0, BOX[3], W, H], norec: ds.y < BOX[3] + 40 });
    else if (ds.phase === 4) {
      const f = isDog ? hl2 : 0, dim = isDog ? 0 : dimO;
      chip('in' + i, k.k, ds.x, ds.y, { f, a: 1 - dim });
      const lt = t - (K['d_' + k.k] + K.DROP * .95); if (lt > 0 && lt < .35) { g.save(); g.globalAlpha = (1 - lt / .35) * .8; g.strokeStyle = INK; g.lineWidth = LW(2); g.beginPath(); g.ellipse(ds.x, ds.y + 24, 37 + 30 * lt, 6 + 9 * lt, 0, 0, 7); g.stroke(); g.restore(); }
    }
  }
  // S3: mũi tên nhảy thẳng
  if (t >= K.jump0) { const p = pr(t, 'jump0', 'jump1'); arrow(COLC(2), BOX[3] + 4, COLC(2), slotY(CT, 0, CH) - 34, { p, w: 3 }); }
  // ghi chú giả định
  const na = fadeIn(t, 'note0', .3), np = pr(t, 'note0', 'note1');
  T('ass1', 'ví dụ giả định · hàm minh hoạ:', 540, 985, { prog: clamp(np * 3, 0, 1), a: na });
  T('ass2', 'tổng mã ký tự,', 540, 1030, { prog: clamp(np * 3 - 1, 0, 1), a: na });
  T('ass3', 'không phải hàm dùng thực tế', 540, 1075, { prog: clamp(np * 3 - 2, 0, 1), a: na });
  T('nodup', 'không duyệt cả 6 khoá', 540, 1122, { wt: 600, prog: pr(t, 'nodup0', 'nodup1'), a: 1 });
  block(t < K.fig3 + .2 ? 2 : 3, 'bản nháp', K.hdr2, t);
}

// ───────── Tờ 2: FIG. 4 collision (cắt cứng + đẩy ra từ cận cảnh ô 2) ─────────
const C4 = 460, C4H = 220;
function sceneB(t) {
  sheet(2, t);
  header(t, K.cutB4 + .6, 'FIG. 4 · COLLISION', 'hdr4');
  T('owl_line', exLine(5), 540, 358, { fam: MONO, size: 30, ls: .4, prog: pr(t, 'b4_l0', 'b4_l1') });
  const chain = pr(t, 'owl1', 'coll1'), halo = ease((t - K.coll0) / .4);
  for (let i = 0; i < 8; i++) { column(i, C4, C4H, { hl: i === 2 ? halo : 0 }); balloon(i, C4 + C4H + 40, { f: 0, a: 1 }); }
  const base = [[0, 'cat'], [2, 'dog'], [3, 'ant'], [4, 'bee'], [5, 'fox']];
  for (const [b, k] of base) chip('s4_' + k, k, COLC(b), slotY(C4, 0, C4H), {});
  // owl rơi vào ô 2, xếp dưới dog
  const o0 = K.owl0, o1 = K.owl1, op = (t - o0) / (o1 - o0), restY = slotY(C4, 1, C4H);
  if (op < 0) chip('owl_wait', 'owl', 540, 418, { a: fadeIn(t, o0 - .35, .25) * 1 });
  else if (op < 1) { const x = lerp(540, COLC(2), ease(op / .5)), y = op < .5 ? 418 : lerp(418, restY, ((op - .5) / .5) ** 1.5); chip('owl_mv', 'owl', x, y, {}); }
  else chip('owl_in', 'owl', COLC(2), restY, { f: halo * .0 });
  const lt = t - o1; if (lt > 0 && lt < .35) { g.save(); g.globalAlpha = (1 - lt / .35) * .8; g.strokeStyle = INK; g.lineWidth = LW(2); g.beginPath(); g.ellipse(COLC(2), restY + 24, 37 + 30 * lt, 6 + 9 * lt, 0, 0, 7); g.stroke(); g.restore(); }
  // nhãn collision và chuỗi
  T('coll', 'collision = hai khoá khác nhau, cùng ô', 540, 790, { wt: 600, prog: pr(t, 'coll0', 'coll1') });
  T('chain', 'mỗi ô giữ một chuỗi (chaining)', 540, 836, { prog: pr(t, 'chn0', 'chn1') });
  // tra owl
  const wd = pr(t, 'walkd', num('walkd') + .5), wx = ease((t - K.walkx) / .25);
  T('walk', 'so với dog (≠) → so với owl (=)', 540, 892, { fam: MONO, size: 30, ls: .4, prog: pr(t, 'walkd', 'walko') });
  // highlight lần lượt trên chip dog (≠) rồi owl (=)
  if (t >= K.walkd && t < K.walko) glowDot(COLC(2), slotY(C4, 0, C4H), 52, ease((t - K.walkd) / .3) * (1 - wx * .6));
  if (t >= K.walko) glowDot(COLC(2), slotY(C4, 1, C4H), 52, ease((t - K.walko) / .3) * (1 - clamp((t - K.two - .6) / .5, 0, 1)));
  T('two', '2 lần so sánh', 540, 948, { wt: 700, size: 42, a: fadeIn(t, 'two', .25) });
  // hàng đếm
  const ks = ON.keys, bw = 108, g0 = 540 - (6 * bw + 5 * 10) / 2;
  for (let i = 0; i < 6; i++) {
    const a = fadeIn(t, K.cnt0 + i * .1, .2), x0 = g0 + i * (bw + 10); if (a <= 0) continue;
    const isOwl = i === 5, v = isOwl ? (t >= K.two ? '2' : '?') : '1', f = isOwl && t >= K.two ? ease((t - K.two) / .3) : 0;
    F('c' + i, x0, 995, x0 + bw, 1075, { a, r: 6, w: 1.6, f, rec: false });
    T('ck' + i, ks[i].k, x0 + bw / 2, 1014, { fam: MONO, size: 30, ls: .4, a, col: mix(INK, DEEP, f) }); T('cv' + i, v, x0 + bw / 2, 1059, { wt: 700, size: 32, a, col: mix(INK, DEEP, f) });
  }
  T('tot', `tổng ${ON.tot} · trung bình ${ON.avg117}`, 540, 1106, { wt: 600, size: 34, prog: pr(t, 'tot0', num('tot0') + .6) });
  block(4, 'bản nháp', K.pull1 - .1, t);
}

// ───────── Tờ 3: FIG. 5 mã nguồn ─────────
function sceneC(t) {
  sheet(3, t);
  header(t, K.P5_1 - .1, 'FIG. 5 · MÃ NGUỒN', 'hdr5');
  const code = ON.code; g.font = `400 34px ${MONO}`; g.letterSpacing = '.5px'; let mw = 0, mR = 0, mL = 0; for (const l of code) { const m = g.measureText(l); mw = Math.max(mw, m.width); mR = Math.max(mR, m.actualBoundingBoxRight); mL = Math.max(mL, m.actualBoundingBoxLeft); } g.letterSpacing = '0px';
  const x0 = 540 - (mR - mL) / 2, y0 = 395, LH = 40, cp = pr(t, 'code0', 'code1');
  F('codebox', 540 - mw / 2 - 36, y0 - 34, 540 + mw / 2 + 36, y0 + 14 * LH - 2, { p: clamp(cp * 3, 0, 1), r: 8, w: 1.8 });
  const hl = i => { if (i === 8) return pr(t, 'hl_put0', num('hl_put0') + .25) * (1 - pr(t, 'hl_put1', num('hl_put1') + .3) * .75); if (i === 11) return pr(t, 'hl_get0', num('hl_get0') + .25) * (1 - pr(t, 'hl_for0', num('hl_for0') + .1)); if (i === 12) return 0; if (i === 10) return 0; return 0; };
  const hlv = [0, 0, 0, 0, 0, 0, 0, 0, hl(8), 0, 0, hl(11) + (t >= K.hl_for0 ? ease((t - K.hl_for0) / .25) : 0) * 1, 0, 0];
  for (let i = 0; i < code.length; i++) {
    const lp = clamp(cp * 14.5 - i, 0, 1); if (hlv[i] > 0) { g.save(); g.globalAlpha = Math.min(1, hlv[i]) * .2; g.fillStyle = INK; g.fillRect(x0 - 24, y0 + i * LH - 19, mw + 48, LH - 2); g.restore(); }
    if (code[i]) T('c5_' + i, code[i], x0, y0 + i * LH, { fam: MONO, size: 34, ls: .5, al: 'left', raw: true, grp: 'code', ctr: false, prog: lp, wt: hlv[i] > .5 ? 500 : 400 });
  }
  // dải ô nhỏ bên dưới
  const mp = fadeIn(t, 'mini0', .4), cw = 60, gp = 10, mx0 = 540 - (8 * cw + 7 * gp) / 2;
  const put = ease((t - K.hl_put0) / .4), got = (t >= K.hl_get0) ? ease((t - K.hl_get0) / .4) : 0, base = [0, 2, 3, 4, 5, 2];
  for (let i = 0; i < 8; i++) {
    const x = mx0 + i * (cw + gp); poly([[x, 1000], [x, 1110], [x + cw, 1110], [x + cw, 1000]], { a: mp * (got > 0 && i !== 2 ? 1 - got * .5 : 1), w: 2, p: 1 });
  }
  base.forEach((b, j) => { const slot = j === 5 ? 1 : 0, show = j === 5 ? put : 1, x = mx0 + b * (cw + gp) + 7, y = 1008 + slot * 26; g.save(); g.globalAlpha = mp * show * (got > 0 && b !== 2 ? 1 - got * .5 : 1); g.strokeStyle = INK; g.lineWidth = LW(1.8); rr(x, y, cw - 14, 20, 3); g.stroke(); if (got > 0 && b === 2) { g.globalAlpha = mp * got * .8; g.fillStyle = INK; rr(x, y, cw - 14, 20, 3); g.fill(); } g.restore(); });
  block(5, 'bản nháp', K.P5_1 - .1, t);
}

// ───────── Tờ 4: FIG. 6 bảng cỡ ô ─────────
function sceneD(t) {
  sheet(4, t);
  header(t, 'hdr6', 'FIG. 6 · VÌ SAO O(1)?', 'hdr6');
  T('sub6', `n = ${ON.N} khoá · hàm băm nhân 31`, 540, 362, { size: 30, a: fadeIn(t, 'th0', .3) });
  const cols = [[180, 360], [360, 630], [630, 900]], R0 = 408, RH = 62;
  const tp = pr(t, 'th0', num('th0') + .5);
  F('thead', 180, R0, 900, R0 + 54, { p: tp, r: 4, w: 1.8 });
  if (tp >= 1) { T('th_a', 'số ô', 270, R0 + 28, { wt: 600 }); T('th_b', 'trung bình', 495, R0 + 28, { wt: 600 }); T('th_c', 'nhiều nhất', 765, R0 + 28, { wt: 600 }); }
  const rk = ['r0', 'r1', 'r2', 'r3', 'r4'], hl4 = ease((t - K.hl4_0) / .35), pul = ease((t - K.pulse1_0) / .3) * (1 - ease((t - K.pulse1_1) / .3));
  const sweep = pr(t, 'sweep0', 'sweep1');
  for (let i = 0; i < 5; i++) {
    const y = R0 + 54 + 8 + i * RH, a = fadeIn(t, K[rk[i]], .3); if (a <= 0) continue; const r = ON.table[i];
    const hot = i === 4 ? hl4 : i === 0 ? pul * .9 : 0, sw = t >= K.sweep0 ? Math.max(0, 1 - Math.abs(sweep * 4.6 - i) * 1.2) * .8 : 0, f = Math.max(hot, sw);
    F('row' + i, 180, y, 900, y + RH - 8, { a: a * (f > 0 ? 1 : .55), r: 4, w: f > 0 ? 2.6 : 1.4, f: f * .22, rec: false });
    T('rm' + i, r.m, 340, y + (RH - 8) / 2 + 1, { fam: MONO, size: 36, ls: .5, al: 'right', a, wt: f > .5 ? 500 : 400, grp: 'tab', ctr: false });
    T('ra' + i, r.avg, 600, y + (RH - 8) / 2 + 1, { fam: MONO, size: 36, ls: .5, al: 'right', a, wt: f > .5 ? 500 : 400, grp: 'tab', ctr: false });
    T('rx' + i, r.mx, 870, y + (RH - 8) / 2 + 1, { fam: MONO, size: 36, ls: .5, al: 'right', a, wt: f > .5 ? 500 : 400, grp: 'tab', ctr: false });
  }
  T('cond', 'hàm băm chia khá đều · bảng đủ rộng', 540, 852, { a: fadeIn(t, 'cond0', .4) });
  T('big', 'O(1) trung bình', 540, 928, { wt: 700, size: 76, ls: -.5, prog: pr(t, 'big0', 'big1') });
  T('lst1', `list ${ON.N} phần tử: trung bình ${ON.bad_avg}`, 540, 1002, { a: fadeIn(t, 'list0', .4) }); T('lst2', `nhiều nhất ${ON.bad_max}`, 540, 1046, { a: fadeIn(t, 'list0', .4) });
  T('src6', 'MIT 6.006 · Sedgewick–Wayne', 540, 1100, { a: fadeIn(t, 'src6', .4) * .9 });
  block(6, 'hàm băm đều · bảng đủ rộng', K.hdr6, t, K.cond0);
}

// ───────── Tờ 5: FIG. 7 hàm băm tệ ─────────
const C7 = 480, C7H = 380;
function sceneE(t) {
  sheet(5, t);
  header(t, K.cutB7 + .15, 'FIG. 7 · HÀM BĂM TỆ', 'hdr7');
  T('hk', 'h(k) = 0 → mọi khoá vào ô 0', 540, 372, { fam: MONO, size: 30, ls: .4, prog: pr(t, 'hk0', 'hk1') });
  const colp = pr(t, K.cutB7 + .3, K.cutB7 + 1.1);
  const full = ease((t - K.bad0) / .5);
  for (let i = 0; i < 8; i++) { column(i, C7, C7H, { p: ease(clamp(colp * 1.5 - i * .05, 0, 1)), dash: i !== 0, a: i === 0 ? 1 : .55, hl: i === 0 ? full : 0 }); balloon(i, C7 + C7H + 40, { a: i === 0 ? 1 : .6, p: clamp(colp * 1.3 - .3, 0, 1) }); }
  const es = ['e_1', 'e_2', 'e_3', 'e_4', 'e_5', 'e_6'];
  for (let j = 0; j < 6; j++) {
    const k = keyOf(j), p = (t - K[es[j]]) / K['ed_' + (j + 1)]; if (p < 0) continue;
    const rest = slotY(C7, j, C7H), x = COLC(0), y = p >= 1 ? rest : lerp(428, rest, p * p * (1.35 - .35 * p));
    chip('e7_' + j, k.k, x, y, {});
    const lt = t - K[es[j]] - K['ed_' + (j + 1)] + .02; if (lt > 0 && lt < .3) { g.save(); g.globalAlpha = (1 - lt / .3) * .8; g.strokeStyle = INK; g.lineWidth = LW(2); g.beginPath(); g.ellipse(x, rest + 24, 37 + 26 * lt, 6 + 8 * lt, 0, 0, 7); g.stroke(); g.restore(); }
  }
  const da = ease((t - K.dots) / .4); if (da > 0) { g.save(); g.fillStyle = INK; g.globalAlpha = da; for (let d = 0; d < 3; d++) { g.beginPath(); g.arc(COLC(0), slotY(C7, 5, C7H) - 42 - d * 9, 3, 0, 7); g.fill(); } g.restore(); }
  T('b1', `${ON.N} khoá: trung bình ${ON.bad_avg}`, 540, 960, { wt: 600, prog: pr(t, 'bad0', 'bad1') }); T('b2', `nhiều nhất ${ON.bad_max}`, 540, 1005, { wt: 600, prog: pr(t, num('bad0') + .5, num('bad1') + .3) });
  T('on', 'xấu nhất: O(n)', 540, 1085, { wt: 700, size: 66, prog: pr(t, 'on0', 'on1') });
  block(7, 'xấu nhất: O(n)', K.cutB7, t, K.on0);
}

// ───────── Tờ 6: FIG. 8 dict thật và mô hình ─────────
function sceneF(t) {
  sheet(6, t);
  header(t, 'hdr8', 'FIG. 8 · PYTHON DICT', 'hdr8');
  const dp = pr(t, 'dict0', 'dict1');
  F('card_d', 180, 350, 900, 600, { p: dp, r: 8 });
  const rv = ease((t - K.sec0) / (K.sec1 - K.sec0));
  T('d1', 'Python dict (theo mã nguồn CPython):', 540, 392, { wt: 600, prog: clamp((t - K.dict1) / .8 * 1, 0, 1) * 0 + pr(t, num('dict1') - 0.3, 'cpy0') });
  T('d2', 'open addressing (ô khác trong mảng)', 540, 434, { prog: pr(t, 'op0', num('op0') + .9) });
  T('d3', 'vị trí ô chỉ minh hoạ', 540, 574, { a: fadeIn(t, 'arr1', .4) * .9 });
  // mảng 8 ô, quét mặt cắt A–A từ trái sang phải
  const ax0 = 540 - (8 * 80 + 7 * 4) / 2, scan = t >= K.sec0 ? ease((t - K.sec0) / (K.sec1 - K.sec0)) : 0, scanX = ax0 + scan * (8 * 80 + 28);
  for (let i = 0; i < 8; i++) { const x = ax0 + i * 84, vis = t >= K.sec0 ? clamp((scanX - x) / 40, 0, 1) : 0; if (vis > 0) { g.save(); g.globalAlpha = vis; g.strokeStyle = INK; g.lineWidth = LW(2); rr(x, 474, 80, 56, 4); g.stroke(); g.restore(); } }
  const dg = clamp((scanX - (ax0 + 2 * 84 + 80)) / 30, 0, 1); if (dg > 0) T('dd', 'dog', ax0 + 2 * 84 + 40, 503, { fam: MONO, size: 30, ls: .4, a: dg, grp: 'chip' });
  if (t >= K.arr0) {
    const ap = pr(t, 'arr0', 'arr1'), xa = ax0 + 2 * 84 + 40, xb = ax0 + 5 * 84 + 40;
    poly([[xa, 474], [xa, 462], [xb, 462], [xb, 474]], { p: ap, w: 2.4, nib: true });
    if (ap >= 1) { g.save(); g.fillStyle = INK; g.beginPath(); g.moveTo(xb, 474); g.lineTo(xb - 8, 462); g.lineTo(xb + 8, 462); g.closePath(); g.fill(); g.restore(); }
    const oa = ease((t - K.arr1) / .3); if (oa > 0) T('do', 'owl', xb, 503, { fam: MONO, size: 30, ls: .4, a: oa, grp: 'chip' });
  }
  if (t >= K.sec0 && t < K.sec1 + .6) { const a = (t < K.sec1 ? 1 : 1 - (t - K.sec1) / .6); poly([[scanX, 466], [scanX, 538]], { w: 1.8, dash: [18, 6, 3, 6], a: a * .95, nib: false }); }
  // thẻ mô hình
  const mp = pr(t, 'mod0', num('mod0') + .6);
  F('card_m', 180, 678, 900, 878, { p: mp, r: 8 });
  T('m1', 'Mô hình trong video:', 540, 718, { wt: 600, prog: pr(t, 'mod0', num('mod0') + .7) }); T('m2', 'chaining (chuỗi trong ô)', 540, 766, { prog: pr(t, num('mod0') + .5, num('mod0') + 1.1) });
  const ma = fadeIn(t, num('mod0') + 1.0, .4); if (ma > 0) { const y = 838; chip('mc_dog', 'dog', 462, y, { a: ma }); arrow(504, y, 574, y, { a: ma, w: 2 }); chip('mc_owl', 'owl', 616, y, { a: ma }); T('mc_o', 'ô 2', 372, y + 1, { a: ma }); }
  T('neq', 'mô hình ≠ dict thật', 540, 642, { wt: 600, a: fadeIn(t, 'neq', .3) });
  // lỗi unhashable
  T('lit', '{[1, 2]: "x"}', 540, 920, { fam: MONO, size: 34, ls: .5, prog: pr(t, 'lit0', 'lit1') });
  T('err', ON.err, 540, 968, { fam: MONO, size: 34, ls: .5, prog: pr(t, 'err0', 'err1') });
  T('tup1', 'tuple (1, 2) làm khoá được;', 540, 1028, { a: 1, prog: pr(t, 'tup0', 'tup1') }); T('tup2', 'list, dict, set thì không', 540, 1070, { prog: pr(t, num('tup0') + .4, num('tup1') + .3) });
  T('src8', 'CPython dictobject.c · Python docs', 540, 1122, { a: fadeIn(t, 'cpy0', .4) * .9 });
  block(8, 'mô hình ≠ dict thật', K.hdr8, t, K.neq);
}

// ───────── Tờ 7: FIG. 9 tóm lại + dấu xác nhận ─────────
function sceneG(t) {
  sheet(7, t);
  T('s1', 'Hàm băm chọn ô', 540, 400, { fam: HAND, size: 68, ls: 1, prog: pr(t, 'l1_0', num('l1_0') + .7) });
  T('s2', '→ nhảy thẳng tới ô', 540, 488, { fam: HAND, size: 68, ls: 1, prog: pr(t, 'l2_0', num('l2_0') + .8) });
  T('s3', '→ O(1) trung bình', 540, 576, { fam: HAND, size: 68, ls: 1, prog: pr(t, 'l3_0', num('l3_0') + .7) });
  // hai số của mở đầu quay lại
  const ca = ease((t - K.cards) / .4), cb = ease((t - K.cards - .25) / .4);
  F('fc_l', 190, 830, 530, 960, { a: ca, r: 8 }); T('fl_n', ON.hook_seq, 360, 876, { wt: 700, size: 52, a: ca }); T('fl_t', 'list', 360, 930, { a: ca });
  F('fc_r', 550, 830, 890, 960, { a: cb, r: 8, f: cb }); T('fr_n', ON.hook_tab, 720, 876, { wt: 700, size: 52, a: cb, col: DEEP }); T('fr_t', 'bảng băm', 720, 930, { a: cb, col: DEEP });
  T('sb1', 'hàm băm tệ: xấu nhất O(n)', 540, 1030, { a: fadeIn(t, 'sub9', .5) });
  // dấu xác nhận — màu ngoài xanh duy nhất của phim, dùng đúng một lần
  const sp = (t - K.stamp) / .35; if (sp > 0) {
    const k = sp < 1 ? 1 + .55 * (1 - ease(sp)) : 1, al = clamp(sp * 3, 0, 1);
    g.save(); g.translate(540, 722); g.rotate(-.07); g.scale(k, k); g.globalAlpha = al * .96; g.strokeStyle = P.stamp; g.fillStyle = P.stamp; g.lineWidth = LW(6);
    rr(-290, -62, 580, 124, 12); g.stroke(); g.lineWidth = LW(2); rr(-278, -50, 556, 100, 8); g.stroke(); g.restore();
    g.save(); g.translate(540, 722); g.rotate(-.07); g.scale(k, k); T('stamp', 'O(1) TRUNG BÌNH', 0, 2, { wt: 800, size: 56, ls: 2, col: P.stamp, a: al, grp: 'stamp' }); g.restore();
  }
  block(9, 'O(1) trung bình', K.cutB9, t, K.stamp - .45);
}

// ───────── Tờ 8: outro ─────────
function sceneH(t) {
  sheet(8, t);
  const wds = ON.outro_words, tw = TL.outroWords; let n = 0; for (const w of tw) if (t >= w) n++;
  const l1 = wds.slice(0, 5).join(' '), l2 = wds.slice(5).join(' ');
  F('onote', 180, 520, 900, 840, { r: 6, w: 2.4 }); F('onote2', 192, 532, 888, 828, { r: 4, w: 1, a: .7, rec: false });
  const p1 = Math.min(5, n) / 5, p2 = Math.max(0, n - 5) / (wds.length - 5);
  T('o1', l1, 540, 640, { fam: HAND, size: 62, ls: 1, prog: p1 }); T('o2', l2, 540, 730, { fam: HAND, size: 62, ls: 1, prog: p2 });
  T('tts', 'Giọng đọc tạo bằng TTS (AI)', 540, 930, { a: fadeIn(t, 'tts0', .5) });
}

const SCENES = [sheet0, sceneA, sceneB, sceneC, sceneD, sceneE, sceneF, sceneG, sceneH];

// ───────── phụ đề: ghi chú bản vẽ (khung đôi, chữ viết tay hiện dần) ─────────
function subtitles(t) {
  const c = TL.cues.find(c => c.burn && t >= c.t0 && t < c.t1); if (!c) return;
  const lines = c.text.replace(/ /g, ' ').split('\n'), tt = c.t0 === 0 ? 1 : t - c.t0, fadeO = 1 - clamp((t - (c.t1 - .12)) / .12, 0, 1);
  const sz = 40, LH = 46, boxH = lines.length * LH + 30, bot = 1436, top = bot - boxH;
  g.font = `400 ${sz}px ${HAND}`; g.letterSpacing = '.5px'; let mw = 0; for (const l of lines) mw = Math.max(mw, g.measureText(l).width); g.letterSpacing = '0px';
  const bw = mw + 70, x0 = 540 - bw / 2;
  g.save(); g.globalAlpha = .9 * fadeO; g.fillStyle = 'rgba(16,38,92,.78)'; rr(x0, top, bw, boxH, 4); g.fill();
  g.globalAlpha = fadeO; g.strokeStyle = INK; g.lineWidth = 2.2; g.beginPath(); g.moveTo(x0, top + 3); g.lineTo(x0 + bw, top + 3); g.moveTo(x0, bot - 3); g.lineTo(x0 + bw, bot - 3); g.stroke();
  g.lineWidth = 1.2; g.beginPath(); g.moveTo(x0, top + 9); g.lineTo(x0 + bw, top + 9); g.moveTo(x0, bot - 9); g.lineTo(x0 + bw, bot - 9); g.stroke(); g.restore();
  const tot = lines.join('').length; let used = 0;
  lines.forEach((l, i) => { const p = clamp((tt / .35 * tot - used) / Math.max(1, l.length), 0, 1); used += l.length; T('sub' + i, l, 540, top + 15 + LH / 2 + i * LH + 4, { fam: HAND, size: sz, ls: .5, prog: p, a: fadeO, grp: 'sub', ctr: true }); });
}

export function renderFilm(gg, t, opt = {}) {
  g = gg; REC = []; const cam = camAt(t); Z = cam.z;
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.fillStyle = '#17347a'; g.fillRect(0, 0, W, H);
  drawPaper(cam);
  g.save(); g.translate(540, 960); g.scale(cam.z, cam.z); g.translate(-cam.x, -cam.y);
  SCENES.forEach((fn, i) => { const X = SX[i]; if (X + 1080 < cam.x - 540 / cam.z - 60 || X > cam.x + 540 / cam.z + 60) return; g.save(); g.translate(X, 0); fn(t); g.restore(); });
  g.restore(); g.setTransform(1, 0, 0, 1, 0, 0);
  if (!opt.nosub) subtitles(t);
}
export const subs = () => TL.cues.map(c => ({ t0: c.t0, t1: c.t1, text: c.text.replace(/ /g, ' ') }));
export function textsAt(gg, t) { renderFilm(gg, t, {}); return REC.map(r => ({ ...r })); }

// ───────── sự kiện âm thanh ─────────
export function buildEvents() {
  const ev = []; const E = (t, type, o = {}) => ev.push({ t: +(+t).toFixed(3), type, ...o });
  const typeE = (a, b, n) => E(num(a), 'type', { d: +(num(b) - num(a)).toFixed(3), n });
  // pan = giấy trượt; cắt cứng = tiếng chặn giấy
  for (const [a, b] of [['P1_0', 'P1_1'], ['P5_0', 'P5_1'], ['P6_0', 'P6_1'], ['P8_0', 'P8_1'], ['P10_0', 'P10_1']]) E(K[a], 'slide', { d: +(K[b] - K[a]).toFixed(2) });
  for (const c of ['cutB4', 'cutB7', 'cutB9']) E(K[c], 'slap');
  E(K.pull0, 'slide', { d: 1.4, soft: 1 });
  // mở đầu
  E(.3, 'pen', { d: 1.4 }); E(2.6, 'tick'); E(K.hl_tab, 'ding');
  // FIG.2
  E(K.hdr2, 'pen', { d: .5 }); typeE('f0', 'f1', 24); E(K.cells0, 'pen', { d: 1.3 }); typeE('ex0', 'ex1', 30); typeE('note0', 'note1', 70);
  ON.keys.slice(0, 5).forEach(k => { const t0 = K['d_' + k.k]; E(t0 + .02, 'swallow'); E(t0 + K.DROP * .95, 'land', { i: k.b }); });
  for (let i = 1; i < 5; i++) typeE(K['d_' + ON.keys[i].k] - .02, K['d_' + ON.keys[i].k] + .28, 30);
  // FIG.3
  E(K.fig3, 'pen', { d: .2 }); E(K.fig3 + .35, 'pen', { d: .5 }); typeE('get0', 'get1', 10); typeE('calc0', 'calc1', 28); E(K.jump0, 'swish', { d: .6 }); E(K.hl2, 'ding'); typeE('nodup0', 'nodup1', 21);
  // FIG.4
  E(K.pull0 + .6, 'pen', { d: .5 }); typeE('b4_l0', 'b4_l1', 30); E(K.owl1 - .05, 'swallow'); E(K.owl1, 'land', { i: 2 }); typeE('coll0', 'coll1', 38); E(K.coll0, 'click'); typeE('chn0', 'chn1', 30);
  for (let i = 0; i < 6; i++) E(K.cnt0 + i * .1, 'tick'); typeE('walkd', 'walko', 31); E(K.walkd, 'click'); E(K.walko, 'click'); E(K.two, 'ding'); typeE('tot0', num('tot0') + .6, 24);
  // FIG.5
  E(K.P5_1 - .1, 'pen', { d: .5 }); E(K.code0, 'pen', { d: .7 }); typeE('code0', 'code1', 160); E(K.hl_put0, 'click'); E(K.hl_get0, 'click'); E(K.hl_for0, 'click');
  // FIG.6
  E(K.hdr6, 'pen', { d: .5 }); E(K.th0, 'pen', { d: .5 }); ['r0', 'r1', 'r2', 'r3', 'r4'].forEach((r, i) => E(K[r], 'blip', { i, n: 5 })); E(K.hl4_0, 'ding'); typeE('big0', 'big1', 15); E(K.pulse1_0, 'click'); E(K.sweep0, 'ratchet', { d: .66, n: 5 });
  // FIG.7
  E(K.cutB7 + .15, 'pen', { d: .5 }); typeE('hk0', 'hk1', 28); ['e_1', 'e_2', 'e_3', 'e_4', 'e_5', 'e_6'].forEach((e, j) => { E(K[e] + .02, 'swallow'); E(K[e] + K['ed_' + e.slice(2)] - .02, 'land', { i: j, low: 1 }); }); typeE('bad0', 'bad1', 30); E(K.on0, 'ding'); typeE('on0', 'on1', 14);
  // FIG.8
  E(K.hdr8, 'pen', { d: .5 }); E(K.dict0, 'pen', { d: 1.2 }); typeE('op0', num('op0') + .9, 35); E(K.sec0, 'swish', { d: K.sec1 - K.sec0 }); E(K.arr0, 'pen', { d: 1.0 }); E(K.arr1, 'click');
  E(K.mod0, 'pen', { d: 1.0 }); E(K.neq, 'click'); typeE('lit0', 'lit1', 13); typeE('err0', 'err1', 34); E(K.err0, 'click'); typeE('tup0', 'tup1', 27);
  // FIG.9, outro
  typeE('l1_0', num('l1_0') + .7, 14); typeE('l2_0', num('l2_0') + .8, 18); typeE('l3_0', num('l3_0') + .7, 17); E(K.cards, 'tick'); E(K.cards + .25, 'tick'); E(K.stamp, 'stamp'); E(K.stamp + .02, 'ding');
  TL.outroWords.forEach(w => E(w, 'pen', { d: .25 }));
  return ev.sort((a, b) => a.t - b.t);
}
