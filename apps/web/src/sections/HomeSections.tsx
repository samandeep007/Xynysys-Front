import { lazy, Suspense, useEffect, useState, type FormEvent, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight, ArrowUpRight, Check, MoveRight } from 'lucide-react';
import { MagneticButton } from '../components/MagneticButton';
import { cmsFetch, useCms } from '../lib/cms';

const HeroReactiveMesh=lazy(()=>import('../three/HeroReactiveMesh').then(m=>({default:m.HeroReactiveMesh})));

gsap.registerPlugin(ScrollTrigger);
const services=[
 ['01','Custom Software','Business-critical applications, platforms and internal systems.'],
 ['02','Cloud Engineering','Infrastructure and delivery systems built for dependable production.'],
 ['03','Data & AI','Data platforms and AI systems connected to real workflows.'],
 ['04','Security','Identity, application security and resilient system boundaries.'],
 ['05','Digital Products','Research, product design and engineering in one delivery loop.']
];
const industries=['SaaS & Platforms','Financial Services','Health & Care','Commerce & Retail','Manufacturing','Education','Logistics','Professional Services'];
const projects=[['Enterprise SaaS','Operations Control Plane','41%'],['Retail','Commerce Intelligence Layer','2.7×'],['Professional Services','Service Automation Grid','33%']];


export function ScrollProgress(){return <div className="scroll-progress" aria-hidden="true"/>}

function Kicker({children}:{children:ReactNode}){return <div className="kicker"><i/>{children}</div>}
function Lead({index,kicker,title,body,light=false}:{index:string,kicker:string,title:ReactNode,body?:string,light?:boolean}){return <div className={`lead ${light?'lead-light':''}`} data-reveal><div className="lead-meta"><span>{index}</span><Kicker>{kicker}</Kicker></div><h2>{title}</h2>{body&&<p>{body}</p>}</div>}

export function Hero(){
 const {siteContent}=useCms();
 const c=siteContent?.home?.hero||{};
 return <section className="hero hero-clean">
 <Suspense fallback={null}><HeroReactiveMesh/></Suspense>
 <div className="hero-top"><Kicker>{c.eyebrow||'SOFTWARE · AI · CLOUD'}</Kicker><span>{c.location||'HAMILTON / CANADA'}</span></div>
 <div className="hero-statement"><h1><span>{c.line1||'Build software'}</span><span>{c.line2||'that becomes an'}</span><em>{c.line3||'advantage.'}</em></h1></div>
 <div className="hero-bottom">
  <div className="hero-overlay-panel">
    <p>{c.body||'We design and engineer software systems that make ambitious organizations faster, clearer and more capable.'}</p>
    <div className="hero-actions">
      <MagneticButton href="/book-call">{c.primaryCta||siteContent?.global?.primaryCta||'Start a project'}</MagneticButton>
      <a href="#capabilities">{c.secondaryCta||'Explore capabilities'} <ArrowDownRight/></a>
    </div>
  </div>
  <div className="hero-number">XY / 001</div>
</div>
</section>}

export function Marquee(){
 const {services:cmsServices}=useCms();
 const fallback=['CUSTOM SOFTWARE','AI SYSTEMS','CLOUD ENGINEERING','PRODUCT DESIGN','SECURITY','DATA PLATFORMS'];
 const items=cmsServices.length?cmsServices.slice(0,6).map(x=>String(x.title||'CAPABILITY').toUpperCase()):fallback;
 return <div className="marquee-shell marquee-responsive">
   <div className="marquee-label"><span>XY / CAPABILITIES</span><i/></div>
   <div className="marquee-viewport"><div className="marquee-track">{[...items,...items,...items].map((x,i)=><span key={i}>{x}<b>↗</b></span>)}</div></div>
   <div className="marquee-speed"><span>SCROLL</span><i/></div>
 </div>
}

export function Capabilities(){
 const {siteContent,services:cmsServices}=useCms();
 const c=siteContent?.home?.capabilities||{};
 const rows=cmsServices.length?cmsServices.slice(0,5).map((x,i)=>[String(i+1).padStart(2,'0'),x.title||'Service',x.summary||x.excerpt||'']):services;
 return <section id="capabilities" className="capabilities capabilities-refined surface-light">
  <Lead light index="01" kicker={c.eyebrow||'CAPABILITIES'} title={<><span className="cap-title-line">{c.title||'One partner.'}</span><span className="cap-title-line accent-line">{c.accent||'Across the system.'}</span></>} body={c.body||'Five connected capabilities. One accountable engineering partner.'}/>
  <div className="cap-layout"><div className="cap-intro"><span>{c.introEyebrow||'WHAT WE BUILD'}</span><strong>{c.introTitle||'Systems that remove friction and increase operating leverage.'}</strong><a href="/services">{c.linkLabel||'All services'} <MoveRight/></a></div><div className="cap-list">{rows.map((s:any,i:number)=><motion.a href={cmsServices[i]?.slug?`/services/${cmsServices[i].slug}`:'/services'} className="cap-row" key={String(s[0])} initial={{opacity:0,x:30}} whileInView={{opacity:1,x:0}} viewport={{once:true}} transition={{delay:i*.05}}><span>{s[0]}</span><h3>{s[1]}</h3><p>{s[2]}</p><ArrowUpRight/></motion.a>)}</div></div>
 </section>
}

export function Approach(){
 const {siteContent}=useCms();
 const c=siteContent?.home?.approach||{};
 const fallbackSteps=[
  {title:'Discover',lead:'See the real problem.',body:'Understand how the work actually happens, where friction compounds and what outcome would create real leverage.',terms:['Operating reality','Constraints','Outcome']},
  {title:'Shape',lead:'Make the system explicit.',body:'Turn the problem into boundaries, architecture, sequencing and a first release that can be understood and challenged.',terms:['System boundary','Architecture','Sequence']},
  {title:'Build',lead:'Create useful capability.',body:'Ship observable production increments with quality, feedback and deployment discipline built into the delivery loop.',terms:['Delivery','Quality','Feedback']},
  {title:'Operate',lead:'Keep making it better.',body:'Measure what changed, learn from real usage and evolve the system without creating a new layer of drag.',terms:['Observe','Learn','Evolve']}
 ];
 const steps=(Array.isArray(c.steps)&&c.steps.length?c.steps:fallbackSteps).slice(0,4);
 return <section className="approach approach-v230" id="approach">
 <div className="approach-v230-head">
   <div className="approach-v230-meta"><span>02</span><Kicker>{c.eyebrow||'APPROACH'}</Kicker></div>
   <h2><span>{c.title||'Clarity first.'}</span><span className="accent">{c.accent||'Then velocity.'}</span></h2>
   <p>{c.body||'We reduce ambiguity before adding momentum. Four decisions move the work from business reality to a system that keeps improving.'}</p>
 </div>
 <div className="approach-v230-flow">
   <div className="approach-v230-spine" aria-hidden="true"><i className="approach-v230-spine-fill"/>{steps.map((_:any,i:number)=><span key={i} className={`spine-dot s${i+1}`}/>)}</div>
   {steps.map((x:any,i:number)=><article className={`approach-v230-step step-${i+1}`} key={`${i}-${x.title}`}>
      <div className="approach-v230-number">{String(i+1).padStart(2,'0')}</div>
      <div className="approach-v230-word"><span>{x.lead||''}</span><h3>{x.title||''}</h3></div>
      <div className="approach-v230-copy"><p>{x.body||''}</p><div className="approach-v230-terms">{(Array.isArray(x.terms)?x.terms:[]).slice(0,3).map((t:string)=><span key={t}>{t}</span>)}</div></div>
      <div className="approach-v230-state"><span>{String(i+1).padStart(2,'0')} / {String(steps.length).padStart(2,'0')}</span><b>↘</b></div>
   </article>)}
 </div>
 <div className="approach-v230-close"><span>DISCOVERY</span><i/><strong>{c.closing||'Every release should make the business more capable.'}</strong><i/><span>PRODUCTION</span></div>
 </section>
}

export function Industries(){
 const {siteContent,taxonomy}=useCms();
 const c=siteContent?.home?.industries||{};
 const cmsIndustries=Array.isArray(taxonomy?.industries)&&taxonomy.industries.length?taxonomy.industries:industries;
 return <section id="industries" className="industries industries-v228 surface-light">
 <div className="industries-v228-head">
   <div className="industries-v228-meta"><span>03</span><Kicker>{c.eyebrow||'INDUSTRIES'}</Kicker></div>
   <h2>{c.title||'Different domains.'}<br/><em>{c.accent||'Same engineering standard.'}</em></h2>
   <p>{c.body||'We learn the operating context first. The technology follows.'}</p>
 </div>
 <div className="industries-v228-index">
   <div className="industries-v228-intro"><span>{String(cmsIndustries.length).padStart(2,'0')} / OPERATING CONTEXTS</span><strong>{c.introTitle||<>Different constraints.<br/>One delivery standard.</>}</strong><p>{c.introBody||'Security, reliability, integration and usability matter differently in every domain. The engineering discipline stays consistent.'}</p></div>
   <div className="industries-v228-rows">{cmsIndustries.map((x:string,i:number)=><motion.a href="/services" key={x} className="industries-v228-row physics-row" whileHover={{x:10}} transition={{type:'spring',stiffness:280,damping:24,mass:.65}}><span>{String(i+1).padStart(2,'0')}</span><h3>{x}</h3><div><small>{i%3===0?'PLATFORM':i%3===1?'OPERATIONS':'EXPERIENCE'}</small><b>{['Scale','Trust','Flow','Conversion','Throughput','Access','Visibility','Leverage'][i%8]}</b></div><ArrowUpRight/></motion.a>)}</div>
 </div>
 </section>
}

export function Why(){
 const {siteContent}=useCms();
 const c=siteContent?.home?.why||{};
 const fallback=[
  {title:'One accountable system',body:'Strategy, product, engineering and operations stay connected.'},
  {title:'Useful increments',body:'Every release should create usable business capability.'},
  {title:'Production discipline',body:'Security, observability and deployment are part of the architecture.'},
  {title:'Less operational drag',body:'Good software should simplify work after launch, not create another layer.'}
 ];
 const items=(Array.isArray(c.items)&&c.items.length?c.items:fallback).slice(0,4);
 return <section className="why webgl-section"><div className="section-wipe"/><Lead index="04" kicker={c.eyebrow||'WHY XYNYSYS'} title={<>{c.title||'Serious engineering.'}<br/><em>{c.accent||'Without the theatre.'}</em></>} body={c.body||'The standard is visible in the system after we leave.'}/><div className="why-stack">{items.map((x:any,i:number)=><motion.article key={`${i}-${x.title}`} whileHover={{x:10}}><span>{String(i+1).padStart(2,'0')}</span><div className="why-check"><Check/></div><h3>{x.title}</h3><p>{x.body}</p><b>{String(i+1).padStart(2,'0')} / {String(items.length).padStart(2,'0')}</b></motion.article>)}</div></section>
}

export function Work(){
 const {siteContent,projects:cmsProjects}=useCms();
 const c=siteContent?.home?.work||{};
 const rows=cmsProjects.length?cmsProjects.slice(0,3):projects.map((x,i)=>({industry:x[0],title:x[1],outcomeMetric:x[2],outcomeLabel:i===1?'faster reporting':i===0?'fewer manual handoffs':'faster cycle time',year:'2026',summary:i===0?'An operations platform that reduced coordination overhead and made manual handoffs visible.':i===1?'A connected intelligence layer that turned fragmented commerce data into faster reporting.':'A service automation system that reduced repeatable work and shortened cycle time.',tags:i===0?['OPERATIONS','PLATFORM']:i===1?['DATA','INTELLIGENCE']:['AUTOMATION','WORKFLOW']}));
 return <section className="work work-v233 surface-white">
 <div className="work-v233-head"><div className="work-v233-meta"><span>05</span><Kicker>{c.eyebrow||'SELECTED WORK'}</Kicker></div><h2>{c.title||'Systems measured'}<br/><em>{c.accent||'by what changes.'}</em></h2><p>{c.body||'Selected work focused on operating outcomes, not decorative project showcases.'}</p></div>
 <div className="work-v233-grid">{rows.map((x:any,i:number)=><motion.a href={x.slug?`/work/${x.slug}`:'/work'} key={x.id||x.title||i} className="work-v233-card physics-card" data-cursor="VIEW" initial={false} whileHover={{y:-7}} transition={{type:'spring',stiffness:270,damping:23,mass:.72}}>
      <div className="work-v233-card-top"><span>{String(i+1).padStart(2,'0')} / {String(rows.length).padStart(2,'0')}</span><span>{x.industry||x.client||'Case Study'}</span><span>{x.year||'2026'}</span></div>
      <div className="work-v233-card-main"><small>CASE STUDY</small><h3>{x.title}</h3><p>{x.summary||'A production system designed around a measurable operating outcome.'}</p></div>
      <div className="work-v233-card-result"><div><strong>{x.outcomeMetric||x.metric||'—'}</strong><span>{x.outcomeLabel||'measurable operating improvement'}</span></div><div className="work-v233-tags">{(Array.isArray(x.tags)&&x.tags.length?x.tags:['SYSTEM','DELIVERY']).slice(0,2).map((t:string)=><span key={t}>{t}</span>)}</div></div>
      <div className="work-v233-card-foot"><span>Read case study</span><ArrowUpRight/></div>
   </motion.a>)}</div>
 <div className="work-v233-bottom"><span>SELECTED / PUBLISHED WORK</span><a href="/work" data-cursor="ALL WORK">{c.linkLabel||'All case studies'} <ArrowUpRight/></a></div>
 </section>
}

export function Builder(){
 const {siteContent}=useCms();
 const c=siteContent?.home?.builder||{};
 const fallbackQuestions=[
  {k:'PROBLEM',q:'What should become easier?',options:['Manual operations','Disconnected data','Customer experience','AI enablement']},
  {k:'CONTEXT',q:'Where does the friction show up?',options:['Internal teams','Customer journey','Data & reporting','Infrastructure']},
  {k:'PRIORITY',q:'What matters first?',options:['Speed to value','Reliability','Automation','Scalability']}
 ];
 const questions=(Array.isArray(c.questions)&&c.questions.length?c.questions:fallbackQuestions).slice(0,3);
 const [step,setStep]=useState(0);const [answers,setAnswers]=useState<string[]>([]);
 const choose=(value:string)=>{const next=[...answers];next[step]=value;setAnswers(next);if(step<questions.length-1)setStep(step+1)};
 const complete=answers.filter(Boolean).length===questions.length;
 return <section className="builder builder-v232">
  <div className="builder-v232-copy"><Kicker>{c.eyebrow||'06 / SYSTEM BUILDER'}</Kicker><h2>{c.title||'Start with the problem.'}<br/><em>{c.accent||'Shape the system.'}</em></h2><p>{c.body||'Three decisions create a practical first view of the problem, system boundary and delivery priority.'}</p><div className="builder-v232-progress-copy"><span>{String(Math.min(step+1,questions.length)).padStart(2,'0')} / {String(questions.length).padStart(2,'0')}</span><i><b style={{width:`${complete?100:((step+1)/questions.length)*100}%`}}/></i></div><a className="builder-v232-link" href="/system-builder">{c.linkLabel||'Open full builder'} <ArrowUpRight/></a></div>
  <motion.div className="builder-v232-console physics-panel" initial={false} whileHover={{y:-5}} transition={{type:'spring',stiffness:240,damping:22,mass:.8}}><div className="builder-v232-console-head"><span>XYNYSYS / DISCOVERY</span><span>{complete?'SYSTEM VIEW':'LIVE BUILDER'}</span></div>
    {!complete ? <><div className="builder-v232-question"><small>QUESTION {String(step+1).padStart(2,'0')} · {questions[step]?.k||'DISCOVERY'}</small><h3>{questions[step]?.q||''}</h3></div><div className="builder-v232-options">{(questions[step]?.options||[]).map((x:string,i:number)=><motion.button key={x} onClick={()=>choose(x)} whileHover={{x:6}} whileTap={{scale:.985}} transition={{type:'spring',stiffness:360,damping:26}}><b>{String.fromCharCode(65+i)}</b><span>{x}</span><ArrowUpRight/></motion.button>)}</div><div className="builder-v232-trail">{answers.map((a,i)=><button key={i} onClick={()=>setStep(i)}><span>0{i+1}</span>{a}</button>)}</div></> : <div className="builder-v232-result"><small>INITIAL SYSTEM VIEW</small><h3>{c.resultTitle||'A clearer starting point.'}</h3><div className="builder-v232-result-grid">{answers.map((a,i)=><div key={i}><span>{questions[i]?.k||`STEP ${i+1}`}</span><strong>{a}</strong></div>)}</div><div className="builder-v232-result-actions"><a href="/book-call">Discuss this system <ArrowUpRight/></a><button onClick={()=>{setAnswers([]);setStep(0)}}>Start again</button></div></div>}
  </motion.div>
 </section>
}

export function Insights(){
 const {siteContent,insights:cmsInsights}=useCms();
 const c=siteContent?.home?.insights||{};
 const fallback=[
  {slug:'',category:'STRATEGY',title:'Software should change the operating model — not decorate it.',excerpt:'Why the highest-leverage systems begin with how work actually happens, where decisions stall and what the organization needs to do differently.',readMinutes:8,featured:true},
  {category:'AI SYSTEMS',title:'The model is only one part of the system.',readMinutes:6},{category:'ENGINEERING',title:'Architect for change, not hypothetical scale.',readMinutes:9},{category:'CLOUD',title:'Infrastructure is an operating decision.',readMinutes:7},{category:'PRODUCT',title:'Good internal software should reduce cognitive load.',readMinutes:5}
 ];
 const rows=cmsInsights.length?cmsInsights.slice(0,5):fallback;
 const featured=rows.find((x:any)=>x.featured)||rows[0];const rest=rows.filter((x:any)=>x!==featured).slice(0,4);
 return <section className="insights insights-v228 surface-light">
 <div className="insights-v228-head"><div className="insights-v228-meta"><span>07</span><Kicker>{c.eyebrow||'INSIGHTS'}</Kicker></div><h2>{c.title||'Thinking that helps'}<br/><em>{c.accent||'technology decisions.'}</em></h2><p>{c.body||'Short, useful perspectives on architecture, AI, product engineering and operating software.'}</p></div>
 <div className="insights-v228-editorial">
   <motion.a href={featured?.slug?`/insights/${featured.slug}`:'/insights'} className="insights-v228-feature" whileHover={{y:-4}} transition={{type:'spring',stiffness:260,damping:24}}><div className="insight-article-meta"><span>FEATURED</span><span>{featured?.category||'STRATEGY'}</span><span>{featured?.readMinutes||8} MIN</span></div><h3>{featured?.title}</h3><p>{featured?.excerpt||c.featuredBody||''}</p><div className="insight-read">Read insight <ArrowUpRight/></div></motion.a>
   <div className="insights-v228-list">{rest.map((x:any,i:number)=><motion.a href={x.slug?`/insights/${x.slug}`:'/insights'} key={x.id||x.title||i} className="insights-v228-row physics-row" whileHover={{x:8}} transition={{type:'spring',stiffness:300,damping:25}}><span>{String(i+1).padStart(2,'0')}</span><small>{x.category||'INSIGHT'}</small><h3>{x.title}</h3><b>{x.readMinutes||5} MIN</b><ArrowUpRight/></motion.a>)}</div>
 </div>
 </section>
}

export function Testimonials(){
 const {siteContent,testimonials}=useCms();
 const c=siteContent?.home?.testimonials||{};
 const quote=testimonials[0];
 return <section className="testimonials testimonials-v228">
 <div className="testimonials-v228-head"><div><span>08</span><Kicker>{c.eyebrow||'CLIENT VOICE'}</Kicker></div><h2>{c.title||'Trust is earned'}<br/><em>{c.accent||'in the work.'}</em></h2><p>{c.body||'Only approved client feedback belongs here. The component is ready for CMS-driven testimonials.'}</p></div>
 <div className="testimonials-v228-stage">
   <motion.article className="testimonial-v228-card" whileHover={{y:-6}} transition={{type:'spring',stiffness:250,damping:22}}><span>APPROVED TESTIMONIALS</span><h3>{quote?.quote||c.emptyTitle||'Client feedback will appear here when published.'}</h3><p>{quote?`${quote.name||'Client'}${quote.role?` · ${quote.role}`:''}${quote.company?` · ${quote.company}`:''}`:(c.emptyBody||'Until then, Xynysys does not fabricate social proof. Published case studies remain the primary evidence.')}</p><div><b>STATUS</b><i/>{quote?'PUBLISHED':'CMS READY'}</div></motion.article>
   <div className="testimonial-v228-proof"><div><span>01</span><strong>{c.proof1Title||'Real work'}</strong><p>{c.proof1Body||'Case studies are tied to actual published projects.'}</p></div><div><span>02</span><strong>{c.proof2Title||'Approval first'}</strong><p>{c.proof2Body||'Quotes appear only after client approval.'}</p></div><div><span>03</span><strong>{c.proof3Title||'No theatre'}</strong><p>{c.proof3Body||'No placeholder names, logos or invented metrics.'}</p></div></div>
 </div>
 </section>
}

export function Location(){
 const {siteContent}=useCms();
 const c=siteContent?.home?.location||{};
 const lat=Number(c.latitude||43.2557),lon=Number(c.longitude||-79.8711),span=.06;
 const bbox=`${lon-span}%2C${lat-span*.75}%2C${lon+span}%2C${lat+span*.75}`;
 const coords=c.coordinates||`${Math.abs(lat).toFixed(4)}° ${lat>=0?'N':'S'} / ${Math.abs(lon).toFixed(4)}° ${lon>=0?'E':'W'}`;
 return <section className="location location-v228 surface-white">
 <div className="location-v228-copy"><Kicker>{c.eyebrow||'09 / LOCATION'}</Kicker><h2>{c.title||'Local roots.'}<br/><em>{c.accent||'Distributed by design.'}</em></h2><p>{c.body||'Hamilton, Ontario, Canada. Built to collaborate across teams, cities and time zones.'}</p><div className="coords"><span>{coords.split('/')[0]?.trim()}</span><i/><span>{coords.split('/')[1]?.trim()}</span></div><div className="location-v228-facts"><div><span>BASE</span><strong>{c.city||'Hamilton'}</strong></div><div><span>MODEL</span><strong>{c.model||'Distributed'}</strong></div></div></div>
 <div className="location-v228-map"><iframe title={`Xynysys — ${c.city||'Hamilton'}, ${c.province||'Ontario'}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" src={`https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat}%2C${lon}`}/><div className="map-caption"><span>{String(c.city||'HAMILTON').toUpperCase()} / {String(c.province||'ONTARIO').toUpperCase()}</span><a href={`https://www.openstreetmap.org/?mlat=${lat}&mlon=${lon}#map=12/${lat}/${lon}`} target="_blank" rel="noreferrer">Open map ↗</a></div></div>
 </section>
}

export function Contact(){
 const {siteContent}=useCms();
 const c=siteContent?.home?.contact||{};
 const [status,setStatus]=useState<'idle'|'sending'|'sent'|'error'>('idle');
 const submit=async(e:FormEvent<HTMLFormElement>)=>{e.preventDefault();const form=e.currentTarget;const data={...Object.fromEntries(new FormData(form).entries()),source:'website-contact'};setStatus('sending');try{const res=await cmsFetch('/api/contact',{method:'POST',body:JSON.stringify(data)});if(!res.ok)throw new Error('Request failed');form.reset();setStatus('sent')}catch{setStatus('error')}};
 return <section className="contact contact-v228">
  <div className="contact-meta"><Kicker>{c.eyebrow||'10 / START A CONVERSATION'}</Kicker><span>XYNYSYS CORPORATION</span></div>
  <div className="contact-v228-layout"><div className="contact-v228-copy"><h2>{c.title||'What should your business'}<br/>{c.middle||'be able to do'} <em>{c.accent||'next?'}</em></h2><p>{c.body||'Bring the bottleneck, ambition or system that no longer fits. We’ll help turn it into a clearer technical path.'}</p><div className="contact-direct"><span>{c.email||'hello@xynysys.com'}</span><span>{c.location||'Hamilton · Ontario · Canada'}</span></div></div>
   <form className="lead-form physics-panel" onSubmit={submit}><div className="lead-form-head"><span>PROJECT INQUIRY</span><span>10 / LEAD</span></div><label><span>Name</span><input required name="name" autoComplete="name" placeholder="Your name"/></label><label><span>Work email</span><input required type="email" name="email" autoComplete="email" placeholder="you@company.com"/></label><label><span>Company</span><input name="company" autoComplete="organization" placeholder="Company name"/></label><label className="lead-form-wide"><span>What should change?</span><textarea required name="message" rows={4} placeholder="Briefly describe the problem, opportunity or system."/></label><div className="lead-form-actions"><button disabled={status==='sending'} type="submit">{status==='sending'?'Sending…':'Send inquiry'} <b>↗</b></button><span className={`form-status ${status}`}>{status==='sent'?(c.successMessage||'Received — we’ll be in touch.'):status==='error'?'Could not send. Please email us directly.':(c.formNote||'No sales theatre. Just a useful first conversation.')}</span></div></form>
  </div>
 </section>
}

export function MotionDirector(){
 useEffect(()=>{
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const ctx=gsap.context(()=>{
   ScrollTrigger.config({ignoreMobileResize:true,limitCallbacks:true});

   gsap.set('.scroll-progress',{scaleX:0,transformOrigin:'left center'});
   gsap.to('.scroll-progress',{scaleX:1,ease:'none',scrollTrigger:{trigger:document.documentElement,start:'top top',end:'bottom bottom',scrub:.12}});

   // Hero: only WebGL/Three.js scene on the website.
   gsap.fromTo('.hero h1 span,.hero h1 em',{y:68,opacity:0},{y:0,opacity:1,duration:1.02,stagger:.08,ease:'power4.out'});
   gsap.fromTo('.hero-top,.hero-overlay-panel,.hero-number',{y:18,opacity:0},{y:0,opacity:1,duration:.7,stagger:.08,delay:.2,ease:'power3.out'});
   gsap.to('.hero-statement',{y:-52,opacity:.42,ease:'none',scrollTrigger:{trigger:'.hero',start:'25% top',end:'bottom top',scrub:.8}});
   gsap.to('.hero-reactive-mesh',{y:32,scale:1.035,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:1}});

   // Capabilities: line sweep.
   gsap.fromTo('.cap-intro',{x:-26,opacity:0},{x:0,opacity:1,duration:.7,ease:'power3.out',scrollTrigger:{trigger:'.cap-layout',start:'top 84%'}});
   gsap.utils.toArray<HTMLElement>('.cap-row').forEach((row,i)=>gsap.fromTo(row,
    {clipPath:'inset(0 100% 0 0)',opacity:.35},{clipPath:'inset(0 0% 0 0)',opacity:1,duration:.7,delay:i*.025,ease:'power3.out',scrollTrigger:{trigger:row,start:'top 92%'}}));



   // Approach v230: one continuous editorial story, no cards/table choreography.
   const approachSteps=gsap.utils.toArray<HTMLElement>('.approach-v230-step');

   gsap.fromTo('.approach-v230-head>*',
     {y:30,opacity:0},
     {
       y:0,opacity:1,duration:.76,stagger:.065,ease:'power3.out',
       scrollTrigger:{trigger:'.approach-v230-head',start:'top 84%'}
     }
   );

   gsap.fromTo('.approach-v230-spine-fill',
     {scaleY:0},
     {
       scaleY:1,ease:'none',
       scrollTrigger:{
         trigger:'.approach-v230-flow',
         start:'top 68%',
         end:'bottom 34%',
         scrub:.7
       }
     }
   );

   approachSteps.forEach((step,i)=>{
     const word=step.querySelector('.approach-v230-word');
     const copy=step.querySelector('.approach-v230-copy');
     const num=step.querySelector('.approach-v230-number');
     const state=step.querySelector('.approach-v230-state');
     const dot=document.querySelector(`.approach-v230-spine .s${i+1}`);

     if(word)gsap.fromTo(word,
       {x:i%2===0?74:-54,opacity:.14},
       {
         x:0,opacity:1,ease:'none',
         scrollTrigger:{trigger:step,start:'top 92%',end:'center 58%',scrub:.85}
       }
     );

     if(copy)gsap.fromTo(copy,
       {y:34,opacity:.12},
       {
         y:0,opacity:1,ease:'none',
         scrollTrigger:{trigger:step,start:'top 86%',end:'center 54%',scrub:.75}
       }
     );

     if(num)gsap.fromTo(num,
       {scale:.7,opacity:.08},
       {
         scale:1,opacity:1,ease:'none',
         scrollTrigger:{trigger:step,start:'top 88%',end:'center 58%',scrub:.8}
       }
     );

     if(state)gsap.fromTo(state,
       {x:18,opacity:0},
       {
         x:0,opacity:1,duration:.5,ease:'power3.out',
         scrollTrigger:{trigger:step,start:'top 72%'}
       }
     );

     if(dot)ScrollTrigger.create({
       trigger:step,
       start:'top 58%',
       end:'bottom 42%',
       onEnter:()=>dot.classList.add('is-active'),
       onLeave:()=>dot.classList.remove('is-active'),
       onEnterBack:()=>dot.classList.add('is-active'),
       onLeaveBack:()=>dot.classList.remove('is-active')
     });

     // Gentle depth separation as each chapter leaves the viewport.
     gsap.to(step,{
       opacity:.3,
       scale:.992,
       ease:'none',
       scrollTrigger:{trigger:step,start:'center 32%',end:'bottom 12%',scrub:.75}
     });
   });

   gsap.fromTo('.approach-v230-close',
     {opacity:0,y:22},
     {
       opacity:1,y:0,duration:.65,ease:'power3.out',
       scrollTrigger:{trigger:'.approach-v230-close',start:'top 90%'}
     }
   );

   // Industries: text matrix uses staggered lateral physics-like motion.
   gsap.fromTo('.industries-v228-intro',{y:30,opacity:0},{y:0,opacity:1,duration:.75,ease:'power3.out',scrollTrigger:{trigger:'.industries-v228-index',start:'top 84%'}});
   gsap.utils.toArray<HTMLElement>('.industries-v228-row').forEach((row,i)=>{
    gsap.fromTo(row,{x:i%2?34:18,opacity:.2},{x:0,opacity:1,ease:'none',scrollTrigger:{trigger:row,start:'top 93%',end:'top 70%',scrub:.65}});
   });

   // Why: alternating motion.
   gsap.utils.toArray<HTMLElement>('.why-stack article').forEach((row,i)=>{
    gsap.fromTo(row,{x:i%2?30:-30,opacity:.2},{x:0,opacity:1,ease:'none',scrollTrigger:{trigger:row,start:'top 92%',end:'top 70%',scrub:.6}});
   });



   // Work v233: compact cards with individual spring/scroll motion.
   gsap.fromTo('.work-v233-head>*',{y:24,opacity:0},{y:0,opacity:1,duration:.64,stagger:.055,ease:'power3.out',
     scrollTrigger:{trigger:'.work-v233-head',start:'top 84%'}});
   gsap.utils.toArray<HTMLElement>('.work-v233-card').forEach((card,i)=>{
     gsap.fromTo(card,{y:36+i*7,opacity:0,scale:.988},{y:0,opacity:1,scale:1,duration:.72,delay:i*.055,ease:'back.out(1.12)',
       scrollTrigger:{trigger:card,start:'top 90%'}});
     const metric=card.querySelector('.work-v233-card-result strong');
     if(metric)gsap.fromTo(metric,{y:14,opacity:.15},{y:0,opacity:1,ease:'none',
       scrollTrigger:{trigger:card,start:'top 82%',end:'center 58%',scrub:.55}});
   });

   // Builder v232: product-like assembly rather than a generic fade.
   gsap.fromTo('.builder-v232-copy>*',{x:-28,opacity:0},{x:0,opacity:1,duration:.6,stagger:.065,ease:'power3.out',
     scrollTrigger:{trigger:'.builder-v232',start:'top 82%'}});
   gsap.fromTo('.builder-v232-console',{x:44,y:20,opacity:0,scale:.985},
     {x:0,y:0,opacity:1,scale:1,duration:.85,ease:'back.out(1.18)',
      scrollTrigger:{trigger:'.builder-v232',start:'top 82%'}});


   // Insights: editorial reveal — no graphic animation.
   gsap.fromTo('.insights-v228-feature',{y:32,opacity:0},{y:0,opacity:1,duration:.78,ease:'power3.out',scrollTrigger:{trigger:'.insights-v228-editorial',start:'top 84%'}});
   gsap.utils.toArray<HTMLElement>('.insights-v228-row').forEach((row,i)=>gsap.fromTo(row,{x:28,opacity:.25},{x:0,opacity:1,ease:'none',scrollTrigger:{trigger:row,start:'top 92%',end:'top 72%',scrub:.6}}));

   // Testimonials: scale + settle.
   gsap.fromTo('.testimonial-v228-card',{scale:.96,opacity:0,y:28},{scale:1,opacity:1,y:0,duration:.8,ease:'back.out(1.2)',scrollTrigger:{trigger:'.testimonials-v228-stage',start:'top 84%'}});
   gsap.fromTo('.testimonial-v228-proof>div',{y:24,opacity:0},{y:0,opacity:1,duration:.55,stagger:.1,ease:'power3.out',scrollTrigger:{trigger:'.testimonial-v228-proof',start:'top 88%'}});

   // Map + contact.
   gsap.fromTo('.location-v228-map',{clipPath:'inset(8% 0 8% 0)',opacity:.45},{clipPath:'inset(0% 0 0% 0)',opacity:1,duration:.85,ease:'power3.out',scrollTrigger:{trigger:'.location-v228',start:'top 82%'}});
   gsap.fromTo('.lead-form',{y:34,opacity:0,scale:.985},{y:0,opacity:1,scale:1,duration:.8,ease:'back.out(1.15)',scrollTrigger:{trigger:'.contact-v228',start:'top 80%'}});

   // Premium cross-section choreography: varied, restrained, scrubbed.
   gsap.utils.toArray<HTMLElement>('.industries-v228-row,.insights-v228-row').forEach((row,i)=>{
     gsap.to(row,{backgroundPositionX:i%2?'100%':'0%',ease:'none',scrollTrigger:{trigger:row,start:'top bottom',end:'bottom top',scrub:.8}});
   });
   gsap.fromTo('.testimonials-v228-head h2',{x:-38,letterSpacing:'-.075em',opacity:.2},{x:0,letterSpacing:'-.055em',opacity:1,ease:'none',scrollTrigger:{trigger:'.testimonials-v228',start:'top 90%',end:'top 42%',scrub:.8}});
   gsap.to('.location-v228-copy',{y:-18,ease:'none',scrollTrigger:{trigger:'.location-v228',start:'top bottom',end:'bottom top',scrub:.9}});
   gsap.fromTo('.footer-v232-statement',{y:34,opacity:.1},{y:0,opacity:1,ease:'none',scrollTrigger:{trigger:'.footer-v232',start:'top 92%',end:'top 54%',scrub:.8}});

   // Marquee loop.
   const track=document.querySelector<HTMLElement>('.marquee-track');
   if(track){
    let x=0,velocity=-34,target=-34,settle:any=null;
    const tick=(_t:number,delta:number)=>{
      const dt=Math.min(.05,delta/1000); velocity+=(target-velocity)*Math.min(1,dt*5); x+=velocity*dt;
      const cycle=track.scrollWidth/3; if(cycle>0){while(x<=-cycle)x+=cycle;while(x>0)x-=cycle;} gsap.set(track,{x,force3D:true});
    };
    gsap.ticker.add(tick);
    const trigger=ScrollTrigger.create({trigger:document.documentElement,start:'top top',end:'bottom bottom',onUpdate:self=>{
      const v=self.getVelocity(); if(Math.abs(v)<12)return; target=(v>0?-1:1)*Math.min(135,34+Math.abs(v)*.032);
      if(settle)settle.kill(); settle=gsap.delayedCall(.28,()=>target=-34);
    }});
    (window as any).__xynysysMarqueeCleanup=()=>{gsap.ticker.remove(tick);trigger.kill();if(settle)settle.kill();};
   }

   requestAnimationFrame(()=>ScrollTrigger.refresh());
  });

  return()=>{
   const mc=(window as any).__xynysysMarqueeCleanup;if(mc){mc();(window as any).__xynysysMarqueeCleanup=null;}
   ctx.revert(); ScrollTrigger.getAll().forEach(t=>t.kill());
  };
 },[]);
 return null;
}
