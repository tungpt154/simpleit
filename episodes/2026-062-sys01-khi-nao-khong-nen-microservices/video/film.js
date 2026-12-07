// film.js — SYS-01 "Khi nào KHÔNG nên dùng Microservices?" · Rhythm Game Show, 1080×1920, 24 fps.
// Mọi mốc từ timeline.json (tools/prepare.py). render(t) là hàm thuần của t. Lưới 120 BPM; cắt cứng ở đầu cảnh + loé trắng.
// Vùng bố cục (trục x=540, chữ trong x=180–900):
//   tracker/banner 250–325 · thẻ vòng 345–545 · telop & từ phán quyết 570–790 · sân khấu 800–1240 · thẻ nguồn 1255–1295 · phụ đề ≤ 1440.
import * as E from './engine.js';
const { W, H, CX, K: C, clamp, lerp, seg, ss, eo, ei, eio, back, hash, pop, popOut, hop, wob, dropY, txt, tw, plate, roundCard, judge, stamp, burst, bean, block, nameTag, rrect, circle, solid, RR, ELL, line, cable, pulse, deg, TAU } = E;

let T, K, SC, CUES;
const FLOOR = 1172, FEET = 1180, BEAT = .5, G8 = .25, snap8 = t => Math.round(t / G8) * G8;
const S = {};            // mốc nội bộ đã làm tròn lưới
let V = [0, 0, 0, 0];     // giây đóng dấu từ phán quyết của bốn vòng (lưới móc đơn)
export const PUN = [], EVS = [];
export function setTimeline(tl) {
  T = tl; K = tl.K; SC = tl.scenes; CUES = tl.cues;
  for (const k in K) S[k] = K[k];
  V = [S.b4_chuanen, S.b5_chuanen, S.b6_monolith, S.b7_nencannhac].map(snap8);
  buildEvents();
}
export const dur = () => T.dur;
const ev = (t, type, o = {}) => EVS.push({ t: +t.toFixed(4), type, ...o });
const punch = (t, a) => PUN.push([t, a]);
const punchAt = t => { let p = 0; for (const [t0, a] of PUN) { const u = t - t0; if (u >= 0 && u < .22) p += a * Math.exp(-u / .06); } return Math.min(p, .06); };

const lit = (t, t0) => t >= t0;

// màu bối cảnh theo cảnh (một cảnh = một màu; hai cảnh liền nhau không cùng màu)
const SET = {
  s1: ['#40307E', '#4B3B90'], s2: ['#FFB870', '#FFA85A'], s3: ['#6FE0B8', '#8CEBCB'], s4: ['#8ED1FC', '#7EC4F4'], s5: ['#C6F16D', '#D5F68F'],
  s6: ['#B79CFF', '#C4AEFF'], s7: ['#3FB8AF', '#58C7BE'], s8: ['#26264A', '#33336B'], s9: ['#FF8FB1', '#FFA6C0'], s10: ['#26264A', '#33336B'],
};
// màu phán quyết (đổ vào ô tracker và bảng cuối)
const VCOL = { 1: C.pink, 2: C.pink, 3: C.yellow, 4: C.lime };

// ───────── thành phần dùng chung ─────────
function propPackage(g, x, y, s, t) {   // gói triển khai: hộp gỗ, băng dán, mũi tên lên
  g.save(); g.translate(x, y - hop(t, BEAT, 10, .3)); g.scale(s, s);
  rrect(g, -62, -112, 124, 108, 12, C.wood, { sw: 7, sh: 8 }); rrect(g, -12, -112, 24, 108, 0, C.cream, { sw: 5 });
  solid(g, g2 => { g2.beginPath(); g2.moveTo(0, -96); g2.lineTo(26, -62); g2.lineTo(10, -62); g2.lineTo(10, -30); g2.lineTo(-10, -30); g2.lineTo(-10, -62); g2.lineTo(-26, -62); g2.closePath(); }, C.green, { sw: 5 });
  g.restore();
  E.reg(g, 'package', 'package', 'art', x - 66 * s, y - 118 * s - 10, x + 70 * s, y);
}
function propMonitor(g, x, y, s, t, beat0 = 0) {   // màn hình giám sát: nét tim chạy
  g.save(); g.translate(x, y); g.scale(s, s);
  rrect(g, -30, -30, 60, 28, 6, C.gray, { sw: 7 });
  rrect(g, -88, -170, 176, 140, 20, C.gray, { sw: 8, sh: 8 }); rrect(g, -72, -154, 144, 108, 12, C.cream, { sw: 5 });
  const ph = (t * 1.6) % 1; g.save(); g.beginPath(); g.rect(-72, -154, 144, 108); g.clip();
  const pts = []; for (let i = 0; i <= 28; i++) { const u = i / 28, xx = -68 + u * 136, f = (u + ph) % 1, yy = -100 - (f > .42 && f < .5 ? -34 : f >= .5 && f < .56 ? 26 : 0); pts.push([xx, yy]); }
  line(g, pts, C.green, 7); g.restore();
  g.restore();
  E.reg(g, 'monitor', 'monitor', 'art', x - 92 * s, y - 174 * s, x + 92 * s, y);
}
function squadBean(g, x, y, s, t, i, o = {}) {
  const ac = ['antenna', 'sprout', 'bolt', 'hat'][i % 4];
  bean(g, x, y - hop(t, BEAT, o.h ?? 12, (i * .37) % 1), s, { color: C.yellow, acc: ac, accCol: [C.red, C.pink, C.orange, C.blue][i % 4], id: 'svc' + i, grp: o.grp || 'squad', ...o });
}
function tickCircle(g, x, y, t, t0) { const a = pop(t, t0, .25, 2); if (a <= 0) return; g.save(); g.translate(x, y); g.scale(a, a); circle(g, 0, 0, 26, C.green, { sw: 6, sh: 5 }); g.save(); E.ink(g, 8); g.strokeStyle = C.white; E.tick(0, 2, 1)(g); g.stroke(); g.restore(); g.restore(); E.reg(g, 'tick', 'tick' + x, 'art', x - 28, y - 28, x + 28, y + 28); }

// tracker: bốn ô "Vòng 1–4" (đỉnh khung); sáng ở "bốn vòng", ô đang chơi nảy, xong thì tô màu phán quyết
function tracker(g, t, cur) {
  const t0 = S.b3_bon;
  for (let i = 0; i < 4; i++) {
    const ti = t0 + i * BEAT, a = pop(t, ti, .25, 2); if (a <= 0) continue;
    const x = CX + (i - 1.5) * 166, y = 288;
    let fill = C.cream; const done = t >= V[i] + .25;
    if (done) fill = VCOL[i + 1];
    const bounce = cur === i + 1 && !done ? hop(t, BEAT, 4) : 0;
    g.save(); g.translate(x, Math.max(y - bounce, 288 - 4)); g.scale(a, a);
    rrect(g, -75, -31, 150, 62, 20, fill, { sw: 6, sh: 6 }); txt(g, 'Vòng ' + (i + 1), 0, 11, { px: 31, fill: C.ol, sw: 0, id: 'chip' + i, grp: 'tracker' });
    g.restore();
  }
}

// phụ đề: tấm telop đáy, nền kem, chữ mực
function subtitle(g, t) {
  const c = CUES.find(c => c.burn && t >= c.t0 && t < c.t1); if (!c) return;
  const L = c.text.replace(/ /g, ' ').split('\n'), px = 40, lh = 50, w = Math.max(...L.map(s => tw(g, s, px, 700))) + 68, h = L.length * lh + 24;
  const a = pop(t, c.t0, .14, 1.2), yb = 1430; if (a <= 0) return;
  g.save(); g.translate(CX, yb); g.scale(1, .6 + .4 * a); g.globalAlpha *= clamp(a * 2); g.translate(-CX, -yb);
  rrect(g, CX - w / 2, yb - h, w, h, 26, C.cream, { sw: 6, sh: 7 });
  L.forEach((s, i) => txt(g, s, CX, yb - h + 12 + lh * i + 38, { px, fill: C.ol, sw: 0, wt: 700, id: 'sub:' + c.t0 + ':' + i, grp: 'sub' }));
  E.reg(g, 'subplate', 'sub', 'sub', CX - w / 2, yb - h, CX + w / 2, yb);
  E.reg(g, 'subplate:shadow', 'sub', 'shadow', CX - w / 2 - 3, yb - h - 3, CX + w / 2 + 10, yb + 10);   // viền 3 + bóng cứng 7
  g.restore();
}

// ───────── các cảnh (u = giây kể từ đầu cảnh) ─────────
const bg = (g, t, id, o = {}) => { const [a, b] = SET[id]; E.fillBg(g, a); if (o.dots) E.dots(g, b, 96, 22, t); else if (o.rays) E.rays(g, CX, o.rays, 16, b, t * .12); else E.stripes(g, b, 90, -20, t, 36); if (o.floor) E.floor(g, FLOOR, o.floor); };

// S1 — hook: lưới 12 ô service quanh "?" (mọi thông tin hiện trọn từ frame 0)
const CELL = (() => { const a = []; for (let c = 0; c < 4; c++) a.push([c, 0]); for (let r = 1; r < 4; r++) a.push([3, r]); for (let c = 2; c >= 0; c--) a.push([c, 3]); for (let r = 2; r >= 1; r--) a.push([0, r]); return a.map(([c, r]) => [CX + (c - 1.5) * 176, 940 + (r - 1.5) * 176]); })();
function sHook(g, t) {
  bg(g, t, 's1');
  plate(g, 'Ví dụ giả định', CX, 340, t, -9, { px: 48, fill: C.yellow, id: 'hook:label' });
  plate(g, '12 service', CX, 486, t, -9, { px: 68, fill: C.white, id: 'hook:n' });
  const links = [];
  for (let i = 0; i < 12; i++) links.push([i, (i + 1) % 12]);
  const n = (t < S.b1_goi) ? 1 : 2;
  links.forEach(([a, b], k) => {
    const [x0, y0] = CELL[a], [x1, y1] = CELL[b]; const dx = Math.sign(x1 - x0), dy = Math.sign(y1 - y0);
    const pts = [[x0 + dx * 63, y0 + dy * 63], [x1 - dx * 63, y1 - dy * 63]];
    cable(g, pts, C.white, 6 + (n - 1) * 2);
    const rate = t < S.b1_goi ? .9 : 1.8; pulse(g, pts, (t * rate + k * .21) % 1.6, k % 3 ? C.sky : C.yellow, 9);
  });
  const hot = Math.floor(t / .25 + 7) * 5 % 12 === 0 ? 0 : Math.floor(hash(Math.floor(t / .25) + 3) * 12) % 12;
  CELL.forEach(([x, y], i) => {
    const jit = hash(i * 7 + Math.floor(t * 8)) * 4 - 2;
    const isHot = i === hot, ph = (i * .37) % 1;
    g.save(); g.translate(x + (isHot ? jit : 0), y);
    rrect(g, -63, -63, 126, 126, 22, isHot ? C.red : C.cream, { sw: 7, sh: 8 });
    bean(g, 0, 48 - hop(t, BEAT, 9, ph), .36, { color: C.yellow, acc: ['antenna', 'sprout', 'bolt', 'hat'][i % 4], accCol: [C.red, C.pink, C.orange, C.blue][i % 4], noreg: true, face: isHot ? 'x' : null, outline: 7 });
    g.restore();
    E.reg(g, 'cell' + i, 'cell' + i, 'art', x - 67, y - 67, x + 67, y + 67);
  });
  // dấu "?" nhấp nháy ở giữa
  const on = (Math.floor(t / .25) % 4) !== 3;
  if (on) { g.save(); g.translate(CX, 940); const k = 1 + .05 * Math.sin(t * 12); g.scale(k, k); txt(g, '?', 0, 0, { px: 240, fill: C.yellow, sw: 40, id: 'hook:q', grp: 'q', sh: 12 }); g.restore(); }
  plate(g, 'Lỗi ở đâu?', CX, 1052, t, -9, { px: 42, fill: C.cream, id: 'hook:where', grp: 'where' });
}

// S2 — dẫn chương trình: hai thí sinh
function stagePair(g, t, u0, o = {}) {
  const { s = .85, tags = true, sweat = 0, tagAlpha = 1, drop = true } = o;
  const tm = t - u0;
  const yM = drop ? dropY(t, u0 + .5, FEET, 400) : FEET;
  if (yM > -5000) block(g, 330, yM - hop(t, BEAT, 12), s, { id: 'monolith', grp: 'monolith', sweat: 0, cells: 1, hey: o.heyM ?? 0, open: o.openM ?? 0 });
  const pos = [[700, FEET - 66], [800, FEET - 66], [650, FEET], [750, FEET], [850, FEET]];   // hàng sau rồi hàng trước (tâm đàn x=750)
  pos.forEach(([x, y], i) => { const y2 = drop ? dropY(t, u0 + 1 + .5 * i, y, 420) : y; if (y2 > -5000) squadBean(g, x, y2, .52, t, i, { sweat: sweat ? t * 2 + i : 0, face: o.face || null, grp: 'squad' }); });
  if (tags) { nameTag(g, 'Monolith', 330, FEET + 16, { id: 'tag:Monolith', alpha: pop(t, u0 + .5, .2, 1) * tagAlpha }); nameTag(g, 'Microservices', 750, FEET + 16, { id: 'tag:Microservices', alpha: pop(t, u0 + 1.5, .2, 1) * tagAlpha }); }
}
function sIntro(g, t, u0) {
  bg(g, t, 's2', { floor: '#E08A4A' });
  roundCard(g, t, u0, 'Microservices', 'Mỗi service: tiến trình riêng', C.orange, { id: 'intro', subAt: S.b2_moi });
  const wA = plate(g, 'Gọi nhau qua API', CX, 640, t, S.b2_goi, { px: 42, id: 'intro:api' });
  const wB = plate(g, 'Triển khai độc lập', CX, 740, t, S.b2_trienkhai, { px: 42, id: 'intro:dep' });
  if (wB) tickCircle(g, CX - wB.w / 2 - 66, 740, t, S.b2_trienkhai + .1);
  stagePair(g, t, u0);
}

// S3 — bảng điểm "Cái giá phải trả" + 4 ô vòng + nhãn "Phán quyết: ý mình"
function sCost(g, t, u0) {
  bg(g, t, 's3', { dots: 1, floor: '#4FC79C' });
  const a = pop(t, u0, .3, 1.5);
  g.save(); g.translate(CX, 547); g.scale(a, a); g.translate(-CX, -547);
  rrect(g, 180, 345, 720, 404, 40, C.cream, { sw: 10, sh: 14 }); rrect(g, 204, 365, 672, 10, 5, C.green, { sw: 0 });
  txt(g, 'Cái giá phải trả', CX, 432, { px: 54, fill: C.ol, sw: 0, id: 'cost:title', grp: 'board' });
  g.restore();
  const rows = [['Gọi qua mạng: có thể lỗi', S.b3_goi, C.red], ['Dữ liệu khó nhất quán', S.b3_dulieu, C.orange], ['Vận hành nhiều thành phần', S.b3_vanhanh, C.blue], ['Log rải khắp nơi', S.b3_log, C.purple]];
  rows.forEach(([s, t0, col], i) => {
    const p = pop(t, t0, .25, 1.6); if (p <= 0) return; const y = 512 + i * 58;
    g.save(); g.translate(CX, y); g.scale(p, p); circle(g, -296, -4, 14, col, { sw: 5 }); txt(g, s, 0, 12, { px: 40, fill: C.ol, sw: 0, wt: 700, id: 'cost:' + i, grp: 'board' }); g.restore();
  });
  plate(g, 'Phán quyết: ý mình', CX, 825, t, S.b3_phanquyet, { px: 38, fill: C.yellow, id: 'cost:ymm' });
  stagePair(g, t, u0, { drop: false, tags: true, sweat: t > S.b3_gia ? 1 : 0, face: null });
}

// S4 — Vòng 1: "đỡ nhịp" — xung dây đến dồn dập, đội mới hoảng
function r1(g, t, u0) {
  bg(g, t, 's4', { floor: '#5EA9DE' });
  const v = V[0];
  roundCard(g, t, u0, 'Vòng 1: Vận hành', 'Chưa quen hệ phân tán', C.blue, { id: 'r1', subAt: S.b4_doi });
  const ex = popOut(t, v - .3, .2);
  if (ex > 0) {
    const xs = [315, 465, 615, 765], FY = 760;
    g.save(); g.translate(CX, FY - 70); g.scale(ex, ex); g.translate(-CX, -(FY - 70));
    xs.slice(0, 3).forEach((x, i) => cable(g, [[x + 40, FY - 60], [xs[i + 1] - 40, FY - 60]], C.white, 8));
    xs.forEach((x, i) => squadBean(g, x, FY - hop(t, BEAT, 8, (i * .5) % 1) * 0 + 0, .5, t, i, { grp: 'svc', h: 8 }));
    // xung: nhanh dần (nốt đen → móc đơn → móc kép)
    const rate = t < S.b4_tailieu ? 1 : t < S.b4_neu ? 2 : 4;
    xs.slice(0, 3).forEach((x, i) => { const base = u0 + 1.0, ph = ((t - base) * rate + i * .33) % 1; if (t > base) pulse(g, [[x + 40, FY - 60], [xs[i + 1] - 40, FY - 60]], ph, i % 2 ? C.yellow : C.pink, 10); });
    g.restore();
  }
  const panic = t > S.b4_tailieu ? 1 : 0;
  propPackage(g, 290, FEET, 1.05, t); propMonitor(g, 790, FEET, 1.0, t);
  bean(g, CX, FEET - hop(t, BEAT, 10), .88, { color: C.pink, acc: 'cap', accCol: C.green, face: t < v ? 'swirl' : 'x', sweat: t < v ? t * 3 : 0, id: 'team', grp: 'team', open: t > v ? 1 : 0, hey: panic ? .5 + .5 * Math.sin(t * 12) ** 2 : 0 });
  const tag = plate(g, 'Nguồn: Azure Architecture Center', CX, 1234, t, S.b4_tailieu, { px: 30, id: 'r1:src', fill: C.cream });
  verdictBlock(g, t, v, 'Chưa nên!', 'Ý MÌNH', { fill: C.pink });
}
// con dấu + từ phán quyết dùng chung
function verdictBlock(g, t, v, word, mark, o = {}) {
  const { fill = C.pink, px = 118, stampCol = C.red, lines = null, y = 680, sx = 782, sy = 752 } = o;
  const vv = v;
  judge(g, lines || word, CX, y, t, vv, { px, fill, id: 'v:' + word });
  stamp(g, mark, sx, sy, t, vv + .25, { px: 36, col: stampCol, id: 'v:mark:' + mark });
}

// S5 — Vòng 2: sân khấu chia hai nửa
function r2(g, t, u0) {
  bg(g, t, 's5', { dots: 1 }); const v = V[1];
  roundCard(g, t, u0, 'Vòng 2: Ranh giới', 'Chưa hiểu rõ nghiệp vụ', C.green, { id: 'r2', subAt: S.b5_chuahieu });
  const pl = plate(g, 'Ranh giới dễ lệch', CX, 660, t, S.b5_ranhgioi, { px: 42, id: 'r2:wall', out: Math.max(0, v - .35 - S.b5_ranhgioi) });
  // panel A: Microservices (tường lệch), panel B: Monolith (một mũi tên ngắn)
  const pa = [184, 800, 698, 210], pb = [184, 1026, 698, 206];
  rrect(g, pa[0], pa[1], pa[2], pa[3], 30, '#EFFFD0', { sw: 8, sh: 10 }); rrect(g, pb[0], pb[1], pb[2], pb[3], 30, '#EFFFD0', { sw: 8, sh: 10 });
  E.reg(g, 'panelA', 'panelA', 'art', pa[0], pa[1], pa[0] + pa[2], pa[1] + pa[3]); E.reg(g, 'panelB', 'panelB', 'art', pb[0], pb[1], pb[0] + pb[2], pb[1] + pb[3]);
  // A
  g.save(); solid(g, g2 => { g2.beginPath(); g2.moveTo(530, pa[1] + 14); g2.lineTo(566, pa[1] + 14); g2.lineTo(574, pa[1] + pa[3] - 14); g2.lineTo(538, pa[1] + pa[3] - 14); g2.closePath(); }, C.gray, { sw: 6 }); g.restore();
  const ya = pa[1] + pa[3] - 14;
  squadBean(g, 372, ya - hop(t, BEAT, 8), .5, t, 0, { grp: 'panelA', h: 0 }); squadBean(g, 724, ya - hop(t, BEAT, 8, .5), .5, t, 1, { grp: 'panelA', h: 0, face: t > S.b5_khohon ? 'x' : null });
  // sao "chức năng": thử chuyển 3 lần rồi kẹt
  const cyc = (t - (u0 + 1.0)) / BEAT, k = Math.floor(cyc), f = cyc - k; const sy = ya - 100;
  if (cyc >= 0) { const stuck = k >= 3; const dx = stuck ? 112 : ei(Math.min(f * 1.6, 1)) * 112 - (f > .62 ? (f - .62) / .38 * 112 : 0); const sx = 430 + dx; const wob2 = stuck ? wob(t, u0 + 1.0 + 3 * BEAT, .25) : 0;
    g.save(); g.translate(sx, sy); g.scale(1 + wob2, 1 - wob2); solid(g, g2 => E.star(g2, 0, 0, 5, 30, 14), C.yellow, { sw: 6 }); g.restore(); E.reg(g, 'tokenA', 'panelA', 'art', sx - 34, sy - 34, sx + 34, sy + 34);
    if (stuck) { g.save(); E.ink(g, 10); g.strokeStyle = C.red; E.cross(CX + 8, sy - 54, 1.5)(g); g.stroke(); g.restore(); } }
  // B
  const yb = pb[1] + pb[3] - 12; block(g, 330, yb - hop(t, BEAT, 6), .4, { id: 'monolithB', grp: 'panelB', cells: 1 });
  const cyc2 = (t - (u0 + 1.0)) / (2 * BEAT), k2 = Math.floor(cyc2), f2 = cyc2 - k2; const sx2 = 420 + eo(Math.min(1, f2 * 1.8)) * 120, sy2 = yb - 70;
  if (cyc2 >= 0) { line(g, [[400, sy2 + 40], [560, sy2 + 40]], C.ol, 8); solid(g, g2 => { g2.beginPath(); g2.moveTo(584, sy2 + 40); g2.lineTo(556, sy2 + 22); g2.lineTo(556, sy2 + 58); g2.closePath(); }, C.ol, { sw: 3 });
    g.save(); g.translate(sx2, sy2); solid(g, g2 => E.star(g2, 0, 0, 5, 30, 14), C.yellow, { sw: 6 }); g.restore(); E.reg(g, 'tokenB', 'panelB', 'art', sx2 - 34, sy2 - 34, sx2 + 34, sy2 + 34); }
  solid(g, RR(660, yb - 100, 150, 100, 18), 'rgba(0,0,0,0)', { sw: 5, noStroke: false }); // khung đích
  g.save(); g.setLineDash([12, 10]); E.ink(g, 6); g.strokeStyle = C.ol; g.beginPath(); g.roundRect(660, yb - 100, 150, 100, 18); g.stroke(); g.restore();
  E.reg(g, 'targetB', 'panelB', 'art', 656, yb - 104, 814, yb + 4);
  verdictBlock(g, t, v, 'Chưa nên!', 'Ý MÌNH', { fill: C.pink, sy: 745 });
}

// S6 — Vòng 3: quả trứng "sản phẩm mới", khán giả chưa có
function r3(g, t, u0) {
  bg(g, t, 's6', { rays: 640, floor: '#8F78E0' }); const vv = V[2];
  roundCard(g, t, u0, 'Vòng 3: Sản phẩm mới', 'Ý kiến, chưa đồng thuận', C.purple, { id: 'r3', subAt: S.b6_ykien });
  // khán giả ma: nét đứt
  [-100, 0, 100].forEach((dx, i) => { g.save(); g.globalAlpha *= .7; g.setLineDash([10, 8]); const y = 930 + Math.sin(t * 2 + i) * 4; g.translate(CX + dx, y); g.scale(.32, .32); g.strokeStyle = C.white; g.lineWidth = 10; g.stroke(new Path2D('M -80 -20 C -88 -112 -52 -172 0 -172 C 52 -172 88 -112 80 -20 C 72 -2 -72 -2 -80 -20 Z')); g.restore(); E.reg(g, 'ghost' + i, 'ghosts', 'art', CX + dx - 28, y - 56, CX + dx + 28, y); });
  // trứng
  const wb = wob(t, Math.floor(t / BEAT) * BEAT, .08, .3), tilt = Math.sin(t * 3) * 3 + wb * 40;
  g.save(); g.translate(CX, 1140); g.rotate(deg(tilt)); solid(g, ELL(0, -78, 62, 80), C.cream, { sw: 8, sh: 8 }); [[-20, -108, 10], [24, -70, 12], [-8, -40, 9]].forEach(([x, y, r]) => circle(g, x, y, r, C.blue, { sw: 0, noStroke: true })); g.restore();
  rrect(g, CX - 90, 1146, 180, 28, 8, C.gray, { sw: 6 }); E.reg(g, 'egg', 'egg', 'art', CX - 94, 1052, CX + 94, 1176);
  block(g, 290, FEET - hop(t, BEAT, 10), .72, { id: 'monolith', grp: 'monolith', cells: 1, hey: t > S.b6_monolith ? .6 : 0, face: t > S.b6_monolith ? 'up' : null });
  const ref = t > S.b6_fowler;
  if (ref) bean(g, 800, FEET - hop(t, BEAT, 8, .5), .74, { color: C.orange, acc: 'hat', accCol: C.blue, armL: 20, armR: 130 + 12 * Math.sin(t * 6), id: 'ref', grp: 'ref', open: t > S.b6_monolith ? 1 : 0 });
  verdictBlock(g, t, vv, '', 'Ý KIẾN', { lines: ['Theo Fowler:', 'monolith trước'], px: 82, fill: C.yellow, stampCol: C.purpleD, y: 676, sx: 790, sy: 786 });
}

// S7 — Vòng 4: cả đàn đồng bộ (bước ngoặt, xanh)
function r4(g, t, u0) {
  bg(g, t, 's7', { dots: 1, floor: '#2B8F88' }); const v = V[3];
  roundCard(g, t, u0, 'Vòng 4: Domain phức tạp', 'Thay đổi thường xuyên', C.lime, { id: 'r4', titlePx: 60, subAt: S.b7_thaydoi });
  plate(g, 'Đủ năng lực vận hành', CX, 655, t, S.b7_doidu, { px: 42, id: 'r4:ops', out: Math.max(0, snap8(v) - .35 - S.b7_doidu) });
  const sync = Math.floor(t / .25), up = (sync % 2) === 0, f = (t % .25) / .25;
  const pose = (i) => ({ hey: up ? 1 - f * .3 : .35 + f * .6, open: up ? .8 : .1, face: 'up' });
  const back = [410, 540, 670], front = [345, 475, 605, 735];
  back.forEach((x, i) => squadBean(g, x, FEET - 82 - hop(t, G8, 14), .62, t, i + 4, { ...pose(i), h: 0, grp: 'sq4' }));
  front.forEach((x, i) => squadBean(g, x, FEET - hop(t, G8, 14), .62, t, i, { ...pose(i), h: 0, grp: 'sq4' }));
  verdictBlock(g, t, v, 'Nên cân nhắc!', 'Ý MÌNH', { fill: C.lime, px: 92 });
}

// S8 — Vòng thưởng: nhịp chậm (half-time), Monolith chia ngăn
function bonus(g, t, u0) {
  bg(g, t, 's8', { rays: 600, floor: '#1B1B3A' });
  plate(g, 'Vòng thưởng', CX, 288, t, u0, { px: 40, fill: C.yellow, id: 'bonus:tag' });
  roundCard(g, t, u0, 'Chưa chắc thì sao?', 'Monolith chia module rõ', C.yellow, { id: 'bonus', subAt: S.b8_fowler });
  plate(g, 'Không hứa tách sau dễ', CX, 640, t, S.b8_khongdb, { px: 40, id: 'bonus:no' });
  const pt = plate(g, 'tách sau = dễ?', CX, 752, t, S.b8_tachsau, { px: 40, id: 'bonus:tag2', fill: C.white });
  if (pt) { const p = seg(t, S.b8_tachsau + .5, S.b8_tachsau + .8); if (p > 0) { const tx0 = CX - (pt.w - 60) / 2, xa = tx0 + tw(g, 'tách sau = ', 40) + 10, xb = CX + (pt.w - 60) / 2 + 2, ya = 752 - 24, yb2 = 752 + 24;   // gạch chéo chỉ qua "dễ?", chừa "tách sau =" đọc được, nằm trong tấm
    g.save(); E.ink(g, 9); g.strokeStyle = C.red; g.beginPath(); g.moveTo(xa, ya); g.lineTo(lerp(xa, xb, p), lerp(ya, yb2, p)); g.stroke(); g.restore(); } }
  const H2 = 1.0;   // half-time: hop mỗi 2 phách
  block(g, CX, FEET - hop(t, H2, 12), 1.05, { id: 'monolith', grp: 'monolith', cells: 1, face: t > S.b8_monolith ? 'up' : null });
  // module (khối màu) vào ngăn bụng theo móc đơn
  const cols = [C.green, C.orange, C.pink, C.yellow, C.sky, C.lime], s = 1.05, y0 = FEET - hop(t, H2, 12);
  cols.forEach((col, i) => { const ti = S.b8_module + i * G8; const p = pop(t, ti, .2, 2.2); if (p <= 0) return; const cx = CX + (-47 + 47 * (i % 3)) * s, cy = y0 + (-92 + 39 * Math.floor(i / 3)) * s; g.save(); g.translate(cx, cy); g.scale(p, p); solid(g, RR(-15, -15, 30, 30, 6), col, { sw: 4 }); g.restore(); });
}

// S9 — bảng phiếu bốn vòng + câu chốt
function finale(g, t, u0) {
  bg(g, t, 's9', { dots: 1, floor: '#E66E96' });
  const sc = 1 - ss(seg(t, u0, u0 + .66)); g.save(); g.translate(0, 560 * sc * (1 - 0));
  const tiles = [['Vòng 1', ['Chưa nên!'], C.pink], ['Vòng 2', ['Chưa nên!'], C.pink], ['Vòng 3', ['Theo Fowler:', 'monolith trước'], C.yellow], ['Vòng 4', ['Nên cân nhắc!'], C.lime]];
  tiles.forEach(([lab, L, col], i) => {
    const x = 180 + (i % 2) * 374, y = 355 + Math.floor(i / 2) * 170, p = pop(t, S.b9_tailieu + i * BEAT * .5 * 0 + i * BEAT, .25, 1.6); const a = i < 0 ? 1 : p;
    g.save(); g.translate(x + 173, y + 75); g.scale(Math.max(a, 0.0001), Math.max(a, 0.0001));
    rrect(g, -173, -75, 346, 150, 30, a > 0 ? col : C.cream, { sw: 8, sh: 10 });
    txt(g, lab, 0, -38, { px: 31, fill: C.ol, sw: 0, id: 'tile:' + lab, grp: 'tile' + i });
    L.forEach((s, j) => txt(g, s, 0, (L.length === 1 ? 32 : 6 + 42 * j), { px: L.length === 1 ? 52 : 38, fill: C.ol, sw: 0, id: 'tile:' + lab + ':' + j, grp: 'tile' + i }));
    g.restore(); E.reg(g, 'tileart' + i, 'tile' + i, 'art', x, y, x + 346, y + 150);
  });
  g.restore();
  const outP = popOut(t, S.b9_theomink - .6, .2);
  if (outP > 0) {
    const lines = [['Mỗi service đơn giản hơn,', S.b9_moi, 764], ['cả hệ thống phức tạp hơn', S.b9_cahe, 866]];
    lines.forEach(([s, t0, y]) => { g.save(); g.globalAlpha *= outP; plate(g, s, CX, y, t, t0, { px: 42, id: 'fin:' + s, out: 99 }); g.restore(); });
    const p3 = pop(t, S.b9_soVoi, .25, 1.6) * outP; if (p3 > 0) { g.save(); g.translate(CX, 980); g.scale(p3, p3); rrect(g, -190, -52, 380, 104, 22, C.cream, { sw: 6, sh: 8 }); txt(g, '(so với monolith', 0, -4, { px: 38, fill: C.ol, sw: 0, id: 'fin:so1', grp: 'fin:so' }); txt(g, 'tương đương)', 0, 40, { px: 38, fill: C.ol, sw: 0, id: 'fin:so2', grp: 'fin:so' }); g.restore(); }
  }
  const tc = snap8(S.b9_dungcho);
  const c1 = pop(t, tc, .3, 1.9); if (c1 > 0) { g.save(); g.translate(CX, 822); g.scale(c1, c1); [['Đúng chỗ thì tốt,', -48], ['sai chỗ thì đắt', 48]].forEach(([s, y], i) => txt(g, s, 0, y + 24, { px: 72, fill: C.white, sw: 12, sh: 7, id: 'fin:c' + i, grp: 'fin:c' })); g.restore(); }
  stamp(g, 'Ý MÌNH', 772, 953, t, tc + .5, { px: 36, id: 'fin:mark', grp: 'fin:mark' });
  plate(g, 'Hệ của bạn ở vòng mấy?', CX, 1068, t, S.b9_saicho + .9, { px: 44, fill: C.yellow, id: 'fin:q' });
  plate(g, 'Nguồn: Azure Architecture Center; M. Fowler', CX, 296, t, S.b9_tailieu, { px: 30, id: 'fin:src' });
  // thí sinh nhỏ ở đáy
  const bo = 900 * (1 - ss(seg(t, u0, u0 + .66)));
  block(g, 330, 1270 + bo - hop(t, BEAT, 6), .46, { id: 'monolith', grp: 'monolith', cells: 1, noreg: false });
  [0, 1, 2, 3].forEach(i => squadBean(g, [690, 750, 810, 870][i], 1270 + bo - hop(t, BEAT, 6, i * .25), .4, t, i, { grp: 'sq9', h: 0 }));
}

// S10 — màn hạ xuống, câu outro
function outro(g, t, u0) {
  bg(g, t, 's10', { rays: 800 }); const col = '#E5484D', dk = '#C93A40';
  const el = t - u0, ST = [.4, .75, 1], k = clamp(Math.floor(el / G8), 0, 3);
  const hh = el < 0 ? 0 : k >= 3 ? H + 40 : lerp(k ? ST[k - 1] : 0, ST[k], ei(clamp((el - k * G8) / (G8 * .8)))) * (H + 40);
  g.save(); g.fillStyle = col; g.fillRect(-60, -60, W + 120, hh + 60); g.fillStyle = dk;
  for (let i = 0; i < 9; i++) g.fillRect(i * 135 - 20, -60, 70, hh + 60);
  g.fillStyle = C.ol; g.fillRect(-60, hh - 6, W + 120, 14);
  for (let i = 0; i < 9; i++) { g.beginPath(); g.arc(i * 135 + 47, hh + 6, 26, 0, Math.PI); g.fillStyle = col; g.fill(); }
  g.restore();
  const a = pop(t, u0 + .75, .3, 1.5);
  if (a > 0) { g.save(); g.translate(CX, 930); g.scale(a, a); rrect(g, -350, -190, 700, 380, 44, C.cream, { sw: 10, sh: 14 });
    txt(g, 'Follow kênh và ấn thích', 0, -54, { px: 56, fill: C.ol, sw: 0, id: 'outro:1', grp: 'outro' }); txt(g, 'để không bỏ lỡ video mới!', 0, 22, { px: 56, fill: C.ol, sw: 0, id: 'outro:2', grp: 'outro' });
    txt(g, 'Giọng đọc tạo bằng TTS (AI)', 0, 126, { px: 34, fill: C.ol, sw: 0, wt: 700, id: 'outro:tts', grp: 'outro' }); g.restore(); }
}

// ───────── dựng phim ─────────
const scenes = () => [['s1', sHook], ['s2', sIntro], ['s3', sCost], ['s4', r1], ['s5', r2], ['s6', r3], ['s7', r4], ['s8', bonus], ['s9', finale], ['s10', outro]];
export function renderFilm(g, t, o = {}) {
  E.beginFrame(); g.setTransform(1, 0, 0, 1, 0, 0);
  const sc = scenes(); let k = 0; while (k + 1 < sc.length && t >= SC[sc[k + 1][0]] - 1e-6) k++;
  const [id, f] = sc[k], u0 = SC[id];
  g.save(); const p = o.nopunch ? 0 : punchAt(t); g.translate(CX, H / 2); g.scale(1 + p, 1 + p); g.translate(-CX, -H / 2);
  f(g, t, u0);
  g.restore(); g.setTransform(1, 0, 0, 1, 0, 0);
  if (k >= 2 && k <= 6 && t >= S.b3_bon) tracker(g, t, k === 2 ? 0 : k - 2);   // ngoài punch: ô không bị đẩy lên khỏi y=250 (QA lần 1)
  if (!o.nosub) subtitle(g, t);
  if (k > 0) E.flash(g, 1 - (t - u0) / .09);
  const fo = seg(t, T.dur - .5, T.dur); if (fo > 0) { g.fillStyle = `rgba(27,27,27,${fo})`; g.fillRect(0, 0, W, H); }
}

// ───────── sự kiện âm thanh (mix.py đọc events.json) và punch ─────────
function buildEvents() {
  EVS.length = 0; PUN.length = 0;
  const s = SC;
  // cắt cảnh: jingle vào trước 0,25 s (J-cut), loé
  ['s2', 's3', 's4', 's5', 's6', 's7', 's8', 's9', 's10'].forEach(id => { ev(s[id], 'cut', { scene: id }); punch(s[id], .02); });
  // S1: xung dây, ô lỗi nhảy
  for (let t = .25; t < s.s2 - .3; t += .25) { ev(t, 'pip', { f: 520 + 140 * ((t / .25) % 5), v: .5 }); if (((t / .25) | 0) % 4 === 0) punch(t, .008); }
  for (let t = 0; t < s.s2 - .3; t += 1) ev(t + .5, 'buzz', { v: .35 });
  ev(S.b1_goi, 'whoosh'); punch(S.b1_goi, .015);
  // S2
  ev(s.s2 + .5, 'land'); [1, 1.5, 2, 2.5].forEach(d => ev(s.s2 + d, 'land', { v: .6 }));
  ev(S.b2_goi, 'pop', { f: 700 }); ev(S.b2_trienkhai, 'ding', { f: 1047 });
  // S3
  ev(S.b3_gia, 'pop', { f: 600 }); [S.b3_goi, S.b3_dulieu, S.b3_vanhanh, S.b3_log].forEach((t, i) => { ev(t, 'type'); ev(t, 'pip', { f: 560 + 90 * i }); });
  [0, 1, 2, 3].forEach(i => { ev(S.b3_bon + i * BEAT, 'ding', { f: 523 * Math.pow(2, [0, 4, 7, 12][i] / 12) }); punch(S.b3_bon + i * BEAT, .012); });
  ev(S.b3_phanquyet, 'stamp', { v: .6 });
  // S4–S7: thẻ vòng (pop), xung, phán quyết
  [['buzz', 's4'], ['buzz', 's5'], ['wobble', 's6'], ['ding', 's7']].forEach(([ty, sid], i) => {
    const v = V[i]; ev(s[sid], 'pop', { f: 800 }); ev(v, 'slam', { v: .75 }); ev(v, ty, { f: 880, v: ty === 'buzz' ? .45 : 1 }); punch(v, ty === 'ding' ? .045 : .035); ev(v + .25, 'stamp');
  });
  for (let t = s.s4 + 1; t < S.b4_chuanen - .3; t += (t < S.b4_tailieu ? 1 : t < S.b4_neu ? .5 : .25)) ev(t, 'pip', { f: 600 + 40 * ((t * 7) % 5), v: .5 });
  for (let k = 0; k < 4; k++) { const t = s.s5 + 1 + k * BEAT; ev(t + .35, k < 3 ? 'thump' : 'buzz'); punch(t + .35, .012); }
  for (let t = s.s7; t < S.b7_nencannhac; t += .25) if (((t - s.s7) / .25 | 0) % 2 === 0) ev(t, 'stomp', { v: .3 });
  // S8: half-time, module vào ngăn, gạch chéo
  for (let i = 0; i < 6; i++) ev(S.b8_module + i * .25, 'click', { f: 700 + 80 * i });
  ev(S.b8_tachsau + .5, 'swipe'); ev(S.b8_tachsau + .85, 'buzz', { v: .4 });
  // S9: tile, chữ chốt
  for (let i = 0; i < 4; i++) ev(S.b9_tailieu + i * BEAT, 'pip', { f: 523 * Math.pow(2, [0, 4, 7, 12][i] / 12) });
  ev(S.b9_dungcho, 'ding', { f: 1047 }); ev(snap8(S.b9_dungcho) + .5, 'stamp'); punch(snap8(S.b9_dungcho), .03);
  ev(s.s10 + .75, 'curtain'); for (let k = 0; k < 3; k++) { ev(s.s10 + k * G8, 'thump', { v: .6 }); punch(s.s10 + k * G8, .015); }
  EVS.sort((a, b) => a.t - b.t);
}
export const buildEventsList = () => EVS;
export const subs = () => CUES.map(c => ({ t0: c.t0, t1: c.t1, text: c.text.replace(/ /g, ' ') }));
export const sceneTimes = () => SC;
