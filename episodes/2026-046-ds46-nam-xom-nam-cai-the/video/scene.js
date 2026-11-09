import {CONTENT_DX} from './layout.js';
import {ell} from './kit.js';
import {CAST} from './cast.js';
import {topBand,bottomBands,arrow} from './common.js';
import {house,page,book,hourglass,cross,node} from './props.js';
export const PH=Object.fromEntries(Array.from({length:15},(_,i)=>[i+1,25]));
export const BACK=[8,9,10,11,12,13];
const person=(k,id,x,y,s=.7,d=1)=>CAST[id].draw(k,x,y,s,d);
function card(k,x,y,s=1,c='Y'){k.at(x,y,s,1,()=>{k.rect(-35,-55,35,55,c,{w:6});k.shape(ell(0,-30,7,7),null,{w:3});k.stroke([[-20,0],[20,0]],4);});}
function seal(k,x,y){k.rect(x-23,y-23,x+23,y+23,'R',{w:4});k.stroke([[x-14,y],[x,y-12],[x+14,y]],4);}
function ticket(k,x,y,w=180,h=160){page(k,x,y,w,h);seal(k,x+w*.25,y+h*.24);k.stroke([[x-w*.35,y-h*.22],[x+w*.25,y-h*.22]],4);}
function check(k,x,y){k.stroke([[x-20,y],[x-4,y+18],[x+26,y-23]],7);}
function bag(k,x,y){k.shape([[x-88,y-55],[x+88,y-55],[x+75,y+85],[x-75,y+85]],'Y',{w:7});k.stroke([[x-60,y-60],[x-30,y-90],[x+30,y-90],[x+60,y-60]],6);}
function village(k){for(let i=0;i<5;i++)house(k,160+i*160,820,.5);}
function diagram(k){node(k,480,690,350,115,true);[[230,1020],[730,1020]].forEach(([x,y])=>node(k,x,y,260,115,false));arrow(k,405,760,260,945,5);arrow(k,555,760,700,945,5);}
export function drawArt(k,id,phase,p){
 k.tag('ornament',()=>{topBand(k);bottomBands(k);},{bg:true});
 for(const c of Object.values(k.L)){c.save();c.translate(CONTENT_DX,0);}
 try{k.tag('scene',()=>scene(k,id,p));}finally{for(const c of Object.values(k.L))c.restore();}
}
function scene(k,id,p){
 if(id===1){person(k,'chiLai',670,1190,.8,-1);bag(k,330,850+Math.min(p,1)*130);for(let i=0;i<5;i++)card(k,220+i*54,760+Math.min(p,1)*130,.54,i%2?'G':'Y');}
 if(id===2){village(k);for(let i=0;i<5;i++)card(k,160+i*160,1060,.58,i%2?'G':'Y');}
 if(id===3){village(k);person(k,'chiLai',220,1220,.65);book(k,485,1020,180,150);cross(k,500,1020,22);k.shape(ell(755,930,52,65),null,{w:7});k.rect(700,995,810,1160,'G');k.stroke([[720,1160],[720,1220]],7);k.stroke([[790,1160],[790,1220]],7);card(k,680,1000,.5);}
 if(id===4){house(k,480,830,1);person(k,'cuBa',230,1210,.65);person(k,'ongLanh',720,1210,.65,-1);seal(k,480,1000);}
 if(id===5){person(k,'chiLai',230,1210,.72);person(k,'ongLanh',730,1210,.72,-1);card(k,375,1100,.6);ticket(k,500,940,210,190);hourglass(k,500,1150,.65,p);}
 if(id===6){ticket(k,235,760,150,140);for(let i=0;i<4;i++)check(k,415+i*145,760);ticket(k,270,1060,170,150);cross(k,370,1060,28);book(k,700,1080,200,160);}
 if(id===7){house(k,480,760,.85);person(k,'chiLai',220,1210,.72);person(k,'ongLanh',740,1210,.72,-1);book(k,480,1040,220,160);cross(k,510,1040,35);}
 if(id===8){diagram(k);}
 if(id===9){diagram(k);ticket(k,280,860,130,110);ticket(k,675,860,130,110);}
 if(id===10){ticket(k,480,750,250,180);for(let i=0;i<4;i++){k.rect(130+i*175,920,260+i*175,1020,null);check(k,195+i*175,970);} ticket(k,280,1190,130,70);cross(k,390,1190,24);}
 if(id===11){node(k,245,820,300,130,true);node(k,715,820,300,130,false);book(k,245,1090,200,150);book(k,715,1090,200,150);}
 if(id===12){diagram(k);k.shape(ell(625,765,35,25), 'K',{w:3});k.shape(ell(345,900,25,18), 'K',{w:3});}
 if(id===13){ticket(k,250,850,220,180);hourglass(k,250,1100,.65,p);node(k,700,820,300,130,false);k.rect(550,1050,850,1100,'G');cross(k,480,750,28);}
 if(id===14){house(k,480,820,.9);person(k,'chiLai',260,1210,.72);ticket(k,520,1000,155,145);book(k,720,1080,170,150);}
 if(id===15){k.rect(430,600,530,1220,'R');for(let i=0;i<4;i++)k.stroke([[450,730+i*90],[510,760+i*90]],6);person(k,'chuTao',730,1210,.7,-1);person(k,'danNonLa',220,1210,.7);}
}
export function artLabels(id,p){let a=[];const add=(text,x,y,size=44,col)=>a.push({text,x,y,size,col,owner:'scene'});
 if(id===2) ['Chợ','Gốm','Chè','Chài','Lụa'].forEach((s,i)=>add(s,160+i*160,900,40));
 if(id===6){['dấu','xóm','hạn','một lần'].forEach((s,i)=>add(s,405+i*140,845,32));add('sai xóm',280,1160,38);add('sổ quyền',700,1200,38);}
 if([8,9,12].includes(id)){add('IdP',480,690,48);add('ứng dụng A',230,1020,38);add('ứng dụng B',730,1020,38);}
 if(id===10){['chữ ký','ai cấp','cho ai','hạn'].forEach((s,i)=>add(s,195+i*175,1060,36));add('app A → app B',550,1190,38);}
 if(id===11){add('bạn là ai',245,820,42);add('được làm gì',715,820,42);}
 if(id===13){add('token hết hạn',250,650,42);add('phiên ứng dụng',700,820,34);}
 return a;}
