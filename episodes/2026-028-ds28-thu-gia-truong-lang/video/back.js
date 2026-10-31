// The back of the sheet (B7-B12) of ds28 "Thư giả của trưởng làng": plain paper, black line and teal, ONE red accent at a time:
//   B7 the red bracket round the signature strip · B8 the red X on the key brought by a stranger · B9 the red tick of the check · B10 the red warning of the leaked key ·
//   B11 (none: the black X on the eye) · B12 the signature strip that turns red.
// Parts: { id, bbox, t:[a,b] print-in, out:[a,b] wash-out, dyn:[a,b] (rebuilt every 8 fps inside this window), draw(k, t, P) }.
// Text lives in main.js (backTags): the plaques, labels and chips.   No digits on the diagrams. No units, no product names.
// What is drawn is what the script says: a digital signature is made from the content of the letter with the private key (the seal of cụ Bá), checked with the public key,
// which must come from a trusted place (the board at the communal house); a match shows the letter unchanged (integrity) and signed by the holder of the key (authenticity);
// the design prevents forging without the private key but a leaked key lets a thief sign; signing is not encrypting (the signed letter can be read, an encrypted one is hidden);
// the village seal is stamped alike on any sheet, a digital signature is tied to the content (change a word and it no longer matches).
import { clamp } from '/core/lib.js';
import { LW, LT, ell, q } from './kit.js';
import { thickPoly } from './props4.js';
import { dashedInk } from './props9.js';
import { bigX13 } from './props13.js';
import { eyeIcon } from './props10.js';
import { slimArrow } from './props8.js';
import { Q } from './story.js';
import { user25, stopArrow25, key28, strip28, letter28, hashBars28, tick28, sealStamp28, sealBox28, roofBoard28, letterSeal28 } from './props28.js';
import { dashedRect13 } from './props13.js';

const rev = (t, [a, b]) => clamp((t - a) / (b - a));
const bb = (x0, y0, x1, y1, m = 18) => [Math.floor(x0 - m), Math.floor(y0 - m), Math.ceil(x1 + m), Math.ceil(y1 + m)];
export const PARTS = [];
const part = p => PARTS.push(p);
const IN = (t, d = .25) => [t, t + d];
const OUT = (t, d = .26) => [t, t + d];
const redTri = (k, cx, cy, r) => { thickPoly(k, [[cx, cy - r], [cx + r * 1.05, cy + r * .75], [cx - r * 1.05, cy + r * .75], [cx, cy - r]], 11, 'R'); k.stroke([[cx, cy - r * .3], [cx, cy + r * .2]], LT + 3, { taper: [0, 0] }); k.dot('K', cx, cy + r * .5, 4.4); };
const lock28 = (k, cx, cy, s) => { k.at(cx, cy, s, 1, () => { k.stroke(q([-26, -20], [-26, -78], [0, -78], 6).concat(q([0, -78], [26, -78], [26, -20], 6)), LT + 4); k.rect(-42, -24, 42, 44, null, { w: LW }); k.rect(-34, -16, 34, 36, null, { w: LT - 1 }); k.dot('K', 0, 8, 7); k.stroke([[0, 10], [0, 28]], LT + 2); }); };
const OUTB = Q.out9;

export const GB = {};

// ───────────── B7: the signed letter: the letter, its strip of marks, the seal of cụ Bá as a small icon pointing at the strip ─────────────
part({ id: 'letter7', bbox: bb(180, 520, 600, 1040, 22), t: IN(Q.letter7[0], .3), out: OUT(Q.out8), draw(k) { letter28(k, 190, 520, 590, 1040, { rows: [1, .8, 1, .65, .95, .75, .9] }); } });
part({ id: 'strip7', bbox: bb(180, 1040, 600, 1135, 22), t: IN(Q.strip7[0], .3), out: OUT(Q.out8), draw(k) { strip28(k, 190, 1046, 590, 1128); } });
part({ id: 'seal7', bbox: bb(610, 900, 880, 1260, 24), t: IN(Q.seal7[0], .3), out: OUT(Q.out8), draw(k) { sealStamp28(k, 770, 1230, 2.3); slimArrow(k, 700, 1087, 625, 1087, 9); } });
part({ id: 'br7', bbox: bb(166, 1030, 614, 1148, 24), t: IN(Q.redBr7[0], .3), out: OUT(Q.out8), draw(k) { thickPoly(k, [[172, 1032], [608, 1032], [608, 1142], [172, 1142], [172, 1032]], 10, 'R'); } });

// ───────────── B8: a pair of keys: the private one signs (solid key, box with the seal, padlock), the public one checks (outline key, everyone has it, taken from the trusted board) ─────────────
part({ id: 'keyA8', bbox: bb(60, 440, 450, 620, 20), t: IN(Q.keyA8[0], .3), out: OUT(Q.out9), draw(k) { key28(k, 270, 530, 1.8, { fill: 'G' }); } });
part({ id: 'keyB8', bbox: bb(520, 440, 880, 620, 20), t: IN(Q.keyB8[0], .3), out: OUT(Q.out9), draw(k) { key28(k, 700, 530, 1.8, { fill: null }); dashedInk(k, 452, 530, 516, 530, 6, 12, 10); } });
part({ id: 'box8', bbox: bb(120, 840, 420, 1130, 24), t: IN(Q.box8[0], .3), out: OUT(Q.out9), draw(k) { sealBox28(k, 270, 1120, 1.15, true, true); } });
part({ id: 'lock8', bbox: bb(200, 960, 340, 1130, 14), t: IN(Q.lock8[0], .3), out: OUT(Q.out9), draw(k) { lock28(k, 270, 1085, 1.5); } });
[590, 700, 810].forEach((x, i) => part({ id: 'user8' + i, bbox: bb(x - 60, 290, x + 60, 470, 12), t: IN(Q.users8[i], .25), out: OUT(Q.out9), draw(k) { user25(k, x, 365, 44); slimArrow(k, 700 + (x - 700) * .35, 462, x, 412, 6); } }));
part({ id: 'board8', bbox: bb(440, 820, 750, 1135, 24), t: IN(Q.board8[0], .3), out: OUT(Q.out9), draw(k) { roofBoard28(k, 590, 1120, .95); } });
part({ id: 'stray8', bbox: bb(740, 920, 890, 1070, 10), t: IN(Q.stray8[0], .25), out: OUT(Q.out9), draw(k) { key28(k, 815, 1000, .7, { fill: null, rot: -.25 }); } });
part({ id: 'x8', bbox: bb(740, 920, 890, 1075, 24), t: IN(Q.x8[0], .25), out: OUT(Q.out9), draw(k) { thickPoly(k, [[760, 950], [872, 1062]], 11, 'R'); thickPoly(k, [[872, 950], [760, 1062]], 11, 'R'); } });

// ───────────── B9: the letter goes through a short digest, is signed with the private key into a strip; checking: the strip + the letter + the public key give a match ─────────────
part({ id: 'letter9', bbox: bb(100, 400, 270, 660, 22), t: IN(Q.letter9[0], .3), out: OUT(Q.out10), draw(k) { letter28(k, 105, 405, 265, 655, { rows: [1, .8, 1, .7] }); } });
part({ id: 'arrA9', bbox: bb(272, 505, 378, 555, 8), t: IN(Q.arrA9[0], .22), out: OUT(Q.out10), draw(k) { slimArrow(k, 277, 530, 372, 530, 9); } });
part({ id: 'hbox9', bbox: bb(380, 440, 540, 620, 14), t: IN(Q.hbox9[0], .25), out: OUT(Q.out10), draw(k) { dashedRect13(k, 385, 445, 535, 615, 6, 18, 12); } });
part({ id: 'arrB9', bbox: bb(545, 505, 650, 555, 8), t: IN(Q.arrB9[0], .22), out: OUT(Q.out10), draw(k) { slimArrow(k, 548, 530, 645, 530, 9); } });
part({ id: 'strip9', bbox: bb(650, 480, 895, 580, 22), t: IN(Q.strip9[0], .3), out: OUT(Q.out10), draw(k) { strip28(k, 655, 485, 885, 575); } });
part({ id: 'keyS9', bbox: bb(540, 330, 680, 480, 14), t: IN(Q.keyS9[0], .25), out: OUT(Q.out10), draw(k) { key28(k, 600, 385, .8, { fill: 'G' }); slimArrow(k, 600, 426, 600, 505, 6); } });
part({ id: 'bars9', bbox: bb(390, 450, 530, 610, 8), t: IN(Q.bars9[0], .25), out: OUT(Q.out10), draw(k) { hashBars28(k, 398, 462, 522, 604); } });
part({ id: 'bundle9', bbox: bb(100, 830, 260, 1050, 22), t: IN(Q.bundle9[0], .3), out: OUT(Q.out10), draw(k) { letter28(k, 105, 840, 255, 990, { rows: [1, .8, .9] }); strip28(k, 105, 994, 255, 1040); } });
part({ id: 'arrC9', bbox: bb(262, 905, 350, 955, 8), t: IN(Q.arrC9[0], .22), out: OUT(Q.out10), draw(k) { slimArrow(k, 267, 930, 345, 930, 9); } });
part({ id: 'keyB9', bbox: bb(350, 860, 590, 1000, 18), t: IN(Q.keyB9[0], .3), out: OUT(Q.out10), draw(k) { key28(k, 470, 930, 1.1, { fill: null }); } });
part({ id: 'arrD9', bbox: bb(585, 905, 670, 955, 8), t: IN(Q.arrD9[0], .22), out: OUT(Q.out10), draw(k) { slimArrow(k, 590, 930, 665, 930, 9); } });
part({ id: 'tick9', bbox: bb(670, 860, 810, 1000, 20), t: IN(Q.tick9[0], .3), out: OUT(Q.out10), draw(k) { tick28(k, 740, 930, 52, true); } });
part({ id: 'user9', bbox: bb(70, 1130, 190, 1280, 12), t: IN(Q.user9[0], .25), out: OUT(Q.out10), draw(k) { user25(k, 130, 1225, 52); } });
part({ id: 'keyA9', bbox: bb(170, 1160, 350, 1280, 14), t: IN(Q.keyA9[0], .25), out: OUT(Q.out10), draw(k) { key28(k, 262, 1215, .8, { fill: 'G' }); } });
part({ id: 'arrE9', bbox: bb(335, 1190, 415, 1245, 8), t: IN(Q.arrE9[0], .22), out: OUT(Q.out10), draw(k) { slimArrow(k, 340, 1215, 398, 1215, 8); } });
part({ id: 'tick9b', bbox: bb(400, 1160, 500, 1270, 16), t: IN(Q.tick9b[0], .3), out: OUT(Q.out10), draw(k) { tick28(k, 452, 1215, 38, false); } });

// ───────────── B10: without the private key a forger cannot make a valid strip (arrow stopped, ghost strip); a leaked key lets him sign (red warning, a solid strip) ─────────────
part({ id: 'userA10', bbox: bb(70, 560, 230, 730, 12), t: IN(Q.userA10[0], .25), out: OUT(Q.out11), draw(k) { user25(k, 150, 660, 58); } });
part({ id: 'ghost10', bbox: bb(650, 600, 895, 710, 14), t: IN(Q.ghost10[0], .25), out: OUT(Q.out11), draw(k) { strip28(k, 655, 605, 885, 705, { ghost: true }); } });
part({ id: 'stopA10', bbox: bb(235, 630, 520, 690, 14), t: IN(Q.stopA10[0], .25), out: OUT(Q.out11), draw(k) { stopArrow25(k, 240, 660, 480); } });
part({ id: 'x10', bbox: bb(500, 610, 620, 710, 20), t: IN(Q.x10[0], .25), out: OUT(Q.out11), draw(k) { bigX13(k, 525, 625, 595, 695, 11); } });
part({ id: 'keyDrop10', bbox: bb(240, 780, 500, 930, 14), t: IN(Q.keyDrop10[0], .25), out: OUT(Q.out11), draw(k) { key28(k, 370, 850, 1.0, { fill: 'G', rot: .5 }); } });
part({ id: 'warn10', bbox: bb(290, 700, 450, 800, 14), t: IN(Q.warn10[0], .25), out: OUT(Q.out11), draw(k) { redTri(k, 370, 745, 40); } });
part({ id: 'userB10', bbox: bb(70, 850, 230, 1020, 12), t: IN(Q.userB10[0], .25), out: OUT(Q.out11), draw(k) { user25(k, 150, 950, 58); } });
part({ id: 'arrB10', bbox: bb(235, 910, 645, 980, 14), t: IN(Q.arrB10[0], .25), out: OUT(Q.out11), draw(k) { slimArrow(k, 240, 945, 635, 945, 10); } });
part({ id: 'stripB10', bbox: bb(650, 890, 895, 1000, 18), t: IN(Q.stripB10[0], .3), out: OUT(Q.out11), draw(k) { strip28(k, 655, 895, 885, 995); } });

// ───────────── B11: signing is not encrypting: the signed letter is read by anyone; the encrypted one is blotted out and locked ─────────────
part({ id: 'letterL11', bbox: bb(130, 520, 410, 960, 22), t: IN(Q.letterL11[0], .3), out: OUT(Q.out12), draw(k) { letter28(k, 135, 520, 405, 880, { rows: [1, .8, 1, .7, .9] }); strip28(k, 135, 884, 405, 950); } });
part({ id: 'eyeL11', bbox: bb(180, 1010, 460, 1170, 18), t: IN(Q.eyeL11[0], .25), out: OUT(Q.out12), draw(k) { eyeIcon(k, 260, 1090, 1.15); tick28(k, 395, 1090, 36, false); } });
part({ id: 'letterR11', bbox: bb(550, 520, 830, 960, 22), t: IN(Q.letterR11[0], .3), out: OUT(Q.out12), draw(k) { letter28(k, 555, 520, 825, 880, { rows: [1, .8, 1, .7, .9] }); strip28(k, 555, 884, 825, 950); } });
part({ id: 'cover11', bbox: bb(550, 520, 830, 880, 22), t: IN(Q.cover11[0], .3), out: OUT(Q.out12), draw(k) { letter28(k, 555, 520, 825, 880, { rows: [1, .8, 1, .7, .9], cover: true }); } });
part({ id: 'lock11', bbox: bb(570, 560, 810, 880, 14), t: IN(Q.lock11[0], .3), out: OUT(Q.out12), draw(k) { lock28(k, 690, 740, 2.6); } });
part({ id: 'eyeX11', bbox: bb(570, 1010, 820, 1170, 24), t: IN(Q.eyeX11[0], .25), out: OUT(Q.out12), draw(k) { eyeIcon(k, 690, 1090, 1.15); bigX13(k, 640, 1050, 740, 1135, 11); } });

// ───────────── B12: the seal is stamped alike on any sheet; the digital signature belongs to the content: change one word and it no longer matches ─────────────
const SH = [{ x: 195, rows: 2 }, { x: 500, rows: 4 }, { x: 795, rows: 3 }];
SH.forEach((s, i) => part({ id: 'sheet12' + i, bbox: bb(s.x - 100, 630, s.x + 100, 930, 22), t: IN(Q.sheets12[i], .25), out: OUT(Q.flipB[0], .2), draw(k) { letterSeal28(k, s.x, 780, 200, 290, 'ok', s.rows + 1, 0, 'K', 68); } }));
part({ id: 'letter12', bbox: bb(100, 955, 330, 1155, 22), t: IN(Q.letter12[0], .3), out: OUT(Q.flipB[0], .2), draw(k) { letter28(k, 105, 960, 325, 1075, { rows: [1, .8, .95] }); } });
part({ id: 'strip12', bbox: bb(100, 1075, 330, 1155, 22), t: IN(Q.strip12[0], .3), out: OUT(Q.flipB[0], .2), draw(k) { strip28(k, 105, 1079, 325, 1123); } });
part({ id: 'arr12', bbox: bb(335, 995, 560, 1055, 8), t: IN(Q.letter12b[0] - .2, .22), out: OUT(Q.flipB[0], .2), draw(k) { slimArrow(k, 345, 1025, 520, 1025, 9); } });
part({ id: 'letter12b', bbox: bb(560, 955, 790, 1155, 22), t: IN(Q.letter12b[0], .3), out: OUT(Q.flipB[0], .2), draw(k) { letter28(k, 565, 960, 785, 1075, { rows: [1, .8, .95], edit: 1 }); } });
part({
  id: 'strip12b', bbox: bb(560, 1075, 790, 1155, 22), t: IN(Q.letter12b[0] + .1, .3), out: OUT(Q.flipB[0], .2), dyn: [Q.red12[0] - .05, Q.red12[0] + .05],
  draw(k, t) { strip28(k, 565, 1079, 785, 1123, { fill: t >= Q.red12[0] ? 'R' : 'G' }); },
});
