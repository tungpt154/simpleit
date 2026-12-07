// film.js — SEC-07 "JWT có thực sự an toàn?" · security-xray (màn hình soi hai mức năng lượng, vẽ 2D) · 1080×1920 · 30 fps.
// render(t) là hàm thuần của t. Mốc: timeline.json (prepare.py). Chuỗi token/JSON/code: onscreen.json (onscreen_sec07.py). Chữ cố định: strings.vi.json.
// Mọi nhóm chính căn tâm x=540 theo NÉT MỰC (actualBoundingBox). Khung nội dung x=180–900.
import { clamp, lerp, seg, ss, eo, ei, eio, back, hash, TAU } from '/core/lib.js';

let T, K, CUES, D, S, SW;
export function setData(tl, os, st) { T = tl; K = tl.K; CUES = tl.cues; SW = tl.sweeps; D = os; S = st; }
export const dur = () => T.dur;
export const subs = () => CUES.map(c => ({ t0: c.t0, t1: c.t1, text: c.text.replace(/ /g, ' ') }));

const W = 1080, H = 1920, CX = 540;
const NAVY = '#080F1A', NAVY2 = '#0D1726', INK = '#06101E';
const TXT = '#EAF1FA', DIM = '#9FB4D0', MACH = '#8FB6F2', AMB = '#FFB23A', RED = '#FF8076', WHITE = '#F4F8FF';
const MAT = { header: ['#A8F27E', '#7EDB52'], payload: ['#FFB56B', '#FF9638'], signature: ['#9CC8FF', '#6FA9FF'] };
const ui = (px, wt = 700) => `${wt} ${px}px InterTight`;
const mono = (px, wt = 500) => `${wt} ${px}px PlexMono`;
const MADV = .6;   // Plex Mono: advance 0.6 em

// ───────── tiện ích vẽ ─────────
function T_(g, s, x, y, o = {}) {   // chữ; align 'c' = căn tâm nét mực tại x
  const { f = ui(40), color = TXT, align = 'c', alpha = 1, ls = 0 } = o;
  if (alpha <= 0 || !s) return 0;
  g.save(); g.globalAlpha *= alpha; g.font = f; g.fillStyle = color; g.textBaseline = 'alphabetic'; g.textAlign = 'left';
  g.letterSpacing = (f.includes('PlexMono') && !ls ? 0.5 : ls) + 'px';
  const m = g.measureText(s); let xx = x;
  if (align === 'c') xx = x - (m.actualBoundingBoxRight - m.actualBoundingBoxLeft) / 2;
  else if (align === 'r') xx = x - m.actualBoundingBoxRight;
  g.fillText(s, xx, y); g.restore(); return m.width;
}
const mw = (g, s, f, ls = 0) => { g.save(); g.font = f; g.letterSpacing = (f.includes('PlexMono') && !ls ? 0.5 : ls) + 'px'; const w = g.measureText(s).width; g.restore(); return w; };
function wrap(g, s, f, maxW) {
  const ws = s.split(' '), out = []; let cur = '';
  for (const w of ws) { const t = cur ? cur + ' ' + w : w; if (mw(g, t, f) <= maxW || !cur) cur = t; else { out.push(cur); cur = w; } }
  if (cur) out.push(cur); return out;
}
function lbl(g, s, cx, yTop, px, o = {}) {   // nhãn nhiều dòng, căn tâm; trả về đáy
  const { maxW = 700, wt = 700, color = TXT, alpha = 1, lh = 1.28 } = o, f = ui(px, wt), L = wrap(g, s, f, maxW);
  L.forEach((l, i) => T_(g, l, cx, yTop + px * .92 + i * px * lh, { f, color, alpha }));
  return yTop + px * .92 + (L.length - 1) * px * lh + px * .25;
}
function rr(g, x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, w, h, Math.max(0, Math.min(r, w / 2, h / 2))); }
function card(g, x, y, w, h, o = {}) {
  const { fill = NAVY2, stroke = 'rgba(143,182,242,.55)', dash = null, lw = 2, alpha = 1, r = 14 } = o;
  g.save(); g.globalAlpha *= alpha;
  if (fill) { g.fillStyle = fill; rr(g, x, y, w, h, r); g.fill(); }
  if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw; if (dash) g.setLineDash(dash); rr(g, x + lw / 2, y + lw / 2, w - lw, h - lw, r); g.stroke(); }
  g.restore();
}
const a_in = (t, t0, d = .25) => ss(seg(t, t0, t0 + d));
const a_win = (t, t0, t1, d = .22) => Math.min(a_in(t, t0, d), 1 - ss(seg(t, t1 - d, t1)));

// ───────── nền màn hình soi ─────────
let _grain, _scan;
function patterns(g) {
  if (_grain) return;
  const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'), im = x.createImageData(256, 256);
  for (let i = 0; i < 256 * 256; i++) { const v = hash(i * 1.37) * 255; im.data[i * 4] = im.data[i * 4 + 1] = im.data[i * 4 + 2] = v; im.data[i * 4 + 3] = 255; }
  x.putImageData(im, 0, 0); _grain = c;
  const s = document.createElement('canvas'); s.width = 4; s.height = 4; const y = s.getContext('2d'); y.fillStyle = 'rgba(0,0,0,.2)'; y.fillRect(0, 0, 4, 1); _scan = s;
}
function ground(g, t, o) {
  patterns(g);
  g.fillStyle = NAVY; g.fillRect(0, 0, W, H);
  if (o.flat) return;
  const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, 'rgba(20,34,56,.35)'); gr.addColorStop(.5, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,.25)');
  g.fillStyle = gr; g.fillRect(0, 0, W, H);
  // băng chuyền: vạch mờ trượt (đứng yên khi tắt máy)
  const run = o.belt ?? 1, off = (t * 60 * run) % 120;
  g.fillStyle = 'rgba(143,182,242,.035)';
  for (let x = -120 + off; x < W; x += 120) g.fillRect(Math.round(x), 0, 2, H);
}
function post(g, t, o) {
  if (o.flat) return;
  g.save(); g.globalAlpha = .045 * (o.life ?? 1); g.globalCompositeOperation = 'screen';
  const fi = Math.floor(t * 30), ox = Math.floor(hash(fi * 3.1) * 256), oy = Math.floor(hash(fi * 7.7) * 256);
  g.translate(-ox, -oy); g.fillStyle = g.createPattern(_grain, 'repeat'); g.fillRect(0, 0, W + 256, H + 256); g.restore();
  g.save(); g.globalAlpha = .55 * (o.life ?? 1); g.fillStyle = g.createPattern(_scan, 'repeat'); g.fillRect(0, 0, W, H); g.restore();
  const v = g.createRadialGradient(W / 2, H / 2, H * .38, W / 2, H / 2, H * .85); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.4)');
  g.fillStyle = v; g.fillRect(0, 0, W, H);
}

// ───────── chrome máy (không bao giờ chuyển động) ─────────
function chrome(g, t, st, tag, legend) {
  T_(g, st, CX, 290, { f: mono(30, 600), color: MACH, ls: 4 });
  if (tag) T_(g, tag, CX, 334, { f: ui(30, 600), color: DIM });
  if (legend) {
    const ks = ['header', 'payload', 'signature'], f = ui(32, 700), sw = 30, gap = 14, sep = 40;
    const ws = ks.map(k => sw + gap + mw(g, S['lg_' + k], f)), tot = ws.reduce((a, b) => a + b, 0) + sep * 2;
    let x = CX - tot / 2;
    ks.forEach((k, i) => {
      g.fillStyle = MAT[k][0]; rr(g, x, 356, sw, 30, 5); g.fill();
      T_(g, S['lg_' + k], x + sw + gap, 383, { f, color: TXT, align: 'l' }); x += ws[i] + sep;
    });
  }
}

// ───────── token trên màn soi ─────────
const ROWY = [422, 470, 534, 582, 630, 694, 742], ROWH = 46;
function bandFill(g, k, y, h, a = 1) {
  const gr = g.createLinearGradient(0, y, 0, y + h); gr.addColorStop(0, MAT[k][0]); gr.addColorStop(.5, MAT[k][1]); gr.addColorStop(1, MAT[k][0]);
  g.save(); g.globalAlpha *= a; g.fillStyle = gr; return gr;
}
function tokenPanel(g, t, o = {}) {   // tấm soi 720 px, 7 dòng; o.s = tỉ lệ nén theo y quanh yc, o.a alpha, o.px
  const { a = 1, px = 38, rowY = ROWY, rowH = ROWH, panel: P = [180, 410, 720, 392], hot = 0 } = o;
  if (a <= 0) return;
  g.save(); g.globalAlpha *= a;
  card(g, P[0], P[1], P[2], P[3], { fill: NAVY2, stroke: 'rgba(143,182,242,.5)' });
  const adv = px * MADV + .5, w22 = adv * 22, x0 = CX - w22 / 2 + .25;
  D.rows.forEach((r, i) => {
    const k = D.row_kind[i], y = rowY[i];
    const gr = g.createLinearGradient(0, y, 0, y + rowH); gr.addColorStop(0, MAT[k][0]); gr.addColorStop(.5, MAT[k][1]); gr.addColorStop(1, MAT[k][0]);
    g.fillStyle = gr; rr(g, x0 - 18, y, w22 + 36, rowH, 7); g.fill();
    g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 2; rr(g, x0 - 17, y + 1, w22 + 34, rowH - 2, 6); g.stroke();
    T_(g, r, x0, y + rowH * .72, { f: mono(px, 600), color: INK, align: 'l' });
  });
  g.restore();
  return { x0, w22 };
}

// ───────── tem True / False ─────────
function stamp(g, t, t0, s, cx, cy, ok) {
  const d = .22, p = seg(t, t0 - d, t0); if (p <= 0) return;
  const sc = lerp(1.5, 1, eo(p)), a = ss(p * 1.5), f = ui(40, 800), glyph = ok ? '✓' : '✗';
  const w = mw(g, glyph + ' ' + s, f) + 56, h = 66, col = ok ? WHITE : '#FFB0A6';
  g.save(); g.translate(cx, cy); g.scale(sc, sc); g.globalAlpha *= a;
  card(g, -w / 2, -h / 2, w, h, { fill: ok ? 'rgba(244,248,255,.10)' : '#1E0A0C', stroke: col, lw: 3, r: 10 });
  T_(g, glyph + ' ' + s, 0, 14, { f, color: col }); g.restore();
}

// ───────── Cảnh B1: hook ─────────
function sB1(g, t) {
  chrome(g, t, S.st_scan, S.tag_fake, true);
  const push = 1 + .03 * ss(seg(t, 1, K.beat1_end));
  g.save(); g.translate(CX, 410); g.scale(push, push); g.translate(-CX, -410);
  const adv = 38 * MADV + .5, w22 = adv * 22, x0 = CX - w22 / 2 + .25;
  tokenPanel(g, t);
  // hộp khoanh payload (hổ phách) — nháy ở "phần giữa"
  const fl = Math.max(0, 1 - Math.abs(t - K.b1_phangiua - .15) / .3);
  g.save(); g.strokeStyle = AMB; g.lineWidth = 4 + fl * 3; g.shadowColor = AMB; g.shadowBlur = fl * 24;
  rr(g, x0 - 30, 526, w22 + 60, 158, 10); g.stroke(); g.restore();
  // đường quét re-scan 1,2–2,0 (mảnh, chữ không bị che)
  const sp = seg(t, 1.2, 2.0);
  if (sp > 0 && sp < 1) { const x = lerp(180, 900, sp); const gr = g.createLinearGradient(x - 40, 0, x + 2, 0); gr.addColorStop(0, 'rgba(143,182,242,0)'); gr.addColorStop(1, 'rgba(190,220,255,.35)'); g.fillStyle = gr; g.fillRect(x - 40, 414, 42, 384); g.fillStyle = 'rgba(210,230,255,.9)'; g.fillRect(x, 414, 2, 384); }
  // mũi tên x=540 y 812–862 + xung ở "đổi dạng"
  g.strokeStyle = MACH; g.fillStyle = MACH; g.lineWidth = 4;
  g.beginPath(); g.moveTo(CX, 812); g.lineTo(CX, 850); g.stroke(); g.beginPath(); g.moveTo(CX - 14, 846); g.lineTo(CX + 14, 846); g.lineTo(CX, 866); g.closePath(); g.fill();
  const pp = seg(t, K.b1_doidang + .1, K.b1_doidang + .8);
  if (pp > 0 && pp < 1) { g.fillStyle = WHITE; g.shadowColor = '#BFE0FF'; g.shadowBlur = 20; g.beginPath(); g.arc(CX, lerp(812, 860, pp), 7, 0, TAU); g.fill(); g.shadowBlur = 0; }
  jsonCard(g, t, 870, 1 + .9 * Math.max(0, 1 - Math.abs(t - (K.b1_doidang + .8)) / .4) * 0);
  lbl(g, S.note_decode, CX, 1062, 38, { maxW: 500, wt: 600 });
  g.restore();
}
function jsonCard(g, t, y, glow = 0, a = 1) {
  const cw = 480, lh = 48, h = lh * 3 + 28;
  const pulse = Math.max(0, 1 - Math.abs(t - (K.b1_doidang + .85)) / .35) * (t < K.beat1_end ? 1 : 0);
  card(g, CX - cw / 2, y, cw, h, { fill: NAVY2, stroke: pulse > 0 ? '#CFE6FF' : 'rgba(143,182,242,.6)', lw: 2 + pulse * 2, alpha: a });
  const adv = 34 * MADV + .5, x0 = CX - 19 * adv / 2;
  D.json_rows.forEach((r, i) => T_(g, r, x0, y + 14 + lh * (i + .75), { f: mono(34, 500), color: WHITE, align: 'l', alpha: a }));
  return y + h;
}

// ───────── Cảnh B2 ─────────
const BLK = [['header', 190], ['payload', 190], ['signature', 200]];
function sB2(g, t) {
  chrome(g, t, S.st_scan, S.tag_short, true);
  const p = ss(seg(t, 6.8, 7.8)), sh = 1 - p;
  if (sh > .01) { g.save(); g.translate(CX, 600); g.scale(1 - .12 * p, Math.max(.05, 1 - .85 * p)); g.translate(-CX, -600); tokenPanel(g, t, { a: sh }); g.restore(); }
  const bx = CX - 640 / 2, by = 470, names = [S.part_header, S.part_payload, S.part_signature];
  let x = bx;
  const lit = [K.b2_dau, K.b2_noidung, K.b2_chuky].map(v => Math.max(0, 1 - Math.abs(t - v - .1) / .35));
  const dim = a_in(t, K.b2_voi - .3, .3) * .7;
  BLK.forEach(([k, w], i) => {
    const f = i === 1 ? 0 : a_in(t, K.b2_voi - .25, .3);   // 0 = sáng, 1 = "mờ" (nền tối, chữ vẫn ≥ 7:1)
    const lit0 = p * (1 - f), dk = p * f;
    if (lit0 > 0) {
      g.save(); g.globalAlpha *= lit0;
      const gr = g.createLinearGradient(0, by, 0, by + 100); gr.addColorStop(0, MAT[k][0]); gr.addColorStop(.5, MAT[k][1]); gr.addColorStop(1, MAT[k][0]);
      g.fillStyle = gr; if (lit[i] > 0) { g.shadowColor = MAT[k][1]; g.shadowBlur = 30 * lit[i]; }
      rr(g, x, by, w, 100, 10); g.fill(); g.shadowBlur = 0;
      g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 2; rr(g, x + 1, by + 1, w - 2, 98, 9); g.stroke();
      T_(g, S['lg_' + k], x + w / 2, by + 64, { f: ui(36, 800), color: INK }); g.restore();
    }
    if (dk > 0) {
      g.save(); g.globalAlpha *= dk; g.fillStyle = '#101C2C'; rr(g, x, by, w, 100, 10); g.fill();
      g.strokeStyle = MAT[k][1]; g.lineWidth = 2; rr(g, x + 1, by + 1, w - 2, 98, 9); g.stroke();
      T_(g, S['lg_' + k], x + w / 2, by + 64, { f: ui(36, 800), color: MAT[k][0] }); g.restore();
    }
    if (i === 1 && t >= K.b2_voi - .25) { g.save(); g.globalAlpha *= p; g.strokeStyle = WHITE; g.lineWidth = 4; rr(g, x - 3, by - 3, w + 6, 106, 12); g.stroke(); g.restore(); }
    T_(g, names[i], x + w / 2, by + 146, { f: ui(30, 700), color: TXT, alpha: p });
    if (i < 2) { const dl = i === 0 ? K.b2_cham - .15 : K.b2_cham + .3, da = a_in(t, dl, .2) * p; T_(g, '.', x + w + 15, by + 74, { f: ui(72, 800), color: TXT, alpha: da }); }
    x += w + 30;
  });
  // chú thích và thẻ JWE
  const c1 = a_win(t, K.b2_voi - .25, 99, .25);
  g.save(); g.globalAlpha *= 1;
  lbl(g, S.jws_caption, CX, 690, 42, { maxW: 700, alpha: c1 });
  g.restore();
  const j = a_in(t, K.b2_jwe - .5, .3), jx = (1 - eo(seg(t, K.b2_jwe - .5, K.b2_jwe - .2))) * 40;
  if (j > 0) {
    g.save(); g.globalAlpha *= j; g.translate(jx, 0);
    g.strokeStyle = 'rgba(143,182,242,.5)'; g.lineWidth = 2; g.beginPath(); g.moveTo(180, 830); g.lineTo(900, 830); g.stroke();
    card(g, 180, 870, 720, 120, { fill: 'rgba(13,23,38,.8)', stroke: 'rgba(159,180,208,.8)', dash: [14, 10] });
    T_(g, S.jwe_card, CX, 945, { f: ui(38, 600), color: '#D5E2F5' });
    g.restore();
  }
}

// ───────── Cảnh B3 ─────────
function jsonAt(g, y, a = 1) { return jsonCard(g, 99, y, 0, a); }
function sB3(g, t) {
  chrome(g, t, S.st_review, S.tag_short, false);
  const z = eo(seg(t, 18.6, 19.3)), sc = lerp(.3, 1, z);
  if (t < 18.65) {   // khối payload đang nở thành thẻ JSON
    g.save(); g.fillStyle = MAT.payload[1]; rr(g, CX - 95, 470, 190, 100, 10); g.fill(); T_(g, 'payload', CX, 534, { f: ui(36, 800), color: INK }); g.restore();
  } else { g.save(); g.translate(CX, 525); g.scale(sc, sc); g.translate(-CX, -525); g.globalAlpha *= a_in(t, 18.6, .2); jsonAt(g, 440); g.restore(); }
  const pr = a_win(t, 18.85, 20.55, .2); if (pr > 0) lbl(g, S.payload_read, CX, 650, 42, { alpha: pr, maxW: 560 });
  const ow = a_in(t, 20.5, .25);
  if (ow > 0) { lbl(g, S.owasp_rule, CX, 640, 42, { alpha: ow, maxW: 680 }); T_(g, S.src_owasp_jwt, CX, 782, { f: ui(30, 600), color: DIM, alpha: ow }); }
  // ô ✗ password (viền đứt, không giá trị) và nhãn "Ví dụ của kênh" vào CÙNG LÚC, nhãn sát ô; nguồn OWASP nằm riêng ở trên
  const T0 = 22.55, gp = a_in(t, T0, .2), dy = (1 - eo(seg(t, T0, T0 + .3))) * -30;
  if (gp > 0) {
    g.save(); g.globalAlpha *= gp; g.translate(0, dy);
    card(g, 330, 812, 420, 70, { fill: 'rgba(13,23,38,.6)', stroke: DIM, dash: [12, 8] });
    const f = mono(36, 500), w = mw(g, 'password', f), gl = mw(g, '✗ ', ui(38, 800)), x0 = CX - (gl + w) / 2;
    T_(g, '✗', x0, 860, { f: ui(38, 800), color: RED, align: 'l' }); T_(g, S.ghost_pw, x0 + gl, 860, { f, color: TXT, align: 'l' });
    card(g, 270, 902, 540, 72, { fill: '#04080F', stroke: 'rgba(143,182,242,.3)', lw: 1 }); T_(g, S.ex_channel, CX, 950, { f: ui(34, 600), color: '#C9D8EC' });
    g.restore();
  }
}

// ───────── Cảnh B4 ─────────
function payCard(g, t, y, label, rows, o = {}) {
  const { a = 1, mod = null, stT = null, ok = true, sTxt } = o, h = 312;
  g.save(); g.globalAlpha *= a;
  card(g, 210, y, 660, h, { fill: NAVY2, stroke: mod ? 'rgba(255,255,255,.7)' : 'rgba(143,182,242,.55)', dash: mod ? [14, 9] : null });
  T_(g, label, CX, y + 56, { f: ui(34, 700), color: TXT });
  const adv = 34 * MADV + .5, x0 = CX - 22 * adv / 2 + .25;
  rr(g, x0 - 14, y + 76, 22 * adv + 28, 140, 8); g.fillStyle = MAT.payload[1]; g.fill();
  rows.forEach((r, i) => T_(g, r, x0, y + 76 + 44 * (i + .76) + 6, { f: mono(34, 600), color: INK, align: 'l' }));
  if (mod) {   // ký tự đã sửa: nền tối trong đúng ô của nó + gạch đứt trên/dưới (không có cạnh bên, không chạm chữ lân cận)
    const [ri, ci] = mod.pos, a2 = a_in(t, mod.t, .2), cx0 = x0 + ci * adv - .25, cy0 = y + 76 + 44 * ri + 4;
    g.save(); g.globalAlpha *= a2; g.fillStyle = INK; g.fillRect(cx0, cy0, adv, 38);
    g.strokeStyle = WHITE; g.lineWidth = 2; g.setLineDash([5, 3]); g.beginPath(); g.moveTo(cx0, cy0 + 1); g.lineTo(cx0 + adv, cy0 + 1); g.moveTo(cx0, cy0 + 37); g.lineTo(cx0 + adv, cy0 + 37); g.stroke(); g.setLineDash([]);
    T_(g, D.mod_to, x0 + ci * adv, y + 76 + 44 * (ri + .76) + 6, { f: mono(34, 700), color: WHITE, align: 'l' }); g.restore();
  }
  g.restore();
  if (stT != null) stamp(g, t, stT, sTxt, CX, y + h - 48, ok);
}
function sB4(g, t) {
  chrome(g, t, S.st_verify, S.tag_short, false);
  lbl(g, S.sig_role, CX, 405, 42, { alpha: a_in(t, 24.75, .25), maxW: 560 });
  const aA = a_in(t, 25.2, .3), aB = a_in(t, K.b4_doi - .3, .3);
  payCard(g, t, 540, S.lbl_orig, D.payA, { a: aA, stT: K.b4_cho - .3, ok: true, sTxt: S.stamp_true });
  payCard(g, t, 872, S.lbl_mod, D.payB, { a: aB, mod: { pos: D.mod_pos, t: K.b4_doi + .1 }, stT: T.stamp_false, ok: false, sTxt: S.stamp_false });
  T_(g, S.real_demo, CX, 1236, { f: ui(30, 600), color: '#C9D8EC', alpha: a_in(t, K.b4_doi + .3, .3) });
}

// ───────── Cảnh B5: code ─────────
function sB5(g, t) {
  chrome(g, t, S.st_verify, S.tag_short, false);
  T_(g, S.code_tag, CX, 430, { f: ui(32, 600), color: DIM });
  const adv = 34 * MADV + .5, wmax = 27 * adv, x0 = CX - wmax / 2 + .25, pw = wmax + 64, y0 = 456, lh = 48;
  card(g, CX - pw / 2, y0, pw, 9 * lh + 36, { fill: NAVY2, stroke: 'rgba(143,182,242,.5)' });
  const hl = [[K.b5_tinh - .1, K.b5_so - .1, [D.code_hl.recompute]], [K.b5_so - .1, K.b5_doc - .1, D.code_hl.compare], [K.b5_doc - .1, 99, [D.code_hl.read]]];
  D.code.forEach((l, i) => {
    const y = y0 + 18 + lh * i, ap = a_in(t, SW[3][0] + .02 + i * .07, .2);
    let on = 0; hl.forEach(([a, b, ls]) => { if (ls.includes(i) && t >= a && t < b) on = Math.max(on, a_in(t, a, .15)); });
    if (on > 0) { g.fillStyle = `rgba(150,200,255,${.22 * on})`; g.fillRect(CX - pw / 2 + 6, y, pw - 12, lh); g.fillStyle = `rgba(210,232,255,${on})`; g.fillRect(CX - pw / 2 + 6, y, 5, lh); }
    T_(g, l, x0, y + lh * .72, { f: mono(34, 500), color: WHITE, align: 'l', alpha: ap });
  });
  T_(g, S.demo_note, CX, y0 + 9 * lh + 36 + 62, { f: ui(32, 600), color: DIM, alpha: a_in(t, 32.2, .3) });
}

// ───────── Cảnh B6 ─────────
function sB6(g, t) {
  chrome(g, t, S.st_verify, S.tag_short, false);
  const as = a_in(t, 38.2, .3);
  g.save(); g.globalAlpha *= as; card(g, 240, 420, 600, 180, { fill: NAVY2, stroke: 'rgba(143,182,242,.6)' });
  T_(g, S.srv_list_title, CX, 472, { f: ui(36, 700) });
  const f = mono(40, 600), w = mw(g, S.srv_item, f), f2 = ui(30, 600), w2 = mw(g, S.srv_item_lbl, f2), tot = w + 24 + w2 + 36, x = CX - tot / 2;
  card(g, x, 500, w + 36, 66, { fill: 'rgba(156,200,255,.18)', stroke: MAT.signature[1], r: 10 }); T_(g, S.srv_item, x + 18, 548, { f, color: WHITE, align: 'l' });
  T_(g, S.srv_item_lbl, x + w + 36 + 24, 546, { f: f2, color: DIM, align: 'l' }); g.restore();
  lbl(g, S.srv_rule, CX, 622, 38, { alpha: a_in(t, K.b6_may - .05, .25), maxW: 520, wt: 600 });
  const at = a_in(t, 40.5, .3);
  g.save(); g.globalAlpha *= at; card(g, 300, 800, 480, 130, { fill: NAVY2, stroke: 'rgba(143,182,242,.6)' });
  T_(g, S.tok_hdr, CX, 842, { f: ui(30, 600), color: DIM }); T_(g, D.alg_line, CX, 902, { f: mono(38, 600), color: WHITE }); g.restore();
  const ar = a_in(t, 40.6, .25);
  if (ar > 0) {
    g.save(); g.globalAlpha *= ar; g.strokeStyle = MACH; g.fillStyle = MACH; g.lineWidth = 4;
    g.beginPath(); g.moveTo(CX, 790); g.lineTo(CX, 752); g.stroke(); g.beginPath(); g.moveTo(CX - 14, 756); g.lineTo(CX + 14, 756); g.lineTo(CX, 736); g.closePath(); g.fill();
    const x = seg(t, 40.85, 41.05);   // gạch chéo NGAY TRÊN mũi tên (nhóm cố ý chồng): token không được quyết định
    if (x > 0) { g.globalAlpha = 1; g.strokeStyle = '#FFB0A6'; g.lineWidth = 6; g.lineCap = 'round'; const d = 20 * eo(x);
      g.beginPath(); g.moveTo(CX - d, 763 - d); g.lineTo(CX + d, 763 + d); g.stroke(); g.beginPath(); g.moveTo(CX + d, 763 - d); g.lineTo(CX - d, 763 + d); g.stroke(); }
    g.restore();
  }
  lbl(g, S.no_pick, CX, 950, 40, { alpha: a_in(t, 41.2, .25), maxW: 680 });
  T_(g, S.src_rfc8725, CX, 1100, { f: ui(30, 600), color: DIM, alpha: a_in(t, 41.5, .25) });
}

// ───────── Cảnh B7 ─────────
function sB7(g, t) {
  chrome(g, t, S.st_verify, S.tag_short, false);
  const xs = [180, 430, 680], ts = [K.b7_het - .15, K.b7_ben - .1, K.b7_nhan - .1];
  ['claim_exp', 'claim_iss', 'claim_aud'].forEach((k, i) => {
    const a = a_in(t, ts[i], .25); if (a <= 0) return;
    g.save(); g.globalAlpha *= a; card(g, xs[i], 450, 220, 150, { fill: NAVY2, stroke: DIM, dash: [12, 8] });
    T_(g, S[k][0], xs[i] + 110, 520, { f: mono(46, 600), color: WHITE }); T_(g, S[k][1], xs[i] + 110, 576, { f: ui(32, 700), color: TXT }); g.restore();
  });
  const ar = a_in(t, K.b7_nhan + .4, .25);
  if (ar > 0) { g.save(); g.globalAlpha *= ar; g.strokeStyle = MACH; g.lineWidth = 3; g.beginPath(); g.moveTo(180, 620); g.lineTo(180, 634); g.lineTo(900, 634); g.lineTo(900, 620); g.stroke(); g.restore(); T_(g, S.app_req, CX, 686, { f: ui(34, 600), color: MACH, alpha: ar }); }
  lbl(g, S.opt_std, CX, 750, 42, { alpha: a_in(t, K.b7_theo - .1, .25), maxW: 690 });
  lbl(g, S.app_decides, CX, 890, 42, { alpha: a_in(t, K.b7_ungdung - .1, .25), maxW: 690 });
}

// ───────── Cảnh B8 ─────────
function sB8(g, t) {
  chrome(g, t, S.st_verify, S.tag_short, false);
  const xs = [270, 540, 810], ay = 590, aa = a_in(t, K.b8_thu - .1, .3);
  g.save(); g.globalAlpha *= aa; g.strokeStyle = 'rgba(143,182,242,.7)'; g.lineWidth = 4; g.beginPath(); g.moveTo(270, ay); g.lineTo(810, ay); g.stroke();
  xs.forEach((x, i) => { const a = a_in(t, K.b8_thu + .15 + i * .3, .25); g.globalAlpha = aa * a; g.fillStyle = NAVY; g.strokeStyle = WHITE; g.lineWidth = 4; g.beginPath(); g.arc(x, ay, 15, 0, TAU); g.fill(); g.stroke(); T_(g, S.tl_marks[i], x, 658, { f: ui(30, 700), color: TXT }); });
  g.restore();
  // thanh sáng chạy hết, xuyên mốc "đăng xuất"; sau 57,8 đoạn sau mốc 2 chuyển nét đứt
  const run = eio(seg(t, 53.0, 55.0)), end = lerp(270, 810, run), cut = a_in(t, 57.8, .3);
  if (run > 0) {
    g.save(); g.lineWidth = 8; g.strokeStyle = '#BFE0FF'; g.shadowColor = '#BFE0FF'; g.shadowBlur = 14; g.lineCap = 'butt';
    g.beginPath(); g.moveTo(270, ay); g.lineTo(Math.min(end, 540), ay); g.stroke();
    if (end > 540) { g.globalAlpha = 1 - cut; g.beginPath(); g.moveTo(540, ay); g.lineTo(end, ay); g.stroke(); g.globalAlpha = cut; g.setLineDash([10, 12]); g.lineWidth = 5; g.beginPath(); g.moveTo(540, ay); g.lineTo(end, ay); g.stroke(); }
    g.restore();
  }
  lbl(g, S.still_valid, CX, 730, 40, { alpha: a_win(t, K.b8_neu - .05, 56.1, .25), maxW: 680 });
  const da = a_in(t, 56.15, .3);
  if (da > 0) {
    g.save(); g.globalAlpha *= da; card(g, 330, 790, 420, 100, { fill: NAVY2, stroke: DIM, dash: [12, 8] }); T_(g, S.deny_box, CX, 852, { f: ui(36, 700) }); g.restore();
    const dp = seg(t, 57.0, 57.7);   // "thẻ ghi" rơi từ mốc đăng xuất vào ô
    if (dp > 0 && dp < 1) { g.fillStyle = WHITE; const y = lerp(ay + 20, 800, eo(dp)), x = 540; g.globalAlpha = 1 - ss(seg(dp, .8, 1)); rr(g, x - 24, y - 16, 48, 32, 5); g.fill(); g.globalAlpha = 1; }
  }
  T_(g, S.dash_note, 675, 556, { f: ui(30, 700), color: '#D5E2F5', alpha: cut });
  lbl(g, S.deny_note, CX, 930, 40, { alpha: a_in(t, 57.2, .3), maxW: 690 });
  T_(g, S.src_owasp2, CX, 1098, { f: ui(30, 600), color: DIM, alpha: a_in(t, K.b8_khido - 1.0, .25) });
}

// ───────── Cảnh B9 ─────────
function sB9(g, t, o = {}) {
  chrome(g, t, o.st || S.st_verify, S.tag_short, false);
  const push = 1 + .03 * ss(seg(t, K.beat9, K.beat9_end)), a = o.a ?? 1;
  g.save(); g.globalAlpha *= a * a_in(t, 61.5, .3);
  g.translate(CX, 430); g.scale(push, push); g.translate(-CX, -430);
  // token thu nhỏ: 7 dòng, mono 30 px
  const px = 30, rh = 36, ry = [], y = 446; let yy = y; [0, 1, 2, 3, 4, 5, 6].forEach(i => { if (i === 2 || i === 5) yy += 10; ry.push(yy); yy += rh + 2; });
  tokenPanel(g, t, { px, rowY: ry, rowH: rh, panel: [180, 430, 720, yy - 430 + 10] });
  g.restore();
  g.save(); g.globalAlpha *= a;
  lbl(g, S.sum_sig, CX, 760, 42, { alpha: a_in(t, K.b9_chuky - .1, .3), maxW: 690 });
  const oa = a_in(t, K.b9_theo - .2, .3);
  if (oa > 0) { g.save(); g.globalAlpha *= oa; card(g, 190, 960, 700, 130, { fill: 'rgba(13,23,38,.7)', stroke: AMB, dash: [14, 9] }); lbl(g, S.opinion, CX, 985, 42, { maxW: 640 }); g.restore(); }
  g.restore();
}

// ───────── Cảnh B10: tắt máy ─────────
function sB10(g, t) {
  const t0 = SW[8][1], off = seg(t, 66.9, 67.5), life = 1 - ss(seg(t, 67.3, 68.5));
  sB9(g, Math.min(t, 66.2), { a: 1 - off, st: S.st_standby });
  return life;
}

// ───────── Phụ đề: tấm đen căn tâm 540 ─────────
function plate(g, t) {
  const c = CUES.find(c => t >= c.t0 && t < c.t1); if (!c) return;
  const a = Math.min(clamp((t - c.t0) / .15), clamp((c.t1 - t) / .12)), L = c.text.replace(/ /g, ' ').split('\n'), px = 40, lh = 50;
  g.save(); g.font = ui(px, 600);
  const tw = Math.max(...L.map(l => g.measureText(l).width)), w = Math.min(720, tw + 76), h = L.length * lh + 20, x = CX - w / 2, y = 1440 - h;
  g.globalAlpha = a; g.fillStyle = 'rgba(2,5,10,.92)'; g.fillRect(x, y, w, h);
  g.fillStyle = '#F4F8FF'; g.fillRect(x, y, 5, h);
  L.forEach((l, i) => T_(g, l, CX, y + 10 + lh * i + 38, { f: ui(px, 600), color: '#F4F8FF' }));
  g.restore();
  if (tw > 720 - 56) console.warn('sub too wide', tw, c.text);
}

// ───────── Điều phối cảnh + quét chuyển cảnh ─────────
const SCENES = () => [[0, sB1], [SW[0][0], sB2], [SW[1][0], sB3], [SW[2][0], sB4], [SW[3][0], sB5], [SW[4][0], sB6], [SW[5][0], sB7], [SW[6][0], sB8], [SW[7][0], sB9], [SW[8][0], sB10]];
export function renderFilm(g, t, o = {}) {
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.setLineDash([]); g.shadowBlur = 0;
  const sc = SCENES(); let k = 0; while (k + 1 < sc.length && t >= sc[k + 1][0]) k++;
  let life = 1;
  const run = (f, tt) => { g.save(); const r = f(g, tt); g.restore(); return r; };
  const belt = t > 67.3 ? Math.max(0, 1 - seg(t, 67.3, 67.9)) : 1;
  ground(g, t, { flat: o.flat, belt });
  const sw = k > 0 ? SW[k - 1] : null;
  if (sw && t < sw[1]) {
    // quét: bên phải đường = hình cũ (đóng băng), bên trái = hình mới; đường chạy phải → trái
    const x = lerp(W + 20, -20, seg(t, sw[0], sw[1]));
    g.save(); g.beginPath(); g.rect(Math.max(0, x), 0, W, H); g.clip(); run(sc[k - 1][1], sw[0] - .001); g.restore();
    g.save(); g.beginPath(); g.rect(0, 0, Math.max(0, x), H); g.clip(); life = run(sc[k][1], t) ?? 1; g.restore();
    const gr = g.createLinearGradient(x - 60, 0, x + 3, 0); gr.addColorStop(0, 'rgba(143,182,242,0)'); gr.addColorStop(1, 'rgba(190,225,255,.4)');
    g.fillStyle = gr; g.fillRect(x - 60, 0, 63, H); g.fillStyle = 'rgba(225,240,255,.95)'; g.fillRect(x, 0, 3, H);
  } else life = run(sc[k][1], t) ?? 1;
  if (k === 9) { g.fillStyle = `rgba(2,5,10,${.5 * (1 - life)})`; g.fillRect(0, 0, W, H); }
  post(g, t, { flat: o.flat, life: k === 9 ? life : 1 });
  if (k === 9 && t > 67.3) T_(g, S.tts_label, CX, 1290, { f: ui(30, 600), color: DIM, ls: 3, alpha: a_in(t, 67.3, .4) * (1 - ss(seg(t, T.dur - .3, T.dur))) });
  if (!o.nosub) plate(g, t);
}
