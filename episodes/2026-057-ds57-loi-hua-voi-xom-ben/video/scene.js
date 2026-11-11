import {ell,q,LW,LT} from './kit.js';
import {topBand,bottomBands,sun} from './common.js';
import {node,dashRect,moon,userI,soOpen,tableSo,paperSlip,glyph,diemCanh,gear,lantern,lampMono} from './props.js';
import {quaCan,person as personT,arr} from './props54.js';
import {lamp57,over,canGat,dashed,goi,congCho,benDo,songDo,xomCho,xomGom,xomChe,xomChai,xomLua,bangDem,thanhGo,vachRoi,thungGao,toLoiHua,conDau,vaiDo,ke,lichI,congPhatHanh} from './props57.js';

// beats 1-7 + 13-14 are the front sheet; 8-12 are the back sheet (diagrams). Beat 15 is the outro (drawn by main.js).
export const PH=Object.fromEntries(Array.from({length:15},(_,i)=>[i+1,25]));
export const BACK=[8,9,10,11,12];
export const BACKGHOST=13;
export const NOREV={1:[1],4:[1],5:[2,3],6:[1,2,3,4,5],13:[1],14:[1]};   // chunks that continue the picture instead of printing it in again
const clamp=v=>Math.max(0,Math.min(1,v));
const lerp=(a,b,t)=>a+(b-a)*t;
const ease=v=>{v=clamp(v);return v*v*(3-2*v);};
const CX=540;
const T=(k,name,fn,o)=>k.tag(name,fn,o);

export function drawArt(k,id,phase,p,st){
 const dx=k.dx;k.setOff(0);
 k.tag('ornament',()=>{topBand(k);bottomBands(k);},{bg:true});
 k.setOff(dx);
 k.noRed=BACK.includes(id);
 SC[id](k,p,st);
}
const person=(k,who,x,by,s,dir=1,opt={})=>personT(k,who,x,by,s,dir,opt);
// reservation: keeps the art group centred on x = 540 (bg item: not part of overlap checks)
const rez=(k,y=1100)=>T(k,'rez',()=>k.reserve(180,y,900,y),{bg:true});
function smalls(k,st,ys=[1215],size=44){(st.small||[]).forEach((t,i)=>k.label(t,CX,ys[i]??ys[ys.length-1],size,{weight:600,wrap:720}));}
const GY=1100;   // ground line of the gate prints (= pillar foot of congCho)
const SIGN='Mọi đơn giao trong ngày';
// the market gate with its promise sign (ONE drawing, printed four times: dusk / morning / day / night)
function gate(k,{lamps=0,dy=0,off=0,owner='cong',lampFill='Y',wrap=false}={}){
 const draw=()=>k.at(0,off,1,1,()=>congCho(k,{lamps,dy,lampFill}));
 if(wrap)draw();else T(k,'cong',draw);
 k.label(SIGN,CX,661+off+dy,44,{owner,bounds:[360,590+off+dy,720,732+off+dy],weight:700,wrap:330});
}
const groundLine=(k,x0=184,x1=896,y=GY)=>k.stroke([[x0,y],[x1,y]],6);
const sunDisc=(k,cx,cy,r,col)=>k.shape(ell(cx,cy,r,r,20),col,{w:LW});
// x of the four village heads (same in beat 2 and beat 13)
const HEADS=[['ongSanh',245,1],['baThom',440,1],['ongKinh',640,-1],['baTo',830,-1]];

const SC={};
// ═════════════════════════ FRONT ═════════════════════════
// 1 · hook: dusk print of the gate. 1a gate + sign; 1b parcels pile up at the landing, lamps are lit, ông Sành looks down the road
SC[1]=(k,p,st)=>{
 const e=st.lt-st.t0,s1=st.seg>=1;
 rez(k,GY);
 T(k,'nen',()=>{
  k.rect(184,440,896,GY+2,'Y',{w:LW});
  sunDisc(k,800,560+Math.min(1,st.lt/2.6)*86,62,'R');
  groundLine(k,340,894);
 },{bg:true});
 const rows=s1?[e>.0?3:0,e>.25?2:0,e>.5?1:0].filter(n=>n>0):[];
 T(k,'ben',()=>benDo(k,256,GY+4,{pile:rows,lamp:true,lit:s1&&e>.7?1:0,lampFill:'R'}));
 gate(k,{lamps:s1?(e>.2?1:0)+(e>.4?1:0):0,lampFill:'R'});
 if(s1)person(k,'ongSanh',810,GY,.55,1);
};
// 2 · a: the five xóm from above · b: yard, cụ Bá reads the promise to four heads · c: morning print of the gate, sign just hung · d: sunny river
SC[2]=(k,p,st)=>{
 const e=st.lt-st.t0;
 rez(k,1100);
 if(st.seg===0){
  T(k,'nen',()=>{
   k.rect(184,420,896,1110,null,{w:LW});
   [[330,625],[750,625],[330,955],[750,955]].forEach(([x,y])=>k.stroke([[540,790],[x,y]],10,{taper:[0,0]}));
  },{bg:true});
  const on=i=>e>=i*.14;
  if(on(0))T(k,'xom-cho',()=>xomCho(k,540,790));
  if(on(1))T(k,'xom-gom',()=>xomGom(k,330,625));
  if(on(2))T(k,'xom-che',()=>xomChe(k,750,625));
  if(on(3))T(k,'xom-chai',()=>xomChai(k,330,955));
  if(on(4))T(k,'xom-lua',()=>xomLua(k,750,955));
 }else if(st.seg===1){
  T(k,'nen',()=>k.stroke([[190,1140],[890,1140]],6),{bg:true});
  T(k,'them-cuba',()=>{
   k.rect(380,806,700,846,'Y',{w:LW-1});
   [418,540,662].forEach(x=>k.stroke([[x,846],[x,872]],LT));
   person(k,'cuBa',540,806,.5,1,{scroll:true,open:st.phase%2===0});
  });
  HEADS.forEach(([w,x,d])=>person(k,w,x,1140,.55,d));
  smalls(k,st);
 }else if(st.seg===2){
  T(k,'nen',()=>{sun(k,800,560,38,st.phase%3);groundLine(k,184,896);},{bg:true});
  gate(k,{lamps:0,dy:-50*(1-ease(e/.4))});
  person(k,'chiLai',258,GY,.4,1);
  T(k,'ben',()=>benDo(k,826,GY+4,{dir:-1,pile:[],lamp:false}));
  smalls(k,st);
 }else{
  T(k,'nen',()=>sun(k,760,560,44,st.phase%3),{bg:true});
  T(k,'song-do',()=>songDo(k,430+Math.round(120*clamp(e/1.2)),{rain:false,load:4,ph:st.phase}));
 }
};
// 3 · a: rain, the ferry crawls · b: forge out, bác Thiết sits, empty shelf · c: bà Thơm looks at the late slip · d: she turns the cart round, the slip stays
SC[3]=(k,p,st)=>{
 const e=st.lt-st.t0,ph=st.phase;
 rez(k,1100);
 if(st.seg===0){
  T(k,'nen',()=>{
   k.rect(184,500,896,1130,'G',{w:LW});
   for(let i=0;i<46;i++){const x=205+((i*61+ph*23)%670),y=520+((i*97+ph*31)%560);k.cut('G',[[x,y],[x-10,y+34]],3);}
  },{bg:true});
  T(k,'song-do',()=>songDo(k,500+Math.round(40*clamp(e/.9)),{rain:true,load:1,ph}));
 }else if(st.seg===1){
  T(k,'nen',()=>groundLine(k),{bg:true});
  T(k,'lo',()=>{
   k.rect(215,900,385,GY,null,{w:LW});
   for(let y=930;y<GY;y+=30)k.stroke([[220,y],[380,y]],LT-1.2);
   k.rect(300,810,340,900,null,{w:LT+2});
   k.rect(252,975,348,GY,'K',{w:LT+1});
   for(let i=0;i<2;i++)k.stroke(q([316+i*8,800],[330+i*8-(ph%2?5:-5),770],[316+i*8,740-i*14],5),LT,{taper:[0,.7]});
  });
  person(k,'bacThietSit',540,GY,.8,1);
  T(k,'ke',()=>ke(k,690,850,880,GY,3));
 }else{
  const turn=st.seg===3,t=turn?clamp(e/1.5):0,lit=turn?Math.max(0,4-Math.floor(e/.4)):4;
  T(k,'nen',()=>groundLine(k),{bg:true});
  T(k,'den',()=>{
   k.stroke(q([262,600],[540,640],[818,600],12),LT+1,{taper:[0,0]});
   [0,1,2,3].forEach(i=>{const tt=(i+.5)/4,x=lerp(262,818,tt),y=600+2*tt*(1-tt)*40+44;
    if(i<lit)lantern(k,x,y+22,.55);else{k.shape(ell(x,y+22,16,22,10),null,{w:LT+1});k.rect(x-8,y-2,x+8,y+4,'K',{w:LT-1,sharp:true});}});
  });
  T(k,'xe',()=>{
   const cx=lerp(272,250,t);
   k.rect(cx-60,990,cx+60,1040,'Y',{w:LW-1});
   k.shape(ell(cx-10,985,46,14,12),'G',{w:LT+1});
   k.shape(ell(cx,1046,30,30,16),null,{w:LW-1});k.dot('K',cx,1046,6);
   [0,1,2,3,4].forEach(i=>k.stroke([[cx-50+i*25,1000],[cx-50+i*25,1032]],LT-1.4));
  });
  person(k,'baThom',lerp(490,458,t),GY-(ph%2?3:0),.7,turn?-1:1);
  T(k,'be',()=>{k.rect(640,1010,740,GY,null,{w:LW-1});k.stroke([[646,1034],[734,1034]],LT-1.2);paperSlip(k,690,960,130,86,1);});
  smalls(k,st);
 }
};
// 4 · a: cụ Bá sends us to the guard hut · b: the counting board fills (upright black = in time, slanted red = late), copied into the duty ledger
SC[4]=(k,p,st)=>{
 const e=st.lt-st.t0,ph=st.phase;
 rez(k,1100);
 T(k,'nen',()=>groundLine(k),{bg:true});
 if(st.seg===0){
  person(k,'cuBa',262,GY,.66,1,{stroke:ph%3,open:ph%2===0});
  T(k,'diem',()=>{diemCanh(k,447,GY,.5);});
  T(k,'bang',()=>bangDem(k,620,910,120,140,{legH:GY-1050,ok:0,late:0}));
  person(k,'anhTuan',768,GY,.62,-1);
 }else{
  const ok=Math.min(7,Math.floor(e/.3)),late=e>2.0?1:0;
  T(k,'bang',()=>{
   bangDem(k,390,520,270,380,{legH:GY-900,ok,late,cap:8,capLate:2});
   const pe=(e*1.2)%1,px=lerp(200,460,pe);
   if(e<2.4)goi(k,px,GY-2,36,28,'Y',true);
  });
  person(k,'anhTuan',780,GY,.7,-1);
  if(e>2.3){
   T(k,'link-so',()=>dashed(k,q([544,700],[622,740],[625,960],10),LT));
   T(k,'so',()=>soOpen(k,625,GY-34,100,62,{rows:3}));
  }
  smalls(k,st);
 }
};
// 5 · yard table, cụ Bá seals the promise (a), the seal comes down (b), "monthly" (b2), close-up: pay + four heads' marks (c)
function xomMark(k,i,x,y){
 T(k,'mark'+i,()=>{
  if(i===0){k.shape([[x-30,y+26],[x-38,y-6],[x-18,y-30],[x+18,y-30],[x+38,y-6],[x+30,y+26]],'R',{w:LT+2,sharp:true});k.rect(x-14,y-40,x+14,y-28,null,{w:LT,sharp:true});}   // jar (xóm Gốm)
  if(i===1){k.shape([[x-34,y-6],[x+34,y-6],[x+26,y+26],[x-26,y+26]],'G',{w:LT+2,sharp:true});k.stroke(q([x-30,y-6],[x,y-40],[x+30,y-6],6),LT+1);}   // tea basket (Chè)
  if(i===2){k.rect(x-34,y-26,x+34,y+26,'G',{w:LT+2});for(let a=-2;a<=2;a++){k.cut('G',[[x-30,y+a*10],[x+30,y+a*10]],2.6);k.cut('G',[[x+a*12,y-24],[x+a*12,y+24]],2.6);}}   // net (Chài)
  if(i===3){k.shape([[x-36,y+22],[x-30,y-16],[x-6,y-34],[x+16,y-14],[x+38,y-24],[x+36,y+10],[x+10,y+30],[x-12,y+8]],'R',{w:LT+1,sharp:true});}   // red silk (Lụa)
 });
}
SC[5]=(k,p,st)=>{
 const e=st.lt-st.t0,ph=st.phase;
 rez(k,1100);
 if(st.seg===3){
  T(k,'to',()=>toLoiHua(k,CX,700,460,360,{seal:'R',pay:true,rows:3}));
  if(e>.15)[0,1,2,3].forEach(i=>xomMark(k,i,320+i*147,1040));
  smalls(k,st);
  return;
 }
 const sealed=st.seg>=1&&(st.seg>1||e>.25);
 T(k,'nen',()=>k.stroke([[190,1100],[890,1100]],6),{bg:true});
 T(k,'ban-cuba',()=>{
  person(k,'cuBa',CX,960,.78,1,{point:true,open:ph%2===0});
  [330,750].forEach(x=>k.rect(x-9,1030,x+9,1100,'K',{w:LT,sharp:true}));
  k.shape([[300,960],[780,960],[820,1030],[260,1030]],'Y',{w:LW,sharp:true});
  over(k,[[304,963],[776,963],[814,1027],[266,1027]],'R');
  k.rect(360,972,720,1022,null,{w:LT+2});
  for(let i=0;i<4;i++)glyph(k,i,410+i*50,990,13,'ink','R',2.6);
  k.stroke([[370,1008],[600,1008]],LT-1);
  if(sealed){k.rect(630,985,700,1015,'R',{w:LT,sharp:true});k.cutDot('R',665,1000,6);}
  const sy=st.seg===0?840:st.seg===1?(e<.25?lerp(840,1000,e/.25):lerp(1000,840,clamp((e-.25)/.3))):840;
  conDau(k,683,sy,.8);
 });
 smalls(k,st);
};
// 6 · the notched beam on the guard wall (the error budget of the story), notches struck off one by one, then the covered shelf, then repairs at the landing
SC[6]=(k,p,st)=>{
 const e=st.lt-st.t0,ph=st.phase;
 rez(k,1100);
 T(k,'nen',()=>groundLine(k),{bg:true});
 if(st.seg<=3){
  const N=10,pitch=500/(N+1),BY=760;
  const dropped=st.seg===3?N:st.seg<2?0:Math.min(3,1+Math.floor(e/.7));
  const nShown=st.seg===0?Math.min(N,1+Math.floor(e/.16)):N;
  T(k,'thanh',()=>{
   thanhGo(k,194,694,BY,100,{n:N,dropped,glow:st.seg===1});
   if(st.seg===0)for(let i=nShown;i<N;i++){const x=194+pitch*(i+1);k.rect(x-8,BY-42,x+8,BY+42,'Y',{w:1,line:false,sharp:true});over(k,[[x-8,BY-42],[x+8,BY-42],[x+8,BY+42],[x-8,BY+42]],'R');}
   const fall=(d,age)=>{   // a struck-off notch bounces up, then drops to the foot of the wall
    const i=N-1-d,x0=194+pitch*(i+1)+d*6,up=age<.22?-age*260:-57+(age-.22)*(age-.22)*1500;
    vachRoi(k,x0,Math.min(GY-8,BY+60+up),age*5+d,34);
   };
   if(st.seg===2)for(let d=0;d<dropped;d++){const age=e-d*.7-.05;if(age>=0)fall(d,age);}
   if(st.seg===3)for(let d=0;d<N;d++)vachRoi(k,194+pitch*(N-d)+(d%3)*3,GY-8,(d%3)*.5-.4,34);
   if(st.seg===2)for(let i=0;i<dropped;i++)goi(k,226,GY-2-i*32,36,28,i%2?'Y':null,true);
  });
  person(k,'anhTuan',790,GY,.62,-1);
  smalls(k,st);
 }else if(st.seg===4){
  T(k,'ke-vai',()=>{
   ke(k,300,780,610,GY,2);
   quaCan(k,450,734,1.9);
   canGat(k,620,734,84,-35,{tone:'front',w:15});
   vaiDo(k,396,626,506,740,ease(e/.45));
   vaiDo(k,580,634,690,742,ease((e-.2)/.45));
  });
  smalls(k,st);
 }else{
  const sw=ph%2?4:0;
  person(k,'ongLanh',335,GY,.7,1);
  T(k,'do-nghieng',()=>{
   k.shape([[466,GY-60],[612,GY-46],[596,GY-6],[484,GY+6]],'Y',{w:LW,sharp:true});
   over(k,[[470,GY-56],[608,GY-44],[594,GY-10],[486,GY+2]],'R');
   k.stroke([[480,GY-30],[600,GY-20]],LT-1);k.stroke(q([472,GY+12],[540,GY+22],[606,GY+14],6),LT);
  });
  person(k,'bacThiet',745,GY-sw,.7,-1);
  smalls(k,st);
 }
};
// 7 · the price: ledger every day under the lamp, a rack of beams (one a day), then the covered weight waits on the shelf
SC[7]=(k,p,st)=>{
 const ph=st.phase;
 rez(k,1100);
 T(k,'nen',()=>groundLine(k),{bg:true});
 if(st.seg===0){
  T(k,'ngay-dem',()=>{[-150,-50,50,150].forEach((d,i)=>{if((i+Math.floor(st.lt*1.4))%2===0)moon(k,CX+d,455,20);else k.shape(ell(CX+d,455,20,20,14),'Y',{w:LT+1});});});
  T(k,'den',()=>{k.stroke([[576,520],[576,592]],LT);lantern(k,576,660,.9);});
  person(k,'anhTuan',350,GY,.82,1);
  T(k,'ban',()=>tableSo(k,576,966,220,{rows:3,legH:GY-990}));
  T(k,'ke-thanh',()=>{
   [716,874].forEach(x=>k.rect(x-6,840,x+6,GY,'K',{w:LT,sharp:true}));
   [0,1,2,3].forEach(i=>thanhGo(k,710,880,880+i*52,26,{n:6}));
  });
 }else{
  T(k,'ke-vai',()=>{ke(k,340,740,620,GY,2);quaCan(k,540,734,2.2);vaiDo(k,476,624,604,740,1);});
 }
 smalls(k,st);
};
// ═════════════════════════ BACK ═════════════════════════
const BX=[288,540,792];   // three blocks (208 wide, gaps 44), x 184-392 / 436-644 / 688-896
const BW=208;
function blk(k,name,x,y,w,h,label,size=56){
 T(k,'node:'+name,()=>node(k,x,y,w,h,'G'));
 if(label)k.label(label,x,y-h/2+58,size,{owner:'node:'+name,bounds:[x-w/2+10,y-h/2+10,x+w/2-10,y+h/2-10],mono:true,weight:700});
}
// 8 · three blocks SLI / SLO / SLA + their village icons; the red plate on top is the title plaque (error budget)
SC[8]=(k,p,st)=>{
 const s=st.seg,Y=760,H=480;
 rez(k,1000);
 const names=['sli','slo','sla'],labs=['SLI','SLO','SLA'];
 for(let i=0;i<3;i++){
  if(s<i+1){T(k,'node:'+names[i]+'-vac',()=>dashRect(k,BX[i]-BW/2,Y-H/2,BX[i]+BW/2,Y+H/2,16,10,LT+1));continue;}
  blk(k,names[i],BX[i],Y,BW,H,labs[i]);
 }
 if(s>=1)T(k,'ico-sli',()=>bangDem(k,BX[0],Y-20,126,170,{ok:4,late:1,mono:true,cap:8,capLate:2}));
 if(s>=2)T(k,'ico-slo',()=>thanhGo(k,BX[1]-72,BX[1]+72,Y+60,64,{n:7,mono:true}));
 if(s>=3)T(k,'ico-sla',()=>toLoiHua(k,BX[2],Y+60,126,170,{seal:'mono',rows:3}));
 if(s>=4)T(k,'link-eb',()=>k.stroke([[CX,402],[CX,Y-H/2-14]],LT+2,{taper:[0,0]}));
};
// beat 9: the same three blocks, shorter (y 470-690), arrows in the 44 px gaps
const B9Y=580,B9H=220;
function chain(k){
 const names=['sli','slo','sla'],labs=['SLI','SLO','SLA'];
 for(let i=0;i<3;i++)blk(k,names[i],BX[i],B9Y,BW,B9H,labs[i],56);
 [0,1].forEach(i=>T(k,'ar'+i,()=>{const x0=BX[i]+BW/2+10,x1=BX[i+1]-BW/2-10,y=B9Y;k.shape([[x0,y-6],[x1-10,y-6],[x1-10,y-15],[x1,y],[x1-10,y+15],[x1-10,y+6],[x0,y+6]],'G',{w:LT,sharp:true});}));
}
// 9 · SLI, SLO, SLA, each in turn; ⚠ SLA is not SLO
SC[9]=(k,p,st)=>{
 const s=st.seg,e=st.lt-st.t0;
 rez(k,1100);
 chain(k);
 T(k,'ico-sli',()=>bangDem(k,BX[0],574,96,96,{ok:4,late:1,mono:true,cap:8,capLate:2}));
 k.label('số đo',BX[0],735,36,{weight:600,wrap:200});
 if(s>=1){
  T(k,'ico-slo',()=>{thanhGo(k,BX[1]-82,BX[1]-2,624,36,{n:5,mono:true});lichI(k,BX[1]+46,624,56,54);});
  k.label('mục tiêu cho SLI, trong một kỳ',BX[1],815,36,{weight:600,wrap:340});
  k.label('một mình, không kèm cam kết',BX[1],1010,36,{weight:600,wrap:340});
 }
 if(s>=2){
  T(k,'ico-sla',()=>{
   toLoiHua(k,BX[2],624,84,100,{seal:null,rows:2});
   if(e>.25){k.accent=true;k.rect(BX[2]+8,630,BX[2]+30,652,'R',{w:LT,sharp:true});k.cutDot('R',BX[2]+19,641,4);k.accent=false;}
  });
  k.label('cam kết, có hậu quả',BX[2],775,36,{weight:600,wrap:200});
  T(k,'thung',()=>thungGao(k,BX[2],960,26,'G'));
  k.label('đền',BX[2],1040,36,{weight:700});
 }
 smalls(k,st,[1190]);
};
// 10 · SLO bar (inside its 100% frame; red = error budget), SLA bar one step shorter, release gate closes when the red is used up
function barNode(k,name,x0,x1,cy,h,label){
 T(k,name,()=>node(k,(x0+x1)/2,cy,x1-x0,h,'G'));
 k.label(label,(x0+x1)/2,cy,44,{owner:name,bounds:[x0+10,cy-h/2+10,x1-10,cy+h/2-10],mono:true,weight:700});
}
SC[10]=(k,p,st)=>{
 const s=st.seg,e=st.lt-st.t0;
 rez(k,1100);
 T(k,'bar-slo',()=>{
  k.rect(186,518,894,638,null,{w:LT+1});
  node(k,(190+820)/2,578,630,104,'G');
  if(s>=1){k.accent=true;k.rect(826,526,886,630,'R',{w:LT+1,sharp:true});for(let i=0;i<4;i++)k.cut('R',[[838+i*13,536],[838+i*13,620]],2.4);k.accent=false;}
  if(s>=2){const f=clamp(e/2.6);k.rect(826,526,826+60*f,630,'K',{w:LT,sharp:true});}
 });
 k.label('SLO',505,578,44,{owner:'bar-slo',bounds:[200,526,810,630],mono:true,weight:700});
 barNode(k,'bar-sla',190,760,718,104,'SLA');
 k.label('số trong truyện: ví dụ',478,812,36,{weight:600});
 const closed=s>=2?ease((e-2.6)/.5):0;
 T(k,'cong-ph',()=>{
  congPhatHanh(k,CX,985,380,180,closed);
  quaCan(k,466,985,1.2);
  canGat(k,614,985,70,closed>.5?35:-35,{tone:'mono',w:12});
 });
 if(closed>.5)k.label('luật do các bên định trước · có ngoại lệ',CX,1112,36,{weight:600,wrap:720});
 smalls(k,st,[1215]);
};
// 11 · 100%: a bar with a little red, a bar completely full (no red), cost gear grows, the two users cannot tell the difference
function smile(k,cx,cy,r){k.dot('K',cx-r*.28,cy-r*1.02,2.6);k.dot('K',cx+r*.28,cy-r*1.02,2.6);k.stroke(q([cx-r*.3,cy-r*.76],[cx,cy-r*.62],[cx+r*.3,cy-r*.76],4),LT-1);}
SC[11]=(k,p,st)=>{
 const s=st.seg,e=st.lt-st.t0;
 rez(k,1100);
 // everything is symmetric about x = 540: bars 270-810, gear on the axis, the two users on either side of it
 T(k,'bar-a',()=>{
  k.rect(266,500,814,620,null,{w:LT+1});
  node(k,(270+750)/2,560,480,104,'G');
  k.accent=true;k.rect(756,508,806,612,'R',{w:LT+1,sharp:true});for(let i=0;i<3;i++)k.cut('R',[[766+i*12,518],[766+i*12,602]],2.4);k.accent=false;
 });
 k.label('SLO',510,560,44,{owner:'bar-a',bounds:[274,508,746,612],mono:true,weight:700});
 T(k,'bar-b',()=>{k.rect(266,650,814,770,null,{w:LT+1});node(k,540,710,540,104,'G');});
 k.label('SLO',540,710,44,{owner:'bar-b',bounds:[274,658,806,762],mono:true,weight:700});
 k.label('100% → không còn error budget',540,830,36,{weight:600,wrap:520});
 if(s>=1)T(k,'gear',()=>gear(k,540,968,Math.round(30+Math.min(1,e/.6)*38)));
 if(s>=2){
  T(k,'user-a',()=>{userI(k,360,972,38,'G');smile(k,360,972,38);});
  T(k,'user-b',()=>{userI(k,720,972,38,'G');smile(k,720,972,38);});
 }
 k.label('số trong truyện: ví dụ',540,1090,36,{weight:600});
 smalls(k,st,[1215]);
};
// 12 · left: two people argue about "late" with different marks (user icons: no cast on the back sheet); right: "late" must be defined by how it is measured
// (left frame 240 wide, right frame 412 wide: the 36 px tag "đếm yêu cầu nào" is 300 px long; the whole group stays centred on x = 540)
SC[12]=(k,p,st)=>{
 const s=st.seg,RX=690;
 rez(k,1100);
 T(k,'khung-trai',()=>{k.rect(184,480,424,1090,null,{w:LW-1});k.rect(194,490,414,1080,null,{w:2.4});
  userI(k,262,860,38,'G');userI(k,346,860,38,'G');
  k.shape(q([232,720],[262,688],[292,720],8),null,{w:LT+1});k.stroke([[228,732],[296,732]],LT+1);[0,1,2].forEach(i=>k.stroke([[238+i*24,742],[242+i*24,754]],LT-1.2));   // low sun
  lampMono(k,346,712,.75);                                                                                                                                         // lit lantern
  k.stroke([[282,945],[326,945]],LT+2);
  k.shape([[282,945],[298,935],[298,955]],'K',{w:2,sharp:true});k.shape([[326,945],[310,935],[310,955]],'K',{w:2,sharp:true});
 });
 T(k,'vach',()=>k.stroke([[454,500],[454,1070]],LT+1,{taper:[0,0]}));
 T(k,'khung-phai',()=>{k.rect(484,480,896,1090,null,{w:LW-1});k.rect(494,490,886,1080,null,{w:2.4});});
 const tw=k.M('"trễ"',44,700);
 k.label('"trễ"',RX,530,44,{owner:'khung-phai',weight:700});
 T(k,'gach-tre',()=>{k.accent=true;k.rect(RX-tw/2,572,RX+tw/2,579,'R',{w:1.5,sharp:true});k.accent=false;});
 k.label('phải định nghĩa bằng cách đo',RX,638,36,{owner:'khung-phai',weight:700,wrap:360});
 T(k,'node:sli12',()=>node(k,RX,748,220,92,'G'));
 k.label('SLI',RX,752,44,{owner:'node:sli12',bounds:[580,702,800,794],mono:true,weight:700});
 const tags=['đếm yêu cầu nào','trong kỳ nào','loại trừ gì'];
 tags.forEach((t,i)=>{if(s>=i+2){const y=852+i*90;T(k,'the'+i,()=>node(k,RX,y,372,70,'G'));k.label(t,RX,y,36,{owner:'the'+i,bounds:[504,y-38,876,y+38],weight:600});}});
 smalls(k,st,[1215]);
};
// ═════════════════════════ FRONT (closing) ═════════════════════════
// 13 · a: day print of the gate, four heads nod beside the promise on its stand · b: the beam on the guard wall still has plenty of notches, chị Lái passes
SC[13]=(k,p,st)=>{
 const ph=st.phase;
 rez(k,1250);
 if(st.seg===0){
  T(k,'nen',()=>groundLine(k),{bg:true});
  T(k,'canh13',()=>{
   gate(k,{lamps:0,owner:'canh13',wrap:true});
   const nod=ph%2?5:0;
   HEADS.forEach(([w,x,d],i)=>person(k,w,x,1230-(i%2?nod:0),.55,d));
   [526,554].forEach(x=>k.stroke([[x,1190],[x-(x<540?10:-10),1230]],LT+2));
   toLoiHua(k,540,1120,120,150,{seal:'R',rows:2});
  });
 }else{
  T(k,'nen',()=>groundLine(k),{bg:true});
  T(k,'thanh',()=>thanhGo(k,200,880,740,120,{n:14,dropped:1}));
  person(k,'chiLai',CX,GY+110,.62,1);
 }
};
// 14 · night print: the sign still hangs, parcels pile high, drum beaten, everyone runs out with a different arrow
function trong(k,cx,by,ph){
 k.rect(cx-6,by-30,cx+6,by,'K',{w:LT,sharp:true});
 k.shape([[cx-28,by-96],[cx+28,by-96],[cx+34,by-62],[cx+28,by-30],[cx-28,by-30],[cx-34,by-62]],'R',{w:LW-1,sharp:true});
 k.stroke([[cx-32,by-80],[cx+32,by-80]],LT);k.stroke([[cx-32,by-46],[cx+32,by-46]],LT);
 k.stroke([[cx+30,by-120-(ph%2?10:0)],[cx+4,by-92]],LT+2);
}
const G14=1100;
SC[14]=(k,p,st)=>{
 const e=st.lt-st.t0,ph=st.phase;
 rez(k,1250);
 T(k,'nen',()=>{
  k.rect(184,568,896,G14+2,'G',{w:LW});
  k.shape(ell(796,650,40,40,20),null,{w:LW});
  groundLine(k,340,894,G14);
 },{bg:true});
 T(k,'canh14',()=>{
  gate(k,{lamps:2,off:0,owner:'canh14',wrap:true});
  benDo(k,256,G14+4,{pile:[4,3,2,1],lamp:false});
  person(k,'anhTuan',826,G14,.42,-1);
  trong(k,786,G14,ph);
  if(st.seg>=1){   // two arrows inside the gate opening (they touch nothing there)
   const a=ease((e-.45)/.4),b=ease((e-.6)/.4);
   if(a>0)arr(k,[[500,1062],[450,1020]],{fill:'Y',w:16,hl:30,hw:22});
   if(b>0)arr(k,[[580,1062],[630,1020]],{fill:'Y',w:16,hl:30,hw:22});
  }
 });
 if(st.seg>=1){   // the crowd stands below the ground line of the print, one slot each, each with its own arrow
  const slots=[
   {who:'danNonLa',x:242,d:1,o:{palms:true},ar:[[326,1205],[374,1205]]},
   {who:'danQuaiThao',x:472,d:1,o:{},ar:null},
   {who:'danNonLa',x:616,d:-1,o:{point:true,noLetter:true},ar:null},
   {who:'danQuaiThao',x:846,d:-1,o:{},ar:[[786,1190],[740,1232]]},
  ];
  slots.forEach((sl,i)=>{
   const t=ease((e-i*.15)/.4);if(t<=0)return;
   person(k,sl.who,sl.x,1283+((ph+i)%2?3:0),.32,sl.d,sl.o);
   if(sl.ar)T(k,'ar-dam'+i,()=>arr(k,sl.ar,{fill:'Y',w:14,hl:26,hw:20}));
  });
 }
};
SC[15]=()=>{};
