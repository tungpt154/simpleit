// DS39: two authorised ledgers, two conflicting balances, two resolution rules.
import {ell} from './kit.js';
import {person as P,house as H,ground as G} from './props.js';
import {topBand,bottomBands,arrow as A} from './common.js';
const T=(k,n,f)=>k.tag(n,f);
const person=(k,id,x,y,s=.62)=>T(k,'person '+id,()=>P(k,id,x,y,s));
const page=(k,x,y,w=300,h=230,col='R')=>T(k,'ledger page',()=>{k.rect(x-w/2-7,y-h/2-7,x+w/2+7,y+h/2+7,col);k.rect(x-w/2,y-h/2,x+w/2,y+h/2,null);});
const arrow=(k,...a)=>T(k,'arrow',()=>A(k,...a));
function flood(k,p){T(k,'flood',()=>{k.shape([[455,655],[530,655],[548,1215],[440,1215]],'G');for(let y=690;y<1200;y+=65)k.cut('G',[[455,y],[480,y+8+p*4],[530,y]],3);});}
function ledgerPair(k){page(k,275,790);page(k,715,790);}
function coins(k,x,y,n){T(k,'coins',()=>{for(let i=0;i<n;i++){k.shape(ell(x+i*48,y,18,18),'Y');k.rect(x+i*48-5,y-5,x+i*48+5,y+5,null,{w:2});}});}
function crossing(k,x,y){T(k,'cross on balance',()=>{k.stroke([[x-65,y-60],[x+65,y+60]],10,{col:'#c53a28'});k.stroke([[x-65,y+60],[x+65,y-60]],10,{col:'#c53a28'});});}
function drum(k,x,y,s=.6){T(k,'drum',()=>k.at(x,y,s,1,()=>{k.rect(-75,-60,75,30,'R');k.shape(ell(0,-60,75,22),'Y');k.stroke([[-50,30],[-60,95]],8);k.stroke([[50,30],[60,95]],8);k.stroke([[-90,-110],[-10,-85]],7);}));}
export const PROGRESS=Array.from({length:14},(_,i)=>i+1);
export function drawArt(k,id,phase,p){
 k.tag('ornamental bands',()=>{topBand(k);bottomBands(k);},{bg:true});
 if((id<=6&&id!==2)||id>=13)k.tag('ground',()=>G(k),{bg:true});
 if(id===1){ledgerPair(k);person(k,'ongLanh',265,1225,.65);person(k,'ongKinh',720,1225,.65);}
 if(id===2){
  [[230,670],[490,670],[750,670],[230,845],[750,845]].forEach(([x,y])=>T(k,'hamlet',()=>H(k,x,y,.3)));
  page(k,275,1055,295,205);page(k,715,1055,295,205);
 }
 if(id===3){flood(k,p);page(k,265,800,290,245);if(p>.5)page(k,725,800,290,245);person(k,'ongLanh',250,1225,.56);if(p>.5)person(k,'chiLai',740,1225,.56);coins(k,200,968,3);if(p>.5)coins(k,700,968,2);}
 if(id===4){ledgerPair(k);arrow(k,455,795,535,795,6);person(k,'camLon',490,1225,.6);}
 if(id===5){ledgerPair(k);drum(k,275,1040);drum(k,715,1040);if(p>.3)T(k,'lost loan coins',()=>{if(p<.7)coins(k,685,1250,2);});}
 if(id===6){page(k,490,790,700,280);person(k,'ongLanh',245,1230,.6);person(k,'ongKinh',740,1230,.6);}
 if(id===7||id===8||id===9){
  page(k,275,845,300,240,'G');page(k,715,845,300,240,'G');
  if(id!==8){arrow(k,275,630,275,698,6);arrow(k,715,630,715,698,6);}
  if(id!==9||p>.5)arrow(k,455,850,535,850,6,id===9?'R':'G');
 }
 if(id===10){page(k,275,800,300,245,'G');if(p<.6)page(k,715,800,300,245,'G');drum(k,275,1125);if(p<.6)drum(k,715,1125);}
 if(id===11){page(k,275,760,300,180,'G');page(k,715,760,300,180,'G');arrow(k,275,885,275,965,6);arrow(k,715,885,715,965,6);page(k,495,1100,620,210,'G');}
 if(id===12){page(k,275,795,300,240);page(k,715,795,300,240,'G');}
 if(id===13){page(k,275,815,300,200);page(k,715,815,300,200);page(k,495,1120,400,180);}
 if(id===14){person(k,'cuBa',260,1225,.75);T(k,'blank column ledger',()=>{k.rect(490,705,850,1150,null);[580,670,760].forEach(x=>k.stroke([[x,720],[x,1135]],5));k.stroke([[505,790],[835,790]],5);});}
}
export function artLabels(id,p){const a=[],add=(text,x,y,size=44,col)=>a.push({text,x,y,size,col});
 const pair=(left='7',right='12')=>{add('Chị Lái',275,735);add('Chị Lái',715,735);add(left,275,830,76);add(right,715,830,76);};
 if(id===1){pair();add('cả hai đều sai',495,605,48);}
 if(id===2){[['Gốm',230,545],['Chè',490,545],['Lụa',750,545],['Chợ',230,720],['Chài',750,720]].forEach(v=>add(...v));add('Xóm Chợ',275,1015,48);add('Xóm Chài',715,1015,48);add('10 quan',275,1100,52);add('10 quan',715,1100,52);add('ghi trước, báo nhau sau',495,1235);}
 if(id===3){add('xóm Chợ',265,600);add('10 − 3 → 7',265,755,46);add('giờ Thìn',265,850);if(p>.5){add('xóm Chài',725,560,44);add('(ghi sau)',725,620,44);add('10 + 2 → 12',725,755,44);add('giờ Mão',725,850);}}
 if(id===4){pair();add('nợ thật: 9',495,605,52);}
 if(id===5){pair('7',p>.3?'':'12');if(p>.3)add('mất',715,830,60);add('giờ Thìn',275,610);add('giờ Mão',715,610);add('giữ 7',275,1185,48);add('mất 2 quan',715,1185,44);}
 if(id===6){add('giữ cả hai',495,590,48);add('cần người xem',495,725,48);add('10 − 3 + 2 = 9',495,840,64);add('chậm,',495,1050,46);add('tốn người',495,1130,46);}
 if(id===7){add('nhận ghi',275,585);add('nhận ghi',715,585);add('được ghi',275,790);add('được ghi',715,790);add('7',275,875,68);add('12',715,875,68);add('đồng bộ sau',495,1060,48);add('ghi trước, báo sau',495,1150,46);add('(loại bất đồng bộ)',495,1225,44);}
 if(id===8){add('Cố ý có nhiều nơi ghi',495,605,48);add('được ghi',275,790);add('được ghi',715,790);add('7',275,880,68);add('12',715,880,68);add('≠ split brain',495,1100,58);}
 if(id===9){add('ghi: ✓',275,585);add('ghi: ✓',715,585);add('7',275,845,76);add('12',715,845,76);add(p>.5?'đồng bộ: xung đột':'cùng một mục',495,1060,48);add('conflict detection',495,1175,44);}
 if(id===10){add('mốc giờ lớn hơn → giữ',495,590,44);add('giờ Thìn',275,735);add('7',275,830,76);if(p<.6){add('giờ Mão',715,735);add('12',715,830,76);}else{add('bản kia: mất',715,800,44);}add('lost update',495,1000,48);add('đồng hồ máy lệch',495,1245,44);}
 if(id===11){add('7',275,760,68);add('12',715,760,68);add('merge',495,930,48);add('gộp theo luật ứng dụng',495,1060,44);add('có lúc chờ người',495,1150,44);}
 if(id===12){add('làng thấy cả hai số',275,610,44);add('LWW',715,610,48);add('7 · 12',275,800,68);add('7',715,800,76);add('bản thua thường',495,1080,48);add('lặng lẽ biến mất',495,1170,48);}
 if(id===13){add('được ghi',275,785);add('được ghi',715,785);add('7',275,865,52);add('12',715,865,52);add('Phải định trước',495,1085,44);add('cách gộp.',495,1160,48);}
 if(id===14)add('Tập sau:',675,630,44);
 return a.filter(l=>l.text);
}
