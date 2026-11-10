// ds53 props. Every closed outline goes through k.shape / k.rect (print.js carve closes the ring itself); open edges use k.stroke.
// The weight (quả cân) is ds52's quaCan (one function); the old weight is the SAME function plus wear marks. Back-sheet pieces avoid red/yellow except where scene.js sets the single accent.
import {ell,q,LW,LT} from './kit.js';
import {sack,userI,clockI} from './props.js';
import {quaCan} from './props52.js';

const TAU=Math.PI*2;
const lerp=(a,b,t)=>a+(b-a)*t;

// ───────── weights ─────────
// old weight: quaCan unchanged, then worn: white scratches and two chipped corners are cut out of the black body (quaCan is already full black, so "darker" is shown as wear, not as tone)
export function quaCanCu(k,cx,by,s=1){
 quaCan(k,cx,by,s);
 k.at(cx,by,s,1,()=>{
  k.cut('K',[[-15,-8],[-3,-16]],2.6);
  k.cut('K',[[2,-25],[13,-15]],2.6);
  k.cut('K',[[-10,-28],[-4,-31]],2.2);
  k.cutDot('K',20,-3,3.6);
  k.cutDot('K',-19,-31,3.2);
 });
}

// ───────── stall (quầy), scale (cân đĩa), goods ─────────
// goods on the table, drawn exactly like props52.quay (kind 0..4 = gạo, bát, chè, cá, lụa) but with a scale factor s
function goods(k,kind,cx,ty,s){
 if(kind===0){sack(k,cx-4*s,ty,.5*s);return;}
 k.at(cx,ty,s,1,()=>{
  if(kind===1)[-26,26].forEach(x=>k.shape([[x-20,-22],[x+20,-22],[x+12,0],[x-12,0]],'G',{w:LT+1,sharp:true}));
  if(kind===2){k.shape([[-34,0],[34,0],[44,-34],[-44,-34]],'G',{w:LT+1,sharp:true});k.cut('G',[[-30,-14],[30,-14]],2.4);}
  if(kind===3){k.shape([[-40,-12],[-14,-30],[20,-24],[40,-34],[40,-4],[20,-12],[-14,-2]],'G',{w:LT+1,sharp:true});k.dot('K',-24,-17,3.4);}
  if(kind===4){k.shape([[-40,0],[40,0],[40,-12],[-40,-12]],'R',{w:LT+1,sharp:true});k.shape([[-36,-12],[36,-12],[36,-26],[-36,-26]],'Y',{w:LT+1,sharp:true});}
 });
}
// the stall body: at s = 1 the strokes are the same as props52.quay
export function quayS(k,cx,by,kind,s=1){
 k.at(cx,by,s,1,()=>{
  k.rect(-62,-70,62,-52,'Y',{w:LW-2});
  k.stroke([[-48,-52],[-52,0]],LT+2);k.stroke([[48,-52],[52,0]],LT+2);
 });
 goods(k,kind,cx,by-70*s,s);
}
// pan scale in front of the stall (ground at by+104*s). tilt in radians: > 0 = left pan (the parcel) down. Weight on the right pan, parcel on the left pan.
export function canDia(k,cx,by,tilt=0,o={}){
 const s=o.s||1,X=v=>cx+v*s,Y=v=>by+v*s,c=Math.cos(tilt),sn=Math.sin(tilt);
 const Lx=-40*c,Ly=36+40*sn,Rx=40*c,Ry=36-40*sn;
 k.stroke([[X(0),Y(104)],[X(0),Y(36)]],LT+2);
 k.stroke([[X(-16),Y(104)],[X(16),Y(104)]],LT+3);
 k.stroke([[X(Lx),Y(Ly)],[X(Rx),Y(Ry)]],LT+3);
 k.dot('K',X(0),Y(36),4*s);
 [[Lx,Ly],[Rx,Ry]].forEach(([ex,ey])=>{
  k.stroke([[X(ex),Y(ey)],[X(ex-14),Y(ey+24)]],LT-.6);k.stroke([[X(ex),Y(ey)],[X(ex+14),Y(ey+24)]],LT-.6);
  const py=ey+24;
  k.shape([[X(ex-18),Y(py)],[X(ex+18),Y(py)],[X(ex+11),Y(py+9)],[X(ex-11),Y(py+9)]],'Y',{w:LT+.5,sharp:true});
 });
 const w=o.old?quaCanCu:quaCan;
 if(o.wf===undefined||o.wf>0)w(k,X(Rx),Y(Ry+24)-(o.wf===undefined?0:(1-o.wf)*56*s),.5*s);   // wf: 0..1 = the weight is being lowered onto the pan
 if(o.parcel!==false)sack(k,X(Lx),Y(Ly+24),.17*s);
 if(o.hint){   // thin red hint line along the tilted beam (a series of small red dots, painted over the key line)
  const n=18;for(let i=0;i<=n;i++){const t=i/n;k.dot('R',X(lerp(Lx,Rx,t)),Y(lerp(Ly,Ry,t)-13),2.1*s);}
 }
}
// one whole stall: body + goods + scale. o = {s, tilt, old, hint}
export function stall(k,cx,by,kind,o={}){
 const s=o.s||1;
 quayS(k,cx,by,kind,s);
 canDia(k,cx,by,o.tilt||0,{s,old:o.old,hint:o.hint,wf:o.wf});
 // o.big = x offset (in stall units) of a large copy of the stall's weight standing on the ground beside it, so that new vs worn is readable (same functions, bigger scale)
 if(o.big)(o.old?quaCanCu:quaCan)(k,cx+o.big*s,by+104*s,1.5*s);
}

// ───────── common board with tallies (tấm đếm chung): no lettering ─────────
export function tamDem(k,cx,by,s=1){
 const w=250*s,h=170*s,top=by-h-60*s;
 k.at(cx,by,s,1,()=>{
  k.stroke([[-90,0],[-90,-60]],LT+3);k.stroke([[90,0],[90,-60]],LT+3);
  k.rect(-125,-230,125,-60,'Y',{w:LW-1});
  k.rect(-111,-216,111,-74,null,{w:LT});
  for(let r=0;r<4;r++)for(let c=0;c<9;c++){const x=-92+c*23,y=-196+r*34;k.stroke([[x,y],[x+3,y+22]],LT-.8);}
  k.stroke([[-100,-166],[100,-166]],LT-1.6);
 });
}

// ───────── two-column ledger: bars of height hL / hR (no digits) ─────────
export function soHai(k,cx,cy,hL,hR){
 const w=250,h=150;
 k.rect(cx-w/2-6,cy-h/2+7,cx+w/2+6,cy+h/2+7,'R',{w:LT});
 k.shape([[cx-w/2,cy-h/2],[cx-8,cy-h/2-5],[cx,cy-h/2+8],[cx+8,cy-h/2-5],[cx+w/2,cy-h/2],[cx+w/2,cy+h/2],[cx+8,cy+h/2-5],[cx,cy+h/2+8],[cx-8,cy+h/2-5],[cx-w/2,cy+h/2]],null,{sharp:true});
 k.stroke([[cx,cy-h/2+10],[cx,cy+h/2+6]],LT);
 const base=cy+h/2-18;
 k.rect(cx-82,base-hL,cx-38,base,'G',{w:LT+1});
 k.rect(cx+38,base-hR,cx+82,base,'G',{w:LT+1});
}

// ───────── orders calendar step (5c): a paper slip with a row of small stalls under it ─────────
export function miniQ(k,cx,cy,w=24){ // tiny stall (front sheet)
 k.rect(cx-w/2,cy-w*.42,cx+w/2,cy-w*.12,'R',{w:LT-.6,sharp:true});
 k.rect(cx-w/2+3,cy-w*.12,cx+w/2-3,cy+w*.32,'Y',{w:LT-.6,sharp:true});
}

// ───────── back-sheet icons ─────────
// stall icon for the 5 x 3 grid cells (mono)
export function miniQuay(k,cx,cy,fresh=false){
 k.shape([[cx-38,cy-4],[cx-26,cy-30],[cx+26,cy-30],[cx+38,cy-4]],null,{w:LT+1,sharp:true});
 k.stroke([[cx-30,cy-4],[cx-30,cy+6]],LT);k.stroke([[cx+30,cy-4],[cx+30,cy+6]],LT);
 k.rect(cx-36,cy+6,cx+36,cy+16,null,{w:LT+1});
 k.stroke([[cx-28,cy+16],[cx-28,cy+40]],LT+1);k.stroke([[cx+28,cy+16],[cx+28,cy+40]],LT+1);
 k.shape([[cx+8,cy+6],[cx+26,cy+6],[cx+22,cy-8],[cx+12,cy-8]],'K',{w:LT,sharp:true});
 if(fresh)k.stroke(q([cx+13,cy-8],[cx+17,cy-17],[cx+21,cy-8],4),LT);
}
export function cellI(k,x0,y0,size,mode){ // mode 'ctl' | 'can'
 const cx=x0+size/2,cy=y0+size/2-4;
 if(mode==='can'){k.rect(x0,y0,x0+size,y0+size,'G',{w:LW+3});miniQuay(k,cx,cy,true);}
 else{k.rect(x0,y0,x0+size,y0+size,null,{w:LT+1.4});miniQuay(k,cx,cy,false);}
}
// hourglass; f = share of sand that has fallen (0..1)
export function hourglass(k,cx,cy,s,f){
 const X=v=>cx+v*s,Y=v=>cy+v*s;
 k.shape([[-36,-56],[36,-56],[36,-42],[7,-5],[7,5],[36,42],[36,56],[-36,56],[-36,42],[-7,5],[-7,-5],[-36,-42]].map(([x,y])=>[X(x),Y(y)]),null,{w:LW-1,sharp:true});
 if(f<.92){const ys=-48+44*f,hw=ys<-42?34:36-(ys+42)/37*29;k.shape([[-hw,ys],[hw,ys],[6,-6],[-6,-6]].map(([x,y])=>[X(x),Y(y)]),'Y',{w:LT-.4,sharp:true});}
 if(f>.06){const yl=52-44*f,hw=4+26*(1-f);k.shape([[-33,52],[33,52],[hw,yl],[-hw,yl]].map(([x,y])=>[X(x),Y(y)]),'Y',{w:LT-.4,sharp:true});}
 if(f>0&&f<.95)k.stroke([[X(0),Y(-4)],[X(0),Y(46-40*f)]],LT-1.2,{taper:[0,0]});
 k.rect(X(-44),Y(-68),X(44),Y(-56),'Y',{w:LT+1});k.rect(X(-44),Y(56),X(44),Y(68),'Y',{w:LT+1});
}
// question mark engraved (nét khắc)
export function hoiI(k,cx,cy,s=1){
 const P=[[-22,-30],[-14,-48],[6,-54],[24,-42],[26,-22],[10,-6],[1,8],[1,18]].map(([x,y])=>[cx+x*s,cy+y*s]);
 k.stroke(P,LT+5,{taper:[.1,.1]});
 k.dot('K',cx+1*s,cy+38*s,5.5*s);
}
// dashed red ellipse: the "bóng lỗi" (red dot chains; accent only)
export function bongLoi(k,cx,cy,rx,ry){
 const n=26;
 for(let i=0;i<n;i++){
  if(i%3===2)continue;
  for(let j=0;j<4;j++){const a=(i+j/4)/n*TAU;k.dot('R',cx+Math.cos(a)*rx,cy+Math.sin(a)*ry,4.4);}
 }
}
// thick red ring made of dot chains, any rounded rectangle (x0,y0,x1,y1,r): the shrinking "blast radius" ring (accent only)
export function ringRR(k,x0,y0,x1,y1,r){
 r=Math.min(r,(x1-x0)/2,(y1-y0)/2);
 const pts=[],arc=(cx,cy,a0)=>{for(let i=0;i<=8;i++){const a=a0+i/8*Math.PI/2;pts.push([cx+Math.cos(a)*r,cy+Math.sin(a)*r]);}};
 arc(x1-r,y0+r,-Math.PI/2);arc(x1-r,y1-r,0);arc(x0+r,y1-r,Math.PI/2);arc(x0+r,y0+r,Math.PI);
 pts.push(pts[0]);
 for(let i=0;i<pts.length-1;i++){
  const [ax,ay]=pts[i],[bx,by]=pts[i+1],L=Math.hypot(bx-ax,by-ay),n=Math.max(1,Math.ceil(L/3.2));
  for(let j=0;j<n;j++){const t=j/n;k.dot('R',lerp(ax,bx,t),lerp(ay,by,t),5.4);}
 }
}
// a double-headed comparison arrow (mono outline)
export function arrow2(k,x0,x1,y,h=14){
 const hl=26,hw=22;
 k.shape([[x0,y],[x0+hl,y-hw],[x0+hl,y-h/2],[x1-hl,y-h/2],[x1-hl,y-hw],[x1,y],[x1-hl,y+hw],[x1-hl,y+h/2],[x0+hl,y+h/2],[x0+hl,y+hw]],'G',{w:LT+1.5,sharp:true});
}

// ───────── village seen from above ─────────
function maiTop(k,cx,cy,w,h,fill){
 k.rect(cx-w/2,cy-h/2,cx+w/2,cy+h/2,fill,{w:LT+1});
 k.stroke([[cx-w/2+4,cy],[cx+w/2-4,cy]],LT);
 if(fill)for(let i=1;i<4;i++){const x=cx-w/2+i*w/4;k.cut(fill,[[x,cy-h/2+5],[x,cy-4]],2.2);k.cut(fill,[[x,cy+4],[x,cy+h/2-5]],2.2);}
}
// kind 0 = xóm Chợ, 1 Gốm (river), 2 Chè (hill), 3 Chài (pond), 4 Lụa (field). flagF 0..1 = how high the flag is; the box is fixed by k.reserve (x ±90, y -100..+60) so the unit stays symmetric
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
 // flag pole + flag (raised)
 const px=kind===0?cx+4:cx-14;
 k.stroke([[px,cy-(kind===0?34:36)],[px,cy-96]],LT+1);
 if(flagF>0){const ty=lerp(cy-60,cy-96,Math.min(1,flagF));k.shape([[px+2,ty],[px+36,ty+11],[px+2,ty+24]],'R',{w:LT,sharp:true});}
}
