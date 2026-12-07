// SEC-08 HTTPS có bảo vệ mọi thứ? — circuit-board, 1080x1920, 30 fps. render(t) thuần theo t; mọi mốc từ timeline.json, mọi chữ từ strings.vi.json.
// Một bo dọc, 8 trạm cách nhau PITCH px; camera đứng yên (locked hold, đẩy <= 2,5%) rồi whip dọc trace trong khoảng lặng 0,3 s giữa hai nhịp VO.
import { drawText, textWidth, layout } from './font.js';
const W = 1080, H = 1920, PITCH = 2000, FPS = 30, CX = 540;
const [TL, S] = await Promise.all(['timeline.json', 'strings.vi.json'].map(f => fetch(f).then(r => r.json())));
const K = TL.K, DUR = TL.dur, WH = TL.whips, CUES = TL.cues;
const bvp = new FontFace('BVP', 'url(fonts/bevietnampro_BeVietnamPro-SemiBold.ttf)', { weight: '600' }); await bvp.load(); document.fonts.add(bvp);
const cv = document.getElementById('c'), ctx = cv.getContext('2d');
const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const fcv = mk(W, H), fctx = fcv.getContext('2d'), acv = mk(W, H), actx = acv.getContext('2d');
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), lerp = (a, b, t) => a + (b - a) * t;
const ease = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2, eo = x => 1 - (1 - x) * (1 - x);
const P = (t, a, d = .6) => clamp((t - a) / d), seg = (t, a, b, d = .25) => clamp((t - a) / d) * (1 - clamp((t - b) / d));
// ---------- bảng màu (circuit-board STYLE §3) ----------
const LAM = '#05190F', POUR = '#1C6A44', RIM = '#4AA977', TRF = '#2B8158', GOLD = '#D9B25B', GOLDE = '#A07B30', SILK = '#F2EEE1', HOLE = '#06130D';
const AMB = [255, 190, 84], AMBH = [255, 236, 180], BLU = [170, 214, 226], BLUH = [228, 246, 252], RED = [235, 64, 52], REDH = [255, 200, 190];
const rgba = (c, a) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
// ---------- hạt: mottle, weave ----------
let seed = 7; const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296;
const mot = mk(256, 256), mc = mot.getContext('2d');
for (let i = 0; i < 520; i++) { const x = rnd() * 256, y = rnd() * 256, r = 3 + rnd() * 16, a = .028 + rnd() * .05; for (const [dx, dy] of [[0, 0], [-256, 0], [256, 0], [0, -256], [0, 256]]) { const g = mc.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, r); const dark = rnd() < .5; g.addColorStop(0, dark ? `rgba(0,20,10,${a})` : `rgba(120,200,150,${a * .8})`); g.addColorStop(1, 'rgba(0,0,0,0)'); mc.fillStyle = g; mc.fillRect(x + dx - r, y + dy - r, 2 * r, 2 * r); } }
const wv = mk(12, 12), wc = wv.getContext('2d'); wc.strokeStyle = 'rgba(120,200,150,0.07)'; wc.lineWidth = 1.2; wc.beginPath(); wc.moveTo(0, 3); wc.lineTo(12, 3); wc.moveTo(0, 9); wc.lineTo(12, 9); wc.stroke(); wc.strokeStyle = 'rgba(0,0,0,0.16)'; wc.beginPath(); wc.moveTo(3, 0); wc.lineTo(3, 12); wc.moveTo(9, 0); wc.lineTo(9, 12); wc.stroke();
const patMot = ctx.createPattern(mot, 'repeat'), patWv = ctx.createPattern(wv, 'repeat');
// ---------- đo đường (geo) ----------
const meas = pts => { const cum = [0]; for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); return { pts, cum, len: cum[cum.length - 1] }; };
const at = (m, s) => { s = clamp(s, 0, m.len); let i = 1; while (i < m.cum.length - 1 && m.cum[i] < s) i++; const f = (s - m.cum[i - 1]) / ((m.cum[i] - m.cum[i - 1]) || 1); return [m.pts[i - 1][0] + (m.pts[i][0] - m.pts[i - 1][0]) * f, m.pts[i - 1][1] + (m.pts[i][1] - m.pts[i - 1][1]) * f]; };
const sub = (m, s0, s1) => { s0 = Math.max(0, s0); s1 = Math.min(m.len, s1); if (s1 <= s0) return []; const o = [at(m, s0)]; for (let i = 1; i < m.pts.length - 1; i++) if (m.cum[i] > s0 && m.cum[i] < s1) o.push(m.pts[i]); o.push(at(m, s1)); return o; };
const path = (c, pts) => { c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]); };
// ---------- camera ----------
const HOLDS = [[0, WH[0][0]], [WH[0][1], WH[1][0]], [WH[1][1], WH[2][0]], [WH[2][1], WH[3][0]], [WH[3][1], WH[4][0]], [WH[4][1], WH[5][0]], [WH[5][1], WH[6][0]], [WH[6][1], DUR]];
function cam(t) {
  for (let i = 0; i < HOLDS.length; i++) {
    const [a, b] = HOLDS[i];
    if (t <= b || i === HOLDS.length - 1) { const f = clamp((t - a) / (b - a)); return { y: i * PITCH, s: 1 + .025 * ease(f) * (i < 7 ? 1 : .6), st: i, whip: 0 }; }
    const [w0, w1] = WH[i]; if (t < w1) { const u = ease(clamp((t - w0) / (w1 - w0))); return { y: lerp(i * PITCH, (i + 1) * PITCH, u), s: lerp(1.025, 1, u), st: i + u, whip: 1 }; }
  }
}
// ---------- đối tượng text (ghi hộp cho TEXTS) ----------
let BOXES = [], CUR = null;
const pitchOf = cap => cap * 2.0;
function T(c, key, x, y, cap, o = {}) {      // vẽ chuỗi S[key] (mảng dòng), căn tâm mực tại x (align center|left|right); o.p tiến độ plot 0..1, o.a alpha, o.pitch
  const p = o.p ?? 1, a = o.a ?? 1; if (p <= 0 || a <= 0) return 0;
  const lines = [].concat(S[key]), pitch = o.pitch ?? pitchOf(cap), n = lines.length; c.save(); c.strokeStyle = o.col || SILK; c.globalAlpha *= a;
  let wmax = 0; lines.forEach((l, k) => { const pk = clamp(p * n - k); if (pk <= 0) return; const w = drawText(c, l, x, y + k * pitch, cap, { align: o.align || 'center', progress: pk >= 1 ? 1 : pk }); wmax = Math.max(wmax, textWidth(l, cap)); });
  c.restore();
  if (CUR) { const m = c.getTransform(), al = o.align || 'center', x0 = al === 'center' ? x - wmax / 2 : al === 'left' ? x : x - wmax; const h = (n - 1) * pitch + cap; const X = (px, py) => [m.a * px + m.c * py + m.e, m.b * px + m.d * py + m.f]; const A = X(x0, y), B = X(x0 + wmax, y + h); BOXES.push({ id: key, x0: A[0], y0: A[1], x1: B[0], y1: B[1], p, a, ctr: al === 'center' ? Math.round(X(x, 0)[0] * 100) / 100 : (o.blk ? Math.round(X(x + wmax / 2, 0)[0] * 100) / 100 : null), cap, text: lines.join(' / ') }); }
  return wmax;
}
// ---------- phần tử bo ----------
const E = { clr: [], cu: [], silk: [], lt: [] };
const add = (ph, fn) => E[ph].push(fn);
const polyW = (c, pts, w, col) => { path(c, pts); c.lineWidth = w; c.strokeStyle = col; c.lineCap = 'round'; c.lineJoin = 'round'; c.stroke(); };
function trace(pts, w, o = {}) { add('clr', c => { if (o.noclr) return; polyW(c, pts, w + 30, RIM); polyW(c, pts, w + 26, LAM); }); add('cu', c => { polyW(c, pts, w, RIM); polyW(c, pts, w - 3, TRF); }); }
function padEl(x, y, r, o = {}) {
  add('clr', c => { c.fillStyle = RIM; c.beginPath(); c.arc(x, y, r + 14, 0, 7); c.fill(); c.fillStyle = LAM; c.beginPath(); c.arc(x, y, r + 11, 0, 7); c.fill(); });
  add('cu', c => {
    if (o.dark) { c.fillStyle = '#0B2A1A'; c.strokeStyle = 'rgba(74,169,119,.5)'; c.lineWidth = 2; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.stroke(); return; }
    c.fillStyle = GOLD; c.strokeStyle = GOLDE; c.lineWidth = 2; c.beginPath(); if (o.sq) c.rect(x - r, y - r, 2 * r, 2 * r); else c.arc(x, y, r, 0, 7); c.fill(); c.stroke();
    c.fillStyle = 'rgba(255,240,190,.28)'; c.fillRect(x - r * .7, y - r * .85, r * 1.4, r * .5); c.fillStyle = HOLE; c.beginPath(); c.arc(x, y, r * .32, 0, 7); c.fill();
  });
}
function viaEl(x, y, r = 7) { add('cu', c => { c.strokeStyle = GOLD; c.lineWidth = 3; c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke(); c.fillStyle = HOLE; c.beginPath(); c.arc(x, y, r - 3, 0, 7); c.fill(); }); }
function panel(x0, y0, x1, y1, o = {}) {
  add('clr', c => { c.fillStyle = RIM; c.fillRect(x0 - 3, y0 - 3, x1 - x0 + 6, y1 - y0 + 6); c.fillStyle = LAM; c.fillRect(x0, y0, x1 - x0, y1 - y0); c.fillStyle = patWv; c.fillRect(x0, y0, x1 - x0, y1 - y0); });
  if (o.silk !== false) add('silk', c => { c.strokeStyle = SILK; c.globalAlpha = o.sa ?? .9; c.lineWidth = o.double ? 2.4 : 3; c.setLineDash(o.dash ? [16, 12] : []); const i = o.double ? 6 : 10; c.beginPath(); c.rect(x0 + i, y0 + i, x1 - x0 - 2 * i, y1 - y0 - 2 * i); c.stroke(); if (o.double) { c.beginPath(); c.rect(x0 + i + 6, y0 + i + 6, x1 - x0 - 2 * i - 12, y1 - y0 - 2 * i - 12); c.stroke(); } c.setLineDash([]); c.globalAlpha = 1; });
}
function dashPanel(x0, y0, x1, y1) { add('silk', c => { c.strokeStyle = SILK; c.lineWidth = 3; c.setLineDash([16, 12]); c.strokeRect(x0, y0, x1 - x0, y1 - y0); c.setLineDash([]); }); }
function silkLine(pts, w = 3, dash) { add('silk', c => { c.strokeStyle = SILK; c.lineCap = 'round'; c.lineJoin = 'round'; c.lineWidth = w; c.setLineDash(dash || []); path(c, pts); c.stroke(); c.setLineDash([]); }); }
function txt(key, x, y, cap, o = {}) { add('silk', c => T(c, key, x, y, cap, o)); }
function glow(pts, w, col, hot, a) { if (a <= 0.01 || pts.length < 2) return; add('lt', c => { c.save(); c.globalCompositeOperation = 'lighter'; c.lineCap = 'round'; c.lineJoin = 'round'; path(c, pts); c.strokeStyle = rgba(col, a * .10); c.lineWidth = w + 24; c.stroke(); c.strokeStyle = rgba(col, a * .24); c.lineWidth = w + 10; c.stroke(); c.strokeStyle = rgba(col, a * .85); c.lineWidth = w; c.stroke(); c.strokeStyle = rgba(hot, a * .9); c.lineWidth = Math.max(1.6, w * .34); c.stroke(); c.restore(); }); }
function bloom(x, y, r, col, a) { if (a <= .01) return; add('lt', c => { c.save(); c.globalCompositeOperation = 'lighter'; const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, rgba(col, a)); g.addColorStop(.35, rgba(col, a * .4)); g.addColorStop(1, rgba(col, 0)); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.restore(); }); }
function stream(pts, t, from, to, o = {}) {      // vạch sáng chạy trên đường: from..to là 0..1 theo chiều dài; o.col, o.speed (px/s), o.a
  const m = meas(pts), s0 = from * m.len, s1 = to * m.len, a = o.a ?? 1; if (s1 - s0 < 1 || a <= .01) return;
  glow(sub(m, s0, s1), o.w ?? 5, o.col || BLU, o.hot || BLUH, a * .55);
  const sp = o.speed ?? 160, per = o.per ?? 46, ln = o.len ?? 20; for (let s = s0 - ((t * sp) % per) + per; s < s1; s += per) { const q = sub(m, Math.max(s0, s - ln), Math.min(s1, s)); if (q.length > 1) glow(q, (o.w ?? 5) + 1, o.col || BLU, o.hot || BLUH, a); }
}
function head(pts, u, o = {}) { const m = meas(pts), s = u * m.len; const tail = o.tail ?? 90; glow(sub(m, s - tail, s), o.w ?? 6, o.col || BLU, o.hot || BLUH, (o.a ?? 1) * .6); const p = at(m, s); bloom(p[0], p[1], o.r ?? 26, o.col || BLU, (o.a ?? 1) * .8); }
// ---------- mảnh dùng lại ----------
function cluster(cx, cy, side, lit = 0) {
  const x0 = cx - 70, x1 = cx + 70; panel(x0, cy - 75, x1, cy + 75, { double: false });
  const ix = cx + side * 70, ox = cx - side * 70;
  for (const dy of [-40, 0, 40]) padEl(ix, cy + dy, 12, {});
  for (const dy of [-40, 40]) { const dir = -side; const pts = [[ox, cy + dy], [ox + dir * 40, cy + dy], [ox + dir * 80, cy + dy + (dy < 0 ? -40 : 40)], [side > 0 ? 70 : 1010, cy + dy + (dy < 0 ? -40 : 40)]]; trace(pts, 8, { noclr: false }); viaEl(pts[3][0], pts[3][1]); }
  add('silk', c => { c.strokeStyle = SILK; c.lineWidth = 3; c.beginPath(); c.moveTo(ix - side * 22, cy - 62); c.lineTo(ix - side * 22, cy - 46); c.lineTo(ix - side * 38, cy - 46); c.stroke(); });   // dấu pin-1
  if (lit > .01) bloom(ix, cy, 42, AMB, lit * .55);
}
function wrapPair(cy, a = 0, xa = 430, xb = 650) {         // cặp trace TLS ôm đoạn giữa; a = độ sáng hổ phách 0..1
  add('clr', c => { c.fillStyle = RIM; c.fillRect(xa - 14, cy - 47, xb - xa + 28, 94); c.fillStyle = LAM; c.fillRect(xa - 11, cy - 44, xb - xa + 22, 88); });
  for (const d of [-32, 32]) { add('cu', c => { polyW(c, [[xa, cy + d], [xb, cy + d]], 8, RIM); polyW(c, [[xa, cy + d], [xb, cy + d]], 5, TRF); }); }
  if (a > .01) for (const d of [-32, 32]) glow([[xa, cy + d], [xb, cy + d]], 5, AMB, AMBH, a);
}
const HTTP_Y = cy => [[390, cy], [690, cy]];
function lock(x, y, h) {                                    // ổ khoá silk đơn giản (không mô phỏng UI trình duyệt)
  add('silk', c => { c.strokeStyle = SILK; c.lineWidth = Math.max(3, h * .08); c.lineJoin = 'round'; c.lineCap = 'round'; const w = h * .74, bt = y + h * .42; c.beginPath(); c.rect(x - w / 2, bt, w, h * .58); c.stroke(); c.beginPath(); c.moveTo(x - w * .3, bt); c.lineTo(x - w * .3, y + h * .24); c.lineTo(x - w * .1, y + h * .02); c.lineTo(x + w * .1, y + h * .02); c.lineTo(x + w * .3, y + h * .24); c.lineTo(x + w * .3, bt); c.stroke(); c.beginPath(); c.moveTo(x, bt + h * .18); c.lineTo(x, bt + h * .38); c.stroke(); });
}
function srcPanel(key, a, cap = 32) {                         // khung nguồn = title block của bo: viền đôi, bottom cố định 1312
  const n = [].concat(S[key]).length, pitch = 54, h = (n - 1) * pitch + cap + 56, y1 = 1306, y0 = y1 - h;
  panel(180, y0, 900, y1, { double: true, sa: a }); txt(key, CX, y0 + 28, cap, { p: a, pitch });
}
// ---------- các trạm ----------
function station(i, t) {
  const Y = (y) => y;      // toạ độ cục bộ
  if (i === 0) {   // B1 hook: frame 0 đủ chữ
    const cyc = 765;
    plate(180, 268, 900, 680); txtT('title', CX, 322, 60, 1, { pitch: 118 });
    txtT('tag_example', CX, 560, 34, 1, { pitch: 62 });
    const ul = P(t, K.tag_ul, .6); if (ul > 0) add('silk', c => { c.strokeStyle = SILK; c.lineWidth = 3; const w = 440 * ul; c.beginPath(); c.moveTo(CX - w / 2, 672); c.lineTo(CX + w / 2, 672); c.stroke(); });
    panel(180, 700, 900, 830, {}); const cw = textWidth(S.conn_card, 40), gw = 62 + 26 + cw, gx = CX - gw / 2 - 4.5; lock(gx + 31, 735, 62); txt('conn_card', gx + 62 + 26 + cw / 2, 745, 40, {});
    const rimA = seg(t, K.tls_rim0, K.tls_rim1, .3); if (rimA > .01) glow([[190, 710], [890, 710], [890, 820], [190, 820], [190, 710]], 4, AMB, AMBH, rimA * .9);
    const pc = P(t, K.tls_rim0 + .2, .15) * (1 - P(t, K.tls_rim0 + .9, .3)); padEl(CX, 853, 9); padEl(CX, 888, 9); trace([[CX, 853], [CX, 888]], 8); if (pc > .01) bloom(CX, 853, 40, AMB, pc);
    panel(180, 912, 900, 1072, {}); txt('lbl_response', 180 + 34 + textWidth(S.lbl_response, 32) / 2, 936, 32, {}); txt('resp_card', CX, 1000, 40);
    panel(180, 1090, 900, 1260, { silk: false }); codeBlk('code_A', 1114, 36, 1, { pitch: 70 });
    const sw = P(t, K.sweep0, K.sweep1 - K.sweep0); if (sw > 0 && sw < 1) glow([[CX, 853], [CX, 888]], 6, BLU, BLUH, 1);
    const hs = seg(t, K.http_stream0, K.http_stream1, .3); if (hs > .01) { head([[CX, 888], [CX, 912], [CX - 150, 912]], clamp((t - K.http_stream0) / 1.0), { a: hs, tail: 40 }); }
    return;
  }
  if (i === 1) {   // B2
    const cy = 560; plate(180, 276, 900, 366); lblPlate('lbl_http', 400, 420, 32); lblPlate('lbl_tls', 682, 420, 32); lblPlate('lbl_browser', 320, 660, 32); lblPlate('lbl_server', 760, 660, 32); plate(180, 744, 900, 1064); txtT('h2', CX, 300, 46, P(t, K.h2, .6));
    cluster(320, cy, 1, 0); cluster(760, cy, -1, 0);
    trace(HTTP_Y(cy), 10); wrapPair(cy, 0);
    txtT('lbl_browser', 320, 660, 32, P(t, K.lbl_ends, .6)); txtT('lbl_server', 760, 660, 32, P(t, K.lbl_ends, .6));
    for (const x of [500, 540, 580]) { add('cu', c => polyW(c, [[x, 372], [x, 492]], 4, 'rgba(74,169,119,.55)')); }
    const lh = P(t, K.lbl_http, .6), lt = P(t, K.lbl_tls, .5);
    txtT('lbl_http', 400, 420, 32, lh); txtT('lbl_tls', 682, 420, 32, lt);
    // ánh sáng: HTTP chạy suốt; TLS bật dần
    const ha = P(t, K.h2 + .2, .4); stream(HTTP_Y(cy), t, 0, 1, { speed: 150, a: ha });
    const ta = P(t, K.tls_on0, K.tls_on1 - K.tls_on0); wrapPair(cy, 0); if (ta > .01) { for (const d of [-32, 32]) glow([[430, cy + d], [lerp(430, 650, ta), cy + d]], 5, AMB, AMBH, .95); }
    for (const [k, x] of [['thr1', 500], ['thr2', 540], ['thr3', 580]]) { const u = (t - K[k]); if (u > -.01 && u < 1.1) { const y = lerp(372, 492, eo(clamp(u / .55))); const a = u < .55 ? 1 : 1 - clamp((u - .75) / .35); glow([[x, 372], [x, y]], 4, BLU, BLUH, .55 * a); if (u > .5) bloom(x, 494, 22, BLU, .8 * a * (1 - clamp((u - .5) / .5))); } }
    txtT('threats', CX, 760, 40, P(t, K.threats, .6), { pitch: 80 }); txtT('hedge2', CX, 940, 34, P(t, K.hedge2, .6), { pitch: 66 });
    srcPanelT('src2', P(t, K.src2, .6));
    return;
  }
  if (i === 2) {   // B3
    const cy = 410; lblPlate('lbl_cert', CX, 268, 32); lblPlate('lbl_browser', 320, 510, 32); lblPlate('lbl_server', 760, 510, 32); plate(200, 590, 880, 730); cluster(320, cy, 1, 0); cluster(760, cy, -1, 0);
    // chứng chỉ ở giữa; trace bị đứt giữa chứng chỉ và trình duyệt
    const brk = t > K['break'];
    panel(470, cy - 70, 610, cy + 70, {}); padEl(470 + 22, cy - 48, 8, { sq: true }); add('silk', c => { c.strokeStyle = SILK; c.lineWidth = 3; c.beginPath(); c.arc(CX, cy + 4, 30, 0, 7); c.stroke(); c.beginPath(); c.arc(CX, cy + 4, 12, 0, 7); c.stroke(); });
    const segR = [[690, cy], [610, cy]], segL1 = [[470, cy], [446, cy]], segL2 = [[424, cy], [390, cy]];
    trace(segR, 10); trace(segL1, 10, { noclr: true }); trace(segL2, 10, { noclr: true });
    txtT('lbl_cert', CX, 268, 32, P(t, K.lbl_cert, .6)); txtT('lbl_browser', 320, 510, 32, 1); txtT('lbl_server', 760, 510, 32, 1);
    txtT('cert_bind', CX, 604, 40, P(t, K.cert_bind, .6), { pitch: 70 });
    panel(180, 748, 900, 964, { silk: false }); panel(180, 976, 900, 1140, { silk: false });
    codeBlk('code_B', 764, 34, P(t, K.code_B, .6), { pitch: 52 }); txtT('rutgon', CX, 916, 30, P(t, K.code_B + .2, .5));
    codeBlk('err_box', 990, 34, P(t, K.err_box, .6), { pitch: 50 }); /* err_cap bỏ: storyboard cho phép (trùng phụ đề), ghi BUILD-NOTES */
    srcPanelT('src3', P(t, K.src3, .6));
    // ánh sáng: máy chủ -> chứng chỉ -> (đứt) trình duyệt
    const run1 = clamp((t - K.cert_run0) / 1.0); if (run1 > 0) { head([[690, cy], [610, cy]], run1, { w: 6, a: 1 - P(t, K.cert_run0 + 1.1, .3) }); if (run1 >= 1) stream([[690, cy], [610, cy]], t, 0, 1, { a: .7 * (1 - P(t, K['break'], .3)) }); }
    const lit = P(t, K.cert_lit, .4) * (1 - P(t, K['break'] + .3, .5)); if (lit > .01) glow([[470, cy - 70], [610, cy - 70], [610, cy + 70], [470, cy + 70], [470, cy - 70]], 4, AMB, AMBH, lit * .9);
    const run2 = clamp((t - (K.cert_run0 + 1.0)) / 1.4) * (t < K['break'] + .05 ? 1 : 0); if (run2 > 0) { head([[470, cy], [446, cy]], clamp(run2 * 2), { a: 1 }); if (run2 > .5) head([[424, cy], [392, cy]], clamp((run2 - .5) * 2), { a: 1 }); }
    if (t >= K['break'] - .05 && t < K['break'] + .6) { const u = (t - K['break']); const a = u < .05 ? 0 : 1 - clamp((u - .15) / .45); bloom(392, cy, 64, RED, a); if (u > .05 && a > .02) glow([[392, cy]], 12, RED, REDH, a); padFlashRed(392, cy, a); }
    return;
  }
  if (i === 3) {   // B4
    plate(180, 276, 900, 572); if (t >= 27.15) plate(190, 928, 890, 1078); if (t < 27.15) { panel(180, 976, 900, 1140, { silk: false }); codeBlk('err_box', 990, 34, 1, { pitch: 50, a: 1 - P(t, K.err_fade0, .5) }); } txtT('h4', CX, 296, 52, P(t, K.h4, .6), { pitch: 100 }); txtT('bind4', CX, 520, 36, P(t, K.bind4, .6));
    // callout tròn kiểu bản vẽ lắp ráp bao quanh ba hàng
    const ys = [600, 706, 812], cap = 40, rw = textWidth('người điều hành ?', cap), gx = CX - (50 + 28 + rw) / 2;
    ys.forEach((y, k) => {
      panel(180, y, 900, y + 96, { dash: k > 0, silk: true, sa: k > 0 ? .8 : 1 });
      padEl(gx + 25, y + 48, 24, { dark: k > 0 });
    });
    txtT('rows4', gx + 50 + 28, 600 + 48 - cap / 2, cap, P(t, K.row1, .6), { align: 'left', only: 0 });
    txtRow(1, ys, gx + 78, cap, P(t, K.row23, .6)); txtRow(2, ys, gx + 78, cap, P(t, K.row23 + .35, .6));
    const lp = P(t, K.bind4, .6); stream([[gx + 25, 520], [gx + 25, 648]], t, 0, 0, {});
    const f1 = seg(t, K.row1, K.row1 + 1.6, .2); bloom(gx + 25, 648, 54, AMB, f1 * .8 + P(t, K.row1 + .1, .2) * .25); if (t > K.row1) bloom(gx + 25, 648, 30, AMB, .5);
    if (t >= 27.15) txtT('not4', CX, 944, 40, P(t, K.not4, .6), { pitch: 80 });
    // ngoặc silk ôm hai hàng không sáng
    const br = P(t, K.not4 + .2, .6); if (br > 0) add('silk', c => { c.strokeStyle = SILK; c.lineWidth = 3; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); c.moveTo(930, 706); c.lineTo(950, 706); c.lineTo(950, lerp(706, 908, br)); c.lineTo(930, lerp(706, 908, br)); c.stroke(); });
    srcPanelT('src4', P(t, K.src4, .6));
    return;
  }
  if (i === 4) {   // B5
    const cy = 500; plate(180, 266, 900, 352); plate(185, 598, 455, 730); plate(625, 598, 895, 730); txtT('lbl_pipe', CX, 290, 36, P(t, K.lbl_pipe, .6));
    cluster(320, cy, 1, 0); cluster(760, cy, -1, 0); trace(HTTP_Y(cy), 10);
    const on = P(t, K.pipe_on, .5) * (1 - P(t, K.pipe_off, .3));
    wrapPair(cy, on); txtT('lbl_browser', 320, 610, 32, 1); txtT('lbl_server', 760, 610, 32, 1);
    // ánh sáng bạc-lam chạy trong đoạn bọc; hết đoạn bọc thì thôi
    const tr = HTTP_Y(cy); stream(tr, t, 0, 1, { speed: 150, a: P(t, K.pipe_on, .5) * (t < K.pipe_off + 1.2 ? 1 : .35) });
    const ex = P(t, K.pipe_off, .5); if (ex > 0) { bloom(390, cy, 54, BLUH, ex * .6 * (1 - P(t, K.pipe_off + 1, .6) * .5)); bloom(690, cy, 54, BLUH, ex * .6 * (1 - P(t, K.pipe_off + 1, .6) * .5)); }
    txtT('end_str', 320, 670, 40, P(t, K.end_str, .6)); txtT('end_str', 760, 670, 40, P(t, K.end_str + .15, .6));
    panel(180, 760, 900, 966, { silk: false }); codeBlk('code_C', 782, 36, P(t, K.code_C, .6));
    srcPanelT('src5', P(t, K.src5, .6));
    return;
  }
  if (i === 5) {   // B6
    plate(250, 272, 830, 396); plate(200, 1020, 880, 1164); txtT('h6', CX, 296, 60, P(t, K.h6, .6));
    panel(180, 410, 900, 566, { dash: true }); txtT('infer_note', CX, 434, 32, P(t, K.infer, .6), { pitch: 58 });
    // đường bao keep-out HTTPS nét đứt, chứa đoạn trace được bọc
    const ol = P(t, K.outline, .6); if (ol > 0) add('silk', c => { c.strokeStyle = SILK; c.lineWidth = 3; c.setLineDash([16, 12]); c.globalAlpha = ol; c.strokeRect(300, 580, 480, 140); c.setLineDash([]); c.globalAlpha = 1; });
    trace([[330, 668], [750, 668]], 8); for (const d of [-22, 22]) trace([[460, 668 + d], [620, 668 + d]], 5, { noclr: true }); glow([[460, 646], [620, 646]], 4, AMB, AMBH, ol * .8); glow([[460, 690], [620, 690]], 4, AMB, AMBH, ol * .8);
    plate(CX - 100, 588, CX + 100, 636); txtT('tag_https', CX, 596, 34, P(t, K.tag_https, .6));
    // hai linh kiện lỗi nằm NGOÀI đường bao, pad không sáng, hàng via ôm cả hai
    const fx = P(t, K.fence, .6); const vp = []; for (let x = 150; x <= 930; x += 39) { vp.push([x, 750]); vp.push([x, 996]); } for (let y = 750; y <= 996; y += 41) { vp.push([150, y]); vp.push([930, y]); }
    vp.forEach(([x, y], k) => { if (k / vp.length < fx) viaEl(x, y, 6); });
    panel(180, 790, 490, 954, { dash: true, sa: P(t, K.card_xss, .5) }); panel(590, 790, 900, 954, { dash: true, sa: P(t, K.card_authz, .5) });
    padEl(206, 934, 7, { dark: true }); padEl(874, 934, 7, { dark: true });
    txtT('card_xss', 335, 850, 48, P(t, K.card_xss, .6)); txtT('card_authz', 745, 818, 38, P(t, K.card_authz, .6), { pitch: 66 });
    txtT('out_scope', CX, 1040, 40, P(t, K.out_scope, .6), { pitch: 78 });
    srcPanelT('demo_toy', P(t, K.demo_toy, .6));
    return;
  }
  if (i === 6) {   // B7
    plate(200, 272, 880, 486); txtT('h7', CX, 296, 52, P(t, K.h7, .6), { pitch: 100 });
    panel(180, 500, 900, 1160, { double: true });
    padEl(CX, 538, 11); txtT('in7', CX, 580, 44, P(t, K.in7, .6));
    trace([[CX, 538], [CX, 550]], 8, { noclr: true }); trace([[CX, 664], [CX, 726]], 10);
    panel(250, 726, 830, 826, { sa: .95 }); txtT('code_D', CX, 745, 38, P(t, K.code_D, .6), { only: 0 });
    trace([[CX, 826], [CX, 864]], 10); padEl(CX, 874, 11);
    txtT('code_D', CX, 938, 36, P(t, K.out_pad, .6), { only: 1 });
    txtT('ctx7', CX, 1000, 38, P(t, K.ctx7, .6), { pitch: 74 });
    const fu = (t - (K.in7 + .5)) / 1.6; if (fu > 0) { head([[CX, 664], [CX, 726]], clamp(fu * 2), { a: 1 - P(t, K.filter_on, .3), tail: 40 }); if (fu > .5) head([[CX, 826], [CX, 864]], clamp((fu - .5) * 2), { a: 1 - P(t, K.out_pad + .3, .4), tail: 30 }); }
    const fa = seg(t, K.filter_on, K.out_pad + .4, .2); if (fa > .01) glow([[250, 726], [830, 726], [830, 826], [250, 826], [250, 726]], 4, AMB, AMBH, fa * .9);
    const pa = seg(t, K.out_pad, K.out_pad + .9, .1); bloom(CX, 874, 44, AMB, pa);
    return;
  }
  if (i === 7) {   // B8 + outro
    const fo = 1 - P(t, K.fade0, K.fade1 - K.fade0), A = fo; if (A > .01) plate(180, 272, 900, 764);
    txtT('s1', CX, 296, 56, P(t, K.s1, .6) * 1, { a: A, pitch: 104 }); txtT('s2', CX, 520, 44, P(t, K.s2, .6), { a: A }); txtT('s3', CX, 620, 44, P(t, K.s3, .6), { a: A, pitch: 84 });
    // trace giữ sáng hổ phách ngay dưới ba dòng
    const tr = [[CX, 792], [CX, 858]]; trace(tr, 12); padEl(CX, 792, 12); padEl(CX, 858, 12);
    const la = P(t, K.trace8, .6) * (1 - P(t, K.light_off0, K.light_off1 - K.light_off0)); glow(tr, 7, AMB, AMBH, la);
    if (A > .01) { panelRaw(180, 886, 900, 1100); dashPanel(190, 896, 890, 1090); } txtT('op8', CX, 912, 36, P(t, K.op8, .6), { a: A, pitch: 56 });
    if (A > 0.01) srcPanelT('src8', P(t, K.src8, .6), A);
    // outro: LED hổ phách yếu còn sáng, nhãn TTS
    const led = clamp(.55 + .45 * (1 - P(t, K.light_off0, .6))); padEl(CX, 1560, 16);
    const ledA = t < K.light_off0 ? 0 : .5; if (ledA > 0) { bloom(CX, 1560, 40, AMB, ledA * P(t, K.light_off0, .6)); }
    panelT(180, 1206, 900, 1304, 'tts', t);
    txtT('tts_label', CX, 1230, 34, P(t, K.tts_label, .6));
    return;
  }
}
// tiện ích vẽ có điều kiện
function txtT(key, x, y, cap, p, o = {}) { if (o.only !== undefined) { const lines = [].concat(S[key]); const k = o.only, pt = o.pitch ?? pitchOf(cap); const sk = key + '#' + k; S[sk] = lines[k]; return txt(sk, x, y + (k > 0 ? 0 : 0), cap, { ...o, p }); } if (p > 0) txt(key, x, y, cap, { ...o, p }); }
function plate(x0, y0, x1, y1) { panel(x0, y0, x1, y1, { silk: false }); }
function lblPlate(key, cx, y, cap) { const w = textWidth([].concat(S[key])[0], cap) / 2 + 16; plate(cx - w, y - 12, cx + w, y + cap + 14); }
function codeBlk(key, y, cap, p, o = {}) { if (p <= 0) return; const w = Math.max(...[].concat(S[key]).map(l => textWidth(l, cap))); txt(key, CX - w / 2, y, cap, { ...o, p, align: 'left', blk: 1, pitch: o.pitch ?? 62 }); }
function txtRow(k, ys, x, cap, p) { const sk = 'rows4#' + k; S[sk] = [].concat(S.rows4)[k]; if (p > 0) txt(sk, x, ys[k] + 48 - cap / 2, cap, { align: 'left', p }); }
function silkLeader(x0, y0, x1, y1, p) { if (p > 0) silkLine([[x0, y0], [x0 + (x1 - x0) * p, y0 + (y1 - y0) * p]], 2.5); }
function srcPanelT(key, p, a = 1) { if (p <= 0) return; const n = [].concat(S[key]).length, pitch = 50, cap = 32, h = (n - 1) * pitch + cap + 64, y1 = 1306, y0 = y1 - h; panel(180, y0, 900, y1, { double: true, sa: a }); txt(key, CX, y0 + 30, cap, { p, a, pitch }); }
function panelRaw(x0, y0, x1, y1) { panel(x0, y0, x1, y1, { silk: false }); }
function panelT(x0, y0, x1, y1, tag, t) { const a = P(t, K.tts_label - .3, .5); if (a > 0) panel(x0, y0, x1, y1, { double: true, sa: a }); }
function padFlashRed(x, y, a) { add('lt', c => { c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = rgba(RED, a * .9); c.beginPath(); c.arc(x, y, 12, 0, 7); c.fill(); c.restore(); }); }
// ---------- khung hình ----------
function drawFrame(c, t) {
  BOXES = []; CUR = c; E.clr = []; E.cu = []; E.silk = []; E.lt = [];
  const cm = cam(t);
  c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; c.fillStyle = POUR; c.fillRect(0, 0, W, H);
  c.save(); c.translate(CX, 960); c.scale(cm.s, cm.s); c.translate(-CX, -960); c.translate(0, -cm.y);
  // pour + mottle (neo theo thế giới)
  const y0 = cm.y - 400, y1 = cm.y + H + 400; c.fillStyle = patMot; c.fillRect(-100, y0, W + 200, y1 - y0);
  // bóng đồng lớp dưới (rất mờ), via khâu ở hai mép
  c.save(); c.strokeStyle = 'rgba(60,140,96,.18)'; c.lineWidth = 26; c.lineCap = 'round'; for (let k = Math.floor(y0 / 360) * 360; k < y1; k += 360) { c.beginPath(); c.moveTo(-60, k); c.lineTo(80, k + 140); c.lineTo(80, k + 300); c.moveTo(1140, k + 180); c.lineTo(1000, k + 320); c.stroke(); } c.restore();
  for (let y = Math.floor(y0 / 100) * 100; y < y1; y += 100) for (const x of [34, 1046]) { c.strokeStyle = GOLD; c.lineWidth = 3; c.beginPath(); c.arc(x, y + (x < 500 ? 0 : 50), 7, 0, 7); c.stroke(); c.fillStyle = HOLE; c.beginPath(); c.arc(x, y + (x < 500 ? 0 : 50), 4, 0, 7); c.fill(); }
  // trace nối các trạm (đường whip)
  for (let i = 0; i < 7; i++) { const a = i * PITCH + 1520, b = (i + 1) * PITCH + 110; if (b < y0 || a > y1) continue; const pts = [[CX, a], [CX, b]]; polyW(c, pts, 40, RIM); polyW(c, pts, 36, LAM); polyW(c, pts, 10, RIM); polyW(c, pts, 7, TRF); for (const y of [a, b]) { c.fillStyle = GOLD; c.beginPath(); c.arc(CX, y, 13, 0, 7); c.fill(); c.fillStyle = HOLE; c.beginPath(); c.arc(CX, y, 4, 0, 7); c.fill(); } }
  const lights = [];
  for (let i = 0; i < 8; i++) {
    if (Math.abs(i * PITCH - cm.y) > 2000) continue;
    for (const k of Object.keys(E)) E[k] = []; const keep = E; station(i, t);
    c.save(); c.translate(0, i * PITCH);
    for (const f of E.clr) f(c); for (const f of E.cu) f(c); c.lineCap = 'round'; c.lineJoin = 'round'; for (const f of E.silk) f(c);
    lights.push([i, E.lt.slice()]); c.restore();
  }
  for (const [i, L] of lights) { c.save(); c.translate(0, i * PITCH); for (const f of L) f(c); c.restore(); }
  c.restore();
  post(c, t);
  CUR = null;
}
function post(c, t) {
  // đèn khoá ấm từ trái-trên (rất nhẹ), quét sáng B1, vignette chỉ ở mép
  c.save(); c.globalCompositeOperation = 'lighter'; const g = c.createRadialGradient(200, 100, 0, 200, 100, 1300); g.addColorStop(0, 'rgba(255,225,170,.05)'); g.addColorStop(1, 'rgba(255,225,170,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const sw = P(t, K.sweep0, K.sweep1 - K.sweep0); if (sw > 0 && sw < 1) { const y = lerp(250, 1350, sw); const gg = c.createLinearGradient(0, y - 120, 0, y + 120); gg.addColorStop(0, 'rgba(170,214,226,0)'); gg.addColorStop(.5, 'rgba(170,214,226,.10)'); gg.addColorStop(1, 'rgba(170,214,226,0)'); c.fillStyle = gg; c.fillRect(0, y - 120, W, 240); } c.restore();
  const v = c.createLinearGradient(0, 0, W, 0); v.addColorStop(0, 'rgba(0,10,6,.5)'); v.addColorStop(.07, 'rgba(0,10,6,0)'); v.addColorStop(.93, 'rgba(0,10,6,0)'); v.addColorStop(1, 'rgba(0,10,6,.5)'); c.fillStyle = v; c.fillRect(0, 0, W, H);
  const v2 = c.createLinearGradient(0, 0, 0, H); v2.addColorStop(0, 'rgba(0,10,6,.45)'); v2.addColorStop(.08, 'rgba(0,10,6,0)'); v2.addColorStop(.9, 'rgba(0,10,6,0)'); v2.addColorStop(1, 'rgba(0,10,6,.5)'); c.fillStyle = v2; c.fillRect(0, 0, W, H);
  subtitle(c, t);
}
const SUBS = []; function subtitle(c, t) {
  const cu = CUES.find(q => t >= q.t0 && t < q.t1); if (!cu) return;
  const lines = cu.text.split('\n'); let size = 40; c.font = `600 ${size}px BVP`; let wmax = Math.max(...lines.map(l => c.measureText(l).width)); if (wmax > 720) { size = Math.floor(40 * 720 / wmax); c.font = `600 ${size}px BVP`; wmax = Math.max(...lines.map(l => c.measureText(l).width)); }
  const lh = 52, h = lines.length * lh + 14, y1 = 1442, y0 = y1 - h, pw = wmax + 56, a = clamp((t - cu.t0) / .12) * clamp((cu.t1 - t) / .12);
  c.save(); c.globalAlpha = a; c.fillStyle = 'rgba(2,12,8,.84)'; const x0 = CX - pw / 2; c.beginPath(); c.roundRect(x0, y0, pw, h, 14); c.fill();
  c.fillStyle = SILK; c.textAlign = 'center'; c.textBaseline = 'alphabetic'; lines.forEach((l, k) => c.fillText(l, CX + (cu.beat === 9 ? -1.5 : 0), y0 + 7 + lh * (k + 1) - 14)); c.restore();
  if (CUR) BOXES.push({ id: 'sub', x0: CX - wmax / 2, x1: CX + wmax / 2, y0: y0, y1: y1, p: 1, a, ctr: CX, cap: size, text: lines.join(' / '), sub: 1 });
}
// ---------- render với motion blur 180° khi camera chạy ----------
function render(t) {
  const c0 = cam(t - .5 / FPS * .5), c1 = cam(t + .5 / FPS * .5), moving = Math.abs(c1.y - c0.y) > 1.5;
  if (!moving) { drawFrame(ctx, t); return; }
  const N = 18; for (let j = 0; j < N; j++) { drawFrame(fctx, t + ((j + .5) / N - .5) * .5 / FPS); actx.globalAlpha = 1 / (j + 1); actx.drawImage(fcv, 0, 0); }
  actx.globalAlpha = 1; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.drawImage(acv, 0, 0);
}
window.DUR = DUR; window.render = render; window.MOVING = t => { const a = cam(t - .02), b = cam(t + .02); return Math.abs(a.y - b.y) > .5; };
window.TEXTS = t => { drawFrame(fctx, t); return BOXES.map(b => ({ ...b })); };
const q = new URLSearchParams(location.search);
if (q.get('proof')) window.PROOF = true;
render(parseFloat(q.get('t') || '0')); window.READY = true;
