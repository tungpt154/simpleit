// SWE-12 · countdown (Live Countdown Split-screen, adapted to a drawn simulation). render(t) depends on t only.
// Two cells (DEBOUNCE above, THROTTLE below) share one 15-event stream; each has its own countdown clock, lane and run markers.
import { clamp, lerp, seg, ss, eio, eo } from '/core/lib.js';

const W = 1080, H = 1920, CX = 540, L = 180, R = 900, FPS = 30;
const cv = document.getElementById('stage'); cv.width = W; cv.height = H;
const ctx = cv.getContext('2d');
const T = await fetch('timeline.json').then(r => r.json());
const C = T.cuts, HT = T.hits, cues = T.cues, OS = T.onscreen, SA = T.simA, SB = T.simB, REV = T.reveal;
export const DUR = T.duration;
const vi = 'Đđ Àà Ảả Ạạ Ắắ Ặặ Ấấ Ậậ Ếế Ệệ Ốố Ộộ Ớớ Ợợ Ứứ Ựự Ồồ Ổổ Ỗỗ';
await Promise.all([document.fonts.load('700 40px Inter', vi), document.fonts.load('800 44px Inter', vi), document.fonts.load('600 40px Inter', vi), document.fonts.load('700 30px JetBrains', vi), document.fonts.load('800 120px JetBrains', '0123456789')]);

// ---------- palette ----------
const BG = '#06080A', PANEL = '#0B0E11', EDGE = 'rgba(222,232,238,0.16)', INK = '#F2F5F7', MUTE = '#7C878D', ORG = '#FF5B1F', ORGA = a => `rgba(255,91,31,${a})`;
const SANS = 'Inter, sans-serif', MONO = 'JetBrains, monospace';

// ---------- data (from onscreen_sim.py via prepare.py; nothing typed by hand) ----------
const EVT = OS.events, WAIT = OS.wait, DRUN = OS.debounce, TRUN = OS.throttle;
const NB = EVT.filter(e => e <= 1200).length;          // size of the first burst (13)
const GAP = EVT[1] - EVT[0];                            // 100
const LX0 = 207, LSC = 0.18, laneX = ms => LX0 + ms * LSC;   // 3700 ms -> 666 px, centred on x=540
const WPX = WAIT * LSC;                                 // 90 px

// ---------- helpers ----------
const sim = (A, t) => { if (t <= A[0][0]) return A[0][1]; for (let i = 0; i < A.length - 1; i++) if (t < A[i + 1][0]) return lerp(A[i][1], A[i + 1][1], (t - A[i][0]) / (A[i + 1][0] - A[i][0])); return A[A.length - 1][1]; };
const tOf = (A, ms) => { for (let i = 0; i < A.length - 1; i++) { const m0 = A[i][1], m1 = A[i + 1][1]; if (ms >= m0 && ms <= m1) return m1 > m0 ? lerp(A[i][0], A[i + 1][0], (ms - m0) / (m1 - m0)) : A[i][0]; } return ms <= A[0][1] ? A[0][0] : A[A.length - 1][0]; };
const fadeIO = (t, a, b, f = 0.2) => ss(seg(t, a, a + f)) * (1 - ss(seg(t, b - f, b)));
let REG = [], GA = 1, NOREG = false;
function reg(kind, id, l, t, r, b, group = '') { if (GA < 0.05 || NOREG) return; REG.push({ kind, id, text: id, group, left: l, right: r, top: t, bottom: b }); }
function txt(s, cx, base, o = {}) {      // ink-centred text (align 'c'), 'l' = left edge at cx, 'r' = right edge at cx
  const { size = 38, weight = 700, fam = SANS, col = INK, a = 1, ls = 0, align = 'c', id = s, group = '', noreg = false } = o;
  ctx.save(); ctx.font = `${weight} ${size}px ${fam}`; ctx.letterSpacing = ls ? `${ls}px` : (fam === MONO ? '1px' : '0px'); ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left';
  const m = ctx.measureText(s), abl = m.actualBoundingBoxLeft, abr = m.actualBoundingBoxRight, w = abl + abr;
  const x = align === 'c' ? cx + (abl - abr) / 2 : align === 'l' ? cx + abl : cx - abr;
  ctx.globalAlpha = a * GA; ctx.fillStyle = col; ctx.fillText(s, x, base); ctx.restore();
  if (a * GA > 0.02 && !noreg) reg('text', id, x - abl, base - m.actualBoundingBoxAscent, x + abr, base + m.actualBoundingBoxDescent, group);
  return { w, x0: x - abl, x1: x + abr };
}
const tw = (s, size, weight = 700, fam = SANS) => { ctx.save(); ctx.font = `${weight} ${size}px ${fam}`; ctx.letterSpacing = fam === MONO ? '1px' : '0px'; const m = ctx.measureText(s); ctx.restore(); return m.actualBoundingBoxLeft + m.actualBoundingBoxRight; };
function fit(s, maxW, size, min, weight = 700, fam = SANS) { let z = size; while (z > min && tw(s, z, weight, fam) > maxW) z -= 1; return z; }
const rect = (x, y, w, h, fill, a = 1) => { ctx.save(); ctx.globalAlpha = a * GA; ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); ctx.restore(); };
const frame = (x, y, w, h, col, lw = 1, a = 1) => { ctx.save(); ctx.globalAlpha = a * GA; ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.strokeRect(x + lw / 2, y + lw / 2, w - lw, h - lw); ctx.restore(); };

// ---------- layout levels: 0 slim, 1 full, 2 big (A = debounce, B = throttle) ----------
const SW = 0.34;
const LV = [{ t: -1, A: 1, B: 1 }, { t: HT.layA, A: 2, B: 0 }, { t: HT.layB, A: 0, B: 2 }, { t: HT.layAll, A: 1, B: 1 }];
function lvAt(t, k) { let cur = LV[0][k], prev = cur; for (const q of LV) { if (t >= q.t) { prev = cur; cur = q[k]; if (t < q.t + SW) return lerp(prev, cur, eio(seg(t, q.t, q.t + SW))); } } return cur; }
const dipAt = t => { for (const q of LV.slice(1)) if (t >= q.t && t < q.t + SW) return ss(clamp((Math.abs(2 * (t - q.t) / SW - 1) - 0.4) / 0.6)); return 1; };
const hOf = lv => lv <= 1 ? lerp(270, 430, lv) : lerp(430, 590, lv - 1);
const laneTopOf = lv => lv <= 1 ? lerp(130, 276, lv) : lerp(276, 292, lv - 1);
const Y0 = 410, GUT = 16;

// ---------- per-cell state ----------
const arrivedIdx = (s) => EVT.map(e => s >= e);
function cellState(id, t) {
  const A = id === 'A' ? SA : SB, s = sim(A, t), runs = id === 'A' ? DRUN : TRUN;
  const arr = EVT.map(e => s >= e - 0.001);
  let ref = null; for (let i = 0; i < EVT.length; i++) if (arr[i]) ref = EVT[i];
  let remaining = WAIT, label = 'CHỜ', lastRunMs = null;
  const runsDone = runs.filter(r => s >= r - 0.001);
  if (id === 'A') {
    if (ref !== null) { const el = s - ref; remaining = clamp(WAIT - el, 0, WAIT); if (runsDone.length && ref + WAIT <= s + 0.001 && runsDone.includes(ref + WAIT)) remaining = 0; }
  } else {
    lastRunMs = runsDone.length ? runsDone[runsDone.length - 1] : null;
    if (lastRunMs !== null) remaining = clamp(WAIT - (s - lastRunMs), 0, WAIT);
  }
  // times (film) of the events of this cell
  const tEv = EVT.map(e => tOf(A, e)), tRun = runs.map(r => tOf(A, r));
  const started = t >= A[0][0] + 0.001 && s > 0 || arr[0] && t >= A[0][0];
  const sinceEv = ref !== null ? t - tOf(A, ref) : 99, sinceRun = runsDone.length ? t - tOf(A, runsDone[runsDone.length - 1]) : 99;
  const running = s > 0 && s < A[A.length - 1][1] - 1;
  if (sinceRun < 0.9) label = 'CHẠY'; else if (id === 'A' && ref !== null && remaining > 0 && remaining < WAIT) label = sinceEv < 0.3 ? 'ĐẾM LẠI' : 'ĐẾM'; else if (id === 'A' && ref !== null && remaining === WAIT) label = 'ĐẾM LẠI'; else if (id === 'B' && ref !== null && remaining > 0) label = 'ĐẾM';
  return { s, arr, ref, remaining, label, tEv, tRun, runsDone, sinceEv, sinceRun, running, lastRunMs };
}

// ---------- header / badge / caption ----------
const TITLE = `Debounce: ${DRUN.length} lần · Throttle: ${TRUN.length} lần`;
const HDR = [
  { t0: -1, t1: HT.h2a, text: TITLE },
  { t0: HT.h2a, t1: HT.h2b, text: `${NB} event · mỗi ${GAP} ms` },
  { t0: HT.h2b, t1: HT.h2c, text: 'nghỉ' },
  { t0: HT.h2c, t1: HT.h2d, text: `thêm ${EVT.length - NB} event` },
  { t0: HT.h2d, t1: HT.h3, text: `wait = ${WAIT} ms` },
  { t0: HT.h3, t1: 1e9, text: TITLE },
];
function drawBadge(t) {
  const a = 1 - ss(seg(t, C[10] - 0.05, C[10] + 0.25));
  if (a <= 0.01) return;
  const s = 'Ví dụ giả định', size = 30, w = tw(s, size, 700) + 44, h = 46, x = CX - w / 2, y = 250;
  rect(x, y, w, h, PANEL, a); frame(x, y, w, h, ORG, 2, a);
  txt(s, CX, y + 33, { size, weight: 700, col: ORG, a, id: 'badge' });
  reg('plate', 'badge', x, y, x + w, y + h, 'badge');
}
function drawHeader(t) {
  const a0 = 1 - ss(seg(t, C[10] - 0.05, C[10] + 0.25)); if (a0 <= 0.01) return;
  const x = L, y = 308, w = 720, h = 84;
  rect(x, y, w, h, PANEL, a0); frame(x, y, w, h, EDGE, 1, a0);
  reg('plate', 'head', x, y, x + w, y + h, 'head');
  for (const q of HDR) {
    const a = a0 * (q.t0 < 0 ? 1 - ss(seg(t, q.t1 - 0.15, q.t1)) : (q.t1 > 1e8 ? ss(seg(t, q.t0, q.t0 + 0.15)) : fadeIO(t, q.t0, q.t1, 0.15)));
    if (a <= 0.01) continue;
    const size = fit(q.text, 680, 44, 38, 800); txt(q.text, CX, 308 + 42 + size * 0.36, { size, weight: 800, a, id: 'head:' + q.text });
  }
}
function drawCaption(t) {
  const q = cues.find(c => c.burn && t >= c.t0 && t < c.t1); if (!q) return;
  const a = ss(seg(t, q.t0, q.t0 + 0.1)) * (1 - ss(seg(t, q.t1 - 0.08, q.t1)));
  const x = L, y = 1316, w = 720, h = 120;
  rect(x, y, w, h, BG, 0.84 * a); frame(x, y, w, h, EDGE, 1, a);
  rect(x + 14, y + 14, 12, 12, ORG, a);     // the narrator's light (our own voice)
  reg('plate', 'caption', x, y, x + w, y + h, 'caption');
  const lines = q.text.split('\n'), n = lines.length;
  lines.forEach((ln, i) => txt(ln, CX, y + h / 2 + (i - (n - 1) / 2) * 48 + 14, { size: 40, weight: 600, a, id: 'cap' + i, group: 'caption' }));
}

// ---------- the cell ----------
function drawLane(id, S, t, y0, lv, pv, revA) {
  const laneTop = y0 + laneTopOf(lv), base = laneTop + 70, runs = id === 'A' ? DRUN : TRUN;
  rect(LX0, base, 666, 2, 'rgba(222,232,238,0.28)');
  reg('mark', 'lane:' + id, LX0 - 4, laneTop + 4, LX0 + 670, base + 16, 'lane:' + id);
  // event ticks
  for (let i = 0; i < EVT.length; i++) {
    const x = laneX(EVT[i]), rev = REV ? ss(seg(t, REV[i], REV[i] + 0.12)) : 1;
    const shown = revA * (t < C[1] ? 1 : rev) * (t >= C[1] && t < C[1] + 0.45 ? 1 : 1);
    let a = shown, col = 'rgba(124,135,141,0.55)', h = 52;
    const isRun = runs.includes(EVT[i]);
    const arrived = S.arr[i] && t >= C[2];
    if (t < C[1]) { col = 'rgba(242,238,225,0.80)'; h = 56; }
    else if (arrived) { col = INK; h = 60; if (id === 'B' && !isRun) { col = 'rgba(124,135,141,0.85)'; h = 34; } }
    if (t >= C[1] && t < C[1] + 0.3 ) a *= 1 - ss(seg(t, C[1], C[1] + 0.3)) * (t < REV[0] ? 1 : 0);
    rect(x - 2, base - h, 4, h, col, a);
  }
  // wait bar (the countdown made visible: resets on A's events, restarts on B's runs)
  const ref = id === 'A' ? S.ref : S.lastRunMs;
  if (S.running && ref !== null) {
    const frac = 1 - S.remaining / WAIT;
    rect(laneX(ref), base + 8, WPX, 6, 'rgba(222,232,238,0.14)');
    rect(laneX(ref), base + 8, WPX * frac, 6, ORG);
    reg('mark', 'wbar:' + id, laneX(ref), base + 8, laneX(ref) + WPX, base + 14, 'lane:' + id);
  }
  // playhead
  if (S.running && lv > 0.5) rect(laneX(S.s) - 1, laneTop - 4, 2, 78, ORG, 0.9);
  // run markers
  runs.forEach((r, i) => {
    const done = S.runsDone.includes(r), tr = S.tRun[i];
    const a = pv * 1 + (1 - pv) * (done ? ss(seg(t, tr, tr + 0.18)) : 0); if (a <= 0.01) return;
    const x = laneX(r), grow = pv > 0.5 ? 1 : eo(seg(t, tr, tr + 0.22));
    rect(x - 4, base - 78 * grow, 8, 78 * grow, ORG, a);
    txt(String(r), x, base + 30 + 22 + 6, { size: 30, weight: 700, fam: MONO, col: ORG, a, id: `run:${id}:${r}`, group: 'lane:' + id });
  });
}
function drawClock(id, S, t, y0, lv, cardA) {
  const ca = ss(clamp((lv - 0.35) / 0.65)) * (1 - cardA); if (ca <= 0.02) return;
  const cy = y0 + 177, size = 120, slot = 72;
  const val = Math.round(S.remaining / 10) * 10, s = String(val).padStart(3, '0');
  const fl = S.sinceRun < 0.6 ? 1 - ss(seg(S.sinceRun, 0.05, 0.6)) : 0, rf = S.sinceEv < 0.2 && id === 'A' && S.arr.some(Boolean) ? 0.25 : 0;
  const gw = 3 * slot + 14 + 36, x0 = CX - 3 * slot / 2;   // the digits are centred on x=540; 'ms' hangs to their right
  if (fl > 0.01) rect(x0 - 18, y0 + 106, gw + 36, 142, ORG, fl * ca);
  const dark = fl > 0.5;
  for (let i = 0; i < 3; i++) txt(s[i], x0 + slot * (i + 0.5), cy + size * 0.36, { size, weight: 800, fam: MONO, col: dark ? '#0A0B0C' : INK, a: ca, ls: 0, id: `clk:${id}:${i}`, group: 'clk:' + id });
  txt('ms', x0 + 3 * slot + 14 + 18, cy + 40, { size: 30, weight: 700, fam: MONO, col: dark ? '#0A0B0C' : MUTE, a: ca, id: 'clkms:' + id, group: 'clk:' + id });
  reg('mark', 'clkbox:' + id, x0 - 18, y0 + 106, x0 + gw + 18, y0 + 248, 'clk:' + id);
  // ten-segment bar: one segment per WAIT/10
  const lit = Math.ceil(S.remaining / (WAIT / 10) - 1e-6);
  for (let i = 0; i < 10; i++) rect(CX - 109 + i * 22, y0 + 256, 20, 8, i < lit ? ORG : 'rgba(222,232,238,0.14)', ca);
  reg('mark', 'segbar:' + id, CX - 109, y0 + 256, CX + 109, y0 + 264, 'clk:' + id);
  // state word
  const lab = S.label, hot = lab !== 'CHỜ';
  txt(lab, L + 27, cy + 10, { size: 30, weight: 700, col: hot ? ORG : MUTE, a: ca, align: 'l', id: 'state:' + id });
}
function drawCard(id, x, y, w, h, wipe, a, title, sub) {
  if (a <= 0.01 || wipe <= 0.01) return;
  const ww = w * wipe;
  ctx.save(); ctx.beginPath(); ctx.rect(x, y, ww, h); ctx.clip();
  rect(x, y, w, h, '#12171B', a); frame(x, y, w, h, ORGA(0.8), 2, a);
  const ts = fit(title, w - 40, 42, 34, 800); txt(title, CX, y + 58 + ts * 0.1, { size: ts, weight: 800, a, id: 'card:' + id, group: 'card:' + id });
  if (sub) txt(sub, CX, y + h - 28, { size: 30, weight: 700, fam: MONO, col: MUTE, a, id: 'cardsub:' + id, group: 'card:' + id });
  ctx.restore();
  reg('mark', 'cardbox:' + id, x, y, x + w * wipe, y + h, 'card:' + id);
}
const CARD = {
  A: { t0: HT.cardA, t1: HT.cardEndA, title: 'Ô tìm kiếm → debounce', sub: 'MDN' },
  B: { t0: HT.cardB, t1: HT.cardEndB, title: 'Scroll → throttle', sub: 'MDN' },
};
const SUMM = {
  A: { t0: HT.sumA, l1: 'Debounce:', l2: 'chờ yên lặng' },
  B: { t0: HT.sumB, l1: 'Throttle:', l2: 'tối đa 1 lần mỗi khoảng' },
};
const CALL = {
  A: [{ t0: HT.callA1, t1: HT.callA2, text: 'event mới = đếm lại' }, { t0: HT.callA2, t1: HT.layB, text: `Chạy ở: ${DRUN.join(', ')}` }],
  B: [{ t0: HT.callB1, t1: HT.callB2, text: `tối đa 1 lần mỗi ${WAIT} ms` }, { t0: HT.callB2, t1: HT.layAll, text: `Chạy ở: ${TRUN.join(', ')}` }],
};
function drawCell(id, y0, lv, t, over) {
  const S = cellState(id, t), h = hOf(lv), runs = id === 'A' ? DRUN : TRUN;
  const flashT = Math.min(S.sinceRun, id === 'A' ? S.sinceEv : 99), fl = flashT < 0.2 ? 1 - flashT / 0.2 : 0;
  const ca = over.cellA, dip = dipAt(t);
  GA = ca;
  rect(L, y0, 720, h, PANEL); frame(L, y0, 720, h, EDGE, 1);
  if (fl > 0) frame(L, y0, 720, h, ORG, 3, fl);
  reg('plate', 'cell:' + id, L, y0, R, y0 + h, 'cell:' + id);
  const pv = 1 - ss(seg(t, C[1], C[1] + 0.45));
  // chip row: square dot (orange while the cell's clock runs, grey otherwise), name, run count
  rect(L + 27, y0 + 22, 14, 14, S.running ? ORG : MUTE);
  txt(id === 'A' ? 'DEBOUNCE' : 'THROTTLE', L + 27 + 28, y0 + 37, { size: 30, weight: 700, align: 'l', id: 'chip:' + id, group: 'chip:' + id });
  const n = pv > 0.5 ? runs.length : S.runsDone.length;
  txt(`${n} lần`, R - 27, y0 + 40, { size: 36, weight: 800, col: n ? ORG : MUTE, align: 'r', id: 'count:' + id, group: 'count:' + id });
  txt('○ MÔ PHỎNG · KHÔNG PHẢI GIỜ THẬT', CX, y0 + 88, { size: 30, weight: 600, fam: MONO, col: MUTE, id: 'sync:' + id });
  const cd = CARD[id], sm = SUMM[id];
  const cardOn = t >= cd.t0 && t < cd.t1, sumOn = t >= sm.t0, cover = cardOn || sumOn;
  GA = ca * dip;
  drawClock(id, S, t, y0, lv, cover ? 1 : 0);
  drawLane(id, S, t, y0, lv, pv, 1);
  for (const q of CALL[id]) { const a = fadeIO(t, q.t0, q.t1, 0.2) * ss(clamp(lv - 1)); if (a > 0.02) txt(q.text, CX, y0 + 472, { size: fit(q.text, 640, 40, 34, 700), weight: 700, a, id: `call:${id}:${q.text}` }); }
  GA = ca;
  if (sumOn) drawCard('s' + id, L + 27, y0 + 108, 666, 140, ss(seg(t, sm.t0, sm.t0 + 0.3)), 1, sm.l1 + ' ' + sm.l2, null);
  else if (cardOn) drawCard(id, L + 27, y0 + 108, 666, 140, ss(seg(t, cd.t0, cd.t0 + 0.3)), 1, cd.title, cd.sub);
  GA = 1;
  return S;
}

// ---------- the paper (document by rows) ----------
function drawPaper(t) {
  const a = ss(seg(t, HT.paper, HT.paper + 0.1)) * (1 - ss(seg(t, HT.paperEnd, HT.paperEnd + 0.3)));
  if (a <= 0.01) return 0;
  const wipe = eio(seg(t, HT.paper, HT.paper + 0.45)), x = L, y = 410, w = 720, h = 876;
  GA = a; ctx.save(); ctx.beginPath(); ctx.rect(x, y, w * wipe, h); ctx.clip();
  rect(x, y, w, h, '#ECE8DC'); frame(x, y, w, h, 'rgba(0,0,0,0.25)', 1);
  const INKD = '#101418';
  txt('Mô hình đơn giản,', CX, y + 78, { size: 46, weight: 800, col: INKD, id: 'doc:h1' });
  txt('không phải lodash', CX, y + 138, { size: 46, weight: 800, col: INKD, id: 'doc:h2' });
  rect(L + 40, y + 170, 640, 2, 'rgba(16,20,24,0.35)');
  const rows = [
    { t0: HT.row1, y: y + 190, h: 130, a: 'debounce → trailing', b: 'chạy ở cuối đợt' },
    { t0: HT.row2, y: y + 330, h: 130, a: 'throttle → leading', b: 'chạy ở đầu đợt' },
    { t0: HT.row3, y: y + 470, h: 250, a: 'lodash: throttle mặc định', b: 'chạy cả đầu và cuối', c: 'leading · trailing' },
  ];
  rows.forEach((r, i) => {
    const sw = eio(seg(t, r.t0, r.t0 + 0.35)), on = t >= r.t0;
    if (on) rect(L + 20, r.y, 680 * sw, r.h, ORG, 0.20);
    const ink = on ? INKD : 'rgba(16,20,24,0.45)';
    if (i < 2) {
      txt(r.a, CX, r.y + 56, { size: 38, weight: 800, fam: MONO, col: ink, id: 'doc:a' + i });
      txt(r.b, CX, r.y + 108, { size: 36, weight: 600, col: ink, id: 'doc:b' + i });
    } else {
      txt('leading · trailing', CX, r.y + 56, { size: 38, weight: 800, fam: MONO, col: ink, id: 'doc:c' });
      txt(r.a, CX, r.y + 128, { size: 38, weight: 700, col: ink, id: 'doc:a2' });
      txt(r.b, CX, r.y + 184, { size: 38, weight: 700, col: ink, id: 'doc:b2' });
    }
  });
  ctx.restore();
  reg('plate', 'paper', x, y, x + w * wipe, y + h, 'paper');
  GA = 1;
  return wipe;
}

// ---------- merge + outro ----------
function drawOutro(t) {
  const a = ss(seg(t, C[10] + 0.1, C[10] + 0.5)); if (a <= 0.01) return;
  const x = L, y = 640, w = 720, h = 520;
  rect(x, y, w, h, PANEL, a); frame(x, y, w, h, EDGE, 1, a); rect(x + 40, y + 250, 640, 3, ORG, a);
  reg('plate', 'cta', x, y, x + w, y + h, 'cta');
  const l = (T.outroText || '').split(' | ');
  l.forEach((ln, i) => txt(ln, CX, y + 120 + i * 78, { size: fit(ln, 640, 54, 40, 800), weight: 800, a, id: 'cta' + i }));
  txt('Giọng đọc tạo bằng TTS (AI)', CX, y + 330, { size: 34, weight: 700, col: MUTE, a, id: 'tts' });
  txt('Mô phỏng giả định, không phải thư viện thật', CX, y + 400, { size: 30, weight: 600, col: MUTE, a, id: 'outro:note' });
}

// ---------- frame ----------
window.render = t => {
  REG = []; GA = 1;
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
  rect(0, 0, W, H, BG);
  const lvA = lvAt(t, 'A'), lvB = lvAt(t, 'B'), hA = hOf(lvA), hB = hOf(lvB);
  const y0A = Y0, y0B = Y0 + hA + GUT;
  const outro = ss(seg(t, C[10] - 0.05, C[10] + 0.2));
  const covered = t >= HT.paper + 0.46 && t < HT.paperEnd;       // the paper is opaque: don't draw (or register) what is under it
  const mer = eio(seg(t, HT.merge, HT.merge + 0.42));
  drawBadge(t); drawHeader(t);
  NOREG = t >= HT.paper && t < HT.paperEnd + 0.3;
  if (outro < 0.99 && !covered) {
    const A = 1 - outro;
    if (mer > 0.001) {                                           // many into one: the two cells become one panel
      const ua = Y0, ub = Y0 + hA + GUT + hB;
      GA = A; rect(L, ua, 720, ub - ua, PANEL, mer); frame(L, ua, 720, ub - ua, EDGE, 1, mer);
      const ring = clamp(1 - (t - HT.merge - 0.1) / 0.3); frame(L, ua, 720, ub - ua, ORG, 3, ring * mer);
      reg('plate', 'cell:merged', L, ua, R, ub, 'cell:merged');
      const s0 = 1 - ss(seg(t, HT.merge, HT.merge + 0.2));
      if (s0 > 0.02) { drawCell('A', y0A, lvA, t, { cellA: s0 * A }); drawCell('B', y0B, lvB, t, { cellA: s0 * A }); }
      GA = A * ss(seg(t, HT.merge + 0.15, HT.merge + 0.45));
      [['A', 'Debounce:', 'chờ yên lặng', ua + 240], ['B', 'Throttle:', 'tối đa 1 lần mỗi khoảng', ua + 560]].forEach(([k, l1, l2, yy]) => {
        txt(l1, CX, yy, { size: 64, weight: 800, id: 'sum1:' + k }); txt(l2, CX, yy + 76, { size: fit(l2, 640, 46, 36, 700), weight: 700, id: 'sum2:' + k });
      });
      rect(L + 40, ua + 400, 640, 2, 'rgba(222,232,238,0.2)'); reg('mark', 'sumline', L + 40, ua + 400, L + 680, ua + 402, 'sumline');
      GA = A;
      const fl = t < HT.merge + 0.2 ? ss(seg(t, HT.merge, HT.merge + 0.2)) * 0.7 : 0.7 * Math.exp(-(t - HT.merge - 0.2) / 0.11);
      if (fl > 0.01) rect(L, ua, 720, ub - ua, 'rgb(255,248,236)', clamp(fl)); GA = 1;
    } else { drawCell('A', y0A, lvA, t, { cellA: A }); drawCell('B', y0B, lvB, t, { cellA: A }); }
  }
  NOREG = false;
  drawPaper(t);
  drawOutro(t);
  drawCaption(t);
};
window.DUR = DUR;
window.LAYOUT = t => { window.render(t); return REG.map(r => ({ ...r })); };
window.TEXTS = t => window.LAYOUT(t).filter(b => b.kind === 'text').map(b => ({ id: b.id + ':' + b.group, text: b.text, x0: b.left, y0: b.top, x1: b.right, y1: b.bottom }));

// ---------- sound events (for mix.py; same numbers as the picture) ----------
const EV = [];
for (const q of LV.slice(1)) EV.push({ t: q.t, type: 'layout' });
EVT.forEach((e, i) => { EV.push({ t: tOf(SA, e), type: 'reset', id: 'A' + i }); });
EVT.forEach((e, i) => { EV.push({ t: tOf(SB, e), type: TRUN.includes(e) ? 'bpass' : 'drop', id: 'B' + i }); });
DRUN.forEach(r => EV.push({ t: tOf(SA, r), type: 'run', cell: 'A', ms: r }));
TRUN.forEach(r => EV.push({ t: tOf(SB, r), type: 'run', cell: 'B', ms: r }));
if (REV) REV.forEach((r, i) => EV.push({ t: r, type: 'rev', i }));
EV.push({ t: HT.cardA, type: 'card' }, { t: HT.cardB, type: 'card' }, { t: HT.paper, type: 'paper' }, { t: HT.row1, type: 'row' }, { t: HT.row2, type: 'row' }, { t: HT.row3, type: 'row' }, { t: HT.sumA, type: 'card' }, { t: HT.sumB, type: 'card' }, { t: HT.merge, type: 'merge' }, { t: C[10] + 0.1, type: 'cta' });
window.EV = EV.filter(e => Number.isFinite(e.t) && e.t >= 0).sort((a, b) => a.t - b.t);
window.READY = true;
