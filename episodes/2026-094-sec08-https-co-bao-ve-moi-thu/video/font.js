// Routed silkscreen stroke font: base set from the circuit-board demo (font.js), extended for Vietnamese (SEC-08). Cap height = 10 units, y down.
// "Routed" — a monoline silkscreen stroke font drawn like PCB traces:
// 0/45/90-degree runs, chamfered corners, round caps. Cap height = 10 units, y down.
// Each glyph: { w: advance width (without tracking), s: [[x,y, x,y, ...], ...] strokes }.

const oct = (cx, cy, r) => {               // small octagon ring (for %)
  const k = r * 0.4142, p = [];
  [[-k, -r], [k, -r], [r, -k], [r, k], [k, r], [-k, r], [-r, k], [-r, -k], [-k, -r]].forEach(([x, y]) => p.push(cx + x, cy + y));
  return p;
};
const D = 0.01;   // zero-length dot (round cap)

export const GLYPHS = {
  'A': { w: 6, s: [[0, 10, 0, 3, 3, 0, 6, 3, 6, 10], [0, 6.3, 6, 6.3]] },
  'B': { w: 6, s: [[0, 5, 0, 0, 4.2, 0, 5.7, 1.5, 5.7, 3.5, 4.2, 5, 0, 5], [4.2, 5, 6, 6.8, 6, 8.2, 4.2, 10, 0, 10, 0, 5]] },
  'C': { w: 6, s: [[6, 0, 2, 0, 0, 2, 0, 8, 2, 10, 6, 10]] },
  'D': { w: 6, s: [[0, 0, 3.8, 0, 6, 2.2, 6, 7.8, 3.8, 10, 0, 10, 0, 0]] },
  'E': { w: 5.4, s: [[5.4, 0, 0, 0, 0, 10, 5.4, 10], [0, 5, 4.4, 5]] },
  'F': { w: 5.4, s: [[5.4, 0, 0, 0, 0, 10], [0, 5, 4.4, 5]] },
  'G': { w: 6, s: [[6, 0, 2, 0, 0, 2, 0, 8, 2, 10, 6, 10, 6, 5.2, 3.4, 5.2]] },
  'H': { w: 6, s: [[0, 0, 0, 10], [6, 0, 6, 10], [0, 5, 6, 5]] },
  'I': { w: 0, s: [[0, 0, 0, 10]] },
  'J': { w: 5.4, s: [[5.4, 0, 5.4, 8, 3.4, 10, 2, 10, 0, 8]] },
  'K': { w: 6, s: [[0, 0, 0, 10], [6, 0, 1, 5, 6, 10], [0, 5, 1, 5]] },
  'L': { w: 5.4, s: [[0, 0, 0, 10, 5.4, 10]] },
  'M': { w: 8, s: [[0, 10, 0, 0, 4, 4, 8, 0, 8, 10]] },
  'N': { w: 6, s: [[0, 10, 0, 0, 6, 10, 6, 0]] },
  'O': { w: 6, s: [[2, 0, 4, 0, 6, 2, 6, 8, 4, 10, 2, 10, 0, 8, 0, 2, 2, 0]] },
  'P': { w: 6, s: [[0, 10, 0, 0, 4.2, 0, 6, 1.8, 6, 3.8, 4.2, 5.6, 0, 5.6]] },
  'Q': { w: 6, s: [[2, 0, 4, 0, 6, 2, 6, 8, 4, 10, 2, 10, 0, 8, 0, 2, 2, 0], [3.6, 7.6, 6.4, 10.4]] },
  'R': { w: 6, s: [[0, 10, 0, 0, 4.2, 0, 6, 1.8, 6, 3.6, 4.2, 5.4, 0, 5.4], [3.8, 5.4, 6, 7.6, 6, 10]] },
  'S': { w: 6, s: [[6, 0, 1.8, 0, 0, 1.8, 0, 3.2, 1.8, 5, 4.2, 5, 6, 6.8, 6, 8.2, 4.2, 10, 0, 10]] },
  'T': { w: 6, s: [[0, 0, 6, 0], [3, 0, 3, 10]] },
  'U': { w: 6, s: [[0, 0, 0, 8, 2, 10, 4, 10, 6, 8, 6, 0]] },
  'V': { w: 6.4, s: [[0, 0, 3.2, 10, 6.4, 0]] },
  'W': { w: 8.6, s: [[0, 0, 2.1, 10, 4.3, 3.4, 6.5, 10, 8.6, 0]] },
  'X': { w: 6, s: [[0, 0, 6, 10], [6, 0, 0, 10]] },
  'Y': { w: 6, s: [[0, 0, 0, 2, 3, 5, 6, 2, 6, 0], [3, 5, 3, 10]] },
  'Z': { w: 6, s: [[0, 0, 6, 0, 0, 10, 6, 10]] },
  'a': { w: 4.8, s: [[0.4, 3.4, 3.4, 3.4, 4.8, 4.8, 4.8, 10], [4.8, 6.4, 1.4, 6.4, 0, 7.8, 0, 8.6, 1.4, 10, 3.4, 10, 4.8, 8.6]] },
  'b': { w: 4.8, s: [[0, 0, 0, 10, 3.4, 10, 4.8, 8.6, 4.8, 4.8, 3.4, 3.4, 0, 3.4]] },
  'd': { w: 4.8, s: [[4.8, 0, 4.8, 10, 1.4, 10, 0, 8.6, 0, 4.8, 1.4, 3.4, 4.8, 3.4]] },
  'e': { w: 4.8, s: [[0, 6.8, 4.8, 6.8, 4.8, 4.8, 3.4, 3.4, 1.4, 3.4, 0, 4.8, 0, 8.6, 1.4, 10, 4.6, 10]] },
  'l': { w: 1.4, s: [[0, 0, 0, 8.6, 1.4, 10]] },
  'o': { w: 4.8, s: [[1.4, 3.4, 3.4, 3.4, 4.8, 4.8, 4.8, 8.6, 3.4, 10, 1.4, 10, 0, 8.6, 0, 4.8, 1.4, 3.4]] },
  'p': { w: 4.8, s: [[0, 13, 0, 3.4, 3.4, 3.4, 4.8, 4.8, 4.8, 8.6, 3.4, 10, 0, 10]] },
  'u': { w: 4.8, s: [[0, 3.4, 0, 8.6, 1.4, 10, 3.4, 10, 4.8, 8.6], [4.8, 3.4, 4.8, 10]] },
  'k': { w: 5, s: [[0, 0, 0, 10], [5, 3.4, 0.8, 7.6], [1.6, 6.6, 5, 10]] },
  'm': { w: 7, s: [[0, 10, 0, 3.4], [0, 4.8, 1.4, 3.4, 2.6, 3.4, 3.5, 4.3, 3.5, 10], [3.5, 4.3, 4.4, 3.4, 5.6, 3.4, 7, 4.8, 7, 10]] },
  'z': { w: 4.8, s: [[0, 3.4, 4.8, 3.4, 4.8, 4.2, 0, 9, 0, 10, 4.8, 10]] },
  '~': { w: 6.6, s: [[0, 6, 1.4, 4.6, 2.6, 4.6, 4, 6, 5.2, 6, 6.6, 4.6]] },
  '−': { w: 5, s: [[0, 5.4, 5, 5.4]] },
  '±': { w: 6, s: [[0, 4.2, 6, 4.2], [3, 1.2, 3, 7.2], [0, 9.8, 6, 9.8]] },
  's': { w: 4.8, s: [[4.8, 3.4, 1.4, 3.4, 0, 4.8, 0, 5.4, 1.2, 6.6, 3.6, 6.6, 4.8, 7.8, 4.8, 8.6, 3.4, 10, 0, 10]] },
  '0': { w: 5.6, s: [[2, 0, 3.6, 0, 5.6, 2, 5.6, 8, 3.6, 10, 2, 10, 0, 8, 0, 2, 2, 0]] },
  '1': { w: 2.2, s: [[0, 2.2, 2.2, 0, 2.2, 10]] },
  '2': { w: 5.6, s: [[0, 2, 2, 0, 3.6, 0, 5.6, 2, 5.6, 3.8, 0, 9.4, 0, 10, 5.6, 10]] },
  '3': { w: 5.6, s: [[0, 0, 3.8, 0, 5.6, 1.8, 5.6, 3.2, 3.8, 5, 1.6, 5], [3.8, 5, 5.6, 6.8, 5.6, 8.2, 3.8, 10, 0, 10]] },
  '4': { w: 6, s: [[4.4, 10, 4.4, 0, 0, 4.4, 0, 6.8, 6, 6.8]] },
  '5': { w: 5.6, s: [[5.6, 0, 0, 0, 0, 4.6, 3.8, 4.6, 5.6, 6.4, 5.6, 8.2, 3.8, 10, 0, 10]] },
  '6': { w: 5.6, s: [[5, 0, 2, 0, 0, 2, 0, 8, 2, 10, 3.6, 10, 5.6, 8, 5.6, 6.6, 3.6, 4.6, 0, 4.6]] },
  '7': { w: 5.6, s: [[0, 0, 5.6, 0, 5.6, 1.6, 1.8, 5.4, 1.8, 10]] },
  '8': { w: 5.8, s: [[1.8, 5, 0.4, 3.6, 0.4, 1.6, 2, 0, 3.8, 0, 5.4, 1.6, 5.4, 3.6, 4, 5, 1.8, 5, 0, 6.8, 0, 8.2, 1.8, 10, 4, 10, 5.8, 8.2, 5.8, 6.8, 4, 5]] },
  '9': { w: 5.6, s: [[0.6, 10, 3.6, 10, 5.6, 8, 5.6, 2, 3.6, 0, 2, 0, 0, 2, 0, 3.4, 2, 5.4, 5.6, 5.4]] },
  '.': { w: 0, s: [[0, 10, D, 10]] },
  ',': { w: 0.8, s: [[0.8, 9.4, 0, 11.6]] },
  ':': { w: 0, s: [[0, 3.6, D, 3.6], [0, 10, D, 10]] },
  '·': { w: 0, s: [[0, 5.2, D, 5.2]] },
  '-': { w: 4, s: [[0, 5.4, 4, 5.4]] },
  '–': { w: 6, s: [[0, 5.4, 6, 5.4]] },
  '+': { w: 6, s: [[0, 5.4, 6, 5.4], [3, 2.4, 3, 8.4]] },
  '×': { w: 5, s: [[0, 3, 5, 8], [5, 3, 0, 8]] },
  '=': { w: 5, s: [[0, 3.8, 5, 3.8], [0, 7, 5, 7]] },
  '≈': { w: 6, s: [[0, 4.6, 1.4, 3.2, 2.4, 3.2, 3.6, 4.4, 4.6, 4.4, 6, 3.0], [0, 8.0, 1.4, 6.6, 2.4, 6.6, 3.6, 7.8, 4.6, 7.8, 6, 6.4]] },
  '%': { w: 6.6, s: [[0.4, 10, 6.2, 0], oct(1.5, 1.8, 1.5), oct(5.1, 8.2, 1.5)] },
  '/': { w: 5, s: [[0, 10, 5, 0]] },
  '(': { w: 2, s: [[2, -1, 0, 1, 0, 9, 2, 11]] },
  ')': { w: 2, s: [[0, -1, 2, 1, 2, 9, 0, 11]] },
  '?': { w: 5.6, s: [[0, 2, 2, 0, 3.6, 0, 5.6, 2, 5.6, 3.6, 2.8, 6.4, 2.8, 7.4], [2.8, 10, 2.8 + D, 10]] },
  '!': { w: 0, s: [[0, 0, 0, 7], [0, 10, D, 10]] },
  "'": { w: 0, s: [[0, 0, 0, 2.8]] },
  '→': { w: 9, s: [[0, 5, 9, 5], [5.4, 1.4, 9, 5, 5.4, 8.6]] },
  '#': { w: 6, s: [[1.6, 0, 1.6, 10], [4.4, 0, 4.4, 10], [0, 3.4, 6, 3.4], [0, 6.6, 6, 6.6]] },
};


// ---- SEC-08 extension (2026-12-07): full lowercase, Vietnamese marks, code characters, check/cross/arrows. Same stroke grammar
// (0/45/90 runs, same stroke width, round caps). Marks are composed by layout() from NFD (base + combining marks).
const rot = (s, cx, cy) => s.map((v, i) => i % 2 ? 2 * cy - v : 2 * cx - v);
// § = hai móc S chồng lệch (giữa kép), cao hơn chữ hoa (y -2,5..12,5) để khác chữ S
const SECT = (() => { const top = [6.2, 0.6, 5.0, -1.0, 2.2, -1.0, 0.6, 0.6, 0.6, 2.4, 2.2, 4.0, 5.2, 5.0]; const all = [top, rot(top, 3.4, 5.0), [2.2, 4.0, 0.6, 5.0], [4.6, 6.0, 6.2, 5.0]]; return all.map(s => s.map((v, i) => i % 2 ? 5 + (v - 5) * 1.3 : v)); })();
Object.assign(GLYPHS, {
  'c': { w: 4.8, s: [[4.8, 3.4, 1.4, 3.4, 0, 4.8, 0, 8.6, 1.4, 10, 4.8, 10]] },
  'f': { w: 4.2, s: [[1.4, 10, 1.4, 1.8, 3.2, 0, 4.2, 0], [0, 3.4, 3.8, 3.4]] },
  'g': { w: 4.8, s: [[3.4, 3.4, 1.4, 3.4, 0, 4.8, 0, 8.6, 1.4, 10, 3.4, 10, 4.8, 8.6, 4.8, 4.8, 3.4, 3.4], [4.8, 3.4, 4.8, 11.6, 3.4, 13, 0.8, 13]] },
  'h': { w: 4.8, s: [[0, 0, 0, 10], [0, 4.8, 1.4, 3.4, 3.4, 3.4, 4.8, 4.8, 4.8, 10]] },
  'i': { w: 0, s: [[0, 3.4, 0, 10], [0, 0.8, D, 0.8]] },
  'ı': { w: 0, s: [[0, 3.4, 0, 10]] },
  'j': { w: 0, s: [[0, 3.4, 0, 11.6, -1.4, 13, -2.6, 13], [0, 0.8, D, 0.8]] },
  'n': { w: 4.8, s: [[0, 3.4, 0, 10], [0, 4.8, 1.4, 3.4, 3.4, 3.4, 4.8, 4.8, 4.8, 10]] },
  'q': { w: 4.8, s: [[4.8, 13, 4.8, 3.4, 1.4, 3.4, 0, 4.8, 0, 8.6, 1.4, 10, 4.8, 10]] },
  'r': { w: 4, s: [[0, 3.4, 0, 10], [0, 5.4, 1.8, 3.4, 4, 3.4]] },
  't': { w: 4.2, s: [[1.4, 1.2, 1.4, 8.6, 2.8, 10, 4.2, 10], [0, 3.4, 4.2, 3.4]] },
  'v': { w: 4.8, s: [[0, 3.4, 2.4, 10, 4.8, 3.4]] },
  'w': { w: 6.4, s: [[0, 3.4, 1.5, 10, 3.2, 5, 4.9, 10, 6.4, 3.4]] },
  'x': { w: 4.8, s: [[0, 3.4, 4.8, 10], [4.8, 3.4, 0, 10]] },
  'y': { w: 4.8, s: [[0, 3.4, 2.4, 10], [4.8, 3.4, 2.4, 10, 1.4, 12.6, 0, 13]] },
  'đ': { w: 4.8, s: [[4.8, 0, 4.8, 10, 1.4, 10, 0, 8.6, 0, 4.8, 1.4, 3.4, 4.8, 3.4], [2.6, 1.8, 6.4, 1.8]] },
  'Đ': { w: 6, s: [[0, 0, 3.8, 0, 6, 2.2, 6, 7.8, 3.8, 10, 0, 10, 0, 0], [-1.4, 5, 2.6, 5]] },
  '<': { w: 4, s: [[4, 1.5, 0, 5.4, 4, 9.3]] },
  '>': { w: 4, s: [[0, 1.5, 4, 5.4, 0, 9.3]] },
  '&': { w: 6, s: [[6, 10, 1.2, 5, 1.2, 2, 2.4, 0.6, 3.6, 0.6, 4.8, 2, 4.8, 3.4, 0, 7.6, 0, 8.6, 1.4, 10, 3.4, 10, 6, 7]] },
  ';': { w: 0.8, s: [[0, 3.6, D, 3.6], [0.8, 9.4, 0, 11.6]] },
  '"': { w: 2, s: [[0, 0, 0, 2.8], [2, 0, 2, 2.8]] },
  '_': { w: 5.6, s: [[0, 11.4, 5.6, 11.4]] },
  '[': { w: 2.4, s: [[2.4, -1, 0, -1, 0, 11, 2.4, 11]] },
  ']': { w: 2.4, s: [[0, -1, 2.4, -1, 2.4, 11, 0, 11]] },
  '✓': { w: 6.4, s: [[0, 6, 2.4, 8.6, 6.4, 1.6]] },
  '✗': { w: 6, s: [[0, 1.6, 6, 8.8], [6, 1.6, 0, 8.8]] },
  '↔': { w: 9, s: [[0, 5, 9, 5], [1.8, 1.4, 0, 5, 1.8, 8.6], [7.2, 1.4, 9, 5, 7.2, 8.6]] },
  '§': { w: 6.4, s: SECT },
});
const ASC = new Set([...'ABCDEFGHIJKLMNOPQRSTUVWXYZĐ0123456789bdfhklt']);   // glyphs whose top is y = 0 (marks sit above it)
const MARKS = { '̂': 'circ', '̆': 'breve', '̛': 'horn', '́': 'acute', '̀': 'grave', '̉': 'hook', '̃': 'tilde', '̣': 'dot' };
function markStrokes(base, marks, gw) {
  const out = [], cx = gw / 2, top = ASC.has(base) ? 0 : 3.4;
  const kinds = marks.map(m => MARKS[m]);
  const mod = kinds.find(k => k === 'circ' || k === 'breve' || k === 'horn'), tone = kinds.find(k => ['acute', 'grave', 'hook', 'tilde'].includes(k));
  let y = top - 1.0;
  if (mod === 'circ') { out.push([cx - 1.8, y, cx, y - 1.9, cx + 1.8, y]); }
  if (mod === 'breve') { out.push([cx - 1.8, y - 1.8, cx - 0.7, y, cx + 0.7, y, cx + 1.8, y - 1.8]); }
  if (mod === 'horn') { out.push([gw + 0.1, top + 1.2, gw + 1.5, top - 0.2, gw + 1.5, top - 1.4]); }
  if (tone) {
    const ty = (mod === 'circ' || mod === 'breve') ? y - 3.1 : y, tx = (mod === 'circ' || mod === 'breve') ? cx + 0.6 : cx;
    if (tone === 'acute') out.push([tx - 0.6, ty, tx + 1.2, ty - 2.1]);
    if (tone === 'grave') out.push([tx + 0.6, ty, tx - 1.2, ty - 2.1]);
    if (tone === 'hook') out.push([tx - 1.1, ty - 2.5, tx, ty - 3.4, tx + 1.1, ty - 2.5, tx, ty - 1.3]);
    if (tone === 'tilde') out.push([tx - 2, ty - 1.2, tx - 0.7, ty - 2.4, tx + 0.7, ty - 1.4, tx + 2, ty - 2.6]);
  }
  if (kinds.includes('dot')) out.push([cx, 12.2, cx + D, 12.2]);
  return { strokes: out, horn: mod === 'horn' };
}
export const TRACK = 3.1;     // gap added after each glyph (units of cap/10)
export const SPACE = 4.6;
const cache = new Map();
export function missing(str) {          // characters (after NFD split) with no glyph; must be empty ("Check the lettering")
  const bad = new Set();
  for (const ch of str.normalize('NFD')) { if (ch === ' ' || ch === '\n' || MARKS[ch] || GLYPHS[ch]) continue; bad.add(ch); }
  return [...bad];
}
export function layout(str) {
  if (cache.has(str)) return cache.get(str);
  let x = 0; const strokes = [];
  const chars = []; for (const ch of str.normalize('NFD')) { if (MARKS[ch] && chars.length) chars[chars.length - 1].m.push(ch); else chars.push({ c: ch, m: [] }); }
  for (const { c, m } of chars) {
    if (c === ' ') { x += SPACE; continue; }
    let base = c; if (c === 'i' && m.length && m.some(k => MARKS[k] !== 'dot')) base = 'ı'; else if (c === 'i' && m.length) base = 'i';
    const g = GLYPHS[base] || GLYPHS['?'];
    for (const s of g.s) { const o = new Array(s.length); for (let i = 0; i < s.length; i += 2) { o[i] = s[i] + x; o[i + 1] = s[i + 1]; } strokes.push(o); }
    let extra = 0;
    if (m.length) { const mk = markStrokes(c, m, g.w); for (const s of mk.strokes) { const o = new Array(s.length); for (let i = 0; i < s.length; i += 2) { o[i] = s[i] + x; o[i + 1] = s[i + 1]; } strokes.push(o); } if (mk.horn) extra = 1.3; }
    x += g.w + TRACK + extra;
  }
  const width = Math.max(0, x - TRACK);
  let len = 0;
  for (const s of strokes) for (let i = 2; i < s.length; i += 2) len += Math.hypot(s[i] - s[i - 2], s[i + 1] - s[i - 1]);
  // ink extent (x) of the laid-out strokes, for centring by the stroke ink rather than the advance box
  let x0 = 1e9, x1 = -1e9; for (const s of strokes) for (let i = 0; i < s.length; i += 2) { x0 = Math.min(x0, s[i]); x1 = Math.max(x1, s[i]); }
  const r = { strokes, width, len, x0, x1 }; cache.set(str, r); return r;
}
export const textWidth = (str, cap) => { const L = layout(str); return (L.x1 - L.x0) * cap / 10; };
// Draw text, cap height `cap`px. `x` = centre of the INK when align 'center' (left ink edge when 'left', right when 'right'); y = top of capitals.
// opts: { sw (stroke px, default .15 cap), align, progress (0..1 plotting) }. Returns ink width in px.
export function drawText(ctx, str, x, y, cap, opts = {}) {
  const L = layout(str), k = cap / 10, w = opts.sw ?? 0.15 * cap, inkW = (L.x1 - L.x0) * k;
  const ax = (opts.align === 'center' ? -inkW / 2 : opts.align === 'right' ? -inkW : 0) - L.x0 * k;
  const prog = opts.progress ?? 1; if (prog <= 0) return inkW;
  let budget = prog >= 1 ? Infinity : prog * L.len;
  ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath();
  for (const s of L.strokes) {
    if (budget <= 0) break;
    ctx.moveTo(x + ax + s[0] * k, y + s[1] * k);
    for (let i = 2; i < s.length; i += 2) {
      const sl = Math.hypot(s[i] - s[i - 2], s[i + 1] - s[i - 1]);
      if (sl <= budget) { ctx.lineTo(x + ax + s[i] * k, y + s[i + 1] * k); budget -= sl; }
      else { const f = budget / sl; ctx.lineTo(x + ax + (s[i - 2] + (s[i] - s[i - 2]) * f) * k, y + (s[i - 1] + (s[i + 1] - s[i - 1]) * f) * k); budget = 0; break; }
    }
  }
  ctx.stroke(); return inkW;
}
