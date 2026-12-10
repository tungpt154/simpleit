import path from 'node:path';
import { pathToFileURL } from 'node:url';

const [video, library] = process.argv.slice(2);
const { openDemo, closeServer } = await import(pathToFileURL(path.join(library, 'core/render/page.mjs')));
const { browser, page } = await openDemo(video, { w: 1080, h: 1920, gl: false });
try {
  const result = await page.evaluate(() => {
    const problems = new Set();
    let maximumCenterError = 0;
    const frames = Math.round(window.DUR * 24);
    for (let frame = 0; frame < frames; frame++) {
      const boxes = window.inspectLayout(frame / 24);
      const text = boxes.filter(box => box.kind === 'text');
      for (const box of boxes) {
        const coordinates = [box.left, box.right, box.top, box.bottom];
        if (!coordinates.every(Number.isFinite) ||
            box.left < 179 || box.right > 901 || box.top < 250 || box.bottom > 1440) {
          problems.add(`out of safe zone: ${box.text ?? box.kind} (frame ${frame})`);
        }
        if (box.kind === 'text') continue;
        const delta = Math.abs((box.left + box.right) / 2 - 540);
        maximumCenterError = Math.max(maximumCenterError, delta);
        if (delta > 1) problems.add(`center: ${box.kind} (frame ${frame})`);
      }
      for (let i = 0; i < text.length; i++) {
        for (const other of text.slice(i + 1)) {
          const line = text[i];
          if (line.left < other.right && other.left < line.right &&
              line.top < other.bottom && other.top < line.bottom) {
            problems.add(`text overlap: ${line.text} / ${other.text} (frame ${frame})`);
          }
        }
      }
      if (problems.size > 8) break;
    }
    return { frames, maximumCenterError, problems: [...problems] };
  });
  console.log(JSON.stringify(result, null, 2));
  if (result.problems.length) process.exitCode = 1;
} finally {
  await browser.close();
  closeServer();
}
