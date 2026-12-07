// film.js — ALG-13 "Tìm phần tử trùng trong 1 triệu bản ghi" · Lemo-Opuscar style `spreadsheet` · 1080×1920 · 24 fps
// render(t) thuần theo t. Mọi mốc từ timeline.json (K), mọi code/số từ onscreen.json (ON, do code chạy lại + assert).
// Cấu trúc: vỏ bảng tính cố định (không zoom) + sheet cuộn theo "vùng làm việc" (S0…S9, cách nhau SEC px thế giới).
// Màu = một nghĩa: chàm = chi phí bậc hai (so từng cặp / quét danh sách); xanh lá = set / đúng; hổ phách = ô trùng; đỏ = lỗi (chỉ TypeError); viền hero = mực + kiến trắng.
import { W, H, clamp, lerp, seg, eio, eo, ss, mix, UI, MONO, P, typed, popK, caretOn, colLetter } from './engine.js';

let TL, K, ON, g, REC = [], RECON = true, ZC = { cx: 540, cy: 352, z: 1 }, SCR = 0, CUR_T = 0;
const k = n => { const v = K[n]; if (v === undefined) throw new Error('thiếu mốc ' + n); return v; };
const SY0 = 350, SY1 = 1800, RH = 48, SEC = 1536;
const COLX = [60, 190, 330, 470, 610, 750, 890, 1030, 1170, 1310];
const Y0 = i => i * SEC;
export const dur = () => TL.dur;
export function setData(tl, on) { TL = tl; K = tl.K; ON = on; console.assert(ON.code1.length === 9 && ON.code2.length === 8 && ON.code6.length === 8, 'onscreen.json lệch'); }

// ───────── camera: cuộn (hop) và đẩy nhẹ ở S3 ─────────
const HOPS = [['H1', 0, 1], ['H2', 1, 2], ['H3', 2, 3], ['H4', 3, 4], ['H5', 4, 5], ['H6', 5, 6], ['H7', 6, 7], ['H8', 7, 8], ['H9', 8, 9]];
function scrollAt(t) { let s = 0; for (const [n, a, b] of HOPS) s += (Y0(b) - Y0(a)) * eio(seg(t, k(n + '_0'), k(n + '_1'))); return s; }
function zoomAt(t) { const a = eio(seg(t, k('push0'), k('push1'))) * (1 - eio(seg(t, k('pull0'), k('pull1')))); return { z: 1 + .06 * a, cy: 352 }; }
export function moving(t) {
  for (const [n] of HOPS) if (t > k(n + '_0') && t < k(n + '_1')) return true;
  if (t > k('a1') + .05 && t < k('mg0') - .03) return true;
  const z = zoomAt(t).z, z2 = zoomAt(t + .05).z; return Math.abs(z - z2) > 1e-5;
}

// ───────── toạ độ & ghi nhận chữ ─────────
const sy = (sec, dy) => SY0 + Y0(sec) + dy - SCR;
const zx = x => ZC.cx + (x - ZC.cx) * ZC.z, zy = y => ZC.cy + (y - ZC.cy) * ZC.z;
function rec(o) { if (RECON) REC.push(o); }
function txt(s, x, y, font, col, o = {}) {
  if (!s) return; const al = o.a === undefined ? 1 : o.a; if (al <= 0.001) return;
  if (o.full !== undefined || (o.ctr !== undefined && (o.align || 'center') === 'center')) {   // căn theo NÉT MỰC của chuỗi đầy đủ
    const f = o.full !== undefined ? o.full : s, c0 = o.ctr !== undefined ? o.ctr : (o.cx !== undefined ? o.cx : 540); g.font = font; g.letterSpacing = font.includes('Mono') ? '0.05px' : '0px'; g.textAlign = 'left'; g.textBaseline = 'middle';
    const m0 = g.measureText(f); x = c0 - (-m0.actualBoundingBoxLeft + m0.actualBoundingBoxRight) / 2 + (o.dx || 0); o = { ...o, align: 'left', ctr: s === f ? o.ctr : undefined };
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
function rec2(id, x0, y0, x1, y1) { if (RECON) rec({ id, grp: 'frame', text: '', x0: zx(x0), x1: zx(x1), y0: zy(y0), y1: zy(y1), a: 1 }); }
function tag(x0, y0, x1, y1, lines, id, fonts) {   // ô ghi chú (SourceTag): vàng nhạt, viền mực, tam giác đỏ góc phải trên
  rect(x0, y0, x1 - x0, y1 - y0, P.note); g.lineWidth = 1.5; g.strokeStyle = P.ink; g.strokeRect(x0 + .75, y0 + .75, x1 - x0 - 1.5, y1 - y0 - 1.5);
  g.fillStyle = P.red; g.beginPath(); g.moveTo(x1 - 14, y0 + 1.5); g.lineTo(x1 - 1.5, y0 + 1.5); g.lineTo(x1 - 1.5, y0 + 14); g.fill();
  const n = lines.length, pitch = (y1 - y0 - 18) / n, tp = fonts ? 0 : Math.min(...lines.map(s => fit(s, 32, x1 - x0 - 44, 500)));   // nhãn nguồn: 32 px, co tới tối thiểu 30 px cho vừa ô
  lines.forEach((s, i) => txt(s, (x0 + x1) / 2, (n > 1 ? (y0 + y1) / 2 + (i - (n - 1) / 2) * 48 : y0 + 9 + pitch * (i + .5)), fonts ? fonts[i] : `500 ${tp}px ${UI}`, P.ink, { id: id + i, grp: 'src', ctr: (x0 + x1) / 2 }));
  rec2(id + '_frame', x0, y0, x1, y1);
}

// ───────── code ─────────
const CODEX = {};
function codeLayout(lines, px) {
  const key = lines.join('\n') + px; if (CODEX[key]) return CODEX[key]; const f = `500 ${px}px ${MONO}`; g.font = f; g.letterSpacing = '0.05px'; g.textAlign = 'left'; g.textBaseline = 'middle'; let mn = 1e9, mx = -1e9;
  for (const l of lines) { if (!l) continue; const m = g.measureText(l); mn = Math.min(mn, -m.actualBoundingBoxLeft); mx = Math.max(mx, m.actualBoundingBoxRight); }
  g.letterSpacing = '0px'; return CODEX[key] = { x0: 540 - (mn + mx) / 2, f };
}
const CP = 60;   // bước dòng code: viền chọn/dải sáng cách chữ dòng kề ≥ 12 px
function drawCode(lines, y0, hl, t, idp, px = 32, pitch = CP, hlCol = 'rgba(255,178,31,.38)', hlFrom = {}) {
  const C = codeLayout(lines, px);
  box(180, y0, 900, y0 + lines.length * pitch + 24, '#fbfaf6', P.ink, 2, idp + '_frame', 540);
  lines.forEach((l, i) => {
    const cy = y0 + 12 + i * pitch + pitch / 2;
    if (hl.includes(i)) rect(204, cy - 20, 672, 40, hlCol);
    txt(l, C.x0, cy, C.f, P.ink, { align: 'left', id: `${idp}${i}`, grp: 'code' });
  });
}

// ───────── hero (ô được chọn): mực + kiến trắng ─────────
let HERO = null;
function buildHero() {
  const H = [], add = (t, f, ed = false) => H.push({ t, f, ed });
  const cell = (sec, x0, dy0, x1, dy1) => () => [x0, sy(sec, dy0), x1, sy(sec, dy1)];
  const cl = (sec, y0, i, pitch = CP) => () => { const cy = y0 + 12 + i * pitch + pitch / 2; return [204, sy(sec, cy - 20), 876, sy(sec, cy + 20)]; };
  // S0
  add(0, cell(0, 190, 224, 890, 334)); add(k('hero1'), cell(0, 190, 346, 890, 546)); add(k('hero2'), cell(0, 190, 558, 890, 758)); add(k('b1_lab'), cell(0, 190, 160, 890, 214));
  // S1
  add(k('H1_1'), cl(1, 80, 0)); add(k('hl_i'), cl(1, 80, 4)); add(k('hl_j'), cl(1, 80, 5)); add(k('hl_p'), cl(1, 80, 6)); add(k('res0'), cell(1, 310, 662, 530, 722)); add(k('res1'), cell(1, 550, 662, 770, 722));
  // S2
  add(k('H2_1'), () => MXC(0, 1)); add(k('cnt0'), cell(2, 330, 640, 750, 716));
  // S3
  add(k('tr0'), cell(3, 190, 0, 890, 64)); add(k('tr1'), cell(3, 190, 76, 890, 140)); add(k('tr2'), () => { const w = rowW(CUR_T); return [540 - (350 + w) / 2 + 350, sy(3, 152), 540 + (350 + w) / 2, sy(3, 216)]; });
  add(k('form0'), cell(3, 330, 236, 750, 300)); add(k('big0'), cell(3, 190, 450, 890, 560)); add(k('chip3'), cell(3, 330, 580, 750, 644)); add(k('sub3_0'), cell(3, 190, 660, 890, 760));
  // S4
  add(k('H4_1'), cl(4, 80, 0)); add(k('c2_h3'), cl(4, 80, 3)); add(k('c2_h4'), cl(4, 80, 4)); add(k('c2_h5'), cl(4, 80, 5)); add(k('c2_h7'), cl(4, 80, 7)); add(k('o2'), cell(4, 190, 600, 890, 660)); add(k('big2_0'), cell(4, 190, 676, 890, 750)); add(k('sub2_0'), cell(4, 190, 766, 890, 822));
  // S5
  add(k('ma0'), cell(5, 190, 0, 890, 64)); add(k('mb0'), cell(5, 190, 160, 890, 224)); add(k('lab5_0'), cell(5, 190, 330, 890, 480));
  // S6
  add(k('c6_h'), cl(6, 0, 4)); add(k('scan0'), cell(6, 288, 636, 372, 700)); add(k('eq1_0'), cell(6, 190, 716, 890, 776)); add(k('eq2_0'), cell(6, 190, 788, 890, 848));
  // S7
  add(k('h7a0'), cell(7, 190, 0, 890, 130)); add(k('te0'), cell(7, 190, 150, 890, 226)); add(k('to0'), cell(7, 190, 244, 890, 314)); add(k('tu0'), cell(7, 190, 340, 890, 400)); add(k('ord0'), cell(7, 190, 420, 890, 484));
  // S8
  add(k('a0'), () => { const c = acx(CUR_T); return [c - 200, sy(8, 0), c + 200, sy(8, 76)]; }); add(k('mg0') + .25, cell(8, 685, 0, 865, 76)); add(k('ne1'), cell(8, 230, 110, 530, 180)); add(k('ne2'), cell(8, 550, 110, 850, 180)); add(k('op0'), cell(8, 190, 300, 890, 364)); add(k('nm0'), cell(8, 190, 380, 890, 500));
  // S9
  add(k('t1_0'), cell(9, 190, 0, 890, 76)); add(k('t2_0'), cell(9, 190, 90, 890, 166)); add(k('sub9_0'), cell(9, 190, 190, 890, 300)); add(k('merge0'), cell(9, 190, 120, 890, 460));
  H.sort((a, b) => a.t - b.t); return H;
}
function heroNow(t) { if (!HERO) HERO = buildHero(); let q = 0; for (let i = 0; i < HERO.length; i++) if (t >= HERO[i].t) q = i; return { cur: HERO[q], prev: q > 0 ? HERO[q - 1] : null }; }
function drawHero(t) {
  CUR_T = t; const { cur, prev } = heroNow(t); if (t < cur.t) return;
  if (prev && t - cur.t < .18 && prev.t < cur.t) { const r = prev.f(), a = (1 - (t - cur.t) / .18) * .5; g.globalAlpha = a; rect(r[0], r[1], r[2] - r[0], r[3] - r[1], '#fff'); g.globalAlpha = 1; }
  const [x0, y0, x1, y1] = cur.f(); if (y1 - y0 < 4) return;
  const lw = 3.5, o = lw + 3, w = x1 - x0, h = y1 - y0;
  g.lineWidth = lw; g.strokeStyle = P.ink; g.strokeRect(x0 - lw / 2, y0 - lw / 2, w + lw, h + lw);
  g.lineWidth = 2; g.strokeStyle = P.ink; g.strokeRect(x0 - o, y0 - o, w + 2 * o, h + 2 * o);
  g.setLineDash([7, 5]); g.lineDashOffset = -t * 60; g.strokeStyle = '#fff'; g.strokeRect(x0 - o, y0 - o, w + 2 * o, h + 2 * o); g.setLineDash([]);
  const hs = 10; rect(x1 - hs / 2 + 1, y1 - hs / 2 + 1, hs, hs, P.ink); g.strokeStyle = '#fff'; g.lineWidth = 2; g.strokeRect(x1 - hs / 2 + 1, y1 - hs / 2 + 1, hs, hs);
}
export { heroNow };

// ───────── S0: hook (đủ chữ và số từ khung 0) ─────────
const L = {
  title: ['Tìm phần tử trùng', 'trong 1 triệu bản ghi'], assume: 'Mọi dữ liệu trong video là ví dụ giả định', mini: '(ví dụ thu nhỏ)',
  cardA: 'so từng cặp:', cardB: 'dùng set:', nlab: ['n = 1.000.000, quét hết mọi cặp,', 'tính bằng công thức'],
  c1lab: 'Cách 1: so từng cặp', c2lab: 'Cách 2: dùng set', pyrun: 'chạy thử Python 3.9.6', mxlab: 'mỗi ô sáng là một cặp', leg: '1 = hai id bằng nhau',
  tag3: ['chạy thử Python 3.9.6; dòng n = 1.000.000:', 'tính bằng công thức, không chạy'], chip3: 'đã nói ở tập Big O', sub3: ['Big O nói về tốc độ tăng,', 'không phải số giây'],
  sub2: 'O(1) mỗi lần tra là trung bình', tag2: ['Python docs, Time complexity;', 'tổng trung bình O(n): suy ra từ nguồn'],
  mem: ['sys.getsizeof, Python 3.9.6, chỉ vùng chứa,', 'một lần đo trên một máy,', 'không phải quy luật chung'],
  seen: 'seen_list', eq1: 'x in list = O(n)', eq2: 'n lần × O(n) = O(n²)', note6: ['suy luận từ bảng độ phức tạp', 'của Python docs'],
  h7: ['phần tử của set phải hashable,', 'tức có giá trị băm không đổi'], tup: 'tuple hashable nếu phần tử hashable', ord: 'Set không ghi thứ tự chèn',
  op: 'Khuyến nghị kỹ thuật, tuỳ bài toán', norm: ['chuẩn hoá (trim, lower)', '= quyết định nghiệp vụ'],
  t1: 'Tìm trùng bằng set: trung bình O(n)', t2: 'đổi bằng bộ nhớ và phần tử hashable', s9: ['Xấu nhất: khi mọi khoá cùng hash,', 'mỗi thao tác có thể là O(n)'],
  tts: 'Giọng đọc tạo bằng TTS (AI)', big3: 'O(n²)',
};
function sec0(t) {
  const y = d => sy(0, d);
  box(190, y(0), 890, y(150), '#fff', P.ink, 3, 'title_frame', 540);
  const tp = Math.min(56, fit(L.title[0], 56, 640), fit(L.title[1], 56, 640));
  txt(L.title[0], 540, y(40), `800 ${tp}px ${UI}`, P.ink, { id: 'title0', grp: 'ttl', ctr: 540 });
  txt(L.title[1], 540, y(110), `800 ${tp}px ${UI}`, P.ink, { id: 'title1', grp: 'ttl', ctr: 540 });
  box(190, y(160), 890, y(214), '#fbfaf6', '#b9b8b2', 1, 'assume_frame', 540);
  txt(L.assume, 540, y(187), `500 30px ${UI}`, '#33322d', { id: 'assume', grp: 'ttl', ctr: 540 });
  // dòng ids: ô mã + hai cặp trùng đổi màu (7,7 và 3,3)
  box(190, y(224), 890, y(334), '#fff', P.ink, 2.5, 'ids_frame', 540);
  const code = 'ids = ' + '[' + ON.ids.join(', ') + ']', f = `500 36px ${MONO}`, C = codeLayout([code], 36);
  const cyI = y(262), pos = []; g.font = f; g.letterSpacing = '0.05px'; ON.ids.forEach((v, i) => { const pre = 'ids = [' + ON.ids.slice(0, i).map(String).join(', ') + (i ? ', ' : ''); pos.push([C.x0 + tw(pre, f), tw(String(v), f)]); }); g.letterSpacing = '0px';
  const dupA = [0, 5], dupB = [1, 3];
  for (const [grp, tt] of [[dupA, k('b1_dup0')], [dupB, k('b1_dup1')]]) if (t >= tt) for (const i of grp) { const [px, pw] = pos[i]; rect(px - 4, cyI - 22, pw + 8, 44, P.amber); flashRect(px - 4, cyI - 22, px + pw + 4, cyI + 22, t, tt, .15, .8); }
  txt(code, C.x0, cyI, f, P.ink, { align: 'left', id: 'ids', grp: 'code' });
  txt(L.mini, 540, y(312), `500 30px ${UI}`, '#33322d', { id: 'mini', grp: 'cell', ctr: 540 });
  // hai thẻ số
  const card = (top, fill, ink, a, b, ids) => { box(190, top, 890, top + 200, fill, P.ink, 2.5, 'card_' + ids, 540); txt(a, 540, top + 38, `700 30px ${UI}`, ink, { id: ids + 'a', grp: 'card', ctr: 540 }); const p = fit(b, 56, 640, 800); txt(b, 540, top + 122, `800 ${p}px ${UI}`, ink, { id: ids + 'n', grp: 'card', ctr: 540 }); };
  card(y(346), P.indigo, '#fff', L.cardA, ON.pairsN + ' cặp', 'cs'); card(y(558), P.lime, P.ink, L.cardB, ON.lookN + ' lần tra', 'cb');
  txt(L.nlab[0], 540, y(790), `500 30px ${UI}`, '#33322d', { id: 'nlab0', grp: 'ttl', ctr: 540 }); txt(L.nlab[1], 540, y(836), `500 30px ${UI}`, '#33322d', { id: 'nlab1', grp: 'ttl', ctr: 540 });
}
// ───────── S1: code cách 1 ─────────
function sec1(t) {
  const y = d => sy(1, d);
  box(330, y(0), 750, y(64), P.indigo, P.ink, 2.5, 'c1l_frame', 540); txt(L.c1lab, 540, y(32), `700 34px ${UI}`, '#fff', { id: 'c1lab', grp: 'cell', ctr: 540 });
  const hl = []; if (t >= k('hl_i')) hl[0] = 4; if (t >= k('hl_j')) hl[0] = 5; if (t >= k('hl_p')) hl[0] = 6;
  drawCode(ON.code1, y(80), hl[0] === undefined ? [] : [hl[0]], t, 'c1');
  const ra = appear(t, k('res0'), .16), rb = appear(t, k('res1'), .16);
  if (ra > 0) { g.globalAlpha = ra; box(310, y(662), 530, y(722), '#fff', P.ink, 2.5, 'r1a_frame'); txt(ON.res1[0], 420, y(692), `500 30px ${MONO}`, P.ink, { id: 'r1a', grp: 'cell', a: ra }); g.globalAlpha = 1; flashRect(310, y(662), 530, y(722), t, k('res0')); }
  if (rb > 0) { g.globalAlpha = rb; box(550, y(662), 770, y(722), '#fff', P.ink, 2.5, 'r1b_frame'); txt(ON.res1[1], 660, y(692), `500 30px ${MONO}`, P.ink, { id: 'r1b', grp: 'cell', a: rb }); g.globalAlpha = 1; flashRect(550, y(662), 770, y(722), t, k('res1')); }
  rec2('r1_pair', 310, y(662), 770, y(722));
  tag(330, y(742), 750, y(802), [L.pyrun], 'py1');
}
// ───────── S2: ma trận cặp 6×6 ─────────
const MX0 = 204, MCW = 96, MRH = 76, MY0 = 90;
const MXC = (i, j) => [MX0 + (j + 1) * MCW, sy(2, MY0 + (i + 1) * MRH), MX0 + (j + 2) * MCW, sy(2, MY0 + (i + 2) * MRH)];
function sec2(t) {
  const y = d => sy(2, d);
  box(300, y(0), 780, y(64), '#fbfaf6', '#b9b8b2', 1, 'mxl_frame', 540); txt(L.mxlab, 540, y(32), `500 30px ${UI}`, '#33322d', { id: 'mxlab', grp: 'cell', ctr: 540 });
  const order = []; for (let i = 0; i < 6; i++) for (let j = i + 1; j < 6; j++) order.push([i, j]);
  const when = (i, j) => { const q = order.findIndex(o => o[0] === i && o[1] === j); return k('sw0') + (k('sw1') - k('sw0')) * q / 14; };
  for (let i = -1; i < 6; i++) for (let j = -1; j < 6; j++) {
    const x = MX0 + (j + 1) * MCW, yy = y(MY0 + (i + 1) * MRH); let fill = '#fff', ink = P.ink, val = '', bold = 500;
    if (i < 0 && j < 0) fill = '#e0dfd9';
    else if (i < 0 || j < 0) { fill = P.shell3; val = String(ON.ids[i < 0 ? j : i]); bold = 700; }
    else if (j > i) { const tp = when(i, j), on = t >= tp, eq = ON.ids[i] === ON.ids[j]; if (on) { fill = eq ? P.amber : P.indigo; ink = eq ? P.ink : '#fff'; val = eq ? '1' : '0'; } else { fill = '#fff'; } }
    else fill = '#efeee9';
    rect(x, yy, MCW, MRH, fill); g.lineWidth = 1; g.strokeStyle = (j > i && i >= 0 && t >= when(i, j)) ? 'rgba(6,4,18,.42)' : P.line; g.strokeRect(x + .5, yy + .5, MCW - 1, MRH - 1);
    if (i >= 0 && j > i) flashRect(x, yy, x + MCW, yy + MRH, t, when(i, j), .13, .85);
    if (val) txt(val, x + MCW / 2, yy + MRH / 2, `${bold} ${i < 0 || j < 0 ? 32 : 28}px ${UI}`, ink, { id: `mx${i}_${j}`, grp: 'mx' });
  }
  rec2('mx_frame', MX0, y(MY0), MX0 + 7 * MCW, y(MY0 + 7 * MRH));
  const ug = appear(t, k('sw0'), .2); if (ug > 0) { g.globalAlpha = ug; box(330, y(748), 750, y(808), P.amber, P.ink, 2.5, 'leg_frame', 540); txt(L.leg, 540, y(778), `600 32px ${UI}`, P.ink, { id: 'leg', grp: 'cell', ctr: 540, a: ug }); g.globalAlpha = 1; }
  const cs = typed('15 cặp', t, k('cnt0'), k('cnt1'));
  if (t >= k('cnt0') - .05) { box(330, y(640), 750, y(716), P.indigo, P.ink, 2.5, 'cnt_frame', 540); txt(cs, 540, y(678), `800 44px ${UI}`, '#fff', { id: 'cnt', grp: 'cell', full: '15 cặp' }); }
}
// ───────── S3: bảng n, #### → 499.999.500.000, công thức, O(n²) ─────────
const ROWW = 350;
function rowW(t) { return lerp(120, ROWW, eio(seg(t, k('widen0'), k('widen1')))); }
function sec3(t) {
  const y = d => sy(3, d);
  const rows = [[ON.table[0], 'tr0', 0], [ON.table[1], 'tr1', 76], [ON.table[2], 'tr2', 152]];
  rows.forEach(([[lab, res], tk, dy], r) => {
    const u = appear(t, k(tk), .18); if (u <= 0) return; g.globalAlpha = u;
    const w = r === 2 ? rowW(t) : ROWW, tot = 280 + 70 + w, x0 = 540 - tot / 2, hot = r === 2 && t >= k('widen1') - .1;
    box(x0, y(dy), x0 + 280, y(dy + 64), '#fff', P.ink, 2.5, 'tl' + r + '_frame'); txt(lab, x0 + 140, y(dy + 32), `700 32px ${UI}`, P.ink, { id: 'tl' + r, grp: 'cell', a: u });
    txt('→', x0 + 315, y(dy + 32), `600 32px ${UI}`, P.ink, { id: 'ta' + r, grp: 'cell', a: u });
    const rx = x0 + 350; box(rx, y(dy), rx + w, y(dy + 64), r === 0 ? '#fff' : mix('#ffffff', P.indigo, .12), P.ink, 2.5, 'tr' + r + '_frame');
    const fnt = `800 ${r === 2 ? 34 : 32}px ${UI}`; let s = res;
    if (r === 2) { const need = tw(res, fnt) + 24; s = w >= need ? res : '#'.repeat(Math.max(2, Math.floor((w - 16) / 19))); }
    txt(s, rx + w / 2, y(dy + 32), fnt, r === 2 && w < tw(res, fnt) + 24 ? '#8f8e88' : P.ink, { id: 'tv' + r, grp: 'cell', a: u });
    g.globalAlpha = 1; flashRect(x0, y(dy), x0 + tot, y(dy + 64), t, k(tk));
  });
  rec2('tbl_all', 190, y(0), 890, y(216));
  const f = typed(ON.formula, t, k('form0'), k('form1'));
  if (t >= k('form0') - .05) { box(330, y(236), 750, y(300), '#fbfaf6', P.ink, 2.5, 'form_frame', 540); txt(f, 540, y(268), `500 40px ${MONO}`, P.ink, { id: 'form', grp: 'cell', full: ON.formula }); }
  const ut = appear(t, k('tag3'), .2); if (ut > 0) { g.globalAlpha = ut; tag(190, y(320), 890, y(420), L.tag3, 'tg3'); g.globalAlpha = 1; }
  // O(n²)
  const bg = typed(L.big3, t, k('big0'), k('big1'));
  if (t >= k('big0') - .05) { box(330, y(450), 750, y(560), P.indigo, P.ink, 3, 'big3_frame', 540); const pk = popK(t, k('big1'), .2, .06); txt(bg, 540, y(505), `800 ${84 * pk}px ${UI}`, '#fff', { id: 'big3', grp: 'cell', full: L.big3 }); }
  const uc = appear(t, k('chip3'), .2); if (uc > 0) { g.globalAlpha = uc; box(330, y(580), 750, y(644), '#fff', P.ink, 2.5, 'chip3_frame', 540); txt(L.chip3, 540, y(612), `600 32px ${UI}`, P.ink, { id: 'chip3', grp: 'chip', ctr: 540, a: uc }); g.globalAlpha = 1; flashRect(330, y(580), 750, y(644), t, k('chip3')); }
  const a0 = typed(L.sub3[0], t, k('sub3_0'), k('sub3_0') + (k('sub3_1') - k('sub3_0')) * .6), a1 = typed(L.sub3[1], t, k('sub3_0') + (k('sub3_1') - k('sub3_0')) * .6, k('sub3_1'));
  if (t >= k('sub3_0') - .05) { box(190, y(660), 890, y(760), '#fff', P.ink, 2.5, 'sub3_frame', 540); txt(a0, 540, y(691), `600 34px ${UI}`, P.ink, { id: 'sub30', grp: 'cell', full: L.sub3[0] }); txt(a1, 540, y(741), `600 34px ${UI}`, P.ink, { id: 'sub31', grp: 'cell', full: L.sub3[1] }); }
}
// ───────── S4: code cách 2 ─────────
function sec4(t) {
  const y = d => sy(4, d);
  box(330, y(0), 750, y(64), P.lime, P.ink, 2.5, 'c2l_frame', 540); txt(L.c2lab, 540, y(32), `700 34px ${UI}`, P.ink, { id: 'c2lab', grp: 'cell', ctr: 540 });
  const hs = [[k('c2_h7'), 7], [k('c2_h5'), 5], [k('c2_h4'), 4], [k('c2_h3'), 3]]; let hl = []; for (const [tt, i] of hs) if (t >= tt) { hl = [i]; break; }
  drawCode(ON.code2, y(80), hl, t, 'c2', 32, CP, 'rgba(184,242,90,.55)');
  const uo = appear(t, k('o2'), .16);
  if (uo > 0) { g.globalAlpha = uo; box(190, y(600), 890, y(660), '#fff', P.ink, 2.5, 'o2_frame', 540); txt(ON.last, 540, y(630), `500 30px ${MONO}`, P.ink, { id: 'o2', grp: 'cell', ctr: 540, a: uo }); g.globalAlpha = 1; flashRect(190, y(600), 890, y(660), t, k('o2')); }
  const bg = typed(ON.big_line, t, k('big2_0'), k('big2_1'));
  if (t >= k('big2_0') - .05) { box(190, y(676), 890, y(750), P.limePale, P.ink, 2.5, 'big2_frame', 540); txt(bg, 540, y(713), `800 34px ${UI}`, P.ink, { id: 'big2', grp: 'cell', full: ON.big_line }); }
  const sb = typed(L.sub2, t, k('sub2_0'), k('sub2_1'));
  if (t >= k('sub2_0') - .05) { box(190, y(766), 890, y(822), '#fff', P.ink, 2.5, 'sub2_frame', 540); txt(sb, 540, y(794), `600 30px ${UI}`, P.ink, { id: 'sub2', grp: 'cell', full: L.sub2 }); }
  const ut = appear(t, k('tag2_0'), .2); if (ut > 0) { g.globalAlpha = ut; tag(190, y(838), 890, y(940), L.tag2, 'tg2'); g.globalAlpha = 1; }
}
// ───────── S5: bộ nhớ ─────────
function sec5(t) {
  const y = d => sy(5, d), wA = 700 * ON.gl / ON.gs;
  const ua = appear(t, k('ma0'), .16), ub = appear(t, k('mb0'), .16);
  if (ua > 0) { g.globalAlpha = ua; box(190, y(0), 890, y(64), '#fff', P.ink, 2.5, 'ma_frame', 540); txt(ON.mem_list, 540, y(32), `500 30px ${MONO}`, P.ink, { id: 'ma', grp: 'cell', ctr: 540, a: ua }); g.globalAlpha = 1; flashRect(190, y(0), 890, y(64), t, k('ma0')); }
  const pa = eo(seg(t, k('ba0'), k('ba1'))); if (pa > 0) { rect(190, y(78), wA * pa, 60, '#b9b8b2'); box(190, y(78), 190 + wA * pa, y(138), null, P.ink, 2.5); }
  if (ub > 0) { g.globalAlpha = ub; box(190, y(160), 890, y(224), '#fff', P.ink, 2.5, 'mb_frame', 540); txt(ON.mem_set, 540, y(192), `500 30px ${MONO}`, P.ink, { id: 'mb', grp: 'cell', ctr: 540, a: ub }); g.globalAlpha = 1; flashRect(190, y(160), 890, y(224), t, k('mb0')); }
  const pb = eo(seg(t, k('bb0'), k('bb1'))); if (pb > 0) { rect(190, y(238), 700 * pb, 60, P.lime); box(190, y(238), 190 + 700 * pb, y(298), null, P.ink, 2.5); }
  const ul = appear(t, k('ma0'), .2);   // nhãn giới hạn hiện cùng lúc con số byte (31,3 s), giữ tới hết nhịp, không gõ dần
  if (ul > 0) { g.globalAlpha = ul; rect(190, y(330), 700, 150, P.note); g.lineWidth = 1.5; g.strokeStyle = P.ink; g.strokeRect(190.75, y(330) + .75, 698.5, 148.5); g.fillStyle = P.red; g.beginPath(); g.moveTo(876, y(330) + 1.5); g.lineTo(888.5, y(330) + 1.5); g.lineTo(888.5, y(330) + 14); g.fill(); g.globalAlpha = 1;
    L.mem.forEach((s, i) => txt(s, 540, y(355 + i * 46), `500 30px ${UI}`, P.ink, { id: 'mem' + i, grp: 'src', ctr: 540 })); rec2('mem_frame', 190, y(330), 890, y(480)); }
}
// ───────── S6: `in` trên list là vòng lặp ẩn ─────────
function sec6(t) {
  const y = d => sy(6, d);
  drawCode(ON.code6, y(0), t >= k('c6_h') ? [4] : [], t, 'c6', 32, CP, 'rgba(42,47,108,.28)');
  const ut = appear(t, k('tag6'), .2); if (ut > 0) { g.globalAlpha = ut; tag(330, y(520), 750, y(580), [L.pyrun], 'py6'); g.globalAlpha = 1; }
  if (t >= k('scan0') - .1) {
    txt(L.seen, 540, y(608), `500 30px ${MONO}`, P.ink, { id: 'seen', grp: 'cell', ctr: 540 });
    for (let q = 0; q < 6; q++) { const x = 288 + q * 84, tp = k('scan0') + (k('scan1') - k('scan0')) * q / 5, on = t >= tp;
      rect(x, y(636), 84, 64, on ? P.indigo : '#fff'); g.lineWidth = 1; g.strokeStyle = on ? 'rgba(6,4,18,.5)' : P.line; g.strokeRect(x + .5, y(636) + .5, 83, 63); flashRect(x, y(636), x + 84, y(700), t, tp, .12, .8);
      txt(String(ON.ids[q]), x + 42, y(668), `700 30px ${UI}`, on ? '#fff' : '#9a9a94', { id: 'sc' + q, grp: 'cell' }); }
    rec2('scan_row', 288, y(636), 792, y(700));
  }
  const e1 = typed(L.eq1, t, k('eq1_0'), k('eq1_1')), e2 = typed(L.eq2, t, k('eq2_0'), k('eq2_1'));
  if (t >= k('eq1_0') - .05) { box(190, y(716), 890, y(776), '#fff', P.ink, 2.5, 'eq1_frame', 540); txt(e1, 540, y(746), `700 34px ${UI}`, P.ink, { id: 'eq1', grp: 'cell', full: L.eq1 }); }
  if (t >= k('eq2_0') - .05) { box(190, y(788), 890, y(848), P.indigo, P.ink, 2.5, 'eq2_frame', 540); txt(e2, 540, y(818), `700 34px ${UI}`, '#fff', { id: 'eq2', grp: 'cell', full: L.eq2 }); }
  const un = appear(t, k('note6'), .2); if (un > 0) { g.globalAlpha = un; tag(190, y(864), 890, y(964), L.note6, 'n6'); g.globalAlpha = 1; }
}
// ───────── S7: hashable ─────────
function sec7(t) {
  const y = d => sy(7, d);
  const a0 = typed(L.h7[0], t, k('h7a0'), k('h7a1')), a1 = typed(L.h7[1], t, k('h7b0'), k('h7b1'));
  if (t >= k('h7a0') - .05) { box(190, y(0), 890, y(130), '#fff', P.ink, 2.5, 'h7_frame', 540); txt(a0, 540, y(40), `700 34px ${UI}`, P.ink, { id: 'h7a', grp: 'cell', full: L.h7[0] }); txt(a1, 540, y(92), `700 34px ${UI}`, P.ink, { id: 'h7b', grp: 'cell', full: L.h7[1] }); }
  const ti = typed(ON.te_in, t, k('te0'), k('te1'));
  if (t >= k('te0') - .05) { box(190, y(150), 890, y(226), '#fff', P.ink, 2.5, 'te_frame', 540); txt(ti, 540, y(188), `500 40px ${MONO}`, P.ink, { id: 'te_in', grp: 'cell', full: ON.te_in }); }
  const to = typed(ON.te_out, t, k('to0'), k('to1'));
  if (t >= k('to0') - .05) { box(190, y(244), 890, y(314), P.red, P.ink, 2.5, 'to_frame', 540); txt(to, 540, y(279), `500 30px ${MONO}`, '#fff', { id: 'te_out', grp: 'cell', full: ON.te_out }); flashRect(190, y(244), 890, y(314), t, k('to0')); }
  const tu = typed(L.tup, t, k('tu0'), k('tu1'));
  if (t >= k('tu0') - .05) { box(190, y(340), 890, y(400), P.limePale, P.ink, 2.5, 'tu_frame', 540); txt(tu, 540, y(370), `700 32px ${UI}`, P.ink, { id: 'tup', grp: 'cell', full: L.tup }); }
  const uo = appear(t, k('ord0'), .2); if (uo > 0) { g.globalAlpha = uo; box(190, y(420), 890, y(484), '#fff', P.ink, 2.5, 'ord_frame', 540); txt(L.ord, 540, y(452), `600 32px ${UI}`, P.ink, { id: 'ord', grp: 'chip', ctr: 540, a: uo }); g.globalAlpha = 1; flashRect(190, y(420), 890, y(484), t, k('ord0')); }
}
// ───────── S8: "trùng" là gì ─────────
// thẻ A một mình ở giữa khung (540), rồi trượt sang trái 415 ngay trước khi mũi tên + thẻ {1} hiện → cụm hai thẻ 215–865 luôn đối xứng quanh 540
function acx(t) { return lerp(540, 415, eio(seg(t, k('a1') + .05, k('mg0') - .03))); }
function sec8(t) {
  const y = d => sy(8, d);
  const mt = seg(t, k('mg0'), k('mg1')), em = eio(mt), merged = t >= k('mg0');
  // A: {1, 1.0, True} (ba giá trị cùng màu hổ phách khi hợp nhất) → B: {1}
  const sa = typed(ON.set_in, t, k('a0'), k('a1'));
  const ac = acx(t);
  if (t >= k('a0') - .05) { box(ac - 200, y(0), ac + 200, y(76), merged ? mix('#ffffff', P.amber, .55 * em) : '#fff', P.ink, 2.5, 'sa_frame'); txt(sa, ac, y(38), `500 38px ${MONO}`, P.ink, { id: 'sa', grp: 'cell', full: ON.set_in, cx: ac }); }
  if (t >= k('mg0')) { const u = appear(t, k('mg0'), .2); g.globalAlpha = u; txt('→', 650, y(38), `600 36px ${UI}`, P.ink, { id: 'sarrow', grp: 'cell' }); box(685, y(0), 865, y(76), P.amber, P.ink, 2.5, 'sb_frame'); txt(ON.set_out, 775, y(38), `800 40px ${MONO}`, P.ink, { id: 'sb', grp: 'cell', a: u }); g.globalAlpha = 1; flashRect(685, y(0), 865, y(76), t, k('mg0') + .1); }
  if (t >= k('a0') - .05) { if (merged) rec2('sa_all', 215, y(0), 865, y(76)); else rec2('sa_all', ac - 200, y(0), ac + 200, y(76)); }
  for (const [q, tt, x0] of [[1, 'ne1', 230], [2, 'ne2', 550]]) { const u = appear(t, k(tt), .16); if (u <= 0) continue; g.globalAlpha = u; box(x0, y(110), x0 + 300, y(180), P.limePale, P.ink, 2.5, 'ne' + q + '_frame'); txt(ON['ne' + q], x0 + 150, y(145), `500 34px ${MONO}`, P.ink, { id: 'ne' + q, grp: 'cell', a: u }); g.globalAlpha = 1; flashRect(x0, y(110), x0 + 300, y(180), t, k(tt)); }
  if (appear(t, k('ne1'), .16) > 0) rec2('ne_row', 230, y(110), 850, y(180));
  const uo = appear(t, k('op0'), .2); if (uo > 0) { g.globalAlpha = uo; tag(190, y(300), 890, y(364), [L.op], 'op', [`600 30px ${UI}`]); g.globalAlpha = 1; }
  const n0 = typed(L.norm[0], t, k('nm0'), k('nm0') + (k('nm1') - k('nm0')) * .5), n1 = typed(L.norm[1], t, k('nm0') + (k('nm1') - k('nm0')) * .5, k('nm1'));
  if (t >= k('nm0') - .05) { box(190, y(380), 890, y(500), '#fff', P.ink, 2.5, 'nm_frame', 540); txt(n0, 540, y(412), `700 34px ${UI}`, P.ink, { id: 'nm0', grp: 'cell', full: L.norm[0] }); txt(n1, 540, y(468), `700 34px ${UI}`, P.ink, { id: 'nm1', grp: 'cell', full: L.norm[1] }); }
}
// ───────── S9: chốt + outro ─────────
function sec9(t) {
  const y = d => sy(9, d);
  const t1 = typed(L.t1, t, k('t1_0'), k('t1_1')), t2 = typed(L.t2, t, k('t2_0'), k('t2_1'));
  const mt = seg(t, k('merge0'), k('merge1')), em = eio(mt), fade = 1 - seg(t, k('merge0'), k('merge0') + .25);
  if (fade > .01) {
    g.globalAlpha = fade;
    if (t >= k('H9_0')) { box(190, y(0), 890, y(76), P.lime, P.ink, 3, 't1_frame', 540); txt(t1, 540, y(38), `800 ${fit(L.t1, 40, 664, 800)}px ${UI}`, P.ink, { id: 'tk1', grp: 'cell', full: L.t1, a: fade }); }
    if (t >= k('H9_0')) { box(190, y(90), 890, y(166), '#fff', P.ink, 2.5, 't2_frame', 540); txt(t2, 540, y(128), `700 34px ${UI}`, P.ink, { id: 'tk2', grp: 'cell', full: L.t2, a: fade }); flashRect(190, y(90), 890, y(166), t, k('ding9')); }
    const s0 = typed(L.s9[0], t, k('sub9_0'), k('sub9_0') + (k('sub9_1') - k('sub9_0')) * .55), s1 = typed(L.s9[1], t, k('sub9_0') + (k('sub9_1') - k('sub9_0')) * .55, k('sub9_1'));
    if (t >= k('sub9_0') - .05) { box(190, y(190), 890, y(300), '#fff', P.ink, 2.5, 's9_frame', 540); txt(s0, 540, y(224), `600 30px ${UI}`, P.ink, { id: 's90', grp: 'cell', full: L.s9[0], a: fade }); txt(s1, 540, y(272), `600 30px ${UI}`, P.ink, { id: 's91', grp: 'cell', full: L.s9[1], a: fade }); }
    const ut = appear(t, k('tag9'), .2); if (ut > 0) { g.globalAlpha = fade * ut; tag(190, y(320), 890, y(420), L.tag2, 'tg9'); }
    g.globalAlpha = 1;
  }
  if (t >= k('merge0')) {
    const x0 = lerp(190, 190, em), ya = lerp(0, 120, em), yb = lerp(420, 460, em);
    box(x0, y(ya), 890, y(yb), '#fff', P.ink, 3, 'outro_frame', 540);
    if (mt >= 1) {
      const words = ON.outro_words, lines = [[0, 4], [4, 9], [9, 11]];
      lines.forEach(([a, b], li) => {
        const ws = words.slice(a, b).map((w, q) => ({ w, t: TL.outroWords[a + q] })), full = ws.map(o => o.w).join(' ');
        let s = ''; ws.forEach((o, q) => { s += (q ? ' ' : '') + typed(o.w, t, o.t, o.t + .22); });
        txt(s, 540, y(190 + li * 84), `800 54px ${UI}`, P.ink, { id: 'ro' + li, grp: 'ro', full, cl: 'ro' });
      });
    }
    const ut = appear(t, k('tts0'), .3); if (ut > 0) txt(L.tts, 540, y(540), `600 32px ${UI}`, '#3a3a34', { id: 'tts', grp: 'tts', ctr: 540, a: ut });
  }
}
const SECS = [sec0, sec1, sec2, sec3, sec4, sec5, sec6, sec7, sec8, sec9];

// ───────── vỏ bảng tính (không zoom) ─────────
function shell(t) {
  g.letterSpacing = '0px';
  rect(0, 0, W, 56, P.shell); line(0, 55.5, W, 55.5, '#b5b4ae');
  for (let n = 0; n < 3; n++) { g.fillStyle = '#c6c5bf'; g.beginPath(); g.arc(30 + n * 30, 28, 9, 0, 7); g.fill(); }
  const cols = [P.lime, P.red, P.indigo, P.amber, P.lime, P.red, P.grey, P.lime, P.indigo]; rect(130, 14, 28, 28, P.ink); for (let n = 0; n < 9; n++) rect(131 + (n % 3) * 9, 15 + Math.floor(n / 3) * 9, 8, 8, cols[n]);
  rect(0, 56, W, 174, P.shell2); line(0, 229.5, W, 229.5, '#c8c7c1');
  for (let r = 0; r < 2; r++) { let x = 24; const my = 56 + 44 + r * 78;
    const btn = (w, draw) => { rect(x, my - 28, w, 56, '#f8f7f3'); g.lineWidth = 1; g.strokeStyle = '#c8c7c1'; g.strokeRect(x + .5, my - 27.5, w - 1, 55); draw(x, my); x += w + 14; };
    for (let q = 0; q < 11; q++) { const w = [60, 60, 120, 76, 60, 60, 60, 60, 60, 120, 76][q];
      btn(w, (bx, by) => { g.strokeStyle = '#555'; g.lineWidth = 2.5; if (q % 4 === 0) { g.strokeRect(bx + 16, by - 12, w - 32, 24); } else if (q % 4 === 1) { line(bx + 16, by - 12, bx + w - 16, by - 12, '#555', 3); line(bx + 16, by, bx + w - 16, by, '#555', 3); line(bx + 16, by + 12, bx + w - 30, by + 12, '#555', 3); } else if (q % 4 === 2) { rect(bx + 14, by - 6, 14, 12, P.indigo); rect(bx + 32, by - 6, 14, 12, P.lime); rect(bx + 50, by - 6, 14, 12, P.amber); } else { g.beginPath(); g.arc(bx + w / 2, by, 12, 0, 7); g.stroke(); } }); } }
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
  rect(0, 320, W, 30, P.shell3); line(0, 349.5, W, 349.5, '#9a9a94');
  g.save(); g.beginPath(); g.rect(60, 320, W - 60, 30); g.clip();
  for (let i = 0; i < COLX.length - 1; i++) { const a = zx(COLX[i]), b = zx(COLX[i + 1]); line(a + .5, 322, a + .5, 349, '#c4c3bc'); txt(colLetter(i), (a + b) / 2, 335, `500 22px ${UI}`, '#55554f'); }
  g.restore();
  rect(0, SY0, 60, SY1 - SY0, P.shell3); line(59.5, 320, 59.5, SY1, '#9a9a94'); rect(0, 320, 60, 30, '#e0dfd9');
  g.save(); g.beginPath(); g.rect(0, SY0, 60, SY1 - SY0); g.clip();
  for (let rr = Math.max(0, Math.floor(SCR / RH) - 2); rr < Math.floor(SCR / RH) + 52; rr++) {
    const a = zy(SY0 + rr * RH - SCR), b = zy(SY0 + (rr + 1) * RH - SCR);
    if (b > SY0 - 2 && a < SY1) { line(8, a + .5, 60, a + .5, '#cfcec8'); if (b - a > 20) txt(String(rr + 1), 52, (a + b) / 2, `500 ${Math.min(22, (b - a) * .55)}px ${UI}`, '#5a5a54', { align: 'right' }); }
  }
  g.restore();
  rect(0, SY1, W, 40, '#e5e4de'); line(0, SY1 + .5, W, SY1 + .5, '#9a9a94');
  rect(70, SY1, 130, 37, '#fff'); line(70, SY1 + 37, 200, SY1 + 37, P.amber, 3); txt('Sheet 1', 135, SY1 + 19, `700 22px ${UI}`, P.ink); txt('+', 236, SY1 + 19, `500 28px ${UI}`, '#555');
  rect(0, SY1 + 40, W, 80, P.ink); txt(Math.round(ZC.z * 100) + '%', W - 24, SY1 + 80, `700 24px ${UI}`, '#fff', { align: 'right' });
  line(W - 330, SY1 + 80, W - 150, SY1 + 80, 'rgba(255,255,255,.4)', 3); rect(W - 330 + 180 * clamp((Math.log(ZC.z) - Math.log(.5)) / (Math.log(2) - Math.log(.5)), 0, 1) - 5, SY1 + 66, 10, 28, P.amber);
}
function barText(t) {   // thanh công thức = chỗ "nói" của bảng tính: dòng code đang được chỉ vào
  const hlLine = (lines, hs) => { for (const [tt, i] of hs) if (t >= tt) return lines[i].trim(); return ''; };
  if (t >= k('form0') && t < k('tag3') + 1.5) return { s: typed(ON.formula, t, k('form0'), k('form1')), caret: t < k('form1') + .15 };
  if (t >= k('hl_i') && t < k('H2_0')) return { s: hlLine(ON.code1, [[k('hl_p'), 6], [k('hl_j'), 5], [k('hl_i'), 4]]) };
  if (t >= k('c2_h3') && t < k('o2')) return { s: hlLine(ON.code2, [[k('c2_h7'), 7], [k('c2_h5'), 5], [k('c2_h4'), 4], [k('c2_h3'), 3]]) };
  if (t >= k('c6_h') && t < k('H7_0')) return { s: ON.code6[4].trim() };
  if (t >= k('te0') && t < k('tu0')) return { s: typed(ON.te_in, t, k('te0'), k('te1')), caret: t < k('te1') + .15 };
  if (t >= k('a0') && t < k('ne1')) return { s: typed(ON.set_in, t, k('a0'), k('a1')), caret: t < k('a1') + .15 };
  return { s: '' };
}

// ───────── phụ đề: ô ghi chú (comment), căn giữa x=540 ─────────
function drawSubs(t, opt) {
  if (opt.nosub) return; const c = TL.cues.find(c => c.burn && t >= c.t0 && t < c.t1); if (!c) return;
  const kf = Math.min(c.t0 === 0 ? 1 : seg(t, c.t0, c.t0 + .1), 1 - seg(t, c.t1 - .08, c.t1)), lines = c.text.replace(/ /g, ' ').split('\n'), f = `500 40px ${UI}`;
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
  g.lineWidth = 1 / ZC.z; g.strokeStyle = P.line; g.beginPath();
  for (const x of COLX) { g.moveTo(x + .5, SY0 - 400); g.lineTo(x + .5, SY1 + 400); }
  for (let rr = Math.max(0, Math.floor(scroll / RH) - 10); rr < Math.floor(scroll / RH) + 60; rr++) { const y = SY0 + rr * RH - scroll; g.moveTo(0, y + .5); g.lineTo(W + 300, y + .5); }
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
  if (Math.abs(v) > 800 && !opt.nosmear) {
    const N = 5, d = v / 24;
    for (let i = 0; i < N; i++) { RECON = i === N - 1; REC = RECON ? [] : REC; g.globalAlpha = 1 / (i + 1); sheetPass(t, sc - d * (N - 1 - i) / (N - 1) * .8); g.globalAlpha = 1; }
    RECON = true;
  } else sheetPass(t, sc);
  shell(t); drawSubs(t, opt);
  g.globalAlpha = 1; g.letterSpacing = '0px';
}
export const subs = () => TL.cues.map(c => ({ t0: c.t0, t1: c.t1, text: c.text.replace(/ /g, ' ') }));
export function textsAt(gg, t) { renderFilm(gg, t, {}); return REC.map(r => ({ ...r })); }

// ───────── sự kiện âm thanh ─────────
export function buildEvents() {
  const ev = [], add = (t, type, o = {}) => ev.push({ t: +(+t).toFixed(3), type, ...o });
  const typing = (s, a, b) => add(a, 'type', { n: [...s].length, d: b - a });
  for (const [n] of HOPS) add(k(n + '_0'), 'whoosh', { d: k(n + '_1') - k(n + '_0') });
  if (!HERO) HERO = buildHero(); for (const h of HERO.slice(1)) add(h.t, 'hop');
  // S0
  add(k('b1_dup0'), 'blip', { i: 3, n: 8 }); add(k('b1_dup1'), 'blip', { i: 5, n: 8 });
  // S1
  [k('hl_i'), k('hl_j'), k('hl_p')].forEach(tt => add(tt, 'tick')); add(k('res0'), 'pop'); add(k('res1'), 'pop');
  // S2
  for (let q = 0; q < 15; q++) add(k('sw0') + (k('sw1') - k('sw0')) * q / 14, 'blip', { i: q, n: 15 });
  typing('15 cặp', k('cnt0'), k('cnt1')); add(k('cnt1'), 'ding');
  // S3
  add(k('tr0'), 'pop'); add(k('tr1'), 'pop'); add(k('tr2'), 'pop'); typing(ON.formula, k('form0'), k('form1')); add(k('form1'), 'enter');
  add(k('widen0'), 'ratchet', { n: 6, up: 1, i: 0, d: k('widen1') - k('widen0') }); add(k('widen1'), 'ding'); add(k('tag3'), 'pop');
  typing(L.big3, k('big0'), k('big1')); add(k('big1'), 'enter'); add(k('chip3'), 'pop'); typing(L.sub3.join(''), k('sub3_0'), k('sub3_1'));
  // S4
  [k('c2_h3'), k('c2_h4'), k('c2_h5'), k('c2_h7')].forEach(tt => add(tt, 'tick')); add(k('o2'), 'pop');
  typing(ON.big_line, k('big2_0'), k('big2_1')); add(k('big2_1'), 'enter'); typing(L.sub2, k('sub2_0'), k('sub2_1')); add(k('tag2_0'), 'pop');
  // S5
  add(k('ma0'), 'pop'); add(k('ba0'), 'ratchet', { n: 4, up: 1, i: 0, d: k('ba1') - k('ba0') }); add(k('mb0'), 'pop'); add(k('bb0'), 'ratchet', { n: 8, up: 1, i: 1, d: k('bb1') - k('bb0') }); 
  // S6
  add(k('c6_h'), 'tick'); add(k('tag6'), 'pop');
  for (let q = 0; q < 6; q++) add(k('scan0') + (k('scan1') - k('scan0')) * q / 5, 'blip', { i: q, n: 6 });
  typing(L.eq1, k('eq1_0'), k('eq1_1')); add(k('eq1_1'), 'enter'); typing(L.eq2, k('eq2_0'), k('eq2_1')); add(k('eq2_1'), 'click'); add(k('note6'), 'pop');
  // S7
  typing(L.h7[0], k('h7a0'), k('h7a1')); typing(L.h7[1], k('h7b0'), k('h7b1')); typing(ON.te_in, k('te0'), k('te1')); add(k('te1'), 'enter');
  typing(ON.te_out, k('to0'), k('to1')); add(k('to0'), 'click'); typing(L.tup, k('tu0'), k('tu1')); add(k('tu1'), 'ding'); add(k('ord0'), 'pop');
  // S8
  typing(ON.set_in, k('a0'), k('a1')); add(k('a1'), 'enter'); add(k('mg0'), 'ratchet', { n: 3, up: 0, i: 2, d: k('mg1') - k('mg0') }); add(k('mg1'), 'ding');
  add(k('ne1'), 'pop'); add(k('ne2'), 'pop'); add(k('op0'), 'pop'); typing(L.norm.join(''), k('nm0'), k('nm1')); add(k('nm1'), 'enter');
  // S9
  typing(L.t1, k('t1_0'), k('t1_1')); add(k('t1_1'), 'enter'); typing(L.t2, k('t2_0'), k('t2_1')); add(k('ding9'), 'ding'); add(k('tag9'), 'pop'); typing(L.s9.join(''), k('sub9_0'), k('sub9_1'));
  add(k('merge0'), 'ratchet', { n: 6, up: 1, i: 2, d: k('merge1') - k('merge0') });
  TL.outroWords.forEach((tt, q) => add(tt, 'type', { n: [...ON.outro_words[q]].length, d: .22 })); add(k('tts0'), 'pop');
  add(k('dur'), 'end');
  return ev.sort((a, b) => a.t - b.t);
}
