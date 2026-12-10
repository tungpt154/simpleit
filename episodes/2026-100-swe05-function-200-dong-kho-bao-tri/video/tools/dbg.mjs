import path from 'node:path'; import { pathToFileURL } from 'node:url';
const LIB = process.env.HOME + '/lemo-opuscar';
const { openDemo, closeServer } = await import(pathToFileURL(path.join(LIB, 'core/render/page.mjs')));
const { browser, page } = await openDemo(process.argv[2], { w: 1080, h: 1920, gl: false });
const r = await page.evaluate(t => { window.render(t); const out = []; for (const el of document.querySelectorAll('#stage text')) { const r = el.getBoundingClientRect(); if (r.bottom > 100) out.push([el.textContent, Math.round(r.top), Math.round(r.bottom), !!el.closest('[data-world]')]); } const v = document.querySelector('rect[stroke-width="4"]').getBoundingClientRect(); return { v: [v.top, v.bottom], out }; }, +process.argv[3]);
console.log(JSON.stringify(r)); await browser.close(); closeServer();
