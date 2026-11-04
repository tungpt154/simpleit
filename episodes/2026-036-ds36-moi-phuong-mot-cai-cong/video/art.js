// Episode-specific woodblocks: four gates, a shared checkpoint, private service links.
import {ell} from './kit.js';
import {person as _person,stall as _stall,letter as _letter,page as _page,book as _book,cross as _cross,house as _house,ground as _ground,node as _node} from './props.js';
import {topBand as _topBand,bottomBands as _bottomBands,cloud as _cloud,sun as _sun,arrow as _arrow,fence as _fence} from './common.js';
// Layout contract (tools/check-layout.mjs): every drawn element is a k.tag(...) item; elements meant to touch (a guard standing
// at his gate, a card in his hand) share ONE composite tag; different top-level items must keep a clear gap.
const tg=(name,fn,o)=>(k,...a)=>{k.tag(name,()=>fn(k,...a),o);};
const person=tg('person',_person),stall=tg('stall',_stall),letter=tg('letter',_letter),page=tg('page',_page),book=tg('book',_book),cross=tg('cross',_cross),house=tg('house',_house),node=tg('node',_node);
const ground=tg('ground',_ground,{bg:true}),topBand=tg('band',_topBand,{bg:true}),bottomBands=tg('band',_bottomBands,{bg:true});
const cloud=tg('cloud',_cloud),sun=tg('sun',_sun),arrow=tg('arrow',_arrow),fence=tg('wall',_fence);
const T=(k,name,fn)=>k.tag(name,fn);
export const PROGRESS=Array.from({length:14},(_,i)=>i+1);
function _card(k,x,y,s=1){k.at(x,y,s,1,()=>{k.rect(-28,-45,28,45,'Y');k.dot('K',0,-22,6);k.stroke([[-13,3],[13,3]],4);k.stroke([[-13,18],[13,18]],4);});}
function _tokens(k,x,y,s=1){k.at(x,y,s,1,()=>{k.rect(-35,-44,35,30,'G');[-20,0,20].forEach((a,i)=>{k.rect(a-5,-75+i*6,a+5,5,'Y');});});}
function _gate(k,x,y,s=1){k.at(x,y,s,1,()=>{k.rect(-108,-195,-72,0,'R');k.rect(72,-195,108,0,'R');k.rect(-116,-198,116,-170,'Y');k.shape([[-145,-200],[-110,-255],[110,-255],[145,-200]],'G',{sharp:true});for(let i=0;i<6;i++)k.cut('G',[[-102+i*41,-245],[-120+i*48,-207]],3);});}
function _craft(k,i,x,y,s=.6){k.at(x,y,s,1,()=>{
 if(i===0){for(let j=0;j<3;j++){k.shape(ell((j-1)*35,-25,29,22),'K');k.stroke([[(j-1)*35,-63],[(j-1)*35+7,-90],[(j-1)*35,-115]],4);}}
 if(i===1){k.shape([[-72,-75],[72,-75],[45,-45],[-20,-45],[-12,-10],[40,-10],[40,3],[-55,3],[-55,-10],[-34,-10],[-39,-45]],'K',{sharp:true});}
 if(i===2){for(let j=0;j<3;j++){let z=-j*32;k.shape([[-50,z-27],[50,z-27],[32,z],[-32,z]],'R',{sharp:true});k.shape(ell(0,z-27,50,9),null,{w:4});}}
 if(i===3){k.shape(ell(0,-45,62,62),null);k.shape(ell(0,-45,47,47),null,{w:4});for(let j=0;j<8;j++){let a=j*Math.PI/4;k.stroke([[0,-45],[Math.cos(a)*48,-45+Math.sin(a)*48]],3);}}
 });}
function _lock(k,x,y,s=1){k.at(x,y,s,1,()=>{k.stroke([[-27,0],[-27,-36],[-16,-54],[16,-54],[27,-36],[27,0]],7);k.rect(-40,0,40,57,null);k.dot('K',0,23,6);k.stroke([[0,23],[0,40]],4);});}
const packet=(k,x,y,s=.5)=>letter(k,x,y,s);
const card=tg('card',_card),tokens=tg('tokens',_tokens),gate=tg('gate',_gate),craft=tg('craft',_craft),lock=tg('lock',_lock);

// ---- layout constants (sheet pixels). Everything below is checked by tools/check-layout.mjs ----
const names=['Than','Rèn','Nồi','Sửa xe'];
const GS=.55;                       // gate scale: 166 wide, 146 tall
const LBL=180, CRAFT=235;           // label centre / craft baseline above gate base
// ward units: gate + craft sign + name label (+ guard on the left, accessories on the right)
const SOLO={gcx:[295,785,295,785],gx:[129,619,129,619],base:[868,868,1235,1235]};          // beats 1, 5
const ACC ={gcx:[277,697,277,697],gx:[111,531,111,531],ax:[420,840,420,840],base:[868,868,1235,1235]}; // beat 3
const ROW =[175,385,595,805];       // beat 2: four gates in a row on the ground
function guardAt(k,x,base,withCard=true,s=.35){T(k,'guard',()=>{person(k,'ongCong',x,base,s);if(withCard)card(k,x+55*s/.35,base-90*s/.35,.4*s/.35);});}
function ward(k,i,cx,base,gx){
 gate(k,cx,base,GS);craft(k,i,cx,base-CRAFT,.5);
 if(gx!==undefined&&gx!==null)guardAt(k,gx,base);
}
// shared checkpoint scene of beats 6 and 13
const HX=[150,370,590,810];
function wards(k,p,hb){   // houses with craft signs, the direct Rèn -> Than road, ledger and the two walkers
 for(let i=0;i<4;i++){house(k,HX[i],hb,.4);craft(k,i,HX[i],hb-95-25,.5);}
 arrow(k,300,hb-48,220,hb-48,5);
 book(k,475,1105,50,44);
 person(k,'chiLai',170+100*p,1235,.45);person(k,'baThom',660+50*p,1235,.45,-1);
}
function station(k,oy){   // gate with guard, card and bamboo tokens (all one composite: they stand in the gate)
 T(k,'station',()=>{gate(k,490,735+oy,.8);person(k,'ongCong',495,745+oy,.4);card(k,422,680+oy,.48);tokens(k,560,700+oy,.56);});
}
function stalls(k,cxs,oy){
 cxs.forEach((x,i)=>T(k,'stall3',()=>{stall(k,x,735+oy,.52);person(k,'ongCong',x,735+oy,.32);
  if(i===0)card(k,x,675+oy,.42);if(i===1)tokens(k,x,675+oy,.55);if(i===2)book(k,x,660+oy,60,45);}));
}
// diagram (beats 7-12)
const CL={x:490,y:600,w:260,h:100},GW={x:490,y:815,w:350,h:110},SX=[180,384,588,792],SY=1060,SW=184,SH=110;
const GX3=[196,490,784];
function baseNetwork(k,split=false,crossed=false){   // crossed: red X beside (not on) the single gateway box
 node(k,CL.x,CL.y,CL.w,CL.h,false);
 if(!split){
  T(k,'gwbox',()=>node(k,GW.x,GW.y,GW.w,GW.h,true));
  if(crossed)T(k,'spof',()=>cross(k,770,815,24));
 }else GX3.forEach((x,i)=>T(k,'gwbox',()=>k.rect(x-110,815-46,x+110,815+46,i===1?'R':'G')));   // 220 wide, no inner rule: 'gateway' keeps ~19px margin
 SX.forEach(x=>node(k,x,SY,SW,SH,false));
 // internal Rèn -> Than road never goes through the gateway
 arrow(k,376,1160,192,1160,5);
}
export function drawArt(k,id,P,p){
 topBand(k);bottomBands(k);
 if(id<=6||id>=13)ground(k);
 if(id===1){
  [0,1,2,3].forEach(i=>{
   if(i===2){T(k,'noodle-gate',()=>{gate(k,SOLO.gcx[i],SOLO.base[i],GS);person(k,'nguoiLa',140+310*clamp01((p-.5)/.25),SOLO.base[i],.38);});craft(k,i,SOLO.gcx[i],SOLO.base[i]-CRAFT,.5);}
   else ward(k,i,SOLO.gcx[i],SOLO.base[i],SOLO.gx[i]);
  });
  if(p>=.73)arrow(k,450,988,450,1046,8,'R');   // red pointer: the stranger who got through the unwatched gate
 }
 if(id===2){
  cloud(k,170,505,.6);sun(k,830,505,31,P);
  gate(k,490,640,.6);
  ROW.forEach((x,i)=>{gate(k,x,1230,GS);craft(k,i,x,1230-CRAFT,.5);});
  T(k,'fan',()=>{ROW.forEach(x=>arrow(k,490,732,x,912,5));});
 }
 if(id===3){
  [0,1,2,3].forEach(i=>{
   ward(k,i,ACC.gcx[i],ACC.base[i],ACC.gx[i]);
   tokens(k,ACC.ax[i],ACC.base[i]-112,.4);book(k,ACC.ax[i],ACC.base[i]-39,65,50);
  });
 }
 if(id===4){
  [195,470,745].forEach((x,j)=>{
   T(k,'post',()=>{gate(k,x,695,GS);person(k,'ongCong',x+25,707,.32);});
   card(k,x+116,635,.5);
   person(k,'danNonLa',x-5,875,.36);person(k,'danNonLa',x-5,1045,.36);person(k,'chiLai',x,1200,.36);
  });
 }
 if(id===5){
  [0,1,2,3].forEach(i=>{
   if(i===2){T(k,'noodle-gate',()=>{gate(k,SOLO.gcx[i],SOLO.base[i],GS);person(k,'nguoiLa',146+(SOLO.gcx[i]-146)*clamp01(p),SOLO.base[i],.38);});craft(k,i,SOLO.gcx[i],SOLO.base[i]-CRAFT,.5);}
   else ward(k,i,SOLO.gcx[i],SOLO.base[i],SOLO.gx[i]);
  });
  person(k,'baThom',490,1235,.45);
  arrow(k,455,1014,395,884,5);arrow(k,525,1014,565,884,5);
 }
 if(id===6){
  person(k,'cuBa',130,735,.4);
  if(p<.46)station(k,0);else stalls(k,[300,530,760],0);
  wards(k,p,960);
 }
 if(id>=7&&id<=12){
  const split=id===10&&p>.89;
  baseNetwork(k,split,id===10&&p>=.55);
  const c2g=(extra)=>T(k,'c2g',()=>{arrow(k,490,672,490,739,6);if(extra)extra();});
  if(!split&&id!==10)c2g(id===8&&p<.5?()=>letter(k,490,692+27*(p*2),.3):null);
  if(id===10){
   if(!split){
    c2g(null);
    if(p>=.72)[300,390,590,680].forEach(x=>letter(k,x,705,.25));
   }
  }
  if(!split)T(k,'fan',()=>{SX.forEach(x=>arrow(k,490,892,x,982,5));
   if(id===8&&p>=.5){const t=.15+.55*(p*2-1);letter(k,490+306*t,892+96*t,.3);}});
  else{
   T(k,'fan3',()=>{GX3.forEach(x=>arrow(k,490,672,x,746,5));});
   T(k,'mesh',()=>{k.stroke([[SX[0],930],[SX[3],930]],8);GX3.forEach(x=>arrow(k,x,882,x,918,5));SX.forEach(x=>arrow(k,x,942,x,984,5));});
  }
  if(id===9){
   card(k,120,815,.65);book(k,230,815,50,36);tokens(k,760,830,.8);
  }
  if(id===11){
   lock(k,715,815,.6);
   SX.forEach(x=>{lock(k,x-45,1228,.48);book(k,x+35,1231,40,30);});
  }
  if(id===12){
   // luỹ tre across the whole width between client and gateway; the only door is the gateway arrow (gap 400-580)
   fence(k,690,742,90,380,[],3);
   if(p<.5){fence(k,690,742,600,800,[],5);T(k,'ext',()=>{arrow(k,868,534,868,984,6);letter(k,868,570+360*(p/.5),.25);});}   // dashed: a gap on the right, the outside request slips round
   else{fence(k,690,742,600,880,[],5);T(k,'ext',()=>arrow(k,868,534,868,626,6));cross(k,790,612,21);}   // gap closed: the request stops at the wall
  }
 }
 if(id===13){
  cloud(k,130,565,.4);sun(k,840,565,30,P);
  stalls(k,[245,490,735],59);wards(k,p,1005);
 }
 if(id===14){
  T(k,'spine',()=>k.stroke([[490,600],[490,1232]],6));
  [[190,0],[790,1]].forEach(([cx,r],i)=>{
   T(k,'drum',()=>{k.rect(cx-90,1010,cx+90,1080,'R');k.shape(ell(cx,1010,90,28),'Y');k.rect(cx-60,1080,cx-45,1232,'K');k.rect(cx+45,1080,cx+60,1232,'K');});
   if(i===0)person(k,'danNonLa',346,1235,.48,1);else person(k,'danNonLa',634,1235,.48,-1);
   letter(k,r?730:250,625,.6);
  });
 }
}
const clamp01=v=>Math.max(0,Math.min(1,v));
export function artLabels(id,p,P){
 const a=[],add=(text,x,y,size=44)=>a.push({text,x,y,size});
 if(id===1||id===5)[0,1,2,3].forEach(i=>add(names[i],SOLO.gcx[i],SOLO.base[i]-LBL));
 if(id===3)[0,1,2,3].forEach(i=>add(names[i],ACC.gcx[i],ACC.base[i]-LBL));
 if(id===2){ROW.forEach((x,i)=>add(names[i],x,1230-LBL));add('cổng làng cũ',490,682,44);}
 if(id===4)[195,470,745].forEach((x,i)=>add(String(i+1),x,500,64));
 if(id===6)add('sổ quyền',475,1200);
 if(id>=7&&id<=12){
  const split=id===10&&p>.89;
  add('client',CL.x,CL.y,48);
  if(!split)add('API gateway',GW.x,GW.y,48);else GX3.forEach(x=>add('gateway',x,815,44));
  names.forEach((n,i)=>add(n,SX[i],SY,44));
  add('Rèn → Than',533,1160,44);
 }
 if(id===8)add('routing · định tuyến',490,470,44);
 if(id===14){add('Đình Sinh',250,520,44);add('xóm Chè',730,520,44);add('giờ Mão',250,718,44);add('giờ Thìn',730,718,44);}
 return a;
}
