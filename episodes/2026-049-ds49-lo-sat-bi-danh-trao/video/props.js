// Original episode art. Whole-sheet blocks avoid per-object clipping of thick outlines.
import {ell,q} from './kit.js';
import {CAST} from './cast.js';
import {arrow} from './common.js';

const person=(k,id,x,y,s=1,d=1)=>CAST[id].draw(k,x,y,s,d);
function pot(k,x,y,s=1){const t=ps=>ps.map(([a,b])=>[x+a*s,y+b*s]);k.shape(t([[-28,-100],[28,-100],[24,-75],[48,-35],[35,0],[-35,0],[-48,-35],[-24,-75]]),'R');k.shape(t(ell(0,-100,30,8)),null,{w:4});k.cut('R',t(q([-28,-30],[0,-18],[28,-30])),4);}
function stall(k,x,y,s=1,stock=false,closed=false){
 k.at(x,y,s,1,()=>{k.rect(-165,-230,165,-15,null);k.rect(-160,-25,160,0,'Y');k.rect(-150,-230,-132,-20,'R');k.rect(132,-230,150,-20,'R');
 k.shape([[-185,-230],[-140,-310],[140,-310],[185,-230]],'G',{sharp:true});
 for(let i=0;i<8;i++) k.cut('G',[[-137+i*39,-294],[-165+i*46,-236]],3);
 if(closed){k.rect(-127,-224,127,-30,'Y');for(let j=0;j<8;j++)k.cut('Y',[[-120,-207+j*23],[120,-207+j*23]],4);}
 else {k.rect(-130,-80,130,-65,'R');if(stock)[-80,0,80].forEach(a=>pot(k,a,-85,.52));}
 });
}
function letter(k,x,y,s=1){k.at(x,y,s,1,()=>{k.rect(-110,-65,110,65,null);k.stroke([[-108,-62],[0,15],[108,-62]],5);});}
function book(k,x,y,w=240,h=220){
 k.rect(x-w/2-12,y-h/2+10,x+w/2+12,y+h/2+15,'R');
 k.shape([[x-w/2,y-h/2],[x-12,y-h/2-6],[x,y-h/2+12],[x+12,y-h/2-6],[x+w/2,y-h/2],[x+w/2,y+h/2],[x+12,y+h/2-6],[x,y+h/2+12],[x-12,y+h/2-6],[x-w/2,y+h/2]],null,{sharp:true});
 k.stroke([[x,y-h/2+14],[x,y+h/2+8]],4);
}
function page(k,x,y,w=250,h=180){k.rect(x-w/2-8,y-h/2+9,x+w/2+8,y+h/2+9,'G');k.rect(x-w/2,y-h/2,x+w/2,y+h/2,null);}
function hourglass(k,x,y,s=1,phase=0){k.at(x,y,s,1,()=>{k.rect(-40,-78,40,-65,'R');k.rect(-40,65,40,78,'R');k.shape([[-33,-65],[33,-65],[26,-34],[6,0],[26,34],[33,65],[-33,65],[-26,34],[-6,0],[-26,-34]],null);const d=18+phase*20;k.shape([[-25,-50+d],[25,-50+d],[0,-8]],'Y');k.shape([[-26,59],[26,59],[0,28-phase*12]],'Y');k.stroke([[0,2],[0,26]],3);});}
function cross(k,x,y,r=25){k.shape([[x-r,y-r-6],[x+r+6,y+r],[x+r,y+r+6],[x-r-6,y-r]],'R',{w:2,sharp:true});k.shape([[x+r,y-r-6],[x+r+6,y-r],[x-r,y+r+6],[x-r-6,y+r]],'R',{w:2,sharp:true});}
function house(k,x,y,s=.6){k.at(x,y,s,1,()=>{k.rect(-100,-140,100,0,null);k.rect(-20,-90,20,0,'R');k.shape([[-130,-140],[0,-230],[130,-140]],'G',{sharp:true});k.stroke([[-70,-100],[-40,-100],[-40,-60],[-70,-60],[-70,-100]],4);});}
function ground(k){k.stroke([[80,1235],[890,1235]],6);for(let i=0;i<13;i++)k.stroke([[95+i*60,1254],[125+i*60,1254]],3);}
function node(k,x,y,w=390,h=105,accent=false){k.rect(x-w/2,y-h/2,x+w/2,y+h/2,accent?'R':'G');k.rect(x-w/2+10,y-h/2+10,x+w/2-10,y+h/2-10,null,{w:3});}
function check(k,x,y){k.stroke([[x-20,y],[x-4,y+18],[x+26,y-23]],7);}

// Lô sắt: thỏi buộc lạt. dull = sắt kém (không tô vàng).
function lot(k,x,y,s=1,dull=false){
 k.at(x,y,s,1,()=>{
  k.rect(-38,-22,38,22,dull?null:'Y',{w:6});
  k.stroke([[-28,-22],[-20,22]],4);k.stroke([[20,-22],[28,22]],4);
  k.stroke([[-16,-8],[16,-8]],3);
 });
}
// Dao: cán vàng, lưỡi giấy; broken = gãy ngang.
function knife(k,x,y,s=1,broken=true,rot=0){
 k.at(x,y,s,1,()=>{
  const c=Math.cos(rot),sn=Math.sin(rot);
  const p=(a,b)=>[a*c-b*sn,a*sn+b*c];
  k.shape([p(-52,-10),p(-8,-10),p(-8,10),p(-52,10)],'Y',{w:4,sharp:true});
  if(broken){
   k.shape([p(-6,-8),p(28,-4),p(26,6),p(-6,8)],null,{w:4,sharp:true});
   k.shape([p(38,-6),p(78,0),p(36,8)],null,{w:4,sharp:true});
  }else k.shape([p(-6,-8),p(86,0),p(-6,8)],null,{w:4,sharp:true});
 });
}
function knives(k,x,y,n=6){
 for(let i=0;i<n;i++)knife(k,x-70+i*28,y-8+(i%2)*14,.85,true,(-.18+i*.07));
}
// Lò nấu sắt ở xa: khối lò + khói. Không gắn xóm.
function kiln(k,x,y,s=1,p=0){
 k.at(x,y,s,1,()=>{
  k.shape([[-70,0],[-58,-110],[58,-110],[70,0]],'K',{w:6,sharp:true});
  k.rect(-28,-150,28,-110,'R',{w:4});
  k.rect(-18,-70,18,0,null,{w:3});
  const sw=[0,8,-6][Math.floor(p*3)%3];
  for(let i=0;i<3;i++)k.stroke(q([ -10+i*10,-158],[sw-6+i*8,-200],[4+i*6,-236]),4);
 });
}
function boat(k,x,y,s=1){
 k.at(x,y,s,1,()=>{
  k.shape([[-90,10],[-70,-18],[70,-18],[90,10],[60,28],[-60,28]],'G',{w:5,sharp:true});
  k.stroke([[0,-18],[0,-70]],5);k.shape([[0,-88],[-22,-54],[22,-54]],'R',{w:4,sharp:true});
 });
}
// Dấu đỏ của lò: vòng tròn + hình đe nhỏ. Khác con ấn mái đình.
function loSeal(k,x,y,s=1){
 k.at(x,y,s,1,()=>{
  k.shape(ell(0,0,28,28,16),'R',{w:4});
  k.shape([[-14,4],[16,4],[22,-4],[8,10],[-4,10],[-2,20],[-16,20],[-12,10]],null,{w:3,sharp:true});
 });
}
function hashLines(k,x,y,n=3,w=140){
 for(let i=0;i<n;i++){
  k.stroke([[x-w/2,y+i*16],[x+w/2-24,y+i*16]],4);
  k.stroke([[x+w/2-18,y-4+i*16],[x+w/2,y+4+i*16]],3);
  k.stroke([[x+w/2-18,y+4+i*16],[x+w/2,y-4+i*16]],3);
 }
}
function poleLoad(k,x,y,s=1){
 k.rect(x-110*s,y-8*s,x+110*s,y,null,{w:4});
 lot(k,x-90*s,y+22*s,s*.7);lot(k,x+90*s,y+22*s,s*.7);
}
function brushHand(k,x,y,s=1){
 k.at(x,y,s,1,()=>{
  k.shape(ell(0,20,22,16,10),null,{w:5});
  k.shape([[8,-8],[18,-70],[8,-74],[0,-12]],'Y',{w:4,sharp:true});
  k.shape([[14,-70],[28,-78],[22,-64]],'K',{w:3,sharp:true});
 });
}

export {person,pot,stall,letter,book,page,hourglass,cross,house,ground,node,check,lot,knife,knives,kiln,boat,loSeal,hashLines,poleLoad,brushHand,arrow};
