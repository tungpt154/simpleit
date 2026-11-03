import {openDemo,closeServer} from '/Users/tungpt/lemo-opuscar/core/render/page.mjs';
import fs from 'node:fs';
const here=new URL('..',import.meta.url).pathname;
const {browser,page}=await openDemo(here,{w:1080,h:1920,warnings:true});
try{
 const subs=await page.evaluate(()=>window.SUBLINES());
 const bad=subs.filter(s=>s.lines>2);
 const cues=JSON.parse(fs.readFileSync(new URL('../cues.json',import.meta.url)));
 const short=cues.filter(s=>s.t1-s.t0<1.199);
 const overlaps=cues.filter((s,i)=>i&&s.t0<cues[i-1].t1-.001);
 const data=JSON.parse(fs.readFileSync(new URL('../content.json',import.meta.url)));
 for(const b of data.beats){await page.evaluate(t=>window.render(t),b.start+.5);}
 const report={caption_count:cues.length,more_than_two_lines:bad,under_1_2s:short,overlaps,rendered_beats:data.beats.length,duration:data.total};
 fs.writeFileSync(new URL('../../exports/layout-check.json',import.meta.url),JSON.stringify(report,null,2));
 console.log(JSON.stringify(report,null,2));
 if(bad.length||short.length||overlaps.length)process.exitCode=1;
}finally{await browser.close();closeServer();}
