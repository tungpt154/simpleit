import {ell,q,LW,LT} from './kit.js';
import {topBand,bottomBands} from './common.js';
import {put,node,dashRect,moon,tickI,crossI,userI} from './props.js';
import {stall,logs,lamp} from './props54.js';
import {over,canGat,rope,pulley,bienChiu,quayCo,dayDen,tamLe,bat,dashed,kinhLup} from './props56.js';

// beats 1-5 + 11-12 are the front sheet; 6-10 are the back sheet (diagrams). Beat 13 is the outro (drawn by main.js).
export const PH=Object.fromEntries(Array.from({length:13},(_,i)=>[i+1,25]));
export const BACK=[6,7,8,9,10];
export const BACKGHOST=11;
export const NOREV={1:[1],2:[1],4:[3],5:[1]};   // chunks that continue the picture instead of printing it in again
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
const man=(k,x,by,s,dir=1,o={})=>person(k,'danNonLa',x,by,s,dir,{noLetter:true,...o});
const wom=(k,x,by,s,dir=1,o={})=>person(k,'danQuaiThao',x,by,s,dir,o);
// every front scene is anchored on this line: it fixes the art group at x 183..897 (centre 540)
const gnd=(k,y)=>k.stroke([[183,y],[897,y]],6);
// back sheet: an invisible reservation that keeps the art group centred on x = 540 (bg item: not part of overlap checks)
const rez=(k,y)=>T(k,'rez',()=>k.reserve(180,y,900,y),{bg:true});
function smalls(k,st,ys,size=44){(st.small||[]).forEach((t,i)=>k.label(t,CX,ys[i]??ys[ys.length-1],size,{weight:600,wrap:720}));}
function nodeL(k,name,x,y,w,h,fill,label,size=44,o={}){
 T(k,'node:'+name,()=>{if(fill==='R')k.accent=true;node(k,x,y,w,h,fill,!!o.solid);k.accent=false;});
 if(label)k.label(label,x,y+(o.dy||0),size,{owner:'node:'+name,bounds:[x-w/2+10,y-h/2+10,x+w/2-10,y+h/2-10],mono:!!o.mono,col:o.col,weight:o.weight,wrap:o.wrap});
}

// ═════════════ shared front pieces ═════════════
// the row of five stalls: small x4 and the larger one of bà Hai in the middle (same drawing as ds55 beat 13)
const FIVE=[[245,104,300],[371,104,300],[540,190,380],[709,104,300],[835,104,300]];
function hang(k,by,{cover=[1,1,1,1,1],on=[0,0,0,0,0],ang=[-35,-35,-35,-35,-35]}={}){
 const tips=[];
 FIVE.forEach(([x,w,h],i)=>{
  const big=i===2,lv=on[i]?{dx:w/2-(big?16:14),dy:big?-104:-96,len:big?84:52}:null;
  const r=quayCo(k,x,by,{w,h,cover:cover[i],lv,ang:ang[i],lw:big?12:8});tips.push(r.tip);
 });
 return tips;
}
// close-up stall (beats 4, 5): centre 500, lever on the right post
const CS={cx:500,by:1100,w:260,h:430,px:668,py:972,len:100};
function closeStall(k,{cover=1,ang=-35,lever=true,ropeOn=true}={}){
 const {cx,by,w,h}=CS,hw=w/2,y0=by-h;
 stall(k,cx,by,{w,h,tone:'new',goods:true});
 over(k,[[cx-hw-6,y0],[cx-hw+10,y0-46],[cx+hw-10,y0-46],[cx+hw+6,y0]],'Y');
 const sw=w-30,sh=Math.round(h*.34),top=y0+8;
 const bc=bienChiu(k,cx,top,sw,sh,cover,{icon:cover>.2?true:false});
 let tip=null;
 if(lever){
  const a=ang*Math.PI/180,mx=CS.px+Math.sin(a)*CS.len*.6,my=CS.py-Math.cos(a)*CS.len*.6,P=[cx+hw-9,y0+20];
  if(ropeOn){rope(k,[[mx,my],P,[bc.knot[0],bc.knot[1]]]);pulley(k,P[0],P[1],8);}
  tip=canGat(k,CS.px,CS.py,CS.len,ang,{tone:'front',w:18});
 }
 return {tip,sign:{x:cx,y:top+sh/2,w:sw-30,h:sh,cover},top,sh,sw};
}
function signLabel(k,r,cover,txt1,txt2){
 if(cover>.2)return;
 const {x,y,h}=r.sign;
 [[txt1,-28],[txt2,28]].forEach(([t,dy])=>k.label(t,x,y+dy,40,{owner:'canh',bounds:[x-r.sw/2,y-h/2,x+r.sw/2,y+h/2],weight:700}));
}
const SIGN=['bán chịu','xóm khác'];

const SC={};
// ═════════════════════════ FRONT ═════════════════════════
// 1 · hook: five stalls, cloth over every sign (as ds55 beat 13), then a lever appears at each; bà Hai's hand on hers, not pulled
SC[1]=(k,p,st)=>{
 const by=1100,e=st.lt-st.t0,s1=st.seg>=1;
 T(k,'den',()=>dayDen(k,200,880,548));
 T(k,'canh',()=>{
  gnd(k,1172);
  const on=[0,1,2,3,4].map(i=>s1&&e>=i*.12?1:0);
  const tips=hang(k,by,{on});
  if(on[2])person(k,'baHai',505,1160,.78,1,{lever:tips[2]});
  else person(k,'baHai',505,1160,.78,1);
 });
};
// 2 · "if it were open": one stall wrong → fix that stall only
SC[2]=(k,p,st)=>{
 const by=800,e=st.lt-st.t0;
 T(k,'canh',()=>{
  gnd(k,1160);
  [300,420,540,660,780].forEach((x,i)=>{
   const sh=(i===1&&st.seg===0&&e>.2)?((st.phase%2)?3:-3):0;
   quayCo(k,x+sh,by,{w:84,h:200,cover:0,rail:false,icon:true});
  });
  if(st.seg===0)lamp(k,420,by-200-46-22,20,'red');
  else{
   k.rect(386,by-130,454,by-104,'Y',{w:LT+1});k.dot('K',394,by-117,3);k.dot('K',446,by-117,3);
   k.stroke([[392,by-112],[448,by-122]],LT-1);
  }
  person(k,'ongLanh',335,1150,.7,1);
  k.rect(484,960,498,1160,null,{w:LT+1});
  tamLe(k,491,925,190,128);
  person(k,'chiLai',775,1150,.58,-1);
 });
 smalls(k,st,[1232]);
};
// 3 · open the whole market at once: red spots spread everywhere; to take it back, one stall at a time is taken down while the queue grows
SC[3]=(k,p,st)=>{
 const by=1060,e=st.lt-st.t0;
 if(st.seg===0){
  T(k,'canh',()=>{
   gnd(k,1094);
   [250,395,540,685,830].forEach((x,i)=>{
    const sh=e>.3?((st.phase+i)%2?3:-3):0,dly=e>i*.15;
    quayCo(k,x+sh,by,{w:104,h:250,cover:0,rail:false,icon:true});
    if(dly){lamp(k,x+sh,by-250-46-24,20,'red');if(e>i*.15+.3)k.stroke(ell(x+sh,by-250-46-24,34+((st.phase+i)%3)*8,34+((st.phase+i)%3)*8,18),LT,{closed:true,taper:[0,0]});}
   });
  });
 }else{
  T(k,'canh',()=>{
   gnd(k,1094);
   stall(k,285,by,{w:130,h:280,tone:'new',p:.62,goods:false});
   logs(k,365,by+30,3);logs(k,262,by+30,2);
   person(k,'bacThiet',520,by+34,.9,-1);
   const n=e<1?2:e<1.7?3:4;
   [640,704,768,832].slice(0,n).forEach((x,i)=>(i%2?wom:man)(k,x,by+34,.48,-1));
  });
 }
 smalls(k,st,[1232]);
};
// 4 · the lever: nailed on (a), every stall has one, cloth still down (b), bà Hai opens hers first (c), trouble → shut again; the ledger line stays (d)
SC[4]=(k,p,st)=>{
 const e=st.lt-st.t0,by=CS.by,fy=by+34;
 if(st.seg===1){
  T(k,'den',()=>dayDen(k,200,880,548));
  T(k,'canh',()=>{gnd(k,1172);const tips=hang(k,1100,{on:[1,1,1,1,1]});person(k,'baHai',505,1160,.78,1,{lever:tips[2]});});
  smalls(k,st,[1232]);
  return;
 }
 T(k,'canh',()=>{
  gnd(k,fy+8);
  if(st.seg===0){
   const r=closeStall(k,{cover:1,ang:-35,ropeOn:e>1.2});
   logs(k,290,by+30,3);
   person(k,'bacThiet',770,fy-(st.phase%2?5:0),.88,-1);
  }else if(st.seg===2){
   const sw=clamp((e-.3)/.6),ang=lerp(-35,35,sw),cover=1-sw,r=closeStall(k,{cover,ang});
   signLabel(k,r,cover,...SIGN);
   person(k,'baHai',754,fy,.82,-1,{lever:r.tip});
   const bt=clamp((e-.9)/.7);
   if(bt>0)bat(k,lerp(335,420,bt),1010-Math.sin(bt*Math.PI)*70,1.1);
   person(k,'chiLai',290,fy,.55,1);
  }else{
   const ang=e<1.5?35:lerp(35,-35,clamp((e-1.5)/.6));
   const cv=e<1.5?0:clamp((e-1.5)/.6);
   const r=closeStall(k,{cover:cv,ang});
   signLabel(k,r,cv,...SIGN);
   const jit=(e>.9&&e<1.3)?((st.phase%2)?3:-3):0;
   person(k,'baHai',754+jit,fy,.82,-1,{lever:r.tip});
   const lx=lerp(255,290,clamp(e/.6));
   person(k,'ongLanh',lx,fy,.78,1);
   // the new ledger line (stays after the cover is down): a thick bar across the book held at the chest
   const bx0=lx-60*.78,bx1=lx+4*.78,byy=fy-173*.78;
   k.stroke([[bx0+8,byy],[bx1-6,byy]],LT+4,{taper:[.05,.05]});
   if(e>.5&&e<1.0&&(st.phase%2===0)){[[bx0-10,fy-214*.78,bx1+10,fy-214*.78+4],[bx0-10,fy-132*.78,bx1+10,fy-132*.78+4],[bx0-10,fy-214*.78,bx0-6,fy-132*.78],[bx1+6,fy-214*.78,bx1+10,fy-132*.78]].forEach(([a,b,c,d])=>k.shape([[a,b],[c,b],[c,d],[a,d]],'R',{w:1,line:false,sharp:true}));}
   if(e>=.9&&e<1.9)lamp(k,CS.cx+100,CS.by-CS.h+8+24,15,'red');
  }
 });
 smalls(k,st,[1232]);
};
// 5 · the price: the beam in front of the stall fills with levers; nobody remembers which is which
SC[5]=(k,p,st)=>{
 const e=st.lt-st.t0,fy=CS.by+34;
 T(k,'ngay-dem',()=>{[-120,-40,40,120].forEach((d,i)=>{if((i+Math.floor(st.lt*1.4))%2===0)moon(k,CX+d,545,20);else k.shape(ell(CX+d,545,20,20,14),'Y',{w:LT+1});});});
 T(k,'canh',()=>{
  gnd(k,fy+8);
  closeStall(k,{cover:1,lever:false});
  const cx=CS.cx,by=CS.by;
  k.rect(cx-136,925,cx+136,943,'Y',{w:LT+2});
  const n=st.seg===0?Math.min(9,1+Math.floor(e/.28)):9;
  const angs=[-35,22,-12,35,-28,8,30,-33,16],lens=[58,52,62,50,60,54,56,60,52];
  for(let i=0;i<n;i++){
   const x=cx-112+i*28,a=angs[i]*Math.PI/180;
   if(st.seg===1||i<n){
    const tipx=x+Math.sin(a)*lens[i],tipy=925-Math.cos(a)*lens[i];
    if(st.seg===1){const ex=x+((i*53)%140)-70,ey=760+((i*37)%90);k.stroke(q([tipx,tipy],[(tipx+ex)/2+((i%2)?30:-30),(tipy+ey)/2+20],[ex,ey],8),LT-1.2,{taper:[0,.3]});}
    canGat(k,x,925,lens[i],angs[i],{tone:'front',w:8});
    if(st.seg===1){k.rect(x-9,950,x+9,986,null,{w:LT-.6});k.stroke([[x-6,960],[x+4,976]],LT-1.6);k.stroke([[x+5,958],[x-4,980]],LT-1.8);}
   }
  }
  person(k,'baHai',754,fy,.82,-1,{shade:true});
 });
 smalls(k,st,[1232]);
};
// 11 · back to the front sheet: the middle stall open, the lever can be moved back; bà Hai's hand has let go
SC[11]=(k,p,st)=>{
 const by=1080;
 T(k,'canh',()=>{
  gnd(k,1130);
  const tips=hang(k,by,{cover:[1,1,0,1,1],on:[1,1,1,1,1],ang:[-35,-35,35,-35,-35]});
  const t=tips[2];
  dashed(k,q([t[0],t[1]-34],[t[0]-48,t[1]-104],[t[0]-96,t[1]-34],12),LT);   // dashed arc: it can be moved back
  person(k,'baHai',540,1122,.78,-1,{lever:[540-70*.78,1122-150*.78]});
  wom(k,300,1122,.55,1);
  wom(k,790,1122,.55,-1);
 });
};
// 12 · teaser: four heads of xóm in a row, looking at the middle; ông Sành holds one finger up
SC[12]=(k,p,st)=>{
 T(k,'canh',()=>{
  gnd(k,1140);
  quayCo(k,540,1090,{w:190,h:380,cover:1,lv:{dx:79,dy:-104,len:84},ang:-35,tone:'old',leverTone:'mono',lw:12});
  person(k,'baThom',273,1128,.62,1);
  person(k,'ongSanh',415,1128,.62,1,{finger:true});
  person(k,'baHai',665,1128,.62,-1);
  person(k,'ongKinh',810,1128,.62,-1);
 });
};

// ═════════════════════════ BACK ═════════════════════════
const ease=v=>{v=clamp(v);return v*v*(3-2*v);};
function arrow(k,x0,y0,x1,y1){
 const dy=Math.sign(y1-y0),h=26,w=10;
 k.shape([[x0-w/2,y0],[x0+w/2,y0],[x0+w/2,y1-dy*h],[x0+22,y1-dy*h],[x1,y1],[x0-22,y1-dy*h],[x0-w/2,y1-dy*h]],'G',{w:LT+1,sharp:true});
}
// 6 · feature flag = the lever; the program carries both ways; the switch picks one while running
SC[6]=(k,p,st)=>{
 const e=st.lt-st.t0;
 rez(k,1130);
 {  // sub row: lever icon + "công tắc tính năng", centred as one group
  const txt='công tắc tính năng',tw=k.M(txt,44,700),gap=22,iw=40,tot=iw+gap+tw,x0=CX-tot/2+3.2;
  T(k,'ico',()=>canGat(k,x0+iw/2,466,30,-35,{tone:'mono',w:7}));
  k.label(txt,x0+iw+gap+tw/2,448,44,{weight:700});
 }
 if(st.seg===0){
  T(k,'big',()=>{
   k.rect(380,900,700,924,null,{w:LW-1});
   canGat(k,CX,900,230,-35,{tone:'mono',w:28});
  });
 }else{
  const sel=st.seg===1?0:(e<1.0?-1:(e<2.0?1:-1));   // -1 = old (left), 1 = new (right)
  T(k,'prog',()=>{node(k,CX,830,700,620,'G');});
  k.label('chương trình',CX,578,44,{owner:'prog',weight:700});
  const by=925;
  [['cu',365,'đường cũ'],['moi',715,'đường mới']].forEach(([nm,x,lab],i)=>{
   const on=st.seg===1||(i===0?sel<0:sel>0);
   T(k,'hop:'+nm,()=>{if(on)node(k,x,by,280,110,'G');else dashRect(k,x-140,by-55,x+140,by+55,16,10,LT+1);});
   k.label(lab,x,by,40,{owner:'hop:'+nm,bounds:on?[x-140+10,by-55+10,x+140-10,by+55-10]:null,weight:700});
  });
  T(k,'link-fork',()=>{
   const piv=[CX,725];
   [[365,-1],[715,1]].forEach(([x,d])=>{
    const on=st.seg===1||(d<0?sel<0:sel>0);
    const pts=q([piv[0]+d*14,piv[1]+22],[piv[0]+d*30,by-110],[x,by-82],10);
    if(on)k.stroke(pts,9,{taper:[0,0]});else dashed(k,pts,5);
   });
   const ang=st.seg===1?-35:(sel<0?-35:35);
   canGat(k,piv[0],piv[1],70,ang,{tone:'mono',w:12});
   if(st.seg===2){const d=sel,pts=q([piv[0]+d*14,piv[1]+22],[piv[0]+d*30,by-110],[d<0?365:715,by-82],10);const i=Math.floor((st.phase%6)/6*10);k.dot('G',pts[i][0],pts[i][1],7);}
  });
  smalls(k,st,[1232]);
 }
};
// 7 · deploy vs release: two boxes, a covered pipe between them; the lever opens the pipe for a small group only
SC[7]=(k,p,st)=>{
 const e=st.lt-st.t0;
 rez(k,1130);
 const up=st.seg===0?ease(e/1.6):1;
 const lab=(t,y,size,mono,wt,box)=>{const w=k.M(t,size,wt);k.label(t,262+w/2,y,size,{owner:box,mono,weight:wt});};
 nodeL(k,'deploy',CX,525,640,150,'G',null);
 lab('deploy',502,48,true,700,'node:deploy');lab('đưa lên môi trường thật',555,36,false,600,'node:deploy');
 T(k,'prog-nho',()=>{if(up<1)node(k,CX,lerp(800,660,ease(up)),64,64,'G');else node(k,792,525,64,64,'G');});
 if(st.seg>=1){
  nodeL(k,'release',CX,935,640,150,'G',null);
  lab('release',912,48,true,700,'node:release');lab('cho người dùng dùng',965,36,false,600,'node:release');
  const open=st.seg>=3;
  T(k,'ong',()=>{
   k.rect(515,626,565,690,null,{w:LT+2});k.rect(515,770,565,840,null,{w:LT+2});
   k.rect(400,690,680,770,null,{w:LW-2});
   if(!open)k.rect(412,702,668,758,'G',{w:LT+1});else{k.rect(412,702,468,758,'G',{w:LT+1});k.rect(612,702,668,758,'G',{w:LT+1});}
   if(st.seg===2)k.accent=true;
   canGat(k,CX,690,56,open?35:-35,{tone:st.seg===2?'red':'mono',w:11});
   k.accent=false;
  });
  T(k,'nhom',()=>{for(let i=0;i<8;i++){const x=CX+(i-3.5)*70;userI(k,x,1125,26,i<3&&st.seg>=3?'G':null);}
   if(st.seg>=3)arrow(k,365,1032,365,1078);});
 }
 smalls(k,st,[1232]);
};
// 8 · kill switch: lever to the old side; "from the moment it is off" on a time line; the old line stays; rebuilding the old version is struck out
SC[8]=(k,p,st)=>{
 const e=st.lt-st.t0;
 rez(k,1130);
 const swing=st.seg===0?clamp((e-.4)/.5):1,ang=lerp(35,-35,swing),oldOn=swing>.5;
 T(k,'link-fork-s',()=>{
  const piv=[CX,500];
  [[365,-1],[715,1]].forEach(([x,d])=>{
   const on=(d<0)===oldOn;
   const pts=q([piv[0]+d*12,piv[1]+16],[piv[0]+d*26,550],[x,574],8);
   if(on)k.stroke(pts,8,{taper:[0,0]});else dashed(k,pts,5);
  });
  canGat(k,piv[0],piv[1],50,ang,{tone:'mono',w:10});
 });
 [['cu',365,'đường cũ',true],['moi',715,'đường mới',false]].forEach(([nm,x,lab,old])=>{
  const on=old===oldOn;
  T(k,'hop:'+nm,()=>{if(on)node(k,x,650,280,110,'G');else dashRect(k,x-140,595,x+140,705,16,10,LT+1);});
  k.label(lab,x,650,40,{owner:'hop:'+nm,bounds:on?[x-140+10,650-55+10,x+140-10,650+55-10]:null,weight:700});
 });
 if(st.seg>=1){
  T(k,'truc',()=>{
   k.stroke([[200,900],[850,900]],6,{taper:[0,0]});
   k.shape([[880,900],[848,884],[848,916]],'G',{w:LT,sharp:true});
   k.rect(535,800,545,970,'G',{w:LT});
   k.stroke([[300,880],[460,880]],LT+4,{taper:[.05,.05]});   // the ledger line left of the mark (same drawing as in beat 4)
  });
  k.label('từ lúc tắt',CX,752,40,{weight:700});
 }
 if(st.seg>=2){
  T(k,'node:dung-lai',()=>{node(k,CX,1055,420,100,null,false);k.stroke([[350,1085],[730,1025]],LT+3,{taper:[.05,.05]});});
  k.label('dựng lại bản cũ',CX,1055,40,{owner:'node:dung-lai',weight:700});
 }
 if(st.seg>=1)smalls(k,st,[1232]);
};
// 9 · the price: one more way to test; a pile of old switches, some already opened for everyone and gathering dust; "technical debt"
SC[9]=(k,p,st)=>{
 const e=st.lt-st.t0;
 rez(k,1130);
 T(k,'prog9',()=>{
  node(k,CX,515,600,170,'G');
  [[390,'ok'],[540,'ok'],[690,st.seg===0&&e<.6?'dash':'ok']].forEach(([x,s])=>{
   k.stroke([[x,560],[x,500]],LT+3,{taper:[0,0]});
   if(s==='dash')dashRect(k,x-24,448,x+24,492,10,8,LT);else tickI(k,x,470,22);
  });
 });
 T(k,'chong',()=>{
  [0,1,2,3].forEach(i=>{
   const y=700+i*95;
   canGat(k,321,y+14,44,i%2?-35:35,{tone:'mono',w:9});
   k.stroke([[285,y+42],[795,y+42]],LT);
   if(i<2){
    k.rect(350,y-38,795,y+42,null,{w:LT+1});
    for(let d=0;d<5;d++)k.dot('K',390+((d*83+i*29)%370),y+30-((d*13)%8),2.2);
   }
  });
  if(st.seg===1){const ky=clamp(e/3.6),ly=700+ky*260;kinhLup(k,CX+170,ly,30);}
 });
 if(st.seg>=1)[0,1].forEach(i=>{const y=700+i*95;k.label('đã mở cho mọi người',572,y+2,36,{owner:'chong',weight:600,bounds:[350,y-38,795,y+42]});});
 if(st.seg===1&&e>1.8)nodeL(k,'debt',CX,1108,400,104,'R','technical debt',36,{mono:true,weight:700});
 smalls(k,st,[1232]);
};
// 10 · unlike the village: left (front sheet) the cover is down and that is it; right (diagram) the switched-off way stays inside the program
SC[10]=(k,p,st)=>{
 const e=st.lt-st.t0,y0=440,y1=1060;
 T(k,'khung-lang',()=>{
  k.rect(184,y0,514,y1,null,{w:LW-1});k.rect(194,y0+10,504,y1-10,null,{w:2.4});
  quayCo(k,349,1010,{w:130,h:300,cover:st.seg===0?ease(e/1.2):1,lv:{dx:52,dy:-100,len:60},ang:-35,rail:true,leverTone:'mono',lw:9,knotRed:false});
 });
 k.label('ở làng',349,y0+46,36,{owner:'khung-lang',weight:700});
 T(k,'vach',()=>k.stroke([[540,y0+20],[540,y1-20]],LT+1,{taper:[0,0]}));
 T(k,'khung-he',()=>{
  k.rect(566,y0,896,y1,null,{w:LW-1});k.rect(576,y0+10,886,y1-10,null,{w:2.4});
  if(st.seg>=1){
   node(k,731,725,280,250,'G');
   node(k,731,665,230,84,'G',false);
   k.accent=true;k.rect(621,733,841,797,null,{w:LT+1});k.accent=false;
   dashRect(k,630,742,832,788,12,8,LT);
  }
 });
 k.label('trong hệ thống',731,y0+46,36,{owner:'khung-he',weight:700});
 if(st.seg>=1){
  k.label('chương trình',731,548,36,{owner:'khung-he',weight:700});
  k.label('đường cũ',731,665,36,{owner:'khung-he',weight:700});
  k.label('đường mới',731,765,36,{owner:'khung-he',weight:700});
  ['đã dựng','cần thử','cần giữ'].forEach((t,i)=>k.label(t,731,900+i*56,36,{owner:'khung-he',weight:700}));
 }
 smalls(k,st,[1109,1198],40);
};
