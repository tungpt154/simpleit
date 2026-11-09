// Original ds47 art: đình pillar, key chest, keys, locks, books, guild marks.
import {ell,q} from './kit.js';
import {CAST} from './cast.js';

const person=(k,id,x,y,s=1,d=1)=>CAST[id].draw(k,x,y,s,d);

function marks(k,x=0,y=0,s=1,faded=false){
 const w=faded?3:5;
 [[-18,-40,-6,-28],[8,-36,22,-22],[-16,-8,4,6],[10,-4,24,10],[-14,18,6,32],[12,22,26,36]].forEach(([a,b,c,d])=>k.stroke([[x+a*s,y+b*s],[x+c*s,y+d*s]],w));
}
function pillar(k,x,y,s=1,{carved=true,faded=false,plain=false}={}){
 k.at(x,y,s,1,()=>{
  k.rect(-42,-300,42,0,'R',{w:7});
  k.shape([[-56,-300],[0,-350],[56,-300]],'Y',{sharp:true});
  k.rect(-18,-8,18,10,null,{w:4});
  if(carved&&!plain){
   const w=faded?3:5;
   [[-16,-190,-4,-170],[8,-186,20,-168],[-14,-150,2,-132],[10,-146,22,-128],[-12,-112,6,-94],[10,-108,22,-90]].forEach(([a,b,c,d])=>k.stroke([[a,b],[c,d]],w));
  }
 });
}
function key(k,x,y,s=1,col='Y',rot=0){
 k.at(x,y,s,1,()=>{
  const c=Math.cos(rot),sn=Math.sin(rot);
  const R=pts=>pts.map(([a,b])=>[a*c-b*sn,a*sn+b*c]);
  k.shape(R(ell(-36,0,18,18,12)),col,{w:5});
  k.shape(R(ell(-36,0,7,7,10)),null,{w:3});
  k.shape(R([[-20,-6],[48,-6],[48,6],[-20,6]]),col,{w:5,sharp:true});
  k.shape(R([[28,6],[38,6],[38,22],[28,22]]),col,{w:4,sharp:true});
  k.shape(R([[40,6],[48,6],[48,16],[40,16]]),col,{w:4,sharp:true});
 });
}
function ribbon(k,x,y,s=1,col='R'){
 k.at(x,y,s,1,()=>{k.shape([[-8,0],[8,0],[4,28],[-4,28]],col,{w:3,sharp:true});});
}
function chest(k,x,y,s=1){
 k.at(x,y,s,1,()=>{
  k.rect(-70,-78,70,0,null,{w:7});
  k.rect(-70,-78,-52,0,'K',{w:4});k.rect(52,-78,70,0,'K',{w:4});
  k.shape([[-78,-78],[78,-78],[66,-118],[-66,-118]],'Y',{sharp:true});
  k.rect(-12,-88,12,-64,'R',{w:4});
 });
}
function lock(k,x,y,s=1,col='K'){
 k.at(x,y,s,1,()=>{
  k.shape(ell(0,-22,16,16,12),null,{w:5});
  k.rect(-18,-18,18,18,col,{w:5});
  k.shape(ell(0,0,4,4,8),null,{w:3});
 });
}
function book(k,x,y,w=160,h=140){
 k.rect(x-w/2-10,y-h/2+8,x+w/2+10,y+h/2+12,'R');
 k.shape([[x-w/2,y-h/2],[x-10,y-h/2-5],[x,y-h/2+10],[x+10,y-h/2-5],[x+w/2,y-h/2],[x+w/2,y+h/2],[x+10,y+h/2-5],[x,y+h/2+10],[x-10,y+h/2-5],[x-w/2,y+h/2]],null,{sharp:true});
 k.stroke([[x,y-h/2+12],[x,y+h/2+6]],4);
}
function page(k,x,y,w=200,h=160){k.rect(x-w/2-6,y-h/2+8,x+w/2+6,y+h/2+8,'G');k.rect(x-w/2,y-h/2,x+w/2,y+h/2,null);}
function house(k,x,y,s=.6){k.at(x,y,s,1,()=>{k.rect(-100,-140,100,0,null);k.rect(-20,-90,20,0,'R');k.shape([[-130,-140],[0,-230],[130,-140]],'G',{sharp:true});k.stroke([[-70,-100],[-40,-100],[-40,-60],[-70,-60],[-70,-100]],4);});}
function node(k,x,y,w=300,h=100,accent=false){k.rect(x-w/2,y-h/2,x+w/2,y+h/2,accent?'R':'G');k.rect(x-w/2+10,y-h/2+10,x+w/2-10,y+h/2-10,null,{w:3});}
function card(k,x,y,s=1){k.at(x,y,s,1,()=>{k.rect(-30,-48,30,48,'Y',{w:5});k.shape(ell(0,-26,6,6),null,{w:3});k.stroke([[-16,-4],[16,-4]],4);});}
function eye(k,x,y,s=1){k.at(x,y,s,1,()=>{k.shape(ell(0,0,16,10,12),null,{w:4});k.dot('K',0,0,4);});}
function sack(k,x,y,s=1,empty=false){
 k.at(x,y,s,1,()=>{
  const top=empty?-40:-70;
  k.shape([[-36,0],[36,0],[28,top],[-28,top]],'Y',{w:5});
  k.shape([[-16,top-12],[16,top-12],[20,top],[-20,top]],'R',{w:4});
  if(empty)k.stroke([[-20,-8],[20,-8]],3);
 });
}
function leaf(k,x,y,s=1,col='G'){k.at(x,y,s,1,()=>{k.shape([[0,-40],[22,8],[0,36],[-22,8]],col,{w:4});k.stroke([[0,-36],[0,32]],3);});}
function wheel(k,x,y,s=1){k.at(x,y,s,1,()=>{k.shape(ell(0,0,28,28,14),null,{w:5});k.stroke([[-22,0],[22,0]],4);k.stroke([[0,-22],[0,22]],4);});}
function pot(k,x,y,s=1){k.at(x,y,s,1,()=>{k.shape([[-22,-70],[22,-70],[18,-50],[36,-20],[26,0],[-26,0],[-36,-20],[-18,-50]],'R');k.shape(ell(0,-70,24,6),null,{w:3});});}
function anvil(k,x,y,s=1){k.at(x,y,s,1,()=>{k.rect(-28,-18,28,8,'K',{w:4});k.shape([[-40,-18],[40,-18],[28,-36],[-28,-36]],'K',{sharp:true});k.rect(-10,8,10,28,null,{w:4});});}
function smoke(k,x,y,s=1,p=0){k.at(x,y,s,1,()=>{const sw=[0,8,-6][Math.floor(p*8)%3];k.shape(ell(-4+sw,-28,16,22,10),'G',{w:4});k.shape(ell(6-sw,-50,12,16,10),'G',{w:3});});}
function bubble(k,x,y,s=1){k.at(x,y,s,1,()=>{k.shape(ell(0,-8,28,20,14),null,{w:4});k.shape(ell(-6,16,6,5,8),null,{w:3});k.stroke([[-10,-16],[4,-4]],3);k.stroke([[6,-18],[16,-6]],3);});}
function cross(k,x,y,r=22){k.shape([[x-r,y-r-5],[x+r+5,y+r],[x+r,y+r+5],[x-r-5,y-r]],'R',{w:2,sharp:true});k.shape([[x+r,y-r-5],[x+r+5,y-r],[x-r,y+r+5],[x-r-5,y+r]],'R',{w:2,sharp:true});}
function fence(k,x,y,w=220,h=90){k.rect(x-w/2,y-h/2,x+w/2,y+h/2,null,{w:5});k.rect(x-w/2+14,y-h/2+14,x+w/2-14,y+h/2-14,null,{w:3});}
function gear(k,x,y,s=1){
 k.at(x,y,s,1,()=>{
  for(let i=0;i<8;i++){const a=i*Math.PI/4;k.rect(-8+Math.cos(a)*28,-14+Math.sin(a)*28,8+Math.cos(a)*28,14+Math.sin(a)*28,'G',{w:3});}
  k.shape(ell(0,0,22,22,14),'G',{w:5});k.shape(ell(0,0,8,8,10),null,{w:3});
 });
}
function fileBox(k,x,y,w=150,h=110){k.rect(x-w/2,y-h/2,x+w/2,y+h/2,null,{w:5});k.stroke([[x-w/2+16,y-h/2+28],[x+w/2-16,y-h/2+28]],4);}
function bang(k,x,y,s=1){k.at(x,y,s,1,()=>{k.stroke([[-6,-22],[0,-4],[8,-26]],5);k.stroke([[-16,-8],[-2,4],[4,-12]],4);k.dot('K',0,10,4);});}

export {person,marks,pillar,key,ribbon,chest,lock,book,page,house,node,card,eye,sack,leaf,wheel,pot,anvil,smoke,bubble,cross,fence,gear,fileBox,bang};
