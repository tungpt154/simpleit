// Front sheets (the village prints) of ds01. Each scene = { id, bg(k), dyn(k, t, P), cam(t), tags?(c, t) }.
//   bg  : drawn once into raw colour blocks (cached); dyn: drawn every 8 fps step over a copy of bg (so every moving figure carves the ground correctly).
//   t   : already quantised to 1/8 s; P = step % 3 (the cast's own 3-phase cycle).
import { FR, PAL, fontB, stampFn } from './print.js';
import { lerp, clamp, mulberry, ss, eio } from '/core/lib.js';
import { LW, LT, ell, q } from './kit.js';
import { CAST, drawCourier } from './cast.js';
import { Q } from './story.js';
import { topBand, bottomBands, cloud, sun, bamboo, banyan, dinh, yardGround, mat, tray, steamAt, scrollRoll, letterBox, fence } from './common.js';

const NL = 'danNonLa', QT = 'danQuaiThao', BH = 'beHaiBui';
const bob = (i, P) => [0, -3, -1][(P + i) % 3];
const person = (k, kind, x, y, s, dir, i, P, still = false) => CAST[kind].draw(k, x, y + (still ? 0 : bob(i, P)), s, dir);
const lin = (t, a, b, v0, v1) => lerp(v0, v1, clamp((t - a) / (b - a)));
const rev = (t, [a, b]) => clamp((t - a) / (b - a));

// a row of bush scallops (hedge) between two lanes; gaps = [[x0,x1],...] left open
function hedgeRow(k, y, gaps = [], x0 = 70, x1 = 1020, seed = 1) {
  const { shape, cut } = k, R = mulberry(seed);
  for (let x = x0; x < x1; x += 44) {
    if (gaps.some(([a, b]) => x > a - 10 && x < b + 10)) continue;
    shape(ell(x, y + 30, 30, 28, 12), 'G', { w: LT + 1 }); cut('G', q([x - 14, y + 38], [x, y + 22], [x + 14, y + 38], 4), 2.8);
    if (R() < .3) bamboo(k, x + 8, y + 66, y - 14, (R() - .5) * 18, 11, 100 + (x | 0), false);
  }
}

// ───────────────────────────── B1: the queue ─────────────────────────────
const TIER = [
  { y: 660, dir: -1, xs: [860, 752, 648, 548, 452], kinds: [NL, QT, BH, NL, QT] },
  { y: 950, dir: 1, xs: [150, 270, 392, 512, 640], kinds: [QT, NL, BH, NL, QT] },
  { y: 1240, dir: -1, xs: [850, 730, 610, 490, 372], kinds: [NL, QT, NL, BH, QT] },
];
export const queue = {
  id: 'queue',
  bg(k) {
    const { shape, rect, stroke, cut, cutDot, dot } = k;
    topBand(k); bottomBands(k);
    // each tier: a yellow strip of ground with grass ticks; below it the bamboo palisade that closes the lane
    [660, 950, 1240].forEach((y, i) => {
      rect(FR.x0 - 6, y - 14, FR.x1 + 6, y + 28, 'Y', { w: LW - 1 });
      const R = mulberry(40 + i); for (let j = 0; j < 22; j++) { const x = 80 + R() * 880; cut('Y', [[x, y - 2 + R() * 30], [x + 20 + R() * 24, y + R() * 26]], 3); }
    });
    yardGround(k, 1338, 1566, 7);
    fence(k, 694, 758, 62, 1022, [[790, 1010]], 1);       // opening on the right: tier 2 -> tier 1
    fence(k, 984, 1048, 62, 1022, [[30, 280]], 2);        // opening on the left: tier 3 -> tier 2
    fence(k, 1274, 1338, 62, 1022, [], 3);
    // the elder's gate (top-left): a small roofed doorway, two red posts, a dark door
    rect(94, 520, 304, 664, 'K', { w: LW - 1 });
    [100, 298].forEach(x => rect(x - 12, 512, x + 12, 664, 'R', { w: LT + 1 }));
    shape([[40, 520], [112, 434], [288, 434], [360, 520], [334, 528], [70, 528]], 'G', { w: LW, sharp: true });
    for (let r = 0; r < 3; r++) for (let i = 0; i < 9; i++) { const x = 100 + i * 24 + (r % 2) * 12, y = 458 + r * 20; cut('G', q([x - 9, y + 4], [x, y - 6], [x + 9, y + 4], 4), 2.6); }
    rect(120, 500, 280, 520, 'Y', { w: LT + 1 });
    for (let i = 0; i < 5; i++) cutDot('Y', 140 + i * 30, 510, 4);
  },
  dyn(k, t, P) {
    CAST.cuBaSeated.draw(k, 200, 664, .36, 1);
    TIER.forEach((tr, ti) => {
      for (let n = tr.xs.length - 1; n >= 0; n--) {   // draw the far end of the queue first
        let x = tr.xs[n];
        const step = (n % 2 === 1 && t >= 1.0 ? 1 : 0) + (n % 2 === 0 && n > 0 && t >= 1.7 ? 1 : 0);   // a few people shuffle one step toward the gate
        x += tr.dir * 9 * step;
        person(k, tr.kinds[n], x, tr.y + (n % 2) * 4, .44, tr.dir, n + ti, P);
      }
    });
  },
  cam(t) { const u = eio(clamp((t - .7) / 1.8)); return { s: lerp(1, 1.05, u), fx: lerp(540, 460, u), fy: lerp(960, 930, u) }; },
};

// ───────────────────────────── B2–B4: the elder's yard ─────────────────────────────
const Q4 = [NL, QT, BH, NL, QT, NL, BH];   // queue of B4, closest to the elder first
export const yard = {
  id: 'yard',
  bg(k) {
    topBand(k); bottomBands(k);
    cloud(k, 210, 600, 1); cloud(k, 470, 700, .7);
    sun(k, 840, 600, 74, 0);
    bamboo(k, 980, 1046, 640, 26, 22, 1); bamboo(k, 1018, 1046, 700, 10, 18, 2); bamboo(k, 940, 1046, 760, 36, 16, 3);
    bamboo(k, 470, 1046, 790, -34, 18, 4); bamboo(k, 430, 1046, 840, -20, 14, 5);
    banyan(k, 0); dinh(k); yardGround(k, 1070, 1566, 2026);
    mat(k, 570);
  },
  dyn(k, t, P) {
    const steamOn = t < 13.14;
    // who is where
    const A = t < Q.turnToB ? 330 : t < 11.0 ? lin(t, 7.6, 10.4, 330, -70) : null;
    const dir = t < Q.turnToB ? -1 : t < 13.14 ? (t < 10.6 ? 1 : t < 12.0 ? -1 : 1) : (Math.floor(t * 2) % 2 ? 1 : -1);
    // B: waits at the right until the elder turns, then leaves to the right
    const Bx = t < 9.4 ? 900 : t < 12.0 ? lin(t, 9.4, 11.8, 900, 1240) : null;
    if (Bx !== null && t > 2.5) person(k, QT, Bx, 1306, .84, t < 9.4 ? -1 : 1, 1, P, t < 9.4);
    // the next person walks in from the left in B3 and then heads the queue of B4
    const D = t < 11.2 ? null : t < 12.8 ? lin(t, 11.2, 12.8, -60, 400) : 400;
    // queue of B4 (appears one by one)
    if (t >= 13.14) for (let i = Q4.length - 1; i >= 1; i--) { const tt = 13.14 + i * .38; if (t >= tt) person(k, Q4[i], 400 - i * 62, 1310 + (i % 2) * 5, .8, 1, i, P, true); }
    if (D !== null) person(k, Q4[0], D, 1308, .8, 1, 0, P, t >= 12.8);
    if (A !== null && t > 2.5) person(k, NL, A, 1306, .86, t < Q.turnToB ? 1 : -1, 2, P, t < 7.6);
    tray(k, 745, 1276, P, steamOn);
    // the elder
    k.opt = {};
    CAST.cuBaSeated.draw(k, 560, 1296, 1, dir);
    if (steamOn) k.at(560, 1296, 1, dir, () => steamAt(k, 776, 1166, P, 1), 700, 1296);
    // the whispered message: little arcs between the speaker and the ear
    const { stroke } = k;
    if (t >= Q.whisperA[0] && t < Q.whisperA[1]) for (let i = 0; i < 3; i++) { const o = ((P + i) % 3) * 8; stroke(q([408 + o, 1052 - i * 12], [440 + o, 1036 - i * 12], [466 + o, 1044 - i * 12], 5), LT, { taper: [.2, .6] }); }
    if (t >= Q.turnToB && t < 9.2) for (let i = 0; i < 3; i++) { const o = ((P + i) % 3) * 9; stroke(q([650 + o, 1048 - i * 12], [686 + o, 1036 - i * 12], [718 + o, 1048 - i * 12], 5), LT, { taper: [.2, .6] }); }
    // the work piles up (B4): two paper scrolls, dusty
    if (t >= Q.scrolls) { scrollRoll(k, 840, 1296, 'wave', true, P); scrollRoll(k, 888, 1296, 'ear', true, P); }
  },
  cam(t) {
    if (t < 5.0) return { s: 1, fx: 540, fy: 960 };
    if (t < 9.3) { const u = eio(clamp((t - 5) / 4.2)); return { s: lerp(1, 1.08, u), fx: lerp(540, 580, u), fy: lerp(960, 1040, u) }; }
    if (t < 13.0) { const u = eio(clamp((t - 9.3) / 3.7)); return { s: lerp(1.08, 1.04, u), fx: 580, fy: lerp(1040, 1010, u) }; }
    const u = eio(clamp((t - 13) / 4.4)); return { s: lerp(1.04, 1, u), fx: lerp(580, 540, u), fy: lerp(1010, 960, u) };
  },
  tags(c, t) {   // labels of the two scrolls (drawn on the sheet, so they follow the camera)
    if (t < Q.scrollLabels || t >= Q.wash45[0]) return;
    const slip = (text, cx, cy) => { c.save(); c.font = fontB(44, 700); const w = c.measureText(text).width + 50, h = 66; c.fillStyle = PAL.slip; c.fillRect(cx - w / 2, cy - h / 2, w, h); c.strokeStyle = PAL.K; c.lineWidth = 4; c.strokeRect(cx - w / 2, cy - h / 2, w, h); c.lineWidth = 1.5; c.strokeRect(cx - w / 2 + 5, cy - h / 2 + 5, w - 10, h - 10); c.fillStyle = PAL.K; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, cx, cy + 2); c.restore(); };
    stampFn(c, x => { slip('Việc đê', 790, 1090); slip('Việc mùa', 800, 1160); }, rev(t, [Q.scrollLabels, Q.scrollLabels + .3]), [4, -4]);
  },
};

// ───────────────────────────── B5: three strips ─────────────────────────────
const PANEL = [[90, 440, 990, 716], [90, 726, 990, 1018], [90, 1028, 990, 1318]];
const CROWD = (() => {   // 14 villagers around the elder, nearest first; fixed seed
  const R = mulberry(5), kinds = [NL, QT, BH], out = [];
  for (let i = 0; i < 14; i++) { const side = i % 2 ? 1 : -1, rank = (i >> 1); out.push({ side, kind: kinds[(i + Math.floor(R() * 3)) % 3], x: 540 + side * (118 + rank * 56 + R() * 12), y: 990 + ((rank * 7) % 3) * 12 - 12, s: .5 - (rank % 2) * .04, i }); }
  out.push({ side: -1, kind: QT, x: 478, y: 1016, s: .5, i: 14 }, { side: 1, kind: NL, x: 604, y: 1016, s: .5, i: 15 });   // two in front, overlapping the elder
  return out.slice(0, 14);
})();
export const strips = {
  id: 'strips',
  bg(k) {
    const { shape, rect, stroke, cut, cutDot, dot } = k;
    topBand(k); bottomBands(k);
    PANEL.forEach(([x0, y0, x1, y1]) => rect(x0, y0, x1, y1, null, { w: LW }));
    // strip 1: market (stall with awning, baskets) — ground strip
    rect(94, 672, 986, 712, 'Y', { w: LT + 1 }); for (let i = 0; i < 14; i++) cut('Y', [[110 + i * 62, 684 + (i % 3) * 8], [140 + i * 62, 686 + (i % 3) * 8]], 3);
    [540, 760].forEach(x => stroke([[x, 520], [x, 672]], LW - 1));
    rect(500, 612, 800, 636, 'R', { w: LT + 2 });
    shape([[490, 520], [810, 520], [830, 468], [470, 468]], 'G', { w: LW, sharp: true });
    for (let i = 0; i < 8; i++) cut('G', [[500 + i * 40, 474], [496 + i * 40, 518]], 3);
    for (let i = 0; i < 8; i++) shape(ell(504 + i * 40, 524, 20, 12, 8), i % 2 ? 'R' : 'Y', { w: LT });
    [[560, 'Y'], [650, 'Y'], [740, 'Y']].forEach(([x, f]) => { shape(ell(x, 598, 38, 24, 12), f, { w: LT + 1 }); cut(f, [[x - 34, 598], [x + 34, 598]], 2.4); shape(q([x - 30, 590], [x, 560], [x + 30, 590], 8), null, { w: LT }); for (let j = 0; j < 4; j++) dot('K', x - 18 + j * 12, 580 + (j % 2) * 6, 2.2); });
    // strip 2: the elder's yard — low hedge behind the crowd, ground strip
    rect(94, 978, 986, 1014, 'Y', { w: LT + 1 }); for (let i = 0; i < 14; i++) cut('Y', [[110 + i * 62, 990 + (i % 3) * 7], [140 + i * 62, 992 + (i % 3) * 7]], 3);
    // the blocked line: dotted from strip 1 down to the elder, and a bar that stops it
    for (let i = 0; i < 9; i++) { const u = i / 9; const x = lerp(390, 520, u), y = lerp(636, 770, u) + Math.sin(u * 3) * 4; dot('K', x, y, 5); }
    rect(498, 776, 592, 792, 'K', { w: LT, sharp: true });
    // strip 3: the cold forge
    rect(94, 1276, 986, 1314, 'Y', { w: LT + 1 }); for (let i = 0; i < 14; i++) cut('Y', [[110 + i * 62, 1288 + (i % 3) * 7], [140 + i * 62, 1290 + (i % 3) * 7]], 3);
    shape([[650, 1290], [650, 1130], [704, 1082], [846, 1082], [900, 1130], [900, 1290]], 'R', { w: LW, sharp: true });
    for (let r = 0; r < 5; r++) for (let i = 0; i < 6; i++) cut('R', [[664 + i * 40 + (r % 2) * 20, 1112 + r * 36], [664 + i * 40 + (r % 2) * 20 + 30, 1112 + r * 36]], 2.6);
    shape([[706, 1290], [706, 1196], [730, 1168], [820, 1168], [844, 1196], [844, 1290]], 'K', { w: LT + 2, sharp: true });
    shape(ell(775, 1280, 40, 8, 10), null, { w: LT });                 // a heap of cold ash
    rect(840, 1042, 884, 1090, 'R', { w: LT + 2 });                       // chimney, no smoke
    shape([[512, 1244], [608, 1244], [588, 1266], [576, 1292], [544, 1292], [532, 1266]], 'K', { w: LW - 2, sharp: true }); cut('K', [[524, 1252], [596, 1252]], 3);
    stroke([[610, 1288], [660, 1272]], LW);                              // the hammer, put down
    shape([[640, 1262], [666, 1262], [666, 1288], [640, 1288]], 'K', { w: LT, sharp: true });
  },
  dyn(k, t, P) {
    const { shape, stroke } = k;
    // strip 1: Bà Hai waits; the sun climbs (12 fps)
    const u = ss(rev(t, Q.sunRise)), sx = lerp(900, 880, u), sy = lerp(640, 504, u);
    sun(k, sx, sy, 36, P);
    CAST.baHai.draw(k, 300, 692 + (P === 1 ? -2 : 0), .56, t >= 21.34 && P === 2 ? -1 : 1);
    // strip 2: the crowd around the elder; they open up in turn (17.7-19.0), then turn toward him
    CAST.cuBaSeated.draw(k, 540, 1000, .45, 1);
    const n = Math.floor(clamp((t - 17.7) / 1.3) * 14 + .0001);
    const toward = t >= Q.crowdTurn;
    CROWD.filter(c => c.i < n).sort((a, b) => a.y - b.y || Math.abs(b.x - 540) - Math.abs(a.x - 540)).forEach(c => person(k, c.kind, c.x, c.y, c.s, toward ? -c.side : c.side, c.i, P, false));
    // the letter waiting at the bar (blinks at "tin chưa tới")
    const blink = t >= Q.letterBlink[0] && t < Q.letterBlink[1] && P === 1;
    if (!blink) letterBox(k, 546, 752, -.12, 1.25);
    // strip 3: Bác Thiết, arms folded; he turns his head when the narration reaches him (a small shift of the whole figure)
    CAST.bacThietSit.draw(k, 330, 1292, .6, 1);
  },
  cam(t) { const u = eio(clamp((t - 17.7) / 7.3)); return { s: lerp(1, 1.03, u), fx: 540, fy: 960 }; },
};

// ───────────────────────────── B6 / B13: the yard with five lanes ─────────────────────────────
const XT = [170, 355, 540, 725, 910], XB = [300, 420, 540, 660, 780], IDS = ['cam', 'quyt', 'dua', 'mit', 'na'];
const laneX = (i, y) => lerp(XT[i], XB[i], clamp((y - 706) / 354));
export const lanes = {
  id: 'lanes',
  bg(k) {
    const { shape, rect, stroke, cut, dot, cutDot } = k;
    topBand(k); bottomBands(k);
    cloud(k, 250, 560, .8); cloud(k, 720, 520, .6);
    sun(k, 880, 600, 56, 0);
    yardGround(k, 700, 1566, 99);
    fence(k, 636, 706, 60, 1030, XT.map(x => [x - 44, x + 44]), 5);   // the back wall, with five gates
    // five lanes (bare paper), each leading from a gate down into the yard
    XT.forEach((xt, i) => {
      shape([[xt - 44, 706], [xt + 44, 706], [XB[i] + 20, 1060], [XB[i] - 20, 1060]], null, { w: LW - 1, sharp: true });
      for (let j = 0; j < 3; j++) { const y = 790 + j * 100, x = laneX(i, y); cut('Y', [[x - 7, y], [x + 7, y + 3]], 3); }
    });
  },
  dyn(k, t, P) {
    k.opt = {};
    const B13 = t > 60;
    if (!B13) {
      // B6: the elder strokes his beard with a scroll in the other hand
      k.opt = { stroke: [0, 1, 2, 1][Math.floor(t * 4) % 4] * (t < Q.stroke[1] + 1.5 ? 1 : 0), scroll: t >= 26.2 };
      CAST.cuBa.draw(k, 250, 1292, 1.0, 1);
      k.opt = {};
      // the five couriers appear one after another, line up, then each runs up its own lane
      IDS.forEach((id, i) => {
        const t0 = Q.couriersIn + i * .15; if (t < t0) return;
        const run = clamp((t - Q.couriersRun[0] - i * .05) / (Q.couriersRun[1] - Q.couriersRun[0]));
        if (run >= 1) return;
        const xs = 460 + i * 108, ys = 1300 + (i % 2) * 6;
        let x, y; if (run < .35) { const u = run / .35; x = lerp(xs, XB[i], u); y = lerp(ys, 1060, u); } else { const u = (run - .35) / .65; y = lerp(1060, 730, u); x = laneX(i, y); }
        drawCourier(id, k, x, y + bob(i, P), lerp(.86, .45, run), XT[i] < 540 ? -1 : 1, run > 0 ? 'run' : (id === 'cam' ? 'stand' : undefined));
      });
    } else {
      // B13: the closing cartouche covers y > 1030, so everything lives above it
      k.opt = { scroll: true };
      CAST.cuBa.draw(k, 125, 1010, .68, 1);
      k.opt = {};
      const w = Math.floor(t * 2) % 4;
      person(k, NL, 110 + w * 6, 800, .26, 1, 0, P);
      person(k, QT, 990 - w * 6, 850, .26, -1, 1, P);
      person(k, BH, 640, 780 + (P ? 1 : 0), .3, 1, 2, P);
      IDS.forEach((id, i) => { const y = 930 + (i % 2) * 36; drawCourier(id, k, laneX(i, y), y + bob(i, P), .5, XT[i] < 540 ? 1 : -1, 'stand'); });
    }
  },
  cam(t) { const B13 = t > 60; if (B13) return { s: 1, fx: 540, fy: 960 }; const u = clamp((t - 25.34) / 7.3); return { s: lerp(1, 1.04, u), fx: lerp(540, 480, u), fy: 960 }; },
};

// ───────────────────────────── B14: teaser — Cam buried in letters ─────────────────────────────
const FALL = (() => { const R = mulberry(14), a = []; for (let i = 0; i < 26; i++) a.push({ ts: Q.lettersFall[0] + i * .085, x: 560 + (R() - .5) * 420, land: i < 6 ? 1010 + R() * 120 : 1240 + R() * 80, rot: (R() - .5) * 1.2, s: 1.15 + R() * .5 }); return a; })();
export const teaser = {
  id: 'teaser',
  bg(k) {
    topBand(k); bottomBands(k);
    cloud(k, 640, 580, .8);
    sun(k, 880, 560, 52, 0);
    bamboo(k, 960, 1060, 640, 20, 20, 21); bamboo(k, 1010, 1060, 720, 8, 16, 22); bamboo(k, 600, 1060, 800, -20, 14, 23);
    banyan(k, 0, 40, 190, 1);
    yardGround(k, 1070, 1566, 31);
  },
  dyn(k, t, P) {
    // the four others rest under the tree
    [['quyt', 150], ['dua', 262], ['mit', 372], ['na', 470]].forEach(([id, x], i) => drawCourier(id, k, x, 1296 + [0, 0, 0, 0][i] + (P === i % 3 ? -2 : 0), .98, i < 2 ? 1 : -1, 'sit'));
    // Cam in the middle, running on the spot
    drawCourier('cam', k, 720, 1300 + bob(0, P), 1.12, -1, 'run');
    // letters rain down and pile up on and around him
    FALL.forEach((f, i) => {
      if (t < f.ts) return;
      const u = clamp((t - f.ts) / .75), y = lerp(430, f.land, u * u);
      letterBox(k, f.x, y, f.rot + (u < 1 ? u * 2 : 0), f.s);
    });
  },
  cam(t) { const u = eio(clamp((t - 72.46) / 2.5)); return { s: lerp(1, 1.05, u), fx: 560, fy: lerp(960, 1040, u) }; },
};

export const FRONT = { queue, yard, strips, lanes, teaser };
