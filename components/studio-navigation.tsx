'use client';

import {useEffect, useRef, useState} from 'react';
import {BookOpen, BriefcaseBusiness, ChartNoAxesCombined, ChevronDown, FileText, Layers, Menu, Route, Search, SlidersHorizontal, Workflow, X, type LucideIcon} from 'lucide-react';
import {ConsultationLinks} from './consultation-links';
import {platformSolutions} from '@/lib/solution-links';
import {auditLink, blueprints, servicePaths, services, solutionLinks, toolsList} from '@/lib/funnel-catalog';

type Entry = readonly [string, string, string, LucideIcon];
type Group = {label: string; title: string; href: string; entries: readonly Entry[]};
const serviceIcons = [Search, FileText, Route, Layers, BookOpen, ChartNoAxesCombined, Workflow];
const groups: Group[] = [
  {label:'About', title:'회사소개', href:'/about/', entries:[
    ['회사소개','오스무스튜디오가 하는 일과 회사 정보','/about/',BriefcaseBusiness],
    ['일하는 방식','검색에서 문의까지 이어지는 네 단계','/process/',Route],
    ['비용 안내','진단·구축·운영의 의뢰 범위','/pricing/',BriefcaseBusiness],
    ['자주 묻는 질문','자료 준비와 프로젝트 진행 안내','/faq/',BookOpen],
    ['프로젝트 문의','예정된 프로젝트의 범위와 일정 문의','/contact/',FileText]]},
  {label:'Service', title:'서비스', href:'/services/', entries:[['서비스 전체 보기','서비스별 작업 범위와 결과물','/services/',Layers],...services.map(([id,name,,output],i)=>[name,output,servicePaths[id]+'/',serviceIcons[i]] as const),['데이터 분석·측정','광고와 실제 문의 기록 대조','/services/analytics/',ChartNoAxesCombined],['마케팅 컨설팅','운영 우선순위와 실행 계획','/services/consulting/',BriefcaseBusiness]]},
  {label:'Insights', title:'인사이트', href:'/insights/', entries:[
    ['전체 인사이트','검색·콘텐츠·측정 실무 가이드','/insights/',BookOpen],
    ['업종별 AI 검색 사례집','12개 업종의 구매 질문 살펴보기','/insights/industry-ai-search-casebook/',Search]]},
  {label:'Tool', title:'무료도구', href:'/tools/', entries:[['무료도구 전체 보기','마케팅 진단과 계산 도구 모음','/tools/',SlidersHorizontal],...toolsList.map(([id,title,desc])=>[title,desc,'/tools/'+id+'/',SlidersHorizontal] as const)]},
  {label:'Solution', title:'솔루션', href:'/solutions/', entries:[['솔루션 전체 보기','업무별·업종별 솔루션 찾기','/solutions/',Layers],...platformSolutions.map(([id,title,desc])=>[title,desc,'/solutions/'+id+'/',Workflow] as const),...solutionLinks.map(([,path,desc],i)=>[blueprints[i][0],desc,path+'/',[Layers,BriefcaseBusiness,ChartNoAxesCombined][i]] as const)]},
  {label:'Work', title:'작업 사례', href:'/work/', entries:[
    ['작업 사례 전체 보기','업종별 적용 서비스와 결과물','/work/',BookOpen],
    ['제조 · 산업','제품 검색에서 견적 접수까지','/work/manufacturing/',Workflow],
    ['B2B · SaaS','데모 요청과 담당자 배정','/work/b2b-saas/',Layers],
    ['커머스 · 자사몰','상품 선택과 실제 주문','/work/commerce/',ChartNoAxesCombined]]},
];

export function StudioNavigation({onDeck,home=false,contactPage=false}:{onDeck:()=>void;home?:boolean;contactPage?:boolean}) {
  const [panel,setPanel]=useState<string|null>(null);
  const [mobile,setMobile]=useState(false);
  const [pinned,setPinned]=useState(false);
  const shell=useRef<HTMLDivElement>(null);
  const mobileTrigger=useRef<HTMLButtonElement>(null);
  const triggers=useRef<Record<string,HTMLButtonElement|null>>({});
  const selected=groups.find(g=>g.label===panel);
  const shown=mobile||!!selected;

  function close(restore=false) {
    if(restore) (mobile?mobileTrigger.current:triggers.current[panel||''])?.focus();
    setMobile(false); setPanel(null); setPinned(false);
  }
  useEffect(()=>{
    const mq=matchMedia('(max-width:880px)');
    const reset=()=>{setMobile(false);setPanel(null);setPinned(false)};
    mq.addEventListener('change',reset);
    const header=shell.current?.closest('header');
    const resize=new ResizeObserver(()=>{if(header)document.documentElement.style.setProperty('--studio-header-h',header.offsetHeight+'px')});
    if(header)resize.observe(header);
    return ()=>{mq.removeEventListener('change',reset);resize.disconnect();document.documentElement.style.removeProperty('--studio-header-h')};
  },[]);
  useEffect(()=>{
    if(!shown)return;
    const outside=(e:Event)=>{if(e.target instanceof Node&&!shell.current?.contains(e.target))close()};
    const escape=(e:KeyboardEvent)=>{if(e.key==='Escape'){e.preventDefault();close(true)}};
    document.addEventListener('pointerdown',outside);
    document.addEventListener('focusin',outside);
    document.addEventListener('keydown',escape);
    return ()=>{document.removeEventListener('pointerdown',outside);document.removeEventListener('focusin',outside);document.removeEventListener('keydown',escape)};
  },[shown,mobile,panel]);
  useEffect(()=>{
    if(!home)return;
    const header=shell.current!.closest('header')!;
    let previous=scrollY;
    function scroll(){
      if(Math.abs(scrollY-previous)<6&&scrollY>80)return;
      header.toggleAttribute('data-scrolled',scrollY>80);
      header.toggleAttribute('data-away',scrollY>80&&scrollY>previous);
      previous=scrollY;
    }
    header.toggleAttribute('data-scrolled',scrollY>80);
    window.addEventListener('scroll',scroll,{passive:true});
    return ()=>window.removeEventListener('scroll',scroll);
  },[home]);
  function links(group:Group) {
    return <ul>{group.entries.map(([title,desc,href,Icon])=><li key={href}><a className="osmu-nav-offer" href={href} onClick={()=>close()}>
      <span className="osmu-nav-icon"><Icon size={20} aria-hidden="true"/></span><span className="osmu-nav-copy"><strong>{title}</strong><small>{desc}</small></span>
    </a></li>)}</ul>;
  }
  return <div ref={shell} id="osmu-sitebar" onPointerLeave={e=>{if(e.pointerType==='mouse'&&!pinned&&!mobile)close()}}>
    <nav className="osmu-bar-row" aria-label="주 메뉴">
      <a href="/" className="osmu-bar-brand"><img src="/logo.svg" alt="오스무스튜디오 홈" width="166" height="29"/></a>
      <div className="osmu-bar-items">{groups.map(g=><div className="studio-nav-item" key={g.label}
        onPointerEnter={e=>{if(e.pointerType==='mouse'&&!pinned)setPanel(g.label)}}>
        <a href={g.href} aria-label={home?g.label+' · '+g.title:undefined} data-label={home?g.label:undefined}><span>{g.title}</span></a>
        <button type="button" ref={el=>{triggers.current[g.label]=el}} aria-label={g.title+' 하위 메뉴'}
        aria-expanded={panel===g.label} aria-controls="osmu-navigation"
        onClick={()=>{if(panel===g.label&&pinned)close();else{setPanel(g.label);setPinned(true)}}}
        onKeyDown={e=>{if(e.key==='ArrowDown'){e.preventDefault();setPanel(g.label);setPinned(true);requestAnimationFrame(()=>shell.current?.querySelector<HTMLAnchorElement>('#osmu-navigation .osmu-nav-offer')?.focus())}}}>
        <ChevronDown aria-hidden="true"/></button></div>)}</div>
      <a className="osmu-bar-contact" href="/contact/">CONTACT US</a>
      {home&&<ConsultationLinks placement="bar" contact={contactPage} onNavigate={()=>close()}/>}
      <button className="osmu-bar-mobile" type="button" ref={mobileTrigger} aria-expanded={mobile} aria-controls="osmu-navigation" aria-label={mobile?'메뉴 닫기':'메뉴 열기'} onClick={()=>{setMobile(!mobile);setPanel(null);setPinned(false)}}>{mobile?<X/>:<Menu/>}</button>
    </nav>
    <nav id="osmu-navigation" hidden={!shown} data-view={mobile?'mobile':'desktop'} aria-label="하위 메뉴">
      <div className="osmu-nav-chrome"><span className="osmu-window-dots" aria-hidden="true"><i/><i/><i/></span><span className="osmu-nav-address">www.osmu-studio.com{selected?.href.split('#')[0]||'/'}</span>
        <button type="button" data-nav-close="" onClick={()=>close(true)}>Esc 닫기</button></div>
      {mobile?groups.map(g=><details key={g.label} open={g.label===panel}>
        <summary onClick={e=>{e.preventDefault();setPanel(panel===g.label?null:g.label)}}>{home?<><span className="os-display">{g.label}</span><small>{g.title}</small></>:g.title}</summary>{links(g)}
      </details>):selected&&<div className="studio-panel-grid">{links(selected)}</div>}
      {home&&mobile&&<a className="os-menu-contact os-display" href="/contact/">Contact</a>}
      {(mobile||selected?.label==='About')&&<div className="studio-panel-actions"><a className="fn-button" href={auditLink} onClick={()=>close()}>무료 1차 진단 신청</a>
        <button type="button" className="fn-button" onClick={()=>{close(true);onDeck()}}>소개서 받기</button></div>}
    </nav>
  </div>;
}
