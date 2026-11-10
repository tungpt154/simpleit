import {CENTER_X,PLAQUE_X} from './layout.js';
import {W,H,FR,PAL,TX,mk,buildTextures,inkify,stampLayer,drawStamp,fontB,fontT,fontM} from './print.js';
import {makeKit} from './kit.js';
import {drawArt,drawOrn,PH,BACK,BACKGHOST} from './scene.js';
import {segInfo,OV} from './timing.js';
const data=await fetch('content.json').then(r=>r.json());
const cues=await fetch('cues.json').then(r=>r.json());
const REG={beats:Object.fromEntries(data.beats.map(b=>[b.beat,b]))};
for(const b of data.beats)if(!b.kind)PH[b.beat]=Math.max(2,Math.ceil((b.end-b.start)*8));
const cv=document.getElementById('c'),c=cv.getContext('2d');
const allText=Object.values(OV).flatMap(o=>[...o.c.map(x=>x.t||''),...(o.small||[]).map(x=>x.t)]).join(' ');
const chars=data.beats.map(b=>b.text).join(' ')+' '+allText+' ặ ữ ỗ ợ ỷ ẫ → • · = ≠ ⇒ ⚠ Làng Đình Sinh là làng hư cấu Giọng đọc được tạo bằng TTS expand contract backfill zero-downtime schema migration parallel change backward compatibility ALTER TABLE ACCESS EXCLUSIVE table PostgreSQL DEFAULT column';
await document.fonts.load('400 64px Alfa',chars.toUpperCase());
await document.fonts.load('600 44px NotoSerif',chars);
await document.fonts.load('700 52px NotoSerif',chars);
await document.fonts.load('600 40px NotoSansMono',chars+'••••••');
await document.fonts.load('400 40px NotoMath','⇒≠→=');
await document.fonts.load('400 40px NotoSym','⚠✓');
buildTextures();
const clamp=v=>Math.max(0,Math.min(1,v));
const ease=v=>{v=clamp(v);return v*v*(3-2*v);};
const layers=['K','R','Y','G'];
const cache=new Map();
const BACKSET=new Set(BACK);
const NODX=new Set([1,2,3,4,5,6,12,13]);
const REDBEATS=new Set([7,12]),redOf=id=>REDBEATS.has(id);   // ds54: red-seal plate on beat 7 (blue-green deployment) and beat 12 (closing line)
const ghostTmp=mk();

// —— text helpers ——
function lines(text,max,size=46,weight=700,alfa=false,mono=false){
 c.font=alfa?fontT(size):mono?fontM(size,weight):fontB(size,weight);const out=[];
 for(const part of text.split('\n')){let line='';
  for(const word of part.split(/ +/)){const next=line?line+' '+word:word;if(line&&c.measureText(next).width>max){out.push(line);line=word;}else line=next;}
  if(line)out.push(line);}
 return out;
}
function box(x,y,w,h,fill=PAL.slip){c.fillStyle=fill;c.fillRect(x,y,w,h);c.strokeStyle=PAL.K;c.lineWidth=5;c.strokeRect(x,y,w,h);c.lineWidth=1.8;c.strokeRect(x+8,y+8,w-16,h-16);}
function text(t,x,y,size=44,col=PAL.K,weight=700,mono=false){c.font=mono?fontM(size,weight):fontB(size,weight);c.textAlign='center';c.textBaseline='middle';c.fillStyle=col;c.fillText(t,x,y);}

// —— art labels: {text,x,y,size,col,wrap,weight,mono,bounds,owner}; geometry in sheet pixels (dx already applied) ——
function labelLines(l){
 if(!l.wrap)return [l.text];
 const g=lines(l.text,l.wrap,l.size,l.weight||600,false,l.mono),n=g.length;if(n<2)return g;
 // balanced: same number of lines, smallest widest line (no orphan last word)
 c.font=l.mono?fontM(l.size,l.weight||600):fontB(l.size,l.weight||600);
 const w=l.text.split(/ +/),W_=(a,z)=>c.measureText(w.slice(a,z).join(' ')).width,memo=new Map();
 const best=(a,m)=>{const key=a+':'+m;if(memo.has(key))return memo.get(key);let r;
  if(m===1){const x=W_(a,w.length);r=x<=l.wrap?{v:x,cuts:[]}:{v:1e9,cuts:[]};}
  else{r={v:1e9,cuts:[]};for(let z=a+1;z<w.length;z++){const x=W_(a,z);if(x>l.wrap)break;const t=best(z,m-1);const v=Math.max(x,t.v);if(v<r.v)r={v,cuts:[z,...t.cuts]};}}
  memo.set(key,r);return r;};
 const r=best(0,n);if(r.v>=1e9)return g;
 const out=[];let a=0;for(const z of [...r.cuts,w.length]){out.push(w.slice(a,z).join(' '));a=z;}return out;
}
function labelGeom(l){
 const ls=labelLines(l),lh=l.size*1.32;
 c.font=l.mono?fontM(l.size,l.weight||700):fontB(l.size,l.weight||(l.wrap?600:700));
 const w=Math.max(...ls.map(t=>c.measureText(t).width)),h=ls.length*lh-(lh-l.size*1.1);
 return {ls,lh,w,h,box:[l.x-w/2,l.y-h/2,l.x+w/2,l.y+h/2]};
}
function drawLabel(l){const g=labelGeom(l);g.ls.forEach((t,i)=>text(t,l.x,l.y-g.h/2+l.size*.55+i*g.lh,l.size,l.col||PAL.K,l.weight||(l.wrap?600:700),l.mono));}

// —— title plaque (chunk text from overlays.json) ——
const SZ={};for(const o of Object.values(OV))for(const ch of o.c)if(ch.t&&ch.size)SZ[ch.t]=ch.size;   // ds55: per-chunk plaque size (>= 50 px)
function titleLayout(txt,red=false){
 const lines0=txt.split('\n'),alfa=txt===txt.toUpperCase()&&Math.max(...lines0.map(l=>l.length))<=24;
 let sz=SZ[txt]||(red?(alfa?56:50):64);
 if(alfa){c.font=fontT(sz);while(Math.max(...lines0.map(l=>c.measureText(l).width))>705&&sz>44){sz-=2;c.font=fontT(sz);}}
 const ls=lines(txt,705,sz,700,alfa);
 const lh=sz*1.2,h=Math.max(110,ls.length*lh+45),y=275;
 return {size:sz,lh,alfa,ls,h,y};
}
function title(b,info,local){
 if(!info.plaque)return;
 const red=redOf(b.beat),late=b.beat===12,{size,lh,alfa,ls,h,y}=titleLayout(info.plaque,red);
 const t=late?clamp((local-.55)/.3):1; if(t<=0)return;
 c.save();c.globalAlpha=t;c.translate(0,-12*(1-ease((late?local-.55:local-info.t0)/.28)));box(PLAQUE_X,y,800,h,red?PAL.R:PAL.slip);
 if(red){c.strokeStyle=PAL.slip;c.lineWidth=2.2;c.strokeRect(PLAQUE_X+8,y+8,784,h-16);}
 if(!red)drawStamp(c,PLAQUE_X+24,y+20,25,ease((local-info.t0)/.25));
 ls.forEach((l,i)=>{const yy=y+25+lh/2+i*lh;
  if(alfa){c.font=fontT(size);c.textAlign='center';c.textBaseline='middle';c.fillStyle=red?PAL.slip:PAL.K;c.fillText(l,CENTER_X,yy);}
  else text(l,CENTER_X,yy,size,red?PAL.slip:PAL.K);});
 c.restore();
}
function balanced(text,max,size,weight){
 const g=lines(text,max,size,weight);if(g.length!==2)return g;
 const w=text.split(/ +/);c.font=fontB(size,weight);let best=g,bm=Infinity;
 for(let i=1;i<w.length;i++){const a=w.slice(0,i).join(' '),b=w.slice(i).join(' '),wa=c.measureText(a).width,wb=c.measureText(b).width;if(wa<=max&&wb<=max&&Math.max(wa,wb)<bm){bm=Math.max(wa,wb);best=[a,b];}}
 return best;
}
function subtitle(t){const cue=cues.find(s=>t>=s.t0&&t<s.t1);if(!cue)return;
 const ls=balanced(cue.text,704,44,600);box(PLAQUE_X,1300,800,Math.max(110,ls.length*59+32));
 drawStamp(c,PLAQUE_X+20,1330,22);ls.forEach((l,i)=>{c.font=fontB(44,600);c.textAlign='center';c.textBaseline='middle';c.fillStyle=PAL.K;c.fillText(l,CENTER_X,1330+i*59+18);});
}

// —— drawing a phase of a beat ——
const topCache={};
function beatTop(id){if(topCache[id]!==undefined)return topCache[id];const o=OV[id];let m=110;if(o)for(const ch of o.c)if(ch.t)m=Math.max(m,titleLayout(ch.t,redOf(id)).h);return topCache[id]=275+m+14;}
const phaseTime=(id,phase)=>phase/(PH[id]-1)*(REG.beats[id].end-REG.beats[id].start);
function drawPhase(layerCtx,id,phase,dx){
 const b=REG.beats[id],dur=b.end-b.start,lt=phaseTime(id,phase),info=segInfo(id,lt,dur);
 const kit=makeKit(layerCtx,phase);kit.M=(t,s,w=700)=>{c.font=fontB(s,w);return c.measureText(t).width;};
 kit.setOff(dx);kit.stage={...info,lt,dur,beat:id,phase,top:beatTop(id)};
 drawArt(kit,id,phase,phase/(PH[id]-1),kit.stage);
 return kit;
}
let ORN=null;
function ornLayers(){
 if(ORN)return ORN;
 const cs=Object.fromEntries(layers.map(n=>[n,mk()]));
 const kit=makeKit(Object.fromEntries(layers.map(n=>[n,cs[n].getContext('2d')])),0);
 drawOrn(kit);
 layers.forEach((n,i)=>inkify(cs[n],{speck:n==='K'?.18:.36,grain:n==='K'?.1:.26,baren:.18,gx:37*i,gy:19*i}));
 return ORN=cs;
}
const REGS={Y:[2.4,-1.6],R:[-2,2.2],G:[1.6,2.4],K:[0,0]};
function stampOrn(){const o=ornLayers();for(const n of ['Y','G','R','K']){c.globalAlpha=n==='K'?1:.96;stampLayer(c,o[n],1,REGS[n],[5,-4],n==='K'?'source-over':'multiply');}c.globalAlpha=1;}
const dry=Object.fromEntries(layers.map(n=>[n,mk(8,8)]));
const dryCtx=()=>Object.fromEntries(layers.map(n=>[n,dry[n].getContext('2d')]));
function kitBox(kit,spans=true){ // union of every non-background art item and label (sheet pixels, dx applied)
 let bb=[1e9,1e9,-1e9,-1e9];const add=a=>{bb=[Math.min(bb[0],a[0]),Math.min(bb[1],a[1]),Math.max(bb[2],a[2]),Math.max(bb[3],a[3])];};
 for(const it of kit.items)if(it.name!=='ornament')add(it.box);   // ds50: background items (e.g. the bamboo palisade) count for the centre, only the page ornament bands are excluded
 if(spans)for(const [a,b] of kit.spans)add([a+kit.dx,0,b+kit.dx,0]);
 for(const l of kit.labels)add(labelGeom(l).box);
 return bb;
}
const dxCache=new Map();
function stageOf(id,phase){const b=REG.beats[id];return segInfo(id,phaseTime(id,phase),b.end-b.start).seg;}
function dxFor(id,seg){
 const back=BACKSET.has(id)||NODX.has(id),key=back?`${id}`:`${id}:${seg}`;
 if(dxCache.has(key))return dxCache.get(key);
 let l=1e9,r=-1e9;
 for(let ph=0;ph<PH[id];ph++){
  if(!back&&stageOf(id,ph)!==seg)continue;
  const bb=kitBox(drawPhase(dryCtx(),id,ph,0));l=Math.min(l,bb[0]);r=Math.max(r,bb[2]);
 }
 const dx=(back||NODX.has(id))?0:(r<l)?0:Math.round((CENTER_X-(l+r)/2)*2)/2;
 dxCache.set(key,dx);return dx;
}
function blocks(id,phase){
 const seg=stageOf(id,phase),key=id+':'+phase;
 if(cache.has(key))return cache.get(key);
 const cs=Object.fromEntries(layers.map(n=>[n,mk()]));
 const kit=drawPhase(Object.fromEntries(layers.map(n=>[n,cs[n].getContext('2d')])),id,phase,dxFor(id,seg));
 layers.forEach((n,i)=>inkify(cs[n],{speck:n==='K'?.18:.36,grain:n==='K'?.1:.26,baren:.18,gx:37*i,gy:19*i}));
 const holes=[];for(const it of kit.items)if(!it.bg)holes.push(it.box);for(const l of kit.labels){const b=labelGeom(l).box;holes.push([b[0]-6,b[1]-6,b[2]+6,b[3]+6]);}   // ds50: the faint front-sheet ghost is knocked out under EVERY back-sheet element and label, not only boxes
 const res={cs,labels:kit.labels,seg,holes};cache.set(key,res);if(cache.size>5)cache.delete(cache.keys().next().value);
 return res;
}
const STAMP12=[540,1226,50];
const zoomOf=(id,p)=>id===1?1+.03*ease(p):1;
// One printed sheet at beat-local time `local`. flip fixes the pose when the sheet is one face of the paper wash.
function sheet(b,local,flip){
 const id=b.beat,dur=b.end-b.start,p0=clamp(local/dur),back=BACKSET.has(id);
 const phase=Math.min(PH[id]-1,Math.floor(p0*(PH[id]-1)));
 const info=segInfo(id,phaseTime(id,phase),dur);
 c.drawImage(back?TX.paperBack:TX.paper,0,0);
 const {cs,labels,holes}=blocks(id,phase);
 if(back){const g=ghostTmp.getContext('2d');g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='copy';g.save();g.translate(CENTER_X,0);g.scale(-1,1);g.translate(-CENTER_X,0);g.drawImage(blocks(BACKGHOST,PH[BACKGHOST]-1).cs.K,0,0);g.restore();g.globalCompositeOperation='destination-out';g.fillStyle='#000';for(const h of holes)g.fillRect(h[0]-8,h[1]-8,h[2]-h[0]+16,h[3]-h[1]+16);}   // ds52: the faint front-sheet ghost is removed (QA m5)
 c.save();c.beginPath();c.rect(FR.x0+6,FR.y0+6,FR.x1-FR.x0-12,FR.y1-FR.y0-12);c.clip();
 const z=flip?1:zoomOf(id,p0);
 c.translate(CENTER_X,960);c.scale(z,z);c.translate(-CENTER_X,-960);
 const reRev=!(back&&info.seg>0);   // back-sheet diagram stays printed when the plaque chunk changes; only the first chunk of a beat prints in
 const r=flip||!reRev?1:ease((local-info.t0)/.32);const reg={Y:[2.4,-1.6],R:[-2,2.2],G:[1.6,2.4],K:[0,0]};
 for(const n of ['Y','G','R','K']){c.globalAlpha=n==='K'?1:.96;stampLayer(c,cs[n],r,reg[n],[5,-4],n==='K'?'source-over':'multiply');}
 c.globalAlpha=1;
 {const la=flip||!reRev?1:ease((local-info.t0-.16)/.24);if(la>0){c.globalAlpha=la;labels.forEach(drawLabel);c.globalAlpha=1;}}
 if(id===12&&(local>.2||flip)){drawStamp(c,STAMP12[0],STAMP12[1],STAMP12[2],flip?1:ease((local-.2)/.3),{seed:11});}
 c.restore();
 c.save();c.beginPath();c.rect(FR.x0+6,FR.y0+6,FR.x1-FR.x0-12,FR.y1-FR.y0-12);c.clip();stampOrn();c.restore();
 c.strokeStyle=PAL.K;c.lineWidth=8;c.strokeRect(FR.x0,FR.y0,FR.x1-FR.x0,FR.y1-FR.y0);c.lineWidth=2.6;c.strokeRect(FR.x0+14,FR.y0+14,FR.x1-FR.x0-28,FR.y1-FR.y0-28);
 title(b,{...info,t0:flip?-9:info.t0},flip?1:local);
}
const B=n=>data.beats.find(b=>b.beat===n);
const FLIPS=[7,12].map(n=>({a:B(n).start-.24,z:B(n).start+.24,from:B(n-1),to:B(n)}));
function flipFrame(F,t){
 const u=clamp((t-F.a)/(F.z-F.a));
 const b=u<.5?F.from:F.to;sheet(b,u<.5?b.end-b.start-.01:.24,true);
 c.save();c.globalAlpha=1-Math.abs(2*u-1);c.fillStyle=PAL.slip;c.fillRect(0,0,W,H);c.restore();
}
window.DUR=data.total;
window.EV=data.beats.map(b=>({t:b.start,type:b.beat===7?'mo':'paper',beat:b.beat}));
window.render=t=>{
 c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-over';c.globalAlpha=1;
 const b=data.beats.find(b=>t>=b.start&&t<b.end)||data.beats.at(-1);
 const F=FLIPS.find(F=>t>=F.a&&t<F.z);
 if(b.kind==='outro'){
  c.drawImage(TX.paper,0,0);
  c.save();c.beginPath();c.rect(FR.x0+6,FR.y0+6,FR.x1-FR.x0-12,FR.y1-FR.y0-12);c.clip();stampOrn();c.restore();
  c.strokeStyle=PAL.K;c.lineWidth=8;c.strokeRect(FR.x0,FR.y0,FR.x1-FR.x0,FR.y1-FR.y0);c.lineWidth=2.6;c.strokeRect(FR.x0+14,FR.y0+14,FR.x1-FR.x0-28,FR.y1-FR.y0-28);
  drawStamp(c,CENTER_X,640,170,ease((t-b.start)/.3));
  const k=ease((t-b.start-.1)/.4);c.globalAlpha=k;box(PLAQUE_X,820,800,300);
  text('Làng Đình Sinh là làng hư cấu',CENTER_X,920,44);text('Giọng đọc được tạo bằng TTS',CENTER_X,1020,44);c.globalAlpha=1;
 }else if(F)flipFrame(F,t);
 else sheet(b,t-b.start);
 subtitle(t);
};
window.TEXTS=t=>{const b=data.beats.find(b=>t>=b.start&&t<b.end);if(!b||b.kind==='outro')return [];const dur=b.end-b.start,i=segInfo(b.beat,t-b.start,dur);return i.plaque?[{id:'beat-'+b.beat+'-'+i.seg,text:i.plaque,x0:PLAQUE_X,y0:275,x1:PLAQUE_X+800,y1:530}]:[];};
window.SUBLINES=()=>cues.map(s=>({text:s.text,lines:lines(s.text,704,44,600).length}));
window.PLAQUES=()=>{const out=[];for(const b of data.beats){const o=OV[b.beat];if(!o)continue;o.c.forEach((ch,i)=>{if(!ch.t)return;const L=titleLayout(ch.t,redOf(b.beat));c.font=L.alfa?fontT(L.size):fontB(L.size,700);out.push({beat:b.beat,seg:i,text:ch.t,lines:L.ls.length,maxw:Math.round(Math.max(...L.ls.map(l=>c.measureText(l).width))),h:L.h});});}return out;};
window.LAYOUT=()=>{
 const out=[];
 const flat=(it,acc=[])=>{acc.push(it);it.kids.forEach(k=>flat(k,acc));return acc;};
 for(const b of data.beats){
  if(b.kind==='outro')continue;const id=b.beat,dur=b.end-b.start;
  for(let phase=0;phase<PH[id];phase++){
   const pp=phase/(PH[id]-1),info=segInfo(id,phaseTime(id,phase),dur),dx=dxFor(id,info.seg);
   const kit=drawPhase(dryCtx(),id,phase,dx);
   const z=zoomOf(id,pp),zs=bx=>[CENTER_X+(bx[0]-CENTER_X)*z,960+(bx[1]-960)*z,CENTER_X+(bx[2]-CENTER_X)*z,960+(bx[3]-960)*z];
   const tl=info.plaque?titleLayout(info.plaque,redOf(id)):{y:275,h:110};
   const bb=kitBox(kit),bb2=kitBox(kit,false);
   out.push({beat:id,phase,p:pp,seg:info.seg,pad:0,dx,bbox:zs(bb),bboxArt:zs(bb2),viol:kit.violations,red:kit.redUsed||0,
    items:kit.items.map(it=>({name:it.name,bg:!!it.bg,box:zs(it.box),kids:flat(it).slice(1).map(k=>({name:k.name,box:zs(k.box)}))})),
    labels:kit.labels.map(l=>{const g=labelGeom(l);return {text:l.text,owner:l.owner,size:l.size,mono:!!l.mono,bounds:l.bounds?zs(l.bounds):null,box:zs(g.box)};}),
    title:[PLAQUE_X,tl.y,PLAQUE_X+800,tl.y+tl.h],sub:[PLAQUE_X,1300,PLAQUE_X+800,1300+Math.max(110,59*2+32)]});
  }
 }
 return out;
};
window.READY=true;
