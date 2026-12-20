'use client';
import {usePathname} from 'next/navigation';
import {AttributionConsent} from './attribution-consent';
import {FunnelHeader} from './funnel-controls';
import {MotionMain} from './motion-main';
import {business,officialChannels} from '@/lib/business';
import './kakao-contact.css';
export function SiteShell({children}:{children:React.ReactNode}){
 const path=usePathname();
 if(/^\/admin\/?$/.test(path))return <main id="main" className="admin-main">{children}</main>;
 return <>
   <FunnelHeader/>
   <MotionMain key={path}>{children}</MotionMain>
   <footer className="fn-footer">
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
     <small>{business.name} · 대표 {business.representative} · 사업자등록번호 {business.registration}<br/>{business.address} · {business.email}</small>
   </footer>
   <a className="osmu-kakao" href={officialChannels.kakao+'/chat'} target="_blank" rel="noopener noreferrer"
      aria-label="오스무 스튜디오 카카오톡 상담 (새 창)" title="카카오톡으로 바로 상담하기">
     <svg viewBox="0 0 36 34" width="32" height="32" aria-hidden="true" focusable="false">
       <path fill="currentColor" d="M18 2C8.6 2 1 7.9 1 15.2c0 4.6 3 8.7 7.6 11L7 31.6c-.2.8.4 1.1 1 .7l6.7-4.2q1.6.3 3.3.3c9.4 0 17-5.9 17-13.2S27.4 2 18 2Z"/>
       <text x="18" y="18.6" fontFamily="Arial,sans-serif" fontWeight="900" fontSize="9.2" letterSpacing="-.4" textAnchor="middle" fill="#fee500">TALK</text>
     </svg>
     <span>카카오톡 상담</span>
   </a>
   <AttributionConsent/>
 </>
}
