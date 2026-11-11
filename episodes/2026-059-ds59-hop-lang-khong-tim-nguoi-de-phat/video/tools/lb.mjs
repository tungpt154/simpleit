import {openDemo,closeServer} from '/Users/tungpt/lemo-opuscar/core/render/page.mjs';
const here='/Users/tungpt/Workspace/simple-it/anthon/episodes/2026-059-ds59-hop-lang-khong-tim-nguoi-de-phat/video/';
const [beat,...ph]=process.argv.slice(2).map(Number);
const {browser,page}=await openDemo(here,{w:1080,h:1920});
try{
 const fr=(await page.evaluate(()=>window.LAYOUT())).filter(f=>f.beat===beat&&(!ph.length||ph.includes(f.phase)));
 for(const f of fr){console.log(`beat ${f.beat} ph ${f.phase} seg ${f.seg} bboxArt ${f.bboxArt.map(Math.round)} title ${f.title.map(Math.round)}`);
  for(const it of f.items)if(!it.bg)console.log('   ',it.name,it.box.map(Math.round).join(','),it.kids.map(k=>k.name+':'+k.box.map(Math.round)).join(' | '));
  for(const l of f.labels)console.log('    label',JSON.stringify(l.text),l.box.map(Math.round).join(','),'bounds',l.bounds&&l.bounds.map(Math.round).join(','));}
}finally{await browser.close();closeServer();}
