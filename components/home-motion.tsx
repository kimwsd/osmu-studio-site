'use client';

import {useEffect, useRef, useState, type ReactNode} from 'react';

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
    // Sample simplified coastlines once, then rotate the orthographic projection on scroll.
    const land=new Path2D(
      'M-10 36L-9 44L5 47L-5 57L6 54L22 71L40 65L62 69L80 72L106 77L130 71L160 68L179 65L163 59L156 50L155 60L135 55L141 46L131 42L129 34L126 38L120 37L123 30L113 21L106 20L109 12L105 9L100 16L104 2L95 16L89 22L80 7L73 19L67 25L57 27L59 20L46 13L35 31L30 40L17 46L15 38L9 44Z '+
      'M-17 15L-8 31L10 37L33 31L43 12L51 12L42 -3L40 -16L31 -31L18 -35L11 -16L9 4L-7 4Z '+
      'M112 -22L123 -14L133 -12L139 -18L143 -10L154 -27L149 -37L134 -32L115 -35Z '+
      'M130 32L141 41L145 45L141 35ZM95 5L107 -5L113 -7L105 -8ZM109 1L119 7L117 -5L111 -3ZM121 18L126 8L123 7ZM132 -2L151 -6L147 -10L137 -7Z '+
      'M-166 65L-130 71L-90 73L-56 50L-81 31L-95 17L-79 8L-112 24L-125 50ZM-80 8L-62 10L-35 -7L-57 -37L-70 -55L-78 -13Z');
    const rad=Math.PI/180;
    const dots:{lon:number;y:number;ring:number;solid:boolean}[]=[];
    for(let lat=-70;lat<=82;lat+=1.32){
      const ring=Math.cos(lat*rad),y=Math.sin(lat*rad);
      for(let lon=-180;lon<180;lon+=1.32/ring){
        dots.push({lon:lon*rad,y,ring,solid:ctx.isPointInPath(land,lon,lat)});
      }
    }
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
      const r=Math.min(w,h)*.385, rotation=1.94+(p-.52)*2;
      c.translate(w*.5,h*.5);
      c.fillStyle='white';
      for(let i=0;i<dots.length;i++){
        const {lon,y,ring,solid}=dots[i],a=lon-rotation,z=ring*Math.cos(a),depth=z*.94+y*.342;
        if(depth<0)continue;
        const distance=r*(1+spread*(1+3*Math.sin(i*23)**2));
        const size=Math.max(.85,r*.01)*(solid?2.07:.5);
        c.globalAlpha=solid ? .78+.22*depth:.07+.1*depth;
        c.fillRect(ring*Math.sin(a)*distance,(z*.342-y*.94)*distance,size,size);
      }
      c.strokeStyle=c.fillStyle='#ff3434';
      c.globalAlpha=clamp(1-spread*8);
      const project=(lon:number,lat:number)=>{
        const a=lon*rad-rotation,ring=Math.cos(lat*rad);
        return [r*ring*Math.sin(a),r*(ring*Math.cos(a)*.342-Math.sin(lat*rad)*.94)];
      };
      const [x,y]=project(127,37);
      for(const [lon,lat] of [[139,35],[121,25],[127,37]]){
        const [u,v]=project(lon,lat);
        if(x!==u){
          c.lineWidth=2;c.beginPath();c.moveTo(x,y);
          c.quadraticCurveTo((x+u)*.5+r*.14,(y+v)*.5-r*.21,u,v);c.stroke();
        }
        c.save();c.globalAlpha*=.25;c.beginPath();c.arc(u,v,Math.max(9,r*.062),0,Math.PI*2);c.fill();c.restore();
        c.beginPath();c.arc(u,v,Math.max(4,r*.026),0,Math.PI*2);c.fill();
      }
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
