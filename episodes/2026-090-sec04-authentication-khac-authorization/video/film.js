// film.js — SEC-04 "Authentication khác Authorization thế nào?" · Lemo-Opuscar · briefing-board · 1080×1920 · 24 fps
// Một bức tường 2160×3840 (2 cột × 4 hàng + dải kết luận giữa tường). Mọi mốc lấy từ timeline.json (Whisper), chữ từ text.vi.json,
// code/kết quả từ onscreen.json (tính bằng research/code/onscreen_authz.py). render(t) thuần theo t.
import * as E from './engine.js';
const { setScene, renderScene, loadFonts, sceneTexts, sceneEvents, camAt, subCheck, tagGeom, mctx, drawerFor, moving, theme } = E;
const J = async f => (await fetch(f)).json();
const [TL, ON, TX] = await Promise.all([J('timeline.json'), J('onscreen.json'), J('text.vi.json')]);
const K = TL.K, DUR = TL.dur, q = new URLSearchParams(location.search);
await loadFonts();

// ------------------------------------------------------------ helpers
const R = a => Math.round(a * 1000) / 1000;
const CELL = { L0: [540, 500], R0: [1620, 500], L1: [540, 1330], R1: [1620, 1330], L2: [540, 2540], R2: [1620, 2540], L3: [540, 3400], R3: [1620, 3400], W: [540, 790] };
// màn hình khi máy quay ở ô (cx, cy+170), z=1 → toạ độ ô (sx, sy) ↔ toạ độ tường
const P = (cell, sx, sy) => [CELL[cell][0] + sx - 540, CELL[cell][1] + sy - 790];
const els = [], EV = [];
const drop = t => ({ t, kind: 'drop', d: .6, lift: 300, land: .55, spin: 1.5 });
const landEv = (t, v = 1) => EV.push({ t: R(t + .33), type: 'land', v });
const inkEv = (t, d, v = 1) => EV.push({ t: R(t), type: 'ink', d: R(d), v });
const clackEv = (t, p = 0) => EV.push({ t: R(t), type: 'clack', p });
function measure(text, font) { mctx.font = font; mctx.letterSpacing = '0px'; const m = mctx.measureText(text); return m.width; }
const fitMarker = (text, maxW, size) => { while (measure(text, `700 ${size}px Mali`) > maxW && size > 20) size -= 1; return size; };
const monoW = (text, size = 34) => { mctx.font = `500 ${size}px JBM`; mctx.letterSpacing = '.5px'; const w = mctx.measureText(text).width; mctx.letterSpacing = '0px'; return w; };

// ------------------------------------------------------------ vật in (thẻ) và nét bút
function card(cell, id, cx, cy, w, h, o = {}) {
  const [X, Y] = P(cell, cx, cy);
  const e = { type: 'card', id, xy: [X, Y], w, h, rot: o.rot || 0, lines: o.lines || [], paper: o.paper, draw: o.draw, ctr: o.ctr, cl: o.cl, magnetR: o.mr || 14,
    magnets: o.magnets === false ? [] : [[-w / 2 + 16, -h / 2 + 8, 'graphite'], [w / 2 - 16, -h / 2 + 8, 'graphite']], arrive: o.t == null ? undefined : drop(o.t) };
  if (o.t != null) { landEv(o.t, o.v || 1); clackEv(o.t + .38, 0); }
  els.push(e); return e;
}
// thẻ code: dòng mono 34 px, pitch 48
function codeCard(cell, id, cx, cy, rows, o = {}) {   // rows: [{text, size?, color?}] hoặc chuỗi
  const size = 34, pitch = o.pitch || 48, padX = o.padX || 32, padY = o.padY || 34, n = rows.length;
  const widest = Math.max(...rows.map(r => monoW(typeof r === 'string' ? r : r.text, r.size || size)));
  const w = o.w || Math.ceil(widest + padX * 2), h = padY * 2 + n * pitch;
  const lines = rows.map((r, i) => { const t = typeof r === 'string' ? r : r.text, sz = r.size || size;
    return { text: t, font: 'mono', weight: r.weight || 500, size: sz, x: padX, y: -h / 2 + padY + pitch * (i + .5) + sz * .35, color: r.color || 'graphite', track: .5 }; });
  const e = card(cell, id, cx, cy, w, h, { ...o, lines }); e._code = { padX, padY, pitch, size, n }; return e;
}
const rowBase = (c, i) => c.xy[1] - c.h / 2 + c._code.padY + c._code.pitch * (i + .5) + c._code.size * .35;   // đường cơ sở dòng i (toạ độ tường)
const rowX = c => c.xy[0] - c.w / 2 + c._code.padX;
function ink(o) { const e = { type: 'ink', ...o }; els.push(e); return e; }
function line(cell, id, pts, col, t, d, o = {}) { const e = ink({ kind: 'line', id, points: pts.map(p => P(cell, p[0], p[1])), color: col, t, d, lw: o.lw || 8, arrow: o.arrow, dash: o.dash, onCard: o.onCard, ea: o.ea, eb: o.eb, erase: o.erase, alpha: o.alpha }); if (t != null) inkEv(t, d, o.v || 1); return e; }
function lineW(id, ptsBoard, col, t, d, o = {}) { const e = ink({ kind: 'line', id, points: ptsBoard, color: col, t, d, lw: o.lw || 8, arrow: o.arrow, dash: o.dash, onCard: o.onCard, erase: o.erase, alpha: o.alpha }); if (t != null) inkEv(t, d, o.v || 1); return e; }
function write(cell, id, text, cx, base, size, col, t, d, o = {}) {
  const e = ink({ kind: 'write', id, text, size, color: col, align: o.align || 'center', xy: P(cell, cx, base), t, d, ctr: o.ctr ?? (o.align == null || o.align === 'center'), cl: o.cl, host: o.host, onCard: o.onCard, erase: o.erase, jit: o.jit, track: o.track });
  if (t != null) inkEv(t, d, .8); return e;
}
function tag(cell, id, text, cx, cy, size, t, o = {}) {
  const e = { type: 'tag', id, text, size, color: o.color, magnetColor: o.mc || 'graphite', ctr: o.ctr, cl: o.cl, xy: [0, 0], arrive: t == null ? undefined : { t, kind: 'swing', d: .7, amp: 10 } };
  const g = tagGeom(e); e.xy = P(cell, cx - g.w / 2 + g.h / 2, cy); if (t != null) clackEv(t + .08, o.p || 0);
  e._g = g; els.push(e); return e;
}
function pen(c, i0, i1, t, d, o = {}) {   // khung bút dạ quanh các dòng code i0..i1 của thẻ c (vẽ trên giấy)
  let wmax = 0; for (let i = i0; i <= i1; i++) wmax = Math.max(wmax, monoW(c.lines[i].text));
  const x0 = rowX(c) - 18, x1 = rowX(c) + wmax + 20, y0 = rowBase(c, i0) - 34, y1 = rowBase(c, i1) + 16;
  return lineW('pen:' + c.id + i0, [[x0, y0], [x1, y0 - 1], [x1 + 1, y1], [x0 - 1, y1], [x0, y0 + 2]], 'graphite', t, d, { lw: 5, onCard: true, ea: 2, eb: 2 });
}

// ------------------------------------------------------------ hai hình vẽ bút dạ (thay ảnh: không có ảnh đủ license / không dùng ảnh AI)
const wob = (x, y, s) => { const h = n => { n = Math.sin(n * 127.1 + 311.7) * 43758.5453; return n - Math.floor(n); }; return [x + (h(x * 1.3 + y * .7 + s) - .5) * 2.2, y + (h(x * .9 - y * 1.1 + s) - .5) * 2.2]; };
function stroke(x, pts, lw = 7, col = theme.graphite, close = false) {
  x.save(); x.strokeStyle = col; x.lineWidth = lw; x.lineCap = 'round'; x.lineJoin = 'round'; x.globalAlpha = .88; x.beginPath();
  pts.forEach((p, i) => { const [a, b] = wob(p[0], p[1], i); i ? x.lineTo(a, b) : x.moveTo(a, b); }); if (close) x.closePath(); x.stroke(); x.restore();
}
const rr = (x, x0, y0, x1, y1, lw = 7) => stroke(x, [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], lw, theme.graphite, true);
drawerFor('badge', (x, e) => {   // thẻ nhân viên có ảnh và tên (đối chiếu danh tính): dây đeo, khung ảnh có bóng người, hai vạch tên, một vạch số
  stroke(x, [[-34, -128], [-34, -104], [34, -104], [34, -128]], 7);            // móc dây đeo
  stroke(x, [[-16, -128], [-16, -142], [16, -142], [16, -128]], 6);
  rr(x, -92, -104, 92, 118, 8);                                                   // thân thẻ
  rr(x, -62, -80, 62, 20, 6);                                                     // khung ảnh
  x.save(); x.strokeStyle = theme.graphite; x.lineWidth = 7; x.lineCap = 'round'; x.globalAlpha = .88;
  x.beginPath(); x.arc(0, -52, 15, 0, Math.PI * 2); x.stroke();                   // đầu
  x.beginPath(); x.moveTo(-34, 16); x.quadraticCurveTo(-30, -24, 0, -24); x.quadraticCurveTo(30, -24, 34, 16); x.stroke(); x.restore();   // vai
  stroke(x, [[-62, 50], [46, 50]], 9); stroke(x, [[-62, 78], [8, 78]], 9);       // tên (vạch, không có chữ)
  stroke(x, [[-62, 100], [-18, 100]], 6);
});
drawerFor('cabinet', (x, e) => {   // tủ hồ sơ nhiều ngăn: mỗi ngăn có tay nắm và khung nhãn trống
  rr(x, -80, -124, 80, 124, 8);
  for (let i = 0; i < 3; i++) {
    const y0 = -124 + i * 83, y1 = y0 + 83; if (i) stroke(x, [[-80, y0], [80, y0]], 7);
    rr(x, -36, y0 + 14, 36, y0 + 34, 5);                                           // khung nhãn trống
    stroke(x, [[-24, y0 + 56], [24, y0 + 56]], 10);                                // tay nắm
  }
  stroke(x, [[-80, 124], [-80, 138]], 7); stroke(x, [[80, 124], [80, 138]], 7);    // chân tủ
});

// ============================================================ B1 · L0 · hook (đủ thông tin ở khung 0)
{
  const c = 'L0', g1 = fitMarker(TX.hook_title_1, 680, 84), g2 = fitMarker(TX.hook_title_2, 680, 84);
  write(c, 'hook_t1', TX.hook_title_1, 540, 505, Math.min(g1, g2), 'graphite', null, 0, { jit: .35 });
  // ≠ bằng nét mực (không glyph): hai thanh ngang + một nét chéo, sẵn có từ khung 0; nét chéo/thanh được đi lại đậm hơn khi VO nói "khác"
  const neq = (id, col, lw, t, d) => [lineW(id + 'a', [P(c, 494, 563), P(c, 586, 563)], col, t, d, { lw }), lineW(id + 'b', [P(c, 494, 593), P(c, 586, 593)], col, t, d, { lw }), lineW(id + 'c', [P(c, 572, 543), P(c, 508, 613)], col, t, d, { lw })];
  neq('neq0', 'graphite', 9, null, 0); neq('neq1', 'graphite', 15, K.b1_khac + .15, .5);
  write(c, 'hook_t2', TX.hook_title_2, 540, 712, Math.min(g1, g2), 'graphite', null, 0, { jit: .35 });
  tag(c, 'hook_tag', TX.hook_tag, 540, 775, 32, null, { ctr: true });
  const slip = codeCard(c, 'hook_slip', 540, 962, ON.hook_slip, { padY: 30, pitch: 60, w: 700, ctr: true });
  // ✓ chỉ sát dòng login (đăng nhập thành công) — không đặt gần get_doc_sai (fact-check M2)
  const x1 = rowX(slip) + monoW(ON.hook_slip[0]) + 24, y1 = rowBase(slip, 0);
  lineW('tick_login', [[x1, y1 - 8], [x1 + 14, y1 + 8], [x1 + 42, y1 - 24]], 'graphite', .3, .4, { lw: 9, onCard: true });
  // vòng đỏ quanh "ghi chu Binh" (lúc VO "ghi chú của Bình")
  const tx = rowX(slip) + monoW('  -> '), tw = monoW('ghi chu Binh');
  ink({ kind: 'ring', id: 'ring_binh', c: [tx + tw / 2, rowBase(slip, 2) - 11], r: [tw / 2 + 17, 33], color: 'red', lw: 8, t: K.b1_ghi + .15, d: .55, onCard: true }); inkEv(K.b1_ghi + .15, .55);
}

// ============================================================ B2 · R0 · hai câu hỏi
{
  const c = 'R0', t0 = K.beat2;
  const badge = card(c, 'badge', 286.9, 560, 200, 270, { draw: 'badge', t: t0 + .0, rot: -3, cl: 'rowA', magnets: false, paper: '#FFFFFF' });
  const fs = 44, mk = 56;
  const cardA = card(c, 'cardA', 665, 560, 470, 200, { t: K.b2_a - .1, cl: 'rowA', lines: [
    { text: TX.a_title, font: 'sans', weight: 600, size: fs, x: 30, y: -h2(200) + 82 }, { text: TX.a_sub, font: 'marker', size: mk, x: 30, y: -h2(200) + 162, color: 'graphite' }] });
  write(c, 'step1', TX.step_1, 862, 574, 58, 'graphite', K.b2_a + .8, .4, { host: 'cardA', onCard: true, ctr: false });
  line(c, 'under1', [[848, 592], [878, 590]], 'graphite', K.b2_pw, .35, { lw: 7, onCard: true });
  const subB = fitMarker(TX.b_sub, 470 - 60, 56);
  const cardB = card(c, 'cardB', 415, 950, 470, 200, { t: K.b2_az - .3, cl: 'rowB', lines: [
    { text: TX.b_title, font: 'sans', weight: 600, size: fs, x: 30, y: -h2(200) + 82 }, { text: TX.b_sub, font: 'marker', size: subB, x: 30, y: -h2(200) + 162, color: 'graphite' }] });
  card(c, 'cabinet', 794.8, 950, 200, 270, { draw: 'cabinet', t: K.b2_az + .15, rot: 2.5, cl: 'rowB', magnets: false, paper: '#FFFFFF' });
  write(c, 'step2', TX.step_2, 606, 950, 56, 'graphite', K.b2_az + 1.0, .4, { host: 'cardB', onCard: true, ctr: false });
  line(c, 'arrowAB', [[540, 708], [540, 784]], 'graphite', K.b2_thong, .6, { lw: 9, arrow: true });
  write(c, 'arrow_tag', TX.arrow_tag, 722, 765, fitMarker(TX.arrow_tag, 270, 44), 'graphite', K.b2_thong + .35, .6, { ctr: false });
  card(c, 'src', 540, 1140, 380, 58, { t: K.beat2_end - 2.0, magnets: false, ctr: true, lines: [{ text: TX.src_line, font: 'mono', size: 32, weight: 500, x: 0, y: 11, color: 'grey', track: .5 }] }).lines[0].x = (380 - monoW(TX.src_line, 32)) / 2;
}
function h2(h) { return h / 2; }

// ============================================================ B3 · L1 · hàm login
{
  const c = 'L1', t0 = K.beat3;
  const code = codeCard(c, 'code_login', 540, 590, ON.code_login, { t: t0 - 0.55, ctr: true, w: 560 });
  pen(code, 0, 4, K.b3_ham + .3, .75);
  const s1 = codeCard(c, 's_ok', 540, 818, ON.slip_login_ok, { t: K.b3_dung + .05, w: 610, ctr: true });
  const s2 = codeCard(c, 's_bad', 540, 954, ON.slip_login_bad, { t: K.b3_sai + .05, w: 610, ctr: true });
  // đường mực từ dòng return tới từng slip (một nhánh bên trái, một nhánh bên phải để không cắt nhau)
  const yr1 = rowBase(code, 3) - 11, yr2 = rowBase(code, 4) - 11, cl = code.xy[0] - code.w / 2, cr = code.xy[0] + code.w / 2;
  lineW('lnk1', [[cl - 2, yr1], [222, yr1], [222, s1.xy[1]], [s1.xy[0] - s1.w / 2 - 2, s1.xy[1]]], 'graphite', K.b3_dung - .25, .5, { lw: 7, arrow: true });
  lineW('lnk2', [[cr + 2, yr2], [860, yr2], [860, s2.xy[1]], [s2.xy[0] + s2.w / 2 + 2, s2.xy[1]]], 'graphite', K.b3_sai - .25, .5, { lw: 7, arrow: true });
  card(c, 'demo_note', 540, 1085, 700, 104, { t: K.beat3 + .8, magnets: false, ctr: true, lines: [
    { text: TX.demo_note_1, font: 'sans', weight: 600, size: 32, x: (700 - measure(TX.demo_note_1, '600 32px BVP')) / 2, y: -104 / 2 + 40 },
    { text: TX.demo_note_2, font: 'sans', weight: 400, size: 32, x: (700 - measure(TX.demo_note_2, '400 32px BVP')) / 2, y: -104 / 2 + 84 }] });
}

// ============================================================ B4 · R1 · bản đầu thiếu kiểm quyền
{
  const c = 'R1', t0 = K.beat4;
  tag(c, 'demo_tag4', TX.demo_tag, 540, 398, 32, K.beat4 + .25, { ctr: true });
  const code = codeCard(c, 'code_bad', 540, 545, ON.code_bad, { t: t0 - .5, ctr: true, w: 600 });
  pen(code, 1, 1, K.b4_chi - .3, .6);
  const slip = codeCard(c, 'slip_bad', 540, 785, ON.slip_bad, { t: K.b4_an - .15, w: 560, ctr: true });
  els.push({ type: 'stamp', id: 'stamp_bad', text: TX.stamp_bad, cross: true, size: 46, xy: P(c, 540, 960), rot: -6, t: K.b4_nen, color: 'red', seed: 12, ctr: true });
  EV.push({ t: R(K.b4_nen), type: 'stamp', v: 1 });
}

// ============================================================ B5 · L2 · bản sửa, deny by default
{
  const c = 'L2', t0 = K.beat5;
  tag(c, 'demo_tag5', TX.demo_tag, 540, 390, 32, t0 - .3, { ctr: true });
  const rows = [{ text: TX.code_good_head, size: 28, color: 'grey', weight: 500 }, ...ON.code_good];
  const code = codeCard(c, 'code_good', 540, 672, rows, { t: t0 - .45, ctr: true, w: 600, pitch: 46 });
  pen(code, 3, 3, K.b5_kt + .1, .6);          // if user[0] == owner:
  pen(code, 5, 5, K.b5_admin - .3, .6);       // if user[1] == "admin":
  const slip = codeCard(c, 'slip_good', 540, 985, ON.slip_good, { t: K.b5_con + .1, w: 560, ctr: true });
  lineW('lnk_good', [[code.xy[0] + code.w / 2 + 2, rowBase(code, 7) - 11], [884, rowBase(code, 7) - 11], [884, slip.xy[1]], [slip.xy[0] + slip.w / 2 + 2, slip.xy[1]]], 'graphite', K.b5_con - .1, .5, { lw: 7, arrow: true });
  // hàng cuối: nhãn "deny by default" + ✓ + nguồn OWASP (cụm đối xứng quanh 540)
  const dt = { text: TX.deny_tag, size: 36 }, g = tagGeom({ ...dt, xy: [0, 0] }), ow = measure(TX.src_owasp, '500 32px JBM') + 44, gap = 28, tick = 56;
  const tot = g.w + tick + gap + ow, left = 540 - tot / 2;
  tag(c, 'deny', TX.deny_tag, left + g.w / 2, 1120, 36, K.b5_deny - .1, { cl: 'denyrow', p: 3 });
  const tkx = P(c, left + g.w + 10, 1120);
  lineW('tick_deny', [[tkx[0], tkx[1] + 2], [tkx[0] + 14, tkx[1] + 18], [tkx[0] + 42, tkx[1] - 20]], 'graphite', K.b5_deny + .12, .3, { lw: 9 });
  card(c, 'src_owasp', left + g.w + tick + gap + ow / 2, 1120, ow, 54, { t: K.b5_deny + .15, magnets: false, cl: 'denyrow', lines: [{ text: TX.src_owasp, font: 'mono', size: 32, weight: 500, x: 22, y: 11, color: 'grey', track: .5 }] });
}

// ============================================================ B6 · R2 · 401 / 403 (404 chỉ nói, không lên hình)
{
  const c = 'R2', t0 = K.beat6;
  tag(c, 'demo_tag6', TX.demo_tag, 540, 398, 32, t0 + .2, { ctr: true });
  codeCard(c, 'slip_401', 540, 535, ON.slip_401, { t: K.b6_401 - .2, w: 590, ctr: true });
  tag(c, 'tag401', TX.tag_401, 540, 655, 36, K.b6_thieu + .2, { ctr: true, p: 0 });
  codeCard(c, 'slip_403', 540, 825, ON.slip_403, { t: K.b6_403 - .2, w: 590, ctr: true });
  tag(c, 'tag403', TX.tag_403, 540, 945, 36, K.b6_tc - .1, { ctr: true, p: 4 });
}

// ============================================================ B7 · L3 · kiểm quyền ở server (không vẽ Server trả dữ liệu, không ✓ cho request — fact-check M2)
{
  const c = 'L3', t0 = K.beat7;
  const tC = t0 + .45, box = (id, x0, y0, x1, y1, t, d) => line(c, id, [[x0, y0], [x1, y0 - 1], [x1 + 1, y1], [x0 - 1, y1 + 1], [x0, y0 + 3]], 'graphite', t, d, { lw: 8, ea: 2, eb: 2 });
  box('bx_client', 230, 420, 850, 600, tC, .8);
  write(c, 'client_lbl', TX.client_box, 540, 478, fitMarker(TX.client_box, 560, 46), 'graphite', tC + .5, .8);
  tag(c, 'btn_xem', TX.btn_tag, 540, 552, 32, tC + 1.25, { ctr: true });
  const tS = K.b7_server - .1;
  box('bx_server', 330, 700, 750, 800, tS, .6);
  write(c, 'server_lbl', TX.server_box, 540, 765, 52, 'graphite', tS + .45, .5);
  card(c, 'rule_card', 540, 878, 580, 110, { t: K.b7_server + .15, ctr: true, lines: [
    { text: TX.rule_1, font: 'sans', weight: 600, size: 32, x: (580 - measure(TX.rule_1, '600 32px BVP')) / 2, y: -55 + 44 }, { text: TX.rule_2, font: 'sans', weight: 600, size: 32, x: (580 - measure(TX.rule_2, '600 32px BVP')) / 2, y: -55 + 90 }] });
  line(c, 'req_arrow', [[540, 606], [540, 692]], 'graphite', K.b7_moi - .05, .6, { lw: 9, arrow: true });
  write(c, 'req_lbl', TX.req_tag, 672, 660, 40, 'graphite', K.b7_moi + .3, .5, { ctr: false });
  // "Ẩn nút": thẻ Xem bị gỡ, bật về phía ống kính; mũi tên request vẫn nằm đó
  const xem = els.find(e => e.id === 'btn_xem'); xem.leave = { t: K.b7_an + .1, kind: 'pop', d: .4, lift: 900, to: [0, -140], spin: 28 }; EV.push({ t: R(K.b7_an + .12), type: 'pop' });
  const nz = Math.min(fitMarker(TX.note_2, 660, 44), 44);
  write(c, 'note1', TX.note_1, 540, 1004, nz, 'graphite', K.b7_an + .3, .9);
  write(c, 'note2', TX.note_2, 540, 1070, nz, 'graphite', K.b7_no - .2, 1.1);
  write(c, 'note3', TX.note_3, 540, 1136, nz, 'graphite', K.b7_vi - .45, 1.0);
}

// ============================================================ B8 · R3 · OWASP A01, hạng 1
{
  const c = 'R3', t0 = K.beat8;
  const h1 = TX.owasp_head, h2_ = TX.owasp_item;
  card(c, 'owasp_card', 540, 570, 700, 190, { t: t0 - .15, ctr: true, lines: [
    { text: h1, font: 'sans', weight: 700, size: 44, x: (700 - measure(h1, '700 44px BVP')) / 2, y: -95 + 74 }, { text: h2_, font: 'sans', weight: 600, size: 40, x: (700 - measure(h2_, '600 40px BVP')) / 2, y: -95 + 140 }] });
  const sz = 150; write(c, 'rank', TX.owasp_rank, 540, 880, sz, 'blue', K.b8_one - .55, .75);
  const rw = measure(TX.owasp_rank, `700 ${sz}px Mali`);
  line(c, 'rank_dim', [[540 - rw / 2, 942], [540 + rw / 2, 942]], 'blue', K.b8_one + .3, .5, { lw: 8, arrow: true });
}

// ============================================================ B9 · dải kết luận giữa tường (cảnh lùi ra toàn tường dùng một lần) + B10 outro
const SZ = Math.min(fitMarker(TX.verdict_authz, 1020, 64), 64);
{
  const c = 'W';   // toạ độ tường trực tiếp
  write(c, 'v_authn', TX.verdict_authn, 1080, 1755, SZ, 'graphite', K.b9_a - 1.2, 1.3, { jit: .6 });
  write(c, 'v_authz', TX.verdict_authz, 1080, 1847, SZ, 'graphite', K.b9_z - .1, 1.6, { jit: .6 });
  const oz = Math.min(fitMarker(TX.opinion_1, 1000, 46), 46), er = { t: K.beat10 - .25, d: .5, ghost: .07 };
  write(c, 'op1', TX.opinion_1, 1080, 1937, oz, 'graphite', K.b9_moi - .1, .9, { erase: er, jit: .6 });
  write(c, 'op2', TX.opinion_2, 1080, 2003, oz, 'graphite', K.b9_hay - .4, 1.5, { erase: er, jit: .6 });
  EV.push({ t: R(er.t), type: 'erase' });
  card(c, 'outro', 1080, 1954, 800, 120, { t: K.beat10 + .05, ctr: true, lines: [
    { text: TX.outro_1, font: 'sans', weight: 700, size: 48, x: (800 - measure(TX.outro_1, '700 48px BVP')) / 2, y: -60 + 52 }, { text: TX.outro_2, font: 'sans', weight: 700, size: 48, x: (800 - measure(TX.outro_2, '700 48px BVP')) / 2, y: -60 + 104 }] });
  card(c, 'tts', 1080, 2068, 740, 56, { t: K.beat10 + .85, magnets: false, ctr: true, lines: [{ text: TX.tts_label, font: 'sans', weight: 600, size: 38, x: (740 - measure(TX.tts_label, '600 38px BVP')) / 2, y: 40, color: 'graphite' }] });
}

// ------------------------------------------------------------ đường dẫn Z (nét đứt xám), vẽ trong lúc máy quay đi
const T = {   // [rời ô cũ, tới ô mới]
  b1b2: [K.beat1_end - .5, K.beat2 + .2], b2b3: [K.beat2_end - .5, K.beat3 + .2], b3b4: [K.beat3_end - .5, K.beat4 + .2], b4b5: [K.beat4_end - .5, K.beat5 + .2],
  b5b6: [K.beat5_end - .25, K.beat6 + .2], b6b7: [K.beat6_end - .5, K.beat7 + .2], b7b8: [K.beat7_end + .1, K.beat8 + .7], b8b9: [K.beat8_end - .5, K.beat9 + 1.5] };
const zpath = (id, pts, tt, o = {}) => lineW(id, pts, 'grey', tt[0] + .1, .9, { lw: 6, dash: [22, 20], arrow: true, alpha: .7, ...o });
zpath('z1', [[905, 670], [1245, 670]], T.b1b2);
zpath('z2', [[1620, 893], [1080, 895], [560, 897]], T.b2b3);
zpath('z3', [[905, 1500], [1245, 1500]], T.b3b4);
zpath('z4', [[1620, 1690], [1080, 1900], [560, 2082]], T.b4b5, { erase: { t: K.b9_a - 1.5, d: .6, ghost: .05 } });
zpath('z5', [[905, 2710], [1245, 2710]], T.b5b6);
zpath('z6', [[1620, 2900], [1080, 2925], [560, 2960]], T.b6b7);
zpath('z7', [[905, 3570], [1245, 3570]], T.b7b8);

// ------------------------------------------------------------ máy quay: chuỗi chuyển động nối tiếp (ease b > a: có quán tính)
const WP = [   // [t0, t1, x, y, z]
  [T.b1b2[0], T.b1b2[1], 1620, 670, 1], [T.b2b3[0], T.b2b3[1], 540, 1500, 1], [T.b3b4[0], T.b3b4[1], 1620, 1500, 1],
  [K.b4_nen - .45, K.b4_nen + .5, 1620, 1480, 1.12],    // đẩy vào dòng return sau khi mọi thông tin đã hiện trọn
  [T.b4b5[0], T.b4b5[1], 540, 2710, 1], [T.b5b6[0], T.b5b6[1], 1620, 2710, 1], [T.b6b7[0], T.b6b7[1], 540, 3570, 1], [T.b7b8[0], T.b7b8[1], 1620, 3570, 1],
  [K.beat8_end - .5, K.beat9 + 1.5, 1080, 1920, .48],   // lùi ra toàn tường — một lần duy nhất
  [K.b9_theo + .3, K.b9_theo + 1.6, 1080, 1940, .68],   // đẩy nhẹ vào dải kết luận
  [K.beat10 - .6, DUR, 1080, 1940, .694]];
const moves = []; { let px = 540, py = 670, pz = 1;
  for (const [t0, t1, x, y, z] of WP) { moves.push({ t: R(t0), d: R(t1 - t0), dx: x - px, dy: y - py, dl: Math.log(z / pz), a: 2, b: 3.2 }); px = x; py = y; pz = z; } }
// phản chiếu cửa sổ + tiếng ồn: không cần; rung một lần ở cú đóng dấu
const cam = { x: 540, y: 670, z: 1, roll: 0, moves, shakes: [{ t: R(K.b4_nen), amp: 6, f: 9, k: 7, dir: [0, 1] }] };
const subs = q.get('nosub') ? [] : TL.cues.filter(c => c.burn).map(c => ({ t0: c.t0, t1: c.t1, text: c.text.replace(/ /g, ' ') }));
const scene = { dur: DUR, board: { w: 2160, h: 3840, seed: 90, texScale: .45, ghosts: 120 }, light: { x: -500, y: -800, r: 9000, min: .86 }, hand: +(q.get('hand') ?? 0),
  cam, elements: els, subs, tray: [{ x: 520, kind: 'marker', color: 'graphite', rot: -3 }, { x: 820, kind: 'marker', color: 'blue', rot: 2 }, { x: 1130, kind: 'marker', color: 'red', rot: -1 }, { x: 1640, kind: 'eraser', rot: 1 }], ev: EV, sheen: .07 };
await setScene(scene);
window.DUR = DUR; window.EV = sceneEvents(); window.READY = false;
window.render = t => renderScene(document.getElementById('c'), t);
window.TEXTS = t => sceneTexts(t); window.MOVING = t => moving(t); window.CAM = t => camAt(t); window.SUBCHECK = () => subCheck();
window.render(0); window.READY = true;
