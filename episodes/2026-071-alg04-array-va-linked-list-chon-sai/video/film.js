// film.js — ALG-04 "Array và Linked List: chọn sai sẽ thế nào?" · Lemo-Opuscar style `brick-toy` · 1080×1920 · 24 fps
// Bản 2D (canvas) nhìn từ trên xuống (plan view) của một bàn gỗ có tấm nền gạch; gạch bước 12 fps (chân hai), máy trượt dọc mặt bàn 24 fps.
// render(t) thuần theo t. Mọi mốc từ timeline.json (K), mọi chuỗi số/code từ onscreen.json (ON, do code tính + assert).
import { W, H, clamp, lerp, seg, eio, eo, mix, UI, MONO, P } from './engine.js';

let TL, K, ON, g, REC = [], RECON = true, TX = { z: 1, tx: 0, ty: 0 }, BT = 0, T = 0, CAM = 0;
const k = n => { const v = K[n]; if (v === undefined) throw new Error('thiếu mốc ' + n); return v; };
const SECW = 1200, NS = 11, DY = [0, 50, 0, 150, 110, 200, 130, 50, 120, 60, 0];   // dời dọc từng cảnh để cân giữa vùng an toàn
export const dur = () => TL.dur;
export function setData(tl, on) { TL = tl; K = tl.K; ON = on; }
const zx = x => x * TX.z + TX.tx, zy = y => y * TX.z + TX.ty;
const q12 = t => Math.floor(t * 12 + 1e-6) / 12;          // gạch bước trên hai khung (12 fps)

// ───────── máy: trượt dọc mặt bàn (hop), kéo ra ở cảnh cuối ─────────
const HOPN = 10;
const camX = t => { let s = 0; for (let i = 1; i <= HOPN; i++) s += SECW * eio(seg(t, k('H' + i + '_0'), k('H' + i + '_1'))); return s; };
const zoomAt = t => 1 - .28 * eio(seg(t, k('pull0'), k('pull1')));
export function moving(t) {
  for (let i = 1; i <= HOPN; i++) if (t > k('H' + i + '_0') - .001 && t < k('H' + i + '_1') + .001) return true;
  return Math.abs(zoomAt(t) - zoomAt(t + .05)) > 1e-5 || (t > k('pull0') && t < k('pull1'));
}

// ───────── bảng màu ─────────
const C = { red: '#c91a09', blue: '#0055bf', yellow: '#f2cd37', green: '#237841', white: '#f2f2ee', black: '#1b2a34', plate: '#aeb8be', tile: '#f2f2ee', ink: '#1b2a34', dark: '#22333f', link: '#46565f' };
const FUI = "'Fredoka','Inter','Noto Sans Math',sans-serif", FMONO = "'IBM Plex Mono','Noto Sans Math',monospace";
const f = (w, s, fam = FUI) => `${w} ${s}px ${fam}`;

// ───────── ghi nhận chữ & vẽ chữ ─────────
function rec(o) { if (RECON && o.x1 > 0 && o.x0 < 1080) REC.push(o); }
function txt(s, x, y, font, col, o = {}) {
  if (!s) return; const al = o.a === undefined ? 1 : o.a; if (al <= 0.001) return;
  const mono = font.includes('Mono');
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
const tw = (s, font) => { g.font = font; g.letterSpacing = font.includes('Mono') ? '0.05px' : '0px'; const w = g.measureText(s).width; g.letterSpacing = '0px'; return w; };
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
}
function roundBrick(cx, cy, rad, col, o = {}) {
  const lift = o.lift || 0, a = o.a === undefined ? 1 : o.a; if (a <= 0.001) return; g.globalAlpha = a;
  const so = 6 + lift * .9; g.fillStyle = `rgba(30,20,10,${(.36 - Math.min(.18, lift * .008)).toFixed(3)})`; g.beginPath(); g.arc(cx + so * .6, cy + so, rad, 0, 7); g.fill();
  const gr = g.createRadialGradient(cx - rad * .4, cy - rad * .4, rad * .1, cx, cy, rad * 1.1); gr.addColorStop(0, mix(col, '#ffffff', .35)); gr.addColorStop(.6, col); gr.addColorStop(1, mix(col, '#000000', .28));
  g.fillStyle = gr; g.beginPath(); g.arc(cx, cy, rad, 0, 7); g.fill(); g.lineWidth = 2; g.strokeStyle = mix(col, '#000000', .4); g.stroke();
  stud(cx, cy, rad * .52, col); g.globalAlpha = 1;
}
function arrowLink(x0, y0, x1, y1, col = C.link, w = 9, a = 1) {      // mũi tên nối nút (tấm nối + đầu mũi tên)
  if (a <= 0.001) return; g.globalAlpha = a; const ang = Math.atan2(y1 - y0, x1 - x0), hl = 15;
  g.strokeStyle = 'rgba(30,20,10,.3)'; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); g.moveTo(x0 + 2, y0 + 4); g.lineTo(x1 - Math.cos(ang) * hl * .6 + 2, y1 - Math.sin(ang) * hl * .6 + 4); g.stroke();
  g.strokeStyle = col; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1 - Math.cos(ang) * hl * .6, y1 - Math.sin(ang) * hl * .6); g.stroke();
  g.fillStyle = col; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x1 - Math.cos(ang - .45) * hl, y1 - Math.sin(ang - .45) * hl); g.lineTo(x1 - Math.cos(ang + .45) * hl, y1 - Math.sin(ang + .45) * hl); g.closePath(); g.fill(); g.globalAlpha = 1;
}
const parab = (u, h) => 4 * h * u * (1 - u);                        // vòng cung bay của gạch
const snapK = (t, t0) => (BT >= t0 && BT < t0 + .33) ? Math.max(0, 5 * (1 - (BT - t0) / .33)) * (Math.floor((BT - t0) * 12) % 2 ? -.6 : 1) : 0;

// ───────── hàng array / linked list (cùng tâm ô để so sánh) ─────────
const CX8 = i => 225 + 90 * i;                                       // 8 ô, bước 90, phủ x 180–900
function arrayRow(y, o = {}) {
  const a = o.a === undefined ? 1 : o.a; if (a <= 0.001) return;
  g.globalAlpha = a; rrFill(176, y - 52, 728, 104, 14, 'rgba(34,51,63,.35)'); g.globalAlpha = 1;       // ray đỡ: array liền khối
  for (let i = 0; i < 8; i++) {
    if (i === 6) { for (let d = -1; d <= 1; d++) { g.fillStyle = C.ink; g.globalAlpha = a; g.beginPath(); g.arc(CX8(6) + d * 22, y, 6, 0, 7); g.fill(); g.globalAlpha = 1; } continue; }
    brick(CX8(i), y, 88, 88, C.blue, { a, lift: o.lift && o.lift(i) || 0, ring: o.ring && o.ring(i) });
  }
  if (o.idx) { const lb = ['0', '1', '2', '3', '4', '5', '', 'i']; for (let i = 0; i < 8; i++) if (lb[i]) txt(lb[i], CX8(i), y + 74, f(600, 30), C.ink, { a, bg: true, id: (o.id || 'ar') + 'i' + i, grp: (o.id || 'ar') + 'ix' }); }
}
function llRow(y, o = {}) {
  const a = o.a === undefined ? 1 : o.a; if (a <= 0.001) return;
  for (let i = 0; i < 7; i++) { if (i === 5 || i === 6) continue; arrowLink(CX8(i) + 33, y, CX8(i + 1) - 33, y, C.link, 8, a); }
  for (let d = -1; d <= 1; d++) { g.fillStyle = C.ink; g.globalAlpha = a; g.beginPath(); g.arc(CX8(6) + d * 22, y, 6, 0, 7); g.fill(); g.globalAlpha = 1; }
  arrowLink(CX8(5) + 33, y, CX8(5) + 50, y, C.link, 8, a * .8); arrowLink(CX8(6) + 40, y, CX8(7) - 33, y, C.link, 8, a * .8);
  for (let i = 0; i < 8; i++) { if (i === 6) continue; brick(CX8(i), y, 62, 62, C.red, { a, lift: o.lift && o.lift(i) || 0, ring: o.ring && o.ring(i) }); }
}
// con trỏ (gạch tròn vàng) nhảy theo kế hoạch [{t, x}] (t = thời điểm đáp)
function hopper(plan, dy, o = {}) {
  let x = plan[0].x, lift = 0, hd = o.hd || .12;
  for (let i = 1; i < plan.length; i++) { const p = plan[i - 1], c = plan[i], t0 = c.t - hd; if (BT >= c.t) { x = c.x; } else if (BT >= t0) { const u = (BT - t0) / hd; x = lerp(p.x, c.x, u); lift = parab(u, o.arc || 26); break; } else break; }
  return { x, lift };
}
function marker(plan, y, o = {}) {
  const h = hopper(plan, 0, o); roundBrick(h.x, y - 52 - h.lift * .6, 20, C.yellow, { lift: h.lift + 10 });
  return h;
}

// ───────── khối code ─────────
const KW = /^(def|class|while|return)$/;
function codeBlock(lines, y0, id, o = {}) {
  const lh = 40, w = 590, x0 = 540 - w / 2, hh = lines.length * lh + 36, a = o.a === undefined ? 1 : o.a;
  plate(x0, y0, x0 + w, y0 + hh, C.dark, { a, r: 16, id: id + 'f' });
  g.font = f(500, 34, FMONO); g.letterSpacing = '0.05px'; const cw = g.measureText('0').width;
  lines.forEach((ln, i) => {
    const y = y0 + 18 + lh * i + lh / 2, hl = o.hl && o.hl(i);
    if (hl) { g.globalAlpha = a * hl; g.fillStyle = 'rgba(242,205,55,.30)'; rrPath(x0 + 10, y - 19, w - 20, 38, 8); g.fill(); g.fillStyle = C.yellow; g.fillRect(x0 + 10, y - 19, 5, 38); g.globalAlpha = 1; }
    let x = x0 + 30; g.textAlign = 'left'; g.textBaseline = 'middle'; g.font = f(500, 34, FMONO); g.letterSpacing = '0.05px';
    for (const m of ln.matchAll(/(#.*)|(\w+)|(\s+)|(.)/g)) {
      const s = m[0], col = m[1] ? '#8fa3ad' : (m[2] && KW.test(s)) ? C.yellow : (m[2] && /^\d+$/.test(s)) ? '#8ec9ff' : C.white;
      g.globalAlpha = a; g.fillStyle = col; g.fillText(s, x, y + 1); g.globalAlpha = 1; x += cw * s.length;
    }
    if (RECON) { const m = g.measureText(ln); rec({ id: id + 'l' + i, grp: 'code', text: ln, x0: zx(x0 + 30), x1: zx(x0 + 30 + m.width), y0: zy(y - 14), y1: zy(y + 14), a }); }
  });
  g.letterSpacing = '0px'; return y0 + hh;
}
// hộp chữ nhiều dòng giữa x=540 trong thẻ
function textTile(lines, y0, px, fill, ink, id, o = {}) {
  const ls = o.ls || Math.round(px * 1.26), hh = lines.length * ls + (o.pad === undefined ? 36 : o.pad), a = o.a === undefined ? 1 : o.a, x0 = o.x0 || 180, x1 = o.x1 || 900;
  plate(x0, y0, x1, y0 + hh, fill, { a, lift: o.lift || 0, id: id + 'f', r: o.r });
  lines.forEach((ln, i) => txt(ln, 540, y0 + hh / 2 + (i - (lines.length - 1) / 2) * ls, f(o.w || 700, px), ink, { a, id: id + i, grp: id, ctr: 540 }));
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

// ───────── nội dung chữ (nhãn của storyboard; số lấy từ ON) ─────────
const L = {
  title: ['Array và Linked List:', 'chọn sai sẽ thế nào?'], sub1: 'số bước do code đếm, không phải giây', llTag: 'linked list đơn, chỉ giữ đầu',
  def: ['1 bước = đọc / dịch /', 'nhảy qua 1 phần tử,', 'hoặc 1 phép gán con trỏ'], def2: 'số thao tác do code đếm, không phải giây',
  ops: ['đọc', 'dịch', 'nhảy', 'gán'],
  getHead: 'lấy phần tử thứ i', getNote: ['code này đi từ đầu (Java LinkedList', 'đi từ đầu hoặc cuối, bên gần hơn)'],
  insSrc: 'Python docs: l.insert(k, x) là O(n - k)',
  o1: 'O(1) khi đã có nút', delHead: 'xoá ở đầu: 1 bước', jdk: ['OpenJDK LinkedList là danh sách hai chiều;', 'video dựng danh sách đơn'],
  cheap: ['Rẻ ở chỗ nối,', 'đắt ở chỗ tìm'], midHdr: '(array dịch · linked list tìm + nối)',
  neq: '≠ giây', neq2: ['1 bước dịch ≠ 1 bước nhảy', 'con trỏ về giá thật'], stepsBig: ['500.000 và 499.999', 'là số bước,', 'không phải giây'],
  delTitle: 'Xoá phần tử đầu', amort: ['thêm vào cuối array:', 'O(1) trung bình (amortized)'],
  c1: 'Python list = array (mảng con trỏ), không phải linked list', c2: 'thêm/bớt ở 2 đầu: collections.deque (O(1) hai đầu, chậm dần ở giữa)', c3: 'binary search cần lấy phần tử thứ i nhanh; trên linked list mỗi lần tới phần tử giữa là O(n)',
  src9: 'suy luận từ MIT 6.006 (S1)', illus: 'hình minh hoạ, không đúng tỉ lệ',
  ch0: 'Chọn theo thao tác chính:', ch: ['lấy theo chỉ số', 'xoá ở đầu', 'đã có nút'], chSub: 'lấy theo chỉ số: hợp array · xoá ở đầu hoặc khi đã có nút: hợp linked list',
  tts: 'Giọng đọc tạo bằng TTS (AI)',
};

// ───────── các cảnh (mỗi nhịp một cảnh; khung 1080×1920; x=540 là tâm) ─────────
const SEC = [];
// 1) hook: đủ thông tin từ khung đầu
SEC[0] = () => {
  textTile(L.title, 262, 52, C.tile, C.ink, 'ttl');
  txt(`${ON.label_n}`, 540, 434, f(600, 30), C.ink, { bg: true, id: 'lbl1', grp: 'lbl1', ctr: 540 });
  txt(L.sub1, 540, 478, f(600, 30), C.ink, { bg: true, id: 'lbl2', grp: 'lbl2', ctr: 540 });
  const card = (y0, tag, val, col, id) => { plate(180, y0, 900, y0 + 150, col, { id: id + 'f' }); txt(tag, 540, y0 + 32, f(600, 36), '#ffffff', { id: id + 't', grp: id + 't', ctr: 540 }); txt(val, 540, y0 + 102, f(700, 80), '#ffffff', { id: id + 'v', grp: id + 'v', ctr: 540 }); };
  card(520, 'Array:', ON.hook_array, C.blue, 'ca'); card(850, 'Linked list:', ON.hook_ll, C.red, 'cl');
  const bump = i => -snapK(0, 0);   // lúc mở: gạch vừa đặt xuống (nảy nhẹ 0–0,33 s)
  const sk = BT < .34 ? (Math.floor(BT * 12) % 2 ? 7 : 2) : 0;
  const ra = (BT >= k('b1_one') - .04 && BT < k('b1_one') + .6);
  arrayRow(735, { idx: true, id: 'a1', lift: i => sk, ring: i => (i === 7 && BT >= k('b1_one')) ? C.yellow : null });
  llRow(1065, { lift: i => sk, ring: i => (i === 7 && BT >= k('b1_end')) ? C.yellow : null });
  txt(L.llTag, 540, 1146, f(600, 30), C.ink, { bg: true, id: 'tag', grp: 'tag', ctr: 540 });
  marker([{ t: 0, x: CX8(0) }, { t: k('b1_one'), x: CX8(7) }], 735, { hd: .28, arc: 60 });
  const pl = [{ t: 0, x: CX8(0) }]; for (let j = 1; j <= 7; j++) pl.push({ t: k('b1_ll0') + .1 + (k('b1_end') - k('b1_ll0') - .1) * j / 7, x: CX8(j) });
  marker(pl, 1065, { hd: .12, arc: 22 });
};
// 2) định nghĩa "bước"
SEC[1] = () => {
  textTile(L.def, 262, 44, C.tile, C.ink, 'def', { a: 1 });
  const rows = [640, 760, 880, 980];
  const t0 = [k('b2_doc'), k('b2_dich'), k('b2_nhay'), k('b2_gan')];
  L.ops.forEach((s, r) => { const a = appear(k('b2_lbl') + r * .22); txt(s, 210, rows[r], f(700, 44), C.ink, { a, align: 'left', id: 'op' + r, grp: 'op' + r }); });
  // đọc: sáng một ô
  for (let i = 0; i < 4; i++) { const x = 470 + i * 100; const on = BT >= t0[0] && BT < t0[0] + .6 && i === 2; brick(x, rows[0], 88, 88, on ? C.yellow : C.blue, { a: appear(k('b2_lbl') + .1), lift: on ? 10 : 0 }); }
  // dịch: một ô trượt sang phải một ô
  for (let i = 0; i < 4; i++) { const x0 = 470 + i * 100; let x = x0; if (i === 3) x = x0 + 100 * eio(seg(BT, t0[1], t0[1] + .3)); brick(x, rows[1], 88, 88, C.blue, { a: appear(k('b2_lbl') + .32), lift: i === 3 && BT > t0[1] && BT < t0[1] + .3 ? 8 : 0 }); }
  // nhảy: con trỏ nhảy qua một nút
  { const a = appear(k('b2_lbl') + .54); for (let i = 0; i < 3; i++) arrowLink(470 + i * 100 + 33, rows[2], 470 + (i + 1) * 100 - 33, rows[2], C.link, 8, a); for (let i = 0; i < 4; i++) brick(470 + i * 100, rows[2], 62, 62, C.red, { a });
    marker([{ t: 0, x: 470 + 100 }, { t: t0[2] + .1, x: 470 + 200 }], rows[2], { hd: .14, arc: 24 }); }
  // gán: mũi tên đổi hướng sang nút mới
  { const a = appear(k('b2_lbl') + .76), A = 480, B2 = 470 + 200, N = 470 + 100, sw = BT >= t0[3];
    brick(A, rows[3], 62, 62, C.red, { a }); brick(B2, rows[3], 62, 62, C.red, { a }); brick(N, rows[3] + 74, 62, 62, C.yellow, { a: a * (sw ? 1 : .55) });
    arrowLink(A + 33, rows[3], B2 - 33, rows[3], C.link, 8, a * (sw ? 0 : 1));
    arrowLink(A + 28, rows[3] + 14, N - 20, rows[3] + 58, C.link, 8, a * (sw ? 1 : 0)); arrowLink(N + 24, rows[3] + 52, B2 - 24, rows[3] + 14, C.link, 8, a * (sw ? 1 : 0)); }
  txt(L.def2, 540, 1208, f(600, 32), C.ink, { bg: true, id: 'def2', grp: 'def2', ctr: 540 });
};
// 3) code lấy phần tử thứ i + bảng
SEC[2] = () => {
  const hopLine = i => i === 8 ? (BT >= k('b3_tung') ? .9 + .1 * Math.sin(BT * 40) : 0) : 0;
  codeBlock(ON.get_code, 262, 'cg', { hl: hopLine });
  // dải mini: array đi thẳng, linked list đi từng nút
  const cx = i => 270 + i * 60;
  const ya = 800, yl = 868;
  rrFill(236, ya - 30, 568, 60, 10, 'rgba(34,51,63,.35)'); for (let i = 0; i < 8; i++) brick(cx(i) + 0, ya, 54, 54, C.blue, { nx: 1, ny: 1 });
  for (let i = 0; i < 7; i++) arrowLink(cx(i) + 20, yl, cx(i + 1) - 20, yl, C.link, 5);
  for (let i = 0; i < 8; i++) brick(cx(i), yl, 40, 40, C.red, { nx: 1, ny: 1 });
  const m0 = k('b3_array') + .5; const ma = hopper([{ t: 0, x: cx(0) }, { t: k('b3_thang'), x: cx(7) }], 0, { hd: .25, arc: 30 }); roundBrick(ma.x, ya - 30 - ma.lift * .5, 12, C.yellow, { lift: ma.lift + 6 });
  const pl = [{ t: 0, x: cx(0) }]; for (let j = 1; j <= 7; j++) pl.push({ t: k('b3_ll') + .1 + (k('b3_tung2') - k('b3_ll') - .1) * j / 7, x: cx(j) }); const mh = hopper(pl, 0, { hd: .12, arc: 14 }); roundBrick(mh.x, yl - 26 - mh.lift * .5, 11, C.yellow, { lift: mh.lift + 6 });
  // bảng
  plate(180, 930, 900, 1170, C.tile, { id: 'tbf' });
  const hy = 960; txt(L.getHead, 205, hy, f(600, 30), C.ink, { align: 'left', id: 'th0', grp: 'th' }); txt('array', 650, hy, f(700, 30), C.blue, { id: 'th1', grp: 'th' }); txt('linked list', 790, hy, f(700, 30), C.red, { id: 'th2', grp: 'th' });
  ON.get_rows.forEach((r, i) => { const y = 1015 + i * 50; txt(r[0], 205, y, f(600, 30), C.ink, { align: 'left', id: 'tr' + i + 'a', grp: 'tr' + i }); txt(r[1], 650, y, f(700, 30), C.blue, { id: 'tr' + i + 'b', grp: 'tr' + i }); txt(r[2], 790, y, f(700, 30), C.red, { id: 'tr' + i + 'c', grp: 'tr' + i }); });
  L.getNote.forEach((s, i) => txt(s, 540, 1212 + i * 42, f(600, 30), C.ink, { bg: true, id: 'gn' + i, grp: 'gn' + i, ctr: 540 }));
};
// 4) chèn vào giữa array
SEC[3] = () => {
  codeBlock(ON.ins_code.slice(0, 4), 290, 'ci', { hl: i => i === 1 ? (BT >= k('b4_dich') ? 1 : 0) : 0 });
  textTile([`n = ${ON.N}, k = ${ON.K} →`, `dịch ${ON.K} phần tử`], 520, 44, C.tile, C.ink, 'ib', { a: appear(k('b4_dich') - .1) });
  const y = 760, cx = i => 220 + 80 * i;   // 9 ô, bước 80
  rrFill(176, y - 50, 728, 100, 14, 'rgba(34,51,63,.35)');
  const sh = j => seg(BT, k('b4_sh0') + (3 - j) * .2, k('b4_sh0') + (3 - j) * .2 + .12);   // j = 0..3: ô 7,6,5,4 → dịch lần lượt từ phải
  for (let i = 0; i < 8; i++) { let x = cx(i); if (i >= 4) x = cx(i) + 80 * sh(7 - i); brick(x, y, 76, 76, C.blue, { lift: i >= 4 && sh(7 - i) > 0 && sh(7 - i) < 1 ? 6 : 0 }); }
  const u = seg(BT, k('b4_new'), k('b4_new') + .4);
  if (u > 0) brick(cx(4), y - parab(u, 120) * 0 - (1 - u) * 190 * 0 + 0 - (u < 1 ? 60 * (1 - u) * (1 - u) : 0) , 76, 76, C.yellow, { lift: u < 1 ? 20 * (1 - u) : 0 });
  txt('k', cx(4), y + 72, f(700, 34), C.red, { a: appear(k('b4_new') - .2), bg: true, id: 'kk', grp: 'kk' });
  plate(180, 900, 900, 980, C.tile, { id: 'isf', a: appear(k('b4_src')) }); txt(L.insSrc, 540, 940, f(600, 32), C.ink, { a: appear(k('b4_src')), id: 'ins', grp: 'ins', ctr: 540 });
};
// 5) chèn sau nút đã có (linked list)
SEC[4] = () => {
  const lines = ON.ins_code.slice(5);
  codeBlock(lines, 262, 'cj', { hl: i => (i === 1 && BT >= k('b5_hai')) ? 1 : (i === 2 && BT >= k('b5_gan')) ? 1 : 0 });
  const o = fit(L.o1, 72, 660, 700);
  plate(180, 490, 900, 620, C.yellow, { id: 'o1f', a: appear(k('b5_o1')) }); txt(L.o1, 540, 556, f(700, o), C.ink, { a: appear(k('b5_o1')), id: 'o1', grp: 'o1', ctr: 540 });
  const p2 = fit(ON.assign_line, 34, 700, 600); txt(ON.assign_line, 540, 668, f(600, p2), C.ink, { a: appear(k('b5_o1') + .15), bg: true, id: 'as', grp: 'as', ctr: 540 });
  const y = 790, cx = i => 240 + 120 * i, nodeI = 2;      // 6 nút
  const lk = k('b5_hai'), l2 = k('b5_gan');
  for (let i = 0; i < 5; i++) { if (i === nodeI) { arrowLink(cx(i) + 33, y, cx(i + 1) - 33, y, C.link, 8, BT >= l2 ? 0 : 1); continue; } arrowLink(cx(i) + 33, y, cx(i + 1) - 33, y, C.link, 8); }
  for (let i = 0; i < 6; i++) brick(cx(i), y, 66, 66, C.red, { ring: i === nodeI && BT >= k('b5_neu') ? C.yellow : null });
  const nx = (cx(2) + cx(3)) / 2, ny = y + 100, u = seg(BT, lk - .5, lk - .1);
  if (BT >= lk - .5) brick(nx, ny - (1 - u) * 150 * 0 - (u < 1 ? parab(u, 60) - (1 - u) * 0 : 0) - (1 - u) * 120, 66, 66, C.yellow, { lift: u < 1 ? 24 * (1 - u) : 0 });
  arrowLink(nx + 25, ny - 20, cx(3) - 20, y + 30, C.link, 8, BT >= lk ? 1 : 0);
  arrowLink(cx(2) + 28, y + 24, nx - 22, ny - 28, C.link, 8, BT >= l2 ? 1 : 0);
  txt(L.delHead, 540, 960, f(600, 34), C.ink, { a: appear(k('b5_khong')), bg: true, id: 'dh', grp: 'dh', ctr: 540 });
  plate(180, 1010, 900, 1130, C.tile, { id: 'jdf', a: appear(k('b5_khong') + .3) }); L.jdk.forEach((s, i) => txt(s, 540, 1048 + i * 42, f(600, 30), C.ink, { a: appear(k('b5_khong') + .3), id: 'jd' + i, grp: 'jd' + i, ctr: 540 }));
};
// 6) chưa có nút: tìm + nối
SEC[5] = () => {
  txt(ON.mid_head, 540, 300, f(700, 38), C.ink, { bg: true, id: 'mh', grp: 'mh', ctr: 540 });
  const bar = (y, n, col, t0, t1, hold) => { for (let i = 0; i < n; i++) { const a = appear(t0 + (t1 - t0) * i / n, .1); if (a > 0) brick(195 + 30 * i, y, 28, 40, col, { nx: 1, ny: 1, a }); } };
  txt(ON.mid_arr, 540, 380, f(700, fit(ON.mid_arr, 40, 700)), C.blue, { bg: true, id: 'ma', grp: 'ma', ctr: 540, a: 1 });
  bar(440, 24, C.blue, k('b6_a0'), k('b6_a1'));
  txt(ON.mid_ll, 540, 530, f(700, fit(ON.mid_ll, 38, 700)), C.red, { bg: true, id: 'ml', grp: 'ml', ctr: 540, a: appear(k('b6_tim') - .1) });
  bar(590, 23, C.red, k('b6_tim'), k('b6_buoc'));
  if (BT >= k('b6_noi')) brick(195 + 30 * 23, 590, 28, 40, C.yellow, { nx: 1, ny: 1, lift: BT < k('b6_noi') + .3 ? 8 : 0 });
  txt(L.illus, 540, 650, f(600, 30), C.ink, { bg: true, id: 'il6', grp: 'il6', ctr: 540, a: appear(k('b6_buoc')) });
  textTile(L.cheap, 700, 54, C.yellow, C.ink, 'ch', { a: appear(k('b6_re')) });
  const a = appear(k('b6_re') + .4);
  txt(L.midHdr, 540, 990, f(600, 30), C.ink, { a, bg: true, id: 'mhd', grp: 'mhd', ctr: 540 }); txt(ON.mid_small, 540, 1034, f(700, 32), C.ink, { a, bg: true, id: 'ms', grp: 'ms', ctr: 540 });
};
// 7) số bước, không phải giây
SEC[6] = () => {
  textTile(L.stepsBig, 270, 52, C.tile, C.ink, 'sb');
  const a = appear(k('b7_hai'));
  txt('500.000', 540, 560, f(700, 34), C.blue, { bg: true, id: 'tg1', grp: 'tg1', ctr: 540 });
  for (let i = 0; i < 24; i++) brick(195 + 30 * i, 610, 28, 40, C.blue, { nx: 1, ny: 1 });
  for (let i = 0; i < 24; i++) brick(195 + 30 * i, 790, 28, 40, C.red, { nx: 1, ny: 1 });
  txt('499.999', 540, 850, f(700, 34), C.red, { bg: true, id: 'tg2', grp: 'tg2', ctr: 540 });
  const nq = appear(k('b7_giay'), .17);
  plate(420, 668, 660, 732, C.yellow, { a: nq, lift: nq > 0 && nq < 1 ? 14 : 0, id: 'nqf' }); txt(L.neq, 540, 700, f(700, 40), C.ink, { a: nq, id: 'nq', grp: 'nq', ctr: 540 });
  txt(L.illus, 540, 905, f(600, 30), C.ink, { bg: true, id: 'il7', grp: 'il7', ctr: 540 });
  textTile(L.neq2, 985, 36, C.tile, C.ink, 'n2', { a: appear(k('b7_mot')) });
};
// 8) xoá phần tử đầu, append
SEC[7] = () => {
  txt(`${L.delTitle} (${ON.del_head})`, 540, 296, f(700, 36), C.ink, { bg: true, id: 'dt', grp: 'dt', ctr: 540 });
  txt(ON.del_arr, 540, 360, f(700, 40), C.blue, { a: appear(k('b8_array')), bg: true, id: 'da', grp: 'da', ctr: 540 });
  // array: ô đầu bay đi, các ô còn lại dịch sang trái
  const y1 = 436, u0 = seg(BT, k('b8_999') - .4, k('b8_999') + .4);
  for (let i = 0; i < 8; i++) { if (i === 6) continue; if (i === 0) { const u = seg(BT, k('b8_array') + .2, k('b8_array') + .6); brick(CX8(0) - 70 * u, y1 - 70 * u * 1.4 + 0, 88, 88, C.blue, { a: 1 - u, lift: 20 * u }); continue; }
    brick(CX8(i) - 90 * eio(u0), y1, 88, 88, C.blue, { lift: u0 > 0 && u0 < 1 ? 6 : 0 }); }
  txt(ON.del_ll, 540, 530, f(700, 40), C.red, { a: appear(k('b8_ll')), bg: true, id: 'dl', grp: 'dl', ctr: 540 });
  const y2 = 600, v = seg(BT, k('b8_bu') - .3, k('b8_bu') + .1);
  for (let i = 0; i < 7; i++) { if (i === 6) continue; if (i < 5) arrowLink(CX8(i) + 33, y2, CX8(i + 1) - 33, y2, C.link, 8, i === 0 ? 1 - v : 1); }
  for (let i = 0; i < 8; i++) { if (i === 6) continue; if (i === 0) { brick(CX8(0) - 70 * v, y2 - 60 * v, 62, 62, C.red, { a: 1 - v, lift: 18 * v }); continue; } brick(CX8(i), y2, 62, 62, C.red, { ring: i === 1 && v >= 1 ? C.yellow : null }); }
  plate(180, 690, 900, 830, C.green, { a: appear(k('b8_con')), id: 'amf' }); L.amort.forEach((s, i) => txt(s, 540, 727 + i * 52, f(700, 40), '#ffffff', { a: appear(k('b8_con')), id: 'am' + i, grp: 'am', ctr: 540 }));
  const arr = ON.alloc_list; const nn = arr.length + 1;
  for (let i = 0; i < nn; i++) { const a = appear(k('b8_O') + i * .12, .12), x = 225 + 90 * i; if (i < arr.length) { plate(x - 40, 880, x + 40, 950, C.tile, { a, r: 12, id: 'alf' + i }); txt(arr[i], x, 915, f(700, 30), C.ink, { a, id: 'al' + i, grp: 'al' + i }); } else txt('...', x, 915, f(700, 36), C.ink, { a, id: 'alx', grp: 'alx' }); }
  const na = appear(k('b8_tb'));
  [ON.alloc_note.split(' (')[0], '(' + ON.alloc_note.split(' (')[1]].forEach((l, i) => txt(l, 540, 1010 + i * 42, f(600, 30), C.ink, { a: na, bg: true, id: 'an' + i, grp: 'an' + i, ctr: 540 }));
};
// 9) Python list, deque, binary search
SEC[8] = () => {
  const cards = [{ s: L.c1, col: C.blue, t: k('b9_py') }, { s: L.c2, col: C.yellow, t: k('b9_can') }, { s: L.c3, col: C.red, t: k('b9_bin') }];
  let y = 262;
  cards.forEach((c, i) => {
    const font = f(600, 34), ls = wrap(c.s, font, 540), hh = ls.length * 44 + 36, a = appear(c.t);
    plate(180, y, 900, y + hh, C.tile, { a, lift: a > 0 && a < 1 ? 12 : 0, id: 'cd' + i + 'f' }); brick(240, y + hh / 2, 72, 72, c.col, { a });
    ls.forEach((l, j) => txt(l, 300, y + 18 + 22 + j * 44, font, C.ink, { a, align: 'left', id: 'cd' + i + 'l' + j, grp: 'cd' + i })); y += hh + 26;
  });
  const a = appear(k('b9_bin') + .4); plate(180, y + 10, 900, y + 90, C.tile, { a, id: 's9f' }); txt(L.src9, 540, y + 50, f(600, 32), C.ink, { a, id: 's9', grp: 's9', ctr: 540 });
};
// 10) chọn theo thao tác chính
SEC[9] = () => {
  textTile([L.ch0], 262, 48, C.tile, C.ink, 'c0', { pad: 36 });
  const cols = [C.blue, C.red, C.red], tms = [k('b10_lay'), k('b10_xoa'), k('b10_da')];
  L.ch.forEach((s, i) => { const y = 380 + i * 116, a = appear(tms[i]); plate(180, y, 900, y + 96, C.tile, { a, id: 'it' + i + 'f' }); brick(250, y + 48, 64, 64, cols[i], { a }); txt(s, 600, y + 49, f(700, 42), C.ink, { a, id: 'it' + i, grp: 'it' + i, ctr: undefined, align: 'center' }); });
  const sa = appear(k('b10_moi') - .2), sl = wrap(L.chSub, f(600, 32), 688);
  sl.forEach((s, i) => txt(s, 540, 780 + i * 44, f(600, 32), C.ink, { a: sa, bg: true, id: 'cs' + i, grp: 'cs' + i, ctr: 540 }));
  const ya = 980, yl = 1100, a = appear(k('b10_moi'));
  arrayRow(ya, { a }); llRow(yl, { a });
  txt(ON.take_small, 540, 1190, f(600, 30), C.ink, { a, bg: true, id: 'tk', grp: 'tk', ctr: 540 });
};
// 11) outro + kéo máy ra: cả cảnh là đồ chơi trên bàn
SEC[10] = () => {
  pencil();
  const ws = ON.outro_words, ts = TL.outroWords, split = [5, 9, 11];   // dòng 1: 5 từ, dòng 2: 4 từ, dòng 3: 2 từ
  const lines = [ws.slice(0, 5), ws.slice(5, 9), ws.slice(9)];
  plate(180, 480, 900, 730, C.tile, { id: 'otf' });
  let wi = 0;
  lines.forEach((l, i) => { const full = l.join(' '); let s = ''; l.forEach((w, j) => { if (BT >= ts[wi + j]) s += (s ? ' ' : '') + w; }); wi += l.length; txt(s, 540, 535 + i * 74 + 14, f(700, 52), C.ink, { id: 'ou' + i, grp: 'ou' + i, ctr: 540 }); });
  // ba viên gạch ghép lại thành "logo" trên đỉnh
  const u = seg(BT, k('trio0'), k('trio0') + .5), cs = [C.blue, C.red, C.yellow];
  cs.forEach((c, i) => { const x = 540 + (i - 1) * 100, d = (1 - eio(u)); brick(x + (i - 1) * 260 * d, 360 - 60 * d * (i === 1 ? 1 : 0), 92, 92, c, { lift: 22 * d }); });
  const ta = appear(k('tts0'));
  plate(180, 790, 900, 880, C.tile, { a: ta, id: 'ttsf' }); txt(L.tts, 540, 836, f(600, 44), C.ink, { a: ta, id: 'tts', grp: 'tts', ctr: 540 });
};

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
  drawSubs(t, opt); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.letterSpacing = '0px';
}
export const subs = () => TL.cues.map(c => ({ t0: c.t0, t1: c.t1, text: c.text.replace(/ /g, ' ') }));
export function textsAt(gg, t) { renderFilm(gg, t, {}); return REC.map(r => ({ ...r })); }

// ───────── sự kiện âm thanh ─────────
export function buildEvents() {
  const ev = [], add = (t, type, o = {}) => ev.push({ t: +(+t).toFixed(3), type, ...o });
  for (let i = 1; i <= HOPN; i++) add(k('H' + i + '_0'), 'whoosh', { d: k('H' + i + '_1') - k('H' + i + '_0') });
  // B1
  add(.05, 'click'); add(.17, 'click'); add(k('b1_one'), 'hop'); for (let j = 1; j <= 7; j++) add(k('b1_ll0') + .1 + (k('b1_end') - k('b1_ll0') - .1) * j / 7, 'hop'); add(k('b1_end') + .02, 'ding');
  // B2
  for (let r = 0; r < 4; r++) add(k('b2_lbl') + r * .22, 'click'); add(k('b2_doc'), 'tick'); add(k('b2_dich'), 'slide', { d: .3 }); add(k('b2_nhay') + .1, 'hop'); add(k('b2_gan'), 'click'); add(k('b2_do'), 'click');
  // B3
  add(k('b3_thang'), 'hop'); for (let j = 1; j <= 7; j++) add(k('b3_ll') + .1 + (k('b3_tung2') - k('b3_ll') - .1) * j / 7, 'hop'); add(k('b3_tung'), 'tick'); add(k('b3_array'), 'click');
  // B4
  add(k('b4_dich') - .1, 'click'); for (let j = 0; j < 4; j++) add(k('b4_sh0') + j * .2, 'slide', { d: .12 }); add(k('b4_new') + .4, 'click'); add(k('b4_src'), 'click');
  // B5
  add(k('b5_hai'), 'tick'); add(k('b5_gan'), 'tick'); add(k('b5_o1'), 'ding'); add(k('b5_hai') - .1, 'click'); add(k('b5_khong'), 'click'); add(k('b5_khong') + .3, 'click');
  // B6
  add(k('b6_a0'), 'click'); add(k('b6_tim') - .1, 'click'); for (let i = 0; i < 23; i += 2) add(k('b6_tim') + (k('b6_buoc') - k('b6_tim')) * i / 23, 'hop'); add(k('b6_noi'), 'click'); add(k('b6_re'), 'ding'); add(k('b6_re') + .4, 'click');
  // B7
  add(k('b7_hai'), 'click'); add(k('b7_giay'), 'clack'); add(k('b7_mot'), 'click');
  // B8
  add(k('b8_array') + .3, 'slide', { d: .3 }); add(k('b8_999') - .1, 'slide', { d: .5 }); add(k('b8_bu') - .2, 'click'); add(k('b8_con'), 'click'); for (let i = 0; i < 8; i++) add(k('b8_O') + i * .12, 'tick'); add(k('b8_tb'), 'click');
  // B9
  [k('b9_py'), k('b9_can'), k('b9_bin'), k('b9_deque') + .3].forEach(tt => add(tt, 'click'));
  // B10
  add(k('b10_lay'), 'click'); add(k('b10_xoa'), 'click'); add(k('b10_da'), 'click'); add(k('b10_moi'), 'click');
  // B11
  add(k('trio0') + .3, 'click'); add(k('trio0') + .5, 'ding'); TL.outroWords.forEach(tt => add(tt, 'tick')); add(k('tts0'), 'click');
  add(k('dur'), 'end');
  return ev.sort((a, b) => a.t - b.t);
}
