// The fixed cast of Làng Đình Sinh, drawn in local coordinates: feet centre = (0,0), up = negative y, facing +x (draw(k, cx, by, s, dir) places and mirrors them).
// Proportions follow the style frame: an adult is ~430 px tall with hat at s = 1, head radius ~52, shoulders at y = -238, waist -120.
// Every character carries one or two marks that never change between episodes (see series/dinh-sinh/bible.md §3): scarf colour for the couriers, the turban and beard of cụ Bá, ...
import { q, ell, LW, LT, ROBE } from './kit.js';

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
  if (o.turban === 'khan' || o.turban === undefined) {
    shape(m([[624, 962], [616, 924], [638, 886], [700, 872], [762, 886], [784, 924], [776, 962], [742, 950], [700, 944], [658, 950]]), 'K', { w: LW - 2 });
    cut('K', m(q([640, 930], [700, 906], [762, 930], 8)), 3); cut('K', m(q([634, 946], [700, 920], [768, 946], 8)), 2.6); cut('K', m(q([660, 898], [700, 888], [740, 898], 6)), 2.4);
  } else if (o.turban === 'bun') {   // white-haired bun (búi tó) with a thin band
    shape(m([[630, 958], [632, 922], [666, 902], [700, 898], [738, 904], [768, 924], [770, 958], [740, 946], [700, 940], [660, 946]]), null, { w: LW - 2 });
    for (let i = 0; i < 5; i++) stroke(m(q([650 + i * 25, 944], [656 + i * 24, 920], [670 + i * 20, 904], 5)), LT - 1, { taper: [.2, .5] });
    shape(m([[684, 880], [716, 880], [722, 906], [678, 906]]), null, { w: LW - 2 });
    shape(m([[630, 952], [770, 952], [770, 966], [630, 966]]), 'G', { w: LT, sharp: true });
  } else if (o.turban === 'nonme') {   // old flat hat (nón mê)
    shape(m(ell(700, 930, 150, 40, 18)), 'Y', { w: LW - 1 });
    cut('Y', m(ell(700, 930, 108, 26, 18)), 3, true); cut('Y', m(ell(700, 930, 62, 14, 14)), 2.6, true);
    shape(m(ell(700, 908, 56, 22, 12)), 'Y', { w: LW - 2 });
  }
  // heavier brows for old men
  if (o.turban !== 'nonme') {
    stroke(m(q([652, 974], [674, 962], [690, 972], 4)), LT + 3, { taper: [.1, .4] }); stroke(m(q([710, 972], [726, 962], [748, 974], 4)), LT + 3, { taper: [.4, .1] });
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
    if (o.point) { limb([[58, -232], [116, -236], [176, -250]], [44, 38, 28], ROBE); hand(184, -252, 14); shape([[190, -258], [226, -262], [228, -250], [192, -246]], null, { w: LT, sharp: true }); }   // ds02: arm out, one finger pointing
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
    if ((k.opt || {}).shade) { limb([[56, -232], [112, -262], [58, -346]], [32, 28, 22], ROBE); hand(46, -352, 14); }   // ds03: a hand shading her eyes (k.opt.shade)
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
    limb([[82, -238], [118, -222]], [48, 42], ROBE); limb([[118, -222], [112, -286]], [40, 32], null); hand(112, -294, 17);
    // hammer: wooden handle, black head
    shape([[106, -306], [120, -306], [118, -372], [108, -372]], 'Y', { w: LT + 1, sharp: true });
    shape([[74, -400], [154, -400], [154, -366], [74, -366]], 'K', { w: LW - 2, sharp: true }); cut('K', [[86, -390], [142, -390]], 3);
    face(0, -306, 56, 1, { brow: 1.7 });
    shape([[-56, -322], [56, -322], [56, -304], [-56, -304]], 'R', { w: LT + 1, sharp: true }); shape([[-58, -320], [-86, -334], [-74, -310]], 'R', { w: LT, sharp: true });
    shape([[-54, -322], [-44, -358], [0, -368], [44, -358], [54, -322]], 'K', { w: LW - 3 });
    dot('K', -20, -286, 2); dot('K', -6, -282, 2); dot('K', 8, -284, 2);
    stroke(q([-48, -310], [-52, -292], [-46, -286], 4), LT - 1);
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
    shape([[-60, -208], [4, -208], [4, -138], [-60, -138]], 'Y', { w: LW - 2, sharp: true }); shape([[-62, -210], [-50, -210], [-50, -136], [-62, -136]], 'R', { w: LT, sharp: true });
    for (let i = 0; i < 4; i++) cut('Y', [[-40, -192 + i * 16], [-4, -192 + i * 16]], 2.4);
    }
    // brush in the far hand
    limb([[48, -230], [86, -196], [66, -158]], [34, 30, 24], SL); hand(64, -154, 14);
    stroke([[56, -140], [96, -250]], LT + 2, { taper: [.2, .5] }); shape([[86, -248], [100, -252], [106, -278], [92, -274]], 'K', { w: LT, sharp: true });
    elderHead(k, 0, -296, 54, { beard: 'goat', glasses: true });
  });
});

// —— Chú Tào — storekeeper: round and busy, scratches his head (forgetful), keys at the belt, a sack of grain ——
def('chuTao', 'Chú Tào', 'thủ kho lương', 'mập tròn · gãi đầu · chùm chìa khoá', 430, (k, cx, by, s, dir = 1) => {
  const { shape, stroke, cut, dot, cutDot, face, hand, foot, limb } = k;
  k.at(cx, by, s, dir, () => {
    legs(k, { col: null, stance: 4, rolled: true }); foot(-26, -8); foot(30, -8);
    shape([[-78, -236], [-92, -150], [-70, -108], [74, -108], [96, -150], [82, -236], [38, -260], [-38, -260]], 'Y', { w: LW });
    for (let i = 0; i < 3; i++) cut('Y', q([-60 + i * 4, -200 + i * 26], [0, -194 + i * 26], [60 - i * 4, -200 + i * 26], 6), 2.6);
    shape([[-84, -150], [90, -150], [90, -130], [-84, -130]], 'R', { w: LT + 1 });
    // keys
    shape(ell(-34, -112, 12, 12, 10), null, { w: LT }); stroke([[-34, -100], [-34, -76]], LT + 1); stroke([[-34, -82], [-26, -82]], LT); stroke([[-34, -90], [-24, -90]], LT);
    // near arm scratches the head, far arm hangs
    limb([[-70, -232], [-108, -270], [-44, -346]], [40, 34, 26], 'Y'); hand(-42, -352, 15);
    limb([[72, -232], [104, -180], [86, -130]], [40, 34, 26], 'Y'); hand(86, -124, 15);
    face(0, -298, 60, 1, { brow: .8, open: true });
    shape([[-56, -316], [-46, -354], [0, -364], [46, -354], [58, -316], [34, -338], [0, -342], [-34, -338]], 'K', { w: LW - 3 });
    dot('K', -4, -372, 0); stroke([[-70, -366], [-62, -380]], LT); stroke([[-56, -378], [-50, -392]], LT); // "what was I doing?" scratch marks
    // sack of grain beside him
    shape([[84, -90], [150, -90], [158, -10], [78, -10]], 'Y', { w: LW - 1 }); shape([[96, -104], [138, -104], [144, -88], [90, -88]], 'R', { w: LT + 1 });
    cut('Y', [[96, -60], [138, -60]], 2.6); cut('Y', [[100, -36], [134, -36]], 2.6);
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
    shape(ell(-70, -108, 22, 18, 10), 'Y', { w: LT + 2 }); shape([[-76, -128], [-64, -128], [-66, -116], [-74, -116]], 'R', { w: LT, sharp: true });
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
    k.limb([[48, -232], [86, -214], [98, -180]], [30, 26, 22], ROBE); hand(92, -178, 14); letter(108, -190, .9);
    k.limb([[-62, -232], [-84, -200], [-70, -140]], [30, 26, 22], ROBE); hand(-70, -134, 14);
    face(0, -296, 52, 1);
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
    shape(ell(-70, -112, 38, 26, 12), 'Y', { w: LT + 2 }); cut('Y', [[-100, -112], [-40, -112]], 2.6); cut('Y', [[-70, -134], [-70, -90]], 2.6);
    face(0, -292, 50, 1);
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
// legacy aliases used by the style frame
CAST.man = CAST.danNonLa; CAST.woman = CAST.danQuaiThao; CAST.child = CAST.beHaiBui;
