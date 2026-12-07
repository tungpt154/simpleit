// "Check the lettering" (STYLE §10): ký tự thiếu glyph trong mọi chuỗi in phải RỖNG; đo độ rộng mực mỗi chuỗi ở cỡ dùng thật khi có --widths
import fs from 'fs'; import { missing, textWidth } from '../font.js';
const S = JSON.parse(fs.readFileSync(new URL('../strings.vi.json', import.meta.url)));
const bad = new Set(); for (const v of Object.values(S)) for (const l of [].concat(v)) for (const c of missing(l)) bad.add(c);
console.log('thiếu glyph:', JSON.stringify([...bad])); process.exit(bad.size ? 1 : 0);
