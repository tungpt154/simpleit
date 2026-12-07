// measure-center.mjs — chụp frame render ở 1080×1920 (không phụ đề + có phụ đề) và ghi hộp chữ căn giữa → out/measure/*.png + boxes.json
// Rồi: python3 tools/measure-center.py  đo TÂM NÉT MỰC trên ảnh (độc lập với hộp bao tính trong mã vẽ).
import path from 'path'; import fs from 'fs'; import { fileURLToPath } from 'url';
const LIB = process.env.LIB || path.join(process.env.HOME, 'lemo-opuscar');
const { openDemo, closeServer } = await import(path.join(LIB, 'core/render/page.mjs'));
const HERE = path.dirname(fileURLToPath(import.meta.url)), DIR = path.resolve(HERE, '..'), OUT = path.join(DIR, 'out', 'measure'); fs.mkdirSync(OUT, { recursive: true });
const TIMES = (process.argv.slice(2).length ? process.argv.slice(2) : '2.0 8.6 12.6 13.6 17.5 21.8 25.0 28.5 31.6 34.5 37.2 39.9 43.0 45.8 48.0 51.5 55.5 60.5 62.5 64.3 67.0 69.3 73.6 77.0 79.8 80.8'.split(' ')).map(Number);
const boxes = {};
for (const sub of [0, 1]) {
  const { browser, page } = await openDemo(DIR, { w: 1080, h: 1920, q: sub ? '' : 'nosub=1', gl: false });
  for (const t of TIMES) {
    boxes[t] = await page.evaluate(t => window.layoutAt(t), t);
    await page.evaluate(t => window.render(t), t);
    await page.screenshot({ path: path.join(OUT, `${sub ? 'sub' : 'nosub'}_${t}.png`), type: 'png' });
  }
  await browser.close();
}
fs.writeFileSync(path.join(OUT, 'boxes.json'), JSON.stringify(boxes)); closeServer(); console.log('ok', TIMES.length, 'frames');
