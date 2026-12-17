'use client';
import {usePathname} from 'next/navigation';
import {AttributionConsent} from './attribution-consent';
import {FunnelHeader} from './funnel-controls';
import {MotionMain} from './motion-main';
import {business} from '@/lib/business';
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
   <AttributionConsent/>
 </>
}
