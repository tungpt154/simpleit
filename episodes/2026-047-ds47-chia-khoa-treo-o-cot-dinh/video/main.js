import {CENTER_X,CONTENT_DX,PLAQUE_X,SOURCE_CENTER_X} from './layout.js';
import {W,H,FR,PAL,TX,mk,buildTextures,inkify,stampLayer,drawStamp,fontB,fontT} from './print.js';
import {makeKit} from './kit.js';
import {drawArt,artLabels,PH,BACK} from './scene.js';
const data=await fetch('content.json').then(r=>r.json());
const cues=await fetch('cues.json').then(r=>r.json());
for(const b of data.beats)if(!b.kind)PH[b.beat]=Math.max(2,Math.ceil((b.end-b.start)*8));
const cv=document.getElementById('c'),c=cv.getContext('2d');
const chars=data.beats.map(b=>b.text+' '+b.overlay).join(' ')+' ặ ữ ỗ ợ ỷ ẫ ① ② → Làng Đình Sinh là làng hư cấu Giọng đọc được tạo bằng TTS';
await document.fonts.load('400 64px Alfa',chars.toUpperCase());
await document.fonts.load('600 44px NotoSerif',chars);
await document.fonts.load('700 52px NotoSerif',chars);
buildTextures();
const clamp=v=>Math.max(0,Math.min(1,v));
const ease=v=>{v=clamp(v);return v*v*(3-2*v);};
const layers=['K','R','Y','G'];
const cache=new Map();
function blocks(id,phase){
 const key=id+':'+phase;
 if(cache.has(key))return cache.get(key);
 const cs=Object.fromEntries(layers.map(n=>[n,mk()]));
 drawArt(makeKit(Object.fromEntries(layers.map(n=>[n,cs[n].getContext('2d')])),phase),id,phase,phase/(PH[id]-1));
 layers.forEach((n,i)=>inkify(cs[n],{speck:n==='K'?.18:.36,grain:n==='K'?.1:.26,baren:.18,gx:37*i,gy:19*i}));
 cache.set(key,cs);if(cache.size>5)cache.delete(cache.keys().next().value);
 return cs;
}
function lines(text,max,size=46,weight=700,alfa=false){
 c.font=alfa?fontT(size):fontB(size,weight);const out=[];
 for(const part of text.split('\n')){let line='';
  for(const word of part.split(/\s+/)){const next=line?line+' '+word:word;if(line&&c.measureText(next).width>max){out.push(line);line=word;}else line=next;}
  if(line)out.push(line);}
 return out;
}
function box(x,y,w,h,fill=PAL.slip){c.fillStyle=fill;c.fillRect(x,y,w,h);c.strokeStyle=PAL.K;c.lineWidth=5;c.strokeRect(x,y,w,h);c.lineWidth=1.8;c.strokeRect(x+8,y+8,w-16,h-16);}
function text(text,x,y,size=44,col=PAL.K){c.font=fontB(size,700);c.textAlign='center';c.textBaseline='middle';c.fillStyle=col;c.fillText(text,x,y);}
// On-screen titles: copied (or cut at the "·" / sentence joints) from the "On-screen" column of script.vi.md v1.3.
const overlays={
1:['Mã khoá kho —\nkhắc trên cột đình'],
2:['Xóm Chợ','Than · Rèn · Nồi · Sửa xe'],
3:['Khắc lên cột\nchép vào sổ mọi phường'],
4:['Ít thợ: tiện','Thợ đông: ai cũng biết mã'],
5:['Một mã mở cả kho\nlộ từ đâu?'],
6:['Bào chữ trên cột chưa đủ\n→ phải đổi khoá'],
7:['Hòm giữ chìa','trình thẻ bài → lấy chìa → ghi sổ','mỗi phường một chìa,\nchỉ mở gian mình cần'],
8:['Đổi chìa: theo mùa\ncó thợ nghỉ','có dấu hiệu lộ → ngay','Giá: phiền hơn'],
9:['SECRETS MANAGEMENT','quản lý bí mật','secret = mật khẩu · khoá · API key'],
10:['hard-coded credentials\nCWE-798','password in config file\nCWE-260'],
11:['secrets manager','kiểm danh tính + quyền → trao','audit log'],
12:['one secret per service','least privilege'],
13:['rotation · định kỳ\n(chu kỳ do tổ chức tự định)','rời nhóm dùng chung → đổi','có dấu hiệu lộ → đổi ngay','mật khẩu người dùng:\nkhông bắt đổi định kỳ','chỉ bắt đổi khi có dấu hiệu lộ','xoá bí mật khỏi code\nchưa đủ, phải đổi'],
14:['Giá: secrets manager\n= chỗ phải canh rất kỹ','bài toán chiếc chìa đầu tiên\n(secret zero)','thường: nơi đang chạy service\nđứng ra chứng nhận'],
15:['Khác với làng:\nngười giữ hòm là chương trình','tốt nhất không người nào\nnhìn thấy chìa'],
16:['Chìa khoá ai cũng biết\nthì không còn là chìa khoá.'],
17:['Tập sau:\nMất sổ là lộ cả làng']
};
function overlayText(b,p){const ch=overlays[b.beat];if(!ch)return b.overlay;const weights=ch.map(t=>Math.max(1.2,t.trim().split(/\s+/).length*.3));let x=p*weights.reduce((a,v)=>a+v,0);for(let i=0;i<ch.length;i++){if(x<weights[i]||i===ch.length-1)return ch[i];x-=weights[i];}}
function titleLayout(b,p){
 const t=overlayText(b,p);
 const alfa=t===t.toUpperCase()&&t.length<=24,want=Math.max(2,t.split('\n').length);
 let size=64,ls;
 if(alfa){ls=lines(t,705,size,700,true);}
 else{let ok=false;for(size=64;size>=44;size-=2){ls=lines(t,705,size,700,false);if(ls.length<=want){ok=true;break;}}if(!ok){size=44;ls=lines(t,705,size,700,false);}}
 const lh=size*1.2,h=Math.max(110,ls.length*lh+45),y=275;
 return {size,lh,alfa,ls,h,y};
}
function title(b,p,local){
 const {size,lh,alfa,ls,h,y}=titleLayout(b,p),red=b.beat===16;
 c.save();c.translate(0,-12*(1-ease(local/.28)));box(PLAQUE_X,y,800,h,red?PAL.R:PAL.slip);
 if(red){c.strokeStyle=PAL.slip;c.lineWidth=2.2;c.strokeRect(PLAQUE_X+8,y+8,784,h-16);}
 if(!red)drawStamp(c,PLAQUE_X+24,y+20,25,ease(local/.25));
 ls.forEach((l,i)=>{const yy=y+25+lh/2+i*lh;
  if(alfa){c.font=fontT(size);c.textAlign='center';c.textBaseline='middle';c.fillStyle=PAL.K;c.fillText(l,CENTER_X,yy);}
  else text(l,CENTER_X,yy,size,red?PAL.slip:PAL.K);});
 c.restore();
}
function labelGeom(l){
 c.font=fontB(l.size,700);const w=c.measureText(l.text).width;
 return {w,tx:l.x,box:[l.x-w/2,l.y-l.size*.56,l.x+w/2,l.y+l.size*.56]};
}
function drawLabel(l){const g=labelGeom(l);text(l.text,g.tx+CONTENT_DX,l.y,l.size,l.col||PAL.K);}
function subtitle(t){const cue=cues.find(s=>t>=s.t0&&t<s.t1);if(!cue)return;
 const ls=lines(cue.text,704,44,600);box(PLAQUE_X,1300,800,Math.max(110,ls.length*59+32));
 drawStamp(c,PLAQUE_X+20,1330,22);ls.forEach((l,i)=>{c.font=fontB(44,600);c.textAlign='center';c.textBaseline='middle';c.fillStyle=PAL.K;c.fillText(l,CENTER_X,1330+i*59+18);});
}
// One printed sheet at beat-local time `local`. flipLocal fixes the pose when the sheet is drawn as one face of the turning page.
function sheet(b,local,flip){
 const id=b.beat,dur=b.end-b.start,p=clamp(local/dur),back=BACK.includes(id);
 c.drawImage(TX.paper,0,0);
 if(back){c.fillStyle='rgba(244,238,217,.78)';c.fillRect(0,0,W,H);c.save();c.globalAlpha=.035;const ghost=blocks(7,PH[7]-1);c.drawImage(ghost.K,0,0);c.restore();}
 const phase=Math.min(PH[id]-1,Math.floor(p*(PH[id]-1)));
 const cs=blocks(id,phase);
 c.save();c.beginPath();c.rect(FR.x0+6,FR.y0+6,FR.x1-FR.x0-12,FR.y1-FR.y0-12);c.clip();
 let scale=1;
 if(!flip&&(id===7||id===9))scale=1+.025*ease(p);
 if(!flip&&(id===1||id===14))scale=1.025-.025*ease(p);
 c.translate(CENTER_X,960);c.scale(scale,scale);c.translate(-CENTER_X,-960);
 const r=flip?1:ease(local/.32);const reg={Y:[2.4,-1.6],R:[-2,2.2],G:[1.6,2.4],K:[0,0]};
 for(const n of ['Y','G','R','K']){c.globalAlpha=n==='K'?1:.96;stampLayer(c,cs[n],r,reg[n],[5,-4],n==='K'?'source-over':'multiply');}
 c.globalAlpha=1;
 if(local>.28||flip)artLabels(id,phase/(PH[id]-1),phase).forEach(drawLabel);
 c.restore();

 c.strokeStyle=PAL.K;c.lineWidth=8;c.strokeRect(FR.x0,FR.y0,FR.x1-FR.x0,FR.y1-FR.y0);c.lineWidth=2.6;c.strokeRect(FR.x0+14,FR.y0+14,FR.x1-FR.x0-28,FR.y1-FR.y0-28);
 title(b,p,flip?1:local);
}
const B=n=>data.beats.find(b=>b.beat===n);
const FLIP={a:B(9).start-.24,z:B(9).start+.24};
function flipFrame(t){
 // Paper wash, a native print transition without a 3D turn.
 const u=clamp((t-FLIP.a)/(FLIP.z-FLIP.a));
 const b=u<.5?B(8):B(9);sheet(b,u<.5?b.end-b.start:.24,true);
 c.save();c.globalAlpha=1-Math.abs(2*u-1);c.fillStyle=PAL.slip;c.fillRect(0,0,W,H);c.restore();
}
window.DUR=data.total;
window.EV=data.beats.map(b=>({t:b.start,type:b.beat===9?'mo':'paper',beat:b.beat}));
window.render=t=>{
 c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-over';c.globalAlpha=1;
 const b=data.beats.find(b=>t>=b.start&&t<b.end)||data.beats.at(-1);
 if(b.kind==='outro'){
  c.drawImage(TX.paper,0,0);
  c.strokeStyle=PAL.K;c.lineWidth=8;c.strokeRect(FR.x0,FR.y0,FR.x1-FR.x0,FR.y1-FR.y0);c.lineWidth=2.6;c.strokeRect(FR.x0+14,FR.y0+14,FR.x1-FR.x0-28,FR.y1-FR.y0-28);
  drawStamp(c,CENTER_X,640,170,ease((t-b.start)/.3));
  box(PLAQUE_X,820,800,300);
  const k=ease((t-b.start-.25)/.4);c.globalAlpha=k;
  text('Làng Đình Sinh là làng hư cấu',CENTER_X,920,44);text('Giọng đọc được tạo bằng TTS',CENTER_X,1020,44);c.globalAlpha=1;
 }else if(t>=FLIP.a&&t<FLIP.z)flipFrame(t);
 else sheet(b,t-b.start);
 subtitle(t);
};
window.TEXTS=t=>{const b=data.beats.find(b=>t>=b.start&&t<b.end);return b?[{id:'beat-'+b.beat,text:overlayText(b,0),x0:PLAQUE_X,y0:275,x1:PLAQUE_X+800,y1:530}]:[];};
window.SUBLINES=()=>cues.map(s=>({text:s.text,lines:lines(s.text,704,44,600).length}));
window.LAYOUT=()=>{
 const out=[],dry=Object.fromEntries(layers.map(n=>[n,mk(8,8)]));
 const flat=(it,acc=[])=>{acc.push(it);it.kids.forEach(k=>flat(k,acc));return acc;};
 for(const b of data.beats){
  if(b.kind==='outro')continue;const id=b.beat;
  for(let phase=0;phase<PH[id];phase++){
   const pp=phase/(PH[id]-1),kit=makeKit(Object.fromEntries(layers.map(n=>[n,dry[n].getContext('2d')])),phase);
   drawArt(kit,id,phase,pp);
   const tl=titleLayout(b,pp);
   const z=[7,9].includes(id)?1+.025*ease(pp):[1,14].includes(id)?1.025-.025*ease(pp):1,zs=bx=>[CENTER_X+(bx[0]-SOURCE_CENTER_X)*z,960+(bx[1]-960)*z,CENTER_X+(bx[2]-SOURCE_CENTER_X)*z,960+(bx[3]-960)*z];
   out.push({beat:id,phase,p:pp,pad:0,
    items:kit.items.map(it=>({name:it.name,bg:!!it.bg,box:zs(it.box),kids:flat(it).slice(1).map(k=>({name:k.name,box:zs(k.box)}))})),
    labels:artLabels(id,pp,phase).map(l=>({text:l.text,owner:l.owner,bounds:l.bounds?zs(l.bounds):null,box:zs(labelGeom(l).box)})),
    title:[PLAQUE_X,tl.y,PLAQUE_X+800,tl.y+tl.h],sub:[PLAQUE_X,1300,PLAQUE_X+800,1300+Math.max(110,59*2+32)]});
  }
 }
 return out;
};
window.READY=true;
