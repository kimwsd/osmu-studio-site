import {offerGuides} from '@/lib/offer-guides';
import {OfferGuide} from './offer-guide';
import {auditLink,blueprints,faqs,resources,servicePaths,services,solutionLinks,toolsList} from '@/lib/funnel-catalog';
import {AuditTool,DeckButton,LeadForm,Roas,SituationTabs} from './funnel-controls';
import {articles} from '@/lib/content';
import {DeskTool} from './desk-interactive';
import {InsightCards} from './insight-cards';
import {SpeechBubbles} from './speech-bubbles';
import {PlatformMarquee} from './platform-marquee';
const cards=articles.map(({slug,category,title,cover,summary,date})=>({slug,category,title,cover,summary,date}));
function Actions(){return <div className="fn-actions"><a className="fn-button" href={auditLink}>무료 진단 신청하기 <span aria-hidden="true">→</span></a><DeckButton>서비스 소개서 받기</DeckButton></div>}
function Bottom(){return <section className="fn-bottom"><h2>우리 홈페이지에서 고객이 답을 찾고 문의할 수 있는지 무료로 확인해 보세요</h2><div className="fn-actions"><a className="fn-button" href={auditLink}>무료 1차 진단 신청하기 →</a><DeckButton>서비스 소개서 다운로드</DeckButton></div></section>}
function ToolLinks(){return <div className="fn-grid">{toolsList.map(([id,t,d])=><a className="fn-card" href={'/tools/'+id+'/'} key={id}><h3>{t} ↗</h3><p>{d}</p></a>)}</div>}
export function HomeFunnel(){return <div className="fn-page">
 <section className="fn-hero">
   <video aria-hidden="true" autoPlay loop muted playsInline poster="/funnel-media/columns-cover.webp" src="/funnel-media/columns-1080.mp4"/>
   <div>
     <p className="fn-badge">네이버 · 구글 · AI 검색</p>
     <h1>검색에서 발견되고,<br/>AI가 인용하는 브랜드로</h1>
     <p>오스무스튜디오가 고객의 질문을 분석하고,<br/>답과 근거를 담은 홈페이지와 콘텐츠를 함께 만듭니다.</p>
     <Actions/><small>사이트를 살펴보고 이메일로 먼저 답드립니다.</small>
   </div>
 </section>
 <section className="fn-section fn-concerns"><h2>홈페이지도 있고 광고도 돌리는데,<br/>왜 유효 문의는 쌓이지 않을까요?</h2><SpeechBubbles>{[
 ['보기 좋게만 만든 홈페이지, 고객의 검색 의도가 빠져 있습니다','상품명은 적혀 있어도 가격 기준과 사용 조건이 빠지면 비교 중인 고객이 답을 찾기 어렵습니다.'],
 ['클릭당 단가(CPC)만 오르는 광고, 랜딩 후 이탈을 막지 못합니다','광고에서 본 혜택이 도착 페이지에 있는지, 모바일에서 상담까지 이어지는지 살펴봅니다.'],
 ['수작업으로 흩어진 문의와 데이터, 성장을 복제할 수 없습니다','광고 보고서의 클릭과 영업팀의 접수 건수가 다르면 다음 달에 늘릴 광고를 고르기 어렵습니다.']
 ].map(([t,d])=><li className="fn-bubble" key={t}><h3>{t}</h3><p>{d}</p></li>)}</SpeechBubbles></section>
 <section className="fn-stage" id="approach"><div className="fn-section"><h2>오스무스튜디오는 고객의 검색 여정 전체를 하나의 전환 시스템으로 연결합니다</h2><ol>{[
 ['발견 및 유입 확보','3EO 최적화와 네이버·카카오·구글·메타·유튜브 광고로 구매 질문에 답할 접점을 마련합니다.'],
 ['비교 및 신뢰 설득','멀티포맷 콘텐츠로 가격·사용 조건·선택 기준을 설명합니다.'],
 ['행동 유도 및 DB 확보','온페이지와 검색여정을 정리하고 전환형 홈페이지에서 필요한 자료와 문의 양식을 연결합니다.'],
 ['측정 및 운영 자동화','AX로 접수·담당자 배정·반복 보고를 연결하고 누락을 확인합니다.']
 ].map(([t,d],i)=><li key={t}><span>STAGE 0{i+1}</span><div><h3>{t}</h3><p>{d}</p></div></li>)}</ol></div></section>
 <PlatformMarquee/>
 <section className="fn-section"><h2>지금 우리 사업에는 어디부터 손대야 할까요?</h2><SituationTabs/></section>
 <section className="fn-section"><h2>먼저 직접 점검해 보세요</h2><ToolLinks/></section>
 <section className="fn-section"><h2>검색에서 문의까지, 어떻게 설계할까요?</h2><div className="fn-grid two"><a href="/cases/#measured" className="fn-card"><small>실측 리포트</small><h3>오스무스튜디오 자체 3EO·전환 아키텍처 실측 기록 ↗</h3><p>운영 URL 세 곳에서 대표 주소, 본문 제목, 문의 폼을 확인했습니다.</p></a><a href="/cases/#blueprints" className="fn-card"><small>설계 블루프린트</small><h3>업종별 고객검색여정·3EO 표준 블루프린트 3종 ↗</h3><p>B2B SaaS, 전문 서비스, 자사몰의 전환 병목과 납품물을 확인하세요.</p></a></div></section>
 <section className="fn-section" id="faq"><h2>상담 전에 많이 묻는 질문</h2>{faqs.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</section>
 <section className="fn-section"><h2>실무에서 확인한 인사이트</h2><InsightCards items={cards.slice(0,3)} compact/><a href="/insights/">인사이트 전체 보기 →</a></section>
 <Bottom/></div>}
export function FunnelPage({path}:{path:string}){
 const offer=offerGuides.find(item=>item.path===path);
 if(offer)return <OfferGuide offer={offer}/>;
 const slug=path.split('/').pop()!;
 if(path==='/services')return <div className="fn-section fn-page"><h1>우리 고객이 멈추는 곳에서 시작하는 일곱 가지 서비스</h1><p>발견, 비교, 문의, 접수 이후까지 필요한 범위를 골라 진행합니다.</p>{services.map(([key,t,d,o])=><section id={key} className="fn-row" key={key}><h2>{t}</h2><div><p>{d}</p><strong>받는 결과물</strong><p>{o}</p><a className="fn-intake-switch" href={servicePaths[key]+'/'}>{t} 자세히 보기 →</a></div></section>)}<Bottom/></div>;
 if(path==='/cases')return <div className="fn-section fn-page"><h1>설계 블루프린트</h1><section id="measured"><p className="fn-badge">Case 01 · 실측 기록</p><h2>오스무스튜디오 자체 3EO·전환 아키텍처 실측 기록</h2><p>2026년 12월 5일 osmu-studio.com 운영 페이지의 첫 HTML 응답을 확인했습니다. 아래 값은 개편 전 구조를 다시 비교할 수 있는 기준입니다.</p><div className="fn-scroll"><table><caption>운영 페이지 직접 요청 결과</caption><thead><tr>{['주소','HTTP','H1','문의 폼','JSON-LD 블록'].map(x=><th key={x}>{x}</th>)}</tr></thead><tbody>{[['/',0,1],['/contact/',1,3],['/insights/',0,1]].map(([url,forms,schemas])=><tr key={url}><th>{url}</th><td>200</td><td>1</td><td>{forms}</td><td>{schemas}</td></tr>)}</tbody></table></div><p>세 주소의 대표 URL이 모두 요청한 주소와 일치했습니다. 홈에서 문의로 이동한 뒤에야 폼이 나타났습니다. 이번 개편에서는 자료를 읽는 자리에서도 이메일 한 칸으로 신청할 수 있게 설계했습니다.</p></section><section id="blueprints"><h2>업종별 표준 설계 3종</h2>{blueprints.map(([t,p,s,o],i)=><div className="fn-row" id={solutionLinks[i][0]} key={t}><h3>{t}</h3><dl><dt>핵심 전환 병목</dt><dd>{p}</dd><dt>3EO·검색여정 해결 구조</dt><dd>{s}</dd><dt>납품 산출물</dt><dd>{o}</dd><dt>진행 단계와 준비 자료</dt><dd><a href={solutionLinks[i][1]+'/'}>{t} 솔루션 자세히 보기 →</a></dd></dl></div>)}</section><Bottom/></div>;
 if(path==='/pricing')return <div className="fn-section fn-page"><h1>비용과 의뢰 범위</h1><p>대표 페이지 한 곳의 기본 점검과 개선 의견은 무료입니다. 아래 정밀 진단과 구축·운영은 별도로 의뢰할 때 비용이 발생합니다.</p>{[
 ['유료 정밀 진단','3EO·고객검색여정 정밀 진단 스프린트','5영업일 완료 · 정액제. 상담 전에 금액을 개별 안내합니다. 본 프로젝트 계약 시 스프린트 비용을 100% 차감합니다.','URL별 온페이지·JSON-LD 진단표, 경쟁사 AI 출처 비교표, 전환 개선 화면 구성안'],
 ['통합 구축','전환형 홈페이지 제작 + 3EO·온페이지 통합 세팅','제작 페이지 수, 문의 연동 범위, 기존 자료를 확인해 견적과 납기를 정합니다.','반응형 홈페이지, 검색 메타데이터, 문의 접수 경로와 검수 기록'],
 ['성장 운영','5대 매체 퍼포먼스 + 멀티포맷 콘텐츠 + AX 자동화 리테이너','채널·콘텐츠 수량·자동화할 반복 업무를 정하고 월 운영 범위를 합의합니다.','광고 실험안, 글·이미지·영상, 자동화 작업과 월별 성과 리포트']
 ].map(([tier,t,d,o])=><div className="fn-row" key={tier}><div><small>{tier}</small><h2>{t}</h2></div><div><p>{d}</p><strong>받는 결과물</strong><p>{o}</p></div></div>)}<Bottom/></div>;
 if(path==='/contact')return <div className="fn-section fn-contact"><div><h1>프로젝트 문의</h1><p>맡기고 싶은 작업과 희망 일정을 알려주세요. 남겨주신 내용을 바탕으로 진행 범위와 견적에 필요한 사항을 답드립니다.</p><a className="fn-intake-switch" href={auditLink}>사이트를 먼저 점검하고 싶다면 무료 진단 신청 →</a></div><LeadForm kind="project_inquiry"/></div>;
 if(path==='/free-audit')return <div className="fn-section fn-contact"><div>
   <h1>무료 1차 진단 신청</h1>
   <p>고객에게 가장 먼저 보여주는 페이지 한 곳을 보내주세요. 담당자가 아래 세 가지를 직접 살펴보고, 확인한 내용과 먼저 고치면 좋을 한 가지를 알려드립니다.</p>
   <ul className="fn-audit-scope">
    <li><strong>검색에 쓰이는 제목과 설명</strong>페이지 제목과 소개 문구에 브랜드명과 주력 상품·서비스가 드러나는지 확인합니다.</li>
    <li><strong>고객이 찾는 답</strong>첫 화면과 본문에서 누구를 위한 서비스인지, 무엇을 받을 수 있는지 찾을 수 있는지 살펴봅니다.</li>
    <li><strong>모바일 문의 경로</strong>휴대전화 화면에서 문의 버튼을 찾고 연락처나 신청 양식까지 이동해 봅니다.</li>
   </ul>
   <p>영업일 기준 24시간 이내에 남겨주신 연락처로 회신합니다. 결과 안내까지 무료이며 관리자 계정이나 결제 정보는 필요하지 않습니다. 브랜드명만으로 공식 사이트를 찾기 어려우면 주소를 먼저 여쭙습니다.</p>
   <a className="fn-intake-switch" href="/contact/">제작·운영 견적은 프로젝트 문의 →</a>
  </div><LeadForm kind="contact"/></div>;
 if(path==='/insights')return <div className="fn-section"><h1>오스무스튜디오 인사이트</h1><p>고객이 검색하고 비교하고 문의하는 과정에서 직접 확인할 기준을 모았습니다.</p><InsightCards items={cards}/></div>;
 if(path==='/tools')return <div className="fn-section"><h1>무료 진단 도구</h1><p>검색 페이지를 확인하고 광고 성과와 캠페인 링크를 직접 정리하세요.</p><ToolLinks/></div>;
 if(path.startsWith('/guides/')){const doc=resources[slug as keyof typeof resources];return <div className="fn-section"><h1>{doc.title}</h1>{doc.rows.map(([t,d])=><section className="fn-row" key={t}><h2>{t}</h2><p>{d}</p></section>)}<Bottom/></div>}
 if(path==='/tools/utm-builder')return <><DeskTool kind="utm"/><aside className="fn-section"><a className="fn-button" href="/cases/">캠페인 유입이 문의로 이어지는 설계 보기 →</a></aside></>;
 return <div className="fn-section"><h1>{toolsList.find(t=>t[0]===slug)?.[1]}</h1>{slug==='audit'?<AuditTool/>:<><Roas/><a className="fn-button" href={auditLink}>광고 랜딩 전환 진단 신청 →</a></>}</div>
}
