import {chromium} from 'playwright-core';
import {preview} from 'astro';
const server=await preview({server:{host:'127.0.0.1',port:4397}});
let browser;
try{
 browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL||'msedge'});
 const page=await browser.newPage({viewport:{width:1200,height:630},colorScheme:'light'});
 const base='http://127.0.0.1:'+server.port;
 if(!process.argv.includes('--share-only')){
   await page.goto(base+'/cv/');
   await page.emulateMedia({media:'print'});
   await page.evaluate(()=>document.fonts.ready);
   await page.pdf({path:'public/Biniyam-Deressa-CV.pdf',preferCSSPageSize:true,tagged:true});
 }
 if(!process.argv.includes('--cv-only')){
 await page.emulateMedia({media:'screen',reducedMotion:'reduce'});
 await page.goto(base+'/');
 await page.addStyleTag({content:`
 header, footer,.block,.profiles,.actions,.hero p{display:none}
 .hero{height:630px;padding:0}.hero h1{font-size:58px}
 .expertise{margin:25px 0 0;font-size:17px}
 .role{font-size:14px}.hero h2{font-size:36px}
 `});
 await page.evaluate(()=>document.fonts.ready);
 await page.screenshot({path:'public/share.png'});
 }
}finally{await browser?.close();await server.stop()}
