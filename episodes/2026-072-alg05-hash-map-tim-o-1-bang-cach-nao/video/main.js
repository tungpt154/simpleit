import { renderFilm, setData, buildEvents, subs, dur, textsAt, moving } from './film.js';
const g = document.getElementById('c').getContext('2d');
const SAMPLE = 'Aàảãạăằẳẵặâầẩẫậđêềểễệôồổỗộơờởỡợưừửữựíìỉĩịúùủũụýỳỷỹỵ0123456789≠→·…⋮“”–';
await Promise.all(['400 40px Inter', '500 40px Inter', '600 40px Inter', '700 40px Inter', '800 40px Inter', 'italic 700 40px Inter', '400 40px "Patrick Hand"', '400 30px "IBM Plex Mono"', '500 30px "IBM Plex Mono"', '400 30px "Noto Sans Math"']
  .map(f => document.fonts.load(f, SAMPLE)));
await document.fonts.ready;
const tl = await (await fetch('timeline.json')).json();
const on = await (await fetch('onscreen.json')).json();
setData(tl, on);
window.DUR = dur();
window.EV = buildEvents();
window.SUBS = subs();
const Q = new URLSearchParams(location.search);
window.render = t => renderFilm(g, t, { nosub: Q.has('nosub'), nosmear: Q.has('nosmear') });
window.TEXTS = t => textsAt(g, t);
window.MOVING = moving;
window.READY = true;
