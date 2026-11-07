import {CONTENT_DX} from './layout.js';
// Original ds45 compositions: identity card stays with its owner; limited paper travels.
import {ell,q} from './kit.js';
import {CAST} from './cast.js';
import {topBand,bottomBands,arrow} from './common.js';
import {house,page} from './props.js';
export const PH=Object.fromEntries(Array.from({length:13},(_,i)=>[i+1,25]));
export const BACK=[7,8,9,10,11];
const E=(a,b,p)=>{let t=Math.max(0,Math.min(1,(p-a)/(b-a)));return t*t*(3-2*t);};
const mix=(a,b,t)=>a+(b-a)*t;
function card(k,x,y,s=1,col='Y',invalid=false){k.at(x,y,s,1,()=>{
 k.rect(-36,-58,36,58,col,{w:6});k.shape(ell(0,-35,7,7,12),null,{w:3});k.stroke([[-19,-8],[19,-8]],4);k.stroke([[-19,12],[19,12]],4);
 if(invalid)k.stroke([[-44,-64],[44,64]],9);
});}
function paper(k,x,y,w=190,h=190){page(k,x,y,w,h);for(let j=0;j<3;j++)k.stroke([[x-w*.34,y-h*.25+j*h*.23],[x+w*.34,y-h*.25+j*h*.23]],4);}
function check(k,x,y,s=1){k.stroke([[x-23*s,y],[x-5*s,y+22*s],[x+33*s,y-29*s]],7);}
function person(k,id,x,y,s=.72,d=1){CAST[id].draw(k,x,y,s,d);}
function setting(k,id){k.tag('warehouse background',()=>{house(k,480,id===1?850:920,id===1?1.18:.70);},{bg:true});}
function pair(k){person(k,'chiLai',215,1240,.72);person(k,'danNonLa',770,1240,.72,-1);}
function handed(k,p,isPaper=false){const f=E(.15,.65,p),x=mix(390,590,f),y=1030-28*Math.sin(f*Math.PI);
 if(isPaper)paper(k,x,y,80,100);else card(k,x,y,.65);
 k.stroke([[280,1070],[x-38,y+8]],8);k.hand(x-33,y+7,12);
 k.stroke([[725,1075],[x+38,y+8]],8);k.hand(x+33,y+7,12);
}
function box(k,x,y,w=340,h=135){k.rect(x-w/2,y-h/2,x+w/2,y+h/2,'G',{w:6});k.rect(x-w/2+10,y-h/2+10,x+w/2-10,y+h/2-10,null,{w:3});}
function fourRoles(k,p){
 [[270,680],[710,680],[270,1150],[710,1150]].forEach(([x,y])=>box(k,x,y,x===270?380:330,120));
 arrow(k,480,680,525,680,5);arrow(k,710,755,710,1015,5);arrow(k,535,1150,480,1150,5);

 // Access token remains one red accent; opaque symbolic object, not a JWT.
 k.rect(545,830,875,970,'R',{w:6});
}
export function drawArt(k,id,phase,p){
 k.tag('ornament',()=>{topBand(k);bottomBands(k);},{bg:true});
 for(const ctx of Object.values(k.L)){ctx.save();ctx.translate(CONTENT_DX,0);}
 try{drawScene(k,id,phase,p);}finally{for(const ctx of Object.values(k.L))ctx.restore();}
}
function drawScene(k,id,phase,p){
 if([1,5,12].includes(id))setting(k,id);
 if(id===1)k.tag('handover',()=>{pair(k);handed(k,p);});
 if(id===2){
  k.tag('hamlets',()=>{for(let i=0;i<5;i++)house(k,160+i*160,770,.44);});
  k.tag('villagers',()=>pair(k));
 }
 if(id===3){
  k.tag('permissions',()=>{[225,480,735].forEach(x=>{paper(k,x,800,150,140);check(k,x,960,.7);});card(k,480,1145,.7);});
 }
 if(id===4){
  k.tag('three shared cards',()=>{[235,480,725].forEach(x=>card(k,x,800,1.25,'Y',p>.42));
   arrow(k,480,930,480,1010,7);card(k,480,1155,.9,'G');});
 }
 if(id===5){
  k.tag('consent and direct grant',()=>{
   person(k,'chiLai',195,1230,.66);person(k,'chuTao',485,1220,.62);person(k,'danNonLa',790,1230,.66,-1);
   card(k,250,1030,.48);check(k,380,915,.65);
   const f=E(.28,.65,p),x=mix(590,660,f);paper(k,x,1000,90,110);
   k.stroke([[535,1045],[x-47,1010]],7);k.hand(x-42,1007,10);
   k.stroke([[730,1045],[x+47,1010]],7);k.hand(x+42,1007,10);
  });
 }
 if(id===6){
  k.tag('revocation and bearer',()=>{pair(k);card(k,235,1170,.45);paper(k,480,760,230,155);
   k.stroke([[360,690],[600,825]],7);
   const f=E(.55,.85,p);paper(k,620,1000+f*200,68,80);
  });
 }
 if(id===7)k.tag('OAuth roles',()=>fourRoles(k,p));
 if(id===8){
  k.tag('limited token',()=>{k.rect(200,630,760,950,'R',{w:6});
   box(k,250,1140,250,110);box(k,700,1140,290,110);arrow(k,400,1140,530,1140,5);
  });
 }
 if(id===9){
  k.tag('separate grants',()=>{
   [230,480,730].forEach((x,i)=>{box(k,x,720,200,110);k.rect(x-75,850,x+75,980,i===0?'R':'G',{w:6});if(i===0&&p>.25)k.stroke([[x-90,835],[x+90,995]],9);});
   box(k,480,1160,420,110);
  });
 }
 if(id===10){
  k.tag('token into holding hand',()=>{const f=E(.18,.5,p),y=750+f*100;k.rect(340,y-65,620,y+65,'R',{w:6});k.limb([[720,980],[600,945],[515,920]],[36,32,25],null);k.hand(500,915,27);});
  k.tag('renewal arrow',()=>{k.stroke([[330,1100],[330,1160],[400,1160]],8);arrow(k,420,1160,590,1160,5);});
 }
 if(id===11){
  k.tag('identity layer',()=>{
   box(k,480,1090,660,145);box(k,480,800,660,175);arrow(k,480,915,480,990,6);
  });
 }
 if(id===12)k.tag('keep identity grant only task',()=>{pair(k);card(k,235,1175,.45);paper(k,660,1050,95,120);});
 if(id===13){
  k.tag('five identity cards',()=>{
   person(k,'chiLai',480,1210,.75);
   for(let i=0;i<5;i++){const x=200+i*140;card(k,x,745+(i%2)*35,.85,i%2?'G':'Y');k.stroke([[x,680+(i%2)*35],[480,620]],4);}
  });
 }
}
export function artLabels(id,p){
 const a=[];const add=(text,x,y,size=44,owner=null,col)=>a.push({text,x,y,size,owner,col});
 if(id===2){['Chợ','Gốm','Chè','Chài','Lụa'].forEach((t,i)=>add(t,160+i*160,815));}
 if(id===3){['lấy hàng','ghi nợ','đặt đơn'].forEach((t,i)=>add(t,225+i*255,645));add('bao lâu cũng được',480,1035);}
 if(id===4){add('cả ba cùng mất quyền',480,645);add('đổi thẻ',480,1050);}
 if(id===5){add('lấy hàng · đơn này · 3 ngày',480,630);add('chị đồng ý → kho cấp giấy',480,710);}
 if(id===6){add('kho kiểm từng tờ',480,620);add('thẻ chị vẫn giữ',480,885);}
 if(id===7){
  const own='OAuth roles';add('bạn',270,680,44,own);add('nơi cấp',710,680,44,own);add('nơi giữ dữ liệu',270,1150,44,own);add('ứng dụng',710,1150,44,own);add('access token',710,900,44,own,'#f4eed9');
 }
 if(id===8){const o='limited token';add('scope = phạm vi',480,720,46,o,'#f4eed9');add('expiry = thời hạn',480,830,46,o,'#f4eed9');add('xác thực bạn → đồng ý',480,1000);add('nơi cấp',250,1140,44,o);add('ứng dụng',700,1140,44,o);}
 if(id===9){const o='separate grants';[1,2,3].forEach((n,i)=>add('app '+n,230+i*250,720,44,o));add('mật khẩu',480,1160,44,o);add('revocation = rút quyền',480,1040);}
 if(id===10){add('bearer token',480,620);add('khuyến nghị ≤ 1 giờ [S2]',480,1055);add('xin token mới thường hơn',480,1235);}
 if(id===11){const o='identity layer';add('OpenID Connect',480,780,52,o);add('lớp định danh',480,845,44,o);add('OAuth: quyền làm việc',480,1090,46,o);}
 if(id===7)for(const l of a){
  const boxes={'bạn':[80,620,460,740],'nơi cấp':[545,620,875,740],'nơi giữ dữ liệu':[80,1090,460,1210],'ứng dụng':[545,1090,875,1210],'access token':[545,830,875,970]};
  l.bounds=boxes[l.text];
 }
 return a;
}
