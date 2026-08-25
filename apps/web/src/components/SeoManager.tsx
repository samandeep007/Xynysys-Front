import { useEffect, useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import { stripHtml, useCms, type CmsRecord } from '../lib/cms';

const SITE_URL='https://xynysys.com';
const DEFAULT_IMAGE=`${SITE_URL}/brand/xynysys-og.jpg`;
const COMPANY='Xynysys Corporation';
const env=(import.meta as unknown as {env?:Record<string,string|undefined>}).env||{};

type SeoState={title:string;description:string;canonical:string;image:string;type:'website'|'article';noIndex:boolean;jsonLd:any[]};

function clean(v:any){return String(v||'').replace(/\s+/g,' ').trim()}
function abs(path:string){if(!path)return SITE_URL; if(/^https?:\/\//i.test(path))return path; return `${SITE_URL}${path.startsWith('/')?path:`/${path}`}`}
function recordBySlug(list:CmsRecord[],slug:string){return list.find(x=>String(x.slug||'')===slug)}
function clampDescription(v:string){const s=clean(stripHtml(v));return s.length>158?`${s.slice(0,155).replace(/\s+\S*$/,'')}…`:s}
function titleCase(v:string){return v.replace(/[-_]+/g,' ').replace(/\b\w/g,m=>m.toUpperCase())}

function setMeta(name:string,content:string,property=false){
  const selector=property?`meta[property="${name}"]`:`meta[name="${name}"]`;
  let el=document.head.querySelector<HTMLMetaElement>(selector);
  if(!el){el=document.createElement('meta');el.setAttribute(property?'property':'name',name);document.head.appendChild(el)}
  el.content=content;
}
function setLink(rel:string,href:string){
  let el=document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if(!el){el=document.createElement('link');el.rel=rel;document.head.appendChild(el)}
  el.href=href;
}
function setJsonLd(items:any[]){
  document.head.querySelectorAll('script[data-xynysys-seo]').forEach(x=>x.remove());
  items.filter(Boolean).forEach(item=>{
    const s=document.createElement('script');s.type='application/ld+json';s.dataset.xynysysSeo='1';s.text=JSON.stringify(item);document.head.appendChild(s);
  });
}

export function SeoManager(){
  const {pathname}=useLocation();
  const cms=useCms();

  const seo=useMemo<SeoState>(()=>{
    const settings=cms.siteSettings||{};
    const content=cms.siteContent||{};
    const socials=settings.social||{};
    const sameAs=[socials.linkedin,socials.github,socials.instagram,socials.x].filter(Boolean);
    const baseOrg={
      '@context':'https://schema.org','@type':'Organization','@id':`${SITE_URL}/#organization`,name:COMPANY,url:SITE_URL,
      logo:`${SITE_URL}/brand/xynysys-icon.png`,image:DEFAULT_IMAGE,
      description:'Xynysys designs and engineers custom software, AI, cloud, data and digital product systems for ambitious organizations.',
      address:{'@type':'PostalAddress',addressLocality:'Hamilton',addressRegion:'Ontario',addressCountry:'CA'},
      areaServed:['Canada','North America'],sameAs
    };
    const website={'@context':'https://schema.org','@type':'WebSite','@id':`${SITE_URL}/#website`,url:SITE_URL,name:COMPANY,publisher:{'@id':`${SITE_URL}/#organization`},inLanguage:'en-CA'};
    const breadcrumb=(items:Array<[string,string]>)=>({'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:items.map(([name,url],i)=>({'@type':'ListItem',position:i+1,name,item:abs(url)}))});

    let title='Xynysys Corporation | Custom Software, AI & Cloud Engineering';
    let description='Xynysys is a Hamilton, Ontario software company building custom software, AI systems, cloud platforms, data products and digital experiences that create operating advantage.';
    let canonical=abs(pathname==='/'?'/':pathname.replace(/\/$/,''));
    let image=DEFAULT_IMAGE;
    let type:'website'|'article'='website';
    let noIndex=false;
    const jsonLd:any[]=[baseOrg,website];

    const staticMeta:Record<string,[string,string,string]>={
      '/services':['Software Development Services | Xynysys','Custom software, cloud engineering, cybersecurity, data and AI, and digital product engineering designed around measurable business outcomes.','Services'],
      '/work':['Software Case Studies & Selected Work | Xynysys','Explore selected Xynysys software engineering work, production systems and measurable operating outcomes.','Selected Work'],
      '/insights':['Software Engineering & AI Insights | Xynysys','Practical perspectives from Xynysys on software architecture, AI systems, cloud engineering, product development and technology strategy.','Insights'],
      '/system-builder':['System Builder | Shape Your Software System | Xynysys','Use the Xynysys System Builder to clarify your business problem, operating context and first software delivery priority.','System Builder'],
      '/book-call':['Book a Software Discovery Call | Xynysys','Book a focused discovery call with Xynysys to discuss custom software, AI, cloud, data or digital product opportunities.','Book a Call'],
      '/careers':['Software Careers at Xynysys | Hamilton & Canada','Explore software engineering, product and technology opportunities at Xynysys Corporation.','Careers'],
      '/privacy':['Privacy Policy | Xynysys Corporation','Read the Xynysys Corporation privacy policy and how website and inquiry information is handled.','Privacy Policy'],
      '/terms':['Terms of Use | Xynysys Corporation','Read the terms governing use of the Xynysys website and digital services.','Terms of Use'],
      '/cookies':['Cookie Policy | Xynysys Corporation','Learn how Xynysys uses essential technologies, analytics and cookies on its website.','Cookie Policy'],
      '/accessibility':['Accessibility | Xynysys Corporation','Learn about Xynysys Corporation’s commitment to accessible digital experiences.','Accessibility']
    };
    if(staticMeta[pathname]){
      [title,description]=staticMeta[pathname];
      jsonLd.push(breadcrumb([['Home','/'],[staticMeta[pathname][2],pathname]]));
    }

    const detail=pathname.match(/^\/(services|work|insights|careers)\/([^/]+)$/);
    if(detail){
      const [,section,slug]=detail;
      const collection=section==='services'?cms.services:section==='work'?cms.projects:section==='insights'?cms.insights:cms.jobs;
      const row=recordBySlug(collection,decodeURIComponent(slug));
      const label=section==='services'?'Services':section==='work'?'Work':section==='insights'?'Insights':'Careers';
      const fallbackTitle=titleCase(slug);
      title=clean(row?.seoTitle)||`${clean(row?.title)||fallbackTitle} | Xynysys`;
      description=clampDescription(clean(row?.seoDescription)||clean(row?.summary)||clean(row?.excerpt)||`${clean(row?.title)||fallbackTitle} by Xynysys Corporation.`);
      canonical=clean(row?.canonicalUrl)||abs(pathname);
      image=abs(clean(row?.imageUrl)||'/brand/xynysys-og.jpg');
      noIndex=Boolean(row?.noIndex);
      jsonLd.push(breadcrumb([['Home','/'],[label,`/${section}`],[clean(row?.title)||fallbackTitle,pathname]]));
      if(section==='services')jsonLd.push({'@context':'https://schema.org','@type':'Service',name:clean(row?.title)||fallbackTitle,description,url:canonical,provider:{'@id':`${SITE_URL}/#organization`},areaServed:['Canada','North America'],serviceType:clean(row?.category)||clean(row?.title)});
      if(section==='work')jsonLd.push({'@context':'https://schema.org','@type':'CreativeWork',name:clean(row?.title)||fallbackTitle,description,url:canonical,creator:{'@id':`${SITE_URL}/#organization`},about:clean(row?.industry),dateModified:row?.updatedAt||undefined,image});
      if(section==='insights'){
        type='article';
        jsonLd.push({'@context':'https://schema.org','@type':'Article',headline:clean(row?.title)||fallbackTitle,description,image:[image],mainEntityOfPage:canonical,datePublished:row?.publishedAt||row?.createdAt||undefined,dateModified:row?.updatedAt||row?.publishedAt||undefined,author:{'@type':'Organization',name:clean(row?.author)||COMPANY,url:SITE_URL},publisher:{'@id':`${SITE_URL}/#organization`}});
      }
      if(section==='careers')jsonLd.push({'@context':'https://schema.org','@type':'JobPosting',title:clean(row?.title)||fallbackTitle,description:stripHtml(String(row?.descriptionHtml||row?.summary||'')),datePosted:row?.publishedAt||row?.createdAt||undefined,validThrough:row?.validThrough||undefined,employmentType:clean(row?.type)||undefined,hiringOrganization:{'@type':'Organization','@id':`${SITE_URL}/#organization`,name:COMPANY,sameAs:SITE_URL},jobLocation:{'@type':'Place',address:{'@type':'PostalAddress',addressLocality:clean(row?.location)||'Hamilton',addressRegion:'Ontario',addressCountry:'CA'}},url:canonical});
    }

    if(pathname==='/'){
      const hero=content.home?.hero||{};
      description=clampDescription(hero.body||description);
      jsonLd.push({'@context':'https://schema.org','@type':'ProfessionalService','@id':`${SITE_URL}/#professional-service`,name:COMPANY,url:SITE_URL,image:DEFAULT_IMAGE,description,priceRange:'$$$',address:{'@type':'PostalAddress',addressLocality:'Hamilton',addressRegion:'Ontario',addressCountry:'CA'},geo:{'@type':'GeoCoordinates',latitude:43.2557,longitude:-79.8711},areaServed:['Canada','North America'],parentOrganization:{'@id':`${SITE_URL}/#organization`}});
    }
    if(pathname==='/manage-booking' || pathname.startsWith('/error/'))noIndex=true;
    if(pathname==='/manage-booking'){title='Manage Booking | Xynysys';description='Securely review, reschedule or cancel your Xynysys discovery call.'}
    if(pathname.startsWith('/error/')){title=`${pathname.split('/').pop()} | Xynysys`;description='This Xynysys page is unavailable.'}

    return {title,description:clampDescription(description),canonical,image,type,noIndex,jsonLd};
  },[pathname,cms]);

  useEffect(()=>{
    document.title=seo.title;
    document.documentElement.lang='en-CA';
    setMeta('description',seo.description);
    setMeta('robots',seo.noIndex?'noindex,nofollow,noarchive':'index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1');
    setMeta('googlebot',seo.noIndex?'noindex,nofollow':'index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1');
    setMeta('author',COMPANY);
    if(env.VITE_GOOGLE_SITE_VERIFICATION)setMeta('google-site-verification',env.VITE_GOOGLE_SITE_VERIFICATION);
    if(env.VITE_BING_SITE_VERIFICATION)setMeta('msvalidate.01',env.VITE_BING_SITE_VERIFICATION);
    setMeta('geo.region','CA-ON');setMeta('geo.placename','Hamilton');
    setMeta('og:type',seo.type,true);setMeta('og:site_name',COMPANY,true);setMeta('og:locale','en_CA',true);
    setMeta('og:title',seo.title,true);setMeta('og:description',seo.description,true);setMeta('og:url',seo.canonical,true);setMeta('og:image',seo.image,true);setMeta('og:image:width','1200',true);setMeta('og:image:height','630',true);setMeta('og:image:alt',`${COMPANY} — software, AI and cloud engineering`,true);
    setMeta('twitter:card','summary_large_image');setMeta('twitter:title',seo.title);setMeta('twitter:description',seo.description);setMeta('twitter:image',seo.image);setMeta('twitter:image:alt',`${COMPANY} — software, AI and cloud engineering`);
    const xUrl=String(cms.siteSettings?.social?.x||'');const xMatch=xUrl.match(/(?:x\.com|twitter\.com)\/([^/?#]+)/i);if(xMatch)setMeta('twitter:site',`@${xMatch[1]}`);
    setLink('canonical',seo.canonical);
    let lang=document.head.querySelector<HTMLLinkElement>('link[rel="alternate"][hreflang="en-CA"]');if(!lang){lang=document.createElement('link');lang.rel='alternate';lang.hreflang='en-CA';document.head.appendChild(lang)}lang.href=seo.canonical;
    let def=document.head.querySelector<HTMLLinkElement>('link[rel="alternate"][hreflang="x-default"]');if(!def){def=document.createElement('link');def.rel='alternate';def.hreflang='x-default';document.head.appendChild(def)}def.href=seo.canonical;
    setJsonLd(seo.jsonLd);
  },[seo]);

  return null;
}
