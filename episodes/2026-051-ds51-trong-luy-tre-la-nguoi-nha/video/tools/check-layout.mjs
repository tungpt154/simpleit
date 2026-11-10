// Layout gate: subtitle line count / cue timing / overlap (text) + bounding-box collisions between every picture element, label,
// title plate and subtitle plate, for every beat and every drawing phase (window.LAYOUT() in main.js; boxes are in sheet pixels).
// Violations:  overlap = boxes intersect and neither contains the other (contained label/part allowed if it keeps INSIDE px of margin);
//              tight   = clear gap smaller than GAP px between two separate elements;
//              zone    = element leaves the art zone (safe zone: left 120, right 960, below the title plate, above the subtitle plate).
import {openDemo,closeServer} from '/Users/tungpt/lemo-opuscar/core/render/page.mjs';
import fs from 'node:fs';
const here=new URL('..',import.meta.url).pathname;
const CONN=/^(link|down|ar)/;   // connectors/arrows touch the node they join on purpose; overlaps are still reported
const GAP=12,INSIDE=16,ZONE={x0:120,x1:960,y1:1288},TITLE_GAP=12;
const inter=(a,b)=>Math.min(a[2],b[2])-Math.max(a[0],b[0])>0&&Math.min(a[3],b[3])-Math.max(a[1],b[1])>0;
const gap=(a,b)=>{const dx=Math.max(a[0]-b[2],b[0]-a[2],0),dy=Math.max(a[1]-b[3],b[1]-a[3],0);return Math.hypot(dx,dy);};
const inside=(a,b,m=0)=>a[0]>=b[0]+m&&a[1]>=b[1]+m&&a[2]<=b[2]-m&&a[3]<=b[3]-m;   // a inside b
const r=b=>b.map(v=>Math.round(v));
const {browser,page}=await openDemo(here,{w:1080,h:1920,warnings:true});
try{
 const subs=await page.evaluate(()=>window.SUBLINES());
 const bad=subs.filter(s=>s.lines>2);
 for(const s of subs)if(s.broken&&s.broken.length)console.log(`[subtitle] phrase split across lines: ${s.broken.join(', ')} in "${s.text}"`);
 const cues=JSON.parse(fs.readFileSync(new URL('../cues.json',import.meta.url)));
 const short=cues.filter(s=>s.t1-s.t0<1.199);
 const overlaps=cues.filter((s,i)=>i&&s.t0<cues[i-1].t1-.001);
 const data=JSON.parse(fs.readFileSync(new URL('../content.json',import.meta.url)));
 for(const b of data.beats){await page.evaluate(t=>window.render(t),b.start+.5);}
 const frames=await page.evaluate(()=>window.LAYOUT());
 const plaques=await page.evaluate(()=>window.PLAQUES());
 const badPlaque=plaques.filter(p=>p.maxw>705||p.lines>3);
 for(const p of badPlaque)console.log(`[plaque] beat ${p.beat} seg ${p.seg} "${p.text}" width ${p.maxw} lines ${p.lines}`);
 const issues=new Map();
 const note=(f,kind,msg)=>{const key=`${kind}|beat ${f.beat}|${msg}`;const e=issues.get(key)||{kind,beat:f.beat,msg,phases:[]};e.phases.push(f.phase);issues.set(key,e);};
 for(const f of frames){
  if((f.title[0]+f.title[2])/2!==540||(f.sub[0]+f.sub[2])/2!==540)note(f,'centering','plaque axis differs from frame centre 540');
  const cx=(f.bboxArt[0]+f.bboxArt[2])/2;   // art only, WITHOUT the reservation spans that keep dx stable (spans can hide an off-centre drawing)
  if(Math.abs(cx-540)>1.01)note(f,'centering',`art group centre x=${cx.toFixed(1)} (bbox ${r(f.bboxArt)}) is not 540`);
  if(f.viol&&f.viol.length)note(f,'red',`red ink outside the single accent on a back sheet: ${[...new Set(f.viol)].join(', ')}`);
  // Row centring: every horizontal band of figures (items whose y-ranges overlap) must itself be centred on x=540 (±1px).
  // Catches zig-zag diagrams where only the whole-scene bbox (or the red node) was centred. Connectors/arrows and bg are included.
  {
   const rb=[];
   for(const it of f.items)if(!it.bg)rb.push({id:it.name,box:it.box});
   for(const l of f.labels){
    const inOwn=f.items.some(it=>!it.bg&&it.box[0]-1<=l.box[0]&&it.box[2]+1>=l.box[2]&&it.box[1]-1<=l.box[1]&&it.box[3]+1>=l.box[3]);
    if(!inOwn)rb.push({id:`label “${l.text.slice(0,24)}”`,box:l.box});
   }
   rb.sort((a,b)=>a.box[1]-b.box[1]);
   const rows=[];
   for(const e of rb){const row=rows.find(r=>e.box[1]<r.y1-4&&e.box[3]>r.y0+4);if(row){row.items.push(e);row.y0=Math.min(row.y0,e.box[1]);row.y1=Math.max(row.y1,e.box[3]);}else rows.push({y0:e.box[1],y1:e.box[3],items:[e]});}
   for(let i=0;i<rows.length;i++)for(let j=i+1;j<rows.length;j++)if(rows[i]&&rows[j]&&rows[j].y0<rows[i].y1-4&&rows[j].y1>rows[i].y0+4){rows[i].items.push(...rows[j].items);rows[i].y1=Math.max(rows[i].y1,rows[j].y1);rows[j]=null;}
   if(f.beat>=6&&f.beat<=11)for(const r of rows.filter(Boolean)){
    const x0=Math.min(...r.items.map(e=>e.box[0])),x1=Math.max(...r.items.map(e=>e.box[2])),c=(x0+x1)/2;
    if(Math.abs(c-540)>1.01)note(f,'row-centre',`row y ${Math.round(r.y0)}-${Math.round(r.y1)} [${r.items.map(e=>e.id).join(', ').slice(0,90)}] x ${Math.round(x0)}-${Math.round(x1)} centre ${c.toFixed(1)} != 540`);
    if(x1>900.5)note(f,'right-zone',`row y ${Math.round(r.y0)}-${Math.round(r.y1)} reaches x=${Math.round(x1)} (>900, right-hand UI)`);
   }
  }
  const els=[];   // {id,box,kind,kids}
  for(const it of f.items)if(!it.bg)els.push({id:it.name,box:it.box,kids:it.kids,kind:'art'});
  f.labels.forEach(l=>els.push({id:`label “${l.text}”`,owner:l.owner,bounds:l.bounds,box:l.box,kids:[],kind:'label'}));
  for(const it of f.items)if(it.bg&&it.name!=='ornament'){   // ds50: background items (palisade, night ground...) must also stay in the art zone and are part of the centring above
   if(it.box[0]<ZONE.x0||it.box[2]>ZONE.x1)note(f,'zone',`background ${it.name} ${r(it.box)} leaves art zone x ${ZONE.x0}-${ZONE.x1}`);
   if(it.box[2]>900.5&&it.name!=='night')note(f,'right-zone',`background ${it.name} reaches x=${Math.round(it.box[2])} (>900)`);
  }
  const fixed=[{id:'title plate',box:f.title},{id:'subtitle plate',box:f.sub}];
  for(const e of els){
   if(e.kind==='label'&&e.bounds&&!inside(e.box,e.bounds,16))note(f,'containment',`${e.id} leaves its own printed box`);
   if(e.kind==='label')for(const bg of f.items.filter(it=>it.bg&&it.name==='warehouse background'))if(inter(e.box,bg.box))note(f,'overlap',`${e.id} crosses warehouse background`);
   if(e.box[0]<ZONE.x0+(f.pad||0)||e.box[2]>ZONE.x1-(f.pad||0)||e.box[3]>ZONE.y1||e.box[1]<f.title[3]+TITLE_GAP)note(f,'zone',`${e.id} ${r(e.box)} leaves art zone (x ${ZONE.x0}-${ZONE.x1}, y ${Math.round(f.title[3]+TITLE_GAP)}-${ZONE.y1})`);
  }
  for(let i=0;i<els.length;i++){
   for(const o of fixed){if(inter(els[i].box,o.box))note(f,'overlap',`${els[i].id} ${r(els[i].box)} x ${o.id} ${r(o.box)}`);}
   for(let j=i+1;j<els.length;j++){
    const A=els[i],B=els[j];let c=[A,B];
    if(A.kind==='label'&&B.kind==='label'){if(inter(A.box,B.box))note(f,'overlap',`${A.id} x ${B.id}`);continue;}
    const [lab,art]=A.kind==='label'?[A,B]:B.kind==='label'?[B,A]:[null,null];
    if(lab&&lab.owner===art.id)continue; // numeric identity intentionally printed inside its ring marker
    if(lab&&inside(lab.box,art.box,INSIDE)){   // text printed on a page: must also avoid the page's own parts (seal, strokes...)
     for(const k of art.kids)if(!['page','node','pubpage'].includes(k.name)&&inter(lab.box,k.box))note(f,'overlap',`${lab.id} ${r(lab.box)} x ${art.id}/${k.name} ${r(k.box)}`);
     continue;}
    if(inter(A.box,B.box)){
     if(A.kind==='art'&&B.kind==='art'&&(inside(A.box,B.box,INSIDE)||inside(B.box,A.box,INSIDE)))continue;
     note(f,'overlap',`${A.id} ${r(A.box)} x ${B.id} ${r(B.box)}`);
    }else if(gap(A.box,B.box)<GAP&&!(CONN.test(A.id)||CONN.test(B.id)))note(f,'tight',`${A.id} ${r(A.box)} ~ ${B.id} ${r(B.box)} gap ${gap(A.box,B.box).toFixed(1)}px`);
   }
  }
 }
 const list=[...issues.values()].map(e=>({...e,phases:e.phases.length>=16?'all':e.phases.join(',')}));
 const errors=list.filter(e=>e.kind!=='tight'),warns=list.filter(e=>e.kind==='tight');
 const report={caption_count:cues.length,more_than_two_lines:bad,under_1_2s:short,overlaps,rendered_beats:data.beats.length,duration:data.total,
  layout_frames_checked:frames.length,layout_params:{GAP,INSIDE,ZONE,TITLE_GAP},layout_errors:errors,layout_tight:warns,plaques_checked:plaques.length,plaque_overflow:badPlaque,
  center_tolerance_px:1};
 fs.writeFileSync(new URL('../../exports/layout-check.json',import.meta.url),JSON.stringify(report,null,2));
 for(const e of [...errors,...warns])console.log(`[${e.kind}] beat ${e.beat} phases ${e.phases}: ${e.msg}`);
 console.log(`captions ${cues.length}; >2 lines ${bad.length}; <1.2s ${short.length}; cue overlaps ${overlaps.length}; layout frames ${frames.length}; layout errors ${errors.length}; tight ${warns.length}`);
 if(bad.length||short.length||overlaps.length||errors.length||warns.length||badPlaque.length)process.exitCode=1;
}finally{await browser.close();closeServer();}
