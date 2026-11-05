// Original ds38: two ledgers, one stamped number carried across the pond.
import {ell} from './kit.js';
import {person as P,letter as L,house as H,ground as G,book as B,pot as POT} from './props.js';
import {topBand,bottomBands,arrow as A} from './common.js';
const T=(k,n,f)=>k.tag(n,f);
const tag=(n,f)=>(k,...a)=>T(k,n,()=>f(k,...a));
function ledger(k,x,y,w,h){k.rect(x-w/2-7,y-h/2-7,x+w/2+7,y+h/2+7,'R');k.rect(x-w/2,y-h/2,x+w/2,y+h/2,null);}
const person=tag('person',P),letter=tag('letter',L),house=tag('house',H),book=tag('book',ledger),arrow=tag('arrow',A);
export const PROGRESS=Array.from({length:14},(_,i)=>i+1);
function drum(k,x,y,s=1,p=0){T(k,'drum',()=>k.at(x,y,s,1,()=>{k.rect(-75,-65,75,30,'R');k.shape(ell(0,-65,75,24),'Y');k.stroke([[-50,30],[-55,95]],8);k.stroke([[50,30],[55,95]],8);k.stroke([[-95,-120+p*20],[-25,-85]],8);}));}
function ledgers(k){book(k,280,810,255,180);book(k,700,810,255,180);}
function countSticks(k,x,y,n){T(k,'counting sticks',()=>{for(let i=0;i<n;i++)k.stroke([[x+i*15,y],[x+i*15+7,y-65]],6);});}
function boat(k,x,y,p=0){T(k,'boat and pots',()=>{k.shape([[x-115,y-5],[x+115,y-5],[x+80,y+55],[x-80,y+55]],'G',{sharp:true});[-55,0,55].forEach(z=>POT(k,x+z,y-10,.42));});}
function numberEnvelope(k,x,y){k.rect(x-80,y-70,x+80,y+70,null);k.stroke([[x-76,y-66],[x,y-30],[x+76,y-66]],5);}
function timeline(k,id,p){
 // One group: intentional relation between lines, nodes, arrows. Labels are separately checked.
 k.tag('causal graph edges and nodes',()=>{
 const yA=id===10?950:830,yB=id===10?1190:1100;
  k.stroke([[170,yA],[815,yA]],6);k.stroke([[170,yB],[815,yB]],6);
  [yA,yB].forEach(y=>k.shape([[810,y-10],[830,y],[810,y+10]],'G',{w:3,sharp:true}));
  A(k,390,yA+25,610,yB-30,6,'G');
  [190,390,780].forEach((x,i)=>k.dot(id===10?(i===2?'R':'G'):(i===1?'R':'G'),x,yA,15));
  [190,390,630].forEach((x,i)=>k.dot(id===10&&i===0?'R':'G',x,yB,15));
  if(id===12){A(k,670,1100,770,1100,5,'G');k.dot('R',790,1100,15);}
 },{bg:true}); // Intentional connected diagram; labels lie in the blank lanes, not on the strokes.
}
export function drawArt(k,id,phase,p){
 k.tag('band',()=>{topBand(k);bottomBands(k);},{bg:true});
 if((id<=7&&id!==2)||id>=13)k.tag('ground',()=>G(k),{bg:true});
 if(id===1){ledgers(k);person(k,'ongSanh',260,1220,.7);person(k,'ongKinh',720,1220,.7);}
 if(id===2){
  [[230,830],[740,830],[230,1180],[740,1180],[490,1020]].forEach(([x,y])=>house(k,x,y,.48));
  T(k,'bypass route and boat',()=>{A(k,335,760,620,760,7);boat(k,470,740);});
 }
 if(id===3){drum(k,270,800,1,Math.sin(p*20));drum(k,710,800,1,Math.sin(p*8));}
 if(id===4){T(k,'many letters',()=>{for(let r=0;r<3;r++)for(let j=0;j<4;j++)L(k,210+j*185+(r%2)*25,740+r*180,.5);});}
 if(id===5){person(k,'camLon',260,1220,.86);book(k,660,960,290,260);countSticks(k,620,1220,3);}
 if(id===6){
  T(k,'ledger page',()=>k.rect(70,895,460,1175,null));T(k,'ledger page',()=>k.rect(510,895,890,1175,null));
  arrow(k,380,780,600,780,7);T(k,'numbered letter',()=>numberEnvelope(k,400+170*Math.min(1,p*1.5),670));
  countSticks(k,240,1265,2);countSticks(k,680,1265,p>.55?3:2);
 }
 if(id===7){T(k,'numbered letter',()=>numberEnvelope(k,280,850));drum(k,700,850,1,p);countSticks(k,240,1170,3);}
 if(id>=8&&id<=12)timeline(k,id,p);
 if(id===11){T(k,'vector boxes A',()=>[0,1].forEach(i=>k.rect(250+i*100,555,335+i*100,625,'G')));T(k,'vector boxes B',()=>[0,1].forEach(i=>k.rect(600+i*100,555,685+i*100,625,'G')));}
 if(id===13){person(k,'ongSanh',230,1230,.75);person(k,'ongKinh',750,1230,.75);boat(k,490,1100);book(k,280,780,250,170);book(k,700,780,250,170);}
 if(id===14){
  T(k,'flood',()=>{k.shape([[425,650],[555,650],[575,1260],[405,1260]],'G');for(let y=700;y<1250;y+=60)k.cut('G',[[430,y],[480,y+12],[545,y]],4);});
  person(k,'ongLanh',240,1030,.75);person(k,'ongKinh',730,1030,.75);book(k,245,1160,230,130);book(k,730,1160,230,130);
 }
}
export function artLabels(id,p){const a=[],add=(text,x,y,size=44)=>a.push({text,x,y,size});
 if(id===1||id===3){add('xóm Gốm',280,610);add('xóm Chài',700,610);if(id===1){add('gửi hàng',280,760);add('giờ Tỵ',280,840);add('nhận hàng',700,760);add('giờ Thìn',700,840);}else{add('gửi: giờ Tỵ',280,1010);add('nhận: giờ Thìn',700,1010);add('giờ Thìn sớm hơn giờ Tỵ',490,1160);}}
 if(id===2){[['Gốm',230,660],['Chài',740,660],['Chè',230,1010],['Lụa',740,1010],['Chợ',490,860]].forEach(v=>add(...v));add('không qua trạm',490,1250);}
 if(id===4)add('Hàng trăm lá thư · việc nào trước?',490,570);
 if(id===5){add('Mỗi xóm một số đếm',490,600);add('C',660,930,60);add('1 → 2 → 3',660,1020,44);}
 if(id===6){add('Gốm',270,530);add('Chài',710,530);add('2',400+170*Math.min(1,p*1.5),690,48);add('nung xong mẻ 1',265,940);add('gửi hàng 2',265,1030);add('đóng lò 3',265,1120);add('kéo lưới 1',700,940);add('bán cá 2',710,1030);add(p>.55?'nhận hàng 3':'',710,1120);}
 if(id===7){add('thư nào cũng mang số',490,590);add('2',280,875,52);add('số ≠ giờ',490,1120,54);}
 if(id===8){add('việc thường / gửi: C := C + 1',490,510,36);add('nhận thư số t: C := max(C, t) + 1',490,570,36);add('dạng max + 1: Mattern 1989',490,630,44);}
 if(id===10){add('C(a) < C(b) ⇒ a → b (KHÔNG đúng)',490,480,36);add('kéo lưới 1 < đóng lò 3, không có →',490,550,44);add('số bằng nhau ⇒ chắc chắn đồng thời',490,620,44);add('concurrent: không việc nào',490,690);add('ảnh hưởng được việc kia',490,750);}
 if(id>=8&&id<=12){
  const ya=id===10?900:770,yb=id===10?1245:1170;
  add('Gốm',160,id===10?850:700);add('Chài',160,id===10?1140:1000);
  add('nung 1',190,ya);add('gửi 2',400,ya);add('đóng lò 3',755,ya);
  add('kéo lưới 1',220,yb);add('bán cá 2',435,yb);add('nhận 3',660,yb);
  if(id===12)add('vá lưới 4',790,1020);
 }
 if(id===13){add('gửi 2',280,780,52);add('nhận 3',700,780,52);}
 if(id===14){add('xóm Chợ',245,590);add('xóm Chài',730,590);add('Chị Lái',245,1160);add('Chị Lái',730,1160);}
 return a.filter(l=>l.text);
}
