// ds58 props. Every closed outline goes through k.shape / k.rect; open edges use k.stroke. Nothing here carries lettering.
// One drawing per object: the night sky, the market gate with its sign, the warehouse door, running silhouettes, the role board (ván vai),
// the village hall, the order scroll, the folded record sheet, the bamboo fence, the pile of baskets, the river and the boat.
// Pieces never tag themselves (the scene wraps what belongs together in one tag) except the night sky, which is a background item.
import {ell,q,LW,LT} from './kit.js';
import {over,dashed} from './props56.js';
import {dashRect} from './props.js';

const TAU=Math.PI*2;
const clamp=v=>Math.max(0,Math.min(1,v));
export const ease=v=>{v=clamp(v);return v*v*(3-2*v);};

// —— night: a teal band of sky with paper stars and an optional moon (background item, centred on x = 540)
export function nightSky(k,{y0=500,y1=780,x0=183,x1=897,moon=null,seed=1}={}){
 k.tag('night',()=>{
  k.rect(x0,y0,x1,y1,'G',{line:false});
  for(let i=0;i<5;i++){const y=y0+30+i*((y1-y0-50)/4);k.cut('G',[[x0+30+(i%2)*60,y],[x1-30-((i+1)%2)*60,y]],2.4);}
  const R=n=>{const v=Math.sin(seed*91.7+n*12.9898)*43758.5453;return v-Math.floor(v);};
  for(let i=0;i<16;i++){const x=x0+40+R(i)*(x1-x0-80),y=y0+24+R(i+40)*(y1-y0-48);k.cutDot('G',x,y,2.6+R(i+80)*2.4);}
  if(moon){const [mx,my,mr]=moon;k.shape(ell(mx,my,mr,mr,22),null,{w:LW});k.stroke(q([mx-mr*.45,my+mr*.1],[mx,my+mr*.35],[mx+mr*.45,my+mr*.1],5),LT,{taper:[.2,.2]});}
 },{bg:true});
}

// —— market gate (cổng chợ): two posts, black tiled roof with wide eaves, red beam, a wooden sign hung under it. The sign shows a parcel and a sun, no lettering, no digits.
export function congCho(k,cx,by,w=260,h=226){
 const x0=cx-w/2,x1=cx+w/2,top=by-h;
 k.rect(x0,top+60,x0+24,by,'Y',{w:LT+1});k.rect(x1-24,top+60,x1,by,'Y',{w:LT+1});
 k.shape([[x0-44,top+56],[x0-8,top],[x1+8,top],[x1+44,top+56],[x1+20,top+64],[x0-20,top+64]],'K',{w:LW-1,sharp:true});
 for(let r=0;r<3;r++)k.cut('K',[[x0-16+r*10,top+14+r*14],[x1+16-r*10,top+14+r*14]],2.6);
 k.rect(x0-6,top+64,x1+6,top+82,'R',{w:LT+1});
 const sx0=cx-74,sx1=cx+74,sy0=top+106,sy1=top+184;
 k.stroke([[cx-44,top+82],[cx-44,sy0]],LT);k.stroke([[cx+44,top+82],[cx+44,sy0]],LT);
 k.rect(sx0,sy0,sx1,sy1,'Y',{w:LT+2});
 // parcel (left): box, strap cross, bow
 const px=cx-34,py=(sy0+sy1)/2+4;
 k.rect(px-24,py-20,px+24,py+22,null,{w:LT});
 k.stroke([[px,py-20],[px,py+22]],LT-.4);k.stroke([[px-24,py+1],[px+24,py+1]],LT-.4);
 k.stroke(q([px-12,py-20],[px-6,py-32],[px,py-20],4),LT-.4);k.stroke(q([px,py-20],[px+6,py-32],[px+12,py-20],4),LT-.4);
 // sun (right): disc and eight rays
 const ux=cx+38,uy=py;
 k.shape(ell(ux,uy,13,13,14),null,{w:LT});
 for(let i=0;i<8;i++){const a=i/8*TAU;k.stroke([[ux+Math.cos(a)*19,uy+Math.sin(a)*19],[ux+Math.cos(a)*29,uy+Math.sin(a)*29]],LT-.4,{taper:[0,0]});}
}

// —— warehouse door (kho): frame, red lintel, black opening, two yellow leaves. dl / dr = how far each leaf has been moved to the right (px)
export function khoCua(k,cx,by,w=300,h=200,{dl=0,dr=0}={}){
 const x0=cx-w/2,x1=cx+w/2,top=by-h;
 k.rect(x0-14,top-14,x1+14,by,'Y',{w:LW-1});
 k.rect(x0-34,top-38,x1+34,top-14,'R',{w:LT+1});
 k.rect(x0,top,x1,by,'K',{w:LT});
 const leaf=(a,b)=>{
  k.rect(a,top+4,b,by-2,'Y',{w:LT+2});
  const n=3;for(let i=1;i<n;i++)k.cut('Y',[[a+(b-a)*i/n,top+12],[a+(b-a)*i/n,by-10]],2.4);
  k.stroke([[a+8,top+22],[b-8,by-26]],LT);
 };
 leaf(x0+3+dl,cx-3+dl);leaf(cx+3+dr,x1-3+dr);
 k.dot('K',cx-12+dl,top+h*.55,6);k.dot('K',cx+12+dr,top+h*.55,6);
}

// —— a running silhouette (a person seen small, all black): item = basket | hoe | lamp | stick | bucket. step toggles a bob.
export function bong(k,x,by,s,dir,item='basket',step=0){
 k.at(x,by,s,dir,()=>{
  const b=step%2?-7:0;
  k.limb([[-6,-122+b],[-34,-62],[-58,-10]],[28,24,20],'K');
  k.limb([[8,-122+b],[36,-76],[24,-8]],[28,24,20],'K');
  k.shape([[-38,-266+b],[36,-266+b],[42,-112+b],[-42,-112+b]],'K',{w:LT+2});
  k.limb([[-26,-250+b],[-62,-206],[-84,-170]],[26,22,18],'K');
  k.limb([[26,-250+b],[56,-290+b],[70,-338+b]],[26,22,18],'K');
  k.shape(ell(0,-318+b,40,42,12),'K',{w:LT+2});
  const hy=-338+b;
  if(item==='basket'){k.shape([[40,hy-6],[104,hy-6],[96,hy-44],[48,hy-44]],'K',{w:LT+1,sharp:true});k.cut('K',[[52,hy-26],[92,hy-26]],3);}
  else if(item==='hoe'){k.stroke([[70,hy],[78,hy-120]],LT+4,{taper:[.1,.1]});k.shape([[62,hy-116],[116,hy-126],[110,hy-98],[70,hy-96]],'K',{w:LT,sharp:true});}
  else if(item==='lamp'){k.stroke([[70,hy],[70,hy-30]],LT+2);k.shape(ell(70,hy-58,24,30,10),'R',{w:LT+1});}
  else if(item==='stick'){k.stroke([[64,hy+6],[112,hy-130]],LT+4,{taper:[.1,.1]});}
  else if(item==='bucket'){k.shape([[44,hy-6],[100,hy-6],[90,hy-52],[54,hy-52]],'K',{w:LT+1,sharp:true});k.stroke(q([54,hy-52],[72,hy-84],[90,hy-52],5),LT+1);}
 });
}

// —— the drum of anh Tuần (same drawing as ds29): red barrel on a stand, studs, two sticks (hit = 0 raised, 1 down)
export function trong29(k,cx,by,s,{hit=0,waves=0,mono=false}={}){
 k.at(cx,by,s,1,()=>{
  k.stroke([[-62,-70],[-104,0]],LW,{});k.stroke([[62,-70],[104,0]],LW,{});k.stroke([[-84,-32],[84,-32]],LT+1,{});
  k.shape([[-84,-196],[-96,-130],[-84,-70],[84,-70],[96,-130],[84,-196]],mono?'G':'R',{w:LW,sharp:true});
  for(let i=0;i<6;i++)k.cut(mono?'G':'R',q([-68+i*27,-190],[-74+i*29,-130],[-68+i*27,-76],6),2.2);
  k.stroke(q([-90,-140],[0,-128],[90,-140],8),LT+1.5,{});k.stroke(q([-88,-96],[0,-84],[88,-96],8),LT+1.5,{});
  k.shape(ell(0,-196,84,24,18),null,{w:LW});
  k.shape(ell(0,-196,60,15,16),null,{w:LT-.6});
  for(let i=0;i<9;i++){const a=Math.PI*i/8;k.dot('K',Math.cos(a)*84,-196+Math.sin(a)*24,3.4);}
  [-1,1].forEach(sd=>{const bx=sd*34;k.stroke([[bx,-206],[bx+sd*(hit?14:40),hit?-214:-300]],LT+3,{taper:[.1,.1]});});
  for(let i=0;i<waves;i++){const r=130+i*34;k.stroke(q([r*.55,-196-r*.45],[r*.85,-196],[r*.55,-196+r*.45],8),LT-.4,{taper:[.2,.2]});k.stroke(q([-r*.55,-196-r*.45],[-r*.85,-196],[-r*.55,-196+r*.4],8),LT-.4,{taper:[.2,.2]});}
 });
}

// —— role board (ván vai): wood board hung from a bracket on a post, two cells side by side: lantern (chỉ huy) and indigo pouch with red scarf (báo tin). No lettering.
// tone 'dim' = black board with paper-cut icons (hung and forgotten), 'lit' = yellow board with red/teal icons, 'empty' = bare board with dashed cells
export function tamVanVai(k,cx,top,w,{tone='dim'}={}){   // tone 'mono' = outline board, teal pouch, no red / yellow (back sheet)
 const h=Math.round(w*.54),x0=cx-w/2,x1=cx+w/2,cw=(w-24)/2;
 k.rect(x0-10,top-30,x1+10,top-16,'Y',{w:LT+1});
 k.stroke([[cx-w*.32,top-16],[cx-w*.32,top]],LT);k.stroke([[cx+w*.32,top-16],[cx+w*.32,top]],LT);
 k.rect(x0,top,x1,top+h,tone==='lit'?'Y':tone==='dim'?'K':null,{w:LW-2});
 const cells=[[x0+8+cw/2,top+h/2],[x1-8-cw/2,top+h/2]];
 const r=cw*.26;
 cells.forEach(([x,y],i)=>{
  if(tone==='empty'){dashRect(k,x-cw/2+2,y-h/2+10,x+cw/2-2,y+h/2-10,Math.max(7,w*.04),Math.max(6,w*.035),LT);return;}
  if(tone==='lit'||tone==='mono')k.rect(x-cw/2+2,y-h/2+10,x+cw/2-2,y+h/2-10,null,{w:LT});
  if(tone==='mono'){
   if(i===0){k.shape(ell(x,y,r*.8,r*1.05,14),null,{w:LT+1});k.rect(x-r*.5,y-r*1.25,x+r*.5,y-r*1.05,'K',{w:LT-1});k.rect(x-r*.4,y+r*.98,x+r*.4,y+r*1.2,'K',{w:LT-1});}
   else{k.shape([[x-r*.9,y-r*.7],[x+r*.9,y-r*.7],[x+r*.78,y+r*1.0],[x-r*.78,y+r*1.0]],'G',{w:LT+1,sharp:true});k.stroke([[x-r*.9,y-r*.7],[x+r*.5,y-r*1.4]],LT);}
   return;
  }
  if(i===0){   // lantern
   if(tone==='lit'){k.stroke([[x,y-r*1.55],[x,y-r*1.15]],LT);k.shape(ell(x,y,r*.8,r*1.05,14),'R',{w:LT+1});k.rect(x-r*.5,y-r*1.25,x+r*.5,y-r*1.05,'K',{w:LT-1});k.rect(x-r*.4,y+r*.98,x+r*.4,y+r*1.2,'K',{w:LT-1});}
   else{k.cut('K',ell(x,y,r*.8,r*1.05,14),3,true);k.cut('K',[[x,y-r*1.5],[x,y-r*1.1]],3);k.cut('K',[[x-r*.5,y-r*1.18],[x+r*.5,y-r*1.18]],3);k.cut('K',[[x-r*.4,y+r*1.1],[x+r*.4,y+r*1.1]],3);}
  }else{       // pouch with a red scarf
   const pts=[[x-r*.9,y-r*.7],[x+r*.9,y-r*.7],[x+r*.78,y+r*1.0],[x-r*.78,y+r*1.0]];
   if(tone==='lit'){k.shape(pts,'G',{w:LT+1,sharp:true});k.stroke([[x-r*.9,y-r*.7],[x+r*.5,y-r*1.4]],LT);k.dot('R',x+r*.75,y-r*.55,r*.3);}
   else{k.cut('K',pts,3,true);k.cut('K',[[x-r*.9,y-r*.7],[x+r*.5,y-r*1.4]],3);k.cut('K',ell(x+r*.75,y-r*.55,r*.25,r*.25,8),3,true);}
  }
 });
 return {h};
}

// —— post of the village hall
export function cotDinh(k,x,y0,y1){
 k.rect(x-14,y0,x+14,y1,'R',{w:LT+2});
 k.rect(x-24,y1-14,x+24,y1,null,{w:LT+1});
}
// —— village hall (đình) seen from the front: platform, five red posts, black roof with upturned eaves and a red ridge. h = height of the post row
export function dinhMai(k,cx,by,w=340,h=100){
 const x0=cx-w/2,x1=cx+w/2,y_r=by-24-h;
 k.rect(x0-10,by-24,x1+10,by,'Y',{w:LT+1});
 for(let i=0;i<5;i++){const x=x0+i*w/4;k.rect(x-10,y_r+16,x+10,by-24,'R',{w:LT+1});}
 k.shape([[x0-58,y_r+6],[x0-12,y_r-62],[x1+12,y_r-62],[x1+58,y_r+6],[x1+22,y_r+22],[x0-22,y_r+22]],'K',{w:LW-1,sharp:true});
 for(let r=0;r<3;r++)k.cut('K',[[x0-26+r*14,y_r-40+r*16],[x1+26-r*14,y_r-40+r*16]],2.6);
 k.rect(x0+26,y_r-76,x1-26,y_r-62,'R',{w:LT+1});
}

// —— order scroll with the red seal (cuộn lệnh): a rolled sheet with a red ribbon and a seal dot; len = length in px
export function cuonLenh(k,cx,cy,len=84,rot=-.12,mono=false){
 const c=Math.cos(rot),s=Math.sin(rot),P=(x,y)=>[cx+x*c-y*s,cy+x*s+y*c],h=len*.21,hl=len/2;
 k.shape([P(-hl,-h),P(hl,-h),P(hl,h),P(-hl,h)],null,{w:LT+1,sharp:true});
 [-1,1].forEach(sd=>{const [ex,ey]=P(sd*hl,0);k.shape(ell(ex,ey,h*.42,h,8),null,{w:LT});});
 k.shape([P(-8,-h-2),P(8,-h-2),P(8,h+2),P(-8,h+2)],mono?'K':'R',{w:LT-.4,sharp:true});
 const [sx,sy]=P(0,0);k.dot(mono?'K':'R',sx,sy,h*.5);
}
// —— folded record sheet (sổ diễn biến): a long strip folded like a fan, hanging vertical. n lines of marks appear one by one (zero..panels*2)
export function soGap(k,cx,top,{panels=4,pw=34,ph=118,marks=0}={}){
 const x0=cx-panels*pw/2;
 for(let i=0;i<panels;i++){
  const dy=i%2?6:-6,a=x0+i*pw,b=a+pw;
  k.shape([[a,top+dy],[b,top-dy],[b,top+ph-dy],[a,top+ph+dy]],null,{w:LT+1,sharp:true});
 }
 const n=Math.min(marks,panels*3);
 for(let m=0;m<n;m++){const i=Math.floor(m/3),j=m%3,a=x0+i*pw,dy=i%2?6:-6;k.stroke([[a+7,top+dy+22+j*30],[a+pw-7,top-dy+22+j*30-(i%2?-1:1)]],LT+1,{taper:[.1,.1]});}
}
// —— bamboo fence (rào tre): upright poles and two rails; heavy outline = "stop here"
export function raoTre(k,x0,x1,by,h,{heavy=true}={}){
 const n=Math.max(3,Math.round((x1-x0)/36)),pw=(x1-x0)/(n-1);
 for(let i=0;i<n;i++){const x=x0+i*pw;k.rect(x-9,by-h,x+9,by,'Y',{w:heavy?LW:LT+1});}
 k.rect(x0-12,by-h*.72,x1+12,by-h*.72+12,'Y',{w:heavy?LW-2:LT+1});
 k.rect(x0-12,by-h*.3,x1+12,by-h*.3+12,'Y',{w:heavy?LW-2:LT+1});
}
// —— basket (thúng): yellow bowl over-printed with red = rust. sc = scale
function thung(k,x,y,sc,tilt=0){
 const P=[[-46,-36],[46,-36],[38,-2],[-38,-2]].map(([a,b])=>[x+(a*Math.cos(tilt)-b*Math.sin(tilt))*sc,y+(a*Math.sin(tilt)+b*Math.cos(tilt))*sc]);
 k.shape(P,'Y',{w:LT+1,sharp:true});over(k,P,'R');
 k.shape(ell(x+(-3*Math.sin(tilt))*sc,y-36*sc*Math.cos(tilt),46*sc,10*sc,14,tilt),null,{w:LT});
 for(let i=-1;i<=1;i++)k.stroke([[x+i*24*sc,y-30*sc],[x+i*20*sc,y-6*sc]],LT-1.2);
}
// —— pile of baskets (hàng ùn): 3 + 2 + 1, two poles leaning, a basket lying on its side at each end
export function hangUn(k,cx,by,sc=1,{n=6,poles=true}={}){
 const rows=[[-96,0],[0,0],[96,0],[-48,-52],[48,-52],[0,-104]].slice(0,n);
 rows.forEach(([dx,dy])=>thung(k,cx+dx*sc,by+dy*sc,sc*.96));
 if(poles){k.stroke([[cx-170*sc,by-4],[cx-90*sc,by-170*sc]],LT+3,{taper:[.1,.1]});
 k.stroke([[cx+170*sc,by-4],[cx+90*sc,by-150*sc]],LT+3,{taper:[.1,.1]});}
}
// —— river band with wave cuts
export function song(k,x0,x1,y0,y1){
 k.rect(x0,y0,x1,y1,'G',{w:LT+1});
 for(let r=0;r<2;r++){const y=y0+(y1-y0)*(r+1)/3;for(let i=0;i<5;i++){const a=x0+30+i*((x1-x0-60)/5)+(r%2)*26;k.cut('G',q([a,y],[a+22,y-9],[a+44,y],5),2.6);}}
}
// —— ferry boat (đò), tied up: hull, a low roof arch, a rope to a post
export function thuyen(k,cx,by,sc=1){
 const P=(x,y)=>[cx+x*sc,by+y*sc];
 k.shape([P(-120,-26),P(120,-26),P(86,16),P(-86,16)].map(p=>p),'Y',{w:LT+2,sharp:true});over(k,[P(-120,-26),P(120,-26),P(86,16),P(-86,16)],'R');
 k.stroke(q(P(-60,-26),P(0,-84),P(60,-26),8),LT+3,{taper:[.1,.1]});
}
// —— small house (nhà): wall, thatch roof, door. roof colour alternates by the caller
export function nha(k,cx,by,w=100,h=110,roof='Y'){
 const x0=cx-w/2,x1=cx+w/2,wall=h*.5;
 k.rect(x0,by-wall,x1,by,null,{w:LT+2});
 k.rect(cx-12,by-wall*.7,cx+12,by,'K',{w:LT});
 k.shape([[x0-12,by-wall],[cx-w*.18,by-h],[cx+w*.18,by-h],[x1+12,by-wall]],roof,{w:LW-2,sharp:true});
 for(let r=0;r<2;r++)k.cut(roof,[[x0-2+r*14,by-wall-10-r*20],[x1+2-r*14,by-wall-10-r*20]],2.4);
}
// —— lantern string with only some lanterns lit (the rest are outline only): lit = array of booleans
export function denTat(k,x0,x1,y,lit,sag=26,sc=.5){
 k.stroke(q([x0,y],[(x0+x1)/2,y+sag],[x1,y],14),LT+1,{taper:[0,0]});
 lit.forEach((on,i)=>{const t=(i+.5)/lit.length,x=x0+(x1-x0)*t,yy=y+2*t*(1-t)*sag+34*sc*1.2;
  if(on){k.stroke([[x,yy-36*sc],[x,yy-22*sc]],LT);k.shape(ell(x,yy,26*sc,32*sc,14),'Y',{w:LT+1});k.shape([[x-13*sc,yy-31*sc],[x+13*sc,yy-31*sc],[x+9*sc,yy-39*sc],[x-9*sc,yy-39*sc]],'R',{w:LT,sharp:true});}
  else{k.stroke([[x,yy-36*sc],[x,yy-22*sc]],LT);k.shape(ell(x,yy,26*sc,32*sc,14),null,{w:LT});k.rect(x-10*sc,yy-35*sc,x+10*sc,yy-29*sc,'K',{w:LT-1});}
 });
}
export {dashed};

// —— role pictograms for the back sheet (no red): pouch with strap (báo tin), hammer (operations)
export function icoTui(k,cx,cy,s=1){
 k.shape([[cx-22*s,cy-14*s],[cx+22*s,cy-14*s],[cx+18*s,cy+24*s],[cx-18*s,cy+24*s]],'G',{w:LT+1,sharp:true});
 k.stroke(q([cx-22*s,cy-14*s],[cx,cy-44*s],[cx+22*s,cy-14*s],6),LT+1);
 k.cut('G',[[cx-12*s,cy+4*s],[cx+12*s,cy+4*s]],2.4);
}
export function icoBua(k,cx,cy,s=1){
 k.rect(cx-5*s,cy-8*s,cx+5*s,cy+34*s,null,{w:LT+1});
 k.rect(cx-24*s,cy-30*s,cx+24*s,cy-8*s,'K',{w:LT,sharp:true});
}

// —— the market gate of ds57 (props57.js congCho: red brick pillars, teal roof, black beam, a big wooden sign on top). ONE drawing shared by the two episodes; here the sign shows a parcel and a sun
// instead of the printed words (fact-check: ds58 shows the picture only, no lettering, no digits). Local frame of ds57: pillar foot (540, 1100); drawn through k.at so it can be scaled and placed at (cx, by).
export function lamp57(k,cx,cy,s=1,fill='Y'){
 k.stroke([[cx,cy-70*s],[cx,cy-40*s]],LT+1);
 k.shape(ell(cx,cy,32*s,40*s,14),fill,{w:LW-1});
 if(fill){k.cut(fill,[[cx-18*s,cy-14*s],[cx+18*s,cy-14*s]],2.6);k.cut(fill,[[cx-22*s,cy+6*s],[cx+22*s,cy+6*s]],2.6);}
 k.shape([[cx-16*s,cy-40*s],[cx+16*s,cy-40*s],[cx+12*s,cy-50*s],[cx-12*s,cy-50*s]],'R',{w:LT,sharp:true});
 k.shape([[cx-12*s,cy+38*s],[cx+12*s,cy+38*s],[cx+8*s,cy+50*s],[cx-8*s,cy+50*s]],'R',{w:LT,sharp:true});
}
export function congChoStd(k,cx,by,s,{lamps=0}={}){
 k.at(cx,by,s,1,()=>{
  [[372,426],[654,708]].forEach(([a,b])=>{
   k.rect(a,838,b,1100,'R',{w:LW});
   for(let y=868;y<1096;y+=30)k.cut('R',[[a+3,y],[b-3,y]],2.6);
   for(let y=853;y<1096;y+=60)k.cut('R',[[a+27,y],[a+27,y+30]],2.6);
   k.rect(a-10,820,b+10,842,'K',{w:LT});
  });
  k.stroke(q([426,858],[540,888],[654,858],10),LT+1,{taper:[0,0]});
  [[484,879],[596,879]].forEach(([x,y],i)=>{if(i<lamps)lamp57(k,x,y+34,.55,'Y');});
  k.shape([[346,820],[358,790],[392,770],[688,770],[722,790],[734,820],[706,838],[374,838]],'G',{w:LW,sharp:true});
  for(let r=0;r<3;r++)for(let i=0;i<14;i++){const x=388+i*24+(r%2)*12,y=788+r*15;if(x>700)continue;k.cut('G',q([x-9,y+3],[x,y-5],[x+9,y+3],4),2.4);}
  k.rect(372,756,708,772,'K',{w:LT});
  k.rect(398,742,412,758,'K',{w:LT,sharp:true});k.rect(668,742,682,758,'K',{w:LT,sharp:true});
  k.rect(350,580,730,742,'Y',{w:LW});
  k.rect(362,592,718,730,null,{w:LT+1});
  [[356,586],[724,586],[356,736],[724,736]].forEach(([x,y])=>k.dot('K',x+(x<540?4:-4),y+(y<600?4:-4),3));
  // the sign picture: a parcel with a strap cross and a bow (left), a sun with eight rays (right)
  const px=452,py=668;
  k.rect(px-38,py-30,px+38,py+34,null,{w:LT+2});
  k.stroke([[px,py-30],[px,py+34]],LT+1);k.stroke([[px-38,py+2],[px+38,py+2]],LT+1);
  k.stroke(q([px-18,py-30],[px-9,py-50],[px,py-30],4),LT+1);k.stroke(q([px,py-30],[px+9,py-50],[px+18,py-30],4),LT+1);
  const ux=632,uy=py;
  k.shape(ell(ux,uy,24,24,16),null,{w:LT+2});
  for(let i=0;i<8;i++){const a=i/8*TAU;k.stroke([[ux+Math.cos(a)*34,uy+Math.sin(a)*34],[ux+Math.cos(a)*50,uy+Math.sin(a)*50]],LT,{taper:[0,0]});}
 },540,1100);
}
