// Visual centre of the figures only: union of every non-background item and label (the ground line and the night sky are background and would hide an off-centre drawing).
// node tools/centre.mjs  -> per beat.seg min/max centre over all phases, flags |centre-540| > TOL (default 4 px)
import {openDemo,closeServer} from '/Users/tungpt/lemo-opuscar/core/render/page.mjs';
const here=new URL('..',import.meta.url).pathname,TOL=+(process.argv[2]||4);
const {browser,page}=await openDemo(here,{w:1080,h:1920,warnings:true});
try{
 const fr=await page.evaluate(()=>window.LAYOUT());const m=new Map();
 for(const f of fr){let b=[1e9,-1e9];
  for(const it of f.items)if(!it.bg){b=[Math.min(b[0],it.box[0]),Math.max(b[1],it.box[2])];}
  for(const l of f.labels){b=[Math.min(b[0],l.box[0]),Math.max(b[1],l.box[2])];}
  const key=f.beat+'.'+f.seg,e=m.get(key)||{c:[],l:1e9,r:-1e9};e.c.push((b[0]+b[1])/2);e.l=Math.min(e.l,b[0]);e.r=Math.max(e.r,b[1]);m.set(key,e);}
 let n=0;
 for(const [k,e] of m){const lo=Math.min(...e.c),hi=Math.max(...e.c),bad=Math.abs(lo-540)>TOL||Math.abs(hi-540)>TOL||e.r>900.5||e.l<179.5;if(bad)n++;
  console.log(`${bad?'!!':'  '} ${k.padEnd(5)} x ${e.l.toFixed(0)}–${e.r.toFixed(0)}  centre ${lo.toFixed(1)}…${hi.toFixed(1)}`);}
 console.log('flagged',n);
}finally{await browser.close();closeServer();}
