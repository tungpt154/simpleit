// Front sheets (the village prints) of ds08 "Cả làng gửi lại cùng một lúc". Each scene = { id, bg(k), dyn(k, t, P), cam(t), tags(c, t)? }.
//   bg  : drawn once into raw colour blocks (cached); dyn: drawn every 8 fps step over a copy of bg.   t is already quantised to 1/8 s; P = step % 3.
//   tags: drawn onto the finished sheet every frame (12 fps water and the floating bamboo).
// Sheets: C the bamboo bridge (B1-B5 and B12: whole / sagging / broken / patched, the crowd) · S the village yard (B6: the rule board) · O the closing room (B13: ông Lành, the lamp, the one thick ledger).
import { lerp, clamp, ss, eio } from '/core/lib.js';
import { LW, LT, ell, q } from './kit.js';
import { FR, PAL } from './print.js';
import { CAST, drawCourier } from './cast.js';
import { Q, TXT } from './story.js';
import { topBand, bottomBands, letterBox } from './common.js';
import { reveal } from './props.js';
import { ground5 } from './props5.js';
import { stampMark, dottedRect } from './props6.js';
import { banyanInk } from './props7.js';
import { BR, deckY, bridge, barrier, banks, earth, farBand, riverInk, letterPile, lotJar, lotRoll, waitBar, dashBar, ruleBoard, BOARD, cell, lampInk, thickBook, slimArrow } from './props8.js';

const rev = (t, [a, b]) => clamp((t - a) / (b - a));
const push = (a, b, s0, s1, fx = 540, fy = 960, fy1 = fy, fx1 = fx) => t => { const u = eio(clamp((t - a) / (b - a))); return { s: lerp(s0, s1, u), fx: lerp(fx, fx1, u), fy: lerp(fy, fy1, u) }; };
const stepVal = (t, arr, d = 0) => arr.reduce((v, [a, x]) => t >= a ? x : v, d);
const bob = P => [0, -2, 0][P % 3];

// ───────────────────────────── the people on the bridge ─────────────────────────────
// every figure is about 340 px tall on the deck (storyboard): scale per kind
const SC = { dan: .79, quyt: 1.10, mit: 1.05, na: 1.22, dua: 1.19, cam: 1.16 };
function person(k, kind, x, y, dir, P, pose = 'stand') {
  if (kind === 'dan') CAST.danNonLa.draw(k, x, y + bob(P), SC.dan, dir);
  else drawCourier(kind, k, x, y + bob(P), SC[kind], dir, pose);
}
// a group of people: { tIn, x, kind, dir, dy | y }
const grp = (tIn, list) => list.map(([x, kind, dir, dy, fy]) => ({ tIn, x, kind, dir, dy: dy || 0, fy }));
// B1: the crowd pours onto the bridge from both banks in three waves (nobody red within 150 px of Cam's scarf at x 210: left of x 360 only couriers without red)
const CROWD1 = [
  ...grp(0, [[430, 'dan', 1, 0], [520, 'quyt', 1, 8], [650, 'dan', -1, 0], [770, 'na', -1, 6]]),
  ...grp(Q.wave1, [[370, 'mit', 1, 0], [470, 'dan', 1, 12], [580, 'dan', -1, 10], [700, 'dua', -1, 6], [810, 'dan', -1, 0], [860, 'mit', -1, 10]]),
  ...grp(Q.wave2, [[400, 'na', 1, 6], [500, 'quyt', 1, -6], [560, 'dan', 1, 0], [660, 'dan', -1, 12], [740, 'quyt', -1, -6], [840, 'dan', -1, -4]]),
  ...grp(Q.wave3, [[350, 'quyt', 1, 12], [610, 'mit', 1, -8], [690, 'dan', -1, -8], [780, 'na', -1, -6]]),
];
// B4: the couriers crowd the left head of the broken bridge (x <= 330 on the flat deck, a few on the bank slope)
const CROWD4 = [
  ...grp(0, [[320, 'dan', 1, 0], [250, 'mit', 1, 8], [180, 'na', 1, -4], [290, 'quyt', 1, -8], [130, 'dan', 1, 0, 980]]),
  ...grp(Q.crowd4[0], [[300, 'quyt', 1, 4], [215, 'dan', 1, 12], [345, 'na', 1, 6], [105, 'mit', 1, 0, 1010], [160, 'dan', 1, 6]]),
  ...grp(Q.crowd4[1], [[240, 'dan', 1, -8], [330, 'dua', 1, -12], [275, 'mit', 1, 16], [135, 'na', 1, 0, 950], [195, 'quyt', 1, 14], [310, 'dan', 1, 16]]),
];
// B5: the same people wait at the head; three waves of eager ones run onto the deck, the bridge sinks under them
const CROWD5 = [
  ...grp(0, [[320, 'dan', 1, 0], [250, 'mit', 1, 8], [180, 'na', 1, -4], [290, 'quyt', 1, -8], [130, 'dan', 1, 0, 980], [215, 'dan', 1, 12], [105, 'quyt', 1, 0, 1010], [160, 'dan', 1, 6]]),
  ...grp(Q.crowd5[0], [[400, 'quyt', 1, 0], [470, 'dan', 1, 8], [360, 'mit', 1, 10], [440, 'na', 1, -6]]),
  ...grp(Q.crowd5[1], [[500, 'dan', 1, 6], [415, 'dan', 1, 14], [380, 'quyt', 1, -4], [480, 'mit', 1, -8]]),
  ...grp(Q.crowd5[2], [[345, 'na', 1, 14], [455, 'dan', 1, -10], [510, 'quyt', 1, 14], [395, 'dan', 1, 18]]),
];
function crowd(k, list, t, P, sag) {
  const vis = list.filter(m => t >= m.tIn).map(m => ({ ...m, y: m.fy ?? deckY(m.x, sag) + m.dy }));
  vis.sort((a, b) => a.y - b.y || a.x - b.x);
  vis.forEach(m => {
    const r = rev(t, [m.tIn, m.tIn + .25]), draw = () => person(k, m.kind, m.x, m.y, m.dir, P + Math.round(m.x / 50));
    if (r >= 1) draw(); else reveal(k, [m.x - 140, m.y - 400, m.x + 140, m.y + 40], r, draw);
  });
}
function fly(t, [t0, t1], a, b, fn, arc = 60) {
  const u = rev(t, [t0, t1]); if (u <= 0 || u >= 1) return false;
  fn(lerp(a[0], b[0], u), lerp(a[1], b[1], u) - Math.sin(u * Math.PI) * arc, u); return true;
}
// the state of the bridge at time t
function bridgeState(t) {
  if (t < Q.breakAt[0]) return { state: 'whole', sag: t < 2.5 ? stepVal(t, Q.sagB1) : 0 };
  if (t < Q.patch[0]) return { state: 'broken', drop: t < Q.breakAt[1] ? .35 : t < Q.breakAt[2] ? .7 : 1 };
  if (t < Q.patch[2]) return { state: 'broken', drop: 1, step: t < Q.patch[1] ? 1 : 2 };
  if (t < 30) return { state: 'patched', sag: stepVal(t, Q.sagB5) };
  return { state: 'patched', sag: 0 };
}

// ───────────────────────────── C: the bridge (B1-B5, B12) ─────────────────────────────
const CAMX = 230;
const WALK12 = [['quyt', 80], ['cam', 240], ['mit', 440], ['dua', 650], ['na', 830]];     // B12: left to right, 160-210 px apart; Cam and Dừa 410 apart
export const C = {
  id: 'C',
  bg(k) {
    topBand(k); bottomBands(k);
    farBand(k); banks(k); riverInk(k); earth(k);
  },
  dyn(k, t, P) {
    const bs = bridgeState(t), sag = bs.sag || 0;
    bridge(k, bs);
    if (t >= Q.barrier[0] && t < 30) barrier(k, t < Q.barrier[1] ? 1 : t < Q.barrier[2] ? 2 : 3, sag);
    // the lashings of the repair, tied by a villager standing at the break (B5)
    if (t >= 16.5 && t < 30) {
      const step = t >= Q.patch[2] ? 3 : t >= Q.patch[1] ? 2 : t >= Q.patch[0] ? 1 : 0;
      if (step > 0 && step < 3) person(k, 'dan', 338, 895, 1, P);
    }
    if (t < 2.62) {                                           // B1
      crowd(k, CROWD1, t, P, sag);
      drawCourier('cam', k, lerp(150, 215, rev(t, [0, 2.4])), 1182 + bob(P), 1.33, 1, 'run');
    } else if (t < 9.0) {                                     // B2: the rule
      // three people cross, one by one (thin traffic: the opposite of B1)
      ['quyt', 'mit', 'na'].forEach((kind, i) => {
        const u = rev(t, Q.cross[i]); if (u <= 0 || u >= 1) return;
        drawCourier(kind, k, lerp(90, 930, u), BR.deck + 4 + bob(P + i), SC[kind], 1, 'run');
      });
      const x = CAMX, run = t >= Q.camTurn;
      drawCourier('cam', k, x, 1182 + bob(P), 1.33, 1, run ? 'run' : 'hold');
      // the old receipt (the round red seal of ep. 6) peeks out of her bag, well below her head
      if (t >= 2.9) { stampMark(k, x + 34, 1092, 14); }
      if (t >= Q.recvDot && (Math.floor(t * 8) % 2 === 0 || t < Q.chip[1] + .2)) dottedRect(k, 360, 1060, 470, 1150, 13, 2.8, 0);
      fly(t, Q.letter2, [x + 40, 1096], [x - 92, 1020], (lx, ly) => letterBox(k, lx, ly, -.2, 1.3), 70);
      if (t >= Q.letter2[1]) letterBox(k, x - 92, 1020, -.2, 1.3);
    } else if (t < 12.0) {                                    // B3: broken; Cam looks at the gap; the letters pile up at the bank edge
      drawCourier('cam', k, CAMX, 1182 + bob(P), 1.33, 1, 'hold');
      const n = Math.min(6, Math.floor(rev(t, [Q.pileIn[0], Q.pileIn[0] + .9]) * 6.99));
      if (t >= Q.pileIn[0]) reveal(k, [280, 1050, 460, 1190], rev(t, Q.pileIn), () => letterPile(k, 360, 1176, Math.max(n, 3), 1.2));
      if (t >= Q.recvDot3 && Math.floor(t * 8) % 2 === 0) dottedRect(k, 700, 700, 860, 840, 15, 3, 0);
      else if (t >= Q.recvDot3) dottedRect(k, 700, 700, 860, 840, 15, 3, 1);
    } else if (t < 16.3) {                                    // B4: the head of the bridge, ever more people; bà Hai and chú Tào hand over new letters
      crowd(k, CROWD4, t, P, 0);
      CAST.baHai.draw(k, 100, 1172 + bob(P), .82, 1); CAST.chuTao.draw(k, 310, 1176 + bob(P + 1), .85, 1);
      Q.pass4.forEach(([a, b], i) => {
        fly(t, [a, b], [i ? 330 : 150, 1000], [i ? 300 : 260, 900], (lx, ly) => letterBox(k, lx, ly, -.3, 1.3), 80);
        fly(t, [a + .25, b + .15], [i ? 330 : 150, 1000], [i ? 230 : 330, 880], (lx, ly) => letterBox(k, lx, ly, .2, 1.3), 80);
      });
    } else if (t < 22) {                                      // B5: patched, the rush, the sign
      crowd(k, CROWD5, t, P, sag);
    } else if (t > 60) {                                      // B12: calm, one way, evenly spaced
      WALK12.forEach(([kind, x0]) => {
        const x = x0 + 44 * (t - 68.50);
        drawCourier(kind, k, x, BR.deck + 4 + bob(P + Math.round(x0 / 60)), SC[kind], 1, 'stand');
      });
    }
  },
  tags(c, t) {      // the river: teal ripples at 12 fps; the broken bamboo floats in the gap
    const st = Math.floor(t * 12 + 1e-6), XS = [210, 480, 750];
    const xl = y => 118 + (y - 878) / 302 * 144, xr = y => 920 - (y - 878) / 302 * 130;
    c.save(); c.strokeStyle = PAL.G; c.lineWidth = 3.8; c.lineCap = 'round'; c.globalAlpha = .95;
    for (let r = 0; r < 8; r++) for (let i = 0; i < 7; i++) {
      const ph = (st + r * 3 + i) % 9, x = 270 + i * 88 + ((st + r * 4) % 9) * 3 + (r % 2) * 40, y = 1030 + r * 20;
      if (y > 1168 || x < xl(y) + 30 || x + 30 > xr(y) || XS.some(sx => Math.abs(x + 15 - sx) < 62)) continue;
      c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 14, y - 5 - (ph % 3), x + 30, y); c.stroke();
    }
    c.restore();
    const broken = (t >= Q.breakAt[0] && t < Q.patch[0]) || (t >= Q.patch[0] && t < Q.patch[2]);
    if (broken && t < 22) {
      c.save(); c.strokeStyle = PAL.K; c.fillStyle = PAL.G; c.lineWidth = 4.2; c.lineJoin = 'round';
      [[505, 1086, .3, 90], [560, 1128, -.12, 70], [470, 1146, .12, 60]].forEach(([x, y, a, L], i) => {
        const dy = [0, 2, -2, 1][(st + i * 2) % 4]; c.save(); c.translate(x, y + dy); c.rotate(a); c.beginPath(); c.rect(-L / 2, -7, L, 14); c.fill(); c.stroke();
        c.beginPath(); c.moveTo(-L * .12, -7); c.lineTo(-L * .12, 7); c.stroke(); c.restore();
      });
      c.lineWidth = 3; c.globalAlpha = .8;
      [[500, 1062, 34], [570, 1146, 30]].forEach(([x, y, w], i) => { const ph = (st + i * 4) % 8; c.beginPath(); c.ellipse(x, y, w + ph * 2.5, (w + ph * 2.5) * .26, 0, 0, 7); c.stroke(); });
      c.restore();
    }
  },
  cam: t => {
    if (t < 2.5) return push(0, 2.5, 1.12, 1.08, 540, 960)(t);
    if (t < 9.05) return push(2.62, 8.78, 1.0, 1.03)(t);
    if (t < 12.2) return push(9.08, 11.96, 1.0, 1.04)(t);
    if (t < 16.3) return push(12.26, 16.18, 1.08, 1.1, 470, 960)(t);
    if (t < 22) return push(16.48, 21.36, 1.0, 1.03)(t);
    return push(68.38, 72.02, 1.0, 1.02, 540, 1060)(t);    // B12: the sheet sits 100 px higher so that the cartouche has the lower part
  },
};

// ───────────────────────────── S: the village yard — cụ Bá sets the new rule on the board (B6) ─────────────────────────────
const BAR_Y = [514, 554, 594], BAR_L = [56, 112, 224], BAR_T = [Q.bar1, Q.bar2, Q.bar3];
const MINI = [{ y: 650, base: 30, ext: 90, t: Q.ext1 }, { y: 686, base: 60, ext: 30, t: Q.ext2 }, { y: 722, base: 120, ext: 60, t: Q.ext3 }];
const CX5 = [450, 545, 640, 735, 830];
const SUNARC = u => [70 + u * 260, 640 - Math.sin(u * Math.PI) * 88];
export const S = {
  id: 'S',
  bg(k) {
    topBand(k); bottomBands(k); ground5(k, 33);
    banyanInk(k, 120, 1190, .85);
    ruleBoard(k);
    for (let i = 0; i <= 30; i++) { const [x, y] = SUNARC(i / 30); k.dot('K', x, y + 22, 3); }      // the arc of the sun (dots)
  },
  dyn(k, t, P) {
    const sunU = t >= Q.sun2 ? .5 : t >= Q.sun1 ? .38 : .24, [sx, sy] = SUNARC(sunU);
    k.shape(ell(sx, sy, 24, 24, 16), 'Y', { w: LT + 1 });
    for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283 + P * .05, r1 = 32, r2 = (i + P) % 2 ? 42 : 48; k.stroke([[sx + Math.cos(a) * r1, sy + Math.sin(a) * r1], [sx + Math.cos(a) * r2, sy + Math.sin(a) * r2]], LT, { taper: [0, .5] }); }
    // row 1: three waiting bars, each twice as long as the one before
    BAR_T.forEach((w, i) => {
      const r = rev(t, w), fill = i === 2 && t >= Q.boldBar ? 'K' : 'G';
      reveal(k, [410, BAR_Y[i] - 10, 860, BAR_Y[i] + 36], r, () => waitBar(k, 420, BAR_Y[i], BAR_L[i], 24, fill, fill === 'K'));
    });
    // row 2: the jar of lots; one lot is pulled out; three small rows get a dashed extra of different lengths
    reveal(k, [410, 630, 540, 760], rev(t, Q.jarIn), () => lotJar(k, 468, 748, .9, { rolls: 3 }));
    if (t >= Q.lotPull[0] && t < Q.lotPull[1] + .3) { const u = rev(t, Q.lotPull); lotRoll(k, lerp(472, 520, u), lerp(662, 700, u) - Math.sin(u * Math.PI) * 18, -.5 + u * .6, 1); }
    MINI.forEach(m => reveal(k, [550, m.y - 12, 760, m.y + 34], rev(t, m.t), () => { waitBar(k, 560, m.y, m.base, 16, 'G'); dashBar(k, 560 + m.base + 8, 560 + m.base + 8 + m.ext, m.y + 1, 14); }));
    // row 3: five cells, filled one by one; the fifth is locked
    CX5.forEach((x, i) => { const on = t >= Q.cells[i]; cell(k, x, 820, 30, i === 4 && t >= Q.lockCell ? 'lock' : on ? 'full' : 'empty'); });
    // cụ Bá, in front of the banyan, a rolled paper in his hand
    reveal(k, [60, 740, 440, 1160], rev(t, Q.cuBaIn), () => {
      k.opt = { scroll: true, ...(t >= Q.jarIn[0] ? { point: true } : { stroke: Math.floor(t * 4) % 3 }) };
      CAST.cuBa.draw(k, 210, 1140 + bob(P), .9, 1); k.opt = {};
    });
    // Mít (the courier) and bà Hai (the sender) under the board
    const slow = t >= Q.slow[0] && t < Q.slow[1], mx = slow ? lerp(560, 584, rev(t, Q.slow)) : t >= Q.slow[1] ? 584 : 560;
    const pose = t >= Q.lotPull[0] && t < Q.lotPull[1] ? 'wave' : 'hold';
    drawCourier('mit', k, mx, 1186 + (slow ? [0, -3, -1][P % 3] : bob(P)), .9, 1, pose);
    k.opt = {}; CAST.baHai.draw(k, 735, 1186 + bob(P + 1), .66, -1);
    // the letter goes back to the sender, struck with a cross
    if (t >= Q.backLetter[0]) {
      const u = rev(t, Q.backLetter), lx = lerp(640, 690, ss(u));
      slimArrow(k, 600, 1030, 688, 1030, 8);
      letterBox(k, lx, 986, 0, 1.5);
      if (u > .3) { k.stroke([[lx - 22, 970], [lx + 22, 1002]], LT + 2); k.stroke([[lx + 22, 970], [lx - 22, 1002]], LT + 2); }
    }
  },
  cam: push(21.66, 31.60, 1.0, 1.02),
};

// ───────────────────────────── O: the closing room — ông Lành, the lamp, the one thick ledger (B13) ─────────────────────────────
const LANH = { cx: 360, by: 1170, s: 1.14 }, BOOK = { cx: 365, cy: 1010 };
export const O = {
  id: 'O',
  bg(k) {
    topBand(k); bottomBands(k); ground5(k, 51);
    // a plain room in ink: a beam, two posts, a low table; no yellow
    k.rect(100, 500, 900, 528, null, { w: LW });
    [100, 872].forEach(x => k.rect(x, 528, x + 28, 1190, null, { w: LT + 2 }));
    for (let i = 0; i < 7; i++) k.stroke([[130 + i * 112, 530], [130 + i * 112, 640]], LT - 1.4);
    k.rect(520, 1000, 880, 1022, null, { w: LW - 1 });
    [540, 840].forEach(x => k.rect(x, 1022, x + 20, 1186, 'K', { w: LT }));
    k.stroke([[560, 1100], [840, 1100]], LT);
  },
  dyn(k, t, P) {
    reveal(k, [160, 740, 520, 1190], rev(t, Q.lanhIn), () => { k.opt = {}; CAST.ongLanh.draw(k, LANH.cx, LANH.by + bob(P), LANH.s, 1); });
    if (t >= Q.lanhIn[0] + .15) {
      const bs = t >= Q.bump[1] ? 1.06 : t >= Q.bump[0] ? 1.03 : 1;
      reveal(k, [200, 860, 600, 1180], rev(t, [Q.lanhIn[0] + .15, Q.lanhIn[1] + .15]), () => {
        thickBook(k, BOOK.cx, BOOK.cy, bs);
        k.hand(BOOK.cx - 110 * bs, BOOK.cy + 96 * bs, 18); k.hand(BOOK.cx + 96 * bs, BOOK.cy + 100 * bs, 18);
        k.stroke([[520, 1100], [556, 940]], LT + 2); k.shape([[546, 946], [566, 940], [556, 904]], 'K', { w: LT, sharp: true });
      });
    }
    if (t >= Q.lampIn[0]) reveal(k, [540, 760, 760, 1010], rev(t, Q.lampIn), () => lampInk(k, 650, 1000, 1.1, P, true));
  },
  cam: push(72.32, 75.68, 1.0, 1.04, 540, 960, 930, 540),
};

export const FRONT = { C, S, O };
