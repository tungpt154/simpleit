// ds57 props: promise sign + market gate (one drawing, four prints), landing stage, river, five-xóm map, counting board, notched beam,
// promise sheet + seal, red cloth, shelf, calendar icon, release gate. Every closed outline goes through k.shape / k.rect; no lettering here
// (main.js / scene.js print all text as variables). Colour: front sheet uses red/yellow/teal freely; the back sheet only draws red when the scene sets k.accent.
import {ell,q,LW,LT} from './kit.js';
import {over,canGat,dashed} from './props56.js';
import {glyph,dashRect,userI,soOpen} from './props.js';

const clamp=v=>Math.max(0,Math.min(1,v));
export {over,canGat,dashed};

// ───────── lantern drawn with plain coordinates (props.lantern uses k.at, which cannot be nested inside another k.at) ─────────
export function lamp57(k,cx,cy,s=1,fill='Y'){
 k.stroke([[cx,cy-70*s],[cx,cy-40*s]],LT+1);
 k.shape(ell(cx,cy,32*s,40*s,14),fill,{w:LW-1});
 if(fill){k.cut(fill,[[cx-18*s,cy-14*s],[cx+18*s,cy-14*s]],2.6);k.cut(fill,[[cx-22*s,cy+6*s],[cx+22*s,cy+6*s]],2.6);}
 k.shape([[cx-16*s,cy-40*s],[cx+16*s,cy-40*s],[cx+12*s,cy-50*s],[cx-12*s,cy-50*s]],'R',{w:LT,sharp:true});
 k.shape([[cx-12*s,cy+38*s],[cx+12*s,cy+38*s],[cx+8*s,cy+50*s],[cx-8*s,cy+50*s]],'R',{w:LT,sharp:true});
}

// ───────── parcels ─────────
export function goi(k,cx,by,w=40,h=32,fill=null,tie=true){
 k.rect(cx-w/2,by-h,cx+w/2,by,fill,{w:LT+1});
 k.stroke([[cx,by-h+2],[cx,by-2]],LT-1);k.stroke([[cx-w/2+2,by-h*.5],[cx+w/2-2,by-h*.5]],LT-1);
 if(tie)k.dot('R',cx,by-h*.5,4);
}
// pile: rows from the bottom, e.g. [3,2,1]; centred on cx
export function goiPile(k,cx,by,rows=[3,2,1],w=36,h=30,gap=3){
 rows.forEach((n,r)=>{for(let i=0;i<n;i++){const x=cx+(i-(n-1)/2)*(w+gap);goi(k,x,by-r*(h+gap),w,h,(i+r)%3===0?'Y':null);}});
}

// ───────── the market gate with the promise sign: ONE drawing printed four times (dusk / morning / day / night) ─────────
// pillars x 372-426 and 654-708, roof x 346-734, sign board x 350-730, y 580-742. lamps = how many gate lanterns are lit (0-2). dy = sign drop offset.
export const GATE={x0:346,x1:734,signBox:[350,580+0,730,742]};
export function congCho(k,{lamps=0,dy=0,lampFill='Y'}={}){
 [[372,426],[654,708]].forEach(([a,b])=>{
  k.rect(a,838,b,1100,'R',{w:LW});
  for(let y=868;y<1096;y+=30)k.cut('R',[[a+3,y],[b-3,y]],2.6);
  for(let y=853;y<1096;y+=60)k.cut('R',[[a+27,y],[a+27,y+30]],2.6);
  k.rect(a-10,820,b+10,842,'K',{w:LT});
 });
 // lantern string between the pillars
 k.stroke(q([426,858],[540,888],[654,858],10),LT+1,{taper:[0,0]});
 [[484,879],[596,879]].forEach(([x,y],i)=>{if(i<lamps)lamp57(k,x,y+34,.55,lampFill);});
 k.shape([[346,820],[358,790],[392,770],[688,770],[722,790],[734,820],[706,838],[374,838]],'G',{w:LW,sharp:true});
 for(let r=0;r<3;r++)for(let i=0;i<14;i++){const x=388+i*24+(r%2)*12,y=788+r*15;if(x>700)continue;k.cut('G',q([x-9,y+3],[x,y-5],[x+9,y+3],4),2.4);}
 k.rect(372,756,708,772,'K',{w:LT});
 // sign: posts, wooden frame, paper panel inside (the text is printed by main.js into this panel)
 k.rect(398,742,412,758,'K',{w:LT,sharp:true});k.rect(668,742,682,758,'K',{w:LT,sharp:true});
 k.rect(350,580+dy,730,742+dy,'Y',{w:LW});
 k.rect(362,592+dy,718,730+dy,null,{w:LT+1});
 [[356,586],[724,586],[356,736],[724,736]].forEach(([x,y])=>k.dot('K',x+(x<540?4:-4),y+dy+(y<600?4:-4),3));
}

// ───────── landing stage with boat (local coordinates, drawn through k.at so it can be mirrored) ─────────
export function benDo(k,cx,by,{s=.86,dir=1,pile=[3,2,1],lamp=true,lit=1,lampFill='Y'}={}){
 k.at(cx,by,s,dir,()=>{
  k.stroke(q([-80,6],[-40,-4],[0,6],6).concat(q([0,6],[40,16],[80,6],6).slice(1)),LT);
  k.stroke(q([-80,22],[-40,12],[0,22],6).concat(q([0,22],[40,32],[80,22],6).slice(1)),LT);
  k.shape([[-78,-34],[78,-34],[60,2],[-60,2]],null,{w:LW-1,sharp:true});
  k.rect(-82,-40,82,-33,'K',{w:LT});
  k.stroke([[-58,-16],[58,-16]],LT-1);
  k.rect(-76,-84,76,-70,'Y',{w:LT+1});
  [-64,64].forEach(x=>k.rect(x-6,-70,x+6,-40,'K',{w:LT,sharp:true}));
  if(pile&&pile.length)goiPile(k,8,-84,pile,34,30,3);
  if(lamp){k.rect(-74,-206,-66,-84,'K',{w:LT,sharp:true});if(lit)lamp57(k,-70,-166,.42,lampFill);}
 });
}

// ───────── river with a ferry boat (beat 2d sun / 3a rain); x = boat centre ─────────
export function songDo(k,x,{rain=false,load=4,ph=0}={}){
 k.stroke(q([190,780],[540,740],[890,780],14),LT+1);                            // far bank
 [230,330,760,850].forEach((bx,i)=>{k.stroke([[bx,780-((i*7)%14)],[bx-8,744]],LT-1);k.stroke([[bx,780-((i*7)%14)],[bx+8,746]],LT-1);});
 for(let r=0;r<4;r++){const y=860+r*70+((ph+r)%2?4:-4);k.stroke(q([200+r*12,y],[330,y-12],[470,y],8).concat(q([470,y],[600,y+12],[740,y],8).slice(1),q([740,y],[820,y-10],[880-r*12,y],6).slice(1)),LT-.4);}
 const by=950;
 k.shape([[x-130,by-60],[x+130,by-60],[x+96,by+8],[x-96,by+8]],'Y',{w:LW,sharp:true});
 over(k,[[x-130,by-60],[x+130,by-60],[x+96,by+8],[x-96,by+8]],'R');
 k.rect(x-136,by-70,x+136,by-58,'K',{w:LT});
 k.shape([[x-90,by-70],[x-70,by-122],[x+70,by-122],[x+90,by-70]],'G',{w:LW-1,sharp:true});
 for(let i=1;i<6;i++)k.cut('G',[[x-90+i*30,by-76],[x-70+i*21,by-116]],2.4);
 for(let i=0;i<load;i++)goi(k,x-60+i*40,by-70,34,26,i%2?'Y':null);
}

// ───────── the five xóm seen from above (each ≈190×150) ─────────
export function xomCho(k,cx,cy){
 k.rect(cx-80,cy-58,cx+80,cy+66,'Y',{w:LW});
 k.shape([[cx-92,cy-54],[cx-66,cy-92],[cx+66,cy-92],[cx+92,cy-54]],'R',{w:LW-1,sharp:true});
 k.rect(cx-62,cy-40,cx-14,cy+66,null,{w:LT+1});k.rect(cx+14,cy-40,cx+62,cy+66,null,{w:LT+1});
 goi(k,cx-38,cy+66,34,26);goi(k,cx+38,cy+66,34,26,'Y');
}
export function xomGom(k,cx,cy){
 k.shape([[cx-72,cy+66],[cx-60,cy+4],[cx-20,cy-30],[cx+20,cy-30],[cx+60,cy+4],[cx+72,cy+66]],'R',{w:LW,sharp:true});
 k.shape(ell(cx,cy+42,26,22,10),'K',{w:LT+1});
 k.rect(cx-14,cy-62,cx+14,cy-28,null,{w:LT+1});
 for(let i=0;i<3;i++)k.stroke(q([cx-4+i*4,cy-70-i*20],[cx+16-i*4,cy-84-i*20],[cx-2,cy-98-i*20],5),LT,{taper:[0,.7]});
}
export function xomChe(k,cx,cy){
 k.shape(q([cx-90,cy+66],[cx-40,cy-70],[cx+10,cy+4],8).concat(q([cx+10,cy+4],[cx+50,cy-44],[cx+90,cy+66],8).slice(1)),'G',{w:LW});
 for(let r=0;r<3;r++)k.cut('G',[[cx-52+r*14,cy+52-r*22],[cx+60-r*18,cy+52-r*22]],3);
 for(let i=0;i<4;i++)k.dot('Y',cx-48+i*30,cy+30-(i%2)*12,5);
}
export function xomChai(k,cx,cy){
 k.rect(cx-92,cy-58,cx+92,cy+66,'G',{w:LW});
 for(let r=0;r<3;r++)k.cut('G',q([cx-76,cy-30+r*30],[cx-38,cy-42+r*30],[cx,cy-30+r*30],6).concat(q([cx,cy-30+r*30],[cx+38,cy-18+r*30],[cx+76,cy-30+r*30],6).slice(1)),3);
 k.shape([[cx-34,cy+30],[cx+34,cy+30],[cx+22,cy+54],[cx-22,cy+54]],'Y',{w:LT+1,sharp:true});
}
export function xomLua(k,cx,cy){
 k.rect(cx-92,cy-58,cx+92,cy+66,'Y',{w:LW});
 for(let r=0;r<5;r++)k.cut('Y',[[cx-80,cy-40+r*26],[cx+80,cy-40+r*26]],3);
 k.shape([[cx-22,cy-12],[cx+22,cy-12],[cx+22,cy+8],[cx-22,cy+8]],'R',{w:LT+1,sharp:true});
}

// ───────── counting board (bảng đếm): two columns, upright black strokes (on time) and slanted red strokes (late). ONE function for the front sheet and the shrunk back-sheet icon.
// (cx,top) = board top centre, w×h, legs go down legH. ok = number of upright strokes shown, late = number of slanted strokes shown. mono: late stroke in black, no red/yellow.
export function bangDem(k,cx,top,w,h,{ok=0,late=0,legH=0,mono=false,cap=7,capLate=2}={}){
 const x0=cx-w/2,x1=cx+w/2;
 if(legH)[x0+w*.16,x1-w*.16].forEach(x=>k.rect(x-5,top+h,x+5,top+h+legH,'K',{w:LT,sharp:true}));
 k.rect(x0,top,x1,top+h,mono?null:'Y',{w:LW-1});
 k.rect(x0+7,top+7,x1-7,top+h-7,null,{w:LT});
 k.stroke([[cx,top+10],[cx,top+h-10]],LT+1);
 const cw=w/2-14,rowsN=2,per=Math.ceil(cap/rowsN),pitch=Math.min(18,cw/(per+.4)),rh=(h-34)/rowsN;
 for(let i=0;i<cap;i++){
  if(i>=ok)break;
  const r=Math.floor(i/per),c=i%per,x=x0+16+pitch*(c+.5)+4,y0=top+16+r*rh;
  k.stroke([[x,y0+4],[x,y0+rh-12]],w>200?LT+6:LT+2,{taper:[.05,.05]});
 }
 for(let i=0;i<capLate;i++){
  if(i>=late)break;
  const x=cx+16+pitch*(i+.5)+4,y0=top+16;
  if(!mono)k.accent=true;
  k.stroke([[x-pitch*.5,y0+4],[x+pitch*.5,y0+rh-12]],w>200?LT+6:LT+2,{taper:[.05,.05]});
  if(!mono)k.accent=false;
 }
}

// ───────── notched wooden beam (error-budget bar of the story). n notches in total, dropped = how many have been struck off from the RIGHT end.
export function thanhGo(k,x0,x1,cy,h,{n=10,dropped=0,glow=false,mono=false}={}){
 if(glow)k.rect(x0-9,cy-h/2-9,x1+9,cy+h/2+9,null,{w:LT});
 k.rect(x0,cy-h/2,x1,cy+h/2,mono?null:'Y',{w:LW});
 if(!mono)over(k,[[x0+3,cy-h/2+3],[x1-3,cy-h/2+3],[x1-3,cy+h/2-3],[x0+3,cy+h/2-3]],'R');
 const pitch=(x1-x0)/(n+1);
 for(let i=0;i<n;i++){
  const x=x0+pitch*(i+1);
  if(i>=n-dropped)continue;
  k.stroke([[x,cy-h/2+8],[x,cy+h/2-8]],LT+2,{taper:[.05,.05]});
 }
 return pitch;
}
// a fallen notch (a short bar tumbling on the ground)
export function vachRoi(k,x,y,rot,len=36){
 const c=Math.cos(rot),s=Math.sin(rot);
 k.shape([[-len/2,-5],[len/2,-5],[len/2,5],[-len/2,5]].map(([a,b])=>[x+a*c-b*s,y+a*s+b*c]),'Y',{w:LT+1,sharp:true});
}

// ───────── promise sheet (tờ lời hứa): paper with ornament lines, no lettering. seal = 'R' red seal / 'mono' indigo seal / null; pay draws a rice basket line.
export function thungGao(k,cx,cy,r=26,fillCol='Y'){
 k.shape(ell(cx,cy,r,r*.55,14),fillCol,{w:LT+1});
 k.shape([[cx-r,cy],[cx+r,cy],[cx+r*.7,cy+r*.7],[cx-r*.7,cy+r*.7]],null,{w:LT+1,sharp:true});
 for(let i=0;i<5;i++)k.dot('K',cx-r*.6+i*r*.3,cy-r*.12+(i%2)*3,1.8);
}
export function toLoiHua(k,cx,cy,w,h,{seal=null,pay=false,rows=3}={}){
 k.rect(cx-w/2,cy-h/2,cx+w/2,cy+h/2,null,{w:LW-1});
 k.rect(cx-w/2+8,cy-h/2+8,cx+w/2-8,cy+h/2-8,null,{w:LT-1});
 const gl=w*.14;
 for(let i=0;i<4;i++)glyph(k,i,cx-w*.27+i*w*.18,cy-h/2+h*.17,Math.min(gl*.5,18),'ink','R',2.2);
 for(let r=0;r<rows;r++)k.stroke([[cx-w*.36,cy-h*.12+r*h*.13],[cx+w*.36,cy-h*.12+r*h*.13]],LT-1);
 if(seal==='R'){k.rect(cx+w*.1,cy+h*.14,cx+w*.34,cy+h*.14+w*.24,'R',{w:LT,sharp:true});k.cutDot('R',cx+w*.22,cy+h*.14+w*.12,w*.05);}
 if(seal==='mono')k.rect(cx+w*.1,cy+h*.14,cx+w*.34,cy+h*.14+w*.24,'G',{w:LT,sharp:true});
 if(pay)thungGao(k,cx-w*.22,cy+h*.3,Math.min(w*.1,22),'Y');
}
// seal on a handle (con dấu)
export function conDau(k,cx,by,s=1){
 k.at(cx,by,s,1,()=>{
  k.rect(-30,-30,30,0,'R',{w:LW-1});k.cutDot('R',0,-15,7);
  k.rect(-12,-100,12,-30,'K',{w:LT+1,sharp:true});
  k.shape(ell(0,-108,24,12,10),'K',{w:LT});
 });
}

// ───────── red cloth thrown over an object (box = [x0,y0,x1,y1], drop 0..1)
export function vaiDo(k,x0,y0,x1,y1,drop=1){
 const y=y0+(y1-y0)*clamp(drop),w=x1-x0;
 k.shape([[x0-6,y0],[x1+6,y0],[x1+10,y],[x0+w*.8,y-10],[x0+w*.6,y+6],[x0+w*.4,y-8],[x0+w*.2,y+6],[x0-10,y]],'R',{w:LW-1,sharp:true});
 for(let i=1;i<4;i++)k.cut('R',[[x0+w*i/4,y0+8],[x0+w*i/4+(i-2)*4,y-14]],2.4);
}
// shelf with n planks (empty). x0..x1, from y0 down to by
export function ke(k,x0,x1,y0,by,planks=3){
 [x0+8,x1-8].forEach(x=>k.rect(x-7,y0,x+7,by,'Y',{w:LT+1,sharp:true}));
 for(let i=0;i<planks;i++){const y=y0+(by-y0)*(i+.5)/planks+10;k.rect(x0,y-8,x1,y+8,'Y',{w:LT+1,sharp:true});}
}
// calendar icon (month grid)
export function lichI(k,cx,cy,w=88,h=84,{mono=true}={}){
 k.rect(cx-w/2,cy-h/2,cx+w/2,cy+h/2,null,{w:LT+2});
 k.rect(cx-w/2,cy-h/2,cx+w/2,cy-h/2+20,'G',{w:LT,sharp:true});
 for(let r=0;r<3;r++)for(let c=0;c<4;c++)k.rect(cx-w/2+10+c*(w-20)/4,cy-h/2+30+r*17,cx-w/2+10+c*(w-20)/4+(w-20)/4-5,cy-h/2+30+r*17+12,null,{w:2,sharp:true});
}
// release gate: two posts, a bar that closes (closed 0..1). Carries a weight and a lever icon above (drawn by the scene).
export function congPhatHanh(k,cx,cy,w,h,closed=0){
 const x0=cx-w/2,x1=cx+w/2;
 k.rect(x0,cy-h/2,x0+22,cy+h/2,'G',{w:LW-1});k.rect(x1-22,cy-h/2,x1,cy+h/2,'G',{w:LW-1});
 k.rect(x0-8,cy-h/2-22,x1+8,cy-h/2,'G',{w:LW-1});
 const lw=(w-44)/2*clamp(closed);
 if(closed>0.02){k.rect(x0+22,cy+38,x0+22+lw,cy+68,'Y',{w:LT+1,sharp:true});k.rect(x1-22-lw,cy+38,x1-22,cy+68,'Y',{w:LT+1,sharp:true});}
}
// big stamp-like warning triangle is drawn by main.js (titles); small black one for diagrams comes from props.bangI
