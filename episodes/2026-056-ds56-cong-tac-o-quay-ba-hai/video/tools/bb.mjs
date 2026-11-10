// debug: node tools/bb.mjs <beat> [phase...]  prints seg, dx, bbox and items for LAYOUT frames
import {openDemo,closeServer} from '/Users/tungpt/lemo-opuscar/core/render/page.mjs';
const here=new URL('..',import.meta.url).pathname;
const [beat,...ph]=process.argv.slice(2).map(Number);
const {browser,page}=await openDemo(here,{w:1080,h:1920});
try{
 const fr=(await page.evaluate(()=>window.LAYOUT())).filter(f=>f.beat===beat&&(!ph.length||ph.includes(f.phase)));
 for(const f of fr){console.log(`beat ${f.beat} ph ${f.phase} seg ${f.seg} dx ${f.dx} bboxArt ${f.bboxArt.map(Math.round)} centre ${((f.bboxArt[0]+f.bboxArt[2])/2).toFixed(1)}`);
  for(const it of f.items)if(!it.bg)console.log('   ',it.name,it.box.map(Math.round).join(','));
  for(const l of f.labels)console.log('    label',l.text,l.box.map(Math.round).join(','));}
}finally{await browser.close();closeServer();}
