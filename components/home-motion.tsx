'use client';

import {useEffect, useRef, useState, type ReactNode} from 'react';
import {makeFragments, paintFragments} from './search-fragments';

const clamp=(n:number)=>Math.min(1,Math.max(0,n));

export function StudioFilm({poster}:{poster:string}){
  const video=useRef<HTMLVideoElement>(null);
  const [playing,setPlaying]=useState(false);
  useEffect(()=>{
    const film=video.current!;
    const observer=new IntersectionObserver(([entry])=>{if(!entry.isIntersecting)film.pause()});
    observer.observe(film);
    return ()=>observer.disconnect();
  },[]);
  return <>
    <video ref={video} aria-hidden="true" muted playsInline poster={poster} preload="none"
      src="/funnel-media/columns-1080.mp4" onPlay={()=>setPlaying(true)} onPause={()=>setPlaying(false)}/>
    <button className="os-film" type="button" onClick={()=>playing?video.current?.pause():video.current?.play()}>
      {playing?'배경 영상 정지':'배경 영상 재생'}
    </button>
  </>;
}

// A finite, scroll-driven particle field. Nothing runs while the page is idle.
export function SearchOrbit(){
  const canvas=useRef<HTMLCanvasElement>(null);
  useEffect(()=>{
    const el=canvas.current;
    const ctx=el?.getContext('2d');
    if(!el||!ctx)return;
    const reduce=matchMedia('(prefers-reduced-motion: reduce)');
    const layers=makeFragments();
    let frame=0;
    const draw=()=>{
      frame=0;
      const {width:w,height:h,top}=el.getBoundingClientRect();
      if(!w||!h||top>innerHeight||top+h<0)return;
      const dpr=Math.min(devicePixelRatio,1.5);
      if(el.width!==Math.round(w*dpr)||el.height!==Math.round(h*dpr)){
        el.width=Math.round(w*dpr);el.height=Math.round(h*dpr);
      }
      const c=ctx;
      c.setTransform(dpr,0,0,dpr,0,0);
      c.clearRect(0,0,w,h);
      const p=reduce.matches ? .52 : clamp((innerHeight-top)/(innerHeight+h));
      const spread=reduce.matches?0:Math.pow(Math.abs(p-.52)*2,4);
      c.translate(w*.5,h*.5);
      paintFragments(c,layers,Math.min(w,h)*.385,p,spread);
      c.globalAlpha=1;
    };
    const queue=()=>{if(!frame)frame=requestAnimationFrame(draw)};
    const scroll=()=>{if(!reduce.matches)queue()};
    const visible=new IntersectionObserver(queue);visible.observe(el);
    const resize=new ResizeObserver(queue);resize.observe(el);
    window.addEventListener('scroll',scroll,{passive:true});
    reduce.addEventListener('change',queue);
    queue();
    return ()=>{visible.disconnect();resize.disconnect();cancelAnimationFrame(frame);window.removeEventListener('scroll',scroll);reduce.removeEventListener('change',queue)};
  },[]);
  return <canvas ref={canvas} aria-hidden="true"/>;
}

export function WorkRail({children}:{children:ReactNode}){
  const rail=useRef<HTMLElement>(null);
  useEffect(()=>{
    const section=rail.current!;
    const viewport=section.firstElementChild as HTMLElement;
    const strip=viewport.firstElementChild as HTMLElement;
    const media=matchMedia('(prefers-reduced-motion: no-preference) and (min-height: 500px)');
    let frame=0;
    function update(){
      frame=0;
      const travel=section.offsetHeight-viewport.offsetHeight;
      const delta=strip.scrollWidth-viewport.clientWidth;
      const y=section.getBoundingClientRect().top;
      const active=media.matches && travel>0 && delta>0;
      strip.style.transform=active?'translate3d('+(-delta*clamp(-y/travel))+'px,0,0)':'';
    }
    function queue(){if(!frame)frame=requestAnimationFrame(update)}
    // Keep tab navigation aligned with the vertical scroll position.
    function reveal(e:FocusEvent){
      if(!media.matches||!(e.target instanceof HTMLElement)||!e.target.matches(':focus-visible'))return;
      const item=e.target.closest('a');
      const delta=strip.scrollWidth-viewport.clientWidth;
      if(!item||delta<=0)return;
      const ratio=clamp((item.offsetLeft+(item.offsetWidth-viewport.clientWidth)/2)/delta);
      window.scrollTo({top:scrollY+section.getBoundingClientRect().top+ratio*(section.offsetHeight-viewport.offsetHeight),behavior:'instant'});
      update();
    }
    section.dataset.enhanced='';
    const resize=new ResizeObserver(queue);resize.observe(viewport);resize.observe(strip);
    window.addEventListener('scroll',queue,{passive:true});
    section.addEventListener('focusin',reveal);
    media.addEventListener('change',queue);
    queue();
    return ()=>{delete section.dataset.enhanced;resize.disconnect();cancelAnimationFrame(frame);window.removeEventListener('scroll',queue);section.removeEventListener('focusin',reveal);media.removeEventListener('change',queue)};
  },[]);
  return <section ref={rail} className="os-rail" aria-label="업종별 작업 사례">
    <div><div className="os-strip">{children}</div></div>
  </section>;
}
