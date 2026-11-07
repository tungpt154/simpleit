import {W,H,FR,PAL,TX,mk,buildTextures,inkify,stampLayer,drawStamp,fontB,fontT} from './print.js';
import {makeKit} from './kit.js';
import {drawArt,drawOrnament,artLabels,PH,BACK} from './scene.js';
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
// Scene coordinates were authored around x=480; place that axis on the canvas centre.
const CONTENT_DX=W/2-480;
const cache=new Map();
function blocks(id,phase){
 const key=id+':'+phase;
 if(cache.has(key))return cache.get(key);
 const cs=Object.fromEntries(layers.map(n=>[n,mk()]));
 drawOrnament(makeKit(Object.fromEntries(layers.map(n=>[n,cs[n].getContext('2d')])),phase));
 layers.forEach(n=>cs[n].getContext('2d').translate(CONTENT_DX,0));
 drawArt(makeKit(Object.fromEntries(layers.map(n=>[n,cs[n].getContext('2d')])),phase),id,phase,phase/(PH[id]-1));
 layers.forEach(n=>cs[n].getContext('2d').setTransform(1,0,0,1,0,0));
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
// On-screen titles: copied (or cut at the "·" / sentence joints) from the "On-screen" column of script.vi.md v1.4.
const overlays={
1:['Thêm 1 cuốn sổ,\ngần hết các hộ phải chép lại'],
2:['Làng Đình Sinh'],
3:['Tên chủ hộ → một số'],
4:['5 sổ → 6 sổ · chia cho 6'],
5:['Gần hết các hộ đổi sổ','đổi cả giữa các sổ cũ'],
6:['Vòng tròn chia hộ','theo chiều kim đồng hồ','vào sổ gặp trước'],
7:['Sổ mới chỉ nhận hộ\nở đoạn ngay trước nó','các sổ khác để yên'],
8:['1 chỗ mỗi sổ →\nphần to, phần bé','nhiều chỗ mỗi sổ → đều hơn','Giá: khó hình dung hơn','hộ bị dời vẫn phải chép'],
9:['thêm 1 máy →\nphần lớn khoá đổi chỗ'],
10:['khoá → máy đầu tiên\ntheo chiều kim đồng hồ'],
11:['thêm 1 máy vào N máy','chỉ từ máy cũ sang máy mới'],
12:['mỗi máy nhiều điểm trên vòng\n→ chia đều hơn','máy mới nhận một ít\ntừ mọi máy cũ'],
13:['Giá: phải giữ danh sách\nđiểm của mọi máy','phần bị dời\nvẫn phải chuyển dữ liệu'],
14:['Khác với làng:\n"1/6" chỉ là trung bình','mỗi máy 1 điểm →\ncó lần dời rất ít, có lần rất nhiều'],
15:['Thêm một cuốn sổ không nên\nbắt cả làng dọn nhà.'],
16:['Tập sau:\nĐưa thẻ bài cho người khác']
};
function overlayText(b,p){const ch=overlays[b.beat];return ch?ch[Math.min(ch.length-1,Math.floor(p*ch.length))]:b.overlay;}
function titleLayout(b,p){
 const t=overlayText(b,p);
 const alfa=t===t.toUpperCase()&&t.length<=24,want=t.split('\n').length;
 let size=64,ls;
 if(alfa){ls=lines(t,705,size,700,true);}
 else{let ok=false;for(size=64;size>=64;size-=2){ls=lines(t,705,size,700,false);if(ls.length<=want){ok=true;break;}}if(!ok){size=64;ls=lines(t,705,size,700,false);}}
 const lh=size*1.2,h=Math.max(110,ls.length*lh+45),y=275;
 return {size,lh,alfa,ls,h,y};
}
function title(b,p,local){
 const {size,lh,alfa,ls,h,y}=titleLayout(b,p),red=b.beat===15;
 c.save();c.translate(CONTENT_DX,-12*(1-ease(local/.28)));box(80,y,800,h,red?PAL.R:PAL.slip);
 if(red){c.strokeStyle=PAL.slip;c.lineWidth=2.2;c.strokeRect(88,y+8,784,h-16);}
 if(!red)drawStamp(c,126,y+h/2,47,ease(local/.25));
 ls.forEach((l,i)=>{const yy=y+25+lh/2+i*lh;
  if(alfa){c.font=fontT(size);c.textAlign='center';c.textBaseline='middle';c.fillStyle=PAL.K;c.fillText(l,515,yy);}
  else text(l,515,yy,size,red?PAL.slip:PAL.K);});
 c.restore();
}
function labelGeom(l){
 c.font=fontB(l.size,700);const w=c.measureText(l.text).width;
 return {w,tx:l.x,box:[l.x-w/2,l.y-l.size*.56,l.x+w/2,l.y+l.size*.56]};
}
function drawLabel(l){const g=labelGeom(l);text(l.text,g.tx+CONTENT_DX,l.y,l.size,l.col||PAL.K);}
function subtitle(t){const cue=cues.find(s=>t>=s.t0&&t<s.t1);if(!cue)return;
 c.save();c.translate(CONTENT_DX,0);
 const ls=lines(cue.text,704,44,600);box(80,1300,800,Math.max(110,ls.length*59+32));
 drawStamp(c,119,1330,22);ls.forEach((l,i)=>{c.font=fontB(44,600);c.textAlign='center';c.textBaseline='middle';c.fillStyle=PAL.K;c.fillText(l,500,1330+i*59+18);});c.restore();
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
 if(!flip&&(id===6||id===10))scale=1+.025*ease(p);
 if(!flip&&(id===1||id===15))scale=1.025-.025*ease(p);
 c.translate(W/2,960);c.scale(scale,scale);c.translate(-W/2,-960);
 const r=flip?1:ease(local/.32);const reg={Y:[2.4,-1.6],R:[-2,2.2],G:[1.6,2.4],K:[0,0]};
 for(const n of ['Y','G','R','K']){c.globalAlpha=n==='K'?1:.96;stampLayer(c,cs[n],r,reg[n],[5,-4],n==='K'?'source-over':'multiply');}
 c.globalAlpha=1;
 if(local>.28||flip)artLabels(id,phase/(PH[id]-1),phase).forEach(drawLabel);
 c.restore();
 if(id===15&&!flip)drawStamp(c,805+CONTENT_DX,585,90,ease((local-.9)/.35),{rot:-.06});
 c.strokeStyle=PAL.K;c.lineWidth=8;c.strokeRect(FR.x0,FR.y0,FR.x1-FR.x0,FR.y1-FR.y0);c.lineWidth=2.6;c.strokeRect(FR.x0+14,FR.y0+14,FR.x1-FR.x0-28,FR.y1-FR.y0-28);
 title(b,phase/(PH[id]-1),flip?1:local);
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
  c.save();c.translate(CONTENT_DX,0);
  drawStamp(c,480,640,170,ease((t-b.start)/.3));
  box(80,820,800,300);
  const k=ease((t-b.start-.25)/.4);c.globalAlpha=k;
  text('Làng Đình Sinh là làng hư cấu',480,920,44);text('Giọng đọc được tạo bằng TTS',480,1020,44);c.globalAlpha=1;c.restore();
 }else if(t>=FLIP.a&&t<FLIP.z)flipFrame(t);
 else sheet(b,t-b.start);
 subtitle(t);
};
window.TEXTS=t=>{const b=data.beats.find(b=>t>=b.start&&t<b.end);return b?[{id:'beat-'+b.beat,text:overlayText(b,0),x0:80+CONTENT_DX,y0:275,x1:880+CONTENT_DX,y1:530}]:[];};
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
   const z=[6,10].includes(id)?1+.025*ease(pp):[1,15].includes(id)?1.025-.025*ease(pp):1,zs=bx=>[CONTENT_DX+480+(bx[0]-480)*z,960+(bx[1]-960)*z,CONTENT_DX+480+(bx[2]-480)*z,960+(bx[3]-960)*z];
   out.push({beat:id,phase,p:pp,pad:0,
    items:kit.items.map(it=>({name:it.name,bg:!!it.bg,box:zs(it.box),kids:flat(it).slice(1).map(k=>({name:k.name,box:zs(k.box)}))})),
    labels:artLabels(id,pp,phase).map(l=>({text:l.text,owner:l.owner,box:zs(labelGeom(l).box)})),
    title:[80+CONTENT_DX,tl.y,880+CONTENT_DX,tl.y+tl.h],sub:[80+CONTENT_DX,1300,880+CONTENT_DX,1300+Math.max(110,59*2+32)]});
  }
 }
 return out;
};
window.READY=true;
