// Kiểm bố cục theo khung: chữ nằm trong vùng an toàn / khung V, chữ không chồng nhau, cỡ chữ tối thiểu, tâm x=540, đáy cửa sổ ≤ 1290 < đỉnh phụ đề.
// node tools/check-layout.mjs <video> [--step 0.25]   (thoát 1 nếu có lỗi)
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const [video, ...rest] = process.argv.slice(2);
const LIB = process.env.LIB || path.join(process.env.HOME, 'lemo-opuscar');
const step = +(rest[rest.indexOf('--step') + 1] || .25);
const { openDemo, closeServer } = await import(pathToFileURL(path.join(LIB, 'core/render/page.mjs')));
const { browser, page } = await openDemo(video, { w: 1080, h: 1920, gl: false });
try {
  const res = await page.evaluate(step => {
    const probs = new Map(); const add = (k, t) => { if (!probs.has(k)) probs.set(k, []); const a = probs.get(k); if (a.length < 6) a.push(+t.toFixed(2)); };
    const times = new Set(); for (let t = 0; t < window.DUR - .02; t += step) times.add(+t.toFixed(3));
    for (const e of window.EV) { times.add(+(e.t + .05).toFixed(3)); times.add(+(e.t + .4).toFixed(3)); }
    const T = [...times].filter(t => t < window.DUR - .01).sort((a, b) => a - b);
    let maxSubCenter = 0, maxSubErr = 0, maxPlateErr = 0, minSize = 1e9, n = 0, minCode = 1e9;
    for (const t of T) {
      window.render(t); n++;
      const stage = document.getElementById('stage');
      const vbox = stage.querySelector('rect[stroke-width="4"]'); const vr = vbox.getBoundingClientRect();
      const texts = [];
      for (const el of stage.querySelectorAll('text')) {
        let op = 1; for (let p = el; p && p.id !== 'stage'; p = p.parentElement) { const o = p.getAttribute && p.getAttribute('opacity'); if (o != null) op *= +o; }
        if (op < .5) continue;
        const s = el.textContent.trim(); if (!s) continue;
        const r = el.getBoundingClientRect(); const ctm = el.getScreenCTM();
        const fs = parseFloat(el.getAttribute('font-size')) * Math.hypot(ctm.a, ctm.b);
        const flag = !!el.closest('[data-flag]'), sub = !!el.closest('[data-sub]'), code = el.hasAttribute('data-code'), world = !!el.closest('[data-world]');
        const cy = (r.top + r.bottom) / 2, hh = Math.min(r.height, fs * 1.0) / 2;     // hộp chữ chặt (bỏ khoảng ascent/descent thừa)
        let box = { l: r.left, r: r.right, t: cy - hh, b: cy + hh };
        if (world) {   // chỉ phần nhìn thấy trong khung V (clipPath)
          const il = Math.max(box.l, vr.left), ir = Math.min(box.r, vr.right), it = Math.max(box.t, vr.top), ib = Math.min(box.b, vr.bottom);
          if (ir <= il || ib <= it) continue;
          const full = (box.r - box.l) * (box.b - box.t), vis = (ir - il) * (ib - it);
          if (vis < full * .985) add(`chữ trong sơ đồ bị cắt bởi khung V: ${s}`, t);
          box = { l: il, r: ir, t: it, b: ib };
        }
        texts.push({ s, ...box, fs, sub, flag, code, world, digit: /^[0-9]+$/.test(s) });
      }
      for (const x of texts) {
        if (x.l < 179 || x.r > 901) add(`ngoài x 180–900: ${x.s}`, t);
        if (x.world && (x.l < vr.left + 8 || x.r > vr.right - 8 || x.t < vr.top + 8 || x.b > vr.bottom - 8)) add(`chữ trong sơ đồ sát mép khung V (<8 px): ${x.s}`, t);
        if (!x.digit) { minSize = Math.min(minSize, x.fs); if (x.fs < 29.5 && !x.sub) add(`chữ < 30 px (${x.fs.toFixed(1)}): ${x.s}`, t); }
        if (x.code) minCode = Math.min(minCode, x.fs);
        if (x.sub && !x.digit && x.t < 1310) add(`phụ đề cao hơn y 1310: ${x.s}`, t);
        if (x.sub && !x.digit && x.fs < 34) add(`phụ đề < 34 px: ${x.s}`, t);
        if (x.flag && x.b > 1470) add(`cờ Ví dụ giả định thấp hơn y 1470: ${x.s}`, t);
        if (x.b > 1442 && x.sub) add(`phụ đề thấp hơn y 1440: ${x.s}`, t);
        if (!x.sub && !x.flag && x.b > 1290.5) add(`chữ ngoài khung dưới y 1290: ${x.s}`, t);
      }
      for (let i = 0; i < texts.length; i++) for (let j = i + 1; j < texts.length; j++) {
        const a = texts[i], b = texts[j], pad = 1;
        if (a.l - pad < b.r && b.l - pad < a.r && a.t - pad < b.b && b.t - pad < a.b) {
          if (a.digit || b.digit) continue;
          add(`chữ chồng nhau: "${a.s}" / "${b.s}"`, t);
        }
      }
      // khung V và cửa sổ code: đáy ≤ 1290; phụ đề (nếu có) ≥ 1310
      if (vr.bottom > 1290.5) add('đáy khung V > 1290', t);
      const sub = stage.querySelector('[data-sub]');
      if (sub) {
        let op = 1; for (let p = sub; p && p.id !== 'stage'; p = p.parentElement) { const o = p.getAttribute && p.getAttribute('opacity'); if (o != null) op *= +o; }
        const bodies = [...sub.querySelectorAll('path')].filter(p => p.getAttribute('fill') === '#FFFBF3');
        if (bodies.length && op > .95) { const r = bodies[0].getBoundingClientRect(); const e = Math.abs((r.left + r.right) / 2 - 540); maxSubErr = Math.max(maxSubErr, e); if (e > 1.2) add('tâm phiếu phụ đề lệch > 1px', t); if (r.top < 1310) add('phiếu phụ đề cao hơn y 1310', t); }
      }
      const vc = Math.abs((vr.left + vr.right) / 2 - 540); if (vc > 1.2) add('tâm khung V lệch', t);
      const pan = [...stage.querySelectorAll('rect')].find(r => r.getAttribute('rx') === null && false);
    }
    return { frames: n, minSize, minCode, maxSubErr, problems: [...probs].map(([k, v]) => `${k}  @ ${v.join(', ')}`) };
  }, step);
  console.log(JSON.stringify(res, null, 1));
  if (res.problems.length) process.exitCode = 1;
} finally { await browser.close(); closeServer(); }
