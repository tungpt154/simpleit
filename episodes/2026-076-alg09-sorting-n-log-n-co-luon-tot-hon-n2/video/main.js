import { renderFilm, setData, buildEvents, subs, dur, textsAt, moving } from './film.js';
const g = document.getElementById('c').getContext('2d');
const SAMPLE = 'Aàảãạăằẳẵặâầẩẫậđêềểễệôồổỗộơờởỡợưừửữựíìỉĩịúùủũụýỳỷỹỵ0123456789≈≤²·→“”…';
await Promise.all(['400 40px Archivo', '500 40px Archivo', '600 40px Archivo', '700 40px Archivo', '800 40px Archivo', '400 30px "IBM Plex Mono"', '500 30px "IBM Plex Mono"']
  .map(f => document.fonts.load(f, SAMPLE)));
await document.fonts.ready;
const tl = await (await fetch('timeline.json')).json();
const on = await (await fetch('onscreen.json')).json();
setData(tl, on);
window.DUR = dur();
window.EV = buildEvents();
window.SUBS = subs();
const Q = new URLSearchParams(location.search);
window.render = t => renderFilm(g, t, { nosub: Q.has('nosub') });
window.TEXTS = t => textsAt(g, t);
window.MOVING = moving;
window.READY = true;
