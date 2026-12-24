'use client';

import {useState} from 'react';
import {Building2, Scale, ShoppingBag, Stethoscope} from 'lucide-react';
import rows from '@/lib/platform-logos.json';
import {AuditTool} from './funnel-controls';
import './page-audit.css';
import './hero-sequence.css';

const audiences = [
  {name:'병의원', Icon:Stethoscope},
  {name:'법률', Icon:Scale},
  {name:'B2C', Icon:ShoppingBag},
  {name:'B2B', Icon:Building2}
];

const logos = Object.fromEntries(rows.flatMap(row=>row.items));
const tracks = [
  ['Meta','Perplexity', 26, 12],
  ['ChatGPT','Claude', 32.5, -27],
  ['Google','NAVER', 38.5, -4],
  ['Instagram','Gemini', 44.5, 18],
  ['YouTube','Kakao', 32.5, 36]
] as const;
const signals = [
 ['Google','SEO','고객이 검색한 페이지가 보이나요?','제목과 검색 수집 설정 확인'],
 ['ChatGPT','AEO','제품 조건이 답변에 담겼나요?','자주 묻는 질문과 본문 비교'],
 ['Gemini','GEO','AI가 공식 자료를 인용하나요?','인용 주소와 최신 정보 대조']
];

function Logo({name}:{name:string}){
 return <img data-platform={name} src={'/funnel-media/platforms/'+logos[name]} alt="" width="30" height="30"/>;
}

function Network(){
 return <div className="os-network" aria-hidden="true">
  {tracks.map(([left,right,r,a],i)=>
   <div key={left} className="orbit-track" style={{width:r*2+'%'}}>
    <div className="orbit-flare" style={{animationDelay:-i*6+'s'}}/>
    {[left,right].map((name,j)=><div className="orbit-place" key={name} style={{transform:'rotate('+(j?a:180-a)+'deg)'}}>
     <div style={{transform:'rotate('+(j?-a:a-180)+'deg)'}}><div className="os-tile" style={{animationDelay:-(i+j*2)*.82+'s'}}><Logo name={name}/></div></div>
    </div>)}
   </div>)}
 </div>
}

function SignalStack(){
 return <div className="signal-stack" aria-label="검색과 AI 진단 항목">
   {signals.map(([name,code,question,detail])=><div className="signal-note" key={code}>
    <Logo name={name}/><div><strong>{question}</strong><small>{detail}</small></div><b>{code}</b>
   </div>)}
 </div>
}

export function HeroSequence(){
  const [expanded,setExpanded]=useState(false);
  const [paused,setPaused] = useState(false);

  return <section className="os-intro" aria-label="오스무스튜디오" data-paused={paused || undefined}>
    <div className="os-signature">
      <img className="os-wordmark" src="/logo.svg" width="242" height="33" alt="OSMU STUDIO" fetchPriority="high"/>
      <h2>검색과 AI 답변에서<br/><span>브랜드가 발견되도록</span></h2>
      <p>오스무는 <strong>SEO·AEO·GEO 전문 스튜디오</strong>입니다.<br/>검색엔진과 AI가 이해하기 쉽게<br className="os-break"/> 웹사이트 구조와 콘텐츠를 개선합니다.</p>
      <div className="orbit-actions">
        <details onToggle={e=>{setExpanded(e.currentTarget.open);if(e.currentTarget.open)e.currentTarget.querySelector('input')?.focus({preventScroll:true})}}>
          <summary><span>{expanded?'진단창 닫기':'무료 진단 시작'}</span></summary>
          <AuditTool hero/>
        </details>
        <a href="/contact/">상담 문의</a>
      </div>
      <SignalStack/>
      <div className="orbit-foot">
       <a href="#vision">업종별 마케팅 서비스 살펴보기 ↓</a>
       <ul className="os-audiences" aria-label="업종별 마케팅">
        {audiences.map(({name, Icon})=>
          <li key={name}>
            <Icon size={28} strokeWidth={1.8} aria-hidden="true"/>
            <strong>{name}</strong>
            <span>마케팅</span>
          </li>
        )}
      </ul>
       <div className="orbit-data" aria-label="데이터 분석 및 콘텐츠 플랫폼">
        {['Google Analytics','BigQuery','Google Tag Manager','Threads','네이버 블로그'].map(name=><span key={name}><Logo name={name}/>{name}</span>)}
       </div>
      </div>
    </div>
    <Network/>
    <div className="os-intro-controls">
      <a href="#vision" className="os-scroll" aria-label="다음 섹션으로 스크롤">
        <svg width="18" height="22" viewBox="0 0 18 22" fill="none" aria-hidden="true">
          <path d="M9 1v19m-8-8 8 8 8-8" stroke="currentColor" strokeWidth="1.5"/>
        </svg>
        SCROLL
      </a>
      <button type="button" className="os-skip-film" aria-label={paused?"그래픽 재생":"그래픽 일시정지"} onClick={()=>setPaused(value=>!value)}>{paused?"PLAY":"PAUSE"}</button>
    </div>
  </section>;
}
