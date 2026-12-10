// SWE-06 world: one tall board, eleven "pages" stacked 1600 units apart (1 unit = 1 px at z = 1).
// Page i has its stage at world y = i * PAGE + (screen y). Every page is centred on x = 540 by measuring its ink box.
import { measure } from './geo.js';
import { textWidth } from './font.js';
import { mulberry } from '/core/lib.js';

export const PAGE = 1600;
export const NPAGES = 11;
export const CX = 540;
export const BOARD = { x0: -900, y0: -800, x1: 2000, y1: PAGE * (NPAGES - 1) + 2100, r: 14, inset: 3 };
export const CLR = 4, VIA_R = 2.6, FENCE_R = 2;
export const TRACES = [], PADS = [], SILK = [], KEEP = [], VIAS = [], LABELS = [];
export const ROUTES = {};        // id -> { pts, w, m } (light only, copper is in TRACES)
export const GATES = {};         // id -> { pts: outline, cx, cy, w, h }
export const ANCH = {};          // named anchors per page

const CAP = 30, SW = 3.2;        // stroke-font labels: cap height 30 px, stroke 3.2 px

// ---- a small builder that records the ink box so a page can be centred on x = 540 ----
function builder(page, dx) {
  const oy = page * PAGE;
  const ink = [1e9, -1e9];
  const ext = (a, b) => { ink[0] = Math.min(ink[0], a); ink[1] = Math.max(ink[1], b); };
  const X = x => x + dx, Y = y => y + oy;
  const B = {
    ink, oy, X, Y,
    seg(id, pts, w = 8, route = true) {
      const P = pts.map(p => [X(p[0]), Y(p[1])]);
      TRACES.push({ id, pts: P, w, m: measure(P) });
      if (route) ROUTES[id] = { id, pts: P, w, m: measure(P) };
      for (const p of pts) ext(p[0] - w / 2, p[0] + w / 2);
      return ROUTES[id];
    },
    pad(id, x, y, r = 9, hole = 3.2) {
      PADS.push({ id, x: X(x), y: Y(y), r, shape: 'round', hole });
      ANCH[id] = [X(x), Y(y)];
      ext(x - r, x + r);
    },
    label(id, text, x, y, align = 'center', cap = CAP) {
      const wd = textWidth(text, cap);
      const x0 = align === 'center' ? x - wd / 2 : align === 'right' ? x - wd : x;
      ext(x0, x0 + wd);
      LABELS.push({ id, text, x: X(x), y: Y(y), cap, sw: SW, align });
      ANCH[id] = { x: X(x0), y: Y(y), w: wd, h: cap };
    },
    // a gate: silk box with chamfered corners, a keep-out and pin pads (top and bottom, or listed side pins)
    gate(id, cx, cy, w, h, text, pins = ['t', 'b']) {
      const x0 = cx - w / 2, x1 = cx + w / 2, y0 = cy - h / 2, y1 = cy + h / 2, c = 9;
      const pts = [[x0 + c, y0], [x1 - c, y0], [x1, y0 + c], [x1, y1 - c], [x1 - c, y1], [x0 + c, y1], [x0, y1 - c], [x0, y0 + c], [x0 + c, y0]];
      const P = pts.map(p => [X(p[0]), Y(p[1])]);
      SILK.push({ pts: P, w: 2.4, plot: id });
      KEEP.push({ rect: [X(x0) - 4, Y(y0) - 4, X(x1) + 4, Y(y1) + 4] });
      GATES[id] = { pts: P, cx: X(cx), cy: Y(cy), w, h };
      ext(x0, x1);
      const pp = { t: [cx, y0], b: [cx, y1], l: [x0, cy], r: [x1, cy] };
      for (const k of pins) { PADS.push({ id: id + k, x: X(pp[k][0]), y: Y(pp[k][1]), r: 8, shape: 'round', hole: 2.8 }); ANCH[id + k] = [X(pp[k][0]), Y(pp[k][1])]; }
      if (text) B.label(id, text, cx, cy - CAP / 2);
    },
    silk(pts, w = 2.4, plot) { SILK.push({ pts: pts.map(p => [X(p[0]), Y(p[1])]), w, plot }); for (const p of pts) ext(p[0], p[0]); },
  };
  return B;
}
// build twice: the first pass measures the ink, the second is placed so the ink box is centred on x = 540
function centred(page, fn) {
  const save = [TRACES.length, PADS.length, SILK.length, KEEP.length, LABELS.length];
  const probe = builder(page, 0); fn(probe);
  const mid = (probe.ink[0] + probe.ink[1]) / 2, width = probe.ink[1] - probe.ink[0];
  TRACES.length = save[0]; PADS.length = save[1]; SILK.length = save[2]; KEEP.length = save[3]; LABELS.length = save[4];
  const b = builder(page, CX - mid); fn(b);
  if (width > 720.5) throw new Error(`page ${page} ink ${width.toFixed(1)} px > 720`);
  ANCH['page' + page] = { dx: CX - mid, width };
  return b;
}

// ---------------- page 0: hook (two inputs -> chip -> question) ----------------
centred(0, b => {
  b.seg('h_a', [[360, 560], [266, 560], [250, 576], [250, 862], [268, 880], [440, 880]]);
  b.seg('h_b', [[810, 690], [814, 690], [830, 706], [830, 862], [812, 880], [640, 880]]);
  b.seg('h_o', [[540, 935], [540, 1080]]);
  b.pad('h_pa', 360, 560); b.pad('h_pb', 810, 690); b.pad('h_po', 540, 1080);
  b.pad('h_ci1', 440, 880, 8, 2.8); b.pad('h_ci2', 640, 880, 8, 2.8); b.pad('h_ci3', 540, 935, 8, 2.8);
  const x0 = 440, x1 = 640, y0 = 825, y1 = 935;
  const pts = [[x0 + 9, y0], [x1 - 9, y0], [x1, y0 + 9], [x1, y1 - 9], [x1 - 9, y1], [x0 + 9, y1], [x0, y1 - 9], [x0, y0 + 9], [x0 + 9, y0]];
  SILK.push({ pts: pts.map(p => [b.X(p[0]), b.Y(p[1])]), w: 2.6, plot: 'h_chip' });
  KEEP.push({ rect: [b.X(x0) - 4, b.Y(y0) - 4, b.X(x1) + 4, b.Y(y1) + 4] });
  GATES.h_chip = { pts: pts.map(p => [b.X(p[0]), b.Y(p[1])]), cx: b.X(540), cy: b.Y(880), w: 200, h: 110 };
  b.label('h_q', '?', 540, 852, 'center', 56);
  b.ink[0] = Math.min(b.ink[0], 250 - 4); b.ink[1] = Math.max(b.ink[1], 830 + 4);
});

// ---------------- page 1: nested (staircase) ----------------
centred(1, b => {
  b.pad('n_in', 0, 530, 11);
  b.label('n_inl', 'IN', 26, 515, 'left');
  b.seg('n_t1', [[0, 530], [0, 574]]);
  b.gate('n_g1', 0, 606, 190, 64, 'OPENED');
  b.seg('n_t2', [[0, 638], [0, 652], [14, 666], [116, 666], [130, 680], [130, 690]]);
  b.gate('n_g2', 130, 722, 190, 64, 'SEATS');
  b.seg('n_t3', [[130, 754], [130, 766], [142, 778], [238, 778], [250, 790], [250, 808]]);
  b.seg('n_full', [[225, 722], [385, 722], [385, 808]]);
  b.seg('n_closed', [[95, 606], [530, 606], [530, 808]]);
  b.pad('n_ok', 250, 808, 11); b.pad('n_full_p', 385, 808, 11); b.pad('n_closed_p', 530, 808, 11);
  b.label('n_okl', 'OK', 250, 832); b.label('n_fulll', 'FULL', 385, 832); b.label('n_closedl', 'CLOSED', 530, 832);
});

// ---------------- guard pages (2, 4, 6, 10) ----------------
function guard(page, p, end = false) {
  centred(page, b => {
    b.pad(p + 'in', 0, 530, 11);
    b.label(p + 'inl', 'IN', 26, 515, 'left');
    b.seg(p + 't1', [[0, 530], [0, 570]]);
    b.gate(p + 'g1', 0, 600, 290, 60, 'NOT OPENED', ['t', 'b', 'l']);
    b.seg(p + 't2', [[0, 630], [0, 670]]);
    b.gate(p + 'g2', 0, 700, 190, 60, 'SEATS', ['t', 'b', 'r']);
    b.seg(p + 't3', [[0, 730], [0, 790]]);
    b.seg(p + 'closed', [[-145, 600], [-270, 600]]);
    b.seg(p + 'full', [[95, 700], [285, 700]]);
    b.pad(p + 'ok', 0, 790, 11); b.pad(p + 'closed_p', -270, 600, 11); b.pad(p + 'full_p', 285, 700, 11);
    b.label(p + 'okl', 'OK', 0, 814); b.label(p + 'closedl', 'CLOSED', -270, 624); b.label(p + 'fulll', 'FULL', 285, 724);
  });
}
guard(2, 'a_'); guard(4, 'c_'); guard(6, 'e_');

// ---------------- page 3: bench (four result rows share two row slots per beat) ----------------
export const BENCH = { rowsY: [590, 770], padX: [650, 816] };
centred(3, b => {
  for (let r = 0; r < 2; r++) {
    const y = BENCH.rowsY[r];
    b.seg('b_r' + r, [[522, y], [650, y], [816, y]]);
    b.pad('b_pl' + r, 522, y, 8, 2.8); b.pad('b_p0_' + r, 650, y, 11); b.pad('b_p1_' + r, 816, y, 11);
    b.ink[0] = Math.min(b.ink[0], 188); b.ink[1] = Math.max(b.ink[1], 892);
  }
});
// result labels are filled in by main.js (text from verify.py --json), declared here for position
export function benchLabels(texts) {   // texts: {a:[[b,a],[b,a]], c:[[b,a],[b,a]]}
  const dx = ANCH.page3.dx, oy = 3 * PAGE;
  for (const set of ['a', 'c']) for (let r = 0; r < 2; r++) for (let c = 0; c < 2; c++) {
    LABELS.push({ id: `b_${set}${r}${c}`, text: texts[set][r][c], x: BENCH.padX[c] + dx, y: BENCH.rowsY[r] + 24 + oy, cap: CAP, sw: SW, align: 'center' });
  }
}

// ---------------- stack pages (5 bus, 7 inputs, 8 edge, 9 ground) ----------------
export const STACK = { ys: [580, 760, 940], gaps: [670, 850], h: 96 };
function stack(page, p, kind) {
  centred(page, b => {
    const top = 300, bottom = 1100;
    if (kind === 'edge') {
      b.seg(p + 'ta', [[524, top], [524, bottom - 30]], 6); b.seg(p + 'tb', [[556, top], [556, bottom - 30]], 6);
    } else if (kind !== 'ground') {
      b.seg(p + 't', [[540, top], [540, kind === 'bus' ? bottom : bottom - 30]]);
    }
    for (let i = 0; i < 2; i++) b.pad(p + 'g' + i, 540, STACK.gaps[i], 11);
    if (kind === 'bus') b.pad(p + 'end', 540, bottom, 11);
    if (kind === 'inputs' || kind === 'edge') {
      b.gate(p + 'ret', 540, bottom, 240, 60, 'RETURN', ['t']);
    }
    if (kind === 'ground') {
      b.seg(p + 'tm', [[540, top], [540, STACK.gaps[1]]]);
      for (let i = 0; i < 2; i++) {
        b.seg(p + 'l' + i, [[540, STACK.gaps[i]], [212, STACK.gaps[i]], [200, STACK.gaps[i] + 12], [200, 1070]]);
        b.seg(p + 'r' + i, [[540, STACK.gaps[i]], [868, STACK.gaps[i]], [880, STACK.gaps[i] + 12], [880, 1070]]);
      }
      b.pad(p + 'gl', 200, 1070, 9); b.pad(p + 'gr', 880, 1070, 9);
      for (const [nm, x] of [['gl', 200], ['gr', 880]]) {
        b.silk([[x - 18, 1100], [x + 18, 1100]], 3, p + nm); b.silk([[x - 12, 1116], [x + 12, 1116]], 3, p + nm); b.silk([[x - 6, 1132], [x + 6, 1132]], 3, p + nm);
        b.silk([[x, 1079], [x, 1100]], 3, p + nm);
      }
    }
  });
}
stack(5, 'k_', 'bus'); stack(7, 'i_', 'inputs'); stack(8, 'x_', 'edge'); stack(9, 'z_', 'ground');

// ---------------- page 10: end (trunk behind the CTA plate, LED at the end) ----------------
centred(10, b => {
  b.seg('o_t', [[540, 300], [540, 960]]);
  b.pad('o_ok', 540, 960, 11);
  b.pad('o_led', 540, 1060, 14, 4);
  b.seg('o_t2', [[540, 960], [540, 1046]]);
  b.silk([[540 - 38, 1060], [540 - 38, 1060]], 1, undefined);
  b.ink[0] = Math.min(b.ink[0], 540 - 330); b.ink[1] = Math.max(b.ink[1], 540 + 330);
});
export const LED_ID = 'o_led';

// ---------------- connectors between consecutive pages: the trace the camera rides ----------------
for (let i = 0; i < NPAGES - 1; i++) {
  const pts = [[CX, i * PAGE + 1462], [CX, (i + 1) * PAGE + 232]];
  TRACES.push({ id: 'conn' + i, pts, w: 10, m: measure(pts) });
  ROUTES['conn' + i] = { id: 'conn' + i, pts, w: 10, m: measure(pts) };
  PADS.push({ id: 'cn' + i, x: CX, y: pts[0][1], r: 9, shape: 'round', hole: 3 }, { id: 'cm' + i, x: CX, y: pts[1][1], r: 9, shape: 'round', hole: 3 });
}

// stitching vias on the pour (skipped near copper), a real board has them
const nearGeom = (x, y) => {
  for (const t of TRACES) {
    for (let i = 0; i < t.pts.length - 1; i++) {
      const [x0, y0] = t.pts[i], [x1, y1] = t.pts[i + 1], dx = x1 - x0, dy = y1 - y0, l2 = dx * dx + dy * dy || 1;
      const u = Math.max(0, Math.min(1, ((x - x0) * dx + (y - y0) * dy) / l2));
      if (Math.hypot(x - (x0 + u * dx), y - (y0 + u * dy)) < t.w / 2 + 30) return true;
    }
  }
  for (const p of PADS) if (Math.hypot(x - p.x, y - p.y) < p.r + 30) return true;
  for (const k of KEEP) if (x > k.rect[0] - 30 && x < k.rect[2] + 30 && y > k.rect[1] - 30 && y < k.rect[3] + 30) return true;
  return false;
};
export function stitch() {
  const out = [], r = mulberry(7);
  for (let y = BOARD.y0 + 30; y < BOARD.y1 - 20; y += 64) for (let x = BOARD.x0 + 30 + ((Math.round(y / 64) % 2) * 32); x < BOARD.x1 - 20; x += 64) {
    const jx = x + (r() - 0.5) * 6, jy = y + (r() - 0.5) * 6;
    if (!nearGeom(jx, jy)) out.push([jx, jy]);
  }
  return out;
}
