import {readdirSync,readFileSync,existsSync,statSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {load} from 'cheerio';
const root=resolve('dist');
function files(dir){return readdirSync(dir).flatMap(n=>{let p=join(dir,n);return statSync(p).isDirectory()?files(p):[p]})}
let errors=[],count=0;
for(const f of files(root).filter(f=>f.endsWith('.html'))){
 count++;const $=load(readFileSync(f,'utf8'));
 if($('h1').length!==1)errors.push(f+' h1');
 $('a[href],img[src],script[src],link[href]').each((_,el)=>{
 const v=$(el).attr('href')||$(el).attr('src'); if(!v||/^(https?:|mailto:|#|data:)/.test(v))return;
 const url=new URL(v,'https://chiphacking.com/'+f.slice(root.length+1).replace(/index.html$/,''));
 const p=resolve(root,'.'+decodeURIComponent(url.pathname));
 if(!existsSync(p)&&!existsSync(join(p,'index.html')))errors.push(f+' '+v);
 });
}
console.log(count+' HTML pages checked');if(errors.length){console.error(errors);process.exit(1)}
for (const role of ['manufacturers','distributors']){
 const $=load(readFileSync(join(root,'partners',role,'index.html'),'utf8'));
 const target=$('form[data-link]').attr('data-link');
 if(!target || !target.startsWith('mailto:michelle@rfidresearchgroup.com?subject=') || target!==$('a.mail').attr('href'))throw Error('Check partnership links for '+role);
}
