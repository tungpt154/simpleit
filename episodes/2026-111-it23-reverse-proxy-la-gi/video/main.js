const { build } = await import('./film.js');
await Promise.all(['900 40px InterTight', '600 40px InterTight', '800 40px InterTight', '500 30px JBMono', '600 30px JBMono'].map(f => document.fonts.load(f, 'Aàảãạăằẳẵặâầẩẫậđêềểễệôồổỗộơờởỡợưừửữự0123456789→·')));
const TLJ = await (await fetch('timeline.json')).json();
const F = await build(TLJ);
const ctx = document.getElementById('c').getContext('2d');
window.F = F; window.DUR = F.dur; window.EV = F.ev; window.SUBS = F.subs;
window.render = t => F.render(ctx, t);
window.READY = true;
