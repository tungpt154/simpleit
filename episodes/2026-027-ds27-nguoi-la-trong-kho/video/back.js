// The back of the sheet (B7-B11) of ds27 "Người lạ trong kho lương": plain paper, black line and teal, ONE red accent at a time:
//   B7 the red ring on the tick (identity checked) · B8 the red arrow from step one to step two · B9 the red cross on the second step · B10 the red ring on an empty (locked) cell ·
//   B11 the red key (the credential) in the first picture; nothing red in the second.
// Parts: { id, bbox, t:[a,b] print-in, out:[a,b] wash-out, dyn:[a,b] (rebuilt every 8 fps inside this window), draw(k, t, P) }.
// Text lives in main.js (backTags): the plaques, labels and chips.   No digits on the diagrams. No product names.
// What is drawn is exactly what the script says: authentication = checking you are who you say you are; authorization = deciding what you may do / where you may go, a different step, usually after
// authentication; passing step one can still be refused at step two; least privilege = each person only what the job needs, anything not granted is denied by default;
// the machine does not look at faces: whoever presents the right password / key / code is taken to be that person, so keep them safe and check permission on every request.
import { clamp } from '/core/lib.js';
import { LW, LT, ell, q } from './kit.js';
import { thickPoly, bigCross } from './props4.js';
import { miniStore } from './props4.js';
import { dashedInk } from './props9.js';
import { redRing13, bigX13, bigXR13, dashedRect13 } from './props13.js';
import { arrow10, redArrow, miniHouse, miniRoof10 } from './props10.js';
import { slimArrow } from './props8.js';
import { lens } from './props11.js';
import { anvil } from './props.js';
import { Q } from './story.js';
import { user27, door27, key27, eyeSlash27, lock27, tick27, cross27, ledgerIcon27, machine27, theBai27 } from './props27.js';

const rev = (t, [a, b]) => clamp((t - a) / (b - a));
const bb = (x0, y0, x1, y1, m = 18) => [Math.floor(x0 - m), Math.floor(y0 - m), Math.ceil(x1 + m), Math.ceil(y1 + m)];
export const PARTS = [];
const part = p => PARTS.push(p);
const IN = (t, d = .25) => [t, t + d];
const OUT = (t, d = .26) => [t, t + d];
const stopArrow = (k, x0, y0, x1, y1, w = 8) => {   // an arrow that ends in a bar (stopped)
  const horiz = Math.abs(x1 - x0) >= Math.abs(y1 - y0);
  k.stroke([[x0, y0], [x1, y1]], w + 1, { taper: [0, 0] });
  if (horiz) k.stroke([[x1, y1 - 20], [x1, y1 + 20]], w + 3, { taper: [.1, .1] }); else k.stroke([[x1 - 20, y1], [x1 + 20, y1]], w + 3, { taper: [.1, .1] });
};
const seg = (k, x0, y0, x1, y1, w) => k.stroke([[x0, y0], [x1, y1]], w, { taper: [0, 0] });
const gate = (k, x0, y0, x1, y1) => {   // a framed box with straight sides (four straight strokes)
  const w = LW + 1;
  seg(k, x0 - w / 2, y0, x1 + w / 2, y0, w); seg(k, x1, y0, x1, y1, w); seg(k, x1 + w / 2, y1, x0 - w / 2, y1, w); seg(k, x0, y1, x0, y0, w);
  const a = 10, v = LT - 1.4;
  seg(k, x0 + a, y0 + a, x1 - a, y0 + a, v); seg(k, x1 - a, y0 + a, x1 - a, y1 - a, v); seg(k, x1 - a, y1 - a, x0 + a, y1 - a, v); seg(k, x0 + a, y1 - a, x0 + a, y0 + a, v);
};

export const GB = {
  N7: { x0: 450, y0: 520, x1: 690, y1: 1240 },
  UA7: { x: 190, y: 650 }, UB7: { x: 190, y: 1060 },
  DX8: [240, 500, 760],
  COLX10: [390, 570, 750], ROWY10: [760, 920, 1080],
};

// ───────────── B7: authentication: who are you? a user with a name tag goes to the checkpoint; the check says yes; a user without one does not pass ─────────────
part({ id: 'uA7', bbox: bb(120, 580, 340, 740, 12), t: IN(Q.userA7[0], .25), out: OUT(Q.out8), draw(k) { user27(k, GB.UA7.x, GB.UA7.y, 54); } });
part({ id: 'uB7', bbox: bb(120, 990, 340, 1150, 12), t: IN(Q.userB7[0], .25), out: OUT(Q.out8), draw(k) { user27(k, GB.UB7.x, GB.UB7.y, 54); } });
part({ id: 'box7', bbox: bb(GB.N7.x0, GB.N7.y0, GB.N7.x1, GB.N7.y1, 24), t: IN(Q.boxN7[0], .3), out: OUT(Q.out8), draw(k) { gate(k, GB.N7.x0, GB.N7.y0, GB.N7.x1, GB.N7.y1); k.rect(GB.N7.x0 - 12, GB.N7.y1, GB.N7.x1 + 12, GB.N7.y1 + 12, 'K', { w: LT }); } });
part({ id: 'tagA7', bbox: bb(245, 590, 345, 720, 16), t: IN(Q.tagA7[0], .22), out: OUT(Q.out8), draw(k) { theBai27(k, 292, 655, .5, .05); } });
part({ id: 'tagB7', bbox: bb(245, 995, 345, 1125, 16), t: IN(Q.tagB7[0], .22), out: OUT(Q.out8), draw(k) { dashedRect13(k, 262, 1015, 322, 1105, 5, 14, 10); } });
part({ id: 'inA7', bbox: bb(335, 620, 450, 680, 8), t: IN(Q.inA7[0], .2), out: OUT(Q.out8), draw(k) { arrow10(k, 335, 650, 445, 650, 8); } });
part({ id: 'inB7', bbox: bb(335, 1030, 450, 1090, 8), t: IN(Q.inB7[0], .2), out: OUT(Q.out8), draw(k) { arrow10(k, 335, 1060, 445, 1060, 8); } });
part({ id: 'lens7', bbox: bb(490, 800, 660, 960, 14), t: IN(Q.lens7[0], .25), out: OUT(Q.out8), draw(k) { lens(k, 566, 870, 62); k.stroke([[610, 914], [652, 956]], LT + 9, { taper: [.05, .05] }); } });
part({ id: 'tick7', bbox: bb(695, 590, 890, 710, 14), t: IN(Q.tickN7[0], .25), out: OUT(Q.out8), draw(k) { arrow10(k, 695, 650, 770, 650, 8); tick27(k, 830, 650, 40); } });
part({ id: 'ring7', bbox: bb(760, 580, 892, 720, 8), t: [Q.ringN7[0], Q.ringN7[0] + .05], out: OUT(Q.out8), dyn: [Q.ringN7[0], Q.ringN7[1] + .05], draw(k, t) { redRing13(k, 830, 650, 60, 60, clamp((t - Q.ringN7[0]) / .3), 8); } });
part({ id: 'no7', bbox: bb(695, 1000, 890, 1120, 14), t: IN(Q.outB7[0], .25), out: OUT(Q.out8), draw(k) { stopArrow(k, 695, 1060, 765, 1060); cross27(k, 830, 1060, 38, 'K'); } });

// ───────────── B8: authorization: a second step after the first; what may you do, where may you go: three doors, one open to this person ─────────────
GB.DX8.forEach((x, i) => {
  part({ id: 'door8' + i, bbox: bb(x - 60, 1085, x + 60, 1255, 18), t: IN(Q.doors8[i], .22), out: OUT(Q.out9), draw(k) { door27(k, x, 1250, 120, 160); } });
});
part({ id: 'ico8_0', bbox: bb(170, 1000, 320, 1090, 14), t: IN(Q.icons8[0], .22), out: OUT(Q.out9), draw(k) { miniStore(k, 240, 1085, .34); } });
part({ id: 'ico8_1', bbox: bb(430, 1010, 570, 1090, 14), t: IN(Q.icons8[1], .22), out: OUT(Q.out9), draw(k) { anvil(k, 500, 1085, 1.15); } });
part({ id: 'ico8_2', bbox: bb(690, 995, 830, 1105, 14), t: IN(Q.icons8[2], .22), out: OUT(Q.out9), draw(k) { miniHouse(k, 760, 1000, 110); } });
part({ id: 'n8', bbox: bb(400, 525, 600, 605, 22), t: IN(Q.authnBox8[0], .28), out: OUT(Q.out9), draw(k) { gate(k, 400, 525, 600, 605); } });
part({ id: 'nTick8', bbox: bb(640, 525, 740, 605, 14), t: IN(Q.authnBox8[0] + .1, .2), out: OUT(Q.out9), draw(k) { tick27(k, 690, 565, 32); } });
part({ id: 'z8', bbox: bb(330, 690, 670, 865, 22), t: IN(Q.boxZ8[0], .3), out: OUT(Q.out9), draw(k) { gate(k, 330, 690, 670, 865); } });
part({ id: 'zled8', bbox: bb(420, 765, 580, 850, 16), t: IN(Q.ledger8[0], .25), out: OUT(Q.out9), draw(k) { ledgerIcon27(k, 420, 770, 580, 846); } });
part({ id: 'arrInk8', bbox: bb(480, 610, 520, 688, 12), t: IN(Q.arrInk8[0], .22), out: OUT(Q.arrRed8[0], .1), draw(k) { arrow10(k, 500, 612, 500, 686, 8); } });
part({ id: 'arrRed8', bbox: bb(470, 605, 530, 692, 14), t: IN(Q.arrRed8[0], .25), out: OUT(Q.out9), draw(k) { redArrow(k, 500, 612, 500, 686, 11); } });
part({
  id: 'fan8', bbox: bb(200, 860, 800, 1000, 18), t: IN(Q.fan8[0], .25), out: OUT(Q.out9), draw(k) {
    k.stroke([[500, 866], [500, 902]], LT + 3); k.stroke([[240, 902], [760, 902]], LT + 3);
    GB.DX8.forEach(x => arrow10(k, x, 902, x, 988, 8));
  },
});
GB.DX8.forEach((x, i) => part({
  id: 'mark8' + i, bbox: bb(x + 50, 1150, x + 150, 1250, 12), t: IN(Q.doorMark8[i], .22), out: OUT(Q.out9),
  draw(k) { if (i === 0) tick27(k, x + 100, 1195, 32); else cross27(k, x + 100, 1195, 32, 'K'); },
}));

// ───────────── B9: step one passed, step two refused: AuthN tick -> AuthZ red cross -> refused ; the real grandchild stands at the store, a lock on its door ─────────────
part({ id: 'kho9', bbox: bb(560, 770, 900, 970, 24), t: IN(Q.kho9[0], .3), out: OUT(Q.out10), draw(k) { miniStore(k, 730, 965, .85); } });
part({ id: 'user9', bbox: bb(660, 1130, 800, 1260, 12), t: IN(Q.user9[0], .25), out: OUT(Q.out10), draw(k) { user27(k, 730, 1200, 50); } });
part({ id: 'tag9', bbox: bb(780, 1130, 870, 1250, 14), t: IN(Q.tag9[0], .22), out: OUT(Q.out10), draw(k) { theBai27(k, 825, 1200, .42, .05); } });
part({ id: 'arrUser9', bbox: bb(700, 975, 760, 1120, 12), t: IN(Q.arrUser9[0], .22), out: OUT(Q.out10), draw(k) { stopArrow(k, 730, 1125, 730, 985); } });
part({ id: 'lock9', bbox: bb(680, 860, 780, 965, 14), t: IN(Q.lock9[0], .25), out: OUT(Q.out10), draw(k) { lock27(k, 730, 925, 1.0); } });
part({ id: 'tickN9', bbox: bb(400, 590, 520, 690, 14), t: IN(Q.tickN9[0], .25), out: OUT(Q.out10), draw(k) { tick27(k, 460, 640, 42); } });
part({ id: 'arrN9', bbox: bb(250, 700, 290, 800, 10), t: IN(Q.arrN9[0], .22), out: OUT(Q.out10), draw(k) { arrow10(k, 270, 700, 270, 796, 8); } });
part({ id: 'xZ9', bbox: bb(400, 800, 520, 920, 14), t: IN(Q.xZ9[0], .25), out: OUT(Q.out10), draw(k) { cross27(k, 460, 860, 48, 'R'); } });
part({ id: 'arrZ9', bbox: bb(250, 920, 290, 1020, 10), t: IN(Q.arrZ9[0], .22), out: OUT(Q.out10), draw(k) { arrow10(k, 270, 920, 270, 1016, 8); } });

// ───────────── B10: least privilege: a grid of three people and three places; each person has exactly one tick; every other cell is locked by default; one locked cell is ringed in red ─────────────
const COL = GB.COLX10, ROW = GB.ROWY10;
part({
  id: 'grid10', bbox: bb(120, 520, 830, 1160, 22), t: IN(Q.grid10[0], .3), out: OUT(Q.out11), draw(k) {
    ROW.forEach(y => COL.forEach(x => k.rect(x - 62, y - 62, x + 62, y + 62, null, { w: LT + 2 })));
  },
});
ROW.forEach((y, i) => part({ id: 'u10' + i, bbox: bb(150, y - 50, 270, y + 50, 12), t: IN(Q.users10[i], .22), out: OUT(Q.out11), draw(k) { user27(k, 210, y + 4, 44); } }));
part({ id: 'h10_0', bbox: bb(320, 520, 460, 635, 14), t: IN(Q.heads10[0], .22), out: OUT(Q.out11), draw(k) { miniStore(k, COL[0], 630, .33); } });
part({ id: 'h10_1', bbox: bb(500, 560, 640, 640, 14), t: IN(Q.heads10[1], .22), out: OUT(Q.out11), draw(k) { anvil(k, COL[1], 632, 1.15); } });
part({ id: 'h10_2', bbox: bb(680, 520, 820, 635, 14), t: IN(Q.heads10[2], .22), out: OUT(Q.out11), draw(k) { miniHouse(k, COL[2], 545, 110); } });
ROW.forEach((y, i) => part({ id: 'allow10' + i, bbox: bb(COL[i] - 50, y - 50, COL[i] + 50, y + 50, 12), t: IN(Q.allow10[i], .22), out: OUT(Q.out11), draw(k) { tick27(k, COL[i], y, 40); } }));
let li = 0;
ROW.forEach((y, r) => COL.forEach((x, c) => { if (r === c) return; const idx = li++; part({ id: 'lock10' + idx, bbox: bb(x - 40, y - 50, x + 40, y + 46, 12), t: IN(Q.locks10[idx], .18), out: OUT(Q.out11), draw(k) { lock27(k, x, y + 4, .8); } }); }));
part({ id: 'ring10', bbox: bb(COL[1] - 80, ROW[0] - 80, COL[1] + 80, ROW[0] + 80, 14), t: [Q.ring10[0], Q.ring10[0] + .05], out: OUT(Q.out11), dyn: [Q.ring10[0], Q.ring10[1] + .05], draw(k, t) { redRing13(k, COL[1], ROW[0], 74, 74, clamp((t - Q.ring10[0]) / .3), 8); } });

// ───────────── B11: not like the village: the machine cannot look at faces (eye struck through); whoever presents the right key is taken as that person; guard the key; check permission at every request ─────────────
part({ id: 'mac11', bbox: bb(360, 700, 640, 1070, 24), t: IN(Q.machine11[0], .3), out: OUT(Q.s1Off), draw(k) { machine27(k, 360, 700, 640, 1060); } });
part({ id: 'eye11', bbox: bb(400, 530, 600, 670, 14), t: IN(Q.eyeS11[0], .28), out: OUT(Q.s1Off), draw(k) { eyeSlash27(k, 500, 605, 1.25); } });
part({ id: 'uL11', bbox: bb(90, 740, 240, 900, 12), t: IN(Q.userL11[0], .25), out: OUT(Q.s1Off), draw(k) { user27(k, 160, 830, 58); } });
part({ id: 'key11', bbox: bb(90, 930, 290, 1030, 14), t: IN(Q.key11[0], .25), out: OUT(Q.s1Off), draw(k) { key27(k, 190, 980, 1.1, 0, true); } });
part({ id: 'arrIn11', bbox: bb(285, 950, 360, 1010, 8), t: IN(Q.arrIn11[0], .22), out: OUT(Q.s1Off), draw(k) { arrow10(k, 292, 980, 352, 980, 8); } });
part({ id: 'arrOut11', bbox: bb(645, 850, 770, 910, 8), t: IN(Q.arrOut11[0], .22), out: OUT(Q.s1Off), draw(k) { arrow10(k, 650, 880, 765, 880, 8); } });
part({ id: 'uR11', bbox: bb(760, 800, 900, 960, 12), t: IN(Q.userR11[0], .25), out: OUT(Q.s1Off), draw(k) { user27(k, 828, 890, 58); } });
part({ id: 'lockKey11', bbox: bb(110, 1040, 290, 1140, 14), t: IN(Q.lockKey11[0], .25), out: OUT(Q.s1Off), draw(k) { lock27(k, 190, 1110, 1.0); } });
// the second picture: every request meets its own ledger and door
const R11 = [640, 810, 980, 1150];
R11.forEach((y, i) => part({
  id: 'row11' + i, bbox: bb(100, y - 70, 840, y + 90, 16), t: IN(Q.rows11[i], .24), out: OUT(Q.flipB[0], .2), draw(k) {
    arrow10(k, 118, y, 262, y, 8);
    ledgerIcon27(k, 300, y - 50, 440, y + 50);
    arrow10(k, 452, y, 538, y, 8);
    door27(k, 610, y + 72, 100, 132);
    tick27(k, 760, y, 32);
  },
}));
