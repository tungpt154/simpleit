// ds54 props. Every closed outline goes through k.shape / k.rect; open edges use k.stroke. Nothing here carries lettering.
// ONE stall function and ONE block function are called for both sides, so the two rows / the two blocks can never differ in a stroke.
import {ell,q,LW,LT} from './kit.js';
import {put} from './props.js';

const TAU=Math.PI*2;
const clamp=v=>Math.max(0,Math.min(1,v));

// —— market stall (quầy). local: base centre (cx, by). tone 'new' = fresh teal bamboo roof, 'old' = weathered paper roof.
// o.p = build progress 0..1 (posts → roof → counter), o.shut = plank across the front, o.tilt = roof slipped (px), o.goods = goods on the counter
export function stall(k,cx,by,{w=120,h=220,tone='new',p=1,shut=false,tilt=0,goods=true}={}){
 const hw=w/2,ph=h*Math.max(.25,Math.min(1,p*1.6)),roofF=tone==='new'?'G':null;
 [-hw,hw].forEach(x=>{k.rect(cx+x-6,by-ph,cx+x+6,by,tone==='new'?'Y':null,{w:LT+1});});
 if(p>=.45){
  const t=tilt,y0=by-h;
  k.shape([[cx-hw-6,y0+t],[cx-hw+10,y0-46+t*.4],[cx+hw-10,y0-46-t*.4],[cx+hw+6,y0-t]],roofF,{w:LW-1,sharp:true});
  if(tone==='new'){for(let i=1;i<6;i++)k.cut('G',[[cx-hw+i*w/6,y0-40+t*.3*(i-3)/3],[cx-hw+i*w/6,y0-6+t*(3-i)/3]],2.4);}
  else{for(let i=1;i<4;i++)k.stroke([[cx-hw+i*w/4+(i%2)*8,y0-38],[cx-hw+i*w/4-(i%2)*6,y0-8]],LT-1.2);k.stroke([[cx-hw+10,y0-24],[cx+hw-10,y0-24+t*.2]],LT-1.2);}
 }
 if(p>=.8){
  k.rect(cx-hw+6,by-72,cx+hw-6,by,tone==='new'?'Y':null,{w:LW-2});
  if(tone==='new')for(let i=1;i<5;i++)k.cut('Y',[[cx-hw+6+i*(w-12)/5,by-66],[cx-hw+6+i*(w-12)/5,by-6]],2.2);
  else for(let i=1;i<4;i++)k.stroke([[cx-hw+6+i*(w-12)/4,by-66],[cx-hw+6+i*(w-12)/4,by-6]],LT-1.5);
  if(goods)for(let i=0;i<3;i++)k.shape(ell(cx-28+i*28,by-86,12,9,8),null,{w:LT});
 }
 if(shut)k.rect(cx-hw+8,by-h+6,cx+hw-8,by-4,'Y',{w:LT+2});
}
// a row of n stalls, pitch 140 (width 120): returns nothing. each[i] = per-stall options
export function row(k,cx,by,n,opt={},each=[],pitch=140){
 const x0=cx-(n-1)*pitch/2;
 for(let i=0;i<n;i++)stall(k,x0+i*pitch,by,{...opt,...(each[i]||{})});
}
// small stack of n logs lying on the ground
export function logs(k,cx,by,n=3){
 const L=(x,y)=>{k.rect(x-40,y-18,x+40,y,null,{w:LT+1});k.shape(ell(x+40,y-9,4,9,8),null,{w:LT-1});};
 if(n>=1)L(cx-22,by);if(n>=2)L(cx+30,by);if(n>=3)L(cx+4,by-20);
}
// weight (quả cân) as in ds53: ONE drawing
export function quaCan(k,cx,by,s=1){
 k.at(cx,by,s,1,()=>{
  k.shape([[-24,0],[24,0],[18,-34],[-18,-34]],'K',{w:LT+1,sharp:true});
  k.stroke(q([-10,-34],[-12,-52],[0,-52],4).concat(q([0,-52],[12,-52],[10,-34],4)),LT+1);
 });
}
// bare ground where a row stood, with logs piled up and a few posts leaning on the pile
export function pile(k,cx,by,{sw=130}={}){
 k.shape(ell(cx,by+12,sw,16,18),null,{w:LT});
 [-70,-20,40,90].forEach((x,i)=>k.stroke([[cx+x,by+12],[cx+x+22,by+12+(i%2?3:-3)]],LT-1.2));
 const log=(x,y,len)=>{k.rect(x-len/2,y-22,x+len/2,y,null,{w:LT+1});k.shape(ell(x+len/2,y-11,5,11,8),null,{w:LT-1});};
 log(cx-34,by,150);log(cx+86,by,100);log(cx+14,by-24,150);
 k.stroke([[cx-96,by-48],[cx-62,by-190]],LT+3);k.stroke([[cx-80,by-48],[cx-46,by-190]],LT+3);   // two posts leaning
}
// row of posts only (state of a row being taken apart or put up): handled by stall(p)
// —— hourglass (đồng hồ cát). f = share of sand already in the lower bulb
export function hourglass(k,cx,cy,w,h,f=0){
 const hw=w/2,hh=h/2;
 k.rect(cx-hw-8,cy-hh-12,cx+hw+8,cy-hh,null,{w:LT+1});k.rect(cx-hw-8,cy+hh,cx+hw+8,cy+hh+12,null,{w:LT+1});
 k.shape([[cx-hw,cy-hh],[cx+hw,cy-hh],[cx+6,cy],[cx+hw,cy+hh],[cx-hw,cy+hh],[cx-6,cy]],null,{w:LW-2,sharp:true});
 const up=1-f;
 if(up>.05)k.shape([[cx-hw*up*.8,cy-hh+hh*(1-up)*.9+8],[cx+hw*up*.8,cy-hh+hh*(1-up)*.9+8],[cx+4,cy-4],[cx-4,cy-4]],'K',{w:1,sharp:true,line:false});
 if(f>.05){const t=hh*f*.8;k.shape([[cx-hw*.7,cy+hh-4],[cx+hw*.7,cy+hh-4],[cx+4,cy+hh-4-t],[cx-4,cy+hh-4-t]],'K',{w:1,sharp:true,line:false});}
 if(f>.02&&f<.98)k.stroke([[cx,cy-6],[cx,cy+hh-6]],LT-1.4);
}
// —— back-sheet pieces (no colour except the blocks' teal ring; no red unless the scene turns k.accent on)
export function miniStall(k,cx,by,w=44,h=44){
 k.shape([[cx-w/2-4,by-h],[cx-w/2+6,by-h-14],[cx+w/2-6,by-h-14],[cx+w/2+4,by-h]],null,{w:LT,sharp:true});
 k.stroke([[cx-w/2,by-h],[cx-w/2,by]],LT);k.stroke([[cx+w/2,by-h],[cx+w/2,by]],LT);k.stroke([[cx-w/2,by-14],[cx+w/2,by-14]],LT);
}
// a block of the diagram: ONE function for blue and green. 'blue' = solid teal ring, 'green' = the same ring with white dashes cut through it (lighter tone)
export function block(k,cx,cy,sz,tone,{mark=true}={}){
 const h=sz/2,m=Math.max(10,sz*.045);
 k.rect(cx-h,cy-h,cx+h,cy+h,'G',{w:LW});
 k.rect(cx-h+m,cy-h+m,cx+h-m,cy+h-m,null,{w:LT+1});
 if(tone==='green'){
  const n=Math.round(sz/26);
  for(let i=0;i<n;i++){const t=-h+(i+.5)*sz/n;k.cut('G',[[cx+t,cy-h+2],[cx+t,cy-h+m-2]],3);k.cut('G',[[cx+t,cy+h-m+2],[cx+t,cy+h-2]],3);k.cut('G',[[cx-h+2,cy+t],[cx-h+m-2,cy+t]],3);k.cut('G',[[cx+h-m+2,cy+t],[cx+h-2,cy+t]],3);}
 }
 if(mark){const u=sz/300;miniStall(k,cx-52*u,cy+70*u,44*u,46*u);miniStall(k,cx+52*u,cy+70*u,44*u,46*u);}
}
// the signpost man as a small icon: round head, body, one arm out (dir = +1 right / -1 left)
export function guideI(k,cx,cy,s=1,dir=1){
 k.shape(ell(cx,cy-30*s,13*s,13*s,12),null,{w:LT+1});
 k.shape([[cx-16*s,cy-12*s],[cx+16*s,cy-12*s],[cx+20*s,cy+34*s],[cx-20*s,cy+34*s]],null,{w:LT+1,sharp:true});
 k.stroke([[cx+dir*14*s,cy-4*s],[cx+dir*44*s,cy-14*s]],LT+2);
 k.stroke([[cx+dir*44*s,cy-14*s],[cx+dir*56*s,cy-16*s]],LT+3);
}
// arrow along a polyline (stroke + filled head). fill 'G' = teal, 'R' needs k.accent
export function arr(k,pts,{fill='G',w=11,hl=34,hw=22}={}){
 const n=pts.length,a=pts[n-2],b=pts[n-1],dx=b[0]-a[0],dy=b[1]-a[1],m=Math.hypot(dx,dy),ux=dx/m,uy=dy/m,nx=-uy,ny=ux;
 const base=[b[0]-ux*hl,b[1]-uy*hl],body=[...pts.slice(0,n-1),base];
 const L=[],R=[];
 for(let i=0;i<body.length;i++){const p0=body[Math.max(0,i-1)],p1=body[Math.min(body.length-1,i+1)];let tx=p1[0]-p0[0],ty=p1[1]-p0[1];const mm=Math.hypot(tx,ty)||1;tx/=mm;ty/=mm;L.push([body[i][0]-ty*w/2,body[i][1]+tx*w/2]);R.push([body[i][0]+ty*w/2,body[i][1]-tx*w/2]);}
 k.shape([...L,[base[0]+nx*hw,base[1]+ny*hw],b,[base[0]-nx*hw,base[1]-ny*hw],...R.reverse()],fill,{w:LT+1,sharp:true});
}
// traffic lamp: kind 'red' = solid (accent), 'green' = thin teal ring only, paper inside
export function lamp(k,cx,cy,r,kind){
 if(kind==='red'){k.shape(ell(cx,cy,r,r,20),'R',{w:LW});k.cutDot('R',cx-r*.3,cy-r*.3,r*.18);}
 else{k.shape(ell(cx,cy,r,r,20),'G',{w:LT+1});k.shape(ell(cx,cy,r-6,r-6,20),null,{w:LT});}
}
// ledger cell (ô). state: 'ok' plain, 'cross' scratched out, 'empty' dashed (not there yet), 'new' filled teal ring
export function cell(k,cx,cy,w,h,state='ok'){
 if(state==='empty'){
  const x0=cx-w/2,x1=cx+w/2,y0=cy-h/2,y1=cy+h/2,d=14;
  for(let x=x0;x<x1;x+=d*2){k.stroke([[x,y0],[Math.min(x+d,x1),y0]],LT,{taper:[0,0]});k.stroke([[x,y1],[Math.min(x+d,x1),y1]],LT,{taper:[0,0]});}
  for(let y=y0;y<y1;y+=d*2){k.stroke([[x0,y],[x0,Math.min(y+d,y1)]],LT,{taper:[0,0]});k.stroke([[x1,y],[x1,Math.min(y+d,y1)]],LT,{taper:[0,0]});}
  return;
 }
 k.rect(cx-w/2,cy-h/2,cx+w/2,cy+h/2,state==='new'?'G':null,{w:LT+1});
 if(state==='new')k.rect(cx-w/2+9,cy-h/2+9,cx+w/2-9,cy+h/2-9,null,{w:LT});
 if(state==='cross'){k.stroke([[cx-w/2+8,cy-h/2+8],[cx+w/2-8,cy+h/2-8]],LT+3);k.stroke([[cx+w/2-8,cy-h/2+8],[cx-w/2+8,cy+h/2-8]],LT+3);}
}
export const person=(k,who,x,by,s,dir=1,opt={})=>k.tag(`person:${who}@${Math.round(x)}`,()=>put(k,who,x,by,s,dir,opt));
