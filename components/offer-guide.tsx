import {ServiceScope} from './service-comparison';
import {IllustratedServiceHero} from './illustrated-service-hero';
import {auditLink, servicePaths, services} from '@/lib/funnel-catalog';
import type {offerGuides} from '@/lib/offer-guides';

const commerceOptions=[
  ['광고 도구 도입','팀이 직접 운영하고 있지만 입찰·리포트처럼 반복 업무에 시간이 많이 들 때','자사몰·매체 연동, 주문 중복 제거, 데이터 내보내기, 구독비'],
  ['기존 계정 자체 운영','광고를 맡을 팀은 있지만 구매 감소 원인을 먼저 좁혀야 할 때','광고 메시지와 상세페이지 일치, 옵션·결제 이탈, 확정 주문 집계'],
  ['운영·개선 의뢰','집행 담당자가 부족하거나 광고·랜딩·측정을 함께 손봐야 할 때','매체와 예산 배분, 소재 실험, 랜딩 수정 범위, 구매·취소 대조 리포트'],
] as const;

function CommerceOptions(){
  return <section className="fn-row" aria-labelledby="commerce-options-title">
    <h2 id="commerce-options-title">광고 도구가 필요할까요, 운영을 맡길 파트너가 필요할까요?</h2>
    <div>
      <p>집행은 잘되지만 반복 업무가 많으면 도구를 먼저 비교하세요. 광고 클릭은 많은데 구매가 적다면, 새 도구를 사기 전에 광고에서 본 상품과 가격이 상세페이지·결제 단계까지 같은지 확인하는 편이 좋습니다.</p>
      <div className="guide-table-wrap"><table className="guide-table">
        <caption>자사몰 광고 운영 방식별 선택 기준</caption>
        <thead><tr><th scope="col">선택지</th><th scope="col">이런 팀에 맞아요</th><th scope="col">먼저 확인할 것</th></tr></thead>
        <tbody>{commerceOptions.map(([name,fit,check])=><tr key={name}><th scope="row">{name}</th><td>{fit}</td><td>{check}</td></tr>)}</tbody>
      </table></div>
      <p>오스무는 광고 소프트웨어 판매사가 아닙니다. 자사몰의 광고·상세페이지·구매 기록을 대조해 먼저 고칠 곳을 찾고, 필요한 운영·제작 범위를 함께 정합니다.</p>
      <ul><li><a href="/solutions/industries/ecommerce/">이커머스 구매 흐름 점검 범위 보기</a></li><li><a href="/services/performance/">광고 운영과 성과 측정 범위 보기</a></li>
        <li><a href="/tools/break-even-roas/">원가와 배송비로 손익분기 ROAS 계산하기</a></li>
        <li><a href="/solutions/industries/fashion/">패션 상품의 소재와 실측 비교 방법</a></li></ul>
      <p><a className="fn-button" href="/contact/?service=performance">자사몰 광고 운영 범위 상담하기 →</a></p>
    </div>
  </section>;
}

export function OfferGuide({offer, hasHero=false}: {offer: typeof offerGuides[number]; hasHero?:boolean}) {
  const {guide} = offer;
  const onpage=offer.path==='/services/onpage';
  return <>{onpage&&<IllustratedServiceHero service="onpage"/>}<article className="fn-section fn-page fn-offer-guide">
    <header>
      {!offer.path.startsWith('/solutions/')&&<a className="fn-intake-switch" href={offer.overview}>← {offer.backLabel}</a>}
      {!hasHero&&!onpage&&<h1>{offer.title}</h1>}
      {hasHero&&!offer.path.startsWith('/solutions/')?<h2>의뢰 준비부터 결과물 인계까지</h2>:<><h2>{guide.question}</h2><p>{guide.answer}</p></>}
      <nav className="route-links" aria-label="의뢰 안내 바로가기">
        <a href="#offer-prepare">준비할 자료 ↓</a>
        <a href="#offer-output">인계받을 결과물 ↓</a>
        {offer.path.startsWith('/services/')&&<a href="#quote-scope">견적 기준 ↓</a>}
        <a href="#offer-questions">자주 묻는 질문 ↓</a>
      </nav>
    </header>
    {offer.path==='/services/3eo'&&<section className="fn-row" id="agent-search">
      <h2>AI가 업체를 비교할 때 어떤 정보를 확인할까요?</h2>
      <div>
        <p>AI 에이전트 검색 최적화(ASO)는 고객이 맡긴 일을 기준으로 점검합니다. 예를 들어 “홈페이지 제작과 검색 최적화를 함께 맡길 곳을 찾아줘”라는 요청이라면 다음 세 가지를 확인해 보세요.</p>
        <ol className="fn-offer-steps">
          <li>공식 페이지에서 <a href="/services/website/">홈페이지 제작</a>과 검색 최적화의 작업 범위와 결과물을 구분할 수 있나요?</li>
          <li><a href="/work/">작업 사례</a>의 수치가 실제 결과인지 가상의 목표인지 확인할 수 있나요?</li>
          <li>비용을 결정하는 조건을 읽고 <a href="/contact/">프로젝트 문의</a>에 필요한 자료와 절차를 찾을 수 있나요?</li>
        </ol>
        <p>AI 답변에 나온 업체명과 출처, 그 링크를 통한 방문, 접수된 문의는 각각 별도로 확인합니다.</p>
      </div>
    </section>}
    {offer.path==='/solutions/commerce'&&<CommerceOptions/>}
    <section id="offer-prepare" className="fn-row"><h2>상담 전에 무엇을 준비하나요?</h2><p>{guide.prepare}</p></section>
    <section className="fn-row"><h2>어떤 순서로 진행하나요?</h2>
      <ol className="fn-offer-steps">{guide.steps.map(([title, body]) =>
        <li key={title}><h3>{title}</h3><p>{body}</p></li>
      )}</ol>
    </section>
    <section className="fn-row" id={onpage?'project-scope':undefined}><h2 id="offer-output">무엇을 받고 어떻게 쓰나요?</h2><p>{guide.takeaway}</p></section>
    {(!hasHero||offer.path.startsWith('/solutions/'))&&<section className="fn-row"><h2>가상 적용 예시</h2><p>{guide.example}</p></section>}
    {offer.related.length > 0 && <section className="fn-row"><h2>어떤 서비스를 함께 쓰나요?</h2>
      <ul>{offer.related.map(id => {
        const service = services.find(([key]) => key === id)!;
        return <li key={id}><a href={servicePaths[id] + '/'}>{service[1]}</a> · {service[3]}</li>;
      })}</ul></section>}
    {['/services/website','/services/onpage'].includes(offer.path)&&<section className="fn-row">
      <h2>페이지를 공개한 뒤 무엇을 검수하나요?</h2>
      <div><p><a href="/tools/audit/">홈페이지 SEO 진단기</a>에서 새 주소의 제목과 대표 URL을 확인하세요. 구글과 네이버에 실제 등록된 주소도 대조합니다.</p>
      <p>서비스 조건이 바뀌었다면 <a href="/solutions/brand-check/">홈페이지 GEO 점검</a>으로 공식 안내와 AI 답변이 같은 조건을 설명하는지 살펴보세요.</p></div>
    </section>}
    <ServiceScope path={offer.path}/>
    <section className="fn-row"><h2 id="offer-questions">의뢰 전에 자주 묻는 질문</h2><div>
      {guide.faq.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
    </div></section>
    <footer><p>의뢰할 범위와 견적은 프로젝트 문의에서 상담할 수 있습니다. 무료 1차 진단에서는 지역·검색어별 경쟁사 노출과 AI 인용 출처를 비교하고 홈페이지 개선 방향을 알려드립니다.</p>
      <div className="fn-actions"><a className="fn-button" href="/contact/">프로젝트 문의</a><a className="fn-button alt" href={auditLink}>무료 1차 진단 신청</a></div>
    </footer>
  </article></>;
}
