// film.js — EXP-04 "Deploy thứ Sáu và mất cả cuối tuần" · Data Storytelling (dataviz), 1080×1920, 24 fps.
// render(t) thuần theo t. Mọi mốc từ timeline.json (tools/prepare.py); mọi số trên hình từ onscreen.json (research/code/onscreen_deploy.py, có assert với output.txt).
// Một tờ giấy, sáu "trang" xếp dọc (pedestal giữa các trang). Cờ "Tình huống giả định · mô phỏng" cố định theo màn hình, có ở mọi khung.
// Tâm mọi cụm chính x=540 (đo bằng actualBoundingBox: tâm nét mực).
import * as E from './engine.js';
import { P } from './engine.js';
import { clamp, lerp, seg, eio, eo } from '/core/lib.js';

let TL, K, ON, REC = [], CAMR = { x: 540, y: 960, zoom: 1 }, RECON = true;
const CX = 540;
const k = n => { if (!(n in K)) throw new Error('thiếu mốc K.' + n); return K[n]; };
const MC = document.createElement('canvas').getContext('2d');
const FAM = { hand: '"Patrick Hand"', serif: 'Newsreader', mono: '"IBM Plex Mono"' };
const LS = { mono: '0.3px', hand: '0px', serif: '0px' };            // mono: letterSpacing ≠ 0 → tắt ligature
const fontStr = (fam, px, it, w) => `${it ? 'italic ' : ''}${w || 400} ${px}px ${FAM[fam]}`;
const INK = P.ink, SOFT = P.inkSoft, BLUE = P.blue, RED = P.red;
const PG = [0, 1000, 2000, 3000, 4000, 5000];                       // camY − 960 của từng trang
const X0 = 180, XW = 720;                                           // vùng dữ liệu: x 180–900 (đối xứng quanh 540)
const ELS = [], ACT = [], SND = [];
let DATA_READY = false;

// ───────── đo chữ ─────────
const _mc = new Map();
function meas(fam, px, s, it, w) {
  const key = fam + px + (it ? 'i' : '') + (w || '') + '|' + s; if (_mc.has(key)) return _mc.get(key);
  MC.font = fontStr(fam, px, it, w); MC.letterSpacing = LS[fam];
  const m = MC.measureText(s), r = { adv: m.width, l: -m.actualBoundingBoxLeft, r: m.actualBoundingBoxRight, a: m.actualBoundingBoxAscent, d: m.actualBoundingBoxDescent };
  _mc.set(key, r); return r;
}
function measHand(px, s) {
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
  const z = CAMR.zoom, sx = v => screen ? v : 540 + (v - CAMR.x) * z, sy = v => screen ? v : 960 + (v - CAMR.y) * z;
  const r = { id, text, x0: sx(x0), y0: sy(y0), x1: sx(x1), y1: sy(y1), grp: grp || '', a };
  if (r.x1 < -50 || r.x0 > 1130 || r.y1 < -50 || r.y0 > 1970) return;
  if (!screen && (r.y0 >= 1338 || (CAMR.y > 961 && r.y1 < 330))) return;     // bị dải giấy che (dải dưới / dải trên)
  if (!screen && r.y1 > 1340) r.y1 = 1340;
  REC.push(r);
}
function txt(g, s, x, y, o = {}) {
  const fam = o.fam || 'mono', px = o.px || 34, m = meas(fam, px, s, o.it, o.w), left = leftOf(m, x, o.align || 'c'), a = o.a === undefined ? 1 : o.a;
  const n = o.p === undefined ? s.length : Math.floor(s.length * clamp(o.p) + (o.p >= 1 ? 1 : 0));
  if (a > .003 && n > 0) {
    g.save(); g.font = fontStr(fam, px, o.it, o.w); g.letterSpacing = LS[fam]; g.textBaseline = 'alphabetic'; g.textAlign = 'left';
    g.fillStyle = o.col || INK; g.globalAlpha = a; g.fillText(s.slice(0, n), left, y); g.restore();
  }
  rec(o.id, s, left + m.l, y - m.a, left + m.r, y + m.d, a * (n > 0 ? 1 : 0), o.grp, o.screen);
  return { left, x0: left + m.l, x1: left + m.r, y, m };
}
function hand(g, s, x, y, o = {}) {
  const px = o.px || 34, m = measHand(px, s), left = leftOf(m, x, o.align || 'c'), p = o.p === undefined ? 1 : o.p, a = o.a === undefined ? 1 : o.a;
  let tip = [left, y];
  if (p > 0 && a > .003) tip = E.handText(g, s, left, y, { size: px, color: o.col || INK, progress: p, weight: 400, font: 'Patrick Hand', zoom: CAMR.zoom, alpha: a }).tip;
  rec(o.id, s, left + m.l, y - m.a, left + m.r, y + m.d, a * (p > 0 ? 1 : 0), o.grp, o.screen);
  return { tip, left, x0: left + m.l, x1: left + m.r, y, m };
}
const ringBox = (x0, y0, x1, y1, seed = 1, turns = 1.12, a0 = -2.5) => {
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, rx = (x1 - x0) / 2 * 1.08, ry = (y1 - y0) / 2 * 1.4, out = [];
  for (let i = 0; i <= 56; i++) { const t = i / 56, a = a0 + t * turns * Math.PI * 2, rr = 1 + .05 * Math.sin(t * 5 + seed) + t * .04; out.push([cx + Math.cos(a) * rx * rr, cy + Math.sin(a) * ry * rr]); }
  return out;
};
const polyAt = (pts, u) => pts[Math.min(pts.length - 1, Math.floor(clamp(u) * (pts.length - 1)))];
const handTip = (left, y, px, adv, pr) => { const f = pr * adv, wig = Math.sin(f * .55) * .5 + Math.sin(f * 1.31 + 1) * .3; return [left + f, y - px * (.28 + .22 * wig)]; };
const win = (t, a, b, f = .25) => b <= a ? 0 : Math.min(seg(t, a, a + f), 1 - seg(t, b - f, b));
const fadeIn = (t, a, f = .25) => seg(t, a, a + f);

export function setData(tl, on) { TL = tl; K = tl.K; ON = on; build(); }
export const dur = () => TL.dur;

// ───────── phần tử đăng ký (chữ viết tay có bút, nét chì) ─────────
const H = (o) => {
  o = { px: 36, col: INK, align: 'c', ...o }; const m = measHand(o.px, o.s), left = leftOf(m, o.x, o.align);
  o.left = left; o.m = m; o.p = o.p || (t => seg(t, o.t0, o.t1)); ELS.push({ type: 'hand', ...o });
  ACT.push([o.t0, o.t1, t => handTip(left, o.y, o.px, m.adv, o.p(t)), () => .05, o.col]);
  SND.push({ t: o.t0, type: 'write', d: Math.max(.2, o.t1 - o.t0), n: o.s.length });
  return o;
};
const T = (o) => {
  o = { fam: 'serif', px: 56, col: INK, align: 'c', ...o }; const m = meas(o.fam, o.px, o.s, o.it, o.w), left = leftOf(m, o.x, o.align);
  o.left = left; o.m = m; o.p = o.p || (t => seg(t, o.t0, o.t1)); ELS.push({ type: 'type', ...o });
  ACT.push([o.t0, o.t1, t => { const n = Math.floor(o.s.length * o.p(t)); return [left + meas(o.fam, o.px, o.s.slice(0, n), o.it, o.w).adv, o.y - o.px * .3]; }, () => .06, o.col]);
  SND.push({ t: o.t0, type: 'type', d: Math.max(.2, o.t1 - o.t0), n: o.s.length });
  return o;
};
const S = (o) => {
  o = { col: INK, width: 2.2, seed: 1, passes: 2, wobble: .6, ...o }; ELS.push({ type: 'stroke', ...o });
  ACT.push([o.t0, o.t1, t => polyAt(o.pts, seg(t, o.t0, o.t1)), () => .04, o.col]);
  SND.push({ t: o.t0, type: o.kind || 'stroke', d: Math.max(.15, o.t1 - o.t0) });
  return o;
};
const L = {};
const FLAG = 'Tình huống giả định · mô phỏng';
const ROWS = { y: 705 };                                             // hàng A: thanh y 705–755; hàng B: thanh y 880–930 (toạ độ trong trang)
const BAR = { A: [718, 768], B: [880, 930], axis: 985 };

function build() {
  const pg = i => PG[i];
  // ── TRANG 0 · nhịp 1–3: đường thời gian ──
  { const y = pg(0);
    L.t1 = 'Deploy thứ Sáu'; L.t2 = 'và mất cả cuối tuần';
    L.axY = y + 800; L.fri = [340, 400];
    H({ s: 'Thứ Sáu 17:00 · Phát hành 100%', x: CX, y: y + 560, px: 38, col: RED, t0: .5, t1: k('b1_bar') + 1.5, id: 'rel', grp: 'ctr' });
    S({ pts: [[CX - 60, y + 584], [CX - 30, y + 600], [370, y + 626]], col: RED, width: 2.2, t0: k('b1_bar') + 1.5, t1: k('b1_bar') + 1.9, seed: 5, passes: 1 });
    S({ pts: [[432, y + 872], [436, y + 880], [660, y + 884], [890, y + 880], [894, y + 872]], col: INK, width: 2.4, t0: k('wk') - .1, t1: k('wk') + .6, seed: 7, passes: 1 });
    H({ s: 'Cuối tuần: sửa lỗi', x: CX, y: y + 940, px: 44, col: RED, t0: k('wk') + .3, t1: k('beat1_end') - .1, id: 'wkn', grp: 'ctr' });
    // nhịp 2: nhãn lớn ở giữa (mờ đi khi bốn thẻ bắt đầu)
    const fade2 = t => 1 - seg(t, k('beat2_end') - .1, k('beat3') + .25);
    ['Giả định ·', 'không tên công ty ·', 'không sự cố thật'].forEach((s, i) => {
      const a = k('beat2') + i * .8, b = a + .85; H({ s, x: CX, y: y + 1060 + i * 74, px: 50, t0: a, t1: Math.min(b, k('beat2_end') - .05), a: fade2, id: 'g' + i, grp: 'ctr' });
    });
    // nhịp 3: bốn thẻ
    const rows = [['100% người dùng', k('r1'), 'r1', INK], ['Rollback: chưa thử', k('r2'), 'r2', RED], ['Thay đổi dữ liệu: đã chạy', k('r3'), 'r3', INK], ['Ít người trực (giả định)', k('r4'), 'r4', INK]];
    rows.forEach(([s, t0, id, col], i) => {
      const yy = y + 1030 + i * 74; H({ s, x: CX, y: yy, px: 46, col, t0, t1: t0 + 1.0, id, grp: 'ctr' });
    });
    L.dashed = { x0: 296, x1: 784, y0: y + 1030 + 74 - 46, y1: y + 1030 + 74 + 18, t0: k('r2') - .05 };
  }
  // ── TRANG 1 · nhịp 4: thủ phạm = thứ Sáu? ──
  { const y = pg(1), s = 'Thủ phạm = thứ Sáu?', yy = y + 560, m = meas('serif', 64, s, false, 500), left = leftOf(m, CX, 'c');
    const cum = i => meas('serif', 64, s.slice(0, i), false, 500).adv, a = s.indexOf('thứ'), b = s.indexOf('?');
    L.q = { s, y: yy };
    T({ s, x: CX, y: yy, px: 64, w: 500, t0: k('q0'), t1: k('q0') + 1.2, id: 'q', grp: 'ctr' });
    S({ pts: [[left + cum(a) - 6, yy - 8], [left + cum(b) + 4, yy - 24]], col: RED, width: 3.4, t0: k('strike'), t1: k('strike') + .45, seed: 9, passes: 1 });
    H({ s: 'Không dùng số liệu theo ngày', x: CX, y: y + 740, px: 40, t0: k('n1'), t1: k('n2') - .05, id: 'n1', grp: 'ctr' });
    H({ s: '(chưa có nguồn đáng tin)', x: CX, y: y + 804, px: 40, col: SOFT, t0: k('n2'), t1: k('beat4_end') - .15, id: 'n2', grp: 'ctr' });
  }
  // ── TRANG 2 · nhịp 5: ba điều đáng sợ + trích dẫn Azure ──
  { const y = pg(2);
    H({ s: '3 điều đáng sợ', x: CX, y: y + 430, px: 56, t0: k('h3') - .1, t1: k('h3') + .8, id: 'h3', grp: 'ctr' });
    H({ s: 'Phát hành một lần cho tất cả', x: CX, y: y + 530, px: 42, t0: k('i1'), t1: k('i1') + 1.4, id: 'i1', grp: 'ctr' });
    H({ s: 'Rollback chưa thử', x: CX, y: y + 600, px: 42, t0: k('i2'), t1: k('i2') + .9, id: 'i2', grp: 'ctr' });
    H({ s: 'Thay đổi dữ liệu khó rollback', x: CX, y: y + 670, px: 42, t0: k('i3'), t1: k('i3') + 1.3, id: 'i3', grp: 'ctr' });
    L.card = { x0: X0, x1: X0 + XW, y0: y + 740, y1: y + 1090, t0: k('qt') - .1 };
    const q = ['Rolling back changes, especially', 'database, schema, or other stateful', 'component changes, can be complex.'];
    const tt = [[k('qt1'), k('qt1') + .9], [k('qt1') + .9, k('qt1') + 2.4], [k('qt1') + 2.4, k('beat5_end') - .2]];
    q.forEach((s, i) => T({ s, x: CX, y: y + 830 + i * 56, px: 36, fam: 'serif', it: true, w: 400, t0: tt[i][0], t1: tt[i][1], id: 'qu' + i, grp: 'ctr' }));
    H({ s: 'Azure Well-Architected [S4]', x: CX, y: y + 1030, px: 32, col: SOFT, t0: k('beat5_end') - .55, t1: k('beat5_end') - .1, id: 'src4', grp: 'ctr' });
  }
  // ── TRANG 3 · nhịp 6–8: thanh so sánh ──
  { const y = pg(3);
    H({ s: 'MÔ PHỎNG · 20.000 người dùng', x: CX, y: y + 395, px: 36, col: RED, t0: k('hd') - .1, t1: k('hd') + 1.2, a: t => 1, id: 'hd1', grp: 'ctr' });
    H({ s: 'bản lỗi 30% request', x: CX, y: y + 454, px: 36, col: INK, t0: k('hd') + 1.2, t1: k('hd') + 2.1, a: t => 1 - seg(t, k('resc') - .1, k('resc') + .2), id: 'hd2', grp: 'ctr' });
    H({ s: 'Lỗi hiếm 0,3% (mô phỏng): vẫn lọt qua ngưỡng 1%', x: CX, y: y + 454, px: 34, col: INK, t0: k('resc') + .1, t1: k('lazy') - .1, id: 'hd2b', grp: 'ctr' });
    // nhãn hàng (viết tay, trái x=180); đổi nhãn: mờ cũ, viết mới
    const lab = (s, yy, t0, t1, a, id, col = INK) => H({ s, x: X0, y: y + yy, px: 36, align: 'l', col, t0, t1, a, id, grp: 'lab' });
    lab('Phát hành 100% ngay, không rollback', 640, k('lA'), k('lA') + .85, t => 1 - seg(t, k('toA2') - .05, k('toA2') + .2), 'lA1');
    lab('Rollback đã thử (10 phút),', 640, k('toA2') + .1, k('toA2') + .75, null, 'lA2a');
    lab('người phát hiện', 690, k('toA2') + .75, k('toA2') + 1.2, null, 'lA2b');
    lab('Dần 5% → 25% → 100% + kiểm tra', 825, k('lB'), k('lB') + .9, t => 1 - seg(t, k('toB') - .05, k('toB') + .2), 'lB1');
    lab('Dần + kiểm tra tự động', 825, k('toB') + .1, k('toB') + .9, null, 'lB2');
    // chip phát hiện
    H({ s: 'Phát hiện sau 30 phút → 180 phút', x: CX, y: y + 535, px: 36, col: BLUE, t0: k('chip') - .1, t1: k('chip') + 1.3, a: t => 1 - seg(t, k('resc') - .1, k('resc') + .2), id: 'chip', grp: 'ctr' });
    H({ s: 'Phát hiện sau 180 phút', x: CX, y: y + 535, px: 36, col: BLUE, t0: k('resc') + .2, t1: k('resc') + 1.0, id: 'chip2', grp: 'ctr' });
    // chú thích
    H({ s: 'chỉ trong mô phỏng', x: CX, y: y + 1140, px: 38, col: RED, t0: k('sim') - .1, t1: k('sim') + .6, a: t => 1 - seg(t, k('resc') - .1, k('resc') + .2), id: 'sim', grp: 'ctr' });
    H({ s: '5/25/100 là lựa chọn của mô phỏng,', x: CX, y: y + 1170, px: 36, col: INK, t0: k('lazy'), t1: k('lazy') + 1.0, id: 'z1', grp: 'ctr' });
    H({ s: 'không phải chuẩn', x: CX, y: y + 1228, px: 36, col: INK, t0: k('lazy') + 1.0, t1: k('lazy') + 1.6, id: 'z2', grp: 'ctr' });
    H({ s: 'ngưỡng 1%', x: 420, y: y + 1090, px: 32, col: SOFT, t0: k('thr'), t1: k('thr') + .5, id: 'thr', grp: 'thr' });
    // vòng khoanh hai giá trị (nhịp 6: "số cụ thể ở trên hình")
    const ra = measS('98,3%'), rb = measS('1,3%');
    L.vA = ra; L.vB = rb;
    S({ pts: ringBox(900 - ra.w - 8, y + 640 - 30, 900 + 8, y + 640 + 8, 3, 1.12), col: RED, width: 2.4, t0: k('ring'), t1: k('ring') + .5, seed: 11, a: t => 1 - seg(t, k('toA2') - .1, k('toA2') + .1) });
    S({ pts: ringBox(900 - rb.w - 8, y + 825 - 30, 900 + 8, y + 825 + 8, 4, 1.12), col: BLUE, width: 2.4, t0: k('ring') + .6, t1: k('ring') + 1.1, seed: 12, a: t => 1 - seg(t, k('same') - .1, k('same') + .1) });
  }
  // ── TRANG 4 · nhịp 9–12: bốn việc ──
  { const y = pg(4);
    H({ s: '1 · Thử rollback trước (theo mình)', x: CX, y: y + 440, px: 42, t0: k('p1'), t1: k('p1') + 1.7, id: 'p1', grp: 'ctr' });
    H({ s: 'Rollback code ≠ rollback dữ liệu', x: CX, y: y + 500, px: 36, col: SOFT, t0: k('p1s'), t1: k('beat9_end') - .1, id: 'p1s', grp: 'ctr' });
    H({ s: '2 · Kiểm tra sau deploy + theo dõi', x: CX, y: y + 620, px: 42, t0: k('p2'), t1: k('p2') + 1.9, id: 'p2', grp: 'ctr' });
    H({ s: '3 · Triển khai dần + feature flag', x: CX, y: y + 740, px: 42, t0: k('p3'), t1: k('p3') + 2.2, id: 'p3', grp: 'ctr' });
    H({ s: 'Cờ tắt tính năng ≠ hoàn lại dữ liệu', x: CX, y: y + 796, px: 34, col: SOFT, t0: k('p3s'), t1: k('p3t') - .05, id: 'p3a', grp: 'ctr' });
    H({ s: '(theo cách mình hiểu)', x: CX, y: y + 850, px: 34, col: SOFT, t0: k('p3t'), t1: k('beat11_end') - .1, id: 'p3b', grp: 'ctr' });
    H({ s: '4 · Expand → Migrate → Contract', x: CX, y: y + 960, px: 42, t0: k('p4'), t1: k('p4') + 2.7, id: 'p4', grp: 'ctr' });
    H({ s: 'Áp cho schema DB = suy luận;', x: CX, y: y + 1016, px: 34, col: SOFT, t0: k('p4s'), t1: k('p4s') + 1.5, id: 'p4a', grp: 'ctr' });
    H({ s: 'nguồn nói về interface [S5]', x: CX, y: y + 1068, px: 34, col: SOFT, t0: k('p4s') + 1.5, t1: k('beat12_end') - .1, id: 'p4b', grp: 'ctr' });
  }
  // ── TRANG 5 · nhịp 13 + outro ──
  { const y = pg(5);
    T({ s: 'Quy ước ≠ luật', x: CX, y: y + 500, px: 66, w: 500, t0: k('q13') + .1, t1: k('q13') + 1.9, id: 'qu13', grp: 'ctr' });
    H({ s: 'Tình huống và số liệu:', x: CX, y: y + 640, px: 34, col: SOFT, t0: k('src13') + .1, t1: k('src13') + 1.0, id: 'as1', grp: 'ctr' });
    H({ s: 'giả định/mô phỏng', x: CX, y: y + 696, px: 34, col: SOFT, t0: k('src13') + 1.0, t1: k('src13') + 1.8, id: 'as2', grp: 'ctr' });
    H({ s: 'Quy tắc theo năng lực đội,', x: CX, y: y + 810, px: 46, t0: k('act13'), t1: k('act13') + 1.3, id: 'ac1', grp: 'ctr' });
    H({ s: 'không theo ngày', x: CX, y: y + 870, px: 46, t0: k('act13') + 1.3, t1: k('beat13_end') - .05, id: 'ac2', grp: 'ctr' });
    H({ s: 'Nguồn cho các ý về rollback và triển khai dần:', x: CX, y: y + 960, px: 30, col: SOFT, t0: k('beat13_end') - .3, t1: k('beat13_end') + .2, id: 'so1', grp: 'ctr' });
    H({ s: 'AWS Well-Architected (S3), Azure Well-Architected (S4)', x: CX, y: y + 1010, px: 30, col: SOFT, t0: k('beat13_end') + .2, t1: k('beat13_end') + .6, id: 'so2', grp: 'ctr' });
    const ow = TL.outroWords, ends = ow.map((t, i) => (i + 1 < ow.length ? Math.min(ow[i + 1], t + .45) : t + .5));
    const line = (s, yy, w0, id) => {
      const m = measHand(46, s), left = leftOf(m, CX, 'c'), words = s.split(' '); let ci = 0; const bnd = words.map(w => { const c0 = ci; ci += w.length + 1; return [c0, Math.min(s.length, c0 + w.length)]; });
      const pr = t => { for (let i = 0; i < words.length; i++) { const ts = ow[w0 + i], te = ends[w0 + i]; if (t < ts) return m.cum[bnd[i][0]] / m.adv; if (t < te) return lerp(m.cum[bnd[i][0]], m.cum[bnd[i][1]], seg(t, ts, te)) / m.adv; } return 1; };
      const e = { type: 'hand', s, x: CX, y: yy, px: 46, col: INK, align: 'c', left, m, t0: ow[w0], t1: ends[w0 + words.length - 1], p: pr, id, grp: 'ro' }; ELS.push(e);
      ACT.push([e.t0, e.t1, t => handTip(left, yy, 46, m.adv, pr(t)), () => .05]); SND.push({ t: e.t0, type: 'write', d: e.t1 - e.t0, n: s.length });
    };
    line('Follow kênh và ấn thích để', y + 1150, 0, 'ro0'); line('không bỏ lỡ video mới!', y + 1210, 6, 'ro1');
  }
  DATA_READY = true;
}
function measS(s) { const m = meas('mono', 34, s); return { w: m.r - m.l, m }; }

// ───────── máy: pedestal giữa các trang ─────────
const PED = [['ped1', 0, 1], ['ped2', 1, 2], ['ped3', 2, 3], ['ped4', 3, 4], ['ped5', 4, 5]];
const PT = { ped1: [17.55, 18.2], ped2: [23.0, 23.65], ped3: [33.4, 34.0], ped4: [52.0, 52.65], ped5: [73.65, 74.25] };
function camY(t) { let y = 0; for (const [n, a, b] of PED) if (t >= PT[n][0]) y = PG[a] + (PG[b] - PG[a]) * eio(seg(t, PT[n][0], PT[n][1])); return y; }
const camAt = t => ({ x: CX, y: camY(t) + 960, zoom: 1 });
export function moving(t) { return PED.some(([n]) => t >= PT[n][0] - .02 && t <= PT[n][1] + .02); }
const w2s = (cam, x, y) => [540 + (x - cam.x) * cam.zoom, 960 + (y - cam.y) * cam.zoom];

// ───────── thang trục + giá trị thanh ─────────
const ratU = (t, t0, kk, dt, d) => { let u = 0; for (let i = 0; i < kk; i++) u += eo((t - (t0 + i * dt)) / d) / kk; return u; };
const TR = () => [{ t0: k('rat'), k: 3, dt: .15, d: .14, kind: 'up' }, { t0: k('resc'), k: 4, dt: .3, d: .18, kind: 'rescale' }];
function chartState(t) {
  const F = ON.frac, uS = ratU(t, k('resc'), 4, .3, .18), scale = Math.exp(lerp(Math.log(1), Math.log(.03), uS));
  const uR = ratU(t, k('rat'), 3, .15, .14);
  let fA = F.A30 * eo(seg(t, k('barA'), k('barA') + .9));
  if (t >= k('toA2')) fA = lerp(F.A30, F.A2_30, eo(seg(t, k('toA2'), k('toA2') + .5)));
  if (t >= k('rat')) fA = lerp(F.A2_30, F.A2_180, uR);
  if (t >= k('resc')) fA = lerp(F.A2_180, F.RA2, uS);
  let fB = F.B30 * eo(seg(t, k('barB'), k('barB') + .5));
  if (t >= k('resc')) fB = lerp(F.B180, F.RB, uS);
  const vA = t < k('toA2') ? ON.pct.A30 : t < k('rat') ? ON.pct.A2_30 : t < k('resc') ? `${ON.pct.A2_30} → ${ON.pct.A2_180}` : ON.pct.RA2;
  const vB = t < k('same') ? ON.pct.B30 : t < k('resc') ? `${ON.pct.B30} → ${ON.pct.B180}` : ON.pct.RB;
  return { scale, uS, fA, fB, vA, vB, lenA: clamp(fA / scale) * XW, lenB: clamp(fB / scale) * XW };
}
function drawChart(g, t) {
  const y = PG[3], cs = chartState(t);
  // trục
  const axP = seg(t, k('hd') + 2.0, k('hd') + 2.5), ay = y + BAR.axis;
  if (axP > 0) E.pencilStroke(g, [[X0 - 6, ay], [X0 + XW + 6, ay]], { color: INK, width: 2.4, progress: axP, seed: 3, passes: 1, wobble: .4, taper: false });
  const tk = (v, lab, al, a, id) => { if (a < .02 || axP < 1) return; const x = X0 + XW * v; g.save(); g.globalAlpha = a; g.strokeStyle = INK; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x, ay); g.lineTo(x, ay + 9); g.stroke(); g.restore();
    txt(g, lab, x, ay + 42, { fam: 'mono', px: 30, col: SOFT, align: al, a, id, grp: 'tick' }); };
  const a1 = 1 - clamp(cs.uS * 2), a2 = clamp(cs.uS * 2 - 1);
  tk(0, '0%', 'o', 1, 'tk0'); tk(.5, '50%', 'c', a1, 'tk50'); tk(1, '100%', 'r', a1, 'tk100');
  tk(1 / 3, '1%', 'c', a2, 'tk1'); tk(2 / 3, '2%', 'c', a2, 'tk2'); tk(1, '3%', 'r', a2, 'tk3');
  // thanh
  const bar = (yy, len, fill, a, seed) => { if (len < 1.2) len = 1.2; E.inkShape(g, [[X0, yy[0]], [X0 + len, yy[0]], [X0 + len, yy[1]], [X0, yy[1]]], { fill, hatch: .45, progress: 1, seed, width: 1.8 }); };
  g.save(); if (t >= k('barA')) bar([y + BAR.A[0], y + BAR.A[1]], cs.lenA, '#E3B5AC', 1, 2); g.restore();
  g.save(); if (t >= k('barB')) bar([y + BAR.B[0], y + BAR.B[1]], cs.lenB, '#B7CCDF', 1, 4); g.restore();
  // giá trị (mono, canh phải tại x=900)
  const val = (s, yy, t0, id, col) => { const a = fadeIn(t, t0, .25); if (a > .02) txt(g, s, 900, yy, { fam: 'mono', px: 34, align: 'r', col, a, id, grp: 'val' }); };
  val(cs.vA, y + 640, k('valA'), 'vA', RED); val(cs.vB, y + 825, k('valB'), 'vB', BLUE);
  // vạch ngưỡng 1% (đứt, chỉ qua vùng thanh)
  if (t >= k('thr') && cs.uS > .5) {
    const x = X0 + XW * .01 / cs.scale, a = fadeIn(t, k('thr'), .4) * clamp((cs.uS - .5) * 2);
    g.save(); g.globalAlpha = .75 * a; g.setLineDash([6, 7]); g.strokeStyle = INK; g.lineWidth = 1.5;
    for (const [a0, b0] of [[BAR.A[0] - 22, BAR.A[1] + 22], [BAR.B[0] - 22, BAR.B[1] + 22], [BAR.axis - 8, BAR.axis + 8]]) { g.beginPath(); g.moveTo(x, y + a0); g.lineTo(x, y + b0); g.stroke(); }
    g.restore();
  }
}
// ───────── vẽ phần tử đăng ký ─────────
function drawEls(g, t) {
  for (const e of ELS) {
    if (t < e.t0 - .001) continue;
    if (e.type === 'hand') hand(g, e.s, e.x, e.y, { px: e.px, col: e.col, align: e.align, p: e.p(t), a: e.a ? e.a(t) : 1, id: e.id, grp: e.grp });
    else if (e.type === 'type') txt(g, e.s, e.x, e.y, { fam: e.fam, px: e.px, col: e.col, align: e.align, it: e.it, w: e.w, p: e.p(t), id: e.id, grp: e.grp });
    else if (e.type === 'stroke') { const a = e.a ? e.a(t) : 1; g.save(); g.globalAlpha = a; E.pencilStroke(g, e.pts, { color: e.col, width: e.width, progress: seg(t, e.t0, e.t1), seed: e.seed, passes: e.passes, wobble: e.wobble }); g.restore(); }
  }
}
// ───────── đầu trang 0 (tiêu đề, trục thời gian) và thẻ trích dẫn ─────────
function drawPage0(g, t) {
  const y = PG[0];
  txt(g, L.t1, CX, y + 400, { fam: 'serif', px: 58, w: 500, id: 'ttl1', grp: 'ttl' });
  txt(g, L.t2, CX, y + 478, { fam: 'serif', px: 58, w: 500, id: 'ttl2', grp: 'ttl' });
  const ay = L.axY;
  E.pencilStroke(g, [[X0 - 6, ay], [X0 + XW + 6, ay]], { color: INK, width: 2.4, progress: 1, seed: 3, passes: 1, wobble: .4, taper: false });
  for (const x of [420, 660]) { g.save(); g.strokeStyle = INK; g.lineWidth = 1.6; g.beginPath(); g.moveTo(x, ay - 8); g.lineTo(x, ay + 9); g.stroke(); g.restore(); }
  [['Thứ Sáu', 300], ['Thứ Bảy', 540], ['Chủ nhật', 780]].forEach(([s, x], i) => hand(g, s, x, ay + 52, { px: 36, col: SOFT, id: 'day' + i, grp: 'day' }));
  // cột "phát hành 100%" ở thứ Sáu 17:00 (nhịp 1)
  const u = eo(seg(t, k('b1_bar') - .6, k('b1_bar') + .9)), h = 190 * u;
  if (u > 0) E.inkShape(g, [[L.fri[0], ay - h], [L.fri[1], ay - h], [L.fri[1], ay], [L.fri[0], ay]], { fill: '#E3B5AC', hatch: .5, progress: 1, seed: 6, width: 1.9 });
  // vùng cuối tuần tô nhạt (nhịp 1: "mất luôn cuối tuần")
  const w = seg(t, k('wk') - .1, k('wk') + .8);
  if (w > 0) { g.save(); g.globalAlpha = .5 * w; g.fillStyle = '#EBD3CC'; g.fillRect(432, ay - 74, 462 * eo(w), 74); g.restore(); }
  // ô gạch đứt quanh "Rollback: chưa thử" (ô kế tiếp còn trống)
  const D = L.dashed, dp = seg(t, D.t0, D.t0 + .7); if (dp > 0) E.dashedCell(g, D.x0, D.y0, D.x1, D.y1, { progress: dp, color: RED, width: 1.8 });
}
function drawCard(g, t) {
  const c = L.card, a = fadeIn(t, c.t0, .4); if (a <= 0) return;
  g.save(); g.globalAlpha = a; g.shadowColor = 'rgba(70,50,30,.2)'; g.shadowBlur = 14; g.shadowOffsetY = 5; g.fillStyle = '#FBF8F0'; g.beginPath(); g.roundRect(c.x0, c.y0, c.x1 - c.x0, c.y1 - c.y0, 8); g.fill();
  g.shadowColor = 'transparent'; g.strokeStyle = 'rgba(60,45,30,.28)'; g.lineWidth = 1.2; g.stroke(); g.fillStyle = 'rgba(227,199,156,.55)'; g.fillRect(CX - 44, c.y0 - 10, 88, 22); g.restore();
}
// ───────── cố định theo màn hình: cờ, dải trên/dưới, phụ đề, nhãn TTS ─────────
function drawVeil(g) {
  const gr = g.createLinearGradient(0, 0, 0, 345); gr.addColorStop(0, 'rgba(246,243,236,1)'); gr.addColorStop(.8, 'rgba(246,243,236,1)'); gr.addColorStop(1, 'rgba(246,243,236,0)');
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = gr; g.fillRect(0, 0, 1080, 345); g.restore();
}
function drawFlag(g) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const m = measHand(36, FLAG), left = CX - (m.l + m.r) / 2, x0 = left + m.l - 22, x1 = left + m.r + 22;
  E.pencilStroke(g, [[x0, 262], [x1, 260], [x1 + 1, 320], [x0 - 1, 322], [x0 + 2, 262]], { color: '#4A433B', width: 2.2, progress: 1, seed: 21, passes: 1, wobble: .3, taper: false });
  hand(g, FLAG, CX, 304, { px: 36, col: '#4A433B', id: 'flag', grp: 'flag', screen: true });
  g.restore();
}
function drawSubs(g, t, opt) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  g.fillStyle = P.paper; g.fillRect(0, 1340, 1080, 580);
  if (!opt.nosub) {
    let vis = 0, cue = null;
    for (const c of TL.cues) { if (!c.burn) continue; const v = (c.t0 === 0 ? 1 : fadeIn(t, c.t0, .2)) * (1 - seg(t, c.t1 - .2, c.t1)); if (v > vis) { vis = v; cue = c; } }
    if (cue) {
      const lines = cue.text.split('\n').map(s => s.replace(/ /g, ' ')), ys = lines.length === 1 ? [1402] : [1380, 1424];
      g.globalAlpha = .5 * vis; g.strokeStyle = INK; g.lineWidth = 1; g.beginPath(); g.moveTo(300, 1346.5); g.lineTo(780, 1346.5); g.stroke(); g.globalAlpha = 1;
      lines.forEach((s, i) => txt(g, s, CX, ys[i], { fam: 'serif', px: 40, w: 400, col: INK, a: vis, id: 'sub' + i, grp: 'sub', screen: true }));
    }
  }
  g.restore();
}
// ───────── bút chì ─────────
let PEN = null;
function penPrep() {
  ACT.sort((a, b) => a[0] - b[0]); PEN = { acts: ACT, leads: [] };
  let cur = 0; const ch = [[0, 0]];
  for (const a of ACT) { const c = a[4]; if (c === RED && cur !== 1) { cur = 1; ch.push([a[0], 1]); } else if (c === BLUE && cur !== 0) { cur = 0; ch.push([a[0], 0]); } }
  PEN.leads = ch;
}
const penWorld = (t) => {
  const A = PEN.acts; let cur = null, prev = null, next = null;
  for (let i = 0; i < A.length; i++) { const a = A[i]; if (t >= a[0] && t <= a[1] + .08) cur = a; if (a[1] + .08 < t) prev = a; if (a[0] > t && !next) next = a; }
  if (cur) return { p: cur[2](Math.min(t, cur[1])), lift: cur[3](t), z: 'cur' };
  const off = tt => { const c = camAt(tt); return [c.x + 540 + 150, c.y + 960 + 170 - 340]; };
  const t0 = prev ? prev[1] + .08 : 0, t1 = next ? next[0] : TL.dur, gap = t1 - t0;
  const pa = prev ? prev[2](prev[1]) : off(t), na = next ? next[2](next[0]) : off(t);
  if (!prev && !next) return null;
  if (gap > 1.5 || !prev || !next) {
    const mid = (t0 + t1) / 2;
    if (!prev || (next && t > mid)) { const u = eio(clamp((t - Math.max(t0, t1 - .8)) / Math.min(.8, t1 - t0))); const o = off(t); return { p: [lerp(o[0], na[0], u), lerp(o[1], na[1], u)], lift: lerp(.8, .05, u), z: 'in' }; }
    const u = eio(clamp((t - t0) / .8)); const o = off(t); return { p: [lerp(pa[0], o[0], u), lerp(pa[1], o[1], u)], lift: lerp(.05, .8, u), z: 'out' };
  }
  const u = eio(seg(t, t0, t1)); return { p: [lerp(pa[0], na[0], u), lerp(pa[1], na[1], u)], lift: Math.max(.05, Math.sin(u * Math.PI) * Math.min(.5, gap * .8)), z: 'mid' };
};
function drawPen(g, t, cam, opt) {
  if (opt.nopen || !PEN) return;
  const pw = penWorld(t); if (!pw) return;
  const s = w2s(cam, pw.p[0], pw.p[1]);
  let flip = 0; for (const [tc, v] of PEN.leads) if (t >= tc) flip = v; let f = flip;
  for (let i = 1; i < PEN.leads.length; i++) { const [tc, v] = PEN.leads[i]; if (t >= tc - .18 && t < tc + .22) f = lerp(PEN.leads[i - 1][1], v, eio(seg(t, tc - .18, tc + .22))); }
  E.drawPencil(g, { tip: s, s: .42, lift: clamp(pw.lift, 0, 1.2), flip: f, blur: 0, focus: 1, ang: pw.z === 'cur' ? 1.25 : 1.15 });
}
// ───────── render ─────────
export function renderFilm(g, t, opt = {}) {
  if (!DATA_READY) throw new Error('chưa setData');
  REC = []; RECON = true;
  const cam = camAt(t); CAMR = cam;
  if (!PEN) penPrep();
  E.drawPaper(g, cam, { dots: .9 });
  E.applyCam(g, cam);
  drawPage0(g, t); drawCard(g, t); drawChart(g, t); drawEls(g, t);
  g.setTransform(1, 0, 0, 1, 0, 0);
  drawVeil(g);
  drawPen(g, t, cam, opt);
  drawSubs(g, t, opt);          // dải giấy y ≥ 1340 phủ nội dung các trang bên dưới (và thân bút)
  drawFlag(g);
  { const a = fadeIn(t, k('beat14') - .1, .4); if (a > 0) hand(g, 'Giọng đọc tạo bằng TTS (AI)', CX, 1376, { px: 32, col: SOFT, a, id: 'tts', grp: 'tts', screen: true }); }
}
export const subs = () => TL.cues.map(c => ({ t0: c.t0, t1: c.t1, text: c.text.replace(/ /g, ' ') }));
export function textsAt(g, t) { renderFilm(g, t, {}); return REC.map(r => ({ ...r })); }
// ───────── sự kiện âm thanh ─────────
export function buildEvents() {
  const ev = [];
  for (const e of SND) ev.push({ ...e });
  const F = ON.frac;
  ev.push({ t: k('barA'), type: 'bar', ser: 'A', val: F.A30 }, { t: k('barB'), type: 'bar', ser: 'B', val: F.B30 });
  ev.push({ t: k('toA2'), type: 'bar', ser: 'A', val: F.A2_30 });
  for (const tr of TR()) for (let i = 0; i < tr.k; i++) ev.push({ t: +(tr.t0 + i * tr.dt).toFixed(3), type: 'ratchet', i, up: tr.kind === 'up' });
  for (const [n] of PED) ev.push({ t: PT[n][0], type: 'ped', d: PT[n][1] - PT[n][0] });
  ev.push({ t: k('barA'), type: 'afterSil' }, { t: TL.dur - 1.5, type: 'end' });
  return ev.sort((a, b) => a.t - b.t);
}
