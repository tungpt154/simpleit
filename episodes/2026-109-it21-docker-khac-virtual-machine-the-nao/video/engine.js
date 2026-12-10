// Swiss-motion mini engine (Canvas 2D, 1080x1920, flat, no gradients/shadows). Everything is a pure function of t.
// Layout registry: every drawn text/rect is recorded in SCREEN coordinates (after page offset + camera) for tools/check-layout.mjs.
export const W = 1080, H = 1920, CX = 540;
export const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const lerp = (a, b, t) => a + (b - a) * t;
export const seg = (t, a, b) => clamp((t - a) / (b - a));
// the one precise ease of the style: cubic-bezier(.7,0,.2,1)
function bez(x1, y1, x2, y2) {
  const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx, cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
  const X = s => ((ax * s + bx) * s + cx) * s, Y = s => ((ay * s + by) * s + cy) * s;
  return u => { u = clamp(u); let lo = 0, hi = 1, s = u; for (let i = 0; i < 40; i++) { const x = X(s); if (Math.abs(x - u) < 1e-6) break; if (x < u) lo = s; else hi = s; s = (lo + hi) / 2; } return Y(s); };
}
export const E = bez(.7, 0, .2, 1);
export const COL = { page: '#ECEBE6', paper: '#FFFFFF', ink: '#111111', g1: '#D9D8D3', g2: '#BDBCB6', g3: '#77766F', hair: '#DEDDD8', blue: '#1F3FFF', white: '#FFFFFF' };
export const FONT = 'Inter';

// ---------- registry ----------
export const REG = [];
export const PG = { dy: 0, s: 1, cy: 960, id: '' };   // current page transform (screen = (p - c) * s + c + dy)
export const sx = x => (x - CX) * PG.s + CX;
export const sy = y => (y - PG.cy) * PG.s + PG.cy + PG.dy;
export function reg(kind, id, grp, l, t, r, b, extra = {}) { REG.push({ kind, id, grp, page: PG.id, left: sx(l), right: sx(r), top: sy(t), bottom: sy(b), ...extra }); }

// ---------- text ----------
const _m = new Map();
export function setFont(g, px, wt) { g.font = `${wt} ${px}px ${FONT}`; g.letterSpacing = px >= 56 ? `${(-0.02 * px).toFixed(2)}px` : '0px'; g.fontKerning = 'normal'; }
export function meas(g, str, px, wt) {
  const k = `${wt}|${px}|${str}`; if (_m.has(k)) return _m.get(k);
  g.save(); setFont(g, px, wt); g.textAlign = 'left'; g.textBaseline = 'alphabetic';
  const m = g.measureText(str), r = { adv: m.width, abl: m.actualBoundingBoxLeft, abr: m.actualBoundingBoxRight, asc: m.actualBoundingBoxAscent, desc: m.actualBoundingBoxDescent };
  g.restore(); _m.set(k, r); return r;
}
export const capH = px => 0.727 * px;
// parts: [{s, wt, col}]; ink-centred on cx (not the advance box). u: 0..1 rise/clip reveal. Returns ink box (page coords).
export function run(g, parts, cx, base, px, o = {}) {
  const u = o.u ?? 1; if (u <= 0.001) return null;
  const ms = parts.map(p => meas(g, p.s, px, p.wt || 700)), tot = ms.reduce((a, m) => a + m.adv, 0);
  const xs = cx - ((tot - ms[ms.length - 1].adv + ms[ms.length - 1].abr) - ms[0].abl) / 2;
  const inkL = xs - ms[0].abl, inkR = xs + (tot - ms[ms.length - 1].adv) + ms[ms.length - 1].abr;
  const asc = Math.max(...ms.map(m => m.asc)), desc = Math.max(...ms.map(m => m.desc)), a = o.a ?? 1;
  g.save();
  if (u < 1) { g.beginPath(); g.rect(inkL - 6, base - asc - 6, inkR - inkL + 12, asc + desc + 12); g.clip(); }
  g.globalAlpha = a; g.textAlign = 'left'; g.textBaseline = 'alphabetic';
  let x = xs; const dy = (1 - E(u)) * (px * 0.95);
  parts.forEach((p, i) => { setFont(g, px, p.wt || 700); g.fillStyle = p.col || COL.ink; g.fillText(p.s, x, base + dy); x += ms[i].adv; });
  g.restore();
  const box = { l: inkL, r: inkR, t: base - asc, b: base + desc };
  if (o.id) reg('text', o.id, o.grp || o.id, box.l, box.t, box.r, box.b, { center: !!o.center, px });
  return box;
}
export const text = (g, s, cx, base, px, wt, col, o = {}) => run(g, [{ s, wt, col }], cx, base, px, o);
export const textWidth = (g, s, px, wt) => { const m = meas(g, s, px, wt); return m.abr + m.abl; };

// ---------- rects ----------
// o: {x,y,w,h,fill,stroke,lw,dash,u,mode:'wipe'|'rise'|'grow',label,lpx,lwt,lcol, lparts, id, grp, cut:t, ghost}
export function cutState(t, c) { if (c == null || t < c) return { line: 0, sy: 1 }; return { line: E(seg(t, c, c + .14)), sy: 1 - E(seg(t, c + .16, c + .42)) }; }
export function rect(g, t, o) {
  const u = o.u ?? 1, cs = cutState(t, o.cut); if (u <= 0.001 || cs.sy <= 0.002) return null;
  let { x, y, w, h } = o; const cyc = y + h / 2;
  g.save();
  if (cs.sy < 1) { g.translate(0, cyc); g.scale(1, cs.sy); g.translate(0, -cyc); }
  if (u < 1) {
    g.beginPath();
    if (o.mode === 'rise') g.rect(x - 8, y + h * (1 - E(u)) - 4, w + 16, h * E(u) + 8);
    else if (o.mode === 'grow') { const k = E(u); g.rect(x + w / 2 - (w / 2 + 8) * k, y + h / 2 - (h / 2 + 8) * k, (w + 16) * k, (h + 16) * k); }
    else g.rect(x - 8, y - 8, (w + 16) * E(u) , h + 16);
    g.clip();
  }
  g.globalAlpha = o.a ?? 1;
  if (o.fill) { g.fillStyle = o.fill; g.fillRect(x, y, w, h); }
  if (o.stroke) { g.strokeStyle = o.stroke; g.lineWidth = o.lw || 3; if (o.dash) g.setLineDash(o.dash); g.strokeRect(x + (o.lw || 3) / 2, y + (o.lw || 3) / 2, w - (o.lw || 3), h - (o.lw || 3)); g.setLineDash([]); }
  let tb = null;
  if (o.lines) {
    const n = o.lines.length, px = o.lpx || 30, gap = px * 1.3, b0 = y + h / 2 - (n - 1) * gap / 2 + capH(px) / 2;
    o.lines.forEach((s, i) => run(g, [{ s, wt: o.lwt || 600, col: o.lcol || COL.ink }], x + w / 2, b0 + i * gap, px, { u: 1, id: o.id ? `${o.id}:t${i}` : null, grp: o.grp || o.id }));
  } else if (o.label || o.lparts) {
    const parts = o.lparts || [{ s: o.label, wt: o.lwt || 700, col: o.lcol || COL.ink }];
    tb = run(g, parts, o.lcx ?? (x + w / 2), (o.lbase ?? (y + h / 2 + capH(o.lpx || 34) / 2)), o.lpx || 34, { u: 1, id: o.id ? o.id + ':t' : null, grp: o.grp || o.id });
  }
  g.restore();
  if (cs.line > 0 && cs.sy > 0.01) { g.save(); g.fillStyle = COL.ink; g.fillRect(x - 12, cyc - 2, (w + 24) * cs.line, 4); g.restore(); }
  if (o.id) reg('rect', o.id, o.grp || o.id, x, y, x + w, y + h, { ghost: !!o.ghost, parent: o.parent || null, text: o.label || null });
  return tb;
}
export function line(g, x0, y0, x1, y1, col, lw, u = 1) { if (u <= 0.001) return; g.save(); g.strokeStyle = col; g.lineWidth = lw; g.beginPath(); g.moveTo(x0, y0); g.lineTo(lerp(x0, x1, E(u)), lerp(y0, y1, E(u))); g.stroke(); g.restore(); }
