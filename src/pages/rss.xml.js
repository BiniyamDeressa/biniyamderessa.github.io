import {articles} from '../data.js';
export function GET({site}){
 const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
 const items=articles.map(a=>{
 const url=esc(new URL(a.path,site).href);
 return '<item><title>'+esc(a.title)+'</title><link>'+url+'</link><guid>'+url+'</guid><pubDate>'+new Date(a.date).toUTCString()+'</pubDate></item>';
 });
 return new Response('<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Biniyam Deressa · Insights</title><link>'+site+'insights/</link><description>Research notes on trustworthy AI, cryptography and verification.</description>'+items.join('')+'</channel></rss>',{headers:{'Content-Type':'application/rss+xml'}});
}
