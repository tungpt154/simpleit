import fs from 'fs'; const LIB='/Users/tungpt/lemo-opuscar'; const {openDemo,closeServer}=await import(LIB+'/core/render/page.mjs');
const {browser,page}=await openDemo(process.argv[2],{w:1080,h:1920,q:'',gl:false}); const r=await page.evaluate(()=>({STR:window.STR,ONSCREEN:window.ONSCREEN})); fs.writeFileSync(process.argv[3],JSON.stringify(r)); await browser.close(); closeServer();
