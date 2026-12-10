// film.js — EXP-05 "Một cache key sai khiến người dùng thấy nhầm dữ liệu" (Lemo-Opuscar · visual-investigation · 1080×1920 · 24 fps)
// render(t) thuần theo t; mọi mốc từ timeline.json (K, Whisper); chuỗi log/code từ onscreen.json (research/code/onscreen_exp05.py, có assert).
// Không footage, không ảnh, không đồng hồ sự kiện. Một màu nhấn #FF4A2E chỉ để chỉ. Cờ "Tình huống giả định / mô phỏng" hiện suốt.
import { W, H, CX, C, S, clamp, lerp, seg, eo, eio, FONT, init, loadFonts, ink, T, path, ring, cross, tickBox, rr, frame, paperCard, tag, chip, block, hatch, dots, flash, adv, hlSub, underline } from './engine.js';
const cv = document.getElementById('c'); init(cv); const g = S.g;
const [TL, ON] = await Promise.all([fetch('timeline.json').then(r => r.json()), fetch('onscreen.json').then(r => r.json())]);
const K = TL.K, DUR = TL.dur; await loadFonts();
// ───────── chữ trên hình (T01–T23 của storyboard) ─────────
const TX = {
  flag: 'Tình huống giả định / mô phỏng', title: ['Một cache key sai khiến', 'người dùng thấy', 'nhầm dữ liệu'], email: 'alice@example.com',
  tag: 'RFC 9111', min: 'key tối thiểu = method + URL', vary: 'Vary: Accept-Language', bobvi: 'Bob (vi) nhận trang của Alice',
  cc: [['private', '→ cache dùng chung: không lưu', null], ['no-cache', '≠ không cache (phải kiểm tra lại)', null], ['no-store', '→ không lưu, nhưng không đủ', 'để bảo đảm riêng tư']],
  fix: 'key = (path, user_id)', cost: 'Cái giá: trúng cache ít hơn',
  op: 'Theo quan điểm của mình:', op1: 'cache phần dùng chung ·', op2: 'lấy riêng phần cá nhân', zS: 'dùng chung', zP: 'cá nhân', mdn: 'MDN: private cho nội dung cá nhân hoá',
  t1: ['Test: 2 người dùng ·', 'cùng URL · kể cả khi warm cache'], t2: ['Nghi ngờ lộ dữ liệu:', 'xoá cache, rà key và header'], rec: 'khuyến nghị', tts: 'Giọng đọc tạo bằng TTS (AI)',
};
const NB = ' ';
const fit = (lines, max, maxW, w, f = 'sans') => { let s = max; while (s > 28 && Math.max(...lines.map(l => ink(l, f === 'mono' ? FONT.mono(w, s) : FONT.sans(w, s), f === 'mono' ? .5 : 0).w)) > maxW) s -= 2; return s; };
const mid = (m) => (m.asc - m.desc) / 2;
const FADE_ = 0.08;
const cut = n => K['cut' + n];
const CUTS = [0, cut(2), cut(3), cut(4), cut(5), cut(6), cut(7), cut(8), cut(9)];
const FLASH_AT = [...CUTS.slice(1), K.cut6b];
const sceneAt = t => { let i = 0; CUTS.forEach((c, k) => { if (t >= c - 1e-9) i = k; }); return i; };
const flagChip = () => chip(CX, 300, TX.flag, -1e9, { paper: true, f: 'sans', w: 700, size: 30, id: 'assumed', grp: 'assumed' });
// tiêu đề cảnh: một dòng căn tâm
const head = (s, y, t0, id, size = 52) => T({ s, x: CX, y, size: fit([s], size, 720, 700), w: 700, t0, id, grp: 'head' });
// ── 1: hook ──
function req(y0, who, line, email, t0, id, hlK) {
  const fx = 180, fw = 720, fh = 250; frame(fx, y0, fw, fh);
  const font = FONT.mono(400, 32), L = [line, email], bw = Math.max(...L.map(l => ink(l, font, .5).w)), left = CX - bw / 2, ys = [y0 + 108, y0 + 182];
  block(L, CX, ys[0], 74, 32, 'mono', { id: id + 'b', grp: 'blk' });
  L.forEach((s, i) => T({ s, x: left, y: ys[i], size: 32, f: 'mono', al: 'l', t0, id: id + i, grp: 'row', u: false, noctr: true }));
  if (hlK > 0) { hlSub({ s: line, left, y: ys[0], size: 32, f: 'mono', w: 400, i0: line.indexOf('->') + 3, i1: line.length, k: hlK }); hlSub({ s: email, left, y: ys[1], size: 32, f: 'mono', w: 400, i0: 0, i1: email.length, k: clamp(hlK * 1.2 - .1) }); }
}
function sc1() {
  const t = S.now, ts = fit(TX.title, 54, 700, 700), p = Math.round(ts * 1.32);
  TX.title.forEach((s, i) => T({ s, x: CX, y: 440 + i * p, size: ts, w: 700, id: 'ti' + i, grp: 'title' }));
  req(660, 'alice', ON.hook[0], TX.email, -1e9, 'ra');
  req(950, 'bob', ON.hook[1], TX.email, -1e9, 'rb', seg(t, K.b1_thay, K.b1_thay + .6));
}
// ── 2: log ──
function sc2() {
  const t = S.now; const rows = ON.badLog, font = FONT.mono(400, 40);
  head(ON.badHead, 450, cut(2), 'h2');
  const bw = Math.max(...rows.map(r => ink(r.s, font, .5).w)), left = CX - bw / 2, y0 = 640, pitch = 120, tms = [K.b2_bon, K.b2_bon + .3, K.b2_bon + .6, K.b2_bon + .9];
  block(rows.map(r => r.s), CX, y0, pitch, 40, 'mono', { id: 'log', grp: 'blk' });
  rows.forEach((r, i) => {
    const y = y0 + i * pitch; if (i) { g.save(); g.fillStyle = C.line; g.fillRect(180, y - 70, 720, 1); g.restore(); }
    T({ s: r.s, x: left, y, size: 40, f: 'mono', al: 'l', t0: tms[i], id: 'lg' + i, grp: 'row', u: false, noctr: true });
    if (r.bad) { const k = seg(t, K.b2_hai + (i > 1 ? .5 : 0), K.b2_hai + (i > 1 ? .5 : 0) + .4); hlSub({ s: r.s, left, y, size: 40, f: 'mono', w: 400, i0: r.s.indexOf('SAI'), i1: r.s.length, k }); cross(left - 56, y - 14, 17, seg(t, K.b2_bob + (i > 1 ? .4 : 0), K.b2_bob + (i > 1 ? .4 : 0) + .35), C.acc, 6); }
  });
}
// ── 3: một key, một mục ──
function box(x, y, w, h, s, t0, id, o = {}) {
  if (S.now < t0) return; const a = clamp((S.now - t0) / FADE_); g.save(); g.globalAlpha = a; frame(x, y, w, h, { col: o.col || C.dim, lw: o.lw || 2 }); g.restore();
  const f = o.f || 'mono', sz = fit([s], o.size || 40, w - 30, f === 'mono' ? 600 : 700, f), m = ink(s, f === 'mono' ? FONT.mono(600, sz) : FONT.sans(700, sz), f === 'mono' ? .5 : 0);
  return T({ s, x: x + w / 2, y: y + h / 2 + mid(m), size: sz, f, w: f === 'mono' ? 600 : 700, t0, id, grp: 'blk' });
}
function sc3() {
  const t = S.now, cy = 440, ay = 405, kx = 180, kw = 720, ky = 640, kh = 110, my = 840, dy = 1040;
  chip(CX - 170, cy, 'alice', K.b3_alice - .1, { size: 32, id: 'ca', grp: 'chip', col: C.dim }); chip(CX + 170, cy, 'bob', K.b3_alice + .3, { size: 32, id: 'cb', grp: 'chip', col: C.dim });
  path([[CX - 170, cy + 36], [CX - 90, ky - 6]], C.text, 3.5, seg(t, K.b3_alice + .1, K.b3_alice + .5), { head: 12 }); path([[CX + 170, cy + 36], [CX + 90, ky - 6]], C.text, 3.5, seg(t, K.b3_alice + .5, K.b3_alice + .9), { head: 12 });
  const r = box(kx + 90, ky, 540, kh, 'key = "/profile"', cut(3) + .1, 'bk');
  if (r) hlSub({ s: 'key = "/profile"', left: r.left, y: ky + kh / 2 + mid(ink('key = "/profile"', FONT.mono(600, fit(['key = "/profile"'], 40, 510, 600, 'mono')), .5)), size: fit(['key = "/profile"'], 40, 510, 600, 'mono'), f: 'mono', w: 600, i0: 6, i1: 16, k: seg(t, K.b3_prof, K.b3_prof + .5) });
  path([[CX, ky + kh + 4], [CX, my - 6]], C.text, 3.5, seg(t, K.b3_trung, K.b3_trung + .4), { head: 12 });
  box(kx + 140, my, 440, kh, ON.badCache, K.b3_muc - .1, 'bm');
  path([[CX, my + kh + 4], [CX, dy - 6]], C.text, 3.5, seg(t, K.b3_db - .5, K.b3_db), { head: 12 });
  const lit = t >= K.b3_db; box(kx + 140, dy, 440, kh, ON.badDb, K.b3_db - .1, 'bd', lit ? { col: C.acc, lw: 3 } : {});
}
// ── 4: key tối thiểu + Vary ──
function sc4() {
  const t = S.now, y1 = 440, h1 = 150, y2 = 720, h2 = 150;
  tag(CX, y1 - 36, TX.tag, cut(4), 'tg4');
  const a = clamp((t - cut(4)) / FADE_); g.save(); g.globalAlpha = a; frame(180, y1, 720, h1, { col: C.dim, lw: 2 }); g.restore();
  const s1 = fit([TX.min], 38, 660, 700), m1 = ink(TX.min, FONT.sans(700, s1)); T({ s: TX.min, x: CX, y: y1 + h1 / 2 + mid(m1), size: s1, w: 700, t0: cut(4), id: 'min', grp: 'card' });
  path([[CX, y1 + h1 + 4], [CX, y2 - 6]], C.text, 3.5, seg(t, K.b4_vary - .4, K.b4_vary), { head: 12 });
  if (t >= K.b4_vary - .1) { const a2 = clamp((t - K.b4_vary + .1) / FADE_); g.save(); g.globalAlpha = a2; frame(180, y2, 720, h2, { col: C.dim, lw: 2 }); g.restore();
    const m2 = ink(TX.vary, FONT.mono(600, 38), .5); const r = T({ s: TX.vary, x: CX, y: y2 + h2 / 2 + mid(m2), size: 38, f: 'mono', w: 600, t0: K.b4_vary - .1, id: 'vary', grp: 'card' });
    if (r) hlSub({ s: TX.vary, left: r.left, y: y2 + h2 / 2 + mid(m2), size: 38, f: 'mono', w: 600, i0: 6, i1: TX.vary.length, k: seg(t, K.b4_lang, K.b4_lang + .5) }); }
  if (t >= K.b4_hai) { const y3 = 1040, s3 = fit([TX.bobvi], 38, 600, 700), m3 = ink(TX.bobvi, FONT.sans(700, s3)), left = CX - m3.w / 2;
    path([[CX, y2 + h2 + 4], [CX, y3 - 58]], C.acc, 3, seg(t, K.b4_hai - .1, K.b4_hai + .3), { dash: [10, 8], head: 12 });
    T({ s: TX.bobvi, x: CX, y: y3, size: s3, w: 700, t0: K.b4_hai, id: 'bobvi', grp: 'card' }); cross(left - 44, y3 - m3.asc / 2, 17, seg(t, K.b4_hai + .8, K.b4_hai + 1.15), C.acc, 6); }
}
// ── 5: Cache-Control ──
function sc5() {
  const t = S.now, ys = [350, 650, 950], h = 260, tms = [K.b5_private, K.b5_nocache, K.b5_nostore], mk = [K.b5_private, K.b5_nocache, K.b5_nostore];
  TX.cc.forEach(([d, l1, l2], i) => {
    const t0 = i === 0 ? cut(5) : tms[i] - .5, a = clamp((t - t0) / FADE_); if (t < t0) return; g.save(); g.globalAlpha = a; frame(180, ys[i], 720, h, { col: C.dim, lw: 2 }); g.restore();
    const md = ink(d, FONT.mono(600, 46), .5); const r = T({ s: d, x: CX, y: ys[i] + 76, size: 46, f: 'mono', w: 600, t0, id: 'd' + i, grp: 'card' });
    if (r) hlSub({ s: d, left: r.left, y: ys[i] + 76, size: 46, f: 'mono', w: 600, i0: 0, i1: d.length, k: seg(t, tms[i], tms[i] + .4) });
    T({ s: l1, x: CX, y: ys[i] + 150, size: 34, w: 700, t0: t0 + .1, id: 'l1' + i, grp: 'card' }); if (l2) T({ s: l2, x: CX, y: ys[i] + 204, size: 34, w: 700, t0: t0 + .1, id: 'l2' + i, grp: 'card' });
  });
  tag(CX, 1258, TX.tag, cut(5), 'tg5');
}
// ── 6: sửa key ──
function sc6() {
  const t = S.now, b = t >= K.cut6b, cf = FONT.mono(400, 36);
  head(TX.fix, 430, cut(6), 'fx', 48);
  if (!b) {
    const L = ON.code, fy = 520, fh = 420; frame(180, fy, 720, fh, { col: C.dim, lw: 2 });
    const bw = Math.max(...L.map(l => ink(l, cf, .5).w)), left = CX - bw / 2, ys = [fy + 80, fy + 155, fy + 260, fy + 335];
    block(L, CX, ys[0], 75, 36, 'mono', { id: 'code', grp: 'blk' });
    L.forEach((s, i) => T({ s, x: left, y: ys[i], size: 36, f: 'mono', al: 'l', col: i % 2 === 0 ? C.dim : C.text, t0: cut(6) + .15 + i * .25, id: 'cd' + i, grp: 'code', u: false, noctr: true }));
    const bad = L[1]; underline(left, left + ink(bad, cf, .5).w, ys[1] + 12, seg(t, K.b6_key, K.b6_key + .4), 4);
    const good = L[3]; hlSub({ s: good, left, y: ys[3], size: 36, f: 'mono', w: 400, i0: good.indexOf('('), i1: good.length, k: seg(t, K.b6_sua, K.b6_sua + .6) });
  } else {
    const rows = ON.goodLog, font = FONT.mono(400, 40), bw = Math.max(...rows.map(r => ink(r.s, font, .5).w)), left = CX - bw / 2, y0 = 590, pitch = 96;
    block(rows.map(r => r.s), CX, y0, pitch, 40, 'mono', { id: 'glog', grp: 'blk' });
    rows.forEach((r, i) => { const y = y0 + i * pitch; if (i) { g.save(); g.fillStyle = C.line; g.fillRect(180, y - 64, 720, 1); g.restore(); } T({ s: r.s, x: left, y, size: 40, f: 'mono', al: 'l', t0: K.cut6b + i * .2, id: 'gl' + i, grp: 'row', u: false, noctr: true }); });
    const yc = y0 + 4 * pitch + 20, sc = fit([ON.counts], 38, 700, 700), mc = ink(ON.counts, FONT.sans(700, sc)); const r = T({ s: ON.counts, x: CX, y: yc, size: sc, w: 700, t0: K.cut6b + .9, id: 'cnt', grp: 'card' });
    if (r) { const i0 = ON.counts.indexOf('0 lần sai'); hlSub({ s: ON.counts, left: r.left, y: yc, size: sc, f: 'sans', w: 700, i0, i1: ON.counts.length, k: seg(t, K.b6_khong - .1, K.b6_khong + .4) }); }
    chip(CX, yc + 110, TX.cost, K.b6_gia, { f: 'sans', w: 700, size: 32, id: 'cost', grp: 'chip', col: C.dim, tcol: C.text });
  }
}
// ── 7: ý kiến ──
function sc7() {
  const t = S.now, y0 = 390, h = 330; paperCard(180, y0, 720, h);
  chip(CX, y0 + 62, TX.op, cut(7), { size: 30, f: 'mono', w: 600, id: 'op', onPaper: true, tcol: C.ink, padX: 20, h: 50, grp: 'chip' });
  T({ s: TX.op1, x: CX, y: y0 + 178, size: fit([TX.op1, TX.op2], 44, 650, 700), w: 700, col: C.ink, t0: cut(7), id: 'o1', grp: 'op' }); T({ s: TX.op2, x: CX, y: y0 + 250, size: fit([TX.op1, TX.op2], 44, 650, 700), w: 700, col: C.ink, t0: cut(7), id: 'o2', grp: 'op' });
  const px = 300, pw = 480, a = clamp((t - K.b7_chung) / FADE_);
  if (t >= K.b7_chung - .05) { g.save(); g.globalAlpha = a; frame(px, 790, pw, 150, { col: C.dim, lw: 2 }); g.restore(); hatch(px + 4, 794, pw - 8, 142, C.faint, .35 * a, 14); const m = ink(TX.zS, FONT.sans(700, 36)); chip(CX, 865, TX.zS, K.b7_chung - .05, { f: 'sans', w: 700, size: 36, id: 'zs', grp: 'chip', col: C.dim }); }
  if (t >= K.b7_rieng - .05) { const a2 = clamp((t - K.b7_rieng) / FADE_); g.save(); g.globalAlpha = a2; frame(px, 980, pw, 150, { col: C.acc, lw: 3, fill: null, dash: [12, 9] }); g.restore(); chip(CX, 1055, TX.zP, K.b7_rieng - .05, { f: 'sans', w: 700, size: 36, id: 'zp', grp: 'chip', col: C.dim }); }
  tag(CX, 1220, TX.mdn, K.b7_mdn, 'mdn');
}
// ── 8: kiểm thử ──
function sc8() {
  const t = S.now, ys = [430, 760], hh = 270, items = [[TX.t1, K.cut8, null], [TX.t2, K.b8_nghi - .3, TX.rec]];
  items.forEach(([L, t0, chipS], i) => {
    if (t < t0) return; const y0 = ys[i], a = clamp((t - t0) / FADE_); g.save(); g.globalAlpha = a; frame(180, y0, 720, hh, { col: C.dim, lw: 2 }); g.restore();
    const font = FONT.sans(700, 36), bw = Math.max(...L.map(l => ink(l, font).w)), left = CX - bw / 2 + 28;
    g.save(); g.globalAlpha = a; g.strokeStyle = C.text; g.lineWidth = 3; g.strokeRect(left - 78, y0 + 100 - 4 + 8, 34, 34); g.restore();
    block(L, CX + 28, y0 + 128, 62, 36, 'sans', { w: 700, id: 'cl' + i, grp: 'blk' });
    L.forEach((s, j) => T({ s, x: left, y: y0 + 128 + j * 62, size: 36, w: 700, al: 'l', t0, id: 'ck' + i + j, grp: 'row', u: false, noctr: true }));
    if (chipS) chip(CX, y0 + hh - 4, chipS, t0 + .2, { f: 'mono', size: 30, w: 600, id: 'rec', grp: 'chip', col: C.acc });
  });
}
// ── 9: outro ──
function sc9() { g.save(); g.fillStyle = C.acc; g.fillRect(CX - 60, 896, 120, 8); g.restore(); T({ s: TX.tts, x: CX, y: 970, size: 36, w: 700, id: 'tts', grp: 'outro', t0: K.cut9 }); }
const SCENES = [sc1, sc2, sc3, sc4, sc5, sc6, sc7, sc8, sc9];
function SUB() {
  const c = TL.cues.filter(c => c.burn && S.now >= c.t0 && S.now < c.t1).pop(); if (!c) return;
  const lines = c.text.split('\n').map(l => l.replaceAll(NB, ' ')), pitch = 52, yL = 1420;
  lines.forEach((l, i) => T({ s: l, x: CX, y: yL - (lines.length - 1 - i) * pitch, size: 40, w: 700, shadow: true, t0: -1e9, id: 'sub' + i, grp: 'sub', col: C.text }));
}
function frameAt(t) {
  S.now = t; S.box = []; g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
  const i = sceneAt(t); SCENES[i](); flagChip(); SUB(); flash(t, FLASH_AT); return i;
}
window.DUR = DUR; window.TEXTS = t => { frameAt(t); return S.box; };
window.MOVING = t => FLASH_AT.some(c => t >= c && t < c + 4 / 24 + 1e-6);
window.render = t => { frameAt(t); };
// ───────── sự kiện âm thanh ─────────
const EV = []; const ev = (t, type, o = {}) => { if (t >= 0 && t < DUR) EV.push({ t: +t.toFixed(3), type, ...o }); };
(function build() {
  [...CUTS.slice(1), K.cut6b].forEach(c => ev(c + .02, 'paper'));
  ev(K.b1_bob, 'paper'); ev(K.b1_thay, 'pencil'); ev(K.b1_thay + .5, 'thump', { v: .6 });
  [0, .3, .6, .9].forEach(d => ev(K.b2_bon + d, 'pencil')); ev(K.b2_hai, 'pencil'); ev(K.b2_bob + .35, 'thump', { v: .7 });
  ev(K.b3_prof, 'pencil'); ev(K.b3_alice + .1, 'pencil'); ev(K.b3_alice + .5, 'pencil'); ev(K.b3_trung, 'pencil'); ev(K.b3_muc - .1, 'paper'); ev(K.b3_db - .1, 'paper'); ev(K.b3_db, 'thump', { v: .5 });
  ev(K.b4_vary - .4, 'pencil'); ev(K.b4_vary - .1, 'paper'); ev(K.b4_lang, 'pencil'); ev(K.b4_hai - .1, 'pencil'); ev(K.b4_hai + 1.15, 'thump', { v: .7 });
  [K.b5_private, K.b5_nocache, K.b5_nostore].forEach(x => { ev(x - .5, 'paper'); ev(x, 'pencil'); });
  [0, 1, 2, 3].forEach(i => ev(cut(6) + .15 + i * .25, 'key')); ev(K.b6_key, 'pencil'); ev(K.b6_sua, 'pencil'); ev(K.b6_sua + .6, 'vib', { p: 74 }); ev(K.b6_gia, 'paper');
  ev(K.b7_chung, 'paper'); ev(K.b7_rieng, 'pencil'); ev(K.b7_mdn, 'paper');
  ev(K.cut8 + .05, 'paper'); ev(K.b8_nghi - .3, 'paper'); ev(K.cut9 + .3, 'vib', { p: 69 });
})();
window.EV = EV; window.READY = true;
