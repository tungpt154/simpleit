// Original ds44 prints. Ring strokes, markers and transfer arrows form one diagram.
import {ell,q} from './kit.js';
import {CAST} from './cast.js';
import {topBand,bottomBands,arrow} from './common.js';
import {house,page} from './props.js';
export const PH=Object.fromEntries(Array.from({length:16},(_,i)=>[i+1,25]));
export const BACK=[9,10,11,12,13,14];
const lerp=(a,b,t)=>a+(b-a)*t;
const E=(a,b,p)=>{let t=Math.max(0,Math.min(1,(p-a)/(b-a)));return t*t*(3-2*t);};
const colors=['G','Y','G','Y','G','R'];
const person=(k,id,x,y,s=.72,d=1)=>k.tag(id,()=>CAST[id].draw(k,x,y,s,d));
function book(k,x,y,n,tech=false,w=92,h=110){
 k.rect(x-w/2,y-h/2,x+w/2,y+h/2,tech?(n===6?'R':'G'):colors[n-1],{w:6});
 if(tech){k.rect(x-w/2+10,y-h/2+10,x+w/2-10,y+h/2-10,null,{w:3});k.dot(n===6?'R':'G',x,y+h/2-17,4);}
 else{k.stroke([[x-w/2+13,y-h/2+8],[x-w/2+13,y+h/2-8]],4);k.rect(x-21,y-27,x+23,y+18,null,{w:3});}
}
const ang=t=>t*2*Math.PI-Math.PI/2;
function arc(k,cx,cy,r,a,b,col='G',width=16){
 const n=Math.max(4,Math.ceil((b-a)*100));
 const pts=Array.from({length:n},(_,i)=>{const t=a+(b-a)*i/(n-1);return[cx+Math.cos(ang(t))*r,cy+Math.sin(ang(t))*r];});
 k.stroke(pts,width,{col:col==='R'?'#c53a28':'#2f7d6d',taper:[0,0]});
}
const positions=[.035,.185,.45,.66,.89];
const keys=[.07,.11,.25,.31,.38,.53,.58,.73,.8,.94,.975];
function ring(k,p,{cx=480,cy=860,r=242,tech=false,newNode=false,multi=false,tiny=false,variation=null}={}){
 const pt=(t,rr=r)=>[cx+Math.cos(ang(t))*rr,cy+Math.sin(ang(t))*rr];
 const rr=tiny?10:17;
 k.stroke(ell(cx,cy,r,r,96),6,{closed:true,taper:[0,0]});
 // Arc arrow on the inside right: increasing t is clockwise in screen coordinates.
 arc(k,cx,cy,r-42,.10,.24,'G',4);
 const a=pt(.22,r-42),b=pt(.25,r-42);arrow(k,...a,...b,tiny?3:5,'G');
 if(multi){
   const pts=[];
   for(let i=0;i<10;i++)pts.push({t:i/10+.02,n:i%5+1});
   pts.sort((a,b)=>a.t-b.t);
   const np=[.07,.27,.47,.67,.87];
   if(newNode){for(const t of np){const before=pts.filter(a=>a.t<t).at(-1)?.t??pts.at(-1).t-1;arc(k,cx,cy,r,before,t,'R',18);}}
   for(const it of pts){const [x,y]=pt(it.t);k.shape(ell(x,y,27,27,12),it.n%2?'G':'Y',{w:3});}
   if(newNode)for(const t of np){const [x,y]=pt(t);k.shape(ell(x,y,29,29,12),'R',{w:3});}
 }else{
   const newAt=variation??.355,nodes=tiny?[.02,.18,.76,.84,.94]:positions;
   const prev=nodes.filter(t=>t<newAt).at(-1)??nodes.at(-1)-1;
   if(newNode)arc(k,cx,cy,r,prev,newAt,'R',tiny?10:20);
   for(const t of keys){const [x,y]=pt(t,r-20);k.dot(newNode&&t>prev&&t<newAt?'R':'K',x,y,tiny?3:6);}
   nodes.forEach((t,i)=>{const[x,y]=pt(t);if(tiny)k.shape(ell(x,y,8,8,12),'G',{w:3});else book(k,x,y,i+1,tech,66,78);});
   if(newNode){const[x,y]=pt(newAt);if(tiny)k.shape(ell(x,y,10,10,12),'R',{w:3});else book(k,x,y,6,tech,70,82);}
   // Trace one household/key to its clockwise successor, then to the new node.
   if(!tiny){const t=.265,dest=newNode?newAt:.45;arc(k,cx,cy,r-70,t,dest-.025,newNode?'R':'G',5);const a=pt(dest-.052,r-70),b=pt(dest-.025,r-70);arrow(k,...a,...b,5,newNode?'R':'G');}
 }
}
function rows(k,p,tech=false,mode=5){
 const n=mode===5?5:6,xs=n===5?[155,320,485,650,815]:[150,285,420,555,690,825];
 xs.forEach((x,i)=>book(k,x,700,i+1,tech,n===6?88:112,128));
 // Exact illustrative hash ownership: hash values h route to h mod N.
 // Top row are source keys; changing the modulus moves keys among old nodes too.
 for(let j=0;j<10;j++){
  const x=130+j*78,h=10+j*7,old=h%5,now=h%6;
  const target=mode===5?old:p<.3?old:now;
  const x1=xs[target],y=880;
  k.rect(x-19,y-20,x+19,y+20,null,{w:3});
  const f=E(.12,.72,p),xx=lerp(x,x1,f),yy=lerp(y-37,805,f);
  k.dot(mode!==5&&old!==now?'R':'G',xx,yy,7);
  if(j%3===0)arrow(k,x,y-38,x1,805,3,mode!==5?'R':'G');
 }
}
export function drawOrnament(k){
 k.tag('ornament',()=>{topBand(k);bottomBands(k);},{bg:true});
}
export function drawArt(k,id,phase,p){
 if([1,3,4,5,9].includes(id)){
  k.tag('routing diagram',()=>rows(k,p,id===9,id===3?5:6));
  if(id===1||id===5)person(k,'ongLanh',480,1250,.70);
 }
 if(id===2){
  k.tag('nhà Thủ Bạ',()=>house(k,480,820,1.12));
  person(k,'danNonLa',175,1230,.7);person(k,'danQuaiThao',480,1230,.7);person(k,'ongLanh',790,1230,.7,-1);
 }
 if([6,7,10,11].includes(id)){
  const tech=id>=10; k.tag('ring diagram',()=>ring(k,p,{tech,newNode:id===7||id===11}));
 }
 if(id===8||id===12){
  k.tag('virtual-node diagram',()=>ring(k,p,{tech:id===12,multi:p>.35,newNode:p>.67}));
 }
 if(id===13){
  k.tag('ring diagram',()=>ring(k,p,{cx:300,cy:825,r:155,tech:true,newNode:true}));
  k.tag('danh sách điểm',()=>{page(k,715,850,260,420);for(let j=0;j<6;j++)k.stroke([[620,725+j*48],[800,725+j*48]],4);});
  k.tag('chuyển dữ liệu',()=>{arrow(k,210,1160,710,1160,7,'R');for(let j=0;j<3;j++){let x=260+((p*350+j*130)%360);k.rect(x,1120,x+30,1140,'G',{w:3});}});
 }
 if(id===14){
  [.26,.46,.68].forEach((t,i)=>k.tag('trial-'+i,()=>ring(k,p,{cx:480,cy:669+i*225,r:86,tech:true,newNode:true,tiny:true,variation:t})));
 }
 if(id===15){
  k.tag('vòng chia hộ',()=>ring(k,p,{cx:480,cy:750,r:135,multi:true,newNode:true}));
  k.tag('ông Lành chép ít',()=>{CAST.ongLanh.draw(k,470,1250,.72,1);page(k,670,1160,170,80);});
 }
 if(id===16){
  k.tag('cửa kho',()=>house(k,480,825,1.1));
  k.tag('trao thẻ',()=>{
   CAST.chiLai.draw(k,240,1245,.75,1);CAST.danNonLa.draw(k,725,1245,.75,-1);
   const f=E(.2,.65,p),x=lerp(395,585,f),y=1035-25*Math.sin(f*Math.PI);
   k.rect(x-24,y-34,x+24,y+34,'Y',{w:5});k.dot('K',x,y,5);
   // Extended palms surround the token, held after the transfer.
   k.stroke([[330,1075],[x-37,y+10]],8);k.hand(x-32,y+7,12);
   k.stroke([[640,1075],[x+37,y+10]],8);k.hand(x+32,y+7,12);
  });
 }
}
export function artLabels(id,p){
 const a=[],add=(text,x,y,size=44,col)=>a.push({text,x,y,size,col,owner:/^[1-6]$/.test(text)?([8,12].includes(id)?'virtual-node diagram':'ring diagram'):null});
 if([6,7,10,11].includes(id)||([8,12].includes(id)&&p<=.35)){
  const pts=[...positions];if(id===7||id===11)pts.push(.355);
  pts.forEach((t,i)=>add(String(i+1),480+Math.cos(ang(t))*242+3,860+Math.sin(ang(t))*242));
 }
 if([8,12].includes(id)&&p>.35){
  for(let i=0;i<10;i++){const t=i/10+.02;add(String(i%5+1),480+Math.cos(ang(t))*242,860+Math.sin(ang(t))*242);}
  if(p>.67)for(let i=0;i<5;i++){const t=i/5+.07;add('6',480+Math.cos(ang(t))*242,860+Math.sin(ang(t))*242);}
 }
 if(id===3){add('Tên chủ hộ → một số',480,570);add('chia cho 5, lấy phần dư',480,1180);}
 if(id===4)add('5 sổ → 6 sổ',480,1180);
 if(id===9){add('hash(key) mod N',480,595);add('key (khoá) = tên chủ hộ',480,1200);}
 if(id===10){add('CONSISTENT HASHING',480,1180);add('ý tưởng gốc: Karger và cộng sự, 1997 [S2]',480,1240,36);}
 if(id===11){add('trung bình ≈ 1/(N+1) [S2]',480,1175);add('5 → 6: trung bình ≈ 1/6',480,1230);}
 if(id===12)add('virtual nodes',480,1210);
 if(id===13)add('rebalancing',480,1240);
 return a;
}
