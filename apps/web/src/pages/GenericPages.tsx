import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { ArrowUpRight, ChevronRight } from 'lucide-react';
import { cmsFetch, stripHtml, useCms, useCmsDetail, type CmsRecord } from '../lib/cms';

const listings:any={
 services:{kicker:'CAPABILITIES',title:'Technology capabilities built around outcomes.',body:'Choose the capability. We’ll connect the system.',items:[['Custom Software','Platforms, portals and systems built around the operating model.'],['Cloud Engineering','Infrastructure and delivery foundations for dependable production.'],['Security','Identity, application security and resilient boundaries.'],['Data & AI','Data platforms and AI connected to real workflows.'],['Digital Products','Product strategy, experience and engineering in one loop.']]},
 work:{kicker:'SELECTED WORK',title:'Systems designed to change how work gets done.',body:'Published case studies, production outcomes and the architecture behind them.',items:[['Operations Control Plane','Enterprise SaaS · 2026'],['Commerce Intelligence Layer','Retail · 2026'],['Service Automation Grid','Professional Services · 2026']]},
 insights:{kicker:'INSIGHTS',title:'Useful thinking for serious technology decisions.',body:'Perspectives on architecture, AI, product engineering and operating software.',items:[['Software as operating advantage','Strategy · 8 min'],['The model is only one part of the system','AI Systems · 6 min'],['Architect for change','Engineering · 9 min']]},
 careers:{kicker:'CAREERS',title:"Build what's next with us.",body:'Small teams. Serious problems. High engineering standards.',items:[['Senior Software Engineer','Engineering · Hamilton / Hybrid'],['Product Designer','Product · Canada'],['Open Application','General · Canada']]}
};

function collectionFor(type:string,cms:any):CmsRecord[]{
 if(type==='services')return cms.services;
 if(type==='work')return cms.projects;
 if(type==='insights')return cms.insights;
 if(type==='careers')return cms.jobs;
 return[];
}
function routeFor(type:string,slug:string){return `/${type}/${slug}`}
function metaFor(type:string,x:CmsRecord){
 if(type==='services')return [x.category,x.summary];
 if(type==='work')return [x.industry||x.client,[x.year,x.summary].filter(Boolean).join(' · ')];
 if(type==='insights')return [x.category,[x.author,x.readMinutes?`${x.readMinutes} min`:null].filter(Boolean).join(' · ')];
 if(type==='careers')return [x.department,[x.location,x.type].filter(Boolean).join(' · ')];
 return['',''];
}

export function ListingPage({type}:{type:string}){
 const cms=useCms();const fallback=listings[type];const page=cms.siteContent?.pages?.[type]||{};const records=collectionFor(type,cms);
 const items=records.length?records:fallback.items.map((x:any)=>({title:x[0],slug:x[0].toLowerCase().replace(/[^a-z0-9]+/g,'-'),summary:x[1]}));
 return <main className="inner-page">
  <section className="inner-hero"><div className="inner-meta"><span>XYNYSYS</span><span>{page.kicker||fallback.kicker}</span></div><h1>{page.title||fallback.title}</h1><p>{page.body||fallback.body}</p></section>
  <section className="inner-index">{items.map((x:CmsRecord,i:number)=>{const meta=records.length?metaFor(type,x):['',x.summary];return <a href={routeFor(type,String(x.slug||''))} key={x.id||x.slug||x.title}><span>{String(i+1).padStart(2,'0')}</span><div><h2>{x.title}</h2><p>{[meta[0],meta[1]].filter(Boolean).join(' · ')}</p></div><ArrowUpRight/></a>})}</section>
 </main>
}

function detailKind(type:string):'service'|'project'|'insight'|'job'{return type==='case study'?'project':type==='career'?'job':type as any}
function htmlOrText(html?:string,text?:string){return html?<div dangerouslySetInnerHTML={{__html:html}}/>:<p>{text||''}</p>}

export function DetailPage({type}:{type:string}){
 const {slug}=useParams();const kind=detailKind(type);const {data}=useCmsDetail(kind,slug);const [applyStatus,setApplyStatus]=useState('');
 const fallbackTitle=(slug||type).split('-').map(x=>x[0]?.toUpperCase()+x.slice(1)).join(' ');const title=data?.title||fallbackTitle;
 const submitApplication=async(e:FormEvent<HTMLFormElement>)=>{e.preventDefault();const form=e.currentTarget;setApplyStatus('sending');const fd=new FormData(form);if(data?.id)fd.set('jobId',data.id);try{const r=await cmsFetch('/api/applications',{method:'POST',body:fd});if(!r.ok)throw new Error();form.reset();setApplyStatus('sent')}catch{setApplyStatus('error')}};

 const heroBody=data?.summary||data?.excerpt||(kind==='job'?stripHtml(data?.descriptionHtml).slice(0,260):'Built around a measurable outcome, explicit architecture and production discipline.');
 let articles:any[]=[];
 if(kind==='service')articles=[
  ['01 / THE OUTCOME',data?.outcome||data?.summary||'Technology should change what the business can do.',data?.bodyHtml,'CMS-managed service outcome and context.'],
  ['02 / CAPABILITY DETAILS','What we can deliver.',null,[...(data?.deliverables||[]),...(data?.technologies||[])].join(' · ')||'Deliverables, technologies, best-fit scenarios and implementation context.'],
  ['03 / RELATED WORK','Proof in production.',null,'Matching approved case studies appear dynamically when available.'],
  ['04 / COMMON QUESTIONS','Useful answers before a conversation.',data?.faqHtml as string|undefined,'Delivery considerations and common questions can be managed in the CMS.']
 ];
 if(kind==='project')articles=[
  ['01 / THE CHALLENGE','The challenge.',data?.challengeHtml,'Business context and constraints.'],
  ['02 / THE SYSTEM','The system.',data?.solutionHtml,data?.summary||'The solution and system boundary.'],
  ['03 / ARCHITECTURE & DELIVERY','Architecture & delivery.',data?.architectureHtml,'How the system was designed and shipped.'],
  ['04 / OUTCOME',data?.outcomeMetric?`${data.outcomeMetric} ${data.outcomeLabel||''}`:'The outcome.',data?.resultsHtml,'Production results and measurable change.']
 ];
 if(kind==='insight')articles=[['01 / ARTICLE',data?.title||title,data?.bodyHtml,data?.excerpt||'Published insight content.'],['02 / CONTEXT','About this perspective.',null,[data?.category,data?.author,data?.readMinutes?`${data.readMinutes} minute read`:null].filter(Boolean).join(' · ')]];
 if(kind==='job')articles=[['01 / ROLE','The role.',data?.descriptionHtml,'Published job description and role context.']];

 return <main className="inner-page">
 <section className="detail-hero"><div className="inner-meta"><span>XYNYSYS</span><span>{type.toUpperCase()}</span></div><h1>{title}</h1><p>{heroBody}</p><a className="inline-cta" href={kind==='job'?'#apply':'/book-call'}>{kind==='job'?'Apply for this role':'Discuss this capability'} <ArrowUpRight/></a></section>
 <section className="detail-body">
  {articles.map((a:any)=><article key={a[0]}><span>{a[0]}</span><div><h2>{a[1]}</h2>{htmlOrText(a[2],a[3])}</div></article>)}
  {kind==='job'&&<article id="apply"><span>02 / APPLY</span><div><h2>Apply to Xynysys.</h2><form className="lead-form" onSubmit={submitApplication}><label><span>Name</span><input required name="name"/></label><label><span>Email</span><input required type="email" name="email"/></label><label><span>Phone</span><input name="phone"/></label><label><span>LinkedIn</span><input name="linkedin"/></label><label className="lead-form-wide"><span>Portfolio / GitHub</span><input name="portfolio"/></label><label className="lead-form-wide"><span>Cover note</span><textarea name="coverNote" rows={4}/></label><label className="lead-form-wide"><span>Résumé</span><input type="file" name="resume" accept=".pdf,.doc,.docx"/></label><div className="lead-form-actions"><button type="submit" disabled={applyStatus==='sending'}>{applyStatus==='sending'?'Sending…':'Submit application'} <b>↗</b></button><span className={`form-status ${applyStatus}`}>{applyStatus==='sent'?'Application received.':applyStatus==='error'?'Unable to submit. Please try again.':''}</span></div></form></div></article>}
  {kind!=='job'&&<article className="detail-cta-panel"><span>05 / NEXT STEP</span><div><h2>Turn this into an operating advantage.</h2><a href="/book-call">Start a project <ArrowUpRight/></a></div></article>}
 </section>
 </main>
}

export function SystemBuilderPage(){
 const {siteContent}=useCms();const c=siteContent?.home?.builder||{};
 const fallback=[{q:'What should become easier in your business?',options:['Manual operations','Disconnected data','Customer experience','AI enablement']},{q:'Where does the friction show up most?',options:['Internal teams','Customer journey','Data & reporting','Infrastructure & delivery']},{q:'What matters most in the first release?',options:['Speed to value','Reliability','Automation','Scalability']}];
 const questions=(Array.isArray(c.questions)&&c.questions.length?c.questions.map((x:any)=>({q:x.q||x.title,options:x.options||[]})):fallback).slice(0,3);
 const [step,setStep]=useState(0);const [answers,setAnswers]=useState<string[]>([]);const choose=(value:string)=>{const next=[...answers];next[step]=value;setAnswers(next);if(step<questions.length-1)setStep(step+1)};const done=answers.length===questions.length&&answers.every(Boolean);const reset=()=>{setAnswers([]);setStep(0)};
 return <main className="inner-page system-builder-page"><section className="inner-hero"><div className="inner-meta"><span>XYNYSYS</span><span>SYSTEM BUILDER</span></div><h1>{c.pageTitle||'Start with the business.'}<br/>{c.pageAccent||'Shape the system.'}</h1><p>{c.pageBody||'Three focused questions create a practical first view of the problem, system boundary and first delivery priority.'}</p></section><section className="builder-page-tool functional-builder"><div className="builder-page-head"><span>DISCOVERY / {String(step+1).padStart(2,'0')}</span><span>{step+1} / {String(questions.length).padStart(2,'0')}</span></div>{!done?<><h2>{questions[step]?.q}</h2><div className="builder-page-options">{(questions[step]?.options||[]).map((x:string,i:number)=><button key={x} onClick={()=>choose(x)}><span>{String.fromCharCode(65+i)}</span>{x}<ChevronRight/></button>)}</div><div className="builder-answer-trail">{answers.map((a,i)=><button key={i} onClick={()=>setStep(i)}><span>0{i+1}</span>{a}</button>)}</div></>:<div className="builder-result"><span>INITIAL SYSTEM VIEW</span><h2>{c.resultTitle||'Your first system hypothesis.'}</h2><div className="builder-result-grid">{answers.map((a,i)=><div key={i}><small>{['PROBLEM','PRIMARY CONTEXT','FIRST PRIORITY'][i]}</small><strong>{a}</strong></div>)}</div><p>{c.disclaimer||'This is a directional starting point—not a technical recommendation. A proper discovery conversation validates constraints, risks and architecture.'}</p><div className="builder-result-actions"><a href="/book-call">Discuss this system ↗</a><button onClick={reset}>Start over</button></div></div>}</section></main>
}

type Slot={start:string;end:string;label:string};
function isoDate(d:Date){return d.toISOString().slice(0,10)}
function formatDateTime(v?:string){return v?new Date(v).toLocaleString(undefined,{dateStyle:'medium',timeStyle:'short'}):'—'}

export function BookCallPage(){
 const {siteContent}=useCms();const page=siteContent?.pages?.bookCall||{};const [query]=useSearchParams();const rescheduleToken=query.get('reschedule')||'';
 const [settings,setSettings]=useState<any>(null),[dates,setDates]=useState<Date[]>([]),[selectedDate,setSelectedDate]=useState(''),[slots,setSlots]=useState<Slot[]>([]),[slot,setSlot]=useState<Slot|null>(null),[status,setStatus]=useState(''),[existing,setExisting]=useState<any>(null);
 useEffect(()=>{cmsFetch('/api/booking/settings').then(r=>r.ok?r.json():null).then(s=>{if(!s)return;setSettings(s);const start=new Date(`${s.today}T12:00:00`);const arr=Array.from({length:14},(_,i)=>new Date(start.getTime()+i*86400000)).filter(d=>(s.workingDays||[]).includes(d.getDay())).slice(0,7);setDates(arr);if(arr[0])setSelectedDate(isoDate(arr[0]))})},[]);
 useEffect(()=>{if(rescheduleToken)cmsFetch(`/api/booking/manage/${encodeURIComponent(rescheduleToken)}`).then(r=>r.ok?r.json():null).then(setExisting)},[rescheduleToken]);
 useEffect(()=>{if(!selectedDate)return;const q=existing?.id?`&exclude=${encodeURIComponent(existing.id)}`:'';cmsFetch(`/api/booking/availability?date=${selectedDate}${q}`).then(r=>r.ok?r.json():{slots:[]}).then(x=>setSlots(x.slots||[]))},[selectedDate,existing?.id]);
 const submit=async(e:FormEvent<HTMLFormElement>)=>{e.preventDefault();if(!slot)return;setStatus('sending');const data=Object.fromEntries(new FormData(e.currentTarget).entries());try{const r=rescheduleToken?await cmsFetch(`/api/booking/manage/${encodeURIComponent(rescheduleToken)}`,{method:'PUT',body:JSON.stringify({start:slot.start})}):await cmsFetch('/api/booking',{method:'POST',body:JSON.stringify({...data,start:slot.start})});const j=await r.json().catch(()=>({}));if(!r.ok)throw new Error(j.error||'Unable to book');setStatus('sent')}catch(err:any){setStatus(err.message||'error')}};
 return <main className="inner-page"><section className="inner-hero"><div className="inner-meta"><span>XYNYSYS</span><span>BOOK A CALL</span></div><h1>{page.title||settings?.title||'Choose a time.'}<br/>{page.accent||settings?.titleAccent||'Bring the idea.'}</h1><p>{page.body||settings?.subtitle||'A focused 30-minute conversation to understand the problem and decide whether there is a useful next step.'}</p></section><section className="booking-layout"><div className="booking-facts"><div><span>01</span><strong>{settings?.durationMinutes||30} minutes</strong></div><div><span>02</span><strong>{settings?.hoursLabel||'9 AM–6 PM'}</strong></div><div><span>03</span><strong>Live availability</strong></div></div><div className="booking-shell"><div className="booking-head"><span>{selectedDate?new Date(`${selectedDate}T12:00:00`).toLocaleDateString(undefined,{month:'long',year:'numeric'}).toUpperCase():'AVAILABILITY'}</span><span>{settings?.timezone||'LOCAL'}</span></div><div className="booking-days">{dates.map(d=><button className={selectedDate===isoDate(d)?'active':''} key={isoDate(d)} onClick={()=>{setSelectedDate(isoDate(d));setSlot(null)}}><small>{d.toLocaleDateString(undefined,{weekday:'short'}).toUpperCase()}</small><strong>{d.getDate()}</strong></button>)}</div><div className="booking-times">{slots.length?slots.map(x=><button className={slot?.start===x.start?'active':''} key={x.start} onClick={()=>setSlot(x)}>{x.label}</button>):<span>No available times for this date.</span>}</div>{slot&&<form className="lead-form" onSubmit={submit}>{!rescheduleToken&&<><label><span>Name</span><input required name="name" defaultValue={existing?.name||''}/></label><label><span>Email</span><input required type="email" name="email" defaultValue={existing?.email||''}/></label><label><span>Phone</span><input required name="phone" defaultValue={existing?.phone||''}/></label><label><span>Company</span><input name="company"/></label><label className="lead-form-wide"><span>Notes</span><textarea name="notes" rows={3}/></label></>}<div className="lead-form-actions"><button type="submit" disabled={status==='sending'}>{status==='sending'?'Saving…':rescheduleToken?'Confirm new time':'Book this time'} <b>↗</b></button><span className={`form-status ${status==='sent'?'sent':''}`}>{status==='sent'?(rescheduleToken?'Booking rescheduled.':settings?.successMessage||'Your discovery call is booked.'):status&&status!=='sending'?status:''}</span></div></form>}</div></section></main>
}

export function ManageBookingPage(){
 const [query]=useSearchParams();const token=query.get('token')||'';const [booking,setBooking]=useState<any>(null);const [status,setStatus]=useState('');
 useEffect(()=>{if(token)cmsFetch(`/api/booking/manage/${encodeURIComponent(token)}`).then(r=>r.ok?r.json():null).then(setBooking)},[token]);
 const cancel=async()=>{if(!token||!confirm('Cancel this booking?'))return;setStatus('cancelling');const r=await cmsFetch(`/api/booking/manage/${encodeURIComponent(token)}`,{method:'DELETE'});if(r.ok){setStatus('cancelled');setBooking((x:any)=>x?{...x,status:'cancelled'}:x)}else setStatus('error')};
 return <main className="inner-page"><section className="inner-hero compact"><div className="inner-meta"><span>XYNYSYS</span><span>MANAGE BOOKING</span></div><h1>Your conversation,<br/>on your terms.</h1><p>Review the appointment, choose a new time or cancel securely.</p></section><section className="manage-card"><div><span>STATUS</span><strong>{booking?.status||(!token?'Missing token':'Loading…')}</strong></div><div><span>DATE / TIME</span><strong>{formatDateTime(booking?.start)}</strong></div><div><span>MEETING</span><strong>{booking?.meetingType||'Discovery call'}</strong></div><div className="manage-actions"><button disabled={!booking||booking.status==='cancelled'} onClick={()=>location.href=`/book-call?reschedule=${encodeURIComponent(token)}`}>Reschedule</button><button disabled={!booking||booking.status==='cancelled'||status==='cancelling'} onClick={cancel}>{status==='cancelling'?'Cancelling…':'Cancel booking'}</button></div></section></main>
}

const legalFallback:any={privacy:['Information We Collect','How We Use Information','Service Providers','Retention and Security','Your Choices','Contact'],terms:['Use of This Website','Services and Proposals','Intellectual Property','Third-Party Services','Limitation','Contact'],cookies:['Cookies and Similar Technologies','Essential Technologies','Analytics','Managing Cookies','Contact'],accessibility:['Our Commitment','Design and Development','Feedback']};
export function LegalPage({type}:{type:string}){const {siteContent}=useCms();const saved=siteContent?.legal?.[type];const sections=Array.isArray(saved?.sections)&&saved.sections.length?saved.sections:legalFallback[type].map((title:string)=>({title,body:'Production legal content can be populated from the CMS while this structure remains intact.'}));return <main className="inner-page"><section className="inner-hero compact"><div className="inner-meta"><span>LEGAL</span><span>XYNYSYS</span></div><h1>{saved?.title||type[0].toUpperCase()+type.slice(1)}</h1></section><section className="legal-list">{sections.map((x:any,i:number)=><article key={`${i}-${x.title}`}><span>{String(i+1).padStart(2,'0')}</span><div><h2>{x.title}</h2>{x.bodyHtml?<div dangerouslySetInnerHTML={{__html:x.bodyHtml}}/>:<p>{x.body}</p>}</div></article>)}</section></main>}

const errorCopy:Record<string,string>={'400':'Check the request and try again.','401':'Sign in or use an authorized link to continue.','403':'This route is not available with the current access level.','404':'The page may have moved, changed or never existed.','408':'The connection took too long. Try the request again.','429':'Please wait a moment before trying again.','500':'An unexpected server error interrupted the request.','502':'A connected service returned an invalid response.','503':'The service is temporarily unavailable. Please try again shortly.'};
export function ErrorPage({code,title}:{code:string,title:string}){return <main className="error-page error-page-v234"><div className="error-page-grid"><div className="error-page-meta"><span>XYNYSYS / ERROR</span><span>{code}</span></div><div className="error-page-code">{code}</div><div className="error-page-copy"><h1>{title}</h1><p>{errorCopy[code]||'The requested experience could not be loaded.'}</p><div className="error-page-actions"><a href="/">Return home <ArrowUpRight/></a><a href="/book-call">Contact Xynysys <ArrowUpRight/></a></div></div></div></main>}
