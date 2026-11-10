import {ell,q,LW,LT} from './kit.js';
import {topBand,bottomBands,arrow,sun} from './common.js';
import {put,sack,soOpen,tableSo,paperSlip,userI,dashRect,clockI,node,kho3,threadBand} from './props.js';
import {slice} from './props52.js';
import {stall,quayS,canDia,quaCanCu,tamDem,soHai,miniQ,miniQuay,cellI,hourglass,hoiI,bongLoi,ringRR,arrow2,xom} from './props53.js';
import {CH} from './timing.js';

export const PH=Object.fromEntries(Array.from({length:12},(_,i)=>[i+1,25]));
export const BACK=[6,7,8,9,10];
const clamp=v=>Math.max(0,Math.min(1,v));
const lerp=(a,b,t)=>a+(b-a)*t;
const ease=v=>{v=clamp(v);return v*v*(3-2*v);};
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
function nodeL(k,name,x,y,w,h,fill,label,size=44,o={}){
 T(k,'node:'+name,()=>{
  if(fill==='R')k.accent=true;
  node(k,x,y,w,h,fill,!!o.solid);
  k.accent=false;
  if(o.inner)o.inner();
 });
 if(label)k.label(label,x,y+(o.ly||0),size,{owner:'node:'+name,bounds:o.bounds===null?null:[x-w/2+10,y-h/2+10,x+w/2-10,y+h/2-10],mono:!!o.mono,col:o.col,weight:o.weight});
}
function smalls(k,st,ys){(st.small||[]).forEach((t,i)=>k.label(t,CX,ys[i]??ys[ys.length-1],40,{weight:600,wrap:720}));}
const SC={};

// ═════════════════════════ the five stalls (beats 1 and 3b) ═════════════════════════
const QX=i=>CX+(i-2)*138;     // pitch 138 with stalls drawn at 0.95: a tilted footprint is ~125 wide (hand-cut outlines wobble 2-3 px per phase), so the gap between neighbours stays ≥ 12 px
const TILT=.24;               // ≈ 13.8°: the same angle at all five stalls
function row5(k,by,tilt,hint,wf){
 for(let i=0;i<5;i++)T(k,'quay'+i,()=>stall(k,QX(i),by,i,{s:.95,tilt,hint,wf}));
}
// ═════════════════════════ FRONT ═════════════════════════
// 1 · hook: morning (five weights lowered onto five pans at the same time, Cam runs along the front), then afternoon (all five pans tilt by the same angle)
SC[1]=(k,p,st)=>{
 const aft=st.seg>=1,by=950;
 T(k,'troi',()=>{ if(aft)sun(k,640,640,24,st.phase,14); else sun(k,470,560,24,st.phase,14); });
 const wf=aft?1:ease((st.f-.15)/.45);
 T(k,'dat',()=>{k.stroke([[220,1102],[860,1102]],6);});
 row5(k,by,aft?TILT:0,false,wf);
 if(!aft){const f=clamp(st.f);person(k,'camLon',lerp(290,790,f),1232,.3,1);}
};
// 2 · the đình yard (2a), then the village seen from above (2b); both halves are symmetric about x = 540
SC[2]=(k,p,st)=>{
 if(st.seg===0){
  const by=1130,S=.49,SC_=.7,G=14;
  const row=[['ongSanh',S,1,108,156],['baThom',S,1,150,132],['cuBa',SC_,1,121,105],['ongKinh',S,-1,132,132],['baTo',S,-1,103,100]];
  const tot=row.reduce((a,[,s,,l,r])=>a+(l+r)*s,0)+G*(row.length-1);let x=CX-tot/2;
  row.forEach(([who,s,dir,l,r])=>{x+=l*s;person(k,who,x,by,s,dir,who==='cuBa'?{scroll:true}:{});x+=r*s+G;});
  T(k,'dat',()=>{k.stroke([[190,by+26],[890,by+26]],6);});
  return;
 }
 const yA=st.top+112,yM=yA+260,yB=yM+260,f=clamp(st.f);
 const spots=[[CX,yM,0],[330,yA,2],[750,yA,4],[330,yB,1],[750,yB,3]];   // Chợ, Chè (top left), Lụa (top right), Gốm (bottom left), Chài (bottom right): the order the flags go up
 const fl=i=>ease(f*5.2-i*.8);
 spots.forEach(([x,y,kind],i)=>T(k,'xom'+kind,()=>xom(k,x,y,kind,fl(i))));
 const links=[[[430,yA+70],[442,yM-110],1],[[650,yA+70],[638,yM-110],2],[[444,yM+70],[430,yB-108],3],[[636,yM+70],[650,yB-108],4]];
 links.forEach(([a,b,i])=>{if(fl(i)>.4)T(k,'link'+i,()=>threadBand(k,a,b,0,2.6));});
};
// 3 · Bà Hai counts on her fingers beside a big tilted scale (3a), then the five stalls again with the tilt marked in thin red (3b)
SC[3]=(k,p,st)=>{
 if(st.seg===0){
  person(k,'baHai',390,1150,1.0,1);
  T(k,'quay-to',()=>stall(k,720,985,0,{s:1.7,tilt:TILT}));
  return;
 }
 T(k,'troi',()=>sun(k,640,640,24,st.phase,14));
 T(k,'dat',()=>{k.stroke([[220,1102],[860,1102]],6);});
 row5(k,950,TILT,true);
};
// 4 · one market, one small stall: Cụ Bá points it out (4a); Thầy Phúc takes the pulse of both stalls and writes two columns (4b); the common board beside (4c)
SC[4]=(k,p,st)=>{
 if(st.seg===0){
  person(k,'cuBa',340,1120,.9,1,{stroke:1+(st.phase%2)});
  T(k,'quay-thu',()=>stall(k,690,960,0,{s:1.3,tilt:0,big:100}));
  return;
 }
 const by=950,s=1.1;
 T(k,'quay-thu',()=>stall(k,335,by,0,{s,tilt:0,big:-96}));
 if(st.seg===1){
  T(k,'quay-cu',()=>stall(k,745,by,0,{s,tilt:0,old:true,big:96}));
  person(k,'thayPhuc',540,1040,.58,1);
  const h=clamp(st.f*3)*0+70;
  T(k,'so-hai-cot',()=>soHai(k,540,1180,h,h));
 }else{
  person(k,'thayPhuc',490,1040,.58,1);
  T(k,'tam-dem',()=>tamDem(k,745,1040,1));
 }
};
// 5 · the test stall slips below the old one, Cụ Bá orders it pulled back (5b), the calendar of orders (5c), Thầy Phúc with the two columns (5d)
SC[5]=(k,p,st)=>{
 const s=1.1;
 if(st.seg===0){
  T(k,'quay-thu',()=>stall(k,335,950,0,{s,tilt:TILT,big:-96}));
  person(k,'thayPhuc',560,1040,.58,1);
  T(k,'so-hai-cot',()=>soHai(k,560,1180,40+30*(1-ease(st.f)),100));
 }else if(st.seg===1){
  const f=clamp(st.f);
  person(k,'cuBa',270,1130,.75,1,{scroll:true});
  person(k,'camLon',lerp(435,555,ease(f)),1130,.6,1);
  T(k,'quay-cu',()=>stall(k,750,950,0,{s,tilt:0,old:true,big:96}));
 }else if(st.seg===2){
  const y0=800,xs=[0,1,2,3].map(i=>CX+(i-1.5)*190),n=Math.min(4,1+Math.floor(clamp(st.f*1.3)*4));
  xs.forEach((x,i)=>{
   if(i<n)T(k,'buoc'+i,()=>{paperSlip(k,x,y0,110,80,i);for(let j=0;j<=i;j++)miniQ(k,x-14*i+j*28,y0+72);k.reserve(x-58,y0-42,x+58,y0+92);});
   else T(k,'buoc'+i,()=>dashRect(k,x-55,y0-40,x+55,y0+90,14,10,LT));
  });
  for(let i=0;i<3;i++)if(i+1<n)T(k,'ar-buoc'+i,()=>arrow(k,xs[i]+66,y0,xs[i+1]-66,y0,8,'G'));
  T(k,'ar-thu-ve',()=>{if(n>=4)arrow(k,xs[3],y0+135,xs[0],y0+135,10,'R');else k.reserve(xs[0],y0+125,xs[3],y0+145);});
 }else{
  person(k,'thayPhuc',430,1110,.8,1);
  T(k,'so-hai-cot',()=>soHai(k,730,1000,60,100));
 }
};
// ═════════════════════════ BACK ═════════════════════════
// the 5 x 3 grid of users: cells 110, gap 15, x 235–845; y0 is the top. Reserve box x 200–880 (symmetric, big enough for the shrinking ring and the labels)
const GX=235,CELL=110,GAP=15,GW=5*CELL+4*GAP,GH=3*CELL+2*GAP;
function grid(k,y0,name='luoi',extra,pad=34){
 T(k,name,()=>{
  k.reserve(200,y0-pad,880,y0+GH+34);
  for(let r=0;r<3;r++)for(let c=0;c<5;c++)if(!(r===0&&c===4))cellI(k,GX+c*(CELL+GAP),y0+r*(CELL+GAP),CELL,'ctl');
  cellI(k,GX+4*(CELL+GAP),y0,CELL,'can');
  if(extra)extra();
 });
}
// 6 · canary release: the red box, the grid of users, one test cell and the "control" bracket under the rest
SC[6]=(k,p,st)=>{
 nodeL(k,'cr',CX,470,440,70,'R','phát hành thử',40,{bounds:null});
 if(st.seg>=1){
  const y0=620;
  grid(k,y0,'luoi',()=>{
   if(st.seg>=2){const yb=y0+GH+22;k.stroke([[GX,yb-18],[GX,yb]],LT+2);k.stroke([[GX,yb],[GX+GW,yb]],LT+2);k.stroke([[GX+GW,yb],[GX+GW,yb-18]],LT+2);}
  },80);
  k.label('canary',GX+4*(CELL+GAP)+CELL/2-4,y0-36,40,{mono:true,weight:700});
  if(st.seg>=2)k.label('control',CX,y0+GH+68,40,{mono:true,weight:700});
 }
 smalls(k,st,[1215]);
};
// 7 · canary vs control side by side (+ the pooled count, thin), then a staircase that widens, then the red arrows back to "bản cũ"
function bars(k,x,y1,hs,w=34,gap=26){const n=hs.length,x0=x-((n-1)*(w+gap))/2;hs.forEach((h,i)=>k.rect(x0+i*(w+gap)-w/2,y1-h,x0+i*(w+gap)+w/2,y1,'G',{w:LT+1}));}
SC[7]=(k,p,st)=>{
 if(st.seg===0){
  const y0=530,y1=900;
  const inner=x=>()=>bars(k,x,y1-30,[100,150,200],40,28);
  nodeL(k,'canary',350,(y0+y1)/2,240,y1-y0,null,'canary',40,{mono:true,bounds:null,ly:-(y1-y0)/2+46,inner:inner(350)});
  nodeL(k,'control',730,(y0+y1)/2,240,y1-y0,null,'control',40,{mono:true,bounds:null,ly:-(y1-y0)/2+46,inner:inner(730)});
  T(k,'ar-so-sanh',()=>arrow2(k,484,596,(y0+y1)/2,14));
  nodeL(k,'sochung',CX,1010,420,84,null,'số chung · loãng',38,{bounds:null});
  smalls(k,st,[1190]);
  return;
 }
 const xs=[250,400,550,700].map(x=>x+65);   // bar centres 315, 465, 615, 765
 T(k,'bac-thang',()=>{[70,150,230,310].forEach((h,i)=>{k.rect(xs[i]-65,900-h,xs[i]+65,900,'G',{w:LT+2});for(let yy=900-h+18;yy<890;yy+=26)k.cut('G',[[xs[i]-52,yy],[xs[i]+52,yy]],2.4);});});
 if(st.seg>=2){
  xs.forEach((x,i)=>T(k,'ar-rb'+i,()=>{k.accent=true;arrow(k,x,914,x,972,8,'R');k.accent=false;}));
  nodeL(k,'ban-cu',CX,1040,580,84,null,'bản cũ',40,{bounds:null});
 }
};
// 8 · blast radius: the red ring wraps the whole grid and shrinks onto the test cell (8a); inside the test cell are still real people (8b)
SC[8]=(k,p,st)=>{
 const y0=620,t3=CH[8][3];
 if(st.seg<=2){
  const u=ease((st.lt-.25)/(t3-.9));
  const a=[GX-14,y0-14,GX+GW+14,y0+GH+14,64],b=[GX+4*(CELL+GAP)-26,y0-26,GX+GW+26,y0+CELL+26,80];
  grid(k,y0,'luoi',()=>{k.accent=true;ringRR(k,...a.map((v,i)=>lerp(v,b[i],u)));k.accent=false;});
 }else{
  T(k,'o-canary',()=>{
   k.reserve(CX-250,y0-30,CX+250,y0+400);
   k.rect(CX-165,y0+20,CX+165,y0+330,'G',{w:LW+3});
   [[-100,-70],[0,-70],[100,-70],[-100,70],[0,70],[100,70]].forEach(([dx,dy],i)=>userI(k,CX+dx,y0+175+dy,34,(i===1||i===5)?'K':null));
   k.accent=true;ringRR(k,CX-205,y0-10,CX+205,y0+360,110);k.accent=false;
  });
 }
};
// 9 · the price, four pictures one after the other
SC[9]=(k,p,st)=>{
 if(st.seg===0){
  const y=700,f=clamp(st.f);
  for(let i=0;i<5;i++){
   const x=CX+(i-2)*150,on=i<3||f>(i===3?.3:.6);
   if(on)T(k,'buoc'+i,()=>node(k,x,y,100,70,'G',false));
   else T(k,'buoc'+i,()=>dashRect(k,x-50,y-35,x+50,y+35,14,10,LT+.4));
   if(i<4)T(k,'ar-b'+i,()=>arrow(k,x+58,y,x+92,y,6,'G'));
  }
  T(k,'dong-ho-cat',()=>hourglass(k,CX,970,1.5,clamp(st.f)));
 }else if(st.seg===1){
  nodeL(k,'do',CX,680,340,84,null,'hệ thống đo',40,{bounds:null});
  nodeL(k,'canary',310,900,200,90,null,'canary',34,{mono:true,bounds:null});
  nodeL(k,'control',770,900,200,90,null,'control',34,{mono:true,bounds:null});
  T(k,'link-l',()=>k.stroke([[455,732],[318,848]],LT+2));
  T(k,'link-r',()=>k.stroke([[625,732],[762,848]],LT+2));
 }else if(st.seg===2){
  nodeL(k,'qua-it',CX,700,300,90,null,'quá ít',44,{bounds:null});
  T(k,'hoi',()=>{k.reserve(CX-70,850,CX+70,1030);hoiI(k,CX,950,1.7);});
 }else{
  const f=clamp(st.f);
  T(k,'dong-ho',()=>clockI(k,CX,600,36));
  T(k,'day-thu',()=>{
   k.reserve(240,680,840,932);
   [440,540,640].forEach(x=>slice(k,x,36,688,922,[[782,838]],null,1));
   k.accent=true;bongLoi(k,lerp(770,310,ease(f)),810,50,24);k.accent=false;
  });
  T(k,'quay-vang',()=>k.at(CX,1090,1.7,1,()=>miniQuay(k,0,0,false)));
  T(k,'khach-l',()=>userI(k,340,1090,28,'G'));
  T(k,'khach-r',()=>userI(k,740,1090,28,'G'));
 }
 smalls(k,st,[1215]);
};
// 10 · unlike the village: two tables, two ledgers on the left; on the right both groups feed one shared data box; below, two versions that cannot run side by side
SC[10]=(k,p,st)=>{
 const top=590,bot=1150,XL0=190,XL1=440,XR0=460,XR1=890;
 T(k,'khung-lang',()=>{k.rect(XL0,top,XL1,bot,null,{w:LW-1});});
 T(k,'khung-he',()=>{k.rect(XR0,top,XR1,bot,null,{w:LW-1});});
 k.label('làng',(XL0+XL1)/2,top+46,40,{weight:700});k.label('hệ thống',(XR0+XR1)/2,top+46,40,{weight:700});
 [[800,true],[990,false]].forEach(([y,fresh],i)=>{
  T(k,'ban'+i,()=>{miniQuay(k,282,y,fresh);soOpen(k,372,y+8,90,66,{rows:2,mono:true});});
 });
 nodeL(k,'canary',568,740,170,76,null,'canary',34,{mono:true,bounds:null});
 nodeL(k,'control',782,740,170,76,null,'control',34,{mono:true,bounds:null});
 if(st.seg>=1){
  T(k,'link-c',()=>k.stroke([[590,790],[640,868]],LT+2));
  T(k,'link-d',()=>k.stroke([[760,790],[710,868]],LT+2));
  T(k,'du-lieu',()=>{k.rect(505,880,845,970,null,{w:LW-1});k.accent=true;ringRR(k,505,880,845,970,12);k.accent=false;});
  k.label('dữ liệu chung',675,925,36,{owner:'du-lieu',bounds:[505,880,845,970],weight:700});
 }
 if(st.seg>=3){
  T(k,'khong-song-song',()=>{
   k.rect(480,1030,620,1110,null,{w:LW-1});k.rect(730,1030,870,1110,null,{w:LW-1});
   k.stroke([[648,1118],[708,1022]],LT+6);
  });
  k.label('bản cũ',550,1070,32,{owner:'khong-song-song',bounds:null,weight:700});k.label('bản mới',800,1070,32,{owner:'khong-song-song',bounds:null,weight:700});
 }
};
// ═════════════════════════ FRONT: last ═════════════════════════
// 11 · the rule, back on the front sheet: the test stall with Thầy Phúc, Cụ Bá in the middle, two old stalls (red cartouche above, seal printed below)
SC[11]=(k,p,st)=>{
 const by=1000;
 T(k,'quay-thu',()=>stall(k,225,by,0,{s:.8,tilt:0}));
 person(k,'thayPhuc',355,1090,.5,1);
 person(k,'cuBa',555,1100,.62,1,{scroll:true});
 T(k,'quay-cu-1',()=>stall(k,705,by,0,{s:.8,tilt:0,old:true}));
 T(k,'quay-cu-2',()=>stall(k,835,by,2,{s:.8,tilt:0,old:true}));
};
// 12 · teaser: Chú Tào opens the store and digs behind the sacks while Cam waits outside (12a); the sun is high and the worn weight lies at the back (12b)
SC[12]=(k,p,st)=>{
 const by=1040;
 const b=st.seg>=1;
 T(k,'troi',()=>sun(k,b?540:760,b?570:660,26,st.phase,14));
 person(k,'camLon',215,by+10,.6,1);
 T(k,'kho+tao',()=>{
  kho3(k,540,by,.5,{locks:'none'});
  put(k,'chuTao',540,by+14,.55,1,b?{}:{q:true});
 });
 if(!b){T(k,'bao-thoc',()=>{sack(k,830,by,.55);sack(k,830,by-52,.5);});}
 else T(k,'qua-can-cu',()=>quaCanCu(k,830,by,1.2));
};
