// DS41: every scene is drawn around its own ledger / event-sourcing action.
import {ell} from './kit.js';
import {person as P,house as H,ground as G,letter as L} from './props.js';
import {drawCourier} from './cast.js';
import {topBand,bottomBands,arrow as A} from './common.js';
const T=(k,n,f)=>k.tag(n,f);
const person=(k,id,x,y,s=.6)=>T(k,'person '+id,()=>P(k,id,x,y,s));
const page=(k,x,y,w=660,h=260,col='G')=>T(k,'page',()=>{k.rect(x-w/2-7,y-h/2+7,x+w/2+7,y+h/2+10,col);k.rect(x-w/2,y-h/2,x+w/2,y+h/2,null);});
const arrow=(k,...a)=>T(k,'arrow',()=>A(k,...a));
function ruled(k,x,y,w,h,n,col='G'){page(k,x,y,w,h,col);}
function smudge(k,x,y){T(k,'erased balance',()=>{for(let i=0;i<5;i++)k.stroke([[x-100,y-25+i*13],[x+95,y-12+i*13]],4);});}
export const PROGRESS=Array.from({length:15},(_,i)=>i+1);
export function drawArt(k,id,phase,p){
 k.tag('ornamental bands',()=>{topBand(k);bottomBands(k);},{bg:true});
 if(id<=4||id>=14)k.tag('ground',()=>G(k),{bg:true});
 if(id===1){page(k,495,770,650,240,'R');smudge(k,495,785);person(k,'chiLai',260,1230,.61);person(k,'ongLanh',735,1230,.64);}
 if(id===2){[[220,695],[490,695],[760,695],[220,900],[760,900]].forEach(([x,y])=>T(k,'hamlet',()=>H(k,x,y,.32)));page(k,495,1110,440,170);}
 if(id===3){page(k,495,780,650,240,'R');if(p>.3&&p<.65)smudge(k,295,795);person(k,'chiLai',260,1230,.61);person(k,'ongLanh',735,1230,.64);}
 if(id===4){page(k,495,780,650,240,'R');smudge(k,295,795);person(k,'chiLai',260,1230,.61);person(k,'ongLanh',735,1230,.64);}
 if(id===5){page(k,495,810,680,380,'G');}
 if(id===6){page(k,495,850,700,470,'G');}
 if(id===7){T(k,'retained pages',()=>{for(let j=3;j>=0;j--)k.rect(155+j*9,625+j*9,835+j*9,1150+j*9,null);});}
 if(id===8){page(k,495,760,670,250,'R');arrow(k,495,920,495,1005,6);page(k,495,1110,420,150,'G');}
 if(id===9){page(k,280,760,300,240,'G');page(k,715,760,300,240,'G');arrow(k,495,900,495,980,6);page(k,495,1110,420,180,'R');}
 if(id===10){page(k,495,745,670,190,'G');arrow(k,495,905,495,965,6);page(k,495,1080,670,190,'R');}
 if(id===11){page(k,495,745,700,210,'G');page(k,280,1100,310,210,'G');page(k,715,1100,300,210,'R');arrow(k,470,1100,525,1100,6);}
 if(id===12){page(k,495,760,670,190,'G');page(k,275,1030,290,160,'G');page(k,715,1030,290,160,'G');}
 if(id===13){page(k,495,745,670,200,'G');arrow(k,495,900,495,965,6);page(k,495,1100,470,200,'R');}
 if(id===14){page(k,495,790,680,230,'G');person(k,'chiLai',260,1230,.61);person(k,'ongLanh',735,1230,.64);}
 if(id===15){page(k,495,720,530,170,'G');person(k,'chuTao',495,1030,.38);[210,400,590,780].forEach((x,i)=>T(k,'courier '+i,()=>{drawCourier(['quyt','dua','mit','na'][i],k,x+(p-.5)*20,1210,.47,i<2?-1:1,'run');}));}
}
export function artLabels(id,p){const a=[],add=(text,x,y,size=44,col)=>a.push({text,x,y,size,col});
 if(id===1){add('số dư',495,700,48);add('?',495,985,80);}
 if(id===2){[['Gốm',220,560],['Chè',490,560],['Lụa',760,560],['Chợ',220,765],['Chài',760,765]].forEach(v=>add(...v));add('Sổ nợ:',495,1065,44);add('một ô số dư',495,1145,48);}
 if(id===3){add(p>.3&&p<.65?'':'10',295,780,76);add('→',495,780,64);add(p>.55?'7':'',695,780,76);}
 if(id===4){add('Chỉ còn số cuối',495,710,44);add('?',495,985,80);}
 if(id===5){add('#1 vay 10',495,690,52);if(p>.28)add('#2 trả 3',495,800,52);if(p>.55)add('#3 Hai vay 5',495,910,44,'rgba(32,29,27,.35)');add('số dư = cộng lại từ đầu',495,1100,44);}
 if(id===6){add('#1 vay 10 · #2 trả 3',495,675,44);add('#3 Hai vay 5',495,765,44,'rgba(32,29,27,.35)');add('#4 trả 4',495,855,52);if(p>.3){add('#5 đính chính dòng 4:',495,955,44);add('trả 2, không phải 4 (+2)',495,1030,44);}}
 if(id===7){add('#1 vay 10',495,700,48);add('#2 trả 3',495,775,48);add('chốt số dư',495,920,52);add('sổ dài · tính tốn công',495,1060,44);add('khó xoá hẳn một dòng',495,1230,44);}
 if(id===8){add('event store',495,690,56);add('append-only',495,785,52);add('chỉ ghi thêm',495,850,44);add('current state',495,1110,48);}
 if(id===9){add('event',275,690,48);add('vay +10',275,795,52);add('event',715,690,48);add('trả −3',715,795,52);add('replay',715,940,44);add('current state',495,1060,44);add(p>.5?'7':'10',495,1150,68);}
 if(id===10){add('event gốc vẫn còn',495,700,44);add('trả −4',495,780,56);add('compensating event',495,1030,44);add('đính chính +2',495,1120,52);add('audit trail',495,1230,44);}
 if(id===11){add('#1 vay 10 · #2 trả 3',495,690,44);add('#4 trả 4 · đính chính +2',495,790,44);add('snapshot',275,1045,44);add('#5 = 5',275,1135,52);add('#6 vay +6',715,1045,44);add('#7 trả −1',715,1135,44);add('→ 10',495,1260,44);}
 if(id===12){add('event versioning',495,710,48);add('nhiều phiên bản event',495,795,44);add('v1',275,1030,68);add('v2',715,1030,68);add('khó hơn,',495,1175,48);add('không phải không thể',495,1230,44);}
 if(id===13){add('gốc là các event',495,745,52);add('tạo lại được',735,935,44);add('snapshot',495,1045,52);add('nằm riêng,',495,1110,44);add('chỉ để tính nhanh',495,1170,44);}
 if(id===14){add('#1 vay 10',495,730,52);add('#2 trả 3',495,845,52);}
 if(id===15){add('Tập sau:',495,685,48);add('Một tin, bốn hòm thư',495,760,44);}
 return a.filter(l=>l.text);
}
