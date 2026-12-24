'use client';

import {useEffect,useState} from 'react';
import {isNewInsight,publishedAt} from '@/lib/insight-freshness';
import s from './insight-stats.module.css';

let pending:Promise<void>|undefined;
const totals=new Map<string,number>();
const listeners=new Set<()=>void>();

function update(counts:Record<string,number>){
  for(const [slug,count] of Object.entries(counts)){
    if(Number.isSafeInteger(count)&&count>=0)totals.set(slug,Math.max(totals.get(slug)??0,count));
  }
  listeners.forEach(refresh=>refresh());
}

// Share one request across the list, article and sidebar.
function load(){
  if(pending)return;
  pending=fetch('/api/insight-views/',{credentials:'omit',referrerPolicy:'no-referrer'})
    .then(async response=>{if(response.ok)update(await response.json())})
    .catch(()=>{}).finally(()=>{pending=undefined});
}

function recorded(event:Event){
  const {slug,views}=(event as CustomEvent).detail;
  update({[slug]:views});
}

export function ViewCount({slug}:{slug:string}){
  const [count,setCount]=useState<number>();
  useEffect(()=>{
    const refresh=()=>setCount(totals.get(slug));
    refresh();
    listeners.add(refresh);
    window.addEventListener('osmu-insight-view',recorded);
    load();
    return ()=>{
      listeners.delete(refresh);
      if(!listeners.size)window.removeEventListener('osmu-insight-view',recorded);
    };
  },[slug]);
  return count===undefined||count<=100?null:<b className={s.count} title="분석에 동의한 방문자의 집계 시작 이후 누적 조회수">조회 {count.toLocaleString('ko-KR')}</b>;
}

export function NewInsight({date}:{date:string}){
  const [fresh,setFresh]=useState(false);
  useEffect(()=>{
    const start=publishedAt(date);
    let timer:number|undefined;
    const refresh=()=>{
      window.clearTimeout(timer);
      const now=Date.now();
      setFresh(isNewInsight(date,now));
      const remaining=(now<start?start:start+86400000)-now;
      if(remaining>0)timer=window.setTimeout(refresh,Math.min(remaining,2147483647));
    };
    refresh();
    document.addEventListener('visibilitychange',refresh);
    return ()=>{
      window.clearTimeout(timer);
      document.removeEventListener('visibilitychange',refresh);
    };
  },[date]);
  return fresh?<span className={s.badge} role="img" aria-label="새 글" title="발행 후 24시간 이내">N</span>:null;
}
