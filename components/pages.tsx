import './article-reader.css';
import {ResearchAtlas} from './research-atlas';
import {EngagementOptions,WebsiteMethod} from './engagement-options';
import {SearchJourney,SearchDemandSample} from './search-journey';
import {InsightSections} from './insight-sections';
import {SiteVerification} from './site-verification';
import {ServiceFAQ} from './service-faq';
import {Company,Desk,ServiceScopes,ServiceCatalogue} from './desk-company';
import {DeskTool} from './desk-interactive';
import {Admin} from './admin';
import {ContactFilm} from './contact-film';
import {Privacy} from './privacy';
import {AnalyticsDetail} from './analytics-detail';
import {SolutionBody,SolutionOverview} from './solution-detail';
import {business} from '@/lib/business';
import {ArticleBlocks} from './article-blocks';
import {GeneratedImage,ServiceArtwork,imageAsset} from './visuals';
import Link from 'next/link';
import {ServiceDirectory} from './service-directory';
import {ArrowRight,ArrowUpRight,Search,Orbit,ChartNoAxesCombined,Layers,Check,Compass,FileText,MousePointer2} from 'lucide-react';
import {services,solutions,articles,faqs,categories} from '@/lib/content';
import {ServiceTabs,ArticleCard,Blog,ContactForm,PlanFinder,Checklist,Share} from './interactive';
import {baseUrl,JsonLd} from '@/lib/seo';
export function Button({href='/contact',children='프로젝트 상담하기',outline=false}:{href?:string;children?:React.ReactNode;outline?:boolean}){return <Link className={'button '+(outline?'outline':'')} href={href}>{children}<ArrowUpRight size={17}/></Link>}
export function SectionHead({label,title,desc}:{label:string;title:string;desc?:string}){return <div className="section-head"><span className="eyebrow">{label}</span><h2>{title}</h2>{desc&&<p>{desc}</p>}</div>}
export function PageHero({label,title,desc}:{label:string;title:string;desc:string}){return <section className="page-hero"><div className="container"><span className="eyebrow">{label}</span><h1>{title}</h1><p>{desc}</p></div></section>}
export function Crumbs({label,parent}:{label:string;parent?:{name:string;href:string}}){const items=[{name:'홈',href:'/'},...(parent?[parent]:[]),{name:label,href:''}];return <><nav className="breadcrumbs container" aria-label="현재 위치">{items.map((item,i)=><span key={i}>{i>0&&<span className="crumb-separator">/</span>}{item.href?<Link href={item.href}>{item.name}</Link>:<span aria-current="page">{item.name}</span>}</span>)}</nav><JsonLd data={{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:items.map((x,i)=>({'@type':'ListItem',position:i+1,name:x.name,...(x.href?{item:baseUrl+x.href}: {})}))}}/></>}
export function FAQ(){return <><JsonLd data={{"@context":"https://schema.org","@type":"FAQPage",mainEntity:faqs.map(f=>({"@type":"Question",name:f.q,acceptedAnswer:{"@type":"Answer",text:f.a}}))}}/><div className="faq-list">{faqs.map(f=><details key={f.q}><summary>{f.q}<span aria-hidden="true">+</span></summary><p>{f.a}</p></details>)}</div></>}
function HeroGraphic(){return <figure className="generated-hero"><GeneratedImage name="hero" priority/><figcaption><span>01 DISCOVER / 02 UNDERSTAND / 03 CONNECT</span><span>3EO · ONE CONNECTED JOURNEY</span></figcaption></figure>}
export function Home(){return <><section className="home-hero container"><span className="eyebrow hero-kicker"><span className="live-dot"/> SEO · AEO · GEO MARKETING</span><h1>검색에서 발견되고,<br/>답변에서 <span className="highlight">선택되는 브랜드.</span></h1><p>OSMU STUDIO는 검색과 AI를 고려한 웹사이트·콘텐츠·마케팅을 만듭니다. 핵심 서비스 3EO는 SEO·AEO·GEO를 함께 설계합니다.<br className="mobile-break"/> 컨설팅부터 웹사이트 구축, 콘텐츠 제작·발행, 퍼포먼스 마케팅과 데이터 분석까지 함께합니다.</p><div className="actions"><Button>우리 브랜드의 다음 단계 상담하기</Button><Button outline href="/services">서비스 살펴보기</Button></div><HeroGraphic/></section><section className="manifesto"><div className="container"><span className="eyebrow">WHY 3EO</span><h2>검색은 시작이고,<br/>목표는 비즈니스의 성장입니다.</h2><div className="three-pillars">{[['SEO','발견되는 기반','검색엔진이 읽을 수 있는 사이트와 콘텐츠'],['AEO','질문에 맞는 답','고객이 궁금해하는 조건과 선택 기준'],['GEO','신뢰할 수 있는 출처','브랜드 사실과 확인 가능한 근거']].map(([t,s,d])=><div key={t}><strong>{t}</strong><h3>{s}</h3><p>{d}</p></div>)}</div><Link href="/about" className="text-link light">3EO의 접근 방식 <ArrowRight size={18}/></Link></div></section><section className="section container"><SectionHead label="THE QUESTIONS WE HEAR" title={'고객은 찾고 있는데,\n우리 브랜드에 도착하고 있나요?'} desc="고객의 질문과 우리 브랜드 사이, 끊어진 연결을 먼저 살펴봅니다."/><div className="problem-grid">{[[Search,'사이트는 있는데, 검색에서 찾기 어려워요.','페이지 구조와 검색 의도가 연결돼 있는지 확인합니다.'],[Orbit,'AI 답변에 우리 서비스가 다르게 나와요.','공식 정보와 질문별 근거를 일관되게 정리합니다.'],[ChartNoAxesCombined,'유입은 있는데, 문의가 어디서 오는지 몰라요.','클릭부터 접수까지 같은 기준으로 측정합니다.']].map(([Icon,t,d],i)=>{const I=Icon as typeof Search;return <div className="problem" key={i}><div className={'problem-art problem-'+i}><GeneratedImage name={['seo','aeo-geo','analytics'][i]} decorative/><span>0{i+1}</span></div><h3>{t as string}</h3><p>{d as string}</p></div>})}</div></section><section className="section soft"><div className="container"><SectionHead label="OUR SOLUTIONS" title={'발견부터 전환까지,\n필요한 실행을 하나의 흐름으로.'}/><ServiceTabs/></div></section><section className="section container"><SectionHead label="BUILT AROUND YOUR BUSINESS" title="비즈니스의 상황에 맞는 시작점" desc="사업의 형태와 지금의 과제에 따라 우선순위가 달라집니다."/><div className="solution-grid">{solutions.map((s,i)=><Link href={'/solutions/'+s.slug} key={s.slug}><span className="eyebrow">0{i+1} / {s.label}</span><h3>{s.name}</h3><p>{s.desc}</p><ArrowUpRight size={24}/></Link>)}</div></section><section className="section soft"><div className="container"><SectionHead label="HOW WE WORK" title="먼저 확인하고, 함께 실행합니다."/><ProcessRows compact/></div></section><section className="section container"><SectionHead label="INSIGHTS" title="더 나은 질문이, 다음 성장을 만듭니다."/><div className="article-grid">{articles.slice(0,3).map((a,i)=><ArticleCard key={a.slug} article={a} index={i}/>)}</div><div className="center"><Button href="/insights" outline>인사이트 전체 보기</Button></div></section><section className="section container faq-section"><SectionHead label="BEFORE WE START" title="자주 묻는 질문"/><FAQ/></section></>}
const process=[['Discover','현황과 질문을 확인합니다','목표·서비스·공개 자료와 기존 페이지를 살펴봅니다. 확인한 사실과 추가 자료가 필요한 항목을 나눕니다.','현황표 · 질문 목록 · 기준선'],['Define','먼저 해야 할 일을 정합니다','고객 질문을 페이지와 연결하고, 문제의 영향과 실행 범위를 기준으로 우선순위를 정합니다.','페이지 맵 · 범위 · 실행 순서'],['Build','콘텐츠와 접점을 만듭니다','웹사이트·콘텐츠·캠페인을 연결해 구현합니다. 제공 범위와 근거, 다음 행동이 이어지도록 설계합니다.','페이지 · 콘텐츠 · 이벤트 정의'],['Verify','작동과 결과를 구분해 봅니다','모바일·링크·폼을 검수하고 공개 후 검색·AI 인용·문의 결과를 정해진 조건에서 관측합니다.','QA 기록 · 관측표 · 개선 과제']];
export function ProcessRows({compact=false}:{compact?:boolean}){return <div className="process-list">{process.map(([en,t,d,out],i)=><div key={en}><span className="process-number">0{i+1}</span><div><span className="eyebrow">{en}</span><h3>{t}</h3></div><div><p>{d}</p>{!compact&&<span className="deliverable">결과물 / {out}</span>}</div></div>)}</div>}
function ServicesPage(){return <><PageHero label="OUR SERVICES" title={'어디서부터 시작해야 할지,\n함께 정리하겠습니다.'} desc="3EO 검색 최적화와 컨설팅부터 웹사이트, 콘텐츠, 마케팅과 데이터까지. 현재의 과제에 맞는 서비스와 결과물을 확인하세요."/><section className="section container"><div className="split-intro"><h2>우리에게 필요한<br/>실행은 무엇인가요?</h2><div><p>현재 사이트와 운영 상황에 따라 일부 개선으로 시작할 수도, 전체 구조를 다시 설계할 수도 있습니다.</p><Button href="/tools/plan-finder">나에게 맞는 서비스 찾기</Button></div></div><ServiceDirectory/></section><EngagementOptions/><ServiceCatalogue/><section className="section soft"><div className="container"><SectionHead label="COMPARE THE SCOPE" title="서비스 한눈에 비교하기"/><div className="table-wrap"><table><caption className="sr-only">서비스별 대상과 결과물 비교</caption><thead><tr><th>서비스</th><th>이런 상황에</th><th>주요 결과물</th><th>견적 기준</th></tr></thead><tbody>{services.map(s=><tr key={s.slug}><th><Link href={'/services/'+s.slug}>{s.name}</Link></th><td>{s.audience}</td><td>{s.deliverables.join(' · ')}</td><td>{s.cost}</td></tr>)}</tbody></table></div></div></section></>}
function ServiceDetail({slug}:{slug:string}){const s=services.find(s=>s.slug===slug)!;return <><Crumbs label={s.name} parent={{name:'Services',href:'/services'}}/><section className="service-detail-hero container"><div><span className="eyebrow">{s.en}</span><h1>{s.name}</h1><p className="lead">{s.intro}</p><p>{s.audience}을 위한 서비스입니다.</p><Button/></div><ServiceArtwork slug={s.slug} name={s.name} en={s.en}/></section>{slug==='website'&&<WebsiteMethod/>}{['3eo','consulting','website','content','analytics'].includes(slug)&&<SearchJourney compact/>}{slug==='3eo'&&<section className="section soft"><div className="container"><SectionHead label="THREE PARTS. ONE PLAN." title="SEO · AEO · GEO를 하나의 실행 계획으로."/><div className="threeeo-scope">{[['SEO','검색에서 발견되는 기반','접근·색인·정규 URL과 검색 의도를 확인하고, 페이지 구조와 내부 연결을 개선합니다.'],['AEO','질문에 바로 답하는 정보','고객이 묻는 대상·범위·조건을 직답형 문단과 FAQ로 정리합니다.'],['GEO','AI가 참조할 브랜드 근거','공식 사실과 출처를 일관되게 연결하고, 고정 질문의 언급·인용·추천을 구분해 관측합니다.']].map(([name,title,body])=><div key={name}><span>{name}</span><h3>{title}</h3><p>{body}</p></div>)}</div></div></section>}{slug==='analytics'?<AnalyticsDetail/>:<><ServiceScopes slug={slug}/><section className="section container"><div className="split-intro"><div><span className="eyebrow">THE CHALLENGE</span><h2>{s.problem}</h2></div><div><h3>무엇을 제공하나요?</h3><p>{s.intro} 아래 업무와 결과물을 기준으로 실제 적용 범위를 확정합니다.</p></div></div><div className="two-col"><div className="scope-box"><span className="eyebrow">IN SCOPE</span><h2>수행하는 일</h2><ul className="check-list">{s.included.map(t=><li key={t}><Check size={18}/>{t}</li>)}</ul></div><div className="scope-box tinted"><span className="eyebrow">WHAT YOU RECEIVE</span><h2>전달하는 결과물</h2><ul className="check-list">{s.deliverables.map(t=><li key={t}><FileText size={18}/>{t}</li>)}</ul></div></div><div className="info-rows">{[['별도 범위·제외',s.excluded],['준비할 자료',s.input],['비용 산정 기준',s.cost],['일정 안내','자료 준비, 구현 난이도와 검수 범위를 확인한 후 단계별 일정을 안내합니다.'],['어떻게 확인하나요?',s.measure]].map(([t,d])=><div key={t}><h3>{t}</h3><p>{d}</p></div>)}</div></section><section className="section soft"><div className="container"><SectionHead label="THE PROCESS" title={slug==='consulting'?'현황을 읽고, 결정할 수 있는 전략으로.':'범위를 정하고, 실행하고, 확인합니다.'}/>{slug==='consulting'?<div className="process-list">{[['현황 정리','목표, 서비스, 운영 자원과 공유 가능한 자료를 확인합니다.'],['진단·분석','확인한 근거와 미확인 항목을 구분하고 고객 여정의 문제를 정리합니다.'],['전략·우선순위','영향과 실행 여건을 비교해 먼저 할 일과 측정 기준을 정합니다.'],['실행안 전달','담당 업무와 판단 기준을 문서로 전달하고 검토 세션에서 다음 단계를 정리합니다.']].map(([title,body],i)=><div key={title}><span className="process-number">0{i+1}</span><h3>{title}</h3><p>{body}</p></div>)}</div>:<ProcessRows/>}</div></section></>}<EngagementOptions/><ServiceFAQ slug={slug}/><section className="section container"><SectionHead label="RELATED INSIGHTS" title="상담 전에 읽어보세요"/><div className="article-grid">{articles.filter(a=>a.service===slug||(slug==='consulting'&&['seo-aeo-geo-difference','service-page-answers','ga4-lead-not-click'].includes(a.slug))).map((a,i)=><ArticleCard key={a.slug} article={a} index={i}/>)}</div></section><JsonLd data={{'@context':'https://schema.org','@type':'Service',name:s.name,description:s.intro,provider:{'@type':'Organization','@id':baseUrl+'/#organization',name:business.name},url:baseUrl+'/services/'+s.slug+'/'}}/></>}
function SolutionDetail({slug}:{slug:string}){const s=solutions.find(s=>s.slug===slug)!;return <><Crumbs label={s.name} parent={{name:'Solutions',href:'/solutions'}}/><SolutionBody slug={slug}/></>}
function ArticlePage({slug}:{slug:string}) {
 const a=articles.find(article=>article.slug===slug)!;
 const service=services.find(item=>item.slug===a.service);
 const headings=a.blocks
  ? a.blocks.flatMap((block,i)=>block.type==='heading' && block.text ? [{id:'block-'+i,title:block.text}] : [])
  : a.sections.map((section,i)=>({id:'section-'+i,title:section.title}));
 const topics=Array.from(new Set([a.category,...articles.map(article=>article.category)]));
 const candidates=articles.filter(article=>article.slug!==slug);
 const relatedSlugs=new Set([...(a.related||[]), ...candidates.filter(article=>article.service===a.service).map(article=>article.slug)]);
 const related=Array.from(relatedSlugs).flatMap(id=>candidates.filter(article=>article.slug===id)).slice(0,3);
 return <>
  <Crumbs label={a.title} parent={{name:'인사이트',href:'/insights/'}}/>
  <article className="insight-reader container">
   <header className="reader-hero">
    <div className="reader-intro">
     <span className="reader-category">{a.category}</span>
     <h1>{a.title}</h1>
     <p className="reader-summary">{a.summary}</p>
     <div className="reader-signature">
      <Link href="/about/">{a.author||'OSMU STUDIO · 3EO'}</Link>
      <span>작성 <time dateTime={a.date}>{a.date.slice(0,10)}</time></span>
      {a.modified && a.modified.slice(0,10)!==a.date.slice(0,10) && <span>수정 <time dateTime={a.modified}>{a.modified.slice(0,10)}</time></span>}
      {a.read && <span>{a.read} 읽기</span>}
      <Share/>
     </div>
    </div>
    <figure className="reader-art">{a.cover
     ? <img src={a.cover} alt={a.coverAlt||a.title} fetchPriority="high"/>
     : <GeneratedImage name={a.service} priority/>}</figure>
   </header>
   <div className="reader-columns">
    <aside className="reader-shelf">
     <nav aria-label="주제별 인사이트">
      <h2>주제별 인사이트</h2>
      {topics.map(topic=><details key={topic} open={topic===a.category}>
       <summary>{topic}</summary>
       <ul>{articles.filter(article=>article.category===topic).map(article=><li key={article.slug}>
        <Link href={'/insights/'+article.slug+'/'} aria-current={article.slug===slug?'page':undefined}>{article.title}</Link>
       </li>)}</ul>
      </details>)}
      <Link className="reader-all" href="/insights/">전체 인사이트 보기 ↗</Link>
     </nav>
    </aside>
    <div className="article-body reader-prose">
     {headings.length>0 && <nav className="reader-toc" aria-label="이 글의 목차">
      <details open><summary>이 글의 목차</summary>
       <ol>{headings.map(item=><li key={item.id}><a href={'#'+item.id}>{item.title}</a></li>)}</ol>
      </details>
     </nav>}
     {a.blocks?<ArticleBlocks blocks={a.blocks}/>:<InsightSections sections={a.sections}/>}
     {a.sources.length>0 && <section className="reader-sources">
      <h2>참고 자료</h2>
      <ul>{a.sources.map(source=><li key={source.url}><a href={source.url} target="_blank" rel="noreferrer">{source.name} ↗</a></li>)}</ul>
     </section>}
     {service && <Link className="reader-service" href={'/services/'+service.slug+'/'}>{service.name} 서비스 살펴보기 <ArrowUpRight size={20}/></Link>}
    </div>
   </div>
  </article>
  {related.length>0 && <section className="reader-related container">
   <h2>함께 읽으면 좋은 글</h2><div className="article-grid">{related.map((article,i)=><ArticleCard key={article.slug} article={article} index={i}/>)}</div>
  </section>}
  <JsonLd data={{'@context':'https://schema.org','@type':'BlogPosting',headline:a.title,description:a.summary,datePublished:new Date(a.date).toISOString(),dateModified:new Date(a.modified||a.date).toISOString(),author:{'@type':'Organization',name:a.author||'OSMU STUDIO · 3EO',url:baseUrl+'/about/'},publisher:{'@type':'Organization','@id':baseUrl+'/#organization',name:business.name,logo:{'@type':'ImageObject',url:baseUrl+'/logo.svg'}},mainEntityOfPage:baseUrl+'/insights/'+a.slug+'/',articleSection:a.category,inLanguage:'ko-KR',citation:a.sources.map(x=>x.url),image:new URL(a.ogImage||a.cover||'/images/editorial-'+imageAsset(a.service)+'.jpg',baseUrl).href}}/>
 </>;
}
export function PageContent({path}:{path:string}){const bits=path.split('/').filter(Boolean);if(path==='/')return <Home/>;if(bits[0]==='services')return bits[1]?<ServiceDetail slug={bits[1]}/>:<ServicesPage/>;if(bits[0]==='insights'){if(bits[1]&&bits[1]!=='category')return <ArticlePage slug={bits[1]}/>;const idx=['seo','aeo-geo','website','content','performance','analytics'].indexOf(bits[2]);return <><PageHero label="3EO INSIGHTS" title="질문에서 시작하는, 성장의 기록." desc="검색과 AI, 콘텐츠와 데이터. 비즈니스의 다음 선택을 위한 실무 인사이트를 나눕니다."/><section className="section container blog-section"><Blog initialCategory={idx>=0?categories[idx+1]:'전체'}/></section></>}
if(bits[0]==='solutions')return bits[1]?<SolutionDetail slug={bits[1]}/>:<><PageHero label="SOLUTIONS" title="같은 목표, 서로 다른 시작점." desc="업종과 성장 단계에 따라 먼저 확인할 질문과 실행 순서를 살펴보세요."/><section className="section container"><SolutionOverview/></section></>;
if(path==='/contact')return <section className="inquiry-page" aria-labelledby="inquiry-title">
  <div className="studio-contact-layout">
    <div className="inquiry-intro">
      <h1 id="inquiry-title">OSMU에 문의하세요</h1>
      <ContactFilm/>
      <p>현재 운영 중인 사이트와 해결하고 싶은 문제를 알려주세요.<br/>내용을 확인한 뒤, 남겨주신 이메일로 연락드리겠습니다.</p>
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
if(path==='/process')return <><PageHero label="OUR PROCESS" title="좋은 실행에는, 명확한 순서가 있습니다." desc="검색 수요와 고객 질문을 분석해 페이지·콘텐츠·측정으로 연결합니다. SEO·AEO·GEO를 함께 고려하고, 각 단계의 결과물과 확인 기준을 남깁니다."/><SearchJourney/><ResearchAtlas/><SearchDemandSample/><EngagementOptions/><section className="section container"><ProcessRows/><div className="two-col spaced"><div><h2>함께 준비할 것</h2><p>목표와 우선 서비스, 도메인과 기존 자료, 공개 가능한 사례, 콘텐츠 검수 담당자를 확인합니다.</p></div><div><h2>검증할 것</h2><p>구현 완료와 실제 검색·AI 노출을 구분합니다. 연결 이후 접수·계측 결과는 별도 시나리오로 확인합니다.</p></div></div></section></>;
if(path==='/resources')return <><PageHero label="RESOURCES" title="시작을 돕는 실무 도구와 가이드." desc="우리에게 필요한 서비스를 찾고, 웹사이트의 기본 조건을 직접 살펴보세요."/><section className="section container"><div className="resource-grid"><Link href="/tools/plan-finder"><Compass size={38}/><span className="eyebrow">SERVICE FINDER</span><h2>우리 회사에 맞는 서비스 찾기</h2><p>현재 고민을 선택하고 시작점을 확인하세요.</p><ArrowUpRight/></Link><Link href="/tools/checklist"><Check size={38}/><span className="eyebrow">SELF CHECK</span><h2>웹사이트 기본 점검</h2><p>내용과 구조, 문의 경로의 8가지 질문.</p><ArrowUpRight/></Link></div><SectionHead label="READ THE GUIDE" title="판단에 도움이 되는 글"/><div className="article-grid">{articles.slice(0,3).map((a,i)=><ArticleCard key={a.slug} article={a} index={i}/>)}</div></section></>;
if(path==='/tools/plan-finder'||path==='/tools/checklist')return <><Crumbs label={path.endsWith('checklist')?'웹사이트 기본 점검':'서비스 찾기'} parent={{name:'Resources',href:'/resources'}}/><section className="section container tool-page"><h1>{path.endsWith('checklist')?'웹사이트 자가 점검':'나에게 맞는 서비스 찾기'}</h1>{path.endsWith('checklist')?<Checklist/>:<PlanFinder/>}</section></>;
if(path==='/pricing')return <><PageHero label="SCOPE & ESTIMATE" title="견적은 필요한 실행의 범위에서 시작합니다." desc="정해지지 않은 가격을 약속하기보다, 비용과 일정을 결정하는 기준을 먼저 안내합니다."/><section className="section container"><div className="info-rows">{services.map(s=><div key={s.slug}><h2>{s.name}</h2><p>{s.cost}</p></div>)}</div><div className="two-col spaced"><div><h2>견적에 포함되는 내용</h2><p>작업 범위, 결과물, 검수·수정 기준, 진행 일정과 비용을 확인합니다. 자료 준비 상태와 연결할 시스템에 따라 범위가 달라집니다.</p></div><div><h2>별도로 확인하는 비용</h2><p>광고 매체비, 호스팅·도메인·유료 도구, 별도 촬영·제작은 계약에서 구분합니다. 세금과 결제 조건은 최종 견적에서 안내합니다.</p></div></div></section></>;
if(path==='/faq')return <><PageHero label="FAQ" title="시작 전에 궁금한 것들." desc="서비스 범위, 일정, 준비 자료와 측정에 관한 안내입니다."/><section className="section container"><FAQ/></section></>;
if(path==='/cases')return <><PageHero label="PROJECT JOURNAL" title="무엇을 만들고, 어떻게 연결했는지." desc="OSMU STUDIO가 직접 구축한 웹사이트의 과제, 작업 범위와 완성한 결과물을 소개합니다."/><SiteVerification/></>;
if(path==='/admin')return <Admin/>;
if(path==='/privacy')return <Privacy/>;
return <><PageHero label="INFORMATION" title="사이트 이용 안내" desc="공개 콘텐츠와 현재 제공 중인 기능의 이용 범위를 안내합니다."/><section className="section container narrow prose"><h2>공개 정보와 서비스</h2><p>이 웹사이트는 오스무 스튜디오의 3EO 서비스와 실무 인사이트를 제공합니다. 실제 의뢰 범위, 일정과 비용은 상담을 통해 확정합니다. 검색 순위나 AI의 추천·인용을 보장하지 않습니다.</p><h2>상담과 편집 화면</h2><p>상담 폼은 접수 완료 화면과 접수번호가 표시되면 저장이 완료됩니다. 승인된 관리자는 인사이트 초안을 저장하고 공개할 버전을 지정할 수 있습니다. 발행 요청과 실제 사이트 반영은 구분되며 배포 완료 후 공개 페이지가 갱신됩니다. 로그인 전 미리보기에서 편집한 내용은 저장하지 않습니다. 추가 자료와 문의는 <a href={'mailto:'+business.email}>{business.email}</a>으로 보내주세요.</p><h2>도구와 이미지</h2><p>3EO Desk는 입력한 정보를 바탕으로 작업을 돕는 도구입니다. 자가 점검 결과는 실제 사이트 자동 진단이나 검색·AI 노출 점수가 아닙니다. 공유 미리보기는 구성 예시이며 각 플랫폼의 실제 노출과 다를 수 있습니다.</p><p>서비스 설명에 사용된 AI 일러스트는 업무 개념을 표현하며 실제 구성원, 고객 프로젝트나 실적을 나타내지 않습니다.</p><Link className="text-link" href="/privacy">개인정보처리방침 →</Link></section></>;
}
