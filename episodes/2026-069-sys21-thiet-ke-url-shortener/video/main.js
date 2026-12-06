import { renderFilm, setTimeline, setTexts, buildEvents, subs, dur, REC } from './film.js';
const g = document.getElementById('c').getContext('2d');
await Promise.all([400, 500, 600, 700].flatMap(w => [`${w} 40px Inter`, `${w} 40px InterTight`, `${w} 40px JBMono`]).map(f => document.fonts.load(f, 'Aàảãạăằẳẵặâầẩẫậđêềểễệôồổỗộơờởỡợưừửữự0123456789→≈–·')));
setTimeline(await (await fetch('timeline.json')).json());
setTexts(await (await fetch('text.vi.json')).json(), await (await fetch('onscreen.json')).json());
window.DUR = dur();
window.EV = buildEvents();
window.SUBS = subs();
const Q = new URLSearchParams(location.search);
window.render = t => renderFilm(g, t, { nosub: Q.has('nosub') });
window.layoutAt = t => { REC.on = true; REC.list = []; renderFilm(g, t, { nosub: Q.has('nosub') }); REC.on = false; return REC.list; };   // tools/check-layout.mjs
window.READY = true;
