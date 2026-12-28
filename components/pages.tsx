import {FieldNote} from "./field-note";
import {TopicLinks} from './buyer-links';
import {LinkArrow} from './link-arrow';
import {ViewCount,NewInsight} from './insight-stats';
import stats from './insight-stats.module.css';
import {publicArticles} from '@/lib/insight-release';
import {insightThumb} from '@/lib/insight-cards';
import {searchIntents} from '@/lib/search-intents';
import {DecisionAnswer} from './decision-answer';
import {InsightRail,ReadingIndex} from './reading-index';
import {directory} from '@/lib/service-directory';
import {IllustratedServiceHero} from "./illustrated-service-hero";
import {LeadForm} from './funnel-controls';
import {insightCategories} from '@/lib/published-pages';
import {ResearchAtlas} from './research-atlas';
import {EngagementOptions,WebsiteMethod} from './engagement-options';
import {SearchJourney,SearchDemandSample} from './search-journey';
import {InsightSections} from './insight-sections';
import {SiteVerification} from './site-verification';
import {ServiceFAQ} from './service-faq';
import {Company,Desk,ServiceScopes,ServiceCatalogue} from './desk-company';
import {DeskTool} from './desk-interactive';

import {ContactFilm} from './contact-film';
import {Privacy} from './privacy';
import {AnalyticsDetail} from './analytics-detail';
import {SolutionBody,SolutionOverview} from './solution-detail';
import {business} from '@/lib/business';
import {ExampleFigure,LeadSample} from './insight-figures';
import {articleExample} from '@/lib/editorial/insight-examples';
import {ArticleBlocks} from './article-blocks';
import {GeneratedImage,ServiceArtwork} from './visuals';
import Link from 'next/link';
import {ServiceDirectory} from './service-directory';
import {MessageCircleMore,ArrowRight,ArrowUpRight,Search,Orbit,ChartNoAxesCombined,Layers,Check,Compass,FileText,MousePointer2} from 'lucide-react';
import {services,solutions,articles,faqs,categories,canonicalContentHref} from '@/lib/content';
import {ServiceTabs,ArticleCard,Blog,ContactForm,PlanFinder,Checklist,Share} from './interactive';
import {baseUrl,JsonLd,insightDetails,insightSchema} from '@/lib/seo';
export function Button({href='/contact/',children='프로젝트 상담하기',outline=false}:{href?:string;children?:React.ReactNode;outline?:boolean}){return <Link className={'button '+(outline?'outline':'')} href={canonicalContentHref(href)}>{children}<ArrowUpRight size={17}/></Link>}
export function SectionHead({label,title,desc}:{label:string;title:string;desc?:string}){return <div className="section-head"><span className="eyebrow">{label}</span><h2>{title}</h2>{desc&&<p>{desc}</p>}</div>}
export function PageHero({label,title,desc}:{label:string;title:string;desc:string}){return <section className="page-hero"><div className="container"><span className="eyebrow">{label}</span><h1>{title}</h1><p>{desc}</p></div></section>}
export function Crumbs({label,parent,schemaId,emitSchema=true}:{emitSchema?:boolean;schemaId?:string;label:string;parent?:{name:string;href:string}}){const items=[{name:'홈',href:'/'},...(parent?[{...parent,href:canonicalContentHref(parent.href)}]:[]),{name:label,href:''}];return <><nav className="breadcrumbs container" aria-label="현재 위치">{items.map((item,i)=><span key={i}>{i>0&&<span className="crumb-separator">/</span>}{item.href?<Link href={item.href}>{item.name}</Link>:<span aria-current="page">{item.name}</span>}</span>)}</nav>{emitSchema&&<JsonLd data={{'@context':'https://schema.org','@type':'BreadcrumbList','@id':schemaId,itemListElement:items.map((x,i)=>({'@type':'ListItem',position:i+1,name:x.name,...(x.href?{item:baseUrl+x.href}: {})}))}}/>}</>}
export function FAQ(){return <><JsonLd data={{"@context":"https://schema.org","@type":"FAQPage","@id":baseUrl+'/faq/#webpage',url:baseUrl+'/faq/',name:'검색 최적화를 맡기기 전에 자주 묻는 질문',inLanguage:'ko-KR',isPartOf:{'@id':baseUrl+'/#website'},publisher:{'@id':baseUrl+'/#organization'},breadcrumb:{'@id':baseUrl+'/faq/#breadcrumb'},mainEntity:faqs.map(f=>({"@type":"Question",name:f.q,acceptedAnswer:{"@type":"Answer",text:f.a}}))}}/><div className="faq-list">{faqs.map(f=><details key={f.q}><summary>{f.q}<span aria-hidden="true">+</span></summary><p>{f.a}</p></details>)}</div></>}
function HeroGraphic(){return <figure className="generated-hero"><GeneratedImage name="hero" priority/><figcaption><span>01 DISCOVER / 02 UNDERSTAND / 03 CONNECT</span><span>3EO · ONE CONNECTED JOURNEY</span></figcaption></figure>}
export function Home(){return <><section className="home-hero container"><span className="eyebrow hero-kicker"><span className="live-dot"/> SEO · AEO · GEO MARKETING</span><h1>검색에서 발견되고,<br/>답변에서 <span className="highlight">선택되는 브랜드.</span></h1><p>OSMU STUDIO는 검색과 AI를 고려한 웹사이트·콘텐츠·마케팅을 만듭니다. 핵심 서비스 3EO는 SEO·AEO·GEO를 함께 설계합니다.<br className="mobile-break"/> 컨설팅부터 웹사이트 구축, 콘텐츠 제작·발행, 퍼포먼스 마케팅과 데이터 분석까지 함께합니다.</p><div className="actions"><Button>우리 브랜드의 다음 단계 상담하기</Button><Button outline href="/services/">서비스 살펴보기</Button></div><HeroGraphic/></section><section className="manifesto"><div className="container"><span className="eyebrow">WHY 3EO</span><h2>검색은 시작이고,<br/>목표는 비즈니스의 성장입니다.</h2><div className="three-pillars">{[['SEO','발견되는 기반','검색엔진이 읽을 수 있는 사이트와 콘텐츠'],['AEO','질문에 맞는 답','고객이 궁금해하는 조건과 선택 기준'],['GEO','신뢰할 수 있는 출처','브랜드 사실과 확인 가능한 근거']].map(([t,s,d])=><div key={t}><strong>{t}</strong><h3>{s}</h3><p>{d}</p></div>)}</div><Link href="/about/" className="text-link light">3EO의 접근 방식 <ArrowRight size={18}/></Link></div></section><section className="section container"><SectionHead label="THE QUESTIONS WE HEAR" title={'고객은 찾고 있는데,\n우리 브랜드에 도착하고 있나요?'} desc="고객의 질문과 우리 브랜드 사이, 끊어진 연결을 먼저 살펴봅니다."/><div className="problem-grid">{[[Search,'사이트는 있는데, 검색에서 찾기 어려워요.','페이지 구조와 검색 의도가 연결돼 있는지 확인합니다.'],[Orbit,'AI 답변에 우리 서비스가 다르게 나와요.','공식 정보와 질문별 근거를 일관되게 정리합니다.'],[ChartNoAxesCombined,'유입은 있는데, 문의가 어디서 오는지 몰라요.','클릭부터 접수까지 같은 기준으로 측정합니다.']].map(([Icon,t,d],i)=>{const I=Icon as typeof Search;return <div className="problem" key={i}><div className={'problem-art problem-'+i}><GeneratedImage name={['seo','aeo-geo','analytics'][i]} decorative/><span>0{i+1}</span></div><h3>{t as string}</h3><p>{d as string}</p></div>})}</div></section><section className="section soft"><div className="container"><SectionHead label="OUR SOLUTIONS" title={'발견부터 전환까지,\n필요한 실행을 하나의 흐름으로.'}/><ServiceTabs/></div></section><section className="section container"><SectionHead label="BUILT AROUND YOUR BUSINESS" title="비즈니스의 상황에 맞는 시작점" desc="사업의 형태와 지금의 과제에 따라 우선순위가 달라집니다."/><div className="solution-grid">{solutions.map((s,i)=><Link href={'/solutions/'+s.slug+'/'} key={s.slug}><span className="eyebrow">0{i+1} / {s.label}</span><h3>{s.name}</h3><p>{s.desc}</p><ArrowUpRight size={24}/></Link>)}</div></section><section className="section soft"><div className="container"><SectionHead label="HOW WE WORK" title="먼저 확인하고, 함께 실행합니다."/><ProcessRows compact/></div></section><section className="section container"><SectionHead label="INSIGHTS" title="더 나은 질문이, 다음 성장을 만듭니다."/><div className="article-grid">{articles.slice(0,3).map((a,i)=><ArticleCard key={a.slug} article={a} index={i}/>)}</div><div className="center"><Button href="/insights/" outline>인사이트 전체 보기</Button></div></section><section className="section container faq-section"><SectionHead label="BEFORE WE START" title="자주 묻는 질문"/><FAQ/></section></>}
const process=[['Discover','현황과 질문을 확인합니다','목표·서비스·공개 자료와 기존 페이지를 살펴봅니다. 확인한 사실과 추가 자료가 필요한 항목을 나눕니다.','현황표 · 질문 목록 · 기준선'],['Define','먼저 해야 할 일을 정합니다','고객 질문을 페이지와 연결하고, 문제의 영향과 실행 범위를 기준으로 우선순위를 정합니다.','페이지 맵 · 범위 · 실행 순서'],['Build','콘텐츠와 접점을 만듭니다','웹사이트·콘텐츠·캠페인을 연결해 구현합니다. 제공 범위와 근거, 다음 행동이 이어지도록 설계합니다.','페이지 · 콘텐츠 · 이벤트 정의'],['Verify','작동과 결과를 구분해 봅니다','모바일·링크·폼을 검수하고 공개 후 검색·AI 인용·문의 결과를 정해진 조건에서 관측합니다.','QA 기록 · 관측표 · 개선 과제']];
export function ProcessRows({compact=false}:{compact?:boolean}){return <div className="process-list">{process.map(([en,t,d,out],i)=><div key={en}><span className="process-number">0{i+1}</span><div><span className="eyebrow">{en}</span><h3>{t}</h3></div><div><p>{d}</p>{!compact&&<span className="deliverable">결과물 / {out}</span>}</div></div>)}</div>}
function ServicesPage(){return <><PageHero label="OUR SERVICES" title={'어디서부터 시작해야 할지,\n함께 정리하겠습니다.'} desc="3EO 검색 최적화와 컨설팅부터 웹사이트, 콘텐츠, 마케팅과 데이터까지. 현재의 과제에 맞는 서비스와 결과물을 확인하세요."/><section className="section container"><div className="split-intro"><h2>우리에게 필요한<br/>실행은 무엇인가요?</h2><div><p>현재 사이트와 운영 상황에 따라 일부 개선으로 시작할 수도, 전체 구조를 다시 설계할 수도 있습니다.</p><Button href="/tools/plan-finder/">나에게 맞는 서비스 찾기</Button></div></div><ServiceDirectory/></section><EngagementOptions/><ServiceCatalogue/><section className="section soft"><div className="container"><SectionHead label="COMPARE THE SCOPE" title="서비스 한눈에 비교하기"/><div className="table-wrap"><table><caption className="sr-only">서비스별 대상과 결과물 비교</caption><thead><tr><th>서비스</th><th>이런 상황에</th><th>주요 결과물</th><th>견적 기준</th></tr></thead><tbody>{services.map(s=><tr key={s.slug}><th><Link href={'/services/'+s.slug+'/'}>{s.name}</Link></th><td>{s.audience}</td><td>{s.deliverables.join(' · ')}</td><td>{s.cost}</td></tr>)}</tbody></table></div></div></section></>}
function ServiceDetail({slug}:{slug:string}){const s=services.find(s=>s.slug===slug)!;return <>{slug==='consulting'?<IllustratedServiceHero service="consulting"/>:<><Crumbs label={s.name} parent={{name:'Services',href:'/services'}}/><section className="service-detail-hero container"><div><span className="eyebrow">{s.en}</span><h1>{s.name}</h1><p className="lead">{s.intro}</p><p>{s.audience}을 위한 서비스입니다.</p><Button/></div><ServiceArtwork slug={s.slug} name={s.name} en={s.en}/></section></>}{slug==='website'&&<WebsiteMethod/>}{['3eo','consulting','website','content','analytics'].includes(slug)&&<SearchJourney compact/>}{slug==='3eo'&&<section className="section soft"><div className="container"><SectionHead label="THREE PARTS. ONE PLAN." title="SEO · AEO · GEO를 하나의 실행 계획으로."/><div className="threeeo-scope">{[['SEO','검색에서 발견되는 기반','접근·색인·정규 URL과 검색 의도를 확인하고, 페이지 구조와 내부 연결을 개선합니다.'],['AEO','질문에 바로 답하는 정보','고객이 묻는 대상·범위·조건을 직답형 문단과 FAQ로 정리합니다.'],['GEO','AI가 참조할 브랜드 근거','공식 사실과 출처를 일관되게 연결하고, 고정 질문의 언급·인용·추천을 구분해 관측합니다.']].map(([name,title,body])=><div key={name}><span>{name}</span><h3>{title}</h3><p>{body}</p></div>)}</div></div></section>}{slug==='analytics'?<AnalyticsDetail/>:<><ServiceScopes slug={slug}/><section className="section container"><div className="split-intro"><div><span className="eyebrow">THE CHALLENGE</span><h2>{s.problem}</h2></div><div><h3>무엇을 제공하나요?</h3><p>{s.intro} 아래 업무와 결과물을 기준으로 실제 적용 범위를 확정합니다.</p></div></div><div className="two-col"><div className="scope-box"><span className="eyebrow">IN SCOPE</span><h2>수행하는 일</h2><ul className="check-list">{s.included.map(t=><li key={t}><Check size={18}/>{t}</li>)}</ul></div><div className="scope-box tinted" id={slug==='consulting'?'project-scope':undefined}><span className="eyebrow">WHAT YOU RECEIVE</span><h2>전달하는 결과물</h2><ul className="check-list">{s.deliverables.map(t=><li key={t}><FileText size={18}/>{t}</li>)}</ul></div></div><div className="info-rows">{[['별도 범위·제외',s.excluded],['준비할 자료',s.input],['비용 산정 기준',s.cost],['일정 안내','자료 준비, 구현 난이도와 검수 범위를 확인한 후 단계별 일정을 안내합니다.'],['어떻게 확인하나요?',s.measure]].map(([t,d])=><div key={t}><h3>{t}</h3><p>{d}</p></div>)}</div></section><section className="section soft"><div className="container"><SectionHead label="THE PROCESS" title={slug==='consulting'?'현황을 읽고, 결정할 수 있는 전략으로.':'범위를 정하고, 실행하고, 확인합니다.'}/>{slug==='consulting'?<div className="process-list">{[['현황 정리','목표, 서비스, 운영 자원과 공유 가능한 자료를 확인합니다.'],['진단·분석','확인한 근거와 미확인 항목을 구분하고 고객 여정의 문제를 정리합니다.'],['전략·우선순위','영향과 실행 여건을 비교해 먼저 할 일과 측정 기준을 정합니다.'],['실행안 전달','담당 업무와 판단 기준을 문서로 전달하고 검토 세션에서 다음 단계를 정리합니다.']].map(([title,body],i)=><div key={title}><span className="process-number">0{i+1}</span><h3>{title}</h3><p>{body}</p></div>)}</div>:<ProcessRows/>}</div></section></>}<EngagementOptions/><ServiceFAQ slug={slug}/><section className="section container"><SectionHead label="RELATED INSIGHTS" title="상담 전에 읽어보세요"/><div className="article-grid">{articles.filter(a=>a.service===slug||(slug==='consulting'&&['seo-aeo-geo-difference','service-page-answers','ga4-lead-not-click'].includes(a.slug))).map((a,i)=><ArticleCard key={a.slug} article={a} index={i}/>)}</div></section></>}
function SolutionDetail({slug}:{slug:string}){return <SolutionBody slug={slug}/>}
const insightDate=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit'});
const displayDate=(date:string)=>insightDate.format(new Date(date)).replaceAll('-','.');
const furtherReading:Record<string,string[]> = {
 'modu-ai-korea-marketing': ['modu-ai-source-check'],
 'seo-agency-cost-quote-checklist': ['saramin-seo-case-study-search-growth', 'manufacturing-rfq-search-questions'],
 'saramin-seo-case-study-search-growth': ['search-to-content-casebook', 'local-seo-reviews-booking-conversion'],
 'ecommerce-cart-abandonment-checkout-ux': ['skincare-refill-price-ai-report'],
 'local-seo-reviews-booking-conversion': ['toktok-doctor-local-business'],
 'google-ai-search-performance-2026': ['korean-ai-citation-field-study'],
 'ai-referral-qualified-leads-ga4': ['utm-campaign-naming'],
 'website-renewal-url-checklist': ['ecommerce-cart-abandonment-checkout-ux'],
 'ga4-lead-not-click': ['ai-referral-qualified-leads-ga4', 'google-ai-search-performance-2026'],
 'seo-indexing-versus-ranking': ['saramin-seo-case-study-search-growth'],
 'seo-aeo-geo-difference': ['industry-ai-search-casebook', 'modu-ai-korea-marketing'],
 'ai-citation-measurement': ['modu-ai-source-check'],
 'content-update-not-date': ['search-to-content-casebook'],
};
function ArticlePage({slug}:{slug:string}){const articles=publicArticles();const a=articles.find(x=>x.slug===slug)!;
 const nextService=directory.find(s=>s.key===a.service);
 const reading = (furtherReading[slug] || []).map(id=>articles.find(x=>x.slug===id)).filter((x):x is typeof a=>!!x);
 const recommended = new Set([...(a.related||[]),...articles.filter(x=>x.category===a.category).map(x=>x.slug),...articles.filter(x=>x.service===a.service).map(x=>x.slug),...articles.map(x=>x.slug)]);
 recommended.delete(slug);
 for(const item of reading) recommended.delete(item.slug);
 const related = Array.from(recommended).map(id=>articles.find(x=>x.slug===id)).filter((x):x is typeof a=>!!x).slice(0,3);
 const {url,cover,primary,published,modified,author}=insightDetails(a);
 const example=articleExample(a);
 const figures:Record<string,React.ReactNode>=Object.create(null);
 if(example?.after){
  const lead=slug==='ai-referral-qualified-leads-ga4'&&a.blocks?.some(b=>b.id===example.after&&b.text?.includes('유효 3건, 중복 1건, 보류 1건'));
  figures[example.after]=<>{lead&&<LeadSample/>}<ExampleFigure article={a}/></>;
 }
 const contents=a.blocks?a.blocks.flatMap((b,i)=>b.type==='heading'&&b.level!==3&&b.text?[{id:'block-'+i,title:b.text}]:[]):a.sections.map((s,i)=>({id:'section-'+i,title:s.title}));
 const intent=searchIntents['/insights/'+slug];
 const priority=['seo-aeo-geo-difference','ai-citation-measurement','seo-indexing-versus-ranking'].includes(slug);
 const extra=intent?[{id:'decision-title',title:intent[1]}]:[];
 const category=insightCategories.find(([,label])=>label===a.category)?.[0];
 const serviceHref=nextService?nextService.path+'/':'/services/';
 return <>
  <meta property="og:updated_time" content={modified}/>
  <Crumbs label={a.title} parent={{name:'Insights',href:'/insights/'}} schemaId={url+'#breadcrumb'}/>
  <article className="os-article">
   <header>
    <img className="insight-cover" src={cover} alt={primary.caption} width={primary.width} height={primary.height} fetchPriority="high"/>
    <div className="os-date">
     <Link href={category?'/insights/category/'+category+'/':'/insights/'}>{a.category}</Link>
     <div className={stats.dates}><time dateTime={published}>{displayDate(published)}</time><ViewCount slug={slug}/></div>
    </div>
    <h1>{a.title}<NewInsight date={a.date}/></h1>
   </header>
   <div className="os-columns">
    <div className="os-copy">
     <p className="reading-time"><span aria-hidden="true"><svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14"/></svg></span> 읽는 시간 약 {a.read}</p>
     <p className="os-summary">{a.summary}</p>
     <div className="os-byline">
      <div><Link href="/about/" rel="author">{author}</Link>
       {modified!==published&&<small>수정 <time dateTime={modified}>{displayDate(modified)}</time></small>}
      </div>
      <Share/>
     </div>
     <ReadingIndex items={priority?[...extra,...contents]:[...contents,...extra]}/>
     {priority&&<DecisionAnswer path={'/insights/'+slug}/>}
     {a.blocks?<ArticleBlocks blocks={a.blocks} insertAfter={figures} editorialVisuals={['google-ai-search-performance-2026','local-seo-reviews-booking-conversion','ecommerce-cart-abandonment-checkout-ux','saramin-seo-case-study-search-growth'].includes(a.slug)} bookingCalculator={a.slug==='local-seo-reviews-booking-conversion'} checkoutCalculator={a.slug==='ecommerce-cart-abandonment-checkout-ux'}/>:<><ExampleFigure article={a}/><InsightSections sections={a.sections}/></>}
     {!priority&&<DecisionAnswer path={'/insights/'+slug}/>}
     <FieldNote slug={slug}/><p className="article-edit-note">본문의 예시는 적용 방법을 설명하기 위한 자료입니다. 실제 성과를 제시하는 경우에는 대상·기간·측정 근거를 별도로 표시합니다.</p>
     <section className="sources">
      <p>이 글은 실무 판단을 돕는 안내이며 검색 순위나 AI 인용을 보장하지 않습니다.</p>
     </section>
     <nav className="article-cta insight-links" aria-label="관련 실무 가이드">
      <TopicLinks article category={a.category}/>
      {reading.map(item=><p key={item.slug}>함께 읽기 → <Link href={'/insights/'+item.slug+'/'}>{item.title}</Link></p>)}
      {['service-page-answers','seo-aeo-geo-difference'].includes(slug)&&<p><Link href="/services/aeo/">AEO 답변 수정 전후 예시 보기 →</Link></p>}{['korean-ai-citation-field-study','ai-citation-measurement','seo-aeo-geo-difference'].includes(slug)&&<p><Link href="/services/geo/">GEO 대행 보고서에서 확인할 근거 보기 →</Link></p>}{['seo-indexing-versus-ranking','website-renewal-url-checklist'].includes(slug)&&<p><Link href="/tools/audit/">홈페이지 SEO 무료 진단하기 →</Link></p>}
      <p><Link href={serviceHref}>{nextService?nextService.name+' 작업 범위와 결과물 보기 →':'서비스별 결과물 비교하기 →'}</Link></p>
      <p><Link href="/free-audit/">무료 1차 진단 신청하기 →</Link></p>
     </nav>
     <section className="insight-next">
      <span lang="en">NEXT STEP</span>
      <h2>우리 사이트에서도 확인해 볼까요?</h2>
      <p>{({
 '3eo':'고객이 물을 질문 하나를 골라, 검색이나 AI에 나온 설명이 우리 공식 페이지의 조건과 맞는지 읽어보세요.',
 analytics:'같은 날짜의 문의 버튼 클릭과 실제 접수를 대조해 보세요. 두 수치의 차이를 적어두면 무엇을 점검해야 할지 좁힐 수 있습니다.',
 content:'어제 상담에서 다시 설명했던 질문 하나를 골라보세요. 그 답이 고객이 먼저 읽는 페이지에 있는지 확인해 보세요.',
 performance:'가장 많이 노출된 광고 하나를 휴대전화로 열어보세요. 광고가 약속한 구성과 조건을 도착한 화면에서 바로 찾을 수 있나요?',
 website:'처음 온 고객처럼 대표 페이지에서 범위와 비용 기준을 찾고, 문의 양식까지 이동해 보세요.'
 } as Record<string,string>)[a.service]}</p>
      <a href="#insight-inquiry"><MessageCircleMore size={19} aria-hidden="true"/> 프로젝트 문의하기</a>
     </section>
    </div>
    <InsightRail>
     <section id="insight-inquiry" tabIndex={-1} aria-label="오스무에 문의하기">
      <LeadForm kind="project_inquiry" insight/>
     </section>
     <section className="insight-picks" aria-label="추천 아티클">
      <h2>추천 아티클 <span aria-hidden="true"><LinkArrow down/></span></h2>
      {related.map(item=>{
       const info=insightDetails(item);
       return <Link key={item.slug} href={'/insights/'+item.slug+'/'} prefetch={false}>
        <img src={insightThumb(item.slug,item.cover)} width="736" height="920" loading="lazy" decoding="async" alt=""/>
        <div className="os-date"><span>{item.category}</span><div className={stats.dates}><time dateTime={info.published}>{displayDate(info.published)}</time><ViewCount slug={item.slug}/></div></div>
        <h3>{item.title}<NewInsight date={item.date}/></h3>
       </Link>;
      })}
     </section>
    </InsightRail>
   </div>
  </article>
  <JsonLd data={insightSchema(a)}/>
 </>;
}
export function PageContent({path}:{path:string}){const bits=path.split('/').filter(Boolean);if(path==='/')return <Home/>;if(bits[0]==='services')return bits[1]?<ServiceDetail slug={bits[1]}/>:<ServicesPage/>;if(bits[0]==='insights'){if(bits[1]&&bits[1]!=='category')return <ArticlePage slug={bits[1]}/>;const idx=['seo','aeo-geo','website','content','performance','analytics'].indexOf(bits[2]);return <><PageHero label="3EO INSIGHTS" title="질문에서 시작하는, 성장의 기록." desc="검색과 AI, 콘텐츠와 데이터. 비즈니스의 다음 선택을 위한 실무 인사이트를 나눕니다."/><section className="section container blog-section"><Blog initialCategory={idx>=0?categories[idx+1]:'전체'}/></section></>}
if(bits[0]==='solutions')return bits[1]?<SolutionDetail slug={bits[1]}/>:<><PageHero label="SOLUTIONS" title="같은 목표, 서로 다른 시작점." desc="업종과 성장 단계에 따라 먼저 확인할 질문과 실행 순서를 살펴보세요."/><section className="section container"><SolutionOverview/></section></>;
if(path==='/contact')return <section className="inquiry-page" aria-labelledby="inquiry-title">
  <div className="studio-contact-layout">
    <div className="inquiry-intro">
      <h1 id="inquiry-title">지금 가장 막히는 일은 무엇인가요?</h1>
      <ContactFilm/>
      <p>고객에게 자주 받는 질문이나 해결하고 싶은 일 한 가지를 적어주세요.<br/>메일로 먼저 확인할 자료를 안내하고, 상담에서 작업 범위와 견적을 함께 정합니다.</p>
      <a className="inquiry-email" href={'mailto:'+business.email}>{business.email}</a>
      <a className="inquiry-pricing" href="/pricing/">비용 산정 기준 보기 <ArrowRight size={14}/></a>
    </div>
    <div className="inquiry-card"><ContactForm/></div>
  </div>
</section>;
if(path==='/about')return <Company/>;
if(path==='/tools')return <Desk/>;
if(path==='/tools/utm-builder')return <DeskTool kind="utm"/>;
if(path==='/tools/share-preview')return <DeskTool kind="preview"/>;
if(path==='/process')return <><PageHero label="OUR PROCESS" title="검색·AI 최적화는 어떻게 진행하나요?" desc="고객의 질문과 검색 결과를 먼저 기록합니다. 수정할 페이지와 검수 담당자를 정하고, 공개한 뒤 같은 검색어와 질문으로 무엇이 달라졌는지 확인합니다."/>
<section className="fn-section fn-page"><h2>상담부터 결과물 인계까지</h2>{[
  ['첫 상담','최근 고객이 가장 자주 물었던 질문, 대표 페이지 주소, 바라는 변화를 알려주세요.','함께 검토할 상품·서비스와 현재 막힌 지점을 정합니다.'],
  ['범위와 견적 합의','오스무가 수정할 화면·원고·설정과 내부 팀이 준비할 자료를 나눕니다. 일정, 수정 범위, 외부 비용을 견적에서 확인합니다.','계약 전에 작업 범위와 산출물 목록을 확인합니다.'],
  ['설계와 제작','고객이 비교할 조건을 정리해 원고나 화면을 만들고, 공개할 가격·사양·운영 조건이 맞는지 담당자와 확인합니다.','프로젝트 범위에 맞는 원고, 화면 시안 또는 자동화 규칙을 검토합니다.'],
  ['검수와 인계','합의한 기기와 경로에서 고객의 행동을 따라가 봅니다. 문의가 목적이면 전송한 양식이 담당자에게 접수되는 곳까지 확인합니다.','완성본, 검수 결과와 운영 담당자가 다시 확인할 기준을 받습니다.']
].map(([title,what,out],i)=><section className="fn-row" key={title}><h3>{i+1}. {title}</h3><div><p>{what}</p><p><strong>이 단계에서 확인할 것</strong><br/>{out}</p></div></section>)}
<p>운영을 함께 의뢰한 경우에는 같은 기간의 지표를 비교하고 다음에 바꿀 화면이나 광고를 정합니다.</p><a className="fn-button" href="/pricing/">작업별 비용 기준 보기 →</a></section><SearchJourney/><ResearchAtlas/><SearchDemandSample/><section className="fn-section"><h2>우리 팀에서는 어떻게 진행할까요?</h2><p>제조업에서는 구매 담당자가 사양을 비교하고 도면을 보내는 과정부터 살펴볼 수 있습니다. 우리 업종과 비슷한 사례에서 검수할 지점을 확인해 보세요.</p><a href="/work/">업종별 작업 예시 보기 →</a></section></>;
if(path==='/resources')return <><PageHero label="RESOURCES" title="검색 노출과 AI 답변을 직접 점검하는 자료" desc="서비스를 고르기 어렵다면 질문에 답해 보세요. 운영 중인 홈페이지가 있다면 점검표로 페이지 내용과 문의 경로를 확인하세요."/><section className="section container"><div className="resource-grid"><Link href="/tools/plan-finder/"><Compass size={38}/><span className="eyebrow">SERVICE FINDER</span><h2>우리 회사에 맞는 서비스 찾기</h2><p>현재 고민을 선택하고 시작점을 확인하세요.</p><ArrowUpRight/></Link><Link href="/tools/checklist/"><Check size={38}/><span className="eyebrow">SELF CHECK</span><h2>웹사이트 기본 점검</h2><p>내용과 구조, 문의 경로의 8가지 질문.</p><ArrowUpRight/></Link></div><SectionHead label="READ THE GUIDE" title="판단에 도움이 되는 글"/><div className="article-grid">{articles.slice(0,3).map((a,i)=><ArticleCard key={a.slug} article={a} index={i}/>)}</div></section></>;
if(path==='/tools/plan-finder'||path==='/tools/checklist')return <><Crumbs emitSchema={path!=='/tools/checklist'} label={path.endsWith('checklist')?'웹사이트 자가 점검':'서비스 찾기'} parent={{name:'무료도구',href:'/tools/'}}/><section className="section container tool-page"><h1>{path.endsWith('checklist')?'웹사이트 자가 점검':'나에게 맞는 서비스 찾기'}</h1>{path.endsWith('checklist')?<Checklist/>:<PlanFinder/>}</section></>;
if(path==='/pricing')return <><PageHero label="SCOPE & ESTIMATE" title="같은 서비스도 견적이 달라지는 이유는 무엇인가요?" desc="홈페이지는 만들어야 할 화면 수와 예약 기능에 따라, 광고는 운영할 매체와 제작할 소재 수에 따라 비용이 달라집니다. 의뢰할 일에 해당하는 기준을 살펴보세요."/><section className="section container"><div className="info-rows">{services.map(s=><div key={s.slug}><h2>{s.name}</h2><p>{s.cost}</p></div>)}</div><div className="two-col spaced"><div><h2>견적에 포함되는 내용</h2><p>계약을 결정하기 전에 무엇을 언제 받는지, 어느 단계에서 시안을 보고 수정을 요청할 수 있는지 견적서에서 확인하세요. 업무 자동화(AX)라면 연결할 프로그램과 직원 승인이 필요한 단계, 운영 지원 범위를 함께 정합니다.</p></div><div><h2>별도로 확인하는 비용</h2><p>광고를 게재하는 비용, 사이트 주소와 서버 이용료, 유료 도구나 추가 촬영비가 필요한지 확인하세요. 프로젝트에 포함되는 항목과 별도 비용, 세금과 결제 조건은 최종 견적에서 안내합니다.</p></div></div></section></>;
if(path==='/faq')return <><PageHero label="FAQ" title="검색 최적화를 맡기기 전에 자주 묻는 질문" desc="AEO·SEO·GEO를 함께 진행할 수 있는지, 어떤 자료를 준비하고 언제 결과를 확인하는지 살펴보세요."/><section className="section container"><FAQ/></section></>;
if(path==='/cases')return <><PageHero label="PROJECT JOURNAL" title="무엇을 만들고, 어떻게 연결했는지." desc="OSMU STUDIO가 직접 구축한 웹사이트의 과제, 작업 범위와 완성한 결과물을 소개합니다."/><SiteVerification/></>;

if(path==='/privacy')return <Privacy/>;
return <><PageHero label="INFORMATION" title="사이트 이용 안내" desc="공개 콘텐츠와 현재 제공 중인 기능의 이용 범위를 안내합니다."/><section className="section container narrow prose"><h2>공개 정보와 서비스</h2><p>이 웹사이트는 오스무스튜디오의 3EO 서비스와 실무 인사이트를 제공합니다. 실제 의뢰 범위, 일정과 비용은 상담을 통해 확정합니다. 검색 순위나 AI의 추천·인용을 보장하지 않습니다.</p><h2>상담과 편집 화면</h2><p>상담 폼은 접수 완료 화면과 접수번호가 표시되면 저장이 완료됩니다. 승인된 관리자는 인사이트 초안을 저장하고 공개할 버전을 지정할 수 있습니다. 발행 요청과 실제 사이트 반영은 구분되며 배포 완료 후 공개 페이지가 갱신됩니다. 로그인 전 미리보기에서 편집한 내용은 저장하지 않습니다. 추가 자료와 문의는 <a href={'mailto:'+business.email}>{business.email}</a>으로 보내주세요.</p><h2>도구와 이미지</h2><p>3EO Desk는 입력한 정보를 바탕으로 작업을 돕는 도구입니다. 자가 점검 결과는 실제 사이트 자동 진단이나 검색·AI 노출 점수가 아닙니다. 공유 미리보기는 구성 예시이며 각 플랫폼의 실제 노출과 다를 수 있습니다.</p><p>서비스 설명에 사용된 AI 일러스트는 업무 개념을 표현하며 실제 구성원, 고객 프로젝트나 실적을 나타내지 않습니다.</p><Link className="text-link" href="/privacy/">개인정보처리방침 →</Link></section></>;
}
