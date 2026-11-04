// Original episode art. Whole-sheet blocks avoid per-object clipping of thick outlines.
// Layout contract (checked by tools/check-layout.mjs): every drawn element is a k.tag(...) item; items that are meant to touch
// (a page with its seal, a wire through a lock box, a person on a crate) are grouped in ONE composite tag, and different top-level
// items must keep a clear gap. Text labels are boxed in artLabels() and must sit inside their container or in free space.
import {ell,q} from './kit.js';
import {CAST} from './cast.js';
import {topBand as _topBand,bottomBands as _bottomBands,cloud as _cloud,sun as _sun,arrow as _arrow} from './common.js';
import {person as _person,stall as _stall,letter as _letter,page as _page,cross as _cross,ground as _ground,node as _node,house as _house} from './props.js';
export const PROGRESS=[1,2,3,4,5,6,8,9,10,11,12,13,14];
const tg=(name,fn,o)=>(k,...a)=>{k.tag(name,()=>fn(k,...a),o);};
const person=tg('person',_person),stall=tg('stall',_stall),letter=tg('letter',_letter),page=tg('page',_page),cross=tg('cross',_cross),house=tg('house',_house),node=tg('node',_node);
const ground=tg('ground',_ground,{bg:true}),topBand=tg('band',_topBand,{bg:true}),bottomBands=tg('band',_bottomBands,{bg:true});
const cloud=tg('cloud',_cloud),sun=tg('sun',_sun),arrow=tg('arrow',_arrow);
const T=(k,name,fn)=>k.tag(name,fn);
function key(k,x,y,s=1,col='Y'){T(k,'key',()=>{
 const T=ps=>ps.map(([a,b])=>[x+a*s,y+b*s]);
 k.shape(T(ell(0,0,28,28)),col);k.shape(T(ell(0,0,11,11)),null,{w:4});
 k.shape(T([[25,-8],[95,-8],[95,18],[80,18],[80,8],[65,8],[65,18],[52,18],[52,8],[25,8]]),col,{sharp:true,w:5});
});}
function trap(k,x,y,s=1,locked=true,red=false){T(k,'trap',()=>{
 const T=ps=>ps.map(([a,b])=>[x+a*s,y+b*s]);const col=red?'R':'G';
 k.shape(T([[-100,-100],[100,-100],[100,0],[-100,0]]),col,{sharp:true});
 k.shape(T([[-105,-100],[-80,-135],[80,-135],[105,-100]]),null,{sharp:true});
 k.stroke(T([[-90,-82],[90,-82]]),4);
 if(locked){k.stroke(T(q([-15,-45],[-24,-87],[15,-45])),7);k.shape(T([[-22,-55],[22,-55],[22,-20],[-22,-20]]),'Y',{sharp:true});k.dot('K',x,y-39*s,4*s);}
 else{_letter(k,x,y-85*s,.7*s);}
});}
function seal(k,x,y,s=42,col='R'){T(k,'seal',()=>{
 k.rect(x-s/2,y-s/2,x+s/2,y+s/2,col,{w:4});
 k.cut(col,[[x-s*.3,y],[x,y-s*.25],[x+s*.3,y]],3);k.cut(col,[[x-s*.19,y],[x-s*.19,y+s*.26],[x+s*.19,y+s*.26],[x+s*.19,y]],3);
});}
function check(k,x,y,s=1){T(k,'check',()=>{k.stroke([[x-20*s,y],[x-4*s,y+17*s],[x+27*s,y-22*s]],8);});}
function river(k,x0=320,x1=705){T(k,'river',()=>{k.rect(x0,1110,x1,1250,'G',{line:false});for(let i=0;i<5;i++)k.cut('G',q([x0+10,1130+i*22],[(x0+x1)/2,1115+i*22],[x1-10,1130+i*22]),3);});k.items.at(-1).bg=true;}
function boat(k,x,y,s=1,load=false,oar=true){T(k,'boat',()=>{
 const T=ps=>ps.map(([a,b])=>[x+a*s,y+b*s]);
 k.shape(T([[-170,-35],[170,-35],[130,25],[-120,25]]),'Y',{sharp:true});
 k.stroke(T([[-140,-10],[140,-10]]),4);if(oar)k.stroke(T([[-100,-70],[40,22]]),7);
 person(k,'danNonLa',x-55*s,y-20*s,.44*s);
 if(load)trap(k,x+90*s,y-5*s,.52*s,true);
});}
function eye(k,x,y){T(k,'eye',()=>{k.shape([[x-40,y],[x-14,y-22],[x+14,y-22],[x+40,y],[x+14,y+22],[x-14,y+22]],null);k.shape(ell(x,y,10,15),'K');});}
// nodes only; the wire between them (beats 7, 9) is drawn by the beat itself
function nodes(k){node(k,205,650,250,100);node(k,770,650,250,100);}
function publicPage(k,x,y,w=150,h=100){T(k,'pubpage',()=>{_page(k,x,y,w,h);T(k,'content',()=>{[-1,0,1].forEach(i=>{k.stroke([[x-42,y+i*23],[x-10,y+i*23]],4);k.dot('K',x+20,y+i*23,5);});});});}
const whoK=(k,id,x,y,s,d)=>person(k,id,x,y,s,d);
export function drawArt(k,id,P,p){
 const sky=()=>{const sy=(id>=13)?650:590;cloud(k,210,sy,.6);sun(k,820,sy,31,P);};
 topBand(k);bottomBands(k);
 if(id<=6||id>=13){ground(k);if(![4,5].includes(id))sky();}
 if(id===1){page(k,410,820,560,320);whoK(k,'nguoiLa',810,1230,.65,-1);}
 if(id===2){river(k);person(k,'baHai',170,1200,.77);boat(k,500,1210,.85);house(k,770,850,.55);stall(k,800,1230,.45,true);letter(k,395+165*p,955,.7);}
 if(id===3){
  if(p<2/3){page(k,385,850,500,300);whoK(k,'nguoiLa',775,1230,.9,-1);if(p<1/3)eye(k,385,785);}
  else{T(k,'fakeStall',()=>{stall(k,660,1230,1,false,true);whoK(k,'nguoiLa',610,1230,.95,-1);});letter(k,340,1100,.7);}
 }
 if(id===4){
  person(k,'baHai',175,1230,.8);person(k,'ongSanh',805,1230,.78,-1);person(k,'camLon',490,720,.42);
  T(k,'msgR',()=>{arrow(k,340,800,640,800,7);publicPage(k,480,800,175,105);});
  T(k,'msgL',()=>{arrow(k,640,945,340,945,7);publicPage(k,500,945,175,105);});
  person(k,'danNonLa',440,1230,.45);
  if(p>.55){key(k,150,830,.75);key(k,750,830,.75);trap(k,610,1225,.55,true);}
 }
 if(id===5){
  const cy=780;
  T(k,'docCert',()=>{page(k,270,cy,300,280);seal(k,270,cy+60,52);});
  T(k,'docDeal',()=>{page(k,710,cy,300,280);publicPage(k,720,cy-55,210,110);seal(k,710,cy+80,52);});
  check(k,490,740,1.15);
  person(k,'baHai',158,1230,.64);person(k,'ongSanh',825,1230,.64,-1);
  page(k,490,1125,415,150);
  if(p>.7){T(k,'rejected',()=>{whoK(k,'nguoiLa',490,920,.3);cross(k,490,865,21);});}
 }
 if(id===6){river(k);boat(k,290,1200,.8,true);arrow(k,180,790,790,790,7);arrow(k,790,890,180,890,7);T(k,'quay',()=>{trap(k,720,1230,.8,true);whoK(k,'nguoiLa',720,1200,.6,-1);});}
 if(id===7){
  T(k,'wire',()=>{nodes(k);k.stroke([[330,635],[645,635]],10);k.stroke([[330,665],[645,665]],10);[400,580].forEach(x=>k.shape(ell(x,650,14,14),'G'));});
  trap(k,490,1000,1.3,true);person(k,'baHai',170,1230,.4);stall(k,800,1230,.36,true);
 }
 if(id===8){nodes(k);
  T(k,'msgR',()=>{arrow(k,350,790,630,790,7);publicPage(k,490,790);});
  T(k,'msgL',()=>{arrow(k,630,960,350,960,7);publicPage(k,490,960);});
  key(k,140,880,.75,'G');key(k,760,880,.75,'G');person(k,'nguoiLa',490,1240,.42);}
 if(id===9){
  nodes(k);const bad=p>=.5;
  T(k,'link',()=>{k.stroke([[180,880],[bad?620:810,880]],10);if(bad)k.stroke([[755,880],[825,880]],10);
   trap(k,490,930,1.2,true,bad);if(bad)cross(k,780,880,30);});
  person(k,'nguoiLa',490,1230,.48);
 }
 if(id===10){
  nodes(k);
  T(k,'docCA',()=>{page(k,290,925,310,210);seal(k,290,975,46,'G');});
  T(k,'docHS',()=>{publicPage(k,700,925,310,210);seal(k,815,990,40,'G');});
  T(k,'sign',()=>{arrow(k,790,745,766,795,7);key(k,655,765,.42,'G');});
  T(k,'listBox',()=>{page(k,490,1165,680,200);check(k,255,1165,.7);});
 }
 if(id===11){
  if(p<1/3){T(k,'sitting',()=>{trap(k,490,1230,1.2,true);whoK(k,'nguoiLa',490,1194,.96);});}
  else if(p<2/3){person(k,'baHai',190,1230,.95);person(k,'ongSanh',790,1230,.95,-1);trap(k,490,1160,1.25,false);}
  else{nodes(k);arrow(k,350,800,630,800,7);arrow(k,630,900,350,900,7);
   T(k,'chain',()=>{k.stroke([[160,1140],[840,1140]],9);[290,490,690].forEach(x=>letter(k,x,1140,.75));});}
 }
 if(id===12){
  nodes(k);[200,780].forEach(x=>T(k,'dot',()=>k.shape(ell(x,820,26,26),'K')));
  T(k,'msg',()=>{arrow(k,355,915,625,915,7);publicPage(k,490,915,160,110);});
  key(k,145,1075,.8,'G');key(k,725,1075,.8,'G');person(k,'nguoiLa',490,1255,.4);
 }
 if(id===13){river(k);person(k,'baHai',170,1230,.75);person(k,'ongSanh',805,1230,.7,-1);boat(k,490,1215,1.1,true);}
 if(id===14){river(k);person(k,'baHai',165,1230,.7);const u=p<.5?p:1-p,x=400+680*u;
  T(k,'ferry',()=>{boat(k,x,1215,.75,false,false);letter(k,x+75,1105,.65);});
  T(k,'orders',()=>{for(let i=0;i<3;i++)_page(k,190,820-i*28,170,35);});}
}
export function artLabels(id,p,P){
 const a=[],add=(text,x,y,size=44,mask=false,num=0)=>a.push({text,x,y,size,mask,num});
 if(id===1)add(p<.45?'10 quan':'15 quan',410,810,70,true);
 if(id===2){add('xóm Chài',770,910,44);add('xóm Gốm',770,1040,44);}
 if(id===3&&p<2/3)add(p<1/3?'10 quan':'15 quan',385,905,64,true);
 if(id===5){const n=p<1/3?1:p<2/3?2:3;add(p<1/3?'dấu người bảo chứng':p<2/3?'dấu riêng xóm Gốm':'tên trên giấy = “xóm Gốm”',490,455,44,false,n);add('giấy',270,525,44);add('chứng nhận',270,580,44);add('lần trao đổi',710,525,44);add('này',710,580,44);add('xóm Gốm',270,cy5-45,44);add('người bảo chứng',490,1100,44);add('tôi tin',490,1155,44);}
 if(id===6)add('+1 lượt đi về',490,700,48);
 if(id>=7&&id<=12&&!(id===11&&p<2/3)){add('client',200,645,48);add('server',770,645,48);}
 if(id===8){add('handshake',750,1140,48);}
 if(id===9&&p>=.5){add('phát hiện',780,1010,44);add('cắt kết nối',750,1110,44);}
 if(id===10){add('certificate',290,755,46);add('CA',290,868,44);add('handshake',700,858,44);add('danh sách CA máy bạn tin',490,1110,44);add('chữ ký khớp',490,1165,44);add('tên đúng nơi cần tới',490,1220,44);}
 if(id===11&&p>=2/3){add('mở kết nối',490,1030,44);}
 if(id===12){add('giữ kín',200,745,44);add('giữ kín',780,745,44);add('phần công khai',490,1020,44);}
 return a;
}
const cy5=780;
