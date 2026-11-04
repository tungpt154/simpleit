import {W,H,FR,PAL,TX,mk,buildTextures,inkify,stampLayer,drawStamp,fontB,fontT} from './print.js';
import {makeKit} from './kit.js';
import {drawArt,artLabels,PROGRESS} from './art.js';
const data=await fetch('content.json').then(r=>r.json());
const cues=await fetch('cues.json').then(r=>r.json());
const cv=document.getElementById('c'),c=cv.getContext('2d');
const chars=data.beats.map(b=>b.text+' '+b.overlay).join(' ')+' ặ ữ ỗ ợ ỷ ẫ TLS handshake certificate CA';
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
 drawArt(makeKit(Object.fromEntries(layers.map(n=>[n,cs[n].getContext('2d')])),phase),id,phase,PROGRESS.includes(id)?phase/15:0);
 layers.forEach((n,i)=>inkify(cs[n],{speck:n==='K'?.18:.36,grain:n==='K'?.1:.26,baren:.18,gx:37*i,gy:19*i}));
 cache.set(key,cs);if(cache.size>4)cache.delete(cache.keys().next().value);
 return cs;
}
function lines(text,max,size=46,weight=700,alfa=false){
 c.font=alfa?fontT(size):fontB(size,weight);const out=[];let line='';
 for(const word of text.split(/\s+/)){const next=line?line+' '+word:word;if(line&&c.measureText(next).width>max){out.push(line);line=word;}else line=next;}
 if(line)out.push(line);return out;
}
function box(x,y,w,h){c.fillStyle=PAL.slip;c.fillRect(x,y,w,h);c.strokeStyle=PAL.K;c.lineWidth=5;c.strokeRect(x,y,w,h);c.lineWidth=1.8;c.strokeRect(x+8,y+8,w-16,h-16);}
function text(text,x,y,size=44,col=PAL.K){c.font=fontB(size,700);c.textAlign='center';c.textBaseline='middle';c.fillStyle=col;c.fillText(text,x,y);}
const overlays={
 1:['Qua mấy tay — tới nơi, giá đã khác'],
 2:['Làng Đình Sinh · 5 xóm','Bà Hai → lái đò → trạm xóm Chài → quầy xóm Gốm'],
 3:['1 tay: bị đọc trộm','2 tay: bị sửa giá','Kẻ giả quầy nhận thay'],
 4:['Hai bên cùng góp → một chìa chung','người mang: thấy hết, không ghép được'],
 5:['Bà Hai kiểm 3 thứ'],
 6:['Cái giá: +1 lượt đi về lúc bắt đầu','thư vẫn có thể bị giữ lại'],
 7:['TLS','Transport Layer Security · bảo vệ dữ liệu trên đường truyền'],
 8:['handshake · mỗi bên gửi một phần → cùng một khoá phiên','mỗi lần bắt tay một khoá mới'],
 9:['confidentiality = chỉ hai đầu đọc được nội dung','integrity = bị sửa → phát hiện → cắt kết nối'],
 10:['certificate (chữ ký của CA)','khoá riêng của server → chỉ để ký lên handshake'],
 11:['Không bảo đảm tới nơi','Không lo máy ở hai đầu','Cái giá: +1 lượt đi về / kết nối (không phải / yêu cầu)'],
 12:['Khác với làng: mỗi bên giữ kín một phần','trên đường chỉ có phần công khai'],
 13:['Thư an toàn không phải vì người mang tốt bụng, mà vì người mang không đọc được, và sửa thì bị lộ ngay.'],
 14:['Tập sau: Một trăm lá thư cho một trăm cái bát'],
};
function overlayText(b,p){const choices=overlays[b.beat];return choices?choices[Math.min(choices.length-1,Math.floor(p*choices.length))]:b.overlay;}
function titleLayout(b,p){
 const t=overlayText(b,p).replace(/^Cartouche:\s*/, '').replace(/^Cartouche đỏ son:\s*/, '');
 const size=([1,2,7,14].includes(b.beat)&&!([2,7].includes(b.beat)&&p>=.5))?64:48;
 const lh=size*1.2,alfa=size===64,ls=lines(t,705,size,700,alfa),h=Math.max(110,ls.length*lh+45),y=275;
 return {size,lh,alfa,ls,h,y};
}
function title(b,p,local){
 const {size,lh,alfa,ls,h,y}=titleLayout(b,p);
 c.save();c.translate(0,-12*(1-ease(local/.28)));box(80,y,800,h);drawStamp(c,126,y+h/2,47,ease(local/.25));
 ls.forEach((l,i)=>{text(l,515,y+25+lh/2+i*lh,size);if(alfa){c.fillStyle=PAL.slip;c.fillRect(158,y+25+i*lh,714,lh);c.font=fontT(size);c.fillStyle=PAL.K;c.fillText(l,515,y+25+lh/2+i*lh);}});c.restore();
}
// Label geometry shared by drawing and the layout check: a numbered label (①②③) is a circle badge + text, centred as one block.
function labelGeom(l){
 c.font=fontB(l.size,700);const w=c.measureText(l.text).width,d=l.num?42:0,gap=l.num?14:0,tot=d+gap+w,left=l.x-tot/2;
 return {w,d,tx:left+d+gap+w/2,bx:left+d/2,box:[left,l.y-l.size*.56,left+tot,l.y+l.size*.56]};
}
function drawLabel(l){
 const g=labelGeom(l);
 if(l.mask){c.fillStyle=PAL.slip;c.fillRect(g.tx-g.w/2-5,l.y-l.size*.62,g.w+10,l.size*1.24);}
 text(l.text,g.tx,l.y,l.size);
 if(l.num){c.save();c.fillStyle=PAL.slip;c.strokeStyle=PAL.K;c.lineWidth=4;c.beginPath();c.arc(g.bx,l.y,g.d/2,0,Math.PI*2);c.fill();c.stroke();c.restore();text(String(l.num),g.bx,l.y+2,30);}
}
function subtitle(t){const cue=cues.find(s=>t>=s.t0&&t<s.t1);if(!cue)return;
 const ls=lines(cue.text,704,44,600);box(80,1300,800,Math.max(110,ls.length*59+32));
 drawStamp(c,119,1330,22);ls.forEach((l,i)=>{c.font=fontB(44,600);c.textAlign='center';c.fillStyle=PAL.K;c.fillText(l,500,1330+i*59+18);});
}
function scene(b,t){
 const id=b.beat,local=t-b.start,p=clamp(local/(b.end-b.start));
 const engineering=id>=7&&id<=12;
 c.drawImage(TX.paper,0,0);
 // The reverse is plain dó: lower texture and faint through-print silhouettes.
 if(engineering){c.fillStyle='rgba(244,238,217,.78)';c.fillRect(0,0,W,H);c.save();c.globalAlpha=.035;const ghost=blocks(6,0);c.drawImage(ghost.K,0,0);c.restore();}
 const phase=PROGRESS.includes(id)?Math.min(15,Math.floor(p*16)):Math.floor(local*8)%3;
 const cs=blocks(id,phase);
 c.save();c.beginPath();c.rect(FR.x0+6,FR.y0+6,FR.x1-FR.x0-12,FR.y1-FR.y0-12);c.clip();
 // Smooth camera on 24 fps; only the print figures are stepped at 8 fps.
 let scale=1,dx=0;
 if(id===1||id===5)scale=1+.025*ease(p);
 if(id===4||id===13)scale=1.025-.025*ease(p);
 if(id===2)dx=12*(1-2*ease(p));
 c.translate(500+dx,960);c.scale(scale,scale);c.translate(-500,-960);
 const r=.2+.8*ease(local/.32);; /* first frame of a beat already carries ~20% ink: no near-empty frame at the cut */
 const reg={Y:[2.4,-1.6],R:[-2,2.2],G:[1.6,2.4],K:[0,0]};
 for(const n of ['Y','G','R','K']){c.globalAlpha=n==='K'?1:.96;stampLayer(c,cs[n],r,reg[n],[5,-4],n==='K'?'source-over':'multiply');}
 c.globalAlpha=1;
 if(local>.28)artLabels(id,PROGRESS.includes(id)?phase/15:p,phase).forEach(l=>{
  drawLabel(l);
 });
 c.restore();
 c.strokeStyle=PAL.K;c.lineWidth=8;c.strokeRect(FR.x0,FR.y0,FR.x1-FR.x0,FR.y1-FR.y0);c.lineWidth=2.6;c.strokeRect(FR.x0+14,FR.y0+14,FR.x1-FR.x0-28,FR.y1-FR.y0-28);
 title(b,PROGRESS.includes(id)?phase/15:p,local);
}
window.DUR=data.total;
window.EV=data.beats.map(b=>({t:b.start,type:b.beat===7?'mo':'paper',beat:b.beat}));
window.render=t=>{
 c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-over';c.globalAlpha=1;
 const b=data.beats.find(b=>t>=b.start&&t<b.end)||data.beats.at(-1);
 if(b.kind==='outro'){
  c.drawImage(TX.paper,0,0);drawStamp(c,500,760,170,ease((t-b.start)/.3));
  box(80,955,800,185);text('Làng hư cấu',500,1014,48);text('Giọng đọc TTS',500,1085,48);
 }else scene(b,t);
 subtitle(t);
};
window.TEXTS=t=>{const b=data.beats.find(b=>t>=b.start&&t<b.end);return b?[{id:'beat-'+b.beat,text:b.overlay,x0:80,y0:275,x1:880,y1:530}]:[];};
window.SUBLINES=()=>cues.map(s=>({text:s.text,lines:lines(s.text,704,44,600).length}));
// Layout data for tools/check-layout.mjs: boxes of every art element, label, title and subtitle, for every beat and drawing phase.
window.LAYOUT=()=>{
 const out=[],dry=Object.fromEntries(layers.map(n=>[n,mk(8,8)]));
 const flat=(it,acc=[])=>{acc.push(it);it.kids.forEach(k=>flat(k,acc));return acc;};
 for(const b of data.beats){
  if(b.kind==='outro')continue;const id=b.beat,prog=PROGRESS.includes(id),phases=prog?[...Array(16).keys()]:[0,1,2];
  for(const phase of phases){
   const pp=prog?phase/15:[0,.6,.9][phase],kit=makeKit(Object.fromEntries(layers.map(n=>[n,dry[n].getContext('2d')])),phase);
   drawArt(kit,id,phase,prog?phase/15:0);
   const tl=titleLayout(b,pp);
   out.push({beat:id,phase,p:pp,
    items:kit.items.map(it=>({name:it.name,bg:!!it.bg,box:it.box,kids:flat(it).slice(1).map(k=>({name:k.name,box:k.box}))})),
    labels:artLabels(id,prog?phase/15:0,phase).map(l=>({text:l.text,box:labelGeom(l).box})),
    title:[80,tl.y,880,tl.y+tl.h],sub:[80,1300,880,1300+Math.max(110,59*2+32)]});
  }
 }
 return out;
};
window.READY=true;
