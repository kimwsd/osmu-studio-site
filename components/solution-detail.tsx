import {DecisionAnswer} from './decision-answer';
import Link from 'next/link';
import {ArrowRight,ArrowUpRight,Check} from 'lucide-react';
import {solutions,services} from '@/lib/content';
import {solutionDetails} from '@/lib/solution-details';
import {StudyHero,StudyReport} from './solution-study';
import {SolutionPlaybook} from '@/components/solution-playbook';
import {JsonLd,baseUrl} from '@/lib/seo';

export function SolutionBody({slug}:{slug:string}){
 const s=solutions.find(s=>s.slug===slug)!;const d=solutionDetails[slug];

 return <>
 <StudyHero slug={slug} journey={d.journey}/>
 <DecisionAnswer path={'/solutions/'+slug}/>
 <StudyReport slug={slug} extra={d.faq}/>
 <nav className="solution-jumps container" aria-label="솔루션 페이지 목차">{[['situation','현재의 과제'],['delivery','실행과 산출물'],['content-map','페이지 설계'],['readiness','준비와 측정'],['solution-faq','자주 묻는 질문']].map(([id,t],i)=><a key={id} href={'#'+id}><span>0{i+1}</span>{t}</a>)}</nav>
 <section id="situation" className="section container"><div className="desk-section-heading"><span className="eyebrow">01 / THE CHALLENGE</span><h2>먼저 풀어야 할 질문은<br/>업종마다 다릅니다.</h2><p>{d.audience}</p></div><div className="solution-issues">{d.issues.map(([t,b],i)=><article key={t}><span>0{i+1}</span><h3>{t}</h3><p>{b}</p></article>)}</div></section>
 <section id="delivery" className="section soft"><div className="container"><div className="desk-section-heading"><span className="eyebrow">02 / THE WORK</span><h2>{s.name},<br/>무엇을 제공하나요?</h2><p>확인할 자료부터 전달할 결과물까지. 현재 준비 상태에 맞춰 필요한 업무를 선택합니다.</p></div><div className="solution-steps">{d.steps.map(([t,b,o],i)=><article key={t}><span>0{i+1}</span><h3>{t}</h3><div><p>{b}</p><small>전달하는 결과물</small><strong>{o}</strong></div></article>)}</div></div></section>
 <section id="content-map" className="section container"><div className="desk-section-heading"><span className="eyebrow">03 / THE CONTENT MAP</span><h2>고객의 질문이,<br/>페이지의 목차가 됩니다.</h2><p>아래는 구성 방향입니다. 실제 페이지 수와 원고 범위는 자료를 확인한 뒤 확정합니다.</p></div><div className="solution-map-table"><table><caption className="sr-only">{s.name} 고객 질문과 페이지 구성</caption><thead><tr><th scope="col">판단 단계</th><th scope="col">고객이 확인할 질문</th><th scope="col">준비할 콘텐츠</th></tr></thead><tbody>{d.journey.map(([phase,q,output])=><tr key={phase}><th scope="row">{phase}</th><td data-label="고객의 질문">{q}</td><td data-label="준비할 콘텐츠">{output}</td></tr>)}</tbody></table></div><div className="solution-search-note"><span className="eyebrow">SEO / AEO / GEO</span><p>공개 HTML과 대표 URL은 검색의 기반이 됩니다. 질문에 직접 답하는 본문은 정보 이해를 돕고, 공식 자료와 출처는 사실을 확인할 경로가 됩니다. 접근 가능 여부와 실제 색인·인용 여부는 각각 검증합니다.</p><Link className="text-link" href="/services/3eo/">3EO 최적화 범위 확인 <ArrowUpRight size={16}/></Link></div></section>
 <SolutionPlaybook slug={slug} name={s.name}/>
 <section id="readiness" className="section solution-readiness"><div className="container"><span className="eyebrow">04 / READY TO START</span><h2>함께 준비할 자료와,<br/>실행 후 확인할 기준.</h2><div className="solution-ready-grid"><article><h3>시작 전에 준비합니다</h3><ul>{d.inputs.map(t=><li key={t}><Check size={16}/>{t}</li>)}</ul></article><article><h3>실행 후 함께 살펴봅니다</h3><ul>{d.metrics.map(t=><li key={t}><Check size={16}/>{t}</li>)}</ul><p>목표값과 비교 기간은 실제 자료를 확인한 뒤 정합니다. 조회할 수 없는 값은 미확인으로 남깁니다.</p></article></div><div className="solution-scope-note"><p>페이지·콘텐츠 수, 기존 시스템, 연동과 검수 범위에 따라 비용과 일정을 협의합니다. 광고비, 유료 도구·플랫폼 이용료와 별도 개발은 견적에서 구분합니다.</p><Link href="/pricing/">비용·일정 기준 <ArrowUpRight size={16}/></Link></div></div></section>
 <section className="section container"><div className="desk-section-heading"><span className="eyebrow">THE RIGHT SERVICES</span><h2>필요한 업무부터<br/>실행을 연결합니다.</h2></div><div className="solution-grid">{s.service.map(sl=>{const a=services.find(x=>x.slug===sl)!;return <Link href={'/services/'+sl+'/'} key={sl}><h3>{a.name}</h3><p>{a.intro}</p><ArrowRight/></Link>})}</div></section>
 <section id="solution-faq" className="section container faq-section"><div className="desk-section-heading"><span className="eyebrow">05 / QUESTIONS & ANSWERS</span><h2>{s.name}, 자주 묻는 질문</h2></div><div className="faq-list">{d.faq.map(([q,a])=><details key={q}><summary>{q}<span aria-hidden="true">+</span></summary><p>{a}</p></details>)}</div><p className="note">이 페이지는 오스무스튜디오의 제공 범위와 실행 방향을 설명합니다. 고객 실적과 성과 수치는 공개 승인된 근거가 있는 경우에만 안내합니다.</p><Link className="text-link" href="/solutions/">다른 솔루션 비교하기 <ArrowUpRight size={16}/></Link></section>

 </>
}

export function SolutionOverview(){return <><div className="solution-index-heading"><span className="eyebrow">FIND YOUR STARTING POINT</span><p>업종별 검토 과정과 성장 단계에 맞춰<br/>필요한 실행을 확인하세요.</p></div><div className="solution-index-grid">{solutions.map((s,i)=><Link href={'/solutions/'+s.slug+'/'} key={s.slug}><div className="solution-index-top"><span>{String(i+1).padStart(2,'0')}</span><ArrowUpRight size={26}/></div><span className="eyebrow">{['new-business','growth'].includes(s.slug)?'BY STAGE':'BY INDUSTRY'}</span><h2>{s.name}</h2><p>{solutionDetails[s.slug].answer}</p><div className="solution-index-tags">{s.service.slice(0,3).map(sl=><span key={sl}>{services.find(x=>x.slug===sl)!.name}</span>)}</div><span className="text-link">실행 방향 살펴보기 <ArrowRight size={16}/></span></Link>)}</div><JsonLd data={{'@context':'https://schema.org','@type':'ItemList',name:'3EO 비즈니스별 솔루션',itemListElement:solutions.map((s,i)=>({'@type':'ListItem',position:i+1,name:s.name,url:baseUrl+'/solutions/'+s.slug+'/'}))}}/></>}
