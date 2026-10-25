// Style demo — "Tranh Đông Hồ". A 21 s film: the sheet is printed block by block, a plaque and a caption arrive, the camera pushes in slowly,
// crash-zooms into the paper and the blocks, pulls back, and the print lifts off the sheet until only the stamp remains.
import { clamp, lerp, hash, ss, eio, eo, ei } from '/core/lib.js';
import { W, H, FR, PAL, DH, TX, mk, buildTextures, inkify, stampLayer, stampFn, drawStamp, plaque, subSlip } from './print.js';
import { drawLayers } from './scene.js';
import { PAGES } from './pages.js';
import { DUR, T, SUB, q8, events } from './story.js';

const cv = document.getElementById('c'), ctx = cv.getContext('2d');
const PAGE = new URLSearchParams(location.search).get('page') || 'film';   // 'film' (default) | 'cast1' | 'cast2' | 'engineering' (still pages)
await document.fonts.load('400 40px Alfa', 'LÀNG ĐÌNH SINH ẤẰỜ');
await document.fonts.load('700 40px NotoSerif', 'Năm ấy có năm mươi người, muốn nhắn câu gì phải nhờ cụ Bá chuyển giúp ặ ữ ỗ ợ ỷ ẫ');
await document.fonts.load('600 40px NotoSerif', 'Muốn nhắn ai câu gì, phải nhờ cụ Bá chuyển giúp.');
buildTextures();

const REG = { K: [0, 0], Y: [2.4, -1.6], R: [-2, 2.2], G: [1.6, 2.4], B: [-1.4, 1.8] };
const inkParams = (n, i) => ({ speck: n === 'K' ? .22 : DH ? .42 : .3, grain: n === 'K' ? .14 : DH ? .32 : .26, gx: hash(i + 1) * 300 - 150, gy: hash(i + 7) * 400 - 200, baren: n === 'K' ? .12 : DH ? .36 : .30, bx: (hash(i + 3) - .5) * 300, by: (hash(i + 5) - .5) * 300 });
function buildSet(drawFn, pose, names) {
  const cvs = {}, ctxs = {};
  for (const n of names) { cvs[n] = mk(); ctxs[n] = cvs[n].getContext('2d'); }
  drawFn(ctxs, pose);
  names.forEach((n, i) => inkify(cvs[n], inkParams(n, i)));
  return cvs;
}
function compose(c, cvs) {   // colour blocks multiply onto what is there, then the key block
  c.save(); c.beginPath(); c.rect(FR.x0, FR.y0, FR.x1 - FR.x0, FR.y1 - FR.y0); c.clip();
  for (const n of ['Y', 'B', 'G', 'R']) if (cvs[n]) { c.save(); c.globalCompositeOperation = 'multiply'; c.globalAlpha = .96; c.drawImage(cvs[n], REG[n][0], REG[n][1]); c.restore(); }
  c.drawImage(cvs.K, 0, 0); c.restore();
}

// ───────── still pages (model sheets, Engineering) ─────────
function setupPage() {
  const pg = PAGES[PAGE], names = DH ? ['K', 'R', 'Y', 'G'] : ['K', 'R', 'Y', 'G', 'B'];
  const cvs = buildSet(pg.layers, 0, names);
  let ghost = null;
  if (pg.ghost) {   // the front print showing through the back of the sheet (mirrored, faint)
    const front = buildSet(drawLayers, 0, names), g = mk(), gc = g.getContext('2d');
    gc.fillStyle = '#fff'; gc.fillRect(0, 0, W, H); compose(gc, front); ghost = g;
  }
  window.DUR = 1;
  window.render = t => {
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
    ctx.drawImage(pg.paper === 'back' ? TX.paperBack : TX.paper, 0, 0);
    if (ghost) { ctx.save(); ctx.translate(W, 0); ctx.scale(-1, 1); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = .08; ctx.drawImage(ghost, 0, 0); ctx.restore(); }
    compose(ctx, cvs);
    ctx.save(); ctx.globalAlpha = .9; ctx.drawImage(TX.fiber, 0, 0); ctx.restore();
    ctx.strokeStyle = PAL.K; ctx.lineWidth = DH ? 8 : 3.4; ctx.strokeRect(FR.x0, FR.y0, FR.x1 - FR.x0, FR.y1 - FR.y0);
    ctx.lineWidth = DH ? 2.6 : 1.3; ctx.strokeRect(FR.x0 - 12, FR.y0 - 12, FR.x1 - FR.x0 + 24, FR.y1 - FR.y0 + 24);
    pg.overlay(ctx);
  };
  window.READY = true;
}
if (PAGE === 'film') {
// Colour blocks, three poses (the small 8 fps motions are baked into the blocks, so carving stays correct)
const names = DH ? ['K', 'R', 'Y', 'G'] : ['K', 'R', 'Y', 'G', 'B'];
const POSES = 3, sets = [];
for (let p = 0; p < POSES; p++) sets.push(buildSet(drawLayers, p, names));
const SHIFT = { K: [5, -4], Y: [-6, 4], R: [5, 5], G: [-5, -4], B: [4, 5] };
const PRINT = Object.fromEntries(names.map(n => [n, T.print[n] || T.print.G]));
const rev = (t, [a, b]) => clamp((t - a) / (b - a));

const SHEET = mk(), sc = SHEET.getContext('2d');
function drawSheet(t) {
  const c = sc; c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; c.clearRect(0, 0, W, H);
  c.drawImage(TX.paper, 0, 0);
  const pose = Math.floor(t * 8) % POSES, w = rev(t, T.wash);
  // the reveal masks only change between ~0.15 and ~0.8; spread the lift over that range so it peels away evenly instead of in one jump
  const lift = w <= 0 ? 1 : w >= 1 ? 0 : lerp(.8, .12, w);
  const R = n => Math.min(rev(t, PRINT[n]), lift);
  c.save(); c.beginPath(); c.rect(FR.x0, FR.y0, FR.x1 - FR.x0, FR.y1 - FR.y0); c.clip();
  for (const n of ['Y', 'B', 'G', 'R']) if (sets[pose][n]) { c.globalAlpha = .96; stampLayer(c, sets[pose][n], R(n), REG[n], SHIFT[n], 'multiply'); }
  c.globalAlpha = 1; stampLayer(c, sets[pose].K, R('K'), REG.K, SHIFT.K);
  c.restore();
  c.save(); c.globalAlpha = .9 * (1 - w); c.drawImage(TX.fiber, 0, 0); c.restore();
  // border (key block)
  stampFn(c, x => { x.strokeStyle = PAL.K; x.lineWidth = DH ? 8 : 3.4; x.strokeRect(FR.x0, FR.y0, FR.x1 - FR.x0, FR.y1 - FR.y0); x.lineWidth = DH ? 2.6 : 1.3; x.strokeRect(FR.x0 - 12, FR.y0 - 12, FR.x1 - FR.x0 + 24, FR.y1 - FR.y0 + 24); }, R('K'), SHIFT.K);
  // title plaque: drops in; its stamp stamps
  const pin = ss(rev(t, T.plaque)), pout = rev(t, T.plaqueOut);
  if (pin > 0 && pout < 1) { c.save(); c.globalAlpha = pin * (1 - pout); c.translate(0, (1 - pin) * -26); plaque(c, 520, 262, DH ? 'LÀNG ĐÌNH SINH' : 'ĐÌNH SINH', 'Năm ấy có 50 người', { stampP: rev(t, T.stamp) }); c.restore(); }
  // caption slip: prints in, fades out
  const sin_ = rev(t, T.sub), sout = rev(t, T.subOut);
  if (sin_ > 0 && sout < 1) { c.save(); c.globalAlpha = 1 - sout; stampFn(c, x => subSlip(x, SUB, 1395), sin_, [4, -4]); c.restore(); }
  // the end: only the stamp
  const e = rev(t, T.endStamp);
  if (e > 0) drawStamp(c, 540, 960, 190, e, { seed: 4 });
}
function cam(t) {
  let s = 1, fx = 540, fy = 960;
  if (t >= T.push[0]) { const u = eio(rev(t, T.push)); s = lerp(1, 1.10, u); fx = lerp(540, 610, u); fy = lerp(960, 1010, u); }
  if (t >= T.zoom[0]) { const u = ei(rev(t, T.zoom)); s = lerp(1.10, 3.2, u); fx = lerp(610, 880, u); fy = lerp(1010, 1245, u); }
  if (t >= T.hold[0]) { const u = rev(t, T.hold); s = 3.2 + .35 * u; fx = 880 - 30 * u; fy = 1245 + 12 * u; }
  if (t >= T.pull[0]) { const u = eo(rev(t, T.pull)); s = lerp(3.55, 1, u); fx = lerp(850, 540, u); fy = lerp(1257, 960, u); }
  return { s, fx, fy };
}
const view = (t, x, y) => { const { s, fx, fy } = cam(t); return [(x - fx) * s + W / 2, (y - fy) * s + H / 2]; };

window.DUR = DUR;
window.EV = events();
window.render = t => {
  drawSheet(t);
  const { s, fx, fy } = cam(t);
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = PAL.paper; ctx.fillRect(0, 0, W, H);
  ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
  ctx.translate(W / 2, H / 2); ctx.scale(s, s); ctx.translate(-fx, -fy);
  ctx.drawImage(SHEET, 0, 0);
};
// every text that is visible, in screen coordinates (readcheck)
window.TEXTS = t => {
  const out = [], { s } = cam(t), inView = (x0, y0, x1, y1) => x0 >= 0 && y0 >= 0 && x1 <= W && y1 <= H;
  const vis = (a, b, x0, y0, x1, y1, id, text) => { if (a > 0 && b < 1) { const [X0, Y0] = view(t, x0, y0), [X1, Y1] = view(t, x1, y1); if (inView(X0, Y0, X1, Y1)) out.push({ id, text, x0: X0, y0: Y0, x1: X1, y1: Y1 }); } };
  vis(rev(t, T.plaque) - .001 > .99 ? 1 : 0, rev(t, T.plaqueOut), 140, 262, 900, 430, 'plaque', 'LÀNG ĐÌNH SINH Năm ấy có 50 người');
  vis(rev(t, T.sub) > .99 ? 1 : 0, rev(t, T.subOut), 150, 1330, 850, 1460, 'sub', SUB);
  return out;
};
window.READY = true;
} else setupPage();
