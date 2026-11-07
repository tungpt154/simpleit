import {person as P,house as H,ground as G,letter as L,page as Page,node as N} from './props.js';
import {topBand,bottomBands,arrow as A} from './common.js';
const T=(k,n,f,options)=>k.tag(n,f,options);
const person=(k,id,x,y,s=.5)=>T(k,id,()=>P(k,id,x,y,s));
const box=(k,x,y,slot=true)=>T(k,'hòm thư',()=>{k.rect(x-83,y-65,x+83,y+65,'Y');k.rect(x-63,y-35,x+63,y+37,null);if(slot)k.stroke([[x-50,y-10],[x+50,y-10]],5);});
const arrow=(k,...args)=>T(k,'đường thư',()=>A(k,...args));
const mail=(k,x,y,s=.45)=>T(k,'thư',()=>L(k,x,y,s));
const positions=[[235,735],[735,735],[235,1070],[735,1070]];
export const PROGRESS=Array.from({length:12},(_,i)=>i+1);
export function drawArt(k,id,phase,p){
 T(k,'viền',()=>{topBand(k);bottomBands(k);},{bg:true});
 if(id<=5||id>=11)T(k,'đất',()=>G(k),{bg:true});
 if(id===1){person(k,'chuTao',490,900,.62);['quyt','dua','mit','na'].forEach((name,i)=>{let x=155+i*220+(i<2?-1:1)*p*20;person(k,name,x,1200,.42);mail(k,x,960,.24);});}
 if(id===2){[[495,915],[240,675],[750,675],[240,1100],[750,1100]].forEach(([x,y])=>T(k,'xóm',()=>H(k,x,y,.42)));}
 if(id===3){T(k,'danh sách',()=>Page(k,330,830,330,470));person(k,'chuTao',725,1210,.70);mail(k,700,800,.55);}
 if(id===4){T(k,'kệ',()=>{k.rect(340,550,650,780,'G');k.rect(360,565,630,655,null);k.rect(360,675,630,755,null);});T(k,'sổ đăng ký',()=>Page(k,500,840,650,160));person(k,'camLon',500,1260,.32);['ongSanh','baThom','ongKinh','baTo'].forEach((a,i)=>{if(p>(i*.14))person(k,a,150+i*225,1120,.32);});}
 if(id===5){person(k,'camLon',490,1020,.56);positions.forEach(([x,y],i)=>{box(k,x,y);if(p>(i+1)*.12)mail(k,x,y,.25);});if(p>.7)person(k,'ongKinh',410,1240,.32);}
 if(id>=6&&id<=8){
 const queue=id===7&&p>.5;
 if(queue){box(k,260,900);mail(k,260,900,.28);person(k,'quyt',720,1140,.65);arrow(k,380,900,600,900,6);}
 else {T(k,'publisher',()=>N(k,260,620,330,110));T(k,'broker',()=>N(k,700,620,290,110,true));arrow(k,440,620,540,620,5);
 T(k,'topic',()=>N(k,500,825,400,100));arrow(k,700,690,700,750,5);arrow(k,700,750,500,750,5);
 const ps=id===8?[[280,950],[710,950],[280,1090],[710,1090]]:[[280,1000],[710,1000],[280,1175],[710,1175]];
 T(k,'fan out',()=>{k.stroke([[500,880],[500,900],[80,900],[80,1175]],5);k.stroke([[500,900],[910,900],[910,1175]],5);});ps.forEach(([x,y])=>{arrow(k,x<500?80:910,y,x<500?100:890,y,5);T(k,'subscription',()=>N(k,x,y,350,90));});
 if(id===8&&p>.25){arrow(k,710,895,710,700,5);}
 if(id===8&&p>.5){T(k,'new subscription',()=>N(k,500,1230,350,80));arrow(k,500,900,500,1175,5);}
 }
 }
 if(id===9){if(p<.7){box(k,500,800);mail(k,460,700,.32);if(p>.18)mail(k,540,700,.32);person(k,'ongSanh',770,900,.35);}else{T(k,'giá',()=>N(k,260,820,300,120));T(k,'giá',()=>N(k,720,820,300,120));person(k,'baThom',260,1240,.40);person(k,'baTo',720,1240,.40);}}
 if(id===10){T(k,'mốc',()=>k.stroke([[130,920],[850,920]],8));T(k,'đăng ký',()=>k.stroke([[500,800],[500,1040]],7));[230,350,650,780].forEach(x=>mail(k,x,870,.33));if(p>.55)T(k,'giữ và đọc lại',()=>N(k,500,1200,520,100));}
 if(id===11){person(k,'chuTao',420,1210,.45);person(k,'camLon',580,1210,.45);positions.forEach(([x,y])=>{box(k,x,y);mail(k,x,y,.27);});}
 if(id===12){T(k,'sổ',()=>Page(k,340,880,430,340));person(k,'chuTao',730,1210,.72);mail(k,340,1100,.4);if(p>.5)arrow(k,750,720,850,620,5);}
}
export function artLabels(id,p){let a=[];const add=(text,x,y,size=44)=>a.push({text,x,y,size});
 if(id===2)[['Gốm',240,520],['Chè',750,520],['Chợ',495,750],['Chài',240,950],['Lụa',750,950]].forEach(x=>add(...x));
 if(id===3){add('Gốm · Chè',330,700,44);add('Chài · Lụa',330,770,44);add('gửi sót',330,880,48);}
 if(id===4){add('giá gạo',495,610);add('hàng gốm',495,715);if(p>.08)add('Gốm',300,800);if(p>.23)add('Chè',650,800);if(p>.38)add('Chài',300,875);if(p>.53)add('Lụa',650,875);}
 if(id===5)positions.forEach(([x,y],i)=>add(['Gốm','Chè','Chài','Lụa'][i],x,y-120));
 if(id>=6&&id<=8){
 if(id===7&&p>.5){add('hàng đợi: một lá',260,660);add('một người xử lý',700,660);}
 else {add('publisher',260,620);add('broker',700,620);add('topic = giá gạo',500,825);const ps=id===8?[[280,950],[710,950],[280,1090],[710,1090]]:[[280,1000],[710,1000],[280,1175],[710,1175]];ps.forEach(([x,y])=>add('subscription',x,y));if(id===8&&p>.5)add('đăng ký mới',500,1230);if(id===8&&p>.25)add('biên nhận',390,700);}
 }
 if(id===9){if(p<.7){add('Kho-16 · Kho-16',500,600,44);add(p>.18?'tin trùng':'một tin',500,960,44);add('số hiệu = idempotency key',500,1030);add('nhận ra tin trùng,',500,1100);add('không sắp lại thứ tự',500,1170);}else{add('Chè',260,635,44);add('Lụa',720,635,44);add('cũ → mới',260,1010,44);add('mới → cũ',720,1010,44);add('giá mới',260,820,44);add('giá cũ',720,820,44);}}
 if(id===10){add('tin cũ',280,760,44);add('đăng ký',500,1090,44);add('tin mới',720,760,44);if(p>.55)add('giữ tin + đọc lại',500,1200,44);}
 
 if(id===12){add('xuất mười bao',340,820);if(p>.5)add('chú Tào bị gọi đi',500,630);}
 return a;
}
