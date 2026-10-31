// Front sheets (the village prints) of ds22 "Phiếu mới, phường cũ". Each scene = { id, bg(k), dyn(k, t, P), cam(t), tags(c, t)? }.
//   bg  : drawn once into raw colour blocks (cached); dyn: drawn every 8 fps step over a copy of bg.   t is already quantised to 1/8 s; P = step % 3.
//   tags: drawn onto the finished sheet every frame (set by main.js: the words printed on the sheet).
// Sheets: H the hook (a form slides to the forge gate, is stamped, flies back) · S the village / the form board with three boxes · V the "cỡ" box is struck, two boxes added ·
//         N a few customers are told, the whole village still holds the old form · C the old form is returned, a guess is forged, the knife as long as a sword ·
//         G Cụ Bá's rule: two forms, the old one stamped, the notice board · K the closing print (two forms hung at the gate, the village queues to the new one) · T the teaser (a coal kiln, everything waits).
// Colour rules (storyboard): paper ground; yellow ONLY in the narrow strip of earth, the cast colours and the core of a flame; forge walls teal, pots / coal black.
import { lerp, clamp, ss, eio } from '/core/lib.js';
import { LW, LT, ell, q } from './kit.js';
import { FR, PAL } from './print.js';
import { CAST } from './cast.js';
import { Q } from './story.js';
import { topBand, bottomBands } from './common.js';
import { reveal, qMark, stall, anvil, sparks } from './props.js';
import { ground9 } from './props9.js';
import { hourglass, farRoofs10 } from './props10.js';
import { thickPoly } from './props4.js';
import { barrow } from './props7.js';
import { icon20, forge20, bubble20, sign20, crack20 } from './props22.js';
import { roof22, formCard22, rowBox22, miniCard22, tickCircle22, post22, kiln22, cart22, longKnife22, dashLink22 } from './props22.js';

const rev = (t, [a, b]) => clamp((t - a) / (b - a));
const push = (a, b, s0, s1, fx = 540, fy = 960, fy1 = fy, fx1 = fx) => t => { const u = eio(clamp((t - a) / (b - a))); return { s: lerp(s0, s1, u), fx: lerp(fx, fx1, u), fy: lerp(fy, fy1, u) }; };
const bob = P => [0, -2, 0][P % 3];
const cnt = (t, arr, base = 0) => base + arr.filter(w => t >= w).length;
const stepX = (t, times, xs) => xs[cnt(t, times)];        // position after `n` step times has passed (xs has times.length + 1 entries)
const put = (k, who, cx, by, s, dir = 1) => { k.opt = {}; CAST[who].draw(k, cx, by, s, dir); };
const ROWS_OLD = [{ kind: 'id' }, { kind: 'item' }, { kind: 'size' }];

// ───────────── H: the hook (B1). A form slides to the gate of the forge, a red stamp "TRẢ LẠI" lands on it, and it flies back to the sender ─────────────
export const HOOK = { gx: 590, y: 870, sx: 735 };
export function slipPos(t) {   // centre of the big form slip at time t (null = not there yet)
  const a = Q.slipIn, arr = Q.slipArrive, sb = Q.slipBack;
  if (t < a[0]) return null;
  if (t < arr) { const u = eio(clamp((t - a[0]) / (arr - a[0]))); return { x: lerp(HOOK.sx, HOOK.gx, u), y: HOOK.y + 40 * (1 - u) - 18 * Math.sin(Math.PI * u), fly: u < 1 }; }
  if (t < sb[0]) return { x: HOOK.gx + (t > Q.hookStamp[0] && t < Q.hookStamp[0] + .25 ? 6 : 0), y: HOOK.y + (t > Q.hookStamp[0] && t < Q.hookStamp[0] + .25 ? 5 : 0), fly: false };
  const u = eio(clamp((t - sb[0]) / (sb[1] - sb[0])));
  return { x: lerp(HOOK.gx, 640, u), y: lerp(HOOK.y, 780, u) - 110 * Math.sin(Math.PI * u), fly: u < 1 && u > 0 };
}
export const H = {
  id: 'H',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1230, 71); },
  dyn(k, t, P) {
    forge20(k, 262, 1238, 1.9, { fire: 1, P });
    put(k, 'baHai', 790, 1246 + bob(P), .85, -1);
    const sp = slipPos(t);
    if (sp) {
      if (t >= Q.slipBack[0] && sp.fly) for (let i = 0; i < 3; i++) k.stroke([[sp.x - 210 - i * 34, sp.y - 90 + i * 90], [sp.x - 170 - i * 34 - 50, sp.y - 90 + i * 90]], LT + 1, { taper: [.2, .2] });
      formCard22(k, sp.x - 147, sp.y - 193, sp.x + 147, sp.y + 193, ROWS_OLD, { head: 'G', hh: 70 });
    }
  },
  cam: t => push(0, 2.6, 1.0, 1.05, 540, 960, 1010, 540)(t),
};

// ───────────── S: the village; the form board hangs at the gate of the forge, three boxes are filled in (B2) ─────────────
export const BOARD2 = { x0: 540, y0: 640, x1: 770, y1: 1010 };
export const S = {
  id: 'S',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1235, 81); },
  dyn(k, t, P) {
    reveal(k, [60, 880, 480, 1250], rev(t, Q.forge2), () => forge20(k, 270, 1240, 1.8, { fire: 1, P }));
    const rb = rev(t, Q.board2), n = cnt(t, Q.rows2);
    reveal(k, [BOARD2.x0 - 60, BOARD2.y0 - 30, BOARD2.x1 + 60, 1250], rb, () => {
      post22(k, BOARD2.x0 + 40, BOARD2.y1 - 8, 1240); post22(k, BOARD2.x1 - 40, BOARD2.y1 - 8, 1240);
      formCard22(k, BOARD2.x0, BOARD2.y0, BOARD2.x1, BOARD2.y1, ROWS_OLD, { n });
    });
    reveal(k, [700, 700, 900, 1250], rev(t, Q.hai2), () => put(k, 'baHai', 800, 1245 + bob(P), .8, -1));
  },
  cam: t => push(2.86, 7.8, 1.0, 1.03, 540, 960, 1000, 540)(t),
};

// ───────────── V: the "cỡ" box is doubtful, struck out; "dài" and "rộng" are added (B3) ─────────────
export const CARD3 = { x0: 130, y0: 520, x1: 560, y1: 1130, slots: 5, hh: 56 };
export const V = {
  id: 'V',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1240, 91); },
  dyn(k, t, P) {
    const c = CARD3, n = t >= Q.newrows3[1] ? 5 : t >= Q.newrows3[0] ? 4 : 3;
    const rows = [{ kind: 'id' }, { kind: 'item' }, { kind: 'size', mode: t >= Q.ghost3 ? 'ghost' : t >= Q.strike3[0] ? 'strike' : undefined }, { kind: 'long' }, { kind: 'wide' }];
    reveal(k, [c.x0 - 40, c.y0 - 30, c.x1 + 40, c.y1 + 30], rev(t, Q.card3), () => {
      post22(k, c.x0 + 60, c.y1 - 8, 1240); post22(k, c.x1 - 60, c.y1 - 8, 1240);
      formCard22(k, c.x0, c.y0, c.x1, c.y1, rows, { n, slots: c.slots, hh: c.hh });
    });
    if (t >= Q.qm3[0] && t < Q.strike3[0] + .1) { const [a, b] = rowBox22(c.y0, c.y1, c.hh, c.slots, 2), w = [0, 4, -3][P % 3]; qMark(k, 520 + w, (a + b) / 2 + 24, 1.1); }
    reveal(k, [620, 700, 900, 1250], rev(t, Q.thiet3), () => put(k, 'bacThiet', 765, 1246 + bob(P), .95, -1));
  },
  cam: t => push(8.04, 11.6, 1.0, 1.03, 540, 960, 1000, 540)(t),
};

// ───────────── N: a few customers are told in person (✓), the whole village still holds the old form (B4) ─────────────
export const N = {
  id: 'N',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1235, 101); },
  dyn(k, t, P) {
    const late = t >= Q.swap4;
    // five roofs (five hamlets) and the crowd behind: everyone still holds the old form
    if (late) {
      const nr = cnt(t, Q.roofs4);
      for (let i = 0; i < nr; i++) reveal(k, [90 + i * 170, 560, 250 + i * 170, 760], rev(t, [Q.roofs4[i], Q.roofs4[i] + .2]), () => roof22(k, 170 + i * 170, 600 - (i % 2) * 24, 84, 56));
      const CR = [[120, 1196, .6, 'danNonLa', 1], [250, 1196, .6, 'baHai', 1], [380, 1196, .6, 'danQuaiThao', -1], [510, 1196, .6, 'danNonLa', 1], [640, 1196, .6, 'danQuaiThao', -1], [770, 1196, .6, 'danNonLa', -1]];
      CR.forEach(([x, by, sc, who, d], i) => {
        if (t < Q.crowd4[Math.min(i, 6)]) return;
        reveal(k, [x - 90, by - 440 * sc, x + 90, by + 10], rev(t, [Q.crowd4[Math.min(i, 6)], Q.crowd4[Math.min(i, 6)] + .22]), () => { put(k, who, x, by + bob(P + i), sc, d); miniCard22(k, x + 52 * d * sc / .6 * .6, by - 150 * sc, 1.0 * sc / .8 + .1, 'old'); });
      });
    }
    reveal(k, [60, 700, 330, 1260], rev(t, Q.thiet4), () => { put(k, 'bacThiet', 170, 1250 + bob(P), .9, 1); miniCard22(k, 290, 1060, .95, 'new'); });
    const CU = [[480, 'baHai'], [640, 'danQuaiThao'], [790, 'danNonLa']];
    CU.forEach(([x, who], i) => { if (t >= Q.cust4[i]) reveal(k, [x - 80, 840, x + 80, 1260], rev(t, [Q.cust4[i], Q.cust4[i] + .22]), () => put(k, who, x, 1252 + bob(P + i), .78, -1)); });
    if (!late && t >= Q.thiet4[0] + .1) {
      const x = stepX(t, Q.walk4, [300, 330, 355, 375, 390, 398]);
      put(k, 'danNonLa', x, 1252 + bob(P + 1), .72, 1); miniCard22(k, x + 56, 1090, .8, 'new');
    }
    if (!late) Q.ticks4.forEach((tt, i) => { if (t >= tt) tickCircle22(k, CU[i][0], 800, 28); });
  },
  cam: t => { const u = eio(rev(t, [14.0, 14.7])); return { s: lerp(1.07, 1.0, u) + (t > 14.7 ? .02 * rev(t, [14.7, 16.8]) : 0), fx: 540, fy: lerp(1040, 960, u) }; },
};

// ───────────── C: the old form is stamped and returned; a guess is forged; the knife is as long as a sword (B5) ─────────────
export const C5 = { fx: 570, fy: 880, hx: 745 };
export function formPos5(t) {
  const a = Q.formFly5, b = Q.formBack5;
  if (t < a[0]) return null;
  if (t < a[1]) { const u = eio(rev(t, a)); return { x: lerp(C5.hx - 40, C5.fx, u), y: lerp(1000, C5.fy, u) - 30 * Math.sin(Math.PI * u) }; }
  if (t < b[0]) return { x: C5.fx, y: C5.fy };
  if (t < b[1]) { const u = eio(rev(t, b)); return { x: lerp(C5.fx, C5.hx - 40, u), y: lerp(C5.fy, 1000, u) - 130 * Math.sin(Math.PI * u) }; }
  return null;
}
export const C = {
  id: 'C',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1240, 111); },
  dyn(k, t, P) {
    const guess = t >= Q.guess5[0];
    reveal(k, [40, 600, 420, 1260], rev(t, Q.forge5), () => forge20(k, 235, 1245, 1.7, { fire: guess ? 1 : 0, steam: !guess, P }));
    reveal(k, [320, 700, 580, 1260], rev(t, Q.thiet5), () => put(k, 'bacThiet', 440, 1248 + bob(P), 1.05, 1));
    reveal(k, [600, 780, 900, 1260], rev(t, Q.hai5), () => put(k, 'baHai', 755, 1247 + bob(P + 1), 1.0, -1));
    const fp = formPos5(t);
    if (fp) miniCard22(k, fp.x, fp.y, 2.1, 'old');
    if (guess) {
      anvil(k, 585, 1244, 1.3);
      const hit = Q.strike5.some(w => t >= w && t < w + .17); if (hit) sparks(k, 585, 1130, P, 7);
    }
    if (t >= Q.qm5[0] && t < Q.bub5[0]) qMark(k, 440 + [0, 4, -3][P % 3], 740, 1.3);
    if (t >= Q.bub5[0] && t < Q.knifeIn5[0]) reveal(k, [500, 560, 860, 840], rev(t, Q.bub5), () => { bubble20(k, 650, 650, 260, 150, 745, 790); icon20(k, 'knife', 650, 650, 1.0); });
    if (t >= Q.knifeIn5[0]) {
      const L = lerp(110, 340, eio(rev(t, Q.grow5)));
      reveal(k, [590, 420, 800, 1000], rev(t, Q.knifeIn5), () => longKnife22(k, 700, 940, L, -.03));
    }
    if (t >= Q.qmHai5[0]) qMark(k, 820, 700 + [0, 3, -2][P % 3], 1.2);
  },
  cam: t => push(17.04, 23.1, 1.0, 1.02, 540, 960, 985, 548)(t),
};

// ───────────── G: Cụ Bá's rule (B6). Two forms on posts; only a new box may be added; the old form is stamped "sắp bỏ"; a notice board names the day ─────────────
export const F1 = { x0: 290, y0: 740, x1: 520, y1: 1100, slots: 4, hh: 54 };
export const F2 = { x0: 560, y0: 740, x1: 790, y1: 1100, slots: 4, hh: 54 };
export const BOARD6 = { x0: 270, y0: 545, x1: 800, y1: 665 };
export const G = {
  id: 'G',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1240, 121); },
  dyn(k, t, P) {
    reveal(k, [20, 740, 260, 1260], rev(t, Q.ba6), () => { k.opt = { open: t < Q.newRow6[0] + 1.2 }; CAST.cuBa.draw(k, 150, 1250 + bob(P), .92, 1); });
    // form 1: three old boxes, then a dashed new one (only adding), padlocks on the old three
    const f = F1, newRow = t >= Q.newRow6[0];
    reveal(k, [f.x0 - 40, f.y0 - 30, f.x1 + 40, 1250], rev(t, Q.form1_6), () => {
      post22(k, f.x0 + 40, f.y1 - 8, 1240); post22(k, f.x1 - 40, f.y1 - 8, 1240);
      formCard22(k, f.x0, f.y0, f.x1, f.y1, [...ROWS_OLD, { kind: 'new', mode: 'dash' }], { n: newRow ? 4 : 3, slots: f.slots, hh: f.hh });
    });
    if (t >= Q.ok6[0]) tickCircle22(k, f.x1 + 6, rowBox22(f.y0, f.y1, f.hh, f.slots, 3).reduce((a, b) => (a + b) / 2), 22);
    Q.locks6.forEach((tt, i) => { if (t >= tt) { const [a, b] = rowBox22(f.y0, f.y1, f.hh, f.slots, i); lockMini(k, f.x1 - 40, (a + b) / 2 + 6); } });
    // form 2
    const g = F2;
    reveal(k, [g.x0 - 40, g.y0 - 30, g.x1 + 40, 1250], rev(t, Q.form2_6), () => {
      post22(k, g.x0 + 40, g.y1 - 8, 1240); post22(k, g.x1 - 40, g.y1 - 8, 1240);
      formCard22(k, g.x0, g.y0, g.x1, g.y1, [{ kind: 'id' }, { kind: 'item' }, { kind: 'long' }, { kind: 'wide' }], { slots: g.slots, hh: g.hh });
    });
    Q.ticks6.forEach((tt, i) => { if (t >= tt) tickCircle22(k, i ? g.x1 - 30 : f.x1 - 30, 712, 24); });
    if (t >= Q.hg6[0]) hourglass(k, 540, 1190, .5, [3, 2, 2, 1, 1][Math.min(4, Math.floor((t - Q.hg6[0]) / .8))]);
    // the notice board: a beam, two cords, a board (the words are set by main.js)
    reveal(k, [BOARD6.x0 - 60, BOARD6.y0 - 40, BOARD6.x1 + 60, BOARD6.y1 + 30], rev(t, Q.board6), () => {
      const b = BOARD6;
      k.stroke([[b.x0 - 50, b.y0 - 24], [b.x1 + 50, b.y0 - 24]], LT + 6); k.stroke([[b.x0 + 40, b.y0 - 24], [b.x0 + 40, b.y0]], LT + 2); k.stroke([[b.x1 - 40, b.y0 - 24], [b.x1 - 40, b.y0]], LT + 2);
      k.rect(b.x0, b.y0, b.x1, b.y1, null, { w: LW }); k.rect(b.x0 + 8, b.y0 + 8, b.x1 - 8, b.y1 - 8, null, { w: LT - 1.4 }); k.rect(b.x0, b.y0, b.x0 + 14, b.y1, 'G', { w: LT }); k.rect(b.x1 - 14, b.y0, b.x1, b.y1, 'G', { w: LT });
    });
    reveal(k, [730, 860, 900, 1260], rev(t, Q.thiet6), () => put(k, 'bacThiet', 828, 1250 + bob(P), .6, -1));
    if (t >= Q.thiet6[1]) { const w = [0, 4, -3][P % 3]; k.dot('K', 818 + w, 980, 5); k.dot('K', 840 - w, 962, 5); k.dot('K', 862 + w, 980, 5); }
  },
  cam: t => push(23.34, 35.6, 1.0, 1.02, 540, 960, 985, 560)(t),
};
function lockMini(k, cx, cy) {   // a small padlock: black body, ink shackle
  k.stroke(q([cx - 10, cy - 8], [cx - 10, cy - 30], [cx, cy - 30], 6).concat(q([cx, cy - 30], [cx + 10, cy - 30], [cx + 10, cy - 8], 6)), LT + 2);
  k.rect(cx - 17, cy - 10, cx + 17, cy + 18, 'K', { w: LT });
  k.cutDot('K', cx, cy + 2, 3.5);
}

// ───────────── K: the closing print (B13). Both forms hang at the gate of the forge; the village queues to the new one, little by little ─────────────
export const FK1 = { x0: 250, y0: 640, x1: 420, y1: 960, slots: 3, hh: 44 };
export const FK2 = { x0: 450, y0: 640, x1: 620, y1: 960, slots: 4, hh: 44 };
export const K = {
  id: 'K',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1040, 131); },
  dyn(k, t, P) {
    for (let i = 0; i < 6; i++) roof22(k, 130 + i * 138, 470 - (i % 2) * 18, 52, 36);
    forge20(k, 150, 1050, 1.05, { fire: 1, P });
    const a = FK1, b = FK2;
    post22(k, a.x0 + 26, a.y1 - 8, 1040); post22(k, a.x1 - 26, a.y1 - 8, 1040); formCard22(k, a.x0, a.y0, a.x1, a.y1, ROWS_OLD, { slots: a.slots, hh: a.hh, line: false });
    post22(k, b.x0 + 26, b.y1 - 8, 1040); post22(k, b.x1 - 26, b.y1 - 8, 1040); formCard22(k, b.x0, b.y0, b.x1, b.y1, [{ kind: 'id' }, { kind: 'item' }, { kind: 'long' }, { kind: 'wide' }], { slots: b.slots, hh: b.hh, line: false });
    // the queue: from the right towards the new form, one after another; the first ones already stand at it
    const WHO = ['danNonLa', 'baHai', 'danQuaiThao', 'danNonLa'], END = [600, 670, 740, 810];
    WHO.forEach((who, i) => { const x = lerp(1010 + i * 40, END[i], ss(clamp((t - (Q.walk13[0] + i * .35)) / 1.4))); put(k, who, x, 1052 + bob(P + i), .55, -1); });
  },
  cam: t => push(70.9, 74.4, 1.0, 1.02, 540, 960, 1000, 520)(t),
};

// ───────────── T: the teaser (B14). A coal kiln barely smokes; the forge waits; the cart and the market stop too ─────────────
export const T = {
  id: 'T',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1235, 141); k.stroke(q([70, 906], [480, 894], [900, 908], 24), LT + 2, { taper: [.2, .2] }); [[130, 920], [300, 918], [430, 922], [560, 920], [700, 924], [860, 922]].forEach(([x, y]) => k.stroke([[x, y], [x + 36 + (x % 5) * 3, y + 2]], LT - 1, { taper: [.2, .2] })); },
  dyn(k, t, P) {
    const wait = (x, y) => { const w = [0, 1, 2][P % 3]; for (let i = 0; i < 3; i++) k.dot('K', x - 28 + i * 28, y - (i === w ? 8 : 0), 7); };
    // the far plane (behind): the market stall and the cart stop too
    reveal(k, [240, 560, 440, 920], rev(t, Q.stall14), () => { stall(k, 340, 906, .5, 'all', { canopy: 'G', wood: null }); if (t >= Q.stall14[0] + .4) wait(340, 690); });
    reveal(k, [500, 740, 740, 920], rev(t, Q.cart14), () => { cart22(k, 640, 908, .6, { stopped: true }); if (t >= Q.cart14[0] + .4) wait(630, 760); });
    reveal(k, [760, 700, 900, 920], rev(t, Q.hai14), () => put(k, 'baHai', 820, 910 + bob(P), .42, -1));
    // the near plane: the coal kiln (big, hardly smoking), the forge that waits
    reveal(k, [40, 780, 440, 1250], rev(t, Q.kiln14), () => kiln22(k, 245, 1240, 1.55, { P, weak: true }));
    if (t >= Q.hg14[0]) reveal(k, [40, 640, 230, 860], rev(t, Q.hg14), () => hourglass(k, 130, 740, .62, [2, 2, 1, 1, 1, 0][Math.min(5, Math.floor((t - Q.hg14[0]) / .45))]));
    reveal(k, [500, 900, 780, 1250], rev(t, Q.forge14), () => forge20(k, 640, 1240, 1.1, { steam: true, P }));
    reveal(k, [740, 980, 910, 1250], rev(t, Q.thiet14), () => put(k, 'bacThietSit', 830, 1252 + bob(P), .62, -1));
    if (t >= Q.chain14[0]) reveal(k, [420, 1080, 540, 1180], rev(t, [Q.chain14[0], Q.chain14[0] + .2]), () => dashLink22(k, 428, 1130, 515, 1130, 7));
    if (t >= Q.chain14[1]) reveal(k, [540, 900, 640, 970], rev(t, [Q.chain14[1], Q.chain14[1] + .2]), () => dashLink22(k, 700, 975, 700, 925, 6));
  },
  cam: t => push(74.4, 78.0, 1.0, 1.03, 540, 960, 985, 560)(t),
};

export const FRONT = { H, S, V, N, C, G, K, T };
