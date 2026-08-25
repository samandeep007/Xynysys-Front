import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';

const SITE=(process.env.SITE_URL||'https://xynysys.com').replace(/\/$/,'');
const CMS=(process.env.VITE_CMS_API_URL||'https://cms.xynysys.com').replace(/\/$/,'');
const dist=resolve(process.cwd(),'dist');
const base=await readFile(resolve(dist,'index.html'),'utf8');
const esc=s=>String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const clean=s=>String(s||'').replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim();
const clamp=s=>{const v=clean(s);return v.length>158?`${v.slice(0,155).replace(/\s+\S*$/,'')}…`:v};

const staticPages={
 '/services':['Software Development Services | Xynysys','Custom software, cloud engineering, cybersecurity, data and AI, and digital product engineering designed around measurable business outcomes.'],
 '/work':['Software Case Studies & Selected Work | Xynysys','Explore selected Xynysys software engineering work, production systems and measurable operating outcomes.'],
 '/insights':['Software Engineering & AI Insights | Xynysys','Practical perspectives from Xynysys on software architecture, AI systems, cloud engineering, product development and technology strategy.'],
 '/system-builder':['System Builder | Shape Your Software System | Xynysys','Use the Xynysys System Builder to clarify your business problem, operating context and first software delivery priority.'],
 '/book-call':['Book a Software Discovery Call | Xynysys','Book a focused discovery call with Xynysys to discuss custom software, AI, cloud, data or digital product opportunities.'],
 '/careers':['Software Careers at Xynysys | Hamilton & Canada','Explore software engineering, product and technology opportunities at Xynysys Corporation.'],
 '/privacy':['Privacy Policy | Xynysys Corporation','Read the Xynysys Corporation privacy policy and how website and inquiry information is handled.'],
 '/terms':['Terms of Use | Xynysys Corporation','Read the terms governing use of the Xynysys website and digital services.'],
 '/cookies':['Cookie Policy | Xynysys Corporation','Learn how Xynysys uses essential technologies, analytics and cookies on its website.'],
 '/accessibility':['Accessibility | Xynysys Corporation','Learn about Xynysys Corporation’s commitment to accessible digital experiences.']
};

const pages=Object.entries(staticPages).map(([path,[title,description]])=>({path,title,description,noIndex:false,type:'website'}));
const feeds=[['services','services','Service'],['projects','work','CreativeWork'],['insights','insights','Article'],['jobs','careers','JobPosting']];
for(const [api,section,schemaType] of feeds){
  try{
    const r=await fetch(`${CMS}/api/${api}`);if(!r.ok)throw new Error(`${r.status}`);
    const rows=await r.json();
    for(const x of Array.isArray(rows)?rows:[]){
      if(!x?.slug)continue;
      pages.push({path:`/${section}/${encodeURIComponent(x.slug)}`,title:x.seoTitle||`${x.title} | Xynysys`,description:clamp(x.seoDescription||x.summary||x.excerpt||x.title),noIndex:!!x.noIndex,type:section==='insights'?'article':'website',schemaType,name:x.title});
    }
  }catch(err){console.warn(`[prerender] ${api} unavailable`,String(err))}
}

function replaceMeta(html,page){
  const canonical=`${SITE}${page.path}`;
  const robots=page.noIndex?'noindex,nofollow,noarchive':'index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1';
  html=html.replace(/<title>.*?<\/title>/s,`<title>${esc(page.title)}</title>`)
    .replace(/<meta name="description" content="[^"]*"\s*\/>/,`<meta name="description" content="${esc(page.description)}" />`)
    .replace(/<meta name="robots" content="[^"]*"\s*\/>/,`<meta name="robots" content="${robots}" />`)
    .replace(/<link rel="canonical" href="[^"]*"\s*\/>/,`<link rel="canonical" href="${canonical}" />`)
    .replace(/<meta property="og:title" content="[^"]*"\s*\/>/,`<meta property="og:title" content="${esc(page.title)}" />`)
    .replace(/<meta property="og:description" content="[^"]*"\s*\/>/,`<meta property="og:description" content="${esc(page.description)}" />`)
    .replace(/<meta property="og:url" content="[^"]*"\s*\/>/,`<meta property="og:url" content="${canonical}" />`)
    .replace(/<meta name="twitter:title" content="[^"]*"\s*\/>/,`<meta name="twitter:title" content="${esc(page.title)}" />`)
    .replace(/<meta name="twitter:description" content="[^"]*"\s*\/>/,`<meta name="twitter:description" content="${esc(page.description)}" />`);
  if(page.schemaType){
    const ld={'@context':'https://schema.org','@type':page.schemaType,name:page.name||page.title,url:canonical,description:page.description};
    html=html.replace('</head>',`  <script type="application/ld+json">${JSON.stringify(ld).replace(/</g,'\\u003c')}</script>\n  </head>`);
  }
  return html;
}

for(const page of pages){
  const file=resolve(dist,page.path.replace(/^\//,''),'index.html');
  await mkdir(dirname(file),{recursive:true});
  await writeFile(file,replaceMeta(base,page));
}
const manage=resolve(dist,'manage-booking','index.html');await mkdir(dirname(manage),{recursive:true});await writeFile(manage,replaceMeta(base,{path:'/manage-booking',title:'Manage Booking | Xynysys',description:'Securely manage your Xynysys discovery call.',noIndex:true,type:'website'}));
await writeFile(resolve(dist,'404.html'),replaceMeta(base,{path:'/error/404',title:'404 | Xynysys',description:'This Xynysys page could not be found.',noIndex:true,type:'website'}));
console.log(`[prerender] Generated ${pages.length+2} route SEO shells.`);
