import {ell,q,LW,LT} from './kit.js';
import {topBand,bottomBands,sun,cloud} from './common.js';
import {PAL} from './print.js';
import {put,node,dashRect,userI,paperSlip,loopArrows,lampMono,bookI} from './props.js';
import {arr,quaCan} from './props54.js';
import {over,dayDen,kinhLup} from './props56.js';
import {icoTui,icoBua,nightSky,congChoStd,congCho,khoCua,bong,trong29,tamVanVai,cotDinh,dinhMai,cuonLenh,soGap,raoTre,hangUn,song,thuyen,nha,denTat,ease} from './props58.js';

// beats 1-5 + 11-12 are the front sheet (night prints 1-5 and 11, day print 12); 6-10 are the back sheet (diagrams). Beat 13 is the outro (drawn by main.js).
export const PH=Object.fromEntries(Array.from({length:13},(_,i)=>[i+1,25]));
export const BACK=[6,7,8,9,10];
export const BACKGHOST=11;
export const NOREV={1:[1],4:[7]};   // chunks that continue the picture instead of printing it in again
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
// ground line of a front scene: a background item that fixes the art group at x 183..897 (centre 540)
const gnd=(k,y)=>T(k,'gnd',()=>k.stroke([[183,y],[897,y]],6),{bg:true});
// back sheet: an invisible reservation that keeps the art group centred on x = 540 (bg item: not part of overlap checks)
const rez=(k,y)=>T(k,'rez',()=>k.reserve(180,y,900,y),{bg:true});
function smalls(k,st,ys,size=44){(st.small||[]).forEach((t,i)=>k.label(t.replace('báo cáo','báo\u00a0cáo'),CX,ys[i]??ys[ys.length-1],size,{weight:600,wrap:720}));}
function nodeL(k,name,x,y,w,h,fill,label,size=44,o={}){
 T(k,'node:'+name,()=>{if(fill==='R')k.accent=true;node(k,x,y,w,h,fill,!!o.solid);k.accent=false;});
 if(label)k.label(label,x,y+(o.dy||0),size,{owner:'node:'+name,bounds:[x-w/2+10,y-h/2+10,x+w/2-10,y+h/2-10],mono:!!o.mono,col:o.col,weight:o.weight,wrap:o.wrap});
}
const arrowK=(k,pts,o={})=>arr(k,pts,{fill:'K',w:8,hl:28,hw:16,...o});
// a row of figures left to right, gaps[i] px between figure i and i+1; the whole row is centred on x = 540 (extents measured with k.probe, so centring is exact).
// item = [who, s, dir, opt] for a cast figure, or {draw:(k,x)=>..., name} for any drawing made around its own x.
function placeRow(k,items,gaps,by,x0=CX){
 const D=items.map(it=>{
  if(!Array.isArray(it))return {name:it.name||'grp',draw:it.draw};
  const [w,s,d,o]=it,{extra,...oo}=o||{};
  const base=(kk,x)=>(w==='danNonLa'?put(kk,w,x,by,s,d,{noLetter:true,...oo}):put(kk,w,x,by,s,d,oo));
  return {name:`person:${w}`,draw:extra?(kk,x)=>{base(kk,x);extra(kk,x);}:base};
 });
 const ext=D.map(d=>{const b=k.probe(kk=>d.draw(kk,0));return [-b[0],b[2]];});
 const tot=ext.reduce((a,[l,r])=>a+l+r,0)+gaps.reduce((a,b)=>a+b,0);
 let cur=x0-tot/2;const xs=[];
 D.forEach((d,i)=>{const x=cur+ext[i][0];xs.push(x);cur+=ext[i][0]+ext[i][1]+(gaps[i]??0);T(k,`${d.name}@${Math.round(x)}`,()=>d.draw(k,x));});
 return xs;
}
// two men tug at the leaves of the warehouse door. xl / xr: where each man stands so that his hand is on the frame. inset pulls the right-hand man in so the group is centred.
function tug(k,{cx=CX,by=1110,w=300,h=200,s=.62,feet=1170,ph=0,move=false,arrows=false,inset=11}={}){
 const xl=cx-w/2-14-92*s-3,xr=cx+w/2+14+94*s+3-inset;
 T(k,'giang-cua',()=>{
  khoCua(k,cx,by,w,h,{dl:move?(ph%2?16:0):0,dr:move?(ph%2?0:16):0});
  man(k,xl,feet,s,1);
  wom(k,xr,feet,s,-1);
  if(arrows){
   const ay=by+(feet-by)/2+4;
   arrowK(k,[[cx-w/2+122,ay],[cx-w/2+26,ay]]);   // QA m3: the two arrows pull apart (opposite directions), as in the storyboard
   arrowK(k,[[cx+w/2-122,ay],[cx+w/2-26,ay]]);
  }
 });
}
// sky with a moon at the side that keeps the group balanced
const sky=(k,st,y1=780,moon=[840,600,34])=>nightSky(k,{y0:Math.max(500,(st.top||0)+12),y1,moon});
const runIn=(e,d=1.4)=>st=>st;

const SC={};
// ═════════════════════════ FRONT ═════════════════════════
// 1 · hook, night: market gate with its sign far away, people run in from the edges, two men tug at the warehouse door in opposite ways
SC[1]=(k,p,st)=>{
 const e=st.lt-st.t0,run=st.seg===0?ease(e/1.4):1;
 sky(k,st,790,[868,664,28]);
 gnd(k,1172);
 T(k,'den-trai',()=>denTat(k,190,400,520,[true,true,true],24,.62));
 T(k,'den-phai',()=>denTat(k,680,890,520,[true,true,true],24,.62));
 T(k,'cong',()=>congChoStd(k,CX,852,.62,{lamps:2}));
 T(k,'bong-trai',()=>[[222,'basket'],[267,'hoe'],[312,'lamp']].forEach(([x,it],i)=>bong(k,x-10*(1-run),838,.3,1,it,st.phase+i)));
 T(k,'bong-phai',()=>[[768,'stick'],[813,'bucket'],[858,'basket']].forEach(([x,it],i)=>bong(k,x+10*(1-run),838,.3,-1,it,st.phase+i+1)));
 tug(k,{ph:st.phase,move:st.seg>=1,arrows:st.seg>=1&&(st.lt-st.t0)>.15});
};
// 2 · "five xóm, a night, delay, the drum": day print of the gate and five little roofs; night print of the pile at the ferry; Tuần at the drum
SC[2]=(k,p,st)=>{
 if(st.seg===0){
  gnd(k,1062);
  T(k,'sun',()=>sun(k,812,596,36,st.phase%3));
  T(k,'may',()=>cloud(k,264,600,.45));
  T(k,'cong',()=>congChoStd(k,CX,820,.72,{lamps:0}));
  T(k,'xom',()=>[0,1,2,3,4].forEach(i=>nha(k,260+i*140,1040,100,112,i%2?'Y':'R')));
 }else if(st.seg===1){
  sky(k,st,640,[836,560,26]);
  gnd(k,1100);
  T(k,'hang-un',()=>hangUn(k,CX,922,1.5));
  T(k,'ben',()=>{
   k.rect(183,940,897,974,'Y',{w:LT+2});
   [220,420,660,860].forEach(x=>k.rect(x-9,974,x+9,1018,'Y',{w:LT+1}));
   song(k,183,897,1030,1100);
  });
 }else{
  sky(k,st,690,[840,560,28]);
  gnd(k,1130);
  placeRow(k,[['anhTuan',1,1],{name:'trong',draw:(kk,x)=>trong29(kk,x,1130,1,{hit:st.phase%2,waves:1})}],[70],1130);
 }
 smalls(k,st,[1232]);
};
// 3 · ten orders at once; three at the smith; the xóm across the river wait, nobody tells them
SC[3]=(k,p,st)=>{
 const e=st.lt-st.t0;
 if(st.seg===0){
  sky(k,st,780,[330,590,30]);
  gnd(k,1140);
  T(k,'dinh',()=>dinhMai(k,496,960,320,96));
  T(k,'cot-van',()=>{cotDinh(k,814,640,960);tamVanVai(k,814,704,130,{tone:'dim'});});
  const run=ease(e/1.0);
  T(k,'bong-trai',()=>[[218,'basket'],[263,'hoe'],[308,'lamp']].forEach(([x,it],i)=>bong(k,x,1130,.3,1,it,st.phase+i)));
  T(k,'bong-giua',()=>[[620,'stick'],[665,'bucket'],[710,'basket']].forEach(([x,it],i)=>bong(k,x+4*(1-run),1130,.3,-1,it,st.phase+i+1)));
 }else if(st.seg===1){
  sky(k,st,780,[840,596,32]);
  gnd(k,1180);
  tug(k,{by:1130,h:250,w:340,s:.8,feet:1180,ph:st.phase,move:true,arrows:true,inset:14});
 }else if(st.seg===2){
  sky(k,st,720,[840,590,30]);
  gnd(k,1070);
  const n=Math.min(5,1+Math.floor(e/.2));
  T(k,'lenh',()=>{
   for(let i=0;i<5;i++){
    if(i>=n)continue;
    const y=625+i*95;
    paperSlip(k,400,y,96,64,i);paperSlip(k,680,y,96,64,i+2);
   }
   if(e>.7)for(let i=0;i<4;i++){
    const y=625+i*95;
    arrowK(k,[[456,y+8],[624,y+83]],{w:6,hl:24,hw:14});
    arrowK(k,[[624,y+8],[456,y+83]],{w:6,hl:24,hw:14});
   }
  });
  T(k,'bong-trai',()=>[[217,'hoe'],[262,'lamp']].forEach(([x,it],i)=>bong(k,x,1060,.36,1,it,st.phase+i)));
  T(k,'bong-phai',()=>[[818,'stick'],[863,'basket']].forEach(([x,it],i)=>bong(k,x,1060,.36,-1,it,st.phase+i+1)));
 }else if(st.seg===3){
  sky(k,st,780,[840,596,30]);
  gnd(k,1160);
  const by=1150,s=.85;
  T(k,'thiet',()=>{person(k,'bacThiet',CX,by,s,1);[[472,858],[472,876],[472,894]].forEach(([x,y])=>k.stroke([[x-16,y+7],[x+4,y-7]],LT+1,{taper:[.2,.2]}));});
  T(k,'ar-trai',()=>{paperSlip(k,262,760,96,64,0);arrowK(k,[[300,796],[396,884]],{w:7,hl:26,hw:15});});
  T(k,'ar-tren',()=>{paperSlip(k,CX,640,96,64,1);arrowK(k,[[CX,676],[CX,792]],{w:7,hl:26,hw:15});});
  T(k,'ar-phai',()=>{paperSlip(k,812,790,96,64,2);arrowK(k,[[772,816],[704,884]],{w:7,hl:26,hw:15});});
  person(k,'danNonLa',229,1160,.45,1,{noLetter:true,point:true});
  wom(k,845,1160,.45,-1);
 }else{
  sky(k,st,720,[840,590,30]);
  T(k,'gnd',()=>k.stroke([[183,1180],[897,1180]],6),{bg:true});
  person(k,'ongSanh',349,960,.46,1);
  person(k,'baTo',493,960,.46,1);
  T(k,'thung',()=>hangUn(k,231,956,.34,{n:3,poles:false}));
  T(k,'dinh',()=>{dinhMai(k,745,960,180,86);denTat(k,672,818,716,[true,true,true],16,.5);});
  T(k,'song',()=>{song(k,183,897,1000,1080);thuyen(k,CX,1160,.9);k.stroke([[640,1160],[782,1130]],LT);k.rect(776,1090,792,1160,'Y',{w:LT+1});});
 }
};
// 4 · the roles were already there; the old one reminds, the village stands behind a single person
SC[4]=(k,p,st)=>{
 const e=st.lt-st.t0,seg=st.seg,by=1150;
 if(seg<=1){
  sky(k,st,780,[690,590,30]);
  gnd(k,by+12);
  person(k,'anhTuan',238,by,.5,-1);
  person(k,'cuBa',452,by,.75,1,seg===0?{stroke:st.phase%3}:{point:true});
  T(k,'cot-van',()=>{cotDinh(k,790,640,by);tamVanVai(k,790,905,190,{tone:seg===0?'dim':'lit'});});
 }else if(seg===2){
  sky(k,st,780,[690,590,30]);
  gnd(k,by+12);
  T(k,'cot-van',()=>{cotDinh(k,252,700,by);tamVanVai(k,252,900,110,{tone:'lit'});});
  const f=ease((e-.5)/1.6),cs=lerp(.72,.52,f),cxm=lerp(786,816,f);
  T(k,'anh-tuan',()=>{person(k,'anhTuan',CX,by,.85,-1);cuonLenh(k,CX-80*.85-56,by-300*.85+10,84,-.08);});
  person(k,'camLon',cxm,by,cs,1);
 }else if(seg===3){
  sky(k,st,780,[840,596,30]);
  gnd(k,by+12);
  const xs=placeRow(k,[['danNonLa',.34,1],['danNonLa',.34,1],['anhTuan',.66,-1],['danQuaiThao',.34,-1],['danQuaiThao',.34,-1]],[45,45,45,45],by);
  [0,1,3,4].forEach(i=>{const d=i<2?1:-1,x=xs[i];T(k,'ar-'+i,()=>arrowK(k,d>0?[[x-24,918],[x+34,918]]:[[x+24,918],[x-34,918]],{w:5,hl:18,hw:11}));});
 }else if(seg<=5){
  sky(k,st,780,[840,596,30]);
  gnd(k,by+12);
  const m=seg===4?Math.floor(e/.28):99;
  const lanh={name:'ong-lanh',draw:(kk,x)=>{put(kk,'ongLanh',x,by,.8,1,{robe:'R',noLedger:true});soGap(kk,x-64*.8,by-130*.8+8,{marks:Math.min(m,12),pw:30,ph:92});}};
  const tuan=['anhTuan',.6,-1];
  if(seg===4)placeRow(k,[lanh,tuan],[70],by);
  else{
   const xs=placeRow(k,[lanh,tuan,['bacThiet',.8,-1]],[60,60],by);
   T(k,'ar-lenh',()=>{paperSlip(k,xs[1]+10,780,70,48,3);arrowK(k,[[xs[1]+52,780],[xs[1]+144,780]],{w:6,hl:22,hw:14});});
  }
 }else{
  sky(k,st,730,[840,590,28]);
  gnd(k,1130);
  const mag={name:'kinh-lup',draw:(kk,x)=>{if(seg===7)kinhLup(kk,x,1096,17);else kinhLup(kk,x,1096,22);}};
  placeRow(k,[['anhTuan',.74,-1],{name:'ar-chan',draw:(kk,x)=>arrowK(kk,[[x-24,870],[x+24,870]],{w:13,hl:30,hw:22})},{name:'rao',draw:(kk,x)=>raoTre(kk,x-30,x+30,1130,180)},{name:'hang-un',draw:(kk,x)=>hangUn(kk,x,1126,.5)},mag],[14,14,26,16],1130);
 }
};
// 5 · the price: the board and a rehearsal; then two empty cells and a lone lit lantern
SC[5]=(k,p,st)=>{
 const by=1150;
 sky(k,st,780,[840,596,30]);
 gnd(k,by+12);
 if(st.seg===0){
  T(k,'van',()=>tamVanVai(k,CX,604,380,{tone:'lit'}));
  placeRow(k,[['camLon',.55,1],['anhTuan',.55,-1],['bacThiet',.55,-1]],[80,80],by);
 }else{
  T(k,'van',()=>tamVanVai(k,CX,604,380,{tone:'empty'}));
  T(k,'den-tat',()=>denTat(k,300,780,830,[false,false,true,false,false]));
  placeRow(k,[['danNonLa',.55,1],['danQuaiThao',.55,-1]],[160],by);
 }
};
// 11 · the village hall by lantern light: Tuần raises the lantern in the middle, the villagers stand in a row turned toward him
SC[11]=(k,p,st)=>{
 const by=1150;
 sky(k,st,780,[860,670,26]);
 gnd(k,by+12);
 T(k,'den',()=>dayDen(k,200,880,526,26));
 T(k,'dinh',()=>{dinhMai(k,CX,830,360,78);tamVanVai(k,CX+150,726,70,{tone:'lit'});});
 placeRow(k,[['danNonLa',.34,1],['danNonLa',.34,1],['anhTuan',.64,-1],['danQuaiThao',.34,-1],['danQuaiThao',.34,-1]],[60,55,55,60],by);
};
// 12 · teaser, next morning, day print: Thiết stands holding the weight, four villagers turned toward him; nobody points, nobody shouts
SC[12]=(k,p,st)=>{
 const by=1150;
 gnd(k,by+12);
 T(k,'sun',()=>sun(k,808,650,34,st.phase%3));
 T(k,'may',()=>cloud(k,262,656,.42));
 placeRow(k,[['danNonLa',.35,1,{look:true}],['danNonLa',.35,1,{look:true}],['bacThiet',.62,1,{bow:true}],['danQuaiThao',.35,-1,{look:true}],['danQuaiThao',.35,-1,{look:true}]],[60,60,60,60],by);   // QA MJ2 (owner-approved cast pose 2026-11-11): Thiết stands bowed, holding the weight, no hammer; four villagers turned toward him, arms hanging
};

for(const n of [3,4]){const f=SC[n];SC[n]=(k,p,st)=>{f(k,p,st);smalls(k,st,[1232]);};}

// ═════════════════════════ BACK ═════════════════════════
const BX=CX,ROWS=[710,830,950];
// role pictograms (no cast figures on the back sheet: red cheeks and scarves would break the single red accent; 3 px lines at s .2 clog)
const ICO={
 chi:(k,x,y,s=.55)=>lampMono(k,x,y,s),
 tin:(k,x,y,s=1)=>icoTui(k,x,y,s*.9),
 doc:(k,x,y,s=1)=>soGap(k,x,y-24*s,{panels:3,pw:16*s,ph:48*s}),
 ops:(k,x,y,s=1)=>icoBua(k,x,y,s*.9),
};
// the organisation chart used by beats 6 and 7: block (the response team), commander, three roles. lit = which of the four boxes are drawn as solid teal frames
function chart(k,{lit=[1,1,1,1],lanes='trunk',thick=false}={}){
 T(k,'node:doi',()=>node(k,BX,825,712,640,'G'));
 const box=(name,x,y,w,h,on,ico,ix)=>T(k,'node:'+name,()=>{
  if(on){node(k,x,y,w,h,'G');if(thick)k.rect(x-w/2+11,y-h/2+11,x+w/2-11,y+h/2-11,null,{w:LW});}else k.rect(x-w/2,y-h/2,x+w/2,y+h/2,null,{w:LT+2});
  ICO[ico](k,ix,y);
 });
 box('chihuy',BX,585,632,100,lit[0],'chi',290);
 box('baotin',BX,ROWS[0],420,100,lit[1],'tin',385);
 box('doc',BX,ROWS[1],420,100,lit[2],'doc',385);
 box('ops',BX,ROWS[2],420,100,lit[3],'ops',385);
 const lab=(name,text,x,y,x0,x1,size=40)=>k.label(text,x,y,size,{owner:'node:'+name,bounds:[x0,y-45,x1,y+45],mono:true,weight:700});
 lab('chihuy','incident commander',585,585,232,848);
 lab('baotin','báo tin',582,ROWS[0],335,745,36);
 lab('doc','documentation',582,ROWS[1],335,745,36);
 lab('ops','operations',582,ROWS[2],335,745,36);
 if(lanes==='trunk'){
  T(k,'link-trunk',()=>{ROWS.forEach(y=>k.stroke([[758,y],[810,y]],LT+3));k.stroke([[810,644],[810,ROWS[2]]],LT+3);});
 }else{
  [[775,ROWS[0]],[810,ROWS[1]],[845,ROWS[2]]].forEach(([x,y],i)=>T(k,'ar-'+i,()=>arrowK(k,[[x,y],[x,644]],{w:7,hl:24,hw:12})));
 }
}
// 6 · incident response = the team; incident commander and three example roles
SC[6]=(k,p,st)=>{
 rez(k,1150);
 k.label('ứng phó sự cố',CX,436,44,{weight:700});
 if(st.seg===0){
  T(k,'node:doi',()=>node(k,BX,825,712,640,'G'));
 }else{
  chart(k,{lanes:'trunk'});
  const [note,nims]=st.small;
  if(note)k.label(note,CX,1070,36,{owner:'node:doi',bounds:[194,515,886,1135],weight:600,wrap:620});
  if(nims)k.label(nims,CX,1232,44,{weight:600,wrap:720});
 }
};
// 7 · unity of command: three reports go up, one each; then Thiết with three orders (crossed out) beside Thiết with one
SC[7]=(k,p,st)=>{
 rez(k,1150);
 if(st.seg===0){
  chart(k,{lanes:'ar'});
  smalls(k,st,[1232]);
 }else if(st.seg===1){
  const y0=440,y1=1100;
  T(k,'khung-trai',()=>{k.rect(184,y0,510,y1,null,{w:LW-1});k.rect(194,y0+10,500,y1-10,null,{w:2.4});
   // (kids: the crossed-out picture of the smith with three orders)
   T(k,'ba-lenh',()=>{
    [[262,548],[345,548],[428,548]].forEach(([x,y],i)=>paperSlip(k,x,y,76,52,i));
    userI(k,345,1000,46,'G');icoBua(k,408,990,.8);
    [[[262,580],[322,902]],[[345,580],[345,902]],[[428,580],[372,902]]].forEach(([a,b])=>arrowK(k,[a,b],{w:6,hl:22,hw:12}));
    k.stroke([[212,490],[478,1060]],LT+3,{taper:[.05,.05]});k.stroke([[478,490],[212,1060]],LT+3,{taper:[.05,.05]});
   });
  });
  T(k,'vach',()=>k.stroke([[540,y0+20],[540,y1-20]],LT+1,{taper:[0,0]}));
  T(k,'khung-phai',()=>{k.rect(570,y0,896,y1,null,{w:LW-1});k.rect(580,y0+10,886,y1-10,null,{w:2.4});
   T(k,'mot-lenh',()=>{
    userI(k,720,640,40,'G');lampMono(k,795,636,.55);
    arrowK(k,[[735,884],[735,730]],{w:8,hl:28,hw:16});
    userI(k,720,1000,46,'G');icoBua(k,795,990,.8);
   });
  });
  smalls(k,st,[1232]);
 }else{
  chart(k,{lanes:'ar',thick:true,lit:[st.seg>=3,st.seg>=4,st.seg>=5,st.seg>=6].map(v=>v?1:0)});
  smalls(k,st,[1232]);
 }
};
// 8 · containment: the drum starts the clock; "stop it spreading" comes first (heavy black), "root cause" second (teal), the evidence is kept under both
SC[8]=(k,p,st)=>{
 rez(k,1150);
 k.label('= chặn sự cố lan ra',CX,436,44,{weight:700});
 T(k,'trong',()=>trong29(k,230,592,.3,{hit:0,waves:0,mono:true}));
 T(k,'ar-truc',()=>arrowK(k,[[290,548],[880,548]],{w:9,hl:30,hw:18}));
 T(k,'hop-a',()=>{k.rect(188,640,484,920,null,{w:LW+4});k.rect(200,652,472,908,null,{w:3});});
 k.label('ưu tiên\nchặn lan\ntrước',336,780,44,{owner:'hop-a',bounds:[200,652,472,908],weight:700});
 if(st.seg>=1)nodeL(k,'hop-b',701,780,386,280,'G','nguyên nhân gốc\n(root cause)\nsau',36,{weight:600});
 else T(k,'khe-b',()=>dashRect(k,508,640,894,920,16,10,LT+1));
 if(st.seg>=2){
  T(k,'hop-c',()=>{k.rect(188,972,892,1082,null,{w:LW-1});});
  k.label('bằng chứng',CX,1027,40,{owner:'hop-c',bounds:[188,972,892,1082],weight:700});
  T(k,'link-a',()=>{for(let y=928;y<966;y+=12)k.stroke([[358,y],[358,Math.min(y+6,966)]],LT,{taper:[0,0]});});
  T(k,'link-b',()=>{for(let y=928;y<966;y+=12)k.stroke([[722,y],[722,Math.min(y+6,966)]],LT,{taper:[0,0]});});
  smalls(k,st,[1232]);
 }
};
// 9 · the price: roles on a board, a scroll with the seal, a rehearsal; and when it is needed there is nobody and the lantern burns down
SC[9]=(k,p,st)=>{
 const e=st.lt-st.t0;
 rez(k,1150);
 const y0=450,y1=830,tile=(i,x,fill,fn,labs)=>{
  T(k,'tile'+i,()=>{if(fill==='R')k.accent=true;node(k,x,(y0+y1)/2,212,y1-y0,fill);k.accent=false;fn();});
  labs.forEach(([t,y,w])=>k.label(t,x,y,36,{owner:'tile'+i,bounds:[x-96,y0+10,x+96,y1-10],weight:w}));
 };
 const show=[true,st.seg>=1||e>.9,st.seg>=1||e>1.7];
 tile(0,289,'G',()=>{if(show[0])tamVanVai(k,289,560,150,{tone:'mono'});},show[0]?[['định vai',750,700]]:[]);
 tile(1,540,'G',()=>{if(show[1])cuonLenh(k,540,630,150,-.08,true);},show[1]?[['quyền',750,700]]:[]);
 tile(2,791,'R',()=>{if(show[2])loopArrows(k,791,620,48);},show[2]?[['tập đều',712,700],['exercise',758,600]]:[]);
 if(st.seg>=1){
  T(k,'chua-ai',()=>{dashRect(k,186,890,894,1100,18,12,LT+1);
   userI(k,CX,975,38,null);
   const lt=ease(e/3.2);lampMono(k,800,985,lerp(.9,.35,lt));});
  k.label('chưa ai',CX,1055,36,{owner:'chua-ai',bounds:[186,890,894,1100],weight:600});
 }
 smalls(k,st,[1232]);
};
// 10 · unlike the village: left (front sheet) every role has its own person; right: small incident, one person holds all; large incident, the commander only directs
SC[10]=(k,p,st)=>{
 const y0=440,y1=1100;
 T(k,'khung-lang',()=>{k.rect(184,y0,510,y1,null,{w:LW-1});k.rect(194,y0+10,500,y1-10,null,{w:2.4});
  T(k,'van',()=>tamVanVai(k,345,512,150,{tone:'mono'}));
  [[271,'chi',630],[419,'tin',630],[271,'doc',850],[419,'ops',850]].forEach(([x,ic,y],i)=>T(k,'o'+i,()=>{
   k.rect(x-65,y,x+65,y+190,null,{w:LT+1});userI(k,x,y+50,25,'G');ICO[ic](k,x,y+138,ic==='chi'?.5:.75);}));
 });
 T(k,'vach',()=>k.stroke([[540,y0+20],[540,y1-20]],LT+1,{taper:[0,0]}));
 T(k,'khung-he',()=>{k.rect(570,y0,896,y1,null,{w:LW-1});k.rect(580,y0+10,886,y1-10,null,{w:2.4});
  if(st.seg>=1)T(k,'mot-nguoi',()=>{node(k,735,615,290,150,'G');userI(k,665,632,34,'G');lampMono(k,738,628,.42);icoTui(k,780,632,.7);soGap(k,832,590,{panels:3,pw:14,ph:68});});
  if(st.seg>=2){
   T(k,'chi-huy',()=>{k.accent=true;node(k,735,835,200,86,'R');k.accent=false;lampMono(k,735,833,.4);});
   [[645,'tin'],[735,'doc'],[825,'ops']].forEach(([x,ic],i)=>{
    T(k,'ar-day'+i,()=>k.stroke([[735,884],[x,978]],LT+1,{taper:[0,0]}));
    T(k,'vai'+i,()=>{node(k,x,1032,80,90,'G');ICO[ic](k,x,1032,.7);});
   });
  }
 });
 k.label('sự cố nhỏ',735,y0+44,36,{owner:'khung-he',weight:700});
 k.label('sự cố lớn',735,757,36,{owner:'khung-he',weight:700});
 smalls(k,st,[1160,1235],40);
};
