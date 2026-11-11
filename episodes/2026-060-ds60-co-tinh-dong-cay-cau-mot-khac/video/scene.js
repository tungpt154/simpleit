import {ell,q,LW,LT} from './kit.js';
import {topBand,bottomBands,sun,cloud} from './common.js';
import {PAL} from './print.js';
import {put,node,dashRect,userI,crossI,loopArrows} from './props.js';
import {arr,stall,hourglass} from './props54.js';
import {kinhLup,dashed,tamLe} from './props56.js';
import {song,bong,ease,icoBua,nha} from './props58.js';
import {cuonLenh} from './props58.js';
import {cauTre,tamChan,dauHoi,xRed,tickFade,congXom,bieuDo,bienDau,PICS,mapXom,icoDo,icoDut,icoCauGach,icoSoi,icoNha,icoCho,canhBao,tickI,gear,hom,chia,diemCanh} from './props60.js';

// ds60. Beats 1-7 and 12-13 are the front sheet (day prints); 8-11 are the back sheet (diagrams). Beat 14 is the outro (drawn by main.js).
export const PH=Object.fromEntries(Array.from({length:14},(_,i)=>[i+1,25]));
export const BACK=[8,9,10,11];
export const BACKGHOST=7;
export const NOREV={1:[1]};   // chunks that continue the picture instead of printing it in again
const clamp=v=>Math.max(0,Math.min(1,v));
const lerp=(a,b,t)=>a+(b-a)*t;
const CX=540;
const T=(k,name,fn,o)=>k.tag(name,fn,o);

export function drawArt(k,id,phase,p,st){
 const dx=k.dx;k.setOff(0);
 k.tag('ornament',()=>{topBand(k);bottomBands(k);},{bg:true});
 k.setOff(dx);
 k.noRed=BACK.includes(id);
 SC[id](k,p,st);
}
const person=(k,who,x,by,s,dir=1,opt={})=>T(k,`person:${who}@${Math.round(x)}`,()=>put(k,who,x,by,s,dir,opt));
// ground line of a front scene: a background item that fixes the art group at x 183..897 (centre 540)
const gnd=(k,y=1160)=>T(k,'gnd',()=>k.stroke([[183,y],[897,y]],6),{bg:true});
// an invisible reservation that keeps the art group centred on x = 540 (bg item: not part of overlap checks)
const rez=(k,y)=>T(k,'rez',()=>k.reserve(180,y,900,y),{bg:true});
function smalls(k,st,ys,size=44,wrap=720){(st.small||[]).forEach((t,i)=>k.label(t,CX,ys[i]??ys[ys.length-1],size,{weight:600,wrap}));}
const arrowK=(k,pts,o={})=>arr(k,pts,{fill:'K',w:8,hl:28,hw:16,...o});
function nodeT(k,name,x,y,w,h,fill,inner){
 T(k,'node:'+name,()=>{if(fill==='R')k.accent=true;node(k,x,y,w,h,fill);k.accent=false;if(inner)inner();});
}
// a row of figures left to right, gaps[i] px between figure i and i+1; the whole row is centred on x = 540 (extents measured with k.probe).
// item = [who, s, dir, opt] for a cast figure (opt.extra(kk,x) adds drawing to the same tag), or {draw:(k,x)=>..., name} for any drawing made around its own x.
function placeRow(k,items,gaps,by,x0=CX){
 const D=items.map(it=>{
  if(!Array.isArray(it))return {name:it.name||'grp',draw:it.draw};
  const [w,s,d,o]=it,{extra,...oo}=o||{};
  const base=(kk,x)=>(w==='danNonLa'?put(kk,w,x,by,s,d,{noLetter:true,...oo}):put(kk,w,x,by,s,d,oo));
  return {name:`person:${w}`,draw:extra?(kk,x)=>{base(kk,x);extra(kk,x);}:base};
 });
 const ext=D.map(d=>{const b=k.probe(kk=>d.draw(kk,0));return [-b[0],b[2]];});
 const tot=ext.reduce((a,[l,r])=>a+l+r,0)+gaps.reduce((a,b)=>a+b,0);
 let cur=x0-tot/2;const xs=[];
 D.forEach((d,i)=>{const x=cur+ext[i][0];xs.push(x);cur+=ext[i][0]+ext[i][1]+(gaps[i]??0);T(k,`${d.name}@${Math.round(x)}`,()=>d.draw(k,x));});
 return xs;
}
// three "murmur" dots above a head (the village talks among itself); hat top of the crowd figures is ≈ 430·s above the feet
const murmur=(by,s)=>(kk,x)=>[-16,0,16].forEach(d=>kk.dot('K',x+d,by-445*s-14,4.4));
const SC={};
const BY=1150;
// the board with its red label "ĐÓNG" (variable text t1_sign); owner = the tag it is drawn in
function chan(k,owner,x,by,o={}){
 const t=tamChan(k,x,by,o);
 k.label('ĐÓNG',t.cx,t.cy,46,{owner,bounds:[t.cx-t.w/2+10,t.cy-t.h/2+10,t.cx+t.w/2-10,t.cy+t.h/2-10],col:PAL.R,weight:700});
 return t;
}
// 2×2 grid of the four reminder pictures, centres (405|675, 690|960), s .72
const GRID=[[405,690],[675,690],[405,960],[675,960]];
// ═════════════════════════ FRONT ═════════════════════════
// 1 · hook: market day, the bamboo bridge to xóm Chài is whole; cụ Bá strokes his beard; two men set the "ĐÓNG" board on the bridge; the crowd murmurs
SC[1]=(k,p,st)=>{
 const seg=st.seg;
 gnd(k);
 T(k,'cau',()=>{
  song(k,183,897,775,845);
  cauTre(k,CX,725,560);
  if(seg>=1){
   chan(k,'cau',CX,725);
   put(k,'danNonLa',346,725,.4,1,{noLetter:true});put(k,'danQuaiThao',734,725,.4,-1);
  }
 });
 placeRow(k,[['danQuaiThao',.42,1,seg>=1?{extra:murmur(BY,.42)}:{}],['cuBa',.68,1,{stroke:st.phase%3}],['danNonLa',.42,-1,seg>=1?{extra:murmur(BY,.42)}:{}],['danQuaiThao',.42,-1,seg>=1?{extra:murmur(BY,.42)}:{}]],[64,64,58],BY);
};
// 2 · five xóm on a map; then the four old rules as four pictures (giờ hẹn · ống thăm · cầu dao · cách bán khi đường đứt)
SC[2]=(k,p,st)=>{
 if(st.seg===0)T(k,'ban-do',()=>mapXom(k,CX,790,{carts:st.phase}));
 else{const i=st.seg-1;T(k,'hinh-'+i,()=>PICS[i](k,CX,830,1.62,st.phase));}
};
// 3 · none of the rules ever ran for real: four faded pictures with a question mark; then the bridge broken in the middle of market day (ds08 reminder)
SC[3]=(k,p,st)=>{
 if(st.seg===0){
  GRID.forEach(([x,y],i)=>T(k,'hinh-'+i,()=>{PICS[i](k,x,y,.72,st.phase);dauHoi(k,x+82,y-84,64);}));
 }else{
  gnd(k);
  T(k,'cau-gay',()=>{song(k,183,897,775,845);cauTre(k,CX,725,520,{broken:true});});
  placeRow(k,[['danNonLa',.42,1],['danQuaiThao',.42,1],{name:'quay-vang',draw:(kk,x)=>{stall(kk,x,BY,{w:150,h:150,tone:'new',goods:false});bienDau(kk,x+112,BY-200,64,56,BY);}},['danQuaiThao',.42,-1],['danNonLa',.42,-1]],[34,64,64,34],BY);
 }
};
// 4 · cụ Bá picks a day and tells all five xóm; thầy Phúc draws the normal line; cụ Bá points at it and draws the guess as a dashed line
SC[4]=(k,p,st)=>{
 const e=st.lt-st.t0;
 gnd(k);
 if(st.seg===0){
  T(k,'person:camLon',()=>{put(k,'camLon',300,BY,.9,1,{noLetter:true});cuonLenh(k,300+116*.9+24,BY-244*.9-6,104,-.35);});
  const lit=Math.min(4,Math.floor(e/.5));
  T(k,'bon-cong',()=>[[640,900],[800,900],[640,1110],[800,1110]].forEach(([x,y],i)=>congXom(k,x,y,110,i<lit)));
 }else if(st.seg===1){
  person(k,'thayPhuc',293,BY,.95,1);
  T(k,'bang-dem',()=>bieuDo(k,474,640,854,1070,{legs:true,level:.45,progress:clamp(e/1.6)}));
 }else{
  T(k,'bang-dem',()=>bieuDo(k,230,640,610,1070,{legs:true,level:.45,progress:.55,dash:true}));
  person(k,'cuBa',814,BY,.78,-1,{point:true});
 }
};
// 5 · only one bridge, only one khắc: the map with the Chài road dark; the measuring line with the red line drawn first; anh Tuần beside the board, ông Kình across the bridge
SC[5]=(k,p,st)=>{
 if(st.seg===0)T(k,'ban-do',()=>mapXom(k,CX,790,{dark:true}));
 else if(st.seg===1){
  T(k,'ban-do',()=>mapXom(k,CX,650,{s:.5,dark:true}));
  T(k,'duong-do',()=>bieuDo(k,330,810,750,1100,{level:.3,progress:1,red:.82}));
 }else{
  gnd(k);
  placeRow(k,[['anhTuan',.8,1],{name:'tam-chan',draw:(kk,x)=>{const t=tamChan(kk,x,BY,{w:230,h:104,rail:100});kk.label('ĐÓNG',t.cx,t.cy,46,{owner:'tam-chan@'+Math.round(x),bounds:[t.cx-t.w/2+10,t.cy-t.h/2+10,t.cx+t.w/2-10,t.cy+t.h/2-10],col:PAL.R,weight:700});}},['ongKinh',.8,-1]],[20,20],BY);
 }
};
// 6 · the bridge is shut: three of the four old rules hold (ticks), the ống thăm one fails (red cross); the measuring line hits the red line; anh Tuần lifts the board
SC[6]=(k,p,st)=>{
 const e=st.lt-st.t0;
 if(st.seg===0){
  const tk=[[0,.95],[2,1.73],[3,2.31]];
  GRID.forEach(([x0,y],i)=>T(k,'hinh-'+i,()=>{const x=x0-1;
   PICS[i](k,x,y,.72,st.phase);
   if(tk.some(([ix,t])=>ix===i&&e>=t))tickI(k,x+84,y-84,26);
  }));
 }else if(st.seg===1){
  T(k,'hinh-ong-tham',()=>{PICS[1](k,374,740,.85,st.phase);xRed(k,374+104,740-104,34);});
  T(k,'quay-ua',()=>{
   stall(k,752,880,{w:150,h:130,tone:'new',goods:false});
   [562,594,626].forEach((x,i)=>bong(k,x,880,.3,1,['basket','stick','bucket'][i],st.phase+i));
  });
  T(k,'duong-do',()=>bieuDo(k,300,935,780,1125,{level:.3,progress:1,dip:[.5,.8],red:.82}));
 }else{
  gnd(k);
  placeRow(k,[['anhTuan',.82,1],{name:'tam-chan',draw:(kk,x)=>{const t=tamChan(kk,x,BY,{w:230,h:104,lift:46});kk.label('ĐÓNG',t.cx,t.cy,46,{owner:'tam-chan@'+Math.round(x),bounds:[t.cx-t.w/2+10,t.cy-t.h/2+10,t.cx+t.w/2-10,t.cy+t.h/2-10],col:PAL.R,weight:700});}},
   {name:'hang-nguoi',draw:(kk,x)=>[0,1,2,3].forEach(i=>bong(kk,x-90+i*60,BY,.3,1,['basket','stick','bucket','hoe'][i],st.phase+i))}],[30,50],BY);
 }
};
// 7 · the village writes the fault down and mends it; the price: effort and a real risk (customers wait longer)
SC[7]=(k,p,st)=>{
 gnd(k);
 if(st.seg===0){
  placeRow(k,[['ongLanh',.66,1],
   {name:'bang-luat',draw:(kk,x)=>{kk.rect(x-6,BY-110,x+6,BY,'Y',{w:LT});tamLe(kk,x,BY-210,170,180);kk.rect(x+22,BY-250,x+74,BY-200,'G',{w:LT,sharp:true});}},
   ['danNonLa',.66,-1,{extra:(kk,x)=>icoBua(kk,x-92*.66-4,BY-178*.66-2,.9)}]],[40,40],BY);
 }else{
  placeRow(k,[{name:'dong-ho-cat',draw:(kk,x)=>hourglass(kk,x,BY-120,56,100,.55)},['danNonLa',.5,1,{brow:1.6}],['danQuaiThao',.5,1],['danNonLa',.5,1,{brow:1.6}],{name:'quay',draw:(kk,x)=>stall(kk,x,BY,{w:160,h:160,tone:'new'})}],[46,40,40,60],BY);
 }
};

for(const n of [3,4,5,6,7]){const f=SC[n];SC[n]=(k,p,st)=>{f(k,p,st);smalls(k,st,[1232]);};}

// 12 · closing line: the same place as the hook, the bridge open, people crossing both ways; the board leans on the railing on the bank
SC[12]=(k,p,st)=>{
 gnd(k);
 T(k,'sun',()=>sun(k,820,590,30,st.phase%3));
 T(k,'may',()=>cloud(k,262,596,.42));
 T(k,'cau',()=>{
  song(k,183,897,885,955);
  cauTre(k,CX,835,520);
  put(k,'danNonLa',410,835,.38,1,{noLetter:true});put(k,'danQuaiThao',540,835,.38,-1);put(k,'danNonLa',668,835,.38,-1,{noLetter:true});
 });
 T(k,'tam-chan',()=>chan(k,'tam-chan',330,BY,{w:210,h:104,rail:115}));
};

// 13 · looking back at three prints, then the whole market meeting, people coming from all five xóm
SC[13]=(k,p,st)=>{
 const e=st.lt-st.t0;
 if(st.seg===0){
  rez(k,900);
  const X=[290,540,790],Y0=600,Y1=900,show=i=>e>=i*.42;
  X.forEach((x,i)=>T(k,'o-tranh-'+i,()=>{
   k.rect(x-110,Y0,x+110,Y1,null,{w:LW-1});k.rect(x-100,Y0+10,x+100,Y1-10,null,{w:2.4});
   if(!show(i))return;
   if(i===0){diemCanh(k,x+46,Y1-30,.34);put(k,'camLon',x-46,Y1-30,.44,1);}
   if(i===1){hom(k,x,Y1-34,.62);[0,1,2].forEach(j=>chia(k,x-58+j*58,Y0+64,.6,0,j));}
   if(i===2){stall(k,x-50,Y1-30,{w:84,h:92,tone:'old'});stall(k,x+54,Y1-30,{w:84,h:92,tone:'new'});put(k,'thayPhuc',x+4,Y1-22,.3,-1);}
  }));
 }else{
  rez(k,1120);
  T(k,'toan-canh',()=>mapXom(k,CX,800,{market:true,crowd:st.phase}));
 }
};

// ═════════════════════════ BACK ═════════════════════════
// 8 · chaos engineering: the map as five blocks; the Chài road crossed; a dashed ring (controlled); ⚠ not smashing at random
const BLK={cho:[540,790],gom:[280,610],che:[800,610],lua:[280,980],chai:[800,980]};
SC[8]=(k,p,st)=>{
 rez(k,1100);
 const sub=st.small[0],warn=st.small[1];
 if(sub)k.label(sub,CX,445,44,{weight:600});
 const bw=170,bh=100;
 const ico={cho:icoCho,gom:icoNha,che:icoNha,lua:icoNha,chai:icoNha};
 for(const n of Object.keys(BLK)){const [x,y]=BLK[n];nodeT(k,n,x,y,bw,bh,'G',()=>ico[n](k,x,y+2,n==='cho'?.9:.9));}
 const lk={gom:[[480,722],[352,678]],che:[[600,722],[728,678]],lua:[[480,858],[352,912]]};
 for(const n of Object.keys(lk))T(k,'link-'+n,()=>k.stroke(lk[n],LT+3,{taper:[0,0]}));
 T(k,'link-chai',()=>{
  k.stroke([[600,858],[728,912]],LT+3,{taper:[0,0]});
  k.stroke([[650,872],[678,898]],LT+3,{taper:[.05,.05]});k.stroke([[678,872],[650,898]],LT+3,{taper:[.05,.05]});
  if(st.seg>=1)dashed(k,ell(664,885,31,25,26).concat([ell(664,885,31,25,26)[0]]),LT,2);
 });
 if(warn){
  const tw=k.M(warn,44,600),gap=18,tri=56,tot=tri+gap+tw,x0=CX-tot/2+1.1;
  T(k,'canh-bao',()=>canhBao(k,x0+tri/2,1232,26));
  k.label(warn,x0+tri+gap+tw/2,1232,44,{weight:600});
 }
};
// 9 · four steps, one under the other (steady state · hypothesis · the incident · find where the hypothesis was wrong)
const ROW9=[540,715,890,1065];
SC[9]=(k,p,st)=>{
 rez(k,1150);
 const L1=['steady state','hypothesis','sự cố giống thật','tìm chỗ giả thuyết'],L2=['số đo bình thường','giả thuyết','(vd. mạng bị cắt)','sai'];
 const ICO=[icoDo,icoDut,icoCauGach,icoSoi];
 ROW9.forEach((y,i)=>{
  if(st.seg<i+1){T(k,'khe-'+i,()=>dashRect(k,188,y-70,892,y+70,18,12,LT+1));return;}
  nodeT(k,'hang'+i,CX,y,704,140,i===3?'R':'G');
  T(k,'ico-'+i,()=>ICO[i](k,330,y+2,40));
  const o={owner:'node:hang'+i,bounds:[198,y-62,882,y+62]};
  k.label(String(i+1),238,y,52,{...o,weight:700});
  if(i<3){k.label(L1[i],650,y-23,38,{...o,mono:i<2,weight:700});k.label(L2[i],650,y+23,36,{...o,weight:600});}
  else{k.label(L1[3],650,y-23,38,{...o,weight:700});k.label(L2[3],650,y+23,40,{...o,weight:700});}
 });
 ROW9.slice(0,3).forEach((y,i)=>{if(st.seg>=i+2)T(k,'down-'+i,()=>k.stroke([[CX,y+80],[CX,y+96]],LT+3,{taper:[0,0]}));});
};
// 10 · blast radius: the five blocks in a row, a ring on one of them; stop line and the way back; the loop; trust grows
const X10=[250,385,520,655,790];
SC[10]=(k,p,st)=>{
 rez(k,1110);
 const Y=650,bw=88,bh=80,XC=816;
 const names=['gom','che','cho','lua','chai'];
 T(k,'vong-do',()=>{k.accent=true;k.shape(ell(XC,Y,82,72,30),'R',{w:LT});k.accent=false;k.shape(ell(XC,Y,70,60,30),null,{w:LT});});
 names.forEach((n,i)=>{const x=227.5+i*(XC-227.5)/4;nodeT(k,n,x,Y,bw,bh,'G',()=>{(n==='cho'?icoCho:icoNha)(k,x,Y+2,.56);if(n==='cho'&&st.seg>=3)tickI(k,x,Y+2,20);});});
 const [note,la,lb,lc]=st.small;
 if(st.seg>=1){
  T(k,'vach-dung',()=>k.stroke([[300,775],[780,775]],LT+3,{taper:[.05,.05]}));
  T(k,'ar-lui',()=>arrowK(k,[[750,825],[330,825]],{w:7,hl:24,hw:14}));
 }
 if(note)k.label(note,CX,925,36,{weight:600,wrap:640});
 if(st.seg>=2)T(k,'vong-lap',()=>loopArrows(k,CX,1058,40));
 [la,lb,lc].forEach((t,i)=>{if(t)k.label(t,CX,1150+i*54,40,{weight:600});});
};
// 11 · unlike the village: left (front sheet) one day then stop; right: one trial, the ✓ fades as the system changes, then trials again and automatic
SC[11]=(k,p,st)=>{
 const y0=470,y1=1090,e=st.lt-st.t0;
 T(k,'khung-lang',()=>{k.rect(184,y0,510,y1,null,{w:LW-1});k.rect(194,y0+10,500,y1-10,null,{w:2.4});
  T(k,'node',()=>{k.rect(232,560,462,690,null,{w:LW-2});k.rect(242,570,452,680,null,{w:LT});});
  T(k,'o-lich',()=>{k.rect(297,745,397,845,null,{w:LW-2});k.rect(297,745,397,775,'G',{w:LT,sharp:true});});
  T(k,'cau-mo',()=>{k.stroke(q([252,985],[347,880],[442,985],10),LT+3);k.stroke([[252,985],[442,985]],LT+1);});
 });
 k.label('ĐÓNG',347,625,46,{owner:'khung-lang',bounds:[242,570,452,680],weight:700});
 T(k,'vach',()=>k.stroke([[540,y0+20],[540,y1-20]],LT+1,{taper:[0,0]}));
 T(k,'khung-he',()=>{k.rect(570,y0,896,y1,null,{w:LW-1});k.rect(580,y0+10,886,y1-10,null,{w:2.4});
  if(st.seg>=1)T(k,'truc-thoi-gian',()=>{
   k.stroke([[596,800],[870,800]],LT+2,{taper:[0,.2]});
   tickFade(k,620,800,22,st.seg>=1?1:.5);
   gear(k,676,800,20);
   tickFade(k,732,800,22,.5);
   gear(k,788,800,20);
   tickFade(k,844,800,22,st.seg>=2?1:.25);
   if(st.seg>=2)loopArrows(k,844,930,32);
  });
 });
 smalls(k,st,[1230],44);
};

{const f=SC[13];SC[13]=(k,p,st)=>{f(k,p,st);smalls(k,st,[1232]);};}   // 13: the small line "Hết mùa 2"
