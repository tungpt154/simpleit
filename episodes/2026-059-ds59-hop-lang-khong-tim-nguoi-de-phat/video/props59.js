// ds59 props: drawn with the kit only. No lettering inside any picture (every word on screen is a label set by scene.js / main.js).
// Colour rules: front sheets use all five inks; the BACK sheet (beats 6-11) uses teal blocks + black line, red only where the scene turns k.accent on.
import {ell,q,LW,LT} from './kit.js';
import {userI,tickI,glyph} from './props.js';
import {quaCan,hourglass,miniStall} from './props54.js';
import {tamLe} from './props56.js';

// —— a tipped-over basket (thúng nghiêng) with a few things spilled beside it
export function thungNghieng(k,cx,by,s=1){
 k.at(cx,by,s,1,()=>{
  k.shape(ell(0,-34,50,32,14,-.5),'Y',{w:LT+2});
  for(let i=-1;i<=1;i++)k.cut('Y',q([-30+i*22,-40],[-22+i*22,-34],[-12+i*22,-26],4),2.4);
  k.shape(ell(-14,-52,24,11,10,-.5),null,{w:LT});
  [[70,-8,12,8],[104,-6,9,6],[88,-22,8,6]].forEach(([x,y,rx,ry])=>k.shape(ell(x,y,rx,ry,8),null,{w:LT}));
 });
}
// —— a bamboo stick lying on the ground (not held by anyone): len = length; nodes every ~60 px; both ends closed
export function gayTre(k,cx,by,len=300){
 const x0=cx-len/2,x1=cx+len/2;
 k.shape([[x0+4,by-24],[x1-4,by-24],[x1,by-18],[x1,by-6],[x1-4,by],[x0+4,by],[x0,by-6],[x0,by-18]],'Y',{w:LT+2,sharp:true});
 for(let x=x0+len*.25;x<x1-10;x+=len*.25)k.stroke([[x,by-24],[x,by]],LT+1);
 k.cut('Y',[[x0+12,by-16],[x0+len*.22,by-16]],2.2);
}
// —— the old rule paper (tờ lệ cũ): stained paper with ruled glyph lines, a bent corner and some specks; no lettering
export function leCu(k,cx,cy,w,h){
 tamLe(k,cx,cy,w,h);
 k.shape([[cx+w/2-18,cy-h/2],[cx+w/2,cy-h/2+18],[cx+w/2-18,cy-h/2+18]],null,{w:LT,sharp:true});
 [[-.3,.36],[.1,.4],[.34,-.34],[-.38,-.36]].forEach(([a,b])=>k.dot('K',cx+a*w,cy+b*h,2.2));
}
// —— pointing hand (ngón tay chỉ), pointing right
export function ngonChi(k,cx,cy,s=1){
 k.at(cx,cy,s,1,()=>{
  k.shape([[-34,-18],[6,-18],[6,-30],[60,-30],[60,-14],[14,-10],[34,-6],[34,26],[-34,26]],null,{w:LT+2,sharp:true});
  [-14,0,14].forEach(y=>k.stroke([[-30,y+14],[-8,y+14]],LT-.5));
  k.stroke([[10,-14],[56,-18]],LT-1);
 });
}
// —— tunic (áo) with a paper slip tucked in; sunk = how far the slip has gone in (0 sticking out, 1 gone)
export function aoGiau(k,cx,cy,s=1,sunk=1){
 k.at(cx,cy,s,1,()=>{
  k.shape([[-44,-48],[-18,-58],[18,-58],[44,-48],[62,-8],[40,0],[34,-14],[34,52],[-34,52],[-34,-14],[-40,0],[-62,-8]],'G',{w:LT+2,sharp:true});
  k.shape([[-12,-58],[0,-42],[12,-58]],null,{w:LT,sharp:true});
  if(sunk<1){const y=-86+sunk*70;k.shape([[-20,y],[20,y],[20,y+28],[-20,y+28]],null,{w:LT+1,sharp:true});k.stroke([[-12,y+10],[12,y+10]],LT-1);}
 });
}
// —— pictograms for the back-sheet boxes (≈ 80 px)
export function icoThung(k,x,y,s=1){thungNghieng(k,x-10*s,y+34*s,.62*s);}
export function icoCanLe(k,x,y,s=1){leCu(k,x-26*s,y,48*s,60*s);quaCan(k,x+36*s,y+30*s,.9*s);}
export function icoNguoiTich(k,x,y,s=1){userI(k,x-26*s,y,26*s);tickI(k,x+34*s,y+2*s,20*s);}
// —— the big old-rule + weight picture of the "why" cell
export function canLeBig(k,x,y,s=1){leCu(k,x-40*s,y,84*s,104*s);quaCan(k,x+60*s,y+50*s,1.5*s);}

// —— the big sheet on the hall's post (tờ biên bản): a red post behind, a paper with three cells, each a pictogram only. lit[i] = cell i printed
export function tamBienBan(k,cx,top,w,h,{lit=[1,1,1],post=true,bottom=null}={}){
 const x0=cx-w/2,x1=cx+w/2,ch=h/3;
 if(post)k.rect(cx-30,top-50,cx+30,bottom??top+h+60,'R',{w:LT+2});
 k.rect(x0,top,x1,top+h,null,{w:LW});
 k.stroke([[x0,top+ch],[x1,top+ch]],LT+1,{taper:[0,0]});k.stroke([[x0,top+2*ch],[x1,top+2*ch]],LT+1,{taper:[0,0]});
 [x0+30,x1-30].forEach(x=>k.dot('K',x,top+12,4));
 const sc=Math.min(1,ch/150),cy=i=>top+ch*(i+.5);
 if(lit[0]){quaCan(k,cx-w*.2,cy(0)+34*sc,1.1*sc);miniStall(k,cx+w*.14,cy(0)+36*sc,64*sc,56*sc);}
 if(lit[1]){leCu(k,cx-w*.2,cy(1),52*sc,66*sc);quaCan(k,cx+w*.16,cy(1)+34*sc,1.1*sc);}
 if(lit[2]){userI(k,cx-w*.2,cy(2),24*sc);hourglass(k,cx+w*.16,cy(2),30*sc,52*sc,.4);}
}
// —— a stack of n sheets (biên bản) lying on top of each other, offset a little; w x 14 each
export function chongBienBan(k,cx,by,n,w=150){
 const sp=Math.min(26,Math.max(16,w*.13));
 for(let i=0;i<n;i++){const y=by-i*sp,o=(i%2?8:-8);k.rect(cx-w/2+o,y-sp+4,cx+w/2+o,y,i===n-1?'G':null,{w:LT+1});}
}
// —— open sheet held by a reader (small, no lettering)
export function toMo(k,cx,cy,w=34,h=26){k.rect(cx-w/2,cy-h/2,cx+w/2,cy+h/2,null,{w:LT});k.stroke([[cx-w*.3,cy-3],[cx+w*.3,cy-3]],LT-1.5);k.stroke([[cx-w*.3,cy+5],[cx+w*.15,cy+5]],LT-1.5);}
// —— a small empty / ticked square
export function oTich(k,cx,cy,r,state='empty',red=false){
 if(state==='tick'&&red){k.shape([[cx-r,cy-r],[cx+r,cy-r],[cx+r,cy+r],[cx-r,cy+r]],'R',{w:LT+1,sharp:true});k.cut('R',[[cx-r*.5,cy],[cx-r*.1,cy+r*.45],[cx+r*.55,cy-r*.45]],4.4);return;}
 k.rect(cx-r,cy-r,cx+r,cy+r,null,{w:LT+2});
 if(state==='tick')k.stroke([[cx-r*.5,cy],[cx-r*.1,cy+r*.45],[cx+r*.55,cy-r*.45]],LT+3);
}
