// DS40 original column-ledger story. All objects drawn on whole print blocks.
import {person as P,house as H,ground as G,letter as L} from './props.js';
import {topBand,bottomBands,arrow as A} from './common.js';
const tag=(k,n,f)=>k.tag(n,f);
const person=(k,id,x,y,s=.64)=>tag(k,'person '+id,()=>P(k,id,x,y,s));
function page(k,x,y,w=300,h=220,col='R'){tag(k,'page',()=>{k.rect(x-w/2-7,y-h/2-7,x+w/2+7,y+h/2+7,col);k.rect(x-w/2,y-h/2,x+w/2,y+h/2,null);});}
function grid(k,y,rows=1,col='G'){tag(k,'column ledger',()=>{k.rect(115,y,865,y+rows*100+90,col);k.rect(125,y+10,855,y+rows*100+80,null);for(let i=1;i<5;i++)k.stroke([[125+i*146,y+10],[125+i*146,y+rows*100+80]],4);k.stroke([[125,y+90],[855,y+90]],4);if(rows>1)k.stroke([[125,y+190],[855,y+190]],4);});}
const arrow=(k,...v)=>tag(k,'arrow',()=>A(k,...v));
export const PROGRESS=Array.from({length:15},(_,i)=>i+1);
export function drawArt(k,id,phase,p){
 k.tag('ornamental bands',()=>{topBand(k);bottomBands(k);},{bg:true});
 if(id<=7||id>=14)k.tag('ground',()=>G(k),{bg:true});
 if([1,3,5,6].includes(id)){page(k,280,780,300,230);page(k,710,780,300,230);}
 if(id===1){person(k,'ongLanh',270,1230);person(k,'ongSanh',720,1230);}
 if(id===2){[[220,740],[490,740],[760,740],[220,980],[760,980]].forEach(([x,y])=>tag(k,'hamlet',()=>H(k,x,y,.32)));page(k,490,1115,550,155);}
 if(id===3){tag(k,'duplicate letter',()=>L(k,490,1020,.45));person(k,'camLon',260,1240,.54);}
 if(id===4){grid(k,660,2,'R');person(k,'cuBa',190,1240,.52);person(k,'ongLanh',800,1240,.52);}
 if(id===5){arrow(k,462,790,528,790,6);}
 if(id===6){grid(k,1000,1,'G');}
 if(id===7){page(k,280,780);page(k,710,780);person(k,'chuTao',200,1235,.55);}
 if(id===8){page(k,280,850,300,240,'G');page(k,710,850,300,240,'G');arrow(k,280,650,280,702,6);arrow(k,710,650,710,702,6);}
 if(id===9){page(k,280,760,300,210,'G');page(k,710,760,300,210,'G');arrow(k,465,765,525,765,6,'R');}
 if(id===10){grid(k,650,1);if(p>.4)grid(k,980,1);}
 if(id===11){grid(k,690,1);if(p>.5)grid(k,1000,1);}
 if(id===12){if(p<.5){page(k,280,760,300,210,'G');page(k,710,760,300,210,'G');}else grid(k,690,1);page(k,490,1080,700,140,'G');}
 if(id===13){page(k,280,790,300,220,'R');page(k,710,790,300,220,'G');arrow(k,465,790,525,790,6);}
 if(id===14){grid(k,660,1,'R');person(k,'cuBa',260,1235,.67);person(k,'ongLanh',730,1235,.67);}
 if(id===15){page(k,710,850,300,280);person(k,'chiLai',265,1230,.77);}
}
export function artLabels(id,p){const a=[],add=(text,x,y,size=44,col)=>a.push({text,x,y,size,col});
 const pair=(l,r)=>{add(l,280,780,64);add(r,710,780,64);};
 const names=(y)=>['Chợ','Gốm','Chè','Chài','Lụa'].forEach((n,i)=>add(n,198+i*146,y,44));
 const vals=(y,v)=>v.forEach((n,i)=>add(String(n),198+i*146,y,52));
 if(id===1){add('xóm Chợ',280,610);add('Gốm',710,610);pair('3','5');}
 if(id===2){[['Gốm',220,610],['Chợ',490,610],['Chè',760,610],['Chài',220,850],['Lụa',760,850]].forEach(v=>add(...v));add('gạo nằm ở kho',490,1090,44);add('các xóm nhận đơn',490,1160,44);}
 if(id===3){pair(p>.5?'8 + 5':'3 + 5',p>.5?'13':'8');add('thư trùng',710,1030,44);add('đếm hai lần',710,1130,44);}
 if(id===4){names(705);vals(800,p<.45?[3,0,0,0,0]:[3,5,0,0,0]);vals(900,p<.45?[0,5,0,0,0]:[3,5,0,0,0]);add('tổng = cộng các cột',490,1050,44);add('8',490,1140,64);}
 if(id===5){add('Cột Gốm',490,570,52);pair('5','9');add('cũ',280,960);add('mới',710,960);add('giữ 9',490,1120,60);}
 if(id===6){add('5 − 2 = 3',280,780,44);add('5',710,780,64);add('gộp với bản cũ → 5',490,580,44);names(1045);vals(1140,[0,2,0,0,0]);add('thêm cột trừ',490,945,44);}
 if(id===7){add('Kho: 10 bao',490,590,52);pair('8 + 2','8 + 2');add('xóm Chợ',280,960);add('Chè',710,960);add('12 > 10',620,1120,64,'#c53a28');}
 if(id===8){add('ghi',280,590);add('ghi',710,590);add('replica',280,800);add('replica',710,800);add('không cần',490,1090,48);add('phối hợp',490,1170,48);}
 if(id===9){add(p<.6?'tạm lệch':'cùng kết quả',490,580,52);add(p<.6?'3':'8',280,760,64);add(p<.6?'5':'8',710,760,64);add('A⊔B = B⊔A',490,955,52);add('gộp nhóm nào trước cũng được',490,1050,44);add('A⊔A = A',490,1155,52);}
 if(id===10){names(695);vals(790,[3,5,0,0,0]);add('G-Counter',490,585,52);if(p>.4){add('ô giảm',490,920,52);names(1025);vals(1120,[0,2,0,0,0]);}}
 if(id===11){names(735);vals(830,[3,5,0,0,0]);add('n replicas → n ô',490,580,52);add('PN-Counter: 2n',490,950,48);if(p>.5){names(1045);vals(1140,[0,2,0,0,0]);}}
 if(id===12){add('tổng đã bán ≤ kho',490,580,48);if(p<.5){add('8 + 2',280,760,60);add('8 + 2',710,760,60);}else{names(735);vals(830,[2,2,2,2,2]);}add(p<.5?'12 > 10':'chia trước phần được bán',490,930,p<.5?60:44);add(p<.5?'cần coordination':'escrow',490,1080,48);add('hết phần thì lại phải hỏi nhau',490,1220,44);}
 if(id===13){add('xóm',280,790,60);add('replica',710,790,54);add('cột = máy giữ bản sao',490,1050,48);add('không phải xóm hay người bán',490,1150,44);}
 if(id===14){names(705);vals(800,[3,5,0,0,0]);add('8',490,920,76);}
 if(id===15){add('Tập sau:',490,590,44);add('Sao nợ tôi',710,780,44);add('ra số này?',710,865,44);}
 return a;
}
