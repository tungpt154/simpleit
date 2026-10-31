// The back of the sheet (B8-B12) of ds19 "Mười bao gạo đi nửa đường": plain paper, black line and teal, ONE red accent group at a time:
//   B8 the red write arrow A -> B · B9 the red crack of the lock · B10 the red way-back arrows, then the red ring on the old row · B11 the red ring on the coordinator · B12 the red tick on the single row.
// Parts: { id, bbox, t:[a,b] print-in, out:[a,b] wash-out, dyn:[a,b] (rebuilt every 8 fps inside this window), draw(k, t, P) }.
// Text lives in main.js (backTags): the labels and chips.   No digits on the diagrams: every "quantity" is a picture (tally strokes). No units, no product names.
// What is drawn is exactly what the script says: one write spans two databases (A = sổ xóm Đông, B = sổ xóm Đoài); atomicity = all operations or none, locked inside ONE database, not by itself across two;
// saga = a chain of small steps, each with a compensating action (a NEW line, the old one stays) and the half-done state can be seen; two-phase commit = prepare, hold locks, wait for the coordinator; it hangs if the
// coordinator fails while the parties are holding; on a network a missing answer looks the same as slow, so each step must be repeatable without a duplicate (the order-number tag from episode 7, as a picture).
import { lerp, clamp, ss } from '/core/lib.js';
import { LW, LT, ell, q } from './kit.js';
import { Q } from './story.js';
import { thickPoly } from './props4.js';
import { checkMark, qMark, tally, dots3 } from './props.js';
import { dashedInk } from './props9.js';
import { eyeIcon, hourglass } from './props10.js';
import { redRing13 } from './props13.js';
import { CAST } from './cast.js';
import { frame19, miniSo19, dbBox19, lan19, opCard19, lock19, hand19, lamp19, tag19, loop19, fog19, xeBo19, tallyW } from './props19.js';

const rev = (t, [a, b]) => clamp((t - a) / (b - a));
const bb = (x0, y0, x1, y1, m = 18) => [Math.floor(x0 - m), Math.floor(y0 - m), Math.ceil(x1 + m), Math.ceil(y1 + m)];
export const PARTS = [];
const part = p => PARTS.push(p);
const IN = (t, d = .25) => [t, t + d];
const at = (t, d = .05) => [t, t + d];

// geometry of the diagrams (shared with main.js, which sets the labels and chips)
export const GB = {
  A8: { x0: 290, y0: 540, x1: 710, y1: 720 }, B8: { x0: 290, y0: 920, x1: 710, y1: 1100 },
  S9: { x0: 160, y0: 490, x1: 760, y1: 760 }, A9: { x0: 100, y0: 900, x1: 470, y1: 1060 }, B9: { x0: 530, y0: 900, x1: 900, y1: 1060 },
  ST: [{ x0: 110, y0: 520, x1: 300, y1: 660 }, { x0: 395, y0: 520, x1: 585, y1: 660 }, { x0: 680, y0: 520, x1: 870, y1: 660 }],
  LED10: { x0: 290, y0: 880, x1: 690, y1: 1050 },
  C11: { x0: 230, y0: 500, x1: 750, y1: 680 }, P1: { x0: 100, y0: 900, x1: 440, y1: 1060 }, P2: { x0: 560, y0: 900, x1: 900, y1: 1060 },
  STEP12: { x0: 110, y0: 1060, x1: 330, y1: 1200 }, LED12: { x0: 560, y0: 1040, x1: 880, y1: 1220 },
};
const { A8, B8, S9, A9, B9, ST, LED10, C11, P1, P2, STEP12, LED12 } = GB;
const cxOf = b => (b.x0 + b.x1) / 2;

// ───────────── B8: two boxes (two databases), one write arrow across them ─────────────
part({ id: 'dbA', bbox: bb(A8.x0, A8.y0, A8.x1, A8.y1, 24), t: IN(Q.boxA[0], .3), out: Q.out8, draw(k) { dbBox19(k, A8.x0, A8.y0, A8.x1, A8.y1, { rows: [] }); } });
part({ id: 'dbB', bbox: bb(B8.x0, B8.y0, B8.x1, B8.y1, 24), t: IN(Q.boxB[0], .3), out: Q.out8, draw(k) { dbBox19(k, B8.x0, B8.y0, B8.x1, B8.y1, { rows: [] }); } });
part({ id: 'write8', bbox: bb(440, 700, 560, 930, 24), t: IN(Q.wArrow[0], .4), out: Q.out8, draw(k) { lan19(k, [[cxOf(A8), A8.y1 + 6], [cxOf(A8), B8.y0 - 6]], { w: 12, red: true }); } });

// ───────────── B9: ONE database (two operations, a lock round them, both done or none) ; TWO databases (the lock splits) ─────────────
part({ id: 'one9', bbox: bb(S9.x0, S9.y0, S9.x1, S9.y1, 24), t: IN(Q.one9[0], .3), out: Q.out9, draw(k) { frame19(k, S9.x0, S9.y0, S9.x1, S9.y1); } });
part({
  id: 'ops9', bbox: bb(230, 610, 690, 700, 20), t: IN(Q.ops9[0], .25), out: Q.out9, dyn: [Q.gone9[0] - .05, Q.gone9[0] + .1],
  draw(k, t) { const g = t >= Q.gone9[0]; opCard19(k, 330, 655, 150, 60, { ghost: g }); opCard19(k, 590, 655, 150, 60, { ghost: g }); },
});
part({
  id: 'lock9', bbox: bb(225, 560, 695, 710, 24), t: IN(Q.lockIn[0], .3), out: Q.out9,
  draw(k) { k.rect(232, 610, 688, 700, null, { w: LW - 1 }); lock19(k, 460, 625, .78, 'closed'); },
});
part({ id: 'tick9a', bbox: bb(300, 705, 360, 765, 10), t: IN(Q.tick9[0], .2), out: [Q.gone9[0], Q.gone9[0] + .05], draw(k) { checkMark(k, 330, 725, 22); } });
part({ id: 'tick9b', bbox: bb(560, 705, 620, 765, 10), t: IN(Q.tick9[1], .2), out: [Q.gone9[0], Q.gone9[0] + .05], draw(k) { checkMark(k, 590, 725, 22); } });
part({
  id: 'two9', bbox: bb(A9.x0, A9.y0, B9.x1, B9.y1, 24), t: IN(Q.two9[0], .3), out: Q.out9,
  draw(k) { dbBox19(k, A9.x0, A9.y0, A9.x1, A9.y1, { rows: [] }); dbBox19(k, B9.x0, B9.y0, B9.x1, B9.y1, { rows: [] }); opCard19(k, 312, 1012, 130, 44); opCard19(k, 742, 1012, 130, 44); },
});
part({ id: 'lockHalf', bbox: bb(440, 740, 560, 880, 24), t: IN(Q.lockHalves[0], .25), out: at(Q.crack9[0]), draw(k) { lock19(k, 500, 830, .9, 'closed'); } });
part({ id: 'lockCrack', bbox: bb(430, 740, 570, 880, 30), t: at(Q.crack9[0]), out: Q.out9, draw(k) { lock19(k, 500, 830, .9, 'broken'); } });

// ───────────── B10: saga = three small steps, each with its way back (red), then "gỡ = ghi thêm" (the old row stays, red ring), then the half-done state seen by an eye ─────────────
ST.forEach((b, i) => {
  part({ id: 'st' + i, bbox: bb(b.x0, b.y0, b.x1, b.y1, 22), t: IN(Q.step10[i], .25), out: Q.out10, dyn: [Q.half10[0] - .05, Q.half10[0] + .05],
    draw(k, t) { frame19(k, b.x0, b.y0, b.x1, b.y1); miniSo19(k, cxOf(b), (b.y0 + b.y1) / 2, .9); if (i === 1 && t >= Q.half10[0]) for (let j = 0; j < 5; j++) k.stroke([[cxOf(b) + 8 + j * 16, b.y0 + 18], [cxOf(b) - 22 + j * 16, b.y1 - 18]], LT - .5, { taper: [.2, .2] }); } });
});
[0, 1].forEach(i => part({ id: 'fwd' + i, bbox: bb(ST[i].x1, 560, ST[i + 1].x0, 620, 20), t: IN(Q.fwd10[i], .25), out: Q.out10, draw(k) { lan19(k, [[ST[i].x1 + 6, 590], [ST[i + 1].x0 - 6, 590]], { w: 8 }); } }));
ST.forEach((b, i) => {
  part({ id: 'rev' + i, bbox: bb(b.x0, 690, b.x1, 730, 22), t: IN(Q.rev10[i], .25), out: at(Q.ring10[0]), draw(k) { lan19(k, [[b.x1 - 10, 710], [b.x0 + 10, 710]], { w: 10, red: true }); } });
  part({ id: 'revInk' + i, bbox: bb(b.x0, 690, b.x1, 730, 22), t: at(Q.ring10[0]), out: Q.out10, draw(k) { lan19(k, [[b.x1 - 10, 710], [b.x0 + 10, 710]], { w: 8 }); } });
});
const rowY10 = i => LED10.y0 + 50 + i * 70;
part({
  id: 'led10', bbox: bb(LED10.x0, LED10.y0, LED10.x1, LED10.y1, 22), t: IN(Q.led10[0], .3), out: Q.out10,
  draw(k) { frame19(k, LED10.x0, LED10.y0, LED10.x1, LED10.y1); k.stroke([[LED10.x0 + 40, rowY10(0)], [LED10.x0 + 76, rowY10(0)]], LT + 4, { taper: [.1, .1] }); tally(k, LED10.x0 + 130, rowY10(0), 3, .8); },
});
part({
  id: 'row2_10', bbox: bb(LED10.x0, rowY10(1) - 36, LED10.x1, rowY10(1) + 36, 14), t: IN(Q.row2_10[0], .3), out: Q.out10,
  draw(k) { k.stroke([[LED10.x0 + 40, rowY10(1)], [LED10.x0 + 76, rowY10(1)]], LT + 4, { taper: [.1, .1] }); k.stroke([[LED10.x0 + 58, rowY10(1) - 18], [LED10.x0 + 58, rowY10(1) + 18]], LT + 4, { taper: [.1, .1] }); tally(k, LED10.x0 + 130, rowY10(1), 3, .8); },
});
part({ id: 'ring10', bbox: bb(LED10.x0, rowY10(0) - 50, LED10.x1, rowY10(0) + 50, 24), t: at(Q.ring10[0]), out: Q.out10, dyn: [Q.ring10[0], Q.ring10[0] + .4],
  draw(k, t) { redRing13(k, cxOf(LED10) - 12, rowY10(0), 150, 40, rev(t, [Q.ring10[0], Q.ring10[0] + .3]), 8); } });
part({ id: 'eye10', bbox: bb(400, 430, 580, 530, 20), t: IN(Q.eye10[0], .3), out: Q.out10, draw(k) { eyeIcon(k, cxOf(ST[1]), 462, .8); dashedInk(k, cxOf(ST[1]), 496, cxOf(ST[1]), 514, 5, 8, 6); } });

// ───────────── B11: two-phase commit = a coordinator (chú Tào's lamp), two parties that are ready and hold their locks; the lamp goes out, the red ring, the parties hang ─────────────
part({
  id: 'coord', bbox: bb(C11.x0, C11.y0, C11.x1, C11.y1, 26), t: IN(Q.coord11[0], .3), out: Q.out11, dyn: [Q.fail11[0] - .05, Q.fail11[0] + .1],
  draw(k, t) { frame19(k, C11.x0, C11.y0, C11.x1, C11.y1); k.opt = {}; CAST.chuTao.draw(k, C11.x0 + 62, C11.y1 - 8, .26, 1); lamp19(k, C11.x1 - 52, C11.y1 - 14, .95, t < Q.fail11[0]); },
});
[[P1, 0], [P2, 1]].forEach(([b, i]) => part({ id: 'party' + i, bbox: bb(b.x0, b.y0 - 110, b.x1, b.y1, 24), t: IN(Q.part11[0] + i * .1, .3), out: Q.out11, draw(k) { dbBox19(k, b.x0, b.y0, b.x1, b.y1, { rows: [] }); } }));
const prepPath = (i) => i ? [[620, C11.y1 + 6], [650, P2.y0 - 14]] : [[380, C11.y1 + 6], [190, P1.y0 - 14]];
[0, 1].forEach(i => part({ id: 'prep' + i, bbox: bb(150, C11.y1, 720, P1.y0, 30), t: IN(Q.prep11[0] + i * .1, .3), out: Q.out11, draw(k) { lan19(k, prepPath(i), { w: 8 }); } }));
[[P1, 0], [P2, 1]].forEach(([b, i]) => part({ id: 'hand' + i, bbox: bb(b.x1 - 120, b.y0 - 110, b.x1 - 20, b.y0 + 10, 14), t: IN(Q.hands11[0] + i * .1, .25), out: Q.out11, draw(k) { hand19(k, b.x1 - 70, b.y0 + 4, .72); } }));
[[P1, 0], [P2, 1]].forEach(([b, i]) => part({ id: 'lock' + i, bbox: bb(b.x1 - 120, b.y0 + 50, b.x1 - 20, b.y1, 12), t: IN(Q.lock11[0] + i * .1, .25), out: Q.out11, draw(k) { lock19(k, b.x1 - 70, b.y1 - 40, .62, 'closed'); } }));
[0, 1].forEach(i => part({ id: 'commit' + i, bbox: bb(150, C11.y1, 800, P1.y0, 30), t: IN(Q.commit11[0] + i * .1, .3), out: Q.out11, draw(k) { const p = prepPath(i).map(([x, y]) => [x + 40, y]); lan19(k, p, { w: 7, dashed: true }); } }));
part({ id: 'ring11', bbox: bb(C11.x0 - 60, C11.y0 - 50, C11.x1 + 60, C11.y1 + 50, 20), t: at(Q.ring11[0]), out: Q.out11, dyn: [Q.ring11[0], Q.ring11[0] + .4],
  draw(k, t) { redRing13(k, cxOf(C11), (C11.y0 + C11.y1) / 2, 320, 130, rev(t, [Q.ring11[0], Q.ring11[0] + .3]), 8); } });
part({ id: 'glass11', bbox: bb(440, 910, 560, 1050, 14), t: IN(Q.freeze11[0], .25), out: Q.out11, draw(k) { hourglass(k, 500, 985, .56, 2); } });

// ───────────── B12: "khác với làng": the cart is seen when it breaks; on a network only silence ; a step repeated with the same tag is written once ─────────────
part({
  id: 'cart12', bbox: bb(180, 540, 900, 790, 14), t: IN(Q.cartSee12[0], .3), dyn: [Q.fog12[0], Q.fog12[1] + .7],
  draw(k, t) { xeBo19(k, 440, 770, .8, 1, { broken: true }); const f = rev(t, [Q.fog12[0], Q.fog12[0] + .6]); if (f > 0) fog19(k, 170, 560, 900, 780, 3); },
});
part({
  id: 'dots12', bbox: bb(560, 560, 900, 660, 12), t: at(Q.dots12[0] - .02), dyn: [Q.dots12[0], Q.dots12[2] + .5],
  draw(k, t) { const n = Q.dots12.filter(w => t >= w).length; for (let i = 0; i < n; i++) k.dot('K', 640 + i * 48, 640, 9); },
});
part({ id: 'step12', bbox: bb(STEP12.x0 - 70, STEP12.y0 - 110, STEP12.x1 + 30, STEP12.y1 + 30, 20), t: IN(Q.retry12[0], .3), draw(k) { frame19(k, STEP12.x0, STEP12.y0, STEP12.x1, STEP12.y1); miniSo19(k, cxOf(STEP12), (STEP12.y0 + STEP12.y1) / 2, .9); loop19(k, cxOf(STEP12), STEP12.y0 - 54, 40, 7); } });
part({ id: 'tag12', bbox: bb(STEP12.x0 - 70, STEP12.y0 - 70, STEP12.x0 + 90, STEP12.y0 + 40, 14), t: IN(Q.tag12[0], .25), draw(k) { tag19(k, STEP12.x0 + 20, STEP12.y0 - 8, .95); } });
part({ id: 'send12', bbox: bb(336, 1070, 556, 1190, 20), t: IN(Q.retry12[0] + .1, .3), draw(k) { lan19(k, [[342, 1098], [552, 1098]], { w: 8 }); lan19(k, [[342, 1162], [552, 1162]], { w: 8 }); } });
part({
  id: 'led12', bbox: bb(LED12.x0, LED12.y0, LED12.x1, LED12.y1, 22), t: IN(Q.retry12[0] + .2, .3), draw(k) { frame19(k, LED12.x0, LED12.y0, LED12.x1, LED12.y1); },
});
part({
  id: 'row12', bbox: bb(LED12.x0, LED12.y0, LED12.x1, LED12.y1, 22), t: IN(Q.one12[0], .3), dyn: [Q.one12[0], Q.one12[0] + .4],
  draw(k, t) { const cy = (LED12.y0 + LED12.y1) / 2; tally(k, LED12.x0 + 60, cy, 3, 1); thickPoly(k, [[LED12.x1 - 110, cy], [LED12.x1 - 82, cy + 28], [LED12.x1 - 36, cy - 30]], 12, 'R'); },
});
