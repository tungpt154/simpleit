// film.js — ALG-16 "LRU Cache biết xóa phần tử nào?" (Lemo-Opuscar · assembly-line-diagram · 1080×1920 · 24 fps)
// Mỗi nhịp lời đọc = một "phòng" của nhà máy cắt lớp; máy nghiêng xuống (tilt down) từ phòng này sang phòng kế.
// Mốc thời gian lấy từ timeline.json (K, Whisper); số/code từ onscreen.json (make_onscreen.py chạy lại research/code + assert); nhãn chữ là literal của storyboard.md.
import { clamp, lerp, seg, ss, eo, eio, TAU } from './engine.js';
const W = 1080, H = 1920, CX = 540;
const cv = document.getElementById('c'), g = cv.getContext('2d');
let K = null, ON = null, TL = null, NOW = 0, DY = 0, BOX = [], MOVING_ = false;
const EVL = [];                                   // sự kiện âm thanh (mix.py đọc events.json)
const ev = (t, type, o = {}) => EVL.push({ t: +t.toFixed(3), type, d: o.d ?? 0.1, pan: o.pan ?? 0, p: o.p ?? 0, v: o.v ?? 1 });
const ei = t => { t = clamp(t); return t * t; };

// ───────── màu: mỗi hue một nghĩa (xem TREATMENT) ─────────
const PAPER = '#F2ECE0', INK = '#1D2030', INK2 = '#4A4F60', GROUND = '#24345A', GROUND_D = '#1C2A4A', WALL = '#FBF7EE', WALL_D = '#EFE7D7', SHADE = '#E3D9C7', WALL_S = '#E4D9C3';
const BLUSH = '#EE9F87', BLUSH_D = '#C8735C', RED = '#E04A2F', RED_T = '#B93A22', SUN = '#F3B23A', TEAL = '#2E8D87', TEAL_L = '#BFE3DD', CREAM = '#FFFBF3', SKIN = '#F2D3BE', BELT = '#4A4D5C';
const REG = { [RED]: [1.6, 0.8], [SUN]: [-1.2, 1.3], [TEAL]: [1.0, -1.2], [BLUSH]: [-0.8, -0.6] };   // lệch bản in của từng màu, mực/giấy/tường đứng yên
const PITCH = 1420;                               // khoảng cách giữa hai phòng khi máy nghiêng

// ───────── chữ: đo bằng nét mực (actualBoundingBox), ghi hộp cho check_center / check_layout ─────────
function inkM(s, font, ls = 0) { g.font = font; g.letterSpacing = ls + 'px'; const m = g.measureText(s); return { abl: m.actualBoundingBoxLeft, abr: m.actualBoundingBoxRight, asc: m.actualBoundingBoxAscent, desc: m.actualBoundingBoxDescent, w: m.actualBoundingBoxLeft + m.actualBoundingBoxRight }; }
const fontOf = (o, size) => o.fam === 'mono' ? `500 ${size}px JBM` : o.fam === 'disp' ? `${o.w || 800} ${size}px BSD` : `${o.w || 400} ${size}px BVP`;
// TX: o = {id, s, x, y, size, w, fam, col, t0, d, align:'c'|'l', grp, halo, a, ls, ctr}; x = tâm nét mực (align c) hoặc mép trái nét mực (align l)
function TX(o) {
  if (NOW < o.t0) return null;
  const font = fontOf(o, o.size), ls = o.ls || 0, m = inkM(o.s, font, ls);
  const left = o.align === 'l' ? o.x : o.x - m.w / 2, x = left + m.abl;
  const d = o.d ?? 0.3, k = clamp((NOW - o.t0) / d), al = clamp((NOW - o.t0) / 0.12) * (o.a ?? 1);
  const box = { id: o.id || o.s.slice(0, 12), text: o.s, x0: left, x1: left + m.w, y0: o.y - m.asc + DY, y1: o.y + m.desc + DY, a: al, done: k >= 1, grp: o.grp || 'txt', ctr: o.align === 'l' ? null : (o.ctr ?? o.x), u: !!o.u, size: o.size };
  BOX.push(box);
  g.save(); g.globalAlpha = al; g.font = font; g.letterSpacing = ls + 'px'; g.textAlign = 'left'; g.textBaseline = 'alphabetic';
  if (k < 1) { g.beginPath(); g.rect(left - 6, o.y - o.size * 1.3, (m.w + 12) * ss(k), o.size * 1.8); g.clip(); }
  if (o.halo) { g.lineJoin = 'round'; g.strokeStyle = o.haloCol || WALL; g.lineWidth = 7; g.strokeText(o.s, x, o.y); }
  g.fillStyle = o.col || INK; g.fillText(o.s, x, o.y); g.restore();
  return { box, left, w: m.w, x };
}
const TC = (id, s, y, size, t0, o = {}) => TX({ id, s, x: CX, y, size, t0, ...o });
// một dòng gồm nhiều đoạn (chữ + mũi tên vẽ bằng nét), canh giữa theo tổng nét mực
function RUNS(id, cx, y, items, t0, o = {}) {
  const gap = o.gap ?? 14; let tot = 0; const ms = items.map(it => it.arrow ? { w: it.w || 54 } : { w: inkM(it.s, fontOf(it, it.size), it.ls || 0).w });
  ms.forEach(m => tot += m.w); tot += gap * (items.length - 1); let x = cx - tot / 2; const x00 = x; let asc = 0, desc = 0;
  items.forEach((it, i) => {
    if (it.arrow) arrowH(x, y - (it.size || 32) * 0.32, ms[i].w, it.col || INK, clamp((NOW - t0) / 0.25), 3.2);
    else { TX({ id: id + '_' + i, s: it.s, x, y, size: it.size, w: it.w, fam: it.fam, col: it.col, t0: it.t0 ?? t0, d: it.d ?? 0.25, align: 'l', grp: o.grp, ls: it.ls }); const m = inkM(it.s, fontOf(it, it.size), it.ls || 0); asc = Math.max(asc, m.asc); desc = Math.max(desc, m.desc); }
    x += ms[i].w + gap;
  });
  if (NOW >= t0) BOX.push({ id: id + '_u', text: items.map(i => i.s || '→').join(' '), x0: x00, x1: x00 + tot, y0: y - asc + DY, y1: y + desc + DY, a: 1, done: NOW >= t0 + 0.3, grp: o.grp || 'txt', ctr: cx, u: true });
}
function arrowH(x, y, w, col, k, lw = 3) {
  if (k <= 0) return; g.save(); g.strokeStyle = col; g.lineWidth = lw; g.lineCap = 'round'; g.lineJoin = 'round'; const xe = x + w * eo(k);
  g.beginPath(); g.moveTo(x, y); g.lineTo(xe, y); g.stroke(); if (k > .6) { const h = 9 * eo(seg(k, .6, 1)); g.beginPath(); g.moveTo(xe - h, y - h); g.lineTo(xe, y); g.lineTo(xe - h, y + h); g.stroke(); } g.restore();
}
// ───────── hình cơ bản (canvas, vector): viền mực, tô phẳng (bản màu lệch), bóng Holmes lệch xuống phải ─────────
function rp(x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, w, h, r); }
function BOXD(x, y, w, h, o = {}) {
  const r = o.r ?? 5, fill = o.fill ?? CREAM, a = o.a ?? 1; g.save(); g.globalAlpha = a;
  if (o.sh) { rp(x + o.sh[0], y + o.sh[1], w, h, r); g.fillStyle = o.sh[2] || SHADE; g.fill(); }
  if (fill) { const q = REG[fill] || [0, 0]; rp(x + q[0], y + q[1], w, h, r); g.fillStyle = fill; g.fill(); }
  if (o.sw !== 0) { rp(x, y, w, h, r); g.lineWidth = o.sw ?? 2.6; g.strokeStyle = INK; g.lineJoin = 'round'; g.stroke(); }
  g.restore();
}
function LINE(pts, w, col = INK, a = 1) { g.save(); g.globalAlpha = a; g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.stroke(); g.restore(); }
function DISC(x, y, r, fill, o = {}) { g.save(); g.globalAlpha = o.a ?? 1; const q = REG[fill] || [0, 0]; g.beginPath(); g.arc(x + q[0], y + q[1], r, 0, TAU); g.fillStyle = fill; g.fill(); if (o.sw !== 0) { g.beginPath(); g.arc(x, y, r, 0, TAU); g.lineWidth = o.sw ?? 2.6; g.strokeStyle = INK; g.stroke(); } g.restore(); }
function TRI(pts, fill, a = 1) { g.save(); g.globalAlpha = a; const q = REG[fill] || [0, 0]; g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0] + q[0], p[1] + q[1]) : g.moveTo(p[0] + q[0], p[1] + q[1])); g.closePath(); g.fillStyle = fill; g.fill(); g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); g.lineWidth = 2.4; g.strokeStyle = INK; g.lineJoin = 'round'; g.stroke(); g.restore(); }
// ống màu (chú giải): viền mực, màu, vệt sáng; dùng cho con trỏ map → node (vàng)
function PIPE(pts, w, col, a = 1) {
  g.save(); g.globalAlpha = a; g.lineCap = 'butt'; g.lineJoin = 'round';
  g.strokeStyle = INK; g.lineWidth = w + 6; g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.stroke();
  const q = REG[col] || [0, 0]; g.translate(q[0], q[1]); g.strokeStyle = col; g.lineWidth = w; g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.stroke(); g.translate(-q[0], -q[1]);
  g.strokeStyle = 'rgba(255,255,255,.45)'; g.lineWidth = w * 0.18; g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0] - w * .22, p[1]) : g.moveTo(p[0] - w * .22, p[1])); g.stroke(); g.restore();
}
function PHEAD(x, y, dir, col, a = 1) { TRI(dir === 'd' ? [[x - 15, y - 14], [x + 15, y - 14], [x, y + 8]] : [[x - 15, y + 14], [x + 15, y + 14], [x, y - 8]], col, a); }
// vòng số trạm: vòng vàng, viền mực
function NUM(cx, cy, n, r, a = 1, pop = 1) { g.save(); g.globalAlpha = a; g.translate(cx, cy); g.scale(pop, pop); g.translate(-cx, -cy); DISC(cx, cy, r, SUN, { sw: 2.8 }); g.font = `900 ${r * 1.35}px BSD`; g.letterSpacing = '0px'; g.fillStyle = INK; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.fillText(String(n), cx, cy + r * 0.46); g.restore(); }
// bảng tên trạm: [vòng số] TÊN, canh giữa theo khung (x=540), gắn dưới mép trên phòng
function PLAQUE(id, n, s, y, t0) {
  if (NOW < t0) return; const size = 40, m = inkM(s, `800 ${size}px BSD`, 1.2), padX = 22, h = 56, bw = m.w + padX * 2, tot = 44 + 10 + bw, x0 = CX - tot / 2;
  const k = eo((NOW - t0) / 0.4); g.save(); g.globalAlpha = k; NUM(x0 + 22, y + h / 2, n, 22, 1, 0.9 + 0.1 * Math.min(1.15, 1 + 0.6 * Math.sin(Math.PI * clamp((NOW - t0) / 0.4)))); BOXD(x0 + 54, y, bw, h, { r: 3, sh: [6, 5, WALL_S] }); g.restore();
  TX({ id: 'pl' + id, s, x: x0 + 54 + padX, y: y + h / 2 + size * 0.34, size, w: 800, fam: 'disp', ls: 1.2, align: 'l', t0, d: 0.35, grp: 'plaque' });
  BOX.push({ id: 'pl' + id + '_u', text: s, x0, x1: x0 + tot, y0: y + DY, y1: y + h + DY, a: 1, done: NOW >= t0 + 0.4, grp: 'plaque', ctr: CX, u: true });
}
// thẻ chú giải: [chip màu] chữ; align 'l' (x = mép trái) | 'r' (x = mép phải) | 'c'
function TAG(id, s, x, y, col, t0, o = {}) {
  if (NOW < t0) return 0; const size = o.size || 30, m = inkM(s, `700 ${size}px BVP`), cw = 34, gap = 12, pr = 16, tot = cw + gap + m.w + pr, h = 52;
  const x0 = o.align === 'r' ? x - tot : o.align === 'c' ? x - tot / 2 : x, k = eo((NOW - t0) / 0.3);
  g.save(); g.globalAlpha = k; BOXD(x0, y, tot, h, { r: 4, sh: [6, 5, WALL_S] }); BOXD(x0, y, cw, h, { r: 4, fill: col, sw: 0 }); LINE([[x0 + cw, y], [x0 + cw, y + h]], 2.6); rp(x0, y, tot, h, 4); g.lineWidth = 2.6; g.strokeStyle = INK; g.stroke(); g.restore();
  TX({ id: 'tg' + id, s, x: x0 + cw + gap, y: y + h / 2 + size * 0.36, size, w: 700, align: 'l', t0: t0 + 0.05, d: 0.25, grp: 'tag' }); return tot;
}
// phiếu chữ (ghi chú): thẻ kem viền mực, canh giữa
function LAB(id, s, y, size, t0, o = {}) {
  if (NOW < t0) return; const font = fontOf({ w: o.w ?? 600, fam: o.fam }, size), m = inkM(s, font), w = m.w + 40, h = size * 1.55, k = eo((NOW - t0) / 0.3);
  g.save(); g.globalAlpha = k; BOXD(CX - w / 2, y - h / 2 - 2, w, h, { r: 5, sh: [5, 4, WALL_S], fill: o.fill ?? CREAM }); g.restore();
  TX({ id, s, x: CX, y: y + size * 0.34, size, w: o.w ?? 600, fam: o.fam, t0, d: 0.3, grp: o.grp || 'lab', col: o.col });
}
// thợ nhỏ không mặt (s = tỉ lệ, cao ~64·s): front/back = [góc, gập] của tay; 0 = buông xuống, 90 = sang phải, 180 = giơ lên
function WORKER(x, y, o = {}) {
  const s = o.s || 1, coat = o.coat || CREAM; g.save(); g.translate(x, y); g.scale((o.flip ? -1 : 1) * s, s); g.lineCap = 'round'; g.lineJoin = 'round';
  const arm = (side, a, b = 0) => { const r = Math.PI / 180, sx = side * 8, sy = -47, ex = sx + Math.sin(a * r) * 13, ey = sy + Math.cos(a * r) * 13, hx = ex + Math.sin((a + b) * r) * 12, hy = ey + Math.cos((a + b) * r) * 12;
    g.strokeStyle = INK; g.lineWidth = 8.5; g.beginPath(); g.moveTo(sx, sy); g.lineTo(ex, ey); g.lineTo(hx, hy); g.stroke(); g.strokeStyle = coat; g.lineWidth = 4.5; g.beginPath(); g.moveTo(sx, sy); g.lineTo(ex, ey); g.lineTo(hx, hy); g.stroke();
    g.beginPath(); g.arc(hx, hy, 3.4, 0, TAU); g.fillStyle = SKIN; g.fill(); g.lineWidth = 1.8; g.strokeStyle = INK; g.stroke(); };
  if (o.back) arm(-1, o.back[0], o.back[1] || 0);
  g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.moveTo(-4, -24); g.lineTo(-6, 0); g.moveTo(4, -24); g.lineTo(6, 0); g.stroke(); g.lineWidth = 4; g.beginPath(); g.moveTo(-9, 0); g.lineTo(-2, 0); g.moveTo(3, 0); g.lineTo(10, 0); g.stroke();
  g.beginPath(); g.moveTo(-8, -51); g.quadraticCurveTo(0, -54, 8, -51); g.lineTo(12, -21); g.quadraticCurveTo(0, -18, -12, -21); g.closePath(); g.fillStyle = coat; g.fill(); g.lineWidth = 2.2; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.arc(0, -60, 7.6, 0, TAU); g.fillStyle = SKIN; g.fill(); g.stroke();
  if (o.cap) { g.beginPath(); g.moveTo(-8.6, -61); g.quadraticCurveTo(-8.4, -71, 0, -71); g.quadraticCurveTo(8.4, -71, 8.6, -61); g.closePath(); g.fillStyle = o.cap; g.fill(); g.lineWidth = 2; g.stroke(); }
  if (o.front) arm(1, o.front[0], o.front[1] || 0);
  g.restore();
}
// băng chuyền: x0..x1, mặt trên ở y; con lăn quay về phía đầu "lâu chưa dùng" (trái)
function BELTD(x0, x1, y, t, legs = []) {
  legs.forEach(lx => { LINE([[lx - 26, y + 112], [lx, y + 30], [lx + 26, y + 112]], 5.5); LINE([[lx - 15, y + 76], [lx + 15, y + 76]], 3.5); });
  LINE([[x0, y + 14], [x1, y + 14]], 34, INK); LINE([[x0, y + 14], [x1, y + 14]], 28, BELT);
  const off = (t * 36) % 32; g.save(); g.lineWidth = 2; g.strokeStyle = INK;
  for (let x = x1 - 10 - off; x > x0 + 6; x -= 32) { g.beginPath(); g.arc(x, y + 14, 6.5, 0, TAU); g.fillStyle = WALL_D; g.fill(); g.stroke(); } g.restore();
}
// thùng chứa phần tử bị bỏ: mặt sau tối, rồi (vẽ sau thùng rơi) mặt trước kem + viền son
function BIN(x, y, w, h, front, a = 1) {
  g.save(); g.globalAlpha = a;
  if (!front) { rp(x + 4, y, w - 8, h, 4); g.fillStyle = GROUND_D; g.fill(); g.lineWidth = 2.6; g.strokeStyle = INK; g.stroke(); }
  else { const fy = y + 26; BOXD(x, fy, w, h - 26, { r: 4, fill: WALL_D }); BOXD(x - 6, y, w + 12, 26, { r: 4, fill: RED }); LINE([[x + 18, fy + 14], [x + 18, fy + h - 40]], 2, INK, .35); LINE([[x + w - 18, fy + 14], [x + w - 18, fy + h - 40]], 2, INK, .35); }
  g.restore();
}
// thùng hàng = một phần tử cache (key). Cờ bạc hà = mới dùng nhất; dải son = bị bỏ.
function CRATE(k, cx, cy, o = {}) {
  const sc = o.s || 1, w = 150 * sc, h = 120 * sc, a = o.a ?? 1, x = cx - w / 2, y = cy - h / 2;
  g.save(); g.globalAlpha = a; BOXD(x, y, w, h, { r: 6, sh: [6, 5, WALL_S] });
  LINE([[x + 8, y + h * 0.33], [x + w - 8, y + h * 0.33]], 1.8, INK, .35); LINE([[x + 8, y + h * 0.78], [x + w - 8, y + h * 0.78]], 1.8, INK, .35);
  if (o.red > 0) { g.globalAlpha = a * clamp(o.red); const q = REG[RED]; rp(x + q[0], y + q[1], w, 22 * sc, 6); g.fillStyle = RED; g.fill(); rp(x, y, w, h, 6); g.lineWidth = 2.6; g.strokeStyle = INK; g.stroke(); g.globalAlpha = a; }
  if (o.flag > 0) { const fx = x + w - 26 * sc, fa = a * clamp(o.flag); g.globalAlpha = fa; LINE([[fx, y], [fx, y - 44 * sc]], 3.2); TRI([[fx, y - 44 * sc], [fx + 34 * sc, y - 34 * sc], [fx, y - 24 * sc]], TEAL, fa); g.globalAlpha = a; }
  if (o.ring > 0) { g.globalAlpha = a * clamp(o.ring); rp(x - 8, y - 8, w + 16, h + 16, 10); g.lineWidth = 5; g.strokeStyle = o.ringCol || TEAL; g.stroke(); g.globalAlpha = a; }
  g.restore();
  if (!o.blank) TX({ id: 'cr' + k, s: String(k), x: cx, y: cy + h * 0.2, size: Math.round(h * 0.62), w: 900, fam: 'disp', t0: -1, d: 0.01, a, grp: 'crate' });
}

// ───────── băng chuyền với trạng thái (mỗi trạng thái = thứ tự cũ → mới) ─────────
// states[j] = mảng khoá (chuỗi; "^D" = đang treo chờ trên đầu băng); times[j] = lúc trạng thái j bắt đầu; durs[j] = thời gian chuyển
function slotOf(list, k) { const L = list.filter(q => !q.startsWith('^')); return L.indexOf(k); }
function BELTSTATE(t, states, times, durs, G) {   // G = {SX, y (tâm thùng), hy (chỗ treo), binX, binY, exitX, s}
  let j = 0; for (let q = 0; q < times.length; q++) if (t >= times[q]) j = q;
  const cur = states[j], prev = j > 0 ? states[j - 1] : [], u = clamp((t - times[j]) / (durs[j] || 0.5)), out = [];
  const lbl = q => q.replace('^', ''), isH = q => q.startsWith('^');
  const evicted = prev.filter(q => !cur.some(c => lbl(c) === lbl(q)));
  const pos = (list, q) => isH(q) ? { x: G.SX[G.SX.length - 1], y: G.hy, h: true } : { x: G.SX[slotOf(list, lbl(q)) < 0 ? 0 : slotOf(list, q)], y: G.y, i: slotOf(list, q) };
  const lastOf = list => { const L = list.filter(q => !isH(q)); return L.length ? lbl(L[L.length - 1]) : null; };
  const lc = lastOf(cur), lp = lastOf(prev);
  const movers = cur.some(q => { const pq = prev.find(z => lbl(z) === lbl(q)); if (!pq) return false; const a_ = pos(prev, pq), b_ = pos(cur, q); return a_.x !== b_.x || a_.y !== b_.y; }) || evicted.length > 0;
  cur.forEach(q => {
    const k = lbl(q), p1 = pos(cur, q), pq = prev.find(z => lbl(z) === k); let x = p1.x, y = p1.y, al = 1;
    if (pq) {
      const p0 = pos(prev, pq), moves = p0.x !== p1.x || p0.y !== p1.y;
      if (moves) {
        let uu = u; if (evicted.length) uu = seg(u, 0.18, 0.78); if (p0.h) uu = seg(u, 0.45, 1);
        const e = p0.h ? ei(uu) : eio(uu); x = lerp(p0.x, p1.x, e); y = lerp(p0.y, p1.y, e);
        if (!p0.h && !p1.h && p1.i > p0.i) y -= (G.arc || 150) * Math.sin(Math.PI * e);
      }
    } else { const dl = evicted.length ? (G.dlE ?? 0.55) : movers ? 0.35 : 0, e = ei(clamp((u - dl) * 1.25 / (1 - dl))); y = lerp(p1.y - (isH(q) ? 36 : (G.drop ?? 150)), p1.y, e); al = clamp((u - dl) * 5); }
    const flag = k === lc ? (k === lp ? 1 : seg(u, 0.7, 1)) : (k === lp ? 1 - seg(u, 0, 0.3) : 0);
    out.push({ k, x, y, a: al, flag: isH(q) ? 0 : flag, red: 0, s: G.s });
  });
  if (u < 1) evicted.forEach(q => {
    const k = lbl(q), p0 = pos(prev, q); let x, y;
    if (u < 0.34) { const e = eio(u / 0.34); x = lerp(p0.x, G.exitX, e); y = p0.y; }
    else { const e = ei(seg(u, 0.34, 0.72)); x = lerp(G.exitX, G.binX, e); y = lerp(p0.y, G.binY, e); }
    out.push({ k, x, y, a: 1 - seg(u, 0.6, 0.74), flag: 0, red: clamp(u / 0.3), s: G.s, ev: true });
  });
  return out;
}
const BELTG = { SX: [320, 540, 760], exitX: 240, binX: 262 };

// ───────── phòng (cảnh) ─────────
const RX = 140, RY = 190, RW = 800, RH = 1310;
function ROOM() {
  rp(RX + 14, RY + 10, RW, RH, 6); g.fillStyle = GROUND_D; g.fill();
  BOXD(RX, RY, RW, RH, { r: 6, fill: BLUSH, sw: 3 }); BOXD(RX + 16, RY + 16, RW - 32, RH - 32, { r: 4, fill: WALL, sw: 2.2 });
  BOXD(RX + 16, RY + RH - 16 - 26, RW - 32, 26, { r: 3, fill: WALL_D, sw: 2.2 });
}
// ───────── S1 · hook: băng 3 ô đã đầy, D chờ, dấu "?" (khung 0 đã đủ chữ) ─────────
function S1(t) {
  ROOM();
  // biển tiêu đề treo xích từ đỉnh phòng
  [[250, 262], [830, 262]].forEach(([x, y]) => { LINE([[x, RY + 16], [x, y]], 4); for (let yy = RY + 26; yy < y - 6; yy += 16) { g.save(); g.lineWidth = 2; g.strokeStyle = INK; g.beginPath(); g.ellipse(x, yy + 6, 4, 7, 0, 0, TAU); g.stroke(); g.restore(); } });
  BOXD(190, 262, 700, 222, { r: 6, sh: [14, 10, WALL_S], fill: CREAM, sw: 3 });
  [[210, 282], [870, 282], [210, 464], [870, 464]].forEach(([x, y]) => DISC(x, y, 5, WALL_D, { sw: 2 }));
  TC('title1', 'LRU Cache biết xóa', 350, 88, -1, { w: 800, fam: 'disp', d: 0.01, grp: 'title' }); TC('title2', 'phần tử nào?', 448, 88, -1, { w: 800, fam: 'disp', d: 0.01, grp: 'title' });
  // biển "?" treo dưới biển tiêu đề
  [[500], [580]].forEach(([x]) => LINE([[x, 484], [x, 498]], 3.5));
  BOXD(465, 498, 150, 120, { r: 6, sh: [8, 6, WALL_S], fill: CREAM, sw: 3 });
  TC('q', '?', 596, 120, -1, { w: 900, fam: 'disp', d: 0.01, grp: 'title', halo: false });
  // thợ + D chờ trên bậc
  const bob = Math.sin(t * 4.2) * 3;
  WORKER(325, 745, { s: 1.9, cap: BLUSH, front: [105 + 18 * Math.sin(t * 2.4), 30], back: [-8, 6] });
  BOXD(670, 726, 190, 20, { r: 3, fill: BLUSH, sw: 2.6, sh: [8, 6, WALL_S] }); for (let x = 690; x < 850; x += 44) DISC(x, 736, 2.6, INK, { sw: 0 });
  CRATE('D', 770, 666 + bob - 4, { s: 1 });
  TAG('d', 'D đang chờ', 640, 640, SUN, -1, { align: 'r' });
  // băng 3 ô A B C (đầy); C mới dùng nhất
  const BY = 930, SX = BELTG.SX; BELTD(190, 890, BY, t, [430, 650]);
  ['A', 'B', 'C'].forEach((k, i) => CRATE(k, SX[i], BY - 60, { flag: k === 'C' ? 1 : 0 }));
  BIN(175, 985, 130, 100, false); BIN(175, 985, 130, 100, true);
  PLAQ_BIG('CACHE: 3 CHỖ, ĐÃ ĐẦY', 1056);
  LAB('s1lab', 'Key A, B, C, D là ví dụ giả định', 1178, 34, -1);
}
function PLAQ_BIG(s, y) {   // bảng treo dưới băng, canh giữa
  const size = 44, m = inkM(s, `800 ${size}px BSD`, 1.2), w = m.w + 48, h = 80; BOXD(CX - w / 2, y, w, h, { r: 4, sh: [6, 5, WALL_S] });
  TX({ id: 'cap1', s, x: CX, y: y + h / 2 + size * 0.34, size, w: 800, fam: 'disp', ls: 1.2, t0: -1, d: 0.01, grp: 'plaque' });
}
// ───────── S2 · luật LRU ─────────
function S2(t) {
  ROOM(); const t0 = K.beat2;
  PLAQUE(2, 2, 'LUẬT LRU', 252, t0 - 0.1);
  TC('lru1', 'LRU = least recently used', 368, 54, t0 + 0.05, { w: 800, fam: 'disp', d: 0.9, grp: 'big' });
  TC('rule1', 'bỏ phần tử lâu nhất', 476, 88, K.b2_bo, { w: 900, fam: 'disp', d: 0.6, grp: 'big' }); TC('rule2', 'chưa được dùng', 590, 88, K.b2_lau + 0.1, { w: 900, fam: 'disp', d: 0.6, grp: 'big' });
  TC('sub1', 'hợp khi lần dùng gần đây', 658, 34, K.b2_no, { w: 400, d: 0.7, grp: 'sub2' }); TC('sub2', 'đoán tốt lần dùng sắp tới', 712, 34, K.b2_no + 0.3, { w: 400, d: 0.7, grp: 'sub2' });
  const BY = 980, SX = BELTG.SX; BELTD(190, 890, BY, t, [430, 650]);
  TAG('old', 'lâu chưa dùng', 180, 740, RED, K.b2_lau - 0.1, { align: 'l' }); TAG('new', 'mới dùng', 900, 740, TEAL, K.b2_lau - 0.1, { align: 'r' });
  // mũi tên ngắn từ thẻ xuống đầu băng
  const ka = clamp((NOW - (K.b2_lau - 0.1)) / 0.4), kb = ka;
  if (ka > 0) { LINE([[262, 800], [262, 800 + 50 * eo(ka)]], 3.5); } if (kb > 0) { LINE([[872, 800], [872, 800 + 50 * eo(kb)]], 3.5); }
  ['A', 'B', 'C'].forEach((k, i) => CRATE(k, SX[i], BY - 60, { flag: k === 'C' ? 1 : 0 }));
  BIN(185, 1090, 150, 110, false); BIN(185, 1090, 150, 110, true);
  TC('src2', 'Python docs, functools.lru_cache', 1250, 30, K.b2_no + 0.5, { col: INK2, grp: 'src' });
}
// ───────── S3 · chạy thử từng bước ─────────
let S3S = null;
function S3(t) {
  ROOM(); const t0 = K.beat3;
  PLAQUE(3, 3, 'CHẠY THỬ', 252, t0 - 0.1);
  TAG('old3', 'lâu chưa dùng', 180, 346, RED, t0 + 0.1, { align: 'l' }); TAG('new3', 'mới dùng', 900, 346, TEAL, t0 + 0.1, { align: 'r' });
  const G = S3S.G, BY = 680; BELTD(190, 890, BY, t, [430, 650]);
  const L = BELTSTATE(t, S3S.states, S3S.times, S3S.durs, G);
  const ring = k => { const rs = S3S.rings.filter(r => r.k === k).map(r => pulseK(t, r.t, 0.9)).reduce((a, b) => Math.max(a, b), 0); return rs; };
  L.filter(c => !c.ev).forEach(c => CRATE(c.k, c.x, c.y, { a: c.a, flag: c.flag, ring: ring(c.k) }));
  BIN(175, 760, 170, 120, false); L.filter(c => c.ev).forEach(c => CRATE(c.k, c.x, c.y, { a: c.a, red: c.red })); BIN(175, 760, 170, 120, true);
  // thẻ các bước (cũ → mới)
  const lines = ON.step_lines, cy0 = 900, lh = 54, cw = 600, cx0 = CX - cw / 2, ts = [K.b3_A, K.b3_B, K.b3_C, K.b3_doc, K.b3_them];
  if (NOW >= ts[0] - 0.1) BOXD(cx0, cy0, cw, 5 * lh + 36, { r: 8, sh: [8, 6, WALL_S], a: clamp((NOW - ts[0] + 0.1) / 0.3) });
  const cur = ts.reduce((a, tt, i) => NOW >= tt ? i : a, -1);
  lines.forEach((ln, i) => {
    const y = cy0 + 18 + i * lh + 38; let s = ln, extra = null; if (i === 4) { const ix = ln.indexOf('  · bỏ'); s = ln.slice(0, ix); extra = ln.slice(ix + 2); }
    TX({ id: 'st' + i, s, x: cx0 + 36, y, size: 32, fam: 'mono', ls: 0.4, t0: ts[i], d: 0.35, align: 'l', grp: 'steps' });
    if (extra) { g.font = '500 32px JBM'; g.letterSpacing = '0.4px'; const mw = g.measureText(s + '  ').width; TX({ id: 'st4b', s: extra, x: cx0 + 36 + mw, y, size: 32, fam: 'mono', ls: 0.4, t0: K.b3_bo, d: 0.3, align: 'l', col: RED_T, grp: 'steps' }); }
    if (i === cur && NOW >= ts[i]) { g.save(); g.fillStyle = INK; g.beginPath(); g.moveTo(cx0 + 12, y - 22); g.lineTo(cx0 + 12, y - 4); g.lineTo(cx0 + 24, y - 13); g.closePath(); g.fill(); g.restore(); }
  });
  LAB('s3lab', 'ví dụ giả định, dung lượng 3', 1230, 30, K.b3_them + 0.2);
}
const pulseK = (t, t0, d) => (t >= t0 && t < t0 + d) ? Math.sin(Math.PI * (t - t0) / d) : 0;
// ───────── S4 · map + danh sách đôi; tháo node = sửa hai con trỏ ─────────
function S4(t) {
  ROOM(); const t0 = K.beat4, R = 800, NX = [232, 386, 540, 694, 848], names = ['head', 'C', 'A', 'D', 'tail'];
  PLAQUE(4, 4, 'VÌ SAO NHANH', 252, t0 - 0.1);
  g.save(); g.translate(0, 80); DY += 80;
  const lift = eio(seg(t, K.sil2_b + 0.02, K.sil2_b + 0.6)), lk = lift > 0;
  const rel = seg(t, K.b4_sua - 0.05, K.b4_sua + 0.6);          // con trỏ mới nối lại
  // map (cột trên)
  const mt = K.b4_hash;
  TC('maplab', 'map: tìm theo key, trung bình O(1)', 372, 32, mt - 0.15, { w: 600, d: 0.8, grp: 'lab4' });
  if (NOW >= mt) { const k = eo((NOW - mt) / 0.4); g.save(); g.globalAlpha = k; BOXD(318, 404, 444, 96, { r: 8, sh: [8, 6, WALL_S] }); g.restore(); }
  [[386, 'C'], [540, 'A'], [694, 'D']].forEach(([x, k], i) => { const tt = mt + 0.15 + i * 0.12; if (NOW >= tt) { BOXD(x - 46, 414, 92, 76, { r: 5, fill: WALL_D, a: clamp((NOW - tt) / 0.2) }); TX({ id: 'mc' + k, s: k, x, y: 468, size: 54, w: 900, fam: 'disp', t0: tt, d: 0.2, grp: 'cell' }); } });
  // node: head C A D tail
  const nodeT = t0 + 0.15;
  names.forEach((nm, i) => {
    const tt = nodeT + i * 0.1; if (NOW < tt) return; const k = eo((NOW - tt) / 0.3), isA = nm === 'A', y = R - 52 - (isA ? 134 * lift : 0), x = NX[i];
    g.save(); g.globalAlpha = k;
    if (nm === 'head' || nm === 'tail') { BOXD(x - 52, y, 104, 104, { r: 6, fill: WALL_D, sh: [6, 5, WALL_S] }); g.save(); g.setLineDash([8, 6]); rp(x - 52, y, 104, 104, 6); g.lineWidth = 2.4; g.strokeStyle = INK; g.stroke(); g.restore(); }
    else { CRATE_N(nm, x, y + 52, { flag: nm === 'D' ? 1 : 0, k }); }
    g.restore();
    if (nm === 'head' || nm === 'tail') TX({ id: 'nd' + nm, s: nm, x, y: y + 64, size: 30, fam: 'mono', ls: 0.4, t0: tt, d: 0.2, grp: 'node' });
  });
  // mũi tên hai chiều giữa các node (⇄)
  const dbl = (i, a) => { const xa = NX[i] + 56, xb = NX[i + 1] - 56; arrowH(xa, R - 14, xb - xa, INK, a, 3); arrowL(xb, R + 14, xa, INK, a, 3); };
  const ak = i => clamp((NOW - (K.b4_ds + 0.1 + i * 0.12)) / 0.25);
  dbl(0, ak(0) * (1)); if (lift < 1) { const f = 1 - seg(lift, 0, 0.35); if (f > 0) { g.save(); g.globalAlpha = f; dbl(1, ak(1)); dbl(2, ak(2)); g.restore(); } } dbl(3, ak(3));
  if (rel > 0) { const xa = NX[1] + 56, xb = NX[3] - 56; arrowH(xa, R - 14, xb - xa, INK, rel, 3.4); arrowL(xb, R + 14, xa, INK, rel, 3.4);
    [['pn', 'prev.next', R - 72, R - 40, K.b4_sua + 0.3], ['np', 'next.prev', R + 26, R + 58, K.b4_sua + 0.45]].forEach(([id, s_, by, ty, tt]) => { if (NOW >= tt) { g.save(); g.globalAlpha = clamp((NOW - tt) / 0.25); BOXD(CX - 80, by, 160, 44, { r: 4, sh: [4, 3, WALL_S] }); g.restore(); } TX({ id, s: s_, x: CX, y: ty, size: 30, w: 600, t0: tt, d: 0.3, grp: 'chip' }); }); }
  // con trỏ vàng map → node
  [[386, 'C'], [540, 'A'], [694, 'D']].forEach(([x, k], i) => { const tt = nodeT + 0.9 + i * 0.12; if (NOW < tt) return; const kk = eo((NOW - tt) / 0.35), ytop = 500, yend = (k === 'A' ? R - 52 - 134 * lift : R - 52) - 8, yy = lerp(ytop, yend, kk); PIPE([[x, ytop - 4], [x, yy]], 10, SUN); if (kk > .85) PHEAD(x, yy + 2, 'd', SUN); });
  // nhãn danh sách đôi
  RUNS('dl', CX, 968, [{ s: 'danh sách đôi: giữ thứ tự cũ', size: 32, w: 600 }, { arrow: true, w: 46, size: 32 }, { s: 'mới', size: 32, w: 600 }], K.b4_ds, { grp: 'lab4' });
  DY -= 80; g.restore();
}
function arrowL(xa, y, xb, col, k, lw = 3) { if (k <= 0) return; g.save(); g.strokeStyle = col; g.lineWidth = lw; g.lineCap = 'round'; g.lineJoin = 'round'; const xe = xa + (xb - xa) * eo(k); g.beginPath(); g.moveTo(xa, y); g.lineTo(xe, y); g.stroke(); if (k > .6) { const h = 9 * eo(seg(k, .6, 1)); g.beginPath(); g.moveTo(xe + h, y - h); g.lineTo(xe, y); g.lineTo(xe + h, y + h); g.stroke(); } g.restore(); }
function CRATE_N(k, cx, cy, o = {}) {   // thùng nhỏ 104×104 dùng làm node
  const w = 104, h = 104, x = cx - w / 2, y = cy - h / 2;
  BOXD(x, y, w, h, { r: 6, sh: [6, 5, WALL_S] }); LINE([[x + 8, y + h * 0.3], [x + w - 8, y + h * 0.3]], 1.8, INK, .35); LINE([[x + 8, y + h * 0.82], [x + w - 8, y + h * 0.82]], 1.8, INK, .35);
  if (o.flag) { const fx = x + w - 20; LINE([[fx, y], [fx, y - 34]], 3); TRI([[fx, y - 34], [fx + 26, y - 26], [fx, y - 18]], TEAL, 1); }
  TX({ id: 'nd' + k, s: k, x: cx, y: cy + 20, size: 62, w: 900, fam: 'disp', t0: -1, d: 0.01, a: o.k ?? 1, grp: 'node' });
}
// ───────── S5 · khung code (trích từ lớp LRU tự cài) ─────────
function S5(t) {
  ROOM(); const t0 = K.beat5, code = ON.code;
  PLAQUE(5, 5, 'CODE', 252, t0 - 0.1);
  LAB('s5tag', 'trích từ lớp LRU tự cài', 346, 32, t0 + 0.05, { w: 700 });
  const cx0 = 180, cy0 = 392, cw = 720, lh = 46, ch = code.length * lh + 36; BOXD(cx0, cy0, cw, ch, { r: 10, sh: [10, 8, WALL_S], fill: CREAM, sw: 3 });
  const adv = (() => { g.font = '500 32px JBM'; g.letterSpacing = '0.4px'; return g.measureText('0000000000').width / 10; })();
  // vùng tô bạc hà (mới dùng): _unlink(n); self._push(n) ở dòng get
  const hl = ON.code_hi_line, hs = code[hl].indexOf(ON.code_hi_text), hk = eo((NOW - K.b5_dua) / 0.35);
  if (hk > 0) { g.save(); g.globalAlpha = hk; const hx = cx0 + 24 + hs * adv, hy = cy0 + 18 + hl * lh; rp(hx - 4, hy + 3, ON.code_hi_text.length * adv + 8, lh - 6, 4); g.fillStyle = TEAL_L; g.fill(); g.restore(); }
  const ind = ln => ln.length - ln.trimStart().length;
  code.forEach((ln, i) => { if (!ln) return; const tt = t0 + 0.05 + i * 0.26; TX({ id: 'cd' + i, s: ln.trimStart(), x: cx0 + 24 + ind(ln) * adv, y: cy0 + 18 + i * lh + 34, size: 32, fam: 'mono', ls: 0.4, t0: tt, d: 0.3, align: 'l', grp: 'code' }); });
  // dấu "dòng tiếp" (↩ vẽ bằng nét) ở cuối dòng bị ngắt
  ON.code_wrap.forEach(i => { if (NOW < t0 + 0.05 + i * 0.26 + 0.3) return; const m = inkM(code[i].trimStart(), '500 32px JBM', 0.4), x = cx0 + 24 + ind(code[i]) * adv + m.w + 20, y = cy0 + 18 + i * lh + 24; g.save(); g.strokeStyle = INK2; g.lineWidth = 3; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); g.moveTo(x, y - 10); g.lineTo(x + 14, y - 10); g.lineTo(x + 14, y + 6); g.lineTo(x, y + 6); g.stroke(); g.beginPath(); g.moveTo(x + 7, y); g.lineTo(x, y + 6); g.lineTo(x + 7, y + 12); g.stroke(); g.restore(); });
  TC('an1', 'get cũng làm mới thứ tự', 960, 34, K.b5_get, { w: 600, d: 0.7, grp: 'an' });
  TC('an2', 'put key đã có: làm mới, không bỏ ai', 1012, 34, K.b5_them, { w: 600, d: 0.9, grp: 'an' });
  // băng nhỏ: node đi về phía mới; khi đầy bỏ node cũ nhất
  const G = { SX: [400, 540, 680], y: 1160, hy: 1090, binX: 262, binY: 1230, exitX: 300, s: 0.62, arc: 90 }, BY = 1160 + 37;
  BELTD(250, 830, BY, t, []);
  const L = BELTSTATE(t, S5S.states, S5S.times, S5S.durs, G); L.forEach(c => CRATE(c.k, c.x, c.y, { a: c.a, flag: c.flag, red: c.red, s: c.s }));
  TAG('new5', 'mới dùng', 900, 1236, TEAL, K.b5_dua, { align: 'r' });
}
let S5S = null;
// ───────── S6 · functools.lru_cache(maxsize=2) ─────────
let S6S = null;
function S6(t) {
  ROOM(); const t0 = K.beat6, calls = ON.calls;
  PLAQUE(6, 6, 'TRONG PYTHON', 252, t0 - 0.1);
  TC('lc1', 'lru_cache(maxsize=2)', 366, 42, t0 + 0.1, { fam: 'mono', w: 500, d: 0.7, ls: 0.4, grp: 'big6' });
  const ct = [K.b6_c1, K.b6_c2, K.b6_c3, K.b6_c4, K.b6_c5, K.b6_c6];
  RUNS('lc2', CX, 418, [{ s: 'gọi', size: 36, w: 600 }, { s: ON.calls_line, size: 36, w: 600, fam: 'mono', ls: 0.4 }], K.b6_goi - 0.1, { gap: 16, grp: 'big6' });
  const xs = [232, 355.2, 478.4, 601.6, 724.8, 848];
  const sl0 = K.b6_goi - 0.1; if (NOW >= sl0) { g.save(); g.globalAlpha = 0.7 * clamp((NOW - sl0) / 0.3); g.setLineDash([9, 7]); g.lineWidth = 2.4; g.strokeStyle = INK; xs.forEach(x => { rp(x - 52, 470, 104, 150, 8); g.stroke(); }); g.restore(); }
  calls.forEach((c, i) => {
    const tt = ct[i]; if (NOW < tt - 0.05) return; const k = eo((NOW - tt + 0.05) / 0.3); g.save(); g.globalAlpha = k; BOXD(xs[i] - 52, 470, 104, 150, { r: 8, sh: [6, 5, WALL_S], fill: CREAM }); g.restore();
    TX({ id: 'cn' + i, s: String(c.n), x: xs[i], y: 566, size: 76, w: 900, fam: 'disp', t0: tt - 0.05, d: 0.2, grp: 'call' });
    const bt = tt + 0.25; if (NOW >= bt) { const bk = eo((NOW - bt) / 0.25), pop = 0.8 + 0.2 * Math.min(1.1, bk * 1.1); g.save(); g.globalAlpha = bk; g.translate(xs[i], 600); g.scale(pop, pop); g.translate(-xs[i], -600);
      BOXD(xs[i] - 42, 584, 84, 36, { r: 18, fill: c.hit ? TEAL : WALL, sw: 2.4 }); g.restore();
      TX({ id: 'hm' + i, s: c.hit ? 'hit' : 'miss', x: xs[i], y: 611, size: 30, w: 700, t0: bt, d: 0.2, col: c.hit ? CREAM : INK, grp: 'badge' }); }
  });
  // băng 2 ô: thứ tự theo từng lời gọi
  const BY = 793, G = S6S.G;
  BELTD(190, 890, BY, t, []);
  const L = BELTSTATE(t, S6S.states, S6S.times, S6S.durs, G);
  BIN(185, 838, 130, 80, false); L.forEach(c => CRATE(c.k, c.x, c.y, { a: c.a, flag: c.flag, red: c.red, s: c.s, blank: false })); BIN(185, 838, 130, 80, true);
  // CacheInfo (ngắt dòng, không đổi ký tự)
  const ci = ON.cacheinfo, ix = ci.indexOf('maxsize'), l1 = ci.slice(0, ix).trimEnd(), l2 = ci.slice(ix), tk = K.b6_c3 + 0.1;
  if (NOW >= tk - 0.05) { g.save(); g.globalAlpha = clamp((NOW - tk + 0.05) / 0.3); BOXD(CX - 330, 932, 660, 118, { r: 8, sh: [8, 6, WALL_S] }); g.restore(); }
  TX({ id: 'ci1', s: l1, x: CX, y: 982, size: 32, fam: 'mono', ls: 0.4, t0: tk, d: 0.3, grp: 'ci' }); TX({ id: 'ci2', s: l2, x: CX, y: 1030, size: 32, fam: 'mono', ls: 0.4, t0: tk + 0.2, d: 0.3, grp: 'ci' });
  TC('cap61', 'hit = lấy từ cache', 1086, 30, K.b6_c6 + 0.2, { w: 600, grp: 'cap6' }); TC('cap62', 'miss = không có trong cache', 1128, 30, K.b6_c6 + 0.2, { w: 600, grp: 'cap6' });
  TC('src61', 'Lib/functools.py (bản Python thuần),', 1174, 30, K.b6_cung + 0.2, { col: INK2, grp: 'src' }); TC('src62', 'Python docs 3.15.2', 1217, 30, K.b6_cung + 0.2, { col: INK2, grp: 'src' });
  TC('ver', 'kết quả chạy trên Python 3.9.6', 1262, 30, K.b6_goi - 0.1, { col: INK2, grp: 'src' });
}
// ───────── S7 · Redis allkeys-lru = xấp xỉ ─────────
const IDLE = [.30, .55, .20, .45, .70, .25, .85, .35, 1.0, .15, .50, .60], SAMPLE = [1, 4, 6, 10];
function S7(t) {
  ROOM(); const t0 = K.beat7;
  PLAQUE(7, 7, 'REDIS', 252, t0 - 0.1);
  TC('rd1', 'allkeys-lru = xấp xỉ LRU', 372, 64, t0 + 0.1, { w: 800, fam: 'disp', d: 0.8, grp: 'big7' });
  TC('rd2', 'lấy mẫu ngẫu nhiên vài key,', 436, 34, K.b7_lay, { w: 600, d: 0.7, grp: 'sub7' }); TC('rd3', 'bỏ key lâu nhất chưa truy cập trong mẫu', 490, 34, K.b7_bo, { w: 600, d: 1.0, grp: 'sub7' });
  const cols = [215, 385, 555, 725], rows = [585, 745, 905], tS = [K.b7_lay + 0.1, K.b7_lay + 0.4, K.b7_lay + 0.7, K.b7_vai + 0.5], tE = K.b7_bo + 0.1;
  for (let i = 0; i < 12; i++) {
    const cxm = cols[i % 4] + 70, cym = rows[Math.floor(i / 4)], si = SAMPLE.indexOf(i), ev_ = i === 6 ? eio(seg(t, tE, tE + 0.5)) : 0, a = 1 - ev_, sc = 1 - 0.3 * ev_;
    const ring = si >= 0 ? clamp((NOW - tS[si]) / 0.25) : 0;
    g.save(); g.globalAlpha = a; g.translate(cxm, cym); g.scale(sc, sc); g.translate(-cxm, -cym);
    const bx = cxm - 62, bw = 124 * IDLE[i];
    BOXD(bx - 6, cym + 44, 136, 24, { r: 4, fill: WALL_D, sw: 2 }); BOXD(bx - 6, cym + 44, Math.max(10, 136 * IDLE[i]), 24, { r: 4, fill: BLUSH, sw: 2 });
    CRATE_S(cxm, cym, { ring, red: ev_ > 0 ? 1 : 0 }); g.restore();
  }
  TC('rd4', 'thanh dài = lâu chưa truy cập', 1085, 30, K.b7_lay + 0.2, { col: INK2, grp: 'lab7' });
  TC('rd4b', 'số thùng chỉ để minh hoạ', 1024, 30, K.b7_lay + 0.2, { col: INK2, grp: 'lab7' });
  TC('rd5', 'LRU thật tốn thêm bộ nhớ', 1140, 36, K.b7_vi, { w: 600, d: 0.8, grp: 'lab7' });
  TC('src7', 'Redis docs, Key eviction', 1198, 30, K.b7_xap, { col: INK2, grp: 'src' });
}
function CRATE_S(cx, cy, o = {}) {   // thùng nhỏ 140×84 (không chữ) cho lưới key
  const w = 124, h = 80, x = cx - w / 2, y = cy - h / 2; BOXD(x, y, w, h, { r: 6, sh: [5, 4, WALL_S] }); LINE([[x + 8, y + h * 0.36], [x + w - 8, y + h * 0.36]], 1.6, INK, .35); LINE([[x + 8, y + h * 0.74], [x + w - 8, y + h * 0.74]], 1.6, INK, .35);
  if (o.red > 0) { const q = REG[RED]; rp(x + q[0], y + q[1], w, 18, 6); g.fillStyle = RED; g.fill(); rp(x, y, w, h, 6); g.lineWidth = 2.6; g.strokeStyle = INK; g.stroke(); }
  if (o.ring > 0) { g.save(); g.globalAlpha = clamp(o.ring); rp(x - 9, y - 9, w + 18, h + 18, 12); g.lineWidth = 6; g.strokeStyle = SUN; g.stroke(); g.restore(); }
}
// ───────── S8 · lưu ý: O(1) trung bình; bản tự cài chưa an toàn đa luồng ─────────
function S8(t) {
  ROOM(); const t0 = K.beat8;
  PLAQUE(8, 8, 'LƯU Ý', 252, t0 - 0.1);
  const sign = (id, s, y, tt) => { if (NOW < tt) return; const size = 52, m = inkM(s, `800 ${size}px BSD`, 0.8), w = m.w + 56, h = 84, k = eo((NOW - tt) / 0.35), dy = (1 - k) * -40; g.save(); g.globalAlpha = k; g.translate(0, dy);
    [CX - w / 2 + 34, CX + w / 2 - 34].forEach(x => LINE([[x, y - 22], [x, y]], 3.5)); BOXD(CX - w / 2, y, w, h, { r: 5, sh: [8, 6, WALL_S], sw: 3 }); g.restore(); TX({ id, s, x: CX, y: y + dy + h / 2 + size * 0.34, size, w: 800, fam: 'disp', ls: 0.8, t0: tt, d: 0.4, grp: 'sign8' }); };
  sign('w1', 'O(1) trung bình (phụ thuộc dict)', 350, t0 + 0.2); sign('w2', 'bản tự cài: không thread-safe', 480, K.b8_ban);
  // hai thợ cùng giật một thùng
  const tt = K.b8_nhieu, k = clamp((NOW - tt) / 0.4), shake = k > 0 ? Math.sin(t * 38) * 3 * k : 0, BY = 860;
  BELTD(300, 780, BY, t, [400, 680]);
  CRATE('A', 540 + shake, BY - 60, { flag: 1 });
  WORKER(395, BY, { s: 2.0, cap: BLUSH, front: [lerp(150, 100, k) + shake * 4, 20] }); WORKER(685, BY, { s: 2.0, flip: true, cap: BLUSH, front: [lerp(150, 100, k) - shake * 4, 20] });
  if (k > 0.6) { [[-1, 0], [1, 0]].forEach(([s]) => { const x = 540 + s * 118, a = clamp((k - 0.6) * 3); g.save(); g.globalAlpha = a; LINE([[x, BY - 150], [x + s * 18, BY - 168]], 3.5); LINE([[x + s * 6, BY - 130], [x + s * 30, BY - 136]], 3.5); LINE([[x, BY - 100], [x + s * 22, BY - 94]], 3.5); g.restore(); }); }
  // ổ khóa (RLock của bản Python thuần của lru_cache) + dòng chú
  const lt = K.b8_chua - 0.3; if (NOW >= lt) { const lk = eo((NOW - lt) / 0.35); g.save(); g.globalAlpha = lk; const px = CX, py = 1010;
    g.beginPath(); g.arc(px, py - 12, 30, Math.PI, 0); g.lineWidth = 12; g.strokeStyle = INK; g.stroke(); g.lineWidth = 6; g.strokeStyle = BLUSH_D; g.stroke(); BOXD(px - 46, py - 12, 92, 70, { r: 8, fill: BLUSH, sh: [6, 5, WALL_S] }); DISC(px, py + 16, 8, INK, { sw: 0 }); LINE([[px, py + 20], [px, py + 38]], 5); g.restore(); }
  TC('lk1', 'Bản Python thuần của lru_cache dùng', 1130, 34, K.b8_chua - 0.2, { w: 400, d: 0.8, grp: 'sub8' }); TC('lk2', 'khóa (RLock) khi cập nhật danh sách', 1184, 34, K.b8_chua + 0.25, { w: 400, d: 0.8, grp: 'sub8' });
}
// ───────── S9 · chốt ─────────
function S9(t) {
  ROOM(); const t0 = K.beat9;
  PLAQUE(9, 9, 'TÓM LẠI', 252, t0 - 0.1);
  TC('tk1', 'LRU = bỏ phần tử', 398, 84, t0 + 0.05, { w: 900, fam: 'disp', d: 0.6, grp: 'big9' }); TC('tk2', 'lâu chưa dùng nhất', 510, 84, K.b9_bo, { w: 900, fam: 'disp', d: 0.7, grp: 'big9' });
  TC('tk3', 'hash map + danh sách liên kết đôi', 582, 36, K.b9_hash, { w: 600, d: 0.9, grp: 'sub9' });
  RUNS('tk4', CX, 636, [{ arrow: true, w: 50, size: 36 }, { s: 'get/put O(1) trung bình', size: 36, w: 600 }], K.b9_giup, { gap: 16, grp: 'sub9' });
  // băng C A D + map trỏ
  const BY = 1010, SX = BELTG.SX, mt = K.b9_hash + 0.2; BELTD(190, 890, BY, t, [430, 650]);
  if (NOW >= mt) { const k = eo((NOW - mt) / 0.4); g.save(); g.globalAlpha = k; BOXD(212, 690, 656, 96, { r: 8, sh: [8, 6, WALL_S] }); g.restore(); }
  ['C', 'A', 'D'].forEach((k, i) => { const tt = mt + 0.1 + i * 0.12; if (NOW >= tt) { BOXD(SX[i] - 46, 700, 92, 76, { r: 5, fill: WALL_D, a: clamp((NOW - tt) / 0.2) }); TX({ id: 'm9' + k, s: k, x: SX[i], y: 754, size: 54, w: 900, fam: 'disp', t0: tt, d: 0.2, grp: 'cell' }); const kk = eo((NOW - tt - 0.2) / 0.3); if (kk > 0) { PIPE([[SX[i], 790], [SX[i], lerp(790, BY - 140, kk)]], 10, SUN); if (kk > .85) PHEAD(SX[i], BY - 140 + 4, 'd', SUN); } } });
  const slide = k => { const tt = t0 + 0.0; return 1; };
  ['C', 'A', 'D'].forEach((k, i) => CRATE(k, SX[i], BY - 60, { flag: k === 'D' ? 1 : 0, ring: pulseK(t, K.b9_giup + 0.15 * i, 0.7) }));
  BIN(185, 1090, 150, 100, false); BIN(185, 1090, 150, 100, true);
  TAG('old9', 'lâu chưa dùng', 180, 1215, RED, mt + 0.4, { align: 'l' }); TAG('new9', 'mới dùng', 900, 1215, TEAL, mt + 0.4, { align: 'r' });
}
// ───────── S10 · outro ─────────
function S10(t) {
  ROOM(); const t0 = K.beat10;
  const k = eo((NOW - (t0 - 0.1)) / 0.5), dy = (1 - k) * -120; g.save(); g.translate(0, dy); g.globalAlpha = clamp(k * 2);
  [[330, 0], [750, 0]].forEach(([x]) => { BOXD(x - 14, 800, 28, 190, { r: 3, fill: SUN, sw: 2.6 }); });
  BOXD(190, 520, 700, 300, { r: 8, sh: [14, 10, WALL_S], fill: CREAM, sw: 3 }); [[212, 542], [868, 542], [212, 798], [868, 798]].forEach(([x, y]) => DISC(x, y, 5, WALL_D, { sw: 2 }));
  BOXD(240, 676, 600, 8, { r: 2, fill: INK, sw: 0 }); g.restore();
  TX({ id: 'o1', s: 'Follow kênh và ấn thích', x: CX, y: 640 + dy, size: 62, w: 800, fam: 'disp', t0: K.b10_follow, d: 1.0, grp: 'outro' });
  TX({ id: 'o2', s: 'để không bỏ lỡ video mới!', x: CX, y: 760 + dy, size: 62, w: 800, fam: 'disp', t0: K.b10_kenh + 0.7, d: 1.0, grp: 'outro' });
  g.save(); g.fillStyle = INK; g.fillRect(190, 990, 700, 4); g.restore();
  LAB('tts', 'Giọng đọc tạo bằng TTS (AI)', 1070, 32, K.tts0, { w: 400, col: INK2, grp: 'tts' });
}
const SCN = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10];
// ───────── phụ đề: phiếu việc (canh giữa; ô số trạm ở giữa mép trên) ─────────
function SUB(t) {
  const c = TL.cues.find(c => c.burn && t >= c.t0 && t < c.t1); if (!c) return;
  const lines = c.text.split('\n').map(s => s.replace(/ /g, ' ')), size = 40, f = `400 ${size}px BVP`;
  const ms = lines.map(s => inkM(s, f)), w = Math.max(...ms.map(m => m.w)) + 56, h = lines.length === 2 ? 118 : 70, y1 = 1436, y0 = y1 - h;
  const te = c.t0 === 0 ? -1 : c.t0, a = clamp((t - te) / 0.1); const fr = CAMF - Math.floor(CAMF); if (fr > 0.25 && fr < 0.965) return;
  g.save(); g.globalAlpha = a; BOXD(CX - w / 2, y0, w, h, { r: 8, fill: CREAM, sh: [6, 5, WALL_S], sw: 2.4 }); NUM(CX, y0 - 16, c.beat, 18, 1, 1); g.restore();
  lines.forEach((s, i) => TX({ id: 'sub' + i, s, x: CX, y: lines.length === 2 ? y0 + 46 + i * 52 : y0 + 46, size, w: 400, t0: te, d: 0.01, grp: 'sub' }));
}
// ───────── nền + tường ngoài cuộn theo máy ─────────
function BG(cam) {
  g.fillStyle = PAPER; g.fillRect(0, 0, W, H); g.fillStyle = GROUND; g.fillRect(84, 0, 912, H);
  const sc = cam * PITCH; [[28, 56], [996, 56]].forEach(([x, w]) => {
    g.fillStyle = BLUSH; g.save(); g.translate(REG[BLUSH][0], REG[BLUSH][1]); g.fillRect(x, 0, w, H); g.restore(); g.strokeStyle = INK; g.lineWidth = 3.4; g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.moveTo(x + w, 0); g.lineTo(x + w, H); g.stroke();
    for (let y = -((sc % 120) + 120); y < H + 120; y += 120) { const yy = y + 120; g.fillStyle = BLUSH_D; g.fillRect(x + 2, yy - 5, w - 4, 8); g.fillStyle = INK; [x + 14, x + w - 14].forEach(rx => { g.beginPath(); g.arc(rx, yy - 18, 2.8, 0, TAU); g.fill(); }); }
  });
}
let CAMT = null, CAMF = 0;
function camAt(t) { let c = 0; for (let i = 1; i < CAMT.length; i++) c += eio((t - CAMT[i]) / 0.6); return c; }
function frame(t) {
  NOW = t; BOX = []; MOVING_ = false; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.letterSpacing = '0px'; const cam = camAt(t); CAMF = cam; BG(cam);
  if (Math.abs(cam - Math.round(cam)) > 0.002) MOVING_ = true;
  SCN.forEach((fn, i) => { const dy = (i - cam) * PITCH; if (Math.abs(dy) > 1500) return; DY = dy; g.save(); g.translate(0, dy); fn(t); g.restore(); });
  g.setTransform(1, 0, 0, 1, 0, 0);
  // tường ngoài vẽ lại đè lên phần tràn của phòng
  g.fillStyle = PAPER; g.fillRect(0, 0, 28, H); g.fillRect(1052, 0, 28, H); g.save(); g.fillStyle = BLUSH; g.fillRect(28, 0, 56, H); g.fillRect(996, 0, 56, H); g.restore();
  DY = 0; BG2(cam); SUB(t);
}
function BG2(cam) {   // vẽ lại đường viền + đinh tán tường (lên trên phòng)
  const sc = cam * PITCH; [[28, 56], [996, 56]].forEach(([x, w]) => { g.strokeStyle = INK; g.lineWidth = 3.4; g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.moveTo(x + w, 0); g.lineTo(x + w, H); g.stroke();
    for (let y = -((sc % 120) + 120); y < H + 120; y += 120) { const yy = y + 120; g.fillStyle = BLUSH_D; g.fillRect(x + 2, yy - 5, w - 4, 8); g.fillStyle = INK; [x + 14, x + w - 14].forEach(rx => { g.beginPath(); g.arc(rx, yy - 18, 2.8, 0, TAU); g.fill(); }); } });
}
// ───────── khởi động ─────────
function buildStates() {
  const b = K, st = ON.steps.map(s => s.order);
  // S3: [], [A], [A,B], [A,B,C], get A → [B,C,A], D chờ treo, B bị bỏ + D vào
  const hov = (list, k) => list.concat(['^' + k]);
  S3S = { G: { SX: BELTG.SX, y: 620, hy: 490, binX: BELTG.binX, binY: 800, exitX: BELTG.exitX, s: 1, arc: 160, drop: 80 },
    states: [[], ['A'], ['A', 'B'], ['A', 'B', 'C'], ['B', 'C', 'A'], hov(['B', 'C', 'A'], 'D'), ['C', 'A', 'D']],
    times: [-99, b.b3_A - 0.22, b.b3_B - 0.22, b.b3_C - 0.22, b.b3_doc + 0.05, b.b3_D - 0.2, b.b3_bo - 0.1], durs: [1, 0.3, 0.3, 0.3, 0.6, 0.35, 1.0],
    rings: [{ k: 'A', t: b.b3_duoc }, { k: 'C', t: b.b3_C2 }, { k: 'A', t: b.b3_C2 + 0.32 }, { k: 'D', t: b.b3_C2 + 0.6 }] };
  // S5: băng nhỏ minh hoạ get (A về phía mới), bỏ node cũ nhất khi đầy, put key đã có
  S5S = { states: [['A', 'B', 'C'], ['B', 'C', 'A'], ['C', 'A'], ['A', 'C']], times: [-99, b.b5_dua, b.b5_bo, b.b5_lam - 0.1], durs: [1, 0.6, 0.9, 0.6] };
  // S6: theo từng lời gọi (thứ tự cũ → mới sau mỗi lời gọi, do máy tính trong make_onscreen.py)
  const ct = [b.b6_c1, b.b6_c2, b.b6_c3, b.b6_c4, b.b6_c5, b.b6_c6];
  S6S = { G: { SX: [430, 650], y: 745, hy: 650, binX: 252, binY: 858, dlE: 0.72, exitX: 250, s: 0.8, arc: 50, drop: 60 }, states: [[]].concat(ON.calls.map(c => c.order.map(String))), times: [-99].concat(ct.map(x => x + 0.12)), durs: [1].concat(ct.map((x, i) => Math.min(0.6, (i < 5 ? ct[i + 1] - x : 0.7) - 0.03))) };
}
async function boot() {
  TL = await (await fetch('timeline.json')).json(); K = TL.K; ON = await (await fetch('onscreen.json')).json();
  await Promise.all(['400', '600', '700'].map(w => document.fonts.load(`${w} 40px BVP`, 'Ag đồng ắằẳẵặấầẩẫậ ềểễệ ơờởỡợ ưừửữự')));
  await document.fonts.load('800 40px BSD', 'LRU Cache biết xóa phần tử nào? ĐẦY ưỡợẳẵỵ'); await document.fonts.load('900 40px BSD', 'ABCD1234'); await document.fonts.load('500 30px JBM', 'def levels(n, fanout):');
  CAMT = [0]; for (let i = 2; i <= 10; i++) CAMT.push(K['beat' + i] - 0.5);
  buildStates(); buildEvents();
  window.DUR = TL.dur; window.SUBS = TL.cues; window.EV = EVL;
  window.TEXTS = t => { frame(t); return BOX.map(b => ({ ...b })); }; window.MOVING = t => { frame(t); return MOVING_; };
  window.render = t => { frame(t); }; window.render(0); window.READY = true;
}
function buildEvents() {
  const E = EVL, b = K; E.length = 0;
  // chuyển phòng (tilt)
  for (let i = 2; i <= 10; i++) ev(b['beat' + i] - 0.5, 'whoosh', { v: .6 });
  // S1
  [0.3, 0.9].forEach(d => ev(d, 'chain', { v: .5 })); ev(b.b1_nao, 'pop', { p: 76 }); ev(b.b1_ky, 'plink', { p: 72 });
  // S2
  ev(b.beat2 + 0.0, 'plink', { p: 69 }); ev(b.b2_lau - 0.1, 'plink', { p: 72 }); ev(b.b2_no, 'plink', { p: 76 });
  // S3: mỗi lần thùng chạm băng = woodblock; A nhấc = whoosh; B rơi = drop
  const S = S3S; S.states.forEach((s, j) => { if (j === 0) return; const tj = S.times[j], prev = S.states[j - 1], news = s.filter(q => !prev.some(z => z.replace('^', '') === q.replace('^', '')));
    news.forEach(q => ev(tj + (q.startsWith('^') ? 0.3 : 0.3) * 1, q.startsWith('^') ? 'chain' : 'wood', { v: .9, p: 70 + j })); });
  ev(b.b3_doc + 0.1, 'whoosh', { v: .7 }); ev(b.b3_bo + 0.1, 'whoosh', { v: .5 }); ev(b.b3_bo + 0.5, 'drop', { v: 1 }); ev(b.b3_bo + 0.5 + 0.45, 'wood', { v: .9, p: 78 });
  S.rings.forEach((r, i) => ev(r.t, 'glock', { p: 79 + i * 2 }));
  [b.b3_A, b.b3_B, b.b3_C, b.b3_doc, b.b3_them].forEach(tt => { for (let j = 0; j < 3; j++) ev(tt + 0.04 * j, 'type'); });
  // S4
  [0, 1, 2, 3, 4].forEach(i => ev(b.beat4 + 0.15 + i * 0.1, 'wood', { v: .6, p: 60 + i })); [0, 1, 2].forEach(i => ev(b.b4_hash + 0.15 + i * 0.12, 'tick', { p: 72 + i * 2 })); [0, 1, 2].forEach(i => ev(b.beat4 + 0.15 + 0.9 + i * 0.12 + 0.2, 'tick', { p: 64 + i * 2 }));
  [0, 1, 2, 3].forEach(i => ev(b.b4_ds + 0.1 + i * 0.12, 'tick', { p: 60 + i }));
  ev(b.sil2_b + 0.02, 'whoosh', { v: 1 }); ev(b.sil2_b + 0.02, 'glock', { p: 84 }); ev(b.b4_sua + 0.15, 'click'); ev(b.b4_sua + 0.4, 'click'); ev(b.b4_sua + 0.62, 'glock', { p: 88 });
  // S5
  ON.code.forEach((ln, i) => { if (ln) for (let j = 0; j < 3; j++) ev(b.beat5 + 0.05 + i * 0.26 + j * 0.06, 'type'); });
  ev(b.b5_dua, 'glock', { p: 83 }); ev(b.b5_dua + 0.1, 'whoosh', { v: .4 }); ev(b.b5_bo + 0.3, 'drop', { v: .7 }); ev(b.b5_lam, 'pop', { p: 76 });
  // S6
  [b.b6_c1, b.b6_c2, b.b6_c3, b.b6_c4, b.b6_c5, b.b6_c6].forEach((tt, i) => { const hit = ON.calls[i].hit; ev(tt + 0.25, hit ? 'glock' : 'tick', { p: hit ? 88 : 64 + i }); ev(tt + 0.35, 'wood', { v: .7, p: 66 + i }); });
  ev(b.b6_c3 + 0.1, 'plink', { p: 76 }); ev(b.b6_c3 + 0.45, 'plink', { p: 79 });
  // S7
  [0, 1, 2].forEach(i => ev(b.b7_lay + 0.1 + i * 0.3, 'tick', { p: 72 + i * 2 })); ev(b.b7_vai + 0.5, 'tick', { p: 78 }); ev(b.b7_bo + 0.15, 'drop', { v: .8 }); ev(b.b7_vi, 'pop', { p: 70 });
  // S8
  ev(b.beat8 + 0.2, 'clunk', { v: .8 }); ev(b.b8_ban, 'clunk', { v: .8 }); ev(b.b8_nhieu, 'rattle', { v: .8 }); ev(b.b8_chua - 0.3, 'lock', { v: 1 });
  // S9
  ev(b.beat9 + 0.05, 'glock', { p: 79 }); ev(b.b9_hash + 0.2, 'wood', { v: .8, p: 72 }); [0, 1, 2].forEach(i => ev(b.b9_hash + 0.3 + i * 0.12, 'tick', { p: 72 + i * 2 })); [0, 1, 2].forEach(i => ev(b.b9_giup + 0.15 * i, 'glock', { p: 81 + i * 3 }));
  // S10
  ev(b.beat10 - 0.1, 'clunk', { v: 1 }); ev(b.beat10 + 0.2, 'glock', { p: 86 });
  const cue = (n, t) => E.push({ t, type: 'cue', name: n }); for (let i = 2; i <= 10; i++) cue('b' + i, b['beat' + i]);
  E.sort((a, c) => a.t - c.t);
}
boot();
