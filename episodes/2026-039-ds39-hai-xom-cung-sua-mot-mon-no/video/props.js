// Original episode art. Whole-sheet blocks avoid per-object clipping of thick outlines.
import {ell,q} from './kit.js';
import {CAST,drawCourier} from './cast.js';
import {topBand,bottomBands,cloud,sun,arrow} from './common.js';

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

export {person,pot,stall,letter,book,page,hourglass,cross,house,ground,node};
