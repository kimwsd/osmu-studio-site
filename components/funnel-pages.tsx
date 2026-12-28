import {OutputGuide} from './output-guide';
import {ProjectScope,SearchDelivery} from "./search-brief";
import {TopicLinks,ScopeLinks} from './buyer-links';
import {MarketingShowcase} from './marketing-showcase';
import {LinkArrow} from './link-arrow';
import {DecisionAnswer} from './decision-answer';
import {SearchComparison} from './search-choices';
import {CheonanGuide} from './cheonan-guide';
import {searchServices} from '@/lib/search-services';
import {business,officialChannels} from '@/lib/business';
import {SearchOffer} from './search-services';
import {searchOffers} from '@/lib/search-offers';
import {CheonanExample} from './cheonan-examples';
import {ServiceComparison} from './service-comparison';
import {JourneyChecklist} from './journey-checklist';
import {FreeAuditIntro} from './free-audit-intro';
import {serviceExamples,exampleHref} from '@/lib/buyer-decisions';
import {PageContent} from './pages';
import {DirectoryPage} from './published-pages';

import {categoryGuides,insightCategories,publishedMeta} from '@/lib/published-pages';
import {offerGuides} from '@/lib/offer-guides';
import {OfferGuide} from './offer-guide';
import {auditLink,resources,toolsList} from '@/lib/funnel-catalog';
import {AuditTool,LeadForm,Roas} from './funnel-controls';
import {DeskTool} from './desk-interactive';
import {InsightCards} from './insight-cards';
import {Bottom,ToolLinks,insightList} from './funnel-shared';
export function FunnelPage({path}:{path:string}){
 if(path==='/cheonan')return <CheonanGuide/>;
 if(path==='/guides/checklist')return <JourneyChecklist title={resources.checklist.title}/>;
 const special=searchOffers.find(item=>item.path===path);
 if(special)return <SearchOffer offer={special}/>;
 const offer=offerGuides.find(item=>item.path===path);
 if(path==='/tools/plan-finder')return <PageContent path={path}/>;
 if(path==='/tools/checklist')return <><PageContent path={path}/><aside className="fn-section"><h2>점검한 뒤 무엇부터 고칠까요?</h2><p>체크 개수는 검색 순위를 예측하지 않습니다. 휴대전화에서 처음 방문한 고객처럼 서비스 설명을 찾고 문의 화면까지 이동해 보세요. 버튼이 작동하지 않으면 그 문제를 먼저 고치고, 설명이 모호하면 대상과 제공 범위를 첫 문단에 적어 보세요.</p><a href="/insights/service-page-answers/">상담 전에 고객이 찾는 다섯 가지 답 보기 →</a></aside></>;
 if(path==='/tools/share-preview')return <><PageContent path={path}/><aside className="fn-section"><h2>실제로 공유한 카드가 예시와 다른 이유는 뭘까요?</h2><p>여기서는 입력한 값으로 예시를 만듭니다. 검색엔진은 검색어에 맞춰 제목이나 설명을 바꿀 수 있고, 메신저는 예전 이미지를 저장해 두기도 합니다. 실제 페이지의 og:title, og:description, og:image와 로그인 없이 이미지 주소가 열리는지 확인하세요.</p><a href="/tools/audit/">공개 페이지의 제목과 설명 점검하기 →</a></aside></>;
 if(path==='/tools/audit')return <article className="fn-section audit-page"><h1>무료 홈페이지 SEO 진단기</h1><p>웹사이트 주소와 업체명, 이메일, 업종을 입력하면 페이지 제목과 설명, 구조화 데이터, 색인 제한, robots.txt, XML 사이트맵 등 최대 12개 항목을 점검합니다. 로그인 링크나 개인정보가 포함된 주소는 입력하지 마세요.</p><AuditTool/><CheonanExample path={path}/><section id="interpret"><h2>점검을 통과했는데 검색에 안 보이면 어떻게 하나요?</h2><p>이 도구는 페이지에서 읽을 수 있는 요소를 확인합니다. 실제 등록 여부는 Google Search Console의 URL 검사와 네이버 서치어드바이저에서 확인하세요. 구글에 이미 등록됐다면 어떤 검색어로 노출됐는지 실적 보고서에서 확인하는 것이 다음 단계입니다.</p><p><a href="/insights/seo-indexing-versus-ranking/">색인 문제와 순위 문제 구별하기 →</a></p><a href="/services/3eo/">검색·AI 노출 진단 범위 보기 →</a></section></article>;

 if(path.startsWith('/insights/category/')){
   const category=insightCategories.find(([slug])=>path.endsWith('/'+slug))!;
   const guide=categoryGuides[category[0]];
   return <section className="fn-section"><h1>{category[1]} 인사이트</h1><p>{guide.description}</p><p><a className="fn-intake-switch" href={guide.href}>{guide.label} →</a></p><TopicLinks category={category[1]}/><InsightCards items={insightList()} filter={category[1]}/></section>;
 }
 if(path==='/services/3eo')return <><DirectoryPage path={path} offer={offer}/><div className="fn-section"><SearchDelivery/></div><aside className="fn-section fn-row"><h2>SEO·AEO·GEO 대행을 맡기기 전에 무엇을 확인할까요?</h2><div><p>업체에 대표 페이지 한 곳의 수정 전 기록과 수정 후 검증 방법을 요청하세요. 검색은 색인 여부와 비브랜드 검색어 노출을, AI 답변은 같은 질문에서 실제로 연결된 출처와 설명의 정확성을 비교합니다.</p><p><a href="/insights/seo-agency-cost-quote-checklist/">SEO 견적에서 빠지기 쉬운 항목 →</a></p><p><a href="/insights/ai-citation-measurement/">AI 인용과 브랜드 언급을 구분하는 법 →</a></p><a href="/tools/audit/">내 홈페이지부터 점검하기 →</a></div></aside></>;
 if(publishedMeta[path])return <DirectoryPage path={path} offer={offer}/>;
 if(offer){const example=serviceExamples[path.split('/').pop()!];return <><OfferGuide offer={offer}/>{example&&<aside className="fn-section buyer-example"><h2>적용 사례</h2><a href={exampleHref(example[1])}>{example[0]} · 적용 예시 보기 →</a></aside>}</>}
 const slug=path.split('/').pop()!;
 if(path==='/services')return <><MarketingShowcase/><div className="fn-section fn-page"><SearchComparison/><ProjectScope/><OutputGuide/><TopicLinks/><ServiceComparison/><DecisionAnswer path={path}/><Bottom/></div></>;
 if(path==='/pricing')return <div className="fn-section fn-page"><header><h1>SEO·GEO 진단과 홈페이지 개선 비용</h1>
   <p>병의원은 진료과와 지점, 법률은 업무 분야, B2C는 상품군, B2B는 제품과 영업 절차를 먼저 확인합니다. SEO·AEO·GEO 진단 범위, 광고 운영과 홈페이지 제작 여부에 따라 비용이 달라집니다. 대표 페이지 한 곳은 무료로 먼저 점검받을 수 있습니다.</p>
   <nav className="route-links" aria-label="진단과 견적"><a href="/free-audit/">무료 진단 신청 <LinkArrow/></a><a href="#paid-scope">유료 작업 범위 ↓</a><a href="/contact/">견적 문의 <LinkArrow/></a></nav>
   </header><div id="paid-scope"><ProjectScope pricing/>{[

 ['통합 구축','홈페이지 제작과 검색 설정','제작 페이지 수, 문의 연동 범위, 기존 자료를 확인해 견적과 납기를 정합니다.','화면 설계서와 반응형 홈페이지, 페이지별 검색 설정표, 문의 접수 검수 기록과 운영 안내서'],
 ['성장 운영','광고·콘텐츠 운영과 업무 자동화','채널·콘텐츠 수량·자동화할 반복 업무를 정하고 월 운영 범위를 합의합니다.','매체별 예산안과 실험 기록, 채널별 원고·이미지·영상, 자동화 흐름도와 다음 달 실행 계획을 담은 성과 보고서']
 ].map(([tier,t,d,o])=><div className="fn-row" key={tier}><div><small>{tier}</small><h2>{t}</h2></div><div><p>{d}</p><strong>받는 결과물</strong><p>{o}</p></div></div>)}</div><OutputGuide pricing/><ScopeLinks/><DecisionAnswer path={path}/><aside><h2>견적을 비교할 때 무엇을 보면 될까요?</h2><p>페이지 수·원고 작성·측정 설정·공개 후 운영이 각각 어디까지 포함되는지 확인하세요. 이미 보유한 자료와 내부에서 맡을 일을 알려주시면 견적에서 중복되는 작업을 줄일 수 있습니다.</p><a className="fn-button" href="/contact/">필요한 작업으로 견적 문의 →</a></aside><Bottom/></div>;
 if(path==='/contact')return <div className="fn-section fn-contact project-contact">
  <div className="project-intro">
   <h1>프로젝트 상담 문의</h1>
   <p>예산과 일정이 미정이어도 괜찮습니다. 예약·상담·구매·견적 요청 중 무엇을 늘리고 싶은지 알려주세요. 환자 정보나 사건 당사자의 개인정보는 적지 마세요.</p>
   <p><strong>{business.name} ({business.englishName})</strong><br/>{business.address}</p><p>상담 이메일 <a href={'mailto:'+business.email}>{business.email}</a> · <a href={officialChannels.kakao}>카카오톡 공식 채널</a></p><p><a href={officialChannels.place}>네이버 플레이스에서 위치 확인</a> · <a href="/about/#company-info">회사 정보</a><br/>{business.consultation}</p>
   <a className="project-audit" href={auditLink}>사이트를 먼저 점검하고 싶다면 무료 진단 신청 →</a>
   <details className="brief-help"><summary>견적 문의 작성 예시</summary><DecisionAnswer path={path}/></details>
  </div>
  <div id="project-brief"><LeadForm kind="project_inquiry"/></div>
 </div>;
 if(path==='/free-audit')return <div className="fn-section fn-contact fa-page"><FreeAuditIntro/><div id="audit-request"><LeadForm kind="contact"/></div></div>;
 if(path==='/insights')return <div className="fn-section"><h1>업종별 마케팅 인사이트</h1><p>병의원과 법률사무소의 상담 안내부터 B2C 구매, B2B 견적까지 검색·AI 답변과 광고 성과를 확인하는 방법을 소개합니다.</p>
   <nav className="route-links" aria-label="주제별 시작 가이드">{searchServices.map(item=><a key={item.key} href={item.guide}>{item.code} · {item.read} <LinkArrow/></a>)}
    <a href="/insights/ga4-lead-not-click/">클릭과 실제 문의 비교 <LinkArrow/></a></nav>
   <TopicLinks/><InsightCards items={insightList()}/><DecisionAnswer path={path}/></div>;
 if(path==='/tools')return <div className="fn-section"><h1>내 홈페이지를 직접 점검해 보세요</h1>
    <p>페이지 주소를 입력해 구글·네이버 검색에 필요한 기본 설정을 확인하세요. AI가 인용한 출처는 실제 답변과 공식 페이지를 따로 대조해야 합니다.</p>
    <nav className="route-links" aria-label="검색 진단 방법"><a href="/tools/audit/">SEO 설정 바로 검사 <LinkArrow/></a><a href="/solutions/brand-check/">AI 답변 대조 방법 <LinkArrow/></a><a href="/free-audit/">오스무에 진단 요청 <LinkArrow/></a></nav>
    <h2>검색·홈페이지 점검</h2><ToolLinks group="search"/><h2>광고비와 유입 측정</h2><ToolLinks group="ads"/><p><a href="/resources/">실무 자료와 가이드 보기 →</a></p></div>;
 if(path.startsWith('/guides/')){const doc=resources[slug as keyof typeof resources];return <div className="fn-section"><h1>{doc.title}</h1>{doc.rows.map(([t,d])=><section className="fn-row" key={t}><h2>{t}</h2><p>{d}</p></section>)}<Bottom/></div>}
 if(path==='/tools/utm-builder')return <><DeskTool kind="utm"/><aside className="fn-section"><h2>뉴스레터와 광고에서 온 방문을 어떻게 구분하나요?</h2><p>같은 이벤트 페이지를 안내해도 뉴스레터에는 출처 newsletter, 매체 email을 입력하고 인스타그램 광고에는 출처 instagram, 매체 paid_social을 입력하세요. 두 링크의 캠페인 이름은 spring_sale처럼 통일합니다.</p><p>외부 채널에 링크를 배포한 뒤 GA4 트래픽 획득 보고서에서 세션 소스/매체와 세션 캠페인을 확인하세요. 사이트 내부 이동에는 UTM을 붙이지 말고 이메일 주소 등 개인정보도 넣지 마세요.</p><p><a href="/insights/utm-campaign-naming/">UTM 이름을 정하는 기준과 예시 →</a></p><a className="fn-button" href="/work/">캠페인 유입이 문의로 이어지는 설계 보기 →</a></aside></>;
 if(path==='/tools/roas')return <article className="fn-section fn-page">
   <header><h1>매체별 ROAS 계산기</h1><p>ROAS는 광고비 대비 광고에 기여가 잡힌 매출의 비율입니다. 같은 기간의 광고비와 광고 기여 매출을 넣어 네이버·카카오·구글·메타·유튜브의 광고수익률을 비교하세요.</p>
     <p><a className="fn-button" href="#roas-input">ROAS 계산하기 ↓</a></p></header>
   <section id="roas-input" tabIndex={-1} aria-labelledby="roas-input-title"><h2 id="roas-input-title">매체별 광고비와 매출 입력</h2><Roas/></section>
   <section className="fn-row"><h2>ROAS 300%면 이익이 났을까요?</h2><div><p>ROAS(%) = 광고 기여 매출 ÷ 광고비 × 100. 광고비 10만 원에 광고 기여 매출 30만 원이면 ROAS는 300%입니다. 광고비 1원당 매출 3원을 뜻하지만 원가·배송비·수수료까지 뺀 이익을 뜻하지는 않습니다.</p><p>여러 매체를 한꺼번에 비교할 때는 같은 주문이 두 곳에 귀속되지 않았는지도 확인하세요.</p><p><a className="fn-button" href="/tools/break-even-roas/">내 손익분기 ROAS 확인하기 →</a></p><p><a href="/tools/ad-metrics/">클릭당·전환당 비용도 계산하기 →</a></p></div></section>
 </article>;
 return <div className="fn-section"><h1>{toolsList.find(t=>t[0]===slug)?.[1]}</h1><AuditTool/></div>
}
