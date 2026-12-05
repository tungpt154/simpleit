// film.js — ALG-01 "Vì sao 0.1 + 0.2 != 0.3?" · Dark Tech Keynote, 1080×1920, 24 fps.
// Mọi mốc thời gian lấy từ timeline.json (tools/prepare.py: mốc từ lời đọc thật). render(t) là hàm thuần của t.
// Bố cục: cụm chính đối xứng quanh x=540 trong x=180–900 (tránh 180 px UI phải ⇒ chừa đều hai bên); nội dung y=250–1290, toast phụ đề y≈1300–1440.
import * as E from './engine.js';
const { W, H, PAL, clamp, lerp, seg, ss, eo, ei, eio, back, hash } = E;

let T, K, CUES;
export function setTimeline(tl) { T = tl; K = tl.K; CUES = tl.cues; }
export const dur = () => T.dur;

// Chuỗi trên màn hình — tính bằng máy ở research/code/onscreen_lemo.py (chạy lại để kiểm), không gõ tay.
const BITS = '0011111110111001100110011001100110011001100110011001100110011010';   // 64 bit của 0.1 (binary64)
const EXACT = '0.1000000000000000055511151231257827021181583404541015625';          // Decimal(0.1)
const OUT = '0.30000000000000004';
const X0 = 180, CW = 720, CX = 540;          // khung nội dung đối xứng
const MONO = 34, LH = 60;                     // chữ code trong cửa sổ (≈27 ký tự sau ">>> " — style.md)
const font = E.font;

// ───────── tiện ích ─────────
const typed = (s, t, t0, cps = 16) => s.slice(0, Math.max(0, Math.floor((t - t0) * cps)));
const L1T = [.26, .40, .54, .86, .95, 1.05, 1.28, 1.42, 1.56];   // mốc từng ký tự của "0.1 + 0.2" theo lời đọc (QA lần 5)
const typedL1 = t => '0.1 + 0.2'.slice(0, L1T.filter(x => x <= t).length);
const typeEnd = (s, t0, cps = 16) => t0 + s.length / cps;
const pop = (t, t0, d = .25) => back(seg(t, t0, t0 + d), 1.3);   // xuất hiện: back-ease (STYLE §5)
function txt(g, s, x, y, o = {}) {
  const { px = 40, wt = 500, fam = 'ui', color = PAL.text, align = 'center', alpha = 1 } = o;
  if (alpha <= 0 || !s) return 0;
  g.save(); g.globalAlpha *= alpha; g.font = font(px, wt, fam); g.fillStyle = color; g.textAlign = align; g.textBaseline = 'alphabetic';
  if (fam === 'mono') g.letterSpacing = '0.5px';   // canvas không tắt được ligature trực tiếp; Chrome bỏ ligature khi letter-spacing ≠ 0 (== phải hiện 2 ký tự)
  g.fillText(s, x, y); const w = g.measureText(s).width; g.restore(); return w;
}
const mw = (g, s, px, wt = 500, fam = 'ui') => { g.save(); g.font = font(px, wt, fam); if (fam === 'mono') g.letterSpacing = '0.5px'; const w = g.measureText(s).width; g.restore(); return w; };

/** Cửa sổ (góc trên trái): thanh tiêu đề chỉ có một glyph nhỏ + tiêu đề, không có nút hệ thống (STYLE §2). Trả về y dòng đầu. */
function win(g, x, y, w, h, title, o = {}) {
  const { alpha = 1, sy = 1 } = o; if (alpha <= 0 || sy <= 0.01) return y + 56 + 50;
  g.save(); g.globalAlpha *= alpha;
  const cy = y + h / 2; g.translate(0, cy); g.scale(1, sy); g.translate(0, -cy);   // CRT-off: nén theo chiều dọc
  E.panel(g, x, y, w, h, { r: 22, fill: PAL.surf });
  g.fillStyle = 'rgba(255,255,255,.025)'; E.rr(g, x + 1, y + 1, w - 2, 56, 22); g.fill();
  g.fillStyle = PAL.line; g.fillRect(x, y + 56, w, 1);
  g.strokeStyle = PAL.dim; g.lineWidth = 2; g.beginPath(); g.moveTo(x + 26, y + 20); g.lineTo(x + 36, y + 28); g.lineTo(x + 26, y + 36); g.stroke();  // glyph ">"
  txt(g, title, x + 50, y + 37, { px: 24, fam: 'mono', color: PAL.dim, align: 'left' });
  g.restore();
  return y + 56 + 50;
}
/** Một dòng REPL: prompt mờ + code; trả về x cuối dòng. */
function line(g, prompt, code, x, y, o = {}) {
  const { color = PAL.text, alpha = 1, colorOf = null } = o;
  if (alpha <= 0) return x;
  let cx = x;
  if (prompt) cx += txt(g, prompt, cx, y, { px: MONO, fam: 'mono', color: PAL.mute, align: 'left', alpha });
  if (!colorOf) return cx + txt(g, code, cx, y, { px: MONO, fam: 'mono', color, align: 'left', alpha });
  for (const [s, c] of colorOf(code)) cx += txt(g, s, cx, y, { px: MONO, fam: 'mono', color: c, align: 'left', alpha });
  return cx;
}
const caretAt = (g, x, y, t, on = true) => on && E.caret(g, x + 6, y - MONO * .35, MONO * 1.1, { on: (Math.floor(t / .3125) % 2 ? .25 : 1), glow: 0, color: PAL.text });
function badge(g, s, x, y, t, t0, color, o = {}) {   // nhãn kết quả (False / True): pop + quầng
  const a = pop(t, t0) * (o.alpha ?? 1); if (a <= 0) return;
  const px = o.px ?? MONO; g.save(); g.globalAlpha *= clamp(a);
  const w = mw(g, s, px, 700, 'mono') + 28, h = px * 1.45, sc = .7 + .3 * a;
  g.translate(x + w / 2, y - px * .35); g.scale(sc, sc);
  E.glow(g, 0, 0, w * .9, color, .18 * (o.glow ?? 1));
  g.fillStyle = E.rgba(color, .14); E.rr(g, -w / 2, -h / 2, w, h, 10); g.fill();
  g.strokeStyle = E.rgba(color, .55); g.lineWidth = 1.5; E.rr(g, -w / 2 + .5, -h / 2 + .5, w - 1, h - 1, 10); g.stroke();
  txt(g, s, 0, px * .36, { px, wt: 700, fam: 'mono', color });
  g.restore();
}
/** Chuyển cảnh = phần tử UI nở ra (STYLE §6): cảnh mới vẽ trong khung bo góc lớn dần từ `src`; mở ~80 % ở mốc beat. */
function expand(g, t, t0, src, drawNew, drawOld) {
  const p = eo(seg(t, t0 - .06, t0 + .26));
  if (p >= 1) return drawNew();
  drawOld();
  const [sx, sy, sw, sh] = src, x = lerp(sx, 0, p), y = lerp(sy, 0, p), w = lerp(sw, W, p), h = lerp(sh, H, p);
  g.save(); E.rr(g, x, y, w, h, lerp(22, 0, p)); g.clip(); drawNew(); g.restore();
  g.save(); g.strokeStyle = `rgba(255,255,255,${.12 * (1 - p)})`; g.lineWidth = 1; E.rr(g, x + .5, y + .5, w - 1, h - 1, lerp(22, 0, p)); g.stroke(); g.restore();
}
function stage(g, o = {}) { E.bg(g, { cy: H * .3 }); E.grid(g, { ox: CX, oy: 960, alpha: o.grid ?? 1, ...(o.gridT || {}) }); }

// ───────── S1–S3: con số → REPL python3 + node ─────────
const W1 = [X0, 440, CW, 400], W2 = [X0, 880, CW, 330];
function four(g) { // vị trí chữ "4" của dòng kết quả trong W1 (thế giới)
  g.save(); g.font = font(MONO, 500, 'mono'); g.letterSpacing = '0px';   // đo đúng như E.scramble vẽ: từng ký tự, tracking 0 (QA lần 3: lệch 89 px ở zoom ×9)
  const adv = [...OUT].map(c => g.measureText(c).width), m4 = g.measureText('4'); g.restore();
  // tâm NÉT MỰC của chữ "4" (không phải tâm ô ký tự): ở zoom ×9, nét lệch trong ô thành ~5 px trên màn hình
  const x = X0 + 36 + adv.slice(0, -1).reduce((a, b) => a + b, 0) + (m4.actualBoundingBoxRight - m4.actualBoundingBoxLeft) / 2;
  return [x, W1[1] + 56 + 50 + LH - MONO * .35];
}
const LOCK4 = 1.875, LOCKSTEP = .039, RES0 = 1.72;   // RES0: Enter → bắt đầu in kết quả (sau "vào Python")
const locks = () => [...OUT].map((c, i) => LOCK4 + (OUT.length - 1 - i) * LOCKSTEP);   // khoá phải → trái, chữ "4" trước
function camA(g, t) {
  const [fx, fy] = four(g);
  // Mở đầu hiện ĐỦ thông tin (người dùng 2026-11-28): khung vừa trọn hai dòng `>>> 0.1 + 0.2` và kết quả, rộng ≤ 700 px quanh x=540, rồi kéo lùi
  g.save(); g.font = font(MONO, 500, 'mono'); g.letterSpacing = '0px';
  const lw = [...OUT].reduce((a, c) => a + g.measureText(c).width, 0); g.restore();
  const z0 = 1.4, lx = CX, ly = W1[1] + 56 + 50 + LH / 2 - MONO * .35;   // ×1,4 quanh tâm cửa sổ: thấy trọn cửa sổ (x≈36–1044) và cả hai dòng
  const f = monoKeys([[0, Math.log(z0)], [2.9, Math.log(z0)], [4.9, 0]]), z = Math.exp(f(t));
  const u = ss(seg(t, 2.9, 4.9));   // kéo lùi khi số đã khoá xong (≈2.6 s)
  let cam = E.camera({ x: lerp(lx, CX, u), y: lerp(ly, 960, u), zoom: z });
  if (t > K.beat2_end) {   // lặn vào chữ "4" (log-zoom) trước khi cắt sang S4
    const p = ei(seg(t, K.beat2_end + .1, K.beat3 + .02));
    cam = E.camera({ x: lerp(CX, fx, ss(seg(t, K.beat2_end, K.beat2_end + .4))), y: lerp(960, fy, ss(seg(t, K.beat2_end, K.beat2_end + .4))), zoom: Math.exp(p * Math.log(40)) });
  }
  return cam;
}
function sceneA(g, t, o = {}) {
  const cam = o.cam ?? camA(g, t);
  stage(g, { gridT: { ox: cam.proj(CX, 960).x, oy: cam.proj(CX, 960).y, scale: cam.zoom } });
  cam.apply(g);
  let y = win(g, ...W1, 'python3');
  const xL = X0 + 36;
  line(g, '>>> ', o.fourGrey ? '0.1 + 0.2' : typedL1(t), xL, y);   // gõ theo mốc từ của lời đọc "Gõ 0.1 cộng 0.2"
  // dòng kết quả: khoá từ nhiễu glyph; chữ "4" đỏ (màu "lỗi") tới bước ngoặt, rồi về màu chữ thường
  if (o.fourGrey || t >= RES0) E.scramble(g, OUT, xL, y + LH, o.fourGrey ? 99 : t, o.fourGrey ? [0] : locks(), { px: MONO, wt: 500, fam: 'mono', tracking: 0,
    colorOf: i => i === OUT.length - 1 && !o.fourGrey ? PAL.red : PAL.text });
  if (o.fourGrey) return;
  const q = '0.1 + 0.2 == 0.3', t3 = K.beat2 + .05;
  const x3 = line(g, '>>> ', typed(q, t, t3), xL, y + 2 * LH, { alpha: clamp((t - 4.4) * 4) });
  caretAt(g, x3, y + 2 * LH, t, t > 4.4 && t < typeEnd(q, t3) + .4);
  badge(g, 'False', xL - 14, y + 3 * LH, t, K.b2_false, PAL.red);
  // node: nở ra từ đáy W1
  const tn = K.b2_bug;   // mở sớm để dòng `false` hiện > 1 s trước khi máy lặn (QA/fact-check v1.3)
  if (t > tn - .1) {
    const p = eo(seg(t, tn - .06, tn + .26)), [x, yy, w, h] = W2;
    g.save(); g.globalAlpha *= clamp(p * 1.5);
    const hh = lerp(40, h, p); const y2 = win(g, x, yy, w, hh, 'node');
    if (p > .9) {
      const a = '0.1 + 0.2', b = '0.1 + 0.2 === 0.3', ta = tn + .3, tb = typeEnd(a, ta, 22) + .25;
      line(g, '> ', typed(a, t, ta, 22), xL, y2);
      if (t > tb - .12) line(g, '', OUT, xL, y2 + LH);
      line(g, '> ', typed(b, t, tb, 22), xL, y2 + 2 * LH, { alpha: t > tb ? 1 : 0 });
      badge(g, 'false', xL - 14, y2 + 3 * LH, t, typeEnd(b, tb, 22) + .15, PAL.red, { glow: .5 });
    }
    g.restore();
  }
}
function monoKeys(keys) {   // nội suy đơn điệu (core/lib.js monotone), giữ ở đây để không phụ thuộc thứ tự import
  const xs = keys.map(k => k[0]), ys = keys.map(k => k[1]);
  return t => { if (t <= xs[0]) return ys[0]; if (t >= xs[xs.length - 1]) return ys[ys.length - 1];
    let i = 0; while (t > xs[i + 1]) i++; const u = ss((t - xs[i]) / (xs[i + 1] - xs[i])); return lerp(ys[i], ys[i + 1], u); };
}

// ───────── S4: float · 64 bit · hệ nhị phân ─────────
const GC = 56, GG = 8, GX = CX - (8 * GC + 7 * GG) / 2, GY = 720;
function sceneB(g, t) {
  stage(g);
  const z = lerp(1, 1.04, seg(t, K.beat3, K.beat4)); g.save(); g.translate(CX, 900); g.scale(z, z); g.translate(-CX, -900);
  const aF = pop(t, K.b3_float);
  if (aF > 0) { g.save(); g.globalAlpha = clamp(aF); txt(g, 'float', CX, 500 + (1 - aF) * 20, { px: 150, wt: 600, fam: 'disp' }); g.restore(); }
  txt(g, 'số dấu phẩy động · 64 bit', CX, 590, { px: 40, color: PAL.dim, alpha: clamp((t - K.b3_64) * 5) });
  txt(g, 'cách máy mã hoá 0.1 thành 64 bit:', CX, 690, { px: 32, fam: 'mono', color: PAL.dim, alpha: clamp((t - K.b3_nhiphan) * 4) });
  for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
    const i = r * 8 + c, x = GX + c * (GC + GG), y = GY + r * (GC + GG);
    const ta = K.b3_64 + r * .078;                      // 8 hàng nở lần lượt theo móc kép đôi
    const a = t < K.beat3 + .3 ? .5 * eo(seg(t, K.beat3, K.beat3 + .3)) : t < ta ? .5 : lerp(.5, 1, eo(seg(t, ta, ta + .18)));
    E.panel(g, x, y, GC, GC, { r: 10, fill: PAL.surf2, shadow: .3, cheap: true, alpha: a });
    const tr = K.b3_nhiphan + (r + c * .4) * .07;       // ánh sáng quét chéo lộ chữ số
    if (t > tr) {
      const bit = BITS[i], one = bit === '1';
      const k0 = one ? 1 : .5 * (t > K.b3_0 ? lerp(1, .55, ss(seg(t, K.b3_0, K.b3_0 + .3))) : 1);
      const k1 = one && t > K.b3_1 ? lerp(1, 1.0, 1) : 1;
      const col = one ? (t > K.b3_1 ? '#FFFFFF' : PAL.text) : PAL.dim;
      txt(g, bit, x + GC / 2, y + GC * .7, { px: 34, fam: 'mono', wt: one ? 700 : 400, color: col, alpha: clamp((t - tr) * 6) * k0 * k1 });
    }
  }
  txt(g, 'trên hầu hết máy · IEEE 754 binary64', CX, 1262, { px: 30, fam: 'mono', color: PAL.dim, alpha: clamp((t - (K.beat3 + .6)) * 4) });
  g.restore();
}

// ───────── S5 (cảnh chữ ký): dải 0011 chảy dọc rồi bị cắt ─────────
const BY0 = 690, BP = 72;
function blockTimes() {  // nhanh dần: móc đơn ×2 → móc kép ×4 → móc kép đôi ×8 (chia nhỏ phách — TREATMENT §6)
  const out = []; let t = K.b4_110 + .3125;
  for (const [n, d] of [[2, .3125], [4, .15625], [8, .078125]]) for (let i = 0; i < n; i++) { out.push(t); t += d; }
  return out.filter(x => x < K.b4_dung);
}
const KEEP = 6;
function sceneC(g, t) {
  const bt = blockTimes(), n = bt.filter(x => x <= t).length, cut = K.b4_dung;
  const yNew = BY0 + Math.max(0, (t < cut ? n : bt.length) - 1) * BP;
  const follow = Math.max(0, yNew - 1120);
  const back2 = ss(seg(t, cut + .25, cut + 1.1));
  const camY = 960 + lerp(follow, 0, t < cut ? 0 : back2);
  stage(g, { gridT: { oy: 960 - (camY - 960) } });
  g.save(); g.translate(0, -(camY - 960));
  // hệ 10: 1/3
  const top = y => clamp((y - (camY - 960) - 260) / 60);   // chữ sắp ra khỏi biên an toàn trên thì mờ đi
  const a13 = clamp((t - K.b4_13) * 5) * top(420);
  txt(g, '1/3 = 0.333…', CX, 420, { px: 60, fam: 'mono', alpha: a13 * (t > K.b4_nhiphan ? .55 : 1) });
  txt(g, 'hệ 10 · viết mãi không hết', CX, 470, { px: 32, fam: 'mono', color: PAL.dim, alpha: clamp((t - K.b4_hetmai) * 4) * (t > K.b4_nhiphan ? .6 : 1) * top(470) });
  // hệ 2: 1/10
  const a10 = clamp((t - K.b4_nhiphan) * 5);
  txt(g, '1/10 (hệ 2) = 0.0', CX, 600, { px: 52, fam: 'mono', alpha: a10 * top(600) });
  const tx = CX - mw(g, '0011', 64, 600, 'mono') / 2;
  bt.forEach((tb, i) => {
    if (t < tb) return;
    let y = BY0 + i * BP, x = tx, rot = 0, a = clamp((t - tb) * 10), kept = i < KEEP;
    if (t > cut && !kept) {   // phần thừa dưới nhát cắt rơi xuống và tắt
      const d = t - cut - (i - KEEP) * .03; if (d > 0) { y += 900 * d * d + 60 * d; rot = (hash(i) - .5) * 1.4 * d; a *= clamp(1 - d * 1.2); }
    }
    const lit = kept && t > cut ? .2 + .8 * ss(seg(t, cut + .9, cut + 1.4)) : 0;
    g.save(); g.translate(x + 64, y - 20); g.rotate(rot); g.translate(-(x + 64), -(y - 20));
    E.panel(g, x - 18, y - 56, mw(g, '0011', 64, 600, 'mono') + 36, 70, { r: 12, fill: PAL.surf2, shadow: .4, cheap: true, alpha: a * .9 });
    const flash = clamp(1 - (t - tb) * 4);
    txt(g, '0011', x, y, { px: 64, wt: 600, fam: 'mono', align: 'left', color: flash > 0 ? E.mix('#E8EAF0', '#FFFFFF', flash) : PAL.text, alpha: a });
    if (lit > 0) E.glow(g, CX, y - 22, 120, '#FFFFFF', .06 * lit);
    g.restore();
  });
  // nhát cắt: một mép sáng ngang khung
  if (t > cut - .05) {
    const yc = BY0 + (KEEP - 1) * BP + 30, p = eo(seg(t, cut - .05, cut + .12));
    g.save(); g.globalCompositeOperation = 'lighter';
    E.glow(g, CX, yc, 260 * p, '#FFFFFF', .10);
    g.fillStyle = `rgba(255,255,255,${.9 * p})`; g.fillRect(CX - 360 * p, yc - 1, 720 * p, 2); g.restore();
    txt(g, 'dừng ở số bit có hạn, làm tròn', CX, yc + 46, { px: 32, fam: 'mono', color: PAL.dim, alpha: clamp((t - cut - .2) * 4) });
    txt(g, '≈ giá trị gần đúng', CX, yc + 110, { px: 44, wt: 600, alpha: clamp((t - K.b4_gandung) * 5) });
  }
  g.restore();
}

// ───────── S6: giá trị thật của 0.1 (ánh sáng quét) ─────────
const EXL = [EXACT.slice(0, 19), EXACT.slice(19, 38), EXACT.slice(38)];
function exactCanvas(t) {
  const [c, cg] = E.buf('exact', 760, 240);
  cg.clearRect(0, 0, 760, 240);
  const red = t > K.b5_hoilon;
  EXL.forEach((s, j) => {
    let x = 380 - mw(cg, s, 46, 500, 'mono') / 2;
    [...s].forEach((ch, i) => {
      const gi = j * 19 + i, dev = gi >= 19;   // sau 0.1 + 16 số 0 là phần lệch (…555111…)
      x += txt(cg, ch, x, 60 + j * 70, { px: 46, fam: 'mono', align: 'left', color: dev && red ? E.mix('#E8EAF0', PAL.red, ss(seg(t, K.b5_hoilon, K.b5_hoilon + .3))) : PAL.text });
    });
  });
  return c;
}
function sceneD(g, t) {
  stage(g, { grid: .7 });
  const up = ss(seg(t, K.b5_nhung, K.b5_nhung + .5));
  const a = pop(t, K.beat5 + .35);   // hiện sớm ("Python vẫn in ra…"): tránh sân khấu trống
  txt(g, '0.1', CX, lerp(820, 470, up), { px: lerp(300, 110, up), wt: 600, fam: 'disp', alpha: clamp(a) });
  if (t > K.b5_nhung + .2) {
    const p = clamp((t - (K.b5_nhung + .3)) / 1.3);
    E.lightReveal(g, exactCanvas(t), CX - 380, 560, 760, 240, p, { base: .0, soft: 220, band: 70, glint: .2 });
    txt(g, 'giá trị thật đang lưu cho 0.1', CX, 880, { px: 34, fam: 'mono', color: PAL.dim, alpha: clamp((t - K.b5_sonay) * 4) });
    txt(g, '↑ hơi lớn hơn 0.1', CX, 960, { px: 40, wt: 600, color: PAL.red, alpha: clamp((t - K.b5_hoilon) * 5) });
  }
}

// ───────── S7: ba thẻ trên lưới → khe hở → == → False → ĐÓNG BĂNG ─────────
const FREEZE = () => K.beat6_end - .4;
function card(g, cx, cy, w, h, label, arrow, t, t0, o = {}) {
  const a = clamp(seg(t, t0, t0 + .22)); if (a <= 0) return;
  const dy = t < t0 + .22 ? -34 * (1 - eo(a)) : 6 * Math.exp(-(t - t0 - .22) * 18) * Math.sin((t - t0 - .22) * 40);   // rơi + nảy (STYLE §5)
  E.panel(g, cx - w / 2, cy - h / 2 + dy, w, h, { r: 28, fill: PAL.surf2, alpha: a });
  txt(g, label, cx, cy + 22 + dy, { px: o.px ?? 76, wt: 600, fam: 'disp', alpha: a });
  if (arrow && t > (o.ta ?? 1e9)) txt(g, arrow, cx, cy + h / 2 + 64 + dy, { px: 60, wt: 600, color: PAL.red, alpha: a * clamp((t - o.ta) * 6) * (o.arrowA ?? 1) });
}
function sceneE(g, t) {
  const fz = FREEZE(), tt = Math.min(t, fz);                  // đóng băng: mọi chuyển động dừng ở fz
  const pz = monoKeys([[K.b6_chenh, 0], [K.b6_chenh + 1.4, Math.log(1.3)], [fz, Math.log(1.35)], [K.beat7, Math.log(1.42)]]);   // ≤1.42: chữ 0.3 vẫn trong x ≤ 900
  const z = Math.exp(pz(t)), gx = CX, gy = 700;
  const cam = E.camera({ x: lerp(CX, gx, ss(seg(t, K.b6_chenh, K.b6_chenh + 1.4))), y: lerp(900, gy, ss(seg(t, K.b6_chenh, K.b6_chenh + 1.4))), zoom: z });
  const q = cam.proj(CX, 960);
  stage(g, { grid: 1.6, gridT: { ox: q.x, oy: q.y, scale: z } });   // nhìn từ trên xuống lưới: lưới đậm hơn
  cam.apply(g);
  const m = eio(seg(tt, K.b6_phepcong, K.b6_phepcong + .4));        // 0.1 và 0.2 bay lại thành một thẻ tổng
  const t1 = K.beat6 - .15, t2 = K.beat6 + .16;
  const k3 = eio(seg(tt, K.b6_03 - .1, K.b6_03 + .25));   // trước khi có thẻ 0.3: 0.1/0.2 đối xứng quanh x=540
  if (m < 1) {
    card(g, lerp(lerp(420, 300, k3), 350, m), 660, 200, 200, '0.1', '↑', tt, t1, { ta: K.b6_hoilon, arrowA: 1 - m });
    card(g, lerp(lerp(660, 540, k3), 350, m), 660, 200, 200, '0.2', '↑', tt, t2, { ta: K.b6_hoilon, arrowA: 1 - m });
  }
  // sau khi gộp: hai thẻ 300 px, khe 80 px đúng giữa x=540 (QA lần 3)
  if (m > 0) card(g, 350, 660, lerp(200, 300, m), 200, '0.1 + 0.2', '', tt, K.b6_phepcong + .2, { px: 56 });
  card(g, lerp(780, 730, m), 660, lerp(200, 300, m), 200, '0.3', '↓', tt, K.b6_03, { ta: K.b6_hoinho });
  txt(g, 'lưu hơi lớn hơn', lerp(540, 420, k3), 900, { px: 38, color: PAL.dim, alpha: clamp((tt - K.b6_hoilon) * 5) * (1 - m) });
  txt(g, 'lưu hơi nhỏ hơn', 760, 900, { px: 38, color: PAL.dim, alpha: clamp((tt - K.b6_hoinho) * 5) * (1 - m) });
  // khe hở + == + False
  if (tt > K.b6_chenh) {
    const a = clamp((tt - K.b6_chenh) * 4);
    g.save(); g.setLineDash([4, 6]); g.strokeStyle = `rgba(255,90,95,${.6 * a})`; g.lineWidth = 2;
    g.beginPath(); g.moveTo(CX, 560); g.lineTo(CX, 640); g.moveTo(CX, 712); g.lineTo(CX, 760); g.stroke(); g.restore();   // chừa chỗ cho ==
  }
  txt(g, '==', CX, 690, { px: 44, wt: 700, fam: 'mono', alpha: clamp((tt - K.b6_haidau) * 5) });
  badge(g, 'False', CX - (mw(g, 'False', 38, 700, 'mono') + 28) / 2, 540, tt, K.b6_false, PAL.red, { px: 38 });
  // run nhẹ trước khi đóng băng (STYLE §5: căng thẳng = run vài px)
  if (t > fz - .6 && t < fz) g.translate((hash(Math.floor(t * 24)) - .5) * 3, 0);
}

// ───────── S8: bước ngoặt — isclose → True (màu nhấn xuất hiện lần đầu) ─────────
function sceneF(g, t) {
  stage(g);
  const y = win(g, X0, 440, CW, 400, 'python3'), xL = X0 + 36;
  const l1 = 'x = 0.1 + 0.2', l2 = 'import math', l3 = 'math.isclose(x, 0.3)';
  const t1 = K.beat7 + .3, t2 = K.b7_thayvi, t3 = K.b7_isclose - .2;
  line(g, '>>> ', typed(l1, t, t1), xL, y);
  line(g, '>>> ', typed(l2, t, t2), xL, y + LH, { alpha: t > t2 ? 1 : 0 });
  const xe = line(g, '>>> ', typed(l3, t, t3), xL, y + 2 * LH, { alpha: t > t3 ? 1 : 0 });
  caretAt(g, t < t2 ? xL + mw(g, '>>> ' + typed(l1, t, t1), MONO, 500, 'mono') : t < t3 ? xL + mw(g, '>>> ' + typed(l2, t, t2), MONO, 500, 'mono') : xe, t < t2 ? y : t < t3 ? y + LH : y + 2 * LH, t, t < K.b7_dugan);
  badge(g, 'True', xL - 14, y + 3 * LH + 10, t, K.b7_dugan, PAL.accent, { glow: 1.6, px: 46 });
  txt(g, 'đủ gần nhau → coi là bằng', CX, 1000, { px: 40, wt: 500, color: t > K.b7_dugan ? PAL.text : PAL.dim, alpha: clamp((t - K.b7_coi) * 4) });
}

// ───────── S9: Decimal từ chuỗi ─────────
const STR = /("0\.[12]")/;
function sceneG(g, t) {
  stage(g);
  g.save();
  const y = win(g, X0, 400, CW, 400, 'python3'), xL = X0 + 32;
  const L = ['from decimal import Decimal', 'a = Decimal("0.1")', 'b = Decimal("0.2")', 'a + b'];
  const ts = [K.b8_decimal - .35, K.b8_decimal + .75, K.b8_decimal + 1.35, K.b8_decimal + 1.85];
  const hi = t > K.b8_chuoi;
  const colorOf = s => s.split(STR).filter(Boolean).map(p => [p, STR.test(p) && hi ? '#FFFFFF' : (hi ? PAL.dim : PAL.text)]);
  let xe = xL, ye = y;
  L.forEach((s, i) => { if (t > ts[i]) { xe = line(g, '>>> ', typed(s, t, ts[i], 22), xL, y + i * LH, { colorOf }); ye = y + i * LH; } });
  caretAt(g, t > ts[0] ? xe : xL + mw(g, '>>> ', MONO, 500, 'mono'), ye, t, t < ts[3] + .5);
  if (t > typeEnd(L[3], ts[3], 22) + .1) line(g, '', "Decimal('0.3')", xL, y + 4 * LH, { color: PAL.accent });
  // ✗ truyền float: chép cả phần lệch (xám — màu đỏ không quay lại sau bước ngoặt, STYLE §3)
  if (t > K.b8_truyen - .3) {
    const p = eo(seg(t, K.b8_truyen - .3, K.b8_truyen));
    const y2 = win(g, X0, 860, CW, 380, 'python3', { alpha: p * .9 });
    const s = 'Decimal(0.1)'; line(g, '>>> ', typed(s, t, K.b8_truyen, 18), xL, y2, { color: PAL.dim });
    const rep = "Decimal('" + EXACT + "')";
    if (t > K.b8_chep - .2) for (let j = 0; j < 3; j++) txt(g, rep.slice(j * 27, j * 27 + 27), xL, y2 + (j + 1) * 54, { px: 34, fam: 'mono', align: 'left', color: PAL.dim, alpha: clamp((t - K.b8_chep + .2 - j * .08) * 6) });
    txt(g, '✗ chép luôn cả phần lệch', CX, y2 + 4 * 54 + 14, { px: 38, color: PAL.dim, alpha: clamp((t - K.b8_chep - .3) * 4) });
  }
  g.restore();
}

// ───────── S10: quay về khung mở đầu (vần) + kết luận ─────────
function sceneH(g, t) {
  sceneA(g, t, { cam: E.camera({ x: CX, y: 960, zoom: 1 }), fourGrey: true });
  g.setTransform(1, 0, 0, 1, 0, 0);
  const a = clamp((t - K.b9_nen) * 4);
  txt(g, 'Số thực: so có đủ gần không,', CX, 1010, { px: 50, wt: 600, alpha: a });
  txt(g, 'thay vì ==', CX, 1080, { px: 50, wt: 600, alpha: a });
  txt(g, 'tính tiền → tập riêng', CX, 1190, { px: 32, fam: 'mono', color: PAL.dim, alpha: clamp((t - K.b9_con) * 4) });
}

// ───────── S11: một ô sáng trên lưới trống + outro ─────────
function sceneI(g, t) {
  const t0 = K.beat10;
  stage(g, { grid: lerp(1, 1.3, seg(t, t0, t0 + 1)) });
  const off = T.dur - .7, crt = ei(seg(t, off, off + .25));
  const a = pop(t, t0 + .1) * (1 - seg(t, off + .2, off + .3));
  if (a > 0) {
    g.save(); g.translate(CX, 780); g.scale(1 + .0 * a, (1 - crt * .97));
    const p = new Path2D(); p.roundRect(-70, -70, 140, 140, 28);
    E.litShape(g, p, { accent: true, glowR: 50, bbox: [-70, -70, 140, 140] });
    txt(g, '≈', 0, 30, { px: 96, wt: 700, color: PAL.bg0 });
    g.restore();
  }
  const ta = clamp((t - t0 - .2) * 4) * (1 - seg(t, off - .3, off));
  txt(g, 'Follow kênh và ấn thích để', CX, 1000, { px: 46, wt: 600, alpha: ta });
  txt(g, 'không bỏ lỡ video mới!', CX, 1064, { px: 46, wt: 600, alpha: ta });
  txt(g, 'Giọng đọc tạo bằng TTS (AI)', CX, 1380, { px: 32, fam: 'mono', color: PAL.dim, alpha: clamp((t - t0 - .3) * 4) * (1 - seg(t, T.dur - .3, T.dur)) });
}

// ───────── Toast phụ đề (STYLE §4), 2 dòng ─────────
function toast(g, t) {
  const c = CUES.find(c => c.burn && t >= c.t0 && t < c.t1); if (!c) return;
  const a = Math.min(clamp((t - c.t0) / .16), clamp((c.t1 - t) / .12));
  const lines = c.text.split('\n'), px = 40, lh = px * 1.3;
  g.save(); g.font = font(px, 500);
  const tw = Math.max(...lines.map(l => g.measureText(l).width)), w = Math.min(CW, tw + px * 2.6), h = lines.length * lh + px * 1.0;
  const x = CX - w / 2, y = 1440 - h + (1 - eo(a)) * 12;
  g.globalAlpha = eo(a);
  g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 40; g.shadowOffsetY = 10;
  g.fillStyle = 'rgba(12,14,19,.80)'; E.rr(g, x, y, w, h, 30); g.fill(); g.shadowColor = 'transparent';
  g.strokeStyle = 'rgba(255,255,255,.09)'; g.lineWidth = 1; E.rr(g, x + .5, y + .5, w - 1, h - 1, 30); g.stroke();
  g.fillStyle = PAL.accent; g.beginPath(); g.arc(x + px * .8, y + px * .5 + lh / 2, px * .13, 0, E.TAU); g.fill();
  g.fillStyle = PAL.text; g.textAlign = 'center'; g.textBaseline = 'middle';
  lines.forEach((l, i) => g.fillText(l, CX + px * .3, y + px * .5 + lh * (i + .5) + 1));
  g.restore();
}

// ───────── Lịch cảnh ─────────
const SC = () => [
  [0, sceneA], [K.beat3, sceneB], [K.beat4, sceneC], [K.beat5, sceneD], [K.beat6 - .3, sceneE],
  [K.beat7, sceneF], [K.beat8, sceneG], [K.beat9, sceneH], [K.beat10, sceneI],
];
export function renderFilm(g, t, o = {}) {
  g.setTransform(1, 0, 0, 1, 0, 0);
  const sc = SC(); let k = 0; while (k + 1 < sc.length && t >= sc[k + 1][0] - .06) k++;
  const [t0, f] = sc[k];
  const draw = () => { g.save(); f(g, t); g.restore(); g.setTransform(1, 0, 0, 1, 0, 0); };
  if (k > 0) {
    const [p0, pf] = sc[k - 1];
    const src = k === 5 ? [CX - 40, 600, 80, 120] : [CX - 60, 900, 120, 80];   // S8 nở từ dấu "==" (vị trí trên màn hình lúc đóng băng)
    expand(g, t, t0, src, draw, () => { g.save(); pf(g, Math.min(t, t0 - .07)); g.restore(); g.setTransform(1, 0, 0, 1, 0, 0); });
  } else draw();
  E.vignette(g, .5);
  if (!o.nosub) toast(g, t);
}

// ───────── Sự kiện âm thanh (mix.py đọc events.json) ─────────
export function buildEvents() {
  const ev = [], add = (t, type, x = {}) => ev.push({ t: +t.toFixed(4), type, ...x });
  // S1: hạt chữ số khi khoá; phím gõ dưới cảnh số (người xem nghe tiếng gõ trong lúc con số hình thành)
  locks().forEach((t, i) => add(t, 'digit', { i }));
  add(LOCK4, 'glitch'); L1T.forEach((t, i) => i !== 3 && i !== 5 && add(t, 'key')); add(RES0 - .05, 'key', { v: 1.3 });   // Enter
  add(2.9, 'pull');
  const q = '0.1 + 0.2 == 0.3'; [...q].forEach((c, i) => c !== ' ' && add(K.beat2 + .05 + i / 16, 'key'));
  add(K.b2_false, 'glitch'); add(K.b2_bug, 'expand');
  const tn = K.b2_bug + .3; [...'0.1 + 0.2'].forEach((c, i) => c !== ' ' && add(tn + i / 22, 'key'));
  const tb = tn + 9 / 22 + .25; [...'0.1 + 0.2 === 0.3'].forEach((c, i) => c !== ' ' && add(tb + i / 22, 'key'));
  add(tb + 17 / 22 + .15, 'glitch', { v: .6 });
  add(K.beat2_end + .1, 'dive');
  // S4
  add(K.beat3, 'expand'); add(K.b3_float, 'pop', { f: 520 });
  for (let r = 0; r < 8; r++) add(K.b3_64 + r * .078, 'tile', { r });
  add(K.b3_nhiphan, 'shimmer', { d: 1.4 });
  // S5
  add(K.beat4, 'expand'); add(K.b4_13, 'pop', { f: 700 }); add(K.b4_nhiphan, 'pop', { f: 620 });
  blockTimes().forEach((t, i) => add(t, 'block', { i }));
  add(K.b4_dung, 'cut'); add(K.b4_dung + .05, 'fall');
  // S6
  add(K.beat5, 'expand'); add(K.b5_01, 'pop', { f: 480 }); add(K.b5_nhung + .25, 'shimmer', { d: 1.5 }); add(K.b5_hoilon, 'glitch', { v: .5 });
  // S7
  add(K.beat6 - .15, 'drop'); add(K.beat6 + .16, 'drop'); add(K.b6_03, 'drop');
  add(K.b6_phepcong, 'fly'); add(K.b6_haidau, 'pop', { f: 760 }); add(K.b6_false, 'glitch');
  add(FREEZE(), 'freeze');                                    // mọi track về 0 tới beat7
  // S8: âm đầu tiên sau im lặng
  add(K.beat7, 'press');
  const t1 = K.beat7 + .3; [...'x = 0.1 + 0.2'].forEach((c, i) => c !== ' ' && add(t1 + i / 16, 'felt'));
  [...'import math'].forEach((c, i) => c !== ' ' && add(K.b7_thayvi + i / 16, 'felt'));
  [...'math.isclose(x, 0.3)'].forEach((c, i) => c !== ' ' && add(K.b7_isclose - .2 + i / 16, 'felt'));
  add(K.b7_dugan, 'true');
  // S9
  add(K.beat8, 'expand');
  const L = ['from decimal import Decimal', 'a = Decimal("0.1")', 'b = Decimal("0.2")', 'a + b'];
  const ts = [K.b8_decimal - .35, K.b8_decimal + .75, K.b8_decimal + 1.35, K.b8_decimal + 1.85];
  L.forEach((s, j) => [...s].forEach((c, i) => c !== ' ' && i % 2 === 0 && add(ts[j] + i / 22, 'felt', { v: .7 })));
  add(typeEnd(L[3], ts[3], 22) + .1, 'ding');
  add(K.b8_truyen - .3, 'expand', { v: .6 });
  // S10–S11
  add(K.beat9, 'expand'); add(K.b9_nen, 'felt', { v: 1 }); add(K.beat10, 'expand'); add(K.beat10 + .1, 'ding', { v: .8 });
  add(T.dur - .7, 'crt');
  return ev.sort((a, b) => a.t - b.t);
}
export const subs = () => CUES.map(c => ({ t0: c.t0, t1: c.t1, text: c.text.replace(/ /g, ' ') }));
