// Layout contract (checked by tools/check-layout.mjs): every drawn element is a k.tag(...) item; items meant to touch
// (a boat with its rower and cargo, a page with its ticks) are ONE composite tag; different top-level items keep a clear gap.
import {ell,q} from './kit.js';
import {person as _person,stall as _stall,letter as _letter,page as _page,hourglass as _hourglass,cross as _cross,ground as _ground,node as _node,house as _house,book as _book} from './props.js';
import {topBand as _topBand,bottomBands as _bottomBands,cloud as _cloud,sun as _sun,arrow as _arrow} from './common.js';
const tg=(name,fn,o)=>(k,...a)=>{k.tag(name,()=>fn(k,...a),o);};
const person=tg('person',_person),stall=tg('stall',_stall),letter=tg('letter',_letter),page=tg('page',_page),hourglass=tg('hourglass',_hourglass),cross=tg('cross',_cross),house=tg('house',_house),node=tg('node',_node),book=tg('book',_book);
const ground=tg('ground',_ground,{bg:true}),topBand=tg('band',_topBand,{bg:true}),bottomBands=tg('band',_bottomBands,{bg:true});
const cloud=tg('cloud',_cloud),sun=tg('sun',_sun),arrow=tg('arrow',_arrow);
const T=(k,name,fn)=>k.tag(name,fn);
export const PROGRESS=Array.from({length:15},(_,i)=>i+1);
function bowl(k,x,y,s=1){T(k,'bowl',()=>k.at(x,y,s,1,()=>{k.shape([[-42,-20],[42,-20],[29,16],[-29,16]],'G',{sharp:true});k.shape(ell(0,-20,42,11),null,{w:4});k.stroke([[-20,20],[20,20]],5);}));}
function list(k,x,y,w=240,h=280,missing=false){T(k,'list',()=>{page(k,x,y,w,h);for(let i=0;i<5;i++){const yy=y-h*.34+i*h*.16;k.stroke([[x-w*.35,yy],[x+w*.08,yy]],4);if(missing&&i===3)cross(k,x+w*.3,yy,12);else k.stroke([[x+w*.22,yy],[x+w*.3,yy+6],[x+w*.36,yy-8]],4);}});}
function river(k){T(k,'river',()=>{k.rect(270,1090,760,1255,'G',{line:false});for(let i=0;i<6;i++)k.cut('G',q([280,1110+i*24],[500,1098+i*24],[750,1110+i*24]),3);});k.items.at(-1).bg=true;}
function boat(k,x,y,s=1,thick=false){T(k,'boat',()=>{
 const T=ps=>ps.map(([a,b])=>[x+a*s,y+b*s]);
 k.shape(T([[-130,-20],[140,-20],[100,25],[-95,25]]),'Y',{sharp:true});
 k.stroke(T([[-105,0],[108,0]]),4);person(k,'danNonLa',x-40*s,y-18*s,.37*s);
 k.stroke(T([[-75,-70],[55,55]]),7);
 if(thick)list(k,x+65*s,y-65*s,75*s,110*s);else letter(k,x+65*s,y-60*s,.34*s);
});}
function passage(k,p,thick=false){river(k);let t=(p*2)%2;const x=t<1?400+t*255:655-(t-1)*255;boat(k,x,1215,.8,thick);}
function stack(k,x,y,n){T(k,'stack',()=>{for(let i=0;i<n;i++)letter(k,x+(i%2)*6,y-i*23,.55);});}
function tally(k,n){T(k,'tally',()=>{k.rect(665,750,710,1052,'Y');for(let i=0;i<n;i++)k.stroke([[673,770+i*24],[702,762+i*24]],4);});}
function endpoints(k){node(k,210,650,250,100);node(k,750,650,250,100);person(k,'baHai',180,1235,.45);stall(k,780,1235,.42,true);}
function round(k,y=820){arrow(k,345,y,615,y,7);arrow(k,615,y+100,345,y+100,7);}
export function drawArt(k,id,P,p){
 topBand(k);bottomBands(k);
 if(id<=6||id>=14){ground(k);if(id!==5){cloud(k,220,575,.5);sun(k,810,575,30,P);}}
 if([1,2,3,4,5,14].includes(id)){
  person(k,'baHai',172,1230,.73);stall(k,810,1040,.42,true);passage(k,p,id===14);
 }
 if(id===1){stack(k,340,1010,11);[0,1,2].forEach(i=>bowl(k,490+i*95,740,.8));}
 if(id===2){[[170,790],[350,710],[520,780],[675,700]].forEach(([x,y])=>house(k,x,y,.32));house(k,800,790,.4);}
 if(id===3){page(k,380,815,230,120);k.stroke([[300,800],[425,800]],5);hourglass(k,650,840,.65,p);}
 if(id===4){tally(k,Math.max(1,Math.ceil(p*10)));stack(k,340,920,4);}
 if(id===5){
  for(let r=0;r<3;r++)for(let j=0;j<7;j++)bowl(k,260+j*80,485+r*75,.65);
  stack(k,340,1010,10);tally(k,12);T(k,'sunY',()=>k.shape(ell(835,565,35,35),'Y'));T(k,'mark',()=>k.rect(595,855,635,930,'R'));
 }
 if(id===6){
  if(p<.55){person(k,'camLon',160,1230,.75);list(k,510,840,340,420);passage(k,p,true);hourglass(k,780,830,.6,p);}
  else {stall(k,270,940,.65,true);stall(k,710,940,.65,true);list(k,270,1100,250,270);cross(k,270,1100,65);list(k,710,1100,250,270,true);}
 }
 if(id===7||id===8){endpoints(k);round(k,id===8?870:820);letter(k,350+260*p,id===8?818:765,.35);if(id===8){hourglass(k,490,1080,.85,p);}}
 if(id===9){
  if(p<.58){endpoints(k);for(let i=0;i<3;i++)round(k,780+i*145);}
  else {page(k,220,820,220,180);for(let i=0;i<10;i++)page(k,360+(i%5)*100,1040+Math.floor(i/5)*135,65,100);arrow(k,260,955,710,955,7);}
 }
 if(id===10){endpoints(k);for(let i=0;i<3;i++)letter(k,180+i*95,870,.3);arrow(k,430,870,575,870,6);list(k,765,920,220,290);hourglass(k,390,1105,.6,p);}
 if(id===11){
  list(k,270,940,270,410);list(k,710,940,270,410,true);
  if(p<.5)cross(k,270,940,85);else for(let i=0;i<5;i++)k.stroke([[340,800+i*65],[353,812+i*65],[370,789+i*65]],5);
 }
 if(id===12){
  const pg=p<.5?0:1;list(k,330,900,280,380);list(k,730,900,200,310);arrow(k,505,900,590,900,6);
  T(k,'token',()=>{k.rect(235,1040,425,1080,null);k.stroke([[250,1060],[395,1060]],5);});T(k,'token',()=>k.rect(670,1010,790,1045,null));
 }
 if(id===13){
  if(p<.33){passage(k,p);}
  else {endpoints(k);for(let i=0;i<4;i++){arrow(k,350,790+i*90,610,790+i*90,7);letter(k,365+230*((p+i*.17)%1),746+i*90,.22);}if(p>.67){cross(k,780,1030,28);}}
 }
 if(id===14){list(k,400,890,190,220);}
 if(id===15){
  T(k,'hillscene',()=>{
   k.shape([[100,1215],[180,1030],[350,980],[440,800],[570,770],[640,650],[860,660],[890,1215]],'G',{sharp:true});
   k.shape([[150,1210],[260,1080],[440,1070],[520,920],[700,900],[780,780],[830,800],[740,970],[580,990],[500,1140],[300,1150],[230,1210]],'Y',{sharp:true});
   person(k,'baThom',740,1150,.87,-1);[0,1,2].forEach(i=>k.stroke([[200+i*110,1170],[210+i*110,1130]],5));
  book(k,230,800,230,190);   // book sits left of the hill slope (28px clear); same composite because the hill's bbox spans it
  });
 }
}
export function artLabels(id,p,P){
 const a=[],add=(text,x,y,size=44)=>a.push({text,x,y,size});
 if(id===2){add('Làng Đình Sinh',450,940);add('xóm Gốm',780,860);}
 if(id===4)add('10 chuyến',640,695,48);
 if(id===5)add('100 chuyến',500,705,52);
 if(id===6&&p>.55){add('trả cả lá',270,680);add('dòng nào thiếu',710,680);}
 if([7,8,10].includes(id)||(id===9&&p<.58)||(id===13&&p>=.33)){add('Client',210,645,48);add('Server',750,645,48);}
 if(id===7){add('một lượt đi về',490,1050,48);}
 if(id===8){add('request → response',490,755,44);}
 if(id===9&&p>=.58){add('10 cuốn sách',250,675);add('tác giả?',200,1100);add('ví dụ Rails: 1 + 10 = 11 lần hỏi',490,550,44);add('gộp còn 2',490,610,44);}
 if(id===10){add('có thể phải chờ gom',400,940);add('gói có giới hạn',490,1210);}
 if(id===11){add('cả lô / không gì',270,655);add('từng món',710,655);add('chỉ rõ món nào lỗi',680,1220);}
 if(id===12){add('tờ 1',330,655);add('tờ 2',730,655);add('page token',330,1160);}
 if(id===13&&p>.67){add('tốn sức nơi nhận',490,1160);}
 return a;
}
