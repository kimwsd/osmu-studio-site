import {LinkArrow} from './link-arrow';
import {EvidenceReport} from './evidence-report';
import {TargetChart} from './case-visual';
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

export function WorkIndex({rows}:{rows:WorkRow[]}) {
  const guideFor=({slug,document:doc}:WorkRow)=>doc.kind==='example'&&doc.includeGuide?workGuides[slug]:undefined;
  return <section className="fn-section work-index"><header><h1>작업 사례</h1>
    <p>고객이 어떤 말로 검색하는지, 비교할 때 어떤 답이 필요한지, 어디에서 문의를 멈추는지 살펴보세요. 업종별 예시에서 바꿀 페이지와 인계받을 결과물을 확인할 수 있습니다.</p></header>
    <EvidenceReport/>
    <h2 id="blueprints">어떤 문제를 해결하고 싶으세요?</h2>
    <CasePicker groups={rows.map(row=>guideFor(row)?.group||'')}>{rows.map(row => {
      const {slug,document:doc}=row;
      const guide=guideFor(row);
      const scenario=guide&&workCases.find(entry=>entry.slug===slug);
      return (
      <a key={slug} href={'/work/' + slug + '/'} className="fn-card fn-story work-card">
        {scenario&&<TargetChart item={scenario} compact/>}
        <small>{doc.sector}{doc.kind==='project'&&' · 프로젝트 사례'}</small>
        <h3>{doc.title}</h3><p>{doc.before}</p>
        {guide&&<span className="wc-card-link">{guide.label} 보기 <LinkArrow/></span>}
      </a>
    )})}</CasePicker>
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
  const index=workCases.findIndex(x=>x.slug===slug);
  const hours = item ? item.volume * (item.minutes_before - item.minutes_after) / 60 : 0;
  const operatingCost = (item?.tooling_manwon ?? 0) * 10000;
  const value = Math.round(hours * 30000 - operatingCost);
  const related = workCases[(index + 1) % workCases.length];
  return <article className="fn-section work-article">
    <a href="/work/">← 작업 사례 전체 보기</a>
    <header><small>{doc.sector}{doc.kind==='project'&&' · 프로젝트 사례'}</small><h1>{doc.title}</h1><p>{doc.summary}</p>{doc.kind==='example'&&<p>작업 과정을 설명하기 위해 구성한 예시입니다. 수치는 계산을 위해 가정한 값입니다.</p>}<CaseImage image={doc.cover}/></header>
    <nav className="work-contents" aria-label="사례 목차"><a href="#context">고객의 문제</a>{guide&&<a href="#sample">결과물 예시</a>}<a href="#approach">작업 범위</a><a href="#comparison">작업 전후</a><a href="#measurement">{guide?'목표와 계산기':'결과와 판단 지표'}</a>{guide&&<a href="#questions">의뢰 전 질문</a>}</nav>
    <section id="context"><h2>{item?.cover_question || '어떤 문제가 있었나요?'}</h2><p>{doc.context||doc.before}</p>
      {guide&&<p>{guide.fit}</p>}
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
    {doc.kind==='example'&&<DecisionAnswer path={'/work/'+slug}/>}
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
      {item&&<><TargetChart item={item}/><EvidenceReport profile={item}/><p><strong>집계 기준</strong>　{item.definition}</p>
      <table><caption>같은 월 처리량 {item.volume}건 기준</caption><thead><tr><th scope="col">측정 항목</th><th scope="col">가정한 기준</th><th scope="col">설계 목표</th></tr></thead>
        <tbody><tr><th scope="row">{item.kpi}</th><td>{item.baseline}건</td><td>{item.target}건</td></tr>
        <tr><th scope="row">전체 중 비율</th><td>{Number((item.baseline/item.volume*100).toFixed(1))}%</td><td>{Number((item.target/item.volume*100).toFixed(1))}%</td></tr>
        <tr><th scope="row">건당 처리 시간</th><td>{item.minutes_before}분</td><td>{item.minutes_after}분</td></tr></tbody>
      </table>
      {guide&&<p>{guide.limit}</p>}
      <p>이 예시에서 건당 {item.minutes_before-item.minutes_after}분을 줄이면 월 {item.volume}건에 약 {Number(hours.toFixed(1))}시간을 아낄 수 있습니다. 시간당 3만 원을 적용하고 월 도구비 {operatingCost.toLocaleString('ko-KR')}원을 빼면 약 {value.toLocaleString('ko-KR')}원에 해당합니다. 초기 도입 비용은 제외한 가정입니다.</p>
      <TimeEstimate volume={item.volume} before={item.minutes_before} after={item.minutes_after} monthly={operatingCost}/></>}
    </section>
    {guide&&<section id="questions" className="wc-qa">
      <h2>의뢰 전에 자주 묻는 질문</h2>
      {guide.faq.map(([q,a])=><div key={q}><h3>{q}</h3><p>{a}</p></div>)}
      <div className="wc-more"><a href="/pricing/">비용과 의뢰 범위 확인 →</a><a href={'/solutions/'+slug+'/'}>{doc.sector} 솔루션 살펴보기 →</a></div>
      <small>오스무스튜디오 · 가이드 업데이트 <time dateTime={workGuideDate}>{workGuideDate.replaceAll('-','.')}</time></small>
      <JsonLd data={{'@context':'https://schema.org','@type':'FAQPage','@id':baseUrl+'/work/'+slug+'/#questions',isPartOf:{'@id':baseUrl+'/work/'+slug+'/#webpage'},inLanguage:'ko-KR',mainEntity:guide.faq.map(([q,a])=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a}}))}}/>
    </section>}
    {guide&&<aside className="wc-contact"><h2>우리 팀에는 어디까지 필요할까요?</h2><p>현재 쓰는 페이지와 반복해서 받는 질문 하나를 알려주세요. 그대로 활용할 자료와 새로 필요한 작업을 구분해 검토합니다.</p><a href="/free-audit/">무료 1차 진단 신청 →</a></aside>}
    <aside className="work-end"><a href="/services/#compare">서비스별 결과물 비교하기 →</a><a className="fn-button" href="/contact/">비슷한 프로젝트 문의하기 →</a><a href={'/work/' + related.slug + '/'}>다음 사례 · {related.title} →</a></aside>
  </article>;
}
