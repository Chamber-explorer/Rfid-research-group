import { indexable } from '../lib/site';
export function GET({site}:{site:URL}){
  return new Response('User-agent: *\n'+(indexable ? 'Allow: /\nSitemap: '+ new URL('sitemap-index.xml',site)+'\n' : 'Disallow: /\n'),{headers:{'Content-Type':'text/plain; charset=utf-8'}});
}
