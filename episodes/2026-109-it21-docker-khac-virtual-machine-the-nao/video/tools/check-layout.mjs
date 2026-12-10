// Layout check on the real page (all coordinates are SCREEN px after page offset + camera):
//  · text inside x 180–900 (±1), y 250–1440 (pans excepted); · text vs text: ≥ 12 px apart unless same group;
//  · text vs rect: fully inside its rect (≥ 6 px margin) or ≥ 12 px away; · rect vs rect: nested, same group, or ≥ 6 px apart (ghost/placeholder excepted);
//  · flagged centre items (headers, captions, subtitles) centre at 540 ± 1. Samples every --step s; frames inside a pan are only checked for text bounds of the fixed layers.
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const [video, library, ...rest] = process.argv.slice(2);
const step = Number(rest[rest.indexOf('--step') + 1] || 0.1);
const { openDemo, closeServer } = await import(pathToFileURL(path.join(library, 'core/render/page.mjs')));
const { browser, page } = await openDemo(video, { w: 1080, h: 1920, gl: false });
try {
  const res = await page.evaluate(async step => {
    const bad = new Map(), note = (m, t) => { if (!bad.has(m)) bad.set(m, t); };
    let maxC = 0, n = 0, minHold = 99;
    const inPan = t => window.TS.some(ts => t >= ts - .02 && t < ts + window.PAN + .02);
    for (let t = 0; t < window.DUR; t += step) {
      n++; const pan = inPan(t);
      const B = window.LAYOUT(t).filter(b => Number.isFinite(b.left) && b.right > 0);
      const vis = B.filter(b => b.bottom > 0 && b.top < 1920 && (b.page === 'sub' || b.page === 'flag' || !pan));
      for (const b of vis) {
        if (b.kind === 'text') {
          if (b.left < 179 || b.right > 901 || b.top < 249 || b.bottom > 1441) note(`text out of zone: ${b.id} ${b.left.toFixed(0)}-${b.right.toFixed(0)} y${b.top.toFixed(0)}-${b.bottom.toFixed(0)}`, t);
          if (b.center) { const d = Math.abs((b.left + b.right) / 2 - 540); if (d > 1.01) note(`centre off ${d.toFixed(1)}: ${b.id}`, t); else maxC = Math.max(maxC, d); }
        }
      }
      for (let i = 0; i < vis.length; i++) for (let j = i + 1; j < vis.length; j++) {
        const a = vis[i], c = vis[j]; if (a.grp === c.grp) continue; if (a.page !== c.page) continue;
        const ov = (g) => a.left < c.right + g && c.left < a.right + g && a.top < c.bottom + g && c.top < a.bottom + g;
        const inside = (x, y, m) => x.left >= y.left + m && x.right <= y.right - m && x.top >= y.top + m && x.bottom <= y.bottom - m;
        if (a.kind === 'text' && c.kind === 'text') { if (ov(12)) note(`text/text tight: ${a.id} / ${c.id}`, t); }
        else if (a.kind === 'text' || c.kind === 'text') {
          const tx = a.kind === 'text' ? a : c, rc = a.kind === 'text' ? c : a;
          if (rc.ghost && rc.id.startsWith('p8ph')) continue;
          if (ov(0) && !inside(tx, rc, 6)) { if (ov(12)) note(`text vs rect: ${tx.id} / ${rc.id}`, t); }
          else if (!ov(0) && ov(12)) note(`text close to rect: ${tx.id} / ${rc.id}`, t);
        } else {
          if (a.ghost || c.ghost) continue;
          const nested = (x, y) => x.left >= y.left - 1 && x.right <= y.right + 1 && x.top >= y.top - 1 && x.bottom <= y.bottom + 1;
          if (ov(-0.5) && !nested(a, c) && !nested(c, a)) note(`rect overlap: ${a.id} / ${c.id}`, t);
          else if (!ov(-0.5) && ov(5) && !nested(a, c) && !nested(c, a)) note(`rect tight: ${a.id} / ${c.id}`, t);
        }
      }
    }
    return { frames: n, maxCenterError: +maxC.toFixed(2), problems: [...bad].map(([m, t]) => `${m} @${t.toFixed(2)}s`), hold: window.HOLD };
  }, step);
  console.log(JSON.stringify(res, null, 1));
  if (res.problems.length) process.exitCode = 1;
} finally { await browser.close(); closeServer(); }
