// main.js — EXP-06 "Một log debug làm đầy ổ cứng" (style ascii-crt = CRT ASCII Terminal), 1080×1920, 24 fps, Canvas 2D + WebGL2 CRT.
// Mọi hình là ký tự trên lưới (VT323). Lưới chính ô 18×36 px; mỗi cảnh chọn cỡ ô riêng (camera = cỡ chữ). window.render(t) thuần theo t;
// mọi mốc lấy từ timeline.json (K, cues) — không có số thời gian gõ tay ngoài các độ lệch ngắn quanh mốc.
// Trục x=540: cờ, tiêu đề, phụ đề, cụm hình, outro cùng trục. Vùng an toàn x 180–900, y 250–1470.
import { W, H, initTerm, glyph, text, inverse, cursor } from './term.js';
import { makeCRT } from './crt.js';

const out = document.getElementById('c');
const crt = makeCRT(out);
const mk = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; return c; };
const scene = mk(), part = mk();
const G0 = scene.getContext('2d'), G1 = part.getContext('2d');
let g = G0;
await initTerm();
const Q = new URLSearchParams(location.search);
const TLJ = await (await fetch('timeline.json')).json(), ONS = await (await fetch('onscreen.json')).json();
const K = TLJ.K, CUES = TLJ.cues.filter(c => c.burn), DUR = TLJ.dur;
const k = n => { if (!(n in K)) throw new Error('thiếu mốc ' + n); return K[n]; };

const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const seg = (t, a, b) => clamp((t - a) / (b - a));
const ss = t => { t = clamp(t); return t * t * (3 - 2 * t); };
const eo = t => 1 - Math.pow(1 - clamp(t), 3);
const lerp = (a, b, t) => a + (b - a) * t;
const hsh = (a, b = 0) => { const h = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return h - Math.floor(h); };
function begin(ctx) { ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1; ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); ctx.globalCompositeOperation = 'lighter'; }

// ───────── thời gian và sự kiện âm thanh
const EV = [], ev = (t, type, o = {}) => EV.push({ t: +t.toFixed(4), type, ...o });
const B = i => k('beat' + i), BE = i => k('beat' + i + '_end');
const T0 = [0, ...Array.from({ length: 15 }, (_, i) => B(i + 1))];      // T0[n] = bắt đầu nhịp n (T0[1] = lời bắt đầu, phim bắt đầu ở 0)
const SC = { 1: 0, 2: B(2), 3: B(3), 4: B(4), 5: B(5), 6: B(6), 7: B(7), 8: B(8), 9: B(9), 10: B(10), 11: B(11), 12: B(12), 13: B(13), 14: B(14), 15: B(15) };
const SCEND = n => n < 15 ? SC[n + 1] : DUR;
const COL = B(10);                          // đổi màu phosphor, đúng một lần, ở đầu nhịp 10 (không rút lại)
// Cắt điện ở nhịp 6: gập thành vạch rồi chấm, đen, rồi bật lại đúng lúc đọc ENOSPC
const tCut = k('b6_enospc') - .85, tOn = k('b6_enospc') - .1;

// ───────── bố cục (px). Lưới chính: ô 18×36, 40 cột từ x=180. Dải LOG: y 1290–1410. Cờ: y 250–283.
const CX = 540, AREA_Y0 = 310, AREA_Y1 = 1260;
const STRIP = { sep: 1296, l1: 1340, l2: 1384, cw: 18 };
const CAM = { s: 1, cx: CX, cy: 790 };
const BOXES = [];
let CH = 0, SA = 1;                         // CH: kênh màu của nội dung (0 hổ phách, 1 trắng-xanh lạnh); SA: độ sáng cảnh (vào cảnh)
let OFF = 0;                                   // dịch dọc cả cảnh để cụm hình nằm giữa vùng nội dung
const OFFS = { 9: 60, 10: 80, 11: 100, 12: 180, 13: 40 };
const Pm = (x, y, cw) => [CAM.cx + (x - CAM.cx) * CAM.s, CAM.cy + (y + OFF - CAM.cy) * CAM.s, cw * CAM.s];
const lc = (n, cw) => CX - n * cw / 2;       // x trái để chuỗi n ký tự nằm giữa trục
// put: một chuỗi chữ tại (x, y) góc trái trên, cỡ ô cw. grp: các hộp cùng nhóm được phép sát nhau (bảng, đoạn code, hai dòng của một câu).
function put(id, s, x, y, cw, o = {}) {
  const { a = 1, chan = CH, inv = false, grp = null, noreg = false } = o;
  if (!s || a * SA <= .01) return;
  const [X, Y, C] = Pm(x, y, cw), v = { ox: X, oy: Y, cw: C };
  if (inv) inverse(g, s, 0, 0, v, a * SA, chan); else text(g, s, 0, 0, v, a * SA, chan);
  if (noreg || g !== G1 && g !== G0) return;
  const lead = s.length - s.trimStart().length, tr = s.trimEnd().length;
  if (tr <= lead) return;
  BOXES.push({ id: id || s, text: s, grp, a: a * SA, px: C * 2.5, box: inv ? [X + lead * C, Y + .1 * C, X + tr * C, Y + 1.9 * C] : [X + lead * C, Y + (/[^\x00-\x7f]/.test(s) ? -.5 : .3) * C, X + tr * C, Y + 1.7 * C] });
}
function cur(x, y, cw, a = 1, chan = CH) { const [X, Y, C] = Pm(x, y, cw); cursor(g, 0, 0, { ox: X, oy: Y, cw: C }, a * SA, chan); }
const typedN = (t, t0, dt, n) => t < t0 ? 0 : Math.min(n, Math.floor((t - t0) / dt) + 1);
// gõ chuỗi s bắt đầu t0, dt giây/ký tự; trả về số ký tự đã gõ. o.cur: hiện con trỏ nháy sau khi gõ xong tới tCurEnd
function typed(id, s, x, y, cw, t, t0, dt, o = {}) {
  const n = typedN(t, t0, dt, s.length);
  if (n > 0) put(id, s.slice(0, n), x, y, cw, o);
  if (o.cur && t >= t0 && (n < s.length || t < (o.curEnd ?? 1e9))) { const blink = n < s.length || Math.floor((t - t0) / .5) % 2 === 0; if (blink) cur(x + n * cw, y, cw, .9, o.chan ?? CH); }
  return n;
}
function regType(s, t0, dt, type = 'tick') { for (let i = 0; i < s.length; i++) if (s[i] !== ' ') ev(t0 + i * dt, type); }
const bar = (n, w, f = '#', e = '.') => f.repeat(clamp(Math.round(n), 0, w)) + e.repeat(w - clamp(Math.round(n), 0, w));

// ───────── nội dung chữ (lấy nguyên từ script/onscreen.json)
const FLAG = 'Tình huống giả định / mô phỏng';
const TITLE1 = 'Một log debug', TITLE2 = 'làm đầy ổ cứng', NEWT = 'Log cần giới hạn';
const dbgB = ONS.dbg_b, infB = ONS.inf_b, rotB = ONS.rot_b, capB = ONS.cap_b, REQ = +ONS.req;
const DISK = '10 GB';

// ───────── cờ giả định (cố định suốt phim, kể cả outro) và dải LOG (phụ đề gõ từng từ)
function flag() {
  const s = ' '.repeat(5) + FLAG + ' '.repeat(5);                 // 40 cột, căn giữa trục
  const v = { ox: 180, oy: 264, cw: 18 };
  inverse(g, s, 0, 0, v, .92, 0);
  BOXES.push({ id: 'flag', text: FLAG, grp: null, a: 1, px: 45, box: [180, 254, 900, 298] });
}
const HOLDC = .05;
function strip(t) {
  if (Q.has('nosub')) return;
  const sepc = { ox: 180, oy: STRIP.sep, cw: 18 };
  text(g, '-'.repeat(17), 0, 0, sepc, .3, 0); text(g, '-'.repeat(17), 23, 0, sepc, .3, 0);
  inverse(g, ' LOG ', 17.5, 0, sepc, .85, 0);
  BOXES.push({ id: 'sub-tag', text: 'LOG', grp: 'substrip', a: 1, px: 45, box: [495, STRIP.sep + 4, 585, STRIP.sep + 33] });
  const c = CUES.filter(q => t >= q.t0 && t < q.t1 + HOLDC + .001).pop();
  if (!c) { const blink = t < B(15) ? (Math.floor(t / .5) % 2 === 0) : (t < DUR - .6 ? Math.floor(t / .5) % 2 === 0 : true); if (blink) cur(CX - 9, STRIP.l1, 18, .85, 0); return; }
  const lines = c.text.replace(/\u00a0/g, ' ').split('\n'), flat = lines.join(' ');
  // số ký tự đã gõ: mỗi từ bắt đầu ở c.wt[i] (mốc từ của lời đọc), gõ 35 ms/ký tự
  const words = flat.split(' '); let n = 0, pos = 0;
  words.forEach((w, i) => { const ws = c.wt[i]; if (t >= ws) n = pos + Math.min(w.length, Math.floor((t - ws) / .035) + 1); pos += w.length + 1; });
  let rem = n, curDone = false;
  lines.forEach((ln, i) => {
    const m = clamp(rem, 0, ln.length), y = i ? STRIP.l2 : STRIP.l1, x0 = lc(ln.length, 18);
    if (m > 0) put('sub' + i, ln.slice(0, m), x0, y, 18, { chan: 0, grp: 'substrip' });
    if (n < flat.length && !curDone && rem <= ln.length) { cur(x0 + m * 18, y, 18, .9, 0); curDone = true; }
    rem -= ln.length + 1;
  });
}

// ───────── log đang chạy (nhịp 1): các dòng từ research/code/log_growth_sim.py (rút gọn để vừa 40 cột)
function logLine(n) {
  const i = Math.floor(n / 5), j = n % 5;
  return [`DEBUG request start id=${i} method=GET`, `DEBUG cache lookup key=items:${i % 500}`, `DEBUG db query rows=${i % 20} took_ms=${3 + i % 7}`,
    `DEBUG serialize response bytes=${400 + i % 300}`, `INFO request done id=${i} status=200`][j];
}
const NLOG = t => 3000 + Math.floor(t * 14 + t * t * 2.4);

// ───────── các cảnh. Mỗi hàm vẽ nội dung (không gồm cờ và dải LOG)
const LVL = [['DEBUG', 10], ['INFO', 20], ['WARNING', 30], ['ERROR', 40]];
function levelTable(t, dim = [1, 1, 1, 1], invDebug = false, cw = 36) {
  const y0 = 400, pitch = 150, w = 19;
  LVL.forEach(([nm, v], i) => {
    const x = lc(w, cw), y = y0 + i * pitch, a = dim[i];
    const nameS = nm.padEnd(7), rest = ' ' + String(v) + ' ' + '#'.repeat(v / 5);
    if (i === 0 && invDebug) { put('lv-n' + i, nameS, x, y, cw, { inv: true, a, grp: 'tbl' }); put('lv-r' + i, ' '.repeat(7) + rest, x, y, cw, { a, grp: 'tbl' }); }
    else put('lv' + i, nameS + rest, x, y, cw, { a, grp: 'tbl' });
  });
}
function s1(t) {
  const cw = 36;
  put('t1', TITLE1, lc(TITLE1.length, cw), 350, cw, { grp: 'title' });
  put('t2', TITLE2, lc(TITLE2.length, cw), 422, cw, { grp: 'title' });
  put('h1', 'app.log', 180, 560, 18, { grp: 'hd' }); put('h2', 'ghi mỗi request', 900 - 15 * 18, 560, 18, { grp: 'hd' });
  const n = NLOG(t);
  for (let r = 0; r < 12; r++) { const idx = n - 11 + r, a = .38 + .62 * (r / 11); put('l' + r, logLine(idx).padEnd(0), 180, 620 + r * 36, 18, { a, grp: 'log', chan: 0 }); }
  const fill = lerp(.3, 1, ss(seg(t, 0, k('b1_day'))));
  put('d1', 'ổ ' + DISK, 180, 1110, 18, { grp: 'dk' });
  put('d2', '[' + bar(fill * 38, 38) + ']', 180, 1156, 18, { grp: 'dk' });
}
function s2(t, t0) {
  const ts = t - t0;
  const n = i => typedN(ts, .2 + i * .22, .02, 99) ? 1 : 0;
  levelTable(t, LVL.map((_, i) => 1 * (ts >= .15 + i * .2 ? 1 : 0)), ts > .75);
}
function s3(t, t0) {
  const cw = 36, tb = k('b3_bat'), moved = t >= tb - .05;
  const dim = [moved ? 1 : .32, moved ? 1 : .32, 1, 1];
  levelTable(t, dim, true, cw);
  const thrI = moved ? 0 : 2, mid = 400 + 150 * thrI - 39, x0 = lc(19, cw);
  put('thr', '-'.repeat(19), x0, mid - 36, cw, { a: .9, noreg: true });
  BOXES.push({ id: 'thr', text: '-', grp: 'tbl', a: 1, px: 90, box: [x0, mid - 8, x0 + 19 * cw, mid + 8] });
  put('md', 'Mặc định: WARNING', lc(17, 27), 960, 27, { a: ss(seg(t, t0 + .1, t0 + .4)) });
  const s = 'setLevel(DEBUG)', t1 = tb - 1.5;
  typed('lv', s, lc(s.length, cw), 1090, cw, t, t1, .06, { cur: true, curEnd: tb + .2 });
}
function s4(t, t0) {
  const cw = 27, ts = t - t0;
  put('h', 'Mô phỏng: ' + REQ + ' request', lc(23, cw), 480, cw);
  const a1 = ss(seg(ts, .05, .35)), tI = k('b4_inf');
  const dl = `DEBUG ${dbgB} (${ONS.dbg_mb})`, il = `INFO ${infB} (${ONS.inf_mb})`;
  put('dl', dl, lc(dl.length, cw), 640, cw, { a: a1 });
  const nd = Math.round(24 * eo(seg(t, k('b4_4mb') - .9, k('b4_4mb') + .2)));
  put('db', '#'.repeat(nd), lc(24, cw), 700, cw, { a: 1 });
  const a2 = ss(seg(t, tI - .6, tI - .3));
  put('il', il, lc(il.length, cw), 920, cw, { a: a2 });
  const ni = Math.round(Math.round(24 * ONS.inf_frac) * eo(seg(t, tI - .2, tI + .5)));
  put('ib', '#'.repeat(ni), lc(24, cw), 980, cw, { a: 1 });
}
const DAYS = ONS.days_exact;
function s5(t, t0, final = false) {
  const cw = 20, tt = k('b5_25');
  const p = final ? 1 : eo(seg(t, k('b5_trieu') + .4, tt + .3));
  const l1 = 'Giả định: ' + ONS.req_day + ' request/ngày,';
  put('a1', l1, lc(l1.length, cw), 420, cw, { grp: 'as', a: final ? 1 : ss(seg(t, t0 + .1, t0 + .4)) });
  const l2a = 'ổ ' + DISK, l2b = ' -> ' + ONS.days;
  const l2 = l2a + l2b;
  put('a2', l2a, lc(l2.length, cw), 480, cw, { grp: 'as', a: final ? 1 : ss(seg(t, k('b5_trieu') + .5, k('b5_trieu') + .8)) });
  if (final || t >= tt - .1) put('a3', l2b, lc(l2.length, cw) + l2a.length * cw, 480, cw, { grp: 'as', a: final ? 1 : ss(seg(t, tt - .1, tt + .2)) });
  const day = Math.min(25, Math.floor(p * DAYS + (p >= 1 ? .5 : 0)));
  const ds = 'ngày ' + String(final ? 25 : day).padStart(2, ' ');
  put('cnt', ds, lc(ds.length, 54), 580, 54);
  put('bar', '[' + bar(p * 38, 38) + ']', 180, 820, 18, { grp: 'bar' });
  put('c1', 'Chỉ tính log ứng dụng', lc(21, cw), 950, cw, { a: final ? 1 : ss(seg(t, tt + .5, tt + .8)) });
  if (final || t >= k('b5_do') - .1) put('gd', 'giả định', lc(8, 27), 1060, 27, { inv: true, a: final ? 1 : ss(seg(t, k('b5_do') - .1, k('b5_do') + .15)) });
}
// nhịp 6: cắt điện (gập thành vạch rồi chấm, đen) rồi bật lại ENOSPC; đẩy vào cỡ ô
function s6(t, t0) {
  const cw = 72, ts = t - tOn, s = .5 + .5 * eo(seg(t, tOn, tOn + .35));
  CAM.s = s; CAM.cy = 760;
  const e = 'ENOSPC';
  put('en', e, lc(e.length, cw), 600, cw, { inv: true, grp: 'enospc' });
  const m = 'No space left on device', m27 = 27;
  put('nm', m, lc(m.length, m27), 840, m27, { a: ss(seg(t, tOn + .3, tOn + .6)), grp: 'enospc2' });
  CAM.s = 1; CAM.cy = 790;
}
function s7(t, t0) {
  const cw = 18, tr = k('b7_trong'), te = k('b7_xong');
  put('m', 'Mô phỏng:', lc(9, 27), 340, 27, { a: ss(seg(t, t0 + .1, t0 + .5)), grp: 'm7' });
  const p = eo(seg(t, tr + .3, te - .1)), cnt = Math.round(p * REQ);
  const cs = (cnt === REQ ? '10000' : String(cnt)) + '/' + REQ;
  if (t >= tr - .1) put('c', cs, lc(11, 54), 440, 54, { a: ss(seg(t, tr - .1, tr + .2)) });
  if (t >= tr + .5) put('rq', 'request chạy hết', lc(16, 27), 560, 27, { a: ss(seg(t, tr + .5, tr + .8)) });
  // lưới 20×5: mỗi ô = 100 request
  const cells = Math.round(p * 100);
  for (let r = 0; r < 5; r++) { let row = ''; for (let c = 0; c < 20; c++) row += (r * 20 + c) < cells ? '#' : '.'; put('g' + r, row, lc(20, 27), 680 + r * 54, 27, { grp: 'grid', a: t >= tr - .1 ? 1 : .35 }); }
  // buffer stderr cuộn
  const nl = Math.floor((t - t0) * 7);
  for (let r = 0; r < 5; r++) { const idx = nl - 4 + r; if (idx < 0) continue; put('e' + r, 'Logging error -> stderr', lc(23, 18), 1010 + r * 36, 18, { a: .35 + .65 * (r / 4), grp: 'err' }); }
}
function s8(t, t0) {
  const cw = 20, Y = 110, ts = t - t0;
  const xl = 180, xa = 520, xb = 680;
  const y1 = 580 + Y, y2 = 700 + Y, top = 500 + Y;
  const tf = k('b8_file'), td = k('b8_dl'), te = k('b8_en');
  put('c', 'cùng ổ', xb + (11 * cw - 6 * cw) / 2, top - 60, cw, { a: ss(seg(t, t0 + .1, t0 + .5)) });
  const bx = ['+---------+', '|         |', '|         |', t >= te - .1 ? '| ENOSPC  |' : '|         |', '|         |', '|         |', '|         |', '+---------+'];
  bx.forEach((r, i) => put('bx' + i, r, xb, top + i * 40, cw, { grp: 'box', a: ss(seg(t, t0 + .1, t0 + .5)) }));
  put('f1', 'ghi file', xl, y1, cw, { a: ss(seg(t, tf - .1, tf + .15)), grp: 'lab1' });
  put('f2', 'ghi dữ liệu khác', xl, y2, cw, { a: ss(seg(t, td - .1, td + .15)), grp: 'lab2' });
  const n1 = Math.round(7 * eo(seg(t, tf + .1, tf + .6))), n2 = Math.round(7 * eo(seg(t, td + .1, td + .6)));
  put('ar1', '-'.repeat(Math.max(0, n1 - 1)) + (n1 ? '>' : ''), xa, y1, cw, { grp: 'ar1' });
  put('ar2', '-'.repeat(Math.max(0, n2 - 1)) + (n2 ? '>' : ''), xa, y2, cw, { grp: 'ar2' });
  const s1_ = 'Dịch vụ dừng ra sao', s2_ = 'là giả định.';
  const tg = k('b8_gd');
  typed('g1', s1_, lc(s1_.length, 27), 960 + Y, 27, t, tg - .9, .03, { grp: 'gd' });
  typed('g2', s2_, lc(s2_.length, 27), 1040 + Y, 27, t, tg - .1, .04, { grp: 'gd' });
}
function s9(t, t0) {
  const cw = 27, tp = k('b9_prod'), tx = k('b9_xoay'), td = k('b9_docs');
  const a = 'DEBUG ở production', b = 'không xoay vòng';
  typed('c1', a, lc(a.length, cw), 360, cw, t, tp - .2, .03);
  if (t >= tx - .15) { put('pl', '+', lc(1, cw), 440, cw, { a: ss(seg(t, tx - .15, tx)) }); typed('c2', b, lc(b.length, cw), 520, cw, t, tx - .1, .03); }
  const tg = tx + .6;
  if (t >= tg) { put('v1', '|', lc(1, cw), 610, cw, { grp: 'v', a: ss(seg(t, tg, tg + .15)) }); put('v2', 'v', lc(1, cw), 664, cw, { grp: 'v', a: ss(seg(t, tg + .1, tg + .25)) }); }
  put('al', 'app.log', 180, 750, 18, { a: ss(seg(t, tg, tg + .3)) });
  const n = Math.round(40 * eo(seg(t, tg + .1, td + 1.1)));
  put('ab', '#'.repeat(n), 180, 810, 18);
  const q = 'By default, the file grows indefinitely', q2 = '(docs RotatingFileHandler)';
  typed('q', q, lc(q.length, 18), 940, 18, t, td - .1, .028, { grp: 'q' });
  if (t >= td + 1.1) put('q2', q2, lc(q2.length, 18), 1010, 18, { a: .7 * ss(seg(t, td + 1.1, td + 1.4)) });
}
function s10(t, t0) {
  const cw = 30, tm = k('b10_max'), tb = k('b10_backup'), tz = k('b10_bang');
  const L = ['RotatingFileHandler(', '    path,', '    maxBytes=200_000,', '    backupCount=3)'];
  const x0 = 540 - 21 * cw / 2, y0 = 470;
  const tt = t0 + .25;
  L.forEach((ln, i) => {
    const tl = tt + i * .5, n = typedN(t, tl, .022, ln.length); if (!n) return;
    const s = ln.slice(0, n), y = y0 + i * 60;
    const hi = (i === 2 && t >= tm - .1) ? [4, 12] : (i === 3 && t >= tb - .1) ? [4, 15] : null;
    if (hi && n > hi[0]) {
      put('cd' + i + 'a', s.slice(0, hi[0]), x0, y, cw, { grp: 'code' });
      put('cd' + i + 'b', s.slice(hi[0], hi[1]), x0 + hi[0] * cw, y, cw, { inv: true, grp: 'code' });
      put('cd' + i + 'c', s.slice(hi[1]), x0 + hi[1] * cw, y, cw, { grp: 'code' });
    } else put('cd' + i, s, x0, y, cw, { grp: 'code' });
  });
  const r1 = 'maxBytes hoặc backupCount = 0', r2 = '-> không xoay vòng';
  typed('r1', r1, lc(r1.length, 20), 860, 20, t, tz - 1.6, .025, { grp: 'rule' });
  typed('r2', r2, lc(r1.length, 20), 904, 20, t, tz - .1, .03, { grp: 'rule' });
}
function s11(t, t0) {
  const cw = 27, ts = t - t0, t6 = k('b11_06');
  put('f', 'app.log, .1, .2, .3', lc(19, cw), 440, cw, { a: ss(seg(ts, .1, .4)) });
  const s = rotB + ' ≤ ' + capB; put('s', s, lc(s.length, cw), 560, cw, { a: ss(seg(ts, .35, .65)) });
  const nr = Math.round(Math.round(24 * ONS.rot_frac) * eo(seg(t, t6 - .5, t6 + .3))), nc = Math.round(24 * ONS.cap_frac);
  put('rb', '#'.repeat(nr), lc(24, cw), 700, cw);
  put('cp', '|', lc(24, cw) + nc * cw, 700, cw, { a: ss(seg(t, t6 - .5, t6)) });
  put('rl', ONS.rot_mb, lc(24, cw) + (nc + 2) * cw, 700, cw, { a: ss(seg(t, t6 - .2, t6 + .1)) });
  const tv = k('beat11') + 2.2, sv = 'so với ' + dbgB;
  put('v', sv, lc(sv.length, cw), 840, cw, { a: ss(seg(t, tv, tv + .3)) });
  put('vb', '#'.repeat(Math.round(24 * eo(seg(t, tv, tv + .6)))), lc(24, cw), 900, cw);
}
function s12(t, t0) {
  const ts = t - t0, tc = k('b12_canh');
  const h = 'Cảnh báo khi dung lượng sắp hết';
  typed('h', h, lc(h.length, 20), 420, 20, t, tc - .1, .03);
  const p = lerp(.55, .8, eo(seg(t, t0, t0 + 2.2)));
  put('bar', '[' + bar(p * 38, 38) + ']', 180, 800, 18, { grp: 'bar' });
  const tw = t0 + 1.3, w = 'WARNING: disk space low';
  if (t >= tw) put('w', w, lc(w.length, 27), 560, 27, { inv: true, a: ss(seg(t, tw, tw + .12)) });
  const dc = '(ví dụ trong docs Python)';
  if (t >= tw + .4) put('wd', dc, lc(dc.length, 18), 660, 18, { a: .7 * ss(seg(t, tw + .4, tw + .7)) });
  if (t >= tw) { const bl = Math.floor((t - tw) / .45) % 2 === 0; if (bl) cur(180 + (Math.round(p * 38) + 2) * 18, 800, 18, .85); }
}
function s13(t, t0) {
  const cw = 27, ts = t - t0;
  const hd = 'Không ghi thẳng:'; typed('hd', hd, lc(hd.length, cw), 340, cw, t, t0 + .15, .03);
  const items = [['mật khẩu', k('b13_matkhau')], ['token', k('b13_token')], ['dữ liệu cá nhân', k('b13_dl')]];
  const w = 4 + 15, x = lc(w, cw);
  items.forEach(([s, ti], i) => {
    const y = 440 + i * 80, on = t >= ti - .05;
    put('it' + i, (on ? '[x] ' : '[ ] ') + s, x, y, cw, { a: ss(seg(t, t0 + .35 + i * .1, t0 + .6 + i * .1)) });
  });
  const tp = k('b13_part'), a = ss(seg(t, tp - 1.0, tp - .6)), cw2 = 18;
  const L = ['+---------------+', '| hệ điều hành  |', '+---------------+'], R = ['+---------------+', '|      log      |', '+---------------+'];
  const gx = 540 - 48 / 2 - 17 * cw2;
  L.forEach((r, i) => put('bl' + i, r, 180, 820 + i * 36, cw2, { a, grp: 'bl' }));
  R.forEach((r, i) => put('br' + i, r, 900 - 17 * cw2, 820 + i * 36, cw2, { a, grp: 'br' }));
  const c1 = 'Log ở partition tách khỏi', c2 = 'hệ điều hành (OWASP)';
  typed('c1', c1, lc(c1.length, cw2), 980, cw2, t, tp - .9, .03, { grp: 'cap' });
  typed('c2', c2, lc(c2.length, cw2), 1016, cw2, t, tp - .1, .03, { grp: 'cap' });
}
function s14(t, t0) {
  const cw = 36, ts = t - t0, th = k('b14_hay');
  // camera: thu ra (cỡ ô 1,3× → 1×) trong 0,7 s đầu
  CAM.s = lerp(1.3, 1, eo(seg(ts, 0, .7))); CAM.cy = 560;
  const tb0 = th - 1.55, old = TITLE1 + TITLE2, left = old.length - Math.round(old.length * ss(seg(t, tb0, tb0 + .8)));   // phím lùi xoá hai dòng
  if (left > 0) {
    const l1 = old.slice(0, Math.min(TITLE1.length, left)), l2 = old.slice(TITLE1.length, Math.max(TITLE1.length, left));
    if (l1) put('t1', l1, lc(TITLE1.length, cw), 350, cw, { grp: 'title' });
    if (l2) put('t2', l2, lc(TITLE2.length, cw), 422, cw, { grp: 'title' });
  }
  const tn0 = th - .3;
  if (left <= 0) typed('nt', NEWT, lc(NEWT.length, cw), 400, cw, t, tn0, .075, { cur: true, curEnd: DUR });
  CAM.s = 1; CAM.cy = 790;
  const ta = k('beat14') + 2.0;
  const S = ['Số liệu: mô phỏng', 'research/code/log_growth_sim.py', 'docs Python: logging, logging.handlers', 'OWASP Logging Cheat Sheet'];
  S.forEach((ln, i) => put('src' + i, ln, lc(ln.length, 18), 760 + i * 36, 18, { grp: 'src', a: .7 * ss(seg(t, ta + i * .2, ta + .25 + i * .2)) }));
  const sn = 'Tình huống giả định, số liệu từ mô phỏng';
  put('sn', sn, lc(sn.length, 18), 1080, 18, { a: ss(seg(t, ta + .8, ta + 1.1)) });
}
function sOut(t, t0) {
  const cw = 27, o1 = 'Follow kênh và ấn thích', o2 = 'để không bỏ lỡ video mới!';
  typed('o1', o1, lc(o1.length, cw), 520, cw, t, t0 + .05, .045, { grp: 'out' });
  typed('o2', o2, lc(o2.length, cw), 592, cw, t, t0 + .05 + o1.length * .045 + .1, .045, { grp: 'out' });
  const tl = 'Giọng đọc tạo bằng TTS (AI)', ta = k('beat15') + 1.0;
  put('tts', tl, lc(tl.length, 20), 800, 20, { a: ss(seg(t, ta, ta + .3)) });
  if (t >= ta + .3) { if (t < DUR - .8 ? Math.floor((t - ta) / .5) % 2 === 0 : true) cur(lc(tl.length, 20) + tl.length * 20 + 6, 800, 20, .9); }
}

// ───────── sự kiện âm thanh (khai báo tĩnh, một lần)
for (let t = .1; t < SC[2] - .3; t += .22) ev(t, 'tick');
for (let n = 2; n <= 15; n++) ev(SC[n], 'relay');
ev(B(3) - .5, 'key'); { const s = 'setLevel(DEBUG)', t1 = k('b3_bat') - 1.5; regType(s, t1, .06, 'key'); ev(t1 + s.length * .06 + .1, 'enter'); ev(k('b3_bat') - .05, 'chirp'); }
ev(k('b4_4mb') - .9, 'swell'); ev(k('b4_inf') - .2, 'swell');
{ const t1 = k('b5_trieu') + .4, t2 = k('b5_25') + .3; for (let t = t1; t < t2; t += .26) ev(t, 'chirp'); }
ev(tCut, 'cut'); ev(tOn, 'degauss'); ev(k('b6_enospc'), 'err');
for (let t = k('b7_trong') + .3; t < k('b7_xong') - .1; t += .3) ev(t, 'chirp');
ev(k('b7_xong'), 'bel');
ev(k('b8_file') + .1, 'swell'); ev(k('b8_dl') + .1, 'swell'); ev(k('b8_en'), 'err2');
regType('DEBUG ở production', k('b9_prod') - .2, .03); regType('không xoay vòng', k('b9_xoay') - .1, .03);
regType('By default, the file grows indefinitely', k('b9_docs') - .1, .028);
ev(COL, 'chord');
{ const L = ['RotatingFileHandler(', '    path,', '    maxBytes=200_000,', '    backupCount=3)']; L.forEach((ln, i) => regType(ln, SC[10] + .25 + i * .5, .022)); }
ev(k('b12_canh') - .1, 'tick'); ev(SC[12] + 1.3, 'bel');
for (let i = 0; i < 3; i++) ev(k(['b13_matkhau', 'b13_token', 'b13_dl'][i]), 'relay');
{ const th = k('b14_hay'); regType(NEWT, th - .25, .075, 'key'); for (let i = 0; i < 27; i++) ev(th - 1.55 + i * .03, 'key'); }
regType('Follow kênh và ấn thích', SC[15] + .05, .045);

// ───────── phụ đề (SRT) — dùng timeline.json
const SUBS = TLJ.cues.map(c => ({ t0: c.t0, t1: c.t1, text: c.text }));

// ───────── điều phối
const PANS = [[SC[14], SC[14] + .7], [tCut, tOn + .4]];       // chuyển cảnh/đẩy–thu: hộp chữ được phép ngoài vùng
function drawContent(t) {
  CAM.s = 1; CAM.cy = 790; SA = 1; CH = t >= COL ? 1 : 0;
  const n = SC[15] <= t ? 15 : [14, 13, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1].find(i => t >= SC[i]);
  const t0 = SC[n]; OFF = OFFS[n] || 0;
  SA = (n === 1 || (n === 6 && t < tOn)) ? 1 : clamp(.35 + .65 * seg(t, t0, t0 + .12), 0, 1);       // vào cảnh: xoá màn hình rồi vẽ lại
  if (n === 1) s1(t);
  else if (n === 2) s2(t, t0); else if (n === 3) s3(t, t0); else if (n === 4) s4(t, t0);
  else if (n === 5) s5(t, t0);
  else if (n === 6) { if (t < tOn) s5(t, t0, true); else s6(t, t0); }
  else if (n === 7) s7(t, t0); else if (n === 8) s8(t, t0); else if (n === 9) s9(t, t0); else if (n === 10) s10(t, t0);
  else if (n === 11) s11(t, t0); else if (n === 12) s12(t, t0); else if (n === 13) s13(t, t0); else if (n === 14) s14(t, t0);
  else sOut(t, t0);
}
function film(t) {
  BOXES.length = 0; begin(G0);
  // nội dung vẽ vào canvas phụ rồi ghép (để gập thành vạch/chấm khi cắt điện mà không đụng dải LOG)
  begin(G1); g = G1; drawContent(t); OFF = 0; g = G0;
  let sy = 1, sx = 1, glow = 0;
  if (t >= tCut && t < tOn) { const u = t - tCut; sy = Math.max(.004, 1 - ss(seg(u, 0, .28))); sx = u < .28 ? 1 : Math.max(.002, 1 - ss(seg(u, .28, .4))); glow = 1; if (u > .4) sx = sy = 0; }
  if (t >= tOn && t < tOn + .3) { const u = t - tOn; sx = ss(seg(u, 0, .12)) || .002; sy = Math.max(.004, ss(seg(u, .1, .3))); glow = 1; }
  if (t >= tCut && t < tOn + .3 && (sx === 0 || sy === 0)) { /* đen */ }
  else {
    const Y0 = 300, Hh = 970, my = Y0 + Hh / 2;
    g.globalCompositeOperation = 'lighter'; g.globalAlpha = 1;
    if (sx > 0 && sy > 0) g.drawImage(part, 0, Y0, W, Hh, CX - W * sx / 2, my - Hh * sy / 2, W * sx, Hh * sy);
    if (glow && sx > 0 && sy < .2) { g.fillStyle = '#ff8800'; g.globalAlpha = .9 * (1 - sy / .2); g.fillRect(CX - W * sx / 2, my - 2, W * sx, 4); g.globalAlpha = 1; }
  }
  // BOXES của nội dung: nếu đang gập thì bỏ (chữ không đọc được lúc đó, đã khai trong PANS)
  flag(); strip(t);
  return { expo: 1 };
}
window.DUR = DUR; window.EV = EV.sort((a, b) => a.t - b.t); window.SUBS = SUBS; window.PANS = PANS;
window.BOXES = () => BOXES.map(b => ({ ...b }));
window.render = t => {
  const P = film(t);
  crt.render(scene, Math.round(t * 24), { curv: .04, ...P });
};
window.READY = true;
