// node tools/items.mjs <beat> [seg]  -> items/labels (non-background) of the LAST phase of every stage
import {openDemo,closeServer} from '/Users/tungpt/lemo-opuscar/core/render/page.mjs';
const here=new URL('..',import.meta.url).pathname;
const [beat,seg]=process.argv.slice(2).map(Number);
const {browser,page}=await openDemo(here,{w:1080,h:1920});
try{
 const fr=(await page.evaluate(()=>window.LAYOUT())).filter(f=>f.beat===beat&&(isNaN(seg)||f.seg===seg));
 const last=new Map();for(const f of fr)last.set(f.seg,f);
 for(const [s,f] of last){console.log(`beat ${beat} seg ${s} (phase ${f.phase})`);
  for(const it of f.items)if(!it.bg)console.log('   ',it.name.padEnd(22),it.box.map(Math.round).join(','));
  for(const l of f.labels)console.log('    label',JSON.stringify(l.text.slice(0,30)),l.box.map(Math.round).join(','));}
}finally{await browser.close();closeServer();}
