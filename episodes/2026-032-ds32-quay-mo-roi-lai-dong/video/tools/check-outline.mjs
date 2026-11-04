// Regression: a closed four-corner rectangle must ink the midpoint of every side.
import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const src=fs.readFileSync(new URL('../print.js',import.meta.url),'utf8');
const functions=src.slice(src.indexOf('export function dense('),src.indexOf('export function wob(')).replaceAll('export ','');
const scope={DH:true,vnoise:()=>.5,clamp:(v,a,b)=>Math.max(a,Math.min(b,v))};
vm.createContext(scope);vm.runInContext(functions,scope);
let points=[];
const x={beginPath(){points=[];},moveTo(a,b){points.push([a,b]);},lineTo(a,b){points.push([a,b]);},closePath(){},fill(){}};
scope.carve(x,[[100,100],[200,100],[200,200],[100,200]],8,{closed:true,per:1,jit:0});
function inside(x,y){let yes=false;for(let i=0,j=points.length-1;i<points.length;j=i++){
 const [a,b]=points[i],[c,d]=points[j];if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)yes=!yes;
}return yes;}
for(const [x,y] of [[150,100],[200,150],[150,200],[100,150]])assert(inside(x,y),`missing outline at ${x},${y}`);
console.log('PASS: all four sides of closed outline are inked');
