import {ell,q,LW,LT} from './kit.js';
import {topBand,bottomBands,sun,cloud} from './common.js';
import {PAL} from './print.js';
import {put,node,dashRect,userI,tickI,paperSlip} from './props.js';
import {arr,stall,hourglass,quaCan,miniStall,cell} from './props54.js';
import {nha,song,dinhMai,ease} from './props58.js';
import {cayDa} from './props.js';
import {cauTre} from './props60.js';
import {thungNghieng,gayTre,leCu,ngonChi,aoGiau,icoThung,icoCanLe,icoNguoiTich,canLeBig,tamBienBan,chongBienBan,toMo,oTich} from './props59.js';

// ds59. Beats 1-5 and 12-13 are the front sheet (day prints); 6-11 are the back sheet (diagrams). Beat 14 is the outro (drawn by main.js).
export const PH=Object.fromEntries(Array.from({length:14},(_,i)=>[i+1,25]));
export const BACK=[6,7,8,9,10,11];
export const BACKGHOST=5;
export const NOREV={1:[0,1]};   // chunks that continue the picture instead of printing it in again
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
// ground line of a front scene: a background item that fixes the art group at x 183..897 (centre 540)
const gnd=(k,y=1160)=>T(k,'gnd',()=>k.stroke([[183,y],[897,y]],6),{bg:true});
// an invisible reservation that keeps the art group centred on x = 540 (bg item: not part of overlap checks)
const rez=(k,y)=>T(k,'rez',()=>k.reserve(180,y,900,y),{bg:true});
function smalls(k,st,ys,size=44,wrap=720){(st.small||[]).forEach((t,i)=>k.label(t,CX,ys[i]??ys[ys.length-1],size,{weight:600,wrap}));}
const arrowK=(k,pts,o={})=>arr(k,pts,{fill:'K',w:8,hl:26,hw:15,...o});
function nodeT(k,name,x,y,w,h,fill,inner){
 T(k,'node:'+name,()=>{if(fill==='R')k.accent=true;node(k,x,y,w,h,fill);k.accent=false;if(inner)inner();});
}
// outline box (not lit) with the same API as nodeT
function boxT(k,name,x,y,w,h,inner){T(k,'node:'+name,()=>{k.rect(x-w/2,y-h/2,x+w/2,y+h/2,null,{w:LT+2});if(inner)inner();});}
const put_=(k,who,x,by,s,dir=1,opt={})=>put(k,who,x,by,s,dir,opt);
// a row of figures left to right, gaps[i] px between item i and i+1; the whole row is centred on x = 540 (extents measured with k.probe).
// item = [who, s, dir, opt] (opt.extra(kk,x) adds drawing to the same tag) or {draw:(k,x)=>..., name, bg}
function placeRow(k,items,gaps,by,x0=CX){
 const D=items.map(it=>{
  if(!Array.isArray(it))return {name:it.name||'grp',draw:it.draw,bg:!!it.bg};
  const [w,s,d,o]=it,{extra,...oo}=o||{};
  const base=(kk,x)=>(w==='danNonLa'&&!oo.look?put_(kk,w,x,by,s,d,{noLetter:true,...oo}):put_(kk,w,x,by,s,d,oo));
  return {name:`person:${w}`,draw:extra?(kk,x)=>{base(kk,x);extra(kk,x);}:base};
 });
 const ext=D.map(d=>{const b=k.probe(kk=>d.draw(kk,0));return [-b[0],b[2]];});
 const tot=ext.reduce((a,[l,r])=>a+l+r,0)+gaps.reduce((a,b)=>a+b,0);
 let cur=x0-tot/2;const xs=[];
 D.forEach((d,i)=>{const x=cur+ext[i][0];xs.push(x);cur+=ext[i][0]+ext[i][1]+(gaps[i]??0);T(k,`${d.name}@${Math.round(x)}`,()=>d.draw(k,x),d.bg?{bg:true}:undefined);});
 return {xs,ext};
}
const SC={};
const BY=1150;
// the four villagers' pointing arrows: thin black arrows from above each villager's head to the person in the middle (never crossing, never touching a head)
function blameArrows(k,xs,ext,tIdx,danTop,prog){
 const [tl,tr]=[xs[tIdx]-ext[tIdx][0],xs[tIdx]+ext[tIdx][1]];
 const yIn=danTop-30,yOut=yIn-54,gap=24;
 const tips=[[xs[0],yOut,tl-gap],[xs[1],yIn,tl-gap],[xs[tIdx+1],yIn,tr+gap],[xs[tIdx+2],yOut,tr+gap]];
 tips.forEach(([x,y,tx],i)=>{
  const u=clamp((prog-i*.14)/.4);if(u<=.3)return;
  const x1=lerp(x,tx,ease(u));
  T(k,'ar-chi-'+i,()=>arrowK(k,[[x,y],[x1,y]],{w:7,hl:24,hw:13}));
 });
}
// ═════════════════════════ FRONT ═════════════════════════
// 1 · hook, the frame of ds58 beat 12 (Thiết bowed holding the weight, four villagers turned to him) at sunrise, cụ Bá seated behind; 0.3 s later four thin arrows point at him
SC[1]=(k,p,st)=>{
 const e=st.lt-st.t0;
 gnd(k,BY+12);
 T(k,'sun',()=>sun(k,818,650,34,st.phase%3));
 T(k,'may',()=>cloud(k,250,650,.42));
 T(k,'cu-ba',()=>put_(k,'cuBaSeated',CX,815,.5,1,{}));
 const {xs,ext}=placeRow(k,[['danNonLa',.35,1,{look:true}],['danNonLa',.35,1,{look:true}],['bacThiet',.62,1,{bow:true}],['danQuaiThao',.35,-1,{look:true}],['danQuaiThao',.35,-1,{look:true}]],[60,60,60,60],BY);
 const danTop=k.probe(kk=>put_(kk,'danNonLa',0,BY,.35,1,{look:true}))[1];
 blameArrows(k,xs,ext,2,danTop,st.seg>=1?1:Math.max(0,(e-.3)/.5));
};
// 2 · five xóm seen from above, then the hall yard (đa, đình, the crowd gathering, a tipped basket at the edge of the market)
SC[2]=(k,p,st)=>{
 gnd(k,1130);
 if(st.seg===0){
  T(k,'sun',()=>sun(k,836,596,34,st.phase%3));
  T(k,'may',()=>cloud(k,245,596,.42));
  T(k,'dinh',()=>dinhMai(k,CX,900,360,110));
  T(k,'xom',()=>[0,1,2,3,4].forEach(i=>nha(k,260+i*140,1110,110,124,i%2?'Y':'R')));
 }else{
  T(k,'cay-da',()=>cayDa(k,292,1080,.58,0));
  T(k,'dinh',()=>dinhMai(k,600,905,190,120));
  T(k,'thung',()=>thungNghieng(k,812,1110,.75));
  const row=[['danNonLa',.42,1,{}],['danQuaiThao',.42,-1,{}]];
  placeRow(k,row,[30],1130);
 }
};
// 3 · the meeting: a ring of villagers; Thiết steps in, is blamed, bows; a bamboo stick lies on the ground (nobody holds it)
SC[3]=(k,p,st)=>{
 const seg=st.seg;
 gnd(k,BY+12);
 T(k,'sun',()=>sun(k,818,650,34,st.phase%3));
 T(k,'may',()=>cloud(k,250,650,.42));
 T(k,'cu-ba',()=>put_(k,'cuBaSeated',CX,815,.5,1,{}));
 const nod=seg>=2?(st.phase%2)*5:0;
 const mid=seg>=1?['bacThiet',.62,1,{bow:true}]:{name:'khoang-trong',bg:true,draw:(kk,x)=>kk.reserve(x-90,BY-300,x+90,BY)};
 const dn=(w,d,i)=>seg>=2?{name:'person:'+w,draw:(kk,x)=>put_(kk,w,x,BY-((i+st.phase)%2)*5,.35,d,{look:true})}:[w,.35,d,{look:true}];
 const {xs,ext}=placeRow(k,[dn('danNonLa',1,0),dn('danNonLa',1,1),mid,dn('danQuaiThao',-1,0),dn('danQuaiThao',-1,1)],[60,60,60,60],BY);
 const danTop=k.probe(kk=>put_(kk,'danNonLa',0,BY,.35,1,{look:true}))[1];
 if(seg<=1)blameArrows(k,xs,ext,2,danTop,1);
 if(seg>=2)T(k,'gay-tre',()=>gayTre(k,xs[2],BY+44,240));
};
// 4 · the stall with the scales: a man sees the old rule is wrong, quietly fixes it, tucks his note away; then every stall hides it
SC[4]=(k,p,st)=>{
 const seg=st.seg,e=st.lt-st.t0;
 gnd(k,BY+12);
 if(seg<2){
  const look=seg===1?[1,-1,1,-1,1][Math.floor(e*3)%5]:1;
  const tuck=seg===1?clamp((e-.7)/.8):0;
  placeRow(k,[
   {name:'tho',draw:(kk,x)=>{put_(kk,'danNonLa',x,BY,.74,look,{noLetter:true});if(seg===1&&tuck<1)T(kk,'to-ghi',()=>paperSlip(kk,x+36+look*10,BY-210+tuck*70,60,42,0));}},
   {name:'quay',draw:(kk,x)=>{stall(kk,x,BY,{w:250,h:230,tone:'new'});quaCan(kk,x,BY-72,1.4);leCu(kk,x,BY-420,150,190);kk.stroke([[x,BY-325],[x,BY-276]],LT+2);}}],[70],BY);
 }else{
  const one=(i)=>({name:'quay'+i,draw:(kk,x)=>{stall(kk,x,BY,{w:130,h:140,tone:'new'});quaCan(kk,x-26,BY-72,.75);put_(kk,'danNonLa',x+78,BY,.36,-1,{noLetter:true});if(i===1){leCu(kk,x,BY-250,100,125);kk.stroke([[x,BY-188],[x,BY-140]],LT+2);}}});
  placeRow(k,[one(0),one(1),one(2)],[22,22],BY);
 }
};
// 5 · cụ Bá changes the meeting: the sheet on the hall's post (what happened · why · the fix with a name and an hourglass); the stick crossed out; the market stays calm while the yard still meets
SC[5]=(k,p,st)=>{
 const seg=st.seg,e=st.lt-st.t0;
 gnd(k,BY+12);
 const PY=520;
 if(seg<=4){
  const lit=[seg>=1,seg>=2,seg>=3];
  T(k,'person:cuBa',()=>put_(k,'cuBa',270,BY,.5,1,{stroke:st.phase%3}));
  T(k,'giay-cot',()=>{tamBienBan(k,CX,PY,340,450,{lit,bottom:BY});if(lit[2]&&seg>=3){const f=(st.phase*.04)%1;hourglass(k,CX+100,PY+450-52,26,40,f);}});
  T(k,'person:dan',()=>put_(k,'danNonLa',815,BY,.5,-1,{look:true}));
  if(seg>=4)T(k,'gay-gach',()=>{gayTre(k,815,700,100);k.stroke([[771,664],[859,716]],LT+5,{taper:[.05,.05]});k.stroke([[859,664],[771,716]],LT+5,{taper:[.05,.05]});});
 }else{
  T(k,'quay-xa0',()=>stall(k,262,975,{w:96,h:110,tone:'new',goods:false}));
  T(k,'quay-xa1',()=>stall(k,818,975,{w:96,h:110,tone:'new',goods:false}));
  const dn=(w,d)=>({name:'person:'+w,draw:(kk,x)=>put_(kk,w,x,BY,.3,d,{look:true})});
  const sheet={name:'giay-cot',draw:(kk,x)=>{tamBienBan(kk,x,PY+60,280,330,{lit:[1,1,1],bottom:BY});hourglass(kk,x+95,PY+60+330-34,24,36,(st.phase*.04)%1);}};
  placeRow(k,[dn('danNonLa',1),dn('danQuaiThao',1),sheet,dn('danNonLa',-1),dn('danQuaiThao',-1)],[30,30,30,30],BY);
 }
};
// 12 · back on the front sheet: the yard in the morning, the sheet lies on a mat, Thiết sits with the others, cụ Bá strokes his beard; the red seal is printed by main.js
SC[12]=(k,p,st)=>{
 gnd(k,BY+12);
 T(k,'sun',()=>sun(k,818,700,34,st.phase%3));
 T(k,'may',()=>cloud(k,250,700,.42));
 T(k,'cu-ba',()=>put_(k,'cuBaSeated',CX,890,.62,1,{}));
 T(k,'person:bacThietSit',()=>put_(k,'bacThietSit',271,BY,.7,1,{}));
 T(k,'chieu',()=>{
  const x=CX;
  k.shape([[x-130,BY-8],[x+130,BY-8],[x+154,BY+22],[x-154,BY+22]],'R',{w:LW,sharp:true});
  for(let i=0;i<11;i++)k.cut('R',[[x-112+i*22.4,BY-4],[x-134+i*26.8,BY+19]],2.6);
  const px=x,pw=190;
  k.shape([[px-pw/2+14,BY-62],[px+pw/2-14,BY-62],[px+pw/2,BY-12],[px-pw/2,BY-12]],null,{w:LT+2,sharp:true});
  [-pw/6,pw/6].forEach(d=>k.stroke([[px+d*.9,BY-62],[px+d*1.04,BY-12]],LT));
  [-pw/3,0,pw/3].forEach(d=>{k.dot('K',px+d,BY-44,3.5);k.stroke([[px+d-16,BY-26],[px+d+16,BY-26]],LT-1);});
 });
 T(k,'person:danNonLa',()=>put_(k,'danNonLa',829,BY,.62,-1,{look:true}));
};
// 13 · teaser: the bridge to xóm Chài in the morning, cụ Bá at the near end (nothing is being closed yet)
SC[13]=(k,p,st)=>{
 const DY=980;
 T(k,'sun',()=>sun(k,818,700,34,st.phase%3));
 T(k,'may',()=>cloud(k,430,700,.42));
 T(k,'song',()=>song(k,183,897,DY+54,DY+130),{bg:true});
 T(k,'cau',()=>cauTre(k,CX,DY,400));
 T(k,'bo-trai',()=>k.stroke([[183,DY],[340,DY]],6),{bg:true});
 T(k,'bo-phai',()=>k.stroke([[740,DY],[897,DY]],6),{bg:true});
 T(k,'cu-ba',()=>put_(k,'cuBa',250,DY,.62,1,{stroke:st.phase%3}));
 T(k,'xom-chai',()=>{nha(k,836,DY,96,110,'Y');});
};

// ═════════════════════════ BACK ═════════════════════════
// 6 / 7 · three boxes (impact · contributing factors · action items)
const Y3=[640,845,1050];
const NAMES=['impact','contributing factors','action items'];
const ICO3=[icoThung,icoCanLe,icoNguoiTich];
function box3(k,st,i,lit,mode='full'){
 const y=Y3[i];
 const body=()=>{
  ICO3[i](k,310,y+2,1.25);
 };
 if(lit)nodeT(k,'hop'+i,CX,y,704,170,'G',body);else boxT(k,'hop'+i,CX,y,704,170,body);
 k.label(NAMES[i],630,y+2,38,{owner:'node:hop'+i,bounds:[198,y-77,874,y+77],mono:true,weight:700});
}
SC[6]=(k,p,st)=>{
 rez(k,1140);
 const e=st.lt-st.t0;
 if(st.seg===0){Y3.forEach((y,i)=>T(k,'khe-'+i,()=>dashRect(k,188,y-85,892,y+85,18,12,LT+1)));return;}
 const sub=st.small[0];if(sub)k.label(sub,CX,512,44,{weight:600});
 const show=[true,st.seg>=2||e>.5,st.seg>=2||e>1.0];
 Y3.forEach((y,i)=>{if(show[i])box3(k,st,i,true);else T(k,'khe-'+i,()=>dashRect(k,188,y-85,892,y+85,18,12,LT+1));});
};
SC[7]=(k,p,st)=>{
 rez(k,1140);
 const seg=st.seg;
 if(seg<=2){
  Y3.forEach((y,i)=>box3(k,st,i,i===seg));
  smalls(k,st,[1232],40,780);
  return;
 }
 // seg 3-4: the three boxes shrink to a row of pictograms; below, two cells side by side (not "who?" · "why?")
 [0,1,2].forEach(i=>{const x=[320,540,760][i];boxT(k,'mini'+i,x,560,200,92,()=>ICO3[i](k,x,562,.8));});
 const yc=905,h=420;
 boxT(k,'ai',360,yc,310,h,()=>{ngonChi(k,360,yc-100,1.5);if(seg>=4)k.stroke([[270,yc-165],[450,yc-35]],LT+2,{taper:[.05,.05]});});
 k.label('không hỏi:\nai gây ra?',360,yc+90,40,{owner:'node:ai',bounds:[205,yc-h/2+8,515,yc+h/2-8],weight:700});
 nodeT(k,'vi-sao',720,yc,310,h,'G',()=>canLeBig(k,720,yc-100,1));
 k.label('Hỏi: vì sao\ncách làm để\nlỗi xảy ra?',720,yc+90,40,{owner:'node:vi-sao',bounds:[565,yc-h/2+8,875,yc+h/2-8],weight:700});
 smalls(k,st,[1232],40,780);
};
// 8 · blame → hiding; swapping the person leaves the old way and the same loop
SC[8]=(k,p,st)=>{
 rez(k,1120);
 const X=[290,540,790],Y1=690,Y2=985,w=190,h=240;
 nodeT(k,'a0',X[0],Y1,w,h,'G',()=>ngonChi(k,X[0],Y1,1.5));
 nodeT(k,'a1',X[1],Y1,w,h,'G',()=>userI(k,X[1],Y1+2,56));
 nodeT(k,'a2',X[2],Y1,w,h,'G',()=>aoGiau(k,X[2],Y1+20,1.4,1));
 [0,1].forEach(i=>T(k,'ar-a'+i,()=>arrowK(k,[[X[i]+w/2+6,Y1],[X[i+1]-w/2-6,Y1]],{w:8,hl:26,hw:14})));
 if(st.seg>=1){
  boxT(k,'b0',X[0],Y2,w,h,()=>userI(k,X[0],Y2+2,56));
  nodeT(k,'b1',X[1],Y2,w,h,'G',()=>{leCu(k,X[1]-36,Y2-14,64,80);quaCan(k,X[1]+44,Y2+54,1.3);});
  boxT(k,'b2',X[2],Y2,w,h,()=>thungNghieng(k,X[2]-34,Y2+64,1.05));
  T(k,'ar-b0',()=>arrowK(k,[[X[0]+w/2+6,Y2],[X[1]-w/2-6,Y2]],{w:8,hl:26,hw:14}));
  T(k,'ar-b1',()=>arrowK(k,[[X[1]+w/2+6,Y2-34],[X[2]-w/2-6,Y2-34]],{w:8,hl:26,hw:14}));
  T(k,'ar-quay-lai',()=>{k.accent=true;arr(k,[[X[2]-w/2-6,Y2+34],[X[1]+w/2+6,Y2+34]],{fill:'R',w:8,hl:26,hw:14});k.accent=false;});
 }
 smalls(k,st,[1232],44,720);
};
// 9 · three fixes, each with an owner, a priority and a tick; "intent to harm" is a separate box
SC[9]=(k,p,st)=>{
 rez(k,1130);
 const RY=[640,790,940],seg=st.seg;
 const prio=[170,110,60];
 RY.forEach((y,i)=>{
  boxT(k,'viec'+i,CX,y,704,130,()=>{
   if(seg>=1)userI(k,270,y+2,34);else cell(k,270,y,70,70,'empty');
   if(seg>=2)k.rect(430,y-12,430+prio[i],y+12,'G',{w:LT+1});else cell(k,520,y,200,36,'empty');
   if(seg>=3){k.accent=i===0;oTich(k,800,y,30,i===0?'tick':'empty',i===0);k.accent=false;}else cell(k,800,y,60,60,'empty');
  });
 });
 if(seg>=3){
  T(k,'rieng',()=>{dashRect(k,190,1035,890,1125,18,12,LT+1);ngonChi(k,252,1080,.5);});
  k.label('cố ý gây hại: chuyện khác',586,1080,36,{owner:'rieng',bounds:[300,1043,892,1117],weight:600});
 }
 smalls(k,st,[1232],44,720);
};
// 10 · the price: time (hourglass) and a sheet written even when the market is calm again
SC[10]=(k,p,st)=>{
 rez(k,1140);
 T(k,'dong-ho-cat',()=>hourglass(k,CX,580,190,290,.12+.7*p));
 const n=st.seg>=1?5:3;
 T(k,'nguoi-viet',()=>{userI(k,398.5,900,64);k.stroke([[464.5,876],[490.5,856]],LT+2);});
 T(k,'chong',()=>chongBienBan(k,628,990,n,220));
 T(k,'cho-yen',()=>[320,430,540,650,760].forEach(x=>miniStall(k,x,1130,72,56)));
 smalls(k,st,[1232],44,720);
};
// 11 · unlike the village: left, one keeper remembers (a fix is forgotten); right, sheets are kept and shared, and a board shows each fix going from empty to ticked
SC[11]=(k,p,st)=>{
 const y0=470,y1=1090,e=st.lt-st.t0,seg=st.seg;
 T(k,'khung-lang',()=>{k.rect(184,y0,510,y1,null,{w:LW-1});k.rect(194,y0+10,500,y1-10,null,{w:2.4});
  if(seg>=1){
   userI(k,347,610,58);
   k.stroke([[347,692],[347,752]],LT+2);
   [252,347,442].forEach((x,i)=>{if(i<2){k.rect(x-40,775,x+40,855,null,{w:LT+1});k.stroke([[x-20,815],[x-5,832],[x+22,798]],LT+3);}else dashRect(k,x-40,775,x+40,855,12,10,LT);});
  }
 });
 T(k,'vach',()=>k.stroke([[540,y0+20],[540,y1-20]],LT+1,{taper:[0,0]}));
 T(k,'khung-he',()=>{
  if(seg>=2)k.accent=true;
  [[570,y0,896,y0+8],[570,y1-8,896,y1],[570,y0,578,y1],[888,y0,896,y1]].forEach(([a,b,c,d])=>seg>=2?k.shape([[a,b],[c,b],[c,d],[a,d]],'R',{w:LT-1,sharp:true}):k.rect(a,b,c,d,null,{w:LT}));
  k.accent=false;
  if(seg>=2){
   stall(k,733,650,{w:200,h:130,tone:'old',goods:false});
   chongBienBan(k,733,582,3,120);
   [636,733,830].forEach(x=>{userI(k,x,745,28);toMo(k,x,805,46,34);});
  }
  if(seg>=3){
   [0,1,2].forEach(i=>{const y=895+i*72,on=e>.25+i*.45;userI(k,636,y,24);oTich(k,830,y,28,on?'tick':'empty');k.stroke([[672,y],[792,y]],LT-1,{taper:[0,0]});});
  }
 });
 smalls(k,st,[1230],44,720);
};

for(const n of [2,3,4,5]){const f=SC[n];SC[n]=(k,p,st)=>{f(k,p,st);smalls(k,st,[n===3?1244:1232],44,720);};}   // front beats with a small line in the label slot
