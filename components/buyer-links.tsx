import {insightCategories} from '@/lib/published-pages';
import {articles} from '@/lib/content';
import styles from './buyer-links.module.css';

const routes:Record<string,[string,string,string,string]>={
 seo:['검색 결과에 페이지가 없어요','/tools/audit/','홈페이지 수집 설정 검사','/services/seo/'],
 'aeo-geo':['AI 답변에 다른 업체만 나와요','/insights/naver-briefing-source-overlap/','실제 검색 결과와 AI 출처 비교','/services/geo/'],
 website:['방문은 늘었는데 문의가 없어요','/solutions/inquiry-path/','문의 화면에서 막히는 단계 찾기','/services/website/'],
 content:['고객이 같은 질문을 반복해요','/insights/search-to-content-casebook/','질문을 콘텐츠로 바꾼 예시 보기','/services/content/'],
 performance:['광고를 계속해도 이익이 날까요?','/tools/break-even-roas/','손익분기점 계산','/services/performance/'],
 analytics:['어떤 광고가 계약으로 이어졌나요?','/tools/utm-builder/','유입 링크 구분하기','/services/analytics/']
};
const problems:Record<string,[string,string]>={
 seo:['/solutions/brand-check/','브랜드 검색 결과 점검하기'],
 'aeo-geo':['/solutions/query-map/','고객 질문과 답변 페이지 연결하기'],
 website:['/solutions/inquiry-path/','문의 양식에서 이탈하는 단계 찾기'],
 content:['/solutions/inquiry-ai/','반복 문의와 답변 관리 방법 보기'],
 performance:['/solutions/ad-leads/','광고비와 유효 문의 대조하기'],
 analytics:['/tools/utm-builder/','채널별 추적 링크 만들기']
};
export function TopicLinks({category,article=false}:{category?:string;article?:boolean}){
 const selected=insightCategories.find(([,name])=>name===category);
 if(article){
  if(!selected)return null;
  const [path,label]=problems[selected[0]];
  return <p><a href={path}>{label} →</a></p>;
 }
 return <section className={styles.block} aria-label="고객 고민별 선택">
 <h2>{selected?routes[selected[0]][0]:'지금 어디에서 막히나요?'}</h2>
 <div className={styles.grid}>{insightCategories.filter(([id])=>!selected||id===selected[0]).map(([id,name])=>{
  const [question,href,label,service]=routes[id];
  const latest=articles.find(a=>a.category===name&&'/insights/'+a.slug+'/'!==href);
  return selected?<div key={id} className={styles.wide}>
   <a href={href}>{label} →</a>{latest&&<a href={'/insights/'+latest.slug+'/'}>{latest.title} →</a>}
   <a href={service}>{name} 작업 범위 확인 →</a>
  </div>:<a key={id} href={'/insights/category/'+id+'/'}><small>{name} ↗</small>{question}</a>
 })}</div></section>
}
export function ScopeLinks(){return <section className={styles.block}><h2>어떤 비용을 따로 비교해야 할까요?</h2>
 <div className={styles.grid}>{[
 ['진단만 필요해요','대표 주소와 고객 질문을 준비하세요. 무료 점검 후 추가 분석이 필요하면 정밀 진단 금액과 검토할 URL 수를 확인하세요.','/free-audit/','무료 점검 신청'],
 ['사이트를 바꾸고 싶어요','디자인과 개발 범위, 기존 주소 이전, 문의 연동, 검수 후 수정 횟수를 나눠 일회성 견적을 요청하세요.','/contact/?service=website#project-brief','구축 견적 문의'],
 ['광고를 운영하고 싶어요','월 운영료와 매체 집행비, 소재 제작비를 구분하고 부가세와 외부 도구 사용료가 포함되는지 확인하세요.','/contact/?service=performance#project-brief','운영 견적 문의']
 ].map(([title,desc,url,label])=><div key={title}><strong>{title}</strong><p>{desc}</p><a href={url}>{label} →</a></div>)}</div></section>}
export function FieldCases(){return <section id="field-cases" className={styles.block}><h2>오스무 자체 검증과 검색 관측</h2>
 <div className={styles.grid}>
 <div><small>자체 사이트 개선 · 2026.12.25</small><strong>업종을 다시 적어야 할까요?</strong>
 <p>이전에는 업종을 다시 입력해야 했습니다. 병의원·법률·B2C·B2B 페이지에서 문의 화면을 열어 보니 네 경로 모두 업종과 검색 최적화 항목이 미리 선택됐습니다. 접수율 변화는 측정 대상에서 제외했습니다.</p>
 <a href="/solutions/clinic/">병의원 문의 경로 보기 →</a></div>
 <div><small>검색 관측 · 2026.12.23</small><strong>일반 검색과 AI 출처가 같을까요?</strong>
 <p>네이버 PC 비로그인 환경에서 검색어 11개를 한 번씩 확인했습니다. AI 브리핑이 나온 한 건에서 본문 출처 세 곳은 모두 첫 웹 결과와 달랐습니다.</p>
 <a href="/insights/naver-briefing-source-overlap/">관측표와 한계 보기 →</a></div>
 <div><small>오스무 자체 조사 · 2026.11.29</small><strong>AI가 출처를 달면 내 회사도 인용됐을까요?</strong><p>같은 질문 3개를 네 모델의 웹 검색 API로 확인했습니다. 응답 12건 중 11건에 출처가 있었지만, 이 수치는 특정 업체의 인용률이 아닙니다.</p><a href="/insights/korean-ai-citation-field-study/">질문 원문과 조사 방법 보기 →</a></div>
 </div></section>}
