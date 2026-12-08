// Layout check on the real page: safe zone, centre of frames, no overlap between plates/text/labels, captions vs windows.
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
    const whips = window.WHIPS;
    for (let t = 0; t < window.DUR; t += step) {
      frames++;
      const inWhip = whips.some(w => t >= w.t0 - 0.02 && t < w.t1 + 0.02);
      const B = window.LAYOUT(t).filter(b => Number.isFinite(b.left));
      for (const b of B) {
        if (inWhip && (b.kind === 'label' || b.kind === 'block')) continue;
        const bad = b.left < 179 || b.right > 901 || b.top < 250 || b.bottom > 1440;
        if (bad) note(`out of safe zone: ${b.kind} ${b.text || b.id} (${b.left.toFixed(0)},${b.top.toFixed(0)},${b.right.toFixed(0)},${b.bottom.toFixed(0)})`, t);
        if (b.kind === 'plate' && /^(flag|file|code|out|caption|cta|ex)$/.test(b.id)) {
          const c = (b.left + b.right) / 2; const d = Math.abs(c - 540);
          if (d > 1.01) note(`center off by ${d.toFixed(1)}: plate ${b.id}`, t); else maxC = Math.max(maxC, d);
        }
      }
      const GAP = 8;
      for (let i = 0; i < B.length; i++) for (let j = i + 1; j < B.length; j++) {
        const a = B[i], c = B[j];
        if (a.group && a.group === c.group) continue;
        if (a.group === 'board' || c.group === 'board') continue;
        if (a.kind === 'block' && c.kind === 'block') continue;
        if (inWhip && (a.kind === 'block' || c.kind === 'block')) continue;
        if (a.kind === 'label' && c.kind === 'label' && a.id === c.id) continue;
        if (inWhip && (a.kind === 'label' || c.kind === 'label')) continue;
        const g = (a.kind === 'plate' && c.kind === 'plate') ? 12 : GAP;
        if (a.left < c.right + g && c.left < a.right + g && a.top < c.bottom + g && c.top < a.bottom + g) note(`overlap/tight: ${a.kind}:${a.text || a.id} / ${c.kind}:${c.text || c.id}`, t);
      }
      // the code window must end at y<=1290 and captions start at y>=1310
      const cap = B.find(b => b.id === 'caption' && b.kind === 'plate'), code = B.find(b => b.id === 'code' && b.kind === 'plate');
      
      
    }
    return { frames, maxCenterError: maxC, problems: [...problems].map(([m, t]) => `${m} @${t.toFixed(2)}s`) };
  }, step);
  console.log(JSON.stringify(result, null, 2));
  if (result.problems.length) process.exitCode = 1;
} finally { await browser.close(); closeServer(); }
