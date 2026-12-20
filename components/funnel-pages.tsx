import {SearchChoices,SearchOffer} from './search-services';
import {searchOffers} from '@/lib/search-offers';
import {CheonanExample} from './cheonan-examples';
import {ServiceComparison} from './service-comparison';
import {JourneyChecklist} from './journey-checklist';
import {FreeAuditIntro} from './free-audit-intro';
import {BuyerJourney} from './customer-journey';
import {serviceExamples} from '@/lib/buyer-decisions';
import {PageContent} from './pages';
import {DirectoryPage} from './published-pages';

import {categoryGuides,insightCategories,publishedMeta} from '@/lib/published-pages';
import {offerGuides} from '@/lib/offer-guides';
import {OfferGuide} from './offer-guide';
import {auditLink,faqs,resources,toolsList} from '@/lib/funnel-catalog';
import {AuditTool,DeckButton,LeadForm,Roas,SituationTabs} from './funnel-controls';
import {articles} from '@/lib/content';
import {DeskTool} from './desk-interactive';
import {InsightCards} from './insight-cards';
import {SpeechBubbles} from './speech-bubbles';
import {PlatformMarquee} from './platform-marquee';
const heroPlatforms=[
 ['ChatGPT','/funnel-media/platforms/marks/chatgpt.png'],
 ['Gemini','/funnel-media/platforms/marks/gemini.svg'],
 ['Claude','/funnel-media/platforms/marks/claude.svg'],
 ['Perplexity','/funnel-media/platforms/marks/perplexity.svg'],
 ['Google','/funnel-media/platforms/marks/google.png'],
 ['NAVER','/funnel-media/platforms/marks/naver.png'],
 ['네이버 버드 (NAVER Bird)','/images/naver-bird.png'],
 ['메타 뮤즈 (Meta Muse)','/images/meta-muse.png'],
 ['피클 (Pickle)','/images/pickle.png'],
] as const;
const cards=articles.map(({slug,category,title,cover,coverAlt,summary,date})=>({slug,category,title,cover,coverAlt,summary,date}));
function Actions(){return <div className="fn-actions"><a className="fn-button" href={auditLink}>무료 진단 신청하기 <span aria-hidden="true">→</span></a><DeckButton>서비스 소개서 받기</DeckButton></div>}
function Bottom(){return <section className="fn-bottom"><h2>우리 홈페이지에서 고객이 답을 찾고 문의할 수 있는지 무료로 확인해 보세요</h2><div className="fn-actions"><a className="fn-button" href={auditLink}>무료 1차 진단 신청하기 →</a><DeckButton>서비스 소개서 다운로드</DeckButton></div></section>}
function ToolLinks(){return <div className="fn-grid">{toolsList.map(([id,t,d])=><a className="fn-card" href={'/tools/'+id+'/'} key={id}><h3>{t} ↗</h3><p>{d}</p></a>)}</div>}
export function HomeFunnel(){return <div className="fn-page">
 <section className="fn-hero">
   <video aria-hidden="true" autoPlay loop muted playsInline poster="/funnel-media/columns-cover.webp" src="/funnel-media/columns-1080.mp4"/>
   <div>
     <div className="fn-platform-logos" role="group" aria-label="검색·AI 서비스">
       {heroPlatforms.map(([name,src])=><img key={src} src={src} width={32} height={32} alt={name} title={name}/>)}
     </div>
     <h1>검색에서 발견되고,<br/>AI가 인용하는 브랜드로</h1>
     <p>오스무 스튜디오(OSMU STUDIO)는 천안에서 전국 기업의 검색 노출을 돕습니다. 구글·네이버 검색부터 AI 답변과 홈페이지, 문의 접수까지 고객이 어디에서 막히는지 확인하고 고칩니다.</p>
     <Actions/><small><a href="/about/">오스무스튜디오는 어떤 일을 하나요? →</a></small>
   </div>
 </section>
 <section className="fn-section fn-concerns"><h2>홈페이지도 있고 광고도 돌리는데,<br/>왜 유효 문의는 쌓이지 않을까요?</h2><SpeechBubbles>{[
 ['“견적 전에 같은 질문이 왜 반복될까요?”','가격이 달라지는 조건과 서비스에 포함되는 범위가 페이지에 없으면 고객은 견적을 요청할 때마다 그 내용을 다시 묻게 됩니다.'],
 ['“광고에서 본 상품이 어디 있는지 못 찾겠어요.”','광고에서 본 혜택이 도착 페이지에 있는지, 모바일에서 상담까지 이어지는지 살펴봅니다.'],
 ['“광고에는 문의 열 건이라는데, 영업팀에는 세 건만 왔어요.”','광고 보고서의 클릭과 영업팀의 접수 건수가 다르면 다음 달에 늘릴 광고를 고르기 어렵습니다.']
 ].map(([t,d])=><li className="fn-bubble" key={t}><h3>{t}</h3><p>{d}</p></li>)}</SpeechBubbles></section>
 <section className="fn-stage" id="approach"><div className="fn-section"><h2>고객이 처음 검색하고 문의를 마칠 때까지</h2><p>지금 막힌 단계부터 살펴보세요. 단계마다 고객이 찾는 답과 오스무가 맡을 수 있는 일이 다릅니다.</p><BuyerJourney/><p>검색 결과에 우리 페이지가 보이지 않나요? <a className="fn-intake-switch" href="/services/3eo/">SEO·AEO·GEO 진단에서 확인하는 항목 →</a></p></div></section>
 <PlatformMarquee/>
 <SearchChoices/>
 <section className="fn-section"><h2>지금 우리 사업에는 어디부터 손대야 할까요?</h2><SituationTabs/><p>여러 문제가 겹친다면 <a className="fn-intake-switch" href="/services/consulting/">마케팅 컨설팅</a>에서 먼저 바꿀 일을 정하거나 <a className="fn-intake-switch" href="/solutions/growth/">기존 사이트의 유입과 문의 실적을 비교</a>해 보세요.</p></section>
 <section className="fn-section"><h2>먼저 직접 점검해 보세요</h2><ToolLinks/></section>
 <section className="fn-section"><h2>우리 업종에서는 어떻게 적용할까요?</h2><div className="fn-grid two"><a href="/work/manufacturing/" className="fn-card"><small>제조 · 가상 사례</small><h3>제품 사양 검색에서 견적 접수까지 ↗</h3><p>도면·수량·납기 정보를 기술 담당자에게 전달하는 과정을 살펴보세요.</p></a><a href="/work/" className="fn-card"><small>Work</small><h3>업종별 작업 사례 전체 보기 ↗</h3><p>적용 서비스와 결과물, 개선 전후를 판단할 기준을 확인하세요.</p></a></div>
 <p>사진을 본 고객의 다음 행동을 설계하려면 <a className="fn-intake-switch" href="/solutions/industries/beauty/">미용실·네일 예약 안내</a>와 <a className="fn-intake-switch" href="/solutions/industries/fashion/">패션 상품의 사이즈 비교 예시</a>를 살펴보세요.</p></section>
 <section className="fn-section" id="faq"><h2>상담 전에 많이 묻는 질문</h2>{faqs.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}<p><a className="fn-intake-switch" href="/faq/">서비스 범위와 준비 자료에 관한 질문 전체 보기 →</a></p></section>
 <section className="fn-section"><h2>실무에서 확인한 인사이트</h2><InsightCards items={cards.slice(0,3)} compact/><a href="/insights/">인사이트 전체 보기 →</a></section>
 <Bottom/></div>}
export function FunnelPage({path}:{path:string}){
 if(path==='/guides/checklist')return <JourneyChecklist title={resources.checklist.title}/>;
 const special=searchOffers.find(item=>item.path===path);
 if(special)return <SearchOffer offer={special}/>;
 const offer=offerGuides.find(item=>item.path===path);
 if(path==='/tools/plan-finder')return <PageContent path={path}/>;
 if(path==='/tools/checklist')return <><PageContent path={path}/><aside className="fn-section"><h2>점검한 뒤 무엇부터 고칠까요?</h2><p>체크 개수는 검색 순위를 예측하지 않습니다. 휴대전화에서 처음 방문한 고객처럼 서비스 설명을 찾고 문의 화면까지 이동해 보세요. 버튼이 작동하지 않으면 그 문제를 먼저 고치고, 설명이 모호하면 대상과 제공 범위를 첫 문단에 적어 보세요.</p><a href="/insights/service-page-answers/">상담 전에 고객이 찾는 다섯 가지 답 보기 →</a></aside></>;
 if(path==='/tools/share-preview')return <><PageContent path={path}/><aside className="fn-section"><h2>실제로 공유한 카드가 예시와 다른 이유는 뭘까요?</h2><p>여기서는 입력한 값으로 예시를 만듭니다. 검색엔진은 검색어에 맞춰 제목이나 설명을 바꿀 수 있고, 메신저는 예전 이미지를 저장해 두기도 합니다. 실제 페이지의 og:title, og:description, og:image와 로그인 없이 이미지 주소가 열리는지 확인하세요.</p><a href="/tools/audit/">공개 페이지의 제목과 설명 점검하기 →</a></aside></>;
 if(path==='/tools/audit')return <article className="fn-section audit-page"><h1>무료 홈페이지 SEO 진단기</h1><p>웹사이트 주소를 입력하면 페이지 제목, 설명, 대표 주소, H1 제목과 구조화 데이터를 바로 점검합니다. 로그인 링크나 개인정보가 포함된 주소는 입력하지 마세요.</p><AuditTool/><CheonanExample path={path}/><section id="interpret"><h2>점검을 통과했는데 검색에 안 보이면 어떻게 하나요?</h2><p>이 도구는 페이지에서 읽을 수 있는 요소를 확인합니다. 실제 등록 여부는 Google Search Console의 URL 검사와 네이버 서치어드바이저에서 확인하세요. 구글에 이미 등록됐다면 어떤 검색어로 노출됐는지 실적 보고서에서 확인하는 것이 다음 단계입니다.</p><p><a href="/insights/seo-indexing-versus-ranking/">색인 문제와 순위 문제 구별하기 →</a></p><a href="/services/3eo/">검색·AI 노출 진단 범위 보기 →</a></section></article>;

 if(path.startsWith('/insights/category/')){
   const category=insightCategories.find(([slug])=>path.endsWith('/'+slug))!;
   const guide=categoryGuides[category[0]];
   return <section className="fn-section"><h1>{category[1]} 인사이트</h1><p>{guide.description}</p><p><a className="fn-intake-switch" href={guide.href}>{guide.label} →</a></p><InsightCards items={cards} filter={category[1]}/></section>;
 }
 if(path==='/services/3eo')return <><DirectoryPage path={path} offer={offer}/><aside className="fn-section fn-row"><h2>SEO·AEO·GEO 대행을 맡기기 전에 무엇을 확인할까요?</h2><div><p>업체에 대표 페이지 한 곳의 수정 전 기록과 수정 후 검증 방법을 요청하세요. 검색은 색인 여부와 비브랜드 검색어 노출을, AI 답변은 같은 질문에서 실제로 연결된 출처와 설명의 정확성을 비교합니다.</p><p><a href="/insights/seo-agency-cost-quote-checklist/">SEO 견적에서 빠지기 쉬운 항목 →</a></p><p><a href="/insights/ai-citation-measurement/">AI 인용과 브랜드 언급을 구분하는 법 →</a></p><a href="/tools/audit/">내 홈페이지부터 점검하기 →</a></div></aside></>;
 if(publishedMeta[path])return <DirectoryPage path={path} offer={offer}/>;
 if(offer){const example=serviceExamples[path.split('/').pop()!];return <><OfferGuide offer={offer}/>{example&&<aside className="fn-section buyer-example"><h2>적용 사례</h2><a href={'/work/'+example[1]+'/'}>{example[0]} · 가상 사례 보기 →</a></aside>}</>}
 const slug=path.split('/').pop()!;
 if(path==='/services')return <div className="fn-section fn-page"><h1>우리 고객이 멈추는 곳에서 시작하는 서비스</h1><p>상담에서 같은 질문을 계속 받으면 콘텐츠 제작을, 답을 읽은 고객이 신청을 마치지 못하면 홈페이지 제작을 살펴보세요. 문의가 접수된 뒤 담당자 배정에서 자주 멈춘다면 업무 자동화부터 검토할 수 있습니다.</p><ServiceComparison/><Bottom/></div>;
 if(path==='/pricing')return <div className="fn-section fn-page"><h1>비용과 의뢰 범위</h1><p>어디가 문제인지 확인하고 싶다면 대표 페이지 한 곳부터 무료로 점검받으세요. 견적이 필요하다면 페이지 수, 제작할 자료, 연결할 업무와 운영 기간을 알려주세요. 같은 홈페이지 제작이라도 이 범위에 따라 금액이 달라집니다. 아래 정밀 진단과 구축·운영은 별도로 의뢰할 때 비용이 발생합니다.</p>{[
 ['유료 정밀 진단','3EO·고객검색여정 정밀 진단 스프린트','5영업일 완료 · 정액제. 상담 전에 금액을 개별 안내합니다. 본 프로젝트 계약 시 스프린트 비용을 100% 차감합니다.','URL별 온페이지·JSON-LD 진단표, 경쟁사 AI 출처 비교표, 전환 개선 화면 구성안'],
 ['통합 구축','전환형 홈페이지 제작 + 3EO·온페이지 통합 세팅','제작 페이지 수, 문의 연동 범위, 기존 자료를 확인해 견적과 납기를 정합니다.','반응형 홈페이지, 검색 메타데이터, 문의 접수 경로와 검수 기록'],
 ['성장 운영','5대 매체 퍼포먼스 + 멀티포맷 콘텐츠 + AX 자동화 리테이너','채널·콘텐츠 수량·자동화할 반복 업무를 정하고 월 운영 범위를 합의합니다.','광고 실험안, 글·이미지·영상, 자동화 작업과 월별 성과 리포트']
 ].map(([tier,t,d,o])=><div className="fn-row" key={tier}><div><small>{tier}</small><h2>{t}</h2></div><div><p>{d}</p><strong>받는 결과물</strong><p>{o}</p></div></div>)}<aside><h2>견적을 비교할 때 무엇을 보면 될까요?</h2><p>페이지 수·원고 작성·측정 설정·공개 후 운영이 각각 어디까지 포함되는지 확인하세요. 이미 보유한 자료와 내부에서 맡을 일을 알려주시면 견적에서 중복되는 작업을 줄일 수 있습니다.</p><a className="fn-button" href="/contact/">필요한 작업으로 견적 문의 →</a></aside><Bottom/></div>;
 if(path==='/contact')return <div className="fn-section fn-contact"><div><h1>프로젝트 문의</h1><p>“제품을 본 구매 담당자가 도면을 첨부해 견적을 요청하면 좋겠어요”처럼 고객에게 기대하는 행동을 적어주세요. 현재 사이트와 희망 일정을 함께 알려주시면, 필요한 화면·자료·연동 범위를 확인해 견적에 필요한 사항을 답드립니다.</p><a className="fn-intake-switch" href={auditLink}>사이트를 먼저 점검하고 싶다면 무료 진단 신청 →</a></div><LeadForm kind="project_inquiry"/></div>;
 if(path==='/free-audit')return <div className="fn-section fn-contact fa-page"><FreeAuditIntro/><div id="audit-request"><LeadForm kind="contact"/></div></div>;
 if(path==='/insights')return <div className="fn-section"><h1>오스무스튜디오 인사이트</h1><p>브랜드가 검색 결과에서 보이지 않으면 SEO부터, AI 답변의 설명이 부정확하면 AEO · GEO부터 읽어보세요. 광고 클릭과 실제 문의 건수가 다를 때 확인할 내용은 데이터 분석에 모았습니다.</p><nav className="fn-actions" aria-label="고민별 시작 가이드"><a href="/insights/seo-indexing-versus-ranking/">구글에 페이지가 안 보일 때 →</a><a href="/insights/ai-citation-measurement/">AI 인용을 확인할 때 →</a><a href="/insights/ga4-lead-not-click/">클릭과 문의가 다를 때 →</a></nav><InsightCards items={cards}/></div>;
 if(path==='/tools')return <div className="fn-section"><h1>무료 진단 도구</h1><p>노출이 고민이면 웹사이트 자가진단기로 대표 페이지를 확인하세요. 예산을 정하는 중이라면 손익분기 ROAS와 광고 예산 계산기를, 광고를 막 집행한다면 캠페인 링크를 구분하는 UTM 빌더를 사용할 수 있습니다.</p><ToolLinks/><p><a href="/resources/">실무 자료와 가이드 보기 →</a></p></div>;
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
