// film.js — ALG-18 "Bloom Filter: trả lời nhỏ gọn, có thể sai?" (Lemo-Opuscar · bauhaus-shapes · 1080×1920 · 30 fps)
// Hình phẳng, cạnh sắc, không gradient/bóng; ô vuông = bit, chấm tròn = một phép băm, đĩa = tỉ lệ (diện tích tỉ lệ thuận).
// render(t) thuần theo t; mốc từ timeline.json (K, Whisper); số/code/vị trí ô từ onscreen.json (make_onscreen.py chạy lại research/code + assert).
const W = 1080, H = 1920, CX = 540;
const cv = document.getElementById('c'), g = cv.getContext('2d');
let K = null, ON = null, TL = null, NOW = 0, BOX = [], MOVING_ = false, TOOTH = null;
const EVL = [];
const ev = (t, type, o = {}) => EVL.push({ t: +t.toFixed(3), type, d: o.d ?? 0.1, pan: o.pan ?? 0, p: o.p ?? 0, v: o.v ?? 1 });
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, t) => a + (b - a) * t, seg = (t, a, b) => clamp((t - a) / (b - a));
const ss = t => { t = clamp(t); return t * t * (3 - 2 * t); }, eo = t => 1 - Math.pow(1 - clamp(t), 3), eio = t => { t = clamp(t); return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
const back = (t, s = 1.7) => { t = clamp(t) - 1; return 1 + t * t * ((s + 1) * t + s); };
// ───────── màu: sáu màu, mỗi màu một nghĩa ─────────
const PAPER = '#F8F7F3', INK = '#161C3A', BLUE = '#2138C8' /* bit 1 */, PALE = '#D5DCEE' /* bit 0 · chắc chắn không có */, GREEN = '#0E9F7A' /* chấm dò */, YEL = '#F4E04D' /* có thể có · đo */;
// ───────── chữ: đo bằng nét mực (actualBoundingBox) ─────────
function inkM(s, font, ls = 0) { g.font = font; g.letterSpacing = ls + 'px'; const m = g.measureText(s); return { abl: m.actualBoundingBoxLeft, asc: m.actualBoundingBoxAscent, desc: m.actualBoundingBoxDescent, w: m.actualBoundingBoxLeft + m.actualBoundingBoxRight, adv: m.width }; }
const fontOf = (o, size) => o.mono ? `500 ${size}px JBM` : `${o.w || 400} ${size}px BVP`;
const lsOf = o => o.ls ?? (o.mono ? 0.4 : 0);
// TX: x = tâm nét mực (align c) hoặc mép trái nét mực (align l); ox = gốc vẽ (mã, có khoảng trắng đầu dòng)
function TX(o) {
  if (NOW < o.t0) return null;
  const font = fontOf(o, o.size), ls = lsOf(o), m = inkM(o.s, font, ls);
  let left, ox;
  if (o.ox !== undefined) { ox = o.ox; left = ox - m.abl; } else { left = o.align === 'l' ? o.x : o.x - m.w / 2; ox = left + m.abl; }
  const mode = o.mode || 'rise', d = o.d ?? 0.35, k = mode === 'none' ? 1 : clamp((NOW - o.t0) / d);
  BOX.push({ id: o.id || o.s.slice(0, 12), text: o.s, x0: left, x1: left + m.w, y0: o.y - m.asc, y1: o.y + m.desc, a: 1, done: k >= 1, grp: o.grp || 'txt', ctr: o.align === 'l' || o.ox !== undefined ? null : o.x, u: !!o.u, size: o.size });
  g.save(); g.font = font; g.letterSpacing = ls + 'px'; g.textAlign = 'left'; g.textBaseline = 'alphabetic'; g.fillStyle = o.col || INK;
  if (k < 1) {
    if (mode === 'wipe') { g.beginPath(); g.rect(left - 6, o.y - o.size * 1.3, (m.w + 12) * ss(k), o.size * 1.8); g.clip(); }
    else { g.beginPath(); g.rect(left - 6, o.y - o.size * 1.15, m.w + 12, o.size * 1.5); g.clip(); g.translate(0, (1 - eo(k)) * o.size * 0.95); }
  }
  g.fillText(o.s, ox, o.y); g.restore();
  return { left, w: m.w };
}
const TC = (id, s, y, size, t0, o = {}) => TX({ id, s, x: CX, y, size, t0, ...o });
// một dòng nhiều đoạn (chữ + mũi tên vẽ bằng nét), căn giữa theo tổng nét mực; trả về hộp
function RUNS(id, cx, y, items, t0, o = {}) {
  const gap = o.gap ?? 14; let tot = 0; const ms = items.map(it => it.arrow ? { w: it.w || 54 } : { w: inkM(it.s, fontOf(it, it.size), lsOf(it)).w });
  ms.forEach(m => tot += m.w); tot += gap * (items.length - 1); if (o.max) console.assert(tot <= o.max, id, tot);
  let x = cx - tot / 2; const x00 = x;
  items.forEach((it, i) => {
    if (it.arrow) arrowH(x, y - (it.size || 36) * 0.3, ms[i].w, it.col || INK, clamp((NOW - t0) / 0.25), 3.2);
    else TX({ id: id + '_' + i, s: it.s, x, y, size: it.size, w: it.w, mono: it.mono, col: it.col, t0: it.t0 ?? t0, d: it.d ?? 0.3, align: 'l', grp: o.grp, mode: o.mode, u: o.u });
    x += ms[i].w + gap;
  });
  return { x0: x00, x1: x00 + tot, tot };
}
function arrowH(x, y, w, col, k, lw = 3) {
  if (k <= 0) return; g.save(); g.strokeStyle = col; g.lineWidth = lw; g.lineCap = 'butt'; g.lineJoin = 'miter'; const xe = x + w * eo(k);
  g.beginPath(); g.moveTo(x, y); g.lineTo(xe, y); g.stroke(); if (k > .6) { const h = 9 * eo(seg(k, .6, 1)); g.beginPath(); g.moveTo(xe - h, y - h); g.lineTo(xe, y); g.lineTo(xe - h, y + h); g.stroke(); } g.restore();
}
// ───────── hình ─────────
const shapeBox = (id, x0, y0, x1, y1, o = {}) => BOX.push({ id, text: id, x0, y0, x1, y1, a: 1, done: true, grp: o.grp || 'shape', ctr: o.ctr ?? null, u: true });
function RECT(id, x, y, w, h, t0, o = {}) {      // thẻ cạnh sắc: nền + viền mực 2.5 px; hiện bằng quét trái → phải
  if (NOW < t0) return 0; const k = clamp((NOW - t0) / (o.d ?? 0.35)); g.save(); g.beginPath(); g.rect(x - 4, y - 4, (w + 8) * ss(k), h + 8); g.clip();
  g.fillStyle = o.fill || PAPER; g.fillRect(x, y, w, h); if (o.border !== false) { g.lineWidth = o.lw || 2.5; g.strokeStyle = INK; g.strokeRect(x + 1.25, y + 1.25, w - 2.5, h - 2.5); } g.restore();
  shapeBox(id, x, y, x + w, y + h, { ctr: Math.abs(x + w / 2 - CX) < 0.6 ? CX : null }); return k;
}
function RULE(id, y, x0, x1, t0, lw = 2) { if (NOW < t0) return; const k = ss((NOW - t0) / 0.4); g.save(); g.strokeStyle = INK; g.lineWidth = lw; g.beginPath(); const xm = (x0 + x1) / 2; g.moveTo(xm - (xm - x0) * k, y); g.lineTo(xm + (x1 - xm) * k, y); g.stroke(); g.restore(); shapeBox(id, xm - (xm - x0) * k, y - 1, xm + (x1 - xm) * k, y + 1, { ctr: CX }); }
const rg = (cx, cy, r, col) => { g.fillStyle = col; g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.fill(); };
function CHIP(id, cx, y, w, label, t0, o = {}) {   // thẻ chữ nhỏ; trượt xuống 36 px vào chỗ
  if (NOW < t0) return; const k = back(clamp((NOW - t0) / 0.4), 1.4), dy = (1 - k) * -36, h = o.h || 60;
  g.save(); g.translate(0, dy); g.fillStyle = o.fill || PAPER; g.fillRect(cx - w / 2, y, w, h); g.lineWidth = 2.5; g.strokeStyle = INK; g.strokeRect(cx - w / 2 + 1.25, y + 1.25, w - 2.5, h - 2.5); g.restore();
  const m = inkM(label, `600 40px BVP`); BOX.push({ id, text: label, x0: cx - w / 2, y0: y + dy, x1: cx + w / 2, y1: y + dy + h, a: 1, done: k > .98, grp: 'chip', ctr: Math.abs(cx - CX) < .6 ? CX : null, u: true });
  g.save(); g.font = '600 40px BVP'; g.letterSpacing = '0px'; g.fillStyle = INK; g.textBaseline = 'alphabetic'; g.fillText(label, cx - m.w / 2 + m.abl, y + dy + h / 2 + 14); g.restore();
  BOX.push({ id: id + 't', text: label, x0: cx - m.w / 2, x1: cx + m.w / 2, y0: y + dy + h / 2 + 14 - m.asc, y1: y + dy + h / 2 + 14 + m.desc, a: 1, done: k > .98, grp: 'chiptext', ctr: Math.abs(cx - CX) < .6 ? CX : null, u: true });
}
// ───────── mảng 16 ô (x 189–891, tâm 540) ─────────
const CX0 = 189, CP = 44, CSZ = 42, cellX = i => CX0 + CP * i + CSZ / 2;
function ARR(id, y, bitsFn, t0 = -1, o = {}) {
  let n = 0;
  for (let i = 0; i < 16; i++) {
    const ti = t0 + (o.stag ?? 0) * i; if (NOW < ti) continue; n++; const b = bitsFn(i), ts = b.t ?? -9; let s = 1; if (NOW - ts >= 0 && NOW - ts < 0.4) s = 1 + 0.12 * Math.sin(Math.PI * (NOW - ts) / 0.4);
    if (o.stag) s *= back(clamp((NOW - ti) / 0.25), 1.2);
    const sz = CSZ * s, cx = cellX(i), cy = y + CSZ / 2; g.fillStyle = b.v ? BLUE : PALE; g.fillRect(cx - sz / 2, cy - sz / 2, sz, sz);
    g.font = '500 30px JBM'; g.letterSpacing = '0.4px'; g.fillStyle = b.v ? PAPER : INK; g.textBaseline = 'alphabetic'; const m = g.measureText(String(b.v)); g.fillText(String(b.v), cx - m.width / 2, cy + 10);
    if (b.mark) { g.save(); g.strokeStyle = INK; g.lineWidth = 3.5; g.strokeRect(cx - CSZ / 2 - 3, cy - CSZ / 2 - 3, CSZ + 6, CSZ + 6); g.restore(); }
  }
  if (n === 16 || n) shapeBox(id, CX0, y, CX0 + CP * 16 - 2, y + CSZ, { ctr: n === 16 ? CX : null, grp: 'arr' });
}
// đường dò: từ (x0,y0) xuống đỉnh ô; đầu đường là chấm dò. cells = chỉ số ô; trả về thời điểm đến.
function FAN(x0, y0, cells, yCell, t0, dur = 0.4, stag = 0.1, o = {}) {
  const arr = []; const rt = o.retract;     // rt = thời điểm bắt đầu thu lại
  cells.forEach((c, j) => {
    const ta = t0 + j * stag, x1 = cellX(c), y1 = yCell - 14; let k = seg(NOW, ta, ta + dur); arr.push(ta + dur); if (NOW < ta) return;
    let k0 = 0; if (rt !== undefined && NOW > rt + j * 0.06) { k0 = seg(NOW, rt + j * 0.06, rt + j * 0.06 + 0.35); if (k0 >= 1) return; }
    const px = lerp(x0, x1, eo(k)), py = lerp(y0, y1, eo(k)), qx = lerp(x0, px, k0), qy = lerp(y0, py, k0);
    g.save(); g.strokeStyle = o.col || INK; g.lineWidth = o.lw || 2.5; g.beginPath(); g.moveTo(qx, qy); g.lineTo(px, py); g.stroke(); g.restore();
    if (!o.noprobe) rg(px, py, o.r || 12, GREEN);
  });
  return arr;
}
// ───────── khối mã (thẻ cạnh sắc, dòng quét trái → phải) ─────────
function CODE(id, lines, y, t0, step = 0.18) {
  const lh = 46, h = lines.length * lh + 36; RECT(id, 180, y, 720, h, t0, { d: 0.3 });
  lines.forEach((ln, i) => { if (ln) TX({ id: id + i, s: ln.trimStart(), ox: 204 + inkM(' '.repeat(ln.length - ln.trimStart().length), '500 32px JBM', 0.4).adv, y: y + 18 + 32 + i * lh, size: 32, mono: true, t0: t0 + 0.15 + i * step, d: 0.3, mode: 'wipe', grp: 'code' }); });
  return h;
}
// ───────── phụ đề: khối giấy giữa khung, hai đường kẻ mực ─────────
function SUB() {
  const c = TL.cues.find(c => c.burn && NOW >= c.t0 && NOW < c.t1 + 0.0) || TL.cues.find(p => p.burn && NOW >= p.t1 && NOW < p.t1 + 0.12 && TL.cues.some(n => n.burn && n.t0 >= NOW && n.t0 - p.t1 < 0.25)); if (!c) return;
  const lines = c.text.split('\n').map(s => s.replace(/ /g, ' ')), size = 40, f = `400 ${size}px BVP`, ms = lines.map(s => inkM(s, f)), w = Math.max(...ms.map(m => m.w)) + 56, h = lines.length === 2 ? 118 : 70, y1 = 1436, y0 = y1 - h;
  g.fillStyle = PAPER; g.fillRect(CX - w / 2, y0, w, h); g.strokeStyle = INK; g.lineWidth = 2; g.beginPath(); g.moveTo(CX - w / 2, y0 + 1); g.lineTo(CX + w / 2, y0 + 1); g.moveTo(CX - w / 2, y1 - 1); g.lineTo(CX + w / 2, y1 - 1); g.stroke();
  shapeBox('subplate', CX - w / 2, y0, CX + w / 2, y1, { ctr: CX, grp: 'subbox' });
  lines.forEach((s, i) => { const y = lines.length === 2 ? y0 + 46 + i * 52 : y0 + 46; TX({ id: 'sub' + i, s, x: CX, y, size, w: 400, t0: -1, mode: 'none', grp: 'sub' }); });
}
// ───────── nền: giấy + hạt ─────────
function BG() {
  g.fillStyle = PAPER; g.fillRect(0, 0, W, H); if (TOOTH) { g.fillStyle = TOOTH; g.fillRect(0, 0, W, H); }
  // vòng compa + dấu thập dựng hình ở đáy khung (dưới vùng chữ, đối xứng quanh x=540)
  g.save(); g.strokeStyle = INK; g.lineWidth = 2; g.globalAlpha = .5; g.beginPath(); g.arc(CX, 2010, 330, 0, Math.PI * 2); g.stroke(); g.beginPath(); g.arc(CX, 2010, 190, 0, Math.PI * 2); g.stroke();
  g.globalAlpha = .7; [[CX, 1688]].forEach(([x, y]) => { g.beginPath(); g.moveTo(x - 14, y); g.lineTo(x + 14, y); g.moveTo(x, y - 14); g.lineTo(x, y + 14); g.stroke(); }); g.restore();
}
function mkTooth() { const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'), d = x.createImageData(256, 256); let s = 12345; const r = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  for (let i = 0; i < 65536; i++) { const v = r(), dark = v < .5; d.data[i * 4] = dark ? 40 : 255; d.data[i * 4 + 1] = dark ? 40 : 255; d.data[i * 4 + 2] = dark ? 50 : 255; d.data[i * 4 + 3] = Math.round(4 + r() * 9); } x.putImageData(d, 0, 0); return g.createPattern(c, 'repeat'); }
// ═════════ cảnh ═════════
const B = () => ON.bits.split('').map(Number), IDX = () => ON.idx;
// S1 · hook: tiêu đề, hộp hỏi, mảng 16 ô (đã có bit), chú giải, nhãn giả định
function S1() {
  const bits = B(), an = IDX().an;
  TC('title1', 'Bloom Filter:', 330, 76, -1, { w: 700, mode: 'none' }); TC('title2', 'trả lời nhỏ gọn, có thể sai?', 402, 46, -1, { w: 500, mode: 'none' });
  RECT('q', 270, 470, 540, 120, -1, { d: 0.001, lw: 3 }); TC('qt', '"an" đã có chưa?', 548, 52, -1, { w: 700, mode: 'none' });
  const t0 = K.b1_kt - 0.1, arr = an.map((c, j) => t0 + 0.4 + j * 0.14);
  ARR('arr', 820, i => ({ v: bits[i], t: an.includes(i) ? arr[an.indexOf(i)] : -9 }), -1);
  FAN(CX, 590, an, 820, t0, 0.4, 0.14);
  // chú giải
  const items = [{ s: 'bit 0', c: PALE, sh: 'sq' }, { s: 'bit 1', c: BLUE, sh: 'sq' }, { s: 'phép băm', c: GREEN, sh: 'ci' }], gap = 44, sw = 30, sg = 12;
  const ws = items.map(it => sw + sg + inkM(it.s, '400 30px BVP').w), tot = ws.reduce((a, b) => a + b, 0) + gap * 2; let x = CX - tot / 2;
  items.forEach((it, i) => { if (it.sh === 'sq') { g.fillStyle = it.c; g.fillRect(x, 1010 - 26, sw, sw); } else rg(x + sw / 2, 1010 - 11, 15, it.c); TX({ id: 'lg' + i, s: it.s, x: x + sw + sg, y: 1010, size: 30, align: 'l', t0: -1, mode: 'none', grp: 'legend' }); x += ws[i] + gap; });
  shapeBox('legend', CX - tot / 2, 984, CX + tot / 2, 1022, { ctr: CX });
  TC('as1', 'Mọi tên và số liệu trong video', 1130, 32, -1, { w: 600, mode: 'none' }); TC('as2', 'là ví dụ giả định', 1176, 32, -1, { w: 600, mode: 'none' });
}
// S2 · hai phán quyết
function S2() {
  RECT('cA', 220, 520, 640, 160, K.b2_chac - 0.15, { fill: PALE }); TC('cAt', 'chắc chắn không có', 622, 54, K.b2_chac - 0.15, { w: 700 });
  RECT('cB', 220, 740, 640, 160, K.b2_hoac - 0.05, { fill: YEL }); TC('cBt', 'có thể có', 842, 54, K.b2_hoac - 0.05, { w: 700 });
  TC('src1', 'Broder & Mitzenmacher, khảo sát', 1010, 32, K.beat2 + 0.4, { w: 400 }); TC('src2', '(Internet Mathematics, 2005)', 1056, 32, K.beat2 + 0.55, { w: 400 });
}
// S3 · thêm: m = 16 bit, k = 3; an, binh, chi; code add
function S3() {
  const an = IDX().an, bn = IDX().binh, ch = IDX().chi, bits = B();
  const cell = {}; const T = { an: K.b3_dat - 0.5, binh: K.b3_binh - 2.1, chi: K.b3_chi - 1.56 }; const arrive = (w, j, d) => T[w] + d + j * 0.1;
  const set = {}; [['an', an], ['binh', bn], ['chi', ch]].forEach(([w, cs]) => cs.forEach((c, j) => { const ta = arrive(w, j, 0.4); if (set[c] === undefined || ta < set[c]) set[c] = ta; }));
  ARR('arr', 740, i => ({ v: set[i] !== undefined && NOW >= set[i] ? 1 : 0, t: set[i] }), K.b3_mang - 0.1, { stag: 0.025 });
  if (NOW < K.b3_bam) TC('mk', 'm = 16 bit', 330, 48, K.b3_mang, { mono: true }); else TC('mk2', 'm = 16 bit · k = 3', 330, 48, -1, { mono: true, mode: 'none' });
  RULE('shelf', 500, 230, 850, K.b3_bam - 0.25);
  CHIP('c_an', 310, 430, 160, 'an', K.b3_bam); CHIP('c_binh', 540, 430, 160, 'binh', T.binh - 0.35); CHIP('c_chi', 770, 430, 160, 'chi', T.chi - 0.35);
  FAN(310, 502, an, 740, T.an, 0.4, 0.1); FAN(540, 502, bn, 740, T.binh, 0.4, 0.1); FAN(770, 502, ch, 740, T.chi, 0.4, 0.1);
  if (NOW > arrive('binh', 1, 0.4) && NOW < arrive('binh', 1, 0.4) + 0.5) { const k = (NOW - arrive('binh', 1, 0.4)) / 0.5; g.save(); g.strokeStyle = INK; g.lineWidth = 3; g.strokeRect(cellX(2) - 24 - 8 * k, 740 + 21 - 24 - 8 * k, 48 + 16 * k, 48 + 16 * k); g.restore(); }
  const tbits = arrive('chi', 2, 0.4) + 0.1; if (NOW >= tbits) TC('bits', ON.bits, 868, 42, tbits, { mono: true, ls: 1.2 });
  CODE('add', ON.code.slice(0, 3), 920, K.b3_dat);
}
// S4 · kiểm tra: dung dừng ở ô 0, an qua cả ba
function S4() {
  const bits = B(), iv = IDX(); const phase2 = NOW >= K.b4_ca - 0.5, who = phase2 ? 'an' : 'dung', cs = iv[who], tk = phase2 ? K.b4_ca - 0.2 : K.b4_mot + 0.0;
  ARR('arr', 740, i => ({ v: bits[i], t: -9, mark: !phase2 && NOW >= K.b4_0 + 0.05 && i === 5 }), -1);
  CHIP('c_' + who, CX, 430, 200, who, tk);
  const tl = phase2 ? K.b4_ca - 0.1 : K.b4_mot + 0.25; FAN(CX, 492, cs, 740, tl, 0.4, 0.1, { retract: phase2 ? undefined : K.b4_ca - 0.55 });
  if (!phase2) { RECT('vA', 220, 830, 640, 130, K.b4_chac - 0.1, { fill: PALE }); TC('vAt', 'chắc chắn không có', 886, 46, K.b4_chac, { w: 700 }); TC('vAo', ON.out_dung, 934, 30, K.b4_chac + 0.25, { mono: true }); }
  else { RECT('vB', 220, 830, 640, 130, K.b4_co - 0.2, { fill: YEL }); TC('vBt', 'có thể có', 886, 46, K.b4_co - 0.05, { w: 700 }); TC('vBo', ON.out_an, 934, 30, K.b4_co + 0.2, { mono: true }); }
  CODE('mc', [ON.code[4], ON.wrapped[0], ON.wrapped[1]], 1010, K.b4_kt);
}
// S5 · false positive
function S5() {
  const bits = B(), iv = IDX(), st = ON.stranger; const tri = [['an', 310], ['binh', 540], ['chi', 770]];
  ARR('arr', 740, i => ({ v: bits[i], t: -9 }), -1);
  const p0 = K.b5_bit, p1 = K.b5_chuoi - 0.5, p2 = K.b5_phan - 0.0;
  if (NOW >= p0 && NOW < p1 + 0.45) { RULE('shelf', 500, 230, 850, p0 - 0.1); tri.forEach(([w, x]) => { CHIP('s_' + w, x, 430, 160, w, p0); FAN(x, 502, iv[w], 740, p0 + 0.2, 0.35, 0.06, { retract: p1, noprobe: false, r: 10 }); }); }
  if (NOW >= K.b5_chuoi - 0.1 && NOW < p2 + 0.05) { CHIP('s_str', CX, 430, 230, 'chuỗi lạ', K.b5_chuoi - 0.1); FAN(CX, 492, st, 740, K.b5_chuoi + 0.2, 0.4, 0.1, { retract: NOW >= p2 - 0.45 ? p2 - 0.45 : undefined }); }
  if (NOW >= p2 + 0.05) { CHIP('s_add', CX, 430, 230, 'đã thêm', p2 + 0.05); FAN(CX, 492, iv.an, 740, p2 + 0.35, 0.4, 0.1); }
  TC('a1', 'chuỗi lạ + k bit trùng tình cờ', 862, 38, K.b5_chuoi + 0.35, { w: 600 });
  if (NOW >= K.b5_ta + 0.05) { const m = inkM('= false positive', '700 38px BVP'), k = ss((NOW - K.b5_ta - 0.05) / 0.3); g.fillStyle = YEL; g.fillRect(CX - m.w / 2 - 16, 888, (m.w + 32) * k, 58); shapeBox('fpbar', CX - m.w / 2 - 16, 888, CX + m.w / 2 + 16, 946, { ctr: CX }); TC('a2', '= false positive', 929, 38, K.b5_ta + 0.1, { w: 700 }); }
  if (NOW >= K.b5_phan + 0.15) RUNS('b1', CX, 1030, [{ s: 'đã thêm', size: 34, w: 600 }, { arrow: true, w: 54 }, { s: 'đủ k bit = 1', size: 34, w: 600 }], K.b5_phan + 0.15, { max: 720 });
  if (NOW >= K.b5_bo - 0.45) RUNS('b2', CX, 1080, [{ arrow: true, w: 54 }, { s: 'không bị bỏ sót (nếu không xoá bit)', size: 34, w: 600 }], K.b5_bo - 0.45, { max: 720 });
  if (NOW >= K.b5_mien - 0.1) { TC('fn1', 'false negative = 0 ở cả 4 cấu hình đo', 1170, 32, K.b5_mien - 0.1, { w: 400 }); TC('fn2', '(không xoá bit)', 1220, 32, K.b5_mien, { w: 400 }); }
}
// S6 · bảng số đo: đĩa vàng (đo) + vòng mực (công thức), diện tích tỉ lệ
function S6() {
  const rows = ON.rows, R0 = 70, RATE0 = rows[0].fp, y0 = 392, pitch = 168, tr = [K.b6_4 - 0.2, K.b6_8 - 0.2, K.b6_23 + 0.35, K.b6_16 - 0.2];
  TC('k1', '1000 phần tử giả định, 100000 truy vấn lạ,', 316, 30, K.b6_doi - 0.1, { w: 400 }); TC('k2', 'seed cố định', 364, 30, K.b6_doi + 0.05, { w: 400 });
  rows.forEach((r, i) => {
    const t = tr[i]; if (NOW < t) return; const y = y0 + i * pitch;
    RULE('rule' + i, y, 180, 900, t);
    TX({ id: 'r' + i + 'a', s: r.t[0], x: 200, y: y + 50, size: 34, w: 600, align: 'l', t0: t + 0.1, grp: 'row' });
    TX({ id: 'r' + i + 'b', s: r.t[1], x: 200, y: y + 94, size: 30, w: 400, align: 'l', t0: t + 0.2, grp: 'row' });
    if (r.t[2]) TX({ id: 'r' + i + 'c', s: r.t[2], x: 200, y: y + 142, size: 30, w: 400, align: 'l', t0: t + 0.3, grp: 'row' });
    const cx = 811, cy = y + 86, rm = R0 * Math.sqrt(r.fp / RATE0), rf = R0 * Math.sqrt(r.th / RATE0), kd = back(clamp((NOW - t - 0.2) / 0.5), 1.3);
    rg(cx, cy, Math.max(0, rm * kd), YEL);
    const tf = K.b6_cong - 0.05 + i * 0.14, kf = seg(NOW, tf, tf + 0.45);
    if (kf > 0) { g.save(); g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.arc(cx, cy, rf + 1.5, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * eo(kf)); g.stroke(); g.restore(); }
    shapeBox('disc' + i, cx - Math.max(rm, rf) - 3, cy - Math.max(rm, rf) - 3, cx + Math.max(rm, rf) + 3, cy + Math.max(rm, rf) + 3);
  });
  RUNS('fm', CX, 1136, [{ s: 'Công thức:', size: 32, w: 400 }, { s: ON.formula, size: 34, mono: true }], K.b6_cong - 0.1, { gap: 16, max: 720 });
  TC('fx', '(xấp xỉ)', 1182, 30, K.b6_cong + 0.25, { w: 400 });
  TC('cfg', 'một cấu hình đo, không phải mọi trường hợp', 1240, 30, K.b6_so + 0.05, { w: 600 });
}
// S7 · nguồn: Bigtable, Cassandra
const BIG = [{ t: 'Bigtable: Bloom filter tuỳ chọn, giảm số lần đọc đĩa' }];
const CAS = [{ t: 'Cassandra (docs): xác suất sai mặc định 0.01 (0.1 với LCS)' }];
function wrapRuns(segs, maxW, size) {
  const toks = []; segs.forEach(sg => sg.t.split(/(?<= )/).forEach(w => w && toks.push({ s: w, mono: sg.mono })));
  const lines = [[]]; let cur = 0; toks.forEach(tk => { const f = tk.mono ? `500 ${size}px JBM` : `400 ${size}px BVP`; g.font = f; g.letterSpacing = tk.mono ? '0.4px' : '0px'; const w = g.measureText(tk.s).width; if (cur + w > maxW + 0.01 && lines[lines.length - 1].length) { lines.push([]); cur = 0; } lines[lines.length - 1].push({ ...tk, w }); cur += w; });
  return lines;
}
function PARA(id, segs, x, y, t0, size = 30, lh = 48) {
  const lines = wrapRuns(segs, 652, size); lines.forEach((ln, i) => { let xx = x, tx = ln.map(tk => tk.s).join(''); const t = t0 + i * 0.1; if (NOW < t) return;
    const k = clamp((NOW - t) / 0.3); const wTot = ln.reduce((a, b) => a + b.w, 0); g.save(); g.beginPath(); g.rect(x - 4, y + i * lh - size * 1.1, (wTot + 8) * ss(k), size * 1.5); g.clip();
    ln.forEach(tk => { g.font = tk.mono ? `500 ${size}px JBM` : `400 ${size}px BVP`; g.letterSpacing = tk.mono ? '0.4px' : '0px'; g.fillStyle = INK; g.textBaseline = 'alphabetic'; g.fillText(tk.s, xx, y + i * lh); xx += tk.w; }); g.restore();
    const mm = inkM(tx.trimEnd(), '400 ' + size + 'px BVP'); BOX.push({ id: id + i, text: tx, x0: x, x1: x + wTot, y0: y + i * lh - mm.asc, y1: y + i * lh + mm.desc, a: 1, done: k >= 1, grp: 'para', ctr: null, u: false, size }); });
  return lines.length;
}
function S7() {
  const tq = K.b7_big + 0.1; const cs = [350, 540, 730];
  [PALE, YEL, PALE].forEach((c, i) => { const k = back(clamp((NOW - (tq + 0.1 * i)) / 0.4), 1.3); if (NOW < tq + 0.1 * i) return; g.fillStyle = c; const s = 110 * k; g.fillRect(cs[i] - s / 2, 340 + 55 - s / 2, s, s); });
  shapeBox('sst', 295, 340, 785, 450, { ctr: CX }); if (NOW >= tq) { rg(CX, 286, 16, GREEN); }
  if (NOW >= tq + 0.35) { const k = eo((NOW - tq - 0.35) / 0.4); g.save(); g.strokeStyle = INK; g.lineWidth = 2.5; [350, 730].forEach(x => { g.beginPath(); g.moveTo(CX, 302); g.lineTo(lerp(CX, x, k), lerp(302, 336, k)); g.stroke(); }); g.beginPath(); g.moveTo(CX, 302); g.lineTo(CX, lerp(302, 336, k)); g.stroke();
    if (k > .9) { [350, 730].forEach(x => { const s = 22; g.lineWidth = 4; g.beginPath(); g.moveTo(x - s, 395 - s); g.lineTo(x + s, 395 + s); g.moveTo(x + s, 395 - s); g.lineTo(x - s, 395 + s); g.stroke(); }); } g.restore(); }
  cs.forEach((x, i) => TX({ id: 'ssl' + i, s: 'SSTable', x, y: 498, size: 30, mono: true, t0: K.b7_sst - 0.3 + i * 0.1, d: 0.3 }));
  TC('mh', '(hình minh hoạ)', 548, 30, K.b7_sst - 0.3, { w: 400 });
  const tb = K.b7_big - 0.04, tc = tb + 0.45, nb = wrapRuns(BIG, 652, 30).length, nc = wrapRuns(CAS, 652, 30).length, hb = 28 + 28 + (nb - 1) * 48 + 40, hc = 28 + 28 + (nc - 1) * 48 + 40;
  RECT('bigC', 190, 590, 700, hb, tb, { d: 0.3 }); PARA('bg', BIG, 214, 590 + 56, tb + 0.15);
  RECT('casC', 190, 590 + hb + 36, 700, hc, tc, { d: 0.3 }); PARA('cs', CAS, 214, 590 + hb + 36 + 56, tc + 0.15);
}
// S8 · xoá làm hỏng
function S8() {
  const iv = IDX(), bits = B(), tdel = K.b8_xoa - 0.0, delk = i => iv.an.includes(i) && NOW >= tdel + 0.12 * iv.an.indexOf(i);
  ARR('arr', 640, i => { const del = delk(i); return { v: del ? 0 : bits[i], t: del ? tdel + 0.12 * iv.an.indexOf(i) : -9 }; }, -1);
  RUNS('a', CX, 320, [{ s: 'không lưu phần tử', size: 32, w: 600 }, { arrow: true, w: 54 }, { s: 'không liệt kê được', size: 32, w: 600 }], K.b8_luu - 0.2, { max: 720 });
  CHIP('d_an', 400, 400, 160, 'an', K.b8_luu + 0.4, { fill: NOW >= tdel ? PALE : PAPER }); CHIP('d_binh', 680, 400, 160, 'binh', K.b8_luu + 0.5, { fill: NOW >= K.b8_hong - 0.3 ? PALE : PAPER });
  FAN(400, 462, iv.an, 640, K.b8_luu + 0.9, 0.4, 0.1, { retract: tdel + 0.3 }); FAN(680, 462, iv.binh, 640, K.b8_luu + 1.0, 0.4, 0.1);
  if (NOW >= K.b8_hong - 0.3) { const k = seg(NOW, K.b8_hong - 0.3, K.b8_hong + 0.1); g.save(); g.strokeStyle = INK; g.lineWidth = 4.5; const x = cellX(2), y = 640 + 21, s = 22 * k; g.beginPath(); g.moveTo(x - s, y - s); g.lineTo(x + s, y + s); g.moveTo(x + s, y - s); g.lineTo(x - s, y + s); g.stroke(); g.restore(); }
  RUNS('b1', CX, 770, [{ s: 'xoá bằng cách đặt bit về 0', size: 32, w: 600 }, { arrow: true, w: 46 }, { s: 'hỏng:', size: 32, w: 600 }], K.b8_dat + 0.05, { max: 720 });
  // khung "phép đo riêng": chú thích đo, kết quả 2 và đĩa hiện CÙNG LÚC (tách khỏi sơ đồ an/binh phía trên)
  const tm = K.b8_hong - 0.05; RECT('mbox', 190, 850, 700, 330, tm, { d: 0.3 });
  TC('m0', 'phép đo riêng:', 904, 32, tm + 0.05, { w: 700 }); TC('n1', 'xoá bit của user0, 1000 phần tử, k=6', 954, 30, tm + 0.1, { w: 400 });
  TC('b2', '2 phần tử thật bị báo "chắc chắn không có"', 1012, 30, tm + 0.15, { w: 400 });
  { const k = back(clamp((NOW - tm - 0.2) / 0.4), 1.4); if (NOW >= tm + 0.2) { rg(CX, 1100, 44 * k, PALE); shapeBox('two', CX - 44, 1056, CX + 44, 1144, { ctr: CX }); TC('two', '2', 1120, 56, tm + 0.3, { w: 700, mode: 'none' }); } }
  TC('c1', 'counting Bloom filter =', 1236, 34, K.b8_can, { w: 600 }); TC('c2', 'biến thể cho phép xoá', 1288, 34, K.b8_can + 0.15, { w: 600 });
}
// S9 · chốt: hai thẻ phán quyết
function S9() {
  RECT('t1', 220, 540, 640, 180, K.b9_chac - 0.15, { fill: PALE }); TC('t1a', 'Chắc chắn không có', 616, 46, K.b9_chac, { w: 700 }); RUNS('t1b', CX, 676, [{ arrow: true, w: 54 }, { s: 'bỏ qua', size: 38, w: 600 }], K.b9_bo - 0.05);
  RECT('t2', 220, 780, 640, 220, K.b9_co - 0.2, { fill: YEL }); TC('t2a', 'Có thể có', 856, 46, K.b9_co - 0.05, { w: 700 }); RUNS('t2b', CX, 920, [{ arrow: true, w: 46 }, { s: 'vẫn phải kiểm tra', size: 36, w: 600 }], K.b9_van - 0.05, { max: 600 }); TC('t2c', 'ở nguồn thật', 976, 36, K.b9_nguon - 0.1, { w: 600 });
  TC('t3', 'Dữ liệu minh hoạ là giả định', 1100, 32, K.b9_co + 0.3, { w: 400 });
}
// S10 · outro
function S10() {
  [-1, 0, 1].forEach((d, i) => { const k = back(clamp((NOW - K.beat10 - 0.06 * i) / 0.4), 1.4); rg(CX + d * 60, 470, 15 * k, GREEN); }); shapeBox('dots', CX - 75, 455, CX + 75, 485, { ctr: CX });
  RECT('o', 180, 560, 720, 250, K.beat10 - 0.1); TC('o1', 'Follow kênh và ấn thích', 660, 56, K.b10_follow, { w: 700, d: 0.7 }); TC('o2', 'để không bỏ lỡ video mới!', 740, 52, K.b10_kenh + 0.9, { w: 700, d: 0.7 });
  RECT('tts', CX - 235, 880, 470, 62, K.tts0 - 0.2, { fill: PALE }); TC('tts', 'Giọng đọc tạo bằng TTS (AI)', 922, 32, K.tts0, { w: 400 });
}
// ═════════ dàn cảnh: lưỡi quét ngang giữa các cảnh ═════════
const SCN = [], BANDC = [YEL, BLUE, GREEN, PALE, YEL, BLUE, GREEN, PALE, YEL];
function frame(t) {
  NOW = t; BOX = []; MOVING_ = false; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.letterSpacing = '0px'; BG();
  let drawn = false;
  for (let i = 1; i < SCN.length; i++) {
    const a = SCN[i].a - 0.40, b = SCN[i].a + 0.05;
    if (t >= a && t < b) {
      MOVING_ = true; const u = eio((t - a) / (b - a)), ex = lerp(-70, W + 70, u);
      g.save(); g.beginPath(); g.rect(ex, 0, W, H); g.clip(); SCN[i - 1].fn(); g.restore();
      g.save(); g.beginPath(); g.rect(0, 0, ex - 70, H); g.clip(); SCN[i].fn(); g.restore();
      g.fillStyle = BANDC[i - 1]; g.fillRect(ex - 70, 0, 70, H); drawn = true; break;
    }
  }
  if (!drawn) { let cur = SCN[0]; for (let i = 1; i < SCN.length; i++) if (t >= SCN[i].a + 0.05) cur = SCN[i]; cur.fn(); }
  SUB();
}
async function boot() {
  TL = await (await fetch('timeline.json')).json(); K = TL.K; ON = await (await fetch('onscreen.json')).json(); TOOTH = mkTooth();
  await Promise.all(['400', '600', '700'].map(w => document.fonts.load(`${w} 40px BVP`, 'Ag đồng ắằẳẵặấầẩẫậ ềểễệ ơờởỡợ ưừửữự'))); await document.fonts.load('500 30px JBM', 'def add(self, item): 0123');
  const b = i => K['beat' + i];
  SCN.push({ a: 0, fn: S1 }, { a: b(2), fn: S2 }, { a: b(3), fn: S3 }, { a: b(4), fn: S4 }, { a: b(5), fn: S5 }, { a: b(6), fn: S6 }, { a: b(7), fn: S7 }, { a: b(8), fn: S8 }, { a: b(9), fn: S9 }, { a: b(10), fn: S10 });
  buildEvents();
  window.DUR = TL.dur; window.SUBS = TL.cues; window.EV = EVL;
  window.TEXTS = t => { frame(t); return BOX.map(b => ({ ...b })); }; window.MOVING = t => { frame(t); return MOVING_; };
  window.render = t => { frame(t); }; window.render(0); window.READY = true;
}
function buildEvents() {
  const E = EVL; E.length = 0; const iv = ON.idx;
  const probes = (t0, cs, dur = 0.4, st = 0.1, vv = .7, pan = 0) => cs.forEach((c, j) => { ev(t0 + dur + j * st, 'plink', { p: 64 + c * 1.2, v: vv, pan }); });
  // S1
  probes(K.b1_kt - 0.1 + 0.0, iv.an, 0.4, 0.14, .7); iv.an.forEach((c, j) => ev(K.b1_kt - 0.1 + 0.4 + j * 0.14, 'land', { v: .5 }));
  // S2
  ev(K.b2_chac - 0.15, 'clack', { v: .8 }); ev(K.b2_hoac - 0.05, 'clack', { v: .8 }); ev(K.b2_co, 'glock', { p: 84 });
  // S3
  const T3 = { an: K.b3_dat - 0.5, binh: K.b3_binh - 2.1, chi: K.b3_chi - 1.56 }; [['an', iv.an], ['binh', iv.binh], ['chi', iv.chi]].forEach(([w, cs]) => cs.forEach((c, j) => { ev(T3[w] + 0.4 + j * 0.1, 'tick', { p: 55 + c, v: .9, pan: (c - 8) / 12 }); ev(T3[w] + 0.4 + j * 0.1, 'clack', { v: .4 }); }));
  for (let i = 0; i < 16; i++) ev(K.b3_mang - 0.1 + i * 0.025, 'tick', { p: 60 + i * 0.5, v: .25 }); ev(K.b3_bam, 'whoosh', { v: .3 });
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) ev(K.b3_dat + 0.15 + i * 0.18 + j * 0.05, 'type');
  // S4
  iv.dung.forEach((c, j) => ev(K.b4_mot + 0.25 + 0.4 + j * 0.1, 'plink', { p: 62 + c, v: .6 })); ev(K.b4_0 + 0.05, 'clack', { v: 1 }); ev(K.b4_chac, 'pizz', { p: 45 });
  iv.an.forEach((c, j) => ev(K.b4_ca - 0.1 + 0.4 + j * 0.1, 'plink', { p: 70 + c * 0.8, v: .6 })); ev(K.b4_co - 0.1, 'glock', { p: 84 }); ev(K.b4_co - 0.2, 'clack', { v: .8 });
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) ev(K.b4_kt + 0.15 + i * 0.18 + j * 0.05, 'type');
  // S5
  [[310, iv.an], [540, iv.binh], [770, iv.chi]].forEach(([x, cs], q) => cs.forEach((c, j) => ev(K.b5_bit + 0.2 + 0.35 + j * 0.06 + q * 0.01, 'tick', { p: 58 + c, v: .5, pan: (x - 540) / 300 })));
  ON.stranger.forEach((c, j) => ev(K.b5_chuoi + 0.2 + 0.4 + j * 0.1, 'plink', { p: 66 + c, v: .7 })); ev(K.b5_ta + 0.05, 'glock', { p: 79 }); ev(K.b5_ta + 0.05, 'land', { v: 1.1 });
  iv.an.forEach((c, j) => ev(K.b5_phan + 0.35 + 0.4 + j * 0.1, 'plink', { p: 70 + c * 0.8, v: .6 })); ev(K.b5_mien, 'pop', { p: 76 });
  // S6
  [K.b6_4 - 0.2, K.b6_8 - 0.2, K.b6_23 + 0.35, K.b6_16 - 0.2].forEach((t, i) => { ev(t + 0.1, 'thud', { v: [1.1, .9, .7, .5][i] }); ev(t + 0.35, 'pop', { p: [72, 76, 79, 83][i] }); });
  ON.rows.forEach((r, i) => ev(K.b6_cong - 0.05 + i * 0.14, 'tick', { p: 66 + i * 3, v: .6 }));
  // S7
  ev(K.b7_big + 0.1, 'clack'); ev(K.b7_big + 0.2, 'clack'); ev(K.b7_big + 0.3, 'clack'); ev(K.b7_big - 0.04, 'clack', { v: .6 }); ev(K.b7_big + 0.41, 'clack', { v: .6 }); ev(K.b7_big + 0.45, 'glock', { p: 86 });
  // S8
  ev(K.b8_luu + 0.4, 'clack', { v: .5 }); ev(K.b8_luu + 0.5, 'clack', { v: .5 }); iv.an.forEach((c, j) => ev(K.b8_xoa + 0.12 * j, 'snap', { v: .9 })); ev(K.b8_hong - 0.1, 'clack', { v: 1 }); ev(K.b8_hong + 0.3, 'pizz', { p: 43 }); ev(K.b8_can, 'glock', { p: 81 });
  // S9, S10
  ev(K.b9_chac - 0.1, 'clack'); ev(K.b9_chac, 'pizz', { p: 45 }); ev(K.b9_co - 0.15, 'clack'); ev(K.b9_co, 'glock', { p: 86 }); ev(K.beat10, 'glock', { p: 88 });
  for (let i = 2; i <= 10; i++) ev(K['beat' + i] - 0.4, 'whoosh', { v: .6 });
  const cue = (n, t) => E.push({ t, type: 'cue', name: n }); for (let i = 2; i <= 10; i++) cue('b' + i, K['beat' + i]);
  E.sort((a, b) => a.t - b.t);
}
boot();
