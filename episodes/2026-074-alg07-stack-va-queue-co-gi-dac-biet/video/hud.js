// hud.js — ALG-07: lớp chữ 2D phủ lên cảnh 3D. Mọi chữ là thẻ giấy (viền trắng, cạnh bìa xám, đổ bóng), dựng từ đáy lên (gập xuống/dựng lên như pop-up).
// Mọi hộp chữ đăng ký nét mực (actualBoundingBox) vào REG để check_center / check_layout đo; chữ căn giữa dùng tâm NÉT MỰC = 540.
import { clamp, seg, ss, back, lerp, TAU } from './lib.js';
import { GRAIN } from './paper.js';

const INK = '#3a2a24';
export const UI = '"Baloo 2", "IBM Plex Mono", sans-serif', MONO = '"IBM Plex Mono", monospace';
const CX = 540;
let K = {}, ON = {}, CUES = [], OUTW = [], REG = [], COLLECT = false, CUR = { a: 1, id: '' };
export const OPT = { nosub: false };
export function setData(tl, on) { K = tl.K; ON = on; CUES = tl.cues; OUTW = tl.outroWords; }

// ---------- registry ----------
function reg(id, grp, x0, y0, x1, y1, text, ctr = null) { if (COLLECT) REG.push({ id: CUR.id + ':' + id, grp, x0, y0, x1, y1, ctr, a: CUR.a, text }); }

// ---------- text ----------
// fillText aligned by ink: returns the ink box. mode 'c' centres the ink on cx, 'l' puts the ink's left edge at cx
function ink(g, s, cx, y, font, fill, o = {}) {
  g.save(); g.font = font; g.textAlign = 'left'; g.textBaseline = 'alphabetic'; g.letterSpacing = o.ls || '0px';
  const m = g.measureText(s), abl = m.actualBoundingBoxLeft, abr = m.actualBoundingBoxRight;
  const x = o.mode === 'l' ? cx + abl : cx - (abr - abl) / 2;
  const b = { x0: x - abl, x1: x + abr, y0: y - m.actualBoundingBoxAscent, y1: y + m.actualBoundingBoxDescent };
  if (!o.noDraw) {
    g.lineJoin = 'round';
    if (o.shadow) { g.shadowColor = o.shadow; g.shadowBlur = 14; g.shadowOffsetY = 3; }
    if (o.stroke) { g.lineWidth = o.stroke[1]; g.strokeStyle = o.stroke[0]; g.strokeText(s, x, y); g.shadowBlur = 0; g.shadowColor = 'transparent'; }
    g.fillStyle = fill; g.fillText(s, x, y);
  }
  g.restore();
  if (o.id) reg(o.id, o.grp || 'txt', b.x0, b.y0, b.x1, b.y1, s, o.mode === 'l' ? null : (o.ctr === undefined ? 540 : o.ctr));
  return b;
}

// ---------- paper ----------
let grainPat = null;
function rr(g, x0, y0, x1, y1, r) { g.beginPath(); g.roundRect(x0, y0, x1 - x0, y1 - y0, r); }
// cut-paper panel: soft shadow, grey card edge, white border, coloured face, ink outline, grain. (x0..y1) is the FACE; the border adds 13 px around
function paper(g, x0, y0, x1, y1, fill = '#fff6e0', o = {}) {
  const r = o.r ?? 20, bd = o.bd ?? 11;
  g.save();
  g.shadowColor = 'rgba(40,25,15,.38)'; g.shadowBlur = 20; g.shadowOffsetY = 9; rr(g, x0 - bd - 2.5, y0 - bd - 1, x1 + bd + 2.5, y1 + bd + 4, r + bd); g.fillStyle = '#b9ad9c'; g.fill();
  g.shadowColor = 'transparent'; g.shadowBlur = 0; g.shadowOffsetY = 0;
  rr(g, x0 - bd, y0 - bd, x1 + bd, y1 + bd, r + bd * .6); g.fillStyle = '#fffdf7'; g.fill();
  rr(g, x0, y0, x1, y1, r); g.fillStyle = fill; g.fill();
  if (!grainPat) grainPat = g.createPattern(GRAIN, 'repeat');
  g.save(); rr(g, x0, y0, x1, y1, r); g.clip(); g.globalAlpha = .38; g.fillStyle = grainPat; g.fillRect(x0, y0, x1 - x0, y1 - y0); g.restore();
  rr(g, x0, y0, x1, y1, r); g.lineWidth = 4.5; g.strokeStyle = INK; g.lineJoin = 'round'; g.stroke();
  g.restore();
}

// ---------- pop envelope ----------
const kin = (t, t0, d = .36) => back(seg(t, t0, t0 + d), 1.9);
const kout = (t, t1, d = .3) => 1 - ss(seg(t, t1, t1 + d));
// element: appears at t0 (rises from its bottom edge), leaves at t1 (folds down)
function pop(g, t, id, t0, t1, yb, fn) {
  const a = Math.min(kin(t, t0), kout(t, t1));
  if (a <= .005) return;
  const stable = Math.abs(a - 1) < .004;
  CUR = { a: stable ? 1 : 0, id };
  g.save(); g.translate(0, yb); g.scale(1, a); g.translate(0, -yb); g.globalAlpha = clamp(a * 1.6);
  fn(g, a); g.restore();
  CUR = { a: 1, id: '' };
}
export function moving(t) { return MOVE.some(([a, b]) => t >= a && t <= b); }
const MOVE = [];   // filled by build: windows where pops/signs are in flight (for layout checks)

// ---------- code colouring ----------
const KW = new Set(['from', 'import', 'for', 'in', 'print']);
function codeLine(g, s, x, y, font, id, grpId) {
  // tokens: keyword (red), builtin/func names (teal), numbers (purple), rest ink; measured as one run so the ink box is exact
  g.save(); g.font = font; g.textBaseline = 'alphabetic'; g.letterSpacing = '0.4px';
  const toks = s.match(/[A-Za-z_][A-Za-z_0-9]*|\d+|\s+|./g) || [];
  let cx = x;
  for (const tk of toks) {
    let col = INK;
    if (KW.has(tk)) col = '#b3361f'; else if (/^\d+$/.test(tk)) col = '#6a3fb0'; else if (['append', 'pop', 'popleft', 'deque', 'collections'].includes(tk)) col = '#17707f';
    g.fillStyle = col; g.textAlign = 'left'; g.fillText(tk, cx, y); cx += g.measureText(tk).width;
  }
  g.restore();
}

// ---------- measured helpers ----------
function measure(g, s, font, ls = '0px') { g.save(); g.font = font; g.letterSpacing = ls; const m = g.measureText(s); g.restore(); return m; }

// ---------- element drawers ----------
// title/label sign hanging on two strings (the strings go off the top of the frame)
function sign(g, t, id, t0, t1, y0, lines, o = {}) {
  const w = o.w ?? 560, h = o.h ?? (lines.length === 1 ? 92 : 140), x0 = CX - w / 2;
  const drop = t - t0, sway = Math.sin(drop * 7.5) * Math.exp(-drop * 2.2) * .02;
  // strings
  g.save(); g.strokeStyle = '#6b5a4a'; g.lineWidth = 3.5; g.lineCap = 'round';
  const a = Math.min(kin(t, t0, .42), kout(t, t1, .3)); if (a <= .005) { g.restore(); return; }
  g.beginPath(); for (const sx of [x0 + 60, x0 + w - 60]) { g.moveTo(sx, -10); g.lineTo(sx, y0 - 8 - (1 - Math.min(a, 1)) * 600 + (a - Math.min(a, 1)) * 0); } g.stroke(); g.restore();
  const dy = -(1 - Math.min(a, 1)) * 640 + (a > 1 ? (a - 1) * 40 : 0);
  const stable = Math.abs(a - 1) < .004 && Math.abs(sway) < .0006;
  CUR = { a: stable ? 1 : 0, id };
  g.save(); g.translate(CX, y0 - 8 + dy); g.rotate(sway); g.translate(-CX, -(y0 - 8 + dy)); g.translate(0, dy);
  paper(g, x0, y0, x0 + w, y0 + h, o.fill || '#f1cf8a', { r: 18 });
  g.fillStyle = '#7a5a30'; for (const sx of [x0 + 60, x0 + w - 60]) { g.beginPath(); g.arc(sx, y0 + 14, 6, 0, TAU); g.fill(); }
  let yy = y0 + (o.t0 ?? 62);
  lines.forEach((ln, i) => { const b = ink(g, ln.s, CX, yy, ln.font, INK, { id: id + i, grp: o.grp || 'sign' }); yy += ln.dy ?? 52; });
  g.restore(); CUR = { a: 1, id: '' };
}
// a plain paper strip with one text line (centered)
function strip(g, t, id, t0, t1, y0, s, font, o = {}) {
  const m = measure(g, s, font), w = (m.actualBoundingBoxRight + m.actualBoundingBoxLeft) + (o.padX ?? 44), h = o.h ?? 56;
  pop(g, t, id, t0, t1, y0 + h, g2 => { paper(g2, CX - w / 2, y0, CX + w / 2, y0 + h, o.fill || '#fff6e0', { r: 16, bd: o.bd ?? 9 }); ink(g2, s, CX, y0 + h * (o.base ?? .7), font, INK, { id, grp: 'strip' }); });
}
// plain text that sits straight on the page (no card): used for small captions (with a cream outline so it reads on any page)
function caption(g, t, id, t0, t1, y, s, font = `600 32px ${UI}`) {
  const a = Math.min(seg(t, t0, t0 + .25), 1 - seg(t, t1, t1 + .25)); if (a <= .01) return;
  CUR = { a: a > .99 ? 1 : 0, id }; g.save(); g.globalAlpha = a;
  ink(g, s, CX, y, font, INK, { id, grp: 'cap', stroke: ['#fffaf0', 9] }); g.restore(); CUR = { a: 1, id: '' };
}

// ---------- the beats ----------
function hook(g, t) {
  const t1 = K.hookFold0;
  // title: already hanging at frame 0 (no drop), swings very slightly
  pop(g, t, 'title', -9, t1, 400, g2 => {
    g2.save();
    g2.strokeStyle = '#6b5a4a'; g2.lineWidth = 3.5; g2.beginPath(); for (const sx of [CX - 220, CX + 220]) { g2.moveTo(sx, -10); g2.lineTo(sx, 246); } g2.stroke();
    paper(g2, CX - 280, 248, CX + 280, 400, '#f1cf8a', { r: 18 });
    ink(g2, 'Stack và Queue', CX, 312, `800 58px ${UI}`, INK, { id: 'l1', grp: 'title' });
    ink(g2, 'có gì đặc biệt?', CX, 378, `800 58px ${UI}`, INK, { id: 'l2', grp: 'title' });
    g2.restore();
  });
  // code card: 14 lines, 29 characters on the widest — drawn whole from frame 0
  pop(g, t, 'code', -9, t1, 1082, g2 => {
    paper(g2, 199, 424, 881, 1082, '#fff6e0', { r: 18 });
    const f = `500 36px ${MONO}`, L = ON.code, y0 = 424 + 48, dy = 45;
    // measure the widest line's ink to centre the block
    g2.save(); g2.font = f; g2.letterSpacing = '0.4px'; let mn = 1e9, mx = -1e9;
    for (const s of L) { if (!s) continue; const m = g2.measureText(s); mn = Math.min(mn, -m.actualBoundingBoxLeft); mx = Math.max(mx, m.actualBoundingBoxRight); } g2.restore();
    const x = CX - (mn + mx) / 2;
    // spoken highlights: the push loop, then stack's three pops, then queue's three
    const hl = [[K.b1_push, K.b1_s - .1, [4, 5, 6]], [K.b1_s, K.b1_q - .1, [8, 9, 10]], [K.b1_q, K.beat1_end + .3, [11, 12, 13]]];
    for (const [a, b, rows] of hl) { const k = seg(t, a, a + .12) * (1 - seg(t, b, b + .2)); if (k > .01) for (const r of rows) { g2.fillStyle = `rgba(255,210,63,${.55 * k})`; rr(g2, 214, y0 + r * dy - 33, 866, y0 + r * dy + 9, 8); g2.fill(); } }
    L.forEach((s, i) => { if (!s) return; codeLine(g2, s, x, y0 + i * dy, f); const m = measure(g2, s, f, '0.4px'); reg('c' + i, 'code', x - m.actualBoundingBoxLeft, y0 + i * dy - m.actualBoundingBoxAscent, x + m.actualBoundingBoxRight, y0 + i * dy + m.actualBoundingBoxDescent, s, null); });
  });
  // result board: caption + two result panels (already complete at frame 0)
  pop(g, t, 'res', -9, t1, 1306, g2 => {
    paper(g2, 192, 1120, 888, 1306, '#e9f4d8', { r: 18 });
    ink(g2, 'kết quả do code chạy ra', CX, 1158, `600 30px ${UI}`, INK, { id: 'cap', grp: 'res' });
    for (const [i, lab, val, k0, col] of [[0, 'stack ra:', ON.stack_out, K.b1_s, '#ffe9a8'], [1, 'queue ra:', ON.queue_out, K.b1_q, '#cfe8f7']]) {
      const x0 = i ? 552 : 204, x1 = i ? 876 : 528, cx = (x0 + x1) / 2, pulse = seg(t, k0, k0 + .2) * (1 - seg(t, k0 + 1.3, k0 + 1.6));
      rr(g2, x0, 1176, x1, 1292, 14); g2.fillStyle = pulse > .01 ? `rgb(${255},${233 - 20 * pulse},${168 - 40 * pulse})` : col; if (pulse > .01 && i) g2.fillStyle = `rgb(${207 - 20 * pulse},${232},${247})`; g2.fill(); g2.lineWidth = 3.5; g2.strokeStyle = INK; g2.stroke();
      ink(g2, lab, cx, 1209, `600 30px ${UI}`, INK, { id: 'lab' + i, grp: 'res', mode: 'c', ctr: null });
      ink(g2, val, cx, 1272, `800 56px ${UI}`, INK, { id: 'val' + i, grp: 'res', ctr: null });
    }
  });
}

// B2/B3 share one layout: sign (y 256–394) → "ví dụ giả định" tag (y 408–456) → 3D stage → code card with two rows + a source row (y 1132–1300)
function codeCard(g, t, id, t0, t1, rows, src, tSrc) {
  pop(g, t, id, t0, t1, 1300, g2 => {
    paper(g2, 214, 1132, 866, 1300, '#fff6e0', { r: 16 });
    const f = `500 36px ${MONO}`;
    rows.forEach(([c, n, ta], i) => {
      const y = 1180 + i * 54, k = seg(t, ta, ta + .2); if (k < .01) return; g2.save(); g2.globalAlpha = k;
      g2.save(); g2.font = f; g2.letterSpacing = '0.4px'; const mc = g2.measureText(c); g2.restore();
      g2.font = `600 32px ${UI}`; const w2 = g2.measureText(n).width, wc = mc.width, x = CX - (wc + 30 + w2) / 2;
      codeLine(g2, c, x, y, f); reg('c' + i, 'code', x, y - mc.actualBoundingBoxAscent, x + wc, y + mc.actualBoundingBoxDescent, c, null);
      ink(g2, n, x + wc + 30, y, `600 32px ${UI}`, '#17707f', { id: 'n' + i, grp: 'code', mode: 'l' }); g2.restore();
    });
    const k = seg(t, tSrc, tSrc + .25); if (k > .01) { g2.save(); g2.globalAlpha = k; ink(g2, src, CX, 1281, `600 30px ${UI}`, '#6b5a4a', { id: 'src', grp: 'code' }); g2.restore(); }
  });
}
function stackBeat(g, t) {
  const s0 = K.lbl_lifo, s1 = K.stackFold0;
  sign(g, t, 'lifo', s0, s1, 256, [{ s: 'Stack = LIFO', font: `800 54px ${UI}`, dy: 48 }, { s: '(last-in, first-out)', font: `600 30px ${UI}` }], { w: 560, h: 138, t0: 56 });
  strip(g, t, 'vd1', K.lbl_vd, s1, 410, 'Ví dụ giả định: chồng đĩa', `700 34px ${UI}`, { h: 52 });
  codeCard(g, t, 'cs', K.code_s0, s1, [['stack.append(x)', '→ đẩy', K.code_s0], ['stack.pop()', '→ lấy từ đỉnh', K.code_s1]], 'Python Tutorial 5.1.1', K.src_s);
}
function queueBeat(g, t) {
  const s0 = K.lbl_fifo, s1 = K.tunFold0;
  sign(g, t, 'fifo', s0, s1, 256, [{ s: 'Queue = FIFO', font: `800 54px ${UI}`, dy: 48 }, { s: '(first-in, first-out)', font: `600 30px ${UI}` }], { w: 560, h: 138, t0: 56 });
  strip(g, t, 'vd2', K.lbl_vdq, s1, 410, 'Ví dụ giả định: hàng chờ', `700 34px ${UI}`, { h: 52 });
  codeCard(g, t, 'cq', K.code_q0, s1, [['queue.append(x)', '→ vào cuối', K.code_q0], ['queue.popleft()', '→ lấy từ đầu', K.code_q1]], 'Python Tutorial 5.1.2; docs collections.deque', K.src_q);
}

function listBeat(g, t) {
  const t0 = K.rackRise, t1 = K.tabFold0 - .1;
  pop(g, t, 'lc', K.code_l, K.tabFold0, 392, g2 => {
    paper(g2, 270, 262, 810, 392, '#fff6e0', { r: 16 });
    const f = `500 36px ${MONO}`;
    ink(g2, 'queue = [1, 2, 3]', CX, 313, f, INK, { id: 'a', grp: 'code', ls: '0.4px' });
    const c = 'queue.pop(0)', n = ' → 1';
    g2.save(); g2.font = f; g2.letterSpacing = '0.4px'; const mc = g2.measureText(c); g2.restore();
    g2.font = `600 32px ${UI}`; const w2 = g2.measureText(n).width, x = CX - (mc.width + 10 + w2) / 2;
    codeLine(g2, c, x, 369, f); reg('b', 'code', x, 369 - mc.actualBoundingBoxAscent, x + mc.width, 369 + mc.actualBoundingBoxDescent, c, null);
    ink(g2, n, x + mc.width + 10, 369, `600 32px ${UI}`, '#17707f', { id: 'bn', grp: 'code', mode: 'l' });
  });
  caption(g, t, 'capl', K.cap_l, K.tabFold0 - .2, 436, 'các ô còn lại dịch trái một ô');
  // table
  pop(g, t, 'tab', K.tab_hdr, K.tabFold0, 1224, g2 => {
    paper(g2, 200, 846, 880, 1224, '#fff6e0', { r: 18 });
    ink(g2, 'số lần dịch phần tử khi rút hết', CX, 874, `600 30px ${UI}`, INK, { id: 'h1', grp: 'tab' });
    ink(g2, 'hàng bằng pop(0)', CX, 920, `600 30px ${UI}`, INK, { id: 'h2', grp: 'tab' });
    ink(g2, '(mô hình đếm, không phải giây)', CX, 964, `700 30px ${UI}`, '#b3361f', { id: 'h3', grp: 'tab' });
    const f = `500 36px ${MONO}`, rows = ON.table, ks = [K.row1, K.row2, K.row3];
    rows.forEach(([s], i) => {
      const k = seg(t, ks[i], ks[i] + .2); if (k < .01) return;
      const hl = i === 0 ? seg(t, K.hl_r1, K.hl_r1 + .2) * (1 - seg(t, K.hl_r1 + 1.1, K.hl_r1 + 1.4)) : i === 1 ? seg(t, K.hl2, K.hl2 + .2) * (1 - seg(t, K.hl2 + 1.4, K.hl2 + 1.7)) : seg(t, K.hl_r3, K.hl_r3 + .2) * (1 - seg(t, K.hl_r3 + 1.3, K.hl_r3 + 1.6));
      g2.save(); g2.globalAlpha = k; const y = 1022 + i * 46;
      if (hl > .01) { g2.fillStyle = `rgba(255,210,63,${.6 * hl})`; rr(g2, 226, y - 34, 854, y + 12, 8); g2.fill(); }
      g2.restore(); g2.save(); g2.globalAlpha = k;
      ink(g2, s, CX, y, f, INK, { id: 'r' + i, grp: 'tab', ls: '0.4px' }); g2.restore();
    });
    const fk = seg(t, K.form, K.form + .2); if (fk > .01) { g2.save(); g2.globalAlpha = fk; ink(g2, ON.formula, CX, 1158, `500 34px ${MONO}`, '#17707f', { id: 'form', grp: 'tab', ls: '0.4px' }); g2.restore(); }
    const sk = seg(t, K.row1 + .3, K.row1 + .5); if (sk > .01) { g2.save(); g2.globalAlpha = sk; ink(g2, 'Python Tutorial 5.1.2; docs time complexity', CX, 1198, `600 30px ${UI}`, '#6b5a4a', { id: 'src', grp: 'tab' }); g2.restore(); }
  });
  caption(g, t, 'ctl', K.dqRise + .6, K.tabFold0 - .2, 1256, 'list: cuối nhanh, đầu chậm', `600 30px ${UI}`);
  caption(g, t, 'ctd', K.dqRise + .6, K.tabFold0 - .2, 1300, 'deque: hai đầu nhanh', `600 30px ${UI}`);
}
function bigBeat(g, t) {
  pop(g, t, 'big', K.big, K.b5_doi - .1, 548, g2 => {
    paper(g2, 230, 262, 850, 548, '#fff1c8', { r: 20 });
    ink(g2, 'n = 100.000 →', CX, 336, `800 52px ${UI}`, INK, { id: 'b1', grp: 'big' });
    ink(g2, '4.999.950.000', CX, 430, `800 80px ${UI}`, '#b3361f', { id: 'b2', grp: 'big' });
    ink(g2, 'lần dịch (mô hình)', CX, 500, `700 40px ${UI}`, INK, { id: 'b3', grp: 'big' });
  });
}
function cardsBeat(g, t) {
  pop(g, t, 'cd', K.cards + .3, K.turn2_0 + .05, 1130, g2 => {
    paper(g2, 200, 1030, 880, 1130, '#d6ecf5', { r: 16 });
    ink(g2, 'deque: hai đầu ~O(1), giữa O(n)', CX, 1090, `700 34px ${UI}`, INK, { id: 'd', grp: 'cd' });
  });
  pop(g, t, 'cl', K.cards + 1.0, K.turn2_0 + .05, 1282, g2 => {
    paper(g2, 200, 1160, 880, 1282, '#ffe9a8', { r: 16 });
    ink(g2, 'list: truy cập theo chỉ số nhanh,', CX, 1204, `700 34px ${UI}`, INK, { id: 'l1', grp: 'cl' });
    ink(g2, 'đầu chậm', CX, 1257, `700 34px ${UI}`, INK, { id: 'l2', grp: 'cl' });
  });
}

function graphBeat(g, t) {
  const tOut = K.turn3_0 - .1;
  strip(g, t, 'srcG', K.graphRise + .5, tOut, 238, 'Sedgewick & Wayne 4.1', `600 30px ${UI}`, { h: 48, fill: '#f6e6c4' });
  pop(g, t, 'bfs', K.bfs_line, tOut, 906, g2 => { paper(g2, 254, 848, 826, 906, '#e6f3da', { r: 14 }); ink(g2, 'BFS (queue): ' + ON.bfs, CX, 888, `500 36px ${MONO}`, INK, { id: 'a', grp: 'bfs', ls: '0.4px' }); });
  pop(g, t, 'dfs', K.dfs_line, tOut, 998, g2 => { paper(g2, 254, 940, 826, 998, '#fdeac4', { r: 14 }); ink(g2, 'DFS (stack): ' + ON.dfs, CX, 980, `500 36px ${MONO}`, INK, { id: 'a', grp: 'dfs', ls: '0.4px' }); });
  pop(g, t, 'note', K.note - .5, K.undo - .1, 1166, g2 => {
    paper(g2, 200, 1030, 880, 1166, '#fff6e0', { r: 14 });
    ['DFS còn viết được bằng đệ quy; thứ tự', 'thăm DFS phụ thuộc thứ tự đẩy (ở đây', 'đẩy ngược để B trước C)'].forEach((s, i) => ink(g2, s, CX, 1064 + i * 44, `600 30px ${UI}`, INK, { id: 'n' + i, grp: 'note' }));
  });
  pop(g, t, 'undo', K.undo, tOut, 1204, g2 => {
    paper(g2, 214, 1046, 866, 1204, '#fff6e0', { r: 14 });
    ink(g2, 'Ví dụ giả định: undo', CX, 1086, `700 30px ${UI}`, INK, { id: 'u0', grp: 'undo' });
    ink(g2, ON.undo_in, CX, 1134, `500 36px ${MONO}`, INK, { id: 'u1', grp: 'undo', ls: '0.4px' });
    const parts = [['hoàn tác ', UI, 600], ['delete', MONO, 500], [', rồi ', UI, 600], ['type', MONO, 500]], fs = p => `${p[2]} 32px ${p[1]}`;
    g2.save(); let wTot = 0; const ws = parts.map(p => { g2.font = fs(p); const w = g2.measureText(p[0]).width; wTot += w; return w; }); g2.restore();
    let x = CX - wTot / 2, y = 1182; parts.forEach((p, i) => { g2.save(); g2.font = fs(p); g2.fillStyle = p[1] === MONO ? '#17707f' : INK; g2.textAlign = 'left'; g2.fillText(p[0], x, y); g2.restore(); x += ws[i]; });
    reg('u2', 'undo', CX - wTot / 2, y - 26, CX + wTot / 2, y + 9, 'hoàn tác delete, rồi type', null);
  });
}
function ruleBeat(g, t) {
  const tOut = K.beat8 - .15;
  pop(g, t, 'rule', K.beat7 + .15, tOut, 458, g2 => {
    paper(g2, 200, 262, 880, 458, '#fff1c8', { r: 20 });
    ink(g2, 'Stack, queue =', CX, 322, `800 54px ${UI}`, INK, { id: 'r0', grp: 'rule' });
    ink(g2, 'quy tắc lấy ra (hành vi)', CX, 388, `800 46px ${UI}`, '#b3361f', { id: 'r1', grp: 'rule' });
    ink(g2, 'list hay deque đều có thể đóng vai', CX, 436, `600 30px ${UI}`, INK, { id: 'r2', grp: 'rule' });
  });
  pop(g, t, 'err', K.idx_err, tOut, 1126, g2 => {
    paper(g2, 214, 1010, 866, 1126, '#ffe0d6', { r: 16 });
    ink(g2, 'pop()/popleft() trên rỗng →', CX, 1056, `600 32px ${UI}`, INK, { id: 'e0', grp: 'err' });
    ink(g2, 'IndexError', CX, 1102, `500 34px ${MONO}`, '#b3361f', { id: 'e1', grp: 'err', ls: '0.4px' });
  });
}
function takeBeat(g, t) {
  const tOut = K.piecesFold;
  pop(g, t, 'tk', K.tk1, tOut, 364, g2 => {
    paper(g2, 200, 248, 880, 364, '#fff6e0', { r: 18 });
    const k1 = seg(t, K.tk1, K.tk1 + .2), k2 = seg(t, K.tk2, K.tk2 + .2);
    g2.save(); g2.globalAlpha = k1; ink(g2, 'Stack: vào sau, ra trước', CX, 290, `800 40px ${UI}`, INK, { id: 'a', grp: 'tk' }); g2.restore();
    g2.save(); g2.globalAlpha = k2; ink(g2, 'Queue: vào trước, ra trước', CX, 344, `800 40px ${UI}`, INK, { id: 'b', grp: 'tk' }); g2.restore();
  });
  pop(g, t, 'tk2', K.tk3, tOut, 488, g2 => {
    paper(g2, 230, 380, 850, 488, '#d6ecf5', { r: 14 });
    ink(g2, 'list cho stack · deque cho queue', CX, 422, `700 30px ${UI}`, INK, { id: 'a', grp: 'tk2' });
    ink(g2, '(với hàng dài)', CX, 468, `700 30px ${UI}`, INK, { id: 'b', grp: 'tk2' });
  });
  pop(g, t, 'rs', K.beat8 + .1, tOut, 1262, g2 => {
    paper(g2, 214, 1162, 866, 1262, '#fff6e0', { r: 16 });
    ink(g2, '3, 2, 1', 540 - 160, 1228, `800 52px ${UI}`, INK, { id: 'a', grp: 'rs', ctr: null });
    ink(g2, '1, 2, 3', 540 + 160, 1228, `800 52px ${UI}`, INK, { id: 'b', grp: 'rs', ctr: null });
    ink(g2, '·', CX, 1226, `800 52px ${UI}`, INK, { id: 'c', grp: 'rs' });
  });
}
function outroBeat(g, t) {
  const t0 = K.sign;
  const a = Math.min(kin(t, t0, .5), 1);
  if (a > .005) {
    const dy = -(1 - Math.min(a, 1)) * 900, dr = Math.exp(-(t - t0) * 2.0) * Math.sin((t - t0) * 6.8) * .02;
    const stable = (t - t0) > 2.2 && Math.abs(dy) < .5;
    const x0 = 180, x1 = 900, y0 = 640, y1 = 920;
    g.save(); g.strokeStyle = '#6b5a4a'; g.lineWidth = 3.5; g.beginPath(); for (const sx of [x0 + 90, x1 - 90]) { g.moveTo(sx, -10); g.lineTo(sx, y0 + dy); } g.stroke(); g.restore();
    g.save(); g.translate(CX, y0 + dy); g.rotate(dr); g.translate(-CX, -(y0 + dy)); g.translate(0, dy);
    CUR = { a: stable ? 1 : 0, id: 'outro' };
    paper(g, x0, y0, x1, y1, '#f1cf8a', { r: 22 });
    const L1 = ['Follow', 'kênh', 'và', 'ấn', 'thích'], L2 = ['để', 'không', 'bỏ', 'lỡ', 'video', 'mới!'], F = `800 56px ${UI}`;
    const line = (words, y, i0, id) => {
      g.save(); g.font = F; g.letterSpacing = '0px'; const sp = g.measureText(' ').width; const ws = words.map(w => g.measureText(w).width); const m = g.measureText(words.join(' ')); g.restore();
      const tot = words.join(' ').length ? ws.reduce((p, c) => p + c, 0) + sp * (words.length - 1) : 0, ox = CX - (m.actualBoundingBoxRight - m.actualBoundingBoxLeft) / 2;
      const nv = words.filter((w, i) => seg(t, OUTW[i0 + i] - .03, OUTW[i0 + i] + .12) > 0).length; let shown = 0; if (nv) { g.save(); g.font = F; shown = g.measureText(words.slice(0, nv).join(' ')); g.restore(); }
      let x = nv ? CX - (shown.actualBoundingBoxRight - shown.actualBoundingBoxLeft) / 2 : ox; words.forEach((w, i) => { const k = seg(t, OUTW[i0 + i] - .03, OUTW[i0 + i] + .12); g.save(); g.globalAlpha = k > 0 ? 1 : .0; g.fillStyle = INK; g.font = F; g.textAlign = 'left'; g.fillText(w, x, y + (1 - ss(k)) * 14); g.restore(); x += ws[i] + sp; });
      reg(id, 'outro', ox - m.actualBoundingBoxLeft, y - m.actualBoundingBoxAscent, ox + m.actualBoundingBoxRight, y + m.actualBoundingBoxDescent, words.join(' '), 540);
    };
    line(L1, 750, 0, 'o1'); line(L2, 826, 5, 'o2');
    g.restore(); CUR = { a: 1, id: '' };
  }
  strip(g, t, 'tts', K.tts, 1e9, 960, 'Giọng đọc tạo bằng TTS (AI)', `600 32px ${UI}`, { h: 56, fill: '#fff6e0' });
}

// ---------- subtitles ----------
export function drawSubs(g, t) {
  for (const c of CUES) {
    if (!c.burn) continue;
    const a = Math.min(c.t0 <= 0 ? 1 : seg(t, c.t0 - .02, c.t0 + .12), 1 - seg(t, c.t1 - .08, c.t1 + .08)); if (a <= .01) continue;
    const lines = c.text.split('\n'); const f = `700 40px ${UI}`;
    g.save(); g.globalAlpha = a;
    lines.forEach((s, i) => {
      const y = 1420 - (lines.length - 1 - i) * 52, s2 = s.replace(/ /g, ' ');
      CUR = { a: a > .99 ? 1 : 0, id: 'sub' };
      ink(g, s2, CX, y, f, '#fffaf0', { id: 'l' + i, grp: 'sub', stroke: ['rgba(28,18,12,.82)', 8], shadow: 'rgba(0,0,0,.35)' });
    });
    CUR = { a: 1, id: '' }; g.restore();
  }
}

// ---------- the frame ----------
export function drawHUD(g, t) {
  g.clearRect(0, 0, 1080, 1920);
  hook(g, t); stackBeat(g, t); queueBeat(g, t); listBeat(g, t); bigBeat(g, t); cardsBeat(g, t); graphBeat(g, t); ruleBeat(g, t); takeBeat(g, t); outroBeat(g, t);
  if (!OPT.nosub) drawSubs(g, t);
}
export function textsAt(g, t) { COLLECT = true; REG = []; g.save(); drawHUD(g, t); g.restore(); COLLECT = false; return REG.slice(); }
export function subsList() { return CUES.map(c => ({ t0: c.t0, t1: c.t1, text: c.text })); }
