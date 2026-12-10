const R = [1228, 1272, 1316];
function row(i, s, o = {}) { if (o.p !== undefined && o.p <= 0) return null; return txt('T', s, CX, o.y ?? R[i], { px: o.px || 30, fam: o.fam || 'mono', col: o.col, a: o.a, p: o.p, id: o.id || ('r' + i), grp: 'ro' }); }
function typed(t, t0, per = .018, n = 30) { return clamp((t - t0) / (per * n)); }
function sub(g, t) {
  let c = null; for (const q of CUES) if (q.burn !== false && t >= q.t0 && t < q.t1) c = q; if (!c) return;
  const a = (c.t0 <= 0 ? 1 : ss(seg(t, c.t0, c.t0 + .12))) * (1 - ss(seg(t, c.t1 - .1, c.t1)));
  const L = c.text.replace(/ /g, ' ').split('\n'); g.setLineDash([]); g.globalCompositeOperation = 'source-over';
  const y1 = 1426;
  g.fillStyle = `rgba(1,5,3,${.72 * a})`; g.fillRect(150, 1338, 780, 102);
  g.fillStyle = `rgba(141,255,176,${.8 * a})`; g.fillRect(CX - 110, 1344, 220, 2);
  L.forEach((s, i) => { g.font = `500 40px ${FAM.serif}`; g.letterSpacing = '0px'; g.textBaseline = 'alphabetic'; g.textAlign = 'left'; const m = g.measureText(s); const x0 = CX - (m.actualBoundingBoxRight - m.actualBoundingBoxLeft) / 2; const y = y1 + (i - (L.length - 1)) * 44 - (L.length === 1 ? 22 : 0);
    g.fillStyle = `rgba(206,255,222,${a})`; g.fillText(s, x0, y); REC.push({ id: 'sub' + i, text: s, x0: x0 - m.actualBoundingBoxLeft, y0: y - m.actualBoundingBoxAscent, x1: x0 + m.actualBoundingBoxRight, y1: y + m.actualBoundingBoxDescent, a, grp: 'sub' }); });
}
