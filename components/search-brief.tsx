import {packages} from '@/lib/search-brief';
import s from './search-brief.module.css';

export function ProjectScope({pricing=false}:{pricing?:boolean}){
 return <section id="search-scope" className={s.box} aria-labelledby="scope-heading">
  <span className={s.label}>{pricing?'비용 산정 기준':'검색 최적화 의뢰 범위'}</span>
  <h2 id="scope-heading">{pricing?'진단비와 실제 수정비는 어떻게 다른가요?':'어디까지 직접 맡길 수 있나요?'}</h2>
  <p>{pricing?'무료 진단은 대표 페이지 한 곳에서 시작합니다. 정밀 진단에서는 주소별 수정 순서와 AI 출처 비교표를 받습니다. 실제 코드 수정과 배포가 필요하면 직접 수정까지 요청하세요.':'오스무는 검색 진단, 홈페이지 개발, 콘텐츠 편집과 성과 측정을 맡습니다. 내부에서 할 수 있는 일을 먼저 정하면 필요한 작업만 의뢰할 수 있습니다.'}</p>
  <div className={s.grid}>{packages.map((p,i)=><div key={p.id} id={'scope-'+p.id}>
   <span className={s.num}>0{i+1}</span><h3>{p.name}</h3>
   <strong>{pricing?p.cost:p.fit}</strong><p>{pricing?p.note:p.scope}</p>
   <a href={pricing?'/contact/?service=3eo&scope='+p.id:'/pricing/#scope-'+p.id}>{pricing?(p.id==='audit'?'정밀 진단 금액 문의':p.name+' 문의'):'비용 기준 확인'} →</a>
  </div>)}</div>
  {pricing&&<div><h3>AEO·GEO 대행 비용을 같은 조건으로 비교하려면?</h3>
   <p>일회성 진단비와 구축비에 월 운영비를 계약 개월 수만큼 더합니다. 별도 청구되는 촬영비·도구비·매체비를 더한 뒤 부가세 기준을 맞추세요. 진단비를 차감하는 계약이라면 중복 계산하지 않습니다.</p>
   <p>예를 들어 질문 5개를 검색 서비스 2곳에서 각각 3회 확인하면 검토 대상은 총 30건입니다. 실패한 응답과 중복 링크의 처리 기준까지 같아야 <a href="/services/geo/">인용 보고서</a> 두 건을 비교할 수 있습니다.</p></div>}
  {pricing&&<details><summary>견적 요청 예시와 계약 전 확인할 항목</summary>
   <p><strong>정밀 진단 견적 예시 · 실제 계약 수량은 상담에서 정합니다.</strong></p><p>대표 페이지 3개와 경쟁사 2곳을 비교하고, 고객 질문 5개를 ChatGPT와 Gemini에 한 번씩 묻는다면 검토할 답변은 10개입니다. 각 답변에 업체명과 공식 링크가 있는지 구분해 기록합니다.</p><p>결과표 예시　제품 상세 → 이전 모델 가격이 답변에 표시됨 → 인용된 옛 자료와 현재 가격 대조 → 수정 담당자와 재확인일 지정.</p><p>“제품 페이지 12개가 같은 양식을 씁니다. 검색에 이전 제품명이 뜨고 AI는 단종 모델을 추천합니다. 공통 양식 수정과 제품별 원고 교정을 구분해서 견적을 주세요.”</p>
   <p>이 예시에서는 공통 양식 한 곳을 고치는 비용과 12개 제품 정보를 검토하는 비용이 다릅니다. 페이지 수만으로 총액을 비교하기 어렵습니다. 부가세, 추가 수정 횟수, 배포 담당자와 재점검 일정도 견적서에서 확인하세요.</p>
   <a href="/insights/seo-agency-cost-quote-checklist/">견적서 비교 방법 읽기 →</a></details>}
 </section>
}
export function ReportSample(){
 return <section className={s.box} id="report-sample">
  <span className={s.label}>GEO 보고서 예시 · 가상 상황</span>
  <h2>AI가 추천한 업체와 출처가 다르면 어떻게 기록할까요?</h2>
  <p>“소량 주문이 가능한 포장 업체를 추천해 줘”라는 질문에 AI가 A사를 추천하고 B사의 공식 규격표를 근거로 붙였다고 가정해 보겠습니다.</p>
  <div className={s.metrics}>{[['A사 언급','있음'],['A사 추천','있음'],['A사 공식 출처','없음']].map(([title,val])=><div key={title}><span>{title}</span><strong>{val}</strong></div>)}</div>
  <p>B사의 규격표로 A사의 최소 주문량을 확인할 수 없습니다. A사의 해당 문장은 근거 불일치로 남기고, 실제 최소 수량과 예외 조건을 공식 제품 페이지에 명시한 뒤 같은 질문으로 다시 확인합니다.</p>
  <a href="/insights/ai-citation-measurement/#field-note">실제 응답 30건의 검수 결과 보기 →</a>
 </section>
}
export function SearchDelivery(){
 return <section className={s.box} id="delivery-check"><span className={s.label}>통합 진단 결과물</span>
 <h2>한 가지 질문으로 세 가지를 검수합니다</h2>
 <p>“방문 설치비가 포함되나요?”라는 질문을 예로 들어 보겠습니다. 담당자는 아래 세 기록을 같은 제품 주소와 연결해 어떤 정보를 수정할지 결정합니다.</p>
 <div className={s.steps}>{[
 ['SEO','현재 상품이 검색되는가','검색어와 실제 도착 주소를 기록하고 구형 상품과 대표 주소가 뒤섞였는지 확인합니다.','seo'],
 ['AEO','설치 조건이 분명한가','무료 지역과 추가 비용이 발생하는 조건을 나눠 원문과 수정 문장을 대조합니다.','aeo'],
 ['GEO','인용된 문서가 답을 뒷받침하는가','AI가 연결한 규정의 적용 지역과 시행일을 확인하고 같은 질문으로 다시 측정합니다.','geo']
 ].map(([name,title,txt,slug])=><div key={name}><a href={'/services/'+slug+'/'}>{name} →</a><div><strong>{title}</strong><p>{txt}</p></div></div>)}</div>
 <a href="/pricing/#search-scope">진단·개발·월 운영 견적 구분하기 →</a></section>
}
