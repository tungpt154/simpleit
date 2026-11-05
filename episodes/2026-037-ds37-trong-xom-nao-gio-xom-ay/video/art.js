// Episode 37 original compositions: independent drums, letters and arrival order.
import {ell} from './kit.js';
import {person as P,letter as L,house as H,ground as G,book as B,hourglass as HG} from './props.js';
import {topBand,bottomBands,arrow as A} from './common.js';
const tag=(n,f)=>(k,...a)=>k.tag(n,()=>f(k,...a));
const person=tag('person',P),letter=tag('letter',L),house=tag('house',H),book=tag('book',B),arrow=tag('arrow',A),hourglass=tag('hourglass',HG);
const T=(k,n,f)=>k.tag(n,f);
export const PROGRESS=Array.from({length:14},(_,i)=>i+1);
function drum(k,x,y,s=1,p=0){T(k,'drum',()=>k.at(x,y,s,1,()=>{k.rect(-75,-65,75,30,'R');k.shape(ell(0,-65,75,24),'Y');k.stroke([[-50,30],[-55,95]],8);k.stroke([[50,30],[55,95]],8);k.stroke([[-95,-120+p*20],[-25,-85]],8);[-52,-26,0,26,52].forEach(z=>k.dot('K',z,-37,3));}));}
function clock(k,x,y,r,angle,red=false){T(k,'clock',()=>{k.shape(ell(x,y,r,r),red?'R':'G');k.shape(ell(x,y,r-12,r-12),null);k.stroke([[x,y],[x+Math.sin(angle)*r*.65,y-Math.cos(angle)*r*.65]],7);k.stroke([[x,y],[x-r*.4,y]],6);k.dot('K',x,y,5);});}
function paper(k,x,y,w,h){T(k,'page',()=>k.rect(x-w/2,y-h/2,x+w/2,y+h/2,null));}
function sack(k,x,y){k.shape([[x-25,y-70],[x+25,y-70],[x+18,y-50],[x+40,y-5],[x+27,y+15],[x-27,y+15],[x-40,y-5],[x-18,y-50]],'Y');k.stroke([[x-20,y-49],[x+20,y-49]],4);}
function twoLetters(k){letter(k,280,710,1.1);letter(k,700,710,1.1);person(k,'chuTao',490,1220,.75);}
function five(k,p,people=false){const pts=[[235,755],[735,755],[235,1130],[735,1130],[485,920]];pts.forEach(([x,y],i)=>{drum(k,x,y,.65,Math.sin((p*2+i*.32)*6));if(people&&i===4)person(k,'cuBa',500,1240,.5);});}
function station(k,p){T(k,'station',()=>{k.rect(355,850,625,1010,null);k.shape([[330,850],[380,770],[600,770],[650,850]],'G',{sharp:true});P(k,'ongCong',490,1000,.4);B(k,490,1020,180,100);});}
export function drawArt(k,id,phase,p){
 k.tag('band',()=>{topBand(k);bottomBands(k);},{bg:true});
 if(id<=7||id>=13)k.tag('ground',()=>G(k),{bg:true});
 if(id===1)twoLetters(k);
 if(id===2||id===13)five(k,p,true);
 if(id===3){T(k,'rice',()=>{for(let r=0;r<2;r++)for(let j=0;j<5;j++)sack(k,285+j*100,1110+r*100);});letter(k,280,660,.9);letter(k,700,660,.9);}
 if(id===4){drum(k,270,730,1,p);drum(k,710,730,1,1-p);letter(k,270,1010,.8);letter(k,710,1010,.8);arrow(k,390,1010,590,1010,7);}
 if(id===5){person(k,'cuBa',490,1230,.6);drum(k,250,800,.9,p);drum(k,730,800,.9,Math.min(1,p+.12));arrow(k,380,800,600,800,7);}
 if(id===6){station(k,p);letter(k,225,650,.7);letter(k,755,650,.7);arrow(k,225,740,300,795,7);arrow(k,755,740,680,795,7);paper(k,260,1170,200,110);paper(k,720,1170,200,110);}
 if(id===7){station(k,p);person(k,'baThom',190,1215,.6);letter(k,750,1160,.7);arrow(k,760,1040,760,820,7);}
 if(id===8){clock(k,275,800,120,1+p*.45);clock(k,705,800,120,.5);drum(k,275,1130,.55,p);drum(k,705,1130,.55,p+.3);}
 if(id===9){clock(k,275,850,110,.6+(1-p)*.4);clock(k,705,850,110,.6);arrow(k,420,800,560,800,6);arrow(k,560,900,420,900,6);}
 if(id===10){T(k,'timelineA',()=>{k.stroke([[160,730],[820,730]],6);k.dot('R',300,730,18);});T(k,'timelineB',()=>{k.stroke([[160,1050],[820,1050]],6);k.dot('G',600,1050,18);});letter(k,300+350*p,640,.65);letter(k,600-250*p,960,.65);}
 if(id===11){paper(k,490,850,300,120);letter(k,230,630,.6);letter(k,750,630,.6);arrow(k,230,710,320,810,6);arrow(k,750,710,660,810,6);[230,750].forEach(x=>paper(k,x,1160,230,100));T(k,'fan',()=>[230,750].forEach(x=>A(k,x===230?465:515,940,x,1070,6)));}
 if(id===12){clock(k,270,770,100,.8);T(k,'interval',()=>{k.stroke([[180,1020],[800,1020]],8);k.stroke([[180,995],[180,1045]],6);k.stroke([[800,995],[800,1045]],6);k.dot('R',360+240*p,1020,14);});hourglass(k,710,770,.85,p);}
 if(id===14){T(k,'boat',()=>{k.shape([[160,1050],[820,1050],[720,1150],[260,1150]],'G',{sharp:true});for(let i=0;i<3;i++){const x=400+i*80;k.shape([[x-30,975],[x+30,975],[x+18,1035],[x-18,1035]],'R');}P(k,'ongSanh',275,1045,.5);P(k,'ongKinh',760,1045,.5);});arrow(k,300,770,680,770,7);}
}
export function artLabels(id,p){const a=[],add=(text,x,y,size=44)=>a.push({text,x,y,size});
 if([1,3,4].includes(id)){add('xóm Chè',280,525);add('xóm Chợ',700,525);add('giờ Thìn',280,id===4?900:id===1?835:810);add('giờ Mão',700,id===4?900:id===1?835:810);}
 if(id===2||id===13){[['Chè',235,590],['Gốm',735,590],['Chài',235,995],['Lụa',735,995],['Chợ',485,785]].forEach(v=>add(...v));}
 if(id===4){add('gửi trước',270,1130);add('gửi sau',710,1130);}
 if(id===5){add('so trống định kỳ',490,560);add('vẫn còn lệch',490,940);}
 if(id===6){add('xóm Chợ',225,555);add('xóm Chè',755,555);add('số 1',260,1170,54);add('số 2',720,1170,54);}
 if(id===7){add('thứ tự tới trạm',490,590);add('≠ thứ tự gửi',490,675);}
 if(id===8){add('offset = lệch',490,570);add('drift = trôi',490,1030);}
 if(id===9){add('máy',275,620);add('máy chủ giờ',705,620);add('không về 0',490,1120,52);}
 if(id===10){add('máy A',210,550);add('máy B',490,830);add('thứ tự theo giờ ghi có thể đảo',490,1195,42);}
 if(id===11){add('sequencer',490,850);add('1 → 2',230,1160,52);add('1 → 2',750,1160,52);}
 if(id===12){add('ước lượng sai số',490,560);add('có hệ thống',490,920);add('sớm nhất',260,1120);add('muộn nhất',730,1120);}
 if(id===14){add('xóm Gốm',275,600);add('xóm Chài',730,600);add('đã gửi hàng',275,690);add('đã nhận hàng',730,690);}
 return a;
}
