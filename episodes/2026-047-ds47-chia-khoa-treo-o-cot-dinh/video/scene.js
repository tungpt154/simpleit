import {CONTENT_DX} from './layout.js';
import {ell} from './kit.js';
import {topBand,bottomBands,arrow} from './common.js';
import {person,marks,pillar,key,ribbon,chest,lock,book,house,node,card,eye,sack,leaf,wheel,pot,anvil,smoke,bubble,cross,fence,gear,fileBox,bang} from './props.js';
export const PH=Object.fromEntries(Array.from({length:18},(_,i)=>[i+1,25]));
export const BACK=[9,10,11,12,13,14,15];
const KEYC=['Y','R','G','K'];
export function drawArt(k,id,phase,p){
 k.tag('ornament',()=>{topBand(k);bottomBands(k);},{bg:true});
 for(const c of Object.values(k.L)){c.save();c.translate(CONTENT_DX,0);}
 try{drawScene(k,id,p);}finally{for(const c of Object.values(k.L))c.restore();}
}
function drawScene(k,id,p){
 if(id===1){
  k.tag('pillar',()=>pillar(k,480,1140,.7));
  k.tag('villager-l',()=>person(k,'danNonLa',200,1235,.5));
  k.tag('villager-r',()=>person(k,'danQuaiThao',760,1235,.5,-1));
 }
 if(id===2){
  [200,360,520,680].forEach((x,i)=>k.tag('guild-'+i,()=>{
   house(k,x,800,.34);
   if(i===0)smoke(k,x,980,.65,p);
   if(i===1)anvil(k,x,1035,.5);
   if(i===2)pot(k,x,1035,.5);
   if(i===3)wheel(k,x,1015,.55);
  }));
 }
 if(id===3){
  k.tag('pillar',()=>pillar(k,480,1140,.64));
  k.tag('chuTao',()=>person(k,'chuTao',200,1235,.48));
  [200,360,520,680].forEach((x,i)=>k.tag('book-'+i,()=>{book(k,x,700,96,86);k.stroke([[x-12,690],[x-2,710]],3);k.stroke([[x+4,688],[x+14,708]],3);}));
 }
 if(id===4){
  [180,330,480,630,780].forEach((x,i)=>k.tag('worker-'+i,()=>{
   person(k,['danNonLa','bacThiet','danQuaiThao','danNonLa','danNonLa'][i],x,1235,.44,i%2?-1:1);
   bubble(k,x,1000,.42);
  }));
 }
 if(id===5){
  [180,330,630,780].forEach((x,i)=>k.tag('bay-'+i,()=>{
   k.rect(x-38,740,x+38,880,null);lock(k,x,770,.5);sack(k,x,1035,.5,true);
  }));
  k.tag('chuTao',()=>person(k,'chuTao',480,1235,.48));
 }
 if(id===6){
  k.tag('pillar',()=>pillar(k,300,1140,.58,{faded:true}));
  k.tag('chuTao',()=>person(k,'chuTao',160,1235,.44));
  k.tag('cuBa',()=>person(k,'cuBa',780,1235,.48,-1));
  [490,640,790].forEach((x,i)=>k.tag('book-'+i,()=>book(k,x,730,76,70)));
 }
 if(id===7){
  k.tag('chest-group',()=>{chest(k,260,780,.78);person(k,'giuSoDinh',410,780,.3);book(k,540,760,84,70);});
  k.tag('handover',()=>{person(k,'bacThiet',200,1235,.46);card(k,340,1070,.48);key(k,460,1070,.55,'R');ribbon(k,460,1086,.48,'R');});
  k.tag('door-ok',()=>{k.rect(610,1000,710,1185,null);lock(k,660,1050,.5,'R');});
  k.tag('door-no',()=>{k.rect(750,1000,845,1185,null);lock(k,797,1050,.5);cross(k,797,1130,13);});
 }
 if(id===8){
  k.tag('season',()=>{leaf(k,200,800,.75,'Y');leaf(k,270,840,.62,'R');});
  k.tag('rotate',()=>{chest(k,480,840,.72);key(k,480,700,.55,'G');});
  k.tag('queue',()=>{person(k,'bacThiet',200,1235,.44);person(k,'danQuaiThao',350,1235,.42);});
  k.tag('retired',()=>{person(k,'danNonLa',780,1235,.44,-1);key(k,660,1040,.48,'Y');cross(k,660,1040,14);});
 }
 if(id===9){
  k.tag('diagram',()=>{
   node(k,250,800,200,95,false);
   node(k,710,800,200,95,false);
   arrow(k,370,800,590,800,5);
   key(k,480,760,.5,'G');
  });
  k.tag('chest',()=>chest(k,230,1130,.5));
 }
 if(id===10){
  k.tag('pillar',()=>pillar(k,200,1120,.42));
  k.tag('code',()=>fileBox(k,380,820,140,115));
  [580,710,840].forEach((x,i)=>k.tag('cfg-'+i,()=>{fileBox(k,x,820,86,105);eye(k,x,748,.45);}));
  k.tag('code2',()=>{fileBox(k,380,1090,140,100);eye(k,380,1020,.45);});
 }
 if(id===11){
  k.tag('diagram',()=>{
   node(k,220,800,170,90,false);
   node(k,480,800,190,105,true);
   node(k,740,800,170,90,false);
   arrow(k,315,800,375,800,4);
   arrow(k,585,800,645,800,4);
  });
  k.tag('chest',()=>chest(k,380,1080,.4));
  k.tag('ledger',()=>book(k,620,1085,100,80));
 }
 if(id===12){
  [200,360,520,680].forEach((x,i)=>k.tag('col-'+i,()=>{
   node(k,x,740,120,72,false);
   key(k,x,870,.38,KEYC[i]);
   arrow(k,x,910,x,990,3);
   k.rect(x-28,1025,x+28,1145,'G');
  }));
 }
 if(id===13){
  k.tag('rot',()=>{key(k,240,920,.75,'Y');k.stroke(ell(240,920,62,48,16),5,{closed:true,taper:[0,0]});});
  k.tag('leave',()=>{person(k,'danNonLa',480,1185,.38,-1);key(k,480,920,.5,'G');});
  k.tag('leak',()=>{bang(k,730,840,.85);key(k,730,980,.5,'R');});
 }
 if(id===14){
  k.tag('sm',()=>{fence(k,480,820,280,140);node(k,480,820,180,78,true);});
  k.tag('svc',()=>node(k,220,1135,140,72,false));
  k.tag('ask',()=>{card(k,340,1060,.38);key(k,420,1135,.38,'Y');});
  k.tag('plat',()=>node(k,740,1135,140,72,false));
 }
 if(id===15){
  k.tag('flow',()=>{
   node(k,240,840,170,88,true);
   node(k,720,840,170,88,false);
   k.rect(360,812,560,868,'G');
   key(k,460,840,.38,'Y');
  });
  k.tag('gear',()=>gear(k,480,1100,.72));
 }
 if(id===16){
  k.tag('pillar',()=>pillar(k,260,1140,.58,{plain:true}));
  k.tag('chest',()=>chest(k,560,1020,.68));
  [400,490,580,670].forEach((x,i)=>k.tag('key-'+i,()=>{key(k,x,800,.38,KEYC[i]);ribbon(k,x,816,.38,KEYC[i]==='K'?'R':KEYC[i]);}));
 }
 if(id===17){
  k.tag('store',()=>{house(k,260,860,.66);lock(k,260,910,.52);});
  k.tag('shelf',()=>{k.rect(520,770,760,980,null);k.stroke([[540,840],[740,840]],4);k.stroke([[540,910],[740,910]],4);});
  k.tag('thief',()=>{person(k,'nguoiLa',720,1235,.46,-1);book(k,600,1100,72,62);});
 }
}
export function artLabels(id,p){let a=[];const add=(text,x,y,size=34,col,owner)=>a.push({text,x,y,size,col,owner:owner||'scene'});
 if(id===2)['Than','Rèn','Nồi','Sửa xe'].forEach((s,i)=>add(s,200+i*160,900,30,null,'guild-'+i));
 if(id===9){add('service',250,800,32,null,'diagram');add('database',710,800,30,null,'diagram');add('secret',480,880,28,null,'diagram');}
 if(id===10){add('password = ••••••',380,840,26,null,'code');add('config',710,930,28,null,'cfg-1');}
 if(id===11){add('service',220,800,28,null,'diagram');add('secrets manager',480,800,24,'#f4eed9','diagram');add('database',740,800,26,null,'diagram');add('audit log',620,1190,28,null,'ledger');add('từ chối',620,1145,24,null,'ledger');}
 if(id===12)['A','B','C','D'].forEach((s,i)=>add(s,200+i*160,740,28,null,'col-'+i));
 if(id===13){add('rotation',240,800,28,null,'rot');add('rời nhóm',480,800,26,null,'leave');add('lộ → đổi ngay',730,800,24,null,'leak');}
 if(id===14){add('secrets manager',480,820,24,'#f4eed9','sm');add('service',220,1135,26,null,'svc');add('nền tảng',740,1135,26,null,'plat');add('thẻ bài lấy từ đâu?',480,990,26);}
 if(id===15){add('secrets manager',240,840,24,'#f4eed9','flow');add('service',720,840,28,null,'flow');}
 return a;}
