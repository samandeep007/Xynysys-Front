export function SectionTitle({kicker,title,body}:{kicker:string,title:string,body?:string}){
 return <div className="section-title">
  <div className="kicker">{kicker}</div>
  <h2 dangerouslySetInnerHTML={{__html:title}} />
  {body&&<p>{body}</p>}
 </div>
}
