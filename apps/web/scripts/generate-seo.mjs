import { writeFile, mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';

const SITE=(process.env.SITE_URL||'https://xynysys.com').replace(/\/$/,'');
const CMS=(process.env.VITE_CMS_API_URL||'https://cms.xynysys.com').replace(/\/$/,'');
const publicDir=resolve(process.cwd(),'public');
await mkdir(publicDir,{recursive:true});
const staticRoutes=['/','/services','/work','/insights','/system-builder','/book-call','/careers','/privacy','/terms','/cookies','/accessibility'];
const rows=staticRoutes.map(path=>({path,lastmod:new Date().toISOString()}));
const feeds=[['services','services'],['projects','work'],['insights','insights'],['jobs','careers']];
for(const [api,route] of feeds){
  try{
    const r=await fetch(`${CMS}/api/${api}`,{headers:{Accept:'application/json'}});
    if(!r.ok)throw new Error(`${r.status}`);
    const data=await r.json();
    for(const x of Array.isArray(data)?data:[]){
      if(!x?.slug||x.noIndex)continue;
      rows.push({path:`/${route}/${encodeURIComponent(x.slug)}`,lastmod:x.updatedAt||x.publishedAt||new Date().toISOString()});
    }
  }catch(err){console.warn(`[SEO] CMS ${api} unavailable during build; static sitemap still generated.`,String(err))}
}
const unique=[...new Map(rows.map(x=>[x.path,x])).values()];
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&apos;');
const sitemap=`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${unique.map(x=>`  <url><loc>${esc(SITE+x.path)}</loc><lastmod>${new Date(x.lastmod).toISOString()}</lastmod></url>`).join('\n')}\n</urlset>\n`;
const robots=`User-agent: *\nAllow: /\nDisallow: /manage-booking\nDisallow: /error/\n\nSitemap: ${SITE}/sitemap.xml\n`;
await writeFile(resolve(publicDir,'sitemap.xml'),sitemap);
await writeFile(resolve(publicDir,'robots.txt'),robots);
console.log(`[SEO] Generated sitemap with ${unique.length} indexable URLs.`);
