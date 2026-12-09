// film.js — SWE-15 "Memory leak trong ứng dụng" · Lemo-Opuscar style `brick-toy` · 1080×1920 · 24 fps
// Bản 2D (canvas) nhìn từ trên xuống (plan view): khay gạch (bộ nhớ) trên bàn gỗ; gạch bước 12 fps (chân hai), máy trượt dọc mặt bàn 24 fps. Dựa trên engine 2D của ALG-04.
// render(t) thuần theo t. Mọi mốc từ timeline.json (K), mọi chuỗi số/code từ onscreen.json (ON, do code tính + assert).
import { W, H, clamp, lerp, seg, eio, eo, mix, UI, MONO, P } from './engine.js';

let TL, K, ON, g, REC = [], RECON = true, TX = { z: 1, tx: 0, ty: 0 }, BT = 0, T = 0, CAM = 0;
const k = n => { const v = K[n]; if (v === undefined) throw new Error('thiếu mốc ' + n); return v; };
const SECW = 1200, NS = 10, DY = [60, 100, 140, 0, 140, 0, 60, 100, 0, 0];   // dời dọc từng cảnh để cân giữa vùng nội dung
export const dur = () => TL.dur;
export function setData(tl, on) { TL = tl; K = tl.K; ON = on; }
const zx = x => x * TX.z + TX.tx, zy = y => y * TX.z + TX.ty;
const q12 = t => Math.floor(t * 12 + 1e-6) / 12;          // gạch bước trên hai khung (12 fps)

// ───────── bảng màu ─────────
const C = { red: '#c91a09', blue: '#0055bf', yellow: '#f2cd37', green: '#237841', white: '#f2f2ee', black: '#1b2a34', plate: '#aeb8be', tile: '#f2f2ee', ink: '#1b2a34', dark: '#22333f', link: '#46565f' };
const FUI = "'Nunito','Inter','Noto Sans Math',sans-serif", FMONO = "'Inconsolata','Noto Sans Math',monospace";
const f = (w, s, fam = FUI) => `${fam === FUI ? w + 150 : w} ${s}px ${fam}`;   // Nunito: +150 so với trọng số Fredoka cũ

// ───────── ghi nhận chữ & vẽ chữ ─────────
function rec(o) { if (RECON && o.x1 > 0 && o.x0 < 1080) REC.push(o); }
function txt(s, x, y, font, col, o = {}) {
  if (!s) return; const al = o.a === undefined ? 1 : o.a; if (al <= 0.001) return;
  const mono = /Mono|Inconsolata/.test(font);
  if (o.full !== undefined || (o.ctr !== undefined && (o.align || 'center') === 'center')) {   // căn theo NÉT MỰC của chuỗi đầy đủ
    const fl = o.full !== undefined ? o.full : s, c0 = o.ctr !== undefined ? o.ctr : 540; g.font = font; g.letterSpacing = mono ? '0.05px' : '0px'; g.textAlign = 'left'; g.textBaseline = 'middle';
    const m0 = g.measureText(fl); x = c0 - (-m0.actualBoundingBoxLeft + m0.actualBoundingBoxRight) / 2; o = { ...o, align: 'left', ctr: s === fl ? c0 : undefined };
  }
  g.font = font; g.textAlign = o.align || 'center'; g.textBaseline = 'middle'; g.letterSpacing = o.ls || (mono ? '0.05px' : '0px');
  if (o.bg) { const m = g.measureText(s), px = parseFloat(font.match(/(\d+(?:\.\d+)?)px/)[1]), l = (o.align || 'center') === 'center' ? x - m.width / 2 : x; g.globalAlpha = al; rrFill(l - 14, y - px * .74, m.width + 28, px * 1.5, 12, '#f2f2ee'); g.globalAlpha = 1; }
  g.globalAlpha = al; g.fillStyle = col; g.fillText(s, x, y + 1); g.globalAlpha = 1;
  if (o.id && RECON) {
    const m = g.measureText(s), x0 = x - m.actualBoundingBoxLeft, x1 = x + m.actualBoundingBoxRight, y0 = y + 1 - m.actualBoundingBoxAscent, y1 = y + 1 + m.actualBoundingBoxDescent;
    const sc = o.screen;
    rec({ id: o.id, grp: o.grp || 'txt', text: s, x0: sc ? x0 : zx(x0), x1: sc ? x1 : zx(x1), y0: sc ? y0 : zy(y0), y1: sc ? y1 : zy(y1), a: al, ctr: o.ctr });
  }
  g.letterSpacing = '0px';
}
const tw = (s, font) => { g.font = font; g.letterSpacing = /Mono|Inconsolata/.test(font) ? '0.05px' : '0px'; const w = g.measureText(s).width; g.letterSpacing = '0px'; return w; };
function fit(s, px, maxW, weight = 700, fam = FUI, min = 30) { let p = px; while (p > min && tw(s, `${weight} ${p}px ${fam}`) > maxW) p -= 1; return p; }
function wrap(s, font, maxW) {
  const ws = s.split(' '), out = []; let cur = '';
  for (const w of ws) { const t2 = cur ? cur + ' ' + w : w; if (tw(t2, font) > maxW && cur) { out.push(cur); cur = w; } else cur = t2; }
  if (cur) out.push(cur); return out;
}
const appear = (t0, d = .17) => seg(BT, t0, t0 + d);          // tiền trình hiện (bước 12 fps)

// ───────── vẽ hình cơ bản ─────────
function rrPath(x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, w, h, r); }
function rrFill(x, y, w, h, r, fill) { rrPath(x, y, w, h, r); g.fillStyle = fill; g.fill(); }
// thẻ in (printed tile): tấm phẳng, không stud, có bóng + viền vát
function plate(x0, y0, x1, y1, fill, o = {}) {
  const a = o.a === undefined ? 1 : o.a; if (a <= 0.001) return; const r = o.r === undefined ? 18 : o.r, lift = o.lift || 0, w = x1 - x0, h = y1 - y0;
  g.globalAlpha = a;
  rrFill(x0 + 3 + lift * .4, y0 + 6 + lift, w, h, r, 'rgba(40,28,14,.30)');
  rrFill(x0, y0, w, h, r, fill);
  const gr = g.createLinearGradient(x0, y0, x0, y1); gr.addColorStop(0, 'rgba(255,255,255,.28)'); gr.addColorStop(.35, 'rgba(255,255,255,0)'); gr.addColorStop(1, 'rgba(0,0,0,.10)');
  rrFill(x0, y0, w, h, r, gr);
  g.lineWidth = 2; g.strokeStyle = 'rgba(0,0,0,.28)'; rrPath(x0 + 1, y0 + 1, w - 2, h - 2, r); g.stroke();
  g.globalAlpha = 1;
  if (o.id && RECON) rec({ id: o.id, grp: 'frame', text: '', x0: zx(x0), x1: zx(x1), y0: zy(y0), y1: zy(y1), a, ctr: (x0 + x1 === 1080) ? 540 : undefined });
}
function stud(sx, sy, sr, col, a = 1) {
  g.globalAlpha *= a;
  g.fillStyle = 'rgba(20,12,4,.38)'; g.beginPath(); g.arc(sx + sr * .18, sy + sr * .28, sr, 0, 7); g.fill();
  const gr = g.createRadialGradient(sx - sr * .35, sy - sr * .4, sr * .1, sx, sy, sr * 1.05); gr.addColorStop(0, mix(col, '#ffffff', .38)); gr.addColorStop(.6, col); gr.addColorStop(1, mix(col, '#000000', .28));
  g.fillStyle = gr; g.beginPath(); g.arc(sx, sy, sr, 0, 7); g.fill();
  g.strokeStyle = mix(col, '#000000', .35); g.lineWidth = 1.5; g.stroke();
  g.fillStyle = 'rgba(255,255,255,.55)'; g.beginPath(); g.ellipse(sx - sr * .38, sy - sr * .42, sr * .26, sr * .13, -.7, 0, 7); g.fill();
  g.globalAlpha /= a;
}
// gạch nhìn từ trên: w×h, nx×ny stud, lift = nhấc cao (bóng xa hơn)
function brick(cx, cy, w, h, col, o = {}) {
  const a = o.a === undefined ? 1 : o.a; if (a <= 0.001) return; const lift = o.lift || 0, r = Math.min(w, h) * .14, x = cx - w / 2, y = cy - h / 2;
  g.globalAlpha = a;
  const so = 6 + lift * .9; rrFill(x + so * .6, y + so, w, h, r, `rgba(30,20,10,${(.36 - Math.min(.18, lift * .008)).toFixed(3)})`);
  const gr = g.createLinearGradient(x, y, x + w, y + h); gr.addColorStop(0, mix(col, '#ffffff', .24)); gr.addColorStop(.5, col); gr.addColorStop(1, mix(col, '#000000', .24));
  rrFill(x, y, w, h, r, gr);
  g.lineWidth = 2; g.strokeStyle = mix(col, '#000000', .4); rrPath(x + 1, y + 1, w - 2, h - 2, r); g.stroke();
  const nx = o.nx || Math.max(1, Math.round(w / 44)), ny = o.ny || Math.max(1, Math.round(h / 44)), px = w / nx, py = h / ny, sr = Math.min(px, py) * .3;
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) stud(x + px * (i + .5), y + py * (j + .5), sr, col);
  g.save(); rrPath(x, y, w, h, r); g.clip(); g.fillStyle = 'rgba(255,255,255,.20)'; g.fillRect(x + w * .06, y + h * .05, w * .55, Math.max(3, h * .09)); g.restore();
  if (o.ring) { g.lineWidth = 5; g.strokeStyle = o.ring; rrPath(x - 4, y - 4, w + 8, h + 8, r + 3); g.stroke(); }
  g.globalAlpha = 1;
  if (RECON && a > .5) rec({ id: 'fig', grp: 'frame', text: '', x0: zx(x), x1: zx(x + w), y0: zy(y), y1: zy(y + h), a });
}
function roundBrick(cx, cy, rad, col, o = {}) {
  const lift = o.lift || 0, a = o.a === undefined ? 1 : o.a; if (a <= 0.001) return; g.globalAlpha = a;
  const so = 6 + lift * .9; g.fillStyle = `rgba(30,20,10,${(.36 - Math.min(.18, lift * .008)).toFixed(3)})`; g.beginPath(); g.arc(cx + so * .6, cy + so, rad, 0, 7); g.fill();
  const gr = g.createRadialGradient(cx - rad * .4, cy - rad * .4, rad * .1, cx, cy, rad * 1.1); gr.addColorStop(0, mix(col, '#ffffff', .35)); gr.addColorStop(.6, col); gr.addColorStop(1, mix(col, '#000000', .28));
  g.fillStyle = gr; g.beginPath(); g.arc(cx, cy, rad, 0, 7); g.fill(); g.lineWidth = 2; g.strokeStyle = mix(col, '#000000', .4); g.stroke();
  stud(cx, cy, rad * .52, col); g.globalAlpha = 1;
  if (RECON && a > .5) rec({ id: 'fig', grp: 'frame', text: '', x0: zx(cx - rad), x1: zx(cx + rad), y0: zy(cy - rad), y1: zy(cy + rad), a });
}
function arrowLink(x0, y0, x1, y1, col = C.link, w = 9, a = 1) {      // mũi tên nối nút (tấm nối + đầu mũi tên)
  if (a <= 0.001) return; g.globalAlpha = a; const ang = Math.atan2(y1 - y0, x1 - x0), hl = 15;
  g.strokeStyle = 'rgba(30,20,10,.3)'; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); g.moveTo(x0 + 2, y0 + 4); g.lineTo(x1 - Math.cos(ang) * hl * .6 + 2, y1 - Math.sin(ang) * hl * .6 + 4); g.stroke();
  g.strokeStyle = col; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1 - Math.cos(ang) * hl * .6, y1 - Math.sin(ang) * hl * .6); g.stroke();
  g.fillStyle = col; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x1 - Math.cos(ang - .45) * hl, y1 - Math.sin(ang - .45) * hl); g.lineTo(x1 - Math.cos(ang + .45) * hl, y1 - Math.sin(ang + .45) * hl); g.closePath(); g.fill(); g.globalAlpha = 1;
}
const parab = (u, h) => 4 * h * u * (1 - u);                        // vòng cung bay của gạch
const snapK = (t, t0) => (BT >= t0 && BT < t0 + .33) ? Math.max(0, 5 * (1 - (BT - t0) / .33)) * (Math.floor((BT - t0) * 12) % 2 ? -.6 : 1) : 0;

// hộp chữ nhiều dòng giữa x=540 trong thẻ
function textTile(lines, y0, px, fill, ink, id, o = {}) {
  const ls = o.ls || Math.round(px * 1.26), hh = lines.length * ls + (o.pad === undefined ? 36 : o.pad), a = o.a === undefined ? 1 : o.a, x0 = o.x0 || 180, x1 = o.x1 || 900, cx = (x0 + x1) / 2;
  plate(x0, y0, x1, y0 + hh, fill, { a, lift: o.lift || 0, id: id + 'f', r: o.r });
  lines.forEach((ln, i) => txt(ln, cx, y0 + hh / 2 + (i - (lines.length - 1) / 2) * ls, f(o.w || 700, px), ink, { a, id: id + i, grp: id, ctr: cx }));
  return y0 + hh;
}
// bảng nền gạch trắng: tấm nền matte + stud (vẽ sẵn một lần)
let BASE = null, WOOD = null, PROPS = null;
function mkCanvas(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
function buildBase() {
  const w = 900, h = 1400, c = mkCanvas(w + 40, h + 40), x = c.getContext('2d'); x.translate(20, 20);
  x.fillStyle = 'rgba(30,20,10,.35)'; x.beginPath(); x.roundRect(8, 12, w, h, 26); x.fill();
  x.fillStyle = '#8b979f'; x.beginPath(); x.roundRect(0, 6, w, h, 26); x.fill();                 // cạnh dày
  const gr = x.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#b7c1c7'); gr.addColorStop(1, '#a3aeb5'); x.fillStyle = gr; x.beginPath(); x.roundRect(0, 0, w, h - 4, 26); x.fill();
  for (let j = 0; j < 31; j++) for (let i = 0; i < 20; i++) {
    const sx = 30 + i * 45, sy = 28 + j * 45, sr = 13;
    x.fillStyle = 'rgba(20,28,34,.22)'; x.beginPath(); x.arc(sx + 2, sy + 3, sr, 0, 7); x.fill();
    x.fillStyle = '#b2bcc2'; x.beginPath(); x.arc(sx, sy, sr, 0, 7); x.fill(); x.strokeStyle = 'rgba(40,50,58,.22)'; x.lineWidth = 1.2; x.stroke();
    x.fillStyle = 'rgba(255,255,255,.35)'; x.beginPath(); x.ellipse(sx - 4, sy - 5, 4, 2, -.7, 0, 7); x.fill();
  }
  return c;
}
function buildWood() {
  const c = mkCanvas(1080, 1920), x = c.getContext('2d'); x.fillStyle = '#b48b5e'; x.fillRect(0, 0, 1080, 1920);
  let s = 12345; const rnd = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
  for (let y = 0; y < 1920; y += 3) { const a = .05 + rnd() * .12, ph = rnd() * 6.28, m = 1 + Math.floor(rnd() * 3), amp = 2 + rnd() * 5; x.strokeStyle = rnd() < .5 ? `rgba(70,40,15,${a})` : `rgba(230,190,140,${a * .8})`; x.lineWidth = 1 + rnd() * 2; x.beginPath(); for (let X = 0; X <= 1080; X += 20) { const yy = y + Math.sin(X / 1080 * 6.2832 * m + ph) * amp; X ? x.lineTo(X, yy) : x.moveTo(X, yy); } x.stroke(); }
  for (const y of [420, 1180]) { x.fillStyle = 'rgba(50,28,10,.22)'; x.fillRect(0, y, 1080, 4); }          // mối ghép ván
  return c;
}
function buildProps() {       // đồ thật mờ phía sau (ngoài tiêu cự): cốc, sách — vẽ một lần, rồi làm mờ
  const c = mkCanvas(2160, 1920), x = c.getContext('2d'); x.filter = 'blur(16px)';
  x.fillStyle = '#e4d9c6'; x.beginPath(); x.arc(520, 360, 190, 0, 7); x.fill(); x.fillStyle = '#6b4a2f'; x.beginPath(); x.arc(520, 360, 140, 0, 7); x.fill(); x.strokeStyle = '#e4d9c6'; x.lineWidth = 46; x.beginPath(); x.arc(760, 360, 70, -1.2, 1.2); x.stroke();
  x.fillStyle = '#5d7488'; x.fillRect(1500, 1250, 420, 300); x.fillStyle = '#e9e4d6'; x.fillRect(1500, 1262, 410, 276);
  x.fillStyle = '#7c8a5a'; x.beginPath(); x.arc(1400, 300, 120, 0, 7); x.fill();
  return c;
}
function drawBg() {
  g.setTransform(1, 0, 0, 1, 0, 0); if (!WOOD) { WOOD = buildWood(); PROPS = buildProps(); BASE = buildBase(); }
  const ox = ((CAM % 1080) + 1080) % 1080; g.drawImage(WOOD, -ox, 0); g.drawImage(WOOD, 1080 - ox, 0);
  const po = (CAM * .8) % 2160; g.globalAlpha = .75; g.drawImage(PROPS, -po, 0); g.drawImage(PROPS, 2160 - po, 0); g.globalAlpha = 1;
}
function pencil() {      // đồ thật đúng tỉ lệ: bút chì to hơn cả khối gạch
  g.save(); g.filter = 'blur(2.5px)';
  g.fillStyle = 'rgba(30,20,10,.3)'; g.fillRect(-103, 212, 56, 1180);
  g.fillStyle = '#5d7488'; g.fillRect(-110, 200, 56, 1180); g.fillStyle = '#74899b'; g.fillRect(-110, 200, 20, 1180);
  g.fillStyle = '#e1c9a0'; g.beginPath(); g.moveTo(-110, 1380); g.lineTo(-54, 1380); g.lineTo(-82, 1470); g.closePath(); g.fill();
  g.fillStyle = '#3a3a3a'; g.beginPath(); g.moveTo(-90, 1440); g.lineTo(-74, 1440); g.lineTo(-82, 1470); g.closePath(); g.fill();
  g.fillStyle = '#c8c8c0'; g.fillRect(-110, 180, 56, 24);
  g.beginPath(); g.fillStyle = 'rgba(30,20,10,.3)'; g.arc(1245, 1660, 150, 0, 7); g.fill();
  g.fillStyle = '#ece4d3'; g.beginPath(); g.arc(1240, 1650, 150, 0, 7); g.fill(); g.fillStyle = '#4b2f1c'; g.beginPath(); g.arc(1240, 1650, 112, 0, 7); g.fill();
  g.strokeStyle = '#ece4d3'; g.lineWidth = 34; g.beginPath(); g.arc(1240 - 160, 1650, 48, 1.75, 4.5); g.stroke();
  g.restore(); g.filter = 'none';
}


// ───────── máy: trượt dọc mặt bàn (hop) giữa các cảnh, kéo ra ở cảnh cuối ─────────
const HOPN = 9;
const camX = t => { let s = 0; for (let i = 1; i <= HOPN; i++) s += SECW * eio(seg(t, k('H' + i + '_0'), k('H' + i + '_1'))); return s; };
const zoomAt = t => 1 - .2 * eio(seg(t, k('pull0'), k('pull1')));
export function moving(t) {
  for (let i = 1; i <= HOPN; i++) if (t > k('H' + i + '_0') - .001 && t < k('H' + i + '_1') + .001) return true;
  return Math.abs(zoomAt(t) - zoomAt(t + .05)) > 1e-5 || (t > k('pull0') && t < k('pull1'));
}

// ───────── khối code (Inconsolata 30 px: dòng dài nhất 47 ký tự vừa x 180–900) ─────────
const KW = /^(def|if|not|in|return)$/;
function codeCard(lines, y0, id, o = {}) {
  const lh = 40, w = 744, x0 = 540 - w / 2, hh = lines.length * lh + 36, a = o.a === undefined ? 1 : o.a;
  plate(x0, y0, x0 + w, y0 + hh, C.dark, { a, r: 16, id: id + 'f' });
  g.font = f(500, 30, FMONO); g.letterSpacing = '0.05px'; const cw = g.measureText('0').width, ml = Math.max(...lines.map(l => l.length)), xs = 540 - ml * cw / 2;
  lines.forEach((ln, i) => {
    const y = y0 + 18 + lh * i + lh / 2, hl = o.hl && o.hl(i);
    if (hl) { g.globalAlpha = a * hl; g.fillStyle = 'rgba(242,205,55,.30)'; rrPath(x0 + 8, y - 19, w - 16, 38, 8); g.fill(); g.fillStyle = C.yellow; g.fillRect(x0 + 8, y - 19, 5, 38); g.globalAlpha = 1; }
    let x = xs; g.textAlign = 'left'; g.textBaseline = 'middle'; g.font = f(500, 30, FMONO); g.letterSpacing = '0.05px';
    for (const m of ln.matchAll(/(@[\w.]+)|(\w+)|(\s+)|(.)/g)) {
      const s = m[0], col = m[1] ? '#8fd0a0' : (m[2] && KW.test(s)) ? C.yellow : (m[2] && /^\d+$/.test(s)) ? '#8ec9ff' : C.white;
      g.globalAlpha = a; g.fillStyle = col; g.fillText(s, x, y + 1); g.globalAlpha = 1; x += cw * s.length;
    }
    if (RECON) { const m = g.measureText(ln); rec({ id: id + 'l' + i, grp: 'code', text: ln, x0: zx(xs), x1: zx(xs + m.width), y0: zy(y - 14), y1: zy(y + 14), a }); }
  });
  g.letterSpacing = '0px'; return y0 + hh;
}

// ───────── khay gạch = bộ nhớ: 12 cột × rows hàng, ô 60 px (x 180–900) ─────────
const CELL = 60, CX = i => 210 + CELL * (i % 12), CY = (y0, i) => y0 + CELL / 2 + CELL * Math.floor(i / 12);
function tray(y0, rows, o = {}) {
  const a = o.a === undefined ? 1 : o.a; if (a <= 0.001) return;
  g.globalAlpha = a; rrFill(168 + 3, y0 - 12 + 7, 744, rows * CELL + 24, 18, 'rgba(30,20,10,.32)'); rrFill(168, y0 - 12, 744, rows * CELL + 24, 18, '#5d6b74');
  rrFill(174, y0 - 6, 732, rows * CELL + 12, 14, '#7a8892');
  for (let j = 0; j < rows; j++) for (let i = 0; i < 12; i++) { g.fillStyle = 'rgba(20,28,34,.22)'; g.beginPath(); g.arc(CX(i), CY(y0, j * 12), 12, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,.14)'; g.beginPath(); g.arc(CX(i) - 2, CY(y0, j * 12) - 2, 9, 0, 7); g.fill(); }
  g.globalAlpha = 1;
  if (RECON) rec({ id: 'fig', grp: 'frame', text: '', x0: zx(168), x1: zx(912), y0: zy(y0 - 12), y1: zy(y0 + rows * CELL + 12), a });
}
function trayBrick(y0, i, col, o = {}) { brick(CX(i % 12), CY(y0, i), 54, 54, col, { nx: 1, ny: 1, ...o }); }
const drop = (t0, d = .24) => { const u = seg(BT, t0, t0 + d); return { a: u > 0 ? 1 : 0, lift: 44 * (1 - u) * (1 - u) }; };
const lbl = (s, x, y, id, o = {}) => txt(s, x, y, f(o.w || 600, o.px || 32), C.ink, { bg: true, id, grp: id, ctr: o.ctr === undefined ? x : o.ctr, a: o.a });
function tile1(s, y0, px, fill, ink, id, o = {}) { return textTile([s], y0, px, fill, ink, id, o); }
function rootBrick(x, y, a = 1) { roundBrick(x, y, 44, C.black, { a }); }
function monoTile(s, y0, px, id, o = {}) {      // thẻ in chữ mono, giữa x=540
  const a = o.a === undefined ? 1 : o.a, font = f(500, px, FMONO), w = tw(s, font) + 56, x0 = 540 - w / 2;
  plate(x0, y0, x0 + w, y0 + px * 1.7, o.fill || C.dark, { a, r: 14, lift: o.lift || 0, id: id + 'f' });
  txt(s, 540, y0 + px * .85, font, o.ink || C.white, { a, id, grp: id, ctr: 540 }); return y0 + px * 1.7;
}

// ───────── nhãn chữ (đúng chữ storyboard; code/số từ ON) ─────────
const L = {
  hook: ['Có GC vẫn tăng', 'bộ nhớ?'], badge: 'Ví dụ giả định', root: 'cache_global',
  unreach: 'Không còn truy cập được → thu hồi', reach: 'Còn truy cập được → giữ lại',
  need: 'Còn cần', ne: '≠', acc: 'còn truy cập được',
  tm: 'tracemalloc', sn0: 'snapshot trước', sn1: 'snapshot sau', cmp: 'compare_to', unl: 'không giới hạn', lim: 'có giới hạn',
  op: ['Theo mình:', 'cache nên có giới hạn'], eq1: 'Không cần nữa', pl: '+', eq2: 'còn tham chiếu', eqs: '=', leak: 'leak',
  tts: 'Giọng đọc tạo bằng TTS (AI)',
};
const SEC = [];
// 1) hook: có GC vẫn tăng bộ nhớ?
SEC[0] = () => {
  textTile(L.hook, 380, 56, C.tile, C.ink, 'h', { r: 20 });
  tray(640, 8);
  const n = Math.min(96, 16 + Math.floor(BT / .085)); for (let i = 0; i < n; i++) { const d = i < 16 ? { a: 1, lift: 0 } : drop(.085 * (i - 16) , .2); if (d.a) trayBrick(640, i, C.blue, { lift: d.lift }); }
};
// 2) code leaky + khay
SEC[1] = () => {
  const a = appear(k('beat2') + .05);
  codeCard(ON.bad, 380, 'cd1', { a, hl: i => i === 2 ? appear(k('b2_moi'), .2) * (1 - appear(k('b2_xoa') + .6, .3)) : 0 });
  lbl(L.root, 540, 628, 'rt1', { ctr: 540, a: appear(k('b2_dict')) });
  tray(680, 6, { a: appear(k('b2_dict')) });
  const n = Math.floor(seg(BT, k('b2_moi'), k('b2_xoa') + .4) * 30); for (let i = 0; i < n; i++) { const d = drop(k('b2_moi') + i * (k('b2_xoa') + .4 - k('b2_moi')) / 30, .2); if (d.a) trayBrick(680, i, C.blue, { lift: d.lift }); }
};
// 3) truy cập được / không: hai cột đối xứng quanh x=540 (tâm cột 350 và 730)
SEC[2] = () => {
  const ta = appear(k('beat3') + .1), tb = appear(k('b3_obj')), cA = 350, cB = 730, yR = 620, yBr = yR + 260;
  textTile(['Không còn truy cập', 'được → thu hồi'], 380, 32, C.tile, C.ink, 'ua', { a: ta, x0: 180, x1: 520, ls: 42, pad: 30 });
  textTile(['Còn truy cập được', '→ giữ lại'], 380, 32, C.tile, C.ink, 'ub', { a: tb, x0: 560, x1: 900, ls: 42, pad: 30 });
  roundBrick(cA, yR, 50, C.black, { a: ta }); lbl(L.root, cA, yR + 80, 'ra', { a: ta });
  arrowLink(cA, yR + 120, cA, yR + 152, C.link, 8, ta);                           // dây đứt: chỉ còn một đoạn ngắn, hở trước gạch
  const fl = eio(seg(BT, k('b3_thu'), k('b3_thu') + .7));
  if (fl < 1) brick(cA - 70 * fl, yBr + 120 * fl, 110, 110, C.blue, { a: ta * (1 - fl * fl), lift: 6 + 30 * fl });
  roundBrick(cB, yR, 50, C.black, { a: tb }); lbl(L.root, cB, yR + 80, 'rb', { a: tb });
  const lk = appear(k('b3_dict'), .3); arrowLink(cB, yR + 120, cB, yR + 120 + 86 * lk, C.link, 8, tb * lk);
  brick(cB, yBr, 110, 110, C.blue, { a: tb, ring: BT > k('b3_giu') ? C.green : null });
};
// 4) 1000 → gc.collect → 1000 / 2000
SEC[3] = () => {
  const a1 = appear(k('b4_1a')), a2 = appear(k('b4_gc')), a3 = appear(k('b4_1b')), a4 = appear(k('b4_2k'));
  plate(180, 400, 340, 480, C.tile, { a: a1, id: 'n1f' }); txt(ON.n1, 260, 440, f(700, 44), C.ink, { a: a1, id: 'n1', grp: 'n1' });
  arrowLink(350, 440, 392, 440, C.link, 8, a2);
  plate(400, 400, 680, 480, C.dark, { a: a2, id: 'gcf' }); txt('gc.collect', 540, 441, f(500, 34, FMONO), C.white, { a: a2, id: 'gc', grp: 'gc', ctr: 540 });
  arrowLink(688, 440, 732, 440, C.link, 8, a3);
  plate(740, 400, 900, 480, C.tile, { a: a3, id: 'n3f' }); txt(ON.n_gc, 820, 440, f(700, 44), C.ink, { a: a3, id: 'n3', grp: 'n3' });
  plate(360, 530, 720, 640, C.yellow, { a: a4, lift: a4 > 0 && a4 < 1 ? 12 : 0, id: 'n4f' }); txt(ON.n2, 540, 585, f(700, 64), C.ink, { a: a4, id: 'n4', grp: 'n4', ctr: 540 });
  tray(720, 8);
  const t1 = k('b4_1a'), t2 = k('b4_2k');
  for (let i = 0; i < 96; i++) { const t0 = i < 48 ? t1 + i * .012 : t2 + (i - 48) * .012, d = drop(t0, .2); if (d.a) trayBrick(720, i, C.blue, { lift: d.lift }); }
  const sw = seg(BT, k('b4_gc'), k('b4_gc') + .6);     // gạt GC: vạch vàng quét qua khay, gạch vẫn ở lại
  if (sw > 0 && sw < 1) { g.globalAlpha = .55; g.fillStyle = C.yellow; g.fillRect(180 + 700 * sw, 720, 14, 4 * CELL); g.globalAlpha = 1; }
};
// 5) còn cần ≠ còn truy cập được
SEC[4] = () => {
  const a1 = appear(k('b5_can')), a2 = appear(k('b5_ne')), a3 = appear(k('b5_ne') + .35);
  plate(180, 440, 900, 580, C.tile, { a: a1, id: 'c1f' }); brick(250, 510, 64, 64, C.red, { a: a1 }); txt(L.need, 580, 511, f(700, 56), C.ink, { a: a1, id: 'c1', grp: 'c1' });
  plate(450, 620, 630, 720, C.yellow, { a: a2, lift: a2 > 0 && a2 < 1 ? 12 : 0, id: 'c2f' }); txt(L.ne, 540, 672, f(700, 80), C.ink, { a: a2, id: 'c2', grp: 'c2', ctr: 540 });
  plate(180, 760, 900, 900, C.tile, { a: a3, id: 'c3f' }); brick(250, 830, 64, 64, C.blue, { a: a3 }); txt(L.acc, 580, 831, f(700, 50), C.ink, { a: a3, id: 'c3', grp: 'c3' });
};
// 6) tracemalloc: hai snapshot, so sánh, hai cột tương đối
SEC[5] = () => {
  const a0 = appear(k('b6_tm')), a1 = appear(k('b6_truoc')), a2 = appear(k('b6_sau')), a3 = appear(k('b6_cmp'));
  monoTile(L.tm, 380, 38, 'tm', { a: a0 });
  plate(180, 490, 520, 570, C.tile, { a: a1, id: 's0f' }); txt(L.sn0, 350, 531, f(700, 34), C.ink, { a: a1, id: 's0', grp: 's0' });
  plate(560, 490, 900, 570, C.tile, { a: a2, id: 's1f' }); txt(L.sn1, 730, 531, f(700, 34), C.ink, { a: a2, id: 's1', grp: 's1' });
  monoTile(L.cmp, 610, 36, 'cp', { a: a3 });
  const yb = 1210, bh = 36;
  for (let j = 0; j < 12; j++) { const d = drop(k('b6_dem') + j * .13, .2); if (d.a) brick(360, yb - bh / 2 - j * bh, 120, 34, C.blue, { nx: 2, ny: 1, lift: d.lift }); }
  for (let j = 0; j < 2; j++) { const d = drop(k('b6_dem') + 1.6 + j * .13, .2); if (d.a) brick(720, yb - bh / 2 - j * bh, 120, 34, C.green, { nx: 2, ny: 1, lift: d.lift }); }
  const la = BT >= k('b6_dem') + .3 ? 1 : 0; lbl(L.unl, 360, 1250, 'lu', { a: la }); lbl(L.lim, 720, 1250, 'll', { a: la });
};
// 7) lru_cache(maxsize=128)
SEC[6] = () => {
  const a = appear(k('beat7') + .05);
  codeCard(ON.fixed, 380, 'cd2', { a, hl: i => i === 0 ? appear(k('b7_max') - .2, .2) : 0 });
  tray(740, 4, { a });
  const t0 = k('b7_run'), per = .22, c = BT >= t0 ? Math.floor((BT - t0) / per) : -1;
  for (let i = 0; i < 48; i++) {
    if (i === c) { const v = seg(BT, t0 + c * per, t0 + c * per + .2); brick(CX(i % 12) + 44 * v, CY(740, i) + 70 * v * v, 54, 54, C.blue, { a: 1 - v, lift: 10 * v }); if (v > .5) trayBrick(740, i, C.red, { lift: 14 * (1 - v) }); }
    else trayBrick(740, i, i < c ? C.red : C.blue);
  }
  const n = appear(k('b7_2k')); plate(360, 1030, 720, 1130, C.yellow, { a: n, lift: n > 0 && n < 1 ? 12 : 0, id: 'n7f' }); txt('2000 → 128', 540, 1081, f(700, 52), C.ink, { a: n, id: 'n7', grp: 'n7', ctr: 540 });
};
// 8) ý kiến: theo mình
SEC[7] = () => {
  const a = appear(k('b8_theo'));
  textTile(L.op, 420, 56, C.yellow, C.ink, 'op', { a, lift: a > 0 && a < 1 ? 14 : 0 });
  tray(760, 4);
  for (let i = 0; i < 48; i++) trayBrick(760, i, C.blue);
  const fz = appear(k('b8_theo2'), .5), pw = 744 * fz;
  g.globalAlpha = fz > 0 ? 1 : 0; for (const [x, y] of [[168, 748], [912, 748], [168, 1012], [912, 1012]]) roundBrick(x, y, 26, C.red, { a: fz });
  if (fz > 0) { g.globalAlpha = 1; g.strokeStyle = C.red; g.lineWidth = 10; g.lineCap = 'round'; g.beginPath(); g.moveTo(168, 748); g.lineTo(168 + pw, 748); g.moveTo(912, 1012); g.lineTo(912 - pw, 1012); g.stroke(); }
  g.globalAlpha = 1;
};
// 9) tóm lại
SEC[8] = () => {
  const a1 = appear(k('b9_nc')), a2 = appear(k('b9_nhung') - .25), a3 = appear(k('b9_van')), a4 = appear(k('b9_eq')), a5 = appear(k('b9_leak'));
  plate(180, 400, 900, 490, C.tile, { a: a1, id: 'e1f' }); brick(250, 445, 56, 56, C.red, { a: a1 }); txt(L.eq1, 585, 446, f(700, 48), C.ink, { a: a1, id: 'e1', grp: 'e1' });
  txt(L.pl, 540, 545, f(700, 56), C.ink, { a: a2, bg: true, id: 'e2', grp: 'e2', ctr: 540 });
  plate(180, 600, 900, 690, C.tile, { a: a3, id: 'e3f' }); brick(250, 645, 56, 56, C.blue, { a: a3 }); txt(L.eq2, 585, 646, f(700, 48), C.ink, { a: a3, id: 'e3', grp: 'e3' });
  txt(L.eqs, 540, 745, f(700, 56), C.ink, { a: a4, bg: true, id: 'e4', grp: 'e4', ctr: 540 });
  plate(300, 800, 780, 930, C.red, { a: a5, lift: a5 > 0 && a5 < 1 ? 14 : 0, id: 'e5f' }); txt(L.leak, 540, 866, f(700, 84), '#ffffff', { a: a5, id: 'e5', grp: 'e5', ctr: 540 });
  tray(1000, 3, { a: a5 }); for (let i = 0; i < 36; i++) { const d = drop(k('b9_leak') + .2 + i * .02, .2); if (d.a) trayBrick(1000, i, C.blue, { lift: d.lift }); }
};
// 10) outro + kéo máy ra
SEC[9] = () => {
  pencil();
  const ws = ON.outro_words, ts = TL.outroWords;
  const lines = [ws.slice(0, 5), ws.slice(5, 9), ws.slice(9)];
  plate(180, 480, 900, 730, C.tile, { id: 'otf' });
  let wi = 0;
  lines.forEach((l, i) => { let s = ''; l.forEach((w, j) => { if (BT >= ts[wi + j]) s += (s ? ' ' : '') + w; }); wi += l.length; txt(s, 540, 535 + i * 74 + 14, f(700, 52), C.ink, { id: 'ou' + i, grp: 'ou' + i, ctr: 540 }); });
  const u = seg(BT, k('trio0'), k('trio0') + .5), cs = [C.blue, C.red, C.yellow];
  cs.forEach((c, i) => { const x = 540 + (i - 1) * 100, d = (1 - eio(u)); brick(x + (i - 1) * 260 * d, 360 - 60 * d * (i === 1 ? 1 : 0), 92, 92, c, { lift: 22 * d }); });
  const ta = appear(k('tts0'));
  plate(180, 790, 900, 880, C.tile, { a: ta, id: 'ttsf' }); txt(L.tts, 540, 836, f(600, 44), C.ink, { a: ta, id: 'tts', grp: 'tts', ctr: 540 });
};

// ───────── huy hiệu "Ví dụ giả định": cố định trên màn hình suốt thời gian hiện ví dụ (nhịp 1–9) ─────────
function badge(t) {
  if (t >= k('beat10') ) return; g.setTransform(1, 0, 0, 1, 0, 0); TX = { z: 1, tx: 0, ty: 0 };
  g.font = f(700, 38); const w = tw(L.badge, f(700, 38)) + 72; plate(540 - w / 2, 262, 540 + w / 2, 330, C.yellow, { r: 20, id: 'bgf' });
  txt(L.badge, 540, 296, f(700, 38), C.ink, { screen: true, id: 'badge', grp: 'badge', ctr: 540 });
}

// ───────── phụ đề trên một "nhãn" in: viên thuốc tối, hai gạch nhỏ hai bên ─────────
function drawSubs(t, opt) {
  if (opt.nosub) return; g.setTransform(1, 0, 0, 1, 0, 0);
  const c = TL.cues.find(c => c.burn && t >= c.t0 && t < c.t1); if (!c) return;
  const a = c.t0 === 0 ? 1 : Math.min(1, (t - c.t0) / .1) * Math.min(1, (c.t1 - t) / .1 + .001), lines = c.text.replace(/ /g, ' ').split('\n'), px = 40, ls = 50;
  const mw = Math.max(...lines.map(l => tw(l, f(600, px)))), ph = lines.length * ls + 28, pw = mw + 2 * 100, y1 = 1436, y0 = y1 - ph, x0 = 540 - pw / 2;
  g.globalAlpha = Math.max(0, a); rrFill(x0 + 3, y0 + 6, pw, ph, 28, 'rgba(0,0,0,.28)'); rrFill(x0, y0, pw, ph, 28, 'rgba(27,42,52,.94)');
  [[x0 + 50, C.red], [x0 + pw - 50, C.blue]].forEach(([bx, col]) => { const bw = 44, bh = 28; rrFill(bx - bw / 2, y0 + ph / 2 - bh / 2, bw, bh, 5, col); stud(bx - 10, y0 + ph / 2, 6.5, col); stud(bx + 10, y0 + ph / 2, 6.5, col); });
  g.globalAlpha = 1;
  lines.forEach((l, i) => txt(l, 540, y0 + 14 + ls / 2 + i * ls, f(600, px), '#ffffff', { a, screen: true, id: 'sub' + i, grp: 'sub', ctr: 540 }));
}


// ───────── vẽ khung hình ─────────
function sectionsPass(t, cam, z) {
  for (let s = 0; s < NS; s++) {
    const dx = s * SECW - cam; if (dx < -1250 || dx > 1250) continue;
    TX = { z, tx: 540 + (dx - 540) * z, ty: 960 - 960 * z }; g.setTransform(z, 0, 0, z, TX.tx, TX.ty);
    g.drawImage(BASE, 90 - 20, 150 - 20);
    TX.ty += DY[s] * z; g.setTransform(z, 0, 0, z, TX.tx, TX.ty);
    SEC[s]();
  }
}
export function renderFilm(gg, t, opt = {}) {
  g = gg; REC = []; RECON = true; T = t; BT = q12(t); if (!WOOD) { WOOD = buildWood(); PROPS = buildProps(); BASE = buildBase(); }
  const cam = camX(t), z = zoomAt(t), v = (camX(t) - camX(t - 1 / 24)) * 24;
  g.globalAlpha = 1; g.letterSpacing = '0px';
  if (Math.abs(v) > 900 && !opt.nosmear) {                    // trượt nhanh: dồn nhoè ngang (5 mẫu), chỉ mẫu cuối ghi chữ
    const N = 5, d = v / 24;
    for (let i = 0; i < N; i++) { RECON = i === N - 1; if (RECON) REC = []; const c2 = cam - d * (N - 1 - i) / (N - 1) * .8; CAM = c2; g.globalAlpha = i === 0 ? 1 : 1 / (i + 1); drawBg(); sectionsPass(t, c2, z); g.globalAlpha = 1; }
    RECON = true;
  } else { CAM = cam; drawBg(); sectionsPass(t, cam, z); }
  if (z === 1) badge(t);
  drawSubs(t, opt); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.letterSpacing = '0px';
}
export const subs = () => TL.cues.map(c => ({ t0: c.t0, t1: c.t1, text: c.text.replace(/ /g, ' ') }));
export function textsAt(gg, t) { renderFilm(gg, t, {}); return REC.map(r => ({ ...r })); }

// ───────── sự kiện âm thanh ─────────
export function buildEvents() {
  const ev = [], add = (t, type, o = {}) => ev.push({ t: +(+t).toFixed(3), type, ...o });
  for (let i = 1; i <= HOPN; i++) add(k('H' + i + '_0'), 'whoosh', { d: k('H' + i + '_1') - k('H' + i + '_0') });
  add(.05, 'click'); add(.2, 'click'); for (let i = 0; i < 18; i++) add(.3 + i * .22, 'hop');
  add(k('b2_dict'), 'click'); for (let i = 0; i < 30; i++) add(k('b2_moi') + i * (k('b2_xoa') + .4 - k('b2_moi')) / 30, 'hop'); add(k('b2_moi'), 'tick');
  add(k('beat3') + .1, 'click'); add(k('b3_thu'), 'slide', { d: .5 }); add(k('b3_obj'), 'click'); add(k('b3_dict'), 'tick'); add(k('b3_giu'), 'ding');
  add(k('b4_1a'), 'click'); add(k('b4_gc'), 'clack'); add(k('b4_1b'), 'click'); add(k('b4_2k'), 'click'); for (let i = 0; i < 6; i++) add(k('b4_1a') + i * .5, 'hop'); for (let i = 0; i < 6; i++) add(k('b4_2k') + i * .15, 'hop');
  add(k('b5_can'), 'click'); add(k('b5_ne'), 'clack'); add(k('b5_ne') + .35, 'click');
  add(k('b6_tm'), 'click'); add(k('b6_truoc'), 'click'); add(k('b6_sau'), 'click'); add(k('b6_cmp'), 'tick'); for (let j = 0; j < 12; j += 2) add(k('b6_dem') + j * .13, 'hop'); add(k('b6_dem') + 1.6, 'hop'); add(k('b6_dem') + 1.9, 'ding');
  add(k('beat7') + .05, 'click'); add(k('b7_max') - .2, 'tick'); for (let i = 0; i < 14; i++) add(k('b7_run') + i * .22, 'slide', { d: .15 }); add(k('b7_2k'), 'clack');
  add(k('b8_theo'), 'click'); add(k('b8_theo2'), 'slide', { d: .5 });
  add(k('b9_leak'), 'clack'); add(k('b9_nc'), 'click'); add(k('b9_nhung'), 'tick'); add(k('b9_van'), 'click'); add(k('b9_eq'), 'tick');
  add(k('trio0') + .3, 'click'); add(k('trio0') + .5, 'ding'); TL.outroWords.forEach(tt => add(tt, 'tick')); add(k('tts0'), 'click');
  add(k('dur'), 'end');
  return ev.sort((a, b) => a.t - b.t);
}
