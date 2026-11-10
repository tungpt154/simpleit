import {ell,q,LW,LT} from './kit.js';
import {CAST} from './cast.js';
import {topBand,bottomBands,arrow,fence} from './common.js';
import {put,icoPhuong,icoGian,kho3,node,frames,userI,tickI,crossI,dashRect,soOpen,tableSo,diemCanh,bubble,bookIcon,theBai,
 toI,mauDau,hourglass,phuongHouse,dinhI,giftBox,cuaNho,lantern,moon,gear} from './props.js';

export const PH=Object.fromEntries(Array.from({length:13},(_,i)=>[i+1,25]));
export const BACK=[6,7,8,9,10,11];
export const BACKGHOST=12;
const clamp=v=>Math.max(0,Math.min(1,v));
const CX=540;

export function drawArt(k,id,phase,p,st){
 const dx=k.dx;k.setOff(0);
 k.tag('ornament',()=>{topBand(k);bottomBands(k);},{bg:true});
 k.setOff(dx);
 k.noRed=BACK.includes(id);
 SC[id](k,p,st);
}
const T=(k,name,fn,o)=>k.tag(name,fn,o);
const person=(k,who,x,by,s,dir=1,opt={})=>T(k,`person:${who}@${Math.round(x)}`,()=>put(k,who,x,by,s,dir,opt));
// centre a row of parts on x = 540 (probe), as in ds50
function row(k,parts,cx=CX){
 const prev=k.getOff(),bb=k.probe(kk=>parts.forEach(([n,fn])=>fn(kk))),d=cx-(bb[0]+bb[2])/2;
 k.setOff(prev+d);try{parts.forEach(([n,fn])=>T(k,n,()=>fn(k)));}finally{k.setOff(prev);}
}
function span(k,half=340){k.span(CX-half,CX+half);}
function nodeL(k,name,x,y,w,h,fill,label,size=44,o={}){
 T(k,'node:'+name,()=>{if(fill==='R')k.accent=true;node(k,x,y,w,h,fill,!!o.solid);k.accent=false;});
 if(label)k.label(label,x,y,size,{owner:'node:'+name,bounds:[x-w/2+10,y-h/2+10,x+w/2-10,y+h/2-10],mono:!!o.mono,col:o.col,weight:o.weight,wrap:o.wrap});
}
// bamboo palisade (luỹ tre), background item
const wall=(k,x0,x1,y0,y1,gaps=[],seed=3)=>T(k,'luy',()=>fence(k,y0,y1,x0,x1,gaps,seed),{bg:true});
// one ring of palisade round xóm Chợ, seen from above-front; the gap at the bottom is the trạm
function ring(k,cx,cy,rx,ry,gapHalf=100){
 const per=Math.PI*(3*(rx+ry)-Math.sqrt((3*rx+ry)*(rx+3*ry))),n=Math.round(per/21/2)*2,pts=[];
 for(let i=0;i<n;i++){const a=i/n*Math.PI*2,x=cx+Math.cos(a)*rx,y=cy+Math.sin(a)*ry;if(Math.sin(a)>.55&&Math.abs(x-cx)<gapHalf)continue;pts.push([x,y]);}
 pts.sort((a,b)=>a[1]-b[1]);
 T(k,'luy',()=>pts.forEach(([x,y],i)=>{
  k.shape([[x-8,y],[x-8,y-28],[x,y-40],[x+8,y-28],[x+8,y]],'Y',{w:LT,sharp:true});
  if(i%9===4)k.shape([[x,y-26],[x-16,y-46],[x-3,y-33]],'G',{w:LT-1,sharp:true});
 }),{bg:true});
}
// a door: guard with the permission ledger, a building, a visitor (or a queue)
function door(k,y,o={}){
 const {kind='kho',guard='giuSoNam',visitor='danNonLa',vOpt={},gOpt={},mark=null,talk=false,queue=1,s=.38}=o;
 if(kind==='kho')T(k,'kho',()=>kho3(k,770,y,.27,{locks:'none'}));else T(k,'phuong',()=>phuongHouse(k,770,y,.4,1));
 person(k,guard,590,y,s,-1,gOpt);
 const xs=[390,300,210].slice(0,queue);
 xs.forEach((x,i)=>person(k,visitor,x,y,queue>1?.3:s,1,i?{}:vOpt));
 if(talk)T(k,'bong',()=>bubble(k,xs[0]+8,y-262,120,70,1));
 if(mark==='tick')T(k,'tick',()=>tickI(k,590,y-215,24));
 if(mark==='cross')T(k,'cross',()=>crossI(k,590,y-215,24));
}
const SC={};
// ═════════════════════════ FRONT ═════════════════════════
// 1 · hook: the gate checks every thẻ bài; the stranger walks freely inside
SC[1]=(k,p,st)=>{
 T(k,'kho',()=>kho3(k,330,880,.3,{locks:'none'}));
 T(k,'phuong',()=>phuongHouse(k,750,880,.4,1));
 person(k,'nguoiLa',545,880,.4,1);
 wall(k,200,850,905,975,[[470,610]],3);
 T(k,'tram',()=>diemCanh(k,290,1230,.5));
 person(k,'ongCong',520,1230,.5,1);
 T(k,'the',()=>theBai(k,700,1125,.4));
 person(k,'danNonLa',810,1230,.5,-1,{noLetter:true});
};
// 2 · one palisade ring round xóm Chợ: kho, đình, four phường, trạm at the gate
SC[2]=(k,p,st)=>{
 const cx=CX,cy=960;
 ring(k,cx,cy,335,270,100);   // ds51 M3: taller ring + smaller buildings so no roof touches a stake
 T(k,'kho',()=>kho3(k,385,905,.22,{locks:'none'}));
 T(k,'dinh',()=>dinhI(k,665,905,.26));
 [315,465,615,765].forEach((x,i)=>T(k,'phuong'+i,()=>phuongHouse(k,x,1055,.3,i)));
 T(k,'tram',()=>diemCanh(k,cx,1180,.36));
};
// 3 · inside the palisade everybody is "người nhà"; kho and phường look the name up; the đình asks nothing
SC[3]=(k,p,st)=>{
 if(st.seg===0){
  ring(k,CX,900,335,215,100);
  T(k,'kho',()=>kho3(k,380,840,.2,{locks:'none'}));
  T(k,'dinh',()=>dinhI(k,700,840,.26));
  person(k,'danNonLa',390,1040,.4,1);person(k,'danQuaiThao',540,1040,.4,-1);person(k,'danNonLa',690,1040,.4,1);
 }else if(st.seg===1){
  door(k,810,{kind:'kho',talk:true,vOpt:{noLetter:true}});
  door(k,1150,{kind:'phuong',guard:'giuSoHai',talk:true,vOpt:{noLetter:true}});
 }else{
  T(k,'dinh',()=>dinhI(k,360,1100,.55,{book:true}));
  person(k,'giuSoDinh',700,1100,.5,-1);   // ds51 m7: the keeper of the ledger room is NOT ông Lành and has no issuing desk
 }
};
// 4 · the stranger is already inside; one name opens kho and phường; nobody asks at the đình
SC[4]=(k,p,st)=>{
 if(st.seg===0){
  ring(k,CX,900,335,215,100);
  T(k,'kho',()=>kho3(k,380,840,.2,{locks:'none'}));
  T(k,'phuong',()=>phuongHouse(k,700,850,.3,1));
  person(k,'nguoiLa',540,1040,.5,1);
 }else if(st.seg===1){
  door(k,810,{kind:'kho',visitor:'nguoiLa',talk:true});
  door(k,1150,{kind:'phuong',guard:'giuSoHai',visitor:'nguoiLa',talk:true});
 }else{
  T(k,'dinh',()=>dinhI(k,330,1100,.5,{book:true}));
  person(k,'nguoiLa',600,1100,.5,1);
  person(k,'giuSoDinh',860,1100,.46,-1);
 }
};
// 5 · the new rule: every door looks at the tờ có dấu of the đình and the ledger
SC[5]=(k,p,st)=>{
 if(st.seg===0){
  ring(k,CX,740,335,170,100);
  person(k,'cuBa',300,1265,.6,1,{stroke:1+(Math.round(p*24)%2)});
  T(k,'tram',()=>diemCanh(k,745,1265,.4));
  person(k,'ongCong',560,1265,.45,1);
 }else if(st.seg===1){
  person(k,'danNonLa',290,1190,.55,1,{noLetter:true});
  T(k,'to',()=>toI(k,445,1005,112,92));
  T(k,'cat',()=>hourglass(k,445,1150,.42,clamp(st.f)));
  T(k,'ban',()=>tableSo(k,655,1110,200,{rows:2,legH:70}));
  person(k,'ongLanh',830,1190,.5,-1);
 }else if(st.seg===2||st.seg===3){
  const bad=st.seg===3;
  T(k,'kho',()=>kho3(k,800,1010,.3,{locks:'none'}));
  T(k,'mau',()=>mauDau(k,800,790));
  person(k,'giuSoNam',540,1010,.5,-1,bad?{pose:'shake'}:{});
  person(k,bad?'nguoiLa':'danNonLa',280,1010,.5,1,{noLetter:true});
  if(bad){T(k,'the',()=>theBai(k,415,800,.32));T(k,'cross',()=>crossI(k,540,740,24));}
  else{T(k,'to',()=>toI(k,415,800,76,62,{lines:2}));T(k,'tick',()=>tickI(k,540,740,24));}
 }else if(st.seg===4){
  T(k,'to',()=>toI(k,390,1000,190,150));
  T(k,'cat',()=>hourglass(k,690,1000,.85,clamp(st.f)));
 }else if(st.seg===5){
  door(k,810,{kind:'kho',visitor:'chuTao',vOpt:{noSack:true},mark:'tick'});
  door(k,1150,{kind:'phuong',guard:'giuSoHai',visitor:'chuTao',vOpt:{noSack:true},gOpt:{pose:'shake'},mark:'cross'});
 }else{
  door(k,810,{kind:'kho',queue:3});
  door(k,1150,{kind:'phuong',guard:'giuSoHai',queue:3});
 }
};
// ═════════════════════════ BACK ═════════════════════════
const RES=[340,540,740];
function res(k,i,x,y){T(k,'res'+i,()=>{node(k,x,y,140,100,'G',false);
 if(i===0)icoGian(k,0,x,y,1,true);else if(i===1)bookIcon(k,x,y,46,62);else icoPhuong(k,1,x,y,.9,true);});}
function chot(k,i,x,y,icons){T(k,'chot'+i,()=>{node(k,x,y,170,90,'G',false);
 if(icons){toI(k,x-38,y,56,44,{mono:true,lines:2});bookIcon(k,x+40,y,34,46);}});}
function gate(k,x,y,red){T(k,'cong',()=>{if(red)k.accent=true;node(k,x,y,120,64,red?'R':'G',false);k.accent=false;k.stroke([[x-26,y+20],[x-26,y-8],[x,y-20],[x+26,y-8],[x+26,y+20]],LT);});}
const markAt=(k,m,x,y)=>T(k,'mark',()=>{if(m==='tick')tickI(k,x,y,20);else crossI(k,x,y,20);});
// zero-trust diagram: dashed ring, user, check posts, marks, resources (all offsets relative to y0 keep >=12 px between parts)
function dia(k,y0,o={}){
 const {chots=false,icons=false,marks=null,user=null,glass=false}=o;
 T(k,'vong',()=>{dashRect(k,200,y0,880,y0+440,16,12,LT+1);});
 RES.forEach((x,i)=>res(k,i,x,y0+368));
 if(chots)RES.forEach((x,i)=>chot(k,i,x,y0+190,icons));
 if(user){const ux=user.x,uy=y0+70;
  T(k,'user',()=>userI(k,ux,uy,24,user.kind==='stranger'?'K':'G'));
  if(chots)T(k,'link-u',()=>arrow(k,ux,uy+34,ux,y0+190-48-8,8,'G'));
  if(user.to){k.accent=true;T(k,'to-user',()=>toI(k,ux+80,uy,60,48,{mono:false,lines:2}));k.accent=false;}
  if(glass)T(k,'cat',()=>hourglass(k,ux+80,uy,.3,0,true));
 }
 if(marks)marks.forEach((m,i)=>{if(m)markAt(k,m,RES[i],y0+274);});
}
// 6 · perimeter + lateral movement
SC[6]=(k,p,st)=>{
 const y0=600,ry=y0+210;
 T(k,'vong',()=>{dashRect(k,200,y0,880,y0+400,16,12,LT+1);gate(k,CX,y0+400,true);});
 RES.forEach((x,i)=>res(k,i,x,ry));
 if(st.seg>=2){T(k,'link-duong1',()=>arrow(k,422,ry,458,ry,8,'G'));T(k,'link-duong2',()=>arrow(k,622,ry,658,ry,8,'G'));T(k,'cham',()=>k.dot('K',340,ry+84,13));}
 (st.small||[]).forEach(t=>k.label(t,CX,y0+62,38,{mono:true,weight:600}));
 span(k);
};
// 7 · zero trust
SC[7]=(k,p,st)=>{
 const y0=695;
 nodeL(k,'zt',CX,625,380,104,'R','zero trust',44);
 dia(k,y0,{chots:st.seg>=1,icons:st.seg>=2,glass:st.seg>=3,user:{x:340},marks:st.seg>=4?['tick','cross','cross']:null});
 (st.small||[]).forEach(t=>k.label(t,CX,1203,44,{weight:600,wrap:740}));
 span(k);
};
// 8 · limits: a stranger is stopped almost everywhere; a real credential still reaches what it allows
SC[8]=(k,p,st)=>{
 if(st.seg===0)dia(k,600,{chots:true,icons:true,user:{x:340,kind:'stranger'},marks:['cross','cross','cross']});
 else dia(k,600,{chots:true,icons:true,user:{x:540,to:true},marks:['cross','tick','cross']});
 span(k);
};
// 9 · principles, not a product; the perimeter stays
SC[9]=(k,p,st)=>{
 T(k,'list',()=>{k.accent=true;node(k,CX,720,440,230,'R',false);k.accent=false;[0,1,2].forEach(r=>{k.dot('K',CX-150,670+r*50,6);k.stroke([[CX-120,670+r*50],[CX+150,670+r*50]],LT);});});
 if(st.seg===1)T(k,'qua',()=>giftBox(k,CX,1020,200,170,true));
 if(st.seg>=2){
  T(k,'vong',()=>dashRect(k,250,880,830,1130,16,12,LT+1));
  [375,540,705].forEach((x,i)=>res(k,i,x,1005));
 }
 (st.small||[]).forEach(t=>k.label(t,CX,1195,40,{mono:true,weight:600}));
 span(k);
};
// 10 · the price: more steps, and everything leans on identity management and the policy engine
SC[10]=(k,p,st)=>{
 if(st.seg===0){
  row(k,[
   ['user',kk=>userI(kk,0,900,30,'G')],
   ['link-a1',kk=>arrow(kk,40,900,86,900,10,'G')],
   ['c1',kk=>{node(kk,160,900,124,80,'G',false);toI(kk,160,900,50,34,{mono:true,lines:2});}],
   ['link-a2',kk=>arrow(kk,232,900,278,900,10,'G')],
   ['c2',kk=>{node(kk,352,900,124,80,'G',false);toI(kk,352,900,50,34,{mono:true,lines:2});}],
   ['link-a3',kk=>arrow(kk,424,900,470,900,10,'G')],
   ['r',kk=>{node(kk,552,900,140,100,'G',false);bookIcon(kk,552,900,46,62);}],
  ]);
 }else{
  [['id',380,'danh tính'],['pol',700,'quyết quyền']].forEach(([n,x,t])=>{
   T(k,'frame-'+n,()=>frames(k,x,700,250,180,1,24));
   nodeL(k,n,x,700,250,180,'R',t,44,{wrap:100});
  });
  T(k,'link-wires',()=>{
   k.stroke([[380,828],[380,850]],LT+3,{taper:[0,0]});k.stroke([[700,828],[700,850]],LT+3,{taper:[0,0]});
   k.stroke([[380,850],[700,850]],LT+3,{taper:[0,0]});
   RES.forEach(x=>k.stroke([[x,850],[x,888]],LT+3,{taper:[0,0]}));
  });
  RES.forEach((x,i)=>chot(k,i,x,945,true));
 }
 span(k);
};
// 11 · unlike the village: not only people pass the doors; service → service too
SC[11]=(k,p,st)=>{
 const y=900;
 if(st.seg===0){
  row(k,[
   ['user',kk=>userI(kk,0,y,30,'G')],
   ['link-a1',kk=>arrow(kk,40,y,110,y,10,'G')],
   ['c',kk=>node(kk,190,y,130,90,'G',false)],
   ['link-a2',kk=>arrow(kk,348,y,270,y,10,'G')],
   ['gear',kk=>gear(kk,400,y,32)],
  ]);
 }else{
  const nm=(n,x,i,lab,to)=>{T(k,'node:'+n,()=>{node(k,x,y,210,220,'G',false);icoPhuong(k,i,x-42,y-52,.8,true);if(to)toI(k,x+48,y-52,46,38,{mono:true,lines:2});});
   k.label(lab,x,y+50,44,{owner:'node:'+n,bounds:[x-95,y-100,x+95,y+100]});};
  nm('renn',300,1,'Rèn',true);nm('than',780,0,'Than',false);
  T(k,'link-a1',()=>arrow(k,422,y,470,y,10,'G'));
  T(k,'chot',()=>{k.accent=true;node(k,540,y,100,90,'R',false);k.accent=false;toI(k,540,y,46,38,{mono:true,lines:2});});
  T(k,'link-a2',()=>arrow(k,610,y,658,y,10,'G'));
 }
 span(k);
};
// ═════════════════════════ FRONT: last ═════════════════════════
SC[12]=(k,p,st)=>{
 ring(k,CX,745,335,110,100);
 T(k,'tram',()=>diemCanh(k,CX,895,.3));
 door(k,1040,{kind:'kho',queue:1});
 door(k,1250,{kind:'phuong',guard:'giuSoHai',queue:1});
};
SC[13]=(k,p,st)=>{
 T(k,'trang',()=>moon(k,CX,640,44));
 T(k,'phuong',()=>phuongHouse(k,240,1010,.34,1));
 person(k,'giuSoHai',355,1010,.34,-1);
 T(k,'kho',()=>kho3(k,520,1010,.22,{locks:'none'}));
 person(k,'giuSoNam',668,1010,.34,-1);
 T(k,'cua',()=>cuaNho(k,850,1010,.8));   // ds51 m8: nobody stands at the small door (script: không có người)
 T(k,'den',()=>lantern(k,850+6*Math.sin(p*14),810,.8));
};
