'use client';
import {useEffect,useRef} from 'react';

export function ContactFilm(){
  const video=useRef<HTMLVideoElement>(null);
  useEffect(()=>{
    const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
    function sync(){if(motion.matches)video.current?.pause();else void video.current?.play().catch(()=>{});}
    sync();motion.addEventListener('change',sync);
    return ()=>motion.removeEventListener('change',sync);
  },[]);
  return <video ref={video} muted loop playsInline controls preload="metadata" aria-label="OSMU STUDIO 브랜드 영상" poster="/assets/osmu-original/studio/toolkit/columns-cover.webp">
    <source src="/assets/osmu-original/studio/toolkit/columns-1920.mp4" media="(min-width:1100px)" type="video/mp4"/>
    <source src="/assets/osmu-original/studio/toolkit/columns-1080.mp4" type="video/mp4"/>
  </video>;
}
