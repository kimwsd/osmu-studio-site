import {publishedMeta, workCases} from '@/lib/published-pages';
import {solutionDetails} from '@/lib/solution-details';
import {safeMediaUrl} from '@/lib/cms-types';
import type {WorkRow,WorkImage} from '@/lib/work-cms';
import './work-page.css';

type WorkCase = (typeof workCases)[number];
const services: Record<string, string> = {
  '3eo': '검색·AI 브랜드 점검', journey: '고객 검색 여정', website: '홈페이지 제작',
  performance: '퍼포먼스 마케팅', analytics: '데이터 분석·측정', ax: 'AX 업무 자동화', content: '콘텐츠 제작',
};

function CaseCover({item}: {item: WorkCase}) {
  return <div className="work-cover" data-case={item.slug} aria-hidden="true">
    <span>{item.sector}</span>
    <strong>{item.cover_question}</strong>
    <div className="work-cover-bars"><span>{item.kpi}</span>{[['기준', item.baseline], ['목표', item.target]].map(([label, count]) =>
      <div key={label}><b>{label}</b><span><i style={{width: (Number(count) / item.volume * 100) + '%'}} /></span><b>{count}건</b></div>
    )}</div>
  </div>;
}

export function WorkIndex({rows}:{rows:WorkRow[]}) {
  return <section className="fn-section work-index"><header><h1>작업 사례</h1>
    <p>고객이 어디에서 막혔고, 어떤 작업으로 그 과정을 바꿀 수 있을까요?<br/>업종별 사례에서 작업 전후와 팀에 남는 결과물을 살펴보세요.</p></header>
    <h2 id="blueprints">전체 사례 <small>{rows.length}</small></h2>
    <div className="fn-grid">{rows.map(({slug,document:doc}) => {
      const item=workCases.find(entry=>entry.slug===slug);
      return (
      <a key={slug} href={'/work/' + slug + '/'} className="fn-card fn-story work-card">
        {doc.cover.url ? <img className="work-thumbnail" src={safeMediaUrl(doc.cover.url)} alt={doc.cover.alt} loading="lazy" width="480" height="270"/> : item && doc.includeGuide && doc.kind==='example' ? <CaseCover item={item}/> : <div className="work-cover"><span>{doc.sector}</span><strong>{doc.title}</strong></div>}<small>{doc.sector} · {doc.kind==='project'?'프로젝트 사례':'가상 사례'}</small>
        <h3>{doc.title}</h3><p>{doc.before}</p>
      </a>
    )})}</div>
  </section>;
}

function CaseImage({image}:{image:WorkImage}) {
  const src=safeMediaUrl(image.url);
  return src?<figure className="work-photo"><img src={src} alt={image.alt} loading="lazy"/></figure>:null;
}
export function WorkArticle({row}: {row: WorkRow}) {
  const {document:doc,slug}=row;
  const item=doc.kind==='example'&&doc.includeGuide?workCases.find(x=>x.slug===slug):undefined;
  const index=workCases.findIndex(x=>x.slug===slug);
  const hours = item ? item.volume * (item.minutes_before - item.minutes_after) / 60 : 0;
  const operatingCost = (item?.tooling_manwon ?? 0) * 10000;
  const value = Math.round(hours * 30000 - operatingCost);
  const related = workCases[(index + 1) % workCases.length];
  return <article className="fn-section work-article">
    <a href="/work/">← 작업 사례 전체 보기</a>
    <header><small>{doc.sector} · {doc.kind==='example'?'가상 설계 사례':'프로젝트 사례'}</small><h1>{doc.title}</h1><p>{doc.summary}</p>{doc.kind==='example'&&<p>아래 수치와 개선 과정은 이해를 돕기 위한 가정입니다. 실제 고객 성과로 해석하지 마세요.</p>}<CaseImage image={doc.cover}/></header>
    <nav className="work-contents" aria-label="사례 목차"><a href="#context">고객의 문제</a><a href="#approach">작업과 결과물</a><a href="#comparison">작업 전후</a><a href="#measurement">결과와 판단 지표</a></nav>
    <section id="context"><h2>{item?.cover_question || '어떤 문제가 있었나요?'}</h2><p>{doc.context||doc.before}</p>
      {item&&<details><summary>고객이 검색하고 비교하는 과정 보기</summary><ol className="buyer-journey">{solutionDetails[item.slug].journey.map(([stage, question, answer]) =>
        <li key={stage}><div><strong>{stage}</strong><h3>{question}</h3><p>{answer}</p></div></li>
      )}</ol></details>}
    </section>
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
    <section id="measurement"><h2>{doc.kind==='example'?'어떤 변화를 목표로 하나요?':'작업 후 어떤 결과가 있었나요?'}</h2><p>{doc.result}</p>{item&&<><p>{item.definition}을 셉니다. 아래 수치는 가상 시나리오의 기준과 목표입니다.</p>
      <table><caption>같은 월 처리량 {item.volume}건 기준</caption><thead><tr><th scope="col">측정 항목</th><th scope="col">가정한 기준</th><th scope="col">설계 목표</th></tr></thead>
        <tbody><tr><th scope="row">{item.kpi}</th><td>{item.baseline}건</td><td>{item.target}건</td></tr>
        <tr><th scope="row">건당 처리 시간</th><td>{item.minutes_before}분</td><td>{item.minutes_after}분</td></tr></tbody>
      </table>
      <p>목표 처리 시간에 도달하면 월 {Number(hours.toFixed(1))}시간을 다른 업무에 쓸 수 있습니다. 시간당 3만 원을 적용하고 월 도구비 {operatingCost.toLocaleString('ko-KR')}원을 빼면 약 {value.toLocaleString('ko-KR')}원에 해당합니다. 이 계산에서는 초기 도입 비용을 제외했습니다.</p></>}
    </section>
    <aside className="work-end"><a href="/services/#compare">서비스별 결과물 비교하기 →</a><a className="fn-button" href="/contact/">비슷한 프로젝트 문의하기 →</a><a href={'/work/' + related.slug + '/'}>다음 사례 · {related.title} →</a></aside>
  </article>;
}
