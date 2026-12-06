// film.js — ALG-03 "Vì sao Binary Search nhanh đến vậy?" · Lemo-Opuscar style `spreadsheet` · 1080×1920 · 24 fps
// render(t) thuần theo t. Mọi mốc từ timeline.json (K), mọi chuỗi số từ onscreen.json (ON, do code tính + assert).
// Cấu trúc: vỏ bảng tính cố định (không zoom) + sheet cuộn theo "section" (mỗi nhịp một vùng làm việc, cách nhau 1536 px thế giới).
import { W, H, clamp, lerp, seg, eio, eo, ss, hash, mix, UI, MONO, P, typed, popK, caretOn, colLetter } from './engine.js';

let TL, K, ON, g, REC = [], RECON = true, ZC = { cx: 540, cy: 880, z: 1 }, SCR = 0, CUR_T = 0;
const k = n => { const v = K[n]; if (v === undefined) throw new Error('thiếu mốc ' + n); return v; };
const SY0 = 350, SY1 = 1800, RH = 48, SEC = 1536;
const COLX = [60, 190, 330, 470, 610, 750, 890, 1030, 1170, 1310];
const Y0 = i => i * SEC;
export const dur = () => TL.dur;
export function setData(tl, on) {
  TL = tl; K = tl.K; ON = on;
  console.assert(ON.a16.length === 16 && ON.steps.length === 4 && ON.code.length === 11, 'onscreen.json lệch');
}

// ───────── camera: cuộn (hop), đẩy, kéo ─────────
const HOPS = [['H1', 0, 1], ['H2', 1, 2], ['H3', 2, 3], ['H4', 3, 4], ['H5', 4, 5], ['H6', 5, 6], ['H7', 6, 7]];
function scrollAt(t) { let s = 0; for (const [n, a, b] of HOPS) s += (Y0(b) - Y0(a)) * eio(seg(t, k(n + '_0'), k(n + '_1'))); return s; }
function zoomAt(t) {
  const a = eio(seg(t, k('push0'), k('push1'))), r = eio(seg(t, k('H6_0'), k('H6_1'))), b = eio(seg(t, k('pull0'), k('pull1')));
  return { z: 1 + .06 * a * (1 - r) - .06 * b, cy: t < 58 ? 700 : 800 };
}
export function moving(t) {
  for (const [n] of HOPS) if (t > k(n + '_0') && t < k(n + '_1')) return true;
  const z = zoomAt(t).z, z2 = zoomAt(t + .05).z; return Math.abs(z - z2) > 1e-5;
}

// ───────── fold (hidden rows) trong section 2 ─────────
const FOLDS = [{ r: [0, 7], a: 'foldA0', b: 'foldA1' }, { r: [8, 11], a: 'foldB0', b: 'foldB1' }, { r: [13, 15], a: 'foldC0', b: 'foldC1' }];
const R2 = 66;                                             // hàng tuyệt đối (0-based) của hàng đầu dải trong sheet
function rowH(j, t) { for (const f of FOLDS) if (j >= f.r[0] && j <= f.r[1]) return RH * (1 - eio(seg(t, k(f.a), k(f.b)))); return RH; }
const dTop = (j, t) => { let y = 96; for (let i = 0; i < j; i++) y += rowH(i, t); return y; };   // dy (trong section 2) của đỉnh hàng j
const dBot = t => dTop(16, t);
function worldY(r, t) { if (r <= R2) return r * RH; if (r <= R2 + 16) return R2 * RH + (dTop(r - R2, t) - 96); return r * RH - (768 - (dBot(t) - 96)); }

// ───────── hệ toạ độ & ghi nhận chữ ─────────
const sy = (sec, dy) => SY0 + Y0(sec) + dy - SCR;           // y màn hình (trước zoom) của điểm (section, dy)
const y2 = (dy, t) => sy(2, dy >= 864 ? dy + (dBot(t) - 864) : dy);   // section 2: phần dưới dải trôi theo hàng gập
const zx = x => ZC.cx + (x - ZC.cx) * ZC.z, zy = y => ZC.cy + (y - ZC.cy) * ZC.z;
function rec(o) { if (RECON) REC.push(o); }
function txt(s, x, y, font, col, o = {}) {
  if (!s) return; const al = o.a === undefined ? 1 : o.a; if (al <= 0.001) return;
  if (o.full !== undefined || (o.ctr !== undefined && (o.align || 'center') === 'center')) {   // căn theo NÉT MỰC của chuỗi đầy đủ (không theo ô ký tự)
    const f = o.full !== undefined ? o.full : s, c0 = o.ctr !== undefined ? o.ctr : 540; g.font = font; g.letterSpacing = font.includes('Mono') ? '0.05px' : '0px'; g.textAlign = 'left'; g.textBaseline = 'middle';
    const m0 = g.measureText(f); x = c0 - (-m0.actualBoundingBoxLeft + m0.actualBoundingBoxRight) / 2; o = { ...o, align: 'left', ctr: s === f ? c0 : undefined };
  }
  g.font = font; g.textAlign = o.align || 'center'; g.textBaseline = 'middle'; g.letterSpacing = o.ls || (font.includes('Mono') ? '0.05px' : '0px');
  g.globalAlpha = al; g.fillStyle = col; g.fillText(s, x, y + 1); g.globalAlpha = 1;
  if (o.id && RECON) {
    const m = g.measureText(s), x0 = x - m.actualBoundingBoxLeft, x1 = x + m.actualBoundingBoxRight, y0 = y + 1 - m.actualBoundingBoxAscent, y1 = y + 1 + m.actualBoundingBoxDescent;
    const sc = o.screen;
    rec({ id: o.id, grp: o.grp || 'txt', text: s, x0: sc ? x0 : zx(x0), x1: sc ? x1 : zx(x1), y0: sc ? y0 : zy(y0), y1: sc ? y1 : zy(y1), a: al, ctr: o.ctr, cl: o.cl });
  }
  g.letterSpacing = '0px';
}
const tw = (s, font) => { g.font = font; g.letterSpacing = font.includes('Mono') ? '0.05px' : '0px'; const w = g.measureText(s).width; g.letterSpacing = '0px'; return w; };
function fit(s, px, maxW, weight = 700, fam = UI) { let p = px; while (p > 18 && tw(s, `${weight} ${p}px ${fam}`) > maxW) p -= 1; return p; }
const rect = (x, y, w, h, f) => { g.fillStyle = f; g.fillRect(x, y, w, h); };
function box(x0, y0, x1, y1, fill, border = P.ink, lw = 2, id, ctr) {
  if (fill) rect(x0, y0, x1 - x0, y1 - y0, fill);
  if (border) { g.lineWidth = lw; g.strokeStyle = border; g.strokeRect(x0 + lw / 2, y0 + lw / 2, x1 - x0 - lw, y1 - y0 - lw); }
  if (id && RECON) rec({ id, grp: 'frame', text: '', x0: zx(x0), x1: zx(x1), y0: zy(y0), y1: zy(y1), a: 1, ctr });
}
const line = (x1, y1, x2, y2, col, w = 1) => { g.strokeStyle = col; g.lineWidth = w; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); };
function flashRect(x0, y0, x1, y1, t, t0, d = .14, amt = .85) { const u = (t - t0) / d; if (u >= 0 && u < 1) { g.globalAlpha = (1 - u) * amt; rect(x0, y0, x1 - x0, y1 - y0, '#fff'); g.globalAlpha = 1; } }
const appear = (t, t0, d = .16) => seg(t, t0, t0 + d);
const OUTSET = 6;

// ───────── nội dung: hằng số chữ (nhãn của storyboard, số lấy từ ON) ─────────
const L = {
  title: ['Vì sao Binary Search', 'nhanh đến vậy?'],
  def: ['1 lần so sánh =', 'đọc a[i], đối chiếu với x'],
  cmp: ['bằng', 'nhỏ hơn', 'lớn hơn'],
  inv: ['bất biến: x nếu có thì', 'nằm trong a[low..high]'],
  cond2: ['2. truy cập theo chỉ số nhanh', '(mảng, list Python)'],
  unsortedLbl: 'Ví dụ chưa sắp xếp:',
  src_java: ['Java Arrays.binarySearch', '“If it is not sorted,', 'the results are undefined.”'],
  bisectLbl: 'vị trí chèn', bisect_note: ['có hay không:', 'kiểm i < len(a) và a[i] == x'],
  take1: 'Đã sắp xếp', take2: ['mỗi lần bỏ ít nhất', 'khoảng một nửa'],
  outro: 'Follow kênh và ấn thích để không bỏ lỡ video mới!', tts: 'Giọng đọc tạo bằng TTS (AI)',
  tblTitle: 'Bảng tối đa (số lần so sánh)', theo_cong_thuc: '(theo công thức)',
};
const split2 = (s, sep) => { const i = s.indexOf(sep); return [s.slice(0, i + sep.length - 1), s.slice(i + sep.length)]; };

// ───────── dải 16 hàng ─────────
const COLS = { lo: [190, 330], i: [330, 470], a: [470, 610], mid: [610, 750], hi: [750, 890] };
const rowCenterY = (j, t) => y2(dTop(j, t) + rowH(j, t) / 2, t);

// trạng thái từng hàng theo thời gian
function rowState(j, t) {
  const s = { paint: t >= k('sw0') + (k('sw1') - k('sw0')) * j / 15, grey: 0, strike: 0, amber: false, painted0: k('sw0') + (k('sw1') - k('sw0')) * j / 15 };
  const gr = (t0, t1, a) => { s.grey = Math.max(s.grey, seg(t, t0, t1)); };
  if (j <= 6) { const t0 = k('greyL0') + j * .12; s.grey = Math.max(s.grey, seg(t, t0, t0 + .25)); }
  if (j <= 7) { const t0 = k('strike1_0') + j * .05; s.strike = Math.max(s.strike, seg(t, t0, t0 + .3)); s.grey = Math.max(s.grey, seg(t, t0, t0 + .25)); }
  if (j >= 8 && j <= 11) { const t0 = k('strike2_0') + (j - 8) * .04; s.strike = seg(t, t0, t0 + .15); s.grey = seg(t, t0, t0 + .15); }
  if (j >= 13 && j <= 15) { const t0 = k('strike3_0') + (j - 13) * .04; s.strike = seg(t, t0, t0 + .15); s.grey = seg(t, t0, t0 + .15); }
  const mr = midRow(t); if (j === mr.row && s.grey < .01 && mr.on) s.amber = true;
  if (j === 12 && t >= k('found')) s.amber = true, s.found = true;
  return s;
}
function midRow(t) {   // hàng của thẻ mid theo thời gian
  if (t < k('mid1')) return { row: -1, on: false };
  if (t < k('mid2')) return { row: 7, on: true };
  if (t < k('mid3')) return { row: 11, on: true };
  if (t < k('mid4')) return { row: 13, on: true };
  return { row: 12, on: true };
}
function loRow(t) { return t < k('lohi') ? -1 : t < k('lo8') ? 0 : t < k('lo12') ? 8 : 12; }
function hiRow(t) { return t < k('lohi') + .15 ? -1 : t < k('hi12') ? 15 : 12; }

function drawStrip(t) {   // section 2: tiêu đề + dải 16 hàng + thẻ
  const T0 = sy(2, 0);
  // ô gộp "tìm x = 38"
  const s0 = typed(ON.find_target, t, k('tim0'), k('tim1'));
  if (t >= k('H2_1') - .1) {
    box(340, T0, 740, T0 + 48, '#fff', P.ink, 2.5, 'x_target_frame', 540);
    txt(s0, 540, T0 + 24, `700 34px ${UI}`, P.ink, { id: 'x_target', grp: 'cell', full: ON.find_target });
    if (t >= k('tim0') && t < k('tim1') + .15 && caretOn(t)) rect(540 - tw(ON.find_target, `700 34px ${UI}`) / 2 + tw(s0, `700 34px ${UI}`) + 4, T0 + 10, 3, 28, P.ink);
  }
  // tiêu đề cột i, a[i]
  const hy = sy(2, 48);
  for (const [nm, c] of [['i', COLS.i], ['a[i]', COLS.a]]) { box(c[0], hy, c[1], hy + 48, P.shell3, '#b9b8b2', 1); txt(nm, (c[0] + c[1]) / 2, hy + 24, `600 28px ${UI}`, '#55554f', { id: 'h_' + nm, grp: 'txt' }); }
  for (const c of [COLS.lo, COLS.mid, COLS.hi]) box(c[0], hy, c[1], hy + 48, P.shell3, '#c9c8c2', 1);
  // hàng
  for (let j = 0; j < 16; j++) {
    const h = rowH(j, t); if (h < .5) continue;
    const top = y2(dTop(j, t), t), st = rowState(j, t);
    const al = clamp((h - 30) / 14, 0, 1);
    for (const [c, val, kind] of [[COLS.i, String(j), 'i'], [COLS.a, ON.a16[j], 'a']]) {
      let fill = '#fff', ink = '#9a9a94';
      if (st.paint) { fill = P.limePale; ink = P.ink; }
      if (st.grey > 0) { fill = mix(fill, P.grey, st.grey); ink = mix(ink, P.greyInk, st.grey); }
      if (st.amber) { fill = kind === 'a' ? P.amber : mix(P.limePale, P.amber, .35); ink = P.ink; }
      rect(c[0], top, c[1] - c[0], h, fill);
      g.lineWidth = 1; g.strokeStyle = st.paint ? 'rgba(6,4,18,.42)' : P.line; g.strokeRect(c[0] + .5, top + .5, c[1] - c[0] - 1, h - 1);
      flashRect(c[0], top, c[1], top + h, t, st.painted0);
      txt(val, (c[0] + c[1]) / 2, top + h / 2, `${kind === 'a' ? 700 : 500} ${kind === 'a' ? 32 : 28}px ${UI}`, ink, { id: `r${j}${kind}`, grp: 'strip', a: al });
    }
    if (st.strike > 0) { const x0 = COLS.i[0] + 6, x1 = lerp(x0, COLS.a[1] - 6, st.strike); line(x0, top + h / 2, x1, top + h / 2, P.ink, 2.5); }
  }
  // thẻ low / mid / high
  const tag = (row, col, nm, fill, ink, tid, a = 1) => {
    if (row < 0 || rowH(row, t) < 30) return; const top = y2(dTop(row, t), t), h = rowH(row, t), c = COLS[col];
    box(c[0] + 12, top + 5, c[1] - 12, top + h - 5, fill, P.ink, 2);
    txt(nm, (c[0] + c[1]) / 2, top + h / 2, `700 30px ${UI}`, ink, { id: tid, grp: 'tag' });
  };
  const lr = loRow(t), hr = hiRow(t), mr = midRow(t);
  tag(lr, 'lo', 'low', '#fff', P.ink, 'tag_lo'); tag(hr, 'hi', 'high', '#fff', P.ink, 'tag_hi'); if (mr.on) tag(mr.row, 'mid', 'mid', P.amber, P.ink, 'tag_mid');
  // ô kết quả / ô khoảng (dưới dải)
  const ry = y2(880, t);
  if (t >= k('H2_1') - .1 && t < k('range0')) {
    const a = typed(ON.steps[0].result.split(' → ')[0], t, k('res0'), k('res1')), b = t >= k('arrow0') ? typed(' → ' + ON.steps[0].result.split(' → ')[1], t, k('arrow0'), k('arrow1')) : '';
    if (t >= k('res0') - .05) {
      box(190, ry, 890, ry + 76, '#fff', P.ink, 2.5, 'res_frame', 540);
      const full = a + b;
      txt(full, 540, ry + 38, `500 30px ${MONO}`, P.ink, { id: 'step_result', grp: 'cell', full: ON.steps[0].result });
    }
  }
  if (t >= k('range0')) {
    box(190, ry, 890, ry + 90, '#fff', P.ink, 2.5, 'range_frame', 540);
    const lab = L.chainLab;
    txt(lab, 540, ry + 22, `500 30px ${UI}`, P.ink, { id: 'range_lab', grp: 'cell', ctr: 540 });
    // dòng số: 16 → 8 → 4 → 1, từng đoạn gõ khi sheet vừa gập
    const parts = ON.chain.split(': ')[1].split(' → '), tms = [[k('range0'), k('range0') + .01], [k('foldA1') - .25, k('foldA1') - .05], [k('foldB1') - .25, k('foldB1') - .05], [k('foldC1') - .25, k('foldC1') - .05]];
    let sline = '';
    parts.forEach((p, q) => { const sh = typed((q ? ' → ' : '') + p, t, tms[q][0], tms[q][1]); sline += sh; });
    txt(sline, 540, ry + 66, `700 30px ${UI}`, P.ink, { id: 'range_nums', grp: 'cell', full: ON.chain.split(': ')[1] });
  }
  // hàng 13 ô tuần tự
  const sqy = y2(976, t);
  if (t >= k('seq0') - .1) {
    const cw = 52, x0 = 540 - 13 * cw / 2;
    for (let q = 0; q < 13; q++) {
      const tp = k('seq0') + (k('seq1') - k('seq0')) * q / 12, on = t >= tp;
      rect(x0 + q * cw, sqy, cw, 44, on ? P.indigo : '#fff'); g.lineWidth = 1; g.strokeStyle = on ? 'rgba(6,4,18,.5)' : P.line; g.strokeRect(x0 + q * cw + .5, sqy + .5, cw - 1, 43);
      flashRect(x0 + q * cw, sqy, x0 + (q + 1) * cw, sqy + 44, t, tp, .12, .7);
      txt(String(q + 1), x0 + q * cw + cw / 2, sqy + 22, `500 24px ${UI}`, on ? 'rgba(255,255,255,.8)' : '#b0b0aa');
    }
    rec2('seqrow', x0, sqy, x0 + 13 * cw, sqy + 44);
  }
  // chip
  const cy = y2(1040, t);
  if (t >= k('chipB')) { const u = appear(t, k('chipB')); chip(190, cy, 530, cy + 64, P.lime, P.ink, ON.chip_bin, 'chip_bin', u); flashRect(190, cy, 530, cy + 64, t, k('chipB')); }
  if (t >= k('chipS')) { const u = appear(t, k('chipS')); chip(550, cy, 890, cy + 64, P.indigo, '#fff', ON.chip_seq, 'chip_seq', u); flashRect(550, cy, 890, cy + 64, t, k('chipS')); }
}
function rec2(id, x0, y0, x1, y1) { if (RECON) rec({ id, grp: 'frame', text: '', x0: zx(x0), x1: zx(x1), y0: zy(y0), y1: zy(y1), a: 1 }); }
function chip(x0, y0, x1, y1, fill, ink, s, id, u = 1) { g.globalAlpha = u; box(x0, y0, x1, y1, fill, P.ink, 2.5); txt(s, (x0 + x1) / 2, (y0 + y1) / 2, `700 32px ${UI}`, ink, { id, grp: 'chip', a: u }); g.globalAlpha = 1; }
L.chainLab = 'Khoảng cần xét trước mỗi bước:';

// ───────── code `find` (dùng ở B1 và B5) ─────────
let CODEX = null;
function codeLayout() {
  if (CODEX) return CODEX; const f = `500 34px ${MONO}`; g.font = f; g.letterSpacing = '0.05px'; g.textAlign = 'left'; g.textBaseline = 'middle'; let mn = 1e9, mx = -1e9;
  for (const l of ON.code) { const m = g.measureText(l); mn = Math.min(mn, -m.actualBoundingBoxLeft); mx = Math.max(mx, m.actualBoundingBoxRight); }
  g.letterSpacing = '0px'; return CODEX = { x0: 540 - (mn + mx) / 2, f };
}
function drawCode(y0, hl, t, idp = 'code') {
  const C = codeLayout(), pitch = 41;
  box(236, y0, 844, y0 + 11 * pitch + 20, '#fbfaf6', P.ink, 2, idp + '_frame', 540);
  ON.code.forEach((l, i) => {
    const cy = y0 + 10 + i * pitch + pitch / 2;
    if (hl === i) { rect(240, y0 + 10 + i * pitch + 1, 600, pitch - 2, 'rgba(255,178,31,.38)'); }
    txt(l, C.x0, cy, C.f, P.ink, { align: 'left', id: `${idp}${i}`, grp: 'code' });
  });
}

// ───────── hero (ô được chọn) ─────────
// mỗi bước: {t, sec, rect: () => [x0,y0,x1,y1] (toạ độ trước zoom), ed: đang sửa, name}
let HERO = null;
function buildHero() {
  const H = [];
  const add = (t, f, ed = false, addr = null) => H.push({ t, f, ed, addr });
  const cell = (sec, x0, dy0, x1, dy1) => () => [x0, sy(sec, dy0), x1, sy(sec, dy1)];
  // B1
  add(0, cell(0, 550, 266, 890, 486));
  // B2
  add(k('b2_pop0'), cell(1, 190, 50, 890, 170), true);
  add(k('b2_doc'), cell(1, 470, 230, 610, 290));
  add(k('b2_x'), cell(1, 470, 390, 610, 450));
  add(k('cmp0'), cell(1, 270, 510, 450, 570)); add(k('cmp1'), cell(1, 450, 510, 630, 570)); add(k('cmp2'), cell(1, 630, 510, 810, 570));
  // B3
  add(k('tim0'), cell(2, 340, 0, 740, 48), true);
  const rowA = j => () => [COLS.a[0], y2(dTop(j, CUR_T), CUR_T), COLS.a[1], y2(dTop(j, CUR_T) + rowH(j, CUR_T), CUR_T)];
  for (let q = 0; q <= 5; q++) add(k('lohi') + q * .07, rowA(Math.round(q * 3)));      // 0 → 15 theo bước 3 hàng
  for (let q = 1; q <= 3; q++) add(k('mid1') - .3 + q * .1, rowA(Math.round(15 - q * 8 / 3)));  // 15 → 7
  add(k('mid1') + .05, rowA(7));
  add(k('lo8'), () => [COLS.lo[0], y2(dTop(8, CUR_T), CUR_T), COLS.lo[1], y2(dTop(8, CUR_T) + RH, CUR_T)]);
  add(k('mid2'), rowA(11)); add(k('mid3'), rowA(13)); add(k('mid4'), rowA(12));
  add(k('seq0'), () => { const x0 = 540 - 13 * 52 / 2; return [x0, y2(976, CUR_T), x0 + 52, y2(976, CUR_T) + 44]; });
  add(k('chipS') + .05, () => [550, y2(1040, CUR_T), 890, y2(1040, CUR_T) + 64]);
  // B5
  const cl = i => () => [240, sy(3, 30 + 10 + i * 41), 840, sy(3, 30 + 10 + (i + 1) * 41)];
  add(k('hl1'), cl(1)); add(k('inv0'), cell(3, 190, 740, 890, 830), true); add(k('hl3'), cl(3)); add(k('hl7'), cl(7)); add(k('hl9'), cl(9)); add(k('hl2'), cl(2));
  // B6
  const trow = r => cell(4, 180, [170, 240, 310, 380][r], 900, [240, 310, 380, 480][r]);
  add(k('t_row0'), trow(0)); add(k('t_row1'), trow(1)); add(k('t_row2'), trow(2)); add(k('t_row3'), trow(3)); add(k('t_amber'), trow(2));
  add(k('bound0'), cell(4, 180, 500, 900, 550), true);
  add(k('t20'), cell(4, 660, 310, 900, 380)); add(k('note0'), cell(4, 190, 650, 890, 740), true); add(k('o_log'), cell(4, 660, 80, 900, 170)); add(k('o_lin'), cell(4, 420, 80, 660, 170));
  // B7
  add(k('c1_0'), cell(5, 190, 30, 890, 120), true); add(k('c2_0'), cell(5, 190, 140, 890, 270), true);
  add(k('lbl0'), cell(5, 190, 330, 890, 380), true); add(k('red0'), () => [220, sy(5, 400), 300, sy(5, 480)]); add(k('red1'), () => [220 + 80 * 2, sy(5, 400), 220 + 80 * 3, sy(5, 480)]);
  add(k('miss0'), cell(5, 190, 500, 890, 560), true);
  // B8
  add(k('call0'), cell(6, 290, 30, 790, 100), true); add(k('ins0'), cell(6, 330, 170, 540, 230)); add(k('ins1'), cell(6, 540, 170, 750, 230));
  add(k('cell12'), () => [188 + 12 * 44, sy(6, 330), 188 + 13 * 44, sy(6, 380)]); add(k('bnote0'), cell(6, 190, 420, 890, 510), true);
  // B9
  add(k('t1_0'), cell(7, 330, 50, 750, 120), true); add(k('t2_0'), cell(7, 230, 160, 850, 270), true); add(k('t3_0'), cell(7, 190, 318, 890, 440), true);
  add(k('merge0'), cell(7, 190, 210, 890, 550), true);
  H.sort((a, b) => a.t - b.t);
  return H;
}
function heroNow(t) { if (!HERO) HERO = buildHero(); let q = 0; for (let i = 0; i < HERO.length; i++) if (t >= HERO[i].t) q = i; return { cur: HERO[q], prev: q > 0 ? HERO[q - 1] : null }; }
function drawHero(t) {
  CUR_T = t; const { cur, prev } = heroNow(t); if (t < cur.t) return;
  if (prev && t - cur.t < .2 && prev.t < cur.t) { const r = prev.f(), a = (1 - (t - cur.t) / .2) * .65; g.globalAlpha = a; rect(r[0], r[1], r[2] - r[0], r[3] - r[1], P.amber); g.globalAlpha = 1; }
  const [x0, y0, x1, y1] = cur.f(); if (y1 - y0 < 4) return;
  const lw = 3.5, o = lw + 3, w = x1 - x0, h = y1 - y0;
  g.lineWidth = lw; g.strokeStyle = P.ink; g.strokeRect(x0 - lw / 2, y0 - lw / 2, w + lw, h + lw);
  g.lineWidth = 2; g.strokeStyle = '#fff'; g.strokeRect(x0 - o, y0 - o, w + 2 * o, h + 2 * o);
  g.setLineDash([7, 5]); g.lineDashOffset = -t * 60; g.strokeStyle = P.amber; g.strokeRect(x0 - o, y0 - o, w + 2 * o, h + 2 * o); g.setLineDash([]);
  const hs = 10; rect(x1 - hs / 2 + 1, y1 - hs / 2 + 1, hs, hs, P.ink); g.strokeStyle = P.amber; g.lineWidth = 2; g.strokeRect(x1 - hs / 2 + 1, y1 - hs / 2 + 1, hs, hs);
}
export { heroNow };

// ───────── các section ─────────
function sec0(t) {
  const y = d => sy(0, d), st = 0;
  // tiêu đề
  box(190, y(0), 890, y(150), '#fff', P.ink, 3, 'title_frame', 540);
  const tp = Math.min(56, fit(L.title[0], 56, 640), fit(L.title[1], 56, 640));
  txt(L.title[0], 540, y(40), `800 ${tp}px ${UI}`, P.ink, { id: 'title0', grp: 'ttl', ctr: 540 });
  txt(L.title[1], 540, y(114), `800 ${tp}px ${UI}`, P.ink, { id: 'title1', grp: 'ttl', ctr: 540 });
  // nhãn n
  box(190, y(160), 890, y(252), '#fbfaf6', '#b9b8b2', 1, 'nlabel_frame', 540);
  const [n1, n2] = ON.label_n.split(' · ');
  txt(n1 + ' ·', 540, y(182), `500 30px ${UI}`, '#33322d', { id: 'nlabel0', grp: 'ttl', ctr: 540 });
  txt(n2, 540, y(228), `500 30px ${UI}`, '#33322d', { id: 'nlabel1', grp: 'ttl', ctr: 540 });
  // hai thẻ hook
  hookCards(y(266), t, k('b1_seq'), k('b1_bin'), true);
  drawCode(y(498), -1, t, 'code');
}
function hookCards(top, t, tL, tR, full) {
  const h = 220;
  const cardTxt = (cx, lines, num, ink, ids) => {
    txt(lines[0], cx, top + 30, `700 30px ${UI}`, ink, { id: ids + 'a', grp: 'card' });
    txt(lines[1], cx, top + 78, `500 30px ${UI}`, ink, { id: ids + 'b', grp: 'card' });
    const p = fit(num, 64, 300, 800); txt(num, cx, top + 140, `800 ${p}px ${UI}`, ink, { id: ids + 'n', grp: 'card' });
    if (full) txt('lần so sánh', cx, top + 196, `500 30px ${UI}`, ink, { id: ids + 'c', grp: 'card' });
  };
  box(190, top, 530, top + h, P.indigo, P.ink, 2.5, 'card_seq', 360); cardTxt(360, ['Tìm lần lượt:', 'tối đa'], ON.hook_seq, '#fff', 'cs');
  box(550, top, 890, top + h, P.lime, P.ink, 2.5, 'card_bin', 720); cardTxt(720, ['Chia đôi:', 'tối đa'], ON.hook_bin, P.ink, 'cb');
  if (tL !== undefined) { flashRect(190, top, 530, top + h, t, tL); flashRect(550, top, 890, top + h, t, tR); }
}
function sec1(t) {
  const y = d => sy(1, d);
  const u0 = appear(t, k('b2_pop0')); if (u0 > 0) { g.globalAlpha = u0; box(190, y(50), 890, y(170), '#fff', P.ink, 2.5, 'def_frame', 540); txt(L.def[0], 540, y(86), `700 40px ${UI}`, P.ink, { id: 'def0', grp: 'cell', ctr: 540, a: u0 }); txt(L.def[1], 540, y(136), `700 40px ${UI}`, P.ink, { id: 'def1', grp: 'cell', ctr: 540, a: u0 }); g.globalAlpha = 1; flashRect(190, y(50), 890, y(170), t, k('b2_pop0')); }
  const ua = appear(t, k('b2_doc')); if (ua > 0) { g.globalAlpha = ua; box(470, y(230), 610, y(290), P.indigoPale, P.ink, 2.5, 'ai_frame', 540); txt('a[i]', 540, y(260), `700 34px ${MONO}`, P.ink, { id: 'ai', grp: 'cell', ctr: 540, a: ua }); g.globalAlpha = 1; flashRect(470, y(230), 610, y(290), t, k('b2_doc')); }
  const ux = appear(t, k('b2_x')); if (ux > 0) { g.globalAlpha = ux; box(470, y(390), 610, y(450), P.limePale, P.ink, 2.5, 'x_frame', 540); txt('x', 540, y(420), `700 34px ${MONO}`, P.ink, { id: 'xcell', grp: 'cell', ctr: 540, a: ux }); g.globalAlpha = 1; }
  // mũi tên a[i] → x: vẽ trước các ô (đè lên viền) rồi các ô nằm trên; ở đây dây nằm giữa hai ô nên không chạm
  const ar = eo(seg(t, k('arrow_a0'), k('arrow_a1'))); if (ar > 0) {
    const ya = y(296), yb = lerp(ya, y(382), ar); line(540, ya, 540, yb, P.ink, 4);
    if (ar > .85) { g.fillStyle = P.ink; g.beginPath(); g.moveTo(540, y(386)); g.lineTo(530, y(370)); g.lineTo(550, y(370)); g.fill(); }
  }
  for (let q = 0; q < 3; q++) {
    const tp = k('cmp' + q), x0 = 270 + 180 * q, u = appear(t, k('cmpAppear')); if (u <= 0) continue;
    const on = t >= tp, fl = [P.limePale, P.indigoPale, P.indigoPale];
    g.globalAlpha = u; box(x0, y(510), x0 + 180, y(570), on ? P.limePale : '#fff', P.ink, 2.5, 'cmp_f' + q, null);
    txt(L.cmp[q], x0 + 90, y(540), `700 34px ${UI}`, P.ink, { id: 'cmp' + q, grp: 'cell', a: u }); g.globalAlpha = 1; flashRect(x0, y(510), x0 + 180, y(570), t, tp);
  }
  if (appear(t, k('cmpAppear')) > 0) rec2('cmp_row', 270, y(510), 810, y(570));
}
function sec2(t) { drawStrip(t); }
function sec3(t) {
  const y = d => sy(3, d);
  const hl = (() => { const a = [[k('hl2'), 2], [k('hl9'), 9], [k('hl7'), 7], [k('hl3'), 3], [k('hl1'), 1]]; for (const [tt, i] of a) if (t >= tt) return i; return -1; })();
  drawCode(y(30), hl, t, 'c5');
  // dải mini 16 ô × 44
  const lo = t >= k('mini_lo12') ? 12 : t >= k('mini_lo8') ? 8 : 0, hi = t >= k('mini_hi12') ? 12 : 15;
  const loA = t < k('mini_lo8') ? 0 : t < k('mini_lo12') ? 8 : 12;
  for (let q = 0; q < 16; q++) {
    const x = 188 + q * 44, inR = q >= lo && q <= hi, tp = k('mini0') + q * .03;
    const fill = t < tp ? '#fff' : inR ? P.limePale : P.grey, ink = t < tp ? '#bbb' : inR ? P.ink : P.greyInk;
    rect(x, y(600), 44, 56, fill); g.lineWidth = 1; g.strokeStyle = 'rgba(6,4,18,.42)'; g.strokeRect(x + .5, y(600) + .5, 43, 55);
    txt(ON.a16[q], x + 22, y(628), `500 24px ${UI}`, ink);
  }
  rec2('mini_strip', 188, y(600), 892, y(656));
  const tg = (q, nm, top) => { const f = `700 28px ${UI}`, w = Math.max(44, tw(nm, f) + 24), cx = Math.min(900 - w / 2, Math.max(180 + w / 2, 188 + q * 44 + 22)); box(cx - w / 2, top, cx + w / 2, top + 44, '#fff', P.ink, 2); txt(nm, cx, top + 22, `700 28px ${UI}`, P.ink, { id: 'mt_' + nm, grp: 'tag' }); };
  tg(loA, 'low', y(664)); tg(hi, 'high', y(548));
  // subline bất biến
  const a0 = typed(L.inv[0], t, k('inv0'), k('inv1') - .6), a1 = typed(L.inv[1], t, k('inv1') - .6, k('inv1'));
  if (t >= k('inv0')) { box(190, y(740), 890, y(830), '#fff', P.ink, 2.5, 'inv_frame', 540); txt(a0, 540, y(765), `600 30px ${UI}`, P.ink, { id: 'inv0', grp: 'cell', full: L.inv[0] }); txt(a1, 540, y(810), `600 30px ${UI}`, P.ink, { id: 'inv1', grp: 'cell', full: L.inv[1] }); }
}
function sec4(t) {
  const y = d => sy(4, d), cols = [[180, 420], [420, 660], [660, 900]];
  box(180, y(10), 900, y(70), P.shell3, P.ink, 2.5, 'tbl_title_frame', 540); txt(L.tblTitle, 540, y(40), `700 34px ${UI}`, P.ink, { id: 'tbl_title', grp: 'cell', ctr: 540 });
  // tiêu đề cột
  const hd = [['n', null, '#fff', P.ink], ['tuần tự', 'O(n)', P.indigo, '#fff'], ['chia đôi', 'O(log n)', P.lime, P.ink]];
  hd.forEach(([nm, big, fill, ink], q) => {
    const [x0, x1] = cols[q]; box(x0, y(80), x1, y(170), fill, P.ink, 2, 'th' + q, null);
    txt(nm, (x0 + x1) / 2, y(106), `700 30px ${UI}`, ink, { id: 'th_' + nm, grp: 'cell' });
    if (big) { const tt = k(q === 1 ? 'o_lin' : 'o_log'), u = appear(t, tt, .2); if (u > 0) { txt(big, (x0 + x1) / 2, y(150), `500 30px ${MONO}`, ink, { id: 'bigO' + q, grp: 'cell', a: u, ls: '0.05px' }); flashRect(x0, y(80), x1, y(170), t, tt); } }
  });
  const rows = [[170, 240], [240, 310], [310, 380], [380, 480]], tbl = ON.table;
  rows.forEach(([a, b], r) => {
    const tr = k('t_row' + r), u = appear(t, tr, .2); if (u <= 0) return;
    const hot = r === 2 && t >= k('t_amber');
    g.globalAlpha = u;
    cols.forEach(([x0, x1], q) => {
      const fill = hot ? mix('#ffffff', P.amber, .45) : q === 2 ? P.limePale : '#fff';
      box(x0, y(a), x1, y(b), fill, '#8f8e88', 1.5, 'tc' + r + q, null);
      const s = q === 0 ? tbl[r].n : q === 1 ? tbl[r].seq : tbl[r].bin, p = Math.min(34, fit(s, 34, 214, q === 2 ? 800 : 600)), cyy = r === 3 && q === 2 ? y(a + 34) : (r === 3 ? y(a + 50) : y((a + b) / 2));
      const pu = q === 2 ? popK(t, tr + .2, .2, .2) : 1;
      txt(s, (x0 + x1) / 2, cyy, `${q === 2 ? 800 : 600} ${p * pu}px ${UI}`, q === 1 ? P.indigo : P.ink, { id: `tv${r}${q}`, grp: 'cell' });
      if (r === 3 && q === 2) txt(L.theo_cong_thuc, (x0 + x1) / 2, y(a + 76), `500 30px ${UI}`, '#33322d', { id: 'theo_ct', grp: 'cell' });
    });
    g.globalAlpha = 1; flashRect(180, y(a), 900, y(b), t, tr);
  });
  // ô giới hạn 2^19…2^20 (gõ), hàng 20 ô đếm
  const bs = typed(ON.bound, t, k('bound0'), k('bound1'));
  if (t >= k('bound0')) { box(180, y(500), 900, y(550), '#fff', P.ink, 2, 'bound_frame', 540); const p = fit(ON.bound, 30, 690, 500); txt(bs, 540, y(525), `500 ${p}px ${UI}`, P.ink, { id: 'bound', grp: 'cell', full: ON.bound }); }
  const cw = 36, cx0 = 180;
  for (let q = 0; q < 20; q++) {
    const tp = k('cnt0') + (k('cnt1') - k('cnt0')) * q / 19, last = q === 19, on = t >= tp;
    const fill = on ? (last ? P.amber : P.limePale) : '#fff';
    rect(cx0 + q * cw, y(570), cw, 50, fill); g.lineWidth = 1; g.strokeStyle = on ? 'rgba(6,4,18,.5)' : P.line; g.strokeRect(cx0 + q * cw + .5, y(570) + .5, cw - 1, 49);
    flashRect(cx0 + q * cw, y(570), cx0 + (q + 1) * cw, y(620), t, tp, .12, .8);
    txt(String(q + 1), cx0 + q * cw + cw / 2, y(595), `${last && on ? 800 : 500} 24px ${UI}`, on ? P.ink : '#b0b0aa');
  }
  rec2('cnt20', cx0, y(570), cx0 + 720, y(620));
  // chú thích
  if (t >= k('note0')) {
    const [n1, n2] = split2(ON.note_worst, '; ');
    box(190, y(650), 890, y(740), '#fff', P.ink, 2, 'note_frame', 540);
    const a = typed(n1, t, k('note0'), k('note0') + .7), b = typed(n2, t, k('note0') + .7, k('note1'));
    txt(a, 540, y(674), `600 30px ${UI}`, P.ink, { id: 'note0', grp: 'cell', full: n1 }); txt(b, 540, y(722), `600 30px ${UI}`, P.ink, { id: 'note1', grp: 'cell', full: n2 });
  }
}
function sec5(t) {
  const y = d => sy(5, d);
  const c1 = typed(ON.cond_seq, t, k('c1_0'), k('c1_1'));
  if (t >= k('c1_0') - .05) { box(190, y(30), 890, y(120), '#fff', P.ink, 2.5, 'c1_frame', 540); txt(c1, 540, y(75), `700 40px ${UI}`, P.ink, { id: 'cond1', grp: 'cell', full: ON.cond_seq }); }
  const c2a = typed(L.cond2[0], t, k('c2_0'), k('c2_0') + (k('c2_1') - k('c2_0')) * .62), c2b = typed(L.cond2[1], t, k('c2_0') + (k('c2_1') - k('c2_0')) * .62, k('c2_1'));
  if (t >= k('c2_0') - .05) { box(190, y(140), 890, y(270), '#fff', P.ink, 2.5, 'c2_frame', 540); txt(c2a, 540, y(188), `700 34px ${UI}`, P.ink, { id: 'cond2a', grp: 'cell', full: L.cond2[0] }); txt(c2b, 540, y(236), `700 34px ${UI}`, P.ink, { id: 'cond2b', grp: 'cell', full: L.cond2[1] }); }
  // 7b
  const lb = typed(L.unsortedLbl, t, k('lbl0'), k('lbl1'));
  if (t >= k('lbl0') - .05) { box(190, y(330), 890, y(380), '#fff', P.ink, 2, 'lbl_frame', 540); txt(lb, 540, y(355), `600 30px ${UI}`, P.ink, { id: 'lbl', grp: 'cell', full: L.unsortedLbl }); }
  for (let q = 0; q < 8; q++) {
    const tp = k('arr0') + q * .09, u = appear(t, tp, .1); if (u <= 0) continue;
    const red = (q === 0 || q === 2) && t >= k('red0'), x = 220 + q * 80;
    g.globalAlpha = u; box(x, y(400), x + 80, y(480), red ? P.red : '#fff', P.ink, 2, 'u' + q, null);
    txt(ON.unsorted_list[q], x + 40, y(440), `700 34px ${UI}`, red ? '#fff' : P.ink, { id: 'ua' + q, grp: 'cell', a: u }); g.globalAlpha = 1;
    if (red) flashRect(x, y(400), x + 80, y(480), t, k(q === 0 ? 'red0' : 'red1'));
  }
  if (t >= k('arr0')) rec2('arr_row', 220, y(400), 860, y(480));
  if (t >= k('miss0')) { box(190, y(500), 890, y(560), '#fff', P.ink, 2, 'miss_frame', 540); txt(typed(ON.miss_txt, t, k('miss0'), k('miss1')), 540, y(530), `700 32px ${UI}`, P.ink, { id: 'miss', grp: 'cell', full: ON.miss_txt }); }
  const us = appear(t, k('src0'), .2);
  if (us > 0) { g.globalAlpha = us; srcTag(190, y(590), 890, y(740), L.src_java, 'srcj'); g.globalAlpha = 1; }
}
function srcTag(x0, y0, x1, y1, lines, id) {
  rect(x0, y0, x1 - x0, y1 - y0, P.note); g.lineWidth = 1.5; g.strokeStyle = P.ink; g.strokeRect(x0 + .75, y0 + .75, x1 - x0 - 1.5, y1 - y0 - 1.5);
  g.fillStyle = P.red; g.beginPath(); g.moveTo(x1 - 14, y0 + 1.5); g.lineTo(x1 - 1.5, y0 + 1.5); g.lineTo(x1 - 1.5, y0 + 14); g.fill();
  const n = lines.length, pitch = (y1 - y0 - 20) / n;
  lines.forEach((s, i) => txt(s, (x0 + x1) / 2, y0 + 10 + pitch * (i + .5), `${i === 0 ? 700 : 500} 30px ${i === 0 ? MONO : UI}`, P.ink, { id: id + i, grp: 'src', ctr: (x0 + x1) / 2 }));
}
function sec6(t) {
  const y = d => sy(6, d);
  const cs = typed(ON.bisect_call, t, k('call0'), k('call1'));
  if (t >= k('call0') - .05) { box(290, y(30), 790, y(100), '#fff', P.ink, 2.5, 'call_frame', 540); txt(cs, 540, y(65), `500 40px ${MONO}`, P.ink, { id: 'call', grp: 'cell', full: ON.bisect_call }); }
  const u1 = appear(t, k('ins0'), .2), u2 = appear(t, k('ins1'), .2);
  if (u1 > 0) { g.globalAlpha = u1; box(330, y(170), 540, y(230), '#fff', P.ink, 2.5, 'ins_f0', null); txt(L.bisectLbl, 435, y(200), `600 30px ${UI}`, P.ink, { id: 'ins_lbl', grp: 'cell', a: u1 }); g.globalAlpha = 1; }
  if (u2 > 0) { g.globalAlpha = u2; box(540, y(170), 750, y(230), P.amber, P.ink, 2.5, 'ins_f1', null); txt(ON.idx38, 645, y(200), `800 ${40 * popK(t, k('ins1'), .22, .3)}px ${UI}`, P.ink, { id: 'ins_12', grp: 'cell', a: u2 }); g.globalAlpha = 1; flashRect(540, y(170), 750, y(230), t, k('ins1')); }
  if (u1 > 0) rec2('ins_pair', 330, y(170), 750, y(230));
  // hàng chỉ số + dải giá trị
  for (let q = 0; q < 16; q++) {
    const x = 188 + q * 44, lit = q === 12 && t >= k('cell12');
    txt(String(q), x + 22, y(310), `500 24px ${UI}`, '#9a9a94');
    rect(x, y(330), 44, 50, lit ? P.amber : P.limePale); g.lineWidth = 1; g.strokeStyle = 'rgba(6,4,18,.42)'; g.strokeRect(x + .5, y(330) + .5, 43, 49);
    txt(ON.a16[q], x + 22, y(355), `${lit ? 800 : 500} 24px ${UI}`, P.ink);
  }
  flashRect(188 + 12 * 44, y(330), 188 + 13 * 44, y(380), t, k('cell12'));
  rec2('bis_strip', 188, y(330), 892, y(380));
  if (t >= k('bnote0')) {
    box(190, y(420), 890, y(510), '#fff', P.ink, 2, 'bnote_frame', 540);
    txt(typed(L.bisect_note[0], t, k('bnote0'), k('bnote0') + .35), 540, y(444), `600 30px ${UI}`, P.ink, { id: 'bn0', grp: 'cell', full: L.bisect_note[0] });
    txt(typed(L.bisect_note[1], t, k('bnote0') + .35, k('bnote1')), 540, y(492), `600 30px ${UI}`, P.ink, { id: 'bn1', grp: 'cell', full: L.bisect_note[1] });
  }
  const us = appear(t, k('srcb0'), .2);
  if (us > 0) {
    g.globalAlpha = us; const f1 = `600 30px ${UI}`, f2 = `500 30px ${MONO}`, a = 'Python docs ', b = 'bisect', w = tw(a, f1) + tw(b, f2) + 6, x0 = 540 - w / 2;
    rect(190, y(540), 700, 70, P.note); g.lineWidth = 1.5; g.strokeStyle = P.ink; g.strokeRect(190.75, y(540) + .75, 698.5, 68.5); g.fillStyle = P.red; g.beginPath(); g.moveTo(876, y(540) + 1.5); g.lineTo(888.5, y(540) + 1.5); g.lineTo(888.5, y(540) + 14); g.fill();
    txt(a, x0, y(575), f1, P.ink, { align: 'left', id: 'srcb_a', grp: 'src' }); txt(b, x0 + tw(a, f1) + 6, y(575), f2, P.ink, { align: 'left', id: 'srcb_b', grp: 'src' });
    g.globalAlpha = 1; rec2('srcb_frame', 190, y(540), 890, y(610));
  }
}
let MG = null;
function sec7(t) {
  const y = d => sy(7, d);
  const t1 = typed(L.take1, t, k('t1_0'), k('t1_1')), t2a = typed(L.take2[0], t, k('t2_0'), k('t2_0') + (k('t2_1') - k('t2_0')) * .55), t2b = typed(L.take2[1], t, k('t2_0') + (k('t2_1') - k('t2_0')) * .55, k('t2_1'));
  const t3a = typed('tối đa ' + ON.cnt20 + ' lần', t, k('t3_0'), k('t3_0') + (k('t3_1') - k('t3_0')) * .42), t3b = typed('với ' + ON.N + ' phần tử', t, k('t3_0') + (k('t3_1') - k('t3_0')) * .42, k('t3_1'));
  const fade = 1 - seg(t, k('merge0'), k('merge0') + .3);
  // ba ô + toán tử + thẻ hook + dải mini (mờ/gập khi ô gộp mở)
  const mt = seg(t, k('merge0'), k('merge1')), em = eio(mt);
  g.save(); g.globalAlpha = 1;
  if (fade > .01) {
    g.globalAlpha = fade;
    if (t >= k('t1_0') - .05) { box(330, y(50), 750, y(120), '#fff', P.ink, 2.5, 't1_frame', 540); txt(t1, 540, y(85), `700 40px ${UI}`, P.ink, { id: 'tk1', grp: 'cell', full: L.take1, a: fade }); }
    if (t >= k('plus')) { txt('+', 540, y(140), `700 36px ${UI}`, P.ink, { id: 'op_plus', grp: 'cell', ctr: 540, a: fade }); flashRect(500, y(122), 580, y(158), t, k('plus')); }
    if (t >= k('t2_0') - .05) { box(230, y(160), 850, y(270), '#fff', P.ink, 2.5, 't2_frame', 540); txt(t2a, 540, y(197), `700 36px ${UI}`, P.ink, { id: 'tk2a', grp: 'cell', full: L.take2[0], a: fade }); txt(t2b, 540, y(241), `700 36px ${UI}`, P.ink, { id: 'tk2b', grp: 'cell', full: L.take2[1], a: fade }); }
    if (t >= k('eq')) { txt('=', 540, y(292), `700 36px ${UI}`, P.ink, { id: 'op_eq', grp: 'cell', ctr: 540, a: fade }); }
    if (t >= k('t3_0') - .05) { box(190, y(318), 890, y(440), P.lime, P.ink, 3, 't3_frame', 540); const pk = popK(t, k('pop20'), .22, .08);
      txt(t3a, 540, y(355), `800 ${44 * pk}px ${UI}`, P.ink, { id: 'tk3a', grp: 'cell', full: 'tối đa ' + ON.cnt20 + ' lần', a: fade }); txt(t3b, 540, y(406), `800 ${44 * pk}px ${UI}`, P.ink, { id: 'tk3b', grp: 'cell', full: 'với ' + ON.N + ' phần tử', a: fade }); }
    // thẻ hook lặp
    if (t >= k('cardL')) { const u = appear(t, k('cardL')); g.globalAlpha = fade * u; box(190, y(480), 530, y(690), P.indigo, P.ink, 2.5, 'fc_seq', 360); txt('tuần tự:', 360, y(512), `700 30px ${UI}`, '#fff', { id: 'fcs0', grp: 'card', a: fade * u }); txt('tối đa', 360, y(560), `500 30px ${UI}`, '#fff', { id: 'fcs1', grp: 'card', a: fade * u }); txt(ON.hook_seq, 360, y(618), `800 ${fit(ON.hook_seq, 64, 300, 800)}px ${UI}`, '#fff', { id: 'fcs2', grp: 'card', a: fade * u }); }
    if (t >= k('cardR')) { const u = appear(t, k('cardR')); g.globalAlpha = fade * u; box(550, y(480), 890, y(690), P.lime, P.ink, 2.5, 'fc_bin', 720); txt('chia đôi:', 720, y(512), `700 30px ${UI}`, P.ink, { id: 'fcb0', grp: 'card', a: fade * u }); txt('tối đa', 720, y(560), `500 30px ${UI}`, P.ink, { id: 'fcb1', grp: 'card', a: fade * u }); txt(ON.hook_bin, 720, y(618), `800 64px ${UI}`, P.ink, { id: 'fcb2', grp: 'card', a: fade * u }); }
    if (t >= k('stripF')) { const u = appear(t, k('stripF')); g.globalAlpha = fade * u; for (let q = 0; q < 16; q++) { const x = 188 + q * 44, lit = q === 12, dim = q === 15; rect(x, y(730), 44, 56, lit ? P.amber : dim ? '#fff' : P.limePale); g.lineWidth = 1; g.strokeStyle = 'rgba(6,4,18,.42)'; g.strokeRect(x + .5, y(730) + .5, 43, 55); txt(ON.a16[q], x + 22, y(758), `${lit ? 800 : 500} 24px ${UI}`, dim ? '#c4c4be' : P.ink, { a: fade * u }); } }
  }
  g.restore(); g.globalAlpha = 1;
  // ô gộp lớn (outro): mọc từ khối ba ô (dy 50–430) ra dy 210–550
  if (t >= k('merge0')) {
    const x0 = lerp(330, 190, em), x1 = lerp(750, 890, em), ya = lerp(50, 210, em), yb = lerp(430, 550, em);
    box(x0, y(ya), x1, y(yb), '#fff', P.ink, 3, 'outro_frame', 540);
    if (mt >= 1) {
      const words = ON.outro_words, lines = [[0, 4], [4, 9], [9, 11]]; // "Follow kênh và ấn" / "thích để không bỏ lỡ" / "video mới!"
      lines.forEach(([a, b], li) => {
        const ws = words.slice(a, b).map((w, q) => ({ w, t: TL.outroWords[a + q] })); const full = ws.map(o => o.w).join(' ');
        const pxw = 54, f = `800 ${pxw}px ${UI}`; let s = ''; ws.forEach((o, q) => { s += (q ? ' ' : '') + typed(o.w, t, o.t, o.t + .22); });
        const wFull = tw(full, f);
        txt(s, 540, y(280 + li * 80), f, P.ink, { id: 'ro' + li, grp: 'ro', full, cl: 'ro' });
      });
    }
    const ut = appear(t, k('tts0'), .3); if (ut > 0) txt(L.tts, 540, y(610), `600 32px ${UI}`, '#3a3a34', { id: 'tts', grp: 'tts', ctr: 540, a: ut });
  }
}
const SECS = [sec0, sec1, sec2, sec3, sec4, sec5, sec6, sec7];

// ───────── vỏ bảng tính (không zoom) ─────────
function shell(t) {
  g.letterSpacing = '0px';
  rect(0, 0, W, 56, P.shell); line(0, 55.5, W, 55.5, '#b5b4ae');
  for (let n = 0; n < 3; n++) { g.fillStyle = '#c6c5bf'; g.beginPath(); g.arc(30 + n * 30, 28, 9, 0, 7); g.fill(); }
  // app icon generic: 3×3 ô
  const cols = [P.lime, P.red, P.indigo, P.amber, P.lime, P.red, P.grey, P.lime, P.indigo]; rect(130, 14, 28, 28, P.ink); for (let n = 0; n < 9; n++) rect(131 + (n % 3) * 9, 15 + Math.floor(n / 3) * 9, 8, 8, cols[n]);
  // toolbar: hai hàng nút generic (không chữ)
  rect(0, 56, W, 174, P.shell2); line(0, 229.5, W, 229.5, '#c8c7c1');
  for (let r = 0; r < 2; r++) { let x = 24; const my = 56 + 44 + r * 78;
    const btn = (w, draw) => { rect(x, my - 28, w, 56, '#f8f7f3'); g.lineWidth = 1; g.strokeStyle = '#c8c7c1'; g.strokeRect(x + .5, my - 27.5, w - 1, 55); draw(x, my); x += w + 14; };
    for (let q = 0; q < 11; q++) { const w = [60, 60, 120, 76, 60, 60, 60, 60, 60, 120, 76][q];
      btn(w, (bx, by) => { g.strokeStyle = '#555'; g.lineWidth = 2.5; if (q % 4 === 0) { g.strokeRect(bx + 16, by - 12, w - 32, 24); } else if (q % 4 === 1) { line(bx + 16, by - 12, bx + w - 16, by - 12, '#555', 3); line(bx + 16, by, bx + w - 16, by, '#555', 3); line(bx + 16, by + 12, bx + w - 30, by + 12, '#555', 3); } else if (q % 4 === 2) { rect(bx + 14, by - 6, 14, 12, P.indigo); rect(bx + 32, by - 6, 14, 12, P.lime); rect(bx + 50, by - 6, 14, 12, P.amber); } else { g.beginPath(); g.arc(bx + w / 2, by, 12, 0, 7); g.stroke(); } }); } }
  // thanh công thức: ô tên + fx + ô công thức
  rect(0, 230, W, 90, P.shell2);
  const { cur } = heroNow(t); CUR_T = t; const r = cur && t >= cur.t ? cur.f() : [60, 350, 190, 398];
  const colIdx = (() => { let c = 0; for (let i = 0; i < COLX.length - 1; i++) if (r[0] + 1 >= COLX[i]) c = i; return c; })();
  const wy = r[1] - SY0 + SCR, row = Math.floor((wy + 1) / RH) + 1;
  box(180, 250, 260, 306, '#fff', '#b3b2ac', 1); txt(colLetter(colIdx) + row, 220, 278, `700 26px ${UI}`, P.ink, { screen: true });
  txt('fx', 292, 278, `italic 700 26px ${UI}`, '#333');
  box(318, 250, 900, 306, '#fff', '#b3b2ac', 1);
  const F = barText(t); const fm = `500 26px ${MONO}`; g.font = fm; g.letterSpacing = '0.05px';
  txt(F.s, 332, 278, fm, P.ink, { align: 'left', screen: true });
  if (F.caret || (!F.s && caretOn(t))) { const w = tw(F.s, fm); rect(332 + w + 3, 262, 3, 32, P.ink); }
  line(0, 319.5, W, 319.5, '#b5b4ae');
  // đầu cột (chữ cái) và dải số hàng — theo zoom của sheet
  rect(0, 320, W, 30, P.shell3); line(0, 349.5, W, 349.5, '#9a9a94');
  g.save(); g.beginPath(); g.rect(60, 320, W - 60, 30); g.clip();
  for (let i = 0; i < COLX.length - 1; i++) { const a = zx(COLX[i]), b = zx(COLX[i + 1]); line(a + .5, 322, a + .5, 349, '#c4c3bc'); txt(colLetter(i), (a + b) / 2, 335, `500 22px ${UI}`, '#55554f'); }
  g.restore();
  rect(0, SY0, 60, SY1 - SY0, P.shell3); line(59.5, 320, 59.5, SY1, '#9a9a94'); rect(0, 320, 60, 30, '#e0dfd9');
  g.save(); g.beginPath(); g.rect(0, SY0, 60, SY1 - SY0); g.clip();
  let prevHidden = false;
  for (let rr = Math.max(0, Math.floor(SCR / RH) - 2); rr < Math.floor(SCR / RH) + 52; rr++) {
    const wy0 = worldY(rr, t), wy1 = worldY(rr + 1, t), hh = wy1 - wy0;
    if (hh < .5) { prevHidden = true; continue; }
    const a = zy(SY0 + wy0 - SCR), b = zy(SY0 + wy1 - SCR);
    if (b > SY0 - 2 && a < SY1) { line(8, a + .5, 60, a + .5, '#cfcec8'); if (b - a > 20) txt(String(rr + 1), 52, (a + b) / 2, `500 ${Math.min(22, (b - a) * .55)}px ${UI}`, '#5a5a54', { align: 'right' }); if (prevHidden) { line(0, a - 1.5, 60, a - 1.5, P.ink, 1.6); line(0, a + 1.5, 60, a + 1.5, P.ink, 1.6); } }
    prevHidden = false;
  }
  g.restore();
  // thẻ sheet + thanh trạng thái
  rect(0, SY1, W, 40, '#e5e4de'); line(0, SY1 + .5, W, SY1 + .5, '#9a9a94');
  rect(70, SY1, 130, 37, '#fff'); line(70, SY1 + 37, 200, SY1 + 37, P.amber, 3); txt('Sheet 1', 135, SY1 + 19, `700 22px ${UI}`, P.ink); txt('+', 236, SY1 + 19, `500 28px ${UI}`, '#555');
  rect(0, SY1 + 40, W, 80, P.ink); g.fillStyle = '#fff'; txt(Math.round(ZC.z * 100) + '%', W - 24, SY1 + 80, `700 24px ${UI}`, '#fff', { align: 'right' });
  line(W - 330, SY1 + 80, W - 150, SY1 + 80, 'rgba(255,255,255,.4)', 3); rect(W - 330 + 180 * clamp((Math.log(ZC.z) - Math.log(.5)) / (Math.log(2) - Math.log(.5)), 0, 1) - 5, SY1 + 66, 10, 28, P.amber);
}
function barText(t) {   // thanh công thức = lời thoại của phim
  const S = ON.steps, ln = (a, b) => ({ s: typed(ON.find_target, t, a, b), caret: t < b + .15 });
  const seg_ = (a, b, s) => t >= a && t < b + 1e9;
  if (t < k('tim0')) return { s: '' };
  if (t < k('bar1_0')) { if (t < k('tim1') + .3) return { s: typed(ON.find_target, t, k('tim0'), k('tim1')), caret: t < k('tim1') + .15 }; return { s: '' }; }
  const bars = [[k('bar1_0'), k('bar1_1'), S[0].bar, k('bar2_0')], [k('bar2_0'), k('bar2_1'), S[1].bar, k('bar3_0')], [k('bar3_0'), k('bar3_1'), S[2].bar, k('bar4_0')], [k('bar4_0'), k('bar4_1'), S[3].bar, k('bar_end')]];
  for (const [a, b, s, e] of bars) if (t >= a && t < e) return { s: typed(s, t, a, b), caret: t < b + .15 };
  if (t < k('bar_end')) return { s: '' };
  if (t >= k('hl1') && t < k('H4_0')) { const hl = (() => { const a = [[k('hl2'), 2], [k('hl9'), 9], [k('hl7'), 7], [k('hl3'), 3], [k('hl1'), 1]]; for (const [tt, i] of a) if (t >= tt) return i; return 1; })(); if (t >= k('inv0') && t < k('inv1') + .4) return { s: '' }; return { s: ON.code[hl].trim() }; }
  if (t >= k('fx0') && t < k('bound0')) return { s: typed('⌊log₂ n⌋ + 1', t, k('fx0'), k('fx1')), caret: t < k('fx1') + .15 };
  if (t >= k('bound0') && t < k('note0')) return { s: '', caret: false };
  if (t >= k('c1_0') && t < k('c2_0')) return { s: typed(ON.cond_seq, t, k('c1_0'), k('c1_1')), caret: t < k('c1_1') + .15 };
  if (t >= k('call0') && t < k('ins0')) return { s: typed(ON.bisect_call, t, k('call0'), k('call1')), caret: t < k('call1') + .15 };
  if (t >= k('t1_0') && t < k('t2_0')) return { s: typed(L.take1, t, k('t1_0'), k('t1_1')), caret: t < k('t1_1') + .15 };
  return { s: '' };
}

// ───────── phụ đề: ô ghi chú (comment) ─────────
function drawSubs(t, opt) {
  if (opt.nosub) return; const c = TL.cues.find(c => c.burn && t >= c.t0 && t < c.t1); if (!c) return;
  const kf = Math.min(c.t0 === 0 ? 1 : seg(t, c.t0, c.t0 + .1), 1 - seg(t, c.t1 - .08, c.t1)), lines = c.text.replace(/ /g, ' ').split('\n'), f = `500 40px ${UI}`;
  g.font = f; const w = Math.max(...lines.map(l => g.measureText(l).width)) + 56, h = lines.length === 2 ? 104 : 62, x = 540 - w / 2, yb = 1436, y = yb - h;
  g.globalAlpha = kf; rect(x, y, w, h, P.note); g.lineWidth = 1.5; g.strokeStyle = P.ink; g.strokeRect(x + .75, y + .75, w - 1.5, h - 1.5);
  g.fillStyle = P.red; g.beginPath(); g.moveTo(x + w - 14, y + 1.5); g.lineTo(x + w - 1.5, y + 1.5); g.lineTo(x + w - 1.5, y + 14); g.fill();
  lines.forEach((l, i) => txt(l, 540, y + (lines.length === 2 ? 30 + i * 44 : 31), f, P.ink, { id: 'sub' + i, grp: 'sub', screen: true, ctr: 540, a: kf }));
  g.globalAlpha = 1; if (RECON) rec({ id: 'sub_frame', grp: 'frame', text: '', x0: x, x1: x + w, y0: y, y1: yb, a: kf, ctr: 540 });
}

// ───────── render ─────────
function sheetPass(t, scroll) {
  SCR = scroll; const zc = zoomAt(t); ZC = { cx: 540, cy: zc.cy, z: zc.z };
  g.save(); g.beginPath(); g.rect(60, SY0, W - 60, SY1 - SY0); g.clip(); rect(60, SY0, W - 60, SY1 - SY0, '#fff');
  g.translate(ZC.cx, ZC.cy); g.scale(ZC.z, ZC.z); g.translate(-ZC.cx, -ZC.cy);
  // lưới: dọc theo cột, ngang theo hàng (có gập)
  g.lineWidth = 1 / ZC.z; g.strokeStyle = P.line; g.beginPath();
  for (const x of COLX) { g.moveTo(x + .5, SY0 - 400); g.lineTo(x + .5, SY1 + 400); }
  for (let rr = Math.max(0, Math.floor(scroll / RH) - 10); rr < Math.floor(scroll / RH) + 60; rr++) { const w = worldY(rr, t); if (w === worldY(rr - 1, t) && rr > 0) continue; const y = SY0 + w - scroll; g.moveTo(0, y + .5); g.lineTo(W + 300, y + .5); }
  g.stroke();
  CUR_T = t;
  for (let s = 0; s < SECS.length; s++) { const d = Y0(s) - scroll; if (d > -1500 && d < 1500) SECS[s](t); }
  drawHero(t);
  g.restore();
}
export function renderFilm(gg, t, opt = {}) {
  g = gg; REC = []; RECON = true; CUR_T = t;
  rect(0, 0, W, H, '#fff');
  const sc = scrollAt(t), v = (scrollAt(t) - scrollAt(t - 1 / 24)) * 24;
  if (Math.abs(v) > 800 && !opt.nosmear) {                 // cuộn nhanh: dồn nhoè dọc (5 mẫu), chỉ mẫu cuối ghi chữ
    const N = 5, d = v / 24;
    for (let i = 0; i < N; i++) { RECON = i === N - 1; REC = RECON ? [] : REC; g.globalAlpha = 1 / (i + 1); sheetPass(t, sc - d * (N - 1 - i) / (N - 1) * .8); g.globalAlpha = 1; }
    RECON = true;
  } else sheetPass(t, sc);
  shell(t); drawSubs(t, opt);
  g.globalAlpha = 1; g.letterSpacing = '0px';
}
export const subs = () => TL.cues.map(c => ({ t0: c.t0, t1: c.t1, text: c.text.replace(/ /g, ' ') }));
export function textsAt(gg, t) { renderFilm(gg, t, {}); return REC.map(r => ({ ...r })); }

// ───────── sự kiện âm thanh ─────────
export function buildEvents() {
  const ev = [], add = (t, type, o = {}) => ev.push({ t: +(+t).toFixed(3), type, ...o });
  const typing = (s, a, b, id) => { add(a, 'type', { n: [...s].length, d: b - a }); };
  for (const [n, a, b] of HOPS) add(k(n + '_0'), 'whoosh', { d: k(n + '_1') - k(n + '_0'), silent: n === 'H5' && false });
  // hero: mỗi bước đổi ô = một tick
  if (!HERO) HERO = buildHero(); for (const h of HERO.slice(1)) add(h.t, 'hop');
  add(k('b1_seq'), 'tick'); add(k('b1_bin'), 'tick');
  add(k('b2_pop0'), 'pop'); add(k('b2_doc'), 'pop'); add(k('b2_x'), 'pop'); add(k('arrow_a0'), 'whoosh', { d: .5, soft: 1 }); add(k('cmpAppear'), 'pop');
  for (let q = 0; q < 3; q++) add(k('cmp' + q), 'blip', { i: q, n: 3 });
  for (let j = 0; j < 16; j++) add(k('sw0') + (k('sw1') - k('sw0')) * j / 15, 'blip', { i: j, n: 16 });
  typing(ON.find_target, k('tim0'), k('tim1')); add(k('tim1'), 'enter');
  add(k('lohi'), 'pop'); add(k('lohi') + .15, 'pop'); add(k('mid1'), 'pop');
  [[k('bar1_0'), k('bar1_1'), ON.steps[0].bar], [k('bar2_0'), k('bar2_1'), ON.steps[1].bar], [k('bar3_0'), k('bar3_1'), ON.steps[2].bar], [k('bar4_0'), k('bar4_1'), ON.steps[3].bar]].forEach(([a, b, s]) => { typing(s, a, b); add(b, 'enter'); });
  typing(ON.steps[0].result.split(' → ')[0], k('res0'), k('res1')); typing(' → ' + ON.steps[0].result.split(' → ')[1], k('arrow0'), k('arrow1')); add(k('arrow1'), 'enter');
  for (let j = 0; j < 7; j++) add(k('greyL0') + j * .12, 'blip', { i: j, n: 7, soft: 1 });
  add(k('strike1_0'), 'ratchet', { n: 8, up: 0, i: 0, d: .35 });
  FOLDS.forEach((f, i) => add(k(f.a), 'ratchet', { n: f.r[1] - f.r[0] + 1, up: 1, i, d: k(f.b) - k(f.a) }));
  add(k('strike2_0'), 'ratchet', { n: 4, up: 0, i: 1, d: .15 }); add(k('strike3_0'), 'ratchet', { n: 3, up: 0, i: 2, d: .12 });
  add(k('found'), 'ding'); add(k('chipB'), 'pop'); add(k('chipS'), 'pop');
  for (let q = 0; q < 13; q++) add(k('seq0') + (k('seq1') - k('seq0')) * q / 12, 'blip', { i: q, n: 13 });
  add(k('range0'), 'enter');
  // B5
  [k('hl1'), k('hl3'), k('hl7'), k('hl9'), k('hl2')].forEach(tt => add(tt, 'tick'));
  typing(L.inv[0] + L.inv[1], k('inv0'), k('inv1')); add(k('inv1'), 'enter');
  for (let q = 0; q < 16; q++) add(k('mini0') + q * .03, 'blip', { i: q, n: 16, soft: 1 });
  [k('mini_lo8'), k('mini_lo12'), k('mini_hi12')].forEach(tt => add(tt, 'tick'));
  // B6
  for (let r = 0; r < 4; r++) add(k('t_row' + r), 'pop'); add(k('t_amber'), 'tick');
  typing('⌊log₂ n⌋ + 1', k('fx0'), k('fx1')); add(k('fx1'), 'enter');
  for (let q = 0; q < 20; q++) add(k('cnt0') + (k('cnt1') - k('cnt0')) * q / 19, 'blip', { i: q, n: 20 });
  add(k('cnt1'), 'ding');
  typing(ON.bound, k('bound0'), k('bound1')); add(k('bound1'), 'enter'); typing(ON.note_worst, k('note0'), k('note1')); add(k('note1'), 'enter'); add(k('o_log'), 'pop'); add(k('o_lin'), 'pop');
  // B7
  typing(ON.cond_seq, k('c1_0'), k('c1_1')); add(k('c1_1'), 'enter'); typing(L.cond2.join(''), k('c2_0'), k('c2_1')); add(k('c2_1'), 'enter');
  typing(L.unsortedLbl, k('lbl0'), k('lbl1')); for (let q = 0; q < 8; q++) add(k('arr0') + q * .09, 'blip', { i: q, n: 8, soft: 1 });
  add(k('red0'), 'click'); add(k('red1'), 'click'); typing(ON.miss_txt, k('miss0'), k('miss1')); add(k('src0'), 'pop');
  // B8
  typing(ON.bisect_call, k('call0'), k('call1')); add(k('call1'), 'enter'); add(k('ins0'), 'pop'); add(k('ins1'), 'ding'); typing(L.bisect_note.join(''), k('bnote0'), k('bnote1')); add(k('srcb0'), 'pop');
  // B9
  typing(L.take1, k('t1_0'), k('t1_1')); add(k('t1_1'), 'enter'); add(k('plus'), 'pop'); typing(L.take2.join(''), k('t2_0'), k('t2_1')); add(k('t2_1'), 'enter'); add(k('eq'), 'pop');
  typing('tối đa ' + ON.cnt20 + ' lần' + 'với ' + ON.N + ' phần tử', k('t3_0'), k('t3_1')); add(k('t3_1'), 'enter'); add(k('pop20'), 'ding'); add(k('cardL'), 'pop'); add(k('cardR'), 'pop'); add(k('stripF'), 'pop');
  // B10
  add(k('merge0'), 'ratchet', { n: 6, up: 1, i: 2, d: k('merge1') - k('merge0') });
  TL.outroWords.forEach((tt, q) => add(tt, 'type', { n: [...ON.outro_words[q]].length, d: .22 })); add(k('tts0'), 'pop');
  add(k('dur'), 'end');
  return ev.sort((a, b) => a.t - b.t);
}
