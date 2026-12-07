// film.js — SEC-03 "CSRF: bị lợi dụng khi đang đăng nhập" (Lemo-Opuscar · spy-titles · 1080×1920 · 24 fps)
// Tám địa điểm = tám dải của một trang credits; cắt cứng theo stab; chữ là kiến trúc. render(t) thuần theo t.
// Mốc: timeline.json (K, Whisper). Chuỗi code/kết quả: onscreen.json (research/code/onscreen_csrf.py, có assert).
import { g, C, S, clear, paperFinish, piece, rough, roughC, rectP, circP, ellP, xf, silhouette, slit, W, H, loadFonts, layout, drawLine } from './engine.js';
import { clamp, lerp, seg, eo, eio, hash } from '/core/lib.js';
const Q = new URLSearchParams(location.search);
const CX = 540;
const [TL, ON] = await Promise.all([fetch('timeline.json').then(r => r.json()), fetch('onscreen.json').then(r => r.json())]);
const K = TL.K, DUR = TL.dur;
await Promise.all(['400 40px LGothic', '600 40px LSpartan', '500 40px LSpartan', '700 40px LSpartan', '600 40px JBM'].map(f => document.fonts.load(f, 'Aáắằẳẵặâấầẩẫậđêếềểễệôốồổỗộơớờởỡợưứừửữự→·')));
await loadFonts();
const INK = C.ink, PAP = C.paper, RED = C.red, LEM = C.mus, PAPD = C.paperD, INKL = C.inkL;
const NOW_ = { t: 0 };
let NOW = 0, BOX = [], CUR = { dx: 0, dy: 0, done: true }, CAMX = { s: 1, ty: 0, py: 960 }, BASEY = 0;
const OY = [-34, 0, 0, 0, 50, 0, 90, 80, 0];     // dời dọc cả cảnh cho cân với vùng an toàn
const tw = s => Math.floor(s * 12) / 12;            // puppets on twos
// ───────── mốc thời gian (một nguồn cho hình và EV) ─────────
const T = {
  s1: { shatter: K.b1_loi + 0.2, csrf: K.b1_csrf - 0.02, reqGo: K.b1_req - 0.15, reqEnd: K.b1_nganhang + 0.35, walk: 3.0 },
  s2: { note: K.b2_trinh - 0.05, arrows: K.b2_cookie - 0.35, other: K.b2_trang - 0.1, q: K.b2_neu + 0.15, hedge: K.b2_server - 0.05, real: K.b2_server + 2.5, fake: K.b2_gia - 0.38 },
  s3: { tag: K.b3_mo - 0.1, code: K.b3_mo + 0.25, note: K.b3_server - 0.1, real: K.b3_that, forged: K.b3_gia - 0.05, bal: K.b3_100, v40: K.b3_100 + 0.62 },
  s4: { t4: K.b4_trang - 0.2, title: K.beat4 + 0.14, sess: K.b4_session + 0.1, ins: K.b4_server - 0.1, forged: K.b4_gia + 0.28, wrong: K.b4_tuchoi + 0.5, real: K.b4_that, pan0: K.b4_server + 0.4, pan1: K.b4_gia },
  s5: { title: K.beat5 + 0.16, r1: K.b5_origin - 0.05, r2: K.b5_referer - 0.05, code: K.b5_khong - 0.25, ret: K.b5_tuchoi, out: K.b5_hdr - 0.05, r3: K.b5_xacnhan - 0.05, term: K.b5_hdr + 0.15, nohdr: K.b5_vithieu },
  s6: { title: K.beat6 + 0.2, ok: K.b6_dung - 0.05, no: K.b6_dung2 - 0.05, lax: K.b6_lax - 0.05 },
  s7: { tri: K.beat7 + 0.16, card: K.beat7 + 0.5, neq: K.b7_do },
  s8: { badges: K.beat8 + 0.1, close: K.beat8 + 0.14, mine: K.b8_theo - 0.05 },
  s9: { strips: K.beat9, title: K.beat9 + 0.04, tts: K.beat9 + 1.0 },
};
const SCENE_AT = [0, K.beat2, K.beat3, K.beat4, K.beat5, K.beat6, K.beat7, K.beat8, K.beat9];
const sceneAt = t => { let i = 0; for (let k = 0; k < SCENE_AT.length; k++) if (t >= SCENE_AT[k] - 1e-6) i = k; return i; };
const GROUND = [PAP, INK, RED, PAP, LEM, INK, RED, PAP, INK];
// ───────── hộp chữ (nét mực, theo toạ độ MÀN HÌNH sau máy) cho check_center / check_layout ─────────
function addBox(id, text, x0, y0, x1, y1, o = {}) {
  const c = CAMX, mx = x => CX + (x + CUR.dx - CX) * c.s, my = y => c.py + (y + CUR.dy + BASEY - c.py) * c.s + c.ty;
  BOX.push({ id, text, x0: mx(x0), x1: mx(x1), y0: my(y0), y1: my(y1), a: o.a ?? 1, done: (o.done ?? true) && CUR.done, grp: o.grp || 'txt', ctr: o.ctr ?? null, u: !!o.u, size: o.size });
}
const NFC = s => s.normalize('NFC').replace(/ /g, ' ');
// ───────── chữ cắt giấy (League Gothic, từng chữ cắt lại) ─────────
const LAY = new Map();
function getLay(s, size, track = 0.05) {
  const k = s + '|' + size + '|' + track; let o = LAY.get(k);
  if (!o) { const l = layout(s, size, { track }); let i0 = 1e9, i1 = -1e9, mn = 1e9, mx = -1e9; for (const L of l.letters) { i0 = Math.min(i0, L.x + L.x0); i1 = Math.max(i1, L.x + L.x1); for (const p of L.polys) for (const q of p) { mn = Math.min(mn, q[1]); mx = Math.max(mx, q[1]); } } o = { l, i0, i1, asc: -mn, desc: mx, w: i1 - i0 }; LAY.set(k, o); }
  return o;
}
let SEEDC = 10;
// CT: chữ cắt, căn giữa nét mực tại x. o: col, t0 (đáp lần lượt), stag, id, seed, jit, grp, ax (căn trái: x là mép trái nét mực)
function CT(s, x, base, size, col, o = {}) {
  s = NFC(s); const t0 = o.t0 ?? -1e9; if (NOW < t0) return null;
  const a = getLay(s, size, o.track ?? 0.05);
  const sx = o.ax ? x - a.i0 : x - (a.i0 + a.i1) / 2;
  const stag = o.stag ?? 0.045, n = a.l.letters.length, lastK = clamp((NOW - (t0 + (n - 1) * stag)) / 0.14);
  addBox(o.id || s.slice(0, 14), s, sx + a.i0, base - a.asc, sx + a.i1, base + a.desc, { grp: o.grp, ctr: o.ax ? null : x, done: lastK >= 1 && (o.done ?? true), size, u: o.u });
  const al = o.a ?? 1; if (al <= 0) return a;
  g.save(); g.globalAlpha = al;
  drawLine(a.l, sx, base, { col, seed: o.seed ?? 7, jit: o.jit ?? 0.7, gap: o.gap ?? (size >= 70 ? 2 : 1), shadow: o.shadow ?? (size >= 70), each: (L, i) => { const k = clamp((NOW - (t0 + i * stag)) / 0.14); if (k <= 0) return { hide: true }; const e = eo(k); return { dy: -(1 - e) * 24, s: 1 + 0.16 * (1 - e), rot: (1 - e) * (i % 2 ? 0.05 : -0.05) }; } });
  g.restore(); return a;
}
// ST: chữ thường (League Spartan / JetBrains Mono), căn giữa nét mực. o: w, mono, ls, al('c'|'l'), t0, a, id, grp
function inkM(s, font, ls) { g.font = font; g.letterSpacing = ls + 'px'; g.textAlign = 'left'; g.textBaseline = 'alphabetic'; const m = g.measureText(s); return { abl: m.actualBoundingBoxLeft, asc: m.actualBoundingBoxAscent, desc: m.actualBoundingBoxDescent, w: m.actualBoundingBoxLeft + m.actualBoundingBoxRight }; }
const fontOf = (size, o) => o.mono ? `${o.w || 600} ${size}px JBM` : `${o.w || 600} ${size}px LSpartan`;
function ST(s, x, base, size, col, o = {}) {
  s = NFC(s); if (NOW < (o.t0 ?? -1e9)) return null;
  const font = fontOf(size, o), ls = o.ls ?? (o.mono ? 0.5 : 0), m = inkM(s, font, ls), al = o.al || 'c', left = al === 'l' ? x : x - m.w / 2;
  addBox(o.id || s.slice(0, 14), s, left, base - m.asc, left + m.w, base + m.desc, { grp: o.grp, ctr: al === 'c' ? x : null, size, u: o.u, done: o.done });
  g.save(); g.globalAlpha = o.a ?? 1; g.font = font; g.letterSpacing = ls + 'px'; g.textAlign = 'left'; g.textBaseline = 'alphabetic'; g.fillStyle = col; g.fillText(s, left + m.abl, base); g.restore();
  return { left, w: m.w, asc: m.asc, desc: m.desc };
}
// ───────── hình cắt giấy ─────────
const rough2 = (pts, seed, amp = 1.1) => rough(pts, seed, amp, 9);
function drawPoly(key, pts, x, y, col, o = {}) { g.save(); g.translate(x, y); piece(roughC(key, () => pts, o.seed ?? 5, o.amp ?? 1.1, o.step ?? 9), col, { gap: o.gap ?? 2, shadow: o.shadow ?? true }); g.restore(); }
const TICK = [[-.5, .05], [-.32, -.13], [-.12, .1], [.4, -.5], [.55, -.33], [-.12, .5]];
const CROSS = [[-.42, -.28], [-.28, -.42], [0, -.14], [.28, -.42], [.42, -.28], [.14, 0], [.42, .28], [.28, .42], [0, .14], [-.28, .42], [-.42, .28], [-.14, 0]];
const PLUS = [[-.14, -.46], [.14, -.46], [.14, -.14], [.46, -.14], [.46, .14], [.14, .14], [.14, .46], [-.14, .46], [-.14, .14], [-.46, .14], [-.46, -.14], [-.14, -.14]];
const shape = (key, P, x, y, s, col, o = {}) => drawPoly(key + s, P.map(([a, b]) => [a * s, b * s]), x, y, col, o);
function cookie(x, y, r, k = 1, o = {}) {      // huy hiệu cookie: lá chanh trên nền đen (đối tượng truy đuổi luôn có nền đen)
  if (k <= 0) return; g.save(); g.translate(x, y); const sc = o.land ? 1 + 0.2 * (1 - eo(k)) : 1; g.scale(sc, sc);
  drawPoly('ckb' + r, circP(0, 0, r + 8, 0), 0, 0, INK, { seed: 31, gap: 0, shadow: o.shadow ?? true });
  drawPoly('ck' + r, circP(0, 0, r, 0), 0, 0, LEM, { seed: 32, gap: 0, shadow: false, amp: 1.5 });
  [[-.35, -.25, .13], [.25, -.4, .11], [.36, .12, .13], [-.12, .35, .12], [-.42, .22, .09]].forEach(([a, b, c], i) => drawPoly('chip' + r + i, circP(a * r, b * r, c * r, 12), 0, 0, INK, { seed: 40 + i, gap: 0, shadow: false, amp: .6 }));
  g.restore();
}
function tokenBadge(x, y, r) {               // huy hiệu token: lục giác kem viền đen, lỗ khoá
  g.save(); g.translate(x, y); const hexa = rr => Array.from({ length: 6 }, (_, i) => [Math.cos(i / 6 * 6.2832 + 0.52) * rr, Math.sin(i / 6 * 6.2832 + 0.52) * rr]);
  drawPoly('tkb' + r, hexa(r + 7), 0, 0, INK, { seed: 51, gap: 0 }); drawPoly('tk' + r, hexa(r), 0, 0, PAP, { seed: 52, gap: 0, shadow: false });
  drawPoly('tkh' + r, circP(0, -r * .12, r * .2, 14), 0, 0, INK, { seed: 53, gap: 0, shadow: false }); drawPoly('tkw' + r, [[-r * .09, -r * .05], [r * .09, -r * .05], [r * .16, r * .42], [-r * .16, r * .42]], 0, 0, INK, { seed: 54, gap: 0, shadow: false });
  g.restore();
}
// mũi tên xuống đặc (thân + đầu), k = tiến độ mọc
function arrowDown(key, x, y0, y1, w, col, k = 1, o = {}) {
  if (k <= 0) return; const full = y1 - y0, L = full * eo(k), hh = Math.min(o.head ?? w * 1.6, full), ye = y0 + L;
  g.save(); g.beginPath(); g.rect(x - 80, y0 - 4, 160, L + 4); g.clip();
  drawPoly(key + 's' + full + w, [[-w / 2, 0], [w / 2, 0], [w / 2, full - hh + 2], [-w / 2, full - hh + 2]], x, y0, col, { seed: 61, gap: 0, shadow: false });
  drawPoly(key + 'h' + w, [[-w * 1.1, 0], [w * 1.1, 0], [0, hh]], x, y0 + full - hh, col, { seed: 62, gap: 0, shadow: false });
  g.restore();
}
function dashedArrow(key, x, y0, y1, w, col, scroll) {
  const dash = 30, gp = 18, per = dash + gp, head = w * 2.2;
  g.save(); g.beginPath(); g.rect(x - 60, y0, 120, y1 - head - y0 + 1); g.clip();
  for (let yy = y0 - per + (scroll % per); yy < y1 - head; yy += per) drawPoly(key + 'd', [[-w / 2, 0], [w / 2, 0], [w / 2, dash], [-w / 2, dash]], x, yy, col, { seed: 63, gap: 0, shadow: false, amp: .8 });
  g.restore();
  drawPoly(key + 'h', [[-w * 1.15, 0], [w * 1.15, 0], [0, head]], x, y1 - head, col, { seed: 64, gap: 0 });
}
// khối chữ nhiều đoạn (chữ + mũi tên/≠ vẽ bằng hình) căn giữa theo nét mực. items: {s,size,col,mono,w} | {arrow:true,w,col} | {neq:true,...} | {plus:true}
function RUN(id, cx, base, items, o = {}) {
  if (NOW < (o.t0 ?? -1e9)) return null; const gap = o.gap ?? 14, size0 = o.size ?? 38;
  const ms = items.map(it => it.arrow ? { w: it.w ?? size0 * 1.35, asc: size0 * .36, desc: 0 } : it.neq ? { w: size0 * .9, asc: size0 * .5, desc: size0 * .1 } : it.plus ? { w: size0 * .8, asc: size0 * .55, desc: 0 } : it.cut ? (() => { const a = getLay(NFC(it.s), it.size ?? size0); return { w: a.w, asc: a.asc, desc: a.desc, a }; })() : inkM(NFC(it.s), fontOf(it.size ?? size0, it), it.mono ? .5 : 0));
  const tot = ms.reduce((a, m) => a + m.w, 0) + gap * (items.length - 1); let x = o.ax ? cx : cx - tot / 2, asc = 0, desc = 0; const x00 = x;
  items.forEach((it, i) => {
    const m = ms[i], col = it.col ?? o.col ?? INK;
    if (it.arrow) { const cy = base - size0 * .3, L = m.w, hh = size0 * .26; g.save(); g.translate(x, cy); drawPoly('ar' + L + '_' + size0, [[0, -size0 * .06], [L - hh * 1.4, -size0 * .06], [L - hh * 1.4, -hh], [L, 0], [L - hh * 1.4, hh], [L - hh * 1.4, size0 * .06], [0, size0 * .06]], 0, 0, col, { seed: 71, gap: 0, shadow: false, amp: .5 }); g.restore(); }
    else if (it.neq) { const cy = base - size0 * .33, s = size0 * .5; g.save(); g.translate(x + m.w / 2, cy); drawPoly('neq' + s, [[-s, -s * .42], [s, -s * .42], [s, -s * .2], [-s, -s * .2]], 0, 0, col, { seed: 72, gap: 0, shadow: false, amp: .6 }); drawPoly('neq2' + s, [[-s, s * .2], [s, s * .2], [s, s * .42], [-s, s * .42]], 0, 0, col, { seed: 73, gap: 0, shadow: false, amp: .6 }); drawPoly('neq3' + s, [[s * .45, -s * .85], [s * .72, -s * .72], [-s * .45, s * .85], [-s * .72, s * .72]], 0, 0, col, { seed: 74, gap: 0, shadow: false, amp: .6 }); g.restore(); }
    else if (it.plus) { g.save(); g.translate(x + m.w / 2, base - size0 * .3); shape('plusb', PLUS, 0, 0, size0 * .88, INK, { gap: 0, shadow: false, seed: 75 }); shape('plusp', PLUS, 0, 0, size0 * .62, PAP, { gap: 0, shadow: false, seed: 76 }); g.restore(); }
    else if (it.cut) { const a = m.a; drawLine(a.l, x - a.i0, base, { col, seed: it.seed ?? 9, jit: .6, gap: 2, shadow: true }); }
    else { g.save(); g.globalAlpha = o.a ?? 1; g.font = fontOf(it.size ?? size0, it); g.letterSpacing = (it.mono ? .5 : 0) + 'px'; g.textAlign = 'left'; g.textBaseline = 'alphabetic'; g.fillStyle = col; g.fillText(NFC(it.s), x + m.abl, base); g.restore(); }
    asc = Math.max(asc, m.asc); desc = Math.max(desc, m.desc); x += m.w + gap;
  });
  addBox(id, items.map(i => i.s || (i.arrow ? '→' : i.neq ? '≠' : '+')).join(' '), x00, base - asc, x00 + tot, base + desc, { grp: o.grp, ctr: o.ax ? null : cx, done: NOW >= (o.t0 ?? 0) + .3, size: size0 });
  return { w: tot, asc, desc };
}
// thẻ giấy cắt, đáp từ ngoài vào, dừng đột ngột. inner(k) vẽ chữ trong hệ toạ độ tuyệt đối (đã bù dịch)
function card(o, inner) {
  if (NOW < o.t0) return; const k = clamp((NOW - o.t0) / (o.d ?? 0.2)), e = eo(k), dx = (o.from?.[0] ?? 0) * (1 - e), dy = (o.from?.[1] ?? -46) * (1 - e), cxx = o.x ?? CX, cy = o.y + o.h / 2;
  g.save(); g.translate(dx, dy); if (o.tilt) { g.translate(cxx, cy); g.rotate(o.tilt * Math.PI / 180); g.translate(-cxx, -cy); }
  g.save(); g.translate(cxx, o.y);                                 // đa giác cắt một lần ở toạ độ cục bộ (thẻ trượt vẫn giữ nguyên mép cắt)
  if (o.border) piece(roughC(`${o.id}b${o.w}${o.h}`, () => rectP(-o.w / 2 - o.bw, -o.bw, o.w + 2 * o.bw, o.h + 2 * o.bw), (o.seed ?? 3) + 9, 1.4, 10), o.border, { gap: 0 });
  piece(roughC(`${o.id}${o.w}${o.h}`, () => rectP(-o.w / 2, 0, o.w, o.h), o.seed ?? 3, 1.4, 10), o.col, { gap: o.gap ?? 2.4 });
  g.restore();
  CUR = { dx, dy, done: k >= 1 }; inner && inner(k); CUR = { dx: 0, dy: 0, done: true }; g.restore();
}
const landK = (t0, d = .2) => clamp((NOW - t0) / d);
// khối code mono, căn khối theo giữa 540 (nét mực dòng dài nhất), dòng căn trái. lines: [{s,col,a}] ; reveal: số ký tự đã gõ theo dòng
function CODE(id, lines, base0, lh, size, o = {}) {
  const font = `600 ${size}px JBM`; g.save(); g.font = font; g.letterSpacing = '.5px'; g.textAlign = 'left'; g.textBaseline = 'alphabetic';
  const ms = lines.map(l => g.measureText(l.s)), W0 = Math.max(...ms.map(m => m.width)); let left = CX - W0 / 2;
  { const lo = Math.min(...ms.map(m => left - m.actualBoundingBoxLeft)), hi = Math.max(...ms.map(m => left + m.actualBoundingBoxRight)); left += CX - (lo + hi) / 2; }     // khối căn theo bề rộng dòng dài nhất; thụt đầu dòng giữ nguyên
  let asc = 0, desc = 0, x0 = 1e9, x1 = -1e9;
  lines.forEach((l, i) => { const m = ms[i]; asc = Math.max(asc, m.actualBoundingBoxAscent); desc = Math.max(desc, m.actualBoundingBoxDescent); x0 = Math.min(x0, left - m.actualBoundingBoxLeft); x1 = Math.max(x1, left + m.actualBoundingBoxRight);
    const nch = o.chars ? clamp(o.chars(i, l), 0, l.s.length) : l.s.length; if (nch <= 0 || l.hide) return; g.globalAlpha = l.a ?? 1; g.fillStyle = l.col || PAP; g.fillText(l.s.slice(0, Math.floor(nch)), left, base0 + i * lh); });
  g.restore();
  const vis = lines.map((l, i) => i).filter(i => !lines[i].hide);
  if (vis.length) addBox(id, vis.map(i => lines[i].s).join('\n'), x0, base0 + vis[0] * lh - asc, x1, base0 + vis[vis.length - 1] * lh + desc, { grp: o.grp, ctr: CX, done: o.done ?? true, size });
  return { left, w: W0 };
}
// ───────── silhouette "trình duyệt" (hồ sơ, nhìn sang phải, không mũ/áo khoác; chỉ nét + khe khớp) ─────────
const limb = (a, b, w0, w1) => { const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L; return [[a[0] + nx * w0 / 2, a[1] + ny * w0 / 2], [b[0] + nx * w1 / 2, b[1] + ny * w1 / 2], [b[0] - nx * w1 / 2, b[1] - ny * w1 / 2], [a[0] - nx * w0 / 2, a[1] - ny * w0 / 2]]; };
function figure(cx, fy, h, ph, walk, lean = 0) {
  const u = h / 7; g.save(); g.translate(cx, fy);
  silhouette(() => {
    const bob = walk ? -Math.abs(Math.sin(ph)) * u * .1 : 0, hip = [0, -3.28 * u + bob], sh = [lean * u, -5.3 * u + bob];
    const P = (pts, seed) => piece(rough2(pts, seed, 0.9), INK, { cut: 0 });
    const leg = (s, front) => { const th = walk ? Math.sin(ph + (front ? 0 : Math.PI)) * .5 : (front ? .06 : -.06), bend = walk ? Math.max(0, Math.sin(ph + (front ? 0 : Math.PI) + 1.3)) * .75 : 0;
      const k = [hip[0] + Math.sin(th) * 1.62 * u, hip[1] + Math.cos(th) * 1.62 * u], th2 = th - bend, f = [k[0] + Math.sin(th2) * 1.62 * u, k[1] + Math.cos(th2) * 1.62 * u];
      P(limb(hip, k, .84 * u, .6 * u), s); P(limb(k, f, .56 * u, .4 * u), s + 1); P([[f[0] - .2 * u, f[1] - .14 * u], [f[0] + .78 * u, f[1] + .0 * u], [f[0] + .78 * u, f[1] + .24 * u], [f[0] - .22 * u, f[1] + .24 * u]], s + 2); };
    leg(10, false);
    P([[sh[0] - .7 * u, sh[1] - .06 * u], [sh[0] + .66 * u, sh[1] + .0 * u], [hip[0] + .54 * u, hip[1] + .16 * u], [hip[0] - .54 * u, hip[1] + .16 * u]], 20);        // thân
    P(limb([sh[0], sh[1] - .02 * u], [sh[0] + .05 * u, sh[1] - .56 * u], .46 * u, .4 * u), 21);                                                              // cổ
    P(ellP(sh[0] + .1 * u, sh[1] - 1.05 * u, .5 * u, .6 * u, 30, .08), 22); P([[sh[0] + .5 * u, sh[1] - 1.1 * u], [sh[0] + .8 * u, sh[1] - .9 * u], [sh[0] + .48 * u, sh[1] - .82 * u]], 23);   // đầu + mũi
    leg(30, true);
    const arm = (s, sw) => { const a = sw, el = [sh[0] + Math.sin(a) * 1.3 * u, sh[1] + .15 * u + Math.cos(a) * 1.3 * u], hand = [el[0] + Math.sin(a + .5 + (walk ? .3 : 0)) * 1.2 * u, el[1] + Math.cos(a + .5 + (walk ? .3 : 0)) * 1.2 * u];
      P(limb([sh[0], sh[1] + .15 * u], el, .56 * u, .42 * u), s); P(limb(el, hand, .42 * u, .3 * u), s + 1); P([[hand[0] - .16 * u, hand[1] - .1 * u], [hand[0] + .5 * u, hand[1] + .2 * u], [hand[0] - .1 * u, hand[1] + .34 * u]], s + 2); };
    arm(40, walk ? -Math.sin(ph) * .5 : .08); arm(50, walk ? Math.sin(ph) * .5 + .12 : -.04);
    slit(sh[0], sh[1] + .12 * u, 0, .2 * u, 1.4); slit(hip[0], hip[1] + .06 * u, 0, .16 * u, 1.4);
  }, { shadow: true });
  g.restore();
}
// ───────── dải phụ đề (giữa x=540; đáy ≤ 1432) ─────────
const SUBS = TL.cues.filter(c => c.burn);
function subtitles(t) {
  const c = SUBS.find(c => t >= c.t0 && t < c.t1 + 0.12); if (!c) return;
  const lines = NFC(c.text).split('\n'), ground = GROUND[sceneAt(t)], lightStrip = (ground === INK), size0 = 44;
  let size = size0, ws; for (;;) { ws = lines.map(l => inkM(l, `600 ${size}px LSpartan`, 0)); if (Math.max(...ws.map(m => m.w)) <= 700 || size <= 40) break; size -= 2; }
  const wmax = Math.max(...ws.map(m => m.w)), lh = Math.round(size * 1.22), padX = 30, padY = 16, hh = lines.length * lh + padY * 2 - 8, bot = 1432, top = bot - hh, k = clamp((t - c.t0) / .18), e = eo(k), off = -70 * (1 - e);
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = k;
  const x0 = CX - wmax / 2 - padX, x1 = CX + wmax / 2 + padX, bev = 12, pts = [[x0 + bev, top], [x1, top], [x1 - bev, bot], [x0, bot]];
  g.translate(off, 0); g.translate(CX, (top + bot) / 2); g.rotate(-0.0085); g.translate(-CX, -(top + bot) / 2);
  S.bg = GROUND[sceneAt(t)]; piece(roughC('sub' + Math.round(wmax) + lines.length + size, () => pts, 77, 1.1, 10), lightStrip ? PAP : INK, { gap: 2, shadow: true });
  const col = lightStrip ? INK : PAP;
  lines.forEach((l, i) => { const m = ws[i], base = top + padY + (i + 1) * lh - 10; g.font = `600 ${size}px LSpartan`; g.letterSpacing = '0px'; g.textAlign = 'left'; g.textBaseline = 'alphabetic'; g.fillStyle = col; g.fillText(l, CX - m.w / 2 + m.abl, base);
    BOX.push({ id: 'sub' + i, text: l, x0: CX - m.w / 2 + off, x1: CX + m.w / 2 + off, y0: base - m.asc, y1: base + m.desc, a: 1, done: k >= 1, grp: 'sub', ctr: CX, u: false, size }); });
  g.restore();
}
// ───────── máy ─────────
function camera(t) {
  if (Q.has('nocam')) return { s: 1, ty: 0, py: 960 };
  let s = 1, ty = 0, py = 960;
  if (t >= K.beat2 && t < K.beat3) { s = 1 + .05 * seg(t, K.beat2 + .2, K.beat3 - .2); py = 800; }                                         // đẩy chậm
  else if (t >= K.beat3 && t < K.beat4) { s = 1 + .1 * eo(seg(t, T.s3.v40 - .1, T.s3.v40 + .22)); py = 980; }                              // đẩy mạnh vào "40"
  else if (t >= K.beat4 && t < K.beat5) { ty = -40 * eio(seg(t, T.s4.pan0, T.s4.pan0 + 4.6)); }                                           // lia dọc
  else if (t >= K.beat7 && t < K.beat8) { const d = t - T.s7.tri; if (d >= 0 && d < 1 / 12) ty = 9; else if (d >= 1 / 12 && d < 2 / 12) ty = -7; }   // rung 2 khung
  else if (t >= K.beat8 && t < K.beat9) { s = 1.04 - .04 * eio(seg(t, K.beat8, K.beat8 + 3.4)); py = 640; }                                // kéo lùi
  else if (t >= K.beat9) { s = 1 + .55 * (1 - eio(seg(t, K.beat9 + .06, K.beat9 + .96))); py = 730; }                                       // kéo ra
  return { s, ty, py };
}
// ═════════════ CẢNH ═════════════
function s1(t) {
  const sh = T.s1, walk = t >= sh.walk && t < K.b1_csrf;
  // khối "trang khác" (vỡ ở cuối nhịp)
  const brk = t - sh.shatter, bx = CX, by = 300, bw = 540, bh = 170;
  if (brk < 0) {
    card({ id: 'bl', x: bx, y: by, w: bw, h: bh, col: PAPD, t0: -1, seed: 4, border: INK, bw: 4 }, () => CT('trang khác', CX, by + 122, 92, INK, { id: 'trangkhac', seed: 5 }));
  } else if (t < sh.csrf + .5) {   // vỡ thành 7 dải: bay lên, lơ lửng, rồi bị hút về chỗ các chữ
    const n = 7, sw = bw / n, slotX = [CX - 150, CX - 50, CX + 50, CX + 150, CX, CX, CX];
    for (let i = 0; i < n; i++) { const k = eo(seg(brk, i * .015, .42)), back = eo(seg(t, sh.csrf - .2, sh.csrf + .3)), xx = bx - bw / 2 + i * sw + sw / 2, yy = by + bh / 2;
      const hx = [150, 300, 430, 650, 780, 920, 90][i], hy = [380, 330, 410, 340, 400, 330, 420][i];
      let px = lerp(xx, hx, k), py = lerp(yy, hy - 30 * Math.sin(k * 3.1), k), rot = (i % 2 ? 1 : -1) * (.3 + i * .1) * k;
      if (i < 4) { px = lerp(px, slotX[i], back); py = lerp(py, 400, back); rot *= (1 - back); } else { py -= 70 * back; }
      const al = i < 4 ? 1 - clamp((t - (sh.csrf + .25)) / .2) : 1 - clamp((t - (sh.csrf - .25)) / .2);
      if (al <= 0) continue; g.save(); g.translate(px, py); g.rotate(rot); g.globalAlpha = al; drawPoly('strip' + i, [[-sw / 2, -bh / 2], [sw / 2 - 2, -bh / 2], [sw / 2 - 2, bh / 2], [-sw / 2, bh / 2]], 0, 0, i < 4 ? PAPD : INK, { seed: 80 + i, gap: 0 }); g.restore(); }
  }
  if (t >= sh.csrf) CT('CSRF', CX, 484, 236, INK, { t0: sh.csrf, stag: .07, id: 'csrf', seed: 12, jit: .8 });
  // trình duyệt (silhouette) đứng trên trục
  const ph = tw(t - sh.walk) * 5.6; figure(CX, 740, 220, ph, walk, walk ? .12 : 0);
  // mũi tên đứt nét mang thẻ request xuống ngân hàng
  dashedArrow('da', CX, 768, 928, 12, INKL, walk || t >= sh.walk ? (t - sh.walk) * 70 : 0);
  const ck = eo(seg(t, sh.reqGo, sh.reqEnd)), ry = lerp(772, 858, ck) + (t >= sh.reqEnd ? 3 * Math.exp(-(t - sh.reqEnd) * 14) * Math.sin((t - sh.reqEnd) * 60) : 0);
  card({ id: 'req', x: CX, y: ry, w: 440, h: 62, col: RED, t0: -1, seed: 6, gap: 2 }, () => ST('request chuyển tiền', CX, ry + 42, 34, PAP, { id: 'reqtxt', grp: 'req' }));
  // khối ngân hàng
  card({ id: 'bank', x: CX, y: 940, w: 720, h: 290, col: INK, t0: -1, seed: 8, gap: 2.4 }, () => {
    card({ id: 'bkt', x: CX, y: 954, w: 300, h: 46, col: PAP, t0: -1, seed: 9, gap: 0, shadow: false }, () => ST('đã đăng nhập', CX, 986, 30, INK, { id: 'dangnhap', grp: 'bank' }));
    CT('bank.example', CX, 1104, 100, PAP, { id: 'bankex', grp: 'bank', seed: 14 });
    cookie(CX, 1176, 28, 1);
  });
  card({ id: 'vd', x: CX, y: 1250, w: 300, h: 44, col: PAPD, t0: -1, tilt: -2, seed: 10, border: INK, bw: 3, gap: 0 }, () => ST('Ví dụ giả định', CX, 1281, 30, INK, { id: 'vidu', grp: 'vd' }));
}
function s2(t) {
  const s = T.s2;
  card({ id: 'br', x: CX, y: 290, w: 500, h: 160, col: PAP, t0: -1, seed: 11 }, () => CT('Trình duyệt', CX, 402, 92, INK, { id: 'trinhduyet', seed: 15 }));
  card({ id: 'bn', x: CX, y: 470, w: 640, h: 60, col: PAPD, t0: s.note, seed: 12, from: [0, -40] }, () => ST('Trình duyệt tự gửi cookie', CX, 512, 38, INK, { id: 'tugui' }));
  const ka = seg(t, s.arrows, s.arrows + .55);
  arrowDown('aL', 400, 575, 903, 16, PAP, ka); arrowDown('aR', 680, 575, 903, 16, RED, ka);
  // cookie đi theo mũi tên rồi gắn vào request (click)
  const kc = eo(seg(t, s.arrows + .1, s.arrows + .8)); if (ka > 0) { cookie(400, lerp(585, 790, kc), 32, 1); cookie(680, lerp(585, 790, kc), 32, 1); }
  card({ id: 'ot', x: 680, y: 676, w: 236, h: 46, col: PAPD, t0: s.other, seed: 13, from: [0, -30], gap: 1.6 }, () => ST('từ trang khác', 680, 708, 28, INK, { id: 'tutrang', grp: 'ot' }));
  card({ id: 'sv', x: CX, y: 925, w: 500, h: 200, col: PAP, t0: -1, seed: 14 }, () => {
    CT('Server', CX, 1006, 90, INK, { id: 'server', seed: 16 });
    if (t >= s.q) { const k = eo(seg(t, s.q, s.q + .25)); g.save(); g.translate(CX, 1074); g.scale(.4 + .6 * k, .4 + .6 * k); drawPoly('qb', circP(0, 0, 38, 0), 0, 0, RED, { seed: 91, gap: 0 }); g.restore(); if (k > .8) CT('?', CX, 1096, 70, PAP, { id: 'q', seed: 18, stag: 0, t0: s.q + .15, grp: 'q' }); }
  });
  card({ id: 'hd', x: CX, y: 1150, w: 720, h: 112, col: PAP, t0: s.hedge, seed: 15, from: [0, 40] }, () => {
    ST('Nếu server chỉ tin cookie', CX, 1196, 36, INK, { id: 'neu1', grp: 'hd' });
    RUN('neu2', CX, 1244, [{ arrow: true, col: RED, w: 46 }, { s: 'không phân biệt được', col: INK, w: 600 }], { size: 36, grp: 'hd', gap: 12 });
  });
  card({ id: 'lt', x: 400, y: 608, w: 220, h: 48, col: PAP, t0: s.real, seed: 16, gap: 1.6, from: [-30, 0] }, () => ST('request thật', 400, 641, 30, INK, { id: 'rthat', grp: 'lb' }));
  card({ id: 'lf', x: 680, y: 608, w: 220, h: 48, col: RED, t0: s.fake, seed: 17, gap: 1.6, from: [30, 0], border: PAP, bw: 3 }, () => { ST('request giả', 680, 641, 30, PAP, { id: 'rgia', grp: 'lb' }); });
}
function s3(t) {
  const s = T.s3, c = ON.code.s3, r = ON.res.s3;
  card({ id: 'sim', x: CX, y: 290, w: 560, h: 62, col: INK, t0: s.tag, seed: 21, from: [0, -50] }, () => ST('Mô phỏng · dữ liệu giả', CX, 332, 36, PAP, { id: 'mophong' }));
  card({ id: 'code3', x: CX, y: 400, w: 720, h: 330, col: PAP, t0: s.code - .2, seed: 22, from: [0, -60] }, () => {
    const cps = 36; CODE('code3t', c.map((l, i) => ({ s: l, col: INK, a: 1 })), 400 + 70, 54, 34, { chars: (i, l) => (t - (s.code + i * .42)) * cps, grp: 'code', done: t > s.code + 4 * .42 + 1 });
  });
  card({ id: 'term3', x: CX, y: 790, w: 720, h: 282, col: INK, t0: s.code + 1.6, seed: 23, from: [-60, 0] }, () => {
    if (t >= s.real) ST(r[0], 240, 880, 38, PAP, { mono: true, al: 'l', id: 'real', grp: 'term3' });
    if (t >= s.forged) { ST(r[1], 240, 950, 38, PAP, { mono: true, al: 'l', id: 'forged', grp: 'term3' }); const k = eo(seg(t, s.forged, s.forged + .18)); g.save(); g.globalAlpha = k; shape('x3', CROSS, 800, 936, 54, RED, { seed: 24, gap: 0, shadow: false }); g.restore(); }
    if (t >= s.bal) { const k40 = seg(t, s.v40, s.v40 + .2); RUN('bal', 240, 1034, [{ s: 'balance: 100', mono: true, size: 38, col: PAP }, { arrow: true, col: PAP, w: 56 }, ...(t >= s.v40 ? [{ s: '40', mono: true, size: 38 + 20 * eo(k40), col: PAP }] : [])], { size: 38, grp: 'term3', gap: 12, ax: true }); }
  });
  card({ id: 'nt', x: CX, y: 1104, w: 720, h: 168, col: PAPD, t0: s.note, seed: 25, from: [0, 50] }, () => {
    ['Mô hình đơn giản: trình duyệt tự gửi', 'cookie là giả định, không phải', 'điều code chứng minh'].forEach((l, i) => ST(l, CX, 1154 + i * 46, 30, INK, { id: 'gd' + i, grp: 'gd' }));
  });
}
function s4(t) {
  const s = T.s4, c = ON.code.s4, r = ON.res.s4;
  card({ id: 'tt4', x: CX, y: 290, w: 720, h: 76, col: INK, t0: s.title, seed: 31, from: [0, -50] }, () => CT('CSRF token: mỗi session một token', CX, 348, 56, PAP, { id: 'tt4t', seed: 19, stag: .02 }));
  card({ id: 'ss', x: CX, y: 378, w: 470, h: 46, col: PAPD, t0: s.sess, seed: 32, from: [0, -30], gap: 1.6 }, () => ST('session = phiên đăng nhập', CX, 411, 30, INK, { id: 'sess' }));
  card({ id: 'code4', x: CX, y: 440, w: 720, h: 566, col: INK, t0: s.title, seed: 33, from: [0, 40] }, () => {
    const ki = seg(t, s.ins, s.ins + .3), n = [0, 1, 2], lines = c.map((l, i) => ({ s: l, col: PAP, a: (i <= 2 || i >= 8) ? .78 : 1 }));
    const W0 = Math.max(...c.map(l => inkM(l, '600 34px JBM', .5).w)), left = CX - W0 / 2, base0 = 440 + 66;
    // khe trống cho 5 dòng token (viền vàng nét đứt) rồi dải vàng đáp
    if (t < s.ins) { g.save(); g.strokeStyle = LEM; g.lineWidth = 4; g.setLineDash([16, 12]); g.strokeRect(CX - 340, base0 + 3 * 54 - 40, 680, 5 * 54 - 6); g.restore(); }
    else { const e = eo(ki); g.save(); g.globalAlpha = e; drawPoly('hl4', [[-340, 0], [340, 0], [340, 5 * 54 - 6], [-340, 5 * 54 - 6]], CX, base0 + 3 * 54 - 40 + (1 - e) * -24, LEM, { seed: 34, gap: 0, shadow: true }); g.restore(); }
    lines.forEach((l, i) => { if (i >= 3 && i <= 7) { l.col = INK; l.a = 1; l.hide = t < s.ins + .12 + (i - 3) * .24; } });
    CODE('code4t', lines, base0, 54, 34, { grp: 'code4', done: t > s.ins + 1.5 });
  });
  card({ id: 'term4', x: CX, y: 1040, w: 720, h: 192, col: PAPD, t0: s.t4, seed: 35, from: [0, 50] }, () => {
    const rows = [[r[0], s.forged, 'x'], [r[1], s.wrong, 'x'], [r[2], s.real, 'v']];
    rows.forEach(([txt, t0, kind], i) => { if (t < t0) return; ST(txt, 250, 1100 + i * 56, 36, INK, { mono: true, al: 'l', id: 'r4_' + i, grp: 'term4' }); const k = eo(seg(t, t0, t0 + .16)); g.save(); g.globalAlpha = k; if (kind === 'x') shape('x4', CROSS, 800, 1088 + i * 56, 40, RED, { seed: 36 + i, gap: 0, shadow: false }); else shape('v4', TICK, 800, 1088 + i * 56, 44, INK, { seed: 39, gap: 0, shadow: false }); g.restore(); });
  });
}
function s5(t) {
  const s = T.s5, c = ON.code.s5, r = ON.res.s5, dim = t >= s.r3 ? .6 : 1;
  card({ id: 'tt5', x: CX, y: 290, w: 720, h: 214, col: INK, t0: s.title, seed: 41, from: [0, -50] }, () => {
    RUN('t5a', CX, 358, [{ plus: true }, { s: 'Lớp bổ sung:', cut: true, size: 70, col: PAP }], { size: 70, grp: 't5', gap: 24 });
    CT('kiểm Origin / Referer', CX, 438, 64, PAP, { id: 't5b', seed: 20, grp: 't5', stag: .02 });
    ST('Nguồn: OWASP', CX, 492, 30, PAPD, { id: 'owasp', grp: 't5n' });
  });
  const row = (id, y, t0, a, kids) => card({ id, x: CX, y, w: 720, h: 100, col: PAP, t0, seed: 42 + y % 7, from: [-60, 0], gap: 2 }, () => { g.save(); g.globalAlpha = a; kids(); g.restore(); });
  row('row1', 520, s.r1, dim, () => ST('Origin', CX, 586, 46, INK, { id: 'row1t', grp: 'r1' }));
  row('row2', 636, s.r2, dim, () => RUN('row2t', CX, 700, [{ s: 'Thiếu Origin', col: INK }, { arrow: true, col: INK }, { s: 'kiểm Referer', col: INK }], { size: 42, grp: 'r2', gap: 14 }));
  card({ id: 'row3', x: CX, y: 752, w: 720, h: 100, col: PAP, t0: s.r3, seed: 49, from: [-60, 0], gap: 2, border: RED, bw: 4 }, () => RUN('row3t', CX, 814, [{ s: 'Không xác nhận được nguồn', col: INK, size: 36 }, { arrow: true, col: INK, w: 44 }, { s: 'từ chối', col: INK, size: 36 }], { size: 36, grp: 'r3', gap: 10 }));
  if (t >= s.code && t < s.out + .25) {
    card({ id: 'code5', x: CX, y: 890, w: 720, h: 190, col: INK, t0: s.code, seed: 50, from: [60, 0] }, () => { CODE('code5t', c.map((l, i) => ({ s: l, col: PAP, a: i === 0 ? .85 : 1 })), 890 + 66, 54, 34, { grp: 'code5', chars: (i, l) => (t - (s.code + .15 + i * .3)) * 40, done: t > s.code + 1.3 }); if (t >= s.ret) drawPoly('ret5', [[-300, 0], [300, 0], [300, 6], [-300, 6]], CX, 890 + 66 + 2 * 54 + 12, LEM, { seed: 51, gap: 0, shadow: false }); });
  }
  if (t >= s.term) card({ id: 'term5', x: CX, y: 890, w: 720, h: 140, col: INK, t0: s.term, seed: 52, from: [60, 0] }, () => {
    ST(r[0], 250, 950, 36, PAP, { mono: true, al: 'l', id: 'f5', grp: 'term5' }); shape('x5', CROSS, 790, 936, 38, RED, { seed: 53, gap: 0, shadow: false });
    if (t >= s.nohdr) { ST(r[1], 250, 1008, 36, PAP, { mono: true, al: 'l', id: 'n5', grp: 'term5' }); shape('x5b', CROSS, 790, 994, 38, RED, { seed: 54, gap: 0, shadow: false }); }
  });
}
function s6(t) {
  const s = T.s6;
  card({ id: 'tt6', x: CX, y: 290, w: 680, h: 108, col: PAP, t0: s.title, seed: 61, from: [0, -50] }, () => RUN('t6', CX, 370, [{ plus: true }, { s: 'SameSite: lớp bổ sung', cut: true, size: 70, col: INK }], { size: 70, grp: 't6', gap: 22 }));
  card({ id: 'ok6', x: CX, y: 436, w: 720, h: 250, col: PAP, t0: s.ok, seed: 62, from: [-70, 0] }, () => {
    shape('tk6', TICK, 262, 560, 86, INK, { seed: 63, gap: 0, shadow: false });
    CT('Đặt SameSite rõ ràng', 570, 540, 66, INK, { id: 'ok6t', seed: 21, grp: 'ok6' });
    ST('Đừng giả định trình duyệt', 570, 604, 32, INK, { id: 'ok6a', grp: 'ok6s', w: 500 }); ST('nào cũng tự bật', 570, 648, 32, INK, { id: 'ok6b', grp: 'ok6s', w: 500 });
  });
  card({ id: 'no6', x: CX, y: 724, w: 720, h: 200, col: INK, t0: s.no, seed: 64, from: [70, 0], border: RED, bw: 5 }, () => {
    shape('x6', CROSS, 262, 824, 96, RED, { seed: 65, gap: 0, shadow: false });
    CT('Dùng GET để đổi trạng thái', 570, 846, 56, PAP, { id: 'no6t', seed: 22, stag: .03 });
  });
  card({ id: 'lax6', x: CX, y: 966, w: 720, h: 230, col: PAPD, t0: s.lax, seed: 66, from: [-70, 0] }, () => {
    CT('Lax:', CX, 1056, 72, INK, { id: 'lax6a', seed: 23, grp: 'lax' }); CT('GET điều hướng vẫn gửi cookie', CX, 1146, 60, INK, { id: 'lax6b', seed: 24, stag: .03, grp: 'lax' });
  });
}
function s7(t) {
  const s = T.s7, k = eo(seg(t, s.tri, s.tri + .2));
  if (t >= s.tri) { g.save(); g.translate(CX, 445); g.scale(.5 + .5 * k, .5 + .5 * k); const T3 = [[0, -122], [136, 112], [-136, 112]]; drawPoly('war', T3, 0, 0, INK, { seed: 71, gap: 0, amp: 1.6 }); drawPoly('war2', [[0, -92], [104, 92], [-104, 92]], 0, 0, PAP, { seed: 72, gap: 0, shadow: false });
    drawPoly('wex', [[-9, -38], [9, -38], [6, 38], [-6, 38]], 0, 14, INK, { seed: 73, gap: 0, shadow: false }); drawPoly('wex2', circP(0, 0, 10, 12), 0, 66, INK, { seed: 74, gap: 0, shadow: false }); g.restore(); }
  card({ id: 'wc', x: CX, y: 620, w: 720, h: 250, col: INK, t0: s.card, seed: 75, from: [0, 60] }, () => {
    RUN('w1', CX, 692, [{ s: 'Có XSS', cut: true, size: 56, col: PAP }, { arrow: true, col: PAP, w: 60 }], { size: 56, grp: 'w', gap: 22 });
    CT('biện pháp chống CSRF', CX, 770, 56, PAP, { id: 'w2', seed: 25, grp: 'w', stag: .02 }); CT('có thể bị vượt qua', CX, 844, 56, PAP, { id: 'w3', seed: 26, grp: 'w', stag: .02, t0: s.card + .1 });
  });
  card({ id: 'xs', x: CX, y: 930, w: 480, h: 96, col: PAP, t0: s.neq, seed: 76, from: [0, 50] }, () => RUN('xss', CX, 1000, [{ s: 'XSS', cut: true, size: 68, col: INK }, { neq: true, col: RED }, { s: 'CSRF', cut: true, size: 68, col: INK }], { size: 68, grp: 'xs', gap: 22 }));
}
function s8(t) {
  const s = T.s8, kb = eo(seg(t, s.badges, s.badges + .25)); if (t >= s.badges) { g.save(); g.globalAlpha = kb; cookie(470, 340, 36, 1); tokenBadge(610, 340, 38); g.restore(); }
  card({ id: 'cl', x: CX, y: 440, w: 720, h: 290, col: INK, t0: s.close, seed: 81, from: [0, -60] }, () => {
    CT('Đừng coi cookie', CX, 530, 76, PAP, { id: 'cl1', seed: 27, grp: 'cl', stag: .03 }); CT('là bằng chứng', CX, 620, 76, PAP, { id: 'cl2', seed: 28, grp: 'cl', stag: .03, t0: s.close + .12 }); CT('duy nhất', CX, 710, 76, PAP, { id: 'cl3', seed: 29, grp: 'cl', stag: .03, t0: s.close + .24 });
  });
  card({ id: 'mine', x: CX, y: 800, w: 720, h: 170, col: PAPD, t0: s.mine, seed: 82, from: [0, 60], border: INK, bw: 4 }, () => {
    ST('Theo mình: request đổi', CX, 868, 42, INK, { id: 'm1', grp: 'mine' });
    RUN('m2', CX, 934, [{ s: 'trạng thái', col: INK }, { arrow: true, col: RED, w: 56 }, { s: 'CSRF token', col: INK }], { size: 42, grp: 'mine', gap: 14 });
  });
}
const STRIPC = [PAP, INKL, RED, PAP, LEM, INKL, RED, PAP];
function s9(t) {
  const s = T.s9;
  for (let i = 0; i < 8; i++) { const yy = i < 4 ? 300 + i * 58 : 930 + (i - 4) * 58, k = eo(seg(t, s.strips + .02 + i * .03, s.strips + .3 + i * .03));
    g.save(); g.globalAlpha = k; g.translate(0, (1 - k) * (i < 4 ? -30 : 30));
    piece(roughC('crs' + i, () => rectP(CX - 300, yy, 600, 44), 90 + i, 1.2, 10), STRIPC[i], { gap: 0, shadow: true });
    const mk = [circP(CX - 266, yy + 22, 11, 14), rectP(CX - 276, yy + 12, 20, 20), [[CX - 276, yy + 32], [CX - 256, yy + 32], [CX - 266, yy + 12]], circP(CX - 266, yy + 22, 11, 14), rectP(CX - 276, yy + 12, 20, 20), [[CX - 276, yy + 32], [CX - 256, yy + 32], [CX - 266, yy + 12]], circP(CX - 266, yy + 22, 11, 14), rectP(CX - 276, yy + 12, 20, 20)][i];
    piece(roughC('crm' + i, () => mk, 100 + i, .6, 8), i === 1 || i === 5 ? PAP : INK, { gap: 0, shadow: false });
    piece(roughC('crl' + i, () => rectP(CX - 220, yy + 18, 360 - (i * 23) % 120, 8), 110 + i, .8, 8), i === 1 || i === 5 ? PAP : INK, { gap: 0, shadow: false }); g.restore(); }
  CT('CSRF', CX, 840, 250, PAP, { t0: s.title, stag: .08, id: 'csrf9', seed: 12, jit: .8 });
  if (t >= s.tts) { const k = eo(seg(t, s.tts, s.tts + .25)); g.save(); g.globalAlpha = k; ST('Giọng đọc tạo bằng TTS (AI)', CX, 1236, 34, PAP, { id: 'tts', w: 500 }); g.restore(); }
}
const SCENES = [s1, s2, s3, s4, s5, s6, s7, s8, s9];
function frame(t) {
  NOW = t; BOX = []; CUR = { dx: 0, dy: 0, done: true }; CAMX = camera(t);
  const si = sceneAt(t); g.setTransform(1, 0, 0, 1, 0, 0); g.setTransform(CAMX.s, 0, 0, CAMX.s, CX - CX * CAMX.s, CAMX.py - CAMX.py * CAMX.s + CAMX.ty);
  clear(GROUND[si]); S.bg = GROUND[si]; g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
  BASEY = OY[si]; g.save(); g.translate(0, BASEY); SCENES[si](t); g.restore();
  g.setTransform(1, 0, 0, 1, 0, 0); S.bg = GROUND[si]; subtitles(t);
}
// ───────── sự kiện âm thanh (mix.py đọc events.json) ─────────
const EV = []; const ev = (t, type, o = {}) => EV.push({ t: +t.toFixed(3), type, ...o });
[0, K.beat2, K.beat3, K.beat4, K.beat5, K.beat6, K.beat7, K.beat8, K.beat9].forEach((t, i) => ev(Math.max(0, t), 'stab', { i }));
ev(T.s1.reqGo, 'shh'); ev(T.s1.reqEnd, 'slap'); ev(T.s1.shatter, 'shatter'); for (let i = 0; i < 4; i++) ev(T.s1.csrf + i * .07 + .1, 'slap', { v: .8 });
ev(T.s2.note, 'slap'); ev(T.s2.arrows + .8, 'click'); ev(T.s2.arrows + .85, 'click'); ev(T.s2.other, 'slap'); ev(T.s2.q, 'flip'); ev(T.s2.hedge, 'slap'); ev(T.s2.real, 'slap', { v: .8 }); ev(T.s2.fake, 'slap'); ev(T.s2.fake + .02, 'sting');
ev(T.s3.tag, 'slap'); for (let i = 0; i < 5; i++) ev(T.s3.code + i * .42, 'type', { n: 14 }); ev(T.s3.code + 1.6, 'shh'); ev(T.s3.note, 'slap'); ev(T.s3.real, 'slap'); ev(T.s3.forged, 'slap', { v: 1.1 }); ev(T.s3.bal, 'slap'); ev(T.s3.v40, 'low');
ev(T.s4.title, 'slap'); ev(T.s4.sess, 'slap', { v: .7 }); for (let i = 0; i < 5; i++) ev(T.s4.ins + .12 + i * .24, 'type', { n: 10 }); ev(T.s4.forged, 'stamp'); ev(T.s4.wrong, 'stamp'); ev(T.s4.real, 'slap', { v: .6 });
ev(T.s5.title, 'slap'); ev(T.s5.r1, 'slap'); ev(T.s5.r2, 'slap'); ev(T.s5.code, 'shh'); for (let i = 0; i < 3; i++) ev(T.s5.code + .15 + i * .3, 'type', { n: 12 }); ev(T.s5.ret, 'stamp'); ev(T.s5.out, 'shh'); ev(T.s5.term, 'slap'); ev(T.s5.r3, 'slap'); ev(T.s5.r3 + .1, 'stamp'); ev(T.s5.nohdr, 'stamp');
ev(T.s6.title, 'slap'); ev(T.s6.ok, 'slap'); ev(T.s6.no, 'slap'); ev(T.s6.lax, 'slap');
ev(T.s7.tri, 'slap', { v: 1.1 }); ev(T.s7.tri + .05, 'warn'); ev(T.s7.card, 'slap'); ev(T.s7.neq, 'slap');
ev(T.s8.badges, 'slap', { v: .7 }); ev(T.s8.close, 'slap'); ev(T.s8.close + .12, 'slap', { v: .7 }); ev(T.s8.close + .24, 'slap', { v: .7 }); ev(T.s8.mine, 'slap'); ev(K.b8_csrf + .5, 'button');
ev(K.beat9 + .06, 'pull'); for (let i = 0; i < 4; i++) ev(T.s9.title + i * .08 + .05, 'slap', { v: .6 }); ev(T.s9.tts, 'click');
EV.sort((a, b) => a.t - b.t);
window.DUR = DUR; window.EV = EV; window.SUBS = SUBS.map(c => ({ t0: c.t0, t1: c.t1, text: c.text }));
window.TEXTS = t => { frame(t); return BOX; };
window.MOVING = t => { const c = camera(t); return c.s !== 1 || c.ty !== 0; };
window.render = t => { frame(t); paperFinish(); };
window.READY = true;
