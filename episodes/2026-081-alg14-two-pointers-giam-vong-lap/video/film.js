// film.js — ALG-14 "Two Pointers giúp giảm vòng lặp ra sao?" (Lemo-Opuscar · ascii-crt · 1080×1920 · 24 fps)
// Mỗi nhịp lời đọc = một "màn" của terminal; sang nhịp mới màn được xoá bằng một vệt quét (clear/redraw), không crossfade.
// Mốc thời gian lấy từ timeline.json (K, Whisper); số/code từ onscreen.json (do make_onscreen.py chạy lại research/code + assert); nhãn chữ là literal của storyboard.md.
// Mọi chữ là ký tự thật trên lưới ô (VT323, OFL); → ✓ ✗ không có trong font nên vẽ bằng nét. Kênh R = hổ phách, kênh G = màu thứ hai (xanh băng: chỉ cho "cặp 4 và 8").
import { W, H, initTerm, glyph, inverse, cursor, ATLAS } from './term.js';
import { makeCRT } from './crt.js';

const CX = 540, FPS = 24;
const out = document.getElementById('c'), crt = makeCRT(out);
const scene = document.createElement('canvas'); scene.width = W; scene.height = H;
const g = scene.getContext('2d');
await initTerm();
const TL = await (await fetch('timeline.json')).json(), ON = await (await fetch('onscreen.json')).json();
const K = TL.K, DUR = TL.dur, SIL = TL.sil;

const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const seg = (t, a, b) => clamp((t - a) / (b - a));
const ss = t => { t = clamp(t); return t * t * (3 - 2 * t); };
const eio = t => { t = clamp(t); return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
const lerp = (a, b, t) => a + (b - a) * t;
const hsh = (a, b = 0) => { const h = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return h - Math.floor(h); };
const BR = 1.0, NR = .82, DM = .42, GH = .24;       // sáng / thường / mờ / bóng (độ sáng phosphor)

// ───────── trạng thái khung ─────────
let NOW = 0, BOX = [], MOV = false, CAM = { s: 1, cy: 800 };
const EVL = [];
const ev = (t, type, o = {}) => EVL.push({ t: +t.toFixed(3), type, d: o.d ?? 0.1, pan: o.pan ?? 0, p: o.p ?? 0, v: o.v ?? 1 });
const cmx = x => CX + (x - CX) * CAM.s, cmy = y => CAM.cy + (y - CAM.cy) * CAM.s;

// ───────── ký tự: ink bbox của chuỗi (đo trên atlas) ─────────
const SYM = { '→': 1, '✓': 1, '✗': 1 }, SINK = { l: 8, r: 56, t: 38, b: 90 };
const inkOf = ch => SYM[ch] ? SINK : ATLAS.ink[ch];
function inkBox(s, cw) {
  const sc = cw / ATLAS.GW; let xl = 1e9, xr = -1e9, yt = 1e9, yb = -1e9;
  for (let i = 0; i < s.length; i++) { const k = inkOf(s[i]); if (!k) continue; xl = Math.min(xl, i * cw + k.l * sc); xr = Math.max(xr, i * cw + k.r * sc); yt = Math.min(yt, k.t * sc); yb = Math.max(yb, k.b * sc); }
  if (xl > xr) { xl = 0; xr = s.length * cw; yt = 0; yb = 2 * cw; }
  return { xl, xr, yt, yb, w: xr - xl };
}
const midY = cw => { const k = ATLAS.ink['-']; return (k.t + k.b) / 2 * cw / ATLAS.GW; };
function sym(ch, x, y, cw, a, chan) {
  g.save(); g.globalAlpha = Math.min(1, a); g.strokeStyle = chan ? '#00ff00' : '#ff0000'; g.lineWidth = Math.max(2.4, cw * .13); g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath();
  const my = y + midY(cw), L = x + cw * .14, R = x + cw * .86, h = cw * .34;
  if (ch === '→') { g.moveTo(L, my); g.lineTo(R, my); g.moveTo(R - h, my - h); g.lineTo(R, my); g.lineTo(R - h, my + h); }
  else if (ch === '✓') { g.moveTo(L + cw * .02, my + h * .1); g.lineTo(x + cw * .38, my + h * 1.1); g.lineTo(R, my - h * 1.15); }
  else { g.moveTo(L + cw * .06, my - h); g.lineTo(R - cw * .06, my + h); g.moveTo(R - cw * .06, my - h); g.lineTo(L + cw * .06, my + h); }
  g.stroke(); g.restore();
}
// ───────── TXT: một chuỗi trên lưới ô (cw), căn tâm nét mực (cx) hoặc mép trái nét mực (lx), gõ dần (type s/ký tự) ─────────
// o: id, s, y (đỉnh ô), cw, cx|lx, t0, type, a, chan|chanAt(i), inv, vis (số ký tự hiện, ghi đè), grp (nhóm gộp), fade
function TXT(o) {
  if (NOW < o.t0 - 1e-6) return null;
  const s = o.s, cw = o.cw, sc = cw / ATLAS.GW, ib = inkBox(s, cw);
  const left = o.gx != null ? o.gx : o.cx != null ? o.cx - (ib.xl + ib.xr) / 2 : o.lx - ib.xl;
  const n = o.vis != null ? o.vis : o.type ? Math.min(s.length, Math.floor((NOW - o.t0) / o.type) + 1) : s.length;
  const a = (o.a ?? NR) * (o.fade ? clamp((NOW - o.t0) / o.fade) : 1);
  const view = { ox: left, oy: o.y, cw };
  if (o.inv) {
    const chan = o.chan || 0;
    const lead = s.length - s.trimStart().length; if (n > lead) inverse(g, s.slice(lead, n), lead, 0, view, Math.min(1, a + .2), chan);
  } else for (let i = 0; i < n; i++) {
    const ch = s[i]; if (ch === ' ') continue; const chan = o.chanAt ? o.chanAt(i) : (o.chan || 0);
    if (SYM[ch]) sym(ch, left + i * cw, o.y, cw, a, chan);
    else { if (!ATLAS.pos[ch]) throw new Error('ký tự không có trong atlas: ' + JSON.stringify(ch) + ' trong ' + s); glyph(g, ch, left + i * cw, o.y, cw, a, chan); }
  }
  if (n > 0 && a > .05) {
    const b = { id: o.id || s.slice(0, 14), text: s, x0: cmx(left + ib.xl), x1: cmx(left + ib.xr), y0: cmy(o.y + ib.yt), y1: cmy(o.y + ib.yb), a, done: n >= s.length, g: o.grp || o.id || s, ctr: o.cx === CX ? CX : null, sub: !!o.sub, inv: !!o.inv };
    if (o.inv) { const lead = s.length - s.trimStart().length; b.x0 = cmx(left + lead * cw); b.x1 = cmx(left + n * cw); b.y0 = cmy(o.y + cw * .1); b.y1 = cmy(o.y + cw * 1.9); }
    if (o.u) b.u = true; BOX.push(b); return b;
  }
  return null;
}
// khung đối xứng căn tâm: khối nhiều dòng, mép trái chung, tâm nét mực của khối ở cx
function BLOCK(lines, cx, y, cw, pitch, f) {          // f(i) → thêm thuộc tính cho dòng i; trả về lx chung
  let xl = 1e9, xr = -1e9; for (const s of lines) { const b = inkBox(s, cw); xl = Math.min(xl, b.xl); xr = Math.max(xr, b.xr); }
  const gx = cx - (xr + xl) / 2;      // gốc lưới chung (giữ nguyên thụt đầu dòng)
  lines.forEach((s, i) => { const o = f(i); if (o) TXT({ s, gx, y: y + i * pitch, cw, id: o.id || ('bl' + i + s.slice(0, 6)), ...o }); });
  return gx;
}

// ───────── mảng ô (+----+), con trỏ ^, nhãn i/j ─────────
function arrayGeom(n, cw) {
  const k = ATLAS.ink['+'], sc = cw / ATLAS.GW, left = CX - (n * 5 * cw + (k.l + k.r) * sc) / 2;
  return { left, cw, n, cell: i => left + (5 * i + 3) * cw, cellH: 2 * cw };
}
// vals: mảng; o: {y, cw, t0, na(i)→độ sáng số, inv(i), chan(i), pos:{i,j} (chỉ số thực, hop), ptr:true}
function ARRAY(id, vals, o) {
  const { cw, y } = o, n = vals.length, G = arrayGeom(n, cw), t0 = o.t0 ?? 0; if (NOW < t0) return G;
  const topS = '+----'.repeat(n) + '+', midS = '|    '.repeat(n) + '|', al = o.a ?? NR;
  const lx = G.left + ATLAS.ink['+'].l * cw / ATLAS.GW;
  TXT({ id: id + 'top', s: topS, lx, y, cw, a: al, grp: id }); TXT({ id: id + 'mid', s: midS, lx: G.left + ATLAS.ink['|'].l * cw / ATLAS.GW, y: y + 2 * cw, cw, a: al, grp: id }); TXT({ id: id + 'bot', s: topS, lx, y: y + 4 * cw, cw, a: al, grp: id });
  vals.forEach((v, i) => {
    const s = String(v), pos = o.vx ? o.vx(i) : i, cxv = G.cell(0) + pos * 5 * cw, na = o.na ? o.na(i) : NR, ch = o.chan ? o.chan(i) : 0;
    if (o.inv && o.inv(i)) {
      const view = { ox: G.left + (5 * pos + 1) * cw, oy: y + 2 * cw, cw }; inverse(g, '    ', 0, 0, { ox: view.ox, oy: view.oy, cw }, 1, ch);
      BOX.push({ id: id + 'iv' + i, text: 'inv', x0: cmx(view.ox), x1: cmx(view.ox + 4 * cw), y0: cmy(view.oy + cw * .1), y1: cmy(view.oy + cw * 1.9), a: 1, done: true, g: id });
      const k = inkBox(s, cw), l2 = cxv - (k.xl + k.xr) / 2, sc = cw / ATLAS.GW;
      g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1;
      for (let q = 0; q < s.length; q++) g.drawImage(ATLAS.black, ATLAS.pos[s[q]][0], ATLAS.pos[s[q]][1], ATLAS.GW, ATLAS.GH + ATLAS.TOP, l2 + q * cw, y + 2 * cw - ATLAS.TOP * cw / ATLAS.GW, cw, (ATLAS.GH + ATLAS.TOP) * cw / ATLAS.GW);
      g.globalCompositeOperation = 'lighter';
    } else TXT({ id: id + 'n' + i, s, cx: cxv, y: y + 2 * cw, cw, a: na, chan: ch, grp: id });
  });
  if (o.ptr) {
    const { pi, pj } = o.ptr, xi = G.cell(0) + pi * 5 * cw, xj = G.cell(0) + pj * 5 * cw, sep = Math.abs(xi - xj) < 1.7 * cw;
    if (sep) { TXT({ id: id + 'p', s: '^', cx: (xi + xj) / 2, y: y + 6 * cw, cw, a: BR, grp: id + 'p' }); TXT({ id: id + 'pl', s: 'i j', cx: (xi + xj) / 2, y: y + 8 * cw, cw, a: BR, grp: id + 'p' }); }
    else { for (const [x, l] of [[xi, 'i'], [xj, 'j']]) { TXT({ id: id + 'p' + l, s: '^', cx: x, y: y + 6 * cw, cw, a: BR, grp: id + 'p' }); TXT({ id: id + 'pl' + l, s: l, cx: x, y: y + 8 * cw, cw, a: o.lab && o.lab[l] ? o.lab[l] : BR, grp: id + 'p' }); } }
  }
  return G;
}
const hopAt = (seq, init) => { let v = init; for (const [t, to, d = .16] of seq) { if (NOW >= t) v = lerp(v, to, eio(seg(NOW, t, t + d))); else break; if (NOW >= t + d) init = to; } return v; };
function hopSeq(init, seq) { let cur = init; for (const [t, to, d = .16] of seq) { if (NOW < t) return cur; const f = eio(seg(NOW, t, t + d)); if (NOW < t + d) return lerp(cur, to, f); cur = to; } return cur; }
const flash = (t0, d = .35) => NOW >= t0 && NOW < t0 + d;

// ───────── tường 500 ô + một ô ─────────
const WALL = { cols: 50, rows: 10, cw: 13 };
function wallDraw(y, a0, litUpTo, t) {   // litUpTo: số hàng đã sáng (thực) ; a0 độ sáng hàng chưa sáng
  const { cols, rows, cw } = WALL, k = ATLAS.ink['#'], sc = cw / ATLAS.GW, left = CX - ((cols - 1) * cw + (k.l + k.r) * sc) / 2;
  for (let r = 0; r < rows; r++) { const lit = clamp(litUpTo - r), a = lerp(a0, 1, lit) * (r === Math.floor(litUpTo) && litUpTo < rows ? 1.25 : 1);
    for (let c = 0; c < cols; c++) glyph(g, '#', left + c * cw, y + r * 2 * cw, cw, a, 0); }
  BOX.push({ id: 'wall', text: '#'.repeat(cols) + ' x ' + rows, x0: cmx(left + k.l * sc), x1: cmx(left + (cols - 1) * cw + k.r * sc), y0: cmy(y + k.t * sc), y1: cmy(y + (rows - 1) * 2 * cw + k.b * sc), a: 1, done: true, g: 'wall' });
}
function oneCell(y, on) {
  const cw = WALL.cw, ox = CX - cw / 2, blink = on ? 1 : (Math.floor(NOW / .53) % 2 ? .4 : .85); cursor(g, 0, 0, { ox, oy: y, cw }, blink * (on ? 1.15 : 1), 0);
  BOX.push({ id: 'cell', text: 'cell', x0: cmx(ox + cw * .06), x1: cmx(ox + cw * .94), y0: cmy(y + cw * .22), y1: cmy(y + cw * 1.78), a: 1, done: true, g: 'cell' });
}

// ───────── nhịp 1–9 ─────────
const T1 = { sweepA: K.b1_xet, sweepB: K.b1_cap + .45 };
function beat1() {
  const t = NOW;
  TXT({ id: 'ti1', s: 'Two Pointers giúp giảm', cx: CX, y: 262, cw: 29, a: BR, t0: 0 }); TXT({ id: 'ti2', s: 'vòng lặp ra sao?', cx: CX, y: 262 + 74, cw: 29, a: BR, t0: 0 });
  TXT({ id: 'sub1', s: 'n = 1000, không có cặp nào đạt target', cx: CX, y: 440, cw: 17, a: flash(K.b1_khong, .5) ? BR : NR, inv: false, t0: 0 });
  TXT({ id: 'lab0', s: 'Số đếm trên ví dụ giả định,', cx: CX, y: 500, cw: 17, a: NR, t0: 0, grp: 'gd' }); TXT({ id: 'lab1', s: 'không phải thời gian đo', cx: CX, y: 500 + 42, cw: 17, a: NR, t0: 0, grp: 'gd' });
  const sw = seg(t, T1.sweepA, T1.sweepB), lit = sw * WALL.rows;
  TXT({ id: 'wl', s: 'vòng lồng nhau: 499.500 cặp', cx: CX, y: 632, cw: 22, a: flash(K.b1_499, .6) ? BR : NR, t0: 0 });
  wallDraw(700, .46, lit, t);
  TXT({ id: 'cl', s: 'hai con trỏ: 999 bước', cx: CX, y: 1010, cw: 22, a: flash(K.b1_999, .6) ? BR : NR, t0: 0 });
  oneCell(1076, t >= K.b1_chi);
  TXT({ id: 'leg', s: 'mỗi ô = 999', cx: CX, y: 1140, cw: 17, a: DM + .2, t0: 0 });
}
const CODE = ON.code;
function beat2() {
  const t = NOW, b0 = K.beat2;
  BLOCK(['for i ...:', '    for j ...:'], CX, 292, 28, 78, i => ({ t0: i ? K.b2_vong : b0 + .2, type: .06, a: BR, id: 'for' + i, grp: 'for' }));
  // tam giác các cặp (i<j): 9 hàng, hàng r có 9−r ô
  const cw = 14, P = 4 * cw, n = 10, gx = CX - (n - 1) * P / 2 * 0 , y0 = 470, lit = seg(t, K.b2_thu, K.b2_cap9 + .7) * 45, pitch = 2 * cw;
  // lưới 9×9, cột j > i: ký tự '#' đã xét, '.' chưa xét
  const k = ATLAS.ink['#'], sc = cw / ATLAS.GW, stride = 2 * cw, cols = 9, left = CX - ((cols - 1) * stride + (k.l + k.r) * sc) / 2;
  let q = 0;
  for (let r = 0; r < 9; r++) for (let c = 0; c < 9; c++) if (c >= r) { const on = q < lit; glyph(g, on ? '#' : '.', left + c * stride, y0 + r * pitch, cw, on ? (q === Math.floor(lit) ? 1.3 : NR) : DM * .8, 0); q++; }
  BOX.push({ id: 'tri', text: 'tam giác các cặp', x0: cmx(left + k.l * sc), x1: cmx(left + 8 * stride + k.r * sc), y0: cmy(y0 + k.t * sc), y1: cmy(y0 + 8 * pitch + k.b * sc), a: 1, done: true, g: 'tri' });
  TXT({ id: 'f1', s: 'n(n-1)/2 cặp', cx: CX, y: 770, cw: 29, a: BR, t0: K.b2_noi, type: .07 });
  TXT({ id: 'f2', s: '~ n^2', cx: CX, y: 770 + 76, cw: 29, a: BR, t0: K.b2_n2, type: .09 });
  TXT({ id: 'src1', s: 'Sedgewick & Wayne 1.4:', cx: CX, y: 770 + 76 + 84, cw: 17, a: NR, t0: K.b2_pp - .1, fade: .15, grp: 'src' }); TXT({ id: 'src2', s: 'brute force tỉ lệ N^2', cx: CX, y: 770 + 76 + 84 + 42, cw: 17, a: NR, t0: K.b2_pp - .1, fade: .15, grp: 'src' });
}
const AY = 262, ACW = 20;
const vals4 = ON.A4;
function codeBlock(t0, hl) {
  const lines = CODE; BLOCK(lines, CX, 684, 20, 53, i => ({ t0: t0 + .12 * i, type: .008, a: hl(i) ? 1 : NR, inv: hl(i), id: 'code' + i, grp: 'code' + i }));
}
function beat3() {
  const t = NOW, b0 = K.beat3, I = hopSeq(0, [[K.b3_tien, 1]]), J = hopSeq(6, [[K.b3_lui, 5]]);
  ARRAY('a3', vals4, { y: AY, cw: ACW, ptr: { pi: I, pj: J }, lab: { i: flash(K.b3_y, .5) ? 1.3 : null, j: flash(K.b3_day, .5) ? 1.3 : null }, na: i => i < I - .5 || i > J + .5 ? DM : NR });
  const ann = ['s == target → xong', 's < target → i += 1', 's > target → j -= 1'], at = [K.b3_tong, K.b3_nho, K.b3_lon];
  BLOCK(ann, CX, 492, 18, 47, i => (NOW >= at[i] ? { t0: at[i], type: .03, a: NR, id: 'ann' + i, grp: 'ann' + i } : null));
  TXT({ id: 'tp', s: "'two pointers' là cách gọi phổ biến", cx: CX, y: 642, cw: 14, a: DM + .3, t0: b0 + .3, fade: .3 });
  const hl = i => (i === 3 && t >= K.b3_cong && t < K.b3_tong - .05) || ((i === 4 || i === 5) && t >= K.b3_tong && t < K.b3_nho - .05) || ((i === 6 || i === 7) && t >= K.b3_nho && t < K.b3_lon - .05) || ((i === 8 || i === 9) && t >= K.b3_lon && t < K.b3_lui + .6);
  codeBlock(b0 + .1, hl);
}
function beat4() {
  const t = NOW, b0 = K.beat4, st = ON.st4, S = k => K.b4_chi + .04 + .28 * k;
  const seqI = [], seqJ = []; let ci = 0, cj = 6; st.forEach((s, k) => { const ni = s.act === 'i' ? s.i + 1 : s.i, nj = s.act === 'j' ? s.j - 1 : s.j; if (ni !== ci) { seqI.push([S(k) + .1, ni, .12]); ci = ni; } if (nj !== cj) { seqJ.push([S(k) + .1, nj, .12]); cj = nj; } });
  const I = hopSeq(0, seqI), J = hopSeq(6, seqJ), nk = st.filter((s, k) => t >= S(k)).length, fin = t >= S(5) + .05;
  const numT = [K.b4_n1, K.b4_n3, K.b4_n4, K.b4_n6, K.b4_n8, K.b4_n11, K.b4_n15];
  ARRAY('a4', vals4, { y: AY, cw: ACW, ptr: { pi: I, pj: J }, na: i => (i < I - .5 || i > J + .5) && nk > 0 ? DM : NR, inv: i => flash(numT[i], .3) || (fin && (i === 2 || i === 3)) });
  TXT({ id: 'tg', s: 'target 10', cx: CX, y: 490, cw: 24, a: flash(K.b4_tgt, .6) ? BR : NR, t0: K.b4_tgt, fade: .1 });
  TXT({ id: 'lbs', s: 'mỗi bước = một lần cộng', cx: CX, y: 566, cw: 17, a: NR, t0: K.b4_chi, fade: .2 });
  const rows = st.map(s => [`${s.a}+${s.b}=${s.s}`, s.act === 'i' ? 'i += 1' : s.act === 'j' ? 'j -= 1' : 'xong']);
  const w1 = 8, lines = rows.map(r => r[0].padEnd(w1) + r[1]);
  BLOCK(lines, CX, 640, 20, 50, k => (t >= S(k) ? { t0: S(k), type: .045, a: k === 5 ? BR : NR, id: 'lg' + k, grp: 'lg' + k } : null));
  TXT({ id: 'res', s: '(2, 3)', cx: CX, y: 640 + 6 * 50 + 6, cw: 26, a: BR, t0: S(5) + .2, type: .08 });
  TXT({ id: 'c1', s: 'hai con trỏ: 6 bước', cx: CX, y: 1030, cw: 24, a: NR, t0: K.b4_trong, fade: .1, grp: 'cmp1' });
  TXT({ id: 'c2', s: 'vòng lồng: 12 cặp', cx: CX, y: 1030 + 64, cw: 24, a: NR, t0: K.b4_vong, fade: .1, grp: 'cmp2' });
}
function beat5() {
  const t = NOW, b0 = K.beat5, mid = i => i >= 1 && i <= 3 && t >= K.b5_giua - .3 && t < K.b5_nen + .2, dead = t >= K.b5_bo;
  const a0 = dead ? lerp(NR, .22, seg(t, K.b5_bo, K.b5_bo + .25)) : NR;
  ARRAY('a5', vals4, { y: AY, cw: ACW, ptr: { pi: 0, pj: 4 }, na: i => i > 4 ? DM : (i === 0 ? a0 : NR), inv: i => mid(i) || ((i === 0 || i === 4) && t >= K.b5_1 && t < K.b5_thi - .1) });
  if (t >= K.b5_giua - .3) { const G = arrayGeom(7, ACW), x0 = G.left + 5 * ACW + ATLAS.ink['='].l * ACW / 64, n = 15; TXT({ id: 'br', s: '='.repeat(n), lx: x0, y: AY + 10 * ACW + 10, cw: ACW, a: NR, t0: K.b5_giua - .3, grp: 'br' }); }
  TXT({ id: 'mid', s: 'còn lại = các số giữa i và j', cx: CX, y: 516, cw: 17, a: NR, t0: K.b5_giua - .3, fade: .15 });
  TXT({ id: 's1', s: '1 + 8 = 9 < 10', cx: CX, y: 584, cw: 28, a: BR, t0: K.b5_1, type: .1 });
  TXT({ id: 's2', s: '1 + 6, 1 + 4, 1 + 3 đều <= 9 < 10', cx: CX, y: 668, cw: 20, a: NR, t0: K.b5_von - .1, type: .05, grp: 's2' });
  TXT({ id: 's3', s: '→ bỏ 1', cx: CX, y: 668 + 58, cw: 20, a: NR, t0: K.b5_nen, type: .08, grp: 's3' });
  TXT({ id: 'bg1', s: 'bỏ một phần tử', cx: CX, y: 850, cw: 28, a: BR, t0: K.b5_bo, type: .05, grp: 'bg1' });
  TXT({ id: 'bg2', s: '→ không mất đáp án', cx: CX, y: 850 + 84, cw: 28, a: BR, t0: K.b5_bo + .45, type: .04, grp: 'bg2' });
  TXT({ id: 'sm1', s: 'tổng > target thì bỏ số bên j,', cx: CX, y: 1070, cw: 17, a: DM + .22, t0: K.b5_giua + .4, fade: .3, grp: 'sm' }); TXT({ id: 'sm2', s: 'lập luận tương tự', cx: CX, y: 1070 + 42, cw: 17, a: DM + .22, t0: K.b5_giua + .4, fade: .3, grp: 'sm' });
}
const A6 = ON.A6, S6 = ON.S6;
function beat6() {
  const t = NOW, b0 = K.beat6, cw = 24, Y = AY;
  const stepT = [K.b6_nhung + .08, K.b6_nhung + .4, K.b6_nhung + .72, K.b6_nhung + 1.04];       // (0,4)→(1,4)→(2,4)→(3,4)→ j lùi gặp i
  const sorted = t >= K.b6_sap, swapP = ss(seg(t, K.b6_sap, K.b6_sap + .35));
  const sT = [K.b6_sap + .55, K.b6_sap + .8];
  const I = sorted ? hopSeq(0, [[K.b6_sap + .45, 0, .01], [sT[0], 1, .14], [sT[1], 2, .14]]) : hopSeq(0, [[stepT[0], 1, .14], [stepT[1], 2, .14], [stepT[2], 3, .14]]);
  const J = sorted ? 4 : hopSeq(4, [[stepT[3], 3, .14]]);
  const vals = sorted ? A6 : A6, blue = t >= K.b6_co2;
  const nT = [K.b6_n1, K.b6_n3, K.b6_n4, K.b6_n8, K.b6_n6], found = sorted && t >= K.b6_sap + 1.05;
  const vx = i => { if (!sorted) return i; if (i === 3) return lerp(3, 4, swapP); if (i === 4) return lerp(4, 3, swapP); return i; };
  MOV = MOV || (sorted && swapP > 0 && swapP < 1);
  ARRAY('a6', vals, { y: Y, cw, ptr: { pi: I, pj: J }, vx, chan: i => (blue && (sorted ? (i === 2 || i === 3) : (i === 2 || i === 3))) ? 1 : 0,
    inv: i => flash(nT[i], .3) || ((i === 2 && flash(K.b6_4, .6)) || (i === 3 && flash(K.b6_8, .6))) || (found && (i === 2 || i === 3)) });
  TXT({ id: 'tg6', s: 'target 12', cx: CX, y: Y + 10 * cw + 34, cw: 24, a: NR, t0: K.b6_tgt, fade: .1 });
  TXT({ id: 'un', s: 'chưa sắp xếp thì kết quả SAI', cx: CX, y: 620, cw: 20, a: NR, t0: K.b6_mang, type: .04 });
  const x1 = '✗ two_sum → None (bỏ sót 4 + 8)', x2 = '✓ sau sorted(...) → tìm ra', i48 = x1.indexOf('4 + 8');
  TXT({ id: 'x1', s: x1, cx: CX, y: 760, cw: 20, a: found ? DM + .2 : BR, t0: K.b6_co2, chanAt: i => i >= i48 && i < i48 + 5 ? 1 : 0, grp: 'x1' });
  TXT({ id: 'x2', s: x2, cx: CX, y: 840, cw: 20, a: BR, t0: K.b6_sap + .75, type: .03, grp: 'x2' });
}
function beat7() {
  const t = NOW, b0 = K.beat7, cw = 20;
  const bar = (id, n, y, t0, per) => TXT({ id, s: '#'.repeat(n), cx: CX, y, cw: 20, a: NR, t0, type: per, grp: id });
  bar('b1', 30, 358, b0 + .25, .05);
  TXT({ id: 'l1', s: 'sắp xếp O(n log n)', cx: CX, y: 262, cw: 24, a: NR, t0: K.b7_ton, type: .05 });
  TXT({ id: 'pl', s: '+', cx: CX, y: 440, cw: 24, a: BR, t0: K.b7_phan - .1, fade: .1 });
  bar('b2', 10, 590, K.b7_phan, .05);
  TXT({ id: 'l2', s: 'quét O(n)', cx: CX, y: 494, cw: 24, a: NR, t0: K.b7_phan + .2, type: .06 });
  TXT({ id: 'eq', s: '=', cx: CX, y: 680, cw: 24, a: BR, t0: K.b7_nen, fade: .1 });
  TXT({ id: 'rs', s: 'O(n log n)', cx: CX, y: 748, cw: 36, a: BR, t0: K.b7_nen + .1, type: .07 });
  TXT({ id: 'vs', s: 'so với O(n^2) khi n lớn', cx: CX, y: 860, cw: 22, a: NR, t0: K.b7_van, type: .04 });
  TXT({ id: 'nt1', s: 'O(n) chỉ là phần quét', cx: CX, y: 960, cw: 17, a: DM + .22, t0: K.b7_phan + .9, fade: .3, grp: 'nt' }); TXT({ id: 'nt2', s: 'trên mảng đã sắp xếp', cx: CX, y: 960 + 42, cw: 17, a: DM + .22, t0: K.b7_phan + .9, fade: .3, grp: 'nt' });
  TXT({ id: 'so', s: 'Hoffmann, ETH Zürich, mục 12.3', cx: CX, y: 1070, cw: 17, a: DM + .22, t0: K.b7_n2 + .3, fade: .2 });
}
function beat8() {
  const t = NOW, b0 = K.beat8, dimAfter = t >= K.b8_khong, cw = 17;
  TXT({ id: 'wl8', s: 'vòng lồng nhau: 499.500 cặp', cx: CX, y: 290, cw: 17, a: NR, t0: 0, grp: 'wl8' });
  wallDraw(350, .3, 10, t);
  TXT({ id: 'cl8', s: 'hai con trỏ: 999 bước', cx: CX, y: 670, cw: 17, a: NR, t0: 0, grp: 'cl8' });
  oneCell(728, t >= b0 + .1);
  const a1 = dimAfter ? lerp(BR, .3, seg(t, K.b8_khong, K.b8_khong + .4)) : BR;
  TXT({ id: 't1', s: 'Có thứ tự', cx: CX, y: 810, cw: 32, a: BR, t0: K.b8_du, type: .07 });
  TXT({ id: 't2', s: '→ mỗi bước loại một phần tử', cx: CX, y: 810 + 100, cw: 24, a: a1, t0: K.b8_moi, type: .04, grp: 't2' });
  TXT({ id: 't3', s: '→ một lượt quét', cx: CX, y: 810 + 100 + 68, cw: 24, a: a1, t0: K.b8_loai + .5, type: .05, grp: 't3' });
  TXT({ id: 'n1', s: 'Ví dụ giả định', cx: CX, y: 1110, cw: 17, a: DM + .22, t0: b0, grp: 'nn' }); TXT({ id: 'n2', s: 'số đếm, không phải benchmark', cx: CX, y: 1110 + 42, cw: 17, a: DM + .22, t0: b0, grp: 'nn' });
}
function beat9() {
  const t = NOW, b0 = K.beat9;
  TXT({ id: 'o1', s: 'Follow kênh và ấn thích', cx: CX, y: 700, cw: 28, a: BR, t0: b0 + .1, type: .035, grp: 'o1' });
  TXT({ id: 'o2', s: 'để không bỏ lỡ video mới!', cx: CX, y: 700 + 76, cw: 28, a: BR, t0: b0 + .1 + 23 * .035, type: .035, grp: 'o2' });
  TXT({ id: 'o3', s: 'Giọng đọc tạo bằng TTS (AI)', cx: CX, y: 1000, cw: 20, a: DM + .25, t0: b0 + .9, fade: .3 });
}
const BEATS = [null, beat1, beat2, beat3, beat4, beat5, beat6, beat7, beat8, beat9];
const bStart = k => K['beat' + k];

// ───────── phụ đề (log ở đáy): chữ thường có dấu, 2 dòng × ≤ 30 ký tự, ô 24 px; gõ từng TỪ theo giờ nói ─────────
const CUES = TL.cues.filter(c => c.burn).map(c => ({ ...c, text: c.text.replace(/ /g, ' ') }));
for (const c of CUES) {   // giờ từng từ: tỉ lệ theo số ký tự, trong khoảng tiếng nói của cụm
  const words = c.text.replace('\n', ' ').split(' '), tot = c.text.replace('\n', ' ').length, span = Math.min(c.t1 - c.t0 - .35, 2.6); let pos = 0;
  c.w = words.map(w => { const o = { w, t: c.t0 + (pos / tot) * span, end: pos + w.length }; pos += w.length + 1; return o; });
}
function subs(t) {
  const c = CUES.find(c => t >= c.t0 - 1e-6 && t < c.t1); if (!c) return;
  const vis = c.w.filter(w => t >= w.t - 1e-6).reduce((m, w) => Math.max(m, w.end), 0), lines = c.text.split('\n'); let used = 0;
  TXT({ id: 'sp', s: '-'.repeat(30), cx: CX, y: 1256, cw: 24, a: DM * .75, t0: 0, grp: 'sp', sub: true });
  lines.forEach((l, i) => { const v = clamp(vis - used, 0, l.length); used += l.length + 1; if (v > 0) TXT({ id: 'sub' + i, s: l, cx: CX, y: 1300 + i * 70, cw: 24, a: BR * .95, vis: v, t0: 0, grp: 'sub' + i, sub: true }); });
}

// ───────── khung ─────────
function CAMF(kk, t) {   // máy = cỡ ô: hàm thuần của (nhịp, t)
  const b0 = bStart(kk);
  if (kk === 2) return { s: 1 + .05 * eio(seg(t, K.b2_noi - .2, K.b2_noi + 1.1)), cy: 700 };
  if (kk === 6) return { s: 1 + .04 * eio(seg(t, K.b6_co, K.b6_co2)), cy: 520 };
  if (kk === 7) return { s: 1.06 - .06 * eio(seg(t, b0, b0 + 2.2)), cy: 660 };
  if (kk === 8) return { s: 1 + .03 * eio(seg(t, b0, K.b8_khong)), cy: 700 };
  return { s: 1, cy: 800 };
}
function withCam(kk, tt, clip) {
  NOW = tt; CAM = CAMF(kk, tt); g.save();
  if (clip) { g.beginPath(); g.rect(0, clip[0], W, clip[1] - clip[0]); g.clip(); }
  g.translate(CX, CAM.cy); g.scale(CAM.s, CAM.s); g.translate(-CX, -CAM.cy);
  BEATS[kk](); g.restore();
}
function frame(t) {
  NOW = t; BOX = []; MOV = false;
  g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#000'; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'lighter';
  let k = 1; for (let i = 1; i <= 9; i++) if (t >= bStart(i) - .12) k = i;
  const ts = bStart(k), W0 = ts - .12, W1 = ts + .08, sweep = k > 1 && t < W1;
  if (sweep) {
    const f = seg(t, W0, W1), ly = lerp(150, 1500, f); MOV = true;
    withCam(k - 1, ts - .13, [ly, H]); withCam(k, Math.max(t, ts), [0, ly]);
    g.globalAlpha = 1; g.fillStyle = '#ff0000'; g.fillRect(0, ly - 3, W, 6); g.globalAlpha = .5; g.fillRect(0, ly - 9, W, 3);
  } else withCam(k, t, null);
  NOW = t; CAM = { s: 1, cy: 800 }; subs(t);
}

// ───────── sự kiện âm thanh (mix.py đọc events.json) ─────────
function buildEvents() {
  const T = K, st = ON.st4, S = k => T.b4_chi + .04 + .28 * k;
  // phụ đề: một "key" mỗi từ (rất nhỏ)
  for (const c of CUES) c.w.forEach((w, i) => ev(w.t, 'key', { v: .5 + .3 * hsh(w.t, i) }));
  for (let k = 2; k <= 9; k++) ev(bStart(k) - .12, 'sweep', { d: .2 });
  // 1: quét tường theo hàng, ô duy nhất sáng
  for (let r = 0; r < 10; r++) ev(lerp(T.b1_xet, T.b1_cap + .45, r / 10), 'tick', { p: 40 + r, v: .6 }); ev(T.b1_chi, 'ping', { p: 79, v: 1 });
  // 2: tam giác sáng, tick nhanh dần
  { const a = T.b2_thu, b = T.b2_cap9 + .7; for (let q = 0; q < 45; q += 3) ev(lerp(a, b, q / 45), 'tick', { p: 52 + (q / 3) % 8, v: .35 }); ev(T.b2_pp, 'ping', { p: 74, v: .5 }); }
  // 3: con trỏ nhảy, code sáng
  ev(T.b3_tien, 'relay', { v: 1 }); ev(T.b3_lui, 'relay', { v: 1 }); ev(T.b3_cong, 'tick', { p: 60, v: .6 }); ev(T.b3_tong, 'tick', { p: 64, v: .6 });
  // 4: sáu bước, cao độ tăng dần
  st.forEach((s, k) => { ev(S(k), 'tick', { p: 55 + k * 2, v: .8 }); if (s.act !== 'done') ev(S(k) + .1, 'relay', { v: .6 }); }); ev(S(5) + .2, 'ping', { p: 79, v: 1 });
  // 5: loại một phần tử
  ev(T.b5_bo, 'tick', { p: 50, v: .8 }); ev(T.b5_bo + .45, 'ping', { p: 67, v: .6 });
  // 6: con trỏ i nhảy, ✗ buzz rồi lặng, sắp xếp, ✓ ping
  [.08, .4, .72, 1.04].forEach(d => ev(T.b6_nhung + d, 'relay', { v: .8 })); ev(T.b6_co2, 'buzz', { d: .14, v: .9 });
  ev(T.b6_sap, 'chord', { p: 57, d: 2.5, v: .9 }); ev(T.b6_sap + .1, 'tick', { p: 62, v: .8 }); [T.b6_sap + .55, T.b6_sap + .8].forEach(x => ev(x, 'relay', { v: .8 })); ev(T.b6_sap + 1.05, 'ping', { p: 84, v: 1 });
  // 7: hai thanh dài ra
  for (let q = 0; q < 30; q += 3) ev(T.beat7 + .25 + q * .05, 'tick', { p: 45 + q / 3, v: .35 }); for (let q = 0; q < 10; q += 2) ev(T.b7_phan + q * .05, 'tick', { p: 57 + q, v: .35 }); ev(T.b7_nen, 'ping', { p: 72, v: .8 });
  // 8: lặng, rồi dòng chốt
  ev(T.sil2_b + .02, 'chord', { p: 53, d: 2.5, v: .8 });
  // 9
  ev(T.beat9 + .1, 'ping', { p: 79, v: .8 });
}
buildEvents();
const FRAME_DT = 1 / FPS;
window.DUR = DUR; window.SUBS = TL.cues; window.EV = EVL;
window.TEXTS = t => { frame(t); return BOX.map(b => ({ ...b })); }; window.MOVING = t => { frame(t); return MOV; };
window.render = t => { frame(t); crt.render(scene, Math.round(t * FPS), { zoom: 1 }); };
window.render(0); window.READY = true;
