import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
import {preview} from 'astro';
import {nav,papers} from '../src/data.js';
const server=process.env.LIVE?null:await preview({server:{host:'127.0.0.1',port:4401}});
const base=server?'http://127.0.0.1:'+server.port:'https://biniyamderessa.github.io';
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
 await page.goto(base+'/');
 await page.evaluate(()=>document.fonts.ready);
 const art=page.locator('.orbits svg');
 assert.equal(await art.locator('ellipse').count(),30);
 if(width===1440||width===390){
  const positions=()=>art.evaluate(svg=>[...svg.querySelectorAll('.marker')].map(el=>{
    const p=new DOMPoint().matrixTransform(el.getScreenCTM()).matrixTransform(svg.getScreenCTM().inverse());
    return [Math.round(p.x),Math.round(p.y)];
  }));
  await page.emulateMedia({reducedMotion:'no-preference'});
  await art.evaluate(svg=>svg.getAnimations({subtree:true}).forEach(a=>{a.pause();a.currentTime=1000}));
  const moving=await positions();
  if(process.env.SHOTS)await art.screenshot({path:'orbits-motion-'+width+'.png'});
  await art.evaluate(svg=>svg.getAnimations({subtree:true}).forEach(a=>a.finish()));
  const settled=await positions();
  [[260,49],[434,351],[86,351]].forEach(([x,y],i)=>{
    assert(Math.abs(settled[i][0]-x)<=1 && Math.abs(settled[i][1]-y)<=1,JSON.stringify(settled));
  });
  assert.notDeepEqual(moving,settled);
  await page.emulateMedia({reducedMotion:'reduce'});
  assert.equal(await art.evaluate(svg=>svg.getAnimations({subtree:true}).length),0);
  assert.deepEqual(await positions(),settled);
 }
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
  if(n==='Home'){
   for(const name of ['zkMaP','TrustBandit','zkExp','ADAPT']){
    await page.click('[data-feature="'+name+'"]');
    assert(await page.locator('#feature-'+name).isVisible());
    assert.equal(await page.locator('#spotlight article:visible').count(),1);
    if(process.env.SHOTS && (width===1440||width===390))await page.locator('#spotlight').screenshot({path:'feature-'+name+width+'.png'});
   }
   await page.locator('#about img').scrollIntoViewIfNeeded();
   await page.locator('#about img').evaluate(img=>img.decode());
   if(process.env.SHOTS && width===1440)await page.locator('#about').screenshot({path:'bio.png'});
  }
  if(n==='Home'||n==='Insights'){
   await page.click('[aria-controls="aggregation"]');
   await page.focus('#spread');await page.keyboard.press('End');
   assert.match(await page.innerText('.explain'),/0 \+ 0 \+ 12/);
   assert.equal(await page.locator('.column .amount b:visible').count(),6);
   await page.click('.view');
   assert(await page.locator('#spread').isDisabled());
   assert.equal(await page.locator('.column .amount b:visible').count(),0);
   if(width===390&&n==='Home')await audit();
   await page.click('.view');await page.focus('#spread');await page.keyboard.press('Home');
   assert.match(await page.innerText('.explain'),/identical/);
   await page.keyboard.press('ArrowRight');await page.keyboard.press('ArrowRight');
   if(process.env.SHOTS && n==='Home')await page.locator('#lab').screenshot({path:'lab-'+width+'.png'});
   await page.click('[aria-controls="matrix"]');
   if(width===1440&&n==='Home')await audit();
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
   await page.selectOption('#type','Preprint');
   assert(await page.locator('#ADAPT').isVisible());
   await page.fill('input','2612.34076');
   assert.equal(await page.locator('.paper:visible').count(),1);
   await page.click('#ADAPT summary:text("BibTeX")');
   assert.match(await page.locator('#ADAPT pre').innerText(),/eprint = .2612\.34076/);
   await page.click('#reset');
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
if(!process.exitCode){
 await page.goto(base+'/publications/#zkExp-bib');
 await page.waitForSelector('#zkExp-bib[open]');
 await page.goto(base+'/insights/#matrix');
 await page.waitForSelector('#matrix');
}
} finally {await browser?.close();await server?.stop()}
