import {CONTENT_DX} from './layout.js';
import {ell} from './kit.js';
import {CAST} from './cast.js';
import {topBand,bottomBands,arrow,fence} from './common.js';
import {house,book,node} from './props.js';
export const PH=Object.fromEntries(Array.from({length:14},(_,i)=>[i+1,25]));
export const BACK=[7,8,9,10,11,12];
const person=(k,id,x,y,s=.7,d=1)=>CAST[id].draw(k,x,y,s,d);
function sack(k,x,y,s=1){k.at(x,y,s,1,()=>{k.shape([[-28,-70],[28,-70],[34,0],[-34,0]],'Y',{w:6});k.rect(-16,-82,16,-66,'R',{w:4});k.stroke([[-16,-40],[16,-40]],4);});}
function slip(k,x,y){k.rect(x-48,y-22,x+48,y+22,null,{w:5});}
function thread(k,x0,y0,x1,y1,broken=false){
 if(broken){k.stroke([[x0,y0],[(x0+x1)/2-8,(y0+y1)/2]],5);k.stroke([[(x0+x1)/2+8,(y0+y1)/2],[x1,y1]],5);}
 else k.stroke([[x0,y0],[x1,y1]],5);
}
function logBox(k,x,y,w=140,h=80,accent=false,faint=false){
 k.rect(x-w/2,y-h/2,x+w/2,y+h/2,accent?'R':(faint?null:'G'),{w:5});
 k.rect(x-w/2+8,y-h/2+8,x+w/2-8,y+h/2-8,null,{w:3});
}
function guardHut(k,x,y,s=.7){
 k.at(x,y,s,1,()=>{
  k.rect(-70,-130,70,0,null,{w:6});
  k.shape([[-90,-130],[0,-200],[90,-130]],'R',{sharp:true});
  k.rect(-22,-70,22,0,'K');
 });
}
function lamp(k,x,y){
 k.rect(x-8,y-6,x+8,y+50,'Y',{w:4});
 k.shape(ell(x,y-28,22,28,12),'R',{w:5});
}
export function drawArt(k,id,phase,p){
 k.tag('ornament',()=>{topBand(k);bottomBands(k);},{bg:true});
 for(const c of Object.values(k.L)){c.save();c.translate(CONTENT_DX,0);}
 try{scene(k,id,p);}finally{for(const c of Object.values(k.L))c.restore();}
}
function scene(k,id,p){
 if(id===1){
  k.tag('kho',()=>house(k,480,860,.68));
  k.tag('bao trái',()=>{sack(k,210,1080,.95);sack(k,285,1100,.85);});
  k.tag('bao phải',()=>{sack(k,675,1080,.95);sack(k,750,1100,.85);});
  k.tag('chú Tào',()=>person(k,'chuTao',480,1228,.58));
  k.tag('sổ sạch',()=>book(k,200,760,120,100));
 }
 if(id===2){
  k.tag('kho',()=>house(k,230,880,.55));
  k.tag('người gánh',()=>{person(k,'danNonLa',190,1228,.5);sack(k,255,1190,.55);});
  k.tag('sổ ra vào',()=>book(k,520,880,150,120));
  k.tag('sổ trực',()=>book(k,760,880,110,90));
 }
 if(id===3){
  if(p<.48){
   k.tag('người lạ',()=>person(k,'nguoiLa',280,1228,.62));
   k.tag('hai bao',()=>{sack(k,410,1145,.75);sack(k,475,1165,.7);});
   k.tag('trang sổ',()=>book(k,750,880,140,120));
  }else{
   k.tag('chú Tào',()=>person(k,'chuTao',230,1228,.56));
   k.tag('cụ Bá',()=>person(k,'cuBa',740,1228,.56,-1));
   k.tag('sổ sạch',()=>book(k,480,880,170,130));
  }
 }
 if(id===4){
  k.tag('cụ Bá',()=>person(k,'cuBa',170,1228,.54));
  k.tag('điếm canh',()=>guardHut(k,480,880,.68));
  k.tag('anh Tuần',()=>person(k,'anhTuan',600,1228,.52,-1));
  k.tag('người ngoài',()=>person(k,'danNonLa',830,1228,.48));
  k.tag('sổ điếm',()=>book(k,380,980,100,80));
 }
 if(id===5){
  k.tag('sổ nối mã',()=>{
   book(k,280,720,130,100);
   book(k,280,920,130,100);
   book(k,280,1120,130,100);
   thread(k,430,720,430,870,p>.35&&p<.72);
   thread(k,430,920,430,1070,false);
   slip(k,580,720);slip(k,580,920);slip(k,580,1120);
  });
  if(p>.58)k.tag('tay không mặt',()=>k.hand(740,920,22));
 }
 if(id===6){
  if(p<.5){
   k.tag('anh Tuần',()=>person(k,'anhTuan',190,1228,.52));
   k.tag('mảnh giấy',()=>slip(k,330,1000));
   k.tag('người đưa tin',()=>person(k,'camLon',560,1228,.54,-1));
   k.tag('xóm Lụa',()=>house(k,820,880,.38));
  }else{
   k.tag('bà Tơ',()=>person(k,'baTo',230,1228,.56));
   k.tag('mảnh giấy',()=>slip(k,450,980));
   k.tag('sổ so',()=>book(k,700,940,140,120));
  }
 }
 if(id===7){
  k.tag('audit log',()=>node(k,480,780,320,110,true));
  k.tag('sổ nhỏ',()=>book(k,200,780,70,60));
  k.tag('nhãn toả',()=>{
   [180,360,540,720].forEach(x=>node(k,x,1100,140,70,false));
  });
 }
 if(id===8){
  k.tag('service',()=>{node(k,230,820,220,120,false);house(k,230,750,.24);});
  k.tag('mũi tên',()=>arrow(k,360,820,520,820,6));
  k.tag('log',()=>{node(k,700,820,230,120,false);guardHut(k,700,750,.28);});
  k.tag('người ngoài khối',()=>person(k,'danNonLa',230,1220,.46));
 }
 if(id===9){
  k.tag('hash chain',()=>{
   const xs=[165,355,545,735];
   xs.forEach((x,i)=>logBox(k,x,840,140,76,i===1&&p>.42));
   for(let i=0;i<3;i++){
    if(i===1&&p>.48){k.stroke([[xs[i]+72,840],[xs[i]+88,840]],4);k.stroke([[xs[i+1]-88,840],[xs[i+1]-72,840]],4);}
    else arrow(k,xs[i]+72,840,xs[i+1]-72,840,4);
   }
   thread(k,430,770,545,770,p>.48);
  });
 }
 if(id===10){
  k.tag('hash chain',()=>{
   const xs=[165,355,545,735];
   xs.forEach(x=>logBox(k,x,760,136,70,false));
   for(let i=0;i<3;i++)arrow(k,xs[i]+70,760,xs[i+1]-70,760,4);
  });
  k.tag('mốc ngoài',()=>slip(k,200,1040));
  k.tag('mục sau gửi',()=>logBox(k,735,1080,130,70,false,true));
 }
 if(id===11){
  k.tag('mục bị sửa',()=>{
   logBox(k,480,880,220,120,true);
   k.shape(ell(480,880,190,150,32),null,{w:7});
  });
 }
 if(id===12){
  k.tag('thức đêm',()=>{person(k,'nguoiLa',210,1200,.48);lamp(k,300,980);});
  k.tag('máy tính lại',()=>{
   const xs=[560,700,840];
   xs.forEach(x=>logBox(k,x,880,100,70,false));
   for(let i=0;i<2;i++)arrow(k,xs[i]+52,880,xs[i+1]-52,880,4);
  });
  k.tag('mốc Lụa',()=>slip(k,840,1040));
 }
 if(id===13){
  k.tag('điếm canh',()=>guardHut(k,480,840,.7));
  k.tag('anh Tuần',()=>person(k,'anhTuan',300,1228,.54));
  k.tag('người ngoài',()=>person(k,'danNonLa',740,1228,.5));
  k.tag('sổ điếm',()=>book(k,480,1000,100,80));
  k.tag('mảnh Lụa',()=>slip(k,840,880));
 }
 if(id===14){
  k.tag('luỹ tre',()=>fence(k,660,820,90,700,[],2),{bg:true});
  k.tag('người lạ trong',()=>person(k,'nguoiLa',400,1228,.62));
  k.tag('ông Cổng',()=>person(k,'ongCong',180,840,.32));
  k.tag('dân cổng',()=>person(k,'danNonLa',340,840,.28,-1));
  k.tag('cửa kho',()=>house(k,800,900,.36));
 }
}
export function artLabels(id,p){let a=[];const add=(text,x,y,size=36,owner='scene',col,bounds)=>a.push({text,x,y,size,col,owner,bounds});
 if(id===2){add('sổ ra vào',520,1020,32,'sổ ra vào');add('sổ trực',760,1000,32,'sổ trực');}
 if(id===3&&p<.48)add('2 → 1 bao',750,1020,34,'trang sổ');
 if(id===5){add('mã lệch',720,780,36);if(p>.58)add('tính lại',740,1120,32);}
 if(id===6)add('xóm Lụa',p<.5?820:700,p<.5?980:1120,32,p<.5?'xóm Lụa':'sổ so');
 if(id===7){
  add('audit log',480,780,40,'audit log',null,[320,725,640,835]);
  ['ai','làm gì','lúc nào','kết quả'].forEach((s,i)=>add(s,180+i*180,1100,28,'nhãn toả',null,[110+i*180,1065,250+i*180,1135]));
 }
 if(id===8){add('service',230,960,32,'service');add('log',700,960,32,'log');}
 if(id===9){
  ['33e264a2','a2aab424','a9fbc78c','c351df0e'].forEach((s,i)=>add(s,165+i*190,940,26,'hash chain'));
  add(p>.42?'lấy 1 bao':'lấy 2 bao',355,1000,28,'hash chain');
  if(p>.48)add('LỆCH',450,700,34);
 }
 if(id===10){
  add('ĐÚNG',480,660,34);
  add('f16b2c71',735,680,26);
  add('c351df0e',200,1040,26,'mốc ngoài',[152,1018,248,1062]);
  add('LỘ',480,1040,34);
  add('sau lần gửi',735,1180,26,'mục sau gửi');
 }
 if(id===11)add('lộ, không khoá',480,1088,32);
 if(id===12){add('cả đêm',210,700,32,'thức đêm');add('ĐÚNG',700,780,32);}
 if(id===14)add('chỉ hỏi tên',800,1020,28,'cửa kho');
 return a;}
