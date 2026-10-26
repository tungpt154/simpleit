// Front sheets (the village prints) of ds04 "Hòm thư tràn". Each scene = { id, bg(k), dyn(k, t, P), cam(t), tags(c, t)? }.
//   bg  : drawn once into raw colour blocks (cached); dyn: drawn every 8 fps step over a copy of bg.   t is already quantised to 1/8 s; P = step % 3.
//   tags: drawn onto the finished sheet every frame (rain and ripples at 12 fps, plain strokes).
import { lerp, clamp, ss, eio } from '/core/lib.js';
import { LW, LT, ell, q } from './kit.js';
import { FR } from './print.js';
import { CAST, drawCourier } from './cast.js';
import { Q } from './story.js';
import { topBand, bottomBands, cloud, sun, bamboo, letterBox, steamAt } from './common.js';
import { reveal } from './props.js';
import { inbox, stake, signPole, bambooSign, oldTag, readDesk, wetLetter, puddle, rainStrokes, ripples, oilLamp, lantern, ground4, lane4, granary4, stall4, ferry4, BOX_RIM } from './props4.js';
import { TXT } from './story.js';

const DY = 100;   // the action sits 100 px lower than the first draft: everything after shift(k) is drawn in shifted coordinates
const shift = k => Object.values(k.L).forEach(c => c.translate(0, DY));
const bob = (i, P) => [0, -3, -1][(P + i) % 3];
const rev = (t, [a, b]) => clamp((t - a) / (b - a));
const ph = (t, a, b) => clamp((t - a) / (b - a));
const push = (a, b, s0, s1, fx = 540, fy = 960, fy1 = fy) => t => { const u = eio(clamp((t - a) / (b - a))); return { s: lerp(s0, s1, u), fx, fy: lerp(fy, fy1, u) }; };

const KHO = { x: 300, by: 1050, s: .93 };
const BOX = { x: 690, by: 1090, s: 1.4 };
const TAO = { x: 410, by: 1118, s: .78 };
const MOUTH = [BOX.x - 30, BOX.by + BOX_RIM * BOX.s - 4];         // where letters enter the box
const GY = 1118;                                                   // the ground line of the people
const RAIN_BOX = { x0: 70, y0: 450, x1: 1010, y1: 1330 };

function base(k, seed, { rainy = false, puddled = false } = {}) {
  topBand(k); bottomBands(k);
  ground4(k, 1060, 1566, seed);
  cloud(k, 360, 560, .8); if (rainy) cloud(k, 760, 520, .9);
  shift(k);
  bamboo(k, 1012, 960, 600, -12, 18, 61); bamboo(k, 66, 960, 640, 16, 18, 62);
  lane4(k, 1085, 1165);
  granary4(k, KHO.x, KHO.by, KHO.s);
  if (puddled) puddle(k, 700, 1168, 160, 28);
}
const taoAt = (k, x, by, s, P, dir = 1) => CAST.chuTao.draw(k, x, by + [0, -2, 0][P], s, dir);
// a letter that flies in an arc from a to b during [t0, t1]; returns true while it is in the air
function fly(k, t, [t0, t1], a, b, arc = 90, rot = 2.2, s = 1.25) {
  const u = rev(t, [t0, t1]); if (u <= 0 || u >= 1) return u >= 1;
  letterBox(k, lerp(a[0], b[0], u), lerp(a[1], b[1], u) - Math.sin(u * Math.PI) * arc, u * rot, s); return false;
}

// ───────────────────────────── A: the hook — the box heaped over, rain, letters fall into the puddle (B1) ─────────────────────────────
export const hook = {
  id: 'hook',
  bg(k) { base(k, 12, { rainy: true, puddled: true }); },
  dyn(k, t, P) {
    shift(k);
    taoAt(k, 330, KHO.by + 12, .6, P);
    const landed = [t >= Q.drop1[1], t >= Q.drop2[1]];
    inbox(k, BOX.x, BOX.by, BOX.s, { level: 1, over: landed[1] ? .7 : landed[0] ? .85 : 1 });
    fly(k, t, Q.drop1, MOUTH, [610, 1170], 40, 1.4); fly(k, t, Q.drop2, [MOUTH[0] + 40, MOUTH[1]], [790, 1176], 40, -1.6);
    if (landed[0]) wetLetter(k, 610, 1170, .3, clamp((t - Q.drop1[1]) / 1.2) * .6, 1.3, 2);
    if (landed[1]) wetLetter(k, 790, 1176, -.4, clamp((t - Q.drop2[1]) / 1.0) * .5, 1.3, 3);
  },
  tags(c, t) {
    rainStrokes(c, t, { ...RAIN_BOX, n: 64, alpha: .5, stopBoxes: [] });
    ripples(c, t, 700, 1268, 150, 24, 3, 4);
  },
  cam: push(0.7, 2.88, 1, 1.05, 540, 960),
};

// ───────────────────────────── B: the village sends letters (B2) ─────────────────────────────
const lvB = t => .16 + .09 * (t >= 6.3) + .09 * (t >= 7.8) + .06 * (t >= 8.7) + .06 * (t >= 9.2) + .06 * (t >= 9.7);
export const send = {
  id: 'send',
  bg(k) { base(k, 15); },
  dyn(k, t, P) {
    sun(k, 880, 560, 42, P, 20);
    shift(k);
    // the courier comes in, drops her letter in the mouth, runs off to the right. who: [id, in window, drop window, out window]
    const walker = (id, a) => {
      const inn = rev(t, [a, a + .6]), drop = [a + .62, a + 1.05], out = rev(t, [a + 1.05, a + 1.6]);
      if (inn <= 0 || out >= 1) return;
      const x = out > 0 ? lerp(850, 1130, eio(out)) : lerp(1130, 850, eio(inn));
      const pose = out > 0 ? 'run' : inn < 1 ? 'run' : 'hold', dir = out > 0 ? 1 : -1;
      drawCourier(id, k, x, GY + 20 + ((out > 0 || inn < 1) ? bob(0, P) : [0, -2, 0][P]), .82, dir, pose);
      fly(k, t, drop, [820, GY - 110], MOUTH, 70, 3);
    };
    inbox(k, BOX.x, BOX.by, BOX.s, { level: lvB(t), over: t >= 9.5 ? .2 : 0 });
    walker('dua', Q.duaIn[0]); walker('quyt', Q.quytIn[0] - .3);
    [8.3, 8.8, 9.3].forEach(a => fly(k, t, [a, a + .4], [1000, GY - 220], MOUTH, 80, 2));
    const hurry = t >= Q.flipHurry[0] && t < Q.flipHurry[1] ? ((t - Q.flipHurry[0]) / .28) % 1 : 0;
    taoAt(k, TAO.x, TAO.by, TAO.s, P);
    readDesk(k, TAO.x, TAO.by, TAO.s, { unread: 5, read: 1 + (t > 10.9), moving: hurry });
  },
  cam: push(3.18, 11.26, 1, 1.04),
};

// ───────────────────────────── C: an ordinary day — half-full box, calm reading (B3) ─────────────────────────────
export const calm = {
  id: 'calm',
  bg(k) { base(k, 18); },
  dyn(k, t, P) {
    sun(k, 880, 540, 44, 0, 20);
    shift(k);
    inbox(k, BOX.x, BOX.by, BOX.s, { level: .5 });
    taoAt(k, TAO.x, TAO.by, TAO.s, P);
    const mv = Q.flips.map(a => rev(t, [a, a + .5])).find(u => u > 0 && u < 1) || 0;
    readDesk(k, TAO.x, TAO.by, TAO.s, { unread: 3, read: 1 + Q.flips.filter(a => t >= a + .5).length + (t >= Q.readOne), moving: mv, tea: true });
    steamAt(k, TAO.x - 8 * TAO.s, TAO.by - 220 * TAO.s, P, 1);
  },
  cam: push(11.56, 14.2, 1.04, 1.1, 620, 990),
};

// ───────────────────────────── D: the lean season — the box rises step by step, three days, the old letter (B4) ─────────────────────────────
const lvD = t => t >= Q.lvl[2] ? .96 : t >= Q.lvl[1] ? .82 : t >= Q.lvl[0] ? .68 : .55;
export const gap = {
  id: 'gap',
  bg(k) { base(k, 21); },
  dyn(k, t, P) {
    // three small suns (the last three days): each lights up in turn
    [0, 1, 2].forEach(i => {
      const x = 770 + i * 84, y = 520;
      if (t >= Q.sun[i]) sun(k, x, y, 22, P, 12); else k.shape(ell(x, y, 22, 22, 14), null, { w: LT + 1 });
    });
    shift(k);
    const L = lvD(t);
    inbox(k, BOX.x, BOX.by, BOX.s, { level: L });
    stake(k, 835, BOX.by, 330, L);
    taoAt(k, TAO.x, TAO.by, TAO.s, P);
    readDesk(k, TAO.x, TAO.by, TAO.s, { unread: 6 + (t >= Q.lvl[1]) * 2 + (t >= Q.lvl[2]) * 2, read: 3, moving: ((t * 2.2) % 1) });
    if (t >= Q.oldTag[0]) {
      const r = rev(t, Q.oldTag);
      reveal(k, [540, 900, 800, 1080], r, () => oldTag(k, 665, 1030, TXT.old_letter_tag, [608, BOX.by - 140 * BOX.s]));
    }
  },
  cam: t => { const u = eio(rev(t, Q.tilt)), v = push(14.5, 19.54, 1, 1.03)(t); return { s: lerp(v.s, 1.07, u), fx: 540, fy: lerp(960, 1010, u) }; },
};

// ───────────────────────────── E: market day, rain — the box overflows, ink runs (B5) ─────────────────────────────
const LYING = [[600, 1176, .4], [790, 1180, -.5], [665, 1215, .15], [730, 1230, -.3]];
export const overflow = {
  id: 'overflow',
  bg(k) { base(k, 24, { rainy: true, puddled: true }); },
  dyn(k, t, P) {
    shift(k);
    taoAt(k, 330, KHO.by + 12, .6, P);
    const over = clamp(.3 + rev(t, Q.poke) * .7);
    const nfall = LYING.filter((_, i) => t >= Q.fall[0] + i * .2 + .25).length;
    inbox(k, BOX.x, BOX.by, BOX.s, { level: 1, over: t < Q.rainOn ? .3 : over - nfall * .08, fall: 0 });
    LYING.forEach(([x, y, r], i) => {
      const a = Q.fall[0] + i * .2; if (t < a) return;
      if (t < a + .25) { fly(k, t, [a, a + .25], MOUTH, [x, y], 60, 2); return; }
      wetLetter(k, x, y, r, i < 3 ? rev(t, Q.blot) * (1 - i * .1) : rev(t, [Q.blot[0] + .3, Q.blot[1] + .3]), 1.3, i + 2);
    });
    // the old woman: comes in from the left, takes one letter, looks at it, shakes her head (turning left-right), walks out of the frame
    const gm = Q.grandma, inn = rev(t, [gm[0] - .5, gm[0]]), out = rev(t, [25.15, 25.76]);
    if (inn > 0 && out < 1) {
      const x = out > 0 ? lerp(500, -140, eio(out)) : lerp(-100, 500, eio(inn));
      const shake = t >= 24.35 && t < 25.15 ? (Math.floor((t - 24.35) / .27) % 2 ? -1 : 1) : 1, dir = out > 0 ? -1 : shake;
      CAST.danQuaiThao.draw(k, x, GY + 14 + ((inn < 1 || out > 0) ? bob(0, P) : 0), .74, dir);
      if (out <= 0 && inn >= 1) wetLetter(k, x + 70, GY - 150 * .74, .2, 1, 1.15, 9);
    }
  },
  tags(c, t) {
    const a = rev(t, [Q.rainOn, Q.rainOn + .3]); if (a <= 0) return;
    rainStrokes(c, t, { ...RAIN_BOX, n: 96, alpha: .6 * a });
    ripples(c, t, 700, 1268, 150, 24, 4, 7);
  },
  cam: push(19.84, 25.76, 1, 1.02),
};

// ───────────────────────────── F: the village adapts — a counting box, the bamboo sign, more readers (B6, B13) ─────────────────────────────
const SIGN = { px: 585, top: 612, cx: 705, cy: 706 };
export const adapt = {
  id: 'adapt',
  bg(k) { base(k, 27); },
  dyn(k, t, P) {
    const fin = t > 60;                                           // B13: the settled picture
    sun(k, 880, 540, 44, fin ? 0 : P, 20);
    shift(k);
    const rc = fin ? 1 : rev(t, Q.cellsIn);
    const cellsOn = fin ? 3 : t < Q.fillCells[0] ? 0 : clamp(Math.floor((t - Q.fillCells[0]) / .12) + 1, 0, 5);
    if (rc < 1) inbox(k, BOX.x, BOX.by, BOX.s, { level: .95, over: .4, fall: 2 });
    if (rc > 0) reveal(k, [540, 700, 840, 1120], rc, () => inbox(k, BOX.x, BOX.by, BOX.s, { cells: cellsOn }));
    // the sign slides down on its pole and swings once
    const sd = fin ? 1 : rev(t, Q.signDrop);
    if (sd > 0) {
      signPole(k, SIGN.px, BOX.by, SIGN.top, 820);
      const sway = sd >= 1 ? (fin ? 0 : Math.round(Math.sin((t - Q.signDrop[1]) * 14) * 8 * Math.max(0, 1 - (t - Q.signDrop[1]) * 1.4))) : 0;
      bambooSign(k, SIGN.cx, lerp(SIGN.cy - 120, SIGN.cy, eio(sd)), { text: sd >= 1 && (fin || t >= Q.signText) ? TXT.sign_text : '', topY: SIGN.top, sway });
    }
    // readers: Tào at the middle desk; two more sit down at 31.0-31.9 (and stay)
    const nw = fin ? 1 : rev(t, Q.newIn);
    if (nw > 0) {
      const fr = fin ? 1 : rev(t, [Q.newIn[0] + .45, Q.newIn[1] - .1]);
      const spots = [['danNonLa', 215, .64], ['danQuaiThao', 520, .64]];
      spots.forEach(([id, x, s], i) => {
        const a = Q.newIn[0] + i * .35, u = rev(t, [a, a + .55]);
        if (!fin && u <= 0) return;
        if (fin || u >= 1) { CAST[id].draw(k, x, GY + 6 + [0, -2, 0][(P + i) % 3] * (i ? 1 : -1), s, 1); readDesk(k, x, GY + 6, s, { unread: 3, read: 2, moving: ((t * 1.7 + i * .5) % 1) }); }
        else CAST[id].draw(k, lerp(1100, x, eio(u)), GY + 6 + bob(i, P), s, -1);
      });
    }
    taoAt(k, TAO.x, TAO.by, .7, P);
    readDesk(k, TAO.x, TAO.by, .7, { unread: 4, read: 2, moving: ((t * 1.9) % 1) });
    // the villager who has to wait (danNonLa, not a courier): comes up with a letter, sees the sign, hugs it, turns; stays outside the sign; later (B13) a quiet queue
    if (!fin) {
      const hl = Q.hold, inn = rev(t, [hl[0] - .5, hl[0] + .3]);
      if (inn > 0) {
        const turn = t >= hl[0] + .8, x = turn ? lerp(835, 850, rev(t, [hl[0] + 1.1, hl[1]])) : lerp(1120, 835, eio(inn));
        CAST.danNonLa.draw(k, x, GY + 18 + (inn < 1 ? bob(0, P) : 0), .62, turn ? 1 : -1);
        // "the sender slows down": a steady ring of red dots around the villager (not a filled block, not blinking)
        reveal(k, [740, 800, 960, 1190], rev(t, [Q.gold1, Q.gold1 + .35]), () => { for (let i = 0; i < 34; i++) { const a = i / 34 * Math.PI * 2; k.dot('R', 832 + Math.cos(a) * 66, 995 + Math.sin(a) * 170, 4.6); } });
      }
      // "the store needs more people": the same ring, as a rounded rectangle around the three reading desks
      reveal(k, [90, 780, 580, 1190], rev(t, [Q.gold2, Q.gold2 + .4]), () => {
        const x0 = 112, x1 = 558, y0 = 800, y1 = 1168, st = 26;
        for (let x = x0; x <= x1; x += st) { k.dot('R', x, y0, 4.6); k.dot('R', x, y1, 4.6); }
        for (let y = y0 + st; y < y1; y += st) { k.dot('R', x0, y, 4.6); k.dot('R', x1, y, 4.6); }
      });
    } else {
      [['danNonLa', 640], ['quyt', 735], ['danNonLa', 830]].forEach(([id, x], i) => {
        if (id === 'danNonLa') CAST[id].draw(k, x, GY + 66, .5, i === 0 ? -1 : -1); else drawCourier(id, k, x, GY + 66, .62, -1, 'hold');
      });
    }
  },
  cam: t => t > 60 ? { s: 1, fx: 540, fy: 960 } : push(26.06, 35.98, 1, 1.03)(t),
};

// ───────────────────────────── N: a night print — "Na at the ferry landing" of ds03 B5 (the cell of front.js `cells`), with Cam in her place (B14 teaser) ─────────────────────────────
// Same composition as ds03: a framed view, a plank pier on three posts, water with ripples, a small boat, the figure standing on the pier facing the water, camera push 1 -> 1.03.
// Changes: the framed view is scaled up to the sheet (x 2.2); night = teal sky and a CRESCENT MOON where ds03 has the sun; water is bare paper with ink ripples; the boat is red;
// a lantern on a post at the pier end gives Cam a small halo that shrinks in three steps (the dark closes in) instead of the flat black block.
const NS = 2.2, NOX = 100, NOY = 1262;                      // local ds03 cell (510..900, 1050..1290) -> sheet (100..958, 734..1262)
const nm = (x, y) => [NOX + (x - 510) * NS, NOY + (y - 1290) * NS];
export const night = {
  id: 'night',
  bg(k) {
    k.rect(FR.x0 + 6, FR.y0 + 6, FR.x1 - 6, FR.y1 - 6, 'G', { line: false });
    topBand(k); bottomBands(k);
    for (let i = 0; i < 26; i++) k.cutDot('G', 110 + ((i * 197) % 830), 290 + ((i * 131) % 430), 3 + (i % 3));
    // the framed view (ds03 `cellBase`: double frame), teal inside
    const [x0, y0] = nm(510, 1050), [x1, y1] = nm(900, 1290);
    k.rect(x0, y0, x1, y1, null, { w: LW }); k.rect(x0 + 8, y0 + 8, x1 - 8, y1 - 8, null, { w: LT - 1 });
    k.rect(x0 + 14, y0 + 14, x1 - 14, y1 - 14, 'G', { line: false });
    for (let i = 0; i < 10; i++) k.cutDot('G', x0 + 60 + ((i * 83) % 700), y0 + 40 + ((i * 47) % 170), 3);
  },
  dyn(k, t, P) {
    // the crescent moon where the sun was (local 800,1108): a yellow disc with a teal disc biting into it
    const [mx, my] = nm(800, 1108), r = 22 * NS;
    k.shape(ell(mx, my, r, r, 24), 'Y', { w: LT + 1 });
    k.shape(ell(mx + r * .55, my - r * .2, r * .92, r * .92, 24), 'G', { line: false });
    // water (bare paper, ink ripples), as ds03 waterPatch but in paper
    const [wx0, wy0] = nm(528, 1214), [wx1, wy1] = nm(892, 1280), step = Math.floor(t * 12);
    k.rect(wx0, wy0, wx1, wy1, null, { w: LT });
    for (let r2 = 0; r2 < 4; r2++) for (let i = 0; i < 4; i++) { const x = wx0 + 30 + i * (wx1 - wx0 - 60) / 3 + ((step + r2) % 3) * 10 + (r2 % 2) * 26, y = wy0 + 18 + r2 * (wy1 - wy0 - 26) / 4; if (x + 60 < wx1 - 6) k.stroke(q([x, y], [x + 30, y - 11], [x + 60, y], 4), LT - .5); }
    // the pier (ds03: rect 528..700 x 1186..1210, posts at 548, 600, 680) and the small boat (ds03 shape 740..850 x 1228..1258)
    const [px0, py0] = nm(528, 1186), [px1, py1] = nm(700, 1210);
    [548, 600, 680].forEach(x => { const [qx, qy] = nm(x, 1210), [, qy2] = nm(x, 1252); k.rect(qx - 7 * NS / 1.5, qy, qx + 7 * NS / 1.5, qy2, 'K', { w: LT }); });
    k.rect(px0, py0, px1, py1, 'Y', { w: LT + 2 });
    for (let i = 1; i < 6; i++) k.cut('Y', [[px0 + i * (px1 - px0) / 6, py0], [px0 + i * (px1 - px0) / 6, py1]], 2);
    k.shape([[740, 1228], [850, 1228], [830, 1258], [760, 1258]].map(([x, y]) => nm(x, y)), 'R', { w: LT + 2, sharp: true });
    const [bx, by0] = nm(795, 1228); k.rect(bx - 4, by0 - 70, bx + 4, by0, 'K', { w: LT });
    // lantern on a post at the pier end, with a halo that shrinks as the dark closes in (3 steps)
    const d = Q.dark.filter(a => t >= a).length, hr = [66, 54, 44, 34][d];
    const [lx, ly] = nm(690, 1186);
    k.shape(ell(lx, ly - 235, hr, hr, 22), 'Y', { line: false });
    k.rect(lx - 6, ly - 300, lx + 6, ly, 'K', { w: LT }); lantern(k, lx, ly - 296, 30, .85);
    // Cam stands on the pier facing the water, where Na stood (local 620,1188, s .56)
    const [cx, cy] = nm(620, 1188);
    drawCourier('cam', k, cx, cy + [0, -2, 0][P], .47 * NS, 1, 'stand');
  },
  cam: push(76.14, 78.86, 1, 1.03),
};

export const FRONT = { hook, send, calm, gap, overflow, adapt, night };
