'use client';
import {useState} from 'react';
import type {Article} from '@/lib/content';
type Card=Pick<Article,'slug'|'category'|'title'|'cover'|'summary'|'date'>;
export function InsightCards({items,compact=false}:{items:Card[];compact?:boolean}){
 const [filter,setFilter]=useState('전체');
 return <>{!compact&&<div className="fn-tabs">{['전체',...new Set(items.map(a=>a.category))].map(c=><button key={c} aria-pressed={filter===c} onClick={()=>setFilter(c)}>{c} {c==='전체'?items.length:items.filter(a=>a.category===c).length}</button>)}</div>}<div className="fn-grid">{items.filter(a=>filter==='전체'||a.category===filter).map(a=><a className="fn-card fn-story" href={'/insights/'+a.slug+'/'} key={a.slug}>{a.cover&&<img src={a.cover} alt="" loading="lazy" width="480" height="270"/>}<small>{a.category} · {a.date.slice(0,10)}</small><h3>{a.title}</h3></a>)}</div></>
}
