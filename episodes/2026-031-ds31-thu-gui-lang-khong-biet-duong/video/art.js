// Original episode art. Whole-sheet blocks avoid per-object clipping of thick outlines.
import {ell,q} from './kit.js';
import {CAST,drawCourier} from './cast.js';
import {topBand,bottomBands,cloud,sun,arrow} from './common.js';

const person=(k,id,x,y,s=1,d=1)=>CAST[id].draw(k,x,y,s,d);
function pot(k,x,y,s=1){const t=ps=>ps.map(([a,b])=>[x+a*s,y+b*s]);k.shape(t([[-28,-100],[28,-100],[24,-75],[48,-35],[35,0],[-35,0],[-48,-35],[-24,-75]]),'R');k.shape(t(ell(0,-100,30,8)),null,{w:4});k.cut('R',t(q([-28,-30],[0,-18],[28,-30])),4);}
function stall(k,x,y,s=1,stock=false,closed=false){
 k.at(x,y,s,1,()=>{k.rect(-165,-230,165,-15,null);k.rect(-160,-25,160,0,'Y');k.rect(-150,-230,-132,-20,'R');k.rect(132,-230,150,-20,'R');
 k.shape([[-185,-230],[-140,-310],[140,-310],[185,-230]],'G',{sharp:true});
 for(let i=0;i<8;i++) k.cut('G',[[-137+i*39,-294],[-165+i*46,-236]],3);
 if(closed){k.rect(-127,-224,127,-30,'Y');for(let j=0;j<8;j++)k.cut('Y',[[-120,-207+j*23],[120,-207+j*23]],4);}
 else {k.rect(-130,-80,130,-65,'R');if(stock)[-80,0,80].forEach(a=>pot(k,a,-85,.52));}
 });
}
function letter(k,x,y,s=1){k.at(x,y,s,1,()=>{k.rect(-110,-65,110,65,null);k.stroke([[-108,-62],[0,15],[108,-62]],5);});}
function book(k,x,y,w=240,h=220){
 k.rect(x-w/2-12,y-h/2+10,x+w/2+12,y+h/2+15,'R');
 k.shape([[x-w/2,y-h/2],[x-12,y-h/2-6],[x,y-h/2+12],[x+12,y-h/2-6],[x+w/2,y-h/2],[x+w/2,y+h/2],[x+12,y+h/2-6],[x,y+h/2+12],[x-12,y+h/2-6],[x-w/2,y+h/2]],null,{sharp:true});
 k.stroke([[x,y-h/2+14],[x,y+h/2+8]],4);
}
function page(k,x,y,w=250,h=180){k.rect(x-w/2-8,y-h/2+9,x+w/2+8,y+h/2+9,'G');k.rect(x-w/2,y-h/2,x+w/2,y+h/2,null);}
function hourglass(k,x,y,s=1,phase=0){k.at(x,y,s,1,()=>{k.rect(-40,-78,40,-65,'R');k.rect(-40,65,40,78,'R');k.shape([[-33,-65],[33,-65],[26,-34],[6,0],[26,34],[33,65],[-33,65],[-26,34],[-6,0],[-26,-34]],null);const d=18+phase*20;k.shape([[-25,-50+d],[25,-50+d],[0,-8]],'Y');k.shape([[-26,59],[26,59],[0,28-phase*12]],'Y');k.stroke([[0,2],[0,26]],3);});}
function cross(k,x,y,r=25){k.shape([[x-r,y-r-6],[x+r+6,y+r],[x+r,y+r+6],[x-r-6,y-r]],'R',{w:2,sharp:true});k.shape([[x+r,y-r-6],[x+r+6,y-r],[x-r,y+r+6],[x-r-6,y+r]],'R',{w:2,sharp:true});}
function house(k,x,y,s=.6){k.at(x,y,s,1,()=>{k.rect(-100,-140,100,0,null);k.rect(-20,-90,20,0,'R');k.shape([[-130,-140],[0,-230],[130,-140]],'G',{sharp:true});k.stroke([[-70,-100],[-40,-100],[-40,-60],[-70,-60],[-70,-100]],4);});}
function ground(k){k.stroke([[80,1235],[890,1235]],6);for(let i=0;i<13;i++)k.stroke([[95+i*60,1254],[125+i*60,1254]],3);}
function node(k,x,y,w=390,h=105,accent=false){k.rect(x-w/2,y-h/2,x+w/2,y+h/2,accent?'R':'G');k.rect(x-w/2+10,y-h/2+10,x+w/2-10,y+h/2-10,null,{w:3});}
function map(k){
 [[490,925],[225,720],[740,710],[220,1140],[750,1120]].slice(1).forEach(([x,y])=>k.stroke(q([490,925],[(490+x)/2+35,(925+y)/2],[x,y]),9));
 [[490,925],[225,720],[740,710],[220,1140],[750,1120]].forEach(([x,y],i)=>{house(k,x,y,i===0?.7:.48);if(i===1)pot(k,x+60,y,.4);});
 // River separates the pottery village, with a ferry rather than a routing diagram.
 k.shape([[90,810],[330,785],[430,810],[430,860],[250,840],[90,870]],'G',{line:false});
 [825,844].forEach(y=>k.cut('G',q([100,y],[240,y-23],[400,y]),3));
 k.shape([[245,820],[300,820],[285,835],[260,835]],'Y');
 person(k,'camLon',480,1250,.55);
}

export function drawArt(k,id,p,phase){
 topBand(k);bottomBands(k);
 if(id<=7||id>=15){if(id!==6&&id!==7){cloud(k,220,600,.65);sun(k,810,600,35,phase);}ground(k);}
 if(id===1){stall(k,650,1230,1.02);drawCourier('quyt',k,240,1230,1,1,'stand');letter(k,325,1030,.52);cross(k,650,1090,30);}
 if(id===2)map(k);
 if(id===3){letter(k,490,800,2.45);drawCourier('quyt',k,240,1230,.75,1,'stand');stall(k,715,1190,.55,true);}
 if(id===4){stall(k,260,1060,.65,false);cross(k,260,930);stall(k,690,1230,.8,true);person(k,'ongSanh',520,1230,.88);arrow(k,375,780,650,780,9);}
 if(id===5){person(k,'camLon',240,1240,1);book(k,500,1000,300,285);['baThom','ongKinh','ongSanh'].forEach((who,i)=>person(k,who,735+i%2*82,1120+i*54,.43,-1));for(let i=0;i<5;i++)page(k,480+i*12,675-i*19,150,40);}
 if(id===6){book(k,280,800,300,230);book(k,700,800,300,230);arrow(k,455,800,520,800,7);drawCourier('quyt',k,250,1230,.65,1,'stand');page(k,690,1110,220,150);hourglass(k,840,1100,.6,phase%3/3);}
 if(id===7){house(k,190,820,.65);house(k,700,820,.65);arrow(k,300,745,570,745,9);drawCourier('quyt',k,300+p*170,1230,.85,1,'stand');page(k,720,1080,210,190);hourglass(k,820,1050,.7,phase%3/3);}
 if(id===8){book(k,490,900,610,390);letter(k,490,850,1.1);}
 if(id===9){letter(k,270,750,1.05);page(k,710,750,230,145);arrow(k,400,750,560,750,8);node(k,490,1025,660,120,true);}
 if(id===10){page(k,490,680,390,160);[210,490,770].forEach(x=>{arrow(k,490,810,x,975,7);page(k,x,1080,200,145);});}
 if(id===11){
  node(k,570,660,440,100);node(k,570,875,440,100);node(k,570,1090,440,100,true);
  arrow(k,570,726,570,802,7);arrow(k,570,942,570,1015,7);
  book(k,187,765,130,150);page(k,187,1090,130,125);
  k.stroke([[290,610],[267,610],[267,930],[290,930]],5);
 }
 if(id===12){drawCourier('quyt',k,230,1120,.85,1,'stand');page(k,560,830,330,240);hourglass(k,810,825,1.1,phase%3/3);book(k,565,1130,300,125);k.rect(735,1090,850,1170,null);k.stroke([[749,1115],[835,1115]],4);k.stroke([[749,1143],[835,1143]],4);}
 if(id===13){page(k,280,830,300,240);page(k,700,830,300,240);hourglass(k,700,1150,.8,phase%3/3);k.stroke([[487,640],[487,1225]],4);cross(k,490,860,20);}
 if(id===14){node(k,270,755,320,125,true);node(k,700,755,320,125);page(k,270,1080,230,160);const pts=[[590,1030],[790,1000],[680,1200]];k.stroke(pts,7);pts.forEach(([x,y])=>k.shape(ell(x,y,18,18),'G'));arrow(k,610,1015,755,1000,6);}
 if(id===15){stall(k,690,1230,.95,true);drawCourier('quyt',k,270,1230,1,1,'stand');person(k,'ongSanh',535,1230,.95,-1);letter(k,410,1060,.58);}
 if(id===16){stall(k,260,1230,.8,true);stall(k,700,1230,.8,false,true);k.shape([[420,790],[455,660],[535,660],[575,790]],'R');for(let i=0;i<3;i++)k.stroke(q([463+i*27,639],[449+i*27+(phase%3-1)*6,610],[472+i*27,565]),5);}
}

// Labels are rendered with the art, using the same camera transform.
export function artLabels(id){
 const a=[];const add=(text,x,y,size=44)=>a.push({text,x,y,size});
 if(id===2){[['Chợ',490,955],['Gốm',225,750],['Chè',740,740],['Chài',220,1174],['Lụa',750,1154]].forEach(v=>add(...v));}
 if(id===3)add('Gửi ông Sành',490,790,58);
 if(id===6){add('Sổ đình',280,620);add('Xóm Gốm',700,620);add('hỏi xóm',280,756);add('Gốm',280,823);add('Quầy gốm:',700,756);add('đầu bến',700,823);add('dùng đến ngày…',680,970,44);}
 if(id===7){add('hỏi hai nơi',490,930);add('trang cũ',720,1140);}
 if(id===9){add('example.com',270,903);add('địa chỉ IP',710,903);add('DNS',490,1020,64);}
 if(id===10){add('HOSTS.TXT',490,680,54);}
 if(id===11){add('.',570,655,64);add('com',570,870,54);add('example.com',570,1085,52);add('hỏi chỗ kia',740,770,44);add('hỏi chỗ kia',740,982,44);add('authoritative',570,1200,46);}
 if(id===12){add('resolver',230,1215);add('TTL',560,830,58);add('cache',560,1124,54);add('tối đa',800,985,44);}
 if(id===13){add('Bản ghi gốc',280,635);add('cache',700,635);add('địa chỉ mới',280,820,44);add('địa chỉ cũ',700,820,44);add('TTL',700,1010,44);}
 if(id===14){add('DNS',270,748,64);add('routing',700,748,54);add('ở đâu',270,930,48);add('chọn đường',700,930,44);}
 return a;
}
