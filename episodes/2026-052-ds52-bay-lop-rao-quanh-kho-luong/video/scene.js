import {ell,q,LW,LT} from './kit.js';
import {topBand,bottomBands,arrow,fence,dinh} from './common.js';
import {put,lantern,hom,chia,lockI,soOpen,tableSo,motifStrip,diemCanh,paperSlip,trangSo,userI,lampMono,sack,dashRect,plusI,node,frames} from './props.js';
import {holeI,ringBars,khoTop,trong,trongMono,doorI,nha,cau,homSao,quaCan,icoLayer,slice,kinhLup,gach,banhRang,quay,rao} from './props52.js';
import {kho3} from './props.js';

export const PH=Object.fromEntries(Array.from({length:14},(_,i)=>[i+1,25]));
export const BACK=[7,8,9,10,11,12];
export const BACKGHOST=13;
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
function nodeL(k,name,x,y,w,h,fill,label,size=44,o={}){
 T(k,'node:'+name,()=>{
  if(fill==='R')k.accent=true;
  node(k,x,y,w,h,fill,!!o.solid);
  k.accent=false;
 });
 if(label)k.label(label,x,y,size,{owner:'node:'+name,bounds:o.bounds===null?null:[x-w/2+10,y-h/2+10,x+w/2-10,y+h/2-10],mono:!!o.mono,col:o.col,weight:o.weight});
}
// small line(s) under the picture: st.small texts, each in its own slot
function smalls(k,st,ys){(st.small||[]).forEach((t,i)=>k.label(t,CX,ys[i]??ys[ys.length-1],40,{weight:600,wrap:760}));}
const NX=88,PW=56,SX=i=>CX+(i-3)*NX;   // seven slices: centres, width

const SC={};
// ═════════════════════════ FRONT ═════════════════════════
// 1 · hook: every door has a guard comparing a stamped paper with the hanging sample; the little back door has nobody
SC[1]=(k,p,st)=>{
 const by=1100,H=290,xs=[286,472,658,819],ws=[150,150,150,100];
 T(k,'trang',()=>{k.shape(ell(810,560,32,32,18),null,{w:LW});});
 xs.forEach((x,i)=>T(k,'nha'+i,()=>{
  nha(k,x,by,ws[i],H,'G');
  doorI(k,x,by,ws[i]*.42,i===3?130:170,'Y');
  if(i===0){k.rect(x-66,by-H*.55,x-34,by-H*.55+48,null,{w:LT+1});k.dot('R',x-50,by-H*.55+24,9);}   // the sample stamp hung beside the first door
  if(i===3){const sw=Math.sin(st.phase*1.3)*7;lantern(k,x+sw,by-H+92,.85);}
 }));
 person(k,'danNonLa',xs[0]-12,by-20,.56,1);
 person(k,'danQuaiThao',xs[1],by-20,.56,1);
 person(k,'danNonLa',xs[2]-12,by-20,.56,1);
 T(k,'dat',()=>{k.stroke([[200,by+34],[880,by+34]],6);});
};
// 2 · seven small pictures, each with a torn hole at the weak spot of that episode (pictures only, no count, no one-to-one with the seven layers)
const D=40;   // cards are 680 x 440, content sits on a ground line at y 1000
const CARD=[
 (k,h)=>{ // ds45: the bearer paper dropped outside the store door
  T(k,'kho',()=>kho3(k,400,1020+D,.38,{locks:'none'}));
  T(k,'giay',()=>{paperSlip(k,655,1000+D,120,80,0);if(h)holeI(k,655,1000+D,38,24);});
  person(k,'danNonLa',800,1050+D,.55,-1,{noLetter:true});
 },
 (k,h)=>{ // ds46: the đình, four houses tied to it by thread
  T(k,'dinh',()=>{k.at(540,1030+D,.46,1,()=>{dinh(k);if(h)holeI(k,720,760,70,26);},720,1066);});
  [[270,1040+D],[270,905+D],[810,1040+D],[810,905+D]].forEach(([x,y],i)=>T(k,'nha'+i,()=>{
   nha(k,x,y,58,52);const sd=x<540?1:-1;k.stroke([[x+sd*33,y-26],[x+sd*80,y-26+(y<1000+D?-6:6)]],LT);
  }));
 },
 (k,h)=>{ // ds47: the key chest with a guard
  T(k,'hom',()=>{hom(k,450,1040+D,.9);if(h)k.at(450,1040+D,.9,1,()=>holeI(k,0,-108,52,12));});
  person(k,'danNonLa',720,1050+D,.58,-1,{noLetter:true});
 },
 (k,h)=>{ // ds48: ông Lành reads a ledger of carved signs
  person(k,'ongLanh',350,1050+D,.58,1,{noLedger:true});
  T(k,'so',()=>{
   soOpen(k,665,880+D,250,175,{rows:0});
   motifStrip(k,602,850+D,104,'ink','R',1,2.4);motifStrip(k,602,905+D,104,'ink','R',1,2.4);motifStrip(k,728,845+D,104,'ink','R',1,2.4);
   if(h){holeI(k,728,908+D,48,22);k.stroke([[694,900+D],[762,900+D]],LT);k.stroke([[694,918+D],[748,918+D]],LT);}
   else motifStrip(k,728,905+D,104,'ink','R',1,2.4);
  });
 },
 (k,h)=>{ // ds49: stamped bill of lading, bác Thiết snaps an iron bar
  person(k,'bacThiet',350,1050+D,.58,1);
  T(k,'giay',()=>{paperSlip(k,660,800+D,150,96,2);k.dot('R',710,836+D,10);});
  T(k,'sat',()=>{
   k.shape([[530,992+D],[650,974+D],[652,998+D],[532,1016+D]],'K',{w:LT+1,sharp:true});
   k.shape([[690,1006+D],[800,1038+D],[794,1062+D],[684,1030+D]],'K',{w:LT+1,sharp:true});
   if(h)holeI(k,585,997+D,28,8,12);
  });
 },
 (k,h)=>{ // ds50: guard hut, a ledger page with a broken thread, a code slip flying right
  T(k,'diem',()=>diemCanh(k,330,1040+D,.52));
  T(k,'trang',()=>{trangSo(k,570,790+D,150,230,{v:1,edited:true});if(h)holeI(k,570,975+D,42,20);});
  T(k,'giay',()=>{paperSlip(k,780,880+D,100,66,2);});
 },
 (k,h)=>{ // ds51: a guard checks the paper; chị Lái passes the door her paper allows
  person(k,'danQuaiThao',350,1050+D,.56,1);
  T(k,'cua',()=>{
   k.rect(494,880+D,512,1050+D,'Y',{w:LT+2});k.rect(608,880+D,626,1050+D,'Y',{w:LT+2});k.rect(484,862+D,636,882+D,'Y',{w:LT+2});
   if(h)holeI(k,560,975+D,34,66);
  });
  person(k,'chiLai',758,1050+D,.53,-1);
 },
];
SC[2]=(k,p,st)=>{
 const N=7,u=clamp(st.lt/st.dur),i=Math.min(N-1,Math.floor(u*N)),r=u*N-i;
 const x0=200,x1=880,y0=660,y1=1120;
 if(r<.16){T(k,'card',()=>{k.rect(CX-34,y0,CX+34,y1,null,{w:LW});});return;}   // the card is turning: seen edge-on for one beat of the animation
 T(k,'card',()=>{k.rect(x0,y0,x1,y1,null,{w:LW});k.rect(x0+10,y0+10,x1-10,y1-10,null,{w:3});});
 CARD[i](k,r>.55);
};
// 3 · the plan, seen from above: seven nested frames, the store in the middle; the caption slot names one layer at a time
const HALF=[320,280,240,200,160,120,80],RING=['Y',null,'G',null,'R',null,'G'];
const LAYER=['trạm ở cổng','tờ có dấu','sổ quyền','hòm giữ chìa','sổ mật mã','sổ ra vào','tuần đêm'];
SC[3]=(k,p,st)=>{
 const cy=820;
 for(let i=0;i<7;i++)if(st.seg>=i+1)T(k,'khung'+i,()=>ringBars(k,CX,cy,HALF[i],12,RING[i]));
 T(k,'kho',()=>khoTop(k,CX,cy,100,80));
 if(st.seg>=1){
  const i=st.seg-1,text=LAYER[i],w=k.M(text,44,700),x0=CX-(100+24+w)/2;
  T(k,'ico',()=>icoLayer(k,i,x0+50,1218));
  k.label(text,x0+124+w/2,1218,44,{weight:700});
 }
};
// 4 · cross-section of the store: outer room (small door, table with the ledger, lantern), inner room (sacks, locked door)
SC[4]=(k,p,st)=>{
 const X0=190,X1=890,Y0=700,Y1=1090,XM=540;
 if(st.seg<=1){
  T(k,'kho-cat',()=>{
   k.rect(X0,Y0,X1,Y1,null,{w:LW});
   k.shape([[X0-6,Y0],[XM,Y0-100],[X1+6,Y0]],'R',{w:LW,sharp:true});
   k.stroke([[XM,Y0+2],[XM,Y1-2]],LW);
   k.rect(X0,Y1-100,X0+34,Y1,'Y',{w:LW-2});                  // the little back door
   k.rect(XM-26,Y1-130,XM+26,Y1,'Y',{w:LW-2});               // the inner door
   const sh=st.seg===1?((st.phase%2)?3:-3):0;
   lockI(k,XM+sh,Y1-60,.8);
  });
  T(k,'ban',()=>tableSo(k,295,Y1-148,120,{rows:3,legH:100}));
  T(k,'den',()=>lantern(k,360,Y0+70,.7));
  T(k,'bao',()=>{[640,716,792].forEach(x=>sack(k,x,Y1-24,.55));sack(k,678,Y1-24-47,.55);sack(k,754,Y1-24-47,.55);});
  person(k,'nguoiLa',st.seg===0?440:462,Y1-24,.5,1);
 }else{
  person(k,'nguoiLa',330,1040,.62,1,{book:true});
  T(k,'so',()=>{
   soOpen(k,700,850,340,250,{rows:0});
   [790,840,890,940].forEach((y,i)=>{motifStrip(k,615,y-(i?0:0),140,'ink','R',1,2.6);motifStrip(k,785,y,140,'ink','R',1,2.6);});
  });
 }
};
// 5 · Tuần sees the shadow and beats the drum; the little door is closed; the ledger is copied from the copy in the next village
SC[5]=(k,p,st)=>{
 const by=1120;
 if(st.seg===0){
  const f=clamp(st.f);
  person(k,'anhTuan',250,by,.68,1);
  T(k,'trong',()=>trong(k,415,by,1.05));
  T(k,'tieng',()=>{const ph=st.phase%2;[0,1,2].forEach(i=>{const r=20+i*16+ph*5;k.stroke(q([505+r*.2,by-130-r*.6],[515+r,by-148-r*.2],[515+r*.9,by-126+r*.2],5),LT,{taper:[.2,.2]});});});
  T(k,'luy',()=>{
   put(k,'nguoiLa',lerp(668,735,f),by,lerp(.62,.44,f),1,{book:true});
   fence(k,by-240,by,700,800,[],5);
  });
 }else if(st.seg===1){
  T(k,'cua',()=>{k.rect(250,by-270,600,by,'G',{w:LW});doorI(k,425,by,130,190,'Y');});
  person(k,'danNonLa',730,by,.75,-1);
 }else if(clamp(st.f)<.5){
  person(k,'ongLanh',330,by,.8,1);
  T(k,'ban',()=>tableSo(k,625,by-190,300,{rows:3,legH:190}));
  T(k,'chia',()=>chia(k,840,by-80,.5,0,1));
 }else{
  T(k,'cau',()=>{
   cau(k,567,by,560);
   const f=clamp((st.f-.5)/.5);put(k,'danQuaiThao',lerp(387,632,f),by-30,.7,1,{noLetter:true});
   homSao(k,lerp(387,632,f)+110,by-30,1);
  });
 }
};
// 6 · lớp nào cũng có lỗ, nhưng khác loại; giá; phiền quá thì lách
const PHEN=[
 {fill:'Y',pat:0},{fill:null,pat:1},{fill:null,pat:4},{fill:'K',pat:0},{fill:'G',pat:2},{fill:'R',pat:0},{fill:null,pat:3},
];
const PHEN_GAP=[640,790,700,850,740,820,670];
SC[6]=(k,p,st)=>{
 if(st.seg===0)person(k,'cuBa',CX,1150,.8,1,{stroke:1+(Math.round(p*24)%2)});
 else if(st.seg===1){
  T(k,'phen',()=>{
   PHEN.forEach((m,i)=>{
    const cx=CX+(i-3)*100,g=PHEN_GAP[i];
    slice(k,cx,90,560,1010,[[g-34,g+34]],m.fill,m.pat);
    if(m.pat===3||m.pat===4){const a=560,b=1010;
     if(m.pat===3)for(let yy=a+14;yy<b;yy+=28){if(yy>g-40&&yy<g+40)continue;k.stroke([[cx-34,yy],[cx+34,yy]],LT-1);}
     if(m.pat===3)for(let xx=cx-30;xx<=cx+30;xx+=20)k.stroke([[xx,a+8],[xx,g-40]],LT-1),k.stroke([[xx,g+40],[xx,b-8]],LT-1);
     if(m.pat===4)k.stroke([[cx-30,(a+g-34)/2],[cx+30,(a+g-34)/2+10]],LT-1);}
   });
   k.stroke([[190,PHEN_GAP[0]],[272,PHEN_GAP[0]]],LT+3);k.shape([[272,PHEN_GAP[0]-11],[290,PHEN_GAP[0]],[272,PHEN_GAP[0]+11]],'K',{w:2,sharp:true});
  });
 }
 else if(st.seg===2){
  const n=3+Math.floor(clamp(st.f)*3.99),by=1120;
  T(k,'hang',()=>{k.reserve(180,by-300,622,by+2);for(let i=0;i<n;i++)put(k,i%2?'danQuaiThao':'danNonLa',600-i*72,by-i*10,.5-i*.03,1,{noLetter:true});});
  T(k,'cua',()=>{k.rect(724,by-290,744,by+2,'Y',{w:LT+2});k.rect(862,by-290,882,by+2,'Y',{w:LT+2});k.rect(712,by-312,894,by-290,'Y',{w:LT+2});});
 }else{
  const by=1120;
  person(k,'danNonLa',440,by,.78,1,{noLetter:true});
  T(k,'cua',()=>{
   k.rect(600,by-290,620,by+2,'Y',{w:LT+2});k.rect(780,by-290,800,by+2,'Y',{w:LT+2});k.rect(588,by-312,812,by-290,'Y',{w:LT+2});
   k.shape([[620,by-276],[700,by-250],[700,by-8],[620,by]],null,{w:LT+1,sharp:true});   // the leaf, held ajar
   gach(k,722,by,1.6);
  });
 }
};
// ═════════════════════════ BACK ═════════════════════════
const ROWS=['gateway','authentication','authorization','secrets management','encryption at rest','audit log','monitoring'];
// 7 · defense in depth: seven rows (one per village layer, English names), then three chips
SC[7]=(k,p,st)=>{
 nodeL(k,'dod',CX,460,520,70,'R','phòng thủ nhiều lớp',44,{bounds:null});
 const n=st.seg===0?Math.floor(clamp((st.f-.35)/.65)*3.99):st.seg===1?3+Math.ceil(clamp(st.f)*4):7;
 for(let i=0;i<Math.min(7,n);i++){
  const y=561+i*91;
  nodeL(k,'row'+i,CX,y,620,70,null,ROWS[i],36,{mono:true,bounds:null});
  T(k,'ico'+i,()=>icoLayer(k,i,300,y-1,true,.38));
 }
 if(st.seg>=2)['people','technology','operations'].forEach((t,i)=>nodeL(k,'chip'+i,CX+(i-1)*242,1208,222,70,null,t,32,{bounds:null}));
};
// 8 · the seven vertical panels: a hole in each at a different height; an arrow through the first hole is stopped by the second panel
const GAP8=[650,790,700,830,670,810,720];
const MAT=[{f:'G',pat:0},{f:null,pat:1},{f:'G',pat:2},{f:null,pat:1},{f:'G',pat:0},{f:null,pat:1},{f:'G',pat:2}];
function marker(k,x,y){khoTop(k,x,y,36,30,true);}
SC[8]=(k,p,st)=>{
 T(k,'day-tam',()=>{
  MAT.forEach((m,i)=>slice(k,SX(i),PW,520,880,[[GAP8[i]-32,GAP8[i]+32]],m.f,m.pat));
  if(st.seg>=1){k.stroke(Array.from({length:7},(_,i)=>[SX(i),506]),LT-1,{taper:[0,0]});for(let i=0;i<7;i++)k.stroke([[SX(i),506],[SX(i),516]],LT-1,{taper:[0,0]});}
  marker(k,872,GAP8[0]);
  k.accent=true;arrow(k,190,GAP8[0],SX(1)-PW/2-8,GAP8[0],10,'R');k.accent=false;
 });
 if(st.seg>=2)T(k,'giong-het',()=>{
  for(let i=0;i<7;i++)slice(k,CX+(i-3)*52,34,950,1090,[[1000,1040]],i%2?null:'G',i%2?1:0);
  marker(k,872,1020);
  k.accent=true;arrow(k,190,1020,820,1020,10,'R');k.accent=false;
 });
 smalls(k,st,[1175,438]);
};
// 9 · protect / detect (the seven rows split in two) · respond / recover are actions, dashed, same rank
function cell(k,i,cx,y0,title,code,dashed,draw){
 const w=320,h=300;
 T(k,'cell'+i,()=>{if(dashed)dashRect(k,cx-w/2,y0,cx+w/2,y0+h,16,10,LW-1);else k.rect(cx-w/2,y0,cx+w/2,y0+h,null,{w:LW});});
 k.label(title,cx,y0+44,44,{weight:700});k.label(code,cx,y0+96,36,{mono:true,weight:600});
 draw();
}
const ico9=(k,i,x,y)=>T(k,'i'+i+'@'+x,()=>k.at(x,y,.6,1,()=>icoLayer(k,i,0,0,true)));
SC[9]=(k,p,st)=>{
 const y0=420,y1=740,xl=CX-170,xr=CX+170;
 const ico=(i,x,y)=>T(k,'i'+i+'@'+x,()=>icoLayer(k,i,x,y,true,.6));
 const topX=st.seg>=1?xl:CX,botX=st.seg>=3?xl:CX;
 cell(k,0,topX,y0,'ngăn','protect',false,()=>{[0,1,2].forEach((i,j)=>ico(i,topX-90+j*90,y0+170));[3,4].forEach((i,j)=>ico(i,topX-45+j*90,y0+240));});
 if(st.seg>=1)cell(k,1,xr,y0,'phát hiện','detect',false,()=>{[5,6].forEach((i,j)=>ico(i,xr-45+j*90,y0+200));});
 if(st.seg>=2)cell(k,2,botX,y1,'ứng phó','respond',true,()=>{
  T(k,'door',()=>doorI(k,botX-55,y1+250,56,92,null));
  T(k,'drum',()=>trongMono(k,botX+55,y1+250,.6));
 });
 if(st.seg>=3)cell(k,3,xr,y1,'khôi phục','recover',true,()=>{
  T(k,'chest',()=>{k.rect(xr-48,y1+190,xr+48,y1+250,null,{w:LT+1});k.shape([[xr-56,y1+190],[xr-46,y1+166],[xr+46,y1+166],[xr+56,y1+190]],null,{w:LT+1,sharp:true});k.dot('K',xr,y1+212,4);});
 });
 smalls(k,st,[1128,1228]);
};
// 10 · Swiss cheese: seven slices, two holes each; the first hole slides; at one instant they line up and the arrow goes through
const GAP10B=[650,870,630,890,680,850,640],A10=[170,-130,200,-170,110,-200,150],Y10=750;
function holeY10(i,f){return Y10+A10[i]*(f-.55);}
SC[10]=(k,p,st)=>{
 const f=st.seg>=3?clamp(st.f):0;
 const n=st.seg===0?Math.max(1,Math.ceil(clamp(st.f)*7)):7;
 T(k,'lat-pho-mat',()=>{
  k.reserve(187,580,893,920);
  for(let i=0;i<n;i++){const a=holeY10(i,f);slice(k,SX(i),PW,580,920,[[a-22,a+22],[GAP10B[i]-22,GAP10B[i]+22]],'Y',3);}
  marker(k,872,Y10);
  if(st.seg>=3){
   let tip=872-22;
   for(let i=0;i<7;i++){const a=holeY10(i,f);const ok=Math.abs(a-Y10)<14;if(!ok){tip=SX(i)-PW/2-8;break;}}
   k.accent=true;arrow(k,190,Y10,Math.max(tip,232),Y10,10,'R');k.accent=false;
  }
 });
};
// 11 · the price: heavier slices, a jammed gear and tangled wires, a longer path for the legitimate user; a password box and the brick
SC[11]=(k,p,st)=>{
 if(st.seg<=2){
  const f=st.seg===0?clamp(st.f):1,w=lerp(30,56,f);
  T(k,'day',()=>{
   for(let i=0;i<5;i++){const cx=CX+(i-2)*130;slice(k,cx,w,520,800,[[620,680]],i%2?null:'G',i%2?1:0);}
   if(st.seg>=1){
    banhRang(k,CX+130+65,858,24,0.2*st.phase);
    for(let i=0;i<4;i++)for(let j=i+1;j<5;j++){if(j-i>2)continue;const xa=CX+(i-2)*130,xb=CX+(j-2)*130;k.stroke(q([xa,806],[(xa+xb)/2,806+24+(j-i)*14],[xb,806],6),LT-1.2,{taper:[0,0]});}
   }
   marker(k,872,650);
   const tip=st.seg<2?560:lerp(560,820,clamp(st.f));
   arrow(k,190,650,tip,650,12,'G');
  });
 }else{
  const L=st.seg>=4;
  T(k,'cua-ngo',()=>{
   const cx=L?730:CX;
   k.stroke([[cx-150,1000],[cx+150,1000]],6);
   k.rect(cx-70,790,cx-54,1000,null,{w:LT+2});k.rect(cx+54,790,cx+70,1000,null,{w:LT+2});k.rect(cx-80,772,cx+80,790,null,{w:LT+2});
   k.shape([[cx-54,800],[cx+4,818],[cx+4,992],[cx-54,1000]],null,{w:LT+1,sharp:true});
   k.accent=true;gach(k,cx+30,1000,1);k.accent=false;
   userI(k,cx-110,950,28,'G');
   arrow(k,cx-80,930,cx+120,930,10,'G');
  });
  if(L){
   T(k,'mat-khau',()=>{
    node(k,350,880,300,230,null,false);
    for(let r=0;r<4;r++)for(let c=0;c<14;c++)k.dot('K',230+c*18.5,850+r*32,4.5);
   });
   k.label('mật khẩu',350,816,40,{weight:700});
  }
 }
 smalls(k,st,[1215]);
};
// 12 · unlike the village: the little door stays where it is; in a system the holes open, close and move, so look again
SC[12]=(k,p,st)=>{
 const top=520,bot=985;
 T(k,'khung-lang',()=>{k.rect(190,top,510,bot,null,{w:LW-1});});
 T(k,'khung-he',()=>{k.rect(570,top,890,bot,null,{w:LW-1});});
 k.label('làng',350,top+44,40,{weight:700});k.label('hệ thống',730,top+44,40,{weight:700});
 T(k,'cua-lang',()=>{doorI(k,290,bot-40,64,120,null);});
 T(k,'den-lang',()=>lampMono(k,420,bot-130,1));
 const t=st.lt;
 T(k,'lat',()=>{
  for(let i=0;i<5;i++){
   const cx=642+i*52,sw=st.seg===0?0:1;
   const g1=760+sw*Math.sin(t*1.3+i*1.7)*85;
   slice(k,cx,32,620,900,[[g1-26,g1+26]],'Y',3);
  }
  if(st.seg>=2){const f=(t*.35)%1,x=lerp(672,770,f<.5?f*2:2-f*2);k.accent=true;kinhLup(k,x,760,30);k.accent=false;}
 });
 if(st.seg>=1)T(k,'banh',()=>banhRang(k,730,942,18,t*1.5));
};
// ═════════════════════════ FRONT: last ═════════════════════════
// 13 · the store between its fences (holes staggered); the little door now has a guard; Tuần on his round
SC[13]=(k,p,st)=>{
 const by=880;
 T(k,'kho',()=>kho3(k,565,by,.44,{locks:'none'}));
 T(k,'cua-nho',()=>doorI(k,335,by,44,88,'Y'));
 person(k,'danNonLa',232,by,.45,1);
 person(k,'anhTuan',815,by,.45,-1);
 T(k,'rao1',()=>rao(k,0,940,990,240,840,[[330,390]]));
 T(k,'rao2',()=>rao(k,1,1020,1070,240,840,[[690,750]]));
 T(k,'rao3',()=>rao(k,2,1100,1150,240,840,[[470,530]]));
};
// 14 · next time: one morning the five stalls put the same new weight on the table
const QN=['gạo','bát','chè','cá','lụa'];
SC[14]=(k,p,st)=>{
 if(st.seg===0){
  person(k,'cuBa',CX,1100,.8,1,{scroll:true});
 }else{
  const f=clamp(st.f);
  [0,1,2,3,4].forEach(i=>{const x=252+i*144;T(k,'quay'+i,()=>{quay(k,x,1010,i);if(f>.3)quaCan(k,x+42,940,.8);});});
  person(k,'camLon',lerp(300,780,f),1210,.4,1);
 }
};
