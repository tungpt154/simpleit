import {ell,q,LW,LT} from './kit.js';
import {topBand,bottomBands} from './common.js';
import {put,soOpen,userI,node,dashRect,moon,kho3} from './props.js';
import {stall,row,pile,logs,quaCan,hourglass,block,miniStall,guideI,arr,lamp,cell} from './props54.js';

export const PH=Object.fromEntries(Array.from({length:14},(_,i)=>[i+1,25]));
export const BACK=[7,8,9,10,11];
export const BACKGHOST=12;
const clamp=v=>Math.max(0,Math.min(1,v));
const lerp=(a,b,t)=>a+(b-a)*t;
const CX=540,LC=332,RC=748;   // sheet axis; centres of the left (old / blue) and right (new / green) rows: symmetric about 540
const T=(k,name,fn,o)=>k.tag(name,fn,o);

export function drawArt(k,id,phase,p,st){
 const dx=k.dx;k.setOff(0);
 k.tag('ornament',()=>{topBand(k);bottomBands(k);},{bg:true});
 k.setOff(dx);
 k.noRed=BACK.includes(id);
 SC[id](k,p,st);
}
const person=(k,who,x,by,s,dir=1,opt={})=>T(k,`person:${who}@${Math.round(x)}`,()=>put(k,who,x,by,s,dir,opt));
const man=(k,x,by,s,dir=1,o={})=>person(k,'danNonLa',x,by,s,dir,{noLetter:true,...o});
const wom=(k,x,by,s,dir=1,o={})=>person(k,'danQuaiThao',x,by,s,dir,o);
// labelled plate on the back sheet; the label belongs to it
function nodeL(k,name,x,y,w,h,fill,label,size=44,o={}){
 T(k,'node:'+name,()=>{if(fill==='R')k.accent=true;node(k,x,y,w,h,fill,!!o.solid);k.accent=false;});
 if(label)k.label(label,x,y,size,{owner:'node:'+name,bounds:[x-w/2+10,y-h/2+10,x+w/2-10,y+h/2-10],mono:!!o.mono,col:o.col,weight:o.weight,wrap:o.wrap});
}
function smalls(k,st,ys){(st.small||[]).forEach((t,i)=>k.label(t,CX,ys[i]??ys[ys.length-1],40,{weight:600,wrap:760}));}
const ground=(k,by)=>k.stroke([[183,by+34],[897,by+34]],6);   // every front scene is anchored on this line: it fixes the art group at x 178..902 (centre 540)
const broom=(k,x,by,dir)=>{k.stroke([[x+dir*34,by-90],[x+dir*58,by-6]],LT+2);k.shape([[x+dir*50,by-24],[x+dir*74,by-12],[x+dir*66,by+6],[x+dir*44,by-6]],null,{w:LT,sharp:true});};
const QX=[240,332,424];   // the queue stands in front of the left row; the mirror image in front of the right row
const mir=x=>1080-x;

const SC={};
// ═════════════════════════ FRONT ═════════════════════════
// 1 · hook: left = the old row, gone (bare ground, a pile of posts); right = the new row, crowded, two faces frown at it; bà Hai on the axis looks right at "mới", left at "cũ"
SC[1]=(k,p,st)=>{
 const by=1000;
 T(k,'canh',()=>{
  ground(k,by);
  pile(k,324,by,{sw:130});
  row(k,RC,by,2,{tone:'new'});
  man(k,646,by+34,.56,1,{point:true,brow:.5});
  wom(k,744,by+34,.56,-1,{brow:.5});
  man(k,838,by+34,.56,-1);
  person(k,'baHai',CX,by+34,.7,p<.5?1:-1);
 });
};
// 2 · the village takes down the old row and puts up the new one in the same place; the strip on top: night passes
SC[2]=(k,p,st)=>{
 const by=1000,pitch=170,cx0=CX-1.5*pitch,u=st.seg;
 const fx=clamp(st.f);
 T(k,'canh',()=>{
  ground(k,by);
  const X=i=>cx0+i*pitch;
  if(u===0){
   for(let i=0;i<4;i++){const pr=1-clamp(fx*3.2-i*.7);stall(k,X(i),by,{w:140,tone:'old',p:Math.max(.2,pr)});if(pr<.5)logs(k,X(i),by+30,1+Math.round((1-pr)*2));}
   man(k,Math.max(262,X(Math.min(3,Math.floor(fx*3.2/.7)))-95),by+36,.52,1,{point:true});
  }else if(u===1){
   for(let i=0;i<4;i++){const pr=clamp(fx*3.4-i*.7);if(pr>0)stall(k,X(i),by,{w:140,tone:'new',p:pr});else logs(k,X(i),by+30,3);}
   man(k,Math.max(262,X(Math.min(3,Math.floor(fx*3.4/.7)))-95),by+36,.52,1,{point:true});
  }else{
   for(let i=0;i<4;i++)stall(k,X(i),by,{w:140,tone:'new'});
   man(k,lerp(300,380,fx),by+36,.5,1);wom(k,lerp(600,540,fx),by+36,.5,1);man(k,lerp(800,740,fx),by+36,.5,-1);
  }
 });
 T(k,'troi',()=>{if(u<2)moon(k,CX,540,24);else{k.shape(ell(CX,540,24,24,16),'Y',{w:LT+1});}});
};
// 3 · the store (store-man digs for posts), the row is rebuilt one stall at a time, the whole market waits
SC[3]=(k,p,st)=>{
 const by=1000;
 if(st.seg===0){
  T(k,'canh',()=>{
   ground(k,by);
   // store
   import_kho(k,400,by,.5);
   quaCan(k,232,by+30,.6);
   person(k,'chuTao',704,by+34,.62,-1,{});
   logs(k,820,by+30,3);k.stroke([[838,by+8],[866,by-120]],LT+3);k.stroke([[856,by+8],[884,by-120]],LT+3);
  });
 }else if(st.seg===1){
  const n=clamp(st.f);
  T(k,'canh',()=>{
   ground(k,by);
   row(k,CX,by,4,{tone:'old'},[0,1,2,3].map(i=>({p:clamp(n*4.2-i*.8)})),170);
   man(k,Math.max(262,CX-255+Math.min(3,Math.floor(n*4.2/.8))*170-95),by+36,.52,1,{point:true});
  });
 }else{
  T(k,'canh',()=>{
   ground(k,by);
   [240,320,400].forEach((x,i)=>man(k,x,by+34,.56,1));
   [676,754,830].forEach((x,i)=>wom(k,x,by+34,.56,-1));
   person(k,'baHai',CX,by+34,.7,1,{shade:true});
  });
  T(k,'troi',()=>{k.shape(ell(CX,645,34,34,18),'Y',{w:LT+1});for(let i=0;i<8;i++){const a=i/8*Math.PI*2;k.stroke([[CX+Math.cos(a)*46,645+Math.sin(a)*46],[CX+Math.cos(a)*62,645+Math.sin(a)*62]],LT+1);}});
 }
 smalls(k,st,[1232]);
};
function import_kho(k,cx,by,s){   // store, same drawing as the earlier episodes (props.js kho3), here with a bag of grain beside it
 kho3(k,cx,by,s,{locks:'none'});
}
// 4 · the rule: new row next to the old one, tried on a few villagers first, then the signpost man turns the whole queue; trouble → turns it back
SC[4]=(k,p,st)=>{
 const by=1000,gb=1100,f=clamp(st.f);
 const old=(o={})=>row(k,LC,by,2,{tone:'old',...o});
 const nw=(o={},each=[])=>row(k,RC,by,2,{tone:'new',...o},each);
 const queue=(side,dir,brow=1)=>QX.forEach((x,i)=>{(i%2?wom:man)(k,side==='L'?x+(dir===-1?12:0):mir(x)-(dir===1?12:0),by+34,.52,dir,{brow});});
 T(k,'canh',()=>{
  ground(k,by);
  if(st.seg===0){
   old();nw({},[0,1].map(i=>({p:clamp(f*2.2-i*.9)})));
   queue('L',1);
   person(k,'cuBa',CX,gb,.68,1,{point:true});
  }else if(st.seg===1){
   old();nw();queue('L',1);
   man(k,664,by+34,.52,-1);wom(k,764,by+34,.52,-1);
   man(k,CX,gb,.7,1,{guide:true});
  }else if(st.seg===2){
   old();nw();
   const moved=f>=.45;
   queue(moved?'R':'L',1);
   man(k,664,by+34,.52,-1);
   man(k,CX,gb,.7,1,{guide:true,point:true});
  }else{
   const shut=f<.42, trouble=f>=.38, back=f>=.66;
   old({shut:shut});nw({tilt:trouble?20:0});
   if(back){queue('L',-1,.5);wom(k,818,by+34,.52,-1,{brow:.5});}
   else{queue('R',1,trouble?.5:1);}
   man(k,CX,gb,.7,back?-1:1,{guide:true,point:true});
  }
 });
};
// 5 · the price: two rows to look after; after a while the old one is taken down
SC[5]=(k,p,st)=>{
 const by=1000,f=clamp(st.f);
 T(k,'canh',()=>{
  ground(k,by);
  if(st.seg===0){
   row(k,LC,by,2,{tone:'old'});row(k,RC,by,2,{tone:'new'});
   wom(k,LC,by+34,.5,1);broom(k,LC,by+34,1);
   man(k,RC,by+34,.5,-1);broom(k,RC,by+34,-1);
  }else{
   row(k,LC,by,2,{tone:'old'},[0,1].map(i=>({p:Math.max(.2,1-clamp(f*2.4-i*.9))})));
   [0,1].forEach(i=>{if(1-clamp(f*2.4-i*.9)<.5)logs(k,LC+(i?70:-70),by+30,2+i);});
   row(k,RC,by,2,{tone:'new'});
   man(k,LC+(f<.45?-12:60),by+36,.52,1,{point:true});
  }
 });
 T(k,'ngay-dem',()=>{[-120,-40,40,120].forEach((d,i)=>{if(i%2===0)moon(k,CX+d,625,20);else{k.shape(ell(CX+d,625,20,20,14),'Y',{w:LT+1});}});});
};
// 6 · both rows read and write ONE ledger; the old man strikes out a cell; the old row can no longer read it; leading customers back does not help
SC[6]=(k,p,st)=>{
 const rb=800,f=clamp(st.f);
 T(k,'canh',()=>{
  k.stroke([[183,rb+34],[897,rb+34]],6);
  row(k,LC,rb,2,{tone:'old'});row(k,RC,rb,2,{tone:'new'});
  // threads from each row to the ledger
  [[LC,-1],[RC,1]].forEach(([c,sd])=>{const a=[c+sd*-20,rb+40],b=[CX+sd*110,990],mid=[(a[0]+b[0])/2+sd*30,(a[1]+b[1])/2-10],pts=q(a,mid,b,10);
   k.shape([...pts.map(([x,y])=>[x,y-3.2]),...pts.map(([x,y])=>[x,y+3.2]).reverse()],'R',{w:1.8});});
  person(k,'ongLanh',CX,1160,.62,1,{noLedger:true,noBrush:true});
  soOpen(k,CX,1066,240,150,{rows:3});
  if(st.seg>=1){k.stroke([[CX-100,1012],[CX-30,1040]],LT+3);k.stroke([[CX-100,1040],[CX-30,1012]],LT+3);}   // a cell struck out
  if(st.seg===0){}
  else if(st.seg===1){
   man(k,LC-30,rb+36,.52,1,{palms:true});
   wom(k,RC+10,rb+36,.5,-1);
  }else{
   man(k,CX,rb+36,.5,-1,{guide:true,point:true});
   wom(k,242,rb+36,.46,-1);wom(k,318,rb+36,.46,-1);
   man(k,LC+80,rb+36,.5,1,{palms:true});
  }
 });
};
// ═════════════════════════ BACK ═════════════════════════
// 7 · blue-green: two identical blocks, one serves, one is staged; the arrow moves the traffic over (through the signpost man)
const BY7=840,BS7=280,BL=365,BR=715;
SC[7]=(k,p,st)=>{
 if(st.seg===0)T(k,'rez',()=>k.reserve(222,700,859,984));
 if(st.seg>=1){
  T(k,'blue',()=>block(k,BL,BY7,BS7,'blue'));
  T(k,'green',()=>block(k,BR,BY7,BS7,'green'));
  k.label('blue',BL,BY7-70,52,{owner:'blue',mono:true,weight:700,bounds:[BL-BS7/2+14,BY7-BS7/2+14,BL+BS7/2-14,BY7+BS7/2-14]});
  k.label('green',BR,BY7-70,52,{owner:'green',mono:true,weight:700,bounds:[BR-BS7/2+14,BY7-BS7/2+14,BR+BS7/2-14,BY7+BS7/2-14]});
  nodeL(k,'serve',BL,1078,290,140,null,'đang phục vụ',34,{wrap:220});
  nodeL(k,'stage',BR,1078,290,140,null,'dựng sẵn bản mới',34,{wrap:220});
 }
 if(st.seg>=2){
  T(k,'ar1',()=>{k.dot('G',BL,BY7-BS7/2-36,24.6);k.stroke([[BL,BY7-BS7/2-36],[BL,625],[478,625]],11,{taper:[0,0]});});
  T(k,'guide',()=>guideI(k,CX,640,.9,1));
  T(k,'ar2',()=>arr(k,[[602,625],[BR,625],[BR,BY7-BS7/2-14]],{fill:'G'}));
  k.label('chuyển lưu lượng',CX,552,40,{weight:700});
 }
 smalls(k,st,[1232]);
};
// 8 · rollback: the arrow turns round (green → blue, the red accent); faster than rebuilding the old one, as long as it was not taken down
const B8=240,Y8=640;
SC[8]=(k,p,st)=>{
 const intact=st.seg<2;
 if(intact){T(k,'blue',()=>block(k,BL,Y8,B8,'blue'));k.label('blue',BL,Y8-58,46,{owner:'blue',mono:true,weight:700,bounds:[BL-B8/2+14,Y8-B8/2+14,BL+B8/2-14,Y8+B8/2-14]});}
 else T(k,'blue-cho',()=>{dashRect(k,BL-B8/2,Y8-B8/2,BL+B8/2,Y8+B8/2,18,12,LT+1);});
 T(k,'green',()=>block(k,BR,Y8,B8,'green'));
 k.label('green',BR,Y8-58,46,{owner:'green',mono:true,weight:700,bounds:[BR-B8/2+14,Y8-B8/2+14,BR+B8/2-14,Y8+B8/2-14]});
 T(k,'ar-back',()=>{k.accent=true;arr(k,[[BR-B8/2-8,Y8],[BL+B8/2+8+(st.seg===2?16:0),Y8]],{fill:'R',w:12,hl:36,hw:24});k.accent=false;});
 if(st.seg===1){
  T(k,'blue-b',()=>block(k,BL,930,200,'blue'));
  T(k,'cu',()=>{   // the old way: the block rebuilt from many loose pieces
   const s=58,g=13,x0=BR-s-g,y0=930-s-g;
   for(let r=0;r<3;r++)for(let c=0;c<3;c++)k.rect(x0+c*(s+g)-s/2,y0+r*(s+g)-s/2,x0+c*(s+g)+s/2,y0+r*(s+g)+s/2,null,{w:LT+1});
  });
  nodeL(k,'p1',BL,1100,300,92,null,'chuyển ngược',34,{});
  nodeL(k,'p2',BR,1100,300,92,null,'cài lại từ đầu',34,{});
 }
};
// 9 · usually keep the old side a while, then take it down; the price: one more environment
SC[9]=(k,p,st)=>{
 const cy=720,S=220,BL9=330,BR9=750;
 if(st.seg===0){
  const f=clamp(st.f),sh=f>.68;
  const sz=sh?lerp(S-24,40,clamp((f-.68)/.28)):S;
  T(k,'blue',()=>{if(sh)dashRect(k,BL9-S/2,cy-S/2,BL9+S/2,cy+S/2,18,12,LT+1);if(sz>60)block(k,BL9,cy,sz,'blue',{mark:sz>150});});
  if(!sh)k.label('blue',BL9,cy-48,42,{owner:'blue',mono:true,weight:700,bounds:[BL9-S/2+14,cy-S/2+14,BL9+S/2-14,cy+S/2-14]});
  T(k,'green',()=>block(k,BR9,cy,S,'green'));
  k.label('green',BR9,cy-48,42,{owner:'green',mono:true,weight:700,bounds:[BR9-S/2+14,cy-S/2+14,BR9+S/2-14,cy+S/2-14]});
  T(k,'glass',()=>hourglass(k,CX,cy,60,110,sh?1:clamp(f/.68)));
 }else{
  T(k,'chong',()=>{block(k,CX+34,cy-34,S,'green',{mark:false});block(k,CX-34,cy+34,S,'blue');});
  nodeL(k,'them',CX,1010,330,110,null,'tốn thêm',40,{});
 }
};
// 10 · shared data: both blocks use one ledger; striking a cell out cuts the old block's link (red lamp); adding a cell keeps it (thin green lamp)
SC[10]=(k,p,st)=>{
 const O=76,by=610+O,S=180,BL10=330,BR10=750,dbX0=300,dbX1=780,dbY0=800+O,dbY1=1000+O;
 T(k,'blue',()=>block(k,BL10,by,S,'blue'));T(k,'green',()=>block(k,BR10,by,S,'green'));
 k.label('blue',BL10,by-38,38,{owner:'blue',mono:true,weight:700,bounds:[BL10-S/2+10,by-S/2+10,BL10+S/2-10,by+S/2-10]});
 k.label('green',BR10,by-38,38,{owner:'green',mono:true,weight:700,bounds:[BR10-S/2+10,by-S/2+10,BR10+S/2-10,by+S/2-10]});
 T(k,'link-g',()=>k.stroke([[BR10,by+S/2+8],[BR10,750+O],[630,750+O],[630,dbY0-8]],8,{taper:[0,0]}));
 T(k,'link-b',()=>{
  if(st.seg===1){k.stroke([[BL10,by+S/2+8],[BL10,728+O]],8,{taper:[0,0]});k.stroke([[376,750+O],[450,750+O],[450,dbY0-8]],8,{taper:[0,0]});}
  else k.stroke([[BL10,by+S/2+8],[BL10,750+O],[450,750+O],[450,dbY0-8]],8,{taper:[0,0]});
 });
 T(k,'database',()=>{
  k.rect(dbX0,dbY0,dbX1,dbY1,null,{w:LW});
  soOpen(k,380,846+O,90,56,{rows:2,mono:true});
  const cs=['ok','ok','ok','ok','empty'];
  if(st.seg===1)cs[1]='cross';
  if(st.seg===2)cs[4]='new';
  cs.forEach((s,i)=>cell(k,340+i*100,945+O,80,66,s));
 });
 k.label('database',612,846+O,38,{owner:'database',mono:true,weight:700,bounds:[dbX0+4,dbY0+4,dbX1-4,dbY0+110]});
 if(st.seg===1)T(k,'lamp',()=>{k.accent=true;lamp(k,CX,1150,40,'red');k.accent=false;});
 if(st.seg===2){T(k,'lamp',()=>lamp(k,CX,1145,40,'green'));k.label('thường',CX,1224,38,{weight:700});}
 smalls(k,st,[1236]);
};
// 11 · unlike the village: a signpost's raised hand moves the whole queue at once; through DNS some visits may still stick to the old side, so switching (and switching back) is not instant
SC[11]=(k,p,st)=>{
 const y0=480,y1=1100,f=clamp(st.f);
 T(k,'khung-lang',()=>{
  k.rect(184,y0,512,y1,null,{w:LW-1});
  k.rect(194,y0+10,502,y1-10,null,{w:2.4});
  guideI(k,348,760,1.5,1);
  [0,1,2,3].forEach(i=>userI(k,240+i*62,940,20,'G'));
  arr(k,[[238,1030],[457,1030]],{fill:'G',w:12,hl:34,hw:22});
 });
 k.label('làng',348,y0+50,40,{weight:700});
 T(k,'khung-he',()=>{
  k.rect(568,y0,896,y1,null,{w:LW-1});
  k.rect(578,y0+10,886,y1-10,null,{w:2.4});
  block(k,645,660,120,'blue',{mark:false});block(k,819,660,120,'green',{mark:false});
  arr(k,[[713,660],[753,660]],{fill:'G',w:8,hl:20,hw:14});
  k.accent=true;
  const n=st.seg===1?3:(f<.5?2:1);
  for(let i=0;i<n;i++)arr(k,[[615+i*30,806],[615+i*30,730]],{fill:'R',w:9,hl:22,hw:14});
  k.accent=false;
  k.rect(627,880,837,1040,null,{w:LT+2});
 });
 k.label('hệ thống',732,y0+50,40,{weight:700});
 k.label('blue',645,640,26,{mono:true,weight:700});k.label('green',819,640,26,{mono:true,weight:700});
 k.label('TTL',732,925,36,{mono:true,weight:700});
 k.label('dùng đến ngày…',732,990,26,{weight:600});
 smalls(k,st,[1236]);
};
// ═════════════════════════ FRONT: last ═════════════════════════
// 12 · back to the front sheet: the new row full of customers, the old row still standing, the signpost man at the head of the market
SC[12]=(k,p,st)=>{
 const by=1060;
 T(k,'canh',()=>{
  ground(k,by);
  row(k,LC,by,2,{tone:'old'});row(k,RC,by,2,{tone:'new'});
  [654,714,774,834].forEach((x,i)=>(i%2?wom:man)(k,x,by+34,.46,-1));
  man(k,CX,by+40,.62,1,{guide:true,point:true});
 });
};
// 13 · next episode: the old man's brush hovers over the empty "xóm" cell of the shared ledger; customers keep trading on both sides
SC[13]=(k,p,st)=>{
 const rb=900;
 T(k,'canh',()=>{
  k.stroke([[183,rb+34],[897,rb+34]],6);
  row(k,LC,rb,2,{tone:'old'});row(k,RC,rb,2,{tone:'new'});
  wom(k,236,rb+36,.44,1);man(k,424,rb+36,.44,-1);wom(k,656,rb+36,.44,1);man(k,844,rb+36,.44,-1);
  person(k,'ongLanh',CX,1120,.7,1,{noLedger:true,noBrush:true});
  const hx=CX+64*.7,hy=1120-154*.7;
  k.stroke([[hx-6,hy+4],[hx+54,1136]],LT+2,{taper:[.2,.5]});
 });
 T(k,'so',()=>{
  soOpen(k,CX,1210,280,100,{rows:2});
  cell(k,646,1210,124,56,'empty');
 });
 if(st.seg>=1)k.label('xóm',646,1210,36,{weight:700});
};
