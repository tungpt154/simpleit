import { renderFilm, setData, buildEvents, subs, dur, textsAt, moving } from './film.js';
const g = document.getElementById('c').getContext('2d');
await Promise.all(['400 40px Newsreader', '500 40px Newsreader', 'italic 500 40px Newsreader', '400 40px "Patrick Hand"', '400 30px "IBM Plex Mono"', '500 30px "IBM Plex Mono"']
  .map(f => document.fonts.load(f, 'Aàảãạăằẳẵặâầẩẫậđêềểễệôồổỗộơờởỡợưừửữựíìỉĩịúùủũụýỳỷỹỵ0123456789≠×·²⁶≈')));
const tl = await (await fetch('timeline.json')).json();
const on = await (await fetch('onscreen.json')).json();
setData(tl, on);
window.DUR = dur();
window.EV = buildEvents();
window.SUBS = subs();
const Q = new URLSearchParams(location.search);
window.render = t => renderFilm(g, t, { nosub: Q.has('nosub'), nopen: Q.has('nopen') });
window.TEXTS = t => textsAt(g, t);
window.MOVING = moving;
window.READY = true;
