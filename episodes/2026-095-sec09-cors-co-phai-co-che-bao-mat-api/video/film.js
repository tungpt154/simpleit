// film.js — SEC-09 "CORS có phải cơ chế bảo mật API?" (Lemo-Opuscar · pictogram-motion · 1080×1920 · 24 fps)
// render(t) thuần theo t; mọi mốc từ timeline.json (K, Whisper); code/lệnh/kết quả từ onscreen.json (tools/onscreen.py, có assert + chạy lại thật).
// Chữ trên hình = bảng "CHỮ TRÊN MÀN HÌNH" của storyboard (mỗi chuỗi một chỗ, STR). Căn tâm x=540 theo nét mực.
import { W, H, CX, CELL, clamp, lerp, seg, eo, eio, eback, S, INK, CREAM, AMBER, mix, rgba, PAL, FONT, blockOrigin, init, loadFonts, ink, T, BOX, GROUP, path, disc, ring, bar, rr, capsule, check, cross, neq, arrow, drawPattern, sunDisc, panel, wrapCheck } from './engine.js';
const cv = document.getElementById('c'); init(cv);
const [TL, ON] = await Promise.all([fetch('timeline.json').then(r => r.json()), fetch('onscreen.json').then(r => r.json())]);
const K = TL.K, DUR = TL.dur; await loadFonts();
// ───────── chữ trên hình (key theo storyboard) ─────────
const STR = {
  tag: { 1: 'ngoài trình duyệt', 2: 'trình duyệt', 3: 'ngoài trình duyệt', 4: 'trình duyệt', 5: 'trình duyệt', 6: 'kiểm quyền', 7: 'cấu hình CORS', 8: 'tóm lại' },
  api: 'API', badge_cors: 'CORS bật cho app.example', lbl_curl: ON.curl_label, res_read: 'đọc được', cond_token: 'khi API không đòi token', lbl_fake: 'dữ liệu giả',
  def_origin: 'origin = giao thức + tên miền + cổng', org_a: 'http://app.example', org_b: 'http://other.example',
  cap_default: 'Thông thường: JS origin khác không được đọc', hdr1: 'Access-Control-Allow-Origin:', hdr2: 'http://app.example', cap_cors: 'CORS: máy chủ cho origin nào đọc', src_mdn: 'Nguồn: MDN',
  lbl_demo: 'Demo · Python 3', cap_a: '(a) server cho origin A', cap_b: '(b) client Python gửi origin B', out_note: 'origin lạ vẫn đọc được', cap_py: 'Python, không phải trình duyệt',
  blk_browser: 'trình duyệt', blk_server: 'máy chủ', blk_js: 'JS', cap_simple: 'Yêu cầu đơn giản (vd. GET thường): vẫn tới máy chủ', cap_send: 'Không chặn việc gửi', cap_block: 'Trình duyệt chặn JS đọc phản hồi', chip_sim: 'Mô phỏng',
  cap_pre: 'Kèm Authorization → preflight', arr1: 'OPTIONS: hỏi trước', arr2: 'Yêu cầu thật: chỉ gửi nếu preflight qua',
  path: '/private', no_token: 'không token', has_token: 'có token', chip_origin: 'Origin: http://app.example', data_fake: 'dữ liệu giả', token_fake: 'token giả', cap_authz: 'Kiểm quyền ở từng endpoint (OWASP)', src_owasp: 'Nguồn: OWASP REST Security',
  row_bad: 'Quá rộng: phản chiếu mọi origin + đăng nhập', plate_csrf: 'CORS ≠ chống CSRF', src_mdn_ps: 'Nguồn: MDN, PortSwigger', row_good: 'Chỉ cho origin cần thiết',
  take_cors: 'CORS: JS origin khác có được đọc không', take_api: 'Bảo vệ API: token + kiểm quyền', opinion: 'Theo mình: CORS là cài đặt cho trình duyệt, không phải khoá cửa API', tts_label: 'Giọng đọc tạo bằng TTS (AI)',
};
window.STR = STR; window.ONSCREEN = ON;
// ───────── mốc cảnh ─────────
const SS = { 1: 0, 2: K.beat2, 3: K.beat3, 4: K.beat4, 5: K.beat5, 6: K.beat6, 7: K.beat7, 8: K.beat8 };
const CHK = { 1: 'B', 2: 'A', 3: 'B', 4: 'A', 5: 'A', 6: 'C', 7: 'A', 8: 'N' }, SEED = { B: 11, A: 23, C: 37, N: 51 };
const sceneAt = t => { let i = 1; for (let k = 2; k <= 8; k++) if (t >= SS[k] - 1e-9) i = k; return i; };
const inTr = t => TL.trans.find(([a, b]) => t >= a && t < b);
// ───────── nền + HUD ─────────
const rowOff = (i, t) => r => { const d = r % 2 ? 1 : -1, v = 12 + (r % 3) * 5, te = i === 8 ? Math.min(t, K.rows_stop0 + r * .22) : t; return d * v * te + r * 53; };
function bg(i, t) { const k = CHK[i]; drawPattern(PAL[k], k, SEED[k], rowOff(i, t), k === 'N' ? .8 : .42); }
function hud(i, t) {
  const P = PAL[CHK[i]], g = S.g, t0 = SS[i] + .02, tickDone = t >= K.tick_done;
  panel(CX - 123, 250, 246, 32, INK, { r: 16, id: 'ticks', t0: i === 1 ? undefined : t0, d: .25 });
  for (let j = 0; j < 8; j++) {
    const x = CX - 97 + 6 + j * 26, cur = j === i - 1; let h = cur ? 22 : j < i - 1 ? 12 : 8, col = cur ? P.light : rgba(CREAM, j < i - 1 ? .55 : .24);
    if (i === 8 && tickDone) { const p = seg(t, K.tick_done + j * .12, K.tick_done + j * .12 + .2); if (j === 7) { h = 22; col = AMBER; } else { h = lerp(12, 22, p); col = p > 0 ? mix(CREAM, AMBER, p) : rgba(CREAM, .55); } }
    capsule(x, 266, 12, h, col);
  }
  const f = FONT.mono(600, 30), m = ink(STR.tag[i], f, 3), w = m.w + 44;
  panel(CX - w / 2, 296, w, 40, INK, { r: 20, id: 'chip', t0: i === 1 ? undefined : t0 + .05, d: .25 });
  T({ s: STR.tag[i], x: CX, y: 327, size: 30, f: 'mono', w: 600, ls: 3, col: CREAM, id: 'tag' + i, grp: 'tag', t0: i === 1 ? undefined : t0 + .1 });
}
// ───────── pictogram ─────────
function serverPic(cx, cy, s, P, id) {
  for (let i = 0; i < 3; i++) { const y = cy + (i - 1) * 48 * s; capsule(cx, y, 150 * s, 36 * s, INK); bar(cx - 52 * s, y, cx - 8 * s, y, 8 * s, P.t[3]); disc(cx + 52 * s, y, 9 * s, i === 0 ? CREAM : P.base); }
  BOX(id, cx - 75 * s, cy - 66 * s, cx + 75 * s, cy + 66 * s, 'pic:' + id);
}
function browserPic(cx, cy, s, P, id, alpha = 1) {
  const g = S.g; g.save(); g.globalAlpha = alpha; rr(cx - 95 * s, cy - 70 * s, 190 * s, 140 * s, 18 * s, INK); for (let i = 0; i < 3; i++) disc(cx - 70 * s + i * 22 * s, cy - 48 * s, 7 * s, P.t[3]);
  rr(cx - 80 * s, cy - 28 * s, 160 * s, 86 * s, 10 * s, CREAM); bar(cx - 55 * s, cy - 5 * s, cx + 40 * s, cy - 5 * s, 8 * s, P.base); bar(cx - 55 * s, cy + 20 * s, cx + 10 * s, cy + 20 * s, 8 * s, P.t[3]); g.restore();
  if (id) BOX(id, cx - 95 * s, cy - 70 * s, cx + 95 * s, cy + 70 * s, 'pic:' + id);
}
function pyPic(cx, cy, s, P, id) {
  rr(cx - 60 * s, cy - 75 * s, 120 * s, 150 * s, 14 * s, CREAM); for (let i = 0; i < 3; i++) bar(cx - 38 * s, cy - 44 * s + i * 22 * s, cx + 38 * s - i * 14 * s, cy - 44 * s + i * 22 * s, 8 * s, INK);
  const g = S.g; g.fillStyle = P.base; g.lineJoin = 'round'; g.strokeStyle = P.base; g.lineWidth = 8 * s; path([[cx - 14 * s, cy + 28 * s], [cx - 14 * s, cy + 58 * s], [cx + 18 * s, cy + 43 * s]], true); g.fill(); g.stroke();
  BOX(id, cx - 60 * s, cy - 75 * s, cx + 60 * s, cy + 75 * s, 'pic:' + id);
}
function keyPic(cx, cy, s, col, hole, id) {
  disc(cx - 26 * s, cy, 26 * s, col); disc(cx - 26 * s, cy, 10 * s, hole); bar(cx, cy, cx + 58 * s, cy, 11 * s, col); bar(cx + 40 * s, cy, cx + 40 * s, cy + 18 * s, 9 * s, col); bar(cx + 58 * s, cy, cx + 58 * s, cy + 18 * s, 9 * s, col);
  if (id) BOX(id, cx - 52 * s, cy - 26 * s, cx + 63 * s, cy + 28 * s, 'pic:' + id);
}
function idPic(cx, cy, s, P, id) { rr(cx - 55 * s, cy - 38 * s, 110 * s, 76 * s, 10 * s, CREAM); disc(cx - 28 * s, cy - 6 * s, 13 * s, INK); bar(cx - 4 * s, cy - 10 * s, cx + 38 * s, cy - 10 * s, 7 * s, INK); bar(cx - 4 * s, cy + 12 * s, cx + 28 * s, cy + 12 * s, 7 * s, P.base); BOX(id, cx - 55 * s, cy - 38 * s, cx + 55 * s, cy + 38 * s, 'pic:' + id); }
function barrier(cx, cy, s, open, id) {    // chốt chặn = cần chắn: cột + thanh + 2 đĩa; open 1 = nâng lên, 0 = hạ ngang
  const ang = -Math.PI * .25 * open, px = cx - 40 * s, py = cy + 10 * s, L = (90 - 20 * open) * s, tx = px + Math.cos(ang) * L, ty = py + Math.sin(ang) * L;
  bar(px, py, px, py + 20 * s, 16 * s, CREAM); bar(px, py, tx, ty, 12 * s, CREAM); disc(px, py, 12 * s, AMBER); disc(tx, ty, 9 * s, AMBER);
  BOX(id, px - 14 * s, Math.min(py, ty) - 10 * s, Math.max(px, tx) + 12 * s, py + 20 * s, 'pic:' + id);
}
function gate(cx, cy, gap, s, id, col = CREAM) { for (const sx of [-1, 1]) { capsule(cx + sx * gap / 2, cy, 22 * s, 96 * s, col); disc(cx + sx * gap / 2, cy - 48 * s, 14 * s, AMBER); } BOX(id, cx - gap / 2 - 14 * s, cy - 62 * s, cx + gap / 2 + 14 * s, cy + 48 * s, 'pic:' + id); }
const badge = (cx, cy, r, col = CREAM) => disc(cx, cy, r, col);
// ───────── tiện ích bố cục ─────────
const fitSize = (lines, max, min, maxW, w, f = 'sans') => { let s = max; while (s > min && Math.max(...lines.map(l => ink(l, f === 'mono' ? FONT.mono(w, s) : FONT.sans(w, s), f === 'mono' ? .3 : 0).w)) > maxW) s -= 2; return s; };
const wd = (s, size, w, f = 'sans') => ink(s, f === 'mono' ? FONT.mono(w, size) : FONT.sans(w, size), f === 'mono' ? .3 : 0).w;
const pill = (cy, s, size, w, t0, id, pad = 24, o = {}) => { const m = wd(s, size, w), P = o.P; panel(CX - (m + pad * 2) / 2, cy - 22, m + pad * 2, 44, o.fill || INK, { r: 22, id, t0, stroke: o.stroke, lw: 2 }); return T({ s, x: CX, y: cy + Math.round(size * .34), size, w, col: o.col || CREAM, id: id + 't', t0: t0 === undefined ? undefined : t0 + .08 }); };
function lines(arr, y0, pitch, size, w, t0, idp, col = CREAM, al = 'c', xl) { arr.forEach((s, i) => T({ s, x: al === 'c' ? CX : xl, y: y0 + i * pitch, size, w, al, col, t0: t0 === undefined ? undefined : t0 + i * .09, id: idp + i })); }
function row(items, y, o = {}) {   // items: [{w}] → trả về x trái của từng phần tử để cả nhóm có tâm mực = 540
  const gap = o.gap ?? 24, tot = items.reduce((a, b) => a + b.w, 0) + gap * (items.length - 1); let x = CX - tot / 2; const out = items.map(it => { const r = { x, w: it.w }; x += it.w + gap; return r; }); GROUP(o.id || 'row', CX - tot / 2, CX + tot / 2); return out;
}
// ───────── cảnh ─────────
const pulse = (x1, y1, x2, y2, t0, d, col = CREAM, r = 12) => { const p = seg(S.now, t0, t0 + d); if (p <= 0 || p >= 1) return; const e = eio(p); disc(lerp(x1, x2, e), lerp(y1, y2, e), r + 3, INK); disc(lerp(x1, x2, e), lerp(y1, y2, e), r, col); };
// ── B1 ──
function sc1() {
  const t = S.now, P = PAL.B; bg(1, t); hud(1, t);
  sunDisc(CX, 475, 115, P.light, t); serverPic(CX, 452, .86, P, 'srv1'); T({ s: STR.api, x: CX, y: 562, size: 40, w: 900, col: INK, id: 'api', grp: 'pic:srv1' }); BOX('disc1', CX - 115, 360, CX + 115, 590, 'pic:srv1');
  const fl = K.b1_flash, on = t >= fl && t < fl + .3, fm = wd(STR.badge_cors, 34, 800);
  panel(CX - (fm + 56) / 2, 606, fm + 56, 58, on ? CREAM : INK, { r: 29, id: 'badge' }); T({ s: STR.badge_cors, x: CX, y: 645, size: 34, w: 800, col: on ? INK : CREAM, id: 'badgeT' });
  arrow(470, 764, 470, 690, 8, INK); arrow(610, 690, 610, 764, 8, INK); BOX('arr1', 452, 684, 488, 766, 'arrows'); BOX('arr2', 592, 684, 628, 766, 'arrows');
  pulse(470, 764, 470, 692, -.4, .95, CREAM); pulse(470, 764, 470, 692, K.b1_req, .85, CREAM); pulse(610, 692, 610, 764, K.b1_resp, .85, AMBER);
  panel(180, 780, 720, 482, P.panel, { r: 26, id: 'term1', stroke: P.line });
  T({ s: STR.lbl_curl, x: CX, y: 818, size: 30, w: 600, col: CREAM, id: 'lblcurl' });
  const cs = ON.cmd_curl, size = blockOrigin(cs, 34, 500).w <= 696 ? 34 : 30, bo = blockOrigin(cs, size, 500), lx = bo.x0;
  window.__curlSize = [size, bo.w];
  bar(210, 836, 870, 836, 2, rgba(P.line, .6)); cs.forEach((l, i) => T({ s: l, x: lx, y: 880 + i * 52, size, w: 500, f: 'mono', al: 'o', col: CREAM, id: 'cmd' + i, grp: 'cmd' })); bar(210, 1000, 870, 1000, 2, rgba(P.line, .6));
  const rw = wd(STR.res_read, 56, 900), it = row([{ w: 52 }, { w: rw }], 0, { gap: 20, id: 'res' }); check(it[0].x + 26, 1048, 44, 1, P.accent, 12);
  T({ s: STR.res_read, x: it[1].x, y: 1066, size: 56, w: 900, al: 'l', col: CREAM, id: 'resread', ctr: 0 });
  const popP = seg(t, K.b1_ok, K.b1_ok + .35); if (popP > 0 && popP < 1) ring(it[0].x + 26, 1048, 30 + 26 * popP, 4, rgba(P.accent, 1 - popP));
  T({ s: ON.res_body, x: CX, y: 1126, size: 34, f: 'mono', w: 500, col: CREAM, id: 'resbody' }); T({ s: STR.cond_token, x: CX, y: 1184, size: 38, w: 700, col: CREAM, id: 'cond' });
  const fw = wd(STR.lbl_fake, 30, 600); rr(CX - (fw + 44) / 2, 1204, fw + 44, 44, 22, null, P.accent, 2); T({ s: STR.lbl_fake, x: CX, y: 1236, size: 30, w: 600, col: CREAM, id: 'fake' });
}
// ── B2 ──
function sc2() {
  const t = S.now, P = PAL.A, t0 = SS[2]; bg(2, t); hud(2, t);
  const showDef = t < K.b2c - .05;
  if (showDef) { const sz = fitSize([STR.def_origin], 34, 28, 660, 700); panel(180, 372, 720, 60, P.panel, { r: 22, id: 'def', t0: t0 + .1 }); T({ s: STR.def_origin, x: CX, y: 412, size: sz, w: 700, id: 'def', t0: t0 + .2, col: CREAM }); }
  const a1 = eo(seg(t, t0 + .15, t0 + .65)), cardX = (k, dir) => 180 + dir * (1 - a1) * 900;
  panel(cardX(0, -1), 450, 720, 190, P.panel, { r: 26, id: 'cardA', stroke: P.line, moving: a1 < 1, ctr: a1 >= 1 ? 540 : 0 }); panel(cardX(0, 1), 750, 720, 190, P.panel, { r: 26, id: 'cardB', stroke: P.line, moving: a1 < 1, ctr: a1 >= 1 ? 540 : 0 });
  if (a1 >= 1) {
    const w1 = wd(STR.org_a, 36, 600, 'mono'), r1 = row([{ w: 152 }, { w: w1 }], 0, { gap: 36, id: 'rowA' }); browserPic(r1[0].x + 76, 545, .8, P, 'brA'); T({ s: STR.org_a, x: r1[1].x, y: 558, size: 36, f: 'mono', w: 600, al: 'l', col: CREAM, id: 'orgA' });
    const w2 = wd(STR.org_b, 36, 600, 'mono'), r2 = row([{ w: 128 }, { w: w2 }], 0, { gap: 36, id: 'rowB' }); serverPic(r2[0].x + 64, 845, .85, P, 'svB'); T({ s: STR.org_b, x: r2[1].x, y: 858, size: 36, f: 'mono', w: 600, al: 'l', col: CREAM, id: 'orgB' });
  }
  const tN = K.b2b - .75, pn = t < K.b2b ? seg(t, tN, tN + .3) : 1 - seg(t, K.b2b, K.b2b + .2); if (pn > 0) neq(CX, 695, 60, pn, CREAM, 10);
  if (t >= K.b2b) {
    const ap = seg(t, K.b2b + .15, K.b2_x - .1), xp = seg(t, K.b2_x, K.b2_x + .3), c = t >= K.b2c;
    if (!c) { arrow(CX, 654, CX, 686, 9, CREAM, eo(ap)); if (xp > 0) { badge(CX, 700, 30); cross(CX, 700, 30, xp, INK, 9); } }
    else { const ok = eo(seg(t, K.b2c + .1, K.b2c + .5)); arrow(CX, 654, CX, 738, 9, CREAM, 1); badge(CX, 696, 30); check(CX, 696, 34, ok, INK, 9); }
    BOX('mid', CX - 30, 654, CX + 30, 738, 'pic:mid');
  }
  if (t >= K.b2b && t < K.b2c) { const lines2 = wrapCheck(['Thông thường: JS origin', 'khác không được đọc'], STR.cap_default); panel(180, 962, 720, 112, P.panel, { r: 22, id: 'capdef', t0: K.b2b + .3 }); lines(lines2, 1004, 52, 38, 700, K.b2b + .4, 'capdef'); }
  if (t >= K.b2c) {
    panel(180, 962, 720, 126, P.panel, { r: 22, id: 'hdr', t0: K.b2c, stroke: P.line });
    T({ s: STR.hdr1, x: CX, y: 1012, size: 30, f: 'mono', w: 500, id: 'hdr1', t0: K.b2c + .1 }); T({ s: STR.hdr2, x: CX, y: 1062, size: 30, f: 'mono', w: 700, id: 'hdr2', t0: K.b2c + .2, col: P.light });
    const sz = fitSize([STR.cap_cors], 38, 30, 660, 800); panel(180, 1104, 720, 70, P.panel, { r: 22, id: 'capcors', t0: K.b2c + .4 }); T({ s: STR.cap_cors, x: CX, y: 1149, size: sz, w: 800, id: 'capcors', t0: K.b2c + .5 });
    pill(1212, STR.src_mdn, 30, 600, K.b2c + .9, 'srcmdn');
  }
}
// ── B3 ──
function codeBlock(L, y0, pitch, t0, hl, id, P) {
  const size = 34, bo = blockOrigin(L, size, 500), Lw = bo.w, pw = Lw + 80, x = bo.x0, h = L.length * pitch + 32;
  panel(CX - pw / 2, y0, pw, h, P.panel, { r: 22, id, t0, stroke: P.line });
  L.forEach((l, i) => { const by = y0 + 16 + 38 + i * pitch, on = hl[i] !== undefined && S.now >= hl[i]; if (on) rr(CX - pw / 2 + 10, by - 34, pw - 20, pitch - 2, 12, rgba(P.base, .38)); });
  L.forEach((l, i) => T({ s: l, x, y: y0 + 16 + 38 + i * pitch, size, f: 'mono', w: 500, al: 'o', col: CREAM, t0: t0 + .15 + i * .18, d: .3, id: id + i, grp: 'code' }));
  return { y1: y0 + h };
}
const OUTROW = (cy, t0, P) => {
  const bw = wd(ON.out_body, 44, 700, 'mono'), tw = wd(STR.out_note, 36, 700), r = row([{ w: bw }, { w: 40 }, { w: tw }], 0, { gap: 20, id: 'outrow' }), mk = eo(seg(S.now, t0 + .2, t0 + .6));
  panel(180, cy - 33, 720, 66, P.panel, { r: 22, id: 'outp', t0, stroke: P.line }); T({ s: ON.out_body, x: r[0].x, y: cy + 15, size: 44, f: 'mono', w: 700, al: 'l', id: 'outb', t0: t0 + .1, col: CREAM }); check(r[1].x + 20, cy, 36, mk, P.accent, 9);
  T({ s: STR.out_note, x: r[2].x, y: cy + 12, size: 36, w: 700, al: 'l', id: 'outn', t0: t0 + .15, col: CREAM });
};
function sc3() {
  const t = S.now, P = PAL.B; bg(3, t); hud(3, t); const a = t < K.b3b, b = t >= K.b3b && t < K.b3c, c = t >= K.b3c;
  if (a) {
    pill(374, STR.lbl_demo, 30, 700, SS[3] + .1, 'demo'); sunDisc(CX, 500, 84, P.light, t); serverPic(CX, 500, .7, P, 'srv3'); BOX('disc3', CX - 84, 416, CX + 84, 584, 'pic:srv3');
    pill(622, STR.cap_a, 32, 600, SS[3] + .25, 'capa'); codeBlock(ON.code_a, 658, 50, SS[3] + .35, { 3: K.b3_hl_a }, 'ca', P);
  }
  if (b) {
    const t0 = K.b3b; sunDisc(CX, 455, 70, P.light, t); pyPic(CX, 455, .5, P, 'py3b'); BOX('disc3b', CX - 70, 385, CX + 70, 525, 'pic:py3b');
    pill(562, STR.cap_b, 32, 600, t0 + .1, 'capb'); codeBlock(ON.code_b, 598, 48, t0 + .2, { 4: K.b3_hl_b, 5: K.b3_read, 6: K.b3_read + .45 }, 'cb', P);
    if (t >= K.b3_out) { OUTROW(1014, K.b3_out, P); pill(1084, STR.lbl_fake, 30, 600, K.b3_out, 'fake3', 24, { stroke: P.accent }); }
  }
  if (c) {
    const t0 = K.b3c; sunDisc(CX, 560, 190, P.light, t); pyPic(381, 560, 1.4, P, 'py3c'); browserPic(674, 560, 1.15, P, 'br3c', .4);
    const xp = eo(seg(t, K.b3_x, K.b3_x + .3)); if (xp > 0) { cross(674, 560, 120, xp, INK, 15); } BOX('x3c', 674 - 110, 560 - 80, 674 + 110, 560 + 80, 'pic:br3c');
    const sz = fitSize([STR.cap_py], 40, 30, 640, 800); panel(180, 782, 720, 70, P.panel, { r: 22, id: 'cappy', t0: t0 + .1 }); T({ s: STR.cap_py, x: CX, y: 828, size: sz, w: 800, id: 'cappy', t0: t0 + .2 }); OUTROW(900, t0 + .3, P); pill(986, STR.lbl_fake, 30, 600, undefined, 'fake3c', 24, { stroke: P.accent });
  }
}
// ── B4 / B5 (cùng bố cục để so sánh) ──
function frameBlock(P, t0, o) {
  panel(180, 492, 720, 208, P.panel, { r: 24, id: 'brw', t0, stroke: P.line }); T({ s: STR.blk_browser, x: CX, y: 532, size: 30, w: 600, id: 'blkb', t0: t0 + .1 });
  rr(390, 552, 300, 64, 16, P.base); T({ s: STR.blk_js, x: CX, y: 598, size: 40, w: 900, id: 'js', t0: t0 + .15 });
  if (o.chip) { const m = wd(STR.chip_sim, 30, 600); rr(880 - m - 36, 636, m + 36, 40, 20, null, AMBER, 3); T({ s: STR.chip_sim, x: 880 - 18 - m / 2, y: 665, size: 30, w: 600, col: CREAM, ctr: 0, id: 'chip_sim', t0: o.chip }); }
  panel(180, 838, 720, 172, P.panel, { r: 24, id: 'srv', t0: t0 + .1, stroke: P.line }); T({ s: STR.blk_server, x: CX, y: 876, size: 30, w: 600, id: 'blks', t0: t0 + .2 }); serverPic(CX, 954, .72, P, 'srv4');
}
function sc4() {
  const t = S.now, P = PAL.A, t0 = SS[4], hold = t >= K.b4b; bg(4, t); hud(4, t);
  const sz = fitSize(['Yêu cầu đơn giản (vd. GET thường):'], 38, 30, 650, 700), l2 = wrapCheck(['Yêu cầu đơn giản (vd. GET thường):', 'vẫn tới máy chủ'], STR.cap_simple);
  panel(180, 372, 720, 106, P.panel, { r: 22, id: 'capsim', t0: t0 + .1 }); lines(l2, 414, 52, sz, 700, t0 + .2, 'capsim');
  frameBlock(P, t0 + .3, { chip: hold ? K.b4b + .6 : undefined });
  arrow(450, 714, 450, 826, 8, CREAM, eo(seg(t, K.b4_req - .2, K.b4_req + .2))); arrow(630, 826, 630, 706, 8, CREAM, eo(seg(t, K.b4_up - .15, K.b4_up + .25)));
  BOX('lnA', 432, 712, 468, 826, 'lanes'); BOX('lnB', 612, 712, 648, 826, 'lanes');
  pulse(450, 714, 450, 826, K.b4_req, .85, CREAM); const up = seg(t, K.b4_up, K.b4_drop); if (up > 0 && up < 1) pulse(630, 826, 630, 690, K.b4_up, K.b4_drop - K.b4_up, AMBER); else if (up >= 1) disc(630, 690, 12, AMBER);
  const tk = eo(seg(t, K.b4_tick, K.b4_tick + .3)); if (tk > 0) { badge(396, 770, 24); check(396, 771, 26, tk, INK, 7); BOX('tick4', 372, 746, 420, 794, 'pic:tick4'); }
  if (hold) { const op = 1 - clamp(eback(seg(t, K.b4_drop, K.b4_drop + .22))); barrier(630, 660, .9, hold ? 1 - eo(seg(t, K.b4_drop, K.b4_drop + .2)) : 1, 'bar4'); }
  const sw = t >= K.b4_up - .06;   // nhãn đổi khi phản hồi quay lên: cap_send giữ ≈ 1,8 s, cap_block ≈ 3,4 s
  if (!sw) { panel(180, 1030, 720, 72, P.panel, { r: 22, id: 'capsend', t0: K.b4_req + .2 }); T({ s: STR.cap_send, x: CX, y: 1076, size: 40, w: 800, id: 'capsend', t0: K.b4_req + .3 }); }
  else { panel(180, 1030, 720, 72, P.panel, { r: 22, id: 'capblock', t0: K.b4_up - .06 }); const s2 = fitSize([STR.cap_block], 38, 30, 660, 800); T({ s: STR.cap_block, x: CX, y: 1076, size: s2, w: 800, id: 'capblock', t0: K.b4_up + .04 }); }
}
function sc5() {
  const t = S.now, P = PAL.A, t0 = SS[5]; bg(5, t); hud(5, t);
  panel(180, 372, 720, 72, P.panel, { r: 22, id: 'cappre', t0: K.b5_cap }); const sz = fitSize([STR.cap_pre], 40, 30, 660, 800); T({ s: STR.cap_pre, x: CX, y: 418, size: sz, w: 800, id: 'cappre', t0: K.b5_cap + .1 });
  frameBlock(P, t0 + .1, { chip: t0 + .5 });
  const a1 = eo(seg(t, K.b5_a1, K.b5_a1 + .5)), lit = t >= K.b5c, a2 = lit ? 1 : .22;
  arrow(300, 714, 300, 826, 8, CREAM, a1); BOX('lnA', 282, 712, 318, 826, 'lanes'); S.g.save(); S.g.globalAlpha = a2; arrow(780, 714, 780, 826, 8, CREAM, 1); S.g.restore(); BOX('lnB', 762, 712, 798, 826, 'lanes');
  if (a1 > .9) pill2(768, STR.arr1, 32, 700, 340, K.b5_a1 + .4, 'arr1', P);
  pulse(300, 714, 300, 826, K.b5_a1 + 1.5, 1.1, CREAM); pulse(780, 714, 780, 826, K.b5c + .35, .95, AMBER);
  const tk = eo(seg(t, K.b5_tick, K.b5_tick + .3)); if (tk > 0) { badge(236, 770, 24); check(236, 771, 26, tk, INK, 7); BOX('tick5', 212, 746, 260, 794, 'pic:tick5'); }
  if (t >= K.b5_tick + .05) { const l2 = wrapCheck(['Yêu cầu thật: chỉ gửi', 'nếu preflight qua'], STR.arr2); panel(180, 1030, 720, 112, P.panel, { r: 22, id: 'arr2', t0: K.b5_tick + .05 }); lines(l2, 1068, 52, 38, 800, K.b5_tick + .15, 'arr2'); }
}
function pill2(cy, s, size, w, xl, t0, id, P) { const m = wd(s, size, w); panel(xl, cy - 24, m + 48, 48, INK, { r: 24, id, t0, ctr: 0 }); T({ s, x: xl + 24, y: cy + 11, size, w, al: 'l', id: id + 't', t0: t0 + .08, col: CREAM, ctr: 0 }); }
// ── B6 ──
function rowCard(y, P, t0, kind, t) {
  panel(180, y, 720, 184, P.panel, { r: 24, id: 'row' + kind, t0, stroke: P.line }); const cy = y + 92; S.g.save(); S.g.translate(kind === 1 ? 1.5 : 6.5, 0);   // bù để bbox mực cả hàng (khoá…✓) = 540
  if (kind === 1) {
    const lw = Math.max(wd(STR.path, 38, 600, 'mono'), wd(STR.no_token, 34, 700)), nw = wd(ON.status_401, 96, 900), it = row([{ w: lw }, { w: 86 }, { w: nw }, { w: 54 }], 0, { gap: 30, id: 'row1' });
    T({ s: STR.path, x: it[0].x + lw / 2, y: cy - 8, size: 38, f: 'mono', w: 600, id: 'path1', t0: t0 + .1, ctr: 0 }); T({ s: STR.no_token, x: it[0].x + lw / 2, y: cy + 40, size: 34, w: 700, id: 'nt', t0: t0 + .15, ctr: 0 });
    arrow(it[1].x, cy, it[1].x + 86, cy, 8, CREAM, eo(seg(t, K.b6_run, K.b6_stop)));
    const sp = seg(t, K.b6_slam, K.b6_slam + .24); if (sp > 0) { T({ s: ON.status_401, x: it[2].x + nw / 2, y: cy + 36, size: 96, w: 900, id: 'n401', col: CREAM, scale: lerp(1.5, 1, eo(sp)), ctr: 0 }); cross(it[3].x + 27, cy, 40, eo(seg(t, K.b6_slam + .05, K.b6_slam + .35)), P.accent, 11); BOX('x401', it[3].x, cy - 24, it[3].x + 54, cy + 24, 'pic:x401'); }
  } else {
    const kw = Math.max(wd(STR.token_fake, 30, 600), 90), lw = Math.max(wd(STR.path, 38, 600, 'mono'), wd(STR.has_token, 34, 700)), dw = wd(STR.data_fake, 36, 800), it = row([{ w: kw }, { w: lw }, { w: 56 }, { w: dw }, { w: 38 }], 0, { gap: 16, id: 'row2' });
    keyPic(it[0].x + kw / 2 - 30, cy - 18, .9, P.accent, P.panel, 'key6'); T({ s: STR.token_fake, x: it[0].x + kw / 2, y: cy + 52, size: 30, w: 600, id: 'tk', t0: t0 + .25, ctr: 0 });
    T({ s: STR.path, x: it[1].x + lw / 2, y: cy - 8, size: 38, f: 'mono', w: 600, id: 'path2', t0: t0 + .1, ctr: 0 }); T({ s: STR.has_token, x: it[1].x + lw / 2, y: cy + 40, size: 34, w: 700, id: 'ht', t0: t0 + .15, ctr: 0 });
    arrow(it[2].x, cy, it[2].x + 56, cy, 8, CREAM, eo(seg(t, t0 + .35, K.b6_ok - .05)), 16);
    T({ s: STR.data_fake, x: it[3].x + dw / 2, y: cy + 13, size: 36, w: 800, id: 'df', t0: K.b6_ok - .1, ctr: 0 }); check(it[4].x + 19, cy, 34, eo(seg(t, K.b6_ok, K.b6_ok + .35)), P.accent, 9);
  }
  S.g.restore();
}
function sc6() {
  const t = S.now, P = PAL.C, t0 = SS[6]; bg(6, t); hud(6, t);
  rowCard(372, P, t0 + .1, 1, t); if (t >= K.b6_chip && t < K.b6c) pill(592, STR.chip_origin, 30, 500, K.b6_chip, 'chiporg');
  if (t >= K.b6b) { const y2 = lerp(634, 568, eo(seg(t, K.b6c, K.b6c + .4))); rowCard(Math.round(y2), P, K.b6b, 2, t); }
  if (t >= K.b6c) {
    const l2 = wrapCheck(['Kiểm quyền ở từng endpoint', '(OWASP)'], STR.cap_authz); panel(180, 768, 720, 112, P.panel, { r: 22, id: 'authz', t0: K.b6_authz }); lines(l2, 806, 52, 38, 700, K.b6_authz + .1, 'authz'); pill(916, STR.src_owasp, 30, 600, K.b6_src, 'srcowasp');
  }
}
// ── B7 ──
function sc7() {
  const t = S.now, P = PAL.A, t0 = SS[7]; bg(7, t); hud(7, t);
  panel(180, 372, 720, 276, P.panel, { r: 24, id: 'bad', t0: t0 + .1, stroke: P.line });
  const l2 = wrapCheck(['Quá rộng: phản chiếu', 'mọi origin + đăng nhập'], STR.row_bad), tw = Math.max(...l2.map(s => wd(s, 38, 800))), it = row([{ w: 46 }, { w: tw }], 0, { gap: 22, id: 'badrow' });
  l2.forEach((s, i) => T({ s, x: it[1].x, y: 420 + i * 52, size: 38, w: 800, al: 'l', id: 'bad' + i, t0: K.b7_bad + i * .1, ctr: 0 })); cross(it[0].x + 23, 440, 40, eo(seg(t, K.b7_x, K.b7_x + .3)), P.accent, 11); BOX('badx', it[0].x, 417, it[0].x + 46, 463, 'pic:badx');
  gate(CX, 574, 420, .85, 'gateBad'); idPic(240, 574, .62, P, 'idBad');
  for (let i = 0; i < 6; i++) { const x = 350 + (t - K.b7_pass) * 170 - i * 74, a = clamp((x - 350) / 20) * clamp((715 - x) / 20); if (t >= K.b7_pass && a > 0) { S.g.save(); S.g.globalAlpha = a; disc(x, 574, 15, i % 2 ? P.light : CREAM); S.g.restore(); } }
  panel(180, 664, 720, 72, P.panel, { r: 22, id: 'csrf', t0: K.b7_plate }); T({ s: STR.plate_csrf, x: CX, y: 713, size: 44, w: 900, id: 'csrf', t0: K.b7_plate + .1 }); pill(776, STR.src_mdn_ps, 30, 600, K.b7_plate + .5, 'srcps');
  if (t >= K.b7b) {
    panel(180, 818, 720, 152, P.panel, { r: 24, id: 'good', t0: K.b7b, stroke: P.line }); const gw = wd(STR.row_good, 38, 800), g2 = row([{ w: 46 }, { w: gw }], 0, { gap: 22, id: 'goodrow' });
    T({ s: STR.row_good, x: g2[1].x, y: 866, size: 38, w: 800, al: 'l', id: 'good', t0: K.b7b + .1, ctr: 0 }); check(g2[0].x + 23, 852, 40, eo(seg(t, K.b7_ok, K.b7_ok + .35)), P.accent, 11);
    gate(CX, 934, lerp(320, 90, eo(seg(t, K.b7b + .25, K.b7b + .7))), .6, 'gateGood'); const dx = lerp(380, 700, seg(t, K.b7b + .8, K.b7_ok + .5)); if (t > K.b7b + .8) { S.g.save(); S.g.globalAlpha = clamp((dx - 380) / 15) * clamp((700 - dx) / 15); disc(dx, 934, 12, CREAM); S.g.restore(); }
  }
}
// ── B8 + outro ──
function sc8() {
  const t = S.now, P = PAL.N, t0 = SS[8]; bg(8, t); hud(8, t); const out = t >= K.out0;
  const block = (y, h, t0r, pic, ls, id) => { panel(180, y, 720, h, P.panel, { r: 24, id, t0: t0r, stroke: rgba(CREAM, .35) }); const tw = Math.max(...ls.map(s => wd(s, 40, 800))), it = row([{ w: 124 }, { w: tw }], 0, { gap: 34, id: id + 'g' }), cy = y + h / 2;
    disc(it[0].x + 62, cy, 62, P.light); pic(it[0].x + 62, cy); ls.forEach((s, i) => T({ s, x: it[1].x, y: cy + 8 + (i - (ls.length - 1) / 2) * 58, size: 40, w: 800, al: 'l', id: id + i, t0: t0r + .2 + i * .1, ctr: 0 })); };
  block(372, 220, K.b8_r1, (x, y) => { browserPic(x, y, .5, P, 'br8'); }, wrapCheck(['CORS: JS origin khác', 'có được đọc không'], STR.take_cors), 'tk1');
  if (t >= K.b8_r2) block(606, 220, K.b8_r2, (x, y) => { keyPic(x, y, .8, AMBER, P.light, 'key8'); }, wrapCheck(['Bảo vệ API: token', '+ kiểm quyền'], STR.take_api), 'tk2');
  if (t >= K.b8b) { const sp = seg(t, K.b8b, K.b8b + .4), y = 864 + (1 - eo(sp)) * 220, ol = wrapCheck(['Theo mình: CORS là cài đặt', 'cho trình duyệt, không phải', 'khoá cửa API'], STR.opinion), keep = S.rec; if (sp < 1) S.rec = null;
    panel(180, y, 720, 230, P.panel, { r: 26, id: 'opin', stroke: AMBER, lw: 4, dash: [16, 12], t0: undefined }); ol.forEach((s, i) => T({ s, x: CX, y: y + 78 + i * 56, size: 40, w: 700, id: 'op' + i, col: CREAM })); S.rec = keep; }
  if (out) { pill(1276, STR.tts_label, 30, 600, K.out0 + .1, 'tts', 24, { stroke: rgba(CREAM, .5) }); }
}
const SC = [null, sc1, sc2, sc3, sc4, sc5, sc6, sc7, sc8];
// ───────── phụ đề (dải đặc tông tối nhất của chương, căn tâm 540) ─────────
function subs(t) {
  const c = TL.cues.find(c => t >= c.t0 && t < c.t1); if (!c) return; const P = PAL[CHK[sceneAt(t)]], Ls = c.text.replace(/ /g, ' ').split('\n'), size = 40, pitch = 52, w = Math.max(...Ls.map(l => wd(l, size, 700))) + 56, h = Ls.length * pitch + 22, top = 1440 - h;
  const p = c.t0 < .05 ? 1 : seg(t, c.t0, c.t0 + .12); S.g.save(); S.g.globalAlpha = p; panel(CX - w / 2, top, w, h, P.band, { r: 20, id: 'subband' }); S.g.restore();
  Ls.forEach((l, i) => { S.g.save(); S.g.globalAlpha = p; T({ s: l, x: CX, y: top + 12 + 31 + i * pitch, size, w: 700, col: CREAM, id: 'sub' + i, grp: 'sub' }); S.g.restore(); });
}
// ───────── dựng khung ─────────
const off = [0, 1].map(() => { const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'); x.lineCap = 'round'; x.lineJoin = 'round'; return x; });
const main = S.g;
function draw(ctx, i, t) { S.g = ctx; S.now = t; SC[i](); }
function render(t) {
  const tr = inTr(t);
  if (tr) {
    const ib = sceneAt(tr[1] + .001), ia = ib - 1; draw(off[0], ia, tr[0] - .001); draw(off[1], ib, tr[1] - .0005); S.g = main; S.now = t;
    const p = (t - tr[0]) / (tr[1] - tr[0]), nb = H / CELL; main.fillStyle = '#000'; main.fillRect(0, 0, W, H);
    for (let r = 0; r < nb; r++) { const e = eio(clamp((p - r * .03) / .7)), d = r % 2 ? 1 : -1, y = r * CELL; main.save(); main.beginPath(); main.rect(0, y, W, CELL); main.clip();
      main.drawImage(off[0].canvas, d * e * W, 0); main.drawImage(off[1].canvas, d * (e - 1) * W, 0); main.restore(); }
  } else { draw(main, sceneAt(t), t); }
  S.g = main; S.now = t; subs(t);
}
window.DUR = DUR; window.render = render; window.TEXTS = t => { S.rec = []; render(t); const r = S.rec; S.rec = null; return r; }; window.MOVING = t => !!inTr(t);
render(0); window.READY = true;
