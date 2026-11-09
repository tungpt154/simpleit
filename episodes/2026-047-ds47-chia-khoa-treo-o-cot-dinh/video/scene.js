import {ell,q,LW,LT} from './kit.js';
import {CAST} from './cast.js';
import {topBand,bottomBands,arrow} from './common.js';
import {put,cot,glyph,motifStrip,icoPhuong,icoGian,sack,coalSack,anvil,potStack,wheel,theBai,hom,chia,lockI,kho3,cayDa,thoNghi,node,frames,eyeI,userI,tickI,crossI,gear,bangI,loopArrows,bookI,soPhuong,ground,lantern,moon,shelfWindow,ledgerBook,keeperI,cotI} from './props.js';

export const PH=Object.fromEntries(Array.from({length:17},(_,i)=>[i+1,25]));
export const BACK=[9,10,11,12,13,14,15];
export const BACKGHOST=16;
const clamp=v=>Math.max(0,Math.min(1,v));
const CX=540;
const T=(k,name,fn,o)=>k.tag(name,fn,o);
const V_THAN=2,V_REN=0,V_NOI=1,V_XE=3;   // ribbon of each phường: black lozenges · yellow stripes · teal dots · paper with black border

export function drawArt(k,id,phase,p,st){
 const dx=k.dx;k.setOff(0);
 k.tag('ornament',()=>{topBand(k);bottomBands(k);},{bg:true});
 k.setOff(dx);
 k.noRed=BACK.includes(id);
 SC[id](k,p,st);
}
const grp=(k,name,fn)=>T(k,name,fn);
const person=(k,who,x,by,s,dir=1,opt={})=>T(k,`person:${who}@${Math.round(x)}`,()=>put(k,who,x,by,s,dir,opt));

// row(): draw several parts as one horizontal band whose union box is centred exactly on cx (probe → offset → draw)
function row(k,parts,cx=CX){
 const prev=k.getOff(),bb=k.probe(kk=>parts.forEach(([n,fn])=>fn(kk))),d=cx-(bb[0]+bb[2])/2;
 k.setOff(d);try{parts.forEach(([n,fn])=>T(k,n,()=>fn(k)));}finally{k.setOff(prev);}
}
// standalone text label that also reports its width to the band (so row() centres the text too)
function lab(k,text,x,y,size=44,o={}){k.label(text,x,y,size,o);const w=k.M?k.M(text,size,o.weight||700):0;k.span(x-w/2,x+w/2);}
// back-sheet building blocks ------------------------------------------------------
function nodeL(k,name,x,y,w,h,fill,label,size=44,o={}){
 T(k,'node:'+name,()=>{
  if(fill==='R')k.accent=true;
  node(k,x,y,w,h,fill,false);
  k.accent=false;
  if(o.icon)o.icon();
 });
 if(label)k.label(label,x,y,size,{owner:'node:'+name,bounds:[x-w/2+10,y-h/2+10,x+w/2-10,y+h/2-10],mono:!!o.mono,col:o.col});
}
const down=(k,name,x,y0,y1,w=18,fill='G')=>arrow(k,x,y0,x,y1,w,fill);
function arrowTo(k,x0,y0,x1,y1,w=18){arrow(k,x0,y0,x1,y1,w,'G');}
function span(k,half=370){k.span(CX-half,CX+half);}

// FRONT scenes ----------------------------------------------------------------------
const SC={};
const PILLAR_TOP=520,PILLAR_BASE=1240;

SC[1]=(k,p)=>{
 const wlk=Math.min(1,p)*28;
 T(k,'pillar',()=>cot(k,CX,PILLAR_TOP,PILLAR_BASE,{w:150,motif:1,reps:3}));
 person(k,'danNonLa',300+wlk,PILLAR_BASE,.72,1,{noLetter:true});
 person(k,'danQuaiThao',780-wlk,PILLAR_BASE,.72,-1);
};

SC[2]=(k,p,st)=>{
 const sw=Math.round(Math.sin(p*6)*6);
 T(k,'kho',()=>kho3(k,CX,820,.56,{locks:'none'}));
 grp(k,'phuong-than',()=>{put(k,'danNonLa',190,820,.5,1,{noLetter:true});coalSack(k,262,820,.55);});
 grp(k,'phuong-ren',()=>{put(k,'bacThiet',880,820,.5,-1);anvil(k,805,820,.55);});
 grp(k,'phuong-noi',()=>{put(k,'danQuaiThao',330+sw,1240,.5,1);potStack(k,230,1240,.8);});
 grp(k,'phuong-xe',()=>{put(k,'danNonLa',760-sw,1240,.5,-1,{noLetter:true});wheel(k,860,1240,.8);});
 T(k,'pillar-small',()=>cot(k,CX,1030,1240,{w:64,motif:0}));
 k.span(CX-380,CX+380);
};

SC[3]=(k,p,st)=>{
 if(st.seg===0){
  const n=Math.max(0,Math.min(12,Math.ceil(clamp(st.f*1.2)*12)));
  T(k,'khac-cot',()=>{
   cot(k,700,PILLAR_TOP,PILLAR_BASE,{w:150,motif:1,reps:3,shown:n});
   put(k,'chuTao',400,PILLAR_BASE,.8,1,{tool:'chisel'});
   const hit=[0,1,0][Math.round(p*20)%3];
   for(let i=0;i<4;i++){const a=i*1.2+p*5;k.stroke([[600+i*6,1062+hit*3],[596+i*6+Math.cos(a)*8,1050-i*8-hit*6]],LT,{taper:[0,.6]});}
  });
 }else{
  [[0,0],[1,1],[2,2],[3,3]].forEach(([i],j)=>{
   const col=j%2,row=Math.floor(j/2);
   T(k,'so-phuong-'+j,()=>soPhuong(k,CX-170+col*340,650+row*270,300,230,j));
  });
 }
};

SC[4]=(k,p,st)=>{
 const pb=(x,by,s,gl,who,dir,opt)=>grp(k,'tho'+Math.round(x)+'_'+Math.round(by),()=>{put(k,who,x,by,s,dir,opt);const hy=by-440*s-32;k.shape(ell(x,hy,24,19,12),null,{w:LT});glyph(k,gl,x,hy,11,'ink','R',2.2);});
 if(st.seg===0){
  [[360,0],[540,1],[720,2]].forEach(([x,i])=>{person(k,i%2?'danQuaiThao':'danNonLa',x,1000,.55,i===2?-1:1,i%2?{}:{noLetter:true});});
 }else{
  let n=0;
  [1,2,3,4].forEach((cnt,r)=>{for(let c=0;c<cnt;c++){const x=CX+(c-(cnt-1)/2)*104,by=620+r*146;const who=(n%2)?'danQuaiThao':'danNonLa';
   pb(x,by,.18,n,who,(c%2)?-1:1,who==='danNonLa'?{noLetter:true}:{});n++;}});
  grp(k,'tho-nghi',()=>{thoNghi(k,CX,1282,.32,1);const hy=1282-440*.32-34;k.shape(ell(CX,hy,28,22,12),null,{w:LT});glyph(k,3,CX,hy,13,'ink','R',2.4);});
  k.span(CX-300,CX+300);
 }
};

SC[5]=(k,p,st)=>{
 if(st.seg===0){
  T(k,'kho',()=>kho3(k,CX,1000,.8,{locks:'same'}));
 }else{
  T(k,'kho',()=>kho3(k,CX,780,.55,{locks:'none'}));
  const left=3-Math.min(2,Math.floor(p*3.2));
  const n=Math.max(1,3-Math.floor(clamp(st.f)*3));
  T(k,'bao-gao',()=>{for(let i=0;i<n;i++)sack(k,375+i*58,975,.6);});
  T(k,'so-mat',()=>{[[0,0],[1,1],[2,2],[3,3]].forEach(([i],j)=>soPhuong(k,650+(j%2)*140,1100+Math.floor(j/2)*100,125,88,j));});
  person(k,'chuTao',370,1260,.58,1,{tool:'down',q:true,noSack:true});
 }
};

SC[6]=(k,p,st)=>{
 if(st.seg===0){
  T(k,'bao-cot',()=>{
   cot(k,700,PILLAR_TOP,PILLAR_BASE,{w:150,motif:1,reps:3,fade:clamp(st.f*1.1)});
   put(k,'chuTao',300,PILLAR_BASE,.8,1,{tool:'plane'});
  });
 }else{
  T(k,'cot-nhan',()=>cot(k,300,PILLAR_TOP+60,PILLAR_BASE,{w:150,motif:0}));
  [0,1,2,3].forEach(j=>T(k,'so'+j,()=>soPhuong(k,484+(j%2)*126,1050+Math.floor(j/2)*125,96,95,j)));
  person(k,'cuBa',880,PILLAR_BASE,.78,-1,{pointDown:true});
 }
};

SC[7]=(k,p,st)=>{
 const HOMX=CX;
 if(st.seg===0){
  person(k,'cuBa',300,PILLAR_BASE,.75,1);
  T(k,'hom',()=>hom(k,HOMX,PILLAR_BASE,1.0));
  person(k,'giuSoDinh',780,PILLAR_BASE,.75,-1);
 }else if(st.seg===1){
  const f=st.f;
  person(k,'bacThiet',280,PILLAR_BASE,.75,1);
  T(k,'hom',()=>hom(k,HOMX,PILLAR_BASE,.9));
  person(k,'giuSoDinh',800,PILLAR_BASE,.75,-1);
  if(f<.34)T(k,'the-bai',()=>theBai(k,402,860,.7));
  else if(f<.67)T(k,'chia-trao',()=>{chia(k,540,720,.8,0,V_REN);arrow(k,640,760,470,760,14,'G');});
  else T(k,'ghi-so',()=>{chia(k,400,860,.7,0,V_REN);k.stroke([[690,880],[720,880]],LT+2);k.stroke([[690,900],[740,900]],LT+2);});
 }else{
  T(k,'kho',()=>kho3(k,CX,980,.62,{locks:'none'}));
  [-205,0,205].forEach((x,i)=>T(k,'khoa'+i,()=>{lockI(k,CX+x*.62,980-92*.62,.55);}));
  const toIron=st.f<.5;
  if(toIron){T(k,'chia-vua',()=>{chia(k,CX+205*.62-40,1160,.9,0,V_REN);});T(k,'tick',()=>tickI(k,CX+205*.62+84,1120,26));}
  else{T(k,'chia-khong',()=>{chia(k,CX-205*.62-40,1160,.9,0,V_REN);});T(k,'cross',()=>crossI(k,CX-205*.62+84,1120,26));}
 }
};

SC[8]=(k,p,st)=>{
 if(st.seg===0){
  const state=st.f<.38?0:st.f<.72?1:2;   // xanh → vàng → rụng
  T(k,'cay-da',()=>cayDa(k,CX,1230,1.0,state));
  k.span(CX-205,CX+205);
 }else if(st.seg===1){
  row(k,[['tho-nghi',kk=>thoNghi(kk,400,1240,.75,1,{keyEnd:true})],['chia-cu',kk=>chia(kk,590,1000,.75,0,V_REN,{x:true})]]);
 }else if(st.seg===2){
  person(k,'danQuaiThao',280,1240,.75,1);
  T(k,'hom',()=>hom(k,CX,1240,.9));
  person(k,'giuSoDinh',810,1240,.75,-1);
  T(k,'chia-moi',()=>{chia(k,CX+2,990,.7,0,V_XE);});
 }else{
  person(k,'danNonLa',175,1240,.62,1,{brow:-.7,noLetter:true});
  person(k,'danQuaiThao',330,1240,.62,1,{brow:-.7});
  person(k,'bacThiet',520,1240,.62,1);
  T(k,'hom',()=>hom(k,720,1240,.7));
  person(k,'giuSoDinh',885,1240,.62,-1);
 }
};

// BACK scenes ------------------------------------------------------------------------
const SVY=590,DBY=1050;
SC[9]=(k,p,st)=>{
 nodeL(k,'service',CX,SVY,380,104,'G','service');
 nodeL(k,'database',CX,DBY,380,104,'G','database');
 T(k,'link',()=>{down(k,'a',CX,SVY+52+14,DBY-52-14,20);chia(k,CX-1,820,.62,0,V_REN);});   // the key sits ON the arrow (same axis)
 T(k,'hom-icon',()=>hom(k,CX,1230,.5,{mono:true}));
 span(k,370);
};
SC[10]=(k,p,st)=>{
 row(k,[
  ['cot-icon',kk=>cotI(kk,60,560,740,58)],
  ['link-a',kk=>arrow(kk,118,650,182,650,14,'G')],
  ['node:code',kk=>{nodeL(kk,'code',410,650,440,150,null,null);kk.label('password = ••••••',410,650,38,{owner:'node:code',mono:true,weight:600,bounds:[410-210,650-65,410+210,650+65]});}],
  ['eye-code',kk=>eyeI(kk,672,650,.45)]
 ]);
 k.label('CWE-798',CX,780,44,{mono:true,weight:700});
 if(st.seg>=1){
  for(let i=0;i<4;i++){
   const x=CX+(i-1.5)*184;
   T(k,'so'+i,()=>soPhuong(k,x,930,110,80,i,true));
   T(k,'down'+i,()=>arrow(k,x,985,x,1050,12,'G'));
   T(k,'cfg'+i,()=>{k.rect(x-75,1058,x+75,1148,null,{w:LW});[0,1,2].forEach(r=>k.stroke([[x-48,1084+r*23],[x+48,1084+r*23]],LT-1));});
   T(k,'eye'+i,()=>eyeI(k,i<2?x-50:x+50,1020,.3));
  }
  k.label('config',CX,1196,44,{mono:true,weight:700});
  k.label('CWE-260',CX,1250,44,{mono:true,weight:700});
 }
 span(k,360);
};
function redNode(k,y,w=440,h=104,label='secrets manager',size=44){nodeL(k,'secrets',CX,y,w,h,'R',label,size);}
SC[11]=(k,p,st)=>{
 nodeL(k,'service',CX,SVY,380,104,'G','service');
 nodeL(k,'database',CX,DBY,380,104,'G','database');
 redNode(k,820);
 T(k,'link1',()=>{arrow(k,CX,SVY+52+14,CX,820-52-14,16,'G');});
 T(k,'link2',()=>{arrow(k,CX,820+52+14,CX,DBY-52-14,16,'G');});
 if(st.seg>=1)row(k,[['tick-ok',kk=>tickI(kk,0,705,22)],['the-bai',kk=>theBai(kk,300,705,.34,0,true)]]);
 if(st.seg<2)T(k,'hom-icon',()=>hom(k,CX,1218,.5,{mono:true}));
 else row(k,[
  ['hom-icon',kk=>hom(kk,0,1218,.5,{mono:true})],
  ['audit-book',kk=>{kk.rect(100,1128,240,1214,null,{w:LW});[0,1,2].forEach(r=>{kk.stroke([[120,1150+r*24],[180,1150+r*24]],LT);});tickI(kk,212,1150,11);tickI(kk,212,1174,11);crossI(kk,212,1198,11);}],
  ]);
 if(st.seg>=2)lab(k,'audit log',CX,1262,44,{weight:700});
 span(k,360);
};
SC[12]=(k,p,st)=>{
 redNode(k,585);
 const xs=[0,1,2,3].map(i=>CX+(i-1.5)*180);
 xs.forEach((x,i)=>{
  T(k,'svc'+i,()=>{node(k,x,800,140,120,'G',false);icoPhuong(k,i,x,800,.95,true);});
  T(k,'key'+i,()=>chia(k,x-1,960,.62,0,[V_THAN,V_REN,V_NOI,V_XE][i]));
  T(k,'ar'+i,()=>arrow(k,x,1030,x,1100,12,'G'));
  T(k,'ngan'+i,()=>{k.rect(x-72,1112,x+72,1228,null,{w:LW});icoGian(k,[1,2,0,3][i],x,1170,.95,true);});
 });
 span(k,360);
};
SC[13]=(k,p,st)=>{
 redNode(k,Math.max(560,st.top+52));
 if(st.seg>=1)row(k,[['row1',kk=>{loopArrows(kk,0,745,48);chia(kk,-1,742,.5,0,V_REN);}]]);
 if(st.seg>=2)row(k,[['row2',kk=>{
  [0,1,2].forEach(i=>userI(kk,i*52,870,22,'G'));
  kk.stroke([[72,870],[104,870]],LT+2);
  userI(kk,150,870,22,'G');
  arrow(kk,200,870,262,870,10,'G');
  chia(kk,324,862,.46,0,V_NOI);
 }]]);
 if(st.seg>=3)row(k,[['row3',kk=>{bangI(kk,0,990,34);chia(kk,110,1000,.6,0,V_XE);}]]);
 const sm=(st.small||[])[0];
 if(sm)k.label(sm,CX,1195,44,{weight:600,wrap:720});
 span(k,360);
};
SC[14]=(k,p,st)=>{
 // chunk 0 has a 3-line plaque (taller), chunk 1 a 2-line one: the diagram of chunk 1 starts higher to leave room for the small line
 const fy=st.seg===0?658:590;
 T(k,'fence',()=>{frames(k,CX,fy,440,104,2,16);});
 nodeL(k,'secrets',CX,fy,440,104,'R','secrets manager');
 if(st.seg>=1){
  row(k,[
   ['the',kk=>theBai(kk,0,742,.36,0,true)],
   ['q',kk=>{const x=104;kk.stroke(q([x-12,724],[x-6,706],[x+18,709],6).concat(q([x+18,709],[x+36,712],[x+20,736],6)),LT+2);kk.dot('K',x+18,756,5);}]
  ]);
  nodeL(k,'service',CX,838,340,104,'G','service');
  nodeL(k,'platform',CX,1016,300,104,'G','nền tảng');
  T(k,'ar-plat',()=>arrow(k,CX,1016-52-12,CX,838+52+12,12,'G'));
 }
 const sm=(st.small||[])[0];
 if(sm)k.label(sm,CX,1170,44,{weight:600,wrap:720});
 span(k,360);
};
SC[15]=(k,p,st)=>{
 row(k,[['icon',st.seg===0?(kk=>keeperI(kk,0,565,38)):(kk=>gear(kk,0,565,40))]]);
 redNode(k,690);
 nodeL(k,'service',CX,1090,380,104,'G','service');
 grp(k,'ong',()=>{
  k.rect(CX-60,762,CX+60,1000,'G',{w:LW});
  k.rect(CX-40,780,CX+40,982,null,{w:3});
  chia(k,CX-1,815,.5,0,V_REN);
  chia(k,CX-1,945,.5,0,V_REN);
  if(st.seg>=3)eyeI(k,CX,880,.7,true);
 });
 span(k,360);
};

// FRONT: last scenes ---------------------------------------------------------------
SC[16]=(k,p,st)=>{
 T(k,'cot-hom',()=>{
  cot(k,CX,580,1010,{w:150,motif:0});   // pillar with its stone base fully visible …
  hom(k,CX,1260,1.5);                     // … and the chest in front of its foot, not covering it
  [V_THAN,V_REN,V_NOI,V_XE].forEach((v,i)=>chia(k,CX-108+i*72-1,1260-165,.42,0,v));
 });
};
SC[17]=(k,p,st)=>{
 k.tag('night',()=>{k.shape([[60,246],[1020,246],[1020,1590],[60,1590]],'G',{line:false,sharp:true});},{bg:true});
 if(st.seg===0){
  T(k,'kho',()=>kho3(k,CX,1240,.62,{locks:'same'}));
  T(k,'lantern-l',()=>lantern(k,CX-330,1100,.8));
  T(k,'lantern-r',()=>lantern(k,CX+330,1100,.8));
  T(k,'window',()=>shelfWindow(k,CX,780,150,true));
 }else{
  const s=.62-.26*clamp(st.f);
  T(k,'kho-xa',()=>kho3(k,300,1000,.38,{locks:'same'}));
  grp(k,'nguoi-ruong',()=>{[0,1,2].forEach(i=>k.stroke([[160+i*10,1100+i*60],[920-i*10,1100+i*60]],LT+1));put(k,'nguoiLa',760-st.f*60,1260-st.f*60,s,1,{book:true});});
  k.span(CX-330,CX+330);
 }
};
