// film.js — ALG-02 "Big O thực sự đo cái gì?" · Data Storytelling (dataviz), 1080×1920, 24 fps.
// render(t) thuần theo t. Mọi mốc từ timeline.json (tools/prepare.py); mọi số/chuỗi trên hình từ onscreen.json (research/code/onscreen_alg02.py, có assert).
// Hệ toạ độ THẾ GIỚI = màn hình ở frame 0 (camY = 0). Tâm mọi cụm chính x=540 (đo bằng actualBoundingBox: tâm nét mực).
import * as E from './engine.js';
import { P } from './engine.js';
import { clamp, lerp, seg, ss, eio, eo, hash } from '/core/lib.js';

let TL, K, ON, REC = [], CAMR = { x: 540, y: 960, zoom: 1 }, RECON = true, RECDX = 0;
const CX = 540;
const k = n => { if (!(n in K)) throw new Error('thiếu mốc K.' + n); return K[n]; };
const MC = document.createElement('canvas').getContext('2d');
const FAM = { hand: '"Patrick Hand"', serif: 'Newsreader', mono: '"IBM Plex Mono"' };
const LS = { mono: '0.3px', hand: '0px', serif: '0px' };            // mono: letterSpacing ≠ 0 → tắt ligature
const fontStr = (fam, px, it, w) => `${it ? 'italic ' : ''}${w || 400} ${px}px ${FAM[fam]}`;
const INK = P.ink, SOFT = P.inkSoft, BLUE = P.blue, RED = P.red;

// ───────── đo chữ ─────────
const _mc = new Map();
function meas(fam, px, s, it, w) {        // ink: [x+l, x+r] quanh gốc x; a/d: lên/xuống so với baseline
  const key = fam + px + (it ? 'i' : '') + (w || '') + '|' + s; if (_mc.has(key)) return _mc.get(key);
  MC.font = fontStr(fam, px, it, w); MC.letterSpacing = LS[fam];
  const m = MC.measureText(s), r = { adv: m.width, l: -m.actualBoundingBoxLeft, r: m.actualBoundingBoxRight, a: m.actualBoundingBoxAscent, d: m.actualBoundingBoxDescent };
  _mc.set(key, r); return r;
}
function measHand(px, s) {               // đúng như E.handText: từng ký tự, cộng độ rộng
  const key = 'H' + px + '|' + s; if (_mc.has(key)) return _mc.get(key);
  MC.font = fontStr('hand', px); MC.letterSpacing = '0px';
  let x = 0, l = 0, r = 0, a = 0, d = 0, first = true; const cum = [0];
  for (const ch of s) {
    const m = MC.measureText(ch);
    if (first) { l = -m.actualBoundingBoxLeft; first = false; }
    if (ch !== ' ') { r = x + m.actualBoundingBoxRight; a = Math.max(a, m.actualBoundingBoxAscent); d = Math.max(d, m.actualBoundingBoxDescent); }
    x += m.width; cum.push(x);
  }
  const res = { adv: x, l, r, a, d, cum }; _mc.set(key, res); return res;
}
const leftOf = (m, x, al) => al === 'c' ? x - (m.l + m.r) / 2 : al === 'l' ? x - m.l : al === 'o' ? x : x - m.r;
function rec(id, text, x0, y0, x1, y1, a, grp, screen) {
  if (!RECON || !id || a < .05) return;
  const z = CAMR.zoom, f = screen ? (v => v) : null;
  const sx = v => screen ? v : 540 + (v + RECDX - CAMR.x) * z, sy = v => screen ? v : 960 + (v - CAMR.y) * z;
  const r = { id, text, x0: sx(x0), y0: sy(y0), x1: sx(x1), y1: sy(y1), grp: grp || '', a };
  if (r.x1 < -50 || r.x0 > 1130 || r.y1 < -50 || r.y0 > 1970) return;
  if (!screen && (r.y0 >= 1338 || (CAMR.zoom === 1 && CAMR.y > 961 && r.y1 < 240))) return;   // bị dải giấy che (drawTopVeil / dải dưới)
  if (!screen && r.y1 > 1340) r.y1 = 1340;
  REC.push(r);
}
// chữ in (mono / serif / hand-in): p = tỉ lệ ký tự đã hiện (gõ)
function txt(g, s, x, y, o = {}) {
  const fam = o.fam || 'mono', px = o.px || 34, m = meas(fam, px, s, o.it, o.w), left = leftOf(m, x, o.align || 'c'), a = o.a === undefined ? 1 : o.a;
  const n = o.p === undefined ? s.length : Math.floor(s.length * clamp(o.p) + (o.p >= 1 ? 1 : 0));
  if (a > .003 && n > 0) {
    g.save(); g.font = fontStr(fam, px, o.it, o.w); g.letterSpacing = LS[fam]; g.textBaseline = 'alphabetic'; g.textAlign = 'left';
    g.fillStyle = o.col || INK; g.globalAlpha = a; g.fillText(o.mask ? s.slice(0, n) : s.slice(0, n), left, y); g.restore();
  }
  rec(o.id, s, left + m.l, y - m.a, left + m.r, y + m.d, a * (n > 0 ? 1 : 0), o.grp, o.screen);
  return { left, x0: left + m.l, x1: left + m.r, y, m };
}
function hand(g, s, x, y, o = {}) {      // chữ viết tay (Patrick Hand): write-on theo p (0..1 theo bề rộng chữ)
  const px = o.px || 34, m = measHand(px, s), left = leftOf(m, x, o.align || 'c'), p = o.p === undefined ? 1 : o.p, a = o.a === undefined ? 1 : o.a;
  let tip = [left, y];
  if (p > 0 && a > .003) tip = E.handText(g, s, left, y, { size: px, color: o.col || INK, progress: p, weight: 400, font: 'Patrick Hand', zoom: CAMR.zoom, alpha: a }).tip;
  rec(o.id, s, left + m.l, y - m.a, left + m.r, y + m.d, a * (p > 0 ? 1 : 0), o.grp, o.screen);
  return { tip, left, x0: left + m.l, x1: left + m.r, y, m };
}
// các đoạn nối nhau (tiêu đề có chữ nghiêng): tâm nét mực cả cụm = x
function runs(g, parts, x, y, o = {}) {
  const ms = parts.map(q => meas(o.fam || 'serif', o.px, q.s, q.it, o.w)); let ox = 0; const org = ms.map(m => { const v = ox; ox += m.adv; return v; });
  const l = ms[0].l, r = org[org.length - 1] + ms[ms.length - 1].r, left = x - (l + r) / 2;
  g.save(); g.textBaseline = 'alphabetic'; g.textAlign = 'left'; g.fillStyle = o.col || INK; g.globalAlpha = o.a === undefined ? 1 : o.a;
  parts.forEach((q, i) => { g.font = fontStr(o.fam || 'serif', o.px, q.it, o.w); g.letterSpacing = '0px'; g.fillText(q.s, left + org[i], y); });
  g.restore();
  rec(o.id, parts.map(q => q.s).join(''), left + l, y - Math.max(...ms.map(m => m.a)), left + r, y + Math.max(...ms.map(m => m.d)), 1, o.grp);
  return { left, org, ms };
}
const ringBox = (x0, y0, x1, y1, seed = 1, turns = 1.12, a0 = -2.5) => {
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, rx = (x1 - x0) / 2 * 1.08, ry = (y1 - y0) / 2 * 1.4, out = [];
  for (let i = 0; i <= 56; i++) { const t = i / 56, a = a0 + t * turns * Math.PI * 2, rr = 1 + .05 * Math.sin(t * 5 + seed) + t * .04; out.push([cx + Math.cos(a) * rx * rr, cy + Math.sin(a) * ry * rr]); }
  return out;
};
const polyAt = (pts, u) => pts[Math.min(pts.length - 1, Math.floor(clamp(u) * (pts.length - 1)))];
const handTip = (left, y, px, adv, pr) => { const f = pr * adv, wig = Math.sin(f * .55) * .5 + Math.sin(f * 1.31 + 1) * .3; return [left + f, y - px * (.28 + .22 * wig)]; };

// ───────── bố cục thế giới (frame 0) ─────────
const PG = [0, 1150, 2250, 3350, 4450, 5550];                       // camY từng trang
const PL = { fx0: 186, fx1: 894, fy0: 520, fy1: 902, ox: 354, oy: 800, w: 470, h: 220 };   // plot: khung đứt (tâm 540), gốc trục, bề rộng/cao vùng dữ liệu (ox tinh lại theo đo nhãn rộng nhất)
const CARD = { x0: 220, x1: 860, y0: 922, y1: 1320 };
const ROW0 = 964, LH = 42;                                          // baseline dòng code đầu, dòng cách
const SRC = { c: '#6E665C' };
const ELS = [], ACT = [], SND = [];
let DATA_READY = false, L = {};                                     // L: bố cục tính sau khi font tải

// ───────── thang trục (đổi thang ratchet) ─────────
let SCS = [], TR = [];
function scaleAt(t) {                                                // {n, y, w[3]}: log-nội suy, mỗi nấc một cú ease
  let cur = 0;
  for (const tr of TR) {
    if (t < tr.t0) break;
    let u = 0; for (let i = 0; i < tr.k; i++) u += eo((t - (tr.t0 + i * tr.dt)) / tr.d) / tr.k;
    if (u < .9999) { const a = SCS[tr.a], b = SCS[tr.b], w = [0, 0, 0]; w[tr.a] = 1 - u; w[tr.b] = u; return { n: Math.exp(lerp(Math.log(a.n), Math.log(b.n), u)), y: Math.exp(lerp(Math.log(a.y), Math.log(b.y), u)), w, u, tr }; }
    cur = tr.b;
  }
  const w = [0, 0, 0]; w[cur] = 1; return { n: SCS[cur].n, y: SCS[cur].y, w, u: 0, cur };
}
const X = (n, s) => PL.ox + n / s.n * PL.w, Y = (v, s) => PL.oy - v / s.y * PL.h;
const fa = v => 100 * v, fb = v => v * v;

// ───────── nạp dữ liệu, dựng phần tử ─────────
export function setData(tl, on) { TL = tl; K = tl.K; ON = on; SCS = on.scales; build(); }
export const dur = () => TL.dur;

function build() {
  const sc = SCS;
  TR = [{ t0: k('rs1_0'), d: .14, dt: .15, k: 3, a: 0, b: 1 }, { t0: k('rs2_0'), d: .18, dt: .3, k: 4, a: 1, b: 2 },
        { t0: k('rs3_0'), d: .2, dt: .2, k: 3, a: 2, b: 0 }, { t0: k('rs4_0'), d: .18, dt: .3, k: 4, a: 0, b: 2 }];
  // ── tiêu đề, cờ, câu trả lời (đầu tờ) ──
  L.title = [{ s: 'Big O thực sự ', it: false }, { s: 'đo', it: true }, { s: ' cái gì?', it: false }];
  L.titleY = 312; L.flagY = 382;
  L.ans = ['Big O: số bước tăng theo n,', 'không cho biết giây']; L.ansY = [446, 496];
  // vị trí chữ "đo" trong tiêu đề (cho vòng khoanh)
  { const ms = L.title.map(q => meas('serif', 60, q.s, q.it, 500)); let ox = 0; const org = ms.map(m => { const v = ox; ox += m.adv; return v; });
    const l = ms[0].l, r = org[2] + ms[2].r, left = CX - (l + r) / 2; L.doBox = [left + org[1] + ms[1].l, L.titleY - 44, left + org[1] + ms[1].r, L.titleY + 16]; }
  // ── thẻ code ──
  const code = ON.code, out = ON.out, rows = code.concat(out);
  { const ms = rows.map(s => meas('mono', 34, s)); const l0 = Math.min(...ms.map(m => m.l)), r0 = Math.max(...ms.map(m => m.r)); L.codeL = CX - (l0 + r0) / 2; }   // tâm nét mực của khối code (cả 9 dòng) = 540
  L.rowY = rows.map((_, i) => ROW0 + i * LH);
  const sub = (row, str, px = 34) => { const s = rows[row], i = s.indexOf(str), pre = meas('mono', px, s.slice(0, i)).adv, w = meas('mono', px, str).adv; return [L.codeL + pre, L.codeL + pre + w]; };
  L.r100 = sub(1, '100 * n'); L.rnn = sub(3, 'n * n');
  // ── nhịp 4–8: các trang ──
  buildPages();
  // ── ghi chú cuối ──
  L.noteA = 'n nhỏ: chưa chắc ít bước hơn'; L.noteB = 'n đủ lớn: hàm tăng chậm hơn ít bước hơn'; L.assume = 'Ví dụ 100·n và n² là giả định';
  L.noteAy = 964; L.noteBy = 1062; L.assumeY = 1150;
  L.outro = ['Follow kênh và ấn thích để', 'không bỏ lỡ video mới!']; L.outroY = [1238, 1294]; L.ttsY = 1376;
  buildEls();
  DATA_READY = true;
}

// ───────── các trang (pedestal) ─────────
function buildPages() {
  const T = ON.table, Tw = T.map(r => ({ ...r, lab: meas('mono', 30, r.row), val: meas('mono', 30, r.val) }));
  // trang 4: cụm 5 thanh: tâm bbox cả cụm = 540
  const U = 46, labW = Math.max(...Tw.map(r => r.lab.adv)), gap = 22, vgap = 14;
  let bb0 = Infinity, bb1 = -Infinity; const rel = Tw.map(r => { const bx = labW + gap, bl = r.len * U, vx = bx + bl + vgap; bb0 = Math.min(bb0, 0 + r.lab.l); bb1 = Math.max(bb1, vx + r.val.r); return { bx, bl, vx }; });
  const shift = CX - (bb0 + bb1) / 2;
  L.bars = Tw.map((r, i) => ({ row: r.row, val: r.val ? r.val : r.val, valS: T[i].val, len: r.len, lx: shift, bx: shift + rel[i].bx, bl: rel[i].bl, vx: shift + rel[i].vx, y: 480 + i * 84 }));
  L.barU = U; L.barAxisY = 880;
}

function buildEls() {
  const H = (o) => {                                                // chữ viết tay có write-on
    o = { px: 34, col: INK, align: 'c', ...o }; const m = measHand(o.px, o.s), left = leftOf(m, o.x, o.align);
    o.left = left; o.m = m; o.p = o.p || (t => seg(t, o.t0, o.t1)); ELS.push({ type: 'hand', ...o });
    ACT.push([o.t0, o.t1, t => { const q = handTip(left, o.y, o.px, m.adv, o.p(t)); return [q[0] + (o.card ? cardDx(t) : 0), q[1]]; }, () => .05, o.col]);
    SND.push({ t: o.t0, type: 'write', d: Math.max(.2, o.t1 - o.t0), n: o.s.length });
    return o;
  };
  const T = (o) => {                                                // chữ in gõ dần (mono/serif), có bút theo mép gõ
    o = { fam: 'mono', px: 34, col: INK, align: 'c', ...o }; const m = meas(o.fam, o.px, o.s), left = leftOf(m, o.x, o.align);
    o.left = left; o.m = m; o.p = o.p || (t => seg(t, o.t0, o.t1)); ELS.push({ type: 'type', ...o });
    if (!o.nopen) ACT.push([o.t0, o.t1, t => { const n = Math.floor(o.s.length * o.p(t)); return [left + meas(o.fam, o.px, o.s.slice(0, n)).adv + (o.card ? cardDx(t) : 0), o.y - o.px * .3]; }, () => .06, o.col]);
    SND.push({ t: o.t0, type: 'type', d: Math.max(.2, o.t1 - o.t0), n: o.s.length });
    return o;
  };
  const S = (o) => {                                                // nét chì (vòng khoanh, gạch, mũi tên…)
    o = { col: INK, width: 2, seed: 1, passes: 2, wobble: .6, ...o }; o.pts = o.pts; ELS.push({ type: 'stroke', ...o });
    ACT.push([o.t0, o.t1, t => { const q = polyAt(o.pts, seg(t, o.t0, o.t1)); return [q[0] + (o.card ? cardDx(t) : 0), q[1]]; }, () => .04, o.col]);
    SND.push({ t: o.t0, type: o.kind || 'stroke', d: Math.max(.15, o.t1 - o.t0) });
    return o;
  };
  L.H = H; L.T = T; L.S = S;
  const arrow = (x, y0, y1, t0, t1, col = INK, seed = 3) => { S({ pts: [[x, y0], [x + 1.5, (y0 + y1) / 2], [x, y1 - 2]], col, width: 2.2, t0, t1, seed, kind: 'ruler' }); S({ pts: [[x - 13, y1 - 17], [x, y1], [x + 13, y1 - 17]], col, width: 2.2, t0: t1 - .01, t1: t1 + .22, seed: seed + 1, passes: 1 }); };
  // ── ĐẦU TỜ ──
  ACT.push([0, 1.45, t => [790 + 40 * Math.sin(t * 2.1), 600 + 22 * Math.sin(t * 3.3 + 1)], t => .55 + .1 * Math.sin(t * 4), BLUE]);
  // cờ giả định (từ frame 0), tiêu đề: vẽ cố định trong drawHead
  // vòng khoanh code A (xanh), O(n); B (đỏ), O(n²) — là phần của thẻ code: x dịch theo thẻ
  const rA = ringBox(L.r100[0] - 6, L.rowY[1] - 32, L.r100[1] + 6, L.rowY[1] + 10, 1), rB = ringBox(L.rnn[0] - 6, L.rowY[3] - 32, L.rnn[1] + 6, L.rowY[3] + 10, 2);
  L.cardEls = [];
  const CS = (o) => S({ ...o, card: true }), CH = (o) => H({ ...o, card: true });
  CS({ pts: rA, col: BLUE, width: 2.4, t0: k('b1_hamA') + .1, t1: k('b1_hamA') + 1.15, seed: 4 });
  CH({ s: 'O(n)', x: L.r100[1] + 38, y: L.rowY[1] + 4, px: 40, col: BLUE, align: 'l', t0: k('b1_On') - .05, t1: k('b1_On') + .6 });
  CS({ pts: rB, col: RED, width: 2.4, t0: k('b1_hamB') + .45, t1: k('b1_hamB') + 1.3, seed: 5 });
  CH({ s: 'O(n²)', x: L.rnn[1] + 38, y: L.rowY[3] + 4, px: 40, col: RED, align: 'l', t0: k('b1_On2') - .05, t1: k('b1_On2') + .75 });
  // vòng khoanh "đo" của tiêu đề (bước ngoặt)
  { const b = L.doBox; S({ pts: ringBox(b[0] - 4, b[1] + 4, b[2] + 4, b[3] - 2, 7, 1.15), col: INK, width: 2.4, t0: k('ringDo0'), t1: k('ringDo1'), seed: 7 }); }
  // câu trả lời (lane 405–505)
  H({ s: L.ans[0], x: CX, y: L.ansY[0], px: 46, t0: k('ans0'), t1: k('ans0') + 1.1, id: 'ans0', grp: 'ans' });
  H({ s: L.ans[1], x: CX, y: L.ansY[1], px: 46, t0: k('ans0') + 1.1, t1: k('ans1') - .6, id: 'ans1', grp: 'ans' });
  // ghi chú A, nhãn giả định, ghi chú B
  H({ s: L.noteA, x: CX, y: L.noteAy, px: 34, t0: 63.45, t1: 64.2, id: 'noteA', grp: 'note' });
  H({ s: L.assume, x: CX, y: L.assumeY, px: 30, col: SOFT, t0: 64.2, t1: 64.95, id: 'assume', grp: 'note' });
  H({ s: L.noteB, x: CX, y: L.noteBy, px: 34, t0: 69.25, t1: 70.85, id: 'noteB', grp: 'note' });
  // outro: viết từng từ theo mốc lời đọc
  { const ow = TL.outroWords, w1 = 6, ends = ow.map((t, i) => (i + 1 < ow.length ? Math.min(ow[i + 1], t + .45) : t + .5));
    const line = (s, y, w0, w1_, id) => {
      const m = measHand(44, s), left = leftOf(m, CX, 'c'), words = s.split(' '); let ci = 0; const bnd = words.map((w, i) => { const c0 = ci; ci += w.length + 1; return [c0, Math.min(s.length, c0 + w.length)]; });
      const pr = t => { for (let i = 0; i < words.length; i++) { const ts = ow[w0 + i], te = ends[w0 + i]; if (t < ts) return (m.cum[bnd[i][0]]) / m.adv; if (t < te) { const u = seg(t, ts, te); return lerp(m.cum[bnd[i][0]], m.cum[bnd[i][1]], u) / m.adv; } } return 1; };
      const e = { type: 'hand', s, x: CX, y, px: 44, col: INK, align: 'c', left, m, t0: ow[w0], t1: ends[w0 + words.length - 1], p: pr, id, grp: 'ro' }; ELS.push(e);
      ACT.push([e.t0, e.t1, t => handTip(left, y, 44, m.adv, pr(t)), () => .05]); SND.push({ t: e.t0, type: 'write', d: e.t1 - e.t0, n: s.length });
    };
    line(L.outro[0], L.outroY[0], 0, 6, 'ro0'); line(L.outro[1], L.outroY[1], 6, 5, 'ro1');
  }
  // ── TRANG 1 (nhịp 4) ──
  { const y0 = PG[1], s1 = 'Big O ≠ số giây', m = measHand(56, s1), left = leftOf(m, CX, 'c'), cum = i => m.cum[i];
    const ci = (a, b) => [a, b];
    const pr = t => pwl(t, [[k('b4_big') - .1, 0], [k('b4_big') + .55, cum(5)], [21.5, cum(6)], [21.82, cum(7)], [21.95, cum(8)], [22.55, cum(s1.length)]]) / m.adv;
    H({ s: s1, x: CX, y: y0 + 520, px: 56, t0: 20.2, t1: 22.55, p: pr, id: 'p1a', grp: 'pg' });
    const gx0 = left + cum(s1.indexOf('giây')) - 4, gx1 = left + m.adv + 6; S({ pts: [[gx0, y0 + 500], [gx1, y0 + 487]], col: INK, width: 3, t0: k('b4_giay'), t1: k('b4_giay') + .3, seed: 9 });
    const ls = ['Big O = cận trên của tốc độ', 'tăng số bước theo n,', 'khi n đủ lớn'], ys = [y0 + 650, y0 + 702, y0 + 754], tt = [[k('sub4_0'), k('sub4_0') + 1.0], [k('sub4_0') + 1.0, k('sub4_0') + 1.75], [k('sub4_0') + 1.75, k('sub4_0') + 2.3]];
    ls.forEach((s, i) => H({ s, x: CX, y: ys[i], px: 36, t0: tt[i][0], t1: tt[i][1], id: 'p1s' + i, grp: 'pg' }));
    { const m2 = measHand(36, ls[1]), l2 = leftOf(m2, CX, 'c'), a = ls[1].indexOf('số bước'), b = ls[1].indexOf(',');
      S({ pts: [[l2 + m2.cum[a], ys[1] + 9], [l2 + m2.cum[b], ys[1] + 7]], col: BLUE, width: 2.2, t0: 24.5, t1: 24.9, seed: 11, passes: 1 }); }
    { const m0 = measHand(36, ls[0]), l0 = leftOf(m0, CX, 'c'), a = ls[0].indexOf('cận trên'), b = a + 'cận trên'.length;
      S({ pts: ringBox(l0 + m0.cum[a] - 4, ys[0] - 28, l0 + m0.cum[b] + 4, ys[0] + 8, 3, 1.12), col: RED, width: 2.2, t0: k('b4_cantren') - .05, t1: k('b4_cantren') + .45, seed: 12 }); }
    H({ s: 'MIT 6.006 · ICS 311 (Hawaii)', x: CX, y: y0 + 880, px: 30, col: SRC.c, t0: 28.75, t1: 29.3, id: 'p1t', grp: 'pg' });
  }
  // ── TRANG 2 (nhịp 5) ──
  { const y0 = PG[2], f = '3n² + 5n + 7', fy = y0 + 520, o = 'O(n²)', oy = y0 + 740, m = meas('mono', 54, f), left = leftOf(m, CX, 'c');
    const cum = i => meas('mono', 54, f.slice(0, i)).adv;
    const pr = t => pwl(t, [[32.44, 0], [32.9, 1], [33.2, 3], [33.3, 4], [33.56, 6], [33.95, 8], [34.1, 10], [34.3, 12]]) / 12;
    const e = T({ s: f, x: CX, y: fy, px: 54, t0: 32.44, t1: 34.3, p: pr, id: 'p2f', grp: 'pg', fade: t => ({ keep: [1, 2], a: 1 - .82 * eio(seg(t, 36.1, 37.1)) }) });
    L.p2 = { left, cum, fy };
    arrow(CX, y0 + 570, y0 + 680, 34.3, 34.72, INK, 21);
    T({ s: o, x: CX, y: oy, px: 54, t0: 34.72, t1: 35.6, id: 'p2o', grp: 'pg' });
    { const nx0 = left + cum(1), nx1 = left + cum(3); S({ pts: ringBox(nx0 - 5, fy - 40, nx1 + 5, fy + 8, 5, 1.12), col: RED, width: 2.4, t0: 37.5, t1: 38.0, seed: 13 }); }
    T({ s: ON.ratio, x: CX, y: y0 + 900, px: 30, col: INK, t0: 36.5, t1: 38.4, id: 'p2r', grp: 'pg' });
    H({ s: 'MIT 6.006', x: CX, y: y0 + 1010, px: 30, col: SRC.c, t0: 38.45, t1: 38.9, id: 'p2t', grp: 'pg' });
  }
  // ── TRANG 3 (nhịp 6) ──
  { const y0 = PG[3], f = '100 * n', fy = y0 + 560, o = 'O(n)', oy = y0 + 790, m = meas('mono', 54, f), left = leftOf(m, CX, 'c');
    const cum = i => meas('mono', 54, f.slice(0, i)).adv;
    const pr = t => pwl(t, [[39.3, 0], [39.62, 3], [39.9, 5], [40.2, 7]]) / 7;
    T({ s: f, x: CX, y: fy, px: 54, t0: 39.3, t1: 40.2, p: pr, id: 'p3f', grp: 'pg', fade: t => ({ keep: [3, 4, 5, 6], a: 1 - .85 * eio(seg(t, 40.4, 41.3)) }) });
    L.p3 = { left, cum, fy, cx100: left + cum(3) / 2, ax: CX, ay: y0 + fy - y0 };
    arrow(CX, y0 + 600, y0 + 710, 40.5, 40.92, INK, 31);
    T({ s: o, x: CX, y: oy, px: 54, t0: 40.92, t1: 41.5, id: 'p3o', grp: 'pg' });
    const lab = 'vẫn ảnh hưởng đến giây thật', lm = measHand(36, lab), lx = CX;
    H({ s: lab, x: lx, y: y0 + 420, px: 36, t0: k('b6_van') - .1, t1: k('b6_van') + 1.2, id: 'p3l', grp: 'pg' });
    S({ pts: E.quadPath([left + cum(3) / 2 - 20, y0 + 436], [left + cum(3) / 2 - 40, y0 + 480], [left + cum(3) / 2 - 4, y0 + 512], 14), col: INK, width: 1.6, t0: k('b6_van') + 1.1, t1: k('b6_van') + 1.45, seed: 33, passes: 1 });
    ['cùng O(n) ≠ cùng nhanh:', 'hằng số, máy, ngôn ngữ'].forEach((s, i) => H({ s, x: CX, y: y0 + 950 + i * 56, px: 36, t0: 44.04 + i * 1.05, t1: 45.1 + i * 1.3, id: 'p3s' + i, grp: 'pg' }));
    H({ s: 'MIT 6.006', x: CX, y: y0 + 1090, px: 30, col: SRC.c, t0: 46.2, t1: 46.6, id: 'p3t', grp: 'pg' });
  }
  // ── TRANG 4 (nhịp 7): 5 thanh trên thang log ──
  { const y0 = PG[4], hs = ['Bảng n = 1000, giá trị g(n)', '(đã bỏ hằng số):'];
    hs.forEach((s, i) => H({ s, x: CX, y: y0 + 310 + i * 56, px: 34, t0: k('ttl4_0') + i * .9, t1: k('ttl4_0') + .9 + i * .9, id: 'p4h' + i, grp: 'pg' }));
    L.bars.forEach((b, i) => { b.t0 = k('b7_o' + (i + 1)); b.y0 = y0 + b.y; });
    L.logAxis = { y: y0 + L.barAxisY, t: k('axlog') };
    H({ s: 'thang log (mỗi vạch ×1000)', x: CX, y: y0 + 1010, px: 32, t0: k('axlog') + .5, t1: k('axlog') + 1.4, id: 'p4lg', grp: 'pg' });
    ['log là logarit cơ số 2 (cơ số nào', 'cũng chỉ khác một hằng số)'].forEach((s, i) => H({ s, x: CX, y: y0 + 1120 + i * 52, px: 32, t0: k('sub7') + i * 1.2, t1: k('sub7') + 1.2 + i * 1.2, id: 'p4s' + i, grp: 'pg' }));
    H({ s: 'MIT 6.006 (Lecture 1)', x: CX, y: y0 + 1250, px: 30, col: SRC.c, t0: 52.9, t1: 53.4, id: 'p4t', grp: 'pg' });
  }
  // ── TRANG 5 (nhịp 8) ──
  { const y0 = PG[5], lines = ON.pseudo, my = [y0 + 540, y0 + 600], px = 40;
    H({ s: 'pseudo-code', x: CX, y: y0 + 430, px: 32, col: SOFT, t0: k('ped5_1') - .8, t1: k('ped5_1') - .2, id: 'p5l', grp: 'pg' });
    const wmax = Math.max(...lines.map(s => meas('mono', px, s).r)), l0 = CX - wmax / 2;
    L.p5 = { x0: 250, x1: 830, y0: y0 + 465, y1: y0 + 640, l0, my };
    T({ s: lines[0], x: l0, y: my[0], px, align: 'l', t0: 55.12, t1: 55.62, id: 'p5a', grp: 'pgc' });
    T({ s: lines[1], x: l0, y: my[1], px, align: 'l', t0: 55.62, t1: 56.4, id: 'p5b', grp: 'pgc' });
    const sm = meas('mono', px, lines[1]), pre = meas('mono', px, 'timeit.timeit(').adv, sw = meas('mono', px, 'stmt').adv;
    L.p5.stmt = [l0 + pre, l0 + pre + sw];
    S({ pts: ringBox(l0 + pre - 4, my[1] - 36, l0 + pre + sw + 4, my[1] + 10, 6, 1.12), col: BLUE, width: 2.3, t0: k('b8_prof') + .7, t1: k('b8_prof') + 1.1, seed: 14 });
    const lab = ON.stmtLab || 'stmt: đoạn code cần đo';
    S({ pts: E.quadPath([l0 + pre + sw / 2, my[1] + 18], [l0 + pre + sw / 2 + 20, my[1] + 70], [CX + 40, y0 + 722], 14), col: INK, width: 1.6, t0: k('b8_prof') + 1.1, t1: k('b8_prof') + 1.35, seed: 41, passes: 1 });
    H({ s: lab, x: CX, y: y0 + 770, px: 36, t0: k('b8_prof') + 1.35, t1: k('b8_prof') + 2.5, id: 'p5s', grp: 'pg' });
    H({ s: 'Đo giây: timeit · profiler', x: CX, y: y0 + 880, px: 36, t0: k('pencil58') - .1, t1: k('pencil58') + 1.2, id: 'p5d', grp: 'pg' });
    H({ s: 'Python docs', x: CX, y: y0 + 990, px: 30, col: SRC.c, t0: 58.6, t1: 59.0, id: 'p5t', grp: 'pg' });
  }
}
function pwl(t, pts) { if (t <= pts[0][0]) return pts[0][1]; for (let i = 1; i < pts.length; i++) if (t <= pts[i][0]) return lerp(pts[i - 1][1], pts[i][1], (t - pts[i - 1][0]) / (pts[i][0] - pts[i - 1][0])); return pts[pts.length - 1][1]; }

// ───────── máy ─────────
function camY(t) {
  const mv = [[k('ped1_0'), k('ped1_1'), PG[0], PG[1]], [k('ped2_0'), k('ped2_1'), PG[1], PG[2]], [k('ped3_0'), k('ped3_1'), PG[2], PG[3]], [k('ped4_0'), k('ped4_1'), PG[3], PG[4]], [k('ped5_0'), k('ped5_1'), PG[4], PG[5]], [k('whip0'), k('whip1'), PG[5], 0]];
  let y = 0; for (const m of mv) if (t >= m[0]) y = m[2] + (m[3] - m[2]) * eio(seg(t, m[0], m[1])); return y;
}
const pivot = (pw, ps, z) => ({ x: pw[0] - (ps[0] - 540) / z, y: pw[1] - (ps[1] - 960) / z, zoom: z });
function camAt(t) {
  const cy = camY(t);
  const p3 = eio(seg(t, k('push0'), k('push1'))) - eio(seg(t, k('pull0'), k('pull1')));
  if (Math.abs(p3) > 1e-6) return pivot([540, 700], [540, 700 - 180 * p3], 1 + .2 * p3);
  const p6 = eio(seg(t, k('push6_0'), k('push6_1'))) - eio(seg(t, k('pull6_0'), k('pull6_1')));
  if (Math.abs(p6) > 1e-6 && L.p3) return pivot([L.p3.cx100, PG[3] + 560 - 18], [L.p3.cx100, PG[3] + 560 - 18 - cy], 1 + .15 * p6);
  return { x: CX, y: cy + 960, zoom: 1 };
}
export function moving(t) {
  const W = [['ped1_0','ped1_1'],['ped2_0','ped2_1'],['ped3_0','ped3_1'],['ped4_0','ped4_1'],['ped5_0','ped5_1'],['whip0','whip1'],['push0','push1'],['pull0','pull1'],['push6_0','push6_1'],['pull6_0','pull6_1']];
  return W.some(([a, b]) => t >= k(a) - .02 && t <= k(b) + .02);
}
const w2s = (cam, x, y) => [540 + (x - cam.x) * cam.zoom, 960 + (y - cam.y) * cam.zoom];

// ───────── vẽ phần tử đăng ký ─────────
function drawEls(g, t, cam) {
  const cdx = cardDx(t);
  for (const e of ELS) {
    if (t < e.t0 - .001) continue;
    if (e.card) { g.save(); g.translate(cdx, 0); RECDX = cdx; }
    if (e.type === 'hand') hand(g, e.s, e.x, e.y, { px: e.px, col: e.col, align: e.align, p: e.p(t), a: e.a ? e.a(t) : 1, id: e.id, grp: e.grp });
    else if (e.type === 'type') drawTyped(g, e, t);
    else if (e.type === 'stroke') { const a = e.a ? e.a(t) : 1; g.save(); g.globalAlpha = a; E.pencilStroke(g, e.pts, { color: e.col, width: e.width, progress: seg(t, e.t0, e.t1), seed: e.seed, passes: e.passes, wobble: e.wobble }); g.restore(); }
    if (e.card) { g.restore(); RECDX = 0; }
  }
}
function drawTyped(g, e, t) {
  const f = e.fade ? e.fade(t) : null, p = e.p(t);
  if (!f) { txt(g, e.s, e.x, e.y, { fam: e.fam, px: e.px, col: e.col, align: e.align, p, id: e.id, grp: e.grp }); return; }
  // một phần của chuỗi mờ đi (3 và 5n + 7 → còn n²); vị trí từng ký tự giữ nguyên
  const m = meas(e.fam, e.px, e.s), left = leftOf(m, e.x, e.align); const n = Math.floor(e.s.length * p + (p >= 1 ? 1 : 0));
  for (let i = 0; i < Math.min(n, e.s.length); i++) {
    const ch = e.s[i]; if (ch === ' ') continue; const keep = f.keep.includes(i), a = keep ? 1 : f.a;
    const x = left + meas(e.fam, e.px, e.s.slice(0, i)).adv; g.save(); g.font = fontStr(e.fam, e.px); g.letterSpacing = LS[e.fam]; g.fillStyle = e.col; g.globalAlpha = a; g.textBaseline = 'alphabetic'; g.fillText(ch, x, e.y); g.restore();
  }
  rec(e.id, e.s, left + m.l, e.y - m.a, left + m.r, e.y + m.d, n > 0 ? 1 : 0, e.grp);
}
const cardDx = t => 900 * eio(seg(t, k('card0'), k('card1')));

// ───────── cờ, tiêu đề, thẻ code (đầu tờ) ─────────
const FLAGCOL = '#4A433B';
function drawHead(g, t) {
  runs(g, L.title, CX, L.titleY, { px: 60, w: 500, id: 'ttl', grp: 'ttl' });
  hand(g, ON.flag, CX, L.flagY, { px: 32, col: FLAGCOL, id: 'flag', grp: 'flag' });
}
function drawCard(g, t) {
  const dx = cardDx(t); if (dx >= 899) return;
  g.save(); g.translate(dx, 0); RECDX = dx;
  g.shadowColor = 'rgba(70,50,30,.22)'; g.shadowBlur = 18; g.shadowOffsetY = 6; g.fillStyle = '#FBF8F0';
  g.beginPath(); g.roundRect(CARD.x0, CARD.y0, CARD.x1 - CARD.x0, CARD.y1 - CARD.y0, 8); g.fill();
  g.shadowColor = 'transparent'; g.strokeStyle = 'rgba(60,45,30,.28)'; g.lineWidth = 1.2; g.stroke();
  g.fillStyle = 'rgba(227,199,156,.55)'; g.fillRect(CX - 44, CARD.y0 - 10, 88, 22);               // băng dính ghim thẻ
  const rows = ON.code.concat(ON.out), dyD = ROW0 + 5 * LH + 21;
  g.strokeStyle = 'rgba(60,45,30,.25)'; g.setLineDash([5, 6]); g.beginPath(); g.moveTo(CARD.x0 + 28, dyD); g.lineTo(CARD.x1 - 28, dyD); g.stroke(); g.setLineDash([]);
  const typeAt = [k('b2_dem') + .95, k('b3_100') - .15, k('b3_1000') - .05];
  rows.forEach((s, i) => {
    if (i < 6) txt(g, s, L.codeL, L.rowY[i], { fam: 'mono', px: 34, align: 'o', id: 'code' + i, grp: 'code' });
    else { const j = i - 6, t0 = typeAt[j], p = seg(t, t0, t0 + .62); if (p > 0) txt(g, s, L.codeL, L.rowY[i], { fam: 'mono', px: 34, align: 'o', p, id: 'code' + i, grp: 'code' }); }
  });
  g.restore(); RECDX = 0;
}

// ───────── đồ thị ─────────
const win = (t, a, b, f = .25) => b <= a ? 0 : Math.min(seg(t, a, a + f), 1 - seg(t, b - f, b));
const fadeIn = (t, a, f = .25) => seg(t, a, a + f);
function chartTimes() {
  return { ax0: k('b1_voi'), ax1: k('b1_voi') + .55, ay0: k('ytick0'), ay1: k('ytick0') + .6, xt0: k('b1_10'), yt0: k('ytick0') + .25, nlab: k('b1_10') + .05, ylab: k('ytick0') + .1 };
}
const DOTS = [
  { n: 10, v: 'a', t: () => k('dotA10') }, { n: 10, v: 'b', t: () => k('dotB10') },
  { n: 100, v: 'a', t: () => k('dotA100') }, { n: 100, v: 'b', t: () => k('dotB100') },
  { n: 1000, v: 'a', t: () => k('dotA1000') }, { n: 1000, v: 'b', t: () => k('dotB1000') }];
const dotVal = d => d.v === 'a' ? fa(d.n) : fb(d.n);
function drawPlot(g, t) {
  const s = scaleAt(t), C = chartTimes(), ox = PL.ox, oy = PL.oy, W = PL.w, Hh = PL.h;
  E.dashedCell(g, PL.fx0, PL.fy0, PL.fx1, PL.fy1, { color: '#BDB4A5', width: 1.5, dash: 9, gap: 7 });
  const axP = seg(t, C.ax0, C.ax1), ayP = seg(t, C.ay0, C.ay1);
  if (axP > 0) E.pencilStroke(g, [[ox - 8, oy], [ox + W + 14, oy]], { color: INK, width: 2.4, progress: axP, seed: 3, passes: 1, wobble: .4, taper: false });
  if (ayP > 0) E.pencilStroke(g, [[ox, oy + 8], [ox, oy - Hh - 16]], { color: INK, width: 2.4, progress: ayP, seed: 5, passes: 1, wobble: .4, taper: false });
  // nhãn trục
  hand(g, 'n', ox + W + 40, oy + 12, { px: 34, id: 'ax-n', grp: 'ax', a: fadeIn(t, C.nlab) });
  hand(g, 'số bước', ox + 26, PL.fy0 + 44, { px: 32, align: 'l', id: 'ax-y', grp: 'ax', a: fadeIn(t, C.ylab), p: 1 });
  // tick (theo từng thang, trượt theo thang hiện tại)
  const tickA = i => (i === 0 ? 1 : 1) * s.w[i];
  for (let i = 0; i < 3; i++) {
    const wgt = clamp((s.w[i] - .5) * 2.4); if (wgt < .02) continue;
    const xa = i === 0 ? fadeIn(t, C.xt0) : 1, ya = i === 0 ? fadeIn(t, C.yt0) : 1, a0 = wgt;
    SCS[i].xt.forEach((v, qi, arr) => { const x = X(v, s); if (x > ox + W + 10 || (v === 0 && i > 0)) return;
      const gp = qi ? Math.abs(X(arr[qi - 1], s) - x) : 999, a = a0 * xa * clamp((gp - 70) / 10); g.save(); g.globalAlpha = a; g.strokeStyle = INK; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x, oy); g.lineTo(x, oy + 9); g.stroke(); g.restore();
      txt(g, String(v), x, oy + 40, { fam: 'mono', px: 30, col: SOFT, a, id: `tx${i}_${v}`, grp: 'tick' }); });
    SCS[i].yt.forEach((v, qi, arr) => { if (v === 0) return; const y = Y(v, s); if (y < oy - Hh - 12) return;
      const gp = Math.abs(Y(arr[qi - 1], s) - y), a = a0 * ya * clamp((gp - 34) / 8); g.save(); g.globalAlpha = a; g.strokeStyle = INK; g.lineWidth = 1.5; g.beginPath(); g.moveTo(ox - 9, y); g.lineTo(ox, y); g.stroke(); g.restore();
      txt(g, String(v), ox - 16, y + 10, { fam: 'mono', px: 30, col: SOFT, align: 'r', a, id: `ty${i}_${v}`, grp: 'tick' }); });
  }
  // hai đường
  const lp = seg(t, k('curveA0'), k('curveA1')), lq = seg(t, k('curveA1'), k('curveB1'));
  const line = f => Array.from({ length: 96 }, (_, q) => { const n = s.n * q / 95; return [X(n, s), Y(f(n), s)]; });
  g.save(); g.beginPath(); g.rect(ox - 14, oy - Hh - 16, W + 30, Hh + 40); g.clip();
  if (lp > 0) E.pencilStroke(g, line(fa), { color: BLUE, width: 3.4, progress: lp, seed: 2, passes: 1, wobble: .35, taper: false });
  if (lq > 0) E.pencilStroke(g, line(fb), { color: RED, width: 3.4, progress: lq, seed: 4, passes: 1, wobble: .35, taper: false });
  // vạch đứt n = 100
  const vp = seg(t, k('vline0'), k('vline0') + .6), vq = Math.max(vp, 0) * (1 - win(t, 0, 0) * 0);
  const vOn = (t >= k('vline0') && t < k('rs3_0') + .4) || t >= k('vline2');
  if (vOn) { const x = X(100, s), a = t >= k('vline2') ? fadeIn(t, k('vline2')) : vp; g.save(); g.globalAlpha = .7 * a * (t >= k('rs3_0') && t < k('rs4_0') ? 1 - seg(t, k('rs3_0'), k('rs3_0') + .4) : 1); g.setLineDash([5, 7]); g.strokeStyle = INK; g.lineWidth = 1.4; g.beginPath(); g.moveTo(x, oy); g.lineTo(x, oy - Hh - 8); g.stroke(); g.restore(); }
  // chấm
  for (const d of DOTS) {
    const td = d.t(), fr = t - td; if (fr < 0) continue; if (d.n === 10 && t >= k('rs3_0') - 0.001 && t < k('rs3_0')) continue;
    const x = X(d.n, s), y = Y(dotVal(d), s);
    E.dataDot(g, x, y, 9, d.v === 'a' ? BLUE : RED, { fresh: fr, ripple: d.n === 100 ? 1.4 : .9 });
  }
  g.restore();
  // ngoặc nối hai chấm n = 1000
  { const bp = seg(t, k('bracket0'), k('bracket0') + .35);
    if (bp > 0) { const x = X(1000, s) + 20, yA = Y(fa(1000), s) - 10, yB = Y(fb(1000), s) + 10, al = 1 - seg(t, k('rs3_0'), k('rs3_0') + .3) * (t < k('rs4_0') ? 1 : 0);
      g.save(); g.globalAlpha = al * win(t, 0, 21.2, .01); E.pencilStroke(g, [[x - 8, yB], [x + 4, yB + 6], [x + 4, yA - 6], [x - 8, yA]], { color: INK, width: 2.2, progress: bp, seed: 8, passes: 1 }); g.restore(); } }
  // vòng khoanh "bằng nhau" tại n = 100
  { const rp = seg(t, k('ringEq0'), k('ringEq1'));
    if (rp > 0) { const x = X(100, s), y = Y(10000, s), al = 1 - seg(t, k('rs2_0'), k('rs2_0') + .25); g.save(); g.globalAlpha = al; E.pencilStroke(g, E.ringPath(x, y, 26, 6, 1.12, -2.2), { color: INK, width: 2.2, progress: rp, seed: 6, passes: 1 }); g.restore(); } }
  // nhãn đường
  const trf = (s.u > 0 && s.u < 1) ? 1 - Math.sqrt(Math.sin(Math.PI * s.u)) : 1;   // nhãn đường mờ đi lúc đổi thang (hai đường đang đổi chỗ)
  const lA = seg(t, k('curveA1') - .1, k('curveA1') + .25) * trf, lB = seg(t, k('curveB1') - .1, k('curveB1') + .25) * trf;
  { const nm = Math.min(s.n, 1e9), ex = X(nm, s), yaE = Y(fa(nm), s);
    if (lA > 0) hand(g, 'a(n)', Math.min(ox + W - 24, ex + 8), clamp(yaE, oy - Hh + 30, oy) - 16, { px: 34, col: BLUE, align: 'l', a: lA, id: 'la', grp: 'curve' });
    if (lB > 0) { const nx = Math.sqrt(s.y); const bn = Math.min(nm, nx), bx = X(bn, s), by = Y(fb(bn), s); hand(g, 'b(n)', Math.min(ox + W - 24, bx + 8), clamp(by, oy - Hh + 30, oy) - 16, { px: 34, col: RED, align: 'l', a: lB, id: 'lb', grp: 'curve' }); } }
  // nhãn n = ... dưới trục và giá trị cạnh chấm
  const nl = (n, t0, t1, id) => { const a = t1 ? win(t, t0, t1, .3) : fadeIn(t, t0, .3); if (a > .02) hand(g, `n = ${n}`, X(n, s), oy + 88, { px: 32, a, id, grp: 'nlab' }); };
  nl(10, k('dotA10'), k('rs1_0') - .05, 'n10'); nl(10, k('rs3_0') + .7, k('rs4_0'), 'n10b');
  nl(100, k('dotA100') - .1, k('rs3_0') + .1, 'n100'); nl(100, k('vline2'), 0, 'n100b');
  nl(1000, k('dotA1000') - .1, k('rs3_0') + .1, 'n1000'); nl(1000, k('rs4_0') + 1.2, 0, 'n1000b');
  const vl = (v, d, t0, t1, id, col, dx, dy) => { const a = t1 ? win(t, t0, t1, .3) : fadeIn(t, t0, .3); if (a < .02) return; const x = X(d.n, s), y = Y(dotVal(d), s); txt(g, String(v), x + dx, y + dy, { fam: 'mono', px: 30, col, align: 'c', a, id, grp: 'val' }); };
  vl(1000, DOTS[0], k('dotA10') + .1, k('rs1_0') - .05, 'v10a', BLUE, -22, -24); vl(100, DOTS[1], k('dotB10') + .1, k('rs1_0') - .05, 'v10b', RED, -22, -24);
  vl(1000, DOTS[0], k('rs3_0') + .7, k('rs4_0'), 'v10a2', BLUE, -22, -24); vl(100, DOTS[1], k('rs3_0') + .7, k('rs4_0'), 'v10b2', RED, -22, -24);
  vl(10000, DOTS[2], k('dotB100') + .1, k('rs2_0') + .1, 'v100', INK, -20, -34);
  vl(100000, DOTS[4], k('dotA1000') + .1, k('rs3_0') + .1, 'v1000a', BLUE, -70, -26); vl(1000000, DOTS[5], k('dotB1000') + .1, k('rs3_0') + .1, 'v1000b', RED, -86, -20);
  vl(100000, DOTS[4], k('rs4_0') + 1.2, 0, 'v1000a2', BLUE, -70, -26); vl(1000000, DOTS[5], k('rs4_0') + 1.2, 0, 'v1000b2', RED, -86, -20);
  // chip
  const chip = (s_, x, y, col, a, id) => { if (a > .02) hand(g, s_, x, y, { px: 34, col, a, id, grp: 'chip' }); };
  chip('b ít bước hơn', 500, 612, RED, win(t, k('chipLess0'), k('rs1_0') + .1, .25), 'chipLess');
  chip('bằng nhau', 520, 612, INK, win(t, k('chipEq'), k('rs2_0') + .2, .25), 'chipEq');
  chip('b gấp 10 lần a', 500, 626, RED, win(t, k('chipTen'), 21.2, .25), 'chipTen');
  chip('b ít bước hơn', 500, 612, RED, win(t, k('hl0'), k('sil2_a') - .1, .25), 'chipLess2');
}
const clamp_ = clamp;

// ───────── trang (nội dung nằm sau pedestal) ─────────
function drawPages(g, t, cam) {
  const y0 = PG[4];
  // trang 4: 5 thanh
  L.bars.forEach((b, i) => {
    const t0 = b.t0, u = seg(t, t0, t0 + .45); if (u <= 0) return;
    const yy = b.y0, h = 34, x1 = b.bx + b.bl * eo(u);
    txt(g, b.row, b.lx, yy + 11, { fam: 'mono', px: 30, align: 'o', id: 'bl' + i, grp: 'bars', a: Math.min(1, u * 3) });
    E.inkShape(g, [[b.bx, yy - h / 2], [x1, yy - h / 2], [x1, yy + h / 2], [b.bx, yy + h / 2]], { fill: '#D9D1C0', hatch: .45, progress: 1, seed: i + 1, width: 1.8 });
    txt(g, b.valS, b.vx, yy + 11, { fam: 'mono', px: 30, align: 'o', a: seg(t, t0 + .3, t0 + .6), id: 'bv' + i, grp: 'bars', col: INK });
  });
  { const A = L.logAxis, a = fadeIn(t, A.t, .4), bx = L.bars[0].bx, U = L.barU;
    if (a > 0) {
      g.save(); g.globalAlpha = a; E.pencilStroke(g, [[bx - 6, A.y], [bx + 7 * U + 12, A.y]], { color: INK, width: 2.2, progress: seg(t, A.t, A.t + .5), seed: 9, passes: 1, taper: false });
      ON.log.ticks.forEach(tk => { const x = bx + tk.len * U; g.strokeStyle = INK; g.lineWidth = 1.6; g.beginPath(); g.moveTo(x, A.y); g.lineTo(x, A.y + 10); g.stroke(); txt(g, tk.v, x, A.y + 44, { fam: 'mono', px: 30, col: SOFT, a, id: 'lt' + tk.v, grp: 'bars' }); });
      g.restore(); }
  }
  // trang 5: khối pseudo-code
  { const p = L.p5, a = fadeIn(t, 54.6, .5); if (a > 0) {
      g.save(); g.globalAlpha = a; g.shadowColor = 'rgba(70,50,30,.2)'; g.shadowBlur = 14; g.shadowOffsetY = 5; g.fillStyle = '#FBF8F0'; g.beginPath(); g.roundRect(p.x0, p.y0, p.x1 - p.x0, p.y1 - p.y0, 8); g.fill(); g.shadowColor = 'transparent'; g.strokeStyle = 'rgba(60,45,30,.28)'; g.lineWidth = 1.2; g.stroke(); g.restore(); } }
}

// ───────── phụ đề (figure caption, căn giữa x=540) ─────────
function drawSubs(g, t, opt) {
  if (opt.nosub) return;
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  let vis = 0, cue = null;
  for (const c of TL.cues) { if (!c.burn) continue; const v = (c.t0 === 0 ? 1 : fadeIn(t, c.t0, .2)) * (1 - seg(t, c.t1 - .2, c.t1)); if (v > vis) { vis = v; cue = c; } }
  // dải giấy dưới phụ đề (che nội dung trượt qua), hiện cùng cụm; viền mảnh phía trên
  if (cue) {
    const lines = cue.text.split('\n').map(s => s.replace(/\u00a0/g, ' ')), n = lines.length;
    const ys = n === 1 ? [1402] : [1380, 1424];
    g.globalAlpha = .93 * vis; const gr = g.createLinearGradient(0, 1318, 0, 1340); gr.addColorStop(0, 'rgba(246,243,236,0)'); gr.addColorStop(1, 'rgba(246,243,236,1)');
    g.fillStyle = gr; g.fillRect(0, 1318, 1080, 22); g.fillStyle = P.paper; g.fillRect(0, 1340, 1080, 580);
    g.globalAlpha = .5 * vis; g.strokeStyle = INK; g.lineWidth = 1; g.beginPath(); g.moveTo(300, 1346.5); g.lineTo(780, 1346.5); g.stroke(); g.globalAlpha = 1;
    lines.forEach((s, i) => txt(g, s, CX, ys[i], { fam: 'serif', px: 40, w: 400, col: INK, a: vis, id: 'sub' + i, grp: 'sub', screen: true }));
  }
  g.restore();
}

// dải giấy phủ mép trên khi tờ giấy cuộn xuống (nội dung trang trước trôi lên khỏi vùng an toàn y < 250)
function drawTopVeil(g, cam) {
  if (cam.zoom !== 1) return; const w = clamp((cam.y - 960) / 160); if (w <= 0) return;
  const gr = g.createLinearGradient(0, 0, 0, 330); gr.addColorStop(0, 'rgba(246,243,236,1)'); gr.addColorStop(.72, 'rgba(246,243,236,1)'); gr.addColorStop(1, 'rgba(246,243,236,0)');
  g.save(); g.globalAlpha = w; g.fillStyle = gr; g.fillRect(0, 0, 1080, 330); g.restore();
}
const _wb = document.createElement('canvas'); _wb.width = 1080; _wb.height = 1920;
function drawWhipBlur(g, t) {                           // mờ chuyển động dọc khi vụt ngược (S9a)
  const u = seg(t, k('whip0'), k('whip1')); if (u <= 0 || u >= 1) return;
  const sp = Math.abs(Math.sin(u * Math.PI)) ** 1.2, R = 90 * sp; if (R < 2) return;
  const q = _wb.getContext('2d'); q.setTransform(1, 0, 0, 1, 0, 0); q.clearRect(0, 0, 1080, 1920); q.drawImage(g.canvas, 0, 0);
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = .22;
  for (let i = -4; i <= 4; i++) if (i) g.drawImage(_wb, 0, i / 4 * R);
  g.restore();
}
// ───────── bút chì (performer) ─────────
let PEN = null;
function penPrep() {
  ACT.sort((a, b) => a[0] - b[0]);
  PEN = { acts: ACT, leads: [] };
  let cur = 0, last = -9; const ch = [[0, 0]];
  for (const a of ACT) { const c = a[4]; if (c === RED && cur !== 1) { cur = 1; ch.push([a[0], 1]); } else if (c === BLUE && cur !== 0) { cur = 0; ch.push([a[0], 0]); } }
  PEN.leads = ch;
}
const penWorld = (t) => {
  if (!PEN) penPrep();
  const A = PEN.acts; let cur = null, prev = null, next = null;
  for (let i = 0; i < A.length; i++) { const a = A[i]; if (t >= a[0] && t <= a[1] + .08) cur = a; if (a[1] + .08 < t) prev = a; if (a[0] > t && !next) next = a; }
  if (cur) { const p = cur[2](Math.min(t, cur[1])); return { p, lift: cur[3](t), z: 'cur' }; }
  const camNow = camAt(t);
  const off = tt => { const c = camAt(tt); return [c.x + 540 / c.zoom + 150, c.y + 960 / c.zoom + 170]; };
  const t0 = prev ? prev[1] + .08 : 0, t1 = next ? next[0] : TL.dur, gap = t1 - t0;
  const pa = prev ? prev[2](prev[1]) : off(t), na = next ? next[2](next[0]) : off(t);
  if (!prev && !next) return null;
  // vị trí thế giới thay đổi theo camera (pedestal): giữ ở không gian MÀN HÌNH giữa hai hoạt động
  if (gap > 1.5 || !prev || !next) {
    const mid = (t0 + t1) / 2;
    if (!prev || (next && t > mid)) { const u = eio(clamp((t - Math.max(t0, t1 - .8)) / Math.min(.8, t1 - t0))); const o = off(t); return { p: [lerp(o[0], na[0], u), lerp(o[1], na[1], u)], lift: lerp(.8, .05, u), z: 'in' }; }
    const u = eio(clamp((t - t0) / .8)); const o = off(t); return { p: [lerp(pa[0], o[0], u), lerp(pa[1], o[1], u)], lift: lerp(.05, .8, u), z: 'out' };
  }
  const u = eio(seg(t, t0, t1)); return { p: [lerp(pa[0], na[0], u), lerp(pa[1], na[1], u)], lift: Math.max(.05, Math.sin(u * Math.PI) * Math.min(.5, gap * .8)), z: 'mid' };
};
function drawPen(g, t, cam, opt) {
  if (opt.nopen || !PEN) return;
  if (t >= k('whip0') - .05 && t < k('whip1') + .1) return;
  const pw = penWorld(t); if (!pw) return;
  const s = w2s(cam, pw.p[0], pw.p[1]);
  let flip = 0; for (const [tc, v] of PEN.leads) if (t >= tc) flip = v; let f = flip; for (let i = 1; i < PEN.leads.length; i++) { const [tc, v] = PEN.leads[i]; if (t >= tc - .18 && t < tc + .22) f = lerp(PEN.leads[i - 1][1], v, eio(seg(t, tc - .18, tc + .22))); }
  const wr = pw.z === 'cur';
  E.drawPencil(g, { tip: s, s: .42, lift: clamp(pw.lift, 0, 1.2), flip: f, blur: 0, focus: 1, ang: wr ? 1.25 : 1.15 });
}

// ───────── render ─────────
export function renderFilm(g, t, opt = {}) {
  if (!DATA_READY) throw new Error('chưa setData');
  REC = []; RECON = true; RECDX = 0;
  const cam = camAt(t); CAMR = cam;
  if (!PEN) penPrep();
  E.drawPaper(g, cam, { dots: .9 });
  E.applyCam(g, cam);
  drawHead(g, t);
  drawPlot(g, t);
  drawCard(g, t);
  drawPages(g, t, cam);
  drawEls(g, t, cam);
  g.setTransform(1, 0, 0, 1, 0, 0);
  drawWhipBlur(g, t);
  drawTopVeil(g, cam);
  g.fillStyle = P.paper; g.fillRect(0, 1340, 1080, 580);   // dải dưới: nội dung các trang ở dưới không lộ ra (phụ đề, TTS nằm trong dải này)
  drawPen(g, t, cam, opt);
  drawSubs(g, t, opt);
  // nhãn TTS ở cảnh cuối (cố định theo màn hình ở đầu tờ)
  { const a = fadeIn(t, k('ttsLbl'), .4); if (a > 0) hand(g, 'Giọng đọc tạo bằng TTS (AI)', CX, L.ttsY, { px: 30, col: SOFT, a, id: 'tts', grp: 'tts', screen: true }); }
}
export const subs = () => TL.cues.map(c => ({ t0: c.t0, t1: c.t1, text: c.text.replace(/\u00a0/g, ' ') }));
export function textsAt(g, t) { renderFilm(g, t, {}); return REC.map(r => ({ ...r })); }

// ───────── sự kiện âm thanh ─────────
export function buildEvents() {
  const ev = [];
  for (const e of SND) ev.push({ ...e });
  for (const d of DOTS) ev.push({ t: d.t(), type: 'dot', series: d.v, n: d.n, steps: dotVal(d) });
  for (const tr of TR) for (let i = 0; i < tr.k; i++) ev.push({ t: +(tr.t0 + i * tr.dt).toFixed(3), type: 'ratchet', i, up: tr.b > tr.a });
  ev.push({ t: k('ped1_0'), type: 'ped', d: k('ped1_1') - k('ped1_0') }, { t: k('ped2_0'), type: 'ped', d: k('ped2_1') - k('ped2_0') }, { t: k('ped3_0'), type: 'ped', d: k('ped3_1') - k('ped3_0') },
    { t: k('ped4_0'), type: 'ped', d: k('ped4_1') - k('ped4_0') }, { t: k('ped5_0'), type: 'ped', d: k('ped5_1') - k('ped5_0') });
  ev.push({ t: k('jcut'), type: 'jcut', d: k('whip1') - k('jcut') + .3 }, { t: k('whip0'), type: 'whip', d: k('whip1') - k('whip0') });
  ev.push({ t: k('card0'), type: 'sweep', d: k('card1') - k('card0') });
  ev.push({ t: k('sil1_b'), type: 'afterSil1' }, { t: k('sil2_b'), type: 'afterSil2' });
  L.bars.forEach((b, i) => ev.push({ t: b.t0, type: 'bar', i }));
  ev.push({ t: k('dur') - 1.14 + 0, type: 'end' });
  return ev.sort((a, b) => a.t - b.t);
}
