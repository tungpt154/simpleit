// New props for ds17 "Bảng giá nói dối" (drawn with the kit; the only lettering is set by main.js as text on the print).
// Colour rules: paper is the ground; yellow ONLY in the narrow strip of earth, the cast colours and (B9/B10) a small patch under the stale price. Price = TALLY strokes, never digits.
import { lerp, clamp, TAU } from '/core/lib.js';
import { LW, LT, ell, q } from './kit.js';
import { thickPoly } from './props4.js';
import { tally } from './props.js';
import { frame16, bangGia16, congCho16, tallyW, tallyFaint16 } from './props16.js';

// ───── bảng giá treo ở cổng chợ: cổng + bảng (tally only, centred). n vạch; faint = nét đứt mờ; erase 0..1 = bớt dần vạch
export function bang17(k, x0, y0, x1, y1, { n = 4, s = 1.2, faint = false, erase = 0, yellow = false, dy = 0 } = {}) {
  bangGia16(k, x0, y0, x1, y1, { rows: [] });
  const m = Math.max(0, Math.round(n * (1 - clamp(erase)))), cx = (x0 + x1) / 2, cy = y0 + (y1 - y0) * .5 + 18 + dy;
  if (yellow) k.shape([[cx - tallyW(n, s) / 2 - 22, cy - 40], [cx + tallyW(n, s) / 2 + 22, cy - 40], [cx + tallyW(n, s) / 2 + 22, cy + 40], [cx - tallyW(n, s) / 2 - 22, cy + 40]], 'Y', { line: false, sharp: true });
  if (m > 0) (faint ? tallyFaint16 : tally)(k, cx - tallyW(n, s) / 2, cy, m, s);
}
// the gate + board in one call. (cx, ground), roof top topY, gate width w; the board hangs from the beam: y0..y1, x = cx +- bw/2
export function cong17(k, cx, ground, topY, w, { by0 = null, by1 = null, bw = w - 40, ...o } = {}) {
  const g = congCho16(k, cx, ground, topY, w), y0 = by0 ?? g.beamY + 22, y1 = by1 ?? Math.min(ground - 10, y0 + 200), x0 = cx - bw / 2, x1 = cx + bw / 2;
  [x0 + 36, x1 - 36].forEach(x => k.stroke([[x, g.beamY], [x, y0 + 2]], LT + 1));
  bang17(k, x0, y0, x1, y1, o);
  return { x0, y0, x1, y1, beamY: g.beamY };
}

// ───── lịch tre: a rod on two posts, n slats hanging; flipped = how many have been turned (teal). mark = index of the pointer above a slat (-1 none). s = scale of slat height
export function lichTre17(k, x0, y0, n, flipped = 0, { gap = 76, w = 56, h = 230, mark = -1, ground = null } = {}) {
  const xr = x0 + (n - 1) * gap + w + 30;
  if (ground) { k.rect(x0 - 32, y0 - 24, x0 - 18, ground, 'K', { w: LT }); k.rect(xr - 12, y0 - 24, xr + 2, ground, 'K', { w: LT }); }
  k.rect(x0 - 40, y0 - 24, xr + 10, y0 - 8, 'K', { w: LT });
  for (let i = 0; i < n; i++) {
    const x = x0 + i * gap, f = i < flipped;
    k.stroke([[x + w / 2, y0 - 8], [x + w / 2, y0 + 12]], LT);
    k.rect(x, y0 + 12, x + w, y0 + 12 + h, f ? 'G' : null, { w: LW - 1 });
    if (!f) k.stroke([[x + 12, y0 + 40], [x + w - 12, y0 + 40]], LT - .6);
    else k.stroke([[x + 12, y0 + 12 + h * .5], [x + w - 12, y0 + 12 + h * .5]], LT - .6);
  }
  if (mark >= 0) { const x = x0 + mark * gap + w / 2; k.shape([[x - 16, y0 - 70], [x + 16, y0 - 70], [x, y0 - 40]], 'K', { w: LT, sharp: true }); }
}

// ───── con gà trống (gà gáy): feet at (cx, by). crow = beak open
export function gaGay17(k, cx, by, s, crow = true) {
  k.at(cx, by, s, 1, () => {
    [-12, 14].forEach(x => { k.stroke([[x, -46], [x + 2, 0]], LT + 2); k.stroke([[x - 14, -2], [x + 16, -2]], LT + 1); });
    k.shape([[34, -84], ...q([34, -84], [92, -128], [110, -216], 8).slice(1), ...q([110, -216], [88, -140], [70, -92], 8).slice(1), [58, -70]], 'G', { w: LW - 1, sharp: true });   // tail plume
    k.shape([[30, -100], ...q([30, -100], [56, -190], [96, -176], 8).slice(1), ...q([96, -176], [74, -130], [48, -86], 8).slice(1)], 'R', { w: LW - 1, sharp: true });
    k.shape(ell(0, -76, 50, 38, 16, -.15), null, { w: LW });
    k.shape(ell(8, -76, 30, 20, 12, -.35), null, { w: LT });                                        // wing
    k.shape([[-34, -92], [-50, -140], [-44, -150], [-24, -106]], null, { w: LW - 1, sharp: true });  // neck
    k.shape(ell(-46, -150, 24, 24, 14), null, { w: LW });                                           // head
    k.shape([[-62, -170], [-54, -192], [-44, -172], [-36, -194], [-26, -170]], 'R', { w: LT + 1, sharp: true });   // comb
    k.shape(crow ? [[-68, -156], [-102, -170], [-72, -148]] : [[-68, -154], [-96, -150], [-68, -146]], 'K', { w: LT, sharp: true });
    if (crow) k.shape([[-68, -146], [-98, -138], [-68, -138]], 'K', { w: LT, sharp: true });
    k.shape([[-60, -134], [-52, -114], [-44, -134]], 'R', { w: LT, sharp: true });                      // wattle
    k.dot('K', -52, -156, 3.4);
  });
}

// ───── giẻ lau + cánh tay đưa từ trên xuống: the rag (a teal rounded block) held at (x, y) by an arm coming from (x + 30, yTop)
export function gie17(k, x, y, { yTop = 470, w = 120, h = 70 } = {}) {
  thickPoly(k, [[x + 70, yTop], [x + 50, y - 60], [x + 24, y - 24]], 34, 'R');   // forearm (vermilion sleeve, cast red)
  k.shape([[x - w / 2, y - h / 2], [x + w / 2, y - h / 2 + 6], [x + w / 2 - 8, y + h / 2], [x - w / 2 + 6, y + h / 2 - 6]], 'G', { w: LW - 1, sharp: true });
  [-.3, 0, .3].forEach(a => k.stroke([[x + a * w - 12, y - 18], [x + a * w + 12, y + 18]], LT - 1));
  k.shape(ell(x + 24, y - 24, 18, 18, 10), null, { w: LT + 1 });   // hand
}

// ───── sổ kho / sổ nợ: a ledger page with n tally strokes (the price); strike = old price struck out
export function soKho17(k, cx, cy, w, h, { n = 4, strike = false, s = 1.2 } = {}) {
  k.rect(cx - w / 2 + 8, cy - h / 2 + 10, cx + w / 2 + 8, cy + h / 2 + 10, null, { w: LT });
  frame16(k, cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2);
  k.rect(cx - w / 2, cy - h / 2, cx - w / 2 + 26, cy + h / 2, 'K', { w: LW - 1 });
  if (n > 0) tally(k, cx + 12 - tallyW(n, s) / 2, cy, n, s);
  if (strike) k.stroke([[cx - w * .32, cy + 26], [cx + w * .36, cy - 26]], LT + 5, { taper: [.1, .1] });
}

// ───── thanh trượt TTL: a track with a knob at u 0..1 (knob teal), end stops
export function slider17(k, x0, x1, y, u = 0, { draw = 1 } = {}) {
  const xe = lerp(x0, x1, clamp(draw));
  k.rect(x0, y - 8, xe, y + 8, 'K', { w: LT });
  [x0, x1].forEach(x => { if (xe >= x - 1) k.stroke([[x, y - 26], [x, y + 26]], LT + 3); });
  if (draw >= 1) { const kx = lerp(x0 + 30, x1 - 30, clamp(u)); k.shape(ell(kx, y, 30, 30, 16), 'G', { w: LW }); }
}

// ───── a row of small down arrows going into the store, overflowing the left of the frame (never a countable row)
export function mui17(k, xs, y0, y1, upto = 99) {
  xs.forEach((x, i) => { if (i >= upto) return; k.stroke([[x, y0], [x, y1 - 14]], LT + 3, { taper: [0, 0] }); k.shape([[x, y1], [x - 13, y1 - 24], [x + 13, y1 - 24]], 'K', { w: LT - 1, sharp: true }); });
}
