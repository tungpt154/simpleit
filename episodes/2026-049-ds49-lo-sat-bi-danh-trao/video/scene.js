import {ell,q,LW,LT} from './kit.js';
import {CAST} from './cast.js';
import {topBand,bottomBands,arrow,mat} from './common.js';
import {put,node,frames,userI,tickI,crossI,loopArrows,bookI,anvil,lantern,
 lot,dao,chongDao,questionMark,lo,thuyen,xuong,cho,tayBuon,imprintLo,imprintBad,hashBars,banKe,sealStampLo,boardMau,bigCross,chi,soMe,
 furnaceI,boatI,dinhI,forgeI,fileI,traderI,thietI,tableBook,keyI,snappedBar,bentBar,patchI,handBrush,bangI,sbomBook,traderMini} from './props.js';
import {fence} from './common.js';

export const PH=Object.fromEntries(Array.from({length:16},(_,i)=>[i+1,25]));
export const BACK=[7,8,9,10,11,12,13,14];
export const BACKGHOST=15;
const clamp=v=>Math.max(0,Math.min(1,v));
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
const ground=(k,y,h=400)=>T(k,'ground',()=>k.stroke([[CX-h,y],[CX+h,y]],5));
const acc=(k,fn)=>{k.accent=true;try{fn();}finally{k.accent=false;}};
function row(k,parts,cx=CX){
 const prev=k.getOff(),bb=k.probe(kk=>parts.forEach(([n,fn])=>fn(kk))),d=cx-(bb[0]+bb[2])/2;
 k.setOff(d);try{parts.forEach(([n,fn])=>T(k,n,()=>fn(k)));}finally{k.setOff(prev);}
}
function nodeL(k,name,x,y,w,h,fill,label,size=44,o={}){
 T(k,'node:'+name,()=>{
  if(fill==='R')k.accent=true;
  node(k,x,y,w,h,fill,false);
  k.accent=false;
  if(o.icon)o.icon();
 });
 if(label)k.label(label,x+(o.lx||0),y,size,{owner:'node:'+name,bounds:[x-w/2+(o.bp??10),y-h/2+(o.bp??10),x+w/2-(o.bp??10),y+h/2-(o.bp??10)],mono:!!o.mono,col:o.col,weight:o.weight});
}
const down=(k,name,x,y0,y1,w=14)=>T(k,name,()=>arrow(k,x,y0,x,y1,w,'G'));
function chipL(k,name,text,x,y,w=250,h=96,size=40){ // small outlined tag
 T(k,'chip:'+name,()=>{k.rect(x-w/2,y-h/2,x+w/2,y+h/2,null,{w:LT+1.5});});
 k.label(text,x,y,size,{owner:'chip:'+name,bounds:[x-w/2+8,y-h/2+8,x+w/2-8,y+h/2-8],weight:600});
}
const HASH_A='e595562a747d09a8efd88d519ea74d45e863d432cc5c1255342a42a47024373c';
const HASH_B='9410c90600ecda8999bbd5e34c20faf11781107babcb684631bf018cebb73866';
const BY=1240;

const SC={};

// ───────── FRONT ─────────
SC[1]=(k,p,st)=>{
 T(k,'lots-row',()=>[-280,-140,0,140,280].forEach(x=>lot(k,CX+x,740,1.1)));
 person(k,'bacThiet',CX,1135,.8,1);
 T(k,'chieu-dao',()=>{mat(k,CX,1160,1232,420,560);chongDao(k,CX,1214,.8,2);});
};

SC[2]=(k,p,st)=>{
 const sm=Math.sin(p*6);
 T(k,'lo-sat',()=>lo(k,270,830,.5,{smoke:sm}));
 T(k,'tay-buon',()=>tayBuon(k,760,830,.5,-1));
 T(k,'ben-do',()=>thuyen(k,760,1060,.8));
 T(k,'cho-xom',()=>cho(k,280,1060,.62));
 T(k,'phuong-ren',()=>xuong(k,CX,1262,.55));
 T(k,'ar-1',()=>arrow(k,345,790,640,790,12,'G'));
 T(k,'ar-2',()=>arrow(k,760,858,760,950,12,'G'));
 T(k,'ar-3',()=>arrow(k,660,1010,395,1010,12,'G'));
 T(k,'ar-4',()=>arrow(k,300,1085,400,1150,12,'G'));
};

SC[3]=(k,p,st)=>{
 if(st.seg===0){
  T(k,'lots-bank',()=>{lot(k,300,800,1.3);lot(k,460,800,1.3,{bad:true});lot(k,620,800,1.3);});
  T(k,'ben-thuyen',()=>thuyen(k,460,1080,1.3));
  T(k,'luy-tre',()=>{put(k,'nguoiLa',840,1130,.5,-1);fence(k,1000,1130,760,940,[],5);});
 }else{
  T(k,'phuong-ren',()=>xuong(k,CX,830,.8));
  T(k,'dong-dao',()=>chongDao(k,CX,1120,1.2,3));
  person(k,'danNonLa',265,1240,.55,1,{noLetter:true});
  person(k,'danQuaiThao',815,1240,.55,-1);
  ground(k,1268,300);
 }
};

SC[4]=(k,p,st)=>{
 if(st.seg<=1){
  T(k,'lo-sat',()=>lo(k,230,1000,.62,{smoke:Math.sin(p*6)}));
  T(k,'lots-col',()=>[640,780,920].forEach(y=>lot(k,420,y,.9)));
  T(k,'ban-ke',()=>banKe(k,650,780,300,360,{rows:3,seal:st.seg===1?'lo':null}));
  if(st.seg===1)T(k,'con-dau',()=>sealStampLo(k,850,780,.8));
 }else if(st.seg===2){
  T(k,'ban-ke',()=>banKe(k,CX,640,300,220,{rows:2,seal:'lo'}));
  T(k,'mau-dinh',()=>boardMau(k,255,1010,.55));
  person(k,'bacThiet',CX,1250,.6,1);
  T(k,'mau-la',()=>{k.rect(765,770,895,900,null,{w:LW});imprintBad(k,830,835,58);bigCross(k,830,835,56);});
 }else{
  T(k,'lots-col',()=>[640,780,920].forEach(y=>lot(k,330,y,.9)));
  T(k,'ticks',()=>[640,780,920].forEach(y=>tickI(k,470,y-30,28)));
  T(k,'ban-ke',()=>banKe(k,720,780,300,360,{rows:3,seal:'lo'}));
 }
};

SC[5]=(k,p,st)=>{
 if(st.seg===0){
  T(k,'tay-buon',()=>tayBuon(k,320,1150,.7,1,{bad:true}));
  T(k,'ban-ke-khong-dau',()=>banKe(k,720,860,280,250,{rows:3,dash:true,edit:1}));
  T(k,'hoi',()=>questionMark(k,720,676,1.1));
 }else{
  T(k,'so-me',()=>soMe(k,CX,860,640,420,3));
 }
};

SC[6]=(k,p,st)=>{
 if(st.seg===0){
  person(k,'danNonLa',350,1180,.72,1,{noLetter:true,brow:-.7});
  T(k,'so-ghi',()=>soMe(k,730,900,340,260,2));
 }else{
  person(k,'bacThiet',360,1190,.78,1);
  T(k,'lo-co-dau',()=>{lot(k,720,1130,1.2);imprintLo(k,720,1000,60);});
  T(k,'thanh-bi-be',()=>bentBar(k,720,860,1));
  T(k,'tick',()=>tickI(k,860,1000,28));
 }
};

// ───────── BACK ─────────
SC[7]=(k,p,st)=>{
 const ys=[616,762,908,1054,1200],names=['mã nguồn','build','đóng gói','phân phối','app'];
 const icons=[()=>furnaceI(k,CX-178,ys[0],28),null,null,()=>{boatI(k,CX-178,ys[3],28);traderMini(k,CX+178,ys[3]+4,17);},null];
 names.forEach((n,i)=>nodeL(k,'c'+i,CX,ys[i],i===4?130:440,84,'G',n,44,{bp:0,icon:icons[i]||undefined,lx:0}));
 for(let i=0;i<4;i++)T(k,'ar-'+i,()=>{arrow(k,CX,ys[i]+58,CX,ys[i+1]-58,10,'G');if(st.seg>=3)acc(k,()=>k.dot('R',CX,(ys[i]+ys[i+1])/2,7));});
 if(st.seg>=2){
  [-1,1].forEach((sd,i)=>{
   nodeL(k,'dep'+i,CX+sd*(65+26+130),ys[4],260,84,'G','dependency',36,{bp:0,mono:true,weight:600});
  });
 }
};

SC[8]=(k,p,st)=>{
 if(st.seg===0){
  row(k,[['file',kk=>fileI(kk,0,640,150,190)],['ar-h',kk=>arrow(kk,100,640,190,640,14,'G')],['hash',kk=>hashBars(kk,230,555,470,725,6)]]);
 }else{
  const L=(t,y,sz=36,mono=true,w=600)=>k.label(t,CX,y,sz,{mono,weight:w});
  L('bản gốc',515,44,false,700);
  L(HASH_A.slice(0,32),572);L(HASH_A.slice(32),620);
  L('bản đã sửa',690,44,false,700);
  L(HASH_B.slice(0,32),747);L(HASH_B.slice(32),795);
  chipL(k,'minhhoa','minh hoạ',CX,885,250);
  if(st.seg>=2){
   row(k,[['file2',kk=>fileI(kk,0,990,52,66)],['ar-a',kk=>arrow(kk,42,990,80,990,8,'G')],['trader',kk=>traderI(kk,142,990,19)],['ar-b',kk=>arrow(kk,204,990,242,990,8,'G')],['file3',kk=>fileI(kk,286,990,52,66)],['bars-b',kk=>hashBars(kk,328,957,364,1023,3)],['neq',kk=>{kk.stroke([[392,982],[414,982]],LT+3);kk.stroke([[392,1000],[414,1000]],LT+3);kk.stroke([[414,970],[392,1012]],LT+3);}],['bars-a',kk=>hashBars(kk,442,957,478,1023,3)],['ar-d',kk=>arrow(kk,540,990,502,990,8,'G')],['dinh',kk=>dinhI(kk,590,990,24)]]);
  }
 }
 const sm=(st.small||[])[0];
 if(sm)k.label(sm,CX,1165,44,{weight:600,wrap:720});
};

SC[9]=(k,p,st)=>{
 const bad=st.seg>=1;
 row(k,[['lo-i',kk=>furnaceI(kk,0,640,44)],['ar-s',kk=>arrow(kk,80,640,170,640,14,'G')],['ban-ke-ky',kk=>acc(kk,()=>banKe(kk,340,640,300,210,{rows:2,seal:'lo',mark:bad?'cross':null,edit:bad?1:-1}))]]);
 k.label('digital signature',CX,810,40,{mono:true,weight:700});
 if(st.seg>=1){
  row(k,[['dinh-i',kk=>dinhI(kk,0,950,40)],['khoa-tin',kk=>keyI(kk,135,950,34)],['tick-tin',kk=>tickI(kk,235,950,26)],['trader-i',kk=>traderI(kk,450,950,28)],['khoa-la',kk=>{keyI(kk,590,950,34);bigCross(kk,590,950,34);}]]);
 }
 const sm=(st.small||[])[0];
 if(sm)k.label(sm,CX,1190,44,{weight:600,wrap:720});
};

SC[10]=(k,p,st)=>{
 nodeL(k,'cfg',CX,585,520,170,'G',null);
 k.label('thu-vien == 1.2',CX,550,40,{owner:'node:cfg',bounds:[CX-250,585-75,CX+250,585+75],mono:true,weight:700});
 k.label('hash: ••••',CX,620,40,{owner:'node:cfg',bounds:[CX-250,585-75,CX+250,585+75],mono:true,weight:700});
 if(st.seg>=1){
  row(k,[['file-l',kk=>{fileI(kk,0,770,80,100);}],['hash-l',kk=>hashBars(kk,70,720,170,820,4)],['ar-r',kk=>arrow(kk,215,770,290,770,12,'G')],['x-r',kk=>crossI(kk,340,770,34)]]);
 }
 const sm=st.small||[];
 if(sm.length){
  chipL(k,'sl','suy luận',CX,915,250);
  k.label(sm[0],CX+1,1040,44,{weight:600,wrap:720});
  if(sm[1])k.label(sm[1],CX+1,1195,44,{weight:600,wrap:700});
 }
};

const SBOM_ROWS=[['app A ← thư viện X 1.2',true],['app B ← thư viện Y',false],['app C ← thư viện X 1.2',true]];
SC[11]=(k,p,st)=>{
 nodeL(k,'sbom',CX,650,440,120,'R','SBOM',48,{icon:()=>sbomBook(k,CX-170,650),lx:34});
 if(st.seg>=2){
  SBOM_ROWS.forEach(([t,x],i)=>{
   const hi=st.seg>=3&&x;
   nodeL(k,'ro'+i,CX,820+i*126,620,100,hi?'G':null,t,36,{mono:true,weight:600,lx:hi?20:0,icon:hi?(()=>bangI(k,CX-265,820+i*126,22)):undefined});
  });
 }
 const sm=(st.small||[])[0];
 if(sm)k.label(sm,CX,1195,44,{weight:600,wrap:720});
};

SC[12]=(k,p,st)=>{
 nodeL(k,'sbom',CX,590,440,120,'R','SBOM',48,{icon:()=>sbomBook(k,CX-170,590),lx:34});
 nodeL(k,'ro0',CX,740,620,100,null,'app A ← thư viện X 1.3',36,{mono:true,weight:600});
 nodeL(k,'ro1',CX,866,620,100,null,'app B ← thư viện Y',36,{mono:true,weight:600});
 if(st.seg>=1){
  nodeL(k,'cfg-s',382,1030,380,104,'G','thu-vien == 1.2',34,{mono:true,weight:700});
  T(k,'ar-patch',()=>arrow(k,582,1030,645,1030,12,'G'));
  nodeL(k,'patch',772,1030,230,104,null,'bản vá',44);
  chipL(k,'sl','suy luận',CX,1190,250);
 }
};

SC[13]=(k,p,st)=>{
 T(k,'file-ky',()=>{fileI(k,CX,700,260,300);acc(k,()=>k.dot('R',CX+30,690,16));});
 nodeL(k,'hople',CX,930,300,108,'G','hợp lệ',44);
 row(k,[['thiet-i',kk=>thietI(kk,0,1090,28)],['bar-i',kk=>snappedBar(kk,180,1090,.5)]]);
 const sm=(st.small||[])[0];
 if(sm)k.label(sm,CX,1228,44,{weight:600,wrap:720});
};

SC[14]=(k,p,st)=>{
 nodeL(k,'sbom',CX,616,440,84,'R','SBOM',44,{bp:0,icon:()=>sbomBook(k,CX-170,616),lx:34});
 const ys=[762,908,1054];const nm=['thư viện X','thư viện P','thư viện Q'];
 const n=st.seg===0?1:3;
 for(let i=0;i<n;i++){
  nodeL(k,'t'+i,CX,ys[i],380,84,'G',nm[i],44,{bp:0});
  if(i>0)down(k,'down'+i,CX,ys[i-1]+58,ys[i]-58,10);
 }
 if(st.seg>=2){
  down(k,'down3',CX,ys[2]+58,1200-58,10);
  T(k,'node:ghost',()=>{[1150,1250].forEach(y=>{for(let x=CX-190;x<CX+190;x+=34)k.stroke([[x,y],[Math.min(x+20,CX+190),y]],LT+1);});[-1,1].forEach(sd=>{for(let y=1150;y<1250;y+=16)k.stroke([[CX+sd*190,y],[CX+sd*190,Math.min(y+9,1250)]],LT+1);});});
  k.label('? chưa biết',CX,1200,44,{owner:'node:ghost',bounds:[CX-190,1150,CX+190,1250],weight:700});
 }
};

// ───────── FRONT: last scenes ─────────
SC[15]=(k,p,st)=>{
 person(k,'bacThiet',360,1200,.78,1);
 T(k,'ban-ke-co-dau',()=>banKe(k,720,700,260,200,{rows:2,seal:'lo'}));
 T(k,'ban-sach',()=>tableBook(k,720,1200,330,280));
};

SC[16]=(k,p,st)=>{
 k.tag('night',()=>{k.shape([[60,246],[1020,246],[1020,1590],[60,1590]],'G',{line:false,sharp:true});},{bg:true});
 T(k,'lantern-l',()=>lantern(k,CX-310,900,.9));
 T(k,'lantern-r',()=>lantern(k,CX+310,900,.9));
 T(k,'ban-so',()=>tableBook(k,CX,1180,440,360));
 if(st.seg>=1){const f=clamp(st.f);T(k,'tay-but',()=>handBrush(k,540+f*40,780,1));}
};
