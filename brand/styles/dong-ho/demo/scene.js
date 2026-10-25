// Style-frame composition: the elder of Làng Đình Sinh on a mat before the communal house, villagers queueing with letters.
// Original composition — no existing print is reproduced. Painter's order: every opaque shape carves its area out of every block beneath it,
// as the carved woodblocks would, then adds its own colour and its line to the key block.
import { W, H, FR, PAL, DH, carve, dense, bokashi } from './print.js';
import { mulberry, TAU, lerp } from '/core/lib.js';
import { makeKit, LW, LT, ROBE, ell, bumpy, q } from './kit.js';
import { CAST } from './cast.js';

export function drawLayers(L, pose = 0) {
  const P = pose % 3;            // small cycling motions (8 fps): sun rays, steam, cup, figures, leaves
  const k = makeKit(L, P);
  const { shape, rect, stroke, cut, dot, cutDot } = k;
  const R_ = mulberry(2026);

  // ───────── sky: cloud scrolls, sun ─────────
  if (!DH) { // base look only: bokashi sky band and distant wash
    bokashi(L.B, FR.x0, 470, FR.x1, 760, PAL.B, .85, 0, { rough: 30, seed: 4 });
  }
  const cloud = (cx, cy, s) => {
    const pts = bumpy(cx, cy, 120 * s, 46 * s, 5, .5, 5);
    shape(pts, null, { w: LW * .8 });
    const sp = Array.from({ length: 26 }, (_, i) => { const a = i / 26 * TAU * 1.6, r = (1 - i / 30) * 30 * s; return [cx - 28 * s + Math.cos(a) * r, cy + Math.sin(a) * r * .9]; });
    stroke(sp, LT * s + 1);
    stroke(q([cx + 40 * s, cy + 4 * s], [cx + 66 * s, cy - 24 * s], [cx + 96 * s, cy + 2 * s], 8), LT * s + 1);
  };
  cloud(210, 560, 1); cloud(430, 640, .72);
  // sun
  shape(ell(840, 586, 80, 80, 20), 'Y');
  for (let i = 0; i < 20; i++) { const a = i / 20 * TAU + .1 + P * .045, r1 = 100, r2 = (i + P) % 2 ? 118 : 132; stroke([[840 + Math.cos(a) * r1, 586 + Math.sin(a) * r1], [840 + Math.cos(a) * r2, 586 + Math.sin(a) * r2]], LT + 1.5, { taper: [0, .5] }); }
  dot('R', 840, 586, 22); cutDot('R', 840, 586, 12);

  // ───────── bamboo hedge (luỹ tre) behind the communal house ─────────
  const bamboo = (bx, by, top, lean, wd, seed) => {
    const R = mulberry(seed);
    const stalk = [[bx, by], [bx + lean * .4, (by + top) / 2], [bx + lean, top]];
    const sp = dense(stalk, 8); // stalk body: two parallel lines + fill yellow
    const left = sp.map(([x, y]) => [x - wd / 2, y]), right = sp.map(([x, y]) => [x + wd / 2, y]);
    const pts = [...left, ...right.reverse()];
    shape(pts, 'Y', { w: LT + 1 });
    for (let i = 1; i < 6; i++) { const t = i / 6, p = sp[Math.floor(t * (sp.length - 1))]; stroke([[p[0] - wd / 2 - 2, p[1]], [p[0] + wd / 2 + 2, p[1] - 3]], LT + 2, { taper: [.1, .1] }); }
    // leaf fans at the top
    for (let g = 0; g < 4; g++) {
      const t = .55 + g * .14, p = sp[Math.floor(Math.min(.98, t) * (sp.length - 1))];
      for (let k = 0; k < 5; k++) {
        const a = -Math.PI / 2 + (k - 2) * .62 + (g % 2 ? .3 : -.3) + (R() - .5) * .2, len = 70 + R() * 36;
        const tx = p[0] + Math.cos(a) * len, ty = p[1] + Math.sin(a) * len * .8 + 20;
        const mid = [(p[0] + tx) / 2 - Math.sin(a) * 10, (p[1] + ty) / 2 + Math.cos(a) * 10];
        const leaf = [[p[0], p[1]], mid, [tx, ty], [mid[0] + Math.sin(a) * 18, mid[1] - Math.cos(a) * 18]];
        shape(leaf, 'G', { w: LT + .5 });
      }
    }
  };
  bamboo(980, 1046, 640, 26, 22, 1); bamboo(1018, 1046, 700, 10, 18, 2); bamboo(940, 1046, 760, 36, 16, 3);
  bamboo(470, 1046, 790, -34, 18, 4); bamboo(430, 1046, 840, -20, 14, 5);

  // ───────── the banyan (cây đa) ─────────
  const trunk = [[130, 1056], [168, 1010], [172, 930], [160, 860], [200, 800], [250, 810], [262, 870], [262, 940], [270, 1012], [316, 1056]];
  shape(trunk, 'Y', { w: LW + 1 });
  for (let i = 0; i < 7; i++) { const x0 = 176 + i * 14; stroke(q([x0, 1030], [x0 + (i % 2 ? 8 : -8), 940], [x0 + (i % 3 - 1) * 6, 840], 8), LT, { taper: [.1, .5] }); }
  // aerial roots: tapered strands hanging from the canopy to the ground
  [[112, 830, -6], [150, 856, 5], [302, 862, -5], [338, 836, 6], [78, 800, -4]].forEach(([x0, y0, bend], i) => {
    const a = q([x0, y0], [x0 + bend * 2, (y0 + 1066) / 2], [x0 + bend, 1066], 10);
    shape([...a.map(([x, y], k) => [x - 7 * (1 - k / 14), y]), ...a.map(([x, y], k) => [x + 7 * (1 - k / 14), y]).reverse()], 'Y', { w: LT + 1, seed: i, sharp: true });
  });
  const canopy = bumpy(215, 745, 190, 135, 9, .22, 3);
  shape(canopy, 'G');
  // leaves: rows of small carved crescents (white) cut into the green block
  for (let r = 0; r < 9; r++) for (let c = 0; c < 14; c++) {
    const x = 60 + c * 28 + (r % 2) * 14, y = 640 + r * 24; const dx = (x - 215) / 190, dy = (y - 745) / 135; if (dx * dx + dy * dy > .62) continue;
    { const j = ((r + c + P) % 3) * 1.2 - 1.2; cut('G', q([x - 8, y + 3 + j], [x, y - 7 + j], [x + 8, y + 3 + j], 4), 3.2); }
  }
  stroke(q([88, 700], [215, 640], [350, 700], 12), LT, { taper: [.3, .3] });

  // ───────── communal house (đình) ─────────
  // platform and pillars
  rect(436, 1010, 1004, 1066, null, { w: LW - 1 });
  for (let i = 0; i < 3; i++) stroke([[436 + i * 8, 1030 + i * 14], [1004 - i * 8, 1030 + i * 14]], LT);
  rect(466, 860, 974, 1010, 'K', { line: false });
  [[546, 928], [894, 928]].forEach(([x, y]) => { shape(ell(x, y, 22, 28, 12), 'Y', { w: LT }); stroke([[x, y - 28], [x, y - 52]], LT); stroke([[x, y + 28], [x - 4, y + 44]], LT); });
  [480, 600, 720, 840, 960].forEach(x => {
    rect(x - 13, 850, x + 13, 1010, 'R', { w: LT + 1 });
    shape(ell(x, 1014, 22, 9, 10), null, { w: LT });
  });
  // front lintel and bracket frieze
  rect(452, 846, 988, 880, 'Y', { w: LT + 2 });
  for (let i = 0; i < 12; i++) { const x = 464 + i * 43.5; rect(x, 852, x + 28, 874, 'R', { w: LT }); }
  // roof
  // roof: symmetric about x = 720. Right half (ridge centre → eave bottom), mirrored for the left.
  const half = [[720, 668], [862, 668], [886, 660], [902, 634], [916, 648], [908, 678],
    ...q([908, 678], [956, 702], [1012, 746], 10).slice(1), [1046, 754], [1070, 728], [1090, 738], [1080, 778], [1054, 808], [1042, 828]];
  const roofSimple = [...half, ...q([1042, 828], [720, 872], [398, 828], 18).slice(1), ...half.map(([x, y]) => [1440 - x, y]).reverse()];
  shape(roofSimple, 'G', { w: LW + 1, sharp: true });
  // tile rows
  for (let r = 0; r < 5; r++) {
    const y0 = 706 + r * 24;
    const row = [];
    for (let i = 0; i <= 16; i++) { const t = i / 16, x = lerp(420 + r * 8, 1020 - r * 8, t), y = y0 + Math.pow(Math.abs(t - .5) * 2, 2) * (18 + r * 4); row.push([x, y]); }
    cut('G', row, 3);
    for (let i = 0; i < 16; i++) { const t = (i + .5) / 16, x = lerp(420 + r * 8, 1020 - r * 8, t), y = y0 + Math.pow(Math.abs(t - .5) * 2, 2) * (18 + r * 4); cut('G', q([x - 12, y + 10], [x, y + 20], [x + 12, y + 10], 4), 2.6); }
  }
  // ridge band with beads
  rect(540, 676, 900, 700, 'R', { w: LT + 2 });
  for (let i = 0; i < 9; i++) cutDot('R', 566 + i * 40, 688, 4.5);

  // ───────── ground: the courtyard ─────────
  const gtop = q([FR.x0 - 6, 1070], [540, 1052], [FR.x1 + 6, 1070], 20);
  const ground = [...gtop, [FR.x1 + 6, 1566], [FR.x0 - 6, 1566]];
  shape(ground, 'Y', { line: false, sharp: true });
  carve(L.K, gtop, LW - 1, { col: PAL.K, per: 1, taper: [0, 0] });
  for (let i = 0; i < 70; i++) { const x = FR.x0 + 30 + R_() * 900, y = 1090 + R_() * 440; cut('Y', [[x, y], [x + 22 + R_() * 30, y + (R_() - .5) * 4]], 3.2); }
  for (let i = 0; i < 16; i++) { const x = FR.x0 + 50 + R_() * 880, y = 1110 + R_() * 400; for (let k = -1; k <= 1; k++) stroke(q([x, y], [x + k * 9, y - 12], [x + k * 16, y - 30 - Math.abs(k) * -6], 4), LT, { taper: [0, .6] }); }

  // ───────── decorative bands in the bottom (covered by the platform UI in the finished film) ─────────
  { // wave scroll band
    const y0 = 1596, y1 = 1676;
    rect(FR.x0 - 6, y0, FR.x1 + 6, y1, null, { w: LW - 1 });
    for (let i = 0; i < 9; i++) {
      const cx = FR.x0 + 60 + i * 112, cy = (y0 + y1) / 2;
      const sp = Array.from({ length: 22 }, (_, k) => { const a = k / 22 * TAU * 1.5, r = (1 - k / 28) * 34; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r]; });
      shape(ell(cx, cy, 36, 36, 14), i % 2 ? 'G' : 'R', { w: LT }); cut(i % 2 ? 'G' : 'R', sp, 4);
    }
    rect(FR.x0 - 6, 1700, FR.x1 + 6, 1866, null, { w: LW - 1 });
    for (let i = 0; i < 5; i++) for (let j = 0; j < 2; j++) {
      const cx = FR.x0 + 100 + i * 200 + (j % 2) * 100, cy = 1750 + j * 70;
      shape([[cx, cy - 48], [cx + 50, cy], [cx, cy + 48], [cx - 50, cy]], (i + j) % 2 ? 'R' : 'Y', { w: LT + 1, sharp: true });
      cutDot((i + j) % 2 ? 'R' : 'Y', cx, cy, 11); dot('G', cx, cy, 7);
    }
  }

  // —— Cụ Bá, seated on the mat ——
  { // mat (chiếu)
    const m = [[500, 1196], [940, 1196], [1010, 1306], [410, 1306]];
    shape(m, 'R', { w: LW, sharp: true });
    for (let i = 0; i < 30; i++) { const x = 470 + i * 19; cut('R', [[x + 8, 1206], [x - 12, 1292]], 3); }
    for (let i = 0; i < 6; i++) cut('R', [[488 - i * 10, 1214 + i * 15], [948 + i * 10, 1214 + i * 15]], 2.4);
    shape([[420, 1294], [1000, 1294], [1010, 1306], [410, 1306]], 'Y', { w: LT + 1, sharp: true });
  }
  { // tea tray: teal tray, white pot with a red lid, two cups
    shape(ell(900, 1262, 62, 17, 14), 'G', { w: LT + 2 });
    shape([[868, 1226], [916, 1226], [926, 1252], [858, 1252]], null, { w: LT + 1 });
    shape([[878, 1216], [906, 1216], [910, 1226], [874, 1226]], 'R', { w: LT + 1 });
    stroke(q([924, 1232], [950, 1230], [930, 1250], 5), LT + 1); stroke(q([858, 1234], [842, 1224], [860, 1244], 5), LT + 1);
    shape(ell(944, 1266, 12, 7, 8), null, { w: LT }); shape(ell(858, 1268, 12, 7, 8), null, { w: LT });
    for (let i = 0; i < 2; i++) { const sw = [0, 5, -4][P] * (i ? -1 : 1); stroke(q([886 + i * 14, 1206], [882 + i * 14 + sw, 1186], [890 + i * 14 - sw, 1166 - P * 3], 6), LT, { taper: [0, .7] }); }
  }
  // —— the cast ——
  CAST.cuBaSeated.draw(k, 700, 1296, 1, 1);
  CAST.man.draw(k, 440, 1296 + [0, -3, -1][P], .96, 1);        // villager with a conical hat and a letter
  CAST.woman.draw(k, 270, 1306 + [-2, 0, -3][P], .9, 1);       // villager with the wide hat, basket on the arm
  CAST.child.draw(k, 150, 1312 + [-3, -1, 0][P], 1, 1);        // child with two buns
  // stamp is added in main.js (it is part of the page, not a block)
}
