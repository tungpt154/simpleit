import {ell,q,LW,LT} from './kit.js';
import {CAST} from './cast.js';
import {topBand,bottomBands,arrow} from './common.js';
import {put,anvil,hom,chia,lockI,kho3,node,eyeI,userI,tickI,crossI,lantern,shelfWindow,ledgerBook,dashedLine,dashedRect,soMo,homSo,ganHom,ghostKey,userG,strangerI,dinhI,thoiSat,dao,hutI} from './props.js';

export const PH=Object.fromEntries(Array.from({length:14},(_,i)=>[i+1,25]));
export const BACK=[7,8,9,10,11,12];
export const BACKGHOST=13;
const clamp=v=>Math.max(0,Math.min(1,v));
const CX=540;
const T=(k,name,fn,o)=>k.tag(name,fn,o);
const V_THAN=2,V_REN=0,V_NOI=1,V_XE=3;

export function drawArt(k,id,phase,p,st){
 const dx=k.dx;k.setOff(0);
 k.tag('ornament',()=>{topBand(k);bottomBands(k);},{bg:true});
 k.setOff(dx);
 k.noRed=BACK.includes(id);
 SC[id](k,p,st);
}
const grp=(k,name,fn)=>T(k,name,fn);
const person=(k,who,x,by,s,dir=1,opt={})=>T(k,`person:${who}@${Math.round(x)}`,()=>put(k,who,x,by,s,dir,opt));
const night=k=>k.tag('night',()=>{k.shape([[-200,246],[1280,246],[1280,1590],[-200,1590]],'G',{line:false,sharp:true});},{bg:true});

// band(): draw several parts as one horizontal band whose union box is centred exactly on cx (probe → offset → draw)
function row(k,parts,cx=CX){
 const prev=k.getOff(),bb=k.probe(kk=>parts.forEach(([n,fn])=>fn(kk))),d=cx-(bb[0]+bb[2])/2;
 k.setOff(d);try{parts.forEach(([n,fn])=>T(k,n,()=>fn(k)));}finally{k.setOff(prev);}
}
function nodeL(k,name,x,y,w,h,fill,label,size=44,o={}){
 T(k,'node:'+name,()=>{
  if(fill==='R')k.accent=true;
  node(k,x,y,w,h,fill,false);
  k.accent=false;
 });
 if(label)k.label(label,x,y,size,{owner:'node:'+name,bounds:[x-w/2+10,y-h/2+10,x+w/2-10,y+h/2-10],mono:!!o.mono,col:o.col,...(o.wrap?{wrap:o.wrap}:{})});
}
const nodeP=(name,x,y,w,h,fill,label,size=44,o={})=>['node:'+name,kk=>nodeL(kk,name,x,y,w,h,fill,label,size,o)];
function cipherStrip(k,cx,cy,w,h){
 k.rect(cx-w/2,cy-h/2,cx+w/2,cy+h/2,null,{w:LT+1});
 const n=Math.floor((w-30)/24),step=(w-30)/(n-1);
 for(let i=0;i<n;i++){const x=cx-(w-30)/2+i*step;k.shape([[x-6,cy-6],[x+6,cy-6],[x+6,cy+6],[x-6,cy+6]],'K',{line:false,sharp:true});}
}
const redP=(y,w=560,h=104,label='encryption at rest')=>nodeP('rest',CX,y,w,h,'R',label,44);

const SC={};

// ───────────────────────── FRONT ─────────────────────────
// 1 · hook: kho làng bên đóng, ổ khoá nguyên; người lạ ôm cuốn sổ đi xa dần trên bờ ruộng (khớp teaser ds47 nhịp 17)
SC[1]=(k,p)=>{
 night(k);
 const f=clamp(p/.92);
 T(k,'kho-lang-ben',()=>kho3(k,CX,880,.9,{locks:'same'}));
 grp(k,'bo-ruong',()=>{[0,1,2].forEach(i=>k.stroke([[200+i*10,1000+i*58],[880-i*10,1000+i*58]],LT+1));put(k,'nguoiLa',720-f*150,1250-f*20,.72-.3*f,1,{book:true});});
};
// 2 · lệ cất bản sao: sổ kho (ds30) → nay mọi sổ
SC[2]=(k,p,st)=>{
 if(st.seg===0){
  T(k,'song',()=>[0,1,2].forEach(i=>k.stroke(q([150,1135+i*40],[300,1121+i*40],[450,1135+i*40],8).concat(q([450,1135+i*40],[540,1149+i*40],[600,1135+i*40],6).slice(1)),LT)));
  T(k,'cau-nguoi',()=>{k.rect(150,1010,600,1034,'Y',{w:LW-1});[210,330,450,570].forEach(x=>k.rect(x-8,1034,x+8,1090,null,{w:LT+1,sharp:true}));ganHom(k,260+st.f*230,1010,.62,1);});
  T(k,'kho-lang-ben',()=>kho3(k,790,1010,.36,{locks:'same'}));
 }else{
  const n=st.f<.5?2:4;
  T(k,'kho-so',()=>kho3(k,330,880,.34,{locks:'same'}));
  T(k,'ar-1',()=>arrow(k,490,830,590,830,16,'G'));
  T(k,'hom-so',()=>homSo(k,770,880,1.2,{n}));
  person(k,'ongLanh',540,1260,.8,1);
 }
};
// 3 · đêm: bản sao biến khỏi kho; sổ mở ra trong tay người lạ (dòng chữ mờ, không tên thật)
SC[3]=(k,p,st)=>{
 night(k);
 if(st.seg===0){
  T(k,'kho',()=>kho3(k,CX,1240,.62,{locks:'same'}));
  T(k,'lantern-l',()=>lantern(k,CX-330,1100,.8));
  T(k,'lantern-r',()=>lantern(k,CX+330,1100,.8));
  T(k,'window',()=>shelfWindow(k,CX,790,150,true));
 }else{
  person(k,'nguoiLa',325,1260,.74,1);
  T(k,'so-mo',()=>soMo(k,715,940,380,270,'plain'));
 }
};
// 4 · khoá cửa kho hết tác dụng: sổ đã ở ngoài, cách một cánh đồng
SC[4]=(k,p,st)=>{
 night(k);
 T(k,'kho',()=>kho3(k,285,1060,.5,{locks:'same'}));
 T(k,'so-ngoai',()=>ledgerBook(k,805,1010,130,160));
 T(k,'canh-dong',()=>[0,1,2].forEach(i=>k.stroke([[170+i*12,1150+i*50],[910-i*12,1150+i*50]],LT+1)));
};
// 5 · lệ mới
SC[5]=(k,p,st)=>{
 if(st.seg<=1){
  person(k,'cuBa',320,1240,.82,1,{scroll:st.seg===0,stroke:Math.round(p*8)%3});
  T(k,'so-mo',()=>soMo(k,740,1020,360,250,st.seg===0?'plain':'cipher'));
 }else if(st.seg===2){
  T(k,'dinh',()=>dinhI(k,CX,900,.7));
  row(k,[['so-mat-ma',kk=>soMo(kk,0,1160,220,160,'cipher')],['hom-giu-chia',kk=>hom(kk,270,1240,1.0)],['p-giu',kk=>put(kk,'giuSoDinh',520,1240,.72,-1)]]);
 }else{
  T(k,'p-dinh',()=>{dinhI(k,CX,765,.55);soMo(k,CX,850,170,100,'cipher');});
  k.label('Đình Sinh',CX,950,44,{weight:700});
  T(k,'p-lang-ben',()=>{hutI(k,300,1100,.6);homSo(k,300,1215,.6,{n:3,cipher:true});});
  k.label('làng bên',300,1262,44,{weight:700});
  T(k,'p-noi-3',()=>{hutI(k,780,1100,.6);chia(k,775,1175,.5,0,V_REN);});
  k.label('nơi thứ ba',780,1262,44,{weight:700});
  T(k,'dash-a',()=>dashedLine(k,490,1002,380,1018,16,12));
  T(k,'dash-b',()=>dashedLine(k,590,1002,700,1018,16,12));
  T(k,'dash-c',()=>dashedLine(k,380,1150,700,1150,16,12));
 }
};
// 6 · cái giá
SC[6]=(k,p,st)=>{
 if(st.seg===0){
  person(k,'giuSoDinh',215,1240,.74,1);
  T(k,'hom',()=>hom(k,420,1240,1.0));
  T(k,'chia-thu',()=>chia(k,690,740,.8,0,V_REN));
  T(k,'ar-thu',()=>arrow(k,700,826,700,908,14,'G'));
  T(k,'so-thu',()=>soMo(k,700,1010,240,170,'cipher'));
  T(k,'tick',()=>tickI(k,885,1010,28));
 }else{
  T(k,'ghost-0',()=>ghostKey(k,370,800,.8));
  T(k,'ghost-1',()=>ghostKey(k,610,800,.8));
  T(k,'so-mat-ma',()=>soMo(k,CX,1040,320,220,'cipher'));
  T(k,'cross',()=>crossI(k,CX,1230,30));
 }
};
// 13 · câu kết
SC[13]=(k,p,st)=>{
 T(k,'kho-lang-ben',()=>kho3(k,290,950,.4,{locks:'same'}));
 T(k,'hom-so-mat-ma',()=>homSo(k,290,1130,1.2,{n:3,cipher:true}));
 T(k,'dinh',()=>dinhI(k,790,950,.62));
 T(k,'hom-giu-chia',()=>hom(k,790,1130,.85));
};
// 14 · teaser ds49
SC[14]=(k,p,st)=>{
 if(st.seg===0){
  const f=st.f;
  row(k,[
   ['sat-0',kk=>thoiSat(kk,0,880,1)],['ar-a',kk=>arrow(kk,52,846,112,846,12,'G')],
   ['tay-0',kk=>put(kk,'danNonLa',190,880,.3,1,{noLetter:true})],['ar-b',kk=>arrow(kk,258,846,318,846,12,'G')],
   ['tay-1',kk=>put(kk,'danQuaiThao',390,880,.3,1)],['ar-c',kk=>arrow(kk,458,846,518,846,12,'G')],
   ['sat-1',kk=>thoiSat(kk,590,880,1)]]);
  person(k,'bacThiet',540,1250,.74,1);
 }else{
  grp(k,'chong-dao',()=>{[[0,1],[1,0],[2,1],[3,0]].forEach(([i,b])=>dao(k,260+(i%2)*14,1235-i*34,.56,{broken:!!b,rot:(i%2?-.04:.05)}));});
  person(k,'bacThiet',520,1250,.74,1);
  grp(k,'de-dao-gay',()=>{anvil(k,770,1250,.9);dao(k,770,1155,.5,{broken:true});});
 }
};

// ───────────────────────── BACK ─────────────────────────
// 7 · encryption at rest
SC[7]=(k,p,st)=>{
 row(k,[redP(580)]);
 row(k,[['ar0',kk=>arrow(kk,345,654,345,716,14,'G')],['ar1',kk=>arrow(kk,735,654,735,716,14,'G')]]);
 row(k,[nodeP('disk',345,815,300,170,'G','ổ đĩa / database',44,{wrap:230}),nodeP('backup',735,815,300,170,'G','backup')]);
 row(k,[['lock0',kk=>lockI(kk,345,955,.5)],['lock1',kk=>lockI(kk,735,955,.5)]]);
 row(k,[['so',kk=>soMo(kk,345,1050,170,110,'cipher',true)],['hom-so',kk=>homSo(kk,735,1100,.9,{n:3,mono:true,cipher:true})]]);
 const sm=(st.small||[])[0];
 if(sm)k.label(sm,CX,1225,44,{weight:600,wrap:720});
};
// 8 · media loss / backup
SC[8]=(k,p,st)=>{
 if(st.seg===0){
  row(k,[['khung',kk=>{dashedRect(kk,200,600,880,740);dashedRect(kk,280,630,420,710);dashedRect(kk,660,630,800,710);}]]);
  row(k,[['ar0',kk=>arrow(kk,350,756,350,836,14,'G')],['ar1',kk=>arrow(kk,730,756,730,836,14,'G')]]);
  row(k,[nodeP('disk',350,915,300,110,'G','ổ đĩa'),nodeP('backup',730,915,300,110,'G','backup')]);
  row(k,[['cip0',kk=>cipherStrip(kk,350,1040,240,60)],['cip1',kk=>cipherStrip(kk,730,1040,240,60)]]);
 }else{
  row(k,[nodeP('db',350,790,300,110,'G','database'),nodeP('backup',730,790,300,110,'G','backup')]);
  row(k,[['lock0',kk=>lockI(kk,350,970,.9)],['ar-so-sanh',kk=>{arrow(kk,540,952,430,952,12,'G');arrow(kk,540,952,650,952,12,'G');}],['lock1',kk=>lockI(kk,730,970,.9)]]);
 }
};
// 9 · key management
SC[9]=(k,p,st)=>{
 if(st.seg===0){
  row(k,[nodeP('db',CX,720,340,104,'G','database')]);
  row(k,[['lock-mo',kk=>lockI(kk,CX,920,1.1,{open:true})]]);
  row(k,[['chia-lo',kk=>chia(kk,CX-90,1090,.7,0,V_REN)],['mat',kk=>eyeI(kk,CX+95,1100,.75)]]);
 }else{
  row(k,[nodeP('db',471,760,300,104,'G','database'),['hop-khoa',kk=>{kk.rect(649,708,759,812,null,{w:LW});lockI(kk,704,776,.62);}]]);
  if(st.seg>=2){
   row(k,[['ar-khoa',kk=>arrow(kk,CX,1022,CX,850,14,'G')]]);
   row(k,[['noi-giu-khoa',kk=>{dashedRect(kk,360,1034,720,1214);hom(kk,CX,1180,.6,{mono:true});}]]);
  }
 }
};
// 10 · cái giá
SC[10]=(k,p,st)=>{
 if(st.seg===0){
  row(k,[['chia-mat',kk=>chia(kk,CX-160,800,.8,0,V_REN,{x:true})],['ar-a',kk=>arrow(kk,CX-20,830,CX+50,830,14,'G')],nodeP('db',CX+200,815,260,110,'K','database')]);
 }else if(st.seg===1){
  row(k,[['chia',kk=>chia(kk,CX-190,800,.8,0,V_REN)],['ar-a',kk=>arrow(kk,CX-60,830,CX+20,830,14,'G')],['hop-rieng',kk=>{dashedRect(kk,CX+60,720,CX+290,910);chia(kk,CX+140,805,.8,0,V_REN);}]]);
 }else if(st.seg===2){
  row(k,[nodeP('bk',CX,760,580,120,'G','backup')]);
  row(k,[nodeP('kh',CX,910,580,120,'G','khoá')]);
  row(k,[['ar-time',kk=>arrow(kk,CX-290,1030,CX+290,1030,14,'G')]]);
 }else{
  row(k,[['chia-mat',kk=>chia(kk,0,800,.55,0,V_REN,{x:true})],['ar-a',kk=>arrow(kk,100,830,160,830,12,'G')],['chia-sao',kk=>chia(kk,250,800,.55,0,V_REN)],['ar-b',kk=>arrow(kk,340,830,390,830,12,'G')],['so-mo',kk=>soMo(kk,500,820,150,110,'plain',true)],['tick',kk=>tickI(kk,625,820,26)]]);
 }
};
// 11 · chỉ che lúc nằm yên
SC[11]=(k,p,st)=>{
 row(k,[nodeP('db',CX,730,360,104,'G','database')]);
 if(st.seg===0){
  row(k,[['lock',kk=>lockI(kk,CX,900,.95)]]);
  row(k,[['so-mat-ma',kk=>soMo(kk,CX,1090,300,190,'cipher',true)]]);
 }else{
  row(k,[['nguoi',kk=>userG(kk,CX-220,930,44,'G')],['ar-doc',kk=>arrow(kk,CX-140,930,CX-50,930,14,'G')],['so-ro',kk=>soMo(kk,CX+120,930,300,190,'plain',true)]]);
 }
};
// 12 · khác với làng
SC[12]=(k,p,st)=>{
 if(st.seg===0){
  row(k,[
   ['divider',kk=>dashedLine(kk,540,690,540,1230,18,14)],
   ['nguoi',kk=>userG(kk,360,760,44,'G')],
   ['chia',kk=>chia(kk,330,880,.55,0,V_REN)],
   ['so-mat-ma',kk=>soMo(kk,360,1090,260,170,'cipher',true)],
   nodeP('ct',730,760,330,110,'G','chương trình',40),
   ['ar-ro',kk=>arrow(kk,720,830,720,935,14,'G')],
   ['so-ro',kk=>soMo(kk,720,1090,260,170,'plain',true)]]);
 }else{
  row(k,[['la',kk=>strangerI(kk,CX,735,40)]]);
  row(k,[['ar-vao',kk=>arrow(kk,CX,786,CX,838,14,'G')]]);
  row(k,[nodeP('ct',CX,905,400,110,'G','chương trình')]);
  row(k,[['ar-ra',kk=>arrow(kk,CX,972,CX,1023,14,'G')]]);
  row(k,[['so-ro',kk=>soMo(kk,CX,1130,300,190,'plain',true)]]);
 }
};
