import {insightCategories} from '@/lib/published-pages';
import type {Article} from '@/lib/content';
type Card=Pick<Article,'slug'|'category'|'title'|'cover'|'summary'|'date'>;
export function InsightCards({items,compact=false,filter='전체'}:{items:Card[];compact?:boolean;filter?:string}){
 return <>{!compact&&<nav className="fn-tabs" aria-label="인사이트 카테고리">{[['','전체'],...insightCategories].map(([slug,name])=><a key={name} href={slug?'/insights/category/'+slug+'/':'/insights/'} aria-current={filter===name?'page':undefined}>{name} {slug?items.filter(a=>a.category===name).length:items.length}</a>)}</nav>}<div className="fn-grid">{items.filter(a=>filter==='전체'||a.category===filter).map(a=><a className="fn-card fn-story" href={'/insights/'+a.slug+'/'} key={a.slug}>{a.cover&&<img src={a.cover} alt="" loading="lazy" width="480" height="270"/>}<small>{a.category} · {a.date.slice(0,10)}</small>{compact?<h3>{a.title}</h3>:<h2 style={{fontSize:'inherit',lineHeight:1.45,margin:'0.5em 0'}}>{a.title}</h2>}{compact&&a.slug==='skincare-refill-price-ai-report'&&<p>2026년 11월 30일 키엘 공식몰 표시가를 세트의 대표 용량으로 나눴습니다. 10mL당 125mL 세트는 5,700원, 150mL 리필 세트는 4,750원으로 리필이 950원 저렴했습니다.</p>}</a>)}</div></>
}
