// film.js — SEC-01 "SQL Injection xảy ra như thế nào?" · CRT ASCII Terminal (ascii-crt), 1080×1920, 24 fps.
// Mọi thứ trên hình là một glyph đơn cách đặt trên lưới ô (JetBrains Mono, OFL, đủ dấu tiếng Việt). render(t) là hàm thuần của t.
// Mọi mốc thời gian lấy từ timeline.json (tools/prepare.py: từ-trong-lời thật của Whisper). Chuỗi code/kết quả trên màn hình = đúng output của research/code/demo.py.
// Quy ước màu: kênh R = hổ phách (lệnh / cấu trúc / chữ của chương trình), kênh G = màu thứ hai (xanh băng) = "dữ liệu người dùng" — bật đúng MỘT lần (nhịp 4), không tắt.
import { makeCRT } from './crt.js';

const W = 1080, H = 1920, CX = 540;
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const seg = (t, a, b) => clamp((t - a) / (b - a));
const ss = t => { t = clamp(t); return t * t * (3 - 2 * t); };
const eio = t => { t = clamp(t); return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
const lerp = (a, b, t) => a + (b - a) * t;
const hsh = (a, b = 0) => { let h = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return h - Math.floor(h); };
const TAU = .12;                                   // phosphor P3 afterglow (STYLE §2)
const ATTR = { d: { a: .45, w: 400 }, n: { a: .74, w: 500 }, b: { a: 1, w: 700 } };   // dim / normal / bold

let T, K, CUES;
let G = [], BLK = [], CUR = [], EVL = [], LINES = [], SCR = {};
export const dur = () => T.dur;
export const buildEvents = () => EVL.slice().sort((a, b) => a.t - b.t);
export const subs = () => CUES.map(c => ({ t0: c.t0, t1: c.t1, text: c.text.replace(/ /g, ' ') }));
export function texts(t) { return LINES.filter(l => t >= l.t0 && t < l.t1).map(l => ({ id: l.id, text: l.text, x0: l.x0, y0: l.y0, x1: l.x1, y1: l.y1 })); }
const ev = (t, type, o = {}) => EVL.push({ t: +t.toFixed(4), type, ...o });

// ───────── đo nét mực để căn tâm x=540 (không dùng ô ký tự) ─────────
const mc = document.createElement('canvas').getContext('2d');
function ink(str, cw, w = 500) {                   // [trái, phải] của nét mực so với mép trái ô đầu tiên
  mc.font = `${w} ${cw / .6}px JBMono`; mc.textAlign = 'left';
  let i0 = 0; while (str[i0] === ' ') i0++; let i1 = str.length - 1; while (str[i1] === ' ') i1--;
  const a = mc.measureText(str[i0]), b = mc.measureText(str[i1]);
  return [i0 * cw - a.actualBoundingBoxLeft, i1 * cw + b.actualBoundingBoxRight];
}
function centerX0(lines, cw, w = 500) {
  let lo = 1e9, hi = -1e9;
  for (const s of lines) { if (!s.trim()) continue; const [l, r] = ink(s, cw, w); lo = Math.min(lo, l); hi = Math.max(hi, r); }
  return CX - (lo + hi) / 2;
}

// ───────── màn hình (một lưới) ─────────
class Scr {
  constructor(id, { cw, y0, lines, x0, cam = null, fixed = false }) {
    this.id = id; this.cw = cw; this.rh = 2 * cw; this.y0 = y0; this.x0 = x0 ?? centerX0(lines, cw); this.cam = cam; this.fixed = fixed; SCR[id] = this;
  }
  X(c) { return this.x0 + c * this.cw; }
  Y(r) { return this.y0 + r * this.rh; }
  /** gõ một chuỗi; o: {dt, times, at:'d'|'n'|'b', chan, flash, snd:'key'|'mk'|'out'|null, cols:[[a,b,chan]] màu từng đoạn, black} trả về mảng glyph */
  put(str, col, row, t0, o = {}) {
    const { dt = .03, times = null, at = 'n', chan = 0, flash = 1, snd = 'mk', cols = [], black = false, id = null } = o;
    const gl = []; let tt = t0, k = 0;
    for (let i = 0; i < str.length; i++) {
      const ti = times ? times[i] : t0 + i * dt;
      const ch = str[i];
      const g = { ch, x: this.X(col + i), y: this.Y(row), cw: this.cw, t0: ti, t1: Infinity, chan, at, flash, sc: this, black, pulses: [], ti: null, tc: null, i };
      for (const [a, b, c] of cols) if (i >= a && i < b) g.chan = c;
      if (ch !== ' ' || true) gl.push(g);
      if (snd && (snd !== 'out' || k % 2 === 0)) ev(ti, snd, ch === ' ' ? { sp: 1 } : {});
      k++;
    }
    G.push(...gl);
    const first = times ? times[0] : t0, last = times ? times[str.length - 1] : t0 + str.length * dt;
    LINES.push({ id: id || `${this.id}:${row}:${col}:${str.slice(0, 8)}`, text: str.trim(), t0: first, t1: Infinity, x0: this.X(col), y0: this.Y(row), x1: this.X(col + str.length), y1: this.Y(row) + this.rh, sc: this, g: gl });
    return gl;
  }
  /** xoá cả màn hình (hard redraw) tại t: mọi glyph còn sống tắt dần theo afterglow */
  clear(t) { for (const g of G) if (g.sc === this && g.t1 === Infinity) g.t1 = t; for (const b of BLK) if (b.sc === this && b.t1 === Infinity) b.t1 = t; for (const l of LINES) if (l.sc === this && l.t1 === Infinity) l.t1 = t; for (const c of CUR) if (c.sc === this && c.t1 === Infinity) c.t1 = t; }
  /** con trỏ theo chữ đang gõ: sau mỗi glyph, cột kế tiếp; extra = [[t,col,row],…] chen thêm */
  follow(t0, extra = [], o = {}) {
    const gs = G.filter(g => g.sc === this && !g.fly && !g.black).sort((a, b) => a.t0 - b.t0);
    const keys = [[t0, 0, 0], ...gs.map(g => [g.t0 + .001, Math.round((g.x - this.x0) / this.cw) + 1, Math.round((g.y - this.y0) / this.rh)]), ...extra].sort((a, b) => a[0] - b[0]);
    return this.cursor(keys, t0, o);
  }
  block(col, row, n, t0, o = {}) { const b = { x: this.X(col), y: this.Y(row) + this.cw * .1, w: n * this.cw, h: this.cw * 1.8, t0, t1: Infinity, chan: o.chan || 0, a: o.a ?? .95, sc: this }; BLK.push(b); return b; }
  cursor(keys, t0, o = {}) { const c = { sc: this, keys, t0, t1: Infinity, solid: o.solid ?? null, period: .6 }; CUR.push(c); return c; }
}
function lockCells(open, cols = 20, rows = 8) {   // ổ khoá vẽ bằng mật độ glyph: "âm bản" xám căn đúng lưới, trung bình theo ô, chọn glyph theo độ phủ mực
  const sx = 6, sy = 12, w = cols * sx, h = rows * sy;
  const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d', { willReadFrequently: true });
  x.fillStyle = '#000'; x.fillRect(0, 0, w, h); x.fillStyle = '#fff'; x.strokeStyle = '#fff'; x.lineJoin = 'round';
  const cx = w / 2, by = 50, bh = 44, bw = 76;
  x.beginPath(); x.roundRect(cx - bw / 2, by, bw, bh, 5); x.fill();
  x.lineWidth = 10; x.beginPath();
  const r = 21;
  if (!open) { x.moveTo(cx - r, by + 6); x.lineTo(cx - r, 32); x.arc(cx, 32, r, Math.PI, 2 * Math.PI); x.lineTo(cx + r, by + 6); }
  else { x.moveTo(cx - r, by + 6); x.lineTo(cx - r, 16); x.arc(cx, 16, r, Math.PI, 2 * Math.PI); x.lineTo(cx + r, by - 20); }
  x.stroke();
  x.fillStyle = '#000'; x.beginPath(); x.arc(cx, by + 17, 6.5, 0, 2 * Math.PI); x.fill(); x.fillRect(cx - 3, by + 17, 6, 19);
  const d = x.getImageData(0, 0, w, h).data, out = [];
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    let sum = 0; for (let v = 0; v < sy; v++) for (let u = 0; u < sx; u++) sum += d[((j * sy + v) * w + i * sx + u) * 4];
    const cov = sum / 255 / (sx * sy);
    const ch = cov > .8 ? '#' : cov > .55 ? '+' : cov > .3 ? ':' : cov > .12 ? '.' : null;
    if (ch) out.push({ i, j, ch, at: cov > .8 ? 'b' : cov > .55 ? 'n' : 'd', k: ch + i + ',' + j });
  }
  return out;
}
const allT1 = (t1, gl) => gl.forEach(g => g.t1 = t1);
const lin = (n, t0, dt) => Array.from({ length: n }, (_, i) => t0 + i * dt);

// ═════════════════════════ dựng phim ═════════════════════════
function build() {
  G = []; BLK = []; CUR = []; EVL = []; LINES = []; SCR = {};
  const D = T.dur;
  const BEAT = 60 / T.bpm, BAR = 4 * BEAT;
  const k = n => K[n];

  // ── thanh trạng thái (cố định mọi cảnh): nhãn "dữ liệu mô phỏng" ──
  const BAR_TXT = 'Demo · dữ liệu mô phỏng';
  const bar = new Scr('bar', { cw: 24, y0: 264, lines: [BAR_TXT], fixed: true });
  BLK.push({ x: 189, y: 262, w: 702, h: 52, t0: -9, t1: Infinity, chan: 0, a: .9, sc: bar });
  const barG = bar.put(BAR_TXT, 0, 0, -9, { snd: null, black: true, flash: 0, id: 'bar' });
  for (const g of barG) g.pulses.push([k('b1_du'), .6, .35]);

  // ổ khoá bằng glyph: đặt tại LK (cw 22, 20×8 ô, y 890–1242, tâm x=540). openA/openB: trạng thái trước/sau; tSwap: lúc đổi (nếu có)
  const LK = (id) => new Scr(id, { cw: 22, y0: 890, x0: CX - 220 });
  function lockPut(S, cellsA, tA, cellsB, tB, o = {}) {      // cellsA hiện từ tA; tại tB đổi sang cellsB (chỉ ô khác nhau thay đổi)
    const dt = o.rowDt ?? 0; const mapB = cellsB ? new Map(cellsB.map(c => [c.k, c])) : null, mapA = new Map(cellsA.map(c => [c.k, c]));
    for (const c of cellsA) {
      const keep = mapB && mapB.has(c.k);
      const g = S.put(c.ch, c.i, c.j, tA + c.j * dt, { dt: 1, at: c.at, snd: null, flash: o.flash ?? 0, id: null }); LINES.pop();
      if (mapB && !keep) g.forEach(q => q.t1 = tB);
    }
    if (cellsB) for (const c of cellsB) if (!mapA.has(c.k)) { const g = S.put(c.ch, c.i, c.j, tB, { dt: 1, at: c.at, snd: null, flash: 1.3 }); LINES.pop(); }
  }
  const LK_C = lockCells(false), LK_O = lockCells(true);

  // ═══ S1 · hook (0–8,86): màn hình đã đầy đủ ngay frame 0 ═══
  const L1 = ['$ python3 demo.py', 'login_vulnerable', '- password="\' OR \'1\'=\'1"', '  -> True'];
  const S1 = new Scr('S1', { cw: 26, y0: 352, lines: L1 });
  S1.put(L1[0], 0, 0, -9, { snd: null, at: 'd', flash: 0 });
  S1.put(L1[1], 0, 1, -9, { snd: null, flash: 0 });
  S1.put(L1[2], 0, 2, -9, { snd: null, flash: 0 });
  const tr1 = S1.put(L1[3], 0, 3, -9, { snd: null, at: 'b', flash: 0 });
  for (const g of tr1) { g.pulses.push([k('b1_true'), .8, .9]); g.pulses.push([3.4, .6, .4]); }
  S1.put('$ ', 0, 4, -9, { snd: null, at: 'd', flash: 0 });
  S1.cursor([[-9, 2, 4]], -9);
  const TT = 'SQL Injection';
  const S1T = new Scr('S1T', { cw: 54, y0: 640, lines: [TT] });
  S1T.put(TT, 0, 0, k('b1_sql'), { dt: .1, at: 'b', snd: 'key', id: 'title' });
  S1T.put('═'.repeat(13), 0, 1, k('b1_sql') + 1.35, { dt: .012, at: 'd', snd: null, flash: 0 });
  S1T.cursor([[k('b1_sql'), 0, 0], ...lin(13, k('b1_sql'), .1).map((t, i) => [t + .001, i + 1, 0])], k('b1_sql')); CUR[CUR.length - 1].t1 = k('b1_sql') + 1.45;
  ev(k('b1_sql') + 1.35, 'enter');
  const S1L = LK('S1L'); lockPut(S1L, LK_O, -9, null, 0);
  const t_s2 = k('beat2'); S1.clear(t_s2); S1T.clear(t_s2); S1L.clear(t_s2); ev(t_s2, 'relay');

  // ═══ S2 · bảng giả + code f-string + hai lần chạy (8,86–18,68) ═══
  const C2 = ['# SAI: noi chuoi f-string', 'q = (f"SELECT * FROM users"', ' f" WHERE name = \'{n}\'"', ' f" AND password = \'{p}\'")', 'db.execute(q)'];
  const S2 = new Scr('S2', { cw: 26, y0: 352, lines: [...C2, '- password=\'s3cret\''] });
  S2.put('users · dữ liệu mô phỏng', 0, 0, k('b2_user'), { dt: .022, at: 'd', id: 'tbl-title' });
  S2.put('name  | password', 0, 1, k('b2_user') + .5, { dt: .014, snd: 'out' });
  const al = S2.put('alice | s3cret', 0, 2, k('b2_alice') - .15, { dt: .03, snd: 'out' });
  for (const g of al) if (g.i >= 8) g.pulses.push([k('b2_matkhau') + .0, .7, .7]);
  let tc = k('b2_code'); const codeG = [];
  C2.forEach((s, r) => { const gl = S2.put(s, 0, 4 + r, tc, { dt: .02, snd: 'mk', at: r === 0 ? 'd' : 'n' }); codeG.push(gl); tc += s.length * .02 + .12; });
  for (const gl of [codeG[2], codeG[3]]) { const s = gl.map(g => g.ch).join(''); for (const m of s.matchAll(/\{[np]\}/g)) for (let j = 0; j < 3; j++) gl[m.index + j].pulses.push([k('b2_fstr') - .25, .8, .7]); }
  S2.put('- password=\'s3cret\'', 0, 10, k('b2_nhap') - .2, { dt: .012, snd: 'out' });
  const t2 = S2.put('  -> True', 0, 11, k('b2_true'), { dt: .02, at: 'b', snd: 'out' }); t2.forEach(g => g.pulses.push([k('b2_true'), .5, .6]));
  S2.put('- password=\'wrong\'', 0, 12, k('b2_nhap2') - .1, { dt: .012, snd: 'out' });
  const f2 = S2.put('  -> False', 0, 13, k('b2_false'), { dt: .02, at: 'b', snd: 'out' }); f2.forEach(g => g.pulses.push([k('b2_false'), .5, .6]));
  S2.follow(k('beat2'), [[k('b2_false') + .5, 0, 14]]);
  const t_s3 = k('beat3'); S2.clear(t_s3); ev(t_s3, 'relay');

  // ═══ S3 · gõ chuỗi bằng tay (18,68–24,84) ═══
  const S3 = new Scr('S3', { cw: 27, y0: 470, lines: ['- password="\' OR \'1\'=\'1"'],
    cam: t => { const s = 1 + .06 * eio(seg(t, 19.4, 23.4)); const F = [CX, 600]; return { s, tx: F[0] * (1 - s), ty: F[1] * (1 - s) }; } });
  S3.put('SQLite trong bộ nhớ', 0, 0, t_s3 + .05, { dt: .022, at: 'd', id: 'sqlite' });
  S3.put('login_vulnerable', 0, 1, t_s3 + .3, { dt: .014, snd: 'out' });
  S3.put('- password=', 0, 2, t_s3 + .55, { dt: .014, snd: 'out' });
  const hum = [19.78, 20.02, 20.48, 20.66, 20.82, 21.28, 21.44, 21.56, 21.70, 21.86, 21.98, 22.10, 22.34];   // gõ tay: nhịp lệch, ngập ngừng trước dấu nháy
  const typed3 = S3.put('"\' OR \'1\'=\'1"', 11, 2, 0, { times: hum, snd: 'key', id: 'pw3' });
  const tEnter3 = k('b3_kq') - .02; ev(tEnter3, 'enter');
  const tr3 = S3.put('  -> True', 0, 3, k('b3_true') - .06, { dt: .03, at: 'b', snd: 'out' }); tr3.forEach(g => g.pulses.push([k('b3_true') - .06, .9, 1.1]));
  S3.follow(t_s3, [[tEnter3 + .02, 0, 3]]);
  const S3L = LK('S3L'); lockPut(S3L, LK_C, t_s3 + .5, LK_O, k('b3_true') - .06, { rowDt: .05 }); ev(k('b3_true') - .06, 'lock', { open: 1 }); ev(t_s3 + .5, 'lockc');
  const t_s4 = k('beat4'); S3.clear(t_s4 + .0); S3L.clear(t_s4); ev(t_s4 + .02, 'relay');

  // ═══ S4 · chuỗi SQL sau khi ghép: dữ liệu bị đọc thành lệnh (26,14–35,48) ═══
  const A1 = '... AND password = \'\'', A2 = '    OR \'1\'=\'1\'';
  const z0 = 27.30, z1 = 28.15, z2 = 28.78, z3 = 29.55, ZM = 30;
  const S4 = new Scr('S4', { cw: 33, y0: 540, lines: [A1, A2] });
  const Fq = [S4.X(20.5), S4.Y(0) + .30 * S4.rh], Aq = [CX, 860];   // tâm nét mực của dấu nháy nằm cao hơn tâm ô 0,2 hàng
  const pz = t => t < z2 ? ss(seg(t, z0, z1)) : 1 - ss(seg(t, z2, z3));
  S4.cam = t => { const p = pz(t), s = Math.exp(Math.log(ZM) * p); return { s, tx: Fq[0] * (1 - s) + (Aq[0] - Fq[0]) * p, ty: Fq[1] * (1 - s) + (Aq[1] - Fq[1]) * p, p }; };
  const g4a = S4.put(A1, 0, 0, t_s4 + .38, { dt: .016, snd: 'out' });
  const g4b = S4.put(A2, 0, 1, t_s4 + .85, { dt: .016, snd: 'out' });
  // phần do người dùng gõ: L1[20] và L2[4..12]; ô còn lại là của chương trình. Màu thứ hai bật ở tCol (đúng một lần).
  const tCol = k('b4_chuoi');
  const inputG = [g4a[20], ...g4b.slice(4, 13)];
  inputG.forEach(g => g.tc = tCol);
  const quote = g4a[20]; quote.quote = true;
  g4b.slice(4, 13).forEach(g => g.pulses.push([k('b4_or'), .9, .8]));
  // lật thành lệnh (inverse hổ phách), quét từ trái sang phải theo lời "hiểu thành câu lệnh"
  const flip = [g4a[20], ...g4b.slice(4, 13)];
  flip.forEach((g, i) => g.ti = k('b4_nobi') + .06 + i * (k('b4_lenh') + .1 - k('b4_nobi')) / flip.length);
  const lg1 = S4.put('dữ liệu', 0, 3, k('b4_dl') - .05, { dt: .04, chan: 1, at: 'b', snd: 'key', id: 'legend-dl' });
  const lgb = S4.block(17, 3, 4, k('b4_lenh') - .02, { a: .95 });
  S4.put('lệnh', 17, 3, k('b4_lenh') - .02, { dt: .04, at: 'b', snd: 'key', black: true, id: 'legend-lenh' });
  S4.cursor([[t_s4, 0, 0]], t_s4); CUR[CUR.length - 1].t1 = t_s4 + .3;
  ev(t_s4 + .02, 'relay'); ev(z0, 'push', { d: z1 - z0 }); ev(z2, 'pull', { d: z3 - z2 });
  ev(tCol, 'colour'); ev(k('b4_nobi') + .06, 'flip', { n: flip.length, d: k('b4_lenh') - k('b4_nobi') });
  const t_s5 = k('beat5'); S4.clear(t_s5); ev(t_s5, 'relay');

  // ═══ S5 · it's: lỗi cú pháp (35,48–44,14) ═══
  const SQ = '... AND password = \'it\'s\'';
  const S5 = new Scr('S5', { cw: 26, y0: 470, lines: [SQ, '     near "s": syntax error'] });
  const tErr = k('b5_loi') - .02;
  S5.cam = t => { const d = t - tErr; const a = d > 0 && d < .45 ? (1 - d / .45) : 0; return { s: 1, tx: (hsh(Math.round(t * 24), 1) - .5) * 16 * a, ty: (hsh(Math.round(t * 24), 2) - .5) * 8 * a }; };
  S5.put('login_vulnerable', 0, 0, t_s5 + .08, { dt: .014, snd: 'out' });
  S5.put('- password=', 0, 1, t_s5 + .35, { dt: .014, snd: 'out' });
  const h5 = [36.98, 37.14, 37.30, 37.58, 37.74, 37.88];
  S5.put('"it\'s"', 11, 1, 0, { times: h5, snd: 'key', cols: [[1, 5, 1]], id: 'pw5' }).forEach((g, i) => { if (i >= 1 && i <= 4) g.chan = 1; });
  const tEnter5 = 38.06; ev(tEnter5, 'enter');
  const g5 = S5.put(SQ, 0, 2, tEnter5 + .08, { dt: .012, snd: 'out' });
  g5.forEach(g => { if (g.i >= 20 && g.i <= 23) g.chan = 1; });
  const e1 = S5.block(0, 4, 22, tErr, { a: .95 });
  S5.put('  -> OperationalError:', 0, 4, tErr, { dt: .006, at: 'b', black: true, snd: null, id: 'err1' });
  S5.put('     near "s": syntax error', 0, 5, tErr + .2, { dt: .014, at: 'b', snd: 'out', id: 'err2' });
  ev(tErr, 'bel');
  // gãy đôi tại dấu nháy: dấu nháy giữa lật thành lệnh, nửa sau `s'` nhảy xuống một dòng (một lần chuyển rời rạc, đúng lưới)
  const tBrk = k('b5_dong') + .05;
  g5[22].ti = tBrk;
  for (const g of [g5[23], g5[24]]) { g.mv = [[tBrk + .28, g.x, g.y + S5.rh]]; }
  ev(tBrk, 'flip', { n: 1, d: .1 }); ev(tBrk + .28, 'snap');
  for (const g of g5.filter(g => g.i >= 20 && g.i <= 23)) g.pulses.push([k('b5_dl') + .05, .9, .55]);
  S5.follow(t_s5, [[tEnter5 + .02, 0, 3]]);
  CUR[CUR.length - 1].solid = tErr + .6;
  const t_s6 = k('beat6'); S5.clear(t_s6); ev(t_s6, 'degauss');

  // ═══ S6 · tham số hoá (44,14–52,44) ═══
  const C6 = ['# DUNG: tham so hoa', 'q = ("SELECT * FROM users"', ' " WHERE name = ?"', ' " AND password = ?")', 'db.execute(q, (n, p))'];
  const S6 = new Scr('S6', { cw: 26, y0: 470, lines: C6 });
  const tr = [t_s6 + .38, t_s6 + 1.0, k('b6_sua') + .05, k('b6_hoi') + .45, k('b6_roi') - .05];
  const g6 = C6.map((s, r) => S6.put(s, 0, r, tr[r], { dt: .026, snd: 'mk', at: r === 0 ? 'd' : 'n' }));
  const q1 = g6[2][g6[2].length - 2], q2 = g6[3][C6[3].indexOf('?')];
  for (const [g, tq] of [[q1, k('b6_hoi')], [q2, k('b6_hoi') + .5]]) { g.ti = tq; g.pulses.push([tq, .8, .5]); }
  g6[4].forEach(g => { if (g.i >= 14 && g.i <= 19) { g.chan = 1; g.pulses.push([k('b6_doi'), 1.1, .7]); } });
  S6.follow(t_s6 + .02);
  ev(k('b6_hoi'), 'mark'); ev(k('b6_hoi') + .5, 'mark'); ev(k('b6_doi'), 'markd');
  const t_s7 = k('beat7'); S6.clear(t_s7); ev(t_s7, 'relay');

  // ═══ S7 · chạy lại: False (vang vọng frame 0), rồi hai cột cấu trúc / giá trị (52,44–61,94) ═══
  const L7 = ['$ python3 demo.py', 'login_safe', '- password="\' OR \'1\'=\'1"', '  -> False'];
  const S7 = new Scr('S7', { cw: 26, y0: 352, lines: L7 });
  S7.put(L7[0], 0, 0, t_s7 + .06, { dt: .01, at: 'd', snd: 'out' });
  S7.put(L7[1], 0, 1, t_s7 + .28, { dt: .014, snd: 'out' });
  const p7 = S7.put(L7[2], 0, 2, k('b7_chay') + .25, { dt: .016, snd: 'out' });
  p7.forEach(g => { if (g.i >= 12 && g.i <= 22) g.chan = 1; });
  const f7 = S7.put(L7[3], 0, 3, k('b7_false'), { dt: .03, at: 'b', snd: 'out' }); f7.forEach(g => g.pulses.push([k('b7_false'), 1.0, 1.0]));
  S7.put('$ ', 0, 4, k('b7_false') + .5, { dt: .01, at: 'd', snd: null });
  p7.filter(g => g.i === 12).forEach(g => g.pulses.push([k('b7_dau'), .8, .9]));
  // hai cột: lưới riêng S7T, trục `│` ở cột 13 → x0 = 540 − 13,5·cw nên vạch dọc đúng x=540, bảng 189–891 (sửa sau QA lần 1)
  const S7T = new Scr('S7T', { cw: 26, y0: 352, x0: CX - 13.5 * 26 });
  const lab1 = S7T.put('cấu trúc', 2, 6, k('b7_cau') - .05, { dt: .04, at: 'b', snd: 'key', id: 'lab-ct' });
  const lab2 = S7T.put('giá trị', 17, 6, k('b7_giatri') - .05, { dt: .04, at: 'b', chan: 1, snd: 'key', id: 'lab-gt' });
  S7T.put('─'.repeat(13) + '┼' + '─'.repeat(13), 0, 7, k('b7_cau') + .05, { dt: .006, at: 'd', snd: null });
  for (const r of [6, 8, 9]) S7T.put('│', 13, r, r === 6 ? k('b7_cau') + .05 : k('b7_cau') + .5, { dt: 1, at: 'd', snd: null });
  S7T.put('name = ?', 0, 8, k('b7_cau') + .45, { dt: .03, snd: 'out' });
  S7T.put('password = ?', 0, 9, k('b7_cau') + .75, { dt: .03, snd: 'out' });
  // dữ liệu bay vào cột phải (khoảnh khắc biến đổi được khai báo: glyph rời lưới trong lúc bay)
  const src = p7.filter(g => g.i >= 12 && g.i <= 22), fl = [];
  src.forEach((g, i) => { const t0 = k('b7_gan') + i * .02, t1 = t0 + .4;
    fl.push({ ch: g.ch, x: S7T.X(15 + i), y: S7T.Y(9), cw: S7T.cw, t0: t0, t1: Infinity, chan: 1, at: 'n', flash: 1.2, sc: S7T, black: false, pulses: [], ti: null, tc: null, i,
      fly: { from: [g.x, g.y], to: [S7T.X(15 + i), S7T.Y(9)], t0, t1, arc: 40 + 30 * hsh(i, 3) } }); ev(t1, 'land', { n: 1 }); });
  G.push(...fl);
  const al7 = S7T.put('alice', 15, 8, k('b7_gan') + .35, { dt: .05, chan: 1, snd: 'key', id: 'alice' });
  [...fl, ...al7].forEach(g => g.pulses.push([k('b7_coi'), 1.0, .6]));
  ev(k('b7_gan'), 'fly', { n: src.length });
  S7.cursor([[t_s7 + .02, 0, 0], [t_s7 + .06, 17, 0], [t_s7 + .28, 10, 1], [k('b7_chay') + .25, 12, 1], [k('b7_false') + .3, 2, 4]], t_s7 + .02);
  const S7L = LK('S7L'); lockPut(S7L, LK_C, k('b7_false') + .1, null, 0, { rowDt: .06, flash: 1 }); ev(k('b7_false') + .1, 'lockc');
  const t_s8 = k('beat8'); S7.clear(t_s8); S7T.clear(t_s8); S7L.clear(t_s8); ev(t_s8, 'relay');

  // ═══ S8 · escape không đủ (61,94–71,6) ═══
  const C8 = ['Escape thủ công:', 'có thể giúp, chưa đủ', '', '✗ chỉ escape', '✓ tham số hoá', '', 'Nguồn: MITRE CWE-89'];
  const S8 = new Scr('S8', { cw: 32, y0: 440, lines: C8 });
  S8.put(C8[0], 0, 0, k('b8_dung') + .5, { dt: .04, at: 'b', snd: 'key', id: 'c8a' });
  S8.put(C8[1], 0, 1, k('b8_giup') - .3, { dt: .035, at: 'b', snd: 'key', id: 'c8b' });
  S8.put(C8[3], 0, 3, k('b8_escape') + .3, { dt: .05, snd: 'key', id: 'c8x' });
  S8.put(C8[4], 0, 4, k('b8_tsh') - .05, { dt: .05, at: 'b', snd: 'key', id: 'c8v' });
  S8.put(C8[6], 0, 6, k('b8_mitre') + .1, { dt: .03, at: 'd', snd: 'out', id: 'c8s' });
  S8.follow(k('beat8')); CUR[CUR.length - 1].t1 = k('beat9');
  // cuộn bộ đệm lên: mỗi 0,07 s lên một dòng (nhảy ô), tới khi ra khỏi vùng nội dung
  const t_s9 = k('beat9');
  S8.cam = t => ({ s: 1, tx: 0, ty: -S8.rh * Math.min(9, Math.max(0, Math.floor((t - t_s9) / .07) + (t >= t_s9 ? 1 : 0))) });
  ev(t_s9, 'scroll', { n: 9, d: .07 });
  for (const l of LINES) if (l.sc === S8) l.t1 = t_s9 + .7;

  // ═══ S9 · kết (71,6–86,1): chỉ còn một dòng đóng khung; con trỏ ngừng nhấp nháy ═══
  const BX = '┌' + '─'.repeat(23) + '┐', BM = '│ db.execute(q, (n, p)) │', BB = '└' + '─'.repeat(23) + '┘';
  const TTS = 'Giọng đọc tạo bằng TTS (AI)';
  const S9 = new Scr('S9', { cw: 26, y0: 352, lines: [BM, TTS] });
  const S9B = new Scr('S9B', { cw: 26, y0: 352, lines: [BM] });          // khung chốt có lưới riêng, căn theo nét mực → tâm x=540 (sửa sau QA lần 1)
  const tb = t_s9 + .85;
  S9B.put(BX, 0, 0, tb, { dt: .01, snd: 'out' });
  const bm = S9B.put(BM, 0, 1, tb + .3, { dt: .024, snd: 'mk' }); bm.forEach(g => { if (g.i >= 15 && g.i <= 20) g.chan = 1; });
  S9B.put(BB, 0, 2, tb + .9, { dt: .01, snd: 'out' });
  bm.forEach(g => g.pulses.push([tb + 1.1, .7, .5]));
  S9.put('Nguồn: Python sqlite3 docs', 0, 9, k('b9_tailieu') + .05, { dt: .028, at: 'd', snd: 'out', id: 'c9s' });
  S9.put('Luôn dùng placeholder', 0, 4, k('b9_luon') - .1, { dt: .055, at: 'b', snd: 'key', id: 'c9a' });
  S9.put('Theo mình: tập thói quen', 0, 6, k('b9_theo') + .05, { dt: .04, snd: 'key', id: 'c9b' });
  S9.put('từ truy vấn đầu tiên', 0, 7, k('b9_theo') + 1.1, { dt: .04, snd: 'key', id: 'c9c' });
  const tOut = k('beat10');
  S9.put(TTS, 0, 11, tOut + .35, { dt: .03, at: 'd', snd: 'out', id: 'tts' });
  S9B.follow(t_s9); CUR[CUR.length - 1].t1 = tb + 1.3;
  S9.follow(tb + 1.4, [[tOut + 1.3, 27, 11]]);
  CUR[CUR.length - 1].solid = tOut + 1.4;      // con trỏ ngừng nhấp nháy ở trạng thái cuối
  // ev: im lặng, mốc nhạc (để mix.py đọc cùng nguồn)
  ev(k('beat3_end'), 'silence1', { d: k('beat4') - k('beat3_end') });
  ev(k('beat5_end'), 'silence2', { d: k('beat6') - k('beat5_end') });
  ev(tOut, 'outro');
  ev(D - .6, 'end');
}

// ═════════════════════════ vẽ ═════════════════════════
let g2, crt, sceneCv;
function glyphBright(g, t) {
  if (t < g.t0) return 0;
  let a = ATTR[g.at].a;
  for (const [p0, d, amp] of g.pulses) if (t >= p0 && t < p0 + d) a += amp * (1 - (t - p0) / d) ** 1.5;
  if (g.flash) a *= 1 + .9 * g.flash * Math.exp(-(t - g.t0) / TAU);
  if (t >= g.t1) a *= Math.exp(-(t - g.t1) / TAU);
  return a;
}
function pos(g, t) {
  if (g.fly) { const f = g.fly, p = eio(seg(t, f.t0, f.t1)); const px = lerp(f.from[0], f.to[0], p), py = lerp(f.from[1], f.to[1], p) - Math.sin(Math.PI * p) * f.arc; return [px, py]; }
  let x = g.x, y = g.y;
  if (g.mv) for (const [mt, mx, my] of g.mv) if (t >= mt) { x = mx; y = my; }
  return [x, y];
}
function dGlyph(g, ch, x, y, cw, a, chan, w, black) {
  if (a <= .004 || ch === ' ') return;
  const fs = cw / .6;
  g2.font = `${w} ${fs}px JBMono`; g2.lineWidth = Math.max(.5, fs * .012);
  g2.fillStyle = g2.strokeStyle = black ? '#000' : chan ? 'rgb(0,255,0)' : 'rgb(255,0,0)';
  const by = y + cw * 1.6;
  for (let q = 0; q < 2; q++) { const aa = q ? a - 1 : Math.min(1, a); if (aa <= .004) break; g2.globalAlpha = aa; g2.fillText(ch, x, by); g2.strokeText(ch, x, by); if (black) break; }
}
const camOf = (sc, t) => sc.fixed ? { s: 1, tx: 0, ty: 0 } : sc.cam ? sc.cam(t) : { s: 1, tx: 0, ty: 0 };
function quoteSub(a, x, y, cw, s, chan) {   // dấu nháy "làm từ chữ": 36×36 ô con, mỗi ô là một dấu `'` hoặc `.`
  if (a <= .01) return;
  const n = 36, sub = cw * s / n;            // ô con rộng sub, cao 2·sub → n cột, n hàng
  if (!quoteSub.map) {
    const c = document.createElement('canvas'); c.width = 72; c.height = 144; const x2 = c.getContext('2d', { willReadFrequently: true });
    x2.fillStyle = '#fff'; x2.font = `700 ${72 / .6}px JBMono`; x2.textAlign = 'left'; x2.fillText("'", 0, 144 * .8);
    const d = x2.getImageData(0, 0, 72, 144).data; quoteSub.map = d;
  }
  const d = quoteSub.map;
  g2.textAlign = 'left';
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    let cov = 0; const x0 = Math.floor(i * 72 / n), x1 = Math.floor((i + 1) * 72 / n), y0 = Math.floor(j * 144 / n), y1 = Math.floor((j + 1) * 144 / n);
    for (let yy = y0; yy < y1; yy++) for (let xx = x0; xx < x1; xx++) cov += d[(yy * 72 + xx) * 4 + 3];
    cov /= 255 * Math.max(1, (x1 - x0) * (y1 - y0));
    if (cov < .12) continue;
    const ch = cov > .55 ? "'" : cov > .3 ? "'" : '.';
    dGlyph(null, ch, x + i * sub, y + j * 2 * sub, sub, a * (cov > .55 ? 1 : cov > .3 ? .6 : .35), chan, cov > .55 ? 700 : 500, false);
  }
}
function drawStrip(t) {
  g2.save(); g2.globalCompositeOperation = 'source-over'; g2.globalAlpha = 1; g2.fillStyle = '#000'; g2.fillRect(0, 1262, W, 210); g2.globalCompositeOperation = 'lighter';
  const cw = 24, x0 = 180;
  // hàng A: thẻ LOG đảo sáng + dấu nhắc + vạch dim (đủ 30 ô = 720 px, đối xứng quanh 540)
  g2.globalAlpha = .8; g2.fillStyle = 'rgb(255,0,0)'; g2.fillRect(x0, 1272, cw * 5, 44);
  g2.globalCompositeOperation = 'source-over';
  for (let i = 0; i < 5; i++) dGlyph(null, ' LOG '[i], x0 + i * cw, 1268, cw, 1, 0, 700, true);
  g2.globalCompositeOperation = 'lighter';
  dGlyph(null, '>', x0 + 5 * cw, 1269, cw, .75, 0, 500, false);
  for (let i = 7; i < 30; i++) dGlyph(null, '─', x0 + i * cw, 1269, cw, .28, 0, 400, false);
  const cue = [...CUES].reverse().find(c => c.t0 <= t);
  if (cue && t < cue.t1 + .8) {
    const lines = cue.text.toUpperCase().split('\n');   // NBSP giữ nguyên để đếm từ đúng với cue.wt
    const dead = t >= cue.t1 ? Math.exp(-(t - cue.t1) / TAU) : 1;
    let wt = cue.wt; let wi = 0;
    // sửa sau QA lần 1: cụm 12/17/28 (t0 = 26.14, 37.692, 65.64) gõ nhanh hơn để chữ đủ hiện ≥ 1,0 s trước khi bị thay (mốc cụm không đổi)
    if (FASTCUE.has(cue.t0)) { const L = wt[wt.length - 1] - cue.t0, f = Math.min(1, Math.max(.2, (cue.t1 - cue.t0 - 1.35) / L)); wt = wt.map(x => cue.t0 + (x - cue.t0) * f); }
    lines.forEach((ln, r) => {
      ln = ln.replace(/\u00a0/g, '\u0001'); const shown = ln.replace(/\u0001/g, ' ');
      const [lo, hi] = ink(shown, cw, 500); const lx = CX - (lo + hi) / 2;
      const words = ln.split(' '); let ci = 0;
      for (const w of words) {
        const ws = Math.max(cue.t0, wt[wi++] ?? cue.t0);
        const wv = w.replace(/\u0001/g, ' ');
        for (let q = 0; q < wv.length; q++) { const tc = ws + q * .03; if (t >= tc) dGlyph(null, wv[q], lx + (ci + q) * cw, [1366, 1420][r] - 1.6 * cw, cw, (1 + .6 * Math.exp(-(t - tc) / TAU)) * dead, 0, 500, false); }
        ci += wv.length + 1;
      }
    });
  } else {
    const on = (Math.floor(t / .5) % 2 === 0);
    if (on) { g2.globalAlpha = .7; g2.fillStyle = 'rgb(255,0,0)'; g2.fillRect(CX - 11, 1335, 22, 44); }
  }
  g2.restore();
}
const FASTCUE = new Set([26.14, 37.692, 65.64]);
function drawCursor(c, t) {
  if (t < c.t0) return;
  let col = 0, row = 0, lt = c.t0;
  for (const [kt, a, b] of c.keys) if (t >= kt) { col = a; row = b; lt = kt; }
  const sc = c.sc; const cam = camOf(sc, t);
  let on;
  if (c.solid != null && t >= c.solid) on = 1;
  else if (t - lt < .35) on = 1;
  else { const ph = ((t - lt - .35) % c.period); on = ph < c.period / 2 ? 1 : Math.exp(-(ph - c.period / 2) / TAU); }
  if (t >= c.t1) on *= Math.exp(-(t - c.t1) / TAU);
  if (on <= .01) return;
  const x = sc.X(col) * cam.s + cam.tx, y = sc.Y(row) * cam.s + cam.ty, cw = sc.cw * cam.s;
  g2.globalAlpha = Math.min(1, .9 * on); g2.fillStyle = 'rgb(255,0,0)';
  let bx = x + cw * .06, bw = cw * .88;
  if (cam.s < 1.05 && bx + bw > 900) bw = Math.max(0, 900 - bx);   // sửa sau QA lần 1: con trỏ không vượt x=900 (khối thu hẹp thành thanh)
  if (bw > 1) g2.fillRect(bx, y + cw * .22, bw, cw * 1.56);
}
function drawScene(t, o) {
  g2.globalCompositeOperation = 'source-over'; g2.globalAlpha = 1; g2.fillStyle = '#000'; g2.fillRect(0, 0, W, H); g2.globalCompositeOperation = 'lighter';
  g2.textAlign = 'left';
  // vùng nội dung (cắt khi cuộn): y 326–1262; thanh trạng thái không cắt
  g2.save(); g2.beginPath(); g2.rect(0, 322, W, 940); g2.clip();
  const bodyBlocks = BLK.filter(b => !b.sc.fixed), bodyG = G.filter(g => !g.sc.fixed);
  const cams = {}; const camFor = sc => cams[sc.id] ??= camOf(sc, t);
  for (const b of bodyBlocks) {
    if (t < b.t0 || t > b.t1 + 1) continue; const c = camFor(b.sc);
    const a = b.a * (t >= b.t1 ? Math.exp(-(t - b.t1) / TAU) : 1) * (1 + (t - b.t0 < .15 ? .5 * (1 - (t - b.t0) / .15) : 0));
    g2.globalAlpha = Math.min(1, a); g2.fillStyle = b.chan ? 'rgb(0,255,0)' : 'rgb(255,0,0)';
    g2.fillRect(b.x * c.s + c.tx, b.y * c.s + c.ty, b.w * c.s, b.h * c.s);
  }
  // glyph hổ phách / màu thứ hai (cộng sáng)
  const pQ = camFor(SCR.S4).p ?? 0; const sQ = camFor(SCR.S4).s;
  for (const g of bodyG) {
    if (g.black || t < g.t0 || t > g.t1 + 1) continue;
    const c = camFor(g.sc); let a = glyphBright(g, t); if (a <= .004) continue;
    let chan = g.chan; if (g.tc != null) chan = t >= g.tc ? 1 : g.chan;
    if (g.ti != null && t >= g.ti) continue;                      // đã lật: vẽ ở lượt đảo sáng
    const [px, py] = pos(g, t);
    let x = px * c.s + c.tx, y = py * c.s + c.ty, cw = g.cw * c.s;
    if (g.sc === SCR.S4 && pQ > .02) {                            // đẩy vào một glyph: hàng xóm mờ đi, dấu nháy tách thành bức tranh làm từ chữ
      if (g.quote) { const m = ss((sQ - 3.5) / 5); quoteSub(a * m, x, y, g.cw, c.s, chan); a *= 1 - m; } else a *= 1 - .94 * ss(pQ * 2.2);
    }
    if (x > W + 200 || x + cw < -200 || y > H + 200 || y + 2 * cw < -200) continue;
    dGlyph(g, g.ch, x, y, cw, a, chan, ATTR[g.at].w, false);
  }
  // glyph đã lật (lệnh): khối hổ phách + chữ đen
  const flipped = bodyG.filter(g => g.ti != null && t >= g.ti && t < g.t1 + 1);
  for (const g of flipped) {
    const c = camFor(g.sc); const a = Math.min(1.1, .95 + (t - g.ti < .2 ? .5 * (1 - (t - g.ti) / .2) : 0)) * (t >= g.t1 ? Math.exp(-(t - g.t1) / TAU) : 1);
    if (g.sc === SCR.S4 && pQ > .02 && !g.quote) continue;
    const [px, py] = pos(g, t); const x = px * c.s + c.tx, y = py * c.s + c.ty, cw = g.cw * c.s;
    if (g.quote && pQ > .02) continue;
    g2.globalAlpha = Math.min(1, a); g2.fillStyle = 'rgb(255,0,0)'; g2.fillRect(x, y + cw * .1, cw, cw * 1.8);
  }
  g2.globalCompositeOperation = 'source-over';
  for (const g of bodyG) {                                         // chữ đen trên khối (đảo sáng)
    if (t > g.t1 + 1) continue; const c = camFor(g.sc);
    const inv = g.black || (g.ti != null && t >= g.ti); if (!inv || t < g.t0) continue;
    if (g.sc === SCR.S4 && pQ > .02 && !g.black) continue;
    const [px, py] = pos(g, t); const x = px * c.s + c.tx, y = py * c.s + c.ty, cw = g.cw * c.s;
    const a = t >= g.t1 ? Math.exp(-(t - g.t1) / TAU) : 1; if (a < .25) continue;
    dGlyph(g, g.ch, x, y, cw, 1, 0, ATTR[g.at].w, true);
  }
  g2.globalCompositeOperation = 'lighter';
  for (const c of CUR) drawCursor(c, t);
  g2.restore();
  // thanh trạng thái (cố định)
  for (const b of BLK.filter(b => b.sc.fixed)) { const f = 1 + .3 * pulseAt(barPulse, t); g2.globalAlpha = Math.min(1, b.a * f); g2.fillStyle = 'rgb(255,0,0)'; g2.fillRect(b.x, b.y, b.w, b.h); }
  g2.globalCompositeOperation = 'source-over';
  for (const g of G.filter(g => g.sc.fixed)) dGlyph(g, g.ch, g.x, g.y, g.cw, 1, 0, 700, true);
  g2.globalCompositeOperation = 'lighter';
  if (!o.nosub) drawStrip(t);
}
const barPulse = [[5.28, .6, 1]];
const pulseAt = (arr, t) => arr.reduce((m, [p0, d, amp]) => t >= p0 && t < p0 + d ? Math.max(m, amp * (1 - (t - p0) / d)) : m, 0);

export function renderFilm(cv, opts = {}) {
  sceneCv = document.createElement('canvas'); sceneCv.width = W; sceneCv.height = H;
  g2 = sceneCv.getContext('2d'); crt = makeCRT(cv);
  const clears = Object.values(SCR).map(s => s);
  return t => {
    drawScene(t, opts);
    // CRT: nháy sáng khi vẽ lại cứng (xoá màn hình); degauss ở đầu nhịp 6 (âm đầu tiên sau lặng)
    const P = {}; let flashE = 0;
    for (const e of EVL) if (e.type === 'relay' && t >= e.t && t < e.t + .12) flashE = Math.max(flashE, .18 * (1 - (t - e.t) / .12));
    const dg = t - K.beat6;
    if (dg >= 0 && dg < 1.2) { const a = Math.exp(-dg / .28); P.zoom = 1 + .03 * a * Math.cos(2 * Math.PI * 11 * dg); flashE = Math.max(flashE, .55 * Math.exp(-dg / .1)); P.curv = .045 + .05 * a; }
    P.expo = 1 + flashE;
    crt.render(sceneCv, Math.round(t * 24), P);
  };
}

export function setTimeline(tl) { T = tl; K = tl.K; CUES = tl.cues; build(); }
