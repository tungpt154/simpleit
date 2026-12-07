import { renderFilm, setData, dur, subs } from './film.js';
const g = document.getElementById('c').getContext('2d');
await Promise.all([400, 500, 600, 700, 800].flatMap(w => [`${w} 40px InterTight`, `${w} 40px PlexMono`]).map(f => document.fonts.load(f, 'Aàảãạăằẳẵặâầẩẫậđêềểễệôồổỗộơờởỡợưừửữự0123456789✓✗→·')));
const J = u => fetch(u).then(r => r.json());
setData(await J('timeline.json'), await J('onscreen.json'), await J('strings.vi.json'));
window.DUR = dur(); window.SUBS = subs();
const Q = new URLSearchParams(location.search);
window.render = t => renderFilm(g, t, { nosub: Q.has('nosub'), flat: Q.has('flat') });
window.READY = true;
