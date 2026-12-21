'use client';
import {useEffect,useRef} from 'react';
import {usePathname} from 'next/navigation';
import {AttributionConsent} from './attribution-consent';
import {ChecklistButton,DeckButton,FunnelHeader} from './funnel-controls';
import {PlatformBand} from './platform-band';
import {MotionMain} from './motion-main';
import {business,officialChannels} from '@/lib/business';
const headings:Record<string,string>={
 cheonan:'Cheonan',services:'Service',solutions:'Solutions',insights:'Insights',work:'Works',contact:'Start your project',about:'About',tools:'Tools',resources:'Resources',pricing:'Pricing',process:'Process',faq:'FAQ','free-audit':'Audit',privacy:'Privacy',terms:'Terms'
};
export function SiteShell({children}:{children:React.ReactNode}){
 const path=usePathname();
 const footer=useRef<HTMLElement>(null);
 useEffect(()=>{
   const element=footer.current;
   if(!element||path==='/'||!('IntersectionObserver' in window))return;
   const observer=new IntersectionObserver(([entry])=>element.toggleAttribute('data-visible',entry.isIntersecting));
   observer.observe(element);
   return ()=>{observer.disconnect();element.removeAttribute('data-visible')};
 },[path]);
 if(/^\/admin\/?$/.test(path))return <main id="main" className="admin-main">{children}</main>;
 const home=path==='/';
 const [group,detail]=path.split('/').filter(Boolean);
 const index=!detail||detail==='category';
 const searchTitle=group==='services'&&['aeo','geo'].includes(detail)?detail.toUpperCase():undefined;
 const title=index?headings[group]:searchTitle??({tools:'Tools',work:'Works',guides:'Guides',privacy:'Privacy'} as Record<string,string>)[group];
 const contact=group==='contact';
 return <>
   {home&&<a className="os-skip" href="#studio">회사 소개와 무료 진단으로 건너뛰기</a>}
   {!home&&<a className="os-skip" href="#main">본문으로 건너뛰기</a>}
   <FunnelHeader/>
   <MotionMain key={path}>{home?children:<div className="os-inner" data-group={group} data-index={index&&title?'true':undefined}>
     {title&&<div className="os-mast os-display" lang="en" aria-hidden="true"><span>{title}</span></div>}
     {children}
   </div>}</MotionMain>
   {!home&&<PlatformBand/>}
   <footer ref={footer} className="os-footer">
     <address><strong>{business.name}</strong><br/>{business.address}<br/><a href={'mailto:'+business.email}>{business.email}</a></address>
     <img src="/logo.svg" alt="오스무스튜디오" width="180" height="30"/>
     <nav aria-label="주요 페이지">
       <a href="/about/">회사소개</a>
       <a href="/services/">서비스</a>
       <a href="/services/3eo/">SEO·AEO·GEO</a>
       <a href="/process/">진행 과정</a>
       <a href="/pricing/">비용 안내</a>
       <a href="/insights/">인사이트</a>
       <a href="/tools/">무료도구</a>
       <a href="/resources/">자료실</a>
     </nav>
     <div><a href="/contact/">문의하기</a><a href="/privacy/">개인정보처리방침</a><a href="/terms/">이용 안내</a></div>
     <div className="os-social">
       <a aria-label="인스타그램" href={officialChannels.instagram}><img src="/instagram.svg" width="21" height="21" alt=""/></a>
       <a aria-label="네이버 블로그" href={officialChannels.naver}><img src="/funnel-media/platforms/marks/naver.png" width="22" height="22" alt=""/></a>
       <DeckButton>서비스 소개서 ↓</DeckButton>
     </div>
     {!home&&<ChecklistButton/>}
     <AttributionConsent/>
     <small>{business.name} · 대표 {business.representative} · 사업자등록번호 {business.registration}</small>
   </footer>
   <a className="os-contact" href={contact?"#project-brief":"/contact/"}>CONTACT US <span aria-hidden="true">↗</span></a>
   <a className="osmu-kakao" href={officialChannels.kakao+'/chat'} target="_blank" rel="noopener noreferrer"
      aria-label="오스무 스튜디오 카카오톡 상담 (새 창)" title="카카오톡으로 바로 상담하기">
     <svg viewBox="0 0 36 34" width="32" height="32" aria-hidden="true" focusable="false">
       <path fill="currentColor" d="M18 2C8.6 2 1 7.9 1 15.2c0 4.6 3 8.7 7.6 11L7 31.6c-.2.8.4 1.1 1 .7l6.7-4.2q1.6.3 3.3.3c9.4 0 17-5.9 17-13.2S27.4 2 18 2Z"/>
       <text x="18" y="18.6" fontFamily="Arial,sans-serif" fontWeight="900" fontSize="9.2" letterSpacing="-.4" textAnchor="middle" fill="#fee500">TALK</text>
     </svg>
     <span>카카오톡 상담</span>
   </a>
 </>
}
