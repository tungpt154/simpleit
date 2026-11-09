import {CONTENT_DX} from './layout.js';
import {CAST} from './cast.js';
import {topBand,bottomBands,arrow} from './common.js';
import {book,cipherBook,openBook,cipherPage,house,warehouse,chest,key,node,lockSmall,cross,shelf,field,anvil,knife,ironBar,forgePost} from './props.js';
export const PH=Object.fromEntries(Array.from({length:14},(_,i)=>[i+1,25]));
export const BACK=[7,8,9,10,11,12];
const person=(k,id,x,y,s=.58,d=1)=>CAST[id].draw(k,x,y,s,d);
export function drawArt(k,id,phase,p){
 k.tag('ornament',()=>{topBand(k);bottomBands(k);},{bg:true});
 for(const c of Object.values(k.L)){c.save();c.translate(CONTENT_DX,0);}
 try{scene(k,id,p);}finally{for(const c of Object.values(k.L))c.restore();}
}
function scene(k,id,p){
 if(id===1){
  k.tag('field',()=>field(k,160,1196,800,1256),{bg:true});
  k.tag('kho',()=>warehouse(k,230,1080,.42,true));
  k.tag('keGian',()=>{person(k,'nguoiLa',720+p*24,1210,.52);book(k,810+p*24,1090,70,58);});
 }
 if(id===2){
  k.tag('dinhSinh',()=>house(k,180,900,.38));
  k.tag('khoBen',()=>warehouse(k,780,920,.34,true));
  k.tag('ganhSo',()=>{person(k,'danNonLa',420+p*30,1210,.5);chest(k,530+p*30,1160,.7);book(k,530+p*30,1118,46,38);});
 }
 if(id===3){
  k.tag('khoDem',()=>{warehouse(k,220,1040,.36,true);shelf(k,220,1088,130,true);});
  k.tag('soMo',()=>openBook(k,500,800,190,120));
  k.tag('keGian',()=>person(k,'nguoiLa',760,1210,.5,-1));
 }
 if(id===4){
  k.tag('khoXa',()=>warehouse(k,210,1040,.34,true));
  k.tag('field',()=>field(k,160,1196,800,1256),{bg:true});
  k.tag('soNgoai',()=>book(k,740,980,100,84));
 }
 if(id===5){
  k.tag('banDo',()=>{
   house(k,200,980,.18);warehouse(k,480,990,.14,true);house(k,760,980,.18);key(k,760,910,.26);
   k.stroke([[280,940],[380,940]],4);k.stroke([[580,940],[680,940]],4);
  });
  k.tag('trangMatMa',()=>cipherPage(k,480,720,150,100));
  k.tag('cuBa',()=>person(k,'cuBa',180,1210,.48));
 }
 if(id===6){
  k.tag('canhHom',()=>{person(k,'danNonLa',180,1210,.48);chest(k,280,1168,.62);});
  k.tag('soThu',()=>cipherBook(k,480,800,120,100));
  k.tag('haiChia',()=>{key(k,380,1080,.38);key(k,580,1080,.38);if(p>=.45){cross(k,380,1080,20);cross(k,580,1080,20);}});
 }
 if(id===7){
  k.tag('ear',()=>node(k,480,720,320,100,true));
  k.tag('disk',()=>{node(k,230,980,220,92,false);lockSmall(k,150,940,.24);cipherBook(k,230,1108,56,46);});
  k.tag('bak',()=>{node(k,730,980,220,92,false);lockSmall(k,650,940,.24);chest(k,730,1116,.4);});
 }
 if(id===8){
  k.tag('diskOut',()=>{node(k,230,840,220,100,false);lockSmall(k,230,760,.28);
   for(let r=0;r<3;r++)for(let c=0;c<4;c++)k.stroke([[168+c*30,814+r*16],[178+c*30,814+r*16]],3);});
  k.tag('bakOut',()=>{node(k,730,840,220,100,false);lockSmall(k,730,760,.28);
   for(let r=0;r<3;r++)for(let c=0;c<4;c++)k.stroke([[668+c*30,814+r*16],[678+c*30,814+r*16]],3);});
  k.tag('soSanh',()=>arrow(k,360,760,580,760,6));
 }
 if(id===9){
  k.tag('dbDek',()=>{node(k,230,740,200,90,false);k.rect(320,700,390,780,'Y');lockSmall(k,355,740,.2);});
  k.tag('kms',()=>{node(k,760,1160,200,80,false);chest(k,760,1244,.3);});
  k.tag('muiTen',()=>arrow(k,650,1088,430,790,5));
 }
 if(id===10){
  k.tag('daiBackup',()=>k.rect(190,780,770,836,'G'));
  k.tag('daiKhoa',()=>{k.rect(190,920,770,976,'Y');if(p>.55){cross(k,280,948,16);cross(k,480,948,16);cross(k,680,948,16);}});
  if(p>.55)k.tag('matKhoa',()=>k.rect(230,1108,730,1180,null));
 }
 if(id===11){
  k.tag('dbMo',()=>{node(k,250,840,230,110,false);for(let r=0;r<3;r++)k.stroke([[170,808+r*20],[330,808+r*20]],4);});
  k.tag('nguoiQuyen',()=>person(k,'ongLanh',740,1210,.5,-1));
 }
 if(id===12){
  k.tag('benLang',()=>{person(k,'ongLanh',190,1210,.46);cipherBook(k,300,1135,64,52);key(k,360,1180,.26);});
  k.tag('chuongTrinh',()=>{node(k,700,760,240,100,false);for(let r=0;r<3;r++)k.stroke([[620,738+r*18],[780,738+r*18]],4);});
  k.tag('keChiem',()=>person(k,'nguoiLa',720,1210,.46,-1));
 }
 if(id===13){
  k.tag('khoMatMa',()=>{warehouse(k,220,1040,.36,true);cipherBook(k,220,1128,58,48);});
  k.tag('homDinh',()=>{house(k,750,920,.42);chest(k,750,1088,.5);});
 }
 if(id===14){
  k.tag('loRen',()=>forgePost(k,200,1060,.46));
  k.tag('bacThiet',()=>person(k,'bacThiet',430,1210,.48));
  k.tag('deDao',()=>{anvil(k,730,1196,.8);knife(k,730,1144,.6,true);});
  k.tag('loSat',()=>{ironBar(k,200,1210,.5);ironBar(k,200,1230,.5);});
  k.tag('chongDao',()=>{for(let i=0;i<3;i++)knife(k,830,1196-i*22,.32,false);});
 }
}
export function artLabels(id,p){const a=[];const add=(text,x,y,size=32,owner=null)=>a.push({text,x,y,size,owner});
 if(id===3){add('nhà…',450,770,26,'soMo');add('nợ…',500,800,26,'soMo');add('quan',550,830,26,'soMo');}
 if(id===5){add('sổ',200,900,26,'banDo');add('bản sao sổ',480,900,26,'banDo');add('bản sao chìa',760,860,26,'banDo');}
 if(id===7){add('encryption at rest',480,720,28,'ear');add('ổ đĩa / database',230,980,24,'disk');add('backup',730,980,26,'bak');}
 if(id===8){add('ổ đĩa',230,876,28,'diskOut');add('backup',730,876,28,'bakOut');}
 if(id===9){add('database',230,740,26,'dbDek');add('nơi giữ khoá',760,1160,24,'kms');}
 if(id===10){add('backup',480,808,28,'daiBackup');add('khoá',480,948,28,'daiKhoa');if(p>.55)add('mất mọi bản khoá',480,1144,30,'matKhoa');}
 if(id===11){add('nằm yên',250,840,28,'dbMo');}
 if(id===12){add('làng',190,900,28,'benLang');add('chương trình',700,760,26,'chuongTrinh');}
 return a;
}
