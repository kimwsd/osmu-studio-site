import {LinkArrow} from './link-arrow';
import {searchIntents} from '@/lib/search-intents';

export function DecisionAnswer({path}:{path:string}){
 const entry=searchIntents[path];
 if(!entry)return null;
 const [topic,question,answer,href,label]=entry;
 return <section className="decision-answer" id="decision-guide" aria-labelledby="decision-title">
  <div>
   <span>{topic}</span>
   <h2 id="decision-title">{question}</h2>
  </div>
  <div>
   <p>{answer}</p>
   <a href={href}>{label} <span aria-hidden="true"><LinkArrow/></span></a>
   {path==='/'&&<a href="/cheonan/">천안 기업의 마케팅 대행사 선택 기준 <LinkArrow/></a>}
  </div>
 </section>;
}
