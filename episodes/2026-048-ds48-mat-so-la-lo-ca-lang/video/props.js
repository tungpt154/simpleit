// Original episode art for ds48. No nested k.at — nested transforms break layout bboxes.
function book(k,x,y,w=180,h=150){
 k.rect(x-w/2-12,y-h/2+10,x+w/2+12,y+h/2+15,'R');
 k.shape([[x-w/2,y-h/2],[x-12,y-h/2-6],[x,y-h/2+12],[x+12,y-h/2-6],[x+w/2,y-h/2],[x+w/2,y+h/2],[x+12,y+h/2-6],[x,y+h/2+12],[x-12,y+h/2-6],[x-w/2,y+h/2]],null,{sharp:true});
 k.stroke([[x,y-h/2+14],[x,y+h/2+8]],4);
}
function cipherBook(k,x,y,w=180,h=150){
 book(k,x,y,w,h);
 for(let r=0;r<4;r++)for(let c=0;c<5;c++)k.stroke([[x-w*.32+c*22,y-h*.22+r*22],[x-w*.32+c*22+12,y-h*.22+r*22]],3);
}
function openBook(k,x,y,w=200,h=140){
 k.rect(x-w/2-8,y-h/2+8,x+w/2+8,y+h/2+10,'R');
 k.rect(x-w/2,y-h/2,x,y+h/2,null);
 k.rect(x,y-h/2,x+w/2,y+h/2,null);
 k.stroke([[x,y-h/2+4],[x,y+h/2-4]],4);
}
function page(k,x,y,w=250,h=180){k.rect(x-w/2-8,y-h/2+9,x+w/2+8,y+h/2+9,'G');k.rect(x-w/2,y-h/2,x+w/2,y+h/2,null);}
function cipherPage(k,x,y,w=220,h=200){
 page(k,x,y,w,h);
 for(let r=0;r<6;r++)for(let c=0;c<6;c++)k.stroke([[x-w*.34+c*24,y-h*.32+r*24],[x-w*.34+c*24+14,y-h*.32+r*24]],3);
}
function house(k,x,y,s=.6){
 const w=100*s,h=140*s,rh=90*s;
 k.rect(x-w,y-h,x+w,y,null);
 k.rect(x-20*s,y-90*s,x+20*s,y,'R');
 k.shape([[x-130*s,y-h],[x,y-h-rh],[x+130*s,y-h]],'G',{sharp:true});
 k.stroke([[x-70*s,y-100*s],[x-40*s,y-100*s],[x-40*s,y-60*s],[x-70*s,y-60*s],[x-70*s,y-100*s]],4);
}
function padlock(k,x,y,s=1){
 const a=16*s,b=48*s,body=28*s,top=16*s,bot=30*s;
 k.stroke([[x-a,y-top],[x-a,y-b],[x,y-b],[x+a,y-b],[x+a,y-top]],8);
 k.shape([[x-body,y-top],[x+body,y-top],[x+body,y+bot],[x-body,y+bot]],'Y',{sharp:true});
 k.dot('K',x,y+6*s,5*s);k.stroke([[x,y+8*s],[x,y+20*s]],4);
}
function warehouse(k,x,y,s=.5,locked=true){
 const w=120*s,h=170*s;
 k.rect(x-w,y-h,x+w,y,'Y');
 for(let i=0;i<6;i++)k.cut('Y',[[x-w+16*s+i*36*s,y-h+8*s],[x-w+16*s+i*36*s,y-8*s]],2.4);
 k.shape([[x-w-30*s,y-h],[x-w+16*s,y-h-80*s],[x+w-16*s,y-h-80*s],[x+w+30*s,y-h],[x+w+12*s,y-h+12*s],[x-w-12*s,y-h+12*s]],'R',{sharp:true});
 k.rect(x-36*s,y-120*s,x+36*s,y,'K');
 k.stroke([[x,y-120*s],[x,y]],5);
 if(locked)padlock(k,x,y-56*s,.42*s/.5);
}
function chest(k,x,y,s=1){
 const w=55*s,h=36*s;
 k.rect(x-w,y-h,x+w,y+20*s,'Y');
 k.rect(x-w,y-h-24*s,x+w,y-h+4*s,'R');
 k.stroke([[x-w,y-h],[x+w,y-h]],4);
 padlock(k,x,y+2*s,.28*s);
}
function key(k,x,y,s=1,col='Y'){
 k.shape([[x-16*s,y-44*s],[x+16*s,y-44*s],[x+16*s,y-12*s],[x-16*s,y-12*s]],col);
 k.shape([[x-7*s,y-35*s],[x+7*s,y-35*s],[x+7*s,y-21*s],[x-7*s,y-21*s]],null);
 k.rect(x-4*s,y-14*s,x+4*s,y+36*s,col,{w:4});
 k.rect(x+4*s,y+18*s,x+18*s,y+26*s,col,{w:3});
 k.rect(x+4*s,y+6*s,x+14*s,y+12*s,col,{w:3});
}
function node(k,x,y,w=300,h=110,accent=false){k.rect(x-w/2,y-h/2,x+w/2,y+h/2,accent?'R':'G');k.rect(x-w/2+10,y-h/2+10,x+w/2-10,y+h/2-10,null,{w:3});}
function lockSmall(k,x,y,s=.4){padlock(k,x,y,s);}
function cross(k,x,y,r=25){k.shape([[x-r,y-r-6],[x+r+6,y+r],[x+r,y+r+6],[x-r-6,y-r]],'R',{w:2,sharp:true});k.shape([[x+r,y-r-6],[x+r+6,y-r],[x-r,y+r+6],[x-r-6,y+r]],'R',{w:2,sharp:true});}
function shelf(k,x,y,w=180,empty=false){
 k.rect(x-w/2,y-6,x+w/2,y+6,'Y');
 k.stroke([[x-w/2+8,y-50],[x-w/2+8,y+6]],5);
 k.stroke([[x+w/2-8,y-50],[x+w/2-8,y+6]],5);
 if(!empty){book(k,x-40,y-48,56,64);book(k,x+36,y-48,56,64);}
 else k.rect(x-24,y-56,x+24,y-10,null,{w:3});
}
function field(k,x0,y0,x1,y1){
 k.rect(x0,y0,x1,y1,'G',{line:false});
 for(let r=0;r<3;r++)k.cut('G',[[x0+8,y0+16+r*22],[x1-8,y0+16+r*22]],2.4);
}
function anvil(k,x,y,s=1){
 k.shape([[x-46*s,y-52*s],[x+58*s,y-52*s],[x+76*s,y-64*s],[x+50*s,y-34*s],[x+34*s,y-34*s],[x+40*s,y],[x-40*s,y],[x-30*s,y-34*s],[x-46*s,y-34*s]],'K',{sharp:true});
}
function knife(k,x,y,s=1,broken=false){
 k.rect(x-8*s,y-70*s,x+8*s,y-10*s,'K');
 k.shape([[x-8*s,y-70*s],[x,y-110*s],[x+8*s,y-70*s]],null,{sharp:true});
 k.rect(x-10*s,y-10*s,x+10*s,y+28*s,'Y');
 if(broken){k.stroke([[x-22*s,y-50*s],[x+22*s,y-30*s]],6);k.stroke([[x-18*s,y-28*s],[x+20*s,y-52*s]],6);}
}
function ironBar(k,x,y,s=1){
 k.rect(x-50*s,y-10*s,x+50*s,y+10*s,'K');
 k.rect(x-54*s,y-6*s,x-42*s,y+6*s,'Y');
 k.rect(x+42*s,y-6*s,x+54*s,y+6*s,'Y');
}
function forgePost(k,x,y,s=.5){
 k.rect(x-80*s,y-180*s,x+80*s,y,'R');
 k.shape([[x-110*s,y-180*s],[x,y-250*s],[x+110*s,y-180*s]],'K',{sharp:true});
 k.rect(x-26*s,y-80*s,x+26*s,y,'K');
 k.shape([[x-18*s,y-36*s],[x,y-80*s],[x+18*s,y-36*s]],'Y',{sharp:true});
}

export {book,cipherBook,openBook,page,cipherPage,house,warehouse,padlock,chest,key,node,lockSmall,cross,shelf,field,anvil,knife,ironBar,forgePost};
