// The fixed cast of Làng Đình Sinh, drawn in local coordinates: feet centre = (0,0), up = negative y, facing +x (draw(k, cx, by, s, dir) places and mirrors them).
// Proportions follow the style frame: an adult is ~430 px tall with hat at s = 1, head radius ~52, shoulders at y = -238, waist -120.
// Every character carries one or two marks that never change between episodes (see series/dinh-sinh/bible.md §3): scarf colour for the couriers, the turban and beard of cụ Bá, ...
import { q, ell, LW, LT, ROBE } from './kit.js';
import { dense as S2dense, PAL as S2PAL } from './print.js';   // season 2 (additive): overprint helper below

const P_ = (k) => k.P;
const mapHead = (hx, hy, f) => pts => pts.map(([x, y]) => [hx + (x - 700) * f, hy + (y - 988) * f]);   // points drawn around (700, 988) for an r = 70 head → head at (hx, hy), scale f

// ───────────────────────── shared pieces ─────────────────────────
// elder's head: face, long white beard, moustache, wound turban (khăn xếp). o.beard: 'long'|'goat'|'none'; o.glasses; o.turban: 'khan'|'bun'|'none'
function elderHead(k, hx, hy, r, o = {}) {
  const { shape, stroke, cut, face } = k, f = r / 70, m = mapHead(hx, hy, f);
  face(hx, hy, r, 1, { brow: 1.2, glasses: o.glasses, mouth: o.mouth !== false, open: o.open });
  if (o.beard === 'long') {
    shape(m([[644, 1030], [690, 1042], [700, 1046], [712, 1042], [756, 1030], [742, 1084], [718, 1138], [700, 1160], [682, 1138], [658, 1084]]), null, { w: LW - 1 });
    for (let i = 0; i < 7; i++) stroke(m(q([666 + i * 11.5, 1056], [666 + i * 11.5 + (i - 3) * -2, 1100], [688 + i * 4, 1146 - Math.abs(i - 3) * 7], 6)), LT - 1, { taper: [.2, .5] });
    shape(m([[660, 1038], [700, 1028], [740, 1038], [724, 1052], [700, 1046], [676, 1052]]), null, { w: LT + 1 });
  } else if (o.beard === 'goat') {
    shape(m([[672, 1044], [700, 1050], [728, 1044], [716, 1096], [700, 1116], [684, 1096]]), null, { w: LW - 2 });
    for (let i = 0; i < 4; i++) stroke(m([[684 + i * 10.5, 1058], [686 + i * 9.5, 1100]]), LT - 1, { taper: [.2, .6] });
  } else if (o.beard === 'sparse') {
    stroke(m(q([676, 1036], [700, 1050], [724, 1036], 6)), LT, { taper: [.3, .3] });
    stroke(m([[694, 1052], [690, 1092]]), LT - 1, { taper: [0, .8] }); stroke(m([[706, 1052], [708, 1086]]), LT - 1, { taper: [0, .8] });
  }
  // ds12 (additive): beard 'short' (short chin-strap beard), 'split' (long, two tufts)
  if (o.beard === 'short') {
    shape(m([[638, 1010], [660, 1040], [700, 1052], [740, 1040], [762, 1010], [752, 1060], [722, 1090], [700, 1096], [678, 1090], [648, 1060]]), null, { w: LW - 2 });
    for (let i = 0; i < 6; i++) stroke(m([[668 + i * 13, 1062], [670 + i * 12, 1086]]), LT - 1.4, { taper: [.2, .6] });
  } else if (o.beard === 'split') {
    [-1, 1].forEach(sd => {
      shape(m([[700 + sd * 8, 1040], [700 + sd * 40, 1036], [700 + sd * 44, 1090], [700 + sd * 30, 1150], [700 + sd * 14, 1172], [700 + sd * 6, 1110]]), null, { w: LW - 2 });
      for (let i = 0; i < 3; i++) stroke(m([[700 + sd * (16 + i * 9), 1056], [700 + sd * (18 + i * 6), 1140 - i * 8]]), LT - 1.4, { taper: [.2, .6] });
    });
    shape(m([[660, 1038], [700, 1030], [740, 1038], [724, 1050], [700, 1044], [676, 1050]]), null, { w: LT + 1 });
  }
  if (o.turban === 'bald') {   // bald crown, two white tufts over the ears
    [-1, 1].forEach(sd => { shape(m([[700 + sd * 64, 992], [700 + sd * 70, 966], [700 + sd * 62, 944], [700 + sd * 56, 970]]), null, { w: LT + 1 }); stroke(m([[700 + sd * 62, 986], [700 + sd * 64, 954]]), LT - 1.4, { taper: [.2, .5] }); });
    stroke(m(q([660, 924], [700, 912], [740, 924], 6)), LT - 1, { taper: [.5, .5] });   // a sheen line on the scalp
  } else if (o.turban === 'crop') {   // short white hair standing up
    shape(m([[636, 948], [630, 918], [648, 892], [664, 868], [680, 890], [700, 862], [720, 890], [736, 868], [752, 892], [770, 918], [764, 948], [740, 934], [700, 928], [660, 934]]), null, { w: LW - 2, sharp: true });
    for (let i = 0; i < 6; i++) stroke(m([[656 + i * 18, 930], [660 + i * 17, 894 - (i % 2) * 8]]), LT - 1.4, { taper: [.1, .5] });
  }
  if (o.turban === 'khan' || o.turban === undefined) {
    shape(m([[624, 962], [616, 924], [638, 886], [700, 872], [762, 886], [784, 924], [776, 962], [742, 950], [700, 944], [658, 950]]), 'K', { w: LW - 2 });
    cut('K', m(q([640, 930], [700, 906], [762, 930], 8)), 3); cut('K', m(q([634, 946], [700, 920], [768, 946], 8)), 2.6); cut('K', m(q([660, 898], [700, 888], [740, 898], 6)), 2.4);
  } else if (o.turban === 'bun') {   // white-haired bun (búi tó) with a thin band
    shape(m([[630, 958], [632, 922], [666, 902], [700, 898], [738, 904], [768, 924], [770, 958], [740, 946], [700, 940], [660, 946]]), null, { w: LW - 2 });
    for (let i = 0; i < 5; i++) stroke(m(q([650 + i * 25, 944], [656 + i * 24, 920], [670 + i * 20, 904], 5)), LT - 1, { taper: [.2, .5] });
    shape(m([[684, 880], [716, 880], [722, 906], [678, 906]]), null, { w: LW - 2 });
    if (o.band !== false) shape(m([[630, 952], [770, 952], [770, 966], [630, 966]]), 'G', { w: LT, sharp: true });   // ds12: o.band === false leaves the bun without a band
  } else if (o.turban === 'nonme') {   // old flat hat (nón mê)
    shape(m(ell(700, 930, 150, 40, 18)), 'Y', { w: LW - 1 });
    cut('Y', m(ell(700, 930, 108, 26, 18)), 3, true); cut('Y', m(ell(700, 930, 62, 14, 14)), 2.6, true);
    shape(m(ell(700, 908, 56, 22, 12)), 'Y', { w: LW - 2 });
  }
  // heavier brows for old men
  if (o.turban !== 'nonme') {
    stroke(m(q([652, 974], [674, 962], [690, 972], 4)), LT + 3, { taper: [.1, .4] }); stroke(m(q([710, 972], [726, 962], [748, 974], 4)), LT + 3, { taper: [.4, .1] });
  }
  if (o.longBrow) {   // ds12: long white brows sweeping past the temples
    stroke(m(q([688, 972], [650, 958], [616, 984], 6)), LT + 1, { taper: [.1, .6] }); stroke(m(q([712, 972], [750, 958], [784, 984], 6)), LT + 1, { taper: [.1, .6] });
  }
}

// bare feet (paper) at the bottom of a figure
const bareFeet = (k, dx = 24, y = -8, s = 1) => { k.foot(-dx, y, s); k.foot(dx + 2, y, s); };
// standing legs, trousers in `col` (null = bare paper / white trousers); stance > 0 widens
function legs(k, { col = null, stance = 0, hem = -16, rolled = false } = {}) {
  const { shape, stroke } = k, a = stance;
  shape([[-30 - a, -130], [-6, -130], [-10 - a * 1.2, hem], [-34 - a * 1.2, hem]], col, { w: LT + 2 });
  shape([[6, -130], [30 + a, -130], [34 + a * 1.2, hem], [10 + a * 1.2, hem]], col, { w: LT + 2 });
  if (rolled) { stroke([[-34 - a * 1.2, -70], [-10 - a * 1.2, -70]], LT + 1); stroke([[10 + a * 1.2, -70], [34 + a * 1.2, -70]], LT + 1); }
}
const arm = (k, sh, el, hd, col, w = [34, 30, 24]) => { k.limb([sh, el, hd], w, col); k.hand(hd[0], hd[1], 14); };

// ───────────────────────── the cast ─────────────────────────
export const CAST = {};
const def = (id, name, role, mark, h, draw) => { CAST[id] = { id, name, role, mark, h, draw }; };

// —— Cụ Bá — village head: wound black turban, long white beard, teal áo dài with yellow front trim ——
def('cuBa', 'Cụ Bá', 'trưởng làng', 'khăn xếp đen · râu bạc dài · áo dài chàm viền vàng', 440, (k, cx, by, s, dir = 1) => {
  const { shape, stroke, cut, cutDot, hand, foot, limb } = k;
  k.at(cx, by, s, dir, () => {
    shape([[-64, -238], [-76, -120], [-88, -22], [88, -22], [80, -120], [66, -238], [30, -258], [-30, -258]], ROBE, { w: LW + 1 });
    shape([[-14, -252], [14, -252], [20, -22], [-20, -22]], 'Y', { w: LT + 1 });
    for (let i = 0; i < 6; i++) cutDot('Y', 0, -226 + i * 34, 5);
    for (let i = 0; i < 4; i++) { cut(ROBE, q([-60 + i * 4, -170 + i * 28], [-38, -162 + i * 28], [-24, -170 + i * 28], 4), 2.6); cut(ROBE, q([60 - i * 4, -170 + i * 28], [38, -162 + i * 28], [24, -170 + i * 28], 4), 2.6); }
    foot(-30, -10); foot(32, -10);
    // near arm hangs; far arm lifts to stroke the beard
    // optional props/poses via k.opt (default: none): stroke 0|1|2 = where the hand sits on the beard (cycle it for a stroking motion), scroll = a rolled paper in the near hand, open = open mouth
    const o = k.opt || {}, sp = o.stroke || 0;
    limb([[-58, -232], [-86, -180], [-70, -130]], [44, 40, 34], ROBE); hand(-66, -124, 15);
    if (o.scroll) {   // rolled sheet across the near hand: wave pattern (no lettering), red ribbon
      shape([[-112, -146], [-34, -146], [-34, -112], [-112, -112]], null, { w: LT + 1, sharp: true });
      shape(ell(-112, -129, 7, 17, 8), null, { w: LT }); shape(ell(-34, -129, 7, 17, 8), null, { w: LT });
      stroke(q([-104, -128], [-92, -142], [-80, -128], 6), LT - 1); stroke(q([-80, -128], [-68, -114], [-56, -128], 6), LT - 1);
      shape([[-74, -148], [-62, -148], [-62, -110], [-74, -110]], 'R', { w: LT - 1, sharp: true }); hand(-66, -112, 14);
    }
    if (o.pointDown) { limb([[58, -232], [104, -204], [134, -150]], [44, 38, 28], ROBE); hand(138, -142, 14); shape([[142, -134], [160, -102], [150, -96], [134, -122]], null, { w: LT, sharp: true }); }   // ds47: arm out and down, one finger pointing at the floor
    else if (o.point) { limb([[58, -232], [116, -236], [176, -250]], [44, 38, 28], ROBE); hand(184, -252, 14); shape([[190, -258], [226, -262], [228, -250], [192, -246]], null, { w: LT, sharp: true }); }   // ds02: arm out, one finger pointing
    else { limb([[58, -232], [92, -196 + 6 * sp], [34 + 5 * sp, -228 + 24 * sp]], [44, 40, 30], ROBE); hand(26 + 5 * sp, -232 + 24 * sp, 14); }
    elderHead(k, 0, -300, 62, { beard: 'long', open: !!o.open });
  });
});
// seated version (same drawing as the style frame), anchored at (700, 1296) of that composition
def('cuBaSeated', 'Cụ Bá (ngồi)', 'trưởng làng', 'ngồi xếp bằng, tay nâng chén trà', 470, (k, cx, by, s, dir = 1) => {
  const { shape, stroke, cut, cutDot, hand } = k, P = P_(k);
  k.at(cx, by, s, dir, () => {
    shape([[560, 1296], [580, 1214], [610, 1130], [648, 1086], [700, 1068], [752, 1086], [790, 1130], [820, 1214], [840, 1296]], ROBE, { w: LW + 1 });
    shape([[684, 1074], [716, 1074], [726, 1296], [674, 1296]], 'Y', { w: LT + 1 });
    for (let i = 0; i < 6; i++) cutDot('Y', 700, 1100 + i * 32, 5);
    stroke(q([574, 1268], [640, 1236], [684, 1262], 6), LT + 1); stroke(q([826, 1268], [760, 1236], [716, 1262], 6), LT + 1);
    for (let i = 0; i < 5; i++) { cut(ROBE, q([604 + i * 5, 1150 + i * 18], [630, 1160 + i * 18], [668, 1150 + i * 18], 4), 2.6); cut(ROBE, q([796 - i * 5, 1150 + i * 18], [770, 1160 + i * 18], [732, 1150 + i * 18], 4), 2.6); }
    shape([[606, 1112], [636, 1104], [650, 1180], [640, 1236], [610, 1232], [616, 1170]], ROBE, { w: LW - 1 }); hand(628, 1244, 17);
    const cd = [0, -4, -2][P];
    shape([[794, 1112], [764, 1104], [748, 1168 + cd], [770, 1200 + cd], [796, 1190 + cd], [790, 1150]], ROBE, { w: LW - 1 }); hand(776, 1200 + cd, 16);
    shape(ell(776, 1182 + cd, 13, 9, 8), null, { w: LT + 1 });
    elderHead(k, 700, 988, 70, { beard: 'long' });
  }, 700, 1296);
});

// —— ds02: an ill courier. Eyes shut: two short downward arcs, nose, a flat mouth, the two red cheek dots (the face outline is drawn by k.face(..., { blank: true }) first).
// (hx, hy) = head centre, head radius 56; the numbers are the ones the seated Dừa of ds02 v1/v2 used (hx = 0, hy = -296), so that look does not change.
function closedFace(k, hx, hy) {
  const { stroke, dot } = k, sh = 6.7;
  [-1, 1].forEach(sd => stroke(q([hx + sd * 16.8 + sh - 8, hy - 3], [hx + sd * 16.8 + sh, hy + 5], [hx + sd * 16.8 + sh + 8, hy - 3], 4), LT + 1.5, { taper: [.2, .2] }));
  stroke(q([hx + sh * 1.2, hy + 1], [hx + sh * 1.2 + 5.6, hy + 15], [hx + sh * 1.2 - 1.7, hy + 17], 4), LT);
  stroke([[hx + sh * .9 - 8, hy + 29], [hx + sh * .9 + 8, hy + 29]], LT, { taper: [.2, .2] });
  [-1, 1].forEach(sd => dot('R', hx + sd * 30.8 + sh * .5, hy + 16, 7.3));
}

// bamboo bed (chõng): slatted top y0..y0+34, two legs down to y1, a cross rail
export function chongShape(k, x0, y0, x1, y1) {
  k.rect(x0, y0, x1, y0 + 34, 'Y', { w: LW });
  for (let x = x0 + 20; x < x1 - 8; x += 22) k.cut('Y', [[x, y0 + 5], [x, y0 + 29]], 2.8);
  [x0 + 18, x1 - 46].forEach(x => k.rect(x, y0 + 34, x + 28, y1, 'Y', { w: LT + 2 }));
  k.rect(x0 + 46, y0 + 90, x1 - 46, y0 + 106, 'Y', { w: LT + 1 });
}

// —— the couriers (đội đưa tin): a cloth bag across the chest, bare feet, and a scarf colour that never changes ——
function courier(k, cx, by, s, dir, o) {
  const { shape, stroke, cut, dot, cutDot, face, hand, letter, limb } = k;
  const sc = s * (o.size || .8);
  const sit = o.pose === 'sit';   // sitting cross-legged on the ground: the whole body drops 84 units so the hips rest on the ground line
  k.at(cx, by + (sit ? 84 * sc : 0), sc, dir, () => {
    const run = o.pose === 'run', st = run ? 22 : 0;
    // legs (rolled-up trousers, bare calves) and feet
    if (sit) {
      shape([[-90, -98], [-40, -118], [40, -118], [90, -98], [100, -86], [42, -80], [-42, -80], [-100, -86]], o.pants ?? null, { w: LT + 2, sharp: true });
      stroke([[-26, -112], [-34, -84]], LT); stroke([[26, -112], [34, -84]], LT);
      k.foot(-64, -88); k.foot(64, -88);
    } else if (run) {
      limb([[-6, -128], [-34, -78], [-52, -22]], [30, 26, 22], o.pants ?? null); limb([[8, -128], [34, -86], [46, -22]], [30, 26, 22], o.pants ?? null);
      k.foot(-56, -10); k.foot(52, -10);
    } else { legs(k, { col: o.pants ?? null, rolled: true }); bareFeet(k); }
    // jacket
    shape([[-60, -238], [-56, -112], [58, -112], [62, -238], [30, -256], [-30, -256]], o.jacket, { w: LW });
    stroke([[0, -252], [2, -114]], LT);
    if (o.jacket === 'K') { cut('K', [[-30, -190], [30, -190]], 3); cut('K', [[-34, -150], [34, -150]], 3); }
    // cloth bag across the body (strap + pouch at the hip, letters peeking out)
    stroke([[-50, -246], [52, -126]], LT + 3);
    shape([[22, -150], [76, -146], [80, -92], [26, -96]], o.bag, { w: LW - 2 });
    cut(o.bag, [[30, -134], [72, -130]], 2.6);
    shape([[34, -166], [50, -168], [52, -148], [36, -146]], null, { w: LT, sharp: true }); dot('R', 43, -157, 4);
    // arms by pose
    const far = { run: [[48, -232], [86, -214], [102, -262]], stand: [[48, -232], [70, -190], [64, -146]], wave: [[48, -232], [86, -250], [90, -310]], hips: [[48, -232], [84, -196], [56, -150]], hold: [[48, -232], [62, -200], [20, -176]], sit: [[48, -232], [84, -186], [64, -124]] }[o.pose || 'stand'];
    const near = { run: [[-52, -232], [-84, -196], [-92, -146]], stand: [[-52, -232], [-72, -190], [-60, -140]], wave: [[-52, -232], [-72, -190], [-60, -140]], hips: [[-52, -232], [-88, -196], [-58, -150]], hold: [[-52, -232], [-70, -196], [-14, -170]], sit: [[-52, -232], [-84, -186], [-64, -124]] }[o.pose || 'stand'];
    limb(near, [32, 28, 22], o.jacket); hand(near[2][0], near[2][1], 13);
    if (!o.yawn) { limb(far, [32, 28, 22], o.jacket); hand(far[2][0], far[2][1], 13); }   // ds03: yawning = the far arm is drawn last, over the face
    if (o.yawn) letter(near[2][0] - 4, near[2][1] + 28, 1);   // the letter dangles from the near hand
    else if (o.pose === 'run' || o.pose === 'stand' || o.pose === 'hold') letter(far[2][0] + 14, far[2][1] - 14, 1);
    if (o.pose === 'wave') stroke([[88, -330], [92, -346]], LT);
    // head: round, large; hair; scarf
    face(0, -296, 56, 1, { brow: 1, open: o.open, blank: !!o.closed });
    if (o.closed) closedFace(k, 0, -296);   // eyes shut (ds02: an ill courier)
    if (o.yawn) shape(ell(6.7, -265, 11, 15, 10), 'R', { w: LT });   // ds03: a wide open mouth (eyes shut, see `closed`)
    if (o.hair === 'crop') shape([[-52, -312], [-40, -346], [0, -358], [40, -346], [52, -312], [30, -330], [0, -334], [-30, -330]], 'K', { w: LW - 3 });
    if (o.hair === 'braid') { shape([[-54, -310], [-44, -348], [0, -360], [44, -348], [54, -310], [30, -332], [0, -336], [-30, -332]], 'K', { w: LW - 3 }); shape(ell(-62, -270, 12, 26, 10, .25), 'K', { w: LT + 1 }); shape(ell(-66, -236, 11, 22, 10, .25), 'K', { w: LT + 1 }); }
    if (o.hair === 'tail') { shape([[-54, -310], [-44, -350], [0, -362], [44, -350], [54, -310], [32, -336], [0, -340], [-32, -336]], 'K', { w: LW - 3 }); shape(q([-50, -330], [-84, -330], [-80, -270], 8).concat(q([-72, -272], [-96, -326], [-48, -318], 8)), 'K', { w: LT + 1 }); }
    // scarf tied around the head (colour = identity)
    shape([[-56, -324], [56, -324], [56, -308], [-56, -308]], o.scarf, { w: LT + 1, sharp: true });
    shape([[-58, -322], [-84, -334], [-74, -312]], o.scarf, { w: LT, sharp: true }); shape([[-58, -314], [-88, -304], [-72, -296]], o.scarf, { w: LT, sharp: true });
    if (o.yawn) { const yf = [[48, -232], [90, -262], [34, -262]]; limb(yf, [32, 28, 22], o.jacket); hand(24, -262, 14); }   // ds03: the hand covers the yawning mouth
  });
}
// every courier's fixed look; `drawCourier(id, k, cx, by, s, dir, pose)` draws any of them in another pose ('run' | 'stand' | 'wave' | 'hips' | 'hold' | 'sit')
export const COURIER = {
  cam: { scarf: 'R', jacket: ROBE, bag: 'Y', hair: 'crop', pose: 'run', size: .82 },
  quyt: { scarf: 'Y', jacket: 'K', bag: 'G', hair: 'crop', pose: 'hips', size: .86, open: true },
  dua: { scarf: 'G', jacket: 'R', bag: 'Y', hair: 'braid', pose: 'wave', size: .8 },
  mit: { scarf: 'K', jacket: 'Y', bag: 'G', hair: 'crop', pose: 'hold', size: .9 },
  na: { scarf: null, jacket: ROBE, bag: 'Y', hair: 'tail', pose: 'stand', size: .78 },
};
export const drawCourier = (id, k, cx, by, s, d = 1, pose, extra) => courier(k, cx, by, s, d, { ...COURIER[id], ...(pose ? { pose } : {}), ...(extra || {}) });   // extra: e.g. { closed: true } (eyes shut)
def('cam', 'Cam', 'người đưa tin đầu tiên', 'khăn đỏ · chạy · túi vải', 350, (k, cx, by, s, d = 1) => drawCourier('cam', k, cx, by, s, d));
def('quyt', 'Quýt', 'đội đưa tin', 'khăn vàng · áo đen · chống nạnh', 350, (k, cx, by, s, d = 1) => drawCourier('quyt', k, cx, by, s, d));
def('dua', 'Dừa', 'đội đưa tin', 'khăn xanh · bím tóc · áo đỏ', 340, (k, cx, by, s, d = 1) => drawCourier('dua', k, cx, by, s, d));
def('mit', 'Mít', 'đội đưa tin', 'khăn đen · áo vàng · mập tròn', 360, (k, cx, by, s, d = 1) => drawCourier('mit', k, cx, by, s, d));
def('na', 'Na', 'đội đưa tin', 'khăn trắng · tóc đuôi gà', 340, (k, cx, by, s, d = 1) => drawCourier('na', k, cx, by, s, d));
// sitting versions (episode 1, beat 14: the four others rest under the banyan). Same marks as the standing ones; nothing about the face or scarf changes.
def('quytSit', 'Quýt (ngồi)', 'đội đưa tin', 'khăn vàng · áo đen · ngồi xếp bằng', 270, (k, cx, by, s, d = 1) => drawCourier('quyt', k, cx, by, s, d, 'sit'));
def('duaSit', 'Dừa (ngồi)', 'đội đưa tin', 'khăn xanh · bím tóc · ngồi xếp bằng', 260, (k, cx, by, s, d = 1) => drawCourier('dua', k, cx, by, s, d, 'sit'));
def('quytLie', 'Quýt (nằm ốm)', 'đội đưa tin, tập 2', 'khăn vàng · áo đen · nằm trên chõng, đắp chăn hoa thoi, nhắm mắt', 470, (k, cx, by, s, d = 1) => drawQuytLie(k, cx, by, s, d, { bed: true, sweat: 1 }));
def('mitSit', 'Mít (ngồi)', 'đội đưa tin', 'khăn đen · áo vàng · ngồi xếp bằng', 280, (k, cx, by, s, d = 1) => drawCourier('mit', k, cx, by, s, d, 'sit'));
def('naSit', 'Na (ngồi)', 'đội đưa tin', 'khăn trắng · tóc đuôi gà · ngồi xếp bằng', 260, (k, cx, by, s, d = 1) => drawCourier('na', k, cx, by, s, d, 'sit'));

// —— ds02: Quýt lying ill (dáng nằm ốm): head on a pillow, eyes shut, a lozenge-patterned blanket up to the chest, one black sleeve and hand resting on it.
// Local frame like every pose: x 0 = centre, y 0 = the surface he lies on (the bed top), head at the left (dir = -1 mirrors). Same marks as standing Quýt:
// yellow scarf, black jacket (sleeve), black cropped hair. o: { sweat: 0..3 (a drop of sweat), blanket: true, bed: false (draw the chõng under him) }.
// Cast-size: drawn at s * COURIER.quyt.size like the other poses of the same person. About 480 x 160 local units.
export function drawQuytLie(k, cx, by, s, d = 1, o = {}) {
  const { shape, stroke, cut, hand, limb, face } = k, c = COURIER.quyt, sc = s * c.size, hx = -150, hy = -88;
  k.at(cx, by, sc, d, () => {
    if (o.bed) chongShape(k, -262, 0, 270, 110);
    shape(ell(-150, -18, 80, 25, 14), null, { w: LT + 2 });                             // pillow
    face(hx, hy, 56, 1, { brow: 1, blank: true }); closedFace(k, hx, hy);                // head, eyes shut
    shape([[hx - 52, hy - 16], [hx - 40, hy - 50], [hx, hy - 62], [hx + 40, hy - 50], [hx + 52, hy - 16], [hx + 30, hy - 34], [hx, hy - 38], [hx - 30, hy - 34]], c.hair === 'crop' ? 'K' : null, { w: LW - 3 });
    shape([[hx - 56, hy - 28], [hx + 56, hy - 28], [hx + 56, hy - 12], [hx - 56, hy - 12]], c.scarf, { w: LT + 1, sharp: true });   // the yellow scarf
    shape([[hx - 58, hy - 26], [hx - 84, hy - 38], [hx - 74, hy - 16]], c.scarf, { w: LT, sharp: true }); shape([[hx - 58, hy - 18], [hx - 88, hy - 8], [hx - 72, hy]], c.scarf, { w: LT, sharp: true });
    if (o.sweat) { const dy = [0, 8, 16][(o.sweat - 1) % 3]; shape([[hx + 78, hy - 12 + dy], [hx + 86, hy + 4 + dy], [hx + 78, hy + 18 + dy], [hx + 70, hy + 4 + dy]], null, { w: LT, sharp: true }); }
    if (o.blanket !== false) {
      shape([[-100, -56], [-60, -78], [0, -86], [70, -84], [130, -76], [190, -82], [232, -60], [240, -20], [240, 0], [-100, 0]], 'G', { w: LW - 1 });
      for (let r = 0; r < 2; r++) for (let i = 0; i < 6; i++) {
        const x = -40 + i * 44 + (r % 2) * 22, y = -58 + r * 28; if (x > 214) continue;
        cut('G', [[x, y - 12], [x + 16, y], [x, y + 12], [x - 16, y]], 2.8, true);
      }
      shape([[-100, -56], [-70, -74], [-46, -72], [-50, -46], [-100, -36]], 'Y', { w: LT, sharp: true });   // folded edge near the chin
      limb([[-74, -70], [-44, -66], [-10, -74]], [30, 26, 22], c.jacket); hand(0, -74, 13);                 // black sleeve + hand on top of the blanket
    }
  });
}

// —— Bà Hai — rice seller: black beaked head-cloth (khăn mỏ quạ), red bib, black skirt, basket of rice, one finger up (she counts fast) ——
def('baHai', 'Bà Hai', 'bán gạo ở chợ', 'khăn mỏ quạ · thúng gạo · ngón tay tính nhẩm', 430, (k, cx, by, s, dir = 1) => {
  const { shape, stroke, cut, cutDot, face, hand, foot, limb } = k;
  k.at(cx, by, s, dir, () => {
    shape([[-100, -22], [-60, -170], [60, -170], [100, -22], [60, -8], [-60, -8]], 'K', { w: LW });
    for (let i = 0; i < 4; i++) cut('K', q([-70 + i * 6, -60 - i * 26], [0, -50 - i * 30], [70 - i * 6, -60 - i * 26], 6), 2.4);
    foot(-28, -6); foot(30, -6);
    shape([[-54, -236], [-50, -160], [50, -160], [56, -236], [26, -252], [-26, -252]], ROBE, { w: LW });
    shape([[-24, -246], [24, -246], [30, -170], [-30, -170]], 'R', { w: LT + 2 }); cutDot('R', 0, -214, 7);
    shape([[-60, -170], [60, -170], [60, -150], [-60, -150]], 'Y', { w: LT + 1 });
    // basket of rice on the near hip
    shape(ell(-76, -116, 44, 30, 14), 'Y', { w: LT + 2 }); cut('Y', [[-110, -116], [-42, -116]], 2.6); cut('Y', [[-76, -142], [-76, -90]], 2.6);
    shape(q([-112, -132], [-76, -176], [-40, -132], 8), null, { w: LT + 1 }); for (let i = 0; i < 5; i++) k.dot('K', -98 + i * 11, -140 + (i % 2) * 6, 2.4);
    limb([[-54, -230], [-90, -186], [-64, -138]], [32, 28, 22], ROBE); hand(-62, -134, 14);
    // far arm up, one finger raised
    if ((k.opt || {}).lever) {   // ds56 (additive): k.opt.lever = [x, y] in SHEET pixels, the far hand grips a lever knob there (body stays put; the arm follows the lever)
      const hx = (k.opt.lever[0] - cx) / (s * dir), hy = (k.opt.lever[1] - by) / s;
      limb([[56, -232], [(56 + hx) / 2 + 6, (-232 + hy) / 2 + 22], [hx, hy]], [32, 28, 22], ROBE); hand(hx, hy, 14);
    }
    else if ((k.opt || {}).shade) { limb([[56, -232], [112, -262], [58, -346]], [32, 28, 22], ROBE); hand(46, -352, 14); }   // ds03: a hand shading her eyes (k.opt.shade)
    else { limb([[56, -232], [98, -214], [92, -290]], [32, 28, 22], ROBE); hand(92, -298, 14); shape([[86, -312], [98, -312], [97, -342], [87, -342]], null, { w: LT, sharp: true }); }
    face(0, -292, 50, 1, { brow: 1.2, open: true });
    // khăn mỏ quạ: black cloth wound over the head with a beak at the front
    shape([[-54, -300], [-52, -346], [-14, -378], [34, -372], [66, -346], [104, -362], [84, -330], [58, -318], [40, -332], [0, -340], [-34, -332]], 'K', { w: LW - 2 });
    cut('K', q([-40, -350], [0, -366], [44, -350], 6), 2.6);
  });
});

// —— Bác Thiết — blacksmith: broad chest in a teal rolled-sleeve jacket, yellow leather apron, red headband, thick brows, hammer ——
def('bacThiet', 'Bác Thiết', 'thợ rèn', 'khăn đỏ · tạp dề da · búa', 440, (k, cx, by, s, dir = 1) => {
  const { shape, stroke, cut, dot, cutDot, face, hand, foot, limb } = k;
  const bow = !!(k.opt || {}).bow, hx = bow ? 16 : 0, hy = bow ? 30 : 0, H = pts => pts.map(([x, y]) => [x + hx, y + hy]);   // bow: head lowered and forward
  k.at(cx, by, s * 1.0, dir, () => {
    shape([[-40, -128], [-2, -128], [-8, -16], [-42, -16]], 'K', { w: LT + 2 }); shape([[2, -128], [40, -128], [42, -16], [8, -16]], 'K', { w: LT + 2 });
    cut('K', [[-40, -64], [-8, -64]], 3); cut('K', [[8, -64], [40, -64]], 3);
    foot(-26, -8, 1.1); foot(28, -8, 1.1);
    // jacket, open at the neck
    shape([[-86, -240], [-78, -120], [78, -120], [88, -240], [40, -262], [-40, -262]], ROBE, { w: LW });
    shape([[-24, -260], [24, -260], [0, -208]], null, { w: LT + 1 });
    // leather apron (bib), narrower than the chest so the jacket shows at the sides
    shape([[-34, -208], [34, -208], [46, -70], [-46, -70]], 'Y', { w: LW - 1 }); cut('Y', [[-26, -160], [26, -160]], 3); cut('Y', [[-34, -112], [34, -112]], 3);
    stroke([[-30, -208], [-56, -250]], LT + 2); stroke([[30, -208], [56, -250]], LT + 2);
    // arms: rolled teal sleeves above, bare forearms below
    limb([[-80, -238], [-110, -196]], [48, 42], ROBE); limb([[-110, -196], [-98, -132]], [40, 32], null); hand(-98, -124, 17);
    if (bow) {   // ds58 (additive, owner-approved 2026-11-11): opt.bow = head bowed, no smile, NO hammer, both arms down; the near hand holds a weight (quả cân) by its ring
      limb([[82, -238], [104, -196]], [48, 42], ROBE); limb([[104, -196], [98, -132]], [40, 32], null); hand(98, -124, 17);
      const wp = pts => pts.map(([x, y]) => [-112 + x * 1.9, -26 + y * 1.9]);
      shape(wp([[-24, 0], [24, 0], [18, -34], [-18, -34]]), 'K', { w: LT + 1, sharp: true });
      stroke(wp(q([-10, -34], [-12, -52], [0, -52], 4).concat(q([0, -52], [12, -52], [10, -34], 4))), LT + 2);
    } else {
      limb([[82, -238], [118, -222]], [48, 42], ROBE); limb([[118, -222], [112, -286]], [40, 32], null); hand(112, -294, 17);
      // hammer: wooden handle, black head
      shape([[106, -306], [120, -306], [118, -372], [108, -372]], 'Y', { w: LT + 1, sharp: true });
      shape([[74, -400], [154, -400], [154, -366], [74, -366]], 'K', { w: LW - 2, sharp: true }); cut('K', [[86, -390], [142, -390]], 3);
    }
    face(hx, -306 + hy, 56, 1, bow ? { brow: .7, mouth: false } : { brow: 1.7 });
    if (bow) stroke([[hx - 12, -276 + hy], [hx + 12, -276 + hy]], LT, { taper: [.2, .2] });   // flat, unsmiling mouth
    shape(H([[-56, -322], [56, -322], [56, -304], [-56, -304]]), 'R', { w: LT + 1, sharp: true }); shape(H([[-58, -320], [-86, -334], [-74, -310]]), 'R', { w: LT, sharp: true });
    shape(H([[-54, -322], [-44, -358], [0, -368], [44, -358], [54, -322]]), 'K', { w: LW - 3 });
    dot('K', -20 + hx, -286 + hy, 2); dot('K', -6 + hx, -282 + hy, 2); dot('K', 8 + hx, -284 + hy, 2);
    stroke(H(q([-48, -310], [-52, -292], [-46, -286], 4)), LT - 1);
  });
});

// —— Bác Thiết, seated on a low stool with his arms folded (the forge is cold): same jacket, apron, headband and brows as the standing figure ——
def('bacThietSit', 'Bác Thiết (ngồi)', 'thợ rèn', 'khăn đỏ · tạp dề da · ngồi ghế đẩu khoanh tay', 400, (k, cx, by, s, dir = 1) => {
  const { shape, stroke, cut, dot, face, hand, foot, limb } = k;
  k.at(cx, by, s, dir, () => {
    // stool legs, then dark trousers and bare feet
    stroke([[-70, -112], [-80, -4]], LW - 1); stroke([[70, -112], [80, -4]], LW - 1); stroke([[-76, -50], [76, -50]], LT + 1);
    shape([[-48, -112], [-6, -112], [-12, -16], [-50, -16]], 'K', { w: LT + 2 }); shape([[6, -112], [48, -112], [50, -16], [12, -16]], 'K', { w: LT + 2 });
    cut('K', [[-46, -64], [-10, -64]], 3); cut('K', [[10, -64], [46, -64]], 3);
    foot(-30, -8, 1.1); foot(32, -8, 1.1);
    // seat plank; the body hides its middle
    shape([[-92, -128], [92, -128], [92, -106], [-92, -106]], 'Y', { w: LW - 2, sharp: true }); for (let i = 0; i < 7; i++) cut('Y', [[-80 + i * 26, -126], [-80 + i * 26, -108]], 2.4);
    // jacket, open at the neck; shorter leather apron
    shape([[-86, -240], [-78, -112], [78, -112], [88, -240], [40, -262], [-40, -262]], ROBE, { w: LW });
    shape([[-24, -260], [24, -260], [0, -208]], null, { w: LT + 1 });
    shape([[-34, -208], [34, -208], [46, -96], [-46, -96]], 'Y', { w: LW - 1 }); cut('Y', [[-26, -160], [26, -160]], 3);
    stroke([[-30, -208], [-56, -250]], LT + 2); stroke([[30, -208], [56, -250]], LT + 2);
    // arms folded across the chest: rolled sleeves outside, bare forearms crossing, hands tucked
    limb([[-80, -238], [-102, -200], [-98, -176]], [48, 42, 38], ROBE); limb([[80, -238], [104, -200], [100, -176]], [48, 42, 38], ROBE);
    limb([[-98, -184], [-30, -178], [58, -196]], [38, 34, 30], null); hand(62, -198, 16);
    limb([[100, -168], [30, -166], [-56, -184]], [38, 34, 30], null); hand(-60, -186, 16);
    face(0, -306, 56, 1, { brow: 1.7, mouth: true });
    shape([[-56, -322], [56, -322], [56, -304], [-56, -304]], 'R', { w: LT + 1, sharp: true }); shape([[-58, -320], [-86, -334], [-74, -310]], 'R', { w: LT, sharp: true });
    shape([[-54, -322], [-44, -358], [0, -368], [44, -358], [54, -322]], 'K', { w: LW - 3 });
    dot('K', -20, -286, 2); dot('K', -6, -282, 2); dot('K', 8, -284, 2);
    stroke(q([-48, -310], [-52, -292], [-46, -286], 4), LT - 1);
  });
});

// —— Ông Lành — scribe: slim, round glasses, goatee, ledger and brush ——
def('ongLanh', 'Ông Lành', 'thủ bạ giữ sổ', 'kính tròn · râu dê · sổ + bút lông', 440, (k, cx, by, s, dir = 1) => {
  const { shape, stroke, cut, cutDot, hand, foot, limb, dot } = k;
  k.at(cx, by, s, dir, () => {
    const RB = (k.opt || {}).robe !== undefined ? k.opt.robe : ROBE, SL = (k.opt || {}).sleeve !== undefined ? k.opt.sleeve : RB;   // ds09 (additive): k.opt.robe = body colour (null = paper), k.opt.sleeve = sleeve colour; defaults leave ds01–08 unchanged
    shape([[-50, -238], [-56, -120], [-66, -22], [66, -22], [58, -120], [52, -238], [24, -254], [-24, -254]], RB, { w: LW });
    shape([[-10, -250], [10, -250], [14, -22], [-14, -22]], 'Y', { w: LT + 1 }); for (let i = 0; i < 5; i++) cutDot('Y', 0, -220 + i * 38, 4);
    foot(-24, -10); foot(26, -10);
    // ledger held at the chest in the near arm. ds09 (additive, off by default): k.opt = { noLedger: true } leaves the arm hanging at his side and draws no small ledger (the big ledger lies on a desk)
    if ((k.opt || {}).noLedger) { limb([[-46, -230], [-72, -184], [-64, -136]], [36, 32, 26], SL); hand(-62, -130, 14); }
    else {
    limb([[-46, -230], [-76, -184], [-24, -170]], [36, 32, 26], SL); hand(-18, -170, 14);
    const LB = (k.opt || {}).book === 'teal' ? 'G' : 'Y';   // ds12 (additive): a teal-covered old book instead of the yellow one
    shape([[-60, -208], [4, -208], [4, -138], [-60, -138]], LB, { w: LW - 2, sharp: true }); shape([[-62, -210], [-50, -210], [-50, -136], [-62, -136]], 'R', { w: LT, sharp: true });
    for (let i = 0; i < 4; i++) cut(LB, [[-40, -192 + i * 16], [-4, -192 + i * 16]], 2.4);
    }
    // brush in the far hand. ds12 (additive): k.opt.pose = 'raise' lifts the far arm instead, open hand (no brush); k.opt.lean tips the head
    if ((k.opt || {}).pose === 'raise') {
      limb([[48, -230], [100, -248], [104, -330]], [34, 30, 24], SL); hand(104, -344, 16);
      for (let i = -1; i <= 1; i++) stroke([[104 + i * 8, -358], [104 + i * 11, -378]], LT - .6, { taper: [.2, .4] });
    } else {
      limb([[48, -230], [86, -196], [66, -158]], [34, 30, 24], SL); hand(64, -154, 14);
      if (!(k.opt || {}).noBrush) { stroke([[56, -140], [96, -250]], LT + 2, { taper: [.2, .5] }); shape([[86, -248], [100, -252], [106, -278], [92, -274]], 'K', { w: LT, sharp: true }); }   // ds54 (additive): noBrush
    }
    elderHead(k, ((k.opt || {}).lean || 0), -296, 54, { beard: 'goat', glasses: true });
  });
});

// —— ds12: the five book-keepers (người giữ sổ). Ông Lành (above) + four more old men on the same frame (elderHead + long áo dài), told apart by head, beard, robe colour and build,
// never by a coloured head-cloth (the couriers own those). o: { robe, trim: 'collar'|'hem'|'buttons'|'none', head: elderHead opts, wide, tall, stoop, stick, bookAt: 'chest'|'hip' }.
// k.opt = { pose: 'hold'|'raise'|'shake'|'down' } picks the far arm: hold (hanging), raise (open hand up), shake (waves "no", head turns with k.P), down (hanging, after a refusal).
function giuSoBody(k, cx, by, s, dir, o) {
  const { shape, stroke, cut, cutDot, dot, hand, foot, limb } = k, P = P_(k), pose = (k.opt || {}).pose || 'hold';
  k.at(cx, by, s * (o.tall || 1), dir, () => {
    const wx = o.wide || 1, X = a => a.map(([x, y]) => [x * wx, y]);
    shape(X([[-50, -238], [-56, -120], [-66, -22], [66, -22], [58, -120], [52, -238], [24, -254], [-24, -254]]), o.robe, { w: LW });
    if (o.trim === 'collar') { shape([[-22, -254], [0, -226], [22, -254], [14, -254], [0, -238], [-14, -254]], null, { w: LT, sharp: true }); for (let i = 0; i < 5; i++) cutDot('K', 0, -216 + i * 38, 4.5); }
    else if (o.trim === 'hem') { shape(X([[-66, -50], [66, -50], [67, -22], [-67, -22]]), 'K', { w: LT, sharp: true }); shape([[-12, -252], [12, -252], [14, -22], [-14, -22]], 'K', { w: LT + 1 }); shape([[-24, -254], [0, -222], [24, -254]], 'K', { w: LT, sharp: true }); }
    else if (o.trim === 'buttons') { for (let i = 0; i < 5; i++) dot('K', 0, -220 + i * 38, 5); stroke([[0, -250], [2, -22]], LT); }
    else { shape([[-10, -250], [10, -250], [14, -22], [-14, -22]], 'Y', { w: LT + 1 }); }
    if (o.robe === 'Y') for (let i = 0; i < 4; i++) { cut('Y', q([-40 * wx, -170 + i * 28], [-24, -164 + i * 28], [-12, -170 + i * 28], 4), 2.4); cut('Y', q([40 * wx, -170 + i * 28], [24, -164 + i * 28], [12, -170 + i * 28], 4), 2.4); }
    foot(-24 * wx, -10); foot(26 * wx, -10);
    // near arm: holds the ledger (teal cover, red spine) at the chest, or away at the hip
    const NOBOOK = !!(k.opt || {}).noBook;   // the book lies on the mat instead (ds12 closing print)
    if (NOBOOK) { limb([[-46 * wx, -230], [-76 * wx, -184], [-24 * wx, -170]], [36, 32, 26], o.robe === 'Y' ? null : o.robe); hand(-24 * wx, -166, 14); }
    else if (o.bookAt === 'hip') {
      limb([[-46 * wx, -230], [-92 * wx, -186], [-82 * wx, -140]], [36, 32, 26], o.robe === 'Y' ? null : o.robe); hand(-82 * wx, -134, 14);
      shape([[-148 * wx, -176], [-92 * wx, -176], [-92 * wx, -108], [-148 * wx, -108]], 'G', { w: LW - 2, sharp: true }); shape([[-150 * wx, -178], [-138 * wx, -178], [-138 * wx, -106], [-150 * wx, -106]], 'R', { w: LT, sharp: true });
      hand(-96 * wx, -142, 14);
    } else {
      limb([[-46 * wx, -230], [-76 * wx, -184], [-24 * wx, -170]], [36, 32, 26], o.robe === 'Y' ? null : o.robe);
      shape([[-60 * wx, -210], [6 * wx, -210], [6 * wx, -138], [-60 * wx, -138]], 'G', { w: LW - 2, sharp: true }); shape([[-62 * wx, -212], [-50 * wx, -212], [-50 * wx, -136], [-62 * wx, -136]], 'R', { w: LT, sharp: true });
      for (let i = 0; i < 3; i++) cut('G', [[-40 * wx, -190 + i * 18], [-2 * wx, -190 + i * 18]], 2.4);
      hand(-18 * wx, -166, 14);
    }
    // far arm
    const sl = o.robe === 'Y' ? null : o.robe;
    if (pose === 'raise') { limb([[48 * wx, -230], [100 * wx, -248], [104 * wx, -330]], [34, 30, 24], sl); hand(104 * wx, -344, 16); for (let i = -1; i <= 1; i++) stroke([[104 * wx + i * 8, -358], [104 * wx + i * 11, -378]], LT - .6, { taper: [.2, .4] }); }
    else if (pose === 'point') { limb([[48 * wx, -230], [104 * wx, -196], [134 * wx, -132]], [34, 30, 24], sl); hand(138 * wx, -124, 14); shape([[144 * wx, -118], [166 * wx, -92], [158 * wx, -86], [140 * wx, -108]], null, { w: LT, sharp: true }); }
    else if (pose === 'shake') { const sw = [-14, 0, 14][P % 3]; limb([[48 * wx, -230], [92 * wx, -200], [(130 + sw) * wx, -210]], [34, 30, 24], sl); hand((134 + sw) * wx, -212, 14); }
    else if (o.stick) { limb([[48 * wx, -230], [92 * wx, -190], [86 * wx, -150]], [34, 30, 24], sl); hand(86 * wx, -146, 14); stroke([[84 * wx, -300], [92 * wx, 0]], LT + 3, { taper: [.1, .1] }); stroke([[94 * wx, -300], [102 * wx, 0]], LT - 1, { taper: [.1, .1] }); }
    else { limb([[48 * wx, -230], [86 * wx, -196], [68 * wx, -150]], [34, 30, 24], sl); hand(66 * wx, -146, 14); }
    const hx = (o.stoop || 0) + (pose === 'shake' ? [-6, 0, 6][P % 3] : 0);
    elderHead(k, hx, -296, 54, { mouth: true, ...o.head });
  });
}
def('giuSoDinh', 'Người giữ sổ đình', 'thắng cử "Khoá 2" (tập 12); tái xuất tập 13–14', 'đầu hói, tóc mai bạc · râu quai nón ngắn · áo đen cổ trắng · sổ bìa xanh', 440,
  (k, cx, by, s, dir = 1) => giuSoBody(k, cx, by, s, dir, { robe: 'K', trim: 'collar', head: { turban: 'bald', beard: 'short' } }));
def('giuSoBa', 'Nhà cụ Bá', 'giữ một bản sổ (tập 12)', 'búi tó nhỏ không băng đầu · ria thưa · áo vàng nhạt · cao, gầy, hơi gù', 460,
  (k, cx, by, s, dir = 1) => giuSoBody(k, cx, by, s, dir, { robe: 'Y', trim: 'none', tall: 1.05, stoop: 8, wide: .92, head: { turban: 'bun', band: false, beard: 'sparse' } }));
def('giuSoHai', 'Nhà thứ tư', 'giữ một bản sổ (tập 12)', 'tóc bạc cắt ngắn dựng · râu dài chia hai chòm · áo trắng viền cổ và vạt đen', 440,
  (k, cx, by, s, dir = 1) => giuSoBody(k, cx, by, s, dir, { robe: null, trim: 'hem', head: { turban: 'crop', beard: 'split' } }));
def('giuSoNam', 'Nhà thứ năm', 'giữ một bản sổ (tập 12)', 'đầu tròn trọc · không râu · lông mày bạc dài · áo chàm nút đen · thấp, tròn, chống gậy tre', 400,
  (k, cx, by, s, dir = 1) => giuSoBody(k, cx, by, s, dir, { robe: ROBE, trim: 'buttons', tall: .9, wide: 1.12, stick: true, bookAt: 'hip', head: { turban: 'none', beard: 'none', longBrow: true } }));

// —— Chú Tào — storekeeper: round and busy, scratches his head (forgetful), keys at the belt, a sack of grain ——
def('chuTao', 'Chú Tào', 'thủ kho lương', 'mập tròn · gãi đầu · chùm chìa khoá', 430, (k, cx, by, s, dir = 1) => {
  const { shape, stroke, cut, dot, cutDot, face, hand, foot, limb } = k;
  const o = k.opt || {};   // ds47/ds50 (additive): tool 'point' (ds50) | 'chisel' (đục + búa gỗ) | 'plane' (bào) | 'down'; q = a question mark instead of scratch marks; noSack
  k.at(cx, by, s, dir, () => {
    legs(k, { col: null, stance: 4, rolled: true }); foot(-26, -8); foot(30, -8);
    shape([[-78, -236], [-92, -150], [-70, -108], [74, -108], [96, -150], [82, -236], [38, -260], [-38, -260]], 'Y', { w: LW });
    for (let i = 0; i < 3; i++) cut('Y', q([-60 + i * 4, -200 + i * 26], [0, -194 + i * 26], [60 - i * 4, -200 + i * 26], 6), 2.6);
    shape([[-84, -150], [90, -150], [90, -130], [-84, -130]], 'R', { w: LT + 1 });
    // keys
    shape(ell(-34, -112, 12, 12, 10), null, { w: LT }); stroke([[-34, -100], [-34, -76]], LT + 1); stroke([[-34, -82], [-26, -82]], LT); stroke([[-34, -90], [-24, -90]], LT);
    if (o.tool === 'chisel') {
      // far arm (toward the pillar) holds a chisel pointing at it; the other arm lifts a wooden mallet over the chisel's butt
      limb([[72, -232], [118, -204], [150, -184]], [40, 34, 26], 'Y'); hand(154, -182, 15);
      shape([[150, -192], [236, -184], [236, -176], [150, -172]], 'K', { w: LT + 1, sharp: true });
      limb([[-70, -232], [-96, -300], [-24, -350]], [40, 34, 26], 'Y'); hand(-20, -352, 15);
      stroke([[-20, -352], [80, -300]], LT + 3, { taper: [.1, .1] });
      shape([[60, -330], [112, -300], [96, -272], [44, -302]], 'Y', { w: LT + 2, sharp: true }); cut('Y', [[70, -310], [100, -292]], 2.4);
    } else if (o.tool === 'plane') {
      limb([[72, -232], [118, -214], [150, -214]], [40, 34, 26], 'Y'); hand(160, -222, 15);
      limb([[-70, -232], [-40, -190], [60, -172]], [40, 34, 26], 'Y'); hand(66, -170, 15);
      shape([[110, -196], [260, -196], [260, -164], [110, -164]], 'Y', { w: LT + 2, sharp: true }); cut('Y', [[124, -180], [248, -180]], 2.4);
      shape([[146, -196], [158, -232], [196, -232], [208, -196]], null, { w: LT + 1, sharp: true });
      stroke(q([262, -164], [290, -150], [286, -128], 6), LT + 1, { taper: [0, .5] }); stroke(q([262, -168], [300, -176], [304, -200], 6), LT + 1, { taper: [0, .5] });
    } else if (o.tool === 'point') {   // ds50 (additive): far arm reaches out and down, one finger pointing; near arm hangs
      limb([[72, -232], [128, -214], [184, -176]], [40, 34, 26], 'Y'); hand(190, -172, 15);
      shape([[196, -178], [236, -160], [232, -148], [194, -162]], null, { w: LT, sharp: true });
      limb([[-70, -232], [-104, -186], [-92, -132]], [40, 34, 26], 'Y'); hand(-92, -126, 15);
    } else if (o.tool === 'down') {
      limb([[-70, -232], [-104, -186], [-92, -132]], [40, 34, 26], 'Y'); hand(-92, -126, 15);
      limb([[72, -232], [104, -180], [86, -130]], [40, 34, 26], 'Y'); hand(86, -124, 15);
    } else {
      // near arm scratches the head, far arm hangs
      limb([[-70, -232], [-108, -270], [-44, -346]], [40, 34, 26], 'Y'); hand(-42, -352, 15);
      limb([[72, -232], [104, -180], [86, -130]], [40, 34, 26], 'Y'); hand(86, -124, 15);
    }
    face(0, -298, 60, 1, { brow: .8, open: !o.tool });
    shape([[-56, -316], [-46, -354], [0, -364], [46, -354], [58, -316], [34, -338], [0, -342], [-34, -338]], 'K', { w: LW - 3 });
    dot('K', -4, -372, 0);
    if (o.q) { stroke(q([-16, -410], [-6, -436], [14, -428], 6).concat(q([14, -428], [30, -420], [14, -402], 6)), LT + 1); stroke([[14, -402], [14, -394]], LT + 1); dot('K', 14, -378, 4); }
    else if (!o.tool) { stroke([[-70, -366], [-62, -380]], LT); stroke([[-56, -378], [-50, -392]], LT); } // "what was I doing?" scratch marks
    // sack of grain beside him
    if (!o.tool && !o.noSack) { shape([[84, -90], [150, -90], [158, -10], [78, -10]], 'Y', { w: LW - 1 }); shape([[96, -104], [138, -104], [144, -88], [90, -88]], 'R', { w: LT + 1 });
      cut('Y', [[96, -60], [138, -60]], 2.6); cut('Y', [[100, -36], [134, -36]], 2.6); }
  });
});

// —— Ông Cổng — gatekeeper: seated on a bamboo stool, flat old hat, long bamboo pipe (điếu cày) ——
def('ongCong', 'Ông Cổng', 'người gác cổng làng', 'nón mê · ghế tre · điếu cày', 340, (k, cx, by, s, dir = 1) => {
  const { shape, stroke, cut, cutDot, hand, foot, limb } = k, P = P_(k);
  k.at(cx, by, s, dir, () => {
    // stool: legs first, then the seat plank (the body hides the middle of it)
    stroke([[-70, -112], [-84, -4]], LW - 1); stroke([[70, -112], [84, -4]], LW - 1); stroke([[-78, -50], [78, -50]], LT + 1);
    shape([[-92, -128], [92, -128], [92, -106], [-92, -106]], 'Y', { w: LW - 2, sharp: true }); for (let i = 0; i < 7; i++) cut('Y', [[-80 + i * 26, -126], [-80 + i * 26, -108]], 2.4);
    // legs: dark trousers, bare feet
    shape([[-60, -118], [-18, -118], [-24, -16], [-62, -16]], 'K', { w: LT + 2 }); shape([[18, -118], [60, -118], [64, -16], [26, -16]], 'K', { w: LT + 2 });
    foot(-44, -8); foot(48, -8);
    // body
    shape([[-60, -250], [-72, -170], [-78, -112], [78, -112], [72, -170], [60, -250], [28, -266], [-28, -266]], ROBE, { w: LW });
    cut(ROBE, q([-30, -214], [0, -200], [30, -214], 6), 2.6); cut(ROBE, q([-26, -182], [0, -168], [26, -182], 6), 2.6);
    // arm holds the pipe; smoke curls
    limb([[50, -240], [92, -194], [74, -160]], [36, 32, 26], ROBE); hand(74, -156, 14);
    stroke([[10, -304], [166, -162]], LT + 2, { taper: [.05, .1] }); shape(ell(172, -156, 12, 9, 8), 'K', { w: LT });
    for (let i = 0; i < 2; i++) { const sw = [0, 5, -4][P] * (i ? -1 : 1); stroke(q([172 + i * 10, -170], [166 + i * 10 + sw, -196], [176 + i * 10 - sw, -224 - P * 3], 6), LT - 1, { taper: [0, .8] }); }
    elderHead(k, 0, -304, 54, { beard: 'sparse', turban: 'nonme' });
  });
});

// —— Anh Tuần — night patrol: tall turban, red-trimmed jacket, bamboo staff in one hand and a lantern in the other ——
def('anhTuan', 'Anh Tuần', 'trương tuần', 'khăn xếp · gậy tre · đèn lồng', 440, (k, cx, by, s, dir = 1) => {
  const { shape, stroke, cut, dot, cutDot, face, hand, foot, limb } = k, P = P_(k);
  k.at(cx, by, s, dir, () => {
    legs(k, { col: 'K', stance: 8, rolled: false }); foot(-32, -8); foot(38, -8);
    shape([[-64, -238], [-60, -112], [62, -112], [66, -238], [32, -258], [-32, -258]], ROBE, { w: LW });
    shape([[-60, -150], [62, -150], [62, -130], [-60, -130]], 'R', { w: LT + 1 }); stroke([[0, -252], [2, -114]], LT);
    shape([[-8, -252], [8, -252], [8, -222], [-8, -222]], 'R', { w: LT, sharp: true });
    // staff (far arm), lantern (near arm raised)
    limb([[56, -232], [92, -196], [78, -150]], [34, 30, 24], ROBE); hand(78, -146, 14);
    shape([[70, -420], [86, -420], [90, 0], [74, 0]], 'Y', { w: LT + 1, sharp: true }); for (let i = 0; i < 7; i++) stroke([[70 + i * .6, -60 - i * 55], [90 + i * .6, -60 - i * 55]], LT);
    limb([[-56, -232], [-100, -250], [-96, -310]], [34, 30, 24], ROBE); hand(-96, -316, 14);
    stroke([[-96, -330], [-96, -352]], LT + 1);
    shape([[-122, -354], [-70, -354], [-66, -330], [-126, -330]], 'Y', { w: LT + 1, sharp: true });
    shape(ell(-96, -296, 34, 42, 14), 'R', { w: LW - 2 }); for (let i = -1; i <= 1; i++) cut('R', q([-96 + i * 16, -330], [-96 + i * 22, -296], [-96 + i * 16, -262], 6), 2.4);
    shape([[-118, -262], [-74, -262], [-78, -248], [-114, -248]], 'Y', { w: LT + 1, sharp: true });
    // glow
    for (let i = 0; i < 3; i++) stroke(q([-150 - i * 6, -320 + i * 20], [-160 - i * 6, -300 + i * 20], [-150 - i * 6, -284 + i * 20], 4), LT - 1, { taper: [.3, .3] });
    face(0, -298, 54, 1, { brow: 1.3 });
    shape([[-56, -322], [-52, -362], [-14, -390], [34, -388], [58, -362], [54, -322], [30, -336], [0, -340], [-30, -336]], 'K', { w: LW - 2 });
    cut('K', q([-38, -358], [0, -374], [44, -358], 6), 2.6); cut('K', q([-46, -340], [0, -360], [50, -340], 6), 2.4);
  });
});

// —— Thầy Phúc — healer: white hair in a bun, long thin beard, pale robe with teal trim, herb basket, two fingers on a pulse ——
def('thayPhuc', 'Thầy Phúc', 'thầy lang', 'búi tó bạc · áo trắng viền xanh · thúng thuốc', 440, (k, cx, by, s, dir = 1) => {
  const { shape, stroke, cut, cutDot, hand, foot, limb } = k;
  k.at(cx, by, s, dir, () => {
    shape([[-58, -238], [-70, -120], [-82, -22], [82, -22], [74, -120], [58, -238], [28, -256], [-28, -256]], null, { w: LW });
    shape([[-14, -252], [14, -252], [18, -22], [-18, -22]], 'G', { w: LT + 1, sharp: true }); shape([[-82, -40], [82, -40], [84, -22], [-84, -22]], 'G', { w: LT + 1, sharp: true });
    for (let i = 0; i < 4; i++) { cut('K', q([-58 + i * 4, -170 + i * 28], [-36, -162 + i * 28], [-22, -170 + i * 28], 4), 2.2); }
    foot(-30, -10); foot(32, -10);
    // near arm carries the herb basket; far arm offers two fingers (taking a pulse)
    limb([[-54, -232], [-92, -184], [-60, -146]], [40, 36, 28], null); hand(-58, -142, 15);
    shape(ell(-70, -120, 46, 26, 14), 'Y', { w: LT + 2 }); cut('Y', [[-104, -120], [-36, -120]], 2.6);
    for (let i = 0; i < 4; i++) shape([[-96 + i * 22, -134], [-90 + i * 22, -176], [-82 + i * 22, -136]], 'G', { w: LT - 1, sharp: true });
    limb([[54, -232], [96, -200], [126, -214]], [40, 36, 28], null); hand(132, -216, 14);
    shape([[140, -226], [172, -228], [172, -220], [140, -218]], null, { w: LT - 1, sharp: true }); shape([[140, -214], [170, -214], [170, -206], [140, -206]], null, { w: LT - 1, sharp: true });
    elderHead(k, 0, -300, 58, { beard: 'long', turban: 'bun' });
  });
});

// —— Người lạ — the stranger: plain dark clothes, a low flat hat, a blank face (no features), a bundle. Faceless on purpose; no region, no group, no religious dress. ——
def('nguoiLa', 'Người lạ', 'khách không rõ lai lịch', 'quần áo đen · nón mê sùm sụp · mặt để trống', 430, (k, cx, by, s, dir = 1) => {
  const { shape, stroke, cut, cutDot, face, foot, hand, limb } = k;
  k.at(cx, by, s, dir, () => {
    legs(k, { col: 'K' }); foot(-22, -8); foot(26, -8);
    shape([[-64, -238], [-60, -112], [60, -112], [66, -238], [32, -258], [-32, -258]], 'K', { w: LW });
    cut('K', q([-40, -190], [-30, -150], [-40, -120], 5), 3); cut('K', q([40, -190], [30, -150], [40, -120], 5), 3); cut('K', [[0, -250], [2, -114]], 2.6);
    limb([[-56, -232], [-80, -190], [-66, -140]], [32, 28, 22], 'K'); hand(-66, -134, 14);
    limb([[56, -232], [84, -190], [72, -146]], [32, 28, 22], 'K'); hand(72, -140, 14);
    // a small bundle in the near hand
    if ((k.opt || {}).book) {   // ds47: carries a ledger in both arms (teal cover, red spine, no lettering)
      shape([[-30, -212], [62, -212], [62, -120], [-30, -120]], 'G', { w: LW - 2, sharp: true }); shape([[-32, -214], [-18, -214], [-18, -118], [-32, -118]], 'R', { w: LT, sharp: true });
      for (let i = 0; i < 3; i++) cut('G', [[0, -192 + i * 22], [48, -192 + i * 22]], 2.4);
      hand(-30, -150, 14); hand(62, -150, 14);
    } else { shape(ell(-70, -108, 22, 18, 10), 'Y', { w: LT + 2 }); if (!(k.opt || {}).mono) shape([[-76, -128], [-64, -128], [-66, -116], [-74, -116]], 'R', { w: LT, sharp: true }); }   // ds50: opt.mono = no red seal (back-sheet diagrams)
    face(0, -296, 52, 1, { blank: true });
    shape(ell(0, -322, 120, 40, 18), 'K', { w: LW }); cut('K', ell(0, -322, 86, 26, 18), 3, true); cut('K', ell(0, -322, 46, 14, 14), 2.6, true);
    shape(ell(0, -346, 46, 26, 12), 'K', { w: LW - 2 });
  });
});

// —— villagers (not named) ——
def('danNonLa', 'Người dân', 'nón lá, tay cầm thư', 'nón lá · áo chàm · khăn đỏ ở hông', 430, (k, cx, by, s, dir = 1) => {
  const { shape, stroke, cut, hand, foot, face, letter } = k;
  k.at(cx, by, s, dir, () => {
    legs(k, { col: null }); foot(-22, -8); foot(24, -8);
    shape([[-62, -238], [-58, -120], [58, -120], [64, -238], [30, -256], [-30, -256]], ROBE, { w: LW });
    shape([[-60, -138], [60, -138], [60, -118], [-60, -118]], 'R', { w: LT + 1 }); stroke([[0, -252], [2, -120]], LT);
    const vo = k.opt || {};   // ds54 (additive): point = near arm out to the side, one finger pointing (the signpost man, with guide = red sash); palms = both arms out, open hands (bewildered)
    if (vo.guide) shape([[-58, -238], [-24, -246], [62, -124], [30, -118]], 'R', { w: LT + 1, sharp: true });
    if (vo.point) { k.limb([[48, -232], [112, -252], [176, -262]], [30, 26, 22], ROBE); hand(184, -264, 14); shape([[190, -270], [228, -276], [230, -264], [192, -258]], null, { w: LT, sharp: true }); }
    else if (vo.palms) { k.limb([[48, -232], [112, -226], [150, -196]], [30, 26, 22], ROBE); hand(156, -190, 15); }
    else if (vo.look) { k.limb([[48, -232], [62, -190], [60, -142]], [30, 26, 22], ROBE); hand(60, -134, 14); }   // ds58: look = face turned toward the speaker, both arms hanging, nothing held
    else { k.limb([[48, -232], [86, -214], [98, -180]], [30, 26, 22], ROBE); hand(92, -178, 14); if (!vo.noLetter) letter(108, -190, .9); }
    if (vo.palms) { k.limb([[-62, -232], [-110, -226], [-148, -196]], [30, 26, 22], ROBE); hand(-154, -190, 15); }
    else { k.limb([[-62, -232], [-84, -200], [-70, -140]], [30, 26, 22], ROBE); hand(-70, -134, 14); }
    face(0, -296, 52, 1, { brow: (k.opt || {}).brow || 1, fx: (k.opt || {}).look ? 16 : 0 });
    shape([[0, -420], [-84, -322], [-40, -334], [0, -338], [40, -334], [84, -322]], 'Y', { w: LW });
    for (let i = 1; i < 5; i++) cut('Y', q([-(70 - i * 12), -(330 + i * 14)], [0, -(322 + i * 16)], [(70 - i * 12), -(330 + i * 14)], 6), 2.6);
    stroke([[-30, -332], [-34, -296]], LT); stroke([[30, -332], [34, -296]], LT);
  });
});
def('danQuaiThao', 'Người dân', 'nón quai thao, thúng trên tay', 'nón quai thao · yếm đỏ', 430, (k, cx, by, s, dir = 1) => {
  const { shape, stroke, cut, cutDot, hand, foot, face } = k;
  k.at(cx, by, s, dir, () => {
    shape([[-102, -22], [-60, -170], [60, -170], [102, -22], [60, -8], [-60, -8]], 'K', { w: LW });
    for (let i = 0; i < 4; i++) cut('K', q([-(70 - i * 6), -(60 + i * 26)], [0, -(50 + i * 30)], [(70 - i * 6), -(60 + i * 26)], 6), 2.4);
    foot(-28, -6); foot(30, -6);
    shape([[-54, -236], [-50, -160], [50, -160], [56, -236], [26, -252], [-26, -252]], ROBE, { w: LW });
    shape([[-24, -246], [24, -246], [30, -170], [-30, -170]], 'R', { w: LT + 2 }); cutDot('R', 0, -214, 7);
    shape([[-60, -170], [60, -170], [60, -150], [-60, -150]], 'Y', { w: LT + 1 });
    k.limb([[56, -232], [90, -210], [100, -170]], [30, 26, 22], ROBE); hand(94, -166, 14);
    k.limb([[-54, -230], [-80, -190], [-64, -140]], [30, 26, 22], ROBE); hand(-64, -138, 14);
    if (!(k.opt || {}).look) { shape(ell(-70, -112, 38, 26, 12), 'Y', { w: LT + 2 }); cut('Y', [[-100, -112], [-40, -112]], 2.6); cut('Y', [[-70, -134], [-70, -90]], 2.6); }   // ds58: look = hands empty, face turned toward the speaker
    face(0, -292, 50, 1, { brow: (k.opt || {}).brow || 1, fx: (k.opt || {}).look ? 16 : 0 });
    shape(ell(0, -336, 112, 34, 18), 'K', { w: LW }); cut('K', ell(0, -336, 80, 20, 18), 3, true); cut('K', ell(0, -336, 44, 10, 14), 2.6, true);
    shape(ell(0, -358, 40, 24, 12), 'K', { w: LW - 2 });
    [-1, 1].forEach(sd => {
      const t1 = q([sd * 76, -322], [sd * 92, -280], [sd * 74, -232], 6), t2 = q([sd * 66, -232], [sd * 82, -280], [sd * 66, -322], 6);
      shape([...t1, ...t2], 'R', { w: LT + 1 });
    });
  });
});
def('beHaiBui', 'Em bé', 'hai búi tóc, cầm thư', 'hai búi tóc · áo đỏ', 290, (k, cx, by, s, dir = 1) => {
  const { shape, stroke, cut, hand, foot, face, letter } = k;
  k.at(cx, by, s * .62, dir, () => {
    shape([[-40, -130], [-8, -130], [-10, -16], [-38, -16]], null, { w: LT + 2 }); shape([[8, -130], [40, -130], [38, -16], [10, -16]], null, { w: LT + 2 });
    foot(-24, -8); foot(24, -8);
    shape([[-66, -238], [-62, -118], [62, -118], [68, -238], [30, -256], [-30, -256]], 'R', { w: LW + 1 });
    for (let i = 0; i < 3; i++) cut('R', [[-40, -(200 - i * 30)], [40, -(200 - i * 30)]], 3);
    shape([[-66, -232], [-96, -190], [-90, -140], [-62, -146]], 'R', { w: LW - 2 }); hand(-84, -136, 18);
    shape([[60, -232], [96, -204], [88, -170], [58, -180]], 'R', { w: LW - 2 }); hand(84, -172, 18); letter(106, -190, 1.2);
    face(0, -306, 60, 1);
    [-1, 1].forEach(sd => shape(ell(sd * 66, -350, 22, 22, 10), 'K', { w: LT + 1 }));
    shape(ell(0, -368, 38, 12, 10), 'K', { w: LT + 1 });
  });
});
// ───────────────────────── season 2 (tập 31–60): the five villages ─────────────────────────
// Additive: nothing above this line changed; every function below is new and only runs for the ids defined here.
// Colour plan (season-2.md §4, owner feedback ds04): almost no yellow; each figure separates its clothes, its props and the ground by ink and by an outline.
// Helpers that only these figures use:
//  · S2over: fills a colour block WITHOUT carving (an overprint: yellow over teal = green, yellow under red = rust). Same smoothing as kit.shape, same local→sheet mapping as kit.at.
//  · S2hatch: parallel line segments clipped to a polygon (the mesh of a net, the weave of a basket).
//  · S2leaf: a pointed leaf.
const S2map = (cx, by, s, dir) => ([x, y]) => [cx + x * s * dir, by + y * s];
function S2over(k, M, pts, col) {
  const x = k.L[col]; if (!x) return;
  const d = S2dense(pts.map(M), 7, true);
  x.fillStyle = PAL_(col); x.beginPath(); x.moveTo(d[0][0], d[0][1]); for (let i = 1; i < d.length; i++) x.lineTo(d[i][0], d[i][1]); x.closePath(); x.fill();
}
const PAL_ = c => S2PAL[c];
function S2hatch(poly, ang, step, inset = 0) {
  const c = Math.cos(ang), s = Math.sin(ang), R = ([x, y]) => [x * c + y * s, -x * s + y * c], B = ([u, v]) => [u * c - v * s, u * s + v * c];
  const P = poly.map(R), ys = P.map(p => p[1]), out = [];
  for (let v = Math.min(...ys) + step / 2; v < Math.max(...ys); v += step) {
    const xs = [];
    for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length]; if ((a[1] <= v) !== (b[1] <= v)) xs.push(a[0] + (v - a[1]) / (b[1] - a[1]) * (b[0] - a[0])); }
    xs.sort((m, n) => m - n);
    for (let i = 0; i + 1 < xs.length; i += 2) if (xs[i + 1] - xs[i] > 2 * inset + 4) out.push([B([xs[i] + inset, v]), B([xs[i + 1] - inset, v])]);
  }
  return out;
}
// S2k(k): the same kit, but every closed outline is really closed. The engine's carve() (print.js) never draws the segment from a closed outline's last point back to
// its first: smooth outlines get a small gap at their first point (faces: at the right, eye height), sharp ones (rects) lose their whole last edge (usually the left side).
// This is the likely cause of the missing roof stroke in ds30 (season-2.md §2 #3). Fixing carve() itself would change every existing render, so the season-2 figures
// close the seam themselves: after each closed shape, a stroke of the same weight along exactly that missing piece. limb() is left alone (its open end is its shoulder, which must
// stay open so the arm joins the jacket without a line).
function S2close(k, pts, w, sharp) {
  const n = pts.length; if (n < 3) return;
  const a = pts[n - 1], b = pts[0];
  if (sharp) { k.stroke([a, b], w, { taper: [0, 0] }); return; }
  const d = S2dense([pts[n - 2], a, b, pts[1]], 6, false).slice(6, 12).concat([b]);   // the Catmull-Rom piece a→b, same curve as the outline
  k.stroke(d, w, { taper: [0, 0] });
}
function S2k(k) {
  const K = { ...k };
  K.shape = (pts, fill, o = {}) => { k.shape(pts, fill, o); if (o.line !== false) S2close(k, pts, o.w ?? LW, !!o.sharp); };
  K.rect = (x0, y0, x1, y1, fill, o = {}) => K.shape([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], fill, { ...o, sharp: true });
  K.face = (cx, cy, r, dir = 1, o = {}) => { k.face(cx, cy, r, dir, o); S2close(k, ell(cx, cy, r, r * 1.04, 14), LW, false); };
  K.hand = (x, y, r) => { k.hand(x, y, r); S2close(k, ell(x, y, r, r * .9, 10), LT + 1, false); };
  K.foot = (x, y, sc = 1) => { k.foot(x, y, sc); S2close(k, ell(x, y, 17 * sc, 8 * sc, 10), LT + 1, false); };
  K.letter = (x, y, sc = 1, rot = -.15) => {
    k.letter(x, y, sc, rot);
    const p = [[-20, -14], [20, -14], [20, 14], [-20, 14]].map(([a, b]) => [x + (a * Math.cos(rot) - b * Math.sin(rot)) * sc, y + (a * Math.sin(rot) + b * Math.cos(rot)) * sc]);
    S2close(k, p, LT + 1, false);
  };
  return K;
}
const S2leaf = (cx, cy, len, wid, rot) => {
  const pts = [], n = 6, c = Math.cos(rot), s = Math.sin(rot);
  for (let i = 0; i <= n; i++) { const t = -1 + 2 * i / n; pts.push([t * len, -Math.pow(1 - t * t, .7) * wid]); }
  for (let i = n - 1; i > 0; i--) { const t = -1 + 2 * i / n; pts.push([t * len, Math.pow(1 - t * t, .7) * wid]); }
  return pts.map(([x, y]) => [cx + x * c - y * s, cy + x * s + y * c]);
};
// a tea leaf: teal block + yellow overprint = green, black midrib
function S2teaLeaf(k, M, cx, cy, len, wid, rot) {
  const p = S2leaf(cx, cy, len, wid, rot);
  k.shape(p, 'G', { w: LT }); S2over(k, M, p, 'Y');
  k.stroke([[cx - Math.cos(rot) * len * .7, cy - Math.sin(rot) * len * .7], [cx + Math.cos(rot) * len * .7, cy + Math.sin(rot) * len * .7]], LT - 1.6, { taper: [.1, .5] });
}
// short-cropped black hair (adults); r = head radius, hy = head centre
const S2hair = (k, hy, r) => k.shape([[-r * .96, hy - r * .3], [-r * .78, hy - r * .9], [0, hy - r * 1.12], [r * .78, hy - r * .9], [r * .96, hy - r * .3], [r * .56, hy - r * .66], [0, hy - r * .74], [-r * .56, hy - r * .66]], 'K', { w: LW - 3 });

// —— Cam (đã lớn) — head of the inter-village mail station. Same marks as young Cam: the red head-scarf (same knot, two tails behind) and a cloth bag, now indigo (teal ink).
// Adult proportions (full scale, head r 54; young Cam is drawn at .82), standing: one hand on the bag flap, the other holding out a letter. Rolled white trousers like the courier he was.
def('camLon', 'Cam (đã lớn)', 'trưởng trạm thư liên làng', 'khăn đỏ · túi vải chàm · đứng, tay cầm thư', 440, (k, cx, by, s, dir = 1) => {
  const K = S2k(k), { shape, stroke, cut, dot, cutDot, face, hand, foot, limb, letter } = K;
  k.at(cx, by, s, dir, () => {
    legs(K, { col: null, stance: 4, rolled: true }); bareFeet(K, 26, -8, 1.05);
    shape([[-64, -240], [-62, -110], [64, -110], [66, -240], [32, -260], [-32, -260]], ROBE, { w: LW });   // áo cánh chàm, a little longer than the courier jacket
    stroke([[0, -256], [2, -112]], LT); for (let i = 0; i < 4; i++) cutDot(ROBE, 10, -226 + i * 30, 4);
    // bag: strap over the far shoulder, pouch at the near hip BELOW the jacket hem, so the teal bag sits on white trousers, not on the teal jacket
    stroke([[50, -250], [-52, -118]], LT + 3);
    shape([[-100, -122], [-30, -118], [-28, -48], [-96, -52]], 'G', { w: LW - 2 });
    shape([[-102, -124], [-28, -120], [-30, -94], [-100, -98]], 'G', { w: LT + 1 }); cut('G', [[-90, -76], [-40, -74]], 2.6); cut('G', [[-88, -62], [-42, -60]], 2.6);
    shape([[-86, -138], [-64, -140], [-62, -120], [-84, -118]], null, { w: LT, sharp: true }); dot('R', -74, -129, 4);   // a letter peeking out of the bag
    limb([[-56, -234], [-86, -186], [-70, -132]], [34, 30, 24], ROBE); hand(-66, -124, 14);
    limb([[54, -234], [98, -206], [112, -238]], [34, 30, 24], ROBE); hand(116, -244, 14); if (!(k.opt || {}).noLetter) letter(128, -262, 1);   // ds60 (additive): k.opt.noLetter = no letter in the raised hand (a notice scroll is drawn there instead)
    face(0, -300, 54, 1, { brow: 1.1 });
    S2hair(K, -300, 54);
    shape([[-54, -328], [54, -328], [54, -312], [-54, -312]], 'R', { w: LT + 1, sharp: true });
    shape([[-56, -326], [-84, -338], [-74, -316]], 'R', { w: LT, sharp: true }); shape([[-56, -318], [-88, -308], [-72, -300]], 'R', { w: LT, sharp: true });
  });
});

// —— Ông Sành — head of xóm Gốm: white áo cánh, black potter's apron with a red border and red waist-tie (no yellow), clay (red) on both hands, a small red pot ——
def('ongSanh', 'Ông Sành', 'trưởng xóm Gốm', 'tạp dề đen viền đỏ · tay dính đất · bình gốm nhỏ', 430, (k, cx, by, s, dir = 1) => {
  const K = S2k(k), { shape, stroke, cut, dot, face, hand, foot, limb } = K;
  const M = S2map(cx, by, s, dir);
  const clay = (x, y, r) => { const p = [[x - r * .9, y - r * .3], [x - r * .2, y - r * .9], [x + r * .7, y - r * .5], [x + r * .9, y + r * .4], [x + r * .1, y + r * .8], [x - r * .7, y + r * .5]]; shape(p, 'R', { w: LT - 1.4 }); S2over(K, M, p, 'Y'); };   // wet clay: rust = red + yellow overprint
  k.at(cx, by, s, dir, () => {
    legs(K, { col: 'K', stance: 6 }); foot(-30, -8, 1.1); foot(34, -8, 1.1);
    shape([[-70, -240], [-66, -108], [66, -108], [70, -240], [34, -262], [-34, -262]], null, { w: LW });   // áo cánh (paper)
    stroke(q([-26, -256], [0, -236], [26, -256], 4), LT);
    // apron: black, red border at the hem, red tie at the waist; carved pocket
    stroke([[-30, -226], [-40, -258]], LT + 2); stroke([[30, -226], [40, -258]], LT + 2);
    shape([[-44, -228], [44, -228], [60, -56], [-60, -56]], 'K', { w: LW - 1 });
    shape([[-58, -80], [58, -80], [60, -56], [-60, -56]], 'R', { w: LT, sharp: true });
    cut('K', [[-26, -126], [26, -126], [28, -100], [-28, -100]], 2.6, true);
    shape([[-66, -160], [66, -160], [66, -144], [-66, -144]], 'R', { w: LT, sharp: true });
    shape([[-66, -150], [-84, -124], [-72, -118], [-60, -142]], 'R', { w: LT - 1, sharp: true });
    // near arm hangs; far arm holds a small red pot on the palm. Sleeves rolled: bare forearms, clay smears on hands and wrists
    limb([[-60, -236], [-90, -188]], [36, 32], null); stroke([[-104, -194], [-76, -182]], LT + 1); limb([[-90, -188], [-80, -138]], [30, 24], null); hand(-79, -130, 15);
    clay(-80, -128, 12); clay(-86, -154, 7);
    if (!(k.opt || {}).finger) {
    shape(ell(122, -190, 30, 30, 14), 'R', { w: LW - 2 }); shape([[110, -230], [134, -230], [132, -216], [112, -216]], 'R', { w: LT + 1, sharp: true }); shape(ell(122, -232, 18, 6, 10), 'R', { w: LT });
    cut('R', q([96, -196], [122, -186], [148, -196], 6), 2.6); cut('R', q([98, -178], [122, -168], [146, -178], 6), 2.4);
    limb([[60, -236], [96, -198]], [36, 32], null); stroke([[84, -210], [108, -190]], LT + 1); limb([[96, -198], [118, -162]], [30, 24], null); hand(120, -156, 15);
    clay(120, -154, 12); clay(106, -178, 7);
    } else {   // ds56 (additive): k.opt.finger = the far arm is raised with ONE finger up; the small red pot is held low in the near hand
      shape(ell(-112, -92, 26, 26, 14), 'R', { w: LW - 2 }); shape([[-122, -128], [-102, -128], [-104, -116], [-120, -116]], 'R', { w: LT + 1, sharp: true });
      cut('R', q([-134, -96], [-112, -88], [-90, -96], 6), 2.4);
      limb([[60, -236], [112, -228], [106, -296]], [36, 32, 26], null); stroke([[88, -222], [108, -214]], LT + 1); hand(106, -304, 15); clay(106, -302, 11);
      shape([[99, -318], [113, -318], [112, -352], [100, -352]], null, { w: LT, sharp: true });
    }
    face(0, -304, 56, 1, { brow: 1.4 });
    S2hair(K, -304, 56);
    shape([[-30, -276], [-4, -284], [0, -280], [4, -284], [30, -276], [22, -268], [0, -274], [-22, -268]], 'K', { w: LT });   // moustache
  });
});

// —— Bà Thơm — head of xóm Chè (on the hill): white conical hat (nón lá, paper with black ribs), red áo, black skirt; a bamboo basket of green tea leaves at the hip
// (a hand basket on a shoulder strap, not a back basket: no regional dress); a sprig of tea in the other hand. Green = teal block + yellow overprint, framed by black lines. ——
def('baThom', 'Bà Thơm', 'trưởng xóm Chè', 'nón lá trắng · giỏ chè xanh lục · áo đỏ', 440, (k, cx, by, s, dir = 1) => {
  const K = S2k(k), { shape, stroke, cut, cutDot, face, hand, foot, limb } = K, M = S2map(cx, by, s, dir);
  k.at(cx, by, s, dir, () => {
    shape([[-96, -22], [-58, -164], [58, -164], [96, -22], [58, -8], [-58, -8]], 'K', { w: LW });
    for (let i = 0; i < 3; i++) cut('K', q([-70 + i * 8, -54 - i * 30], [0, -44 - i * 32], [70 - i * 8, -54 - i * 30], 6), 2.4);
    foot(-26, -6); foot(30, -6);
    shape([[-56, -236], [-62, -140], [62, -140], [58, -236], [26, -252], [-26, -252]], 'R', { w: LW });
    stroke([[2, -248], [4, -142]], LT); for (let i = 0; i < 3; i++) cutDot('R', 14, -222 + i * 30, 4);
    // basket strap over the far shoulder, basket at the near hip
    stroke([[44, -246], [-80, -150]], LT + 2);
    const bk = [[-138, -146], [-50, -146], [-58, -54], [-130, -54]];
    shape(bk, null, { w: LW - 2 });
    S2hatch(bk, 0, 15, 3).forEach(sg => stroke(sg, LT - 1.6, { taper: [0, 0] }));
    S2hatch(bk, Math.PI / 2, 15, 3).forEach(sg => stroke(sg, LT - 1.6, { taper: [0, 0] }));
    // heap of leaves above the rim, then the rim over their stems
    [[-128, -158, -.5], [-70, -160, .6], [-112, -176, -.2], [-84, -180, .3], [-98, -166, 0], [-122, -192, -.8], [-74, -196, .9], [-98, -200, .1]].forEach(([x, y, r]) => S2teaLeaf(K, M, x, y, 22, 10, r));
    shape([[-144, -156], [-44, -156], [-44, -140], [-144, -140]], null, { w: LT + 1, sharp: true });
    limb([[-52, -232], [-84, -196], [-70, -160]], [32, 28, 22], 'R'); hand(-68, -154, 14);
    // far arm up with a sprig of tea
    limb([[54, -232], [96, -214], [96, -270]], [32, 28, 22], 'R');
    stroke([[98, -270], [106, -350]], LT + 1, { taper: [.1, .3] });
    [[92, -318, -2.2], [118, -330, -.9], [96, -348, -2.0], [114, -356, -1.1]].forEach(([x, y, r]) => S2teaLeaf(K, M, x, y, 16, 7, r));
    hand(97, -278, 14);
    face(0, -292, 50, 1, { brow: 1.1 });
    [-1, 1].forEach(sd => shape([[sd * 50, -320], [sd * 54, -296], [sd * 44, -300], [sd * 40, -322]], 'K', { w: LT }));   // hair at the temples under the hat
    shape([[0, -432], [-100, -322], [-48, -334], [0, -338], [48, -334], [100, -322]], null, { w: LW });   // nón lá (paper)
    for (let i = 1; i < 5; i++) stroke(q([-(84 - i * 16), -(334 + i * 17)], [0, -(326 + i * 19)], [(84 - i * 16), -(334 + i * 17)], 6), LT - 1, { taper: [.15, .15] });
    stroke([[-30, -334], [-30, -296]], LT); stroke([[30, -334], [30, -296]], LT);
  });
});

// —— Ông Kình — head of xóm Chài (by the lagoon): a wide, low conical hat in teal, black áo, rolled white trousers, bare feet; a fishing net (white mesh, lead weights) over the far shoulder ——
def('ongKinh', 'Ông Kình', 'trưởng xóm Chài', 'nón chóp thấp màu chàm · lưới vắt vai · áo đen', 440, (k, cx, by, s, dir = 1) => {
  const K = S2k(k), { shape, stroke, cut, dot, hand, foot, limb } = K;
  k.at(cx, by, s, dir, () => {
    legs(K, { col: null, rolled: true }); bareFeet(K, 24, -8, 1.05);
    shape([[-62, -240], [-60, -112], [60, -112], [64, -240], [32, -258], [-32, -258]], 'K', { w: LW });
    cut('K', [[0, -250], [2, -116]], 2.6); cut('K', q([-40, -196], [-30, -160], [-40, -126], 5), 2.6);
    limb([[-56, -232], [-84, -190], [-68, -140]], [32, 28, 22], 'K'); hand(-68, -134, 14);
    // the net: over the far shoulder, hanging in front down to the knee; mesh carved as black lines on paper, a rope edge with lead weights
    const net = [[18, -262], [58, -258], [88, -224], [104, -150], [124, -66], [98, -52], [62, -60], [34, -66], [36, -150], [26, -220]];
    shape(net, null, { w: LW - 2 });
    S2hatch(net, .75, 17, 2).forEach(sg => stroke(sg, LT - 1.6, { taper: [0, 0] }));
    S2hatch(net, -.75, 17, 2).forEach(sg => stroke(sg, LT - 1.6, { taper: [0, 0] }));
    stroke(q([34, -64], [80, -48], [124, -64], 6), LT + 2);
    [[44, -60], [64, -54], [84, -52], [104, -56], [120, -62]].forEach(([x, y]) => shape(ell(x, y + 6, 6, 7, 8), 'K', { w: LT - 1 }));
    limb([[56, -232], [92, -196], [72, -168]], [32, 28, 22], 'K'); hand(68, -164, 14);   // the far hand holds the net against the chest
    elderHead(K, 0, -300, 54, { turban: 'none', beard: 'sparse', mouth: true });
    shape([[0, -404], [-126, -326], [-66, -340], [0, -346], [66, -340], [126, -326]], 'G', { w: LW });
    for (let i = 1; i < 4; i++) cut('G', q([-(108 - i * 26), -(336 + i * 16)], [0, -(330 + i * 18)], [(108 - i * 26), -(336 + i * 16)], 6), 2.6);
    stroke([[-34, -340], [-36, -294]], LT); stroke([[34, -340], [36, -294]], LT);
  });
});

// —— Bà Tơ — head of xóm Lụa: black wound head-wrap (khăn vấn, a thick ring with twist marks, no tails), a red silk sash over the shoulder with carved wave lines,
// long áo in indigo (teal ink; the five inks have no brown, see cast.md), black trousers. Silhouette differs from bà Hai: long áo + trousers, no skirt, no bib, round wrap. ——
def('baTo', 'Bà Tơ', 'trưởng xóm Lụa', 'khăn vấn đen · dải lụa đỏ vắt vai · áo dài chàm', 430, (k, cx, by, s, dir = 1) => {
  const K = S2k(k), { shape, stroke, cut, cutDot, face, hand, foot, limb } = K;
  k.at(cx, by, s, dir, () => {
    legs(K, { col: 'K', hem: -16 }); foot(-22, -8); foot(26, -8);
    shape([[-54, -238], [-60, -130], [-68, -52], [68, -52], [60, -130], [54, -238], [26, -254], [-26, -254]], ROBE, { w: LW });
    stroke([[-30, -150], [-36, -54]], LT); stroke([[30, -150], [36, -54]], LT);   // side slits of the long áo
    shape([[-22, -254], [0, -230], [22, -254]], null, { w: LT, sharp: true });
    // sash: far shoulder → across the chest → near hip, the end hanging down
    const sash = [[30, -258], [56, -244], [-30, -150], [-58, -132], [-50, -60], [-62, -40], [-80, -66], [-84, -136], [-60, -158]];
    shape(sash, 'R', { w: LT + 1 });
    for (let i = 0; i < 3; i++) cut('R', q([24 - i * 26, -240 + i * 30], [16 - i * 26, -228 + i * 30], [26 - i * 26, -222 + i * 30], 4), 2.4);
    for (let i = 0; i < 3; i++) cut('R', q([-76, -126 + i * 24], [-68, -120 + i * 24], [-60, -126 + i * 24], 4), 2.4);
    limb([[-50, -232], [-82, -190], [-66, -146]], [32, 28, 22], ROBE); hand(-64, -140, 14);
    limb([[52, -232], [86, -196], [70, -152]], [32, 28, 22], ROBE); hand(68, -146, 14);
    face(0, -296, 50, 1, { brow: 1.1 });
    shape([[-44, -334], [-36, -358], [0, -368], [36, -358], [44, -334]], 'K', { w: LW - 3 });   // hair crown inside the wrap
    // khăn vấn: a thick ring wound round the head, wider than the head, rounded ends; carved diagonal twists show the winding
    const ring = [[-72, -318], [-76, -332], [-66, -346], [-34, -352], [0, -354], [34, -352], [66, -346], [76, -332], [72, -318], [40, -314], [0, -312], [-40, -314]];
    shape(ring, 'K', { w: LW - 2 });
    for (let i = 0; i < 8; i++) { const x = -60 + i * 17; cut('K', [[x - 6, -320], [x + 6, -346]], 2.6); }
  });
});

// —— Chị Lái — itinerant trader: teal khăn mỏ quạ (the whole head wrapped, beak at the front: not a band with tails like Dừa's scarf), white áo, black trousers,
// a shoulder pole held in both hands with two baskets (bowls from xóm Gốm, goods under a red cloth), and a small BROWN cloth pouch at the waist (her cards, ds45–46).
// Brown = red block over a yellow overprint (rust); an indigo bag is Cam's mark. Keep her out of frames with Dừa (teal scarf). ——
def('chiLai', 'Chị Lái', 'thương lái đi khắp các làng', 'khăn mỏ quạ xanh · đòn gánh hai thúng · túi vải nâu ở thắt lưng', 430, (k, cx, by, s, dir = 1) => {
  const K = S2k(k), { shape, stroke, cut, dot, face, hand, foot, limb } = K, M = S2map(cx, by, s, dir);
  const basket = (x) => {
    stroke([[x, -248], [x - 34, -102]], LT); stroke([[x, -248], [x + 34, -102]], LT);
    const b = ell(x, -74, 44, 30, 16);
    shape(b, null, { w: LW - 2 });
    S2hatch(b, .8, 13, 3).forEach(sg => stroke(sg, LT - 1.8, { taper: [0, 0] }));
    S2hatch(b, -.8, 13, 3).forEach(sg => stroke(sg, LT - 1.8, { taper: [0, 0] }));
    shape([[x - 46, -104], [x + 46, -104], [x + 44, -92], [x - 44, -92]], null, { w: LT + 1, sharp: true });   // rim
  };
  k.at(cx, by, s, dir, () => {
    // pole first (behind the body), ropes and baskets
    shape([[-150, -254], [150, -254], [150, -242], [-150, -242]], null, { w: LT + 1, sharp: true });
    basket(-128); basket(128);
    shape(q([-170, -104], [-128, -150], [-86, -104], 8), 'K', { w: LT + 1 }); cut('K', q([-156, -114], [-128, -132], [-100, -114], 6), 2.4); cut('K', q([-146, -124], [-128, -138], [-110, -124], 6), 2.4);   // black cloth over the goods (no red near the brown pouch)
    for (let i = 0; i < 3; i++) shape(ell(128, -110 - i * 12, 34 - i * 4, 7, 12), null, { w: LT });   // a stack of bowls
    legs(K, { col: 'K' }); foot(-22, -8); foot(26, -8);
    shape([[-54, -238], [-56, -126], [56, -126], [56, -238], [26, -254], [-26, -254]], null, { w: LW });
    stroke([[2, -250], [4, -128]], LT); for (let i = 0; i < 3; i++) dot('K', 12, -222 + i * 28, 3.6);
    // brown pouch at the waist on a short cord
    stroke([[18, -132], [34, -112]], LT);
    const pouch = [[22, -114], [52, -114], [58, -78], [40, -66], [18, -78]];
    shape(pouch, 'R', { w: LT + 1 }); S2over(k, M, pouch, 'Y');
    stroke(q([24, -104], [38, -98], [52, -104], 4), LT - 1);
    // both hands up on the pole
    limb([[-52, -232], [-90, -222], [-98, -246]], [32, 28, 22], null); hand(-100, -248, 14);
    limb([[52, -232], [92, -222], [100, -246]], [32, 28, 22], null); hand(102, -248, 14);
    face(0, -292, 48, 1, { brow: 1 });
    // khăn mỏ quạ: same garment as bà Hai's (crown wrapped, the beak in front), told apart by colour (teal, not black), a shorter beak and the cloth coming down over both temples
    shape([[-52, -286], [-54, -340], [-16, -374], [32, -368], [60, -344], [84, -352], [72, -330], [54, -314], [52, -296], [38, -322], [0, -334], [-34, -326], [-38, -292]], 'G', { w: LW - 2 });
    cut('G', q([-38, -348], [0, -362], [40, -348], 6), 2.6);
  });
});

// legacy aliases used by the style frame
CAST.man = CAST.danNonLa; CAST.woman = CAST.danQuaiThao; CAST.child = CAST.beHaiBui;
