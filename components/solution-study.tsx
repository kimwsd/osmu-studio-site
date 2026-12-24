import {LinkArrow} from './link-arrow';
import {workCases} from '@/lib/published-pages';
import {EvidenceReport} from './evidence-report';
import {CheckFlow} from './case-visual';
import {ArrowDown,ArrowUpRight,Search,FileText,ListChecks} from 'lucide-react';
import {industryDecisions} from '@/lib/buyer-decisions';
import {JsonLd,baseUrl} from '@/lib/seo';
import {studyDate,studies,type SolutionStudy} from '@/lib/solution-studies';
import {platformSolutions} from '@/lib/solution-links';
import './solution-study.css';

const prompts:Record<string,string[]>={
 'b2b-saas':['우리 팀에 필요한 기능은 무엇인가요?','권한과 연동은 어느 요금제부터 되나요?','데모에서 우리 업무를 시험할 수 있나요?'],
 commerce:['광고에 나온 구성이 어디에 있나요?','쿠폰 적용 후 배송비까지 얼마인가요?','교환하거나 환불하면 얼마가 돌아오나요?'],
 professional:['우리 상황도 맡아 줄 수 있나요?','비용에 어디까지 포함되나요?','상담 전에 준비할 자료가 있나요?'],
};
const serviceNames:Record<string,string>={'3eo':'검색·AI 최적화',journey:'고객 검색 여정 설계',ax:'AI 업무 자동화',analytics:'데이터 측정·분석',website:'홈페이지 제작',content:'콘텐츠 제작',performance:'퍼포먼스 마케팅'};
const related:Record<string,string>={...Object.fromEntries(platformSolutions.map(([id,name])=>[id,name])),'industries/industrial':'제조업 사양표와 도면 견적'};
const isPlatform=(slug:string)=>platformSolutions.some(([id])=>id===slug);
const evidence:Record<string,[string,string]>={
 beauty:['천안 긴 머리 염색 추가금','경쟁사의 시술 후기를 인용했다면 사진의 기장과 탈색 여부를 확인합니다. 한 손님이 결제한 금액을 모든 길이에 적용되는 기본가와 구분합니다.'],
 dining:['아산 8인 단체 저녁 식사','리뷰에 나온 방문일과 현재 영업표의 요일을 대조합니다. 좌석 수가 충분하다는 설명만으로 단체석 예약까지 가능하다고 판단하지 않습니다.'],
 ecommerce:['리필 2개 세트 용기 포함','AI가 보여준 상품명을 따라가 실제 선택된 옵션과 표시 가격을 확인합니다. 경쟁사의 본품 세트와 자사 리필을 비교했다면 동일한 구성으로 다시 계산합니다.'],
 fashion:['재킷 M L 가슴 단면 비교','원문 표의 단위와 측정 위치를 봅니다. 다른 브랜드의 같은 사이즈 기호를 가져왔거나 가슴둘레와 단면을 섞었다면 해당 추천의 근거가 부족하다고 표시합니다.'],
 fitness:['천안 저녁 초보 그룹 체험','경쟁사의 지난달 시간표가 연결됐다면 현재 일정과 비교합니다. 정규반 시간이 같아도 처음 방문하는 사람이 참여할 수 있는지는 체험 신청 조건에서 다시 확인합니다.'],
 hospitality:['아산 토요일 4인 객실 침구 포함','AI가 인용한 객실의 숙박일과 인원, 요금에 포함된 침구를 대조합니다. 평일 최저가로 주말 요금을 설명했다면 비교에서 제외합니다.'],
 industrial:['알루미늄 소량 가공 검사 성적서','경쟁사 소개에 나오는 설비 보유 정보와 검사 성적서 발급 조건을 구분합니다. 원문에 납품 가능 수량의 근거가 없으면 별도 확인 대상으로 남깁니다.'],
 'professional-care':['천안 토요일 첫 방문 예약','기관의 최신 공지와 외부 글의 작성일을 나란히 놓습니다. AI가 진료·상담 시간과 신규 접수 마감 시각을 혼동하지 않았는지 원문 표현을 확인합니다.'],
 wedding:['촬영 본식 예복 두 번 대여','출처에 적힌 패키지가 대여 한 회인지 촬영과 본식 두 회인지 확인합니다. 가봉 비용과 대여 연장료가 다른 구성은 같은 가격 조건으로 비교하지 않습니다.']
};
const articles:Record<string,[string,string]>={
 'query-map':['search-to-content-casebook','검색 질문을 콘텐츠로 옮긴 사례'],
 'inquiry-path':['category/analytics','실제 문의와 이벤트를 대조하는 방법'],
 'ad-leads':['utm-campaign-naming','광고 링크에 캠페인 이름을 남기는 방법'],
 'inquiry-ai':['ai-referral-qualified-leads-ga4','AI 추천 방문과 유효 문의의 차이'],
 industrial:['manufacturing-rfq-search-questions','제조업 구매 담당자의 견적 질문'],
 manufacturing:['manufacturing-rfq-search-questions','소량 생산과 견적 요청 사례'],
 local:['ai-citation-measurement','브랜드 언급과 공식 주소 인용 기록법'],
 ecommerce:['skincare-refill-price-ai-report','리필 가격과 AI 추천 링크 비교 기록'],
 commerce:['product-variant-price-stock-audit','옵션별 가격과 재고 점검 방법'],
 growth:['ai-referral-qualified-leads-ga4','AI를 통한 방문과 유효 문의 측정'],
};

export function StudyHero({slug,journey}:{slug:string;journey?:string[][]}){
 const s=studies[slug],industry=industryDecisions[slug];
 const steps=journey??(industry||prompts[slug]).slice(0,3).map((q,i)=>[['첫 검색','조건 비교','신청 전 확인'][i],q]);
 return <header className="os-study os-cover">
  <a className="os-back" href="/solutions/">← 전체 솔루션</a>
  <div className="os-split"><div>
   <span className="os-tag">{industry?'업종별 적용 가이드':'사업별 실행 가이드'}</span>
   <h1>{s.title}</h1>
   <p>{s.answer}</p>
   <div className="os-actions"><a href="#worked-case">분석 예시 보기 <ArrowDown size={16}/></a><a href="/free-audit/">무료 1차 진단 <ArrowUpRight size={16}/></a></div>
  </div>
  <div className="os-route buyer-context" id={industry?'customer-path':undefined}>
   <div><Search size={19} aria-hidden="true"/>고객이 결정하기까지</div>
   <ol>{steps.map(([label,q],i)=><li key={label}><span>0{i+1}</span><div><small>{label}</small><p>{q}</p></div></li>)}</ol>
  </div></div>
 </header>
}

function StudySchema({slug,s,extra}:{slug:string;s:SolutionStudy;extra:string[][]}){
 const url=baseUrl+'/solutions/'+(industryDecisions[slug]?'industries/':'')+slug+'/';
 return <JsonLd data={{'@context':'https://schema.org','@graph':[
  {'@type':'Service','@id':url+'#service',url,name:s.title,description:s.answer,provider:{'@id':baseUrl+'/#organization'},mainEntityOfPage:{'@id':url+'#webpage'}},
  {'@type':'FAQPage','@id':url+'#faq',inLanguage:'ko-KR',isPartOf:{'@id':url+'#webpage'},mainEntity:[...s.faq,...extra].map(([q,a])=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a}}))}
 ]}}/>
}

export function StudyReport({slug,extra=[]}:{slug:string;extra?:string[][]}){
 const s=studies[slug],industry=industryDecisions[slug],platform=isPlatform(slug);
 const profile=workCases.find(item=>item.slug===slug);
 const service=s.next[0],next=s.next.at(-1)!;
 const [guide,label]=articles[slug]??(industry?['korean-ai-citation-field-study','한국어 AI 답변 12건의 출처 관측 기록']:['industry-ai-search-casebook','업종별 구매 질문과 공개 자료 비교']);
 return <article className="os-study os-report" id="worked-case" aria-labelledby="study-title">
  <div className="os-credit"><span>OSMU STUDIO · 진단 방법</span><time dateTime={studyDate}>2026.12.20 업데이트</time></div>
  <h2 id="study-title">{s.topic}</h2>
  <nav className="route-links" aria-label="적용 예시 바로가기">
    <a href="#comparison">비교 예시 ↓</a><a href="#verification">확인할 근거 ↓</a>
    {industry&&<a href="#search-evidence">검색·AI 답변 점검 ↓</a>}
    <a href={industry?'#industry-question':'#case-questions'}>실무 질문 ↓</a>
  </nav>
  {platform&&<p className="os-intro">{s.answer}</p>}
  <figure id="comparison">
   <figcaption><span>적용 예시 · {s.rows.length}개 항목</span>{s.scenario}</figcaption>
   <h3>{s.prompt}</h3>
   <CheckFlow items={s.rows.map(([name,,action])=>({name,action}))}/>
   <details className="study-detail"><summary>항목별 관찰 내용과 판단 근거 보기</summary><table aria-label={s.scenario}><thead><tr><th scope="col">비교 항목</th><th scope="col">확인한 내용</th><th scope="col">판단과 적용</th></tr></thead>
    <tbody>{s.rows.map(([key,obs,change])=><tr key={key}><th scope="row">{key}</th><td data-label="확인한 내용">{obs}</td><td data-label="판단과 적용">{change}</td></tr>)}</tbody>
   </table></details>
   <div className="os-finding"><ListChecks size={23} aria-hidden="true"/><div><strong>먼저 할 일</strong><p>{s.action}</p></div></div>
  </figure>
  {profile&&<EvidenceReport profile={profile} fold/>}
  <section className="os-check" id="verification"><h2>무엇을 근거로 판단하나요?</h2>
   <div><h3><FileText size={18} aria-hidden="true"/>대조할 원본 자료</h3><p>{s.record}</p></div>
   <div><h3><ListChecks size={18} aria-hidden="true"/>결과를 읽는 기준</h3><p>{s.measure}</p></div>
  </section>
  {industry&&<section className="os-method" id="search-evidence"><h2>검색과 AI에는 어떤 답이 보일까요?</h2>
    <p>“{s.prompt}”</p>
    <p>네이버와 구글에서 ‘{evidence[slug][0]}’로 검색한 결과와 위 질문을 ChatGPT와 Gemini에 입력한 답변을 비교합니다. {evidence[slug][1]}</p>
    <p>비교표에는 확인일과 질문, 언급된 업체와 실제 인용 주소를 나눠 적습니다. AI가 링크 없이 업체 이름만 언급했다면 ‘출처 확인 불가’로 남깁니다.</p>
    <h3>오스무스튜디오가 맡는 작업</h3><p>{industry[3]}</p>
    <a href={'/work/'+s.next[1]+'/'}>비슷한 과제의 작업 예시 보기 <LinkArrow/></a>
   </section>}
  <section className="os-qa" id={industry?'industry-question':'case-questions'}><h2>실무에서 자주 묻는 질문</h2>
   {s.faq.map(([q,a])=><div key={q}><h3>{q}</h3><p>{a}</p></div>)}
  </section>
  <div className="os-links">
   <a href={'/insights/'+guide+'/'}>{label} →</a>
   <a href={'/solutions/'+next+'/'}>{related[next]} →</a>
   <a href={'/services/'+service+'/'}>{serviceNames[service]} 작업 범위 →</a>
  </div>
  {industry&&<footer><div><h2>우리 업체는 어디부터 고치면 좋을까요?</h2><p>대표 페이지와 궁금한 검색어를 보내주세요. 경쟁사 노출과 AI 출처를 비교하고 먼저 손볼 한 가지를 알려드립니다.</p></div>
    <div className="os-actions"><a href="/free-audit/">무료 1차 진단 신청 <ArrowUpRight size={16}/></a><a href={'/contact/?service='+service}>프로젝트 문의 <ArrowUpRight size={16}/></a></div>
  </footer>}
  <StudySchema slug={slug} s={s} extra={extra}/>
 </article>
}
