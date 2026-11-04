// Episode32: service discovery. All dates/TTLs intentionally absent from village records.
import {ell,q} from './kit.js';
import {CAST,drawCourier,drawQuytLie} from './cast.js';
import {topBand,bottomBands,cloud,sun,arrow} from './common.js';
import {person,pot,stall,letter,page,cross,house,ground,node} from './props.js';
export const PROGRESS=[4,6,9,10,13,14,15];
function kiln(k,x,y,s=1,smoke=false,P=0){
 const T=ps=>ps.map(([a,b])=>[x+a*s,y+b*s]);
 k.shape(T([[-85,0],[-85,-85],[-55,-160],[55,-160],[85,-85],[85,0]]),'R',{sharp:true});
 k.shape(T([[-32,0],[-32,-55],[0,-78],[32,-55],[32,0]]),'K');
 if(smoke)for(let i=0;i<3;i++)k.stroke(T(q([-30+i*30,-180],[-46+i*30+(P%3-1)*7,-215],[-25+i*30,-250])),4);
}
function desk(k,x,y,w=230){k.rect(x-w/2,y,x+w/2,y+25,'Y');k.rect(x-w/2+12,y+25,x-w/2+28,y+140,'R');k.rect(x+w/2-28,y+25,x+w/2-12,y+140,'R');}
function list(k,x,y,w=310,h=300,strike=false){
 page(k,x,y,w,h);
 k.stroke([[x-w/2+16,y-h/2+83],[x+w/2-16,y-h/2+83]],4);
 if(strike)k.stroke([[x-w/2+20,y-15],[x+w/2-20,y-15]],7);
}
function pulse(k,x0,y0,x1,y1,P=0){
 arrow(k,x0,y0,x1,y1,7);
 const f=.25+(P%3)*.23,x=x0+(x1-x0)*f,y=y0+(y1-y0)*f;
 k.shape([[x-22,y],[x-11,y],[x-4,y-17],[x+5,y+20],[x+13,y],[x+25,y]],null,{line:false});
 k.stroke([[x-22,y],[x-11,y],[x-4,y-17],[x+5,y+20],[x+13,y],[x+25,y]],6);
}
function eye(k,x,y){k.shape([[x-48,y],[x-20,y-30],[x+20,y-30],[x+48,y],[x+20,y+30],[x-20,y+30]],null);k.shape(ell(x,y,14,20),'G');}
function dashed(k,x,y,w,h){
 for(let a=x-w/2;a<x+w/2;a+=26){k.stroke([[a,y-h/2],[Math.min(a+14,x+w/2),y-h/2]],4);k.stroke([[a,y+h/2],[Math.min(a+14,x+w/2),y+h/2]],4);}
 for(let a=y-h/2;a<y+h/2;a+=26){k.stroke([[x-w/2,a],[x-w/2,Math.min(a+14,y+h/2)]],4);k.stroke([[x+w/2,a],[x+w/2,Math.min(a+14,y+h/2)]],4);}
}
function requests(k,x,y){for(let i=0;i<3;i++){letter(k,x,y+i*85,.45);k.stroke([[x-55,y+i*85-25],[x-55,y+i*85+25]],5);}}
function registrar(k,x=240,y=1215,s=.7){person(k,'giuSoDinh',x,y,s);desk(k,x+45,y-105,200*s);}
export function drawArt(k,id,P,p){
 topBand(k);bottomBands(k);
 if(id<=7||id>=14){ground(k);if(![2,3,6,7].includes(id)){cloud(k,210,590,.6);sun(k,820,590,31,P);}}
 if(id===1){
  kiln(k,730,805,.72,false);stall(k,665,1230,1,false,true);
  drawCourier('mit',k,245,1230,1,1,'hold');list(k,280,790,300,230,false);
 }
 if(id===2){
  person(k,'ongSanh',300,1230,1);desk(k,320,1110,290);list(k,655,900,350,430);
  k.stroke([[420,1080],[493,1012]],7);k.stroke([[493,1012],[507,984]],4);
 }
 if(id===3){list(k,490,725,400,210);[220,500,780].forEach(x=>stall(k,x,1160,.62,true));person(k,'ongSanh',190,1240,.6);}
 if(id===4){
  for(let r=0;r<4;r++)for(let col=0;col<5;col++){const closed=(r+col+Math.floor(p*4))%3===0;stall(k,150+col*140,720+r*135,.27,!closed,closed);}
  person(k,'ongSanh',830,1240,.52);for(let i=0;i<4;i++)page(k,810,880-i*24,100,25);
 }
 if(id===5){
  stall(k,260,950,.62,false,true);stall(k,690,1230,.85,true);
  person(k,'chiLai',240,1230,.8);drawCourier('mit',k,520,1230,.75,-1,'hold');letter(k,420,1065,.55);
 }
 if(id===6||id===14){
  const struck=id===14?p>.35:p>.72;
  list(k,675,890,350,390,struck);registrar(k,280,1230,.9);
  stall(k,720,1215,.45,true);drawCourier('mit',k,440,1220,.6,1,'hold');
  if(id===6&&p>.16&&p<.7){pulse(k,410,710,560,710,P);letter(k,490,650,.4);}
  if(struck)k.stroke([[485,1040],[550,995]],7);
 }
 if(id===7){
  person(k,'giuSoDinh',235,1130,.8);k.rect(100,960,365,1190,'G');for(let i=0;i<6;i++)k.cut('G',[[120+i*38,980],[120+i*38,1170]],4);
  desk(k,240,1180,300);list(k,675,865,350,325);kiln(k,650,1215,.55,false);cross(k,780,1160,25);
 }
 if(id===8){
  list(k,490,920,430,350);registrar(k,180,1180,.43);
  [[210,650],[760,650],[760,1180]].forEach(([x,y])=>node(k,x,y,170,85));
  arrow(k,300,675,370,745,7);arrow(k,670,675,590,745,7);arrow(k,665,1110,715,1150,7);
 }
 if(id===9){
  if(p<.66){
   node(k,240,760,250,120);list(k,700,895,330,370,p>.48);
   pulse(k,390,760,515,760,P);
   if(p>.45)k.stroke([[405,1010],[500,1010]],6);
   // ds11 memory icon: house in rising water, not a TTL clock.
   house(k,230,1150,.48);k.stroke([[125,1145],[335,1145]],7);k.stroke([[140,1167],[320,1167]],5);
  }else{
   node(k,230,750,230,115);eye(k,485,950);list(k,735,1090,260,250);
   arrow(k,360,790,445,900,7);arrow(k,540,1015,600,1080,7);
  }
 }
 if(id===10){
  if(p<.5){
   node(k,245,690,270,115);node(k,720,690,290,115);node(k,720,1120,290,115);
   arrow(k,405,665,545,665,7);arrow(k,545,715,405,715,7);
   arrow(k,245,775,245,1120,8);arrow(k,245,1120,540,1120,8);
  }else{
   node(k,230,690,250,115);node(k,230,910,250,115);node(k,725,910,280,115);node(k,725,1150,280,115);
   arrow(k,230,770,230,830,8);arrow(k,390,885,555,885,7);arrow(k,555,940,390,940,7);
   k.stroke([[230,995],[230,1150],[520,1150]],7);arrow(k,505,1150,550,1150,7);
   desk(k,150,1050,95);
  }
 }
 if(id===11){
  list(k,300,830,320,330);dashed(k,735,830,275,330);
  node(k,280,1160,250,100);node(k,730,1160,250,100);cross(k,280,1218,18);
 }
 if(id===12){
  list(k,270,765,300,240);dashed(k,730,765,270,160);arrow(k,455,765,565,765,8);
  node(k,240,1130,260,115);node(k,710,1130,300,115,true);arrow(k,410,1130,535,1130,8);
 }
 if(id===13){
  node(k,240,735,260,115);list(k,720,760,310,230);
  pulse(k,405,735,530,735,P);requests(k,245,1000);
  k.stroke([[385,950],[385,1220]],9);drawQuytLie(k,680,1195,.6,1,{sweat:true,blanket:true,bed:true});
 }
 if(id===15){
  stall(k,670,1230,1,false,true);person(k,'nguoiLa',600,1230,.95,-1);
  drawCourier('mit',k,245,1230,.95,1,'hold');letter(k,410+55*p,1050,.6);
 }
}
export function artLabels(id,p,P){
 const a=[],add=(text,x,y,size=44,mask=false)=>a.push({text,x,y,size,mask});
 if(id===1){add('Quầy gốm',280,730);add('đầu bến',280,835);}
 if(id===2){add('Xóm Gốm',655,730,52);add('Quầy gốm',655,855);add('đầu bến',655,930);add('chép tay',655,1020);}
 if(id===3){add('Quầy gốm',490,665);add('đầu bến',490,767);}
 if(id===6||id===14){add('danh sách',675,740,48);add('Quầy gốm',675,875);add('đầu bến',675,950);}
 if(id===7){add('danh sách',675,750);add('Quầy gốm',675,880);add('vẫn mở',675,945);}
 if(id===8){add('service',490,900,54);add('registry',490,975,54);add('máy',210,645);add('máy',760,645);add('máy',760,1175);}
 if(id===9&&p<.66){add('máy',240,750,52);add('đăng ký',455,660);add('heartbeat',240,925);add('registry',700,750,52);add('máy',700,875);add('máy',700,955);}
 if(id===9&&p>=.66){add('máy',230,745,52);add('bên khác',620,855);add('registry',735,1005,46);add('máy',735,1115,44);}
 if(id===10&&p<.5){add('bên gọi',245,685,48);add('registry',720,685,48);add('máy',720,1115,52);add('hỏi',470,600,44);add('chọn máy',435,1040,44);}
 if(id===10&&p>=.5){add('bên gọi',230,685,48);add('router',230,905,48);add('registry',725,905,48);add('máy',725,1145,52);add('hỏi',470,800);}
 if(id===11){add('registry',300,710,48);add('máy',300,825);add('máy',300,910);add('dự phòng',735,825,46);add('máy',280,1150);add('máy',730,1150);}
 if(id===12){add('registry',270,685,48);add('địa chỉ',270,810,44);add('máy?',730,755,58);add('người gọi',240,1125,44);add('kiểm khi',710,1103,44);add('kết nối',710,1155,44);}
 if(id===13){add('máy',240,730,52);add('registry',720,685,48);add('heartbeat',370,620,44);add('request',240,920,44);add('health check',680,1030,44);}
 return a;
}
