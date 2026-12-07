// film.js — SEC-05 "Vì sao không được lưu password dạng plain text?" (Lemo-Opuscar · visual-investigation · 1080×1920 · 24 fps)
// render(t) thuần theo t; mọi mốc từ timeline.json (K, Whisper); chuỗi hex/code/ngày từ onscreen.json (research/code/onscreen_sec05.py, có assert).
// Không footage, không ảnh, không đồng hồ sự kiện. Một màu nhấn #FF4A2E chỉ để chỉ. Camera đứng yên; chỉ cắt cứng + chớp trắng, chỉ nét vẽ chạy dần.
import { W, H, CX, C, S, clamp, lerp, seg, eo, eio, FONT, init, loadFonts, ink, T, path, ring, cross, tickBox, rr, frame, paperCard, tag, chip, block, hatch, dots, flash, adv, hlSub, underline } from './engine.js';
const cv = document.getElementById('c'); init(cv); const g = S.g;
const [TL, ON] = await Promise.all([fetch('timeline.json').then(r => r.json()), fetch('onscreen.json').then(r => r.json())]);
const K = TL.K, DUR = TL.dur; await loadFonts();
// ───────── chữ trên hình (T01–T38 của storyboard; mỗi chuỗi một chỗ) ─────────
const TX = {
  title: ['Vì sao không lưu', 'password plain text?'], assumed: 'Ví dụ giả định', dbPlain: 'DB plain text',
  owaspTag: 'OWASP · Password Storage', owaspQ: 'Passwords should never be stored in plain text.', owaspHL: ['never', 'be', 'stored', 'in', 'plain', 'text'], owaspLab: 'OWASP: không lưu plain text',
  nistTag: 'NIST SP 800-63B-4', nistQ: 'Passwords SHALL be salted and hashed using a suitable password hashing scheme.', nistHL: ['SHALL', 'be', 'salted', 'and', 'hashed'], nistLab: 'NIST: salted + hashed',
  siteA: 'site A', siteB: 'site B', leaked: 'password lộ', try: 'thử', diff: ['Dùng password khác nhau', 'cho mỗi dịch vụ'],
  b4: { pw: 'password nhập', hash: 'hash', stored: 'hash đã lưu', match: 'so khớp' }, b4note: '(đơn giản hoá, chi tiết salt ở bước sau)',
  c1: 'SHA-256 thuần: quá nhanh', c1hl: 'quá nhanh', c2: 'Cần: chậm + có salt', c2hl: 'chậm', tag1: 'OWASP', tag2: 'OWASP · Python hashlib docs',
  dbSalt: 'DB salt + hash', same: 'cùng password', note6: 'Rút gọn từ một lần chạy thật', login: ['đăng nhập: salt đã lưu', 'hash lại'],
  list: [['1', 'Argon2id'], ['2', 'scrypt'], ['3', 'bcrypt (legacy)'], ['4', 'PBKDF2 (cần FIPS)']], demoChip: 'demo dùng', demoTitle: 'Demo: PBKDF2 vì có sẵn trong Python', codeTag: 'demo.py · trích đoạn',
  opinion: 'Theo mình', opinion2: 'đừng tự chế', v1: 'Không plain text', v2: 'Hash chậm + salt riêng', vtag: 'OWASP, NIST', tts: 'Giọng đọc tạo bằng TTS (AI)',
};
const NB = ' ';
// ───────── tiện ích bố cục ─────────
const fit = (lines, max, maxW, w, f = 'sans') => { let s = max; while (s > 28 && Math.max(...lines.map(l => ink(l, f === 'mono' ? FONT.mono(w, s) : FONT.sans(w, s), f === 'mono' ? .5 : 0).w)) > maxW) s -= 2; return s; };
const mid = (m) => (m.asc - m.desc) / 2;                       // đường cơ sở để căn giữa theo trục dọc nét mực
function wrapWords(words, font, maxW) { const L = []; let cur = []; for (const w of words) { const t = [...cur, w].join(' '); if (cur.length && ink(t, font).w > maxW) { L.push(cur); cur = [w]; } else cur.push(w); } if (cur.length) L.push(cur); return L; }
// trích dẫn nguyên văn (Source Serif 4 Italic) trên thẻ giấy; hlSet = tập từ được tô; k = tiến độ quét; trả về số dòng
function quote(q, hlSet, k, y0, pitch, t0, tag_) {
  const size = 44, font = FONT.it(400, size), words = q.split(' '), lines = wrapWords(words, font, 620); const info = [];
  lines.forEach((ws, li) => {
    const s = ws.join(' '), m = ink(s, font), left = CX - m.w / 2, y = y0 + li * pitch; T({ s, x: CX, y, size, f: 'it', col: C.ink, t0, id: tag_ + li, grp: 'quote' }); info.push({ s, left, y, ws });
  });
  // tô các từ trong hlSet theo thứ tự đọc; mỗi chữ chiếm phần tiến độ theo số ký tự
  const hlWords = []; info.forEach((ln, li) => { let pos = 0; ln.ws.forEach(w => { const clean = w.replace(/[.,]/g, ''); if (hlSet.includes(clean)) hlWords.push({ li, i0: pos, i1: pos + clean.length, n: clean.length + 1 }); pos += w.length + 1; }); });
  const tot = hlWords.reduce((a, w) => a + w.n, 0); let acc = 0;
  hlWords.forEach(w => { const a0 = acc / tot, a1 = (acc + w.n) / tot; acc += w.n; const kk = seg(k, a0, a1); if (kk > 0 && S.now >= t0) hlSub({ s: info[w.li].s, left: info[w.li].left, y: info[w.li].y, size, f: 'it', w: 400, i0: w.i0, i1: w.i1, k: kk, paper: true }); });
  return info.length;
}
// nhãn có dấu hiệu vẽ nét ở bên trái (✗ hoặc ✓), cả cụm căn tâm 540; trả về { left, tw, y }
function verdict(s, y, mk, k, t0, size = 38, id = 'vd', col = C.ink, w = 700) {
  const font = FONT.sans(w, size), m = ink(s, font), left = CX - m.w / 2;
  T({ s, x: CX, y, size, w, col, t0, id, grp: 'verdict' });
  const cy = y - m.asc / 2, mx = left - 40;
  if (mk === 'x') cross(mx, cy, 17, k, C.acc, 6); else tickBox(mx, cy, 40, k);
  return { tx: left, tot: m.w, m, font };
}
const FADE_ = 0.08;
// ───────── cảnh ─────────
const cut = n => K['cut' + n];
const CUTS = [0, cut(2), cut(3), cut(4), cut(5), cut(6), cut(7), cut(8), cut(9), cut(10)];
const FLASH_AT = [...CUTS.slice(1), K.cut2b, K.cut7c];
const sceneAt = t => { let i = 0; CUTS.forEach((c, k) => { if (t >= c - 1e-9) i = k; }); return i; };
const assumedChip = (cy, t0 = -1e9) => chip(CX, cy, TX.assumed, t0, { paper: true, f: 'sans', w: 700, size: 30, id: 'assumed', grp: 'assumed' });
// ── 1: hook ──
function sc1() {
  const t = S.now, ts = fit(TX.title, 64, 720, 700);
  T({ s: TX.title[0], x: CX, y: 400, size: ts, w: 700, id: 'ti0', grp: 'title' }); T({ s: TX.title[1], x: CX, y: 400 + Math.round(ts * 1.22), size: ts, w: 700, id: 'ti1', grp: 'title' });
  assumedChip(582);
  const fx = 180, fy = 636, fw = 720, fh = 340;
  if (t >= K.b1_ban) { frame(fx, fy + 24, fw, fh, { fill: null, col: C.faint, dash: [10, 8], lw: 2 }); }           // bản sao nét đứt lệch +24 px (chỉ lệch dọc)
  frame(fx, fy, fw, fh);
  T({ s: TX.dbPlain, x: CX, y: fy + 52, size: 30, f: 'mono', col: C.dim, id: 'dbh', grp: 'hdr' });
  const font = FONT.mono(400, 40), L = ON.plain, bw = Math.max(...L.map(l => ink(l, font, .5).w)), left = CX - bw / 2, ys = [fy + 150, fy + 250];
  block(L, CX, ys[0], 100, 40, 'mono', { id: 'plain' });
  L.forEach((s, i) => { T({ s, x: left, y: ys[i], size: 40, f: 'mono', al: 'l', id: 'row' + i, grp: 'row', u: false, noctr: true }); });
  const pre = adv('alice | ', font, .5), pwW = adv('Summer2026!', font, .5);
  L.forEach((s, i) => hlSub({ s, left, y: ys[i], size: 40, f: 'mono', w: 400, i0: s.indexOf('Summer'), i1: s.length, k: seg(t, K.b1_pw + i * .2, K.b1_pw + .45 + i * .2) }));
  // mắt → đường dẫn đỏ nét đứt → vòng khoanh cột password
  const px = left + pre + pwW / 2, py = (ys[0] + ys[1]) / 2 - 14, rx = pwW / 2 + 34, ry = 82;
  const ex = CX, ey = fy + fh + 128;
  if (t >= K.b1_ai) {
    const a = clamp((t - K.b1_ai) / .08); g.save(); g.globalAlpha = a; g.strokeStyle = C.text; g.lineWidth = 3; g.lineCap = 'round';
    g.beginPath(); g.moveTo(ex - 62, ey); g.quadraticCurveTo(ex, ey - 54, ex + 62, ey); g.quadraticCurveTo(ex, ey + 54, ex - 62, ey); g.stroke(); g.beginPath(); g.arc(ex, ey, 15, 0, 7); g.fillStyle = C.text; g.fill(); g.restore();
  }
  ring(px, py, rx, ry, seg(t, K.b1_ban - .5, K.b1_ban + .05));
  path([[ex, ey - 50], [px, py + ry + 2]], C.acc, 2.5, seg(t, K.b1_ai + .45, K.b1_ai + .95), { dash: [9, 8] });
}
// ── 2: hai nguồn ──
function quoteCard(y0, h, tagS, qS, hlSet, hk, labS, mk, mkk, ulK, t0, id, labLines) {
  tag(CX, y0 - 30, tagS, t0, id + 'tag'); paperCard(180, y0, 720, h);
  const n = quote(qS, hlSet, hk, y0 + 96, 60, t0, id + 'q'); const dy = y0 + 96 + (n - 1) * 60 + 50;
  g.save(); g.fillStyle = C.ink; g.globalAlpha = .35; g.fillRect(220, dy, 640, 2); g.restore();
  const vy = dy + 70; const v = verdict(labS, vy, mk, mkk, t0, 38, id + 'lab');
  if (ulK > 0) { const pre = adv('OWASP: không lưu ', v.font), pw = adv('plain text', v.font); underline(v.tx + pre, v.tx + pre + pw, vy + 8, ulK, 5); }
  return { dy, vy };
}
function sc2() {
  const t = S.now, b = t < K.cut2b ? 0 : 1;
  if (!b) { const y0 = 640; quoteCard(y0, 340, TX.owaspTag, TX.owaspQ, TX.owaspHL, seg(t, K.b2_never, K.b2_never + .8), TX.owaspLab, 'x', seg(t, K.b2_plain + .35, K.b2_plain + .65), seg(t, K.b2_plain, K.b2_plain + .4), cut(2), 'ow'); }
  else {
    quoteCard(340, 340, TX.owaspTag, TX.owaspQ, TX.owaspHL, 1, TX.owaspLab, 'x', 1, 1, -1, 'ow');
    quoteCard(800, 392, TX.nistTag, TX.nistQ, TX.nistHL, seg(t, K.b2_salted, K.b2_salted + .8), TX.nistLab, 'ok', seg(t, K.b2_hashed, K.b2_hashed + .5), 0, K.cut2b, 'ni');
  }
}
// ── 3: dùng lại password ──
function sc3() {
  const t = S.now, fx = 180, fw = 720, aY = 350, bY = 790, fh = 250;
  frame(fx, aY, fw, fh); frame(fx, bY, fw, fh);
  T({ s: TX.siteA, x: 212, y: aY + 54, size: 32, f: 'mono', w: 600, col: C.dim, al: 'l', noctr: true, id: 'sA', grp: 'hdr' }); T({ s: TX.siteB, x: 212, y: bY + 54, size: 32, f: 'mono', w: 600, col: C.dim, al: 'l', noctr: true, id: 'sB', grp: 'hdr' });
  const post = t >= K.cut3b;
  // chip "password lộ" (A) và ô đăng nhập (B)
  const cw = chip(CX, aY + 160, TX.leaked, K.b3_lo - .2, { id: 'leak', grp: 'chip' }); const cc = { w: cw.w, h: cw.h };
  if (post && t >= K.cut3b) { hatch(CX - cc.w / 2 + 3, aY + 160 - cc.h / 2 + 3, cc.w - 6, cc.h - 6, C.acc, .22, 10); }
  const lx = CX - 200, ly = bY + 140, lw = 400, lh = 76;
  g.save(); g.strokeStyle = C.dim; g.lineWidth = 3; rr(lx, ly, lw, lh, 8); g.stroke(); g.restore();
  if (post) dots(lx + 6, ly + 6, lw - 12, lh - 12, C.text, .5, 14);
  else { g.save(); g.fillStyle = C.dim; g.fillRect(lx + 24, ly + 22, 3, 32); g.restore(); }
  // mũi tên nét đứt A → B, chừa chỗ cho nhãn "thử"
  const x0 = CX, y0 = aY + 160 + cc.h / 2 + 10, y1 = ly - 8, ly1 = 700, gap = 52, k = seg(t, K.b3_thu, K.b3_thu + .5);
  if (t >= K.b3_thu - 0.01) { path([[x0, y0], [x0, ly1 - gap / 2 - 6]], C.acc, 3, clamp(k * 2.2), { dash: [10, 8] }); path([[x0, ly1 + gap / 2 + 14], [x0, y1]], C.acc, 3, clamp(k * 2.2 - 1.2), { dash: [10, 8], head: 14 }); T({ s: TX.try, x: CX, y: ly1 + 12, size: 34, w: 700, col: C.text, t0: K.b3_thu + .1, id: 'try', grp: 'lbl' }); }
  ring(CX, ly + lh / 2, lw / 2 + 24, lh / 2 + 22, seg(t, K.b3_thu + .45, K.b3_thu + .8), C.acc, 3);
  if (post) { const kx = seg(t, K.b3_nen - .05, K.b3_nen + .35); cross(CX, 604, 30, kx, C.acc, 7); }
  T({ s: TX.diff[0], x: CX, y: 1118, size: 44, w: 700, t0: K.cut3b, id: 'df0', grp: 'head' }); T({ s: TX.diff[1], x: CX, y: 1180, size: 44, w: 700, t0: K.cut3b + .12, id: 'df1', grp: 'head' });
  tag(CX, 1236, TX.nistTag, K.cut3b + .25, 'nistTag3');
}
// ── 4: hash một chiều ──
function blockBox(x, y, w, h, s, t0, id, dashed = false) {
  if (S.now < t0) return; const a = clamp((S.now - t0) / FADE_); g.save(); g.globalAlpha = a; frame(x, y, w, h, { col: C.dim, lw: 2 }); g.restore();
  const sz = fit([s], 36, w - 28, 700), m = ink(s, FONT.sans(700, sz)); T({ s, x: x + w / 2, y: y + h / 2 + mid(m), size: sz, w: 700, t0, id, grp: 'blk' });
}
function sc4() {
  const t = S.now, y1 = 440, y2 = 650, ys = 920, h = 110, dim = C.text;
  blockBox(180, y1, 280, h, TX.b4.pw, K.cut4, 'b4pw'); blockBox(180, y2, 280, h, TX.b4.hash, K.b4_hash - .1, 'b4h');
  path([[260, y1 + h + 2], [260, y2 - 4]], dim, 4, seg(t, K.cut4 + .5, K.cut4 + .9), { head: 12 });
  // mũi tên ngược nét đứt xám, bị ✗
  path([[380, y2 - 4], [380, y1 + h + 2]], C.dim, 3, seg(t, K.b4_giai - .1, K.b4_giai + .3), { dash: [8, 7], head: 11 });
  cross(380, y1 + h + (y2 - y1 - h) / 2, 16, seg(t, K.b4_x - .05, K.b4_x + .3), C.acc, 6);
  // so khớp
  blockBox(400, ys, 280, h, TX.b4.match, K.b4_dn, 'b4m');
  path([[320, y2 + h + 2], [320, y2 + h + 60], [470, y2 + h + 60], [470, ys - 4]], dim, 4, seg(t, K.b4_hash2, K.b4_hash2 + .55), { head: 12 });
  blockBox(620, y2, 280, h, TX.b4.stored, K.b4_r2, 'b4s');
  path([[760, y2 + h + 2], [760, y2 + h + 60], [610, y2 + h + 60], [610, ys - 4]], dim, 4, seg(t, K.b4_r2 + .15, K.b4_r2 + .7), { head: 12 });
  tickBox(648, ys + h / 2, 40, seg(t, K.b4_dalu + .1, K.b4_dalu + .4));
  T({ s: TX.b4note, x: CX, y: ys + h + 90, size: 30, col: C.dim, t0: K.b4_note, id: 'b4n', grp: 'note' });
}
// ── 5: hash nhanh không hợp (không lưới chấm: tránh bị hiểu là tốc độ bẻ khoá) ──
function card5(y0, h, tagS, line, hlTxt, hlK, mk, mkk, t0, id, t1 = null) {
  tag(CX, y0 - 28, tagS, t0, id + 'tg'); const a = clamp((S.now - t0) / FADE_); g.save(); g.globalAlpha = a; frame(180, y0, 720, h, { col: C.dim, lw: 2 }); g.restore();
  const size = 44, m = ink(line, FONT.sans(700, size)), y = y0 + 88; const r = T({ s: line, x: CX, y, size, w: 700, t0, id: id + 'l', grp: 'card' });
  if (r && hlK > 0) { const i0 = line.indexOf(hlTxt); hlSub({ s: line, left: r.left, y, size, f: 'sans', w: 700, i0, i1: i0 + hlTxt.length, k: hlK }); }
  if (mk === 'x') cross(CX, y0 + h - 78, 30, mkk, C.acc, 8); else tickBox(CX, y0 + h - 78, 62, mkk);
}
function sc5() {
  const t = S.now;
  card5(470, 260, TX.tag1, TX.c1, TX.c1hl, seg(t, K.b5_nhanh, K.b5_nhanh + .5), 'x', seg(t, K.b5_khong + .05, K.b5_khong + .4), K.cut5, 'c1');
  if (t >= K.cut5c) card5(880, 260, TX.tag2, TX.c2, TX.c2hl, seg(t, K.b5_cham - .05, K.b5_cham + .4), 'ok', seg(t, K.b5_cham + .35, K.b5_cham + .7), K.cut5c, 'c2');
}
// ── 6: salt ──
const S6 = { yA: 470, yB: 740, pitch: 60 };
function sc6() {
  const t = S.now, fx = 180, fy = 384, fw = 720, fh = 610, font = FONT.mono(400, 36), rows = ON.salthash;
  assumedChip(334, cut(6)); frame(fx, fy, fw, fh);
  T({ s: TX.dbSalt, x: CX, y: fy + 52, size: 30, f: 'mono', col: C.dim, id: 'dbh6', grp: 'hdr' });
  const lines = [rows[0].user, rows[0].salt, rows[0].hash, rows[1].user, rows[1].salt, rows[1].hash], bw = Math.max(...lines.map(l => ink(l, font, .5).w)), left = CX - bw / 2;
  const ys = [fy + 130, fy + 190, fy + 250, fy + 410, fy + 470, fy + 530];
  block([lines[0], lines[1], lines[2]], CX, ys[0], 60, 36, 'mono', { id: 'ba', grp: 'blk' }); block([lines[3], lines[4], lines[5]], CX, ys[3], 60, 36, 'mono', { id: 'bb', grp: 'blk' });
  lines.forEach((s, i) => T({ s, x: left, y: ys[i], size: 36, f: 'mono', w: i % 3 === 0 ? 600 : 400, al: 'l', t0: cut(6), id: 'l' + i, grp: 'row', noctr: true }));
  const under = t >= K.cut6b;                       // salt: tô → (sang 6b) gạch chân
  [1, 4].forEach((i, n) => { const s = lines[i], w = ink(s, font, .5).w; if (!under) hlSub({ s, left, y: ys[i], size: 36, f: 'mono', w: 400, i0: 0, i1: s.length, k: seg(t, K.b6_salt + n * .45, K.b6_salt + n * .45 + .4) }); else underline(left, left + w, ys[i] + 9, 1, 3); });
  [2, 5].forEach((i, n) => { const s = lines[i]; hlSub({ s, left, y: ys[i], size: 36, f: 'mono', w: 400, i0: 0, i1: s.length, k: seg(t, K.b6_hashk + n * .4, K.b6_hashk + n * .4 + .4) }); });
  // chip "cùng password" giữa hai khối + hai đường nối ngắn
  const ym = (ys[2] + ys[3]) / 2 - 12;
  if (t >= K.b6_cung) { path([[CX, ys[2] + 22], [CX, ym - 28]], C.acc, 2.5, seg(t, K.b6_cung + .05, K.b6_cung + .3), { dash: [7, 6] }); path([[CX, ym + 28], [CX, ys[3] - 44]], C.acc, 2.5, seg(t, K.b6_cung + .05, K.b6_cung + .3), { dash: [7, 6] }); chip(CX, ym, TX.same, K.b6_cung, { id: 'same', size: 30, f: 'sans', w: 700 }); }
  // 6c: hai ngoặc đỏ ở lề trái nối salt và hash của mỗi khối
  if (t >= K.b6_luu) { const bx = left - 34, k = seg(t, K.b6_luu, K.b6_luu + .5);[1, 4].forEach(i => path([[bx + 14, ys[i] - 30], [bx, ys[i] - 30], [bx, ys[i + 1] + 14], [bx + 14, ys[i + 1] + 14]], C.acc, 4, k)); }
  T({ s: TX.note6, x: CX, y: fy + fh + 54, size: 30, col: C.dim, t0: cut(6), id: 'n6', grp: 'note' });
  // chip đăng nhập: chữ + mũi tên vẽ bằng nét
  if (t >= K.b6_dn) { const f2 = FONT.mono(400, 30), a = TX.login[0], b = TX.login[1], ma = ink(a, f2, .5), mb = ink(b, f2, .5), arW = 54, gp = 16, tot = ma.w + gp + arW + gp + mb.w, padX = 24, h = 62, cy = fy + fh + 170, x0 = CX - tot / 2;
    const al = clamp((t - K.b6_dn) / FADE_); g.save(); g.globalAlpha = al; g.fillStyle = C.bg; rr(x0 - padX, cy - h / 2, tot + padX * 2, h, 6); g.fill(); g.strokeStyle = C.acc; g.lineWidth = 2.5; g.stroke(); g.restore();
    T({ s: a, x: x0, y: cy + mid(ma), size: 30, f: 'mono', al: 'l', t0: K.b6_dn, id: 'lg0', grp: 'chip', u: false, noctr: true }); path([[x0 + ma.w + gp, cy], [x0 + ma.w + gp + arW, cy]], C.text, 3.5, seg(t, K.b6_dn + .1, K.b6_dn + .4), { head: 11 }); T({ s: b, x: x0 + ma.w + gp + arW + gp, y: cy + mid(mb), size: 30, f: 'mono', al: 'l', t0: K.b6_dn, id: 'lg1', grp: 'chip', noctr: true });
    S.box.push({ id: 'login_box', text: a + ' ' + b, x0: x0 - padX, x1: x0 - padX + tot + padX * 2, y0: cy - h / 2, y1: cy + h / 2, a: al, done: al >= .999, grp: 'chip', ctr: CX, u: true }); }
}
// ── 7: danh sách OWASP + demo ──
function sc7() {
  const t = S.now, comp = t >= K.cut7c, rowH = comp ? 90 : 130, y0 = comp ? 300 : 340, rs = comp ? 44 : 64, ns = comp ? 40 : 52, rx = comp ? 214 : 244, nx = comp ? 270 : 330;
  const mk = t >= K.b7_argon2 && comp ? 0 : t < K.b7_scrypt ? 0 : t < K.b7_bcrypt ? 1 : t < K.b7_pbkdf2 ? 2 : 3;
  for (let i = 0; i < 4; i++) {
    const cy = y0 + i * rowH + rowH / 2; g.save(); g.fillStyle = C.line; if (i) g.fillRect(180, y0 + i * rowH, 720, 1); g.restore();
    const mr = ink(TX.list[i][0], FONT.mono(600, rs), .5), mn = ink(TX.list[i][1], FONT.sans(700, ns));
    T({ s: TX.list[i][0], x: rx, y: cy + (mr.asc - mr.desc) / 2, size: rs, f: 'mono', w: 600, col: C.dim, al: 'l', id: 'rk' + i, grp: 'rank', noctr: true });
    T({ s: TX.list[i][1], x: nx, y: cy + mid(mn), size: ns, w: 700, al: 'l', id: 'nm' + i, grp: 'name', noctr: true });
    if (mk === i) { g.save(); g.fillStyle = C.acc; g.fillRect(180, y0 + i * rowH + 12, 10, rowH - 24); g.restore(); }
    if (comp && i === 3) chip(804, cy, TX.demoChip, K.cut7c + .1, { size: 30, f: 'mono', id: 'demochip', padX: 14, h: 50 });
  }
  const dy = y0 + 4 * rowH + (comp ? 52 : 100);
  chip(CX, dy, ON.dateLine, K.cut7, { f: 'mono', size: 30, col: C.line, id: 'date', tcol: C.dim, padX: 18, h: 50 });
  if (comp) {
    const fy = dy + 78; tag(CX, fy, TX.codeTag, K.cut7c + .3, 'codetag'); const cy0 = fy + 36, ch = 430; frame(180, cy0, 720, ch, { col: C.dim, lw: 2 });
    T({ s: TX.demoTitle, x: CX, y: cy0 + 62, size: 32, w: 700, t0: K.cut7c + .15, id: 'dt', grp: 'head' });
    const cf = FONT.mono(400, 36), cb = Math.max(...ON.code.map(l => ink(l, cf, .5).w)), cl = CX - cb / 2;
    block(ON.code, CX, cy0 + 150, 60, 36, 'mono', { id: 'code' });
    const lead = l => l.length - l.trimStart().length;
    ON.code.forEach((s, i) => { if (i === 0 && t >= K.cut7c + .5) { g.save(); g.fillStyle = C.line; g.fillRect(cl - 14, cy0 + 150 - 40, cb + 28, 56); g.restore(); } T({ s: s.trimStart(), x: cl + adv(' '.repeat(lead(s)), cf, .5), y: cy0 + 150 + i * 60, size: 36, f: 'mono', al: 'l', t0: K.cut7c + .5 + i * .35, id: 'cd' + i, grp: 'code', noctr: true }); });
    T({ s: ON.iterLine, x: CX, y: cy0 + ch - 50, size: 30, col: C.dim, t0: K.cut7c + 1.8, id: 'it', grp: 'note' });
  }
}
// ── 8: ý kiến ──
function sc8() { const y0 = 640, h = 300; paperCard(180, y0, 720, h); chip(CX, y0 + 70, TX.opinion, K.cut8, { size: 30, f: 'mono', w: 600, id: 'op', onPaper: true, tcol: C.ink, padX: 20, h: 50 });
  const s = TX.opinion2, size = fit([s], 84, 640, 700), m = ink(s, FONT.sans(700, size)); T({ s, x: CX, y: y0 + 215, size, w: 700, col: C.ink, t0: K.cut8, id: 'op2', grp: 'op' }); }
// ── 9: kết ──
function sc9() {
  const t = S.now, size = fit([TX.v1, TX.v2], 52, 540, 700), font = FONT.sans(700, size);
  const row = (s, y, mk, k, t0, id) => { const m = ink(s, font), left = CX - m.w / 2; T({ s, x: CX, y, size, w: 700, t0, id, grp: 'vd' });
    const cy = y - m.asc / 2, mx = left - 44; if (t >= t0) { if (mk === 'x') cross(mx, cy, 19, k, C.acc, 7); else tickBox(mx, cy, 46, k); } };
  row(TX.v1, 640, 'x', seg(t, K.b9_khong - .1, K.b9_khong + .25), K.cut9, 'v1');
  row(TX.v2, 780, 'ok', seg(t, K.b9_salt, K.b9_salt + .4), K.b9_luu - .1, 'v2');
  tag(CX, 880, TX.vtag, K.b9_luu + .1, 'vtag');
}
// ── 10: outro ──
function sc10() { g.save(); g.fillStyle = C.acc; g.fillRect(CX - 60, 896, 120, 8); g.restore(); T({ s: TX.tts, x: CX, y: 970, size: 36, w: 700, id: 'tts', grp: 'outro', t0: K.cut10 }); }
const SCENES = [sc1, sc2, sc3, sc4, sc5, sc6, sc7, sc8, sc9, sc10];
// ───────── phụ đề burned-in: Noto Sans 700 40 px, căn 540, bóng đen, đáy ≤ 1440 ─────────
function SUB() {
  const c = TL.cues.filter(c => c.burn && S.now >= c.t0 && S.now < c.t1).pop(); if (!c) return;
  const lines = c.text.split('\n').map(l => l.replaceAll(NB, ' ')), pitch = 52, yL = 1420;
  lines.forEach((l, i) => T({ s: l, x: CX, y: yL - (lines.length - 1 - i) * pitch, size: 40, w: 700, shadow: true, t0: -1e9, id: 'sub' + i, grp: 'sub', col: C.text }));
}
// ───────── khung ─────────
function frameAt(t) {
  S.now = t; S.box = []; g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
  const i = sceneAt(t); SCENES[i](); SUB(); flash(t, FLASH_AT); return i;
}
window.DUR = DUR; window.TEXTS = t => { frameAt(t); return S.box; };
window.MOVING = t => FLASH_AT.some(c => t >= c && t < c + 4 / 24 + 1e-6);
window.render = t => { frameAt(t); };
// ───────── sự kiện âm thanh (một lần, từ K) ─────────
const EV = []; const ev = (t, type, o = {}) => { if (t >= 0 && t < DUR) EV.push({ t: +t.toFixed(3), type, ...o }); };
(function build() {
  [...CUTS.slice(1), K.cut2b, K.cut7c].forEach(c => ev(c + .02, 'paper'));
  ev(K.b1_pw, 'pencil'); ev(K.b1_pw + .2, 'pencil'); ev(K.b1_ban - .5, 'pencil'); ev(K.b1_ban, 'paper'); ev(K.b1_ban + .02, 'thump', { v: .6 });
  ev(K.b2_never, 'pencil'); ev(K.b2_plain, 'pencil'); ev(K.b2_plain + .4, 'thump', { v: .7 }); ev(K.b2_salted, 'pencil'); ev(K.b2_hashed + .1, 'vib', { p: 72 });
  ev(K.b3_lo - .2, 'paper'); ev(K.b3_thu, 'pencil'); ev(K.b3_thu + .4, 'pencil'); ev(K.cut3b, 'paper'); ev(K.b3_nen, 'pencil'); ev(K.b3_nen + .3, 'thump', { v: .7 });
  ev(K.cut4 + .5, 'pencil'); ev(K.b4_hash, 'paper'); ev(K.b4_giai, 'pencil'); ev(K.b4_x + .25, 'thump', { v: .7 }); ev(K.b4_dn, 'paper'); ev(K.b4_hash2, 'pencil'); ev(K.b4_r2, 'paper'); ev(K.b4_r2 + .2, 'pencil'); ev(K.b4_dalu + .1, 'vib', { p: 69 });
  ev(K.b5_nhanh, 'pencil'); ev(K.b5_khong + .1, 'thump', { v: .7 }); ev(K.cut5c, 'paper'); ev(K.b5_cham + .35, 'vib', { p: 74 });
  ev(K.b6_salt, 'pencil'); ev(K.b6_salt + .45, 'pencil'); ev(K.b6_cung, 'paper'); ev(K.b6_hashk, 'pencil'); ev(K.b6_hashk + .4, 'pencil'); ev(K.b6_luu, 'pencil'); ev(K.b6_dn, 'paper'); ev(K.b6_dn + .15, 'pencil');
  [K.b7_scrypt, K.b7_bcrypt, K.b7_pbkdf2, K.b7_argon2].forEach(x => ev(x, 'click')); ev(K.cut7c + .1, 'paper');[0, 1, 2].forEach(i => ev(K.cut7c + .5 + i * .35, 'key'));
  ev(K.cut8 + .05, 'paper'); ev(K.b9_khong - .1, 'pencil'); ev(K.b9_khong + .25, 'thump', { v: .8 }); ev(K.b9_luu - .1, 'paper'); ev(K.b9_salt + .4, 'vib', { p: 74 });
})();
window.EV = EV; window.READY = true;
