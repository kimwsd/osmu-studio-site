import {IllustratedServiceHero} from './illustrated-service-hero';
import {auditLink, servicePaths, services} from '@/lib/funnel-catalog';
import type {offerGuides} from '@/lib/offer-guides';

export function OfferGuide({offer, hasHero=false}: {offer: typeof offerGuides[number]; hasHero?:boolean}) {
  const {guide} = offer;
  const onpage=offer.path==='/services/onpage';
  return <>{onpage&&<IllustratedServiceHero service="onpage"/>}<article className="fn-section fn-page fn-offer-guide">
    <header>
      <a className="fn-intake-switch" href={offer.overview}>← {offer.backLabel}</a>
      {!hasHero&&!onpage&&<h1>{offer.title}</h1>}
      {hasHero?<h2>의뢰 준비부터 결과물 인계까지</h2>:<><h2>{guide.question}</h2><p>{guide.answer}</p></>}
    </header>
    <section className="fn-row"><h2>상담 전에 무엇을 준비하나요?</h2><p>{guide.prepare}</p></section>
    <section className="fn-row"><h2>어떤 순서로 진행하나요?</h2>
      <ol className="fn-offer-steps">{guide.steps.map(([title, body]) =>
        <li key={title}><h3>{title}</h3><p>{body}</p></li>
      )}</ol>
    </section>
    <section className="fn-row" id={onpage?'project-scope':undefined}><h2>무엇을 받고 어떻게 쓰나요?</h2><p>{guide.takeaway}</p></section>
    {!hasHero&&<section className="fn-row"><h2>가상 적용 예시</h2><p>{guide.example}</p></section>}
    {offer.related.length > 0 && <section className="fn-row"><h2>어떤 서비스를 함께 쓰나요?</h2>
      <ul>{offer.related.map(id => {
        const service = services.find(([key]) => key === id)!;
        return <li key={id}><a href={servicePaths[id] + '/'}>{service[1]}</a> · {service[3]}</li>;
      })}</ul></section>}
    <section className="fn-row"><h2>의뢰 전에 자주 묻는 질문</h2><div>
      {guide.faq.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
    </div></section>
    <footer><p>의뢰할 범위와 견적은 프로젝트 문의에서 상담할 수 있습니다. 첫 점검을 원하시면 대표 페이지 한 곳의 제목·설명, 고객이 찾는 답, 모바일 문의 경로를 무료로 살펴봅니다.</p>
      <div className="fn-actions"><a className="fn-button" href="/contact/">프로젝트 문의</a><a className="fn-button alt" href={auditLink}>무료 1차 진단 신청</a></div>
    </footer>
  </article></>;
}
