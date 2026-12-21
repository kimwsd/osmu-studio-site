import hero from '@/lib/hero-poster.generated.json';
import {SearchChoices} from './search-choices';
import {BuyerJourney} from './customer-journey';
import {auditLink,faqs} from '@/lib/funnel-catalog';
import {DeckButton,SituationTabs} from './funnel-controls';
import {InsightCards} from './insight-cards';
import {SpeechBubbles} from './speech-bubbles';
import {PlatformMarquee} from './platform-marquee';
import {Bottom,ToolLinks,cards} from './funnel-shared';

const heroPlatforms=[
 ['ChatGPT','/funnel-media/platforms/marks/chatgpt.png'],
 ['Gemini','/funnel-media/platforms/marks/gemini.svg'],
 ['Claude','/funnel-media/platforms/marks/claude.svg'],
 ['Perplexity','/funnel-media/platforms/marks/perplexity.svg'],
 ['Google','/funnel-media/platforms/marks/google.png'],
 ['NAVER','/funnel-media/platforms/marks/naver.png'],
 ['네이버 버드 (NAVER Bird)','/images/naver-bird-64.webp'],
 ['메타 뮤즈 (Meta Muse)','/images/meta-muse.png'],
 ['피클 (Pickle)','/images/pickle-64.webp'],
] as const;
function Actions(){return <div className="fn-actions"><a className="fn-button" href={auditLink}>무료 진단 신청하기 <span aria-hidden="true">→</span></a><DeckButton>서비스 소개서 받기</DeckButton></div>}
export function HomeFunnel(){return <div className="fn-page">
 <section className="fn-hero">
   <video aria-hidden="true" autoPlay loop muted playsInline poster={hero.poster} preload="none">
     <source media="(min-width: 901px) and (prefers-reduced-motion: no-preference)" src="/funnel-media/columns-1080.mp4" type="video/mp4"/>
   </video>
   <div>
     <div className="fn-platform-logos" role="group" aria-label="검색·AI 서비스">
       {heroPlatforms.map(([name,src])=><img key={src} fetchPriority="low" decoding="async" src={src} width={32} height={32} alt={name} title={name}/>)}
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
