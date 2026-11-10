// ds49 props (shared helpers from ds47 kept; new ds49 props at the end): everything is drawn with the kit (no lettering except what main.js sets as text on the print).
// Colour rules: front sheets use red/yellow/teal freely; on the BACK sheet (beats 9-15) the only red is the secrets-manager node.
// The carved motif is a decorative row of four abstract glyphs (lozenge, zigzag, scroll, three beads). It is NOT lettering, digits or a code.
import {ell,q,bumpy,LW,LT} from './kit.js';
import {CAST} from './cast.js';

export const put=(k,who,cx,by,s,dir=1,opt={})=>{k.opt=opt;CAST[who].draw(k,cx,by,s,dir);k.opt={};};
const rotP=(pts,a)=>a?pts.map(([x,y])=>[x*Math.cos(a)-y*Math.sin(a),x*Math.sin(a)+y*Math.cos(a)]):pts;
export const PH_=k=>k.P;

// ───────── carved motif ─────────
const GLYPH=[
 u=>[[[0,-1],[1,0],[0,1],[-1,0],[0,-1]],[[0,-.42],[.42,0],[0,.42],[-.42,0],[0,-.42]]],
 u=>[ell(0,0,.42,.42,10),...Array.from({length:8},(_,i)=>{const a=i*Math.PI/4;return [[Math.cos(a)*.62,Math.sin(a)*.62],[Math.cos(a)*1,Math.sin(a)*1]];})],
 u=>[Array.from({length:22},(_,j)=>{const a=j/22*Math.PI*3.2,r=(1-j/26)*.95;return [Math.cos(a)*r,Math.sin(a)*r];})],
 u=>[ell(-.55,.35,.26,.26,8),ell(.55,.35,.26,.26,8),ell(0,-.5,.26,.26,8)]
];
// one glyph; mode 'ink' = black line on paper, 'cut' = white line carved out of colour block `col`
export function glyph(k,i,x,y,r,mode='ink',col='R',w=3.4){
 GLYPH[i%4]().forEach(poly=>{const pts=poly.map(([a,b])=>[x+a*r,y+b*r]);if(mode==='cut')k.cut(col,pts,w);else k.stroke(pts,w);});
}
// horizontal strip of the four glyphs, centred at (cx, cy), total width w
export function motifStrip(k,cx,cy,w,mode='ink',col='R',reps=1,wd=3.4){
 const n=4*reps,pitch=w/n,r=Math.min(pitch*.36,24);
 for(let i=0;i<n;i++)glyph(k,i,cx-w/2+pitch*(i+.5),cy,r,mode,col,wd);
}
// vertical column of the same glyphs; glyphs above y>=planeY only (planeY = null: all)
export function motifColumn(k,cx,y0,y1,r,reps=2,col='R',planeY=null,shown=999,rev=false){
 const n=4*reps,pitch=(y1-y0)/n;
 for(let i=0;i<n;i++){if(rev?(i<n-shown):(i>=shown))continue;const y=y0+pitch*(i+.5);if(planeY!==null&&y<planeY)continue;glyph(k,i,cx,y,Math.min(r,pitch*.38),'cut',col,4);}
}

// ───────── the carved pillar (cột đình): red shaft, stone base, yellow capital. fade: 0..1 planing progress (glyphs above the plane are gone) ─────────
export function cot(k,cx,top,base,{w=150,motif=1,fade=0,reps=2,shown=999,rev=false}={}){
 const {shape,rect,cut,stroke}=k;
 shape([[cx-w*.72,base],[cx+w*.72,base],[cx+w*.64,base-34],[cx-w*.64,base-34]],null,{w:LW,sharp:true});
 stroke([[cx-w*.56,base-17],[cx+w*.56,base-17]],LT-1);
 shape([[cx-w/2,base-34],[cx+w/2,base-34],[cx+w/2-4,top+44],[cx-w/2+4,top+44]],'R',{w:LW,sharp:true});
 cut('R',[[cx-w*.38,base-52],[cx-w*.36,top+66]],2.2);cut('R',[[cx+w*.4,base-52],[cx+w*.38,top+66]],2.2);
 shape([[cx-w*.62,top+44],[cx+w*.62,top+44],[cx+w*.56,top],[cx-w*.56,top]],'Y',{w:LW,sharp:true});
 cut('Y',[[cx-w*.46,top+22],[cx+w*.46,top+22]],3);
 if(motif){const y0=top+80,y1=base-70;motifColumn(k,cx,y0,y1,Math.min(w*.22,30),reps,'R',fade>0?y0+(y1-y0)*fade:null,shown,rev);}
}

// ───────── pictograms of the four phường (local, centre x,y, size ≈ 76) ─────────
export function icoPhuong(k,i,x,y,s=1,mono=false){
 k.at(x,y,s,1,()=>{
  const {shape,stroke,cut,dot}=k;
  if(i===0){shape([[-30,26],[-14,-4],[12,2],[26,26]],'K',{w:LT+1});shape([[-8,-6],[6,-36],[12,-8]],mono?null:'R',{w:LT,sharp:true});shape([[6,-4],[18,-24],[22,2]],mono?null:'Y',{w:LT,sharp:true});}
  if(i===1){shape([[-36,-12],[30,-12],[44,-2],[10,6],[16,28],[-16,28],[-10,6],[-36,6]],'K',{w:LT+1,sharp:true});cut('K',[[-24,-6],[24,-6]],2.4);}
  if(i===2){shape(ell(0,2,32,28,14),mono?null:'R',{w:LT+1});shape(ell(0,-24,34,9,12),null,{w:LT});cut(mono?'G':'R',q([-22,6],[0,18],[22,6],6),3);}
  if(i===3){shape(ell(0,0,34,34,16),null,{w:LT+2});for(let a=0;a<8;a++)stroke([[0,0],[Math.cos(a*Math.PI/4)*32,Math.sin(a*Math.PI/4)*32]],LT-1.2);shape(ell(0,0,8,8,8),'K',{w:LT-1});}
 });
}
// the three gian: 0 gạo, 1 than, 2 sắt
export function icoGian(k,i,x,y,s=1,mono=false){
 k.at(x,y,s,1,()=>{const {shape,stroke,cut}=k;
  if(i===0){shape([[-26,22],[-30,-6],[-16,-22],[16,-22],[30,-6],[26,22]],mono?null:'Y',{w:LT+1});shape([[-12,-22],[-16,-34],[16,-34],[12,-22]],null,{w:LT,sharp:true});if(!mono)cut('Y',[[-16,0],[16,0]],2.4);else stroke([[-16,0],[16,0]],LT-1);}
  if(i===1){shape([[-30,22],[-18,-4],[6,0],[14,-12],[30,22]],'K',{w:LT+1});cut('K',[[-10,10],[6,10]],2.2);}
  if(i===2){shape([[-30,-4],[24,-4],[34,8],[-20,8]],null,{w:LT+1,sharp:true});shape([[-34,10],[20,10],[30,22],[-24,22]],null,{w:LT+1,sharp:true});cut('G',[[-20,2],[10,2]],2);}
  if(i===3){shape(ell(0,0,26,26,14),null,{w:LT+2});for(let a=0;a<6;a++)stroke([[0,0],[Math.cos(a*Math.PI/3)*24,Math.sin(a*Math.PI/3)*24]],LT-1.2);shape(ell(0,0,7,7,8),'K',{w:LT-1});}
 });
}

// ───────── a rice sack (bao gạo), as in ds27 ─────────
export function sack(k,cx,by,s=1){
 k.at(cx,by,s,1,()=>{
  k.shape([[-46,0],[-54,-46],[-46,-84],[-20,-98],[20,-98],[46,-84],[54,-46],[46,0]],null,{w:LT+3});
  k.shape([[-15,-98],[-19,-116],[19,-116],[15,-98]],null,{w:LT+1.5,sharp:true});
  k.shape([[-19,-116],[-34,-140],[-8,-124]],null,{w:LT+1,sharp:true});k.shape([[19,-116],[34,-140],[8,-124]],null,{w:LT+1,sharp:true});
  k.shape([[-21,-112],[21,-112],[21,-102],[-21,-102]],'R',{w:LT-1,sharp:true});
  [-30,-52,-74].forEach(y=>k.stroke([[-46,y],[46,y]],LT-1.4));
  k.stroke(q([0,-96],[4,-50],[0,-4],6),LT);
 });
}
export function coalSack(k,cx,by,s=1){
 k.at(cx,by,s,1,()=>{k.shape([[-44,0],[-52,-44],[-40,-84],[40,-84],[52,-44],[44,0]],'K',{w:LT+2});k.shape([[-40,-84],[-30,-106],[30,-106],[40,-84]],'K',{w:LT+1,sharp:true});k.cut('K',[[-30,-50],[30,-50]],2.6);k.cut('K',[[-30,-26],[30,-26]],2.6);});
}
export function anvil(k,cx,by,s=1){
 k.at(cx,by,s,1,()=>{k.shape([[-50,-62],[40,-62],[62,-46],[18,-36],[26,-8],[-26,-8],[-18,-36],[-50,-36]],'K',{w:LT+2,sharp:true});k.cut('K',[[-36,-52],[36,-52]],3);k.shape([[-34,-8],[34,-8],[34,0],[-34,0]],'Y',{w:LT,sharp:true});});
}
export function potStack(k,cx,by,s=1){
 const pot=(x,y,r)=>{k.at(x,y,s*r,1,()=>{k.shape([[-28,-100],[28,-100],[24,-75],[48,-35],[35,0],[-35,0],[-48,-35],[-24,-75]],'R');k.shape(ell(0,-100,30,8),null,{w:4});k.cut('R',q([-28,-30],[0,-18],[28,-30]),4);});};
 pot(cx-34*s,by,.62);pot(cx+34*s,by,.62);pot(cx,by-58*s,.62);
}
export function wheel(k,cx,by,s=1){
 k.at(cx,by,s,1,()=>{k.shape(ell(0,-52,52,52,18),null,{w:LT+3});k.shape(ell(0,-52,40,40,16),null,{w:LT});for(let a=0;a<8;a++)k.stroke([[0,-52],[Math.cos(a*Math.PI/4)*40,-52+Math.sin(a*Math.PI/4)*40]],LT-1);k.shape(ell(0,-52,10,10,8),'Y',{w:LT});});
}

// ───────── thẻ bài (ds27 look): teal tag, hole, red cord ─────────
export function theBai(k,cx,cy,s=1,rot=0,mono=false){
 const R=p=>rotP(p,rot);
 k.at(cx,cy,s,1,()=>{
  k.shape(R([[-46,-72],[46,-72],[46,72],[-46,72]]),'G',{w:LW,sharp:true});
  k.shape(ell(...R([[0,-50]])[0],11,11,10),null,{w:LT+1});
  k.stroke(R(q([0,-61],[6,-86],[28,-96],6)),LT+2);k.shape(R([[22,-100],[32,-100],[34,-124],[18,-124]]),mono?'K':'R',{w:LT,sharp:true});
  [-12,12,36,58].forEach((y,i)=>k.cut('G',R([[-26,y],[26-(i===3?14:0),y]]),4.4));
 });
}

// ───────── the key chest (hòm giữ chìa) ─────────
export function hom(k,cx,by,s=1,{mono=false}={}){
 k.at(cx,by,s,1,()=>{
  const {shape,rect,cut,stroke,dot}=k;
  rect(-100,-84,100,0,mono?null:'Y',{w:LW});
  for(let i=1;i<5;i++)cut(mono?'G':'Y',[[-100+i*40,-80],[-100+i*40,-4]],2.4);
  shape([[-110,-84],[-96,-132],[96,-132],[110,-84]],mono?'G':'R',{w:LW,sharp:true});
  cut(mono?'G':'R',[[-80,-116],[80,-116]],3);
  [-62,62].forEach(x=>rect(x-8,-132,x+8,0,'K',{w:LT,sharp:true}));
  rect(-20,-104,20,-52,null,{w:LT+2});dot('K',0,-84,6);stroke([[0,-82],[0,-66]],LT+1);
 });
}

// ───────── the key with a coloured ribbon (chìa buộc dải vải). v: 0 yellow+stripes, 1 teal+dots, 2 black+lozenges, 3 paper+black border ─────────
export function chia(k,cx,cy,s=1,rot=0,v=3,{x=false,fresh=false}={}){
 const R=p=>rotP(p,rot);
 k.at(cx,cy,s,1,()=>{
  const fill=[ 'Y','G','K',null][v];
  k.shape(ell(...R([[-44,0]])[0],28,28,18),null,{w:LW});
  k.shape(ell(...R([[-44,0]])[0],10,10,10),null,{w:LT});
  k.shape(R([[-16,-7],[74,-7],[74,7],[-16,7]]),null,{w:LT+2,sharp:true});
  k.shape(R([[44,7],[56,7],[56,30],[44,30]]),null,{w:LT+1,sharp:true});
  k.shape(R([[62,7],[74,7],[74,24],[62,24]]),null,{w:LT+1,sharp:true});
  // ribbon hanging from the ring (small tassel, not a long scroll)
  const rb=R([[-58,26],[-30,26],[-28,82],[-44,68],[-60,82]]);
  k.shape(rb,fill,{w:v===3?LT+2:LT+1,sharp:true});
  if(v===0)[40,54,68].forEach(y=>k.cut('Y',R([[-56,y],[-30,y]]),3));
  if(v===1)[[-50,44],[-38,44],[-44,58],[-50,70],[-38,70]].forEach(([a,b])=>k.cutDot('G',...R([[a,b]])[0],3.2));
  if(v===2){k.cut('K',R([[-44,38],[-36,50],[-44,62],[-52,50],[-44,38]]),2.6);}
  if(v===3){k.stroke(R([[-52,38],[-36,38]]),LT-1);k.stroke(R([[-52,50],[-36,50]]),LT-1);}
  if(x)k.stroke(R([[-70,-36],[92,42]]),LT+2.4,{taper:[.05,.05]});
 });
}

// ───────── padlocks and the three-gian store ─────────
export function lockI(k,cx,cy,s=1,{open=false}={}){
 k.at(cx,cy,s,1,()=>{
  if(open)k.stroke(q([8,-14],[8,-60],[30,-60],6).concat(q([30,-60],[48,-60],[48,-34],6)),LT+4);
  else k.stroke(q([-18,-14],[-18,-56],[0,-56],6).concat(q([0,-56],[18,-56],[18,-14],6)),LT+4);
  k.shape([[-30,-16],[30,-16],[30,32],[-30,32]],null,{w:LW-1,sharp:true});
  k.dot('K',0,8,5);k.stroke([[0,10],[0,22]],LT+1);
 });
}
// kho with three gian. locks: 'same' = one identical padlock on each door. Local width ≈ 740, height ≈ 340 at s = 1
export function kho3(k,cx,by,s=1,{locks='none',wall='G',code=false}={}){
 k.at(cx,by,s,1,()=>{
  const {rect,shape,cut,stroke}=k;
  rect(-310,-250,310,0,wall,{w:LW});
  if(wall)for(let i=0;i<19;i++)cut(wall,[[-296+i*32,-244],[-296+i*32,-6]],2.4);
  shape([[-376,-244],[-304,-352],[304,-352],[376,-244],[346,-228],[-346,-228]],'R',{w:LW,sharp:true});
  for(let r=0;r<3;r++)for(let i=0;i<14;i++){const x=-300+i*46+(r%2)*23;cut('R',q([x-15,-296+r*17],[x,-308+r*17],[x+15,-296+r*17],4),2.4);}
  rect(-386,-366,386,-352,'K',{w:LT});
  [-205,0,205].forEach((x,i)=>{
   rect(x-76,-170,x+76,0,'Y',{w:LW-1});
   for(let j=1;j<4;j++)cut('Y',[[x-76+j*38,-164],[x-76+j*38,-6]],2.4);
   k.shape(ell(x,-208,34,34,14),null,{w:LT+2});
  });
  rect(-324,-4,324,10,'K',{w:LT});
 });
 // emblems and locks are drawn with their own scale after the body (emblem = what is in the gian)
 [-205,0,205].forEach((x,i)=>{
  icoGian(k,i,cx+x*s,by-208*s,s*.62);
  if(locks==='same')lockI(k,cx+x*s,by-92*s,s*1.0);
  if(code)motifStrip(k,cx+x*s,by-146*s,112*s,'ink','R',1,2.8*Math.max(.6,s));
 });
}

// ───────── trees ─────────
export function cayDa(k,cx,by,s=1,state=0){
 k.at(cx,by,s,1,()=>{
  const {shape,stroke,cut}=k;
  shape([[-45,0],[-30,-60],[-34,-130],[-24,-210],[24,-210],[34,-130],[30,-60],[45,0]],'Y',{w:LW,sharp:true});
  for(let i=0;i<3;i++)stroke(q([-16+i*16,-4],[-14+i*16,-90],[-10+i*16,-190],6),LT-1,{taper:[.1,.5]});
  // everything below is mirror-symmetric about x = 0 so the tree stays centred in all three seasons
  if(state<2){
   const col=state===0?'G':'Y',cano=Array.from({length:60},(_,i)=>{const a=i/60*Math.PI*2,r=1+.1*Math.cos(a*10);return [Math.cos(a)*170*r,-300+Math.sin(a)*120*r];});
   shape(cano,col);
   for(let r=0;r<6;r++)for(let c=0;c<9;c++){const x=-136+c*34,y=-370+r*28,dx=x/170,dy=(y+300)/120;if(dx*dx+dy*dy>.62)continue;cut(col,q([x-9,y+4],[x,y-8],[x+9,y+4],4),3.2);}
  }else{
   [[-130,-300],[-70,-360],[0,-390],[70,-360],[130,-300],[-100,-250],[100,-250]].forEach(([x,y])=>stroke(q([0,-200],[x*.4,(y-200)*.5-150],[x,y],6),LT+2,{taper:[.1,.4]}));
   [[-130,-6],[-86,-12],[-40,-6],[40,-6],[86,-12],[130,-6]].forEach(([x,y])=>shape([[x-14,y],[x,y-8],[x+14,y],[x,y+6]],'Y',{w:LT,sharp:true}));
  }
 });
}

// ───────── the resting worker: villager with a carrying pole and a bundle, an old key at the hip ─────────
export function thoNghi(k,cx,by,s=1,dir=1,{keyEnd=false}={}){
 put(k,'danNonLa',cx,by,s,dir,{noLetter:true});
 k.at(cx,by,s,dir,()=>{
  k.stroke([[-130,-250],[130,-280]],LT+4,{taper:[.05,.05]});
  k.stroke([[-110,-256],[-110,-206]],LT);
  k.shape(ell(-110,-176,38,32,12),'Y',{w:LT+2});k.cut('Y',[[-132,-176],[-88,-176]],2.6);k.shape([[-118,-208],[-102,-208],[-102,-198],[-118,-198]],'R',{w:LT,sharp:true});
  k.stroke([[112,-278],[112,-236]],LT);
  if(!keyEnd)k.shape(ell(112,-212,26,22,10),'G',{w:LT+1});
 });
}

// ───────── back-of-sheet diagram blocks ─────────
// node: outer ink block (fill 'G' teal / 'R' the red accent) with an inner paper panel where main.js prints the label
export function node(k,x,y,w,h,fill='G',solid=false){
 k.rect(x-w/2,y-h/2,x+w/2,y+h/2,fill,{w:LW});
 if(!solid)k.rect(x-w/2+10,y-h/2+10,x+w/2-10,y+h/2-10,null,{w:3});
}
export function frames(k,x,y,w,h,n=2,gap=16){ // fence rings, drawn BEFORE the node they enclose
 for(let i=n;i>=1;i--){const m=i*gap;k.rect(x-w/2-m,y-h/2-m,x+w/2+m,y+h/2+m,null,{w:LT+1.4});}
}
export function eyeI(k,cx,cy,s=1,slash=false){
 k.at(cx,cy,s,1,()=>{k.shape([...q([-46,0],[0,-40],[46,0],10),...q([46,0],[0,40],[-46,0],10).slice(1,-1)],null,{w:LW-1});k.shape(ell(0,0,17,17,12),null,{w:LT});k.dot('K',0,0,8);if(slash)k.stroke([[-52,40],[52,-40]],LT+4,{taper:[.05,.05]});});
}
export function userI(k,cx,cy,r=30,fill='G'){
 k.shape(ell(cx,cy-r*.9,r*.62,r*.62,14),null,{w:LT+2});
 k.shape([[cx-r,cy+r*.9],[cx-r*.86,cy+r*.1],[cx+r*.86,cy+r*.1],[cx+r,cy+r*.9]],fill,{w:LT+2,sharp:true});
}
export function tickI(k,cx,cy,r=30){k.shape(ell(cx,cy,r,r,18),null,{w:LT+2});k.stroke([[cx-r*.5,cy],[cx-r*.12,cy+r*.42],[cx+r*.55,cy-r*.42]],LT+3);}
export function crossI(k,cx,cy,r=30){k.shape(ell(cx,cy,r,r,18),null,{w:LT+2});const o=r*.5;k.stroke([[cx-o,cy-o],[cx+o,cy+o]],LT+3);k.stroke([[cx+o,cy-o],[cx-o,cy+o]],LT+3);}
export function gear(k,cx,cy,r=36){
 const pts=[];for(let i=0;i<24;i++){const a=i/24*Math.PI*2,rr=i%3===0?r*1.0:i%3===1?r*1.0:r*.78;pts.push([cx+Math.cos(a)*rr,cy+Math.sin(a)*rr]);}
 k.shape(pts,'G',{w:LT+2,sharp:true});k.shape(ell(cx,cy,r*.36,r*.36,12),null,{w:LT+1});
}
export function bangI(k,cx,cy,r=36){ // "!" sign, black (a warning, not red)
 k.shape([[cx,cy-r],[cx+r*1.05,cy+r*.8],[cx-r*1.05,cy+r*.8]],null,{w:LW-1,sharp:true});
 k.stroke([[cx,cy-r*.3],[cx,cy+r*.2]],LT+3);k.dot('K',cx,cy+r*.52,4.4);
}
export function loopArrows(k,cx,cy,r=60){ // two curved arrows around a point (rotation)
 for(let h=0;h<2;h++){const a0=h*Math.PI+.35,a1=a0+Math.PI-.7,pts=[];for(let i=0;i<=14;i++){const a=a0+(a1-a0)*i/14;pts.push([cx+Math.cos(a)*r,cy+Math.sin(a)*r]);}
  k.stroke(pts,LT+3,{taper:[.05,.05]});
  const e=pts[pts.length-1],ang=a1+Math.PI/2;k.shape([[e[0]+Math.cos(ang)*16,e[1]+Math.sin(ang)*16],[e[0]+Math.cos(ang+2.5)*18,e[1]+Math.sin(ang+2.5)*18],[e[0]+Math.cos(ang-2.5)*18,e[1]+Math.sin(ang-2.5)*18]],'K',{w:2,sharp:true});}
}
// a small ledger icon (sổ), optional ruled rows with ticks/cross
export function bookI(k,x0,y0,x1,y1,{red=false}={}){
 k.rect(x0,y0,x1,y1,null,{w:LW});k.rect(x0,y0,x0+14,y1,red?'R':'K',{w:LT,sharp:true});
}
// a ledger page for the ward books (front): open double page with red edges, motif strip on the right leaf and a phường pictogram on the left
export function soPhuong(k,cx,cy,w,h,i,mono=false){
 if(w<160){k.rect(cx-w/2-5,cy-h/2+6,cx+w/2+5,cy+h/2+6,mono?'G':'R',{w:LT});k.rect(cx-w/2,cy-h/2,cx+w/2,cy+h/2,null,{w:LT+1,sharp:true});k.stroke([[cx,cy-h/2+4],[cx,cy+h/2-2]],LT-1.4);icoPhuong(k,i,cx-w/4,cy,.26,mono);glyph(k,i,cx+w/4,cy,w*.15,'ink','R',2.4);return;}
 k.rect(cx-w/2-8,cy-h/2+9,cx+w/2+8,cy+h/2+9,mono?'G':'R',{w:LT});
 k.shape([[cx-w/2,cy-h/2],[cx-9,cy-h/2-5],[cx,cy-h/2+9],[cx+9,cy-h/2-5],[cx+w/2,cy-h/2],[cx+w/2,cy+h/2],[cx+9,cy+h/2-5],[cx,cy+h/2+9],[cx-9,cy+h/2-5],[cx-w/2,cy+h/2]],null,{sharp:true});
 k.stroke([[cx,cy-h/2+10],[cx,cy+h/2+6]],LT);
 icoPhuong(k,i,cx-w/4,cy,Math.min(w,h*1.6)/190,mono);
 const mw=w/2-34;
 for(let r=0;r<3;r++)motifStrip(k,cx+w/4+4,cy-h*.26+r*h*.26,mw,'ink','R',1,2.6);
}
// ground line + tufts
export function ground(k,y,x0=130,x1=950){k.stroke([[x0,y],[x1,y]],6);for(let i=0;i<10;i++)k.stroke([[x0+20+i*((x1-x0-40)/9),y+16],[x0+50+i*((x1-x0-40)/9),y+16]],3);}

// ───────── night print ─────────
export function nightGround(k){k.rect(60,246,1020,1586,'G',{line:false,w:0});}
export function lantern(k,cx,cy,s=1){
 k.at(cx,cy,s,1,()=>{k.stroke([[0,-70],[0,-40]],LT+1);k.shape(ell(0,0,32,40,14),'Y',{w:LW-1});k.cut('Y',[[-18,-14],[18,-14]],2.6);k.cut('Y',[[-22,6],[22,6]],2.6);k.shape([[-16,-40],[16,-40],[12,-50],[-12,-50]],'R',{w:LT,sharp:true});k.shape([[-12,38],[12,38],[8,50],[-8,50]],'R',{w:LT,sharp:true});});
}
export function moon(k,cx,cy,r){k.shape(ell(cx,cy,r,r,22),null,{w:LW});}
export function shelfWindow(k,cx,cy,r,gap=true){ // round window onto a shelf: a row of ledgers, one slot empty (dotted outline)
 k.shape(ell(cx,cy,r,r,24),null,{w:LW+1});
 k.stroke([[cx-r*.8,cy+r*.04],[cx+r*.8,cy+r*.04]],LT+2);k.stroke([[cx-r*.8,cy+r*.62],[cx+r*.8,cy+r*.62]],LT+2);
 const xs=[-.6,-.3,0,.3,.6],bw=r*.2,hs=[.5,.42,.48,.4,.46];
 const row=(yb,gapAt,col)=>xs.forEach((f,i)=>{
  const x0=cx+f*r-bw/2,x1=x0+bw,y0=yb-r*hs[i];
  if(gapAt===i){for(let j=0;j<5;j++)k.stroke([[x0+1,y0+(yb-y0)*j/5+4],[x0+1,y0+(yb-y0)*j/5+(yb-y0)/10]],LT-1);for(let j=0;j<5;j++)k.stroke([[x1-1,y0+(yb-y0)*j/5+4],[x1-1,y0+(yb-y0)*j/5+(yb-y0)/10]],LT-1);return;}
  k.shape([[x0,yb],[x1,yb],[x1,y0],[x0,y0]],col,{w:LT,sharp:true});k.cut(col,[[x0+bw/2,y0+8],[x0+bw/2,yb-8]],2);
 });
 row(cy+r*.04,gap?2:-1,'G');row(cy+r*.62,-1,'R');
}
export function ledgerBook(k,cx,cy,w,h){ // the stolen copy: teal cover, red spine, no lettering
 k.rect(cx-w/2,cy-h/2,cx+w/2,cy+h/2,'G',{w:LW-1});k.rect(cx-w/2,cy-h/2,cx-w/2+w*.16,cy+h/2,'R',{w:LT,sharp:true});
 for(let i=0;i<3;i++)k.cut('G',[[cx-w*.2,cy-h*.25+i*h*.25],[cx+w*.36,cy-h*.25+i*h*.25]],2.6);
}

// mono keeper icon (back sheet, no face/cheek): head, shoulders, small ledger
export function keeperI(k,cx,cy,r=40){
 userI(k,cx,cy,r,'G');
 k.rect(cx+r*.55,cy-r*.1,cx+r*1.25,cy+r*.8,null,{w:LT+1});k.stroke([[cx+r*.7,cy+r*.18],[cx+r*1.1,cy+r*.18]],LT-1);k.stroke([[cx+r*.7,cy+r*.45],[cx+r*1.1,cy+r*.45]],LT-1);
}
export function cotI(k,cx,top,base,w=56){
 k.rect(cx-w/2,top,cx+w/2,base,'G',{w:LW-1});k.rect(cx-w*.8,base-14,cx+w*.8,base,null,{w:LT+1});k.rect(cx-w*.7,top-12,cx+w*.7,top,null,{w:LT+1});
}

// ═════════════════════════ ds49: lô sắt bị đánh tráo ═════════════════════════
// No lettering anywhere in these props; words are set by main.js. A lot (lô) = three iron bars bound by two lạt bands. A bad lot is drawn hollow and hatched (dull), with a crack.
export function lot(k,cx,by,s=1,{bad=false,mono=false}={}){
 k.at(cx,by,s,1,()=>{
  [[-22,0],[-46,-24],[-70,-48]].forEach(([y0,y1],i)=>{
   if(bad){k.rect(-55,y0,55,y1,null,{w:LT+1});for(let x=-48;x<50;x+=16)k.stroke([[x,y1-2],[x+12,y0+2]],LT-1.4);if(i===1)k.stroke([[-6,y1],[2,y1+10],[-4,y1+16],[6,y0]],LT+1);}
   else{k.rect(-55,y0,55,y1,'K',{w:LT+1});k.cut('K',[[-46,y1+7],[40,y1+7]],2);}
  });
  [-26,26].forEach(x=>k.rect(x-6,-74,x+6,4,mono?null:'Y',{w:LT,sharp:true}));
 });
}
// one knife lying flat (dao); broken = the blade snapped, a small piece beside it
export function dao(k,cx,by,s=1,{broken=false,rot=0}={}){
 const R=p=>rotP(p,rot);
 k.at(cx,by,s,1,()=>{
  k.shape(R([[-70,-9],[-24,-9],[-24,9],[-70,9]]),'Y',{w:LT+1,sharp:true});
  k.shape(R([[-48,-9],[-44,-9],[-44,9],[-48,9]]),'R',{w:LT-1,sharp:true});
  if(!broken)k.shape(R([[-24,-8],[70,-8],[84,0],[-24,8]]),'K',{w:LT,sharp:true});
  else{
   k.shape(R([[-24,-8],[14,-8],[22,0],[10,4],[16,8],[-24,8]]),'K',{w:LT,sharp:true});
   k.shape(R([[34,14],[76,12],[88,18],[40,26]]),'K',{w:LT,sharp:true});
  }
 });
}
// a heap of broken knives (rows of 4,3,2) on one baseline; width ≈ 300 at s = 1
export function chongDao(k,cx,by,s=1,nr=3){
 const rows=[[4,0],[3,1],[2,2]].slice(0,nr);
 rows.forEach(([n,r])=>{for(let i=0;i<n;i++){const x=(i-(n-1)/2)*62,y=-r*38-12;dao(k,cx+x*s,by+y*s,s*.78,{broken:true,rot:((i+r)%3-1)*.34});}});
}
export function questionMark(k,x,y,s=1){ // black "?" sign, 60 px tall
 k.at(x,y,s,1,()=>{k.stroke(q([-14,-18],[-8,-42],[18,-38],6).concat(q([18,-38],[36,-34],[20,-8],6).slice(1)),LT+3);k.dot('K',16,14,5);});
}
// furnace (lò sắt): red brick body, mouth with flame, chimney with smoke
export function lo(k,cx,by,s=1,{smoke=0}={}){
 k.at(cx,by,s,1,()=>{
  k.rect(-30,-250,30,-160,null,{w:LW-1});
  k.shape([[-96,0],[-72,-170],[72,-170],[96,0]],'R',{w:LW,sharp:true});
  for(let r=0;r<4;r++)k.cut('R',[[-80+r*5,-30-r*36],[80-r*5,-30-r*36]],2.6);
  k.shape([[-34,0],[-34,-62],[0,-92],[34,-62],[34,0]],'K',{w:LT+1,sharp:true});
  k.shape([[-16,0],[-14,-34],[0,-58],[14,-34],[16,0]],'Y',{w:LT,sharp:true});
  for(let i=0;i<2;i++){const w=smoke*6*(i?-1:1);k.stroke(q([-8+i*16,-262],[-14+i*28+w,-300],[-2+i*8-w,-336],6),LT,{taper:[0,.7]});}
 });
}
export function thuyen(k,cx,by,s=1){ // ferry boat with a small canopy and water lines
 k.at(cx,by,s,1,()=>{
  k.shape([[-110,-34],[110,-34],[78,0],[-78,0]],'Y',{w:LW,sharp:true});k.cut('Y',[[-86,-18],[86,-18]],2.6);
  k.shape([...q([-60,-34],[0,-96],[60,-34],10)],'G',{w:LW-1,sharp:true});
  [[-96,12,-30,12],[30,14,100,14],[-60,26,40,26]].forEach(([a,b,c,d])=>k.stroke([[a,b],[c,d]],LT-1,{taper:[.3,.3]}));
 });
}
// the forge building (phường rèn): teal wall, red roof, an anvil in the doorway
export function xuong(k,cx,by,s=1){
 k.at(cx,by,s,1,()=>{
  k.rect(-130,-170,130,0,'G',{w:LW});
  for(let i=0;i<7;i++)k.cut('G',[[-110+i*36,-164],[-110+i*36,-6]],2.4);
  k.shape([[-164,-170],[-118,-256],[118,-256],[164,-170]],'R',{w:LW,sharp:true});
  k.cut('R',[[-110,-206],[110,-206]],2.6);
  k.rect(-48,-120,48,0,null,{w:LT+2});
 });
 anvil(k,cx,by-4*s,s*.5);
}
// a market stall (chợ xóm khác): striped awning over a counter with one lot
export function cho(k,cx,by,s=1){
 k.at(cx,by,s,1,()=>{
  [-100,100].forEach(x=>k.rect(x-7,-230,x+7,0,'Y',{w:LT+1,sharp:true}));
  k.shape([[-130,-232],[130,-232],[110,-170],[-110,-170]],'G',{w:LW,sharp:true});
  for(let i=0;i<5;i++)k.cut('G',[[-100+i*50,-226],[-92+i*46,-176]],3);
  k.rect(-110,-70,110,0,null,{w:LW-1});k.rect(-110,-80,110,-70,'K',{w:LT,sharp:true});
 });
 lot(k,cx,by-82*s,s*.7);
}
// the carrier (tay buôn): an anonymous villager with a carrying pole and a lot at each end — no face change, not any named character
export function tayBuon(k,cx,by,s=1,dir=1,{bad=false}={}){
 put(k,'danNonLa',cx,by,s,dir,{noLetter:true});
 k.at(cx,by,s,dir,()=>{k.stroke([[-166,-270],[166,-288]],LT+4,{taper:[.3,.3]});[-150,150].forEach(x=>k.stroke([[x,-280],[x,-262]],LT));});
 [-150,150].forEach((x,i)=>lot(k,cx+dir*x*s,by-214*s,s*.62,{bad:bad&&i===1}));
}
// ledger sheet with 3 rows: [small mark + a row of brush strokes]; seal → a red square with a flame-shaped cut (the furnace's seal)
export function imprintLo(k,cx,cy,a=60,fill='R'){
 const h=a/2,u=a/60;
 k.shape([[cx-h,cy-h],[cx+h,cy-h],[cx+h,cy+h],[cx-h,cy+h]],fill,{w:LT,sharp:true});
 k.cut(fill,q([cx,cy-24*u],[cx+18*u,cy-4*u],[cx,cy+14*u],8).concat(q([cx,cy+14*u],[cx-18*u,cy-4*u],[cx,cy-24*u],8).slice(1)),3.2*u);
 k.cut(fill,[[cx-20*u,cy+22*u],[cx+20*u,cy+22*u]],3.4*u);
}
export function imprintBad(k,cx,cy,a=60){ // a different, unknown seal: ring + a bar
 const h=a/2,u=a/60;
 k.shape([[cx-h,cy-h],[cx+h,cy-h],[cx+h,cy+h],[cx-h,cy+h]],'R',{w:LT,sharp:true});
 k.cut('R',ell(cx,cy,19*u,19*u,14).concat([ell(cx,cy,19*u,19*u,14)[0]]),3.2*u);
 k.cut('R',[[cx-12*u,cy],[cx+12*u,cy]],3.2*u);
}
// the hash marks: short bars of unequal heights (no meaning)
export function hashBars(k,x0,y0,x1,y1,n=5){
 const w=(x1-x0)/n;
 for(let i=0;i<n;i++){const hh=(y1-y0)*[.55,1,.7,.9,.45,.8][i%6];k.rect(x0+i*w+3,y1-hh,x0+(i+1)*w-3,y1,'K',{w:1,sharp:true});}
}
// bản kê: paper, N rows each with a small lot-mark and a line; seal = 'lo' (red flame seal) | 'bad' | null; dash = dashed empty seal slot
export function banKe(k,cx,cy,w,h,{rows=3,seal=null,dash=false,sealP=1,sealCol='R',edit=-1,mark=null}={}){
 const x0=cx-w/2,y0=cy-h/2;
 k.rect(x0,y0,x0+w,y0+h,null,{w:LW});
 for(let r=0;r<rows;r++){
  const yy=y0+34+r*((h-(seal||dash?100:60))/Math.max(1,rows-1));
  hashBars(k,x0+22,yy-14,x0+22+58,yy+14,4);
  if(r===edit){k.stroke([[x0+104,yy],[x0+104+(w-180)*.45,yy]],LT+1,{taper:[.2,.2]});k.stroke([[x0+104+(w-180)*.55,yy],[x0+w-40,yy]],LT+1,{taper:[.2,.2]});k.dot('K',x0+104+(w-180)*.5,yy-14,5);}
  else k.stroke(q([x0+104,yy],[cx+10,yy+(r%2?-5:5)],[x0+w-28,yy],4),LT+1,{taper:[.2,.2]});
 }
 const a=Math.min(60,h*.3),sx=x0+w-a/2-22,sy=y0+h-a/2-16;
 if(mark==='cross')crossI(k,x0+22+a/2,sy,a*.45);else if(mark==='tick')tickI(k,x0+22+a/2,sy,a*.45);
 if(seal==='lo')imprintLo(k,sx,sy,a*sealP,sealCol);
 else if(seal==='bad')imprintBad(k,sx,sy,a);
 else if(dash){for(let i=0;i<4;i++){k.stroke([[sx-a/2,sy-a/2+i*a/4+3],[sx-a/2,sy-a/2+i*a/4+a/8]],LT-1);k.stroke([[sx+a/2,sy-a/2+i*a/4+3],[sx+a/2,sy-a/2+i*a/4+a/8]],LT-1);k.stroke([[sx-a/2+i*a/4+3,sy-a/2],[sx-a/2+i*a/4+a/8,sy-a/2]],LT-1);k.stroke([[sx-a/2+i*a/4+3,sy+a/2],[sx-a/2+i*a/4+a/8,sy+a/2]],LT-1);}}
}
export function sealStampLo(k,cx,by,s=1){ // physical seal of the furnace
 k.at(cx,by,s,1,()=>{
  k.shape([[-34,-40],[34,-40],[34,0],[-34,0]],'R',{w:LT+1,sharp:true});
  k.cut('R',q([0,-34],[12,-20],[0,-8],6).concat(q([0,-8],[-12,-20],[0,-34],6).slice(1)),3);
  k.shape([[-14,-44],[14,-44],[10,-96],[-10,-96]],'K',{w:LT,sharp:true});k.shape(ell(0,-102,22,10,12),'K',{w:LT});
 });
}
// the sample board at the đình (mẫu dấu): two posts, a board with the furnace's seal imprint
export function boardMau(k,cx,by,s=1,{red=true}={}){
 k.at(cx,by,s,1,()=>{
  [-92,92].forEach(x=>k.rect(x-9,-250,x+9,0,'G',{w:LT+1,sharp:true}));
  k.shape([[-130,-330],[130,-330],[130,-170],[-130,-170]],null,{w:LW,sharp:true});
  k.rect(-118,-318,118,-182,null,{w:LT-1.2});
 });
 imprintLo(k,cx,by-250*s,84*s,red?'R':'K');
}
export function bigCross(k,cx,cy,r){k.stroke([[cx-r,cy-r],[cx+r,cy+r]],LT+5,{taper:[.05,.05]});k.stroke([[cx+r,cy-r],[cx-r,cy+r]],LT+5,{taper:[.05,.05]});}
// a thin thread (nét chỉ) between two points: slightly bowed
export function chi(k,x0,y0,x1,y1){k.stroke(q([x0,y0],[(x0+x1)/2,(y0+y1)/2-10],[x1,y1],8),LT,{taper:[.2,.2]});}
// ledger of the forge: rows of [knife — thread — lot]
export function soMe(k,cx,cy,w,h,rows=3){
 const x0=cx-w/2,y0=cy-h/2;
 k.rect(x0,y0,x0+w,y0+h,null,{w:LW});k.rect(x0,y0,x0+16,y0+h,'R',{w:LT,sharp:true});
 for(let r=0;r<rows;r++){
  const yy=y0+h*(r+.5)/rows;
  dao(k,x0+80,yy+4,.5);
  chi(k,x0+150,yy,x0+w-136,yy);
  lot(k,x0+w-80,yy+22,.5);
 }
}
// small mono icons for the back sheet (black / teal / paper only)
export function furnaceI(k,cx,cy,r=36){
 k.at(cx,cy+r*.6,r/100,1,()=>{
  k.rect(-22,-130,22,-90,null,{w:LW});
  k.shape([[-70,0],[-52,-96],[52,-96],[70,0]],'G',{w:LW,sharp:true});
  k.shape([[-24,0],[-24,-34],[0,-52],[24,-34],[24,0]],'K',{w:LT+1,sharp:true});
 });
}
export function boatI(k,cx,cy,r=36){
 k.at(cx,cy+r*.5,r/100,1,()=>{
  k.shape([[-100,-30],[100,-30],[70,0],[-70,0]],'G',{w:LW,sharp:true});
  k.stroke(q([-50,-30],[0,-82],[50,-30],8),LT+3);
  k.stroke([[-80,18],[-20,18]],LT);k.stroke([[20,18],[80,18]],LT);
 });
}
export function dinhI(k,cx,cy,r=36){ // the đình: roof over two posts
 k.at(cx,cy+r*.7,r/100,1,()=>{
  k.shape([[-110,-64],[-60,-130],[60,-130],[110,-64]],'G',{w:LW,sharp:true});
  [-70,70].forEach(x=>k.rect(x-8,-64,x+8,0,null,{w:LT+2,sharp:true}));
  k.stroke([[-112,-64],[112,-64]],LT+3,{taper:[.3,.3]});
 });
}
export function forgeI(k,cx,cy,r=36){
 k.at(cx,cy+r*.7,r/100,1,()=>{
  k.shape([[-70,-70],[56,-70],[84,-50],[26,-38],[34,-8],[-34,-8],[-26,-38],[-70,-38]],'K',{w:LT+2,sharp:true});
  k.shape([[-46,-8],[46,-8],[46,0],[-46,0]],null,{w:LT,sharp:true});
 });
}
export function fileI(k,cx,cy,w,h){ // a file: folded-corner sheet with rows
 const x0=cx-w/2,y0=cy-h/2,f=Math.min(26,w*.2);
 k.shape([[x0,y0],[x0+w-f,y0],[x0+w,y0+f],[x0+w,y0+h],[x0,y0+h]],null,{w:LW,sharp:true});
 k.stroke([[x0+w-f,y0],[x0+w-f,y0+f],[x0+w,y0+f]],LT);
 [.45,.62,.79].forEach((t,i)=>k.stroke([[x0+14,y0+h*t],[x0+w-14-(i===2?24:0),y0+h*t]],LT-.4));
}
export function traderI(k,cx,cy,r=34){ // anonymous carrier: head, shoulders, a pole with a small lot at each end
 userI(k,cx,cy,r,'G');
 k.stroke([[cx-r*2.3,cy-r*.05],[cx+r*2.3,cy-r*.15]],LT+3,{taper:[.05,.05]});
 [-1,1].forEach(sd=>{k.stroke([[cx+sd*r*2.1,cy-r*.12],[cx+sd*r*2.1,cy+r*.45]],LT-.5);k.rect(cx+sd*r*2.1-r*.45,cy+r*.45,cx+sd*r*2.1+r*.45,cy+r*.95,'K',{w:LT,sharp:true});});
}
export function thietI(k,cx,cy,r=34){ // the smith, mono: head, shoulders, a bar snapped in two beside him
 userI(k,cx,cy,r,'G');
 k.shape([[cx-r*.55,cy-r*1.62],[cx+r*.55,cy-r*1.62],[cx+r*.5,cy-r*1.32],[cx-r*.5,cy-r*1.32]],'K',{w:LT,sharp:true}); // headband
 k.stroke([[cx+r*1.3,cy+r*.15],[cx+r*2.1,cy-r*.2],[cx+r*2.4,cy-r*.04]],LT+5,{taper:[.05,.05]});
 k.stroke([[cx+r*2.55,cy-r*.28],[cx+r*3.1,cy-r*.5]],LT+5,{taper:[.05,.05]});
}
export function sbomRows(k,x0,x1,y0,rowH){} // (rows are text labels set by scene.js)
// bale / sack of rice for the dark store (kho đêm)
export function tableBook(k,cx,by,w,openW,clean=true){ // low table with an open ledger lying on it
 const tx0=cx-w/2;
 k.rect(tx0,by-110,tx0+w,by-84,'Y',{w:LW-1});
 [tx0+30,tx0+w-30].forEach(x=>k.rect(x-9,by-84,x+9,by,'Y',{w:LT+1,sharp:true}));
 const bx0=cx-openW/2,bx1=cx+openW/2,top=by-110-150;
 k.shape([[bx0,by-114],[cx-8,by-122],[cx,by-108],[cx+8,by-122],[bx1,by-114],[bx1,top+10],[cx+8,top-4],[cx,top+12],[cx-8,top-4],[bx0,top+10]],null,{w:LW-1,sharp:true});
 k.stroke([[cx,top+14],[cx,by-110]],LT);
 // neat rows of even brush strokes on both leaves — nothing struck out, nothing written over
 for(let side=-1;side<=1;side+=2)for(let r=0;r<5;r++){const yy=top+34+r*20,a=side<0?bx0+20:cx+20,b=side<0?cx-20:bx1-20;k.stroke([[a,yy],[b-(r===4?30:0),yy]],LT+.4,{taper:[.2,.2]});}
}

export function keyI(k,cx,cy,r=30){ // plain key: ring + shaft + two teeth (no colour)
 k.at(cx,cy,r/30,1,()=>{
  k.shape(ell(-26,0,14,14,12),null,{w:LT+2});k.shape(ell(-26,0,5,5,8),null,{w:LT-1});
  k.shape([[-12,-4],[40,-4],[40,4],[-12,4]],null,{w:LT+1,sharp:true});
  k.shape([[24,4],[30,4],[30,16],[24,16]],null,{w:LT,sharp:true});k.shape([[34,4],[40,4],[40,12],[34,12]],null,{w:LT,sharp:true});
 });
}
export function snappedBar(k,cx,cy,s=1,rot=0){ // an iron bar snapped in two (result only)
 const R=p=>rotP(p,rot);
 k.at(cx,cy,s,1,()=>{
  k.shape(R([[-110,-9],[-14,-9],[-8,-3],[-16,2],[-10,9],[-110,9]]),'K',{w:LT,sharp:true});
  k.shape(R([[18,-12],[112,-12],[112,6],[24,6],[16,-2]]),'K',{w:LT,sharp:true});
 });
}

export function bentBar(k,cx,cy,s=1){ // an iron bar being bent to test it (curved, black)
 k.at(cx,cy,s,1,()=>{k.stroke(q([-120,20],[0,-40],[120,20],10),LT+9,{taper:[.05,.05]});k.stroke([[-120,24],[-136,30]],LT+3);k.stroke([[120,24],[136,30]],LT+3);});
}
export function patchI(k,cx,cy,w=150,h=84){ // a patch: sheet with stitches
 k.rect(cx-w/2,cy-h/2,cx+w/2,cy+h/2,null,{w:LW-1});
 for(let i=0;i<4;i++){const x=cx-w/2+22+i*(w-44)/3;k.stroke([[x-8,cy-8],[x+8,cy+8]],LT);k.stroke([[x+8,cy-8],[x-8,cy+8]],LT);}
}
export function handBrush(k,cx,cy,s=1){ // a bare hand with a long calligraphy brush, wrist coming from the right edge (no face, no identity)
 k.at(cx,cy,s,1,()=>{
  k.limb([[170,40],[100,10],[40,0]],[44,36,26],'K');
  k.hand(30,0,17);
  k.stroke([[22,-6],[-70,-86]],LT+3,{taper:[.1,.1]});
  k.shape([[-66,-84],[-96,-118],[-74,-96]],'K',{w:LT,sharp:true});
 });
}

// ds49 QA fixes ─────────────────────────────────────────────────────────────
// open-book icon for the SBOM node: two leaves with rows, spine in the middle (reads as "sổ", not as a missing glyph)
export function sbomBook(k,cx,cy,w=64,h=46){
 const x0=cx-w/2,x1=cx+w/2,y0=cy-h/2,y1=cy+h/2;
 k.shape([[x0,y0+4],[cx-2,y0],[cx-2,y1],[x0,y1-4]],null,{w:LT+1,sharp:true});
 k.shape([[x1,y0+4],[cx+2,y0],[cx+2,y1],[x1,y1-4]],null,{w:LT+1,sharp:true});
 [.3,.55,.8].forEach(t=>{const yy=y0+h*t;k.stroke([[x0+8,yy],[cx-9,yy]],LT-1.2);k.stroke([[cx+9,yy],[x1-8,yy]],LT-1.2);});
}
// small carrier icon (tay buôn): head, shoulders, short pole with a lot at each end. Width ≈ 3.4 r
export function traderMini(k,cx,cy,r=18){
 userI(k,cx,cy,r,'G');
 k.stroke([[cx-r*1.7,cy-r*.05],[cx+r*1.7,cy-r*.12]],LT+1,{taper:[.05,.05]});
 [-1,1].forEach(sd=>k.rect(cx+sd*r*1.7-r*.35,cy+r*.1,cx+sd*r*1.7+r*.35,cy+r*.6,'K',{w:1,sharp:true}));
}
