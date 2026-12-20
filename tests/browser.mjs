import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
import {preview} from 'astro';
import {nav,papers} from '../src/data.js';
const server=await preview({server:{host:'127.0.0.1',port:4401}});
let browser;
try{
browser=await chromium.launch({channel:process.env.CI?undefined:process.env.BROWSER_CHANNEL||'msedge',headless:true});
const page=await browser.newPage({colorScheme:'light'});
for(const width of [1440,390,1024,820,320]){
 await page.setViewportSize({width,height:1000});
 const errors=[];
 async function audit(){
  await page.addScriptTag({path:'node_modules/axe-core/axe.min.js'});
  const result=await page.evaluate(async()=> (await window.axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}})).violations.map(v=>[v.id,v.nodes.map(n=>n.target.join(' ')).slice(0,3)]));
  if(result.length){console.log(width,page.url(),JSON.stringify(result));errors.push(...result)}
 }
 page.on('pageerror',e=>errors.push(e.message));
 page.on('response',r=>{if(r.status()>=400) errors.push(r.url())});
 await page.goto('http://127.0.0.1:'+server.port+'/');
 await page.evaluate(()=>document.fonts.ready);
 if(process.env.SHOTS)await page.screenshot({path:width+'.png'});
 if(width<=820){
   await page.focus('#menu');await page.keyboard.press('Enter');
   assert(await page.locator('nav a:first-child').evaluate(e=>e===document.activeElement));
   await page.keyboard.press('Escape');assert(await page.locator('#menu').evaluate(e=>e===document.activeElement));
  }
  await page.click('#theme');
 for(const n of [...nav.slice(1),'Home']){
  if(width<=820)await page.click('#menu');
  await page.locator('nav').getByText(n,{exact:true}).click();
  await page.waitForSelector('nav [aria-current=page]',{state:'attached'});
  assert.equal(await page.locator('nav [aria-current]').textContent(),n);
  assert.equal(await page.getAttribute('html','data-theme'),'dark');
  await page.evaluate(()=>document.fonts.ready);
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),n+' overflow '+width);
  if(width===1440||width===390){
   await audit();await page.click('#theme');await audit();await page.click('#theme');
  }
  if(n==='Home'||n==='Insights'){
   const board=page.locator('.paperboard');
   await board.locator('.output button').first().click();
   assert.match(await board.locator('.result').innerText(),/checks out/);
   await board.locator('.hint').click();
   assert.match(await board.locator('.result').innerText(),/14 instead of 15/);
   if(process.env.SHOTS && n==='Home')await page.locator('#matrix').screenshot({path:'matrix-'+width+'.png'});
   await board.locator('.again').click();
   assert.equal(await board.locator('[data-mark]').count(),0);
   await board.locator('.output button').nth(5).click();
   assert.match(await board.locator('.result').innerText(),/checks out/);
   await page.evaluate(()=>window.scrollTo(0,0));
  }
  if(n==='Publications'){
   await page.fill('input','zkexp');assert.equal(await page.locator('.paper:visible').count(),1);
   await page.click('.paper:visible summary:text("BibTeX")');
   await page.click('.paper:visible .copy');await page.waitForSelector('.copy:text("Copied")',{timeout:3000});
   await page.click('#reset');await page.selectOption('#year','2026');await page.selectOption('#type','Dissertation');
   assert.equal(await page.locator('.paper:visible').count(),1);
   await page.fill('input','missing');assert.equal(await page.locator('.paper:visible').count(),0);
   await page.click('#reset');assert.equal(await page.locator('.paper:visible').count(),papers.length);
  }
  if(n==='Home'&&process.env.SHOTS)await page.screenshot({path:width+'dark.png'});
 }
 if(errors.length){console.error(errors);process.exitCode=1;}else console.log('Passed',width);await page.evaluate(()=>localStorage.removeItem('theme'));
 page.removeAllListeners('response');page.removeAllListeners('pageerror');
}
} finally {await browser?.close();await server.stop()}
