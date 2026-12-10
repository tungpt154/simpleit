const { build } = await import('./src/film.js');
const VI = 'ĐđÀàÁáẢảÃãẠạĂăẰằẮắẲẳẴẵẶặÂâẦầẤấẨẩẪẫẬậÈèÉéẺẻẼẽẸẹÊêỀềẾếỂểỄễỆệÌìÍíỈỉĨĩỊịÒòÓóỎỏÕõỌọÔôỒồỐốỔổỖỗỘộƠơỜờỚớỞởỠỡỢợÙùÚúỦủŨũỤụƯưỪừỨứỬửỮữỰựỲỳÝýỶỷỸỹỴỵ·→';
await Promise.all([[600, 'Inter'], [500, 'Inter'], [500, 'JetBrains'], [600, 'Fredoka'], [500, 'Fredoka']].map(([w, f]) => document.fonts.load(`${w} 40px ${f}`, VI + '0123456789 +=:()')));
const T = await (await fetch('timeline.json')).json();
const F = await build(T, document.getElementById('stage'), document.getElementById('ov'));
window.F = F; window.DUR = F.dur; window.EV = F.ev;
window.render = t => F.render(t);
window.READY = true;
