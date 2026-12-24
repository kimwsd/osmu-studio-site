import { ChartNoAxesCombined, PanelsTopLeft, Search, Megaphone, ArrowUpRight } from 'lucide-react';
import {business} from '@/lib/business';
import './studio-organization.css';

const functions = [
 {title:'검색·AI 전략', Icon:Search, tasks:['고객 검색어와 질문 분석','SEO·AEO·GEO 진단','AI 답변과 인용 출처 비교'], href:'/services/3eo/'},
 {title:'콘텐츠·웹 제작', Icon:PanelsTopLeft, tasks:['서비스 소개와 FAQ 작성','홈페이지 기획·제작','예약·견적 신청 화면 개선'], href:'/services/website/'},
 {title:'광고 운영', Icon:Megaphone, tasks:['채널별 광고 계획 수립','광고 문구와 소재 비교','광고와 방문 페이지 연결'], href:'/services/performance/'},
 {title:'데이터 분석', Icon:ChartNoAxesCombined, tasks:['GA4·GTM 측정 설계','클릭과 실제 접수 기록 대조','개선 전후 성과 분석'], href:'/services/analytics/'}
];

export function StudioOrganization(){
 return <section id="organization" aria-labelledby="organization-title">
  <h2 id="organization-title">오스무 스튜디오 조직도</h2>
  <p>업종과 프로젝트 목표에 따라 필요한 업무를 연결합니다.</p>
  <div className="org-tree">
   <div className="org-root">
    <img src="/favicon-logo-192.png" width="54" height="54" alt=""/>
    <div><strong>{business.englishName}</strong><span>대표 {business.representative}</span></div>
   </div>
   <ul aria-label="업무 분야">
    {functions.map(({title,Icon,tasks,href})=><li key={title}>
     <h3><a href={href}><Icon size={22} aria-hidden="true"/>{title}<ArrowUpRight size={17} aria-hidden="true"/></a></h3>
     <ul>{tasks.map(task=><li key={task}>{task}</li>)}</ul>
    </li>)}
   </ul>
  </div>
 </section>
}
