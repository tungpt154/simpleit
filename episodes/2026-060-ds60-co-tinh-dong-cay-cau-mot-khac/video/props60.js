// ds60 props: everything is drawn with the kit (no lettering; "ĐÓNG" on the barrier is a label set by main.js/scene.js).
// Colour rules: front sheets use all five inks; the BACK sheet (beats 8-11) uses teal blocks + black line, red only where the scene turns k.accent on.
import {ell,q,LW,LT} from './kit.js';
import {node,tickI,bangI,gear} from './props.js';
import {dashed,over,bat} from './props56.js';
import {nha,song} from './props58.js';
import {stall,quaCan,hourglass} from './props54.js';
import {sun} from './common.js';
import {theBai,hom,chia,diemCanh} from './props.js';
import {bong} from './props58.js';

const lerp=(a,b,t)=>a+(b-a)*t;
const clamp=v=>Math.max(0,Math.min(1,v));

// —— bamboo footbridge, side view. dy = deck top. broken = the deck has collapsed in the middle (ds08 reminder picture only; the bridge of the story is never broken)
export function cauTre(k,cx,dy,w,{broken=false}={}){
 const x0=cx-w/2,x1=cx+w/2;
 if(!broken){
  [x0+30,cx,x1-30].forEach(x=>k.rect(x-9,dy+22,x+9,dy+80,'Y',{w:LT+1}));
  k.rect(x0+10,dy-92,x1-10,dy-78,'Y',{w:LT+1});
  for(let i=0;i<=7;i++){const x=x0+30+(w-60)*i/7;k.rect(x-6,dy-92,x+6,dy,'Y',{w:LT+1});}
  k.rect(x0,dy,x1,dy+22,'Y',{w:LT+2});
  for(let x=x0+44;x<x1-20;x+=44)k.cut('Y',[[x,dy+4],[x,dy+18]],2.2);
 }else{
  [x0+30,x1-30].forEach(x=>k.rect(x-9,dy+22,x+9,dy+80,'Y',{w:LT+1}));
  for(let i=0;i<=2;i++){const xl=x0+30+i*40,xr=x1-30-i*40;k.rect(xl-6,dy-92,xl+6,dy,'Y',{w:LT+1});k.rect(xr-6,dy-92,xr+6,dy,'Y',{w:LT+1});}
  k.rect(x0+10,dy-92,x0+130,dy-78,'Y',{w:LT+1});k.rect(x1-130,dy-92,x1-10,dy-78,'Y',{w:LT+1});
  k.shape([[x0,dy],[cx-40,dy+74],[cx-40,dy+96],[x0,dy+22]],'Y',{w:LT+2,sharp:true});
  k.shape([[x1,dy],[cx+40,dy+74],[cx+40,dy+96],[x1,dy+22]],'Y',{w:LT+2,sharp:true});
  k.shape([[cx-34,dy+112],[cx+30,dy+98],[cx+36,dy+114],[cx-28,dy+128]],'Y',{w:LT+1,sharp:true});
 }
}

// —— the barrier board (tấm chắn): two legs, a yellow board with a paper panel (the label "ĐÓNG" is printed there by scene.js). rail = a low railing behind it
export function tamChan(k,cx,by,{w=230,h=104,lift=0,rail=0}={}){
 const cy=by-62-h/2-lift;
 if(rail){const r=rail;k.rect(cx-r,by-104,cx+r,by-90,'Y',{w:LT});k.rect(cx-r,by-56,cx+r,by-44,'Y',{w:LT});[-r+10,r-10].forEach(x=>k.rect(x+cx-7,by-110,x+cx+7,by,'Y',{w:LT}));}
 [-1,1].forEach(sd=>k.rect(cx+sd*(w/2-36)-9,by-62-lift,cx+sd*(w/2-36)+9,by-lift,'Y',{w:LT+1}));
 node(k,cx,cy,w,h,'Y');
 return {cx,cy,w,h};
}

// —— question mark (vector), h = height in px
export function dauHoi(k,cx,cy,h=64){
 const s=h/64;
 k.stroke(q([cx-14*s,cy-16*s],[cx,cy-34*s],[cx+14*s,cy-16*s],6).concat(q([cx+14*s,cy-16*s],[cx+6*s,cy-2*s],[cx,cy+4*s],5)),LT+3);
 k.dot('K',cx,cy+24*s,4.4*s);
}
// —— red cross inside a ring (✗)
export function xRed(k,cx,cy,r=30){
 k.shape(ell(cx,cy,r,r,18),null,{w:LT+2});
 const o=r*.5,bar=(a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy),nx=-dy/L*5,ny=dx/L*5;k.shape([[a[0]+nx,a[1]+ny],[b[0]+nx,b[1]+ny],[b[0]-nx,b[1]-ny],[a[0]-nx,a[1]-ny]],'R',{w:LT-1,sharp:true});};
 bar([cx-o,cy-o],[cx+o,cy+o]);bar([cx+o,cy-o],[cx-o,cy+o]);
}
// —— a tick that fades over time: level 1 = heavy, .5 = thin on a dashed ring, .25 = a ghost (dashed ring only)
export function tickFade(k,cx,cy,r,level=1){
 if(level>=1){tickI(k,cx,cy,r);return;}
 const n=20;
 for(let i=0;i<n;i+=2){const a0=i/n*Math.PI*2,a1=(i+1)/n*Math.PI*2;k.stroke([[cx+Math.cos(a0)*r,cy+Math.sin(a0)*r],[cx+Math.cos(a1)*r,cy+Math.sin(a1)*r]],LT,{taper:[0,0]});}
 if(level>=.5)k.stroke([[cx-r*.5,cy],[cx-r*.12,cy+r*.42],[cx+r*.55,cy-r*.42]],LT-.4);
}

// —— xóm gate (cổng xóm), small: two posts and a roof. lit = filled, unlit = outline
export function congXom(k,cx,by,w=120,lit=false){
 const h=w*.9;
 [-1,1].forEach(sd=>k.rect(cx+sd*w*.4-7,by-h,cx+sd*w*.4+7,by,lit?'Y':null,{w:LT+1}));
 k.shape([[cx-w*.58,by-h+6],[cx-w*.4,by-h-28],[cx+w*.4,by-h-28],[cx+w*.58,by-h+6]],lit?'R':null,{w:LW-2,sharp:true});
}

// —— counting / measuring board (bảng đếm): frame, paper face, a measurement line. level = share of the face height where the "normal" line sits.
// series: progress 0..1 of how much of the line is drawn; dip = [x-share where it starts to fall, target level share of face height] makes the line fall; dash = extend the level as a dashed line to the right edge; red = share of face height of the red "stop" bar.
export function bieuDo(k,x0,y0,x1,y1,{legs=false,level=.4,progress=1,dip=null,dash=false,red=null,frame='Y'}={}){
 const px0=x0+34,px1=x1-34,pt=y0+30,pb=y1-30,ly=pt+(pb-pt)*level;
 if(legs)[x0+46,x1-46].forEach((x,i)=>k.stroke([[x,y1],[x+(i?16:-16),y1+62]],LT+5,{taper:[.05,.2]}));
 k.rect(x0,y0,x1,y1,frame,{w:LW});
 k.rect(x0+12,y0+12,x1-12,y1-12,null,{w:LT});
 k.stroke([[px0,pt-6],[px0,pb]],LT);k.stroke([[px0,pb],[px1,pb]],LT);
 if(red!==null){const yr=pt+(pb-pt)*red;k.rect(px0+6,yr-4,px1,yr+4,'R',{w:1,line:false,sharp:true});}
 const n=Math.max(2,Math.round((px1-px0)*progress/14)),pts=[];
 for(let i=0;i<=n;i++){
  const t=i/n*progress,x=px0+(px1-px0)*t;let y=ly+((i*7)%3-1)*3;
  if(dip&&t>dip[0]){const u=clamp((t-dip[0])/(1-dip[0]));y=lerp(y,pt+(pb-pt)*dip[1],u*u);}
  pts.push([x,y]);
 }
 k.stroke(pts,LT+3);
 if(dash){const xs=pts[pts.length-1][0];const d=[];for(let x=xs;x<=px1;x+=12)d.push([x,ly]);if(d.length>1)dashed(k,d,LT+1,2);}
 return {ly,px0,px1,pt,pb};
}

// —— sign with a roof and a bowl (the "one bowl per house" board), picture only
export function bienDau(k,cx,top,w,h,foot=null){
 k.rect(cx-5,top+h,cx+5,foot??(top+h+54),'Y',{w:LT});
 k.rect(cx-w/2,top,cx+w/2,top+h,'Y',{w:LT+2});
 const s=Math.min(w,h*1.3)/90,mx=cx,my=top+h/2;
 k.stroke([[mx-22*s,my-4*s],[mx,my-24*s],[mx+22*s,my-4*s]],LT);
 k.shape([[mx-18*s,my+6*s],[mx+18*s,my+6*s],[mx+12*s,my+22*s],[mx,my+26*s],[mx-12*s,my+22*s]],null,{w:LT-.6});
}

// —— the four reminder pictures (cards). Each is drawn about (cx,cy) at scale s; card edge = 300*s
const card=(k,cx,cy,s)=>{k.rect(cx-150*s,cy-150*s,cx+150*s,cy+150*s,null,{w:LW-1});k.rect(cx-140*s,cy-140*s,cx+140*s,cy+140*s,null,{w:2.4});};
// (i) noon sun over the market roof (giờ hẹn)
export function picGioHen(k,cx,cy,s,P=0){
 card(k,cx,cy,s);
 sun(k,cx,cy-84*s,24*s,P%3);
 stall(k,cx,cy+104*s,{w:190*s,h:110*s,tone:'new'});
}
// (ii) rolled slip + a handful of rice grains on a board (gửi lại giãn cách)
export function picOngTham(k,cx,cy,s){
 card(k,cx,cy,s);
 k.rect(cx-104*s,cy+52*s,cx+104*s,cy+84*s,'Y',{w:LT+2});
 const L=130*s,h=L*.21,hl=L/2,c=cx-34*s,y=cy+8*s;
 k.shape([[c-hl,y-h],[c+hl,y-h],[c+hl,y+h],[c-hl,y+h]],null,{w:LT+1,sharp:true});
 [-1,1].forEach(sd=>k.shape(ell(c+sd*hl,y,h*.42,h,8),null,{w:LT}));
 k.shape([[c-7,y-h-2],[c+7,y-h-2],[c+7,y+h+2],[c-7,y+h+2]],'R',{w:LT-.4,sharp:true});
 for(let i=0;i<8;i++)k.shape(ell(cx+58*s+(i%4)*17*s,cy+36*s-Math.floor(i/4)*14*s,7*s,4.4*s,6,(i%3)*.5),null,{w:LT-1});
}
// (iii) the "out of stock" tag with a bowl (cầu dao picture); only the object
export function picTheHet(k,cx,cy,s){
 card(k,cx,cy,s);
 theBai(k,cx-4*s,cy-6*s,.84*s*1.2,0);
 bat(k,cx+78*s,cy+86*s,1.5*s);
}
// (iv) a small stall with the bowl sign (cách bán khi đường đứt)
export function picBanDau(k,cx,cy,s){
 card(k,cx,cy,s);
 stall(k,cx-30*s,cy+108*s,{w:150*s,h:130*s,tone:'new'});
 bienDau(k,cx+88*s,cy-34*s,70*s,62*s);
}
export const PICS=[picGioHen,picOngTham,picTheHet,picBanDau];

// —— a village cart (xe hàng), small
export function xeHang(k,x,y,dir=1){
 k.rect(x-18,y-30,x+18,y-12,'Y',{w:LT});
 over(k,[[x-18,y-30],[x+18,y-30],[x+18,y-12],[x-18,y-12]],'R');
 [-11,11].forEach(d=>k.shape(ell(x+d,y-6,7,7,8),null,{w:LT}));
 k.stroke([[x+dir*18,y-22],[x+dir*34,y-14]],LT);
}

// —— map of the five xóm (xóm Chợ centre, Gốm top-left, Chè top-right, Lụa bottom-left, Chài bottom-right). All about (cx,cy) at scale s.
const XOM={gom:[-250,-170],che:[250,-170],lua:[-250,200],chai:[250,200]};
function road(k,a,b,mode,w=12){
 const dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy),nx=-dy/L*w,ny=dx/L*w;
 if(mode==='lit')k.shape([[a[0]+nx,a[1]+ny],[b[0]+nx,b[1]+ny],[b[0]-nx,b[1]-ny],[a[0]-nx,a[1]-ny]],'Y',{w:LT,sharp:true});
 else{const n=Math.round(L/22);for(let i=0;i<n;i+=2){const t0=i/n,t1=(i+1)/n;k.stroke([[lerp(a[0],b[0],t0),lerp(a[1],b[1],t0)],[lerp(a[0],b[0],t1),lerp(a[1],b[1],t1)]],LT,{taper:[0,0]});}}
}
// dark: the Chài road is dim (dashed). open: the Chài road is lit and a bridge deck is drawn on it. carts/crowd: animation phase (or -1 = none)
export function mapXom(k,cx,cy,{s=1,dark=false,carts=-1,crowd=-1,market=false}={}){
 const A=(x,y)=>[cx+x*s,cy+y*s];
 const roadsTo=[['gom',A(-250,-130),'lit'],['che',A(250,-130),'lit'],['lua',A(-250,240),'lit'],['chai',A(250,240),dark?'dim':'lit']];
 const cho=A(0,40);
 roadsTo.forEach(([n,e,m])=>road(k,cho,e,m,12*s));
 if(!dark&&!market){/* open bridge on the Chài road: three short deck bars */}
 if(!dark){const m=[lerp(cho[0],roadsTo[3][1][0],.55),lerp(cho[1],roadsTo[3][1][1],.55)];k.rect(m[0]-26*s,m[1]-6*s,m[0]+26*s,m[1]+6*s,null,{w:LT});}
 // xóm Chợ: a long stall roof
 stall(k,cx,cho[1]+16*s,{w:170*s,h:110*s,tone:'new'});
 if(market){
  stall(k,cx-130*s,cho[1]+16*s,{w:80*s,h:80*s,tone:'old'});
  stall(k,cx+130*s,cho[1]+16*s,{w:80*s,h:80*s,tone:'old'});
  k.stroke([[cx+76*s,cho[1]-110*s],[cx+76*s,cho[1]-26*s]],LT+1);
  k.shape([[cx+76*s,cho[1]-110*s],[cx+112*s,cho[1]-100*s],[cx+76*s,cho[1]-88*s]],'R',{w:LT,sharp:true});
 }
 const roofs={gom:['Y','R'],che:['R','Y'],lua:['Y','R'],chai:['R','Y']};
 for(const n of Object.keys(XOM)){
  const [x,y]=A(...XOM[n]),by=y+34*s;
  nha(k,x-34*s,by,72*s,88*s,roofs[n][0]);nha(k,x+34*s,by-12*s,72*s,88*s,roofs[n][1]);
 }
 if(carts>=0){
  [[1,0],[2,.5]].forEach(([ri,off])=>{const e=roadsTo[ri===1?0:3][1],t=((carts*.045+off)%1);const a=cho,x=lerp(a[0],e[0],t),y=lerp(a[1],e[1],t);xeHang(k,x,y-6*s,e[0]>a[0]?1:-1);});
 }
 if(crowd>=0){
  roadsTo.forEach(([n,e],ri)=>{for(let j=0;j<3;j++){const t=((crowd*.05+j/3+ri*.13)%1),x=lerp(e[0],cho[0],t),y=lerp(e[1],cho[1],t);bong(k,x,y-4*s,.2,e[0]>cho[0]?-1:1,['basket','stick','bucket'][(j+ri)%3],crowd+j);}});
 }
}

// —— back-sheet icons (mono: black line, no red / yellow)
export function icoDo(k,cx,cy,r=40,flat=true){
 k.rect(cx-r,cy-r*.72,cx+r,cy+r*.72,null,{w:LT+1});
 const pts=[];for(let i=0;i<=8;i++){const x=cx-r*.8+r*1.6*i/8;pts.push([x,cy-r*.15+((i*7)%3-1)*2+(flat||i<6?0:(i-5)*r*.16)]);}
 k.stroke(pts,LT+2);
}
export function icoDut(k,cx,cy,r=40){
 k.rect(cx-r,cy-r*.72,cx+r,cy+r*.72,null,{w:LT+1});
 const d=[];for(let x=cx-r*.8;x<=cx+r*.8;x+=9)d.push([x,cy-r*.15]);dashed(k,d,LT+2,2);
}
export function icoCauGach(k,cx,cy,r=40){
 k.stroke(q([cx-r,cy+r*.3],[cx,cy-r*.8],[cx+r,cy+r*.3],10),LT+3);
 k.stroke([[cx-r,cy+r*.3],[cx+r,cy+r*.3]],LT+1);
 k.stroke([[cx-r*.5,cy-r*.6],[cx+r*.5,cy+r*.7]],LT+3,{taper:[.05,.05]});k.stroke([[cx+r*.5,cy-r*.6],[cx-r*.5,cy+r*.7]],LT+3,{taper:[.05,.05]});
}
export function icoSoi(k,cx,cy,r=40){
 k.rect(cx-r,cy-r*.72,cx+r*.5,cy+r*.72,null,{w:LT+1});
 const pts=[];for(let i=0;i<=6;i++){pts.push([cx-r*.85+r*1.2*i/6,cy-r*.2+(i>3?(i-3)*r*.2:0)]);}
 k.stroke(pts,LT+2);
 k.shape(ell(cx+r*.2,cy+r*.1,r*.42,r*.42,14),null,{w:LT+2});k.stroke([[cx+r*.5,cy+r*.4],[cx+r*1.0,cy+r*.9]],LT+5,{taper:[.05,.05]});
}
// small house block icon for the five-block map
export function icoNha(k,cx,cy,s=1){
 k.rect(cx-22*s,cy-6*s,cx+22*s,cy+26*s,null,{w:LT+1});
 k.shape([[cx-30*s,cy-6*s],[cx-12*s,cy-28*s],[cx+12*s,cy-28*s],[cx+30*s,cy-6*s]],null,{w:LT+1,sharp:true});
}
export function icoCho(k,cx,cy,s=1){
 k.shape([[cx-34*s,cy-6*s],[cx-24*s,cy-26*s],[cx+24*s,cy-26*s],[cx+34*s,cy-6*s]],'G',{w:LT+1,sharp:true});
 [-24,24].forEach(d=>k.stroke([[cx+d*s,cy-6*s],[cx+d*s,cy+26*s]],LT+1));
 k.stroke([[cx-24*s,cy+8*s],[cx+24*s,cy+8*s]],LT);
}
// warning triangle with "!" (vector replacement of the ⚠ glyph)
export const canhBao=(k,cx,cy,r=30)=>bangI(k,cx,cy,r);
export {tickI,gear,hourglass,quaCan,diemCanh,hom,chia,theBai,bong};
