import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
import {preview} from 'astro';
import {nav} from '../src/data.js';
const server=await preview({server:{host:'127.0.0.1',port:4398}});
let browser;
try{
browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL||'msedge',headless:true});
for(const width of [1440,390,1024,820,320]){
 const page=await browser.newPage({viewport:{width,height:1000},colorScheme:'light'});
 const errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 page.on('response',r=>{if(r.status()>=400) errors.push(r.url())});
 await page.goto('http://127.0.0.1:'+server.port+'/');
 await page.evaluate(()=>document.fonts.ready);
 if(process.env.SHOTS)await page.screenshot({path:width+'.png'});
 await page.click('#theme');
 for(const n of [...nav.slice(1),'Home']){
  if(width<=820)await page.click('#menu');
  await page.locator('nav').getByText(n,{exact:true}).click();
  await page.waitForSelector('nav [aria-current=page]',{state:'attached'});
  assert.equal(await page.locator('nav [aria-current]').textContent(),n);
  assert.equal(await page.getAttribute('html','data-theme'),'dark');
  await page.evaluate(()=>document.fonts.ready);
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),n+' overflow '+width);
  if(n==='Publications'){
   await page.fill('input','zkexp');assert.equal(await page.locator('.paper:visible').count(),1);
   await page.click('.paper:visible summary:text("BibTeX")');
   await page.click('.paper:visible .copy');await page.waitForSelector('.copy:text("Copied")',{timeout:3000});
   await page.click('#reset');await page.selectOption('#year','2026');await page.selectOption('#type','Dissertation');
   assert.equal(await page.locator('.paper:visible').count(),1);
   await page.fill('input','missing');assert.equal(await page.locator('.paper:visible').count(),0);
   await page.click('#reset');assert.equal(await page.locator('.paper:visible').count(),4);
  }
  if(n==='Home'&&process.env.SHOTS)await page.screenshot({path:width+'dark.png'});
 }
 assert.deepEqual(errors,[]);console.log('Passed',width);await page.close();
}
} finally {await browser?.close();await server.stop()}
