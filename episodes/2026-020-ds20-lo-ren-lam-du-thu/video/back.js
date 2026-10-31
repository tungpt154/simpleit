// The back of the sheet (B7-B13) of ds20 "Lò rèn làm đủ thứ": plain paper, black line and teal, ONE red accent at a time:
//   B7 the red frame of the block · B9 the red ring on A, the red wire, the red ring + crack on B · B10 the red frame of the block (rebuilt and shipped whole), then the red copy ·
//   B11 the red zone frames (the boundaries) · B12 the red frame of the pot's own box · B13 the red ring on the hole in the wall.
// Parts: { id, bbox, t:[a,b] print-in, out:[a,b] wash-out, dyn:[a,b] (rebuilt every 8 fps inside this window), draw(k, t, P) }.
// Text lives in main.js (backTags): the plaques, labels and chips.   No digits on the diagrams except the words of the script. No units, no product names.
// What is drawn is exactly what the script says: a monolith = one block that holds every function and is deployed together; coupling = parts tied so that a change in one breaks another;
// a change to a small part means the whole block is rebuilt and deployed, more capacity for one part means the whole block is multiplied; a modular monolith = still one deployment,
// but strict boundaries with a door (public API) each; a part is split out only when it needs its own deploy / scale; a boundary inside code is invisible and can be breached.
import { clamp } from '/core/lib.js';
import { LW, LT, ell, q } from './kit.js';
import { thickPoly } from './props4.js';
import { dashedGhostArrow, dashedInk } from './props9.js';
import { redRing13 } from './props13.js';
import { arrow10 } from './props10.js';
import { slimArrow } from './props8.js';
import { Q } from './story.js';
import { BLK, ICON_X, ICON_KIND, icon20, icons20, khoi20, wire20, zone20, zoneBox, chimney20, vachVo20, frame20 } from './props20.js';

const rev = (t, [a, b]) => clamp((t - a) / (b - a));
const bb = (x0, y0, x1, y1, m = 18) => [Math.floor(x0 - m), Math.floor(y0 - m), Math.ceil(x1 + m), Math.ceil(y1 + m)];
export const PARTS = [];
const part = p => PARTS.push(p);
const IN = (t, d = .25) => [t, t + d];
const OUT = (t, d = .26) => [t, t + d];
const cnt = (t, arr) => arr.filter(w => t >= w).length;

// geometry shared with main.js
export const GB = {
  BLK, ICON_X,
  BLK2: { x0: 110, y0: 860, x1: 890, y1: 1160, iy: 990 },
  POT12: { y0: 940, y1: 1110 },
  F13: { x0: 110, y0: 620, x1: 890, y1: 920 },
};
const B2 = GB.BLK2, P12 = GB.POT12, F13 = GB.F13;

// ───────────── B7: the block (a frame that holds everything); it turns red at the word "monolith", then the four goods are put in; one arrow = deployed together ─────────────
part({ id: 'blk', bbox: bb(BLK.x0, BLK.y0, BLK.x1, BLK.y1, 24), t: IN(Q.blockIn[0], .3), out: OUT(Q.out13), draw(k) { khoi20(k, BLK.x0, BLK.y0, BLK.x1, BLK.y1); } });
part({ id: 'red7', bbox: bb(BLK.x0, BLK.y0, BLK.x1, BLK.y1, 24), t: IN(Q.redFrame7[0], .3), out: OUT(Q.out8), draw(k) { khoi20(k, BLK.x0, BLK.y0, BLK.x1, BLK.y1, { red: true }); } });
[0, 1, 2, 3].forEach(i => part({
  id: 'ico' + i, bbox: bb(ICON_X[i] - 90, BLK.iy - 60, ICON_X[i] + 90, BLK.iy + 60, 10), t: IN(Q.icons7[i], .25), out: i === 2 ? OUT(Q.split12[0], .2) : OUT(Q.out13),
  draw(k) { icons20(k, BLK.iy, [i]); },
}));
part({ id: 'ship7', bbox: bb(450, 826, 550, 930, 20), t: IN(Q.ship7[0], .28), out: OUT(Q.out8), draw(k) { arrow10(k, 500, 832, 500, 922, 12); } });

// ───────────── B8: not bad: the parts call one another directly (arrows between them) ─────────────
[0, 1, 2].forEach(i => part({
  id: 'dir' + i, bbox: bb(ICON_X[i], 700, ICON_X[i + 1], 770, 24), t: IN(Q.arr8[i], .22), out: OUT(Q.out9),
  draw(k) { slimArrow(k, ICON_X[i] + 18, 735, ICON_X[i + 1] - 18, 735, 7); },
}));

// ───────────── B9: coupling: wires tie the parts together; change A (red ring), the red wire runs to B, B cracks (red ring + crack) ─────────────
const WIRES = [[0, 1, 22], [1, 2, 22], [2, 3, 22], [0, 2, 46], [1, 3, 46], [0, 3, 62]];
WIRES.forEach(([a, b, d], i) => part({ id: 'wire' + i, bbox: bb(ICON_X[a] - 20, 690, ICON_X[b] + 20, 815, 12), t: IN(Q.wires9[i], .25), out: OUT(Q.out10), draw(k) { wire20(k, a, b, d); } }));
part({
  id: 'ringA', bbox: bb(ICON_X[0] - 100, BLK.iy - 80, ICON_X[0] + 100, BLK.iy + 80, 10), t: [Q.ringA[0], Q.ringA[0] + .05], out: OUT(Q.out10), dyn: [Q.ringA[0], Q.ringA[1] + .05],
  draw(k, t) { redRing13(k, ICON_X[0], BLK.iy, 88, 54, clamp((t - Q.ringA[0]) / .3), 8); },
});
part({ id: 'redWire', bbox: bb(ICON_X[0] - 20, 690, ICON_X[3] + 20, 815, 12), t: IN(Q.redWire[0], .3), out: OUT(Q.out10), draw(k) { wire20(k, 0, 3, 62, { red: true }); } });
part({
  id: 'ringB', bbox: bb(ICON_X[3] - 100, BLK.iy - 80, ICON_X[3] + 100, BLK.iy + 80, 10), t: [Q.ringB[0], Q.ringB[0] + .05], out: OUT(Q.out10), dyn: [Q.ringB[0], Q.ringB[1] + .05],
  draw(k, t) {
    redRing13(k, ICON_X[3], BLK.iy, 88, 54, clamp((t - Q.ringB[0]) / .3), 8);
    if (t >= Q.ringB[0] + .12) thickPoly(k, [[ICON_X[3] - 30, BLK.iy - 70], [ICON_X[3] - 4, BLK.iy - 20], [ICON_X[3] - 22, BLK.iy + 12], [ICON_X[3] + 8, BLK.iy + 70]], 9, 'R');
  },
});

// ───────────── B10: a change to a small part (the hammer on the pot) -> the whole block is rebuilt and deployed (red frame, arrow down); more power for one part -> the whole block is multiplied ─────────────
part({ id: 'mark10', bbox: bb(560, 530, 630, 610, 12), t: IN(Q.mark10[0], .25), out: OUT(Q.out10a[0], .16), draw(k) { icon20(k, 'hammer', ICON_X[2], 572, .62); } });
part({ id: 'red10', bbox: bb(BLK.x0, BLK.y0, BLK.x1, BLK.y1, 24), t: IN(Q.red10[0], .3), out: OUT(Q.out10a[0], .16), draw(k) { khoi20(k, BLK.x0, BLK.y0, BLK.x1, BLK.y1, { red: true }); } });
part({ id: 'down10', bbox: bb(450, 826, 550, 900, 20), t: IN(Q.down10[0], .25), out: OUT(Q.out10a[0], .16), draw(k) { arrow10(k, 500, 830, 500, 886, 12); } });
part({ id: 'up10', bbox: bb(560, 520, 625, 625, 12), t: IN(Q.up10[0], .28), out: OUT(Q.out11), draw(k) { arrow10(k, ICON_X[2], 618, ICON_X[2], 540, 9); } });
part({
  id: 'blk2', bbox: bb(B2.x0, B2.y0, B2.x1, B2.y1, 24), t: IN(Q.blk2[0], .34), out: OUT(Q.out11),
  draw(k) { khoi20(k, B2.x0, B2.y0, B2.x1, B2.y1, { red: true }); icons20(k, B2.iy, [0, 1, 2, 3]); },
});

// ───────────── B11: modular monolith: still one block, but every part sits in its own zone (red frame = the boundary) with a door of its own ─────────────
[0, 1, 2, 3].forEach(i => part({
  id: 'zone' + i, bbox: bb(zoneBox(i).x0, 545, zoneBox(i).x1, 795, 20), t: IN(Q.zones11[i], .3), out: i === 2 ? OUT(Q.split12[0], .2) : OUT(Q.out13), dyn: [Q.doors11[i], Q.doors11[i] + .05],
  draw(k, t) { zone20(k, i, { door: t >= Q.doors11[i] }); },
}));

// ───────────── B12: only the part that needs it is split out: its slot stays dashed, it gets a box of its own (red) with its own chimney ─────────────
part({ id: 'slot12', bbox: bb(zoneBox(2).x0, 545, zoneBox(2).x1, 795, 16), t: IN(Q.split12[0], .25), out: OUT(Q.out13), draw(k) { const b = zoneBox(2); [[b.x0, 545, b.x1, 545], [b.x1, 545, b.x1, 795], [b.x1, 795, b.x0, 795], [b.x0, 795, b.x0, 545]].forEach(([a, c, d, e]) => dashedInk(k, a, c, d, e, 6, 22, 14)); } });
part({ id: 'arr12', bbox: bb(530, 800, 570, 935, 20), t: IN(Q.split12[0] + .1, .25), out: OUT(Q.out13), draw(k) { dashedGhostArrow(k, 548, 805, 548, 930, 6); } });
part({
  id: 'pot12', bbox: bb(zoneBox(2).x0, P12.y0, zoneBox(2).x1, P12.y1, 20), t: IN(Q.pot12[0], .3), out: OUT(Q.out13),
  draw(k) { zone20(k, 2, { door: true, y0: P12.y0, y1: P12.y1 }); icon20(k, 'pot', ICON_X[2], 1000, .9); },
});
part({
  id: 'chim12', bbox: bb(630, 800, 690, P12.y0 + 4, 14), t: IN(Q.chim12[0], .25), out: OUT(Q.out13), dyn: [Q.chim12[0], Q.out13 + 1],
  draw(k, t, P) { chimney20(k, 660, P12.y0 + 3, 52, P, true, .6); },
});

// ───────────── B13: the wall between two parts is a dotted line; a red ring on the hole, an arrow goes straight through it ─────────────
part({ id: 'frame13', bbox: bb(F13.x0, F13.y0, F13.x1, F13.y1, 24), t: IN(Q.box13[0], .3), out: OUT(Q.flipB[0], .2), draw(k) { khoi20(k, F13.x0, F13.y0, F13.x1, F13.y1); icon20(k, 'knife', 320, 780, .85); icon20(k, 'hinge', 680, 780, .85); } });
part({
  id: 'wall13', bbox: bb(480, F13.y0 + 8, 520, F13.y1 - 8, 12), t: IN(Q.wall13[0], .3), out: OUT(Q.flipB[0], .2), dyn: [Q.vo13[0], Q.vo13[0] + .05],
  draw(k, t) {
    vachVo20(k, 500, F13.y0 + 24, F13.y1 - 20, t >= Q.vo13[0] ? 1 : 0);
    // the door that nobody uses: a small ink door at the foot of the wall
    k.stroke([[470, F13.y1 - 20], [470, F13.y1 - 90]], LT + 1.2); k.stroke([[530, F13.y1 - 20], [530, F13.y1 - 90]], LT + 1.2); k.stroke([[464, F13.y1 - 90], [536, F13.y1 - 90]], LT + 3);
  },
});
part({
  id: 'hole13', bbox: bb(440, 640, 560, 770, 14), t: [Q.hole13[0], Q.hole13[0] + .05], out: OUT(Q.flipB[0], .2), dyn: [Q.hole13[0], Q.hole13[1] + .05],
  draw(k, t) { redRing13(k, 500, 705, 34, 48, clamp((t - Q.hole13[0]) / .3), 8); },
});
part({ id: 'thru13', bbox: bb(330, 660, 690, 750, 14), t: IN(Q.thru13[0], .3), out: OUT(Q.flipB[0], .2), draw(k) { arrow10(k, 350, 705, 668, 705, 10); } });

// B11: the door of the second zone is the one "public API" points at
part({ id: 'api11', bbox: bb(370, 790, 450, 885, 12), t: IN(Q.api11[0] + .1, .25), out: OUT(Q.out12), draw(k) { arrow10(k, ICON_X[1], 880, ICON_X[1], 800, 9); } });
