'use client';

import {useEffect, useRef, useState} from 'react';
import {BookOpen, BriefcaseBusiness, ChartNoAxesCombined, ChevronDown, FileText, Layers, Menu, Route, Search, SlidersHorizontal, Workflow, X, type LucideIcon} from 'lucide-react';
import {auditLink, services, toolsList} from '@/lib/funnel-catalog';
import '../studio-edition/assets/osmu-original/navigation/menu.css';
import './studio-navigation.css';

type Entry = readonly [string, string, string, LucideIcon];
type Group = {label: string; title: string; href: string; entries: readonly Entry[]};
const serviceIcons = [Search, FileText, Route, Layers, BookOpen, ChartNoAxesCombined, Workflow];
const groups: Group[] = [
  {label:'About', title:'회사 소개', href:'/', entries:[
    ['일하는 방식','검색에서 문의까지 이어지는 네 단계','/#approach',Route],
    ['비용 안내','진단·구축·운영의 의뢰 범위','/pricing/',BriefcaseBusiness],
    ['프로젝트 문의','예정된 프로젝트의 범위와 일정 문의','/contact/',FileText]]},
  {label:'Service', title:'서비스', href:'/services/', entries:services.map(([id,name,,output],i)=>[name,output,'/services/#'+id,serviceIcons[i]] as const)},
  {label:'Solution', title:'솔루션', href:'/cases/#blueprints', entries:[
    ['B2B SaaS','요금 비교에서 도입 문의까지','/cases/#b2b-saas',Layers],
    ['전문 서비스','업무 범위를 확인하고 상담 신청하기','/cases/#professional',BriefcaseBusiness],
    ['커머스·자사몰','광고에서 상품 선택과 구매까지','/cases/#commerce',ChartNoAxesCombined]]},
  {label:'Work', title:'작업 사례', href:'/cases/', entries:[
    ['실측 기록','홈·문의·인사이트 화면 점검 결과','/cases/#measured',ChartNoAxesCombined],
    ['업종별 설계 예시','상황별 개선 과정과 납품물','/cases/#blueprints',Workflow]]},
  {label:'Insights', title:'인사이트', href:'/insights/', entries:[
    ['전체 인사이트','검색·콘텐츠·측정 실무 가이드','/insights/',BookOpen],
    ['업종별 AI 검색 사례집','12개 업종의 구매 질문 살펴보기','/insights/industry-ai-search-casebook/',Search]]},
  {label:'Tool', title:'무료 도구', href:'/tools/', entries:toolsList.map(([id,title,desc])=>[title,desc,'/tools/'+id+'/',SlidersHorizontal] as const)},
];

export function StudioNavigation({onDeck}:{onDeck:()=>void}) {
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
  function links(group:Group) {
    return <ul>{group.entries.map(([title,desc,href,Icon])=><li key={href}><a className="osmu-nav-offer" href={href} onClick={()=>close()}>
      <span className="osmu-nav-icon"><Icon size={20} aria-hidden="true"/></span><span className="osmu-nav-copy"><strong>{title}</strong><small>{desc}</small></span>
    </a></li>)}</ul>;
  }
  return <div ref={shell} id="osmu-sitebar" onPointerLeave={e=>{if(e.pointerType==='mouse'&&!pinned&&!mobile)close()}}>
    <nav className="osmu-bar-row" aria-label="주 메뉴">
      <a href="/" className="osmu-bar-brand"><img src="/logo.svg" alt="오스무스튜디오 홈" width="166" height="29"/></a>
      <div className="osmu-bar-items">{groups.map(g=><button key={g.label} type="button" ref={el=>{triggers.current[g.label]=el}}
        aria-expanded={panel===g.label} aria-controls="osmu-navigation"
        onPointerEnter={e=>{if(e.pointerType==='mouse'&&!pinned)setPanel(g.label)}}
        onClick={()=>{if(panel===g.label&&pinned)close();else{setPanel(g.label);setPinned(true)}}}
        onKeyDown={e=>{if(e.key==='ArrowDown'){e.preventDefault();setPanel(g.label);setPinned(true);requestAnimationFrame(()=>shell.current?.querySelector<HTMLAnchorElement>('#osmu-navigation .osmu-nav-offer')?.focus())}}}>
        {g.label}<ChevronDown aria-hidden="true"/></button>)}</div>
      <a className="osmu-bar-contact" href="/contact/">CONTACT US</a>
      <button className="osmu-bar-mobile" type="button" ref={mobileTrigger} aria-expanded={mobile} aria-controls="osmu-navigation" aria-label={mobile?'메뉴 닫기':'메뉴 열기'} onClick={()=>{setMobile(!mobile);setPanel(null);setPinned(false)}}>{mobile?<X/>:<Menu/>}</button>
    </nav>
    <nav id="osmu-navigation" hidden={!shown} data-view={mobile?'mobile':'desktop'} aria-label="하위 메뉴">
      <div className="osmu-nav-chrome"><span className="osmu-window-dots" aria-hidden="true"><i/><i/><i/></span><span className="osmu-nav-address">www.osmu-studio.com{selected?.href.split('#')[0]||'/'}</span>
        <button type="button" data-nav-close="" onClick={()=>close(true)}>Esc 닫기</button></div>
      {mobile?groups.map(g=><details key={g.label} open={g.label===panel}>
        <summary onClick={e=>{e.preventDefault();setPanel(panel===g.label?null:g.label)}}>{g.label} · {g.title}</summary>{links(g)}
      </details>):selected&&<div className="studio-panel-grid">{links(selected)}</div>}
      {(mobile||selected?.label==='About')&&<div className="studio-panel-actions"><a className="fn-button" href={auditLink} onClick={()=>close()}>무료 1차 진단 신청</a>
        <button type="button" className="fn-button" onClick={()=>{close(true);onDeck()}}>소개서 받기</button></div>}
    </nav>
  </div>;
}
