'use client';

import {useEffect, useRef, useState} from 'react';
import s from './marketing-paths.module.css';

export function Reveal(){
  const marker=useRef<HTMLSpanElement>(null);
  useEffect(()=>{
    function followLegacyLink(){
      const legacy=document.getElementById(location.hash.slice(1));
      if(legacy instanceof HTMLAnchorElement&&legacy.matches('#by-industry a'))location.replace(legacy.href);
    }
    followLegacyLink();
    window.addEventListener('hashchange',followLegacyLink);
    return ()=>window.removeEventListener('hashchange',followLegacyLink);
  },[]);
  useEffect(()=>{
    const root=marker.current?.parentElement;
    if(!root||!('IntersectionObserver' in window))return;
    const observer=new IntersectionObserver(entries=>{
      for(const entry of entries)if(entry.isIntersecting){
        entry.target.setAttribute('data-arrived','');
        observer.unobserve(entry.target);
      }
    },{threshold:0.1});
    root.querySelectorAll('[data-enter]').forEach(el=>observer.observe(el));
    return ()=>observer.disconnect();
  },[]);
  return <span ref={marker} hidden/>;
}

export function Trend({label,counts}:{label:string;counts:number[][]}){
  const [active,setActive]=useState(5);
  const points=counts.map(([a,b],i)=>({rate:Math.round(a/b*1000)/10,x:52+104*i,y:193-168*a/b}));
  const point=points[active];
  return <div className={s.graph}>
    <svg viewBox="0 0 610 232" role="img" aria-label={label+' 주별 추이. '+points.map((p,i)=>(i+1)+'주 '+p.rate+'%').join(', ')}>
      {[0,25,50,75,100].map(v=><g key={v} transform={'translate(0,'+(193-1.68*v)+')'}>
        <path d="M48 0H598" stroke="#ddd"/><text x="41" y="6" textAnchor="end">{v}</text>
      </g>)}
      <polyline className={s.trace} points={points.map(p=>p.x+','+p.y).join(' ')} pathLength="1" fill="none" stroke="#3359e8" strokeWidth="3"/>
      <path d={'M'+point.x+' '+point.y+'V193'} stroke="#284bc2" strokeDasharray="4 5"/>
      {points.map(({x,y},i)=><g key={i}>
        <circle cx={x} cy={y} r={i===active?8:4} stroke="#3359e8" strokeWidth="3" fill={i===active?'#3359e8':'white'}/>
        <text x={x} y="222" textAnchor="middle">{i+1}주</text>
      </g>)}
    </svg>
    <input type="range" min="1" max="6" value={active+1} aria-label={label+' 확인할 주차'} aria-valuetext={(active+1)+'주 '+point.rate+'%'} onChange={e=>setActive(+e.target.value-1)}
      onPointerMove={e=>{if(e.pointerType==='mouse'){const r=e.currentTarget.getBoundingClientRect();setActive(Math.max(0,Math.min(5,Math.round((e.clientX-r.left)/r.width*5))))}}}/>
    <div>{active+1}주 · {counts[active][0]} / {counts[active][1]}건 <b>{point.rate}%</b></div>
  </div>
}
