'use client';
import {positioning} from '@/lib/specialties';
import {usePathname} from 'next/navigation';
import {AttributionConsent} from './attribution-consent';
import {ChecklistButton,DeckButton,FunnelHeader} from './funnel-controls';
import {PlatformBand} from './platform-band';
import {ConsultationWidget} from './consultation-links';
import {MotionMain} from './motion-main';
import {business,officialChannels} from '@/lib/business';
const headings:Record<string,string>={
 cheonan:'Cheonan',services:'AEO / SEO / GEO',solutions:'Solutions',insights:'Insights',work:'Works',contact:'Start your project',about:'About',tools:'Tools',resources:'Resources',pricing:'Pricing',process:'Process',faq:'FAQ','free-audit':'Audit',privacy:'Privacy',terms:'Terms'
};
export function SiteShell({children}:{children:React.ReactNode}){
 const path=usePathname();
 if(/^\/admin\/?$/.test(path))return <main id="main" className="admin-main">{children}</main>;
 const home=path==='/';
 const [group,detail]=path.split('/').filter(Boolean);
 const index=!detail||detail==='category';
 const searchTitle=group==='services'&&['aeo','seo','geo'].includes(detail)?detail.toUpperCase():undefined;
 const title=index?headings[group]:searchTitle??({tools:'Tools',guides:'Guides',privacy:'Privacy'} as Record<string,string>)[group];
 return <>
   {home&&<a className="os-skip" href="#studio">회사 소개와 무료 진단으로 건너뛰기</a>}
   {!home&&<a className="os-skip" href="#main">본문으로 건너뛰기</a>}
   <FunnelHeader/>
   <ConsultationWidget key={path}/>
   <MotionMain key={path}>{home?children:<div className="os-inner" data-group={group} data-index={index&&title?'true':undefined}>
     {title&&<div className="os-mast os-display" lang="en" aria-hidden="true"><span>{title}</span></div>}
     {children}
   </div>}</MotionMain>
   {!home&&<PlatformBand/>}
   <footer className="os-footer">
     <address><strong>{business.name} ({business.englishName})</strong><br/>{positioning}<br/>{business.address}<br/><a href={'mailto:'+business.email}>{business.email}</a><br/><a href={officialChannels.place}>네이버 플레이스 · 위치 확인</a></address>
     <img src="/logo.svg" alt="오스무스튜디오" width="180" height="30"/>
     <nav aria-label="주요 페이지">
       <a href="/about/">회사소개</a>
       <a href="/services/">서비스</a>
       <a href="/insights/">인사이트</a>
       <a href="/tools/">무료도구</a>
       <a href="/solutions/">솔루션</a>
       <a href="/work/">작업 사례</a>
       <a rel="nosublink" href="/services/aeo/">AEO 답변 개선</a>
       <a rel="nosublink" href="/services/seo/">SEO 검색 최적화</a>
       <a rel="nosublink" href="/services/geo/">GEO 출처 분석</a>
       <a rel="nosublink" href="/services/3eo/">3EO 통합 진단</a>
       <a rel="nosublink" href="/process/">진행 과정</a>
       <a rel="nosublink" href="/pricing/">비용 안내</a>
       <a rel="nosublink" href="/resources/">자료실</a>
       <a rel="nosublink" href="/faq/">자주 묻는 질문</a>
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
 </>
}
