import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {nav,papers,bib} from '../src/data.js';
const read=path=>readFileSync('dist'+path+(path.endsWith('/')?'index.html':''),'utf8');
for(const page of [...nav,'404']){
 const path=page==='404'?'/404.html':page==='Home'?'/':'/'+page.toLowerCase()+'/';
 const html=read(path);
 assert.match(html,/<h1[ >]/);
 for(const [,href] of html.matchAll(/(?:href|src)="([^"]+)"/g)){
  const u=new URL(href,'https://biniyamderessa.github.io'+path);
  if(u.origin!=='https://biniyamderessa.github.io')continue;
  const target=read(u.pathname);
  if(u.hash)assert(target.includes('id="'+u.hash.slice(1)+'"'),path+' '+href);
 }
 for(const n of nav)assert(html.includes('>'+n+'</a>'),n);
}
for(const p of papers)assert(bib(p).includes(p.url));
assert(read('/research/').includes('katex-mathml'));
console.log('All pages, local links, fragments, navigation, citations and math passed.');
