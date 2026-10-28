// The back of the sheet (B7-B12) of ds11 "Sổ chính ngập nước": plain paper, black line and teal, ONE red accent at a time:
//   B7 the red arrow of the failover · B8 the red "overdue" tick of the dial · B9 the ring round the missing lines · B10 the red seal on the receipt that goes back
//   B11 the red cross on the Standby · B12 the red question mark.
// Parts: { id, bbox, t:[a,b] print-in, out:[a,b] wash-out, dyn:[a,b] (rebuilt every 8 fps inside this window), draw(k, t, P) }.
// Text lives in main.js (backTags): the labels and chips.   No digits on the diagrams: every "number" is a picture (tally lines). No units, no product names.
// What is drawn is exactly what the script says (storyboard "Ghi chú cho motion-producer"): one Primary and one Standby; copies go one way; no witness, no quorum, no second standby.
import { lerp, clamp, ss, TAU } from '/core/lib.js';
import { LW, LT, ell, q } from './kit.js';
import { Q } from './story.js';
import { thickPoly } from './props4.js';
import { checkMark } from './props.js';
import { dashedBracket } from './props9.js';
import { hourglass, penIcon, redArrow, miniHouse, ledgerBox, arrow10, flood, eyeIcon, receipt } from './props10.js';
import { thietIcon, heartbeatLine, timeoutDial, wavyCable, inkBar, inkBroken, ripple11, dots11 } from './props11.js';

const slimArrow = arrow10;
const rev = (t, [a, b]) => clamp((t - a) / (b - a));
const bb = (x0, y0, x1, y1, m = 18) => [Math.floor(x0 - m), Math.floor(y0 - m), Math.ceil(x1 + m), Math.ceil(y1 + m)];
export const PARTS = [];
const part = p => PARTS.push(p);
const IN = (t, d = .25) => [t, t + d];
const boxBB = (b) => bb(b.x0 - 10, b.y0, b.x1 + 10, b.y1 + 10, 18);
const BIG = (k, x0, y0, x1, y1, w = 9) => { thickPoly(k, [[x0, y0], [x1, y1]], w, 'K'); thickPoly(k, [[x1, y0], [x0, y1]], w, 'K'); };   // a heavy black cross
const BIGR = (k, x0, y0, x1, y1, w = 11) => { thickPoly(k, [[x0, y0], [x1, y1]], w, 'R'); thickPoly(k, [[x1, y0], [x0, y1]], w, 'R'); };

// geometry of the diagram (shared with main.js, which sets the labels)
export const G = {
  PRI: { x0: 310, y0: 470, x1: 630, y1: 650 },
  STB: { x0: 310, y0: 810, x1: 630, y1: 990 },
  CL: { x: 140, by: 705 },
  // B12: two small boxes at the top (Primary, Standby) and the two possibilities below
  TL: { x0: 90, y0: 476, x1: 320, y1: 626 }, TR: { x0: 650, y0: 476, x1: 880, y1: 626 },
  // two possibilities side by side, split by a vertical bar + "hoặc": left = the ONE Primary is dead (crossed); right = the same ONE Primary alive, but the wire to the Standby is long and wavy (slow)
  PL: { x0: 88, y0: 840, x1: 288, y1: 990 }, PR: { x0: 348, y0: 840, x1: 548, y1: 990 }, S2: { x0: 688, y0: 840, x1: 888, y1: 990 }, DV: { x: 318, y0: 830, y1: 1005 },
};
const { PRI, STB, CL, TL, TR, PL, PR, S2, DV } = G;
export const INK = { x: 470, y0: 690, y1: 780 };      // the copy arrow runs from (480, 684) down to (480, 894)

// ───────────── B7: Primary (the house of ông Lành), Standby (the đình); Primary is crossed out; a red arrow carries the role to the Standby, which becomes the new Primary ─────────────
part({ id: 'pri7', bbox: boxBB(PRI), t: IN(Q.box7[0], .22), out: Q.out8, draw(k) { ledgerBox(k, PRI.x0, PRI.y0, PRI.x1, PRI.y1, { n: 4 }); } });
part({ id: 'stb7', bbox: boxBB(STB), t: IN(Q.stb7[0], .22), out: Q.out8, draw(k) { ledgerBox(k, STB.x0, STB.y0, STB.x1, STB.y1, { n: 4 }); } });
part({ id: 'roofP', bbox: bb(205, 500, 305, 600, 12), t: IN(Q.house7[0], .2), out: Q.out7, draw(k) { miniHouse(k, 255, 520, 100, 'nha'); } });
part({ id: 'roofS', bbox: bb(205, 850, 305, 950, 12), t: IN(Q.house7[1], .2), out: Q.out7, draw(k) { miniHouse(k, 255, 860, 100, 'dinh'); } });
part({ id: 'x7', bbox: bb(PRI.x0, PRI.y0, PRI.x1, PRI.y1, 20), t: IN(Q.cross7[0], .22), out: Q.out7, draw(k) { BIG(k, PRI.x0 + 20, PRI.y0 + 20, PRI.x1 - 20, PRI.y1 - 20, 10); } });
const FAIL = t => Array.from({ length: 21 }, (_, i) => { const u = i / 20, a = -Math.PI * 0.5 + u * Math.PI; return [640 + Math.cos(a) * 92, 730 + Math.sin(a) * 170]; });
part({
  id: 'arr7', bbox: bb(620, 540, 750, 920, 20), t: [Q.arr7[0], Q.arr7[0] + .05], out: Q.out7, dyn: [Q.arr7[0], Q.arr7[1] + .1],
  draw(k, t) {
    const f = clamp((t - Q.arr7[0]) / (Q.arr7[1] - Q.arr7[0])), path = FAIL(t), n = Math.max(2, Math.round(f * (path.length - 1)));
    const pts = path.slice(0, n + 1);
    thickPoly(k, pts, 11, 'R');
    if (f >= .99) { const e = path[path.length - 1], p = path[path.length - 3], a = Math.atan2(e[1] - p[1], e[0] - p[0]), hl = 40, hw = 22, c = Math.cos(a), sn = Math.sin(a); k.shape([[e[0] + c * 14, e[1] + sn * 14], [e[0] - c * hl - sn * hw, e[1] - sn * hl + c * hw], [e[0] - c * hl + sn * hw, e[1] - sn * hl - c * hw]], 'R', { w: 3, sharp: true }); }
  },
});

// ───────────── B8: the heartbeat runs between the two boxes; then it stops; the dial of the timeout reaches its red tick; the Primary is crossed out again (paler) ─────────────
part({
  id: 'hb8', bbox: bb(430, 652, 510, 808, 14), t: IN(Q.hb8[0] - .1, .2), out: Q.out8, dyn: [Q.hb8[0], Q.out8[0] + .3],
  draw(k, t) { const flat = t >= Q.hb8[1]; heartbeatLine(k, 470, 656, 470, 804, flat ? 0 : (t - Q.hb8[0]) * 1.1, 34, 74, flat); },
});
part({
  id: 'dial8', bbox: bb(640, 520, 900, 670, 22), t: IN(Q.dial8[0], .2), out: Q.out8, dyn: [Q.dial8[0], Q.out8[0] + .3],
  draw(k, t) {
    const n = Q.needle8.filter(w => t >= w).length;
    timeoutDial(k, 772, 640, 100, [0.06, .3, .55, .78, .97][n], t >= Q.redTick8[0]);
  },
});
part({ id: 'x8', bbox: bb(PRI.x0, PRI.y0, PRI.x1, PRI.y1, 20), t: IN(Q.cross8[0], .22), out: Q.out8, draw(k) { thickPoly(k, [[PRI.x0 + 20, PRI.y0 + 20], [PRI.x1 - 20, PRI.y1 - 20]], 5, 'K'); thickPoly(k, [[PRI.x1 - 20, PRI.y0 + 20], [PRI.x0 + 20, PRI.y1 - 20]], 5, 'K'); } });

// ───────────── B9: asynchronous. Thiết writes; the Primary says "written" (the check) BEFORE the line has been copied; the Primary fails; the line breaks and half of it falls in the water ─────────────
part({ id: 'pri9', bbox: boxBB(PRI), t: IN(Q.asyncPlaque[0] + .1, .22), out: Q.out9, draw(k) { ledgerBox(k, PRI.x0, PRI.y0, PRI.x1, PRI.y1, { n: 5 }); } });
part({ id: 'stb9', bbox: boxBB(STB), t: IN(Q.asyncPlaque[0] + .2, .22), out: Q.out9, draw(k) { ledgerBox(k, STB.x0, STB.y0, STB.x1, STB.y1, { n: 2 }); } });
part({ id: 'cl', bbox: bb(60, 500, 250, 720, 16), t: IN(Q.cl9[0], .2), out: Q.out11, draw(k) { thietIcon(k, CL.x, CL.by, .5, 1); } });
part({ id: 'wr9', bbox: bb(210, 565, 340, 605, 12), t: IN(Q.wr9[0], .2), out: Q.out9, draw(k) { slimArrow(k, 220, 585, 304, 585, 8); } });
part({ id: 'pen9', bbox: bb(210, 470, 340, 590, 14), t: IN(Q.pen9, .2), out: Q.out9, draw(k) { penIcon(k, 272, 530, .72, -.4); } });
part({ id: 'ck9', bbox: bb(100, 720, 190, 790, 10), t: IN(Q.check9[0], .2), out: Q.out9, draw(k) { checkMark(k, 140, 756, 28); } });
part({ id: 'ca9', bbox: bb(460, 676, 500, 900, 14), t: IN(Q.asyncPlaque[0] + .3, .2), out: Q.out9, draw(k) { slimArrow(k, 470, 664, 470, 806, 9); } });
part({
  id: 'ink9', bbox: bb(400, 680, 920, 1000, 20), t: [Q.ink9[0], Q.ink9[0] + .05], out: Q.out9, dyn: [Q.ink9[0], Q.break9[2] + .6],
  draw(k, t) {
    if (t < Q.break9[0]) { const u = ss(rev(t, Q.ink9)) * .8; inkBar(k, INK.x, lerp(INK.y0, INK.y1, u), 76, 18); return; }
    const f = rev(t, [Q.break9[0], Q.break9[2]]);
    inkBroken(k, INK.x, lerp(INK.y0, INK.y1, .8), f, 740, 830);
    if (f >= 1) ripple11(k, 740, 852, rev(t, [Q.break9[2], Q.break9[2] + .5]));
  },
});
part({
  id: 'pond9', bbox: bb(650, 790, 890, 990, 14), t: IN(Q.asyncPlaque[0] + .4, .3), out: Q.out9, dyn: [Q.asyncPlaque[0] + .4, Q.out9[0] + .3],
  draw(k, t, P) { flood(k, 846, 650, 880, 986, P); },
});
part({ id: 'x9', bbox: bb(PRI.x0, PRI.y0, PRI.x1, PRI.y1, 20), t: IN(Q.cross9[0], .22), out: Q.out9, draw(k) { BIG(k, PRI.x0 + 20, PRI.y0 + 20, PRI.x1 - 20, PRI.y1 - 20, 10); } });
part({
  id: 'ring9', bbox: bb(300, 912, 650, 984, 20), t: [Q.ring9[0], Q.ring9[0] + .05], out: Q.out9, dyn: [Q.ring9[0], Q.ring9[1] + .1],
  draw(k, t) {
    const f = clamp((t - Q.ring9[0]) / (Q.ring9[1] - Q.ring9[0])), n = Math.max(0, Math.round(f * 40));
    if (n < 2) return;
    thickPoly(k, Array.from({ length: n + 1 }, (_, i) => { const a = -Math.PI / 2 + i / 40 * TAU; return [470 + Math.cos(a) * 150, 948 + Math.sin(a) * 34]; }), 8, 'R');
  },
});
part({
  id: 'more9', bbox: bb(400, 700, 900, 1000, 20), t: [Q.more9[0], Q.more9[0] + .05], out: Q.out9, dyn: [Q.more9[0], Q.out9[0] + .3],
  draw(k, t) {
    Q.more9.forEach((w, i) => {
      if (t < w) return;
      const f = rev(t, [w, w + .45]), x0 = 470, y0 = 770 + i * 6, tx = 700 + i * 55, ty = 866 + (i % 2) * 22;
      inkBar(k, lerp(x0, tx, f), lerp(y0, ty, f * f), 60, 18, f * 1.1);
      if (f >= 1) ripple11(k, tx, ty + 20, rev(t, [w + .45, w + .95]));
    });
  },
});

// ───────────── B10: synchronous. The line is copied to the Standby first; the stamped receipt comes back up; only then the check reaches Thiết. Then the Primary is crossed, the Standby takes over with the line intact ─────────────
part({ id: 'pri10', bbox: boxBB(PRI), t: IN(Q.syncPlaque[0] + .1, .22), out: Q.out10, draw(k) { ledgerBox(k, PRI.x0, PRI.y0, PRI.x1, PRI.y1, { n: 4 }); } });
part({
  id: 'stb10', bbox: boxBB(STB), t: IN(Q.syncPlaque[0] + .2, .22), out: Q.out10, dyn: [Q.ink10[0], Q.ink10[1] + .15],
  draw(k, t) { ledgerBox(k, STB.x0, STB.y0, STB.x1, STB.y1, { n: t >= Q.ink10[1] ? 4 : 3 }); },
});
part({ id: 'wr10', bbox: bb(210, 565, 340, 605, 12), t: IN(Q.wr10[0], .2), out: Q.out10, draw(k) { slimArrow(k, 220, 585, 304, 585, 8); } });
part({ id: 'pen10', bbox: bb(210, 470, 340, 590, 14), t: IN(Q.wr10[0] + .1, .2), out: Q.out10, draw(k) { penIcon(k, 272, 530, .72, -.4); } });
part({ id: 'ca10', bbox: bb(460, 676, 500, 900, 14), t: IN(Q.syncPlaque[0] + .3, .2), out: Q.out10, draw(k) { slimArrow(k, 470, 664, 470, 806, 9); } });
part({
  id: 'ink10', bbox: bb(440, 680, 520, 910, 16), t: [Q.ink10[0], Q.ink10[0] + .05], out: Q.out10, dyn: [Q.ink10[0], Q.ink10[1] + .1],
  draw(k, t) { const u = ss(rev(t, Q.ink10)); inkBar(k, INK.x, lerp(INK.y0, INK.y1, u), 76, 18); },
});
part({
  id: 'rec10', bbox: bb(500, 660, 640, 830, 16), t: [Q.rec10[0], Q.rec10[0] + .05], out: Q.out10, dyn: [Q.rec10[0], Q.rec10[1] + .1],
  draw(k, t) { const u = ss(rev(t, Q.rec10)); receipt(k, 566, lerp(785, 700, u), .56, u > .02 ? Math.max(.02, rev(t, [Q.rec10[0] + .3, Q.rec10[0] + .55])) : 0); },
});
part({ id: 'ck10', bbox: bb(100, 720, 190, 790, 10), t: IN(Q.check10[0], .2), out: Q.out10, draw(k) { checkMark(k, 140, 756, 28); } });
part({ id: 'x10', bbox: bb(PRI.x0, PRI.y0, PRI.x1, PRI.y1, 20), t: IN(Q.cross10[0], .22), out: Q.out10, draw(k) { BIG(k, PRI.x0 + 20, PRI.y0 + 20, PRI.x1 - 20, PRI.y1 - 20, 10); } });

// ───────────── B11: the price. The hourglass beside the client runs one more notch; then the Standby fails (red cross) and the write arrow stops short ─────────────
part({ id: 'pri11', bbox: boxBB(PRI), t: IN(Q.costPlaque[0] + .12, .22), out: Q.out11, draw(k) { ledgerBox(k, PRI.x0, PRI.y0, PRI.x1, PRI.y1, { n: 4 }); } });
part({ id: 'stb11', bbox: boxBB(STB), t: IN(Q.costPlaque[0] + .2, .22), out: Q.out11, draw(k) { ledgerBox(k, STB.x0, STB.y0, STB.x1, STB.y1, { n: 4 }); } });
part({ id: 'wr11', bbox: bb(60, 585, 340, 615, 12), t: IN(Q.costPlaque[0] + .1, .2), out: Q.out11, dyn: [Q.stall11[0], Q.stall11[1] + .1], draw(k, t) { slimArrow(k, 212, 604, t >= Q.stall11[0] ? 280 : 304, 604, 8); } });
part({ id: 'ca11', bbox: bb(460, 676, 500, 900, 14), t: IN(Q.costPlaque[0] + .2, .2), out: Q.out11, draw(k) { slimArrow(k, 470, 664, 470, 806, 9); } });
part({
  id: 'hg11', bbox: bb(100, 700, 260, 860, 14), t: IN(Q.hg11[0], .2), out: Q.out11, dyn: [Q.sand11[0] - .1, Q.out11[0] + .3],
  draw(k, t) { const i = Q.sand11.filter(w => t >= w).length; hourglass(k, 170, 790, 1.0, [3, 2, 1, 0][i]); },
});
part({
  id: 'loop11', bbox: bb(90, 840, 330, 1010, 16), t: IN(Q.loop11[0], .2), out: Q.out11, dyn: [Q.loop11[0], Q.loop11[1] + .1],
  draw(k, t) {
    // the round trip: an arrow that goes down and comes back (a drawn loop)
    const f = rev(t, Q.loop11), pts = [...q([110, 860], [110, 960], [170, 960], 10), ...q([170, 960], [230, 960], [230, 900], 10).slice(1)];
    const n = Math.max(2, Math.round(f * (pts.length - 1)));
    thickPoly(k, pts.slice(0, n + 1), 8, 'K');
    if (f >= .98) k.shape([[230, 880], [208, 912], [252, 912]], 'K', { w: 3, sharp: true });
  },
});
part({ id: 'x11', bbox: bb(STB.x0, STB.y0, STB.x1, STB.y1, 20), t: IN(Q.crossR11[0], .2), out: Q.out11, draw(k) { BIGR(k, STB.x0 + 20, STB.y0 + 20, STB.x1 - 20, STB.y1 - 20, 12); } });
part({ id: 'dots11', bbox: bb(440, 760, 520, 820, 12), t: IN(Q.stall11[0], .2), out: Q.out11, dyn: [Q.stall11[0], Q.out11[0] + .3], draw(k, t) { dots11(k, 470, 790, 1 + (Math.floor(t * 4) % 3), 26); } });

// ───────────── B12: the machine does not see the flood — it only sees the heartbeat go silent; and silence can be a dead box or just a slow wire ─────────────
part({ id: 'tl', bbox: boxBB(TL), t: IN(Q.line12[0], .22), draw(k) { ledgerBox(k, TL.x0, TL.y0, TL.x1, TL.y1, { n: 4 }); } });
part({ id: 'tr', bbox: boxBB(TR), t: IN(Q.line12[0] + .05, .22), draw(k) { ledgerBox(k, TR.x0, TR.y0, TR.x1, TR.y1, { n: 4 }); } });
part({
  id: 'hb12', bbox: bb(324, 520, 646, 580, 20), t: IN(Q.line12[0] + .1, .2), dyn: [Q.line12[0], Q.flat12[1] + .5],
  draw(k, t) {
    const flat = t >= Q.flat12[0];
    // horizontal axis: a rotated copy of heartbeatLine (spikes up)
    heartbeatLine(k, 324, 551, 646, 551, flat ? 0 : (t - Q.line12[0]) * 1.1, 24, 62, flat);
  },
});
part({
  id: 'eye12', bbox: bb(80, 660, 450, 830, 20), t: IN(Q.eye12[0], .25), dyn: [Q.eye12[0], Q.eyeX12[1] + .1],
  draw(k, t, P) {
    eyeIcon(k, 160, 744, .78);
    flood(k, 722, 250, 430, 800, P);
    if (t >= Q.eyeX12[0]) BIG(k, 118, 702, 202, 786, 9);
  },
});
part({ id: 'pl', bbox: boxBB(PL), t: IN(Q.poss1[0], .22), draw(k) { ledgerBox(k, PL.x0, PL.y0, PL.x1, PL.y1, { n: 4 }); } });
part({ id: 'xpl', bbox: bb(PL.x0, PL.y0, PL.x1, PL.y1, 20), t: IN(Q.poss1[0] + .2, .22), draw(k) { BIG(k, PL.x0 + 20, PL.y0 + 20, PL.x1 - 20, PL.y1 - 20, 10); } });
part({ id: 'dv12', bbox: bb(DV.x - 8, DV.y0, DV.x + 8, DV.y1, 10), t: IN(Q.poss2[0] - .05, .2), draw(k) { k.stroke([[DV.x, DV.y0], [DV.x, DV.y1]], LT + 1, { taper: [0, 0] }); } });
part({ id: 'pr', bbox: boxBB(PR), t: IN(Q.poss2[0], .22), draw(k) { ledgerBox(k, PR.x0, PR.y0, PR.x1, PR.y1, { n: 4 }); } });
part({ id: 's2', bbox: boxBB(S2), t: IN(Q.poss2[0] + .05, .22), draw(k) { ledgerBox(k, S2.x0, S2.y0, S2.x1, S2.y1, { n: 4 }); } });
part({
  id: 'cab', bbox: bb(540, 860, 700, 970, 20), t: IN(Q.poss2[0] + .15, .25), dyn: [Q.pulse12[0], Q.pulse12[2] + .6],
  draw(k, t) { const f = t < Q.pulse12[0] ? null : rev(t, [Q.pulse12[0], Q.pulse12[2] + .5]); wavyCable(k, 562, 915, 676, 915, f, 3, 24); },
});
part({
  id: 'q12', bbox: bb(560, 620, 690, 810, 14), t: [Q.q12t[0], Q.q12t[0] + .05], dyn: [Q.q12t[0], Q.q12t[1] + .1],
  draw(k, t) {
    const f = clamp((t - Q.q12t[0]) / (Q.q12t[1] - Q.q12t[0])), cx = 620, cy = 745;
    const pts = [...q([cx - 30, cy - 52], [cx, cy - 98], [cx + 30, cy - 52], 8), ...q([cx + 30, cy - 52], [cx + 26, cy - 22], [cx, cy - 6], 6).slice(1), ...q([cx, cy - 6], [cx - 2, cy + 8], [cx, cy + 18], 3).slice(1)];
    thickPoly(k, pts.slice(0, Math.max(2, Math.round(f * (pts.length - 1)) + 1)), 13, 'R');
    if (f >= .98) k.shape(ell(cx, cy + 46, 12, 12, 10), 'R', { w: 2 });
  },
});
