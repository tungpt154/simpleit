// Per beat/stage: art-group extents (incl. background items except the page ornament) and centre; flags centre off 540 by >1 px or right edge > 900 / left < 180.
import {openDemo,closeServer} from '/Users/tungpt/lemo-opuscar/core/render/page.mjs';
const here=new URL('..',import.meta.url).pathname;
const {browser,page}=await openDemo(here,{w:1080,h:1920,warnings:true});
try{
 const fr=await page.evaluate(()=>window.LAYOUT());
 const m=new Map();
 for(const f of fr){
  let b=[1e9,1e9,-1e9,-1e9];const add=a=>{b=[Math.min(b[0],a[0]),Math.min(b[1],a[1]),Math.max(b[2],a[2]),Math.max(b[3],a[3])];};
  for(const it of f.items)if(it.name!=='ornament'&&it.name!=='rez')add(it.box);
  for(const l of f.labels)add(l.box);
  const key=f.beat+'.'+f.seg,e=m.get(key)||{l:1e9,r:-1e9,c:[]};e.l=Math.min(e.l,b[0]);e.r=Math.max(e.r,b[2]);e.c.push((b[0]+b[2])/2);m.set(key,e);
 }
 let n=0;
 for(const [k,e] of m){const cmin=Math.min(...e.c),cmax=Math.max(...e.c);const bad=(Math.abs(cmin-540)>1.01||Math.abs(cmax-540)>1.01)||e.r>900.5||e.l<179.5;
  console.log(`${bad?'!!':'  '} beat.seg ${k.padEnd(5)} x ${e.l.toFixed(0)}–${e.r.toFixed(0)} centre ${cmin.toFixed(1)}…${cmax.toFixed(1)}`);if(bad)n++;}
 console.log('flagged',n);process.exitCode=n?1:0;
}finally{await browser.close();closeServer();}
