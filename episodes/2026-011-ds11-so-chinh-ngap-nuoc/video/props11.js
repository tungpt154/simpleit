// New props for ds11 "Sổ chính ngập nước" (everything drawn with the kit; the only lettering is set by main.js as text on the print).
// Colour rules of the storyboard: paper is the ground; yellow only in the narrow strip of earth and on the figures (hat, apron, bag); roofs that stand in water are PAPER + ink + a vermilion ridge
// (never teal, so they separate from the water); boats are paper + ink + one thin red rule; water is `flood` (teal with white bands carved through it). No yellow on boards, books, mats, water or boats.
// cast.js is a symlink shared with other episodes and is NOT edited: bác Thiết's shrug and ông Lành's wade are drawn here with the very same bodies (copied from cast.js / props6.js).
import { PAL } from './print.js';
import { lerp, clamp, TAU } from '/core/lib.js';
import { LW, LT, ell, q, bumpy, ROBE } from './kit.js';
import { CAST } from './cast.js';
import { thickPoly } from './props4.js';
import { flood } from './props10.js';

// ───────────────────────────── the red seal that marks "this book is the main book" (<= 70 px, a roof on two posts, no lettering) ─────────────────────────────
export function seal11(k, cx, cy, a = 60, st = 1) {
  if (st <= 0) return;
  const A = st >= 1 ? a : a * (1.35 - .35 * st), h = A / 2;
  k.shape([[cx - h, cy - h], [cx + h, cy - h], [cx + h, cy + h], [cx - h, cy + h]], 'R', { w: LT, sharp: true });
  const u = A / 60;
  k.cut('R', [[cx - 21 * u, cy - 4 * u], [cx, cy - 22 * u], [cx + 21 * u, cy - 4 * u]], 3.2 * u);     // the roof
  k.cut('R', [[cx - 24 * u, cy - 4 * u], [cx + 24 * u, cy - 4 * u]], 3.2 * u);
  k.cut('R', [[cx - 13 * u, cy], [cx - 13 * u, cy + 22 * u]], 3.4 * u); k.cut('R', [[cx + 13 * u, cy], [cx + 13 * u, cy + 22 * u]], 3.4 * u);   // two posts
}

// ───────────────────────────── the water scene ─────────────────────────────
const tiles11 = (k, cx, y0, y1, w) => {   // black tile crescents on a paper roof
  const rows = 3;
  for (let r = 0; r < rows; r++) {
    const y = lerp(y0 + 14, y1 - 12, r / (rows - 1 || 1)), span = lerp(w * .56, w * .92, (y - y0) / (y1 - y0)), n = 5 + r;
    for (let i = 0; i < n; i++) { const x = cx - span / 2 + span * (i + (r % 2 ? .5 : .0)) / n + span / n * .3; k.stroke(q([x - 12, y + 6], [x, y - 8], [x + 12, y + 6], 5), LT, { taper: [.2, .2] }); }
  }
};
// a house with only its roof showing (paper roof, black outline and tile crescents, a vermilion ridge cap, two low black posts); body: where the posts end
export function nhaNgap(k, cx, y0, y1, w, body) {
  const hw = w / 2;
  [-hw + 22, hw - 44].forEach(dx => k.rect(cx + dx, y1, cx + dx + 22, body, 'K', { w: LT + 1 }));
  k.shape([[cx - hw, y1], [cx - hw * .6, y0], [cx + hw * .6, y0], [cx + hw, y1]], null, { w: LW, sharp: true });
  tiles11(k, cx, y0, y1, w);
  k.rect(cx - hw * .6 - 8, y0 - 12, cx + hw * .6 + 8, y0, 'R', { w: LT, sharp: true });
  k.rect(cx - hw - 6, y1, cx + hw + 6, y1 + 10, 'K', { w: LT });
}
// bamboo stakes of the alley standing out of the water: x0.. step, tops at y (varying), foot below the water line
export function stakes(k, x0, n, step, topY, footY, W = 16) {
  for (let i = 0; i < n; i++) {
    const x = x0 + i * step, t = topY + (i % 3) * 16 - (i % 2) * 6;
    k.rect(x - W / 2, t, x + W / 2, footY, null, { w: LT + 1, sharp: true });
    k.stroke([[x - W / 2, t + 34], [x + W / 2, t + 34]], LT);
    k.stroke([[x - W / 2, t + 78], [x + W / 2, t + 78]], LT);
    k.rect(x - W / 2 - 2, t - 6, x + W / 2 + 2, t + 4, 'K', { w: LT - 1, sharp: true });
  }
}
// the alley gate: two brick posts with caps, only the upper half out of the water
export function gatePosts(k, cx, gap, topY, footY) {
  [cx - gap / 2, cx + gap / 2].forEach(x => {
    k.rect(x - 22, topY, x + 22, footY, null, { w: LW, sharp: true });
    k.rect(x - 30, topY - 16, x + 30, topY, 'K', { w: LT + 1, sharp: true });
    for (let r = 0; r < 4; r++) k.stroke([[x - 22, topY + 28 + r * 30], [x + 22, topY + 28 + r * 30]], LT - .6);
  });
}
// the dò (a woven boat), v2: crescent hull, paper + black outline, a thin vermilion rule along the gunwale, three plank lines, a bamboo pole. wl = water line y; a villager (danNonLa) poles at the stern.
// state 'drift' | 'stuck' (the bow leans on the gate post, tilted, the pole bent). Returns nothing; the boat is drawn AFTER the water so it sits on top of it.
export function dongDo(k, cx, wl, s = 1, state = 'drift', P = 0, dir = 1) {
  const tilt = state === 'stuck' ? .14 : .05, c = Math.cos(tilt), sn = Math.sin(tilt);
  const R = ([x, y]) => [cx + dir * (x * c - y * sn) * s, wl + (x * sn + y * c) * s];   // local (x toward the stern, y down from the water line), rotated (the bow, local -x, rides up), then mirrored by dir
  const gun = [], keel = [];
  for (let i = 0; i <= 14; i++) { const u = i / 14, x = lerp(-200, 200, u); gun.push([x, -34 - Math.pow(Math.abs(u - .5) * 2, 2.4) * 34 + (u < .5 ? -4 : 0)]); }
  for (let i = 0; i <= 14; i++) { const u = i / 14, x = lerp(200, -200, u); keel.push([x, 18 * (1 - Math.pow(Math.abs(u - .5) * 2, 2)) + 2]); }
  // the stern person first (behind the hull rim)
  k.opt = {}; const px = R([128, -30]);
  CAST.danNonLa.draw(k, px[0], px[1] + [0, -2, 1][P % 3], .52 * s, -dir);
  k.shape([...gun, ...keel].map(R), null, { w: LW + 1 });
  for (let j = 1; j <= 3; j++) k.stroke(q(R([-170 + j * 12, -34 + j * 14]), R([0, -12 + j * 12]), R([170 - j * 12, -34 + j * 14]), 8), LT - .6);
  thickPoly(k, gun.map(R), 6, 'R');
  // the pole: from the stern hands down into the water, bent when the boat is stuck
  const hand = R([112, -112]), foot = R([state === 'stuck' ? 66 : 94, 112]), mid = R([state === 'stuck' ? 108 : 104, 10]);
  k.stroke(q(hand, mid, foot, 8), LT + 3, { taper: [0, .2] });
}

// ───────────────────────────── bác Thiết, hands up and empty (shrug) ─────────────────────────────
// the same body, headband, brows and apron as CAST.bacThiet; both forearms raised with open palms toward the viewer; P = 8 fps phase (the shoulders lift a little)
export function thietShrug(k, cx, by, s, dir = 1, P = 0) {
  const { shape, stroke, cut, dot, face, hand, foot, limb } = k, lift = [0, -7, -3][P % 3];
  k.at(cx, by, s, dir, () => {
    shape([[-40, -128], [-2, -128], [-8, -16], [-42, -16]], 'K', { w: LT + 2 }); shape([[2, -128], [40, -128], [42, -16], [8, -16]], 'K', { w: LT + 2 });
    cut('K', [[-40, -64], [-8, -64]], 3); cut('K', [[8, -64], [40, -64]], 3);
    foot(-26, -8, 1.1); foot(28, -8, 1.1);
    shape([[-86, -240], [-78, -120], [78, -120], [88, -240], [40, -262], [-40, -262]], ROBE, { w: LW });
    shape([[-24, -260], [24, -260], [0, -208]], null, { w: LT + 1 });
    shape([[-34, -208], [34, -208], [46, -70], [-46, -70]], 'Y', { w: LW - 1 }); cut('Y', [[-26, -160], [26, -160]], 3); cut('Y', [[-34, -112], [34, -112]], 3);
    stroke([[-30, -208], [-56, -250]], LT + 2); stroke([[30, -208], [56, -250]], LT + 2);
    // both arms: rolled sleeve, then the bare forearm up; an open palm (disc + four fingers)
    [-1, 1].forEach(sd => {
      const sh = [sd * 82, -238], el = [sd * 128, -214 + lift], hd = [sd * 150, -320 + lift * 1.4];
      limb([sh, el], [48, 42], ROBE); limb([el, hd], [40, 32], null);
      shape(ell(hd[0], hd[1] - 18, 27, 31, 12), null, { w: LT + 1 });
      for (let f = -2; f <= 1; f++) { const fx = hd[0] + (f + .5) * 11, fy = hd[1] - 46; shape([[fx - 4.5, fy + 12], [fx - 4.5, fy - 18 + Math.abs(f + .5) * 6], [fx + 4.5, fy - 18 + Math.abs(f + .5) * 6], [fx + 4.5, fy + 12]], null, { w: LT - 1, sharp: true }); }
      shape([[hd[0] - sd * 24, hd[1] - 10], [hd[0] - sd * 44, hd[1] - 30], [hd[0] - sd * 34, hd[1] - 4]], null, { w: LT - 1, sharp: true });   // the thumb
    });
    face(0, -306 + lift * .5, 56, 1, { brow: 1.2, open: false });
    stroke([[-44, -334 + lift * .5], [-12, -322 + lift * .5]], LT + 3, { taper: [.1, .5] }); stroke([[44, -334 + lift * .5], [12, -322 + lift * .5]], LT + 3, { taper: [.1, .5] });   // brows knitted
    shape([[-56, -322 + lift * .5], [56, -322 + lift * .5], [56, -304 + lift * .5], [-56, -304 + lift * .5]], 'R', { w: LT + 1, sharp: true }); shape([[-58, -320 + lift * .5], [-86, -334 + lift * .5], [-74, -310 + lift * .5]], 'R', { w: LT, sharp: true });
    shape([[-54, -322 + lift * .5], [-44, -358 + lift * .5], [0, -368 + lift * .5], [44, -358 + lift * .5], [54, -322 + lift * .5]], 'K', { w: LW - 3 });
    dot('K', -20, -286 + lift * .5, 2); dot('K', -6, -282 + lift * .5, 2); dot('K', 8, -284 + lift * .5, 2);
  });
}
// bác Thiết as a small ink icon for the back of the sheet (the "client"): teal jacket, apron outline, a headband with one small red dot, one finger up (like baHaiIcon)
export function thietIcon(k, cx, by, s, dir = 1) {
  const { shape, stroke, cut, hand, foot, limb, face, dot } = k;
  k.at(cx, by, s, dir, () => {
    shape([[-40, -128], [-2, -128], [-8, -16], [-42, -16]], 'K', { w: LT + 2 }); shape([[2, -128], [40, -128], [42, -16], [8, -16]], 'K', { w: LT + 2 });
    foot(-26, -8, 1.1); foot(28, -8, 1.1);
    shape([[-86, -240], [-78, -120], [78, -120], [88, -240], [40, -262], [-40, -262]], 'G', { w: LW });
    shape([[-34, -208], [34, -208], [46, -70], [-46, -70]], null, { w: LW - 1 });
    stroke([[-30, -208], [-56, -250]], LT + 2); stroke([[30, -208], [56, -250]], LT + 2);
    limb([[-80, -238], [-110, -196], [-98, -132]], [48, 42, 32], 'G'); hand(-98, -124, 17);
    limb([[82, -238], [120, -214], [114, -290]], [44, 38, 28], 'G'); hand(114, -298, 17); shape([[108, -312], [120, -312], [119, -346], [109, -346]], null, { w: LT, sharp: true });
    face(0, -306, 56, 1, { brow: 1.4, cheek: false });
    shape([[-56, -322], [56, -322], [56, -304], [-56, -304]], 'K', { w: LT + 1, sharp: true }); shape([[-58, -320], [-86, -334], [-74, -310]], 'K', { w: LT, sharp: true });
    shape([[-54, -322], [-44, -358], [0, -368], [44, -358], [54, -322]], 'K', { w: LW - 3 });
    dot('R', 36, -313, 8);
  });
}
// ông Lành wading: the very same figure as CAST.ongLanh (red robe, no small ledger); the water is drawn over his legs by the caller
export function ongLanhWade(k, cx, by, s, dir = 1) { k.opt = { noLedger: true, robe: 'R', sleeve: 'R' }; CAST.ongLanh.draw(k, cx, by, s, dir); k.opt = {}; }

// ───────────────────────────── Cam, wet ─────────────────────────────
// drops falling from the bag and the feet, a slip of paper sticking out of the bag. Call AFTER drawCourier('cam', k, cx, by, s, dir, 'stand'); sc = s * 0.82 (the size of Cam)
export function camWet(k, cx, by, s, dir = 1, P = 0) {
  const sc = s * .82;
  k.at(cx, by, sc, dir, () => {
    k.shape([[34, -170], [58, -176], [66, -138], [40, -134]], null, { w: LT, sharp: true });            // the wet slip, its corner out of the bag
    k.stroke([[40, -160], [58, -165]], LT - 1); k.stroke([[42, -148], [60, -152]], LT - 1);
    const d = (x, y0, ph) => { const y = y0 + [0, 26, 52][(P + ph) % 3]; k.shape(q([x, y - 12], [x + 6, y + 2], [x, y + 8], 4).concat(q([x, y + 8], [x - 6, y + 2], [x, y - 12], 4)), 'G', { w: LT - 1.4 }); };
    d(62, -92, 0); d(46, -80, 1); d(-30, -10, 2);
  });
}
// the wet slip of paper (large, in the lens): crinkled edge, two ruled lines for the words (set by main.js), a teal stain with carved noise in the lower corner, three streaks and a drop
export function wetSlip(k, cx, cy, s = 1, P = 0) {
  k.at(cx, cy, s, 1, () => {
    k.shape([[-128, -88], [-40, -92], [40, -86], [128, -90], [124, -20], [130, 50], [126, 92], [40, 88], [-30, 94], [-124, 90], [-130, 20], [-126, -40]], null, { w: LW });
    k.shape(bumpy(88, 68, 40, 26, 5, .34, 3), 'G', { w: LT + 1 });
    for (let i = 0; i < 4; i++) k.cut('G', q([56 + i * 4, 58 + i * 8], [88, 52 + i * 8], [120 - i * 5, 58 + i * 8], 6), 2.4);
    for (let i = 0; i < 3; i++) k.stroke([[36 + i * 34, 96], [38 + i * 34, 118 + [0, 12, 4][(i + P) % 3]]], LT + 1, { taper: [0, .8] });
    const dy = [0, 18, 36][P % 3]; k.shape(q([-80, 128 + dy], [-72, 142 + dy], [-80, 150 + dy], 4).concat(q([-80, 150 + dy], [-88, 142 + dy], [-80, 128 + dy], 4)), 'G', { w: LT - 1.2 });
  });
}
// the round magnifier frame: a thick ring with a second thin ring inside (just shapes)
export function lens(k, cx, cy, r) {
  k.shape(ell(cx, cy, r, r, 40), null, { w: LW + 2 });
  k.shape(ell(cx, cy, r - 14, r - 14, 40), null, { w: LT });
}

// ───────────────────────────── page and book bits ─────────────────────────────
// an open page of the đình's book: n written lines (ink bars) and `blank` empty lines drawn as dashed rules; the red dashed bracket is added by the caller
export function pageOpen(k, x0, y0, x1, y1, n = 4, blank = 3, showBlank = 3) {
  k.rect(x0 + 8, y0 + 10, x1 + 8, y1 + 10, 'K', { w: LT });
  k.rect(x0, y0, x1, y1, null, { w: LW });
  k.rect(x0, y0, x0 + 30, y1, 'R', { w: LW - 1 });
  for (let i = 0; i < 3; i++) k.cut('R', [[x0 + 6, y0 + 34 + i * 70], [x0 + 24, y0 + 34 + i * 70]], 3);
  const gap = (y1 - y0 - 44) / (n + blank), LL = [1, .78, 1, .86, .92, .7];
  for (let i = 0; i < n; i++) { const y = y0 + 34 + i * gap; k.stroke([[x0 + 56, y], [x0 + 56 + (x1 - x0 - 90) * LL[i % 6], y]], LT + 1.2); }
  for (let j = 0; j < blank; j++) {
    if (j >= showBlank) continue;
    const y = y0 + 34 + (n + j) * gap;
    for (let x = x0 + 56; x < x1 - 40; x += 34) k.stroke([[x, y], [Math.min(x + 18, x1 - 34), y]], LT);
  }
}
// the book lying open on a mat: two pages, ink lines, a red spine in the middle; lines = how many lines are written
export function bookOpen(k, x0, y0, x1, y1, lines = 5) {
  const mx = (x0 + x1) / 2;
  k.rect(x0, y0, mx, y1, null, { w: LW }); k.rect(mx, y0, x1, y1, null, { w: LW });
  k.rect(mx - 11, y0 - 6, mx + 11, y1 + 6, 'R', { w: LW - 1 });
  for (let i = 0; i < 3; i++) k.cut('R', [[mx - 5, y0 + 20 + i * 44], [mx + 5, y0 + 20 + i * 44]], 2.6);
  const LL = [1, .8, 1, .88, .72, .94];
  for (let i = 0; i < lines; i++) { const y = y0 + 26 + i * ((y1 - y0 - 40) / 6.2); k.stroke([[x0 + 22, y], [x0 + 22 + (mx - x0 - 48) * LL[i % 6], y]], LT); k.stroke([[mx + 24, y], [mx + 24 + (x1 - mx - 48) * LL[(i + 2) % 6], y]], LT); }
}
// a woven mat (chiếu cói): a framed rectangle, long woven rows with short cross cuts
export function matWeave(k, x0, y0, x1, y1) {
  k.rect(x0, y0, x1, y1, null, { w: LW });
  for (let y = y0 + 14; y < y1 - 6; y += 16) k.stroke([[x0 + 8, y], [x1 - 8, y]], LT - 1.4);
  for (let r = 0, y = y0 + 14; y < y1 - 22; y += 32, r++) for (let x = x0 + 24 + (r % 2) * 22; x < x1 - 16; x += 44) k.stroke([[x, y], [x, y + 16]], LT - 1.4);
}

// ───────────────────────────── the back of the sheet ─────────────────────────────
// the heartbeat line, drawn along the axis from (x0, y0) to (x1, y1): spikes of height amp repeating every `per` px; ph in 0..1 scrolls them; flat = a straight line
export function heartbeatLine(k, x0, y0, x1, y1, ph = 0, amp = 22, per = 60, flat = false) {
  const m = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / m, uy = (y1 - y0) / m, nx = -uy, ny = ux, pts = [];
  const off = u => {   // u = distance along the axis
    if (flat) return 0;
    const v = (((u + ph * per) % per) + per) % per / per;
    return v < .15 ? 0 : v < .25 ? -(v - .15) / .1 * amp : v < .35 ? -amp + (v - .25) / .1 * amp * 2.2 : v < .45 ? amp * 1.2 - (v - .35) / .1 * amp * 1.2 : 0;
  };
  for (let u = 0; u <= m; u += 3) pts.push([x0 + ux * u + nx * off(u), y0 + uy * u + ny * off(u)]);
  k.stroke(pts, LT + 3.4, { taper: [0, 0] });
}
// the timeout dial: a half circle (180 deg), five small ticks, a needle (angle 0..1 along the arc, left to right) and ONE big tick filled red at the right end ("overdue"); no numbers
export function timeoutDial(k, cx, cy, r, needle = 0, showRed = false) {
  const A = u => Math.PI - u * Math.PI, P = (u, rr) => [cx + Math.cos(A(u)) * rr, cy - Math.sin(A(u)) * rr];
  const arc = Array.from({ length: 33 }, (_, i) => P(i / 32, r));
  k.stroke(arc, LT + 4, { taper: [0, 0] }); k.stroke([[cx - r - 8, cy], [cx + r + 8, cy]], LT + 4, { taper: [0, 0] });
  for (let i = 0; i < 5; i++) { const u = (i + .5) / 5; k.stroke([P(u, r - 6), P(u, r - 28)], LT + 1.5); }
  if (showRed) thickPoly(k, [P(.97, r + 16), P(.97, r - 40)], 14, 'R');
  const e = P(needle, r - 18); k.stroke([[cx, cy], e], LT + 3, { taper: [0, 0] }); k.dot('K', cx, cy, 11);
}
// a long wavy network cable (twice the length of a plain one) with a plug at each end; pulse = 0..1 position of a dot travelling on it (or null)
export function wavyCable(k, x0, y0, x1, y1, pulse = null, waves = 4, amp = 26) {
  const m = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / m, uy = (y1 - y0) / m, nx = -uy, ny = ux, pts = [];
  for (let i = 0; i <= 60; i++) { const u = i / 60, o = Math.sin(u * waves * TAU) * amp * Math.sin(u * Math.PI) ** .5; pts.push([lerp(x0, x1, u) + nx * o, lerp(y0, y1, u) + ny * o]); }
  k.stroke(pts, LT + 4, { taper: [0, 0] });
  [pts[0], pts[60]].forEach(([x, y]) => k.rect(x - 11, y - 11, x + 11, y + 11, 'K', { w: LT, sharp: true }));
  if (pulse !== null) { const p = pts[Math.round(clamp(pulse) * 60)]; k.shape(ell(p[0], p[1], 14, 14, 12), 'K', { w: LT }); }
}
// a bar of ink (one written line) lying on an arrow: centre (x, y), length len; kind 'bar'
export function inkBar(k, x, y, len = 70, h = 14, rot = 0) {
  const c = Math.cos(rot), s = Math.sin(rot), P = ([a, b]) => [x + a * c - b * s, y + a * s + b * c];
  k.shape([[-len / 2, -h / 2], [len / 2, -h / 2], [len / 2, h / 2], [-len / 2, h / 2]].map(P), 'K', { w: LT - 1.4, sharp: true });
}
// the ink bar broken in two: the front half stays on the arrow, the back half falls (fall 0..1) toward (tx, ty)
export function inkBroken(k, x, y, fall, tx, ty) {
  inkBar(k, x, y - 24, 64, 18);
  const u = clamp(fall), fx = lerp(x, tx, u), fy = lerp(y + 14, ty, u * u) , rot = u * 1.3;
  inkBar(k, fx, fy, 64, 18, rot);
}
// a drop ring in the puddle (concentric ripples, ink)
export function ripple11(k, cx, cy, u) {
  for (let i = 0; i < 2; i++) { const r = 14 + u * 40 + i * 22; k.stroke(Array.from({ length: 21 }, (_, j) => { const a = j / 20 * Math.PI; return [cx + Math.cos(a) * r * 1.5, cy + Math.sin(a) * r * .35]; }), LT, { taper: [.2, .2] }); }
}
// three dots "…" for a stalled arrow
export function dots11(k, cx, cy, n = 3, gap = 24) { for (let i = 0; i < n; i++) k.dot('K', cx + (i - 1) * gap, cy, 6.5); }
// a warning triangle with "!" (drawn, because the fonts have no U+26A0); returns nothing; size = half width
export function warnTri(k, cx, cy, r = 26) {
  k.shape([[cx, cy - r * .95], [cx + r, cy + r * .7], [cx - r, cy + r * .7]], null, { w: LT + 2, sharp: true });
  k.stroke([[cx, cy - r * .35], [cx, cy + r * .18]], LT + 3, { taper: [0, 0] }); k.dot('K', cx, cy + r * .45, 3.6);
}
