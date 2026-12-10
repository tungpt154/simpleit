// Layout check on the real page: safe zone, centre of the centred plates (ink boxes), overlaps between text/marks of different groups.
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const [video, library, ...rest] = process.argv.slice(2);
const step = Number((rest[rest.indexOf('--step') + 1]) || 0.1);
const { openDemo, closeServer } = await import(pathToFileURL(path.join(library, 'core/render/page.mjs')));
const { browser, page } = await openDemo(video, { w: 1080, h: 1920, gl: false });
try {
  const result = await page.evaluate(async (step) => {
    const problems = new Map(); const note = (m, t) => { if (!problems.has(m)) problems.set(m, t); };
    let maxC = 0, frames = 0;
    for (let t = 0; t < window.DUR; t += step) {
      frames++;
      const B = window.LAYOUT(t).filter(b => Number.isFinite(b.left));
      for (const b of B) {
        if (b.kind === 'plate' && (b.id === 'caption' || b.id === 'head' || b.id === 'badge' || b.id === 'cta' || b.id.startsWith('cell:') || b.id === 'paper')) {
          if (b.id === 'paper' && b.right < 899) { } else {
            const c = (b.left + b.right) / 2, d = Math.abs(c - 540);
            if (d > 1.01) note(`center off by ${d.toFixed(1)}: plate ${b.id}`, t); else maxC = Math.max(maxC, d);
          }
        }
        const bad = b.left < 179 || b.right > 901 || b.top < 250 || (b.kind !== 'plate' && b.bottom > 1440) || (b.kind === 'plate' && b.bottom > 1440);
        if (bad) note(`out of safe zone: ${b.kind} ${b.text || b.id} (${b.left.toFixed(0)},${b.top.toFixed(0)},${b.right.toFixed(0)},${b.bottom.toFixed(0)})`, t);
      }
      const GAP = 8, items = B.filter(b => b.kind !== 'plate');
      for (let i = 0; i < items.length; i++) for (let j = i + 1; j < items.length; j++) {
        const a = items[i], c = items[j];
        if (a.group && a.group === c.group) continue;
        if (a.left < c.right + GAP && c.left < a.right + GAP && a.top < c.bottom + GAP && c.top < a.bottom + GAP) note(`overlap/tight: ${a.kind}:${a.text || a.id} / ${c.kind}:${c.text || c.id}`, t);
      }
      // caption must clear the cells
      const cap = B.find(b => b.id === 'caption' && b.kind === 'plate');
      if (cap) for (const b of B) if (b.kind !== 'plate' && b.bottom > cap.top - 12 && b.top < cap.bottom && !(b.text || '').startsWith('cap')) note(`caption too close to ${b.text || b.id}`, t);
    }
    return { frames, maxCenterError: maxC, problems: [...problems].map(([m, t]) => `${m} @${t.toFixed(2)}s`) };
  }, step);
  console.log(JSON.stringify(result, null, 2));
  if (result.problems.length) process.exitCode = 1;
} finally { await browser.close(); closeServer(); }
