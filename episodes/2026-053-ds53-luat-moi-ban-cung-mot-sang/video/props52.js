// ds52 props. Every closed outline goes through k.shape / k.rect (print.js carve closes the ring itself); open edges use k.stroke.
// Back-sheet pieces avoid red/yellow except where scene.js sets the single accent. Everything is drawn with the kit (no lettering).
import {ell,q,LW,LT} from './kit.js';
import {lantern,hom,sack,soOpen,motifStrip,glyph,paperSlip,lampMono,bookIcon,userI,diemCanh,plusI,lockI} from './props.js';

const TAU=Math.PI*2;
// a torn hole: the paper under it is knocked out, a dashed outline marks the edge
export function holeI(k,cx,cy,rx,ry,seg=16){
 k.knock(ell(cx,cy,rx,ry,20));
 for(let i=0;i<seg;i+=2){
  const a0=i/seg*TAU,a1=(i+1)/seg*TAU,pts=[];
  for(let j=0;j<=3;j++){const a=a0+(a1-a0)*j/3;pts.push([cx+Math.cos(a)*rx,cy+Math.sin(a)*ry]);}
  k.stroke(pts,LT,{taper:[0,0]});
 }
}
// four bars forming a square ring (each its own closed rect, so no edge goes missing)
export function ringBars(k,cx,cy,half,t,fill){
 // outer closed rect (coloured) then an inner closed rect that knocks the middle out: both outlines are whole, so corners meet exactly
 k.rect(cx-half,cy-half,cx+half,cy+half,fill,{w:LT+1});
 k.rect(cx-half+t,cy-half+t,cx+half-t,cy+half-t,null,{w:LT+1});
}
// roof seen from above (kho at the centre of the plan)
export function khoTop(k,cx,cy,w,h,mono=false){
 const F=mono?null:'R';
 k.rect(cx-w/2,cy-h/2,cx+w/2,cy+h/2,F,{w:LW});
 if(mono){k.stroke([[cx-w/2+8,cy],[cx+w/2-8,cy]],LT+2);return;}
 k.stroke([[cx-w/2+8,cy],[cx+w/2-8,cy]],LT+2);
 for(let i=1;i<6;i++){const x=cx-w/2+i*w/6;k.cut('R',[[x,cy-h/2+8],[x,cy-6]],2.4);k.cut('R',[[x,cy+6],[x,cy+h/2-8]],2.4);}
}
// war drum on a stand (trống). s ~ 1 => 130 wide, 150 high
export function trong(k,cx,by,s=1){
 k.at(cx,by,s,1,()=>{
  k.stroke([[-56,-4],[-30,-62]],LT+2);k.stroke([[56,-4],[30,-62]],LT+2);
  k.shape([[-62,-120],[62,-120],[70,-70],[62,-30],[-62,-30],[-70,-70]],'R',{w:LW,sharp:true});
  k.cut('R',[[-60,-100],[60,-100]],3);k.cut('R',[[-60,-50],[60,-50]],3);
  k.shape(ell(0,-120,62,14,14),'Y',{w:LT+1});
 });
}
// the same drum for the back sheet (no colour)
export function trongMono(k,cx,by,s=1){
 k.at(cx,by,s,1,()=>{
  k.stroke([[-56,-4],[-30,-62]],LT+2);k.stroke([[56,-4],[30,-62]],LT+2);
  k.shape([[-62,-120],[62,-120],[70,-70],[62,-30],[-62,-30],[-70,-70]],null,{w:LW,sharp:true});
  k.stroke([[-60,-100],[60,-100]],LT);k.stroke([[-60,-50],[60,-50]],LT);
  k.shape(ell(0,-120,62,14,14),null,{w:LT+1});
 });
}
// small door in a wall (closed). local: feet-centre origin
export function doorI(k,cx,by,w,h,fill='Y'){
 k.rect(cx-w/2,by-h,cx+w/2,by,fill,{w:LW-1});
 if(fill)for(let i=1;i<4;i++)k.cut(fill,[[cx-w/2+i*w/4,by-h+8],[cx-w/2+i*w/4,by-8]],2.4);
 k.dot('K',cx+w/2-14,by-h*.45,4.5);
}
// house front with a roof (small village houses; fill G walls = night)
export function nha(k,cx,by,w,h,wall='G'){
 k.rect(cx-w/2,by-h,cx+w/2,by,wall,{w:LW-1});
 k.shape([[cx-w/2-8,by-h],[cx-w*.32,by-h-h*.34],[cx+w*.32,by-h-h*.34],[cx+w/2+8,by-h]],'R',{w:LW-1,sharp:true});
}
// bridge seen from the side (cầu): arch + rails
export function cau(k,cx,by,w){
 const x0=cx-w/2,x1=cx+w/2;
 k.shape([[x0,by-30],[x1,by-30],[x1,by-14],[cx+w*.2,by-10],[cx,by-4],[cx-w*.2,by-10],[x0,by-14]],'Y',{w:LW-1,sharp:true});
 for(let i=1;i<9;i++)k.cut('Y',[[x0+i*w/9,by-27],[x0+i*w/9,by-16]],2.2);
 k.stroke([[x0+10,by-30],[x0+10,by-84]],LT+2);k.stroke([[x1-10,by-30],[x1-10,by-84]],LT+2);k.stroke([[x0+10,by-84],[x1-10,by-84]],LT+2);k.stroke([[x0+10,by-56],[x1-10,by-56]],LT);
}
// copy-chest (hòm bản sao): box with a lid and a ledger stack, a carrying pole
export function homSao(k,cx,by,s=1){
 k.at(cx,by,s,1,()=>{
  k.rect(-60,-70,60,0,'G',{w:LW});k.shape([[-68,-70],[-56,-96],[56,-96],[68,-70]],'R',{w:LW-1,sharp:true});
  k.cut('G',[[-44,-40],[44,-40]],2.6);k.dot('K',0,-52,5);
 });
}
// weight (quả cân): ONE function, used for all five stalls so no copy can differ
export function quaCan(k,cx,by,s=1){
 k.at(cx,by,s,1,()=>{
  k.shape([[-24,0],[24,0],[18,-34],[-18,-34]],'K',{w:LT+1,sharp:true});
  k.stroke(q([-10,-34],[-12,-52],[0,-52],4).concat(q([0,-52],[12,-52],[10,-34],4)),LT+1);
 });
}
// small icons for the plan callouts and the back-sheet rows. Designed ~100 x 80 around (cx, cy); sc scales everything (nested k.at() calls do not compose, so each size is scaled by hand)
export function icoLayer(k,i,cx,cy,mono=false,sc=1){
 const X=v=>cx+v*sc,Y=v=>cy+v*sc,lt=Math.max(1.2,LT*Math.max(.6,sc));
 if(i===0){ // trạm ở cổng: guard hut
  if(mono){k.rect(X(-30),Y(-6),X(30),Y(34),null,{w:LT+1});k.shape([[X(-44),Y(-6)],[X(-30),Y(-34)],[X(30),Y(-34)],[X(44),Y(-6)]],null,{w:LT+1,sharp:true});k.rect(X(-14),Y(8),X(14),Y(34),null,{w:LT});}
  else diemCanh(k,cx,Y(36),.26*sc);
 }
 else if(i===1){ // tờ có dấu: paper with a seal
  k.rect(X(-40),Y(-28),X(40),Y(28),null,{w:LT+1});
  for(let j=0;j<3;j++)k.stroke([[X(-28),Y(-14+j*12)],[X(8),Y(-14+j*12)]],lt);
  k.dot(mono?'K':'R',X(22),Y(14),8*sc);
 }
 else if(i===2){ // sổ quyền
  soOpen(k,cx,cy,86*sc,60*sc,{rows:3,mono});
 }
 else if(i===3){ // hòm giữ chìa
  if(mono){k.rect(X(-30),Y(-8),X(30),Y(30),null,{w:LT+1});k.shape([[X(-36),Y(-8)],[X(-28),Y(-26)],[X(28),Y(-26)],[X(36),Y(-8)]],null,{w:LT+1,sharp:true});k.dot('K',cx,Y(8),4*sc);}
  else hom(k,cx,Y(34),.3*sc);
 }
 else if(i===4){ // sổ mật mã: ledger with rows of glyphs
  soOpen(k,cx,cy,86*sc,60*sc,{rows:0,mono});motifStrip(k,X(-20),Y(-8),32*sc,'ink','R',1,1.8);motifStrip(k,X(20),Y(8),32*sc,'ink','R',1,1.8);
 }
 else if(i===5){ // sổ ra vào
  soOpen(k,cx,cy,86*sc,60*sc,{rows:2,mono});
  k.stroke([[X(-30),Y(18)],[X(-20),Y(24)],[X(-8),Y(10)]],lt);
 }
 else{ // tuần đêm: lantern and drum
  if(mono){lampMono(k,X(-22),Y(-2),.7*sc);trongMono(k,X(34),Y(34),.34*sc);}
  else{lantern(k,X(-22),cy,.7*sc);trong(k,X(34),Y(34),.34*sc);}
 }
}
// vertical slice for the back-sheet diagrams: bar with gaps (holes). gaps = [[y0,y1],...]; drawn as separate closed rects
export function slice(k,cx,w,top,bot,gaps,fill=null,pat=0){
 const g=[...gaps].sort((a,b)=>a[0]-b[0]);let y=top;const segs=[];
 for(const [a,b] of g){if(a>y)segs.push([y,a]);y=Math.max(y,b);}
 if(bot>y)segs.push([y,bot]);
 segs.forEach(([a,b])=>{
  if(b-a<4)return;
  if(pat===3){const r=Math.min(10,(b-a)/3),x0=cx-w/2,x1=cx+w/2;k.shape([[x0+r,a],[x1-r,a],[x1,a+r],[x1,b-r],[x1-r,b],[x0+r,b],[x0,b-r],[x0,a+r]],fill,{w:LT+1});}
  else k.rect(cx-w/2,a,cx+w/2,b,fill,{w:LT+1});
  if(pat===0&&fill)for(let yy=a+12;yy<b-6;yy+=22)k.cut(fill,[[cx-w/2+8,yy],[cx+w/2-8,yy]],2.4);
  if(pat===1&&b-a>20)for(let yy=a+14;yy<b-8;yy+=26)k.stroke([[cx-w/2+8,yy+6],[cx+w/2-8,yy-6]],LT-1);
  if(pat===2&&fill)for(let xx=cx-w/2+10;xx<cx+w/2-6;xx+=18)k.cut(fill,[[xx,a+8],[xx,b-8]],2.4);
 });
}
// magnifier: lens (black ring) + handle; the handle carries the red accent when k.accent is on
export function kinhLup(k,cx,cy,r){
 k.shape(ell(cx,cy,r,r,20),null,{w:LW});
 k.shape([[cx+r*.62,cy+r*.62],[cx+r*.62+14,cy+r*.62-14],[cx+r*1.8+14,cy+r*1.8-14],[cx+r*1.8-2,cy+r*1.8+2]],'R',{w:LT+1,sharp:true});
}
// brick (viên gạch)
export function gach(k,cx,by,s=1){
 k.at(cx,by,s,1,()=>{k.shape([[-30,0],[30,0],[30,-26],[-30,-26]],'R',{w:LT+2,sharp:true});k.cut('R',[[-14,-6],[14,-6]],2.4);k.cut('R',[[-14,-18],[14,-18]],2.4);});
}
// gear (bánh răng) as a proper outline: teeth are part of the ring, hub is a hole
export function banhRang(k,cx,cy,r,rot=0){
 const pts=[],n=10;
 for(let i=0;i<n;i++){const a=rot+i/n*TAU,b=TAU/n;
  [[-.28,.82],[-.16,1],[.16,1],[.28,.82]].forEach(([da,rr])=>pts.push([cx+Math.cos(a+da*b*1.5)*r*rr,cy+Math.sin(a+da*b*1.5)*r*rr]));}
 k.shape(pts,null,{w:LT+2,sharp:true});k.shape(ell(cx,cy,r*.32,r*.32,12),null,{w:LT+1});
}
// stall (quầy) with goods; kind 0..4 = gạo, bát, chè, cá, lụa. Same footprint for all.
export function quay(k,cx,by,kind){
 k.at(cx,by,1,1,()=>{
  k.rect(-62,-70,62,-52,'Y',{w:LW-2});
  k.stroke([[-48,-52],[-52,0]],LT+2);k.stroke([[48,-52],[52,0]],LT+2);
 });
 if(kind===0)sack(k,cx-4,by-70,.5);
 if(kind===1)k.at(cx,by-70,1,1,()=>{[-26,26].forEach(x=>k.shape([[x-20,-22],[x+20,-22],[x+12,0],[x-12,0]],'G',{w:LT+1,sharp:true}));});
 if(kind===2)k.at(cx,by-70,1,1,()=>{k.shape([[-34,0],[34,0],[44,-34],[-44,-34]],'G',{w:LT+1,sharp:true});k.cut('G',[[-30,-14],[30,-14]],2.4);});
 if(kind===3)k.at(cx,by-70,1,1,()=>{k.shape([[-40,-12],[-14,-30],[20,-24],[40,-34],[40,-4],[20,-12],[-14,-2]],'G',{w:LT+1,sharp:true});k.dot('K',-24,-17,3.4);});
 if(kind===4)k.at(cx,by-70,1,1,()=>{k.shape([[-40,0],[40,0],[40,-12],[-40,-12]],'R',{w:LT+1,sharp:true});k.shape([[-36,-12],[36,-12],[36,-26],[-36,-26]],'Y',{w:LT+1,sharp:true});});
}

// low fence row of one material (kind 0 bamboo, 1 planks, 2 woven teal). gaps = [[x0,x1],...] left open
export function rao(k,kind,y0,y1,x0,x1,gaps=[]){
 const inGap=x=>gaps.some(([a,b])=>x+24>a&&x<b);
 for(let x=x0;x+24<=x1+1;x+=30){
  if(inGap(x))continue;
  if(kind===0){k.shape([[x,y1],[x,y0+10],[x+12,y0],[x+24,y0+10],[x+24,y1]],'Y',{w:LT+1,sharp:true});}
  else if(kind===1){k.rect(x,y0,x+24,y1,null,{w:LT+1});k.stroke([[x+4,y0+(y1-y0)*.4],[x+20,y0+(y1-y0)*.4]],LT-1);}
  else{k.rect(x,y0,x+24,y1,'G',{w:LT+1});k.cut('G',[[x+5,y0+8],[x+19,y1-8]],2.4);}
 }
 const segs=[];let a=x0;
 for(let x=x0;x<=x1;x+=30){if(inGap(x)){if(x-a>30)segs.push([a,x-6]);a=x+30;}}
 if(x1-a>30)segs.push([a,x1]);
 segs.forEach(([s,e])=>k.stroke([[s,y0+(y1-y0)*.45],[e,y0+(y1-y0)*.45]],LT+1));
}
