// ds55 props. Every closed outline goes through k.shape / k.rect; open edges use k.stroke. Nothing here carries lettering (labels are set by scene.js).
// Re-used unchanged from ds53 (copied so this folder stands alone): maiTop, xom (village unit seen from above), hoiI (engraved question mark), arrow2 (double arrow), miniQ.
import {ell,q,LW,LT} from './kit.js';
import {dashRect} from './props.js';
import {miniStall} from './props54.js';

const TAU=Math.PI*2;
const lerp=(a,b,t)=>a+(b-a)*t;

// ───────── from ds53 ─────────
function maiTop(k,cx,cy,w,h,fill){
 k.rect(cx-w/2,cy-h/2,cx+w/2,cy+h/2,fill,{w:LT+1});
 k.stroke([[cx-w/2+4,cy],[cx+w/2-4,cy]],LT);
 if(fill)for(let i=1;i<4;i++){const x=cx-w/2+i*w/4;k.cut(fill,[[x,cy-h/2+5],[x,cy-4]],2.2);k.cut(fill,[[x,cy+4],[x,cy+h/2-5]],2.2);}
}
export function xom(k,cx,cy,kind,flagF){
 k.reserve(cx-90,cy-100,cx+90,cy+60);
 if(kind===0){
  maiTop(k,cx,cy-6,84,48,'R');
  maiTop(k,cx-62,cy+32,40,26,'Y');maiTop(k,cx+62,cy+32,40,26,'Y');maiTop(k,cx-62,cy-26,40,26,'Y');maiTop(k,cx+62,cy-26,40,26,'Y');
  k.stroke([[cx-30,cy+28],[cx+30,cy+28]],LT+1);
 }else{
  maiTop(k,cx-46,cy-16,52,36,'R');maiTop(k,cx+20,cy-24,56,38,'R');maiTop(k,cx-10,cy+22,54,36,'R');
  if(kind===1){k.stroke(q([cx-82,cy+50],[cx-40,cy+60],[cx,cy+50],8).concat(q([cx,cy+50],[cx+40,cy+40],[cx+82,cy+50],8)),LT+2);k.stroke(q([cx-82,cy+56],[cx-40,cy+66],[cx,cy+56],8).concat(q([cx,cy+56],[cx+40,cy+46],[cx+82,cy+56],8)).slice(0,17),LT-.5);}
  if(kind===2){k.shape([[cx+30,cy+56],[cx+46,cy+22],[cx+62,cy+16],[cx+82,cy+56]],'G',{w:LT+1,sharp:true});k.cut('G',[[cx+44,cy+44],[cx+70,cy+44]],2.2);}
  if(kind===3)k.shape(ell(cx+54,cy+34,30,18,14),'G',{w:LT+1});
  if(kind===4){k.rect(cx+28,cy+8,cx+84,cy+56,'Y',{w:LT+1});for(let i=1;i<4;i++)k.cut('Y',[[cx+32,cy+8+i*12],[cx+80,cy+8+i*12]],2.2);}
 }
 const px=kind===0?cx+4:cx-14;
 k.stroke([[px,cy-(kind===0?34:36)],[px,cy-96]],LT+1);
 if(flagF>0){const ty=lerp(cy-60,cy-96,Math.min(1,flagF));k.shape([[px+2,ty],[px+36,ty+11],[px+2,ty+24]],'R',{w:LT,sharp:true});}
}
export function hoiI(k,cx,cy,s=1){
 const P=[[-22,-30],[-14,-48],[6,-54],[24,-42],[26,-22],[10,-6],[1,8],[1,18]].map(([x,y])=>[cx+x*s,cy+y*s]);
 k.stroke(P,LT+5,{taper:[.1,.1]});
 k.dot('K',cx+1*s,cy+38*s,5.5*s);
}
export function arrow2(k,x0,x1,y,h=14){
 const hl=26,hw=22;
 k.shape([[x0,y],[x0+hl,y-hw],[x0+hl,y-h/2],[x1-hl,y-h/2],[x1-hl,y-hw],[x1,y],[x1-hl,y+hw],[x1-hl,y+h/2],[x0+hl,y+h/2],[x0+hl,y+hw]],'G',{w:LT+1.5,sharp:true});
}
// ───────── new in ds55 ─────────
// three told-apart faces for the ledger page of beat 2 (kind 0 conical hat, 1 head-cloth, 2 bare head with a topknot)
export function userN(k,cx,cy,r,kind){
 k.shape(ell(cx,cy-r*.9,r*.62,r*.62,14),null,{w:LT+2});
 k.shape([[cx-r,cy+r*.9],[cx-r*.86,cy+r*.1],[cx+r*.86,cy+r*.1],[cx+r,cy+r*.9]],'G',{w:LT+2,sharp:true});
 const hy=cy-r*.9;
 if(kind===0)k.shape([[cx,hy-r*1.35],[cx-r*.95,hy-r*.35],[cx+r*.95,hy-r*.35]],'Y',{w:LT+1,sharp:true});
 else if(kind===1)k.shape([[cx-r*.66,hy-r*.38],[cx+r*.66,hy-r*.38],[cx+r*.66,hy-r*.74],[cx-r*.66,hy-r*.74]],'R',{w:LT,sharp:true});
 else k.shape(ell(cx,hy-r*.82,r*.26,r*.26,10),'K',{w:LT});
}

// icon strip of the story (no lettering, no digits): i = 0 new cell added · 1 new stall writes two cells · 2 Ông Lành copies · 3 "read the new cell" sign · 4 stall stops writing the old cell · 5 old cell struck out.
// lit = the frame is doubled (thin teal-printed ring). Content stays >= 12 px inside the inner frame.
export function ico(k,i,cx,cy,sz=84,lit=true,dashedFrame=false){
 const u=sz/84,h=sz/2;
 if(dashedFrame)dashRect(k,cx-h,cy-h,cx+h,cy+h,16,10,LW-2);
 else k.rect(cx-h,cy-h,cx+h,cy+h,lit?'G':null,{w:lit?LT+1:LT});
 if(lit&&!dashedFrame)k.rect(cx-h+8*u,cy-h+8*u,cx+h-8*u,cy+h-8*u,null,{w:LT});
 const X=v=>cx+v*u,Y=v=>cy+v*u;
 if(i===0){
  k.rect(X(-22),Y(-9),X(-5),Y(9),null,{w:LT});
  dashRect(k,X(5),Y(-9),X(22),Y(9),6,5,LT-.6);
 }else if(i===1){
  miniStall(k,X(-12),Y(14),24*u,24*u);
  k.rect(X(6),Y(-19),X(22),Y(-7),'G',{w:LT-.6});
  k.rect(X(6),Y(1),X(22),Y(13),'G',{w:LT-.6});
 }else if(i===2){
  k.rect(X(-22),Y(-2),X(-4),Y(16),null,{w:LT});
  k.rect(X(6),Y(-18),X(22),Y(-4),'G',{w:LT-.6});
  k.stroke([[X(-6),Y(6)],[X(4),Y(-6)]],LT+1);
 }else if(i===3){
  k.stroke([[X(0),Y(2)],[X(0),Y(22)]],LT);
  k.rect(X(-18),Y(-21),X(18),Y(2),null,{w:LT});
  k.rect(X(-8),Y(-16),X(8),Y(-3),'G',{w:LT-.6});
 }else if(i===4){
  miniStall(k,X(-10),Y(16),26*u,26*u);
  k.stroke([[X(15),Y(14)],[X(15),Y(-12)]],LT+1);k.stroke([[X(7),Y(-4)],[X(15),Y(-14)],[X(23),Y(-4)]],LT+1);
 }else{
  k.rect(X(-19),Y(-14),X(19),Y(14),null,{w:LT});
  k.stroke([[X(-21),Y(-16)],[X(21),Y(16)]],LT+2);k.stroke([[X(21),Y(-16)],[X(-21),Y(16)]],LT+2);
 }
}

// a form slip (phiếu): n cells in one row. Paper frame, cells, two ruled lines.
export function phieu(k,cx,cy,w,h,n){
 k.rect(cx-w/2,cy-h/2,cx+w/2,cy+h/2,null,{w:LW-2});
 const gap=14,cw=(w-2*20-(n-1)*gap)/n,x0=cx-w/2+20;
 for(let i=0;i<n;i++)k.rect(x0+i*(cw+gap),cy-h/2+20,x0+i*(cw+gap)+cw,cy-h/2+64,n===2&&i===1?'G':null,{w:LT});
 if(n===2)k.rect(x0+(cw+gap)+7,cy-h/2+27,x0+(cw+gap)+cw-7,cy-h/2+57,null,{w:LT-.6});
 k.stroke([[cx-w/2+22,cy+h/2-52],[cx+w/2-22,cy+h/2-52]],LT-.8);
 k.stroke([[cx-w/2+22,cy+h/2-26],[cx+w/2-22,cy+h/2-26]],LT-.8);
}

// a sign (biển) with two posts, big X across the whole board (X reaches all four corners and a little beyond)
export function bienX(k,cx,cy,w,h,x=true){
 k.stroke([[cx-w/2+40,cy-h/2],[cx-w/2+40,cy-h/2-60]],LT+3);k.stroke([[cx+w/2-40,cy-h/2],[cx+w/2-40,cy-h/2-60]],LT+3);
 k.rect(cx-w/2,cy-h/2,cx+w/2,cy+h/2,null,{w:LW});
 k.rect(cx-w/2+10,cy-h/2+10,cx+w/2-10,cy+h/2-10,null,{w:LT});
 if(x){const m=14;
  k.stroke([[cx-w/2-m,cy-h/2-m],[cx+w/2+m,cy+h/2+m]],LT+4,{taper:[.05,.05]});
  k.stroke([[cx+w/2+m,cy-h/2-m],[cx-w/2-m,cy+h/2+m]],LT+4,{taper:[.05,.05]});}
}

// ONE drawing of a sign standing on posts above a stall roof (posts run `down` px from the cloth to the roof) and covered by a cloth: no lettering shows, no corner of cloth is lifted. (shared with ds56 beat 1)
export function bienPhuVai(k,cx,cy,down=24){
 [-34,34].forEach(sd=>k.stroke([[cx+sd,cy+40],[cx+sd,cy+40+down]],LT+1));
 const W=58,top=cy-42;
 k.shape([[cx-W,top],[cx+W,top],[cx+W,cy+34],[cx+W-18,cy+52],[cx+W-44,cy+38],[cx+22,cy+56],[cx,cy+40],[cx-22,cy+56],[cx-W+44,cy+38],[cx-W+18,cy+52],[cx-W,cy+34]],null,{w:LW-2,sharp:true});
 [-30,0,30].forEach((d,i)=>k.stroke(q([cx+d,top+10],[cx+d+(i%2?7:-7),cy],[cx+d,cy+24],6),LT-.8,{taper:[.2,.2]}));
 k.stroke([[cx-W+6,top+8],[cx+W-6,top+8]],LT-.8);
}

// padlock-bar of beat 11 etc. are drawn in scene.js; pen held up (lifted) as a small stroke pair
export function penLifted(k,x,y){
 k.stroke([[x,y],[x+14,y-52]],LT+2,{taper:[.2,.5]});
}
