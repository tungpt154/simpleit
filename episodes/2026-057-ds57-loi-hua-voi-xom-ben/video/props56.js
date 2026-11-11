// ds56 props: sign + cloth (bienChiu), lever (canGat), pulley rope, market stall with all of them (quayCo), lantern string.
// ONE lever function draws the lever on the front sheet and the shrunk mono version on the back sheet; ONE stall function (props54.stall) draws every stall.
// Every closed outline goes through k.shape / k.rect; nothing here carries lettering.
import {ell,q,LW,LT} from './kit.js';
import {PAL} from './print.js';
import {stall} from './props54.js';
import {lantern,glyph} from './props.js';

const clamp=v=>Math.max(0,Math.min(1,v));
// overprint: fill a polygon in colour block `col` WITHOUT carving (yellow over red = rust, yellow over teal = green). Only valid outside k.at().
export function over(k,pts,col){
 const x=k.L[col];if(!x)return;const o=k.getOff();
 x.fillStyle=PAL[col];x.beginPath();pts.forEach(([px,py],i)=>i?x.lineTo(px+o,py):x.moveTo(px+o,py));x.closePath();x.fill();
}
// lever on a post. ang in degrees from vertical: negative = tilted LEFT = cover down (old way), positive = RIGHT = cover up (new way).
// tone 'front' = rust bar (red over yellow) + red knob; 'mono' = teal bar, paper plate (back sheet); 'red' = red bar (the single accent of a back-sheet beat; caller sets k.accent).
export function canGat(k,px,py,len,ang,{tone='front',w=12}={}){
 const a=ang*Math.PI/180,ux=Math.sin(a),uy=-Math.cos(a),nx=-uy,ny=ux;
 const tip=[px+ux*len,py+uy*len];
 const bar=[[px+nx*w/2,py+ny*w/2],[tip[0]+nx*w/2,tip[1]+ny*w/2],[tip[0]-nx*w/2,tip[1]-ny*w/2],[px-nx*w/2,py-ny*w/2]];
 const fill=tone==='front'?'R':tone==='red'?'R':'G';
 k.rect(px-w*1.25,py-w*.5,px+w*1.25,py+w*1.7,tone==='front'?'Y':null,{w:LT+1});
 k.shape(bar,fill,{w:LT+1,sharp:true});
 if(tone==='front')over(k,bar,'Y');
 k.shape(ell(tip[0],tip[1],w*.95,w*.95,14),fill,{w:LT+1});
 k.dot('K',px,py,Math.max(3,w*.28));
 return tip;
}
// rope: lever bar -> pulley under the roof -> hem knot of the cloth
export function rope(k,pts){k.stroke(pts,LT-.4,{taper:[0,0]});}
export function pulley(k,x,y,r=7){k.shape(ell(x,y,r,r,10),null,{w:LT});k.dot('K',x,y,2.2);}

// sign board with a roof+bowl pictogram, and the cloth (cover 0..1 = share of the sign covered; the cloth hangs from a rail and rolls up as cover falls)
export function bienChiu(k,cx,top,w,h,cover,{icon=true,rail=true,knotRed=true}={}){
 const x0=cx-w/2,x1=cx+w/2,c=clamp(cover);
 k.rect(x0-9,top-8,x1+9,top+h+10,'G',{w:LT});
 k.rect(x0,top,x1,top+h,'Y',{w:LT+2});
 if(icon&&c<.98){
  const s=Math.min(w,h*1.3)/110,mx=cx,my=top+h/2+2*s;
  k.stroke([[mx-24*s,my-8*s],[mx,my-30*s],[mx+24*s,my-8*s]],LT+1);
  k.shape([[mx-22*s,my+4*s],[mx+22*s,my+4*s],[mx+15*s,my+24*s],[mx,my+30*s],[mx-15*s,my+24*s]],null,{w:LT});
 }
 let knot=[cx,top+6];
 if(c>.03){
  const cy=top+c*(h+10);
  k.shape([[x0-5,top],[x1+5,top],[x1+5,cy],[cx+w*.26,cy+7],[cx,cy],[cx-w*.26,cy+7],[x0-5,cy]],null,{w:LT+1,sharp:true});
  if(cy-top>34)for(let i=1;i<=3;i++)k.stroke([[x0+w*i/4,top+8],[x0+w*i/4+(i-2)*3,cy-18]],LT-1,{taper:[.1,.1]});
  if(cy-top>20){k.rect(x0-5,cy-12,x1+5,cy,'G',{w:LT});k.dot(knotRed?'R':'K',cx,cy-4,Math.max(5,w*.045));knot=[cx,cy-4];}
 }
 if(rail){const th=10+(1-c)*14;k.rect(x0-8,top-th+4,x1+8,top+4,'K',{w:LT});}
 return {knot,bottom:top+c*(h+10)};
}
// a full stall: structure (props54.stall), green roof, sign + cloth, lever with its rope. lv = {dx,dy,len} pivot relative to (cx,by)
export function quayCo(k,cx,by,{w=104,h=300,cover=1,lv=null,ang=-35,icon=true,rail=true,tone='new',lw=12,sh=null,leverTone='front',knotRed=true}={}){
 const hw=w/2,y0=by-h;
 stall(k,cx,by,{w,h,tone,goods:true});
 if(tone==='new')over(k,[[cx-hw-6,y0],[cx-hw+10,y0-46],[cx+hw-10,y0-46],[cx+hw+6,y0]],'Y');
 const sw=w-Math.max(30,w*.2),signH=sh||Math.round(h*.3),top=y0+8;
 const bc=bienChiu(k,cx,top,sw,signH,cover,{icon,rail,knotRed});
 let tip=null;
 if(lv){
  const px=cx+lv.dx,py=by+lv.dy,a=ang*Math.PI/180,mx=px+Math.sin(a)*lv.len*.6,my=py-Math.cos(a)*lv.len*.6;
  const P=[cx+hw-7,y0+18];
  rope(k,[[mx,my],P,[bc.knot[0],bc.knot[1]]]);pulley(k,P[0],P[1]);
  tip=canGat(k,px,py,lv.len,ang,{tone:leverTone,w:lw});
 }
 return {tip,knot:bc.knot,signTop:top,signH,sw};
}
// string of lanterns between x0 and x1 (symmetric: lanterns at t and 1-t)
export function dayDen(k,x0,x1,y,sag=40){
 k.stroke(q([x0,y],[(x0+x1)/2,y+sag],[x1,y],16),LT+1,{taper:[0,0]});
 [.08,.25,.42,.58,.75,.92].forEach(t=>{const x=x0+(x1-x0)*t,yy=y+2*t*(1-t)*sag;lantern(k,x,yy+70*.62,.62);});
}
// carved slip on a stake (pictogram row, no lettering)
export function tamLe(k,cx,cy,w,h){
 k.rect(cx-w/2,cy-h/2,cx+w/2,cy+h/2,null,{w:LT+2});
 const n=4,pitch=w*.78/n;
 for(let i=0;i<n;i++)glyph(k,i%4,cx-w*.39+pitch*(i+.5),cy-h*.12,Math.min(pitch*.36,24),'ink','R',3);
 k.stroke([[cx-w*.36,cy+h*.28],[cx+w*.36,cy+h*.28]],LT);
}
// small bowl (bát)
export function bat(k,cx,cy,s=1){
 k.shape([[cx-18*s,cy-8*s],[cx+18*s,cy-8*s],[cx+12*s,cy+8*s],[cx,cy+12*s],[cx-12*s,cy+8*s]],'Y',{w:LT});
 k.stroke([[cx-8*s,cy+13*s],[cx+8*s,cy+13*s]],LT);
}
// dashed polyline along a curve
export function dashed(k,pts,w=LT,every=2){
 for(let i=0;i+1<pts.length;i+=every)k.stroke([pts[i],pts[i+1]],w,{taper:[0,0]});
 const n=pts.length;k.stroke([pts[n-2],pts[n-1]],w,{taper:[0,0]});
}
// a ledger line: thick bar + the carved motif (same drawing in beat 4 and beat 8)
export function dongGhi(k,cx,cy,w){
 k.stroke([[cx-w/2,cy],[cx+w/2,cy]],LT+4,{taper:[.05,.05]});
}
// magnifier
export function kinhLup(k,cx,cy,r){
 k.shape(ell(cx,cy,r,r,18),null,{w:LT+2});
 k.stroke([[cx+r*.72,cy+r*.72],[cx+r*1.55,cy+r*1.55]],LT+5,{taper:[.05,.05]});
}
