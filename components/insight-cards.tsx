import {ViewCount,NewInsight} from './insight-stats';
import stats from './insight-stats.module.css';
import {insightCategories} from '@/lib/published-pages';
import {insightThumb} from '@/lib/insight-cards';
import type {Article} from '@/lib/content';
type Card=Pick<Article,'slug'|'category'|'title'|'cover'|'coverAlt'|'summary'|'date'>;
export function InsightCards({items,compact=false,filter='전체'}:{items:Card[];compact?:boolean;filter?:string}){
 const Heading=compact?'h3':'h2';
 return <>
  {!compact&&<nav className="fn-tabs" aria-label="인사이트 카테고리">
   {[['','전체'],...insightCategories].map(([slug,name])=>
    <a key={name} href={slug?'/insights/category/'+slug+'/':'/insights/'} aria-current={filter===name?'page':undefined}>
     {name} {slug?items.filter(a=>a.category===name).length:items.length}
    </a>)}
  </nav>}
  <div className="fn-grid" id={compact?undefined:"insight-cards"}>
   {items.filter(a=>filter==='전체'||a.category===filter).map((a,index)=>{
    const date=a.date.slice(0,10);
    return <a className="fn-card fn-story" href={'/insights/'+a.slug+'/'} key={a.slug}>
     <img src={insightThumb(a.slug,a.cover)} alt={a.title+" 표지"} loading={!compact&&index===0?"eager":"lazy"} decoding="async" width="736" height="920"/>
     <small className={stats.meta}><span>{a.category}</span><time dateTime={date}>{compact?date.replaceAll('-','.'):date}</time><ViewCount slug={a.slug}/></small>
     <Heading>{a.title}<NewInsight date={a.date}/></Heading>
     {!compact&&a.summary&&<p className="story-summary">{a.summary}</p>}
    </a>;
   })}
  </div>
 </>;
}
