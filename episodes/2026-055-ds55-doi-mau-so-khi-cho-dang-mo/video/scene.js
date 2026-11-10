import {ell,q,LW,LT} from './kit.js';
import {topBand,bottomBands} from './common.js';
import {put,soOpen,userI,node,dashRect,paperSlip,threadBand,tickI} from './props.js';
import {stall,row,miniStall,arr,lamp,cell} from './props54.js';
import {xom,hoiI,arrow2,userN,ico,phieu,bienX,bienPhuVai} from './props55.js';

export const PH=Object.fromEntries(Array.from({length:14},(_,i)=>[i+1,25]));
export const BACK=[7,8,9,10,11];
export const BACKGHOST=12;
const clamp=v=>Math.max(0,Math.min(1,v));
const lerp=(a,b,t)=>a+(b-a)*t;
const ease=v=>{v=clamp(v);return v*v*(3-2*v);};
const CX=540,LC=332,RC=748;   // sheet axis; centres of the left (old) and right (new) rows: symmetric about 540
const T=(k,name,fn,o)=>k.tag(name,fn,o);

export function drawOrn(k){k.setOff(0);k.tag('ornament',()=>{topBand(k);bottomBands(k);},{bg:true});}
export function drawArt(k,id,phase,p,st){
 const dx=k.dx;k.setOff(dx);   // ds55: the two ornament bands are printed once by main.js (static, never re-revealed)
 k.noRed=BACK.includes(id);
 SC[id](k,p,st);
}
const person=(k,who,x,by,s,dir=1,opt={})=>T(k,`person:${who}@${Math.round(x)}`,()=>put(k,who,x,by,s,dir,opt));
const man=(k,x,by,s,dir=1,o={})=>person(k,'danNonLa',x,by,s,dir,{noLetter:true,...o});
const wom=(k,x,by,s,dir=1,o={})=>person(k,'danQuaiThao',x,by,s,dir,o);
function nodeL(k,name,x,y,w,h,fill,label,size=44,o={}){
 T(k,'node:'+name,()=>{if(fill==='R')k.accent=true;node(k,x,y,w,h,fill,!!o.solid);k.accent=false;});
 if(label)k.label(label,x,y+(o.ly||0),size,{owner:'node:'+name,bounds:o.bounds===null?null:[x-w/2+10,y-h/2+10,x+w/2-10,y+h/2-10],mono:!!o.mono,col:o.col,weight:o.weight,wrap:o.wrap});
}
const SMALL=44;
function smalls(k,st,ys,only){(st.small||[]).filter(t=>!only||only(t)).forEach((t,i)=>k.label(t,CX,ys[i]??ys[ys.length-1],SMALL,{weight:600,wrap:760}));}
const ground=(k,by)=>k.stroke([[183,by+34],[897,by+34]],6);   // fixes the art group at x 178..902 (centre 540)
const monoW=(t,s)=>t.length*s*.6;
// scaled row of stalls: local origin = centre of the row, feet line
const rowAt=(k,cx,by,s,opt)=>k.at(cx,by,s,1,()=>row(k,0,0,2,opt));
const SC={};

// ═════════════════════════ FRONT ═════════════════════════
// 1 · hook: Ông Lành, the brush hanging over a new empty cell next to the old one; behind him both rows keep selling, customers walk on
SC[1]=(k,p,st)=>{
 const rb=830,lt=st.lt;
 T(k,'canh',()=>{
  ground(k,rb);
  row(k,LC,rb,2,{tone:'old'});row(k,RC,rb,2,{tone:'new'});
  const n=st.seg===0?3:5;
  for(let i=0;i<n;i++){const u=((lt*.045+i/n)%1+1)%1,x=lerp(236,844,u);(i%2?wom:man)(k,x,rb+36,.44,1);}
  person(k,'ongLanh',CX,1090,.78,1,{noLedger:true,noBrush:true});
  const hx=CX+64*.78,hy=1090-154*.78,j=st.seg===0?[0,5,-4][st.phase%3]:0;
  k.stroke([[hx-6,hy+4],[650+j,1112]],LT+2,{taper:[.2,.5]});
 });
 T(k,'so',()=>{soOpen(k,CX,1200,400,110,{rows:2});cell(k,432,1200,150,56,'ok');cell(k,650,1200,150,56,'empty');});
};
// 2 · the village seen from above (2a, same unit and coordinates as ds53 beat 2b), then the ledger page with three lines "Hai" (2b)
SC[2]=(k,p,st)=>{
 if(st.seg===0){
  const yA=st.top+112,yM=yA+260,yB=yM+260,f=clamp(st.f);
  const spots=[[CX,yM,0],[330,yA,2],[750,yA,4],[330,yB,1],[750,yB,3]];
  const fl=i=>ease(f*5.2-i*.8);
  spots.forEach(([x,y,kind],i)=>T(k,'xom'+kind,()=>xom(k,x,y,kind,fl(i))));
  const links=[[[430,yA+70],[442,yM-110],1],[[650,yA+70],[638,yM-110],2],[[444,yM+70],[430,yB-108],3],[[636,yM+70],[650,yB-108],4]];
  links.forEach(([a,b,i])=>{if(fl(i)>.4)T(k,'link'+i,()=>threadBand(k,a,b,0,2.6));});
  return;
 }
 const y0=st.top+34,ys=[y0+205,y0+355,y0+505];
 T(k,'page',()=>{
  k.rect(180,y0,900,y0+640,null,{w:LW});
  k.rect(210,y0+30,420,y0+110,null,{w:LT+1});
  k.stroke([[210,y0+150],[870,y0+150]],LT);
  ys.forEach((y,i)=>{k.stroke([[210,y+72],[870,y+72]],LT-.8);userN(k,520,y+6,34,i);});
  hoiI(k,790,ys[1]+6,1.5);
 });
 k.label('Tên',315,y0+70,52,{owner:'page',mono:true,bounds:null});
 ys.forEach(y=>k.label('Hai',330,y+6,52,{owner:'page',bounds:null}));
};
// 3 · the cell splits in two (3a, with the old and new form slips), the closed-market sign struck through by a big X (3b), both rows read and write ONE ledger (3c)
SC[3]=(k,p,st)=>{
 const f=clamp(st.f);
 if(st.seg===0){
  const split=f>.3,y0=st.top+22;
  T(k,'so-chia',()=>{
   k.rect(250,y0,830,y0+246,null,{w:LW});
   if(!split)k.rect(290,y0+28,790,y0+108,null,{w:LT+1});
   else{k.rect(290,y0+28,510,y0+108,null,{w:LT+1});cell(k,680,y0+68,220,80,'empty');}
   k.stroke([[290,y0+158],[790,y0+158]],LT-.8);k.stroke([[290,y0+206],[790,y0+206]],LT-.8);
  });
  if(!split)k.label('Tên',CX,y0+68,52,{owner:'so-chia',mono:true,bounds:null});
  else{k.label('Tên',400,y0+68,52,{owner:'so-chia',mono:true,bounds:null});k.label('Xóm',680,y0+68,52,{owner:'so-chia',mono:true,bounds:null});}
  const py=y0+246+165;
  T(k,'phieu-cu',()=>{phieu(k,310,py,240,150,1);k.stroke([[310,py+75],[310,py+112]],LT);k.rect(190,py+112,430,py+184,null,{w:LT+1});});
  k.label('SẮP BỎ',310,py+148,48,{owner:'phieu-cu',bounds:null});
  T(k,'phieu-moi',()=>phieu(k,770,py,240,150,2));
  return;
 }
 if(st.seg===1){
  T(k,'canh',()=>{
   bienX(k,CX,st.top+250,520,190,true);
   ground(k,1090);
   rowAt(k,LC,1090,.7,{tone:'old'});rowAt(k,RC,1090,.7,{tone:'new'});
   [0,1,2].forEach(i=>{const u=((st.lt*.05+i*.33)%1);man(k,lerp(250,540,u)+0,1126,.36,1);});
   [0,1,2].forEach(i=>{const u=((st.lt*.05+i*.33+.15)%1);wom(k,lerp(830,540,u),1126,.36,-1);});
  });
  k.label('Đóng chợ',CX,st.top+250,52,{owner:'canh',bounds:null});
  return;
 }
 const rb=800;
 T(k,'canh',()=>{
  ground(k,rb);
  row(k,LC,rb,2,{tone:'old'});row(k,RC,rb,2,{tone:'new'});
  [[LC,-1],[RC,1]].forEach(([c,sd])=>{const a=[c+sd*-20,rb+40],b=[CX+sd*110,990],mid=[(a[0]+b[0])/2+sd*30,(a[1]+b[1])/2-10],pts=q(a,mid,b,10);
   k.shape([...pts.map(([x,y])=>[x,y-3.2]),...pts.map(([x,y])=>[x,y+3.2]).reverse()],'R',{w:1.8});});
  person(k,'ongLanh',CX,1160,.62,1,{noLedger:true,noBrush:true});
  soOpen(k,CX,1066,240,150,{rows:3});
  man(k,246,rb+36,.5,1,{point:true});wom(k,400,rb+36,.5,1);
  wom(k,680,rb+36,.5,-1);man(k,834,rb+36,.5,-1,{point:true});
 });
};
// big ledger with two header cells; ongLanh behind it. states: tên 'ok'|'cross'|'empty'; xom 'none'|'empty'|'new'
function bigSo(k,cy,tenState,xomState,tenLabel=true,xomLabel=true){
 T(k,'so',()=>{
  soOpen(k,CX,cy,470,170,{rows:2});
  cell(k,430,cy,180,70,tenState);
  if(xomState!=='none')cell(k,650,cy,180,70,xomState);
 });
 if(tenLabel&&tenState!=='empty')k.label('Tên',430,cy,52,{owner:'so',mono:true,bounds:null});
 if(xomLabel&&xomState!=='none')k.label('Xóm',650,cy,52,{owner:'so',mono:true,bounds:null});
}
// 4 · Cụ Bá points at the ledger (4a); Ông Lành rules the new cell "Xóm", left empty (4b); the old counter writes as before, the thread touches only "Tên" (4c)
SC[4]=(k,p,st)=>{
 const f=clamp(st.f),sb=700;
 T(k,'canh',()=>{
  ground(k,sb);
  rowAt(k,LC,sb,.7,{tone:'old'});rowAt(k,RC,sb,.7,{tone:'new'});
  person(k,'ongLanh',CX,955,.72,1,{noLedger:true,noBrush:true});
  k.reserve(183,1100,897,1130);
  if(st.seg===0)person(k,'cuBa',238,1165,.52,1,{pointDown:true});
  if(st.seg===2){
   man(k,LC,sb+36,.4,1);
   threadBand(k,[LC,sb+46],[420,962],0,3);
  }else man(k,LC,sb+36,.4,1);
  man(k,RC,sb+36,.4,-1);
 });
 const xs=st.seg===0?'none':(st.seg===1&&f<.25?'none':'empty');
 bigSo(k,1000,'ok',xs,true,xs!=='none'&&(st.seg>1||f>.5));
};
// the six-icon strip shared by beats 5 and 6 (no lettering)
function strip(k,cy,sz,pitch,lit,dashedLast=false){
 T(k,'dai',()=>{for(let i=0;i<6;i++)ico(k,i,CX+(i-2.5)*pitch,cy,sz,lit(i),dashedLast&&i===5);});
}
// 5 · new counter writes two cells (5a); copying line by line (5b); signs "read the new cell" hung on the counters (5c); the old cell is struck out (5d)
SC[5]=(k,p,st)=>{
 const f=clamp(st.f),g=900;
 smalls(k,st,[1225]);
 strip(k,1130,84,120,i=>st.seg===0?i<=1&&(i===0||f>.35):st.seg===1?i<=2:st.seg===2?i<=3:i<=5&&(i<4||f>.3)&&(i<5||f>.6));
 if(st.seg===0){
  T(k,'canh',()=>{
   ground(k,g);
   stall(k,290,g,{tone:'new'});
   wom(k,440,g+34,.56,1);
   threadBand(k,[486,g-135],[640,g-96],0,3);threadBand(k,[486,g-135],[770,g-96],-30,3);
  });
  T(k,'so',()=>{soOpen(k,700,g-120,320,160,{rows:2});cell(k,640,g-120,110,60,'ok');cell(k,770,g-120,110,60,'new');});
 }else if(st.seg===1){
  const n=Math.min(3,Math.floor(f*4.2));
  T(k,'canh',()=>{
   ground(k,1030);
   person(k,'ongLanh',390,1060,.7,1,{noLedger:true,noBrush:true});
   man(k,700,1064,.56,-1);
   k.stroke([[470,880],[470,890]],1);
  });
  T(k,'so',()=>{
   k.rect(320,520,760,770,null,{w:LW});
   [0,1,2].forEach(i=>{cell(k,440,580+i*74,150,56,'ok');cell(k,640,580+i*74,150,56,i<n?'new':'empty');if(i<n)k.stroke([[520,580+i*74],[558,580+i*74]],LT+1);});
  });
  if(f>.45&&f<.8)T(k,'hoi',()=>hoiI(k,700,880,1.0));
 }else if(st.seg===2){
  const xs=[250,540,830];
  T(k,'canh',()=>{
   ground(k,g+20);
   xs.forEach((x,i)=>{
    stall(k,x,g+20,{tone:i===0?'old':'new'});
    const on=ease(f*3.2-i*.8);
    if(on>0){const y=lerp(560,600,on);k.rect(x-45,y-35,x+45,y+35,null,{w:LW-1});k.rect(x-14,y-14,x+14,y+14,'G',{w:LT});k.stroke([[x-24,y+36],[x-24,g+20-266]],LT+1);k.stroke([[x+24,y+36],[x+24,g+20-266]],LT+1);}
   });
  });
 }else{
  const state=f<.35?'ok':f<.7?'cross':'empty';
  T(k,'canh',()=>{
   ground(k,740);
   k.at(250,740,.7,1,()=>stall(k,0,0,{tone:'new'}));
   man(k,380,776,.5,1);
   k.stroke([[396,620],[410,570]],LT+2,{taper:[.2,.5]});
   person(k,'ongLanh',CX,1015,.7,1,{noLedger:true,noBrush:true});
   k.reserve(183,1062,897,1070);
  });
  T(k,'so',()=>{soOpen(k,CX,945,500,170,{rows:2});cell(k,420,945,190,70,state);cell(k,660,945,190,70,'new');});
 }
};
// 6 · the base picture (ds54 beat 6) shrunk; strip of six icons; then the ledger with two cells and a calendar that grows
function base6(k,Y0,S,seg){
 const M=x=>CX+(x-CX)*S,Y=y=>Y0+(y-800)*S,rb=800;
 T(k,'canh',()=>{
  k.stroke([[M(183),Y(rb+34)],[M(897),Y(rb+34)]],6*Math.max(.6,S));
  rowAt(k,M(LC),Y(rb),S,{tone:'old'});rowAt(k,M(RC),Y(rb),S,{tone:'new'});
  [[LC,-1],[RC,1]].forEach(([c,sd])=>{const a=[M(c+sd*-20),Y(rb+40)],b=[M(CX+sd*110),Y(990)],mid=[(a[0]+b[0])/2+sd*30*S,(a[1]+b[1])/2-10*S],pts=q(a,mid,b,10);
   k.shape([...pts.map(([x,y])=>[x,y-3.2*S]),...pts.map(([x,y])=>[x,y+3.2*S]).reverse()],'R',{w:1.8});});
  person(k,'ongLanh',CX,Y(1160),.62*S,1,{noLedger:true,noBrush:true});
  soOpen(k,CX,Y(1066),240*S,150*S,{rows:3});
  man(k,M(246),Y(rb+36),.5*S,1,{point:true});wom(k,M(400),Y(rb+36),.5*S,1);
  wom(k,M(680),Y(rb+36),.5*S,-1);man(k,M(834),Y(rb+36),.5*S,-1,{point:true});
 });
}
SC[6]=(k,p,st)=>{
 const f=clamp(st.f);
 if(st.seg===0){
  base6(k,730,.72,0);
  strip(k,1075,72,112,i=>i<5&&f>i*.14||(i===5),true);
 }else{
  const n=Math.min(6,3+Math.floor(f*4));
  T(k,'so',()=>{soOpen(k,CX,620,380,160,{rows:2});cell(k,440,620,150,64,'ok');cell(k,640,620,150,64,'new');});
  T(k,'lich',()=>{
   k.reserve(184,760,896,842);
   const x0=CX-(n-1)*66;
   for(let i=0;i<n;i++)paperSlip(k,x0+i*132,800,108,80,i);
  });
  T(k,'canh',()=>{ground(k,1085);person(k,'ongLanh',CX,1115,.62,1,{noLedger:true,noBrush:true});});
 }
 smalls(k,st,[1215]);
};
// ═════════════════════════ BACK ═════════════════════════
// 7 · the sign turns the sheet: the ledger as a database with two columns, two programs sharing it, then the red name of the idea
SC[7]=(k,p,st)=>{
 k.reserve(184,470,896,1110);
 T(k,'so-db',()=>{
  soOpen(k,CX,700,380,180,{rows:0,mono:true});
  cell(k,440,700,120,110,'ok');cell(k,640,700,120,110,'new');
 });
 if(st.seg>=1){
  nodeL(k,'cu',352,990,330,240,null,'chương trình cũ',44,{bounds:null,ly:40,wrap:290});
  nodeL(k,'moi',728,990,330,240,null,'chương trình mới',44,{bounds:null,ly:40,wrap:290});
  T(k,'ms-cu',()=>miniStall(k,352,950,44,44));T(k,'ms-moi',()=>miniStall(k,728,950,44,44));
  T(k,'link-l',()=>k.stroke([[390,862],[450,816]],LT+2));
  T(k,'link-r',()=>k.stroke([[690,862],[630,816]],LT+2));
  k.label('đổi cấu trúc dữ liệu\nkhi hệ thống vẫn chạy',CX,530,44,{weight:600,wrap:760});
 }
 if(st.seg>=2)k.label('ô = cột (column)',CX,1200,44,{weight:600});
};
// 8 · the six-row column (no numbers): expand = rows 1-2, contract = rows 5-6
SC[8]=(k,p,st)=>{
 const ys=[0,1,2,3,4,5].map(i=>570+112*i),sg=st.seg;
 const labels=[null,'ghi cả hai','backfill','chuyển đọc','ngừng ghi cũ','bỏ cũ'];
 const show=i=>sg>=([1,1,2,3,4,4][i]);
 T(k,'cot',()=>{
  k.reserve(184,530,896,1170);
  ys.forEach((y,i)=>{
   if(!show(i))return;
   ico(k,i,226,y,76,true);
   if(i<5&&show(i+1)){k.stroke([[226,y+42],[226,y+66]],LT+1);k.stroke([[216,y+55],[226,y+66],[236,y+55]],LT+1);}
  });
  if(sg>=1)k.stroke([[612,534],[634,534],[634,718],[612,718]],LT+2);
  if(sg>=4)k.stroke([[612,982],[634,982],[634,1166],[612,1166]],LT+2);
 });
 ys.forEach((y,i)=>{const t=labels[i];if(!t||!show(i))return;const mono=i===2,w=mono?monoW(t,44):k.M(t,44,700);k.label(t,296+w/2,y,44,{owner:'cot',mono,bounds:null});});
 k.label('expand',792,626,44,{owner:'cot',mono:true,bounds:null});
 k.label('contract',792,1074,44,{owner:'cot',mono:true,bounds:null});
 k.label('còn gọi parallel change',CX,478,44,{weight:600});
};
// 9 · signal table: both programs touch the ledger bar on rows 1-5 (green lamps); on row 6 the old arrow breaks (red frame)
SC[9]=(k,p,st)=>{
 const f=clamp(st.f),sg=st.seg,ys=[0,1,2,3,4,5].map(i=>630+100*i);
 nodeL(k,'cu',352,516,336,80,null,'bản cũ',44,{bounds:null});
 nodeL(k,'moi',728,516,336,80,null,'bản mới',44,{bounds:null});
 T(k,'bang',()=>{
  k.reserve(182,590,898,1190);
  if(sg>=2){k.accent=true;k.rect(185,ys[5]-54,889,ys[5]+54,'R',{w:LW});k.rect(193,ys[5]-46,881,ys[5]+46,null,{w:3});k.accent=false;}
  node(k,CX,880,80,580,'G');
  ys.forEach((y,i)=>{
   ico(k,i,240,y,64,true);
   miniStall(k,350,y+26,52,52);miniStall(k,730,y+26,52,52);
   const lit5=sg===1?(f*7>i+.5):sg>=2;
   if(i<5&&lit5){arr(k,[[396,y],[484,y]],{fill:'G',w:9,hl:24,hw:16});arr(k,[[690,y],[596,y]],{fill:'G',w:9,hl:24,hw:16});lamp(k,850,y,20,'green');}
   if(i===5&&sg>=2){
    for(let x=396;x<470;x+=24)k.stroke([[x,y],[x+12,y]],LT,{taper:[0,0]});
    arr(k,[[690,y],[596,y]],{fill:'G',w:9,hl:24,hw:16});
    k.accent=true;lamp(k,850,y,20,'red');k.accent=false;
   }
  });
 });
};
// 10 · the price: the strip of six cells, the calendar growing, the swollen ledger; last cell unfinished (10b), red, no way back (10c)
SC[10]=(k,p,st)=>{
 const f=clamp(st.f),sg=st.seg,cy=612,sz=96,pitch=120;
 T(k,'dai',()=>{
  k.reserve(180,cy-60,900,cy+60);
  for(let i=0;i<6;i++){
   const x=CX+(i-2.5)*pitch;
   if(i===5&&sg===1)dashRect(k,x-48,cy-48,x+48,cy+48,16,10,LW-2);
   else if(i===5&&sg===2){k.accent=true;k.rect(x-sz/2-8,cy-sz/2-8,x+sz/2+8,cy+sz/2+8,'R',{w:LW});k.accent=false;k.rect(x-sz/2,cy-sz/2,x+sz/2,cy+sz/2,null,{w:LT});ico(k,5,x,cy,sz,false);}
   else ico(k,i,x,cy,sz,true);
   if(i===5&&sg===1)hoiI(k,x,cy-6,1.0);
  }
 });
 T(k,'lich',()=>{
  const n=sg===0?lerp(.2,1,ease(f)):1,half=350*n;
  k.reserve(184,776,896,830);
  k.stroke([[CX-half,800],[CX+half,800]],LT+2);
  for(let x=CX;x<=CX+half;x+=60){k.stroke([[x,788],[x,812]],LT);if(x>CX)k.stroke([[2*CX-x,788],[2*CX-x,812]],LT);}
 });
 if(sg===2)T(k,'down-ngat',()=>{
  k.reserve(184,682,896,740);
  k.accent=true;
  k.rect(776,707,846,717,'R',{w:1.8});
  arr(k,[[730,712],[612,712]],{fill:'R',w:10,hl:30,hw:19});
  k.accent=false;
 });
 T(k,'so-phinh',()=>{
  const s=sg===0?lerp(1,1.1,ease(f)):1.1;
  k.at(CX,970,s,1,()=>{soOpen(k,0,0,360,200,{rows:0,mono:true});cell(k,-70,0,110,120,'ok');cell(k,70,0,110,120,'new');},0,0);
 });
};
// 11 · unlike the village: the village strip above; below a PostgreSQL-style lock bar over a table
SC[11]=(k,p,st)=>{
 const sg=st.seg,f=clamp(st.f);
 T(k,'lang',()=>{
  k.rect(186,425,894,556,null,{w:LW-1});
  [330,410].forEach(x=>miniStall(k,x,542,48,48));[670,750].forEach(x=>miniStall(k,x,542,48,48));
  soOpen(k,CX,520,160,44,{rows:1,mono:true});
 });
 k.label('làng',CX,461,44,{owner:'lang',weight:700,bounds:null});
 if(sg>=1){
  k.label('ví dụ PostgreSQL',CX,598,44,{weight:600});
  const dy=lerp(679,874,ease(f*1.8));
  T(k,'diagram',()=>{
   k.reserve(184,640,896,925);
   [0,1,2,3].forEach(i=>miniStall(k,214+i*60,704,44,44));
   if(sg===1)node(k,725,679,320,72,null);
   k.accent=true;node(k,CX,772,700,72,'R');k.accent=false;
   node(k,CX,874,700,90,null);
   if(sg>=2)node(k,770,dy,220,72,null);
  });
  if(sg===1)k.label('ALTER TABLE',725,679,44,{owner:'diagram',mono:true,bounds:null});
  k.label('ACCESS EXCLUSIVE',420,772,44,{owner:'diagram',mono:true,bounds:null});
  k.label('table',300,874,44,{owner:'diagram',mono:true,bounds:null});
  if(sg>=2)k.label('DEFAULT',770,dy,44,{owner:'diagram',mono:true,bounds:null});
 }
 (st.small||[]).forEach(t=>t.startsWith('thêm cột')?k.label(t,CX,1058,SMALL,{weight:600,wrap:716}):k.label(t,CX,1225,SMALL,{weight:600,wrap:760}));
};
// ═════════════════════════ FRONT: last ═════════════════════════
// 12 · back to the front sheet: the three of them round the ledger with two cells, the market behind
SC[12]=(k,p,st)=>{
 const rb=700;
 T(k,'canh',()=>{
  ground(k,rb);
  rowAt(k,LC,rb,.6,{tone:'old'});rowAt(k,RC,rb,.6,{tone:'new'});
  [236,420].forEach((x,i)=>(i%2?wom:man)(k,x,rb+34,.34,1));[660,844].forEach((x,i)=>(i%2?man:wom)(k,x,rb+34,.34,-1));
  person(k,'baHai',330,1020,.66,1);
  person(k,'ongLanh',CX,1020,.66,1,{noBrush:true});
  person(k,'chiLai',750,1020,.66,-1);
 });
 T(k,'so',()=>{soOpen(k,CX,1100,400,100,{rows:1});cell(k,440,1100,150,60,'ok');cell(k,640,1100,150,60,'ok');});
 k.label('Tên',440,1100,52,{owner:'so',mono:true,bounds:null});k.label('Xóm',640,1100,52,{owner:'so',mono:true,bounds:null});
};
// 13 · teaser: four covered signs, one per counter; Cam looks, steps back; no switch, no lifted cloth
SC[13]=(k,p,st)=>{
 const rb=900,f=clamp(st.f),back=f>.5;
 T(k,'canh',()=>{
  ground(k,rb);
  row(k,LC,rb,2,{tone:'old'});row(k,RC,rb,2,{tone:'new'});
  [LC-70,LC+70,RC-70,RC+70].forEach(x=>bienPhuVai(k,x,570,24));
  wom(k,236,rb+36,.44,1);man(k,424,rb+36,.44,-1);wom(k,656,rb+36,.44,1);man(k,844,rb+36,.44,-1);
  person(k,'camLon',back?CX-18:CX,back?1130:1104,.74,1);
 });
};
