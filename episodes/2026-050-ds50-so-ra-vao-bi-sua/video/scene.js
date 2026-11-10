import {ell,q,LW,LT} from './kit.js';
import {CAST} from './cast.js';
import {topBand,bottomBands,arrow,fence} from './common.js';
import {put,cot,glyph,motifStrip,icoPhuong,icoGian,sack,theBai,lockI,kho3,node,frames,eyeI,userI,tickI,crossI,
 dashRect,sackPile,soOpen,tableSo,soCot,clockI,plusI,diemCanh,paperSlip,threadBand,trangSo,bubble,lampMono,moonPanel,bookIcon,userSlash} from './props.js';

export const PH=Object.fromEntries(Array.from({length:14},(_,i)=>[i+1,25]));
export const BACK=[7,8,9,10,11,12];
export const BACKGHOST=13;
const clamp=v=>Math.max(0,Math.min(1,v));
const lerp=(a,b,t)=>a+(b-a)*t;
const CX=540;
const T=(k,name,fn,o)=>k.tag(name,fn,o);
const C1=['33e264a2','a2aab424','a9fbc78c','c351df0e'];       // research/code/output.txt, kịch bản 0
const C2=['33e264a2','a4371b1f','184f155c','f16b2c71'];       // kịch bản 2 (tính lại)

export function drawArt(k,id,phase,p,st){
 const dx=k.dx;k.setOff(0);
 k.tag('ornament',()=>{topBand(k);bottomBands(k);},{bg:true});
 k.setOff(dx);
 k.noRed=BACK.includes(id);
 SC[id](k,p,st);
}
const person=(k,who,x,by,s,dir=1,opt={})=>T(k,`person:${who}@${Math.round(x)}`,()=>put(k,who,x,by,s,dir,opt));

function row(k,parts,cx=CX){
 const prev=k.getOff(),bb=k.probe(kk=>parts.forEach(([n,fn])=>fn(kk))),d=cx-(bb[0]+bb[2])/2;
 k.setOff(d);try{parts.forEach(([n,fn])=>T(k,n,()=>fn(k)));}finally{k.setOff(prev);}
}
function lab(k,text,x,y,size=44,o={}){k.label(text,x,y,size,o);const w=k.M?k.M(text,size,o.weight||700):0;k.span(x-w/2,x+w/2);}
function nodeL(k,name,x,y,w,h,fill,label,size=44,o={}){
 T(k,'node:'+name,()=>{
  if(fill==='R')k.accent=true;
  node(k,x,y,w,h,fill,!!o.solid);
  k.accent=false;
 });
 if(label)k.label(label,x,y,size,{owner:'node:'+name,bounds:[x-w/2+10,y-h/2+10,x+w/2-10,y+h/2-10],mono:!!o.mono,col:o.col,weight:o.weight});
}
const down=(k,x,y0,y1,w=16,fill='G')=>arrow(k,x,y0,x,y1,w,fill);
function span(k,half=370){k.span(CX-half,CX+half);}
function dashArrowV(k,x,y0,y1,w=12){const n=Math.max(2,Math.round((y1-y0-26)/30));for(let i=0;i<n;i++){const a=y0+i*(y1-y0-26)/n;k.stroke([[x,a],[x,a+(y1-y0-26)/n*.58]],w*.5+1,{taper:[0,0]});}
 k.shape([[x-w*1.3,y1-26],[x+w*1.3,y1-26],[x,y1]],'K',{w:2,sharp:true});}
// chain box: mono code on the left, a content slot on the right (text, a dash line, or nothing). w=540,h>=104 for 38-44 px text
function codeBox(k,name,x,y,w,h,code,right,o={}){
 nodeL(k,name,x,y,w,h,null,null);
 const b=[x-w/2+10,y-h/2+10,x+w/2-10,y+h/2-10],cs=o.size||38;
 if(right===undefined||right===null){k.label(code,x,y,cs,{mono:true,weight:700,owner:'node:'+name,bounds:b});return;}
 k.label(code,x-w*.26,y,cs,{mono:true,weight:700,owner:'node:'+name,bounds:b});
 if(right===true)T(k,'node',()=>{k.stroke([[x+w*.12,y],[x+w*.4,y]],LT+1);});
 else k.label(right,x+w*.28,y,o.rsize||36,{owner:'node:'+name,weight:o.rweight||700,bounds:b,col:o.rcol});
}
const SC={};
// ═════════════════════════ FRONT ═════════════════════════
// 1 · hook: a sack missing, the ledger clean
SC[1]=(k,p,st)=>{
 const yb=1010,s=.8;
 T(k,'kho-chi',()=>{
  [270,360].forEach(x=>sack(k,x,yb,s));sack(k,315,yb-86*s,s);
  [560,650].forEach(x=>sack(k,x,yb,s));sack(k,605,yb-86*s,s);
  dashRect(k,412,yb-96*s,508,yb,13,9,LT);
  put(k,'chuTao',812,yb,.72,-1,{tool:'point',noSack:true});
 });
 T(k,'so-ban',()=>tableSo(k,540,1146,400,{rows:4,legH:84}));
};
// 2 · the ledger is a duty-book
SC[2]=(k,p,st)=>{
 if(st.seg===0){
  T(k,'kho',()=>kho3(k,CX,830,.56,{locks:'none'}));
  person(k,'danNonLa',245,830,.5,1,{noLetter:true});
  person(k,'danQuaiThao',835,830,.5,-1);
  row(k,[
   ['so-ra-vao',kk=>soOpen(kk,0,1090,170,110,{rows:3})],
   ['eq',kk=>{kk.stroke([[160,1076],[210,1076]],LT+4);kk.stroke([[160,1104],[210,1104]],LT+4);}],
   ['so-truc',kk=>{soOpen(kk,330,1090,170,110,{rows:3});}],
   ['tram',kk=>diemCanh(kk,520,1150,.3)],
  ]);
 }else{
  T(k,'so-cot',()=>soCot(k,CX,880,680,520));
 }
};
// 3 · the book lives inside the store; a stranger edits his own page
SC[3]=(k,p,st)=>{
 if(st.seg===0){
  T(k,'kho',()=>kho3(k,CX,820,.62,{locks:'none'}));
  T(k,'so-ban',()=>tableSo(k,CX,1010,380,{rows:4}));
 }else if(st.seg===1){
  person(k,'danNonLa',275,1210,.66,1,{noLetter:true});
  T(k,'so-ban',()=>tableSo(k,CX,1040,340,{rows:3}));
  person(k,'danQuaiThao',805,1210,.66,-1);
 }else if(st.seg===2){
  const one=st.f>.45;
  person(k,'nguoiLa',265,1190,.7,1);
  T(k,'bao',()=>{sack(k,420,1190,.6);sack(k,485,1190,.6);});
  T(k,'trang-so',()=>{soOpen(k,722,900,316,230,{rows:0});[0,1,2].forEach(r=>{if(r!==1)k.stroke([[600,830+r*60],[684,830+r*60]],LT-1);});});
  k.label(one?'lấy 1 bao':'lấy 2 bao',802,900,30,{weight:700});
 }else{
  person(k,'chuTao',270,1190,.66,1,{noSack:true});
  T(k,'so-ban',()=>tableSo(k,CX,1040,340,{rows:3}));
  person(k,'cuBa',810,1190,.66,-1);
 }
};
// 4 · the new rule: append only, book at the guard hut, the visitor never touches it
SC[4]=(k,p,st)=>{
 if(st.seg===0){
  person(k,'cuBa',330,1150,.8,1,{stroke:1+(Math.round(p*24)%2)});
  T(k,'so-them',()=>{soOpen(k,750,1000,300,200,{rows:3});plusI(k,750,1180,24);});
 }else if(st.seg===1){
  T(k,'kho-xa',()=>kho3(k,270,1060,.3,{locks:'none'}));
  T(k,'so-di',()=>{arrow(k,390,820,500,820,14,'G');soOpen(k,440,730,110,64,{rows:2});});
  T(k,'diem',()=>diemCanh(k,700,1060,.86));
 }else{
  person(k,'danNonLa',265,1170,.64,1,{noLetter:true});
  T(k,'diem',()=>diemCanh(k,CX,1170,.86));
  person(k,'anhTuan',805,1170,.6,-1);
 }
};
// 5 · hash chain by red thread
const pageX=[CX-250,CX,CX+250];
function pages(k,{broken=false,redone=false,edited=false}){
 T(k,'pages',()=>{
  pageX.forEach((x,i)=>trangSo(k,x,640,190,270,{v:redone&&i>0?i+1:i,edited:edited&&i===0}));
  [1,2].forEach(i=>{
   const a=[pageX[i-1]+66,682],b=[pageX[i]-66,682];
   if(broken&&i===1){threadBand(k,a,[a[0]+34,682],-10);threadBand(k,[b[0]-34,682],b,-10);}
   else threadBand(k,a,b,-26);
  });
 });
}
SC[5]=(k,p,st)=>{
 if(st.seg===0)pages(k,{});
 else if(st.seg===1)pages(k,{broken:true,edited:true});
 else{pages(k,{redone:true});person(k,'nguoiLa',CX,1250,.5,1,{book:true});}
};
// 6 · the latest code goes to xóm Lụa once an evening; it costs people and someone has to compare
SC[6]=(k,p,st)=>{
 if(st.seg===0){
  const f=clamp(st.f),cxm=lerp(400,660,f),s=.56,by=1130;
  person(k,'anhTuan',262,by,s,1);
  person(k,'camLon',cxm,by,s,1);
  T(k,'giay',()=>paperSlip(k,cxm+30,by-430*s-52,96,64,1));
  person(k,'baTo',818,by,s,-1);
 }else if(st.seg===1){
  row(k,[['u1',kk=>userI(kk,0,780,40,'G')],['p1',kk=>plusI(kk,110,780,26)],['u2',kk=>userI(kk,220,780,40,'G')]]);
  row(k,[['g1',kk=>paperSlip(kk,0,1000,120,80,2)],['p2',kk=>plusI(kk,130,1000,26)],['b2',kk=>bookIcon(kk,260,1000,90,110)]]);
 }else{
  person(k,'baTo',250,1190,.66,1);
  T(k,'so-ban',()=>tableSo(k,650,1050,380,{rows:3}));
  T(k,'giay',()=>paperSlip(k,660,865,120,80,3));
  T(k,'mat',()=>eyeI(k,CX-20,740,.5));
 }
};
// ═════════════════════════ BACK ═════════════════════════
// 7 · audit log
const GRID=['ai','làm gì','lúc nào','kết quả'];
SC[7]=(k,p,st)=>{
 T(k,'book-l',()=>bookIcon(k,CX-290,620,80,100));
 nodeL(k,'audit',CX,620,380,104,'R','audit log',44,{});
 T(k,'book-r',()=>bookIcon(k,CX+290,620,80,100));
 if(st.seg>=1){
  down(k,CX,620+52+14,850-52-14,16,'G');
  for(let r=0;r<2;r++)row(k,[
   ['g'+r+'a',kk=>{node(kk,0,850+r*140,300,104,'G',false);kk.label(GRID[r*2],0,850+r*140,44,{owner:'g'+r+'a',bounds:[-140,850+r*140-42,140,850+r*140+42]});}],
   ['g'+r+'b',kk=>{node(kk,324,850+r*140,300,104,'G',false);kk.label(GRID[r*2+1],324,850+r*140,44,{owner:'g'+r+'b',bounds:[324-140,850+r*140-42,324+140,850+r*140+42]});}],
  ]);
 }
 span(k,330);
};
// 8 · append-only · another system · separation of duties
SC[8]=(k,p,st)=>{
 nodeL(k,'service',CX,610,340,104,'G','service');
 nodeL(k,'log',CX,790,300,104,'R','log');
 T(k,'link1',()=>arrow(k,CX,610+52+12,CX,790-52-12,16,'G'));
 if(st.seg>=1){
  T(k,'frame-khac',()=>frames(k,CX,1000,300,104,1,28));
  nodeL(k,'copy',CX,1000,300,104,null,'log');
  T(k,'link2',()=>dashArrowV(k,CX,790+52+10,1000-52-28-12,10));
 }
 if(st.seg>=2)T(k,'admin',()=>userSlash(k,CX,1190,38));
 span(k,330);
};
// 9 · hash chain
function chain(k,{n=4,mismatch=false,thread=true,newLine=false}){
 const w=540,h=104,gap=70,y0=560;
 for(let i=0;i<4;i++){
  if(i>=n)break;
  const y=y0+i*(h+gap);
  const right=i===1?(newLine?'lấy 1 bao':'lấy 2 bao'):(mismatch&&i===2?'LỆCH':true);
  codeBox(k,'row'+i,CX,y,w,h,C1[i],right);
  if(i>0){
      const pa=y-h/2-gap,pb=y-h/2,m=18;
   if(mismatch&&i===2){
    T(k,'link-lech',()=>{dashArrowV(k,CX,pa+m,pb-m,10);k.shape(ell(CX,(pa+pb)/2-6,22,22,16),null,{w:LT+2});k.stroke([[CX-9,(pa+pb)/2-15],[CX+9,(pa+pb)/2+3]],LT+3);k.stroke([[CX+9,(pa+pb)/2-15],[CX-9,(pa+pb)/2+3]],LT+3);});
   }else if(thread){T(k,'link'+i,()=>{k.accent=true;arrow(k,CX,pa+m,CX,pb-m,12,'R');k.accent=false;});}
   else T(k,'link'+i,()=>arrow(k,CX,pa+m,CX,pb-m,12,'G'));
  }
 }
}
SC[9]=(k,p,st)=>{
 const n=st.seg===0?Math.max(1,Math.min(4,Math.ceil(clamp(st.f*1.15)*4))):4;
 chain(k,{n,thread:st.seg>=1,mismatch:st.seg>=2,newLine:st.seg>=2&&st.f>.25});
 const sm=(st.small||[])[0];
 if(sm)k.label(sm,CX,1195,44,{weight:600});
 span(k,330);
};
// 10 · the outside anchor
SC[10]=(k,p,st)=>{
 const conn=(x,y0,y1)=>k.stroke([[x,y0+9],[x,y1-9]],LT+3,{taper:[0,0]});
 if(st.seg===0){
  const w=420,h=98,gap=26,y0=548;
  for(let i=0;i<4;i++){
   const y=y0+i*(h+gap);
   codeBox(k,'row'+i,CX,y,w,h,C2[i],null);
   if(i>0)T(k,'link'+i,()=>conn(CX,y-h/2-gap,y-h/2));
  }
  nodeL(k,'dung',CX,1041,220,96,'G','ĐÚNG',38,{});
  row(k,[
   ['lua',kk=>userI(kk,0,1162,30,'G')],
   ['giay',kk=>{node(kk,171,1162,230,98,null,false);kk.label('c351df0e',171,1162,36,{mono:true,weight:700,owner:'giay',bounds:[56,1113,286,1211]});}],
   ['ne',kk=>{kk.stroke([[311,1152],[351,1152]],LT+4);kk.stroke([[311,1172],[351,1172]],LT+4);kk.stroke([[321,1186],[341,1138]],LT+4);}],
   ['moi',kk=>{kk.accent=true;node(kk,491,1162,230,98,'R',false);kk.accent=false;kk.label('f16b2c71',491,1162,36,{mono:true,weight:700,owner:'moi',bounds:[376,1113,606,1211]});}],
  ]);
  (st.small||[]).forEach(t=>k.label(t,CX,1255,40,{weight:600}));
 }else{
  const w=380,h=98,gap=30,y0=580;
  T(k,'vong',()=>frames(k,CX,y0+1.5*(h+gap),w,3*(h+gap)+h,1,28));
  for(let i=0;i<4;i++){
   const y=y0+i*(h+gap);
   codeBox(k,'row'+i,CX,y,w,h,C1[i],null);
   if(i>0)T(k,'link'+i,()=>conn(CX,y-h/2-gap,y-h/2));
  }
  T(k,'muc-moi',()=>{const y=y0+4*(h+gap)+26;dashRect(k,CX-w/2,y-h/2,CX+w/2,y+h/2,14,10,LT);k.stroke([[CX-60,y],[CX+60,y]],LT-1);});
 }
 span(k,330);
};
// 11 · detects, does not prevent
SC[11]=(k,p,st)=>{
 const edited=p>.2,ring=p>.45,w=540,h=130;
 codeBox(k,'a',CX,640,w,h,C1[0],true);
 T(k,'link-1',()=>arrow(k,CX,640+h/2+12,CX,830-h/2-12,12,'G'));
 codeBox(k,'b',CX,830,w,h,C1[1],edited?'lấy 1 bao':'lấy 2 bao');
 T(k,'link-2',()=>arrow(k,CX,830+h/2+12,CX,1020-h/2-12,12,'G'));
 codeBox(k,'c',CX,1020,w,h,C1[2],true);
 if(ring)T(k,'vong-do',()=>{k.accent=true;const x0=CX+w*.28-100,x1=CX+w*.28+100;k.rect(x0,830-44,x1,830+44,'R',{w:LT+1});k.rect(x0+16,830-28,x1-16,830+28,null,{w:LT});k.accent=false;});
 (st.small||[]).forEach(t=>k.label(t,CX,1195,44,{weight:600,wrap:800}));
 span(k,330);
};
// 12 · unlike the village: recalculating takes a night by hand, a machine does it unseen and its self-check still passes
SC[12]=(k,p,st)=>{
 const L=st.seg===0?CX:350,R=730,top=590,h=400,w=320,moonF=st.seg===0?clamp(st.f):1;   // chunk 0: the village panel alone, centred; chunk 1: village | machine
 T(k,'panel-L',()=>{
  k.rect(L-w/2,top,L+w/2,top+h,null,{w:LW-1});
  T(k,'node',()=>{k.shape(ell(L-80,top+50+moonF*60,28,28,16),null,{w:LT+2});});
  T(k,'node',()=>lampMono(k,L+95,top+230,.85));
  T(k,'node',()=>userI(k,L-20,top+270,52,'G'));
  T(k,'node',()=>{[0,1,2].forEach(i=>{k.rect(L-120+i*88,top+330,L-120+i*88+72,top+380,null,{w:LT+1});});});
 });
 if(st.seg>=1)T(k,'panel-R',()=>{   // ds50: the right panel only appears with its content (no empty frame while the village side is explained)
  k.rect(R-w/2,top,R+w/2,top+h,null,{w:LW-1});
  if(st.seg>=1){
   T(k,'node',()=>{[0,1,2,3].forEach(i=>{k.rect(R-100,top+30+i*60,R+100,top+30+i*60+44,null,{w:LT+1});k.stroke([[R-70,top+52+i*60],[R+70,top+52+i*60]],LT-1);});});
  }
 });
 if(st.seg>=1){
  nodeL(k,'dung',R,910,230,96,'G','ĐÚNG',38,{});
  T(k,'giay-lua',()=>{k.accent=true;k.rect(CX-110,1010,CX+110,1086,'R',{w:LT+1});k.rect(CX-102,1018,CX+102,1078,null,{w:LT,sharp:true});k.accent=false;});
  k.label('c351df0e',CX,1048,34,{mono:true,weight:700,owner:'giay-lua',bounds:[CX-110,1010,CX+110,1086]});
  (st.small||[]).forEach((t,i)=>k.label(t,CX,i===0?1135:1215,44,{weight:600,wrap:720}));
 }
 span(k,330);
};
// ═════════════════════════ FRONT: last ═════════════════════════
SC[13]=(k,p,st)=>{
 person(k,'danNonLa',255,1220,.55,1,{noLetter:true});
 T(k,'diem',()=>diemCanh(k,CX,1220,.76));
 person(k,'anhTuan',800,1220,.55,-1);
 person(k,'baTo',230,900,.3,1);
 T(k,'giay-xa',()=>paperSlip(k,330,812,72,48,0));
};
SC[14]=(k,p,st)=>{
 if(st.seg===0){
  // two palisade pieces, mirror images about x = 540 (so the group is exactly centred); the stranger stands INSIDE the right piece
  T(k,'luy',()=>{fence(k,820,1180,205,380,[],5);k.at(540,0,1,-1,()=>fence(k,820,1180,205,380,[],5),540,0);},{bg:true});
  person(k,'ongCong',290,1180,.42,1);
  T(k,'the',()=>theBai(k,422,1010,.3));
  person(k,'danNonLa',540,1180,.42,-1,{noLetter:true});
  person(k,'nguoiLa',782,1180,.62,-1);
 }else{
  T(k,'kho',()=>kho3(k,CX+30,1000,.46,{locks:'none'}));
  person(k,'nguoiLa',265,1000,.55,1);
  T(k,'bong',()=>bubble(k,285,690,130,76,1));
  person(k,'chuTao',835,1000,.42,-1,{tool:'down',noSack:true});
 }
};
