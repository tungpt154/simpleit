// Still pages of the style: the two character model sheets and the "Engineering" back of a print.
// Each page = { layers(L, P) draws into the colour blocks, overlay(ctx) draws plaques, tags and slips on top, paper: 'front'|'back' }.
import { W, H, FR, PAL, DH, plaque, fontB, fontT, drawStamp } from './print.js';
import { makeKit, LW, LT, ROBE, ell, q } from './kit.js';
import { CAST } from './cast.js';

// ───────── character model sheets ─────────
const SHEETS = {
  cast1: { title: 'BỘ NHÂN VẬT', sub: 'Tờ 1/2', ids: ['cuBa', 'cam', 'quyt', 'dua', 'mit', 'na', 'baHai', 'bacThiet', 'ongLanh'] },
  cast2: { title: 'BỘ NHÂN VẬT', sub: 'Tờ 2/2', ids: ['chuTao', 'ongCong', 'anhTuan', 'thayPhuc', 'nguoiLa', 'danNonLa', 'danQuaiThao', 'beHaiBui', 'cuBaSeated'] },
  cast3: { title: 'DÁNG NGỒI', sub: 'Tờ phụ (tập 1–2)', ids: ['bacThietSit', 'quytSit', 'duaSit', 'mitSit', 'naSit', 'quytLie'] },
  cast4: { title: 'NGƯỜI GIỮ SỔ', sub: 'Tờ phụ (tập 12)', ids: ['ongLanh', 'giuSoDinh', 'giuSoBa', 'giuSoHai', 'giuSoNam'], opt: { ongLanh: { robe: 'R', sleeve: 'K', book: 'teal' } } },
  cast5: { title: 'NGƯỜI CÁC XÓM', sub: 'Mùa 2', ids: ['camLon', 'ongSanh', 'baThom', 'ongKinh', 'chiLai', 'baTo'] },   // season 2 (tập 31–60)
};
const COLX = [205, 540, 875], ROWY = [560, 1060, 1560];
function sheetLayers(id) {
  return (L, P) => {
    const k = makeKit(L, P), { stroke } = k;
    SHEETS[id].ids.forEach((cid, i) => {
      const c = CAST[cid], cx = COLX[i % 3], by = ROWY[Math.floor(i / 3)], s = Math.min(.95, 340 / c.h);
      // ground: a short wavy line and two tufts
      stroke(q([cx - 120, by + 4], [cx, by - 6], [cx + 120, by + 4], 10), LT + 1, { taper: [.2, .2] });
      [-84, 92].forEach(dx => { for (let t = -1; t <= 1; t++) stroke(q([cx + dx, by + 2], [cx + dx + t * 8, by - 12], [cx + dx + t * 14, by - 26 + Math.abs(t) * 8], 4), LT - 1, { taper: [0, .6] }); });
      k.opt = (SHEETS[id].opt || {})[cid] || {};   // ds12: per-sheet options (ông Lành in his red robe with the teal book)
      c.draw(k, cx, by - 4, s, 1); k.opt = {};
    });
  };
}
function wrap(ctx, text, maxW) {
  const words = text.split(' '), lines = []; let cur = '';
  for (const w of words) { const t = cur ? cur + ' ' + w : w; if (ctx.measureText(t).width > maxW && cur) { lines.push(cur); cur = w; } else cur = t; }
  lines.push(cur); return lines;
}
function sheetOverlay(id) {
  return ctx => {
    const sh = SHEETS[id];
    plaque(ctx, 520, 64, sh.title, null, { w: 560 });
    sh.ids.forEach((cid, i) => {
      const c = CAST[cid], cx = COLX[i % 3], y0 = ROWY[Math.floor(i / 3)] + 22, w = 296;
      ctx.save(); ctx.font = fontB(25, 400);
      const roleLines = (ctx.font = fontB(23, 600), wrap(ctx, c.role, w - 24)), markLines = (ctx.font = fontB(21, 400), wrap(ctx, c.mark, w - 24)), h = 52 + roleLines.length * 26 + markLines.length * 24 + 14;
      ctx.fillStyle = PAL.slip; ctx.fillRect(cx - w / 2, y0, w, h);
      ctx.strokeStyle = PAL.K; ctx.lineWidth = 4.5; ctx.strokeRect(cx - w / 2, y0, w, h); ctx.lineWidth = 1.6; ctx.strokeRect(cx - w / 2 + 6, y0 + 6, w - 12, h - 12);
      ctx.fillStyle = PAL.K; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.font = fontB(33, 700); ctx.fillText(c.name, cx, y0 + 28);
      ctx.font = fontB(23, 600); roleLines.forEach((l, j) => ctx.fillText(l, cx, y0 + 56 + j * 26));
      ctx.font = fontB(21, 400); markLines.forEach((l, j) => ctx.fillText(l, cx, y0 + 56 + roleLines.length * 26 + 14 + j * 24));
      ctx.restore();
    });
  };
}
export const PAGES = {
  cast1: { paper: 'front', layers: sheetLayers('cast1'), overlay: sheetOverlay('cast1') },
  cast2: { paper: 'front', layers: sheetLayers('cast2'), overlay: sheetOverlay('cast2') },
  cast3: { paper: 'front', layers: sheetLayers('cast3'), overlay: sheetOverlay('cast3') },
  cast4: { paper: 'front', layers: sheetLayers('cast4'), overlay: sheetOverlay('cast4') },
  cast5: { paper: 'front', layers: sheetLayers('cast5'), overlay: sheetOverlay('cast5') },
};

// ───────── Engineering: the back of the sheet ─────────
// Episode 1's concept as the style's "other side": plain dó paper, the front print faintly showing through (mirrored), a diagram in black and teal with one red accent.
function engLayers(L, P) {
  const k = makeKit(L, P), { shape, rect, stroke, cut, dot, cutDot } = k;
  const arrow = (x0, y0, x1, y1, w = 16, fill = 'G') => {
    const dx = x1 - x0, dy = y1 - y0, m = Math.hypot(dx, dy), ux = dx / m, uy = dy / m, nx = -uy, ny = ux, hl = 40, hw = w * 1.7;
    const bx = x1 - ux * hl, by = y1 - uy * hl;
    shape([[x0 + nx * w / 2, y0 + ny * w / 2], [bx + nx * w / 2, by + ny * w / 2], [bx + nx * hw, by + ny * hw], [x1, y1], [bx - nx * hw, by - ny * hw], [bx - nx * w / 2, by - ny * w / 2], [x0 - nx * w / 2, y0 - ny * w / 2]], fill, { w: LT + 2, sharp: true });
  };
  const rows = [640, 780, 920, 1060, 1200];
  const senders = ['danNonLa', 'danQuaiThao', 'beHaiBui', 'danNonLa', 'danQuaiThao'];
  // box: the one place everything passes through (red)
  shape([[400, 740], [680, 740], [680, 1130], [400, 1130]], 'R', { w: LW + 1, sharp: true });
  rect(420, 760, 660, 1110, null, { w: LT + 2 });
  // cụ Bá inside the box
  CAST.cuBa.draw(k, 540, 1100, .62, 1);
  // clock on the box (waiting)
  shape(ell(744, 1176, 46, 46, 16), null, { w: LW }); stroke([[744, 1176], [744, 1146]], LT + 2); stroke([[744, 1176], [766, 1188]], LT + 2); for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; stroke([[744 + Math.cos(a) * 36, 1176 + Math.sin(a) * 36], [744 + Math.cos(a) * 42, 1176 + Math.sin(a) * 42]], LT - 1); }
  // senders and receivers (the villagers, small), arrows converge on the box and fan out of it
  rows.forEach((y, i) => {
    const ty = 935 + (y - 930) * .28;
    arrow(222, y - 40, 392, ty, 16, 'G');
    arrow(688, ty, 850, y - 40, 16, 'G');
    CAST[senders[i]].draw(k, 130, y + 76, .30, 1);
    CAST[senders[(i + 2) % 5]].draw(k, 950, y + 76, .30, -1);
  });
  // a pile of letters waiting before the box
  for (let i = 0; i < 7; i++) { const x = 330 + (i % 2) * 14, y = 1176 - i * 16; shape([[x - 22, y - 12], [x + 22, y - 12], [x + 22, y + 12], [x - 22, y + 12]], null, { w: LT, sharp: true }); dot('R', x, y, 3); }
}
function engOverlay(ctx, front) {
  ctx.save(); ctx.globalAlpha = 1;
  plaque(ctx, 520, 262, 'BOTTLENECK', 'nút thắt cổ chai');
  const slip = (text, cx, cy, size = 30, w = null) => {
    ctx.save(); ctx.font = fontB(size, 700); const tw = w || ctx.measureText(text).width + 44, h = size * 1.75;
    ctx.fillStyle = PAL.slip; ctx.fillRect(cx - tw / 2, cy - h / 2, tw, h); ctx.strokeStyle = PAL.K; ctx.lineWidth = 4; ctx.strokeRect(cx - tw / 2, cy - h / 2, tw, h); ctx.lineWidth = 1.5; ctx.strokeRect(cx - tw / 2 + 5, cy - h / 2 + 5, tw - 10, h - 10);
    ctx.fillStyle = PAL.K; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, cx, cy + 2); ctx.restore();
  };
  slip('centralized coordination', 540, 700, 29);
  slip('mọi yêu cầu', 306, 596, 26); slip('chờ', 850, 596, 26);
  slip('throughput', 220, 1330, 31); slip('latency', 540, 1330, 31); slip('synchronous', 860, 1330, 31);
  ctx.font = fontB(25, 400); ctx.fillStyle = PAL.K; ctx.textAlign = 'center';
  ctx.fillText('việc xong mỗi giờ: bị chặn', 220, 1388); ctx.fillText('thời gian chờ: tăng', 540, 1388); ctx.fillText('đứng đợi mới làm tiếp', 860, 1388);
  ctx.restore();
}
PAGES.engineering = { paper: 'back', layers: engLayers, overlay: engOverlay, ghost: true };
