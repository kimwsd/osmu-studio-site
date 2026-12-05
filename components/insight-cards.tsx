import {insightCategories} from '@/lib/published-pages';
import type {Article} from '@/lib/content';
type Card=Pick<Article,'slug'|'category'|'title'|'cover'|'summary'|'date'>;
export function InsightCards({items,compact=false,filter='전체'}:{items:Card[];compact?:boolean;filter?:string}){
 return <>{!compact&&<nav className="fn-tabs" aria-label="인사이트 카테고리">{[['','전체'],...insightCategories].map(([slug,name])=><a key={name} href={slug?'/insights/category/'+slug+'/':'/insights/'} aria-current={filter===name?'page':undefined}>{name} {slug?items.filter(a=>a.category===name).length:items.length}</a>)}</nav>}<div className="fn-grid">{items.filter(a=>filter==='전체'||a.category===filter).map(a=><a className="fn-card fn-story" href={'/insights/'+a.slug+'/'} key={a.slug}>{a.cover&&<img src={a.cover} alt="" loading="lazy" width="480" height="270"/>}<small>{a.category} · {a.date.slice(0,10)}</small><h3>{a.title}</h3></a>)}</div></>
}
