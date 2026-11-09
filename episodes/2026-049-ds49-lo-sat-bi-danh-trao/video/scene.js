import {CONTENT_DX} from './layout.js';
import {CAST} from './cast.js';
import {topBand,bottomBands,arrow} from './common.js';
import {house,page,book,cross,node,lot,knives,kiln,boat,loSeal,hashLines,poleLoad,stall,check} from './props.js';
export const PH=Object.fromEntries(Array.from({length:16},(_,i)=>[i+1,25]));
export const BACK=[7,8,9,10,11,12,13,14];
const person=(k,id,x,y,s=.7,d=1)=>CAST[id].draw(k,x,y,s,d);

export function drawArt(k,id,phase,p){
 k.tag('ornament',()=>{topBand(k);bottomBands(k);},{bg:true});
 for(const c of Object.values(k.L)){c.save();c.translate(CONTENT_DX,0);}
 try{scene(k,id,p);}finally{for(const c of Object.values(k.L))c.restore();}
}

function scene(k,id,p){
 if(id===1){
  k.tag('knives',()=>knives(k,250,920,6));
  k.tag('lots',()=>{for(let i=0;i<3;i++)lot(k,700,800+i*90,.75);});
  k.tag('bacThiet',()=>person(k,'bacThiet',420,1220,.55));
 }
 if(id===2){
  k.tag('kiln',()=>kiln(k,170,1020,.55,p));
  k.tag('load',()=>poleLoad(k,370,1040,.55));
  k.tag('boat',()=>boat(k,540,1040,.42));
  k.tag('stall',()=>stall(k,700,1100,.32));
  k.tag('forge',()=>house(k,850,1040,.32));
 }
 if(id===3){
  k.tag('boat',()=>boat(k,230,900,.42));
  k.tag('lotGood',()=>lot(k,180,1040,.7));
  k.tag('lotBad',()=>lot(k,320,1040,.7,true));
  k.tag('forge',()=>house(k,720,900,.42));
  k.tag('return',()=>knives(k,700,1100,5));
 }
 if(id===4){
  k.tag('page',()=>{page(k,250,880,190,160);hashLines(k,250,830,3,130);loSeal(k,300,940,.65);});
  k.tag('lot',()=>lot(k,250,1140,.65));
  k.tag('fake',()=>{page(k,700,800,160,130);loSeal(k,700,780,.5);cross(k,700,780,22);});
  k.tag('board',()=>{k.rect(630,1020,790,1160,null);loSeal(k,710,1090,.45);});
 }
 if(id===5){
  k.tag('unsigned',()=>{page(k,240,900,180,150);hashLines(k,240,850,3,120);lot(k,240,1140,.6);});
  k.tag('ledger',()=>{book(k,700,940,180,150);k.stroke([[640,900],[760,900]],4);k.stroke([[640,950],[760,950]],4);});
 }
 if(id===6){
  k.tag('scribe',()=>{book(k,230,900,150,130);person(k,'danNonLa',230,1220,.5);});
  k.tag('test',()=>{lot(k,680,880,.65);loSeal(k,750,840,.42);person(k,'bacThiet',730,1220,.5,-1);});
 }
 if(id===7){
  k.tag('chain',()=>{
   const ys=[720,850,980,1110,1240];
   ys.forEach(y=>node(k,480,y,260,70,false));
   for(let i=0;i<4;i++){
    arrow(k,480,ys[i]+35,480,ys[i+1]-35,5);
    k.shape([[474,ys[i]+40],[486,ys[i]+40],[486,ys[i]+52],[474,ys[i]+52]],'R',{w:2,sharp:true});
   }
   node(k,200,1240,120,58,false);
   arrow(k,260,1240,350,1240,4);
  });
 }
 if(id===8){
  k.tag('orig',()=>page(k,250,740,170,90));
  k.tag('changed',()=>page(k,710,740,170,90));
  k.tag('swap',()=>{
   node(k,250,1080,140,58,false);
   node(k,480,1080,100,58,false);
   node(k,710,1080,140,58,false);
   arrow(k,320,1080,430,1080,5);
   cross(k,480,1080,16);
  });
 }
 if(id===9){
  k.tag('signed',()=>{page(k,480,820,240,140);hashLines(k,470,780,2,160);loSeal(k,560,860,.6);});
  k.tag('trust',()=>{k.rect(190,1080,370,1200,'G');check(k,280,1140);});
  k.tag('fakeKey',()=>{k.rect(570,1080,770,1200,null);cross(k,670,1140,20);});
 }
 if(id===10){
  k.tag('pin',()=>k.rect(220,760,740,900,null));
  k.tag('reject',()=>{
   node(k,280,1140,160,70,false);
   node(k,680,1140,160,70,false);
   cross(k,680,1140,20);
   arrow(k,360,1140,600,1140,6);
  });
 }
 if(id===11){
  k.tag('sbom',()=>{
   node(k,480,900,360,200,true);
   k.stroke([[330,840],[630,840]],3);
   k.stroke([[330,910],[630,910]],3);
   k.stroke([[330,980],[630,980]],3);
  });
  k.tag('book',()=>book(k,200,1160,110,80));
 }
 if(id===12){
  k.tag('cost',()=>{
   node(k,300,900,230,150,true);
   k.stroke([[210,850],[390,850]],3);
   k.stroke([[210,910],[390,910]],3);
   node(k,720,900,170,90,false);
   arrow(k,415,900,635,900,6);
  });
 }
 if(id===13){
  k.tag('file',()=>node(k,280,900,210,130,false));
  k.tag('dot',()=>k.shape([[336,900],[352,900],[352,916],[336,916]],'R',{w:2,sharp:true}));
  k.tag('lot',()=>{lot(k,700,860,.58);loSeal(k,770,820,.38);});
  k.tag('bacThiet',()=>person(k,'bacThiet',720,1220,.46,-1));
 }
 if(id===14){
  k.tag('tree',()=>{
   node(k,480,760,210,66,false);
   node(k,280,980,150,60,false);
   node(k,680,980,150,60,false);
   node(k,480,1190,190,66,false);
   arrow(k,420,793,330,950,5);
   arrow(k,540,793,630,950,5);
   arrow(k,340,1010,430,1157,5);
  });
 }
 if(id===15){
  k.tag('forge',()=>house(k,560,900,.6));
  k.tag('page',()=>{page(k,430,1080,120,90);loSeal(k,470,1088,.4);});
  k.tag('book',()=>book(k,720,1080,120,90));
  k.tag('bacThiet',()=>person(k,'bacThiet',170,1220,.46));
 }
 if(id===16){
  k.tag('night',()=>k.rect(220,760,740,1200,'K'));
  k.tag('sheet',()=>k.rect(260,800,700,1160,null));
  k.tag('book',()=>book(k,480,940,190,140));
 }
}

export function artLabels(id){
 const a=[];const add=(text,x,y,size=34,owner='scene',col)=>a.push({text,x,y,size,col,owner});
 if(id===2){['lò','buôn','đò','chợ','rèn'].forEach((s,i)=>add(s,170+i*170,1190,32));}
 if(id===7){
  ['mã nguồn','build','đóng gói','phân phối','app'].forEach((s,i)=>add(s,480,720+i*130,30,'chain'));
  add('dep',200,1240,28,'chain');
 }
 if(id===8){add('gốc',250,740,30,'orig');add('sửa',710,740,30,'changed');}
 if(id===10){add('thu-vien == 1.2',480,800,32,'pin');add('hash: ••••',480,860,32,'pin');}
 if(id===11){
  add('A ← X 1.2',480,840,32,'sbom');
  add('B ← Y',480,910,32,'sbom');
  add('C ← X 1.2',480,980,32,'sbom');
 }
 if(id===14){add('X',480,760,32,'tree');add('P',280,980,30,'tree');add('Q',680,980,30,'tree');add('?',480,1190,32,'tree');}
 return a;
}
