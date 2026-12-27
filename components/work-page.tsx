import {FieldCases} from './buyer-links';
import {SpecialtyLinks} from './specialty-links';
import {LinkArrow} from './link-arrow';
import {EvidenceReport} from './evidence-report';

import {DecisionAnswer} from './decision-answer';
import {publishedMeta, workCases} from '@/lib/published-pages';
import {solutionDetails} from '@/lib/solution-details';
import {safeMediaUrl} from '@/lib/cms-types';
import {originalCases,type WorkRow,type WorkImage} from '@/lib/work-cms';
import {workGuides,workGuideDate} from '@/lib/work-guides';
import {CasePicker,TimeEstimate} from './work-controls';
import {JsonLd,baseUrl} from '@/lib/seo';
import './work-page.css';

const services: Record<string, string> = {
  '3eo': '검색·AI 브랜드 점검', journey: '고객 검색 여정', website: '홈페이지 제작',
  performance: '퍼포먼스 마케팅', analytics: '데이터 분석·측정', ax: 'AX 업무 자동화', content: '콘텐츠 제작',
};

type Scenario = typeof workCases[number];

// Link each buyer question to a concrete change and an observable acceptance criterion.
const briefs:Record<string,[string,string,string]>={
 'b2b-saas':['기존 CRM과 연결해서 데모를 볼 수 있나요?','도입 목적을 고르면 연동 환경을 이어서 묻고, 신청 내용으로 시연 순서를 만듭니다.','데모 신청서 → 시연 준비 메모'],
 manufacturing:['도면을 보내면 바로 견적을 받을 수 있나요?','제품별 가공 범위를 먼저 보여주고, 견적서를 보낼 때 수량·재질·납기 중 빠진 항목을 표시합니다.','제품 사양표 → 견적 검토표'],
 'it-tech':['우리 팀이 쓰는 버전도 지원하나요?','버전별 지원 범위와 예외를 공식 문서에 밝히고, 선택한 환경을 기술 문의에 이어 붙입니다.','호환성 문서 → 기술 문의 티켓'],
 'social-impact':['행사에 참가하면서 후원도 신청할 수 있나요?','참가와 후원 신청을 구분하고 두 가지를 함께 요청한 사람에게는 필요한 절차를 한 번에 안내합니다.','참여 안내 → 유형별 회신'],
 commerce:['지금 주문하면 주말 전에 받을 수 있나요?','상품 옵션별 출고 기준을 결제 전에 보여주고, 주문 뒤에도 상담원이 같은 기준으로 답합니다.','상품 배송 안내 → 상담 메모'],
 professional:['첫 상담 전에 어떤 서류를 준비해야 하나요?','의뢰 유형을 선택하면 준비 자료와 상담 범위를 안내합니다. 담당자는 미제출 자료부터 확인합니다.','업무 범위 안내 → 상담 준비표'],
 local:['가까운 지점에서 오늘 수업을 들을 수 있나요?','지역별 안내와 예약 요청을 연결하고, 지점이 시간을 확인한 뒤에만 예약 확정을 알립니다.','지점 검색 → 예약 확인'],
 'new-business':['출시 전에 기능과 이용 조건을 어디서 확인하나요?','반복 질문을 모아 확정된 조건만 제품 페이지에 공개하고, 답변마다 근거가 되는 주소를 연결합니다.','출시 전 질문 → 공식 답변'],
 growth:['광고 클릭이 늘었는데 실제 상담도 늘었나요?','광고별 클릭을 상담 접수 기록과 대조합니다. 중복과 테스트를 제외하고 예산을 검토할 수 있게 만듭니다.','광고 보고서 → 유효 문의 대조표']
};

function CaseNumbers({item}:{item:Scenario}){
 const {volume,baseline,target,kpi,minutes_before,minutes_after}=item;
 const pct=(v:number)=>Number((100*v/volume).toFixed(1));
 return <figure className="case-numbers">
  <figcaption>{kpi}<span>계산 예시 · 월 {volume}건을 가정한 설계 목표</span></figcaption>
  <div className="case-measures">
   <div>{([['기준',baseline],['목표',target]] as const).map(([key,value])=>
    <div className="case-bar" key={key}><span>{key}</span><b>{value}건 · {pct(value)}%</b><i aria-hidden="true"><i style={{width:pct(value)+'%'}}/></i></div>)}</div>
   <div><span>목표까지 필요한 차이</span><strong>+{target-baseline}<small>건</small></strong><span>전체 대비 {pct(target-baseline)}%p</span></div>
   <div><span>건당 처리 시간</span><strong>{minutes_before} → {minutes_after}<small>분</small></strong><span>월 {Number((volume*(minutes_before-minutes_after)/60).toFixed(1))}시간 절감 가정</span></div>
  </div>
 </figure>
}

export function WorkIndex({rows}:{rows:WorkRow[]}) {
  const guideFor=({slug,document:doc}:WorkRow)=>doc.kind==='example'&&doc.includeGuide?workGuides[slug]:undefined;
  const groups=rows.map(row=>guideFor(row)?.group||'');
  return <section className="fn-section work-index">
    <header><h1>작업 사례</h1><p>먼저 자체 홈페이지에서 바꾼 화면과 직접 관측한 검색 결과를 확인하세요. 업종별 예시의 수치는 계산을 위한 가정입니다. 고객사 성과는 측정 기간과 근거를 확인한 경우에만 별도로 표시합니다.</p></header>
    <FieldCases/>
    <SpecialtyLinks/>
    <h2 id="blueprints">업무별 결과물 예시</h2>
    <CasePicker groups={groups}>{rows.map(row => {
      const {slug,document:doc}=row;
      const guide=guideFor(row);
      const brief=guide&&briefs[slug];
      return (
      <a key={slug} href={'/work/' + slug + '/'} className="fn-card fn-story work-card">

        <small>{doc.sector}{doc.kind==='project'?' · 프로젝트 사례':' · 설계 예시'}</small>
        <h3>{brief?.[0]??doc.title}</h3><p>{brief?.[1]??doc.before}</p>
        {brief&&<div className="case-flow">{brief[2]}</div>}
        {guide&&<span className="wc-card-link">{guide.label} 보기 <LinkArrow/></span>}
      </a>
    )})}</CasePicker>
    <aside className="field-link"><div><small>오스무 자체 조사</small><h2>AI 응답 12건에서 직접 확인한 출처</h2><p>제조사 견적, 상품 옵션, 상담 유입을 묻고 네 모델이 연결한 자료를 기록했습니다.</p></div><a href="/insights/korean-ai-citation-field-study/">관측 자료 보기 →</a></aside>
    <DecisionAnswer path="/work"/>
    <section className="wc-common"><h2>프로젝트를 맡기기 전에</h2>
     <details open><summary>소개된 수치는 실제 고객의 성과인가요?</summary><p>업종별 예시의 처리 건수와 시간은 계산 방법을 설명하기 위해 정한 값입니다. 계산기에 우리 팀의 업무량을 입력해 예상 시간을 비교해 보세요.</p></details>
     <details><summary>홈페이지를 새로 만들지 않고 한 부분만 맡길 수 있나요?</summary><p>현재 페이지와 운영 도구를 먼저 확인합니다. 기존 화면에서 바꿀 수 있는 문구와 양식, 개발이나 시스템 연결이 필요한 항목을 나눠 필요한 범위만 협의합니다. <a href="/services/#compare">서비스별 결과물 비교하기 →</a></p></details>
     <details><summary>비용과 완료 일정은 언제 알 수 있나요?</summary><p>현재 주소, 원하는 결과물, 공개 희망일을 알려주세요. 페이지 수와 자료 준비 상태, 연결할 도구와 검수 범위를 확인해 견적과 일정을 정합니다. <a href="/pricing/">진단·구축·운영 비용 기준 보기 →</a></p></details>
     <details><summary>무엇부터 고쳐야 할지 모르겠다면요?</summary><p>대표 페이지 한 곳과 고객이 검색할 만한 표현을 보내주세요. 무료 1차 진단에서는 경쟁사 노출과 AI 출처, 모바일 문의 경로를 살펴보고 먼저 손볼 부분을 안내합니다. <a href="/free-audit/">무료 1차 진단 신청 →</a></p></details>
    </section>
  </section>;
}

function CaseImage({image}:{image:WorkImage}) {
  const src=safeMediaUrl(image.url);
  return src&&image.alt?<p>{image.alt}</p>:null;
}
export function WorkArticle({row}: {row: WorkRow}) {
  const {document:doc,slug}=row;
  const item=doc.kind==='example'&&doc.includeGuide?workCases.find(x=>x.slug===slug):undefined;
  const guide=item&&workGuides[slug];
  const brief=guide&&briefs[slug];
  const index=workCases.findIndex(x=>x.slug===slug);
  const hours = item ? item.volume * (item.minutes_before - item.minutes_after) / 60 : 0;
  const operatingCost = (item?.tooling_manwon ?? 0) * 10000;
  const value = Math.round(hours * 30000 - operatingCost);
  const related = workCases.find(x=>x.slug!==slug&&workGuides[x.slug]?.group===guide?.group)??workCases[(index + 1) % workCases.length];
  return <article className="fn-section work-article">
    <a href="/work/">← 작업 사례 전체 보기</a>
    <header><small>{doc.sector}{doc.kind==='project'&&' · 프로젝트 사례'}</small><h1>{doc.title}</h1><p>{doc.summary}</p>{guide&&<a className="work-preview" href="#sample">{guide.label} 미리보기 ↓</a>}{doc.kind==='example'&&<p>작업 과정을 설명하기 위해 구성한 예시입니다. 수치는 계산을 위해 가정한 값입니다.</p>}<CaseImage image={doc.cover}/></header>
    <nav className="work-contents" aria-label="사례 목차"><a href="#context">고객의 문제</a>{guide&&<a href="#sample">결과물 예시</a>}<a href="#approach">작업 범위</a><a href="#comparison">작업 전후</a><a href="#measurement">{guide?'목표와 계산기':'결과와 판단 지표'}</a>{guide&&<a href="#questions">의뢰 전 질문</a>}</nav>
    <section id="context"><h2>{item?.cover_question || '어떤 문제가 있었나요?'}</h2>{brief&&<div className="buyer-quote"><strong>고객의 질문</strong><blockquote>“{brief[0]}”</blockquote><p>{brief[1]}</p></div>}<p>{doc.context||doc.before}</p>
      {guide&&<details><summary>우리 팀에도 해당할까요?</summary><p>{guide.fit}</p></details>}
      {item&&<details><summary>고객이 검색하고 비교하는 과정 보기</summary><ol className="buyer-journey">{solutionDetails[item.slug].journey.map(([stage, question, answer]) =>
        <li key={stage}><div><strong>{stage}</strong><h3>{question}</h3><p>{answer}</p></div></li>
      )}</ol></details>}
    </section>
    {guide&&<section id="sample" className="wc-sample" aria-labelledby="wc-sample-title">
      <div className="wc-paper"><div className="wc-head"><span>OSMU STUDIO</span><span>결과물 예시</span></div>
       <h2 id="wc-sample-title">{guide.label}</h2>
       <blockquote>“{guide.quote}”</blockquote>
       <dl>{guide.rows.map(([label,answer])=><div key={label}><dt>{label}</dt><dd>{answer}</dd></div>)}</dl>
       <div className="wc-decision"><h3>이렇게 활용합니다</h3><p>{guide.action}</p></div>
      </div>
      <h3>작업이 끝나면 이렇게 확인합니다</h3><p>{guide.verify}</p>
    </section>}

    <section id="approach"><h2>{item?.approach_title || '어떤 작업을 했나요?'}</h2><p>{doc.approach}</p>
      {item&&<><h3>서비스별로 받는 결과물</h3><dl className="work-deliverables">{Object.entries(item.services).map(([key, output]) =>
        <div key={key}><dt><a href={'/services/' + key + '/'}>{services[key]}</a></dt><dd>{output}</dd></div>
      )}</dl></>}
    </section>
    <section id="comparison"><h2>작업 전후, 현장에서는 무엇이 달라질까요?</h2>
      <div className="work-comparison"><div><h3>작업 전</h3><CaseImage image={doc.beforeImage}/><p>{doc.before}</p></div><div><h3>{doc.kind==='example'?'개선 후 설계':'작업 후'}</h3><CaseImage image={doc.afterImage}/><p>{doc.after}</p></div></div>
      {item&&<><h3>담당자가 이어받는 업무 순서</h3><p>{item.workflow}</p>
      <a href={'/solutions/' + item.solution + '/'}>{publishedMeta['/solutions/' + item.solution].title} 보기 →</a></>}
    </section>
    <section id="measurement"><h2>{doc.kind==='example'?'어떤 변화를 목표로 하나요?':'작업 후 어떤 결과가 있었나요?'}</h2>
      {(!item||doc.result!==originalCases.find(entry=>entry.slug===slug)?.document.result)&&<p>{doc.result}</p>}
      {item&&<><CaseNumbers item={item}/><p><strong>집계 기준</strong>　{item.definition}</p>
      <details className="case-source"><summary>기준과 목표를 표로 비교하기</summary><table><caption>같은 월 처리량 {item.volume}건 기준</caption><thead><tr><th scope="col">측정 항목</th><th scope="col">가정한 기준</th><th scope="col">설계 목표</th></tr></thead>
        <tbody><tr><th scope="row">{item.kpi}</th><td>{item.baseline}건</td><td>{item.target}건</td></tr>
        <tr><th scope="row">전체 중 비율</th><td>{Number((item.baseline/item.volume*100).toFixed(1))}%</td><td>{Number((item.target/item.volume*100).toFixed(1))}%</td></tr>
        <tr><th scope="row">건당 처리 시간</th><td>{item.minutes_before}분</td><td>{item.minutes_after}분</td></tr></tbody>
      </table></details>
      <EvidenceReport profile={item} fold/>
      {guide&&<p>{guide.limit}</p>}
      <p>이 예시에서 건당 {item.minutes_before-item.minutes_after}분을 줄이면 월 {item.volume}건에 약 {Number(hours.toFixed(1))}시간을 아낄 수 있습니다. 시간당 3만 원을 적용하고 월 도구비 {operatingCost.toLocaleString('ko-KR')}원을 빼면 약 {value.toLocaleString('ko-KR')}원에 해당합니다. 초기 도입 비용은 제외한 가정입니다.</p>
      <TimeEstimate volume={item.volume} before={item.minutes_before} after={item.minutes_after} monthly={operatingCost}/></>}
    </section>
    {guide&&<section id="questions" className="wc-qa">
      <h2>의뢰 전에 자주 묻는 질문</h2>
      {guide.faq.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}
      <div className="wc-more"><a href="/pricing/">비용과 의뢰 범위 확인 →</a><a href={'/solutions/'+slug+'/'}>{doc.sector} 솔루션 살펴보기 →</a></div>
      <small>오스무스튜디오 · 가이드 업데이트 <time dateTime={workGuideDate}>{workGuideDate.replaceAll('-','.')}</time></small>
      <JsonLd data={{'@context':'https://schema.org','@type':'FAQPage','@id':baseUrl+'/work/'+slug+'/#questions',isPartOf:{'@id':baseUrl+'/work/'+slug+'/#webpage'},inLanguage:'ko-KR',mainEntity:guide.faq.map(([q,a])=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a}}))}}/>
    </section>}
    {doc.kind==='example'&&<DecisionAnswer path={'/work/'+slug}/>}
    {guide&&<aside className="wc-contact"><h2>우리 팀에는 어디까지 필요할까요?</h2><p>현재 쓰는 페이지와 반복해서 받는 질문 하나를 알려주세요. 그대로 활용할 자료와 새로 필요한 작업을 구분해 검토합니다.</p><a href="/free-audit/">무료 1차 진단 신청 →</a></aside>}
    <aside className="work-end"><a href="/services/#compare">서비스별 결과물 비교하기 →</a><a className="fn-button" href="/contact/">비슷한 프로젝트 문의하기 →</a><a href={'/work/' + related.slug + '/'}>다음 사례 · {related.title} →</a></aside>
  </article>;
}
