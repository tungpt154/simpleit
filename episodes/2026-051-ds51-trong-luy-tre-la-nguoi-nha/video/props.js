// ds47 props: everything is drawn with the kit (no lettering except what main.js sets as text on the print).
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
export function moon(k,cx,cy,r){k.shape(ell(cx,cy,r,r,22),'Y',{w:LW});}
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

// ═════════════════════════ ds50 additions ═════════════════════════
// dashed rectangle outline (an empty slot / a faded entry)
export function dashRect(k,x0,y0,x1,y1,dash=14,gap=10,w=LT){
 const seg=(ax,ay,bx,by)=>{const L=Math.hypot(bx-ax,by-ay),ux=(bx-ax)/L,uy=(by-ay)/L;for(let d=0;d<L;d+=dash+gap){const e=Math.min(L,d+dash);k.stroke([[ax+ux*d,ay+uy*d],[ax+ux*e,ay+uy*e]],w,{taper:[0,0]});}};
 seg(x0,y0,x1,y0);seg(x1,y0,x1,y1);seg(x1,y1,x0,y1);seg(x0,y1,x0,y0);
}
// pile of rice sacks: bottom row of 3 + one empty (dotted) slot at the end, two sacks on top of the first pair
export function sackPile(k,cx,by,s=1){
 const P=108*s;
 [-1.5,-.5,.5].forEach(i=>sack(k,cx+i*P,by,s));
 [-1,0].forEach(i=>sack(k,cx+i*P,by-84*s,s));
 dashRect(k,cx+1.5*P-50*s,by-96*s,cx+1.5*P+50*s,by,13,9,LT);
}
// open ledger (two leaves). mono = no red edge (back sheet)
export function soOpen(k,cx,cy,w,h,{rows=3,mono=false}={}){
 k.rect(cx-w/2-6,cy-h/2+7,cx+w/2+6,cy+h/2+7,mono?'G':'R',{w:LT});
 k.shape([[cx-w/2,cy-h/2],[cx-8,cy-h/2-5],[cx,cy-h/2+8],[cx+8,cy-h/2-5],[cx+w/2,cy-h/2],[cx+w/2,cy+h/2],[cx+8,cy+h/2-5],[cx,cy+h/2+8],[cx-8,cy+h/2-5],[cx-w/2,cy+h/2]],null,{sharp:true});
 k.stroke([[cx,cy-h/2+10],[cx,cy+h/2+6]],LT);
 for(let r=0;r<rows;r++){
  const y=cy-h/2+h*(r+1)/(rows+1)+2;
  k.stroke([[cx-w/2+16,y],[cx-14,y]],LT-1);
  k.stroke([[cx+14,y],[cx+w/2-16,y]],LT-1);
 }
}
// low table with an open ledger on it (top = table-top y)
export function tableSo(k,cx,top,w=380,{rows=4,legH=106}={}){
 k.rect(cx-w/2,top,cx+w/2,top+24,'Y',{w:LW-1});
 [-1,1].forEach(sd=>k.rect(cx+sd*(w/2-26)-9,top+24,cx+sd*(w/2-26)+9,top+24+legH,'K',{w:LT,sharp:true}));
 soOpen(k,cx,top-46,w*.78,86,{rows});
}
// big ledger with three ruled columns headed by pictograms (who · what · when)
export function clockI(k,cx,cy,r=26){k.shape(ell(cx,cy,r,r,16),null,{w:LT+2});k.stroke([[cx,cy],[cx,cy-r*.62]],LT+1);k.stroke([[cx,cy],[cx+r*.5,cy+r*.2]],LT+1);}
export function plusI(k,cx,cy,r=22){k.stroke([[cx-r,cy],[cx+r,cy]],LT+4,{taper:[.05,.05]});k.stroke([[cx,cy-r],[cx,cy+r]],LT+4,{taper:[.05,.05]});}
export function soCot(k,cx,cy,w,h){
 soOpen(k,cx,cy,w,h,{rows:0});
 const cw=(w-60)/3,x0=cx-w/2+30;
 [1,2].forEach(i=>k.stroke([[x0+cw*i,cy-h/2+20],[x0+cw*i,cy+h/2-12]],LT-1));
 const hy=cy-h/2+66;
 userI(k,x0+cw*.5,hy,26,'G');
 sack(k,x0+cw*1.5,hy+28,.34);
 clockI(k,x0+cw*2.5,hy,28);
 k.stroke([[x0+8,cy-h/2+118],[x0+cw*3-8,cy-h/2+118]],LT);
 for(let r=0;r<3;r++)for(let c=0;c<3;c++){
  const y=cy-h/2+160+r*52,x=x0+cw*(c+.5);
  if(c===0)glyph(k,(r+1)%4,x,y,14,'ink','R',2.6); else k.stroke([[x-cw*.3,y],[x+cw*.3,y]],LT);
 }
}
// guard hut (điếm canh / trạm): tiled roof, a window opening with a ledger on the sill
export function diemCanh(k,cx,by,s=1){
 k.at(cx,by,s,1,()=>{
  const {rect,shape,cut,stroke}=k;
  rect(-130,-170,130,0,'Y',{w:LW});
  for(let i=1;i<8;i++)cut('Y',[[-130+i*32.5,-164],[-130+i*32.5,-6]],2.4);
  shape([[-176,-166],[-120,-252],[120,-252],[176,-166],[150,-150],[-150,-150]],'G',{w:LW,sharp:true});
  for(let r=0;r<3;r++)for(let i=0;i<9;i++){const x=-130+i*32+(r%2)*16,y=-232+r*20;cut('G',q([x-10,y+4],[x,y-6],[x+10,y+4],4),2.4);}
  rect(-190,-268,190,-252,'K',{w:LT});
  rect(-72,-136,72,-70,null,{w:LW-1});
  rect(-88,-70,88,-56,'K',{w:LT});
  rect(-46,-110,46,-70,null,{w:LT+1});rect(-46,-110,-32,-70,'R',{w:LT,sharp:true});
  [-98,-88,-78].forEach(y=>stroke([[-22,y],[36,y]],LT-1));
 });
}
// small paper slip with a row of carved glyphs (a copied code, no lettering)
export function paperSlip(k,cx,cy,w=96,h=64,v=0){
 k.rect(cx-w/2,cy-h/2,cx+w/2,cy+h/2,null,{w:LT+1});
 const n=4,pitch=w*.74/n,r=Math.min(pitch*.38,9);
 for(let i=0;i<n;i++)glyph(k,(i+v)%4,cx-w*.37+pitch*(i+.5),cy-h*.14,r,'ink','R',2.2);
 k.stroke([[cx-w*.34,cy+h*.22],[cx+w*.34,cy+h*.22]],LT-1);
}
// red thread: a ribbon along a gently curved path (sợi chỉ đỏ)
export function threadBand(k,a,b,sag=-26,w=3.2){
 const mid=[(a[0]+b[0])/2,(a[1]+b[1])/2+sag],pts=q(a,mid,b,8);
 k.shape([...pts.map(([x,y])=>[x,y-w]),...pts.map(([x,y])=>[x,y+w]).reverse()],'R',{w:1.8});
}
// ledger page card with a hash box at the top (v = glyph arrangement; edited = overwritten row)
export function trangSo(k,cx,top,w,h,{v=0,edited=false}={}){
 k.rect(cx-w/2,top,cx+w/2,top+h,null,{w:LW-2});
 k.rect(cx-w*.35,top+18,cx+w*.35,top+66,null,{w:LT+1});
 const order=[[0,1,2,3],[2,0,3,1],[3,2,1,0]][v%3],pitch=w*.7/4;
 order.forEach((g,i)=>glyph(k,g,cx-w*.35+pitch*(i+.5),top+42,Math.min(pitch*.34,11),'ink','R',2.4));
 for(let r=0;r<3;r++)k.stroke([[cx-w*.34,top+104+r*38],[cx+w*.34,top+104+r*38]],LT-.6);
 if(edited){const y=top+142,x0=cx-w*.34;k.stroke(Array.from({length:9},(_,i)=>[x0+i*(w*.68/8),y+(i%2?-9:9)]),LT+1.5,{taper:[0,0]});}
}
// speech bubble with three dots
export function bubble(k,cx,cy,w=150,h=84,dir=1){
 k.shape(ell(cx,cy,w/2,h/2,18),null,{w:LW-1});
 k.shape([[cx-dir*w*.18,cy+h*.42],[cx-dir*w*.42,cy+h*.9],[cx-dir*w*.04,cy+h*.46]],null,{w:LT+1,sharp:true});
 [-1,0,1].forEach(i=>k.dot('K',cx+i*w*.2,cy,6));
}
// back-sheet pieces (no red, no yellow)
export function lampMono(k,cx,cy,s=1){
 k.at(cx,cy,s,1,()=>{k.stroke([[0,-70],[0,-40]],LT+1);k.shape(ell(0,0,32,40,14),null,{w:LW-1});k.stroke([[-18,-14],[18,-14]],LT);k.stroke([[-22,6],[22,6]],LT);k.rect(-16,-52,16,-40,'K',{w:LT});k.rect(-12,38,12,50,'K',{w:LT});});
}
export function moonPanel(k,cx,cy,w,h,f){
 k.rect(cx-w/2,cy-h/2,cx+w/2,cy+h/2,null,{w:LW-2});
 const y=cy-h/2+34+f*(h-68);k.shape(ell(cx,y,24,24,16),null,{w:LT+2});k.stroke(q([cx-12,y+6],[cx,y+14],[cx+12,y+6],4),LT);
}
export function bookIcon(k,cx,cy,w=80,h=100){
 k.rect(cx-w/2,cy-h/2,cx+w/2,cy+h/2,null,{w:LW-1});k.rect(cx-w/2,cy-h/2,cx-w/2+14,cy+h/2,'G',{w:LT,sharp:true});
 [-.22,0,.22].forEach(f=>k.stroke([[cx-w/2+26,cy+h*f],[cx+w/2-12,cy+h*f]],LT-1));
}
export function userSlash(k,cx,cy,r=30){userI(k,cx,cy,r,'G');k.stroke([[cx-r*1.2,cy+r*1.1],[cx+r*1.2,cy-r*1.1]],LT+4,{taper:[.05,.05]});}

// ═════════════════════════ ds51 additions ═════════════════════════
// seal (con ấn): red square with a notch line; mono = outline only (back sheet)
export function sealI(k,x,y,r=22,mono=false){
 k.rect(x-r,y-r,x+r,y+r,mono?null:'R',{w:LT+1,sharp:true});
 k.stroke([[x-r*.6,y+r*.1],[x,y-r*.5],[x+r*.6,y+r*.1]],LT+1);
}
// tờ có dấu: a sheet with a seal, name lines (no lettering); lines=2 leaves the lower third free for one printed label
export function toI(k,cx,cy,w=150,h=120,{mono=false,lines=3}={}){
 k.rect(cx-w/2,cy-h/2,cx+w/2,cy+h/2,null,{w:LW-2});
 const rb=Math.max(4,h*.07);   // ds51: two roller bars make it a scroll (tờ), not an envelope
 k.rect(cx-w/2-rb,cy-h/2-rb*.6,cx+w/2+rb,cy-h/2+rb*.6,'K',{w:LT,sharp:true});
 k.rect(cx-w/2-rb,cy+h/2-rb*.6,cx+w/2+rb,cy+h/2+rb*.6,'K',{w:LT,sharp:true});
 const r=Math.min(w,h)*.13;
 sealI(k,cx+w/2-r*1.7,cy-h/2+r*1.7,r,mono);
 k.stroke([[cx-w*.4,cy-h*.26],[cx+w*.02,cy-h*.26]],LT);
 k.stroke([[cx-w*.4,cy-h*.06],[cx+w*.2,cy-h*.06]],LT);
 if(lines>=3)k.stroke([[cx-w*.4,cy+h*.14],[cx+w*.1,cy+h*.14]],LT);
}
// mẫu dấu của đình, hung sẵn ở cửa: a board with the same kind of seal
export function mauDau(k,cx,cy,w=104,h=124){
 k.stroke([[cx-w*.3,cy-h/2-22],[cx-w*.3,cy-h/2]],LT+1);k.stroke([[cx+w*.3,cy-h/2-22],[cx+w*.3,cy-h/2]],LT+1);
 k.rect(cx-w/2-10,cy-h/2-34,cx+w/2+10,cy-h/2-22,'K',{w:LT,sharp:true});
 k.rect(cx-w/2,cy-h/2,cx+w/2,cy+h/2,null,{w:LW-1});
 sealI(k,cx,cy-4,w*.26,false);
 k.stroke([[cx-w*.3,cy+h*.3],[cx+w*.3,cy+h*.3]],LT);
}
// hourglass (đồng hồ cát), no numbers. mono = outline only
export function hourglass(k,x,y,s=1,phase=0,mono=false){
 k.at(x,y,s,1,()=>{
  k.rect(-40,-78,40,-65,mono?'K':'R');k.rect(-40,65,40,78,mono?'K':'R');
  k.shape([[-33,-65],[33,-65],[26,-34],[6,0],[26,34],[33,65],[-33,65],[-26,34],[-6,0],[-26,-34]],null);
  const d=18+phase*20;
  if(!mono){k.shape([[-25,-50+d],[25,-50+d],[0,-8]],'Y');k.shape([[-26,59],[26,59],[0,28-phase*12]],'Y');}
  k.stroke([[0,2],[0,26]],3);
 });
}
// small ward house (phường), pictogram on the door. i: 0 than, 1 rèn, 2 nồi, 3 sửa xe
export function phuongHouse(k,cx,by,s=1,i=1){
 k.at(cx,by,s,1,()=>{
  const {rect,shape,cut}=k;
  rect(-130,-150,130,0,'Y',{w:LW});
  for(let j=1;j<8;j++)cut('Y',[[-130+j*32.5,-144],[-130+j*32.5,-6]],2.4);
  shape([[-170,-146],[-116,-226],[116,-226],[170,-146],[146,-130],[-146,-130]],'R',{w:LW,sharp:true});
  rect(-182,-240,182,-226,'K',{w:LT});
  rect(-50,-110,50,0,null,{w:LT+1});
 });
 icoPhuong(k,i,cx,by-52*s,s*1.05);
}
// communal house (đình): platform, four red pillars, green tiled roof; book:true leaves the middle bay open with a ledger inside
export function dinhI(k,cx,by,s=1,{book=false}={}){
 k.at(cx,by,s,1,()=>{
  const {rect,shape,cut}=k;
  rect(-210,-24,210,0,null,{w:LW-1});
  [-150,-50,50,150].forEach(x=>rect(x-12,-190,x+12,-24,'R',{w:LT+1}));
  rect(-190,-206,190,-190,'Y',{w:LT+2});
  shape([[-250,-196],[-190,-296],[190,-296],[250,-196],[226,-180],[-226,-180]],'G',{w:LW,sharp:true});
  for(let r=0;r<3;r++)for(let i=0;i<10;i++){const x=-170+i*38+(r%2)*19,y=-276+r*20;cut('G',q([x-10,y+4],[x,y-6],[x+10,y+4],4),2.4);}
  rect(-260,-310,260,-296,'K',{w:LT});
  if(book)soOpen(k,0,-100,76,50,{rows:2});
 });
}
// gift box with ribbon (a thing you buy), slash = crossed out
export function giftBox(k,cx,cy,w=200,h=170,slash=true){
 k.rect(cx-w/2,cy-h/2+30,cx+w/2,cy+h/2,null,{w:LW});
 k.rect(cx-w/2-10,cy-h/2,cx+w/2+10,cy-h/2+36,null,{w:LW-1});
 k.stroke([[cx,cy-h/2],[cx,cy+h/2]],LT+4);
 k.stroke(q([cx,cy-h/2],[cx-46,cy-h/2-52],[cx-14,cy-h/2-6],6),LT+2);k.stroke(q([cx,cy-h/2],[cx+46,cy-h/2-52],[cx+14,cy-h/2-6],6),LT+2);
 if(slash)k.stroke([[cx-w*.62,cy+h*.6],[cx+w*.62,cy-h*.7]],LT+5,{taper:[.05,.05]});
}
// small dark side door with a lantern, no guard (ds52 teaser)
export function cuaNho(k,cx,by,s=1){
 k.at(cx,by,s,1,()=>{k.rect(-46,-130,46,0,'K',{w:LW});k.rect(-28,-104,28,0,null,{w:LT+1});k.dot('K',16,-52,4);});
}
