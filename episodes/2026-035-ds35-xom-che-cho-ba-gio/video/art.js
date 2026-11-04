// Original staging for ds35: distance remains after batching, copies move closer.
import {ell,q} from './kit.js';
import {person as _person,stall as _stall,letter as _letter,page as _page,hourglass as _hourglass,cross as _cross,ground as _ground,node as _node,house as _house,book as _book} from './props.js';
import {topBand as _topBand,bottomBands as _bottomBands,cloud as _cloud,sun as _sun,arrow as _arrow} from './common.js';
// Layout contract (checked by tools/check-layout.mjs): every drawn element is a k.tag(...) item; items meant to touch are grouped in ONE
// composite tag; different top-level items keep a clear gap (>=12px) and stay inside the art zone. Labels are boxed in artLabels().
const tg=(name,fn,o)=>(k,...a)=>{k.tag(name,()=>fn(k,...a),o);};
const person=tg('person',_person),stall=tg('stall',_stall),letter=tg('letter',_letter),page=tg('page',_page),hourglass=tg('hourglass',_hourglass),cross=tg('cross',_cross),house=tg('house',_house),node=tg('node',_node),book=tg('book',_book);
const ground=tg('ground',_ground,{bg:true}),topBand=tg('band',_topBand,{bg:true}),bottomBands=tg('band',_bottomBands,{bg:true});
const cloud=tg('cloud',_cloud),sun=tg('sun',_sun),arrow=tg('arrow',_arrow);
const T=(k,name,fn,o)=>k.tag(name,fn,o);
export const PROGRESS=Array.from({length:15},(_,i)=>i+1);
function bowl(k,x,y,s=1){T(k,'bowl',()=>bowl0(k,x,y,s));}
function bowl0(k,x,y,s=1){k.at(x,y,s,1,()=>{k.shape([[-42,-20],[42,-20],[29,16],[-29,16]],'G',{sharp:true});k.shape(ell(0,-20,42,11),null,{w:4});k.stroke([[-20,20],[20,20]],5);});}
function catalog(k,x,y,s=1,old=false){T(k,'catalog',()=>catalog0(k,x,y,s,old));}
function catalog0(k,x,y,s=1,old=false){book(k,x,y,160*s,150*s);bowl(k,x-38*s,y-8*s,.4*s);k.stroke([[x+16*s,y-25*s],[x+58*s,y-25*s]],3);if(old)cross(k,x,y,32*s);}
// lowered hill (peak ~710) so the sky decoration sits clear of the 3-4 line title plates
const hy=y=>1220-(1220-y)*.88;
function hill(k,withHouse=true){T(k,'hill',()=>hill0(k,withHouse),{bg:true});}
function hill0(k,withHouse){
 const H=pts=>pts.map(([x,y])=>[x,hy(y)]);
 k.shape(H([[90,1220],[170,1080],[290,1030],[420,880],[550,840],[650,660],[855,640],[930,1220]]),'G',{sharp:true});
 for(let r=0;r<4;r++)for(let j=0;j<4;j++){let x=540+j*78-r*48,y=hy(740+r*93);k.cut('G',q([x-18,y],[x,y-24],[x+18,y]),4);}
 k.shape(H([[155,1220],[255,1120],[420,1090],[510,960],[680,930],[795,780],[832,800],[720,975],[550,1015],[465,1150],[285,1170],[225,1220]]),'Y',{sharp:true});
 if(withHouse)house(k,175,1170,.42);
}
function trail(k,p){T(k,'trail',()=>{for(let i=0;i<3;i++){k.stroke([[250+i*120,1185-i*35],[260+i*120,1155-i*35]],6);}k.stroke([[265+240*p,1150-70*p],[300+240*p,1190-70*p]],12);},{bg:true});}
const roadX=z=>740-270*z,roadY=z=>930+280*z;
function roadPerson(k,p,id='chiLai'){const z=Math.min(1,p);person(k,id,roadX(z),roadY(z),.6,-1);}
function shop(k,x=700,old=false){T(k,'shop',()=>{stall(k,x,1080,.78);catalog0(k,x-10,970,.65,old);bowl0(k,x-75,1000,.55);k.rect(x+44,943,x+85,1003,'R');});}
function oldPrice(k,x,y){T(k,'oldPrice',()=>{page(k,x,y,90,70);k.stroke([[x-28,y-14],[x+10,y-14]],3);k.stroke([[x-28,y+8],[x+10,y+8]],3);cross(k,x,y,16);});}
function pair(k,y,x0,x1){arrow(k,x0,y,x1,y,6);arrow(k,x1,y+65,x0,y+65,6);}
// horizontal message lane: arrows both ways, letter riding on the upper one (all one composite)
function lane(k,name,y,x0,x1,lx){T(k,name,()=>{pair(k,y,x0,x1);letter(k,lx,y,.22);});}
export function drawArt(k,id,P,p){
 topBand(k);bottomBands(k);
 const SKY={1:620,2:548,13:580,14:620,15:612};
 if(id<=7||id>=14){if(id!==2)ground(k);const sy=SKY[id]||580;if(id!==2)cloud(k,230,sy,.45);sun(k,800,sy,id===15?25:30,P);}
 if([1,3,4,14].includes(id))hill(k,id!==14);
 if(id===1){trail(k,p);person(k,'baThom',710-35*p,1090+35*p,.87,-1);catalog(k,380,775,1);}
 if(id===2){
  const hs=(name,x,y,pond)=>T(k,name,()=>{house(k,x,y,.46);if(pond)k.shape(ell(x-pond[0],y-pond[1],40,20),'G');});
  T(k,'xomChe',()=>{k.shape([[385,640],[440,600],[540,600],[595,640]],'G',{sharp:true});house(k,490,610,.46);});
  hs('xomCho',490,1040);hs('xomGom',250,1040,[106,4]);hs('xomLua',730,1040);hs('xomChai',490,1245,[-106,4]);
  arrow(k,490,664,490,912,6);arrow(k,490,1066,490,1118,6);arrow(k,404,1005,340,1005,6);arrow(k,576,1005,640,1005,6);
  person(k,'baThom',330,890,.5);
 }
 if(id===3){roadPerson(k,p,'baThom');catalog(k,300,770,.9);bowl(k,230,1210,.8);bowl(k,320,1210,.8);}
 if(id===4){
  T(k,'list',()=>{page(k,280,765,260,230);for(let i=0;i<5;i++)k.stroke([[190,700+i*32],[370,700+i*32]],4);});
  roadPerson(k,(p*2)%1);hourglass(k,750,1140,.7,p);
 }
 if(id===5){hourglass(k,480,890,1.7,p);T(k,'bar',()=>{k.rect(180,1140,800,1195,null);k.rect(184,1144,710,1191,'Y',{line:false});k.rect(715,1144,796,1191,'G',{line:false});});}
 if(id===6){
  if(p<.4){person(k,'cuBa',270,1230,.95);person(k,'baThom',735,1230,.9,-1);catalog(k,500,700,1.25);person(k,'baHai',495,1230,.4);oldPrice(k,495,1000);}
  else {shop(k);person(k,'baThom',290,1225,.85);person(k,'baHai',480,1230,.4);oldPrice(k,480,1010);if(p>.66){house(k,620,680,.55);T(k,'order',()=>{arrow(k,620,815,620,712,7);letter(k,695,790-60*(p-.66)/.34,.4);});}}
 }
 if(id===7){shop(k,620,p<.7);person(k,'camLon',170,1230,.85);letter(k,340+250*p,770,.6);hourglass(k,386,1140,.7,p);person(k,'danNonLa',845,1245,.45,-1);}
 if(id===8){
  T(k,'origin',()=>{node(k,490,700,700,100,true);house(k,490,655,.4);});
  [190,490,790].forEach(x=>{arrow(k,x,772,x,888,6);node(k,x,960,200,100);person(k,'danNonLa',x-50,1164,.32);person(k,'danQuaiThao',x+45,1159,.32);});
 }
 if(id===9){house(k,180,900,.72);shop(k,720);T(k,'send',()=>{arrow(k,300,905,555,905,6);catalog(k,430,800,.65);});}
 if(id===10){
  person(k,'baThom',170,1230,.5);house(k,770,845,.56);T(k,'edgeStall',()=>{stall(k,470,1180,.5);catalog0(k,470,1100,.32);});person(k,'danNonLa',165,880,.45);
  lane(k,'laneFar',750,255,675,285+365*p);lane(k,'laneNear',1070,255,350,280+30*p);
 }
 if(id===11){
  node(k,195,720,170,100);node(k,500,720,180,100);node(k,790,720,180,100,true);
  arrow(k,300,720,361,720,6);catalog(k,585,895,.9);
  const LA=285+245+270,LB=60,d=Math.min(1,p)*(LA+LB);let lx,ly;
  if(d<285){lx=195;ly=815+d;}else if(d<530){lx=195+(d-285);ly=1100;}else if(d<=LA){lx=440;ly=1100-(d-530);}else{lx=645;ly=745;}
  T(k,'dynA',()=>{k.stroke([[195,792],[195,1100],[440,1100]],9);k.stroke([[440,1100],[440,880]],9);arrow(k,440,880,440,800,9);if(d<=LA)letter(k,lx,ly,.3);});
  T(k,'dynB',()=>{arrow(k,611,745,672,745,9);if(d>LA)letter(k,lx,ly,.2);});
 }
 if(id===12){
  catalog(k,230,790,1);T(k,'oldcopy',()=>{catalog0(k,740,790,1,true);if(p>.85)cross(k,740,790,70);});
  T(k,'wait',()=>{arrow(k,340,1040,640,1040,6);hourglass(k,490,1040,.8,p);});
  if(p>.5)letter(k,350+250*p,1160,.45);
  person(k,'baHai',180,1240,.45);oldPrice(k,330,1185);
 }
 if(id===13){
  node(k,350,700,200,100);node(k,760,700,200,100,true);
  if(p<.6){person(k,'danNonLa',350,1215,.55);arrow(k,350,958,350,775,6);lane(k,'fetch',690,476,634,505+100*p);}
  else {person(k,'danNonLa',150,1215,.55);catalog(k,350,835,.75);person(k,'danQuaiThao',350,1215,.5);arrow(k,350,1000,350,935,6);}
 }
 if(id===14){house(k,160,800,.42);shop(k,730);person(k,'baThom',235,1230,.85);person(k,'danNonLa',450,1230,.5);catalog(k,450,690,1);}
 if(id===15){
  for(let i=0;i<4;i++){let x=190+i*200;house(k,x,791,.52);T(k,'gate',()=>{person(k,i%2?'ongCong':'anhTuan',x,1000,.45);page(k,x,1038,90,70);if(i%2)cross(k,x,1038,15);});}
  person(k,'chiLai',300,1250,.38);person(k,'nguoiLa',640,1250,.35,-1);
 }
}
export function artLabels(id,p,P){
 const a=[],add=(text,x,y,size=44)=>a.push({text,x,y,size});
 if(id===2){add('xóm Chè',270,585);add('xóm Chợ',640,880);add('xóm Gốm',230,1100);add('xóm Lụa',795,1100);add('xóm Chài',265,1245);}
 if(id===4)add('vẫn ba giờ',490,560,48);
 if(id===5){add('đi đường',400,1090,48);add('xem hàng',755,1090,44);}
 if(id===6&&p>.66){add('kho chính',400,680);add('chốt đơn',440,785);}
 if(id===7){add('bỏ danh mục cũ',490,665,44);}
 if(id===8){add('content delivery network',490,520,44);add('Origin',490,700,48);add('Edge',190,960,48);add('Edge',490,960,48);add('Edge',790,960,48);}
 if(id===9){add('origin',180,975,48);add('edge',720,1140,48);}
 if(id===10){add('người dùng ↔ origin',490,650,44);add('người dùng ↔ edge',490,980,44);add('số lượt không đổi',490,1235,44);add('gần = đi về nhanh,',490,500,44);add('không hẳn gần nhất trên bản đồ',490,555,44);}
 if(id===11){add('người dùng',205,620);add('edge',500,720,48);add('origin',790,720,48);add('static content',575,620);add('dynamic content',490,1190);}
 if(id===12){add('origin',230,640,48);add('edge',740,640,48);add('TTL',740,945,48);if(p>.5)add('purge',490,1250,48);}
 if(id===13){add('edge',350,700,48);add('origin',760,700,48);}
 return a;
}
