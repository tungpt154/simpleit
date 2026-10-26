// The back of the sheet (B7-B12) of ds04: plain paper, black line and teal, ONE red accent at a time: the backlog column (B7-B8), the "full" line (B9), the box (B10-B11), the lightning (B12).
// Parts: { id, bbox, t:[a,b] print-in, out:[a,b] wash-out, dyn:[a,b] (rebuilt every 8 fps inside this window), draw(k, t, P) }. Parts never overlap another part's ink.
// Layout (safe x 100-900): sender x100-250 | box x387-553 | reader / consumers x560-880.
import { lerp, clamp, ss } from '/core/lib.js';
import { LW, LT, ell, q } from './kit.js';
import { Q, TXT } from './story.js';
import { arrow } from './common.js';
import { letterBlk, crossMark, dots3, rackIcon } from './props.js';
import { inbox, BOX_RIM, thickPoly, senderIcon, readerIcon, miniStore, lightning, clockIcon, bigCross, dotsLine, bambooSign } from './props4.js';

const rev = (t, [a, b]) => clamp((t - a) / (b - a));
const bb = (x0, y0, x1, y1, m = 18) => [Math.floor(x0 - m), Math.floor(y0 - m), Math.ceil(x1 + m), Math.ceil(y1 + m)];
export const PARTS = [];
const part = p => PARTS.push(p);
const box = (k, x0, y0, x1, y1, w = LW) => k.rect(x0, y0, x1, y1, null, { w });
const bob = (P, i = 0) => [0, -2, 0][(P + i) % 3];
const OUT8 = Q.out8, OUT10 = Q.out10, OUT11 = Q.out11;
const END = [72.16, 72.26];

// the diagram box: centre x, foot y, scale
export const BX = { x: 470, by: 960, s: 1.15 };
const mouthY = BX.by + BOX_RIM * BX.s;                 // 659: rim of the crate
const pileTop = (n) => BX.by + (-112 - n * 12) * BX.s;

// level of the pile (letters inside), towers above the rim (B8), by time
function boxState(t) {
  let level = 1, tower = 0, over = 0, red = false, wall = null;
  if (t < Q.pile7[0]) level = .18;
  else if (t < Q.pile7[1]) level = lerp(.18, 1, rev(t, Q.pile7));
  if (t < OUT8[0]) { red = true; if (t >= Q.pile7[1]) over = .0; tower = Q.grow.filter(a => t >= a).length * 3; if (t > Q.pile7[0] + .3 && t < Q.pile7[1]) tower = Math.round(rev(t, Q.pile7) * 2); }
  else if (t < OUT10[0]) { red = false; wall = t >= Q.signIn10[0] - .1 ? 'R' : null; if (t >= 53.06) wall = 'R'; }
  else wall = 'R';
  if (t >= Q.lower[0] && t < OUT11[1]) level = lerp(1, .45, rev(t, Q.lower));
  return { level, tower, over, red, wall };
}

// ───────────── the box (B7-B11) ─────────────
part({
  id: 'bx', bbox: bb(BX.x - 100, 400, BX.x + 100, BX.by + 14), t: Q.boxIn7, out: OUT11, dyn: [Q.boxIn7[0], OUT11[0]],
  draw(k, t) {
    const st = boxState(t);
    const pulse = Math.abs(t - Q.pulse8) < .13 && Math.floor(t * 8) % 2 === 0 ? 4 : 0;
    inbox(k, BX.x, BX.by - pulse, BX.s, { level: st.level, tower: st.tower, over: st.over, redPile: st.red, wall: st.wall, ink: true });
  },
});
// B7-B8: the red bracket next to the column = the backlog
part({
  id: 'brk', bbox: bb(560, 400, 680, BX.by), t: Q.bracket, out: OUT8, dyn: [Q.bracket[0], OUT8[0]],
  draw(k, t) {
    const tw = Q.grow.filter(a => t >= a).length * 3, y1 = BX.by - 112 * BX.s, y0 = pileTop(11 + tw) - 16;
    thickPoly(k, [[596, y0], [616, y0], [616, y1], [596, y1]], 12, 'R');
    thickPoly(k, [[616, (y0 + y1) / 2], [640, (y0 + y1) / 2]], 12, 'R');
  },
});
// B8: sender, thick arrow in, thin arrow out, reader, the clock
part({ id: 's8_sender', bbox: bb(100, 700, 250, 900), t: Q.arrIn, out: OUT11, dyn: [Q.signIn10[0] - .1, OUT11[0]],
  draw(k, t, P) {
    box(k, 100, 700, 250, 900);
    const back = rev(t, Q.retreat), ret = rev(t, [58.46, 58.76]);
    const dx = -42 * ss(back) * (1 - ret) + (t >= 56.06 && t < 57.16 ? bob(P) * 0 : 0), moving = back > 0 && back < 1;
    senderIcon(k, 178 + Math.round(dx / 4) * 4, 890 + (moving ? bob(P) : 0), .62, { pose: moving ? 'run' : 'stand', dir: moving ? -1 : 1 });
  } });
part({ id: 's8_in', bbox: bb(252, 740, 392, 820), t: Q.arrIn, out: OUT8, draw(k) { arrow(k, 256, 780, 384, 780, 26, 'G'); } });
part({ id: 's8_out', bbox: bb(556, 740, 742, 820), t: Q.arrOut, out: OUT8, draw(k) { arrow(k, 650, 780, 736, 780, 8, 'G'); } });
part({ id: 's8_reader', bbox: bb(740, 700, 880, 900), t: Q.arrOut, out: OUT8, draw(k) { box(k, 740, 700, 880, 900); readerIcon(k, 810, 890, .72); } });
part({
  id: 's8_clock', bbox: bb(690, 470, 870, 630), t: Q.clock, out: OUT8, dyn: [Q.clock[0], OUT8[0]],
  draw(k, t) { clockIcon(k, 780, 550, 70, ((t - Q.clock[0]) / .8) * Math.PI * 2); },
});

// B9: the "full" line across the mouth (red), a new message flies in and bounces back, a cross
part({ id: 'b9_line', bbox: bb(BX.x - 100, mouthY - 14, BX.x + 100, mouthY + 14), t: Q.fullLine, out: [53.11, 53.31], draw(k) { k.rect(BX.x - 96, mouthY - 8, BX.x + 96, mouthY + 6, 'R', { w: LT }); } });
part({
  id: 'b9_msg', bbox: bb(240, 560, 500, 780), t: [Q.newFly[0], Q.newFly[0] + .06], out: [Q.bounce[1] - .03, Q.bounce[1] + .08], dyn: [Q.newFly[0] - .05, Q.bounce[1] + .1],
  draw(k, t) {
    const a = rev(t, Q.newFly), b = rev(t, Q.bounce);
    const x = b > 0 ? lerp(448, 270, ss(b)) : lerp(270, 448, ss(a)), y = (b > 0 ? lerp(618, 700, ss(b)) : lerp(740, 618, ss(a))) - Math.sin((b > 0 ? b : a) * Math.PI) * 60;
    letterBlk(k, x, y, (b > 0 ? 1 - b : a) * .9, 1.2);
  },
});
part({ id: 'b9_x', bbox: bb(BX.x - 40, 540, BX.x + 40, 620), t: [Q.xMark[0], Q.xMark[1]], out: [53.06, 53.26], draw(k) { bigCross(k, BX.x, 572, 28); } });

// B10: the bamboo sign above the box, the arrow back to the sender, a third letter stopped half-way
part({ id: 'b10_sign', bbox: bb(300, 450, 640, 650), t: Q.signIn10, out: OUT10, draw(k) { k.stroke([[330, 500], [610, 500]], LT + 3); bambooSign(k, BX.x, 572, { text: TXT.sign_text, topY: 500, fill: null, w: 296 }); } });
part({ id: 'b10_back', bbox: bb(250, 770, 396, 850), t: Q.backArrow, out: OUT10, draw(k) { arrow(k, 384, 810, 260, 810, 20, 'G'); } });
part({
  id: 'b10_third', bbox: bb(250, 690, 400, 790), t: Q.third, out: OUT10, dyn: [Q.third[0] - .05, Q.third[1] + .05],
  draw(k, t) { const u = ss(rev(t, Q.third)); letterBlk(k, lerp(274, 336, u), 742, u * .5, 1.15); },
});
part({ id: 'b10_x', bbox: bb(300, 700, 380, 780), t: [Q.xMark10, Q.xMark10 + .3], out: OUT10, draw(k) { bigCross(k, 340, 742, 26); } });

// B11: producer / box / three consumers / the store
const CX = [650, 750, 850], CY = 760;
[0, 1, 2].forEach(i => {
  const tin = i === 0 ? Q.consumer1 : Q.consumer23;
  const win = i === 0 ? tin : i === 1 ? [tin[0], tin[0] + .3] : [tin[1], tin[1] + .3];
  part({ id: 'c' + i, bbox: bb(CX[i] - 50, 600, CX[i] + 50, CY + 4), t: win, out: OUT11, draw(k) { readerIcon(k, CX[i], CY, .52); } });
  part({ id: 'ca' + i, bbox: bb(CX[i] - 60, CY, CX[i] + 80, 880), t: [Q.storeIn[0], Q.storeIn[0] + .3], out: OUT11, draw(k) { arrow(k, CX[i], CY + 20, CX[i], 884, 8, 'G'); } });
});
part({ id: 'c_in', bbox: bb(556, 700, 616, 760), t: Q.consumer1, out: OUT11, draw(k) { arrow(k, 558, 722, 620, 722, 8, 'G'); } });
part({
  id: 'store', bbox: bb(560, 880, 880, 1040), t: Q.storeIn, out: OUT11, dyn: [Q.shake[0] - .05, Q.shake[1] + .05],
  draw(k, t, P) { const dx = t >= Q.shake[0] && t < Q.shake[1] ? [0, 3, -3][P] : 0; miniStore(k, 720, 1030, .6, { dx }); },
});

// B12: the machine (a rack in a cabinet) with the box inside, rain stops at its roof, lightning, the letters vanish
part({
  id: 'srv', bbox: bb(300, 420, 700, 920), t: Q.serverIn, out: END, dyn: [Q.melt[0] - .3, END[0]],
  draw(k, t, P) {
    k.shape([[310, 470], [350, 436], [650, 436], [690, 470]], 'G', { w: LW, sharp: true });            // roof
    box(k, 330, 470, 670, 900); k.stroke([[330, 900], [330, 470]], LW + 1); k.stroke([[344, 770], [344, 484]], LT + 2);
    k.rect(344, 484, 656, 770, null, { w: LT + 2 });                                                      // the window where the box sits
    k.rect(344, 784, 656, 836, 'G', { w: LW - 2 }); k.rect(344, 846, 656, 888, 'G', { w: LW - 2 });       // two drawers
    k.dot('K', 624, 810, 8); k.dot('K', 624, 866, 8);
    const left = [t < Q.melt[0] ? 3 : t < Q.melt[1] ? 2 : t < Q.melt[2] ? 1 : 0];
    inbox(k, 500, 770, .78, { level: left[0] / 11, ink: true, wall: null });
    // the vanishing step shows three dots where the letter was
    Q.melt.forEach((a, i) => { if (t >= a && t < a + .25) dots3(k, 470 + i * 30, 600 - i * 10, 18, 3, 5); });
  },
});
part({ id: 'bolt', bbox: bb(440, 300, 640, 660), t: [Q.bolt[0], Q.bolt[0] + .04], out: [Q.bolt[1] + .12, Q.bolt[1] + .2], dyn: [Q.bolt[0] - .05, Q.bolt[1] + .25],
  draw(k, t, P) { if (Math.floor((t - Q.bolt[0]) * 8) % 2 === 0) lightning(k, 520, 330, 1.0); } });
