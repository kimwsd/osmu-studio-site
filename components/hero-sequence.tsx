'use client';

import {useState} from 'react';
import {ReceiptText, Calculator, FolderOpen, Building2, Scale, ShoppingBag, Stethoscope} from 'lucide-react';
import rows from '@/lib/platform-logos.json';
import {AuditTool} from './funnel-controls';
import './page-audit.css';
import './hero-sequence.css';

import {specialties} from '@/lib/specialties';
const audiences = specialties.map((item,i)=>({...item,Icon:[Stethoscope,Scale,ShoppingBag,Building2][i]}));

const logos = Object.fromEntries(rows.flatMap(row=>row.items));
// Horizontal and vertical centres relative to the hero content, desktop then mobile.
const spots = [
 ['ChatGPT',22,5,29,-6], ['Claude',78,5,71,-6],
 ['Google Analytics',9,16,16,1], ['BigQuery',91,16,84,1],
 ['Google',16,34,8,13], ['NAVER',84,34,92,13],
 ['Meta',25,54,5,30], ['Perplexity',75,54,95,30],
 ['Instagram',6,60,4.5,62], ['Gemini',94,60,95.5,62],
 ['YouTube',14,78,4.5,77], ['Kakao',86,78,95.5,77],
 ['Google Tag Manager',22,90,7,95], ['네이버 블로그',78,90,93,95],
 ['Threads',5,40,50,-10]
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
  <div className="orbit-lines">
   {[52,65,77,89,102].map((diameter,i)=><div className="orbit-track" key={diameter} style={{width:diameter+'%'}}>
    <div className="orbit-flare" style={{animationDelay:-i*6+'s'}}/>
   </div>)}
  </div>
  {spots.map(([name,x,y,mx,my],i)=>
   <div key={name} className="orbit-place" style={{'--x':x+'%','--y':y+'%','--mx':mx+'%','--my':my+'%'} as React.CSSProperties}>
    <div className="os-tile" style={{animationDelay:-i*.82+'s'}}><Logo name={name}/></div>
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
  const [paused,setPaused] = useState(false);

  return <section className="os-intro" aria-label="오스무스튜디오" data-paused={paused || undefined}>
    <div className="os-signature">
      <img className="os-wordmark" src="/logo.svg" width="242" height="33" alt="OSMU STUDIO" fetchPriority="high"/>
      <h1>검색과 AI 답변에서<br/><span>문의까지 이어지도록</span></h1>
      <p>병의원·법률·B2B·B2C 전문 마케팅 대행사<br/>홈페이지를 고치고 <strong>예약·문의</strong>를 추적합니다.</p>
      <div className="orbit-actions">
        <AuditTool hero/>
        <small style={{display:"block",fontSize:13,lineHeight:1.5,marginTop:6,wordBreak:"keep-all"}}>최대 12개 항목 점검 · 개선할 3가지는 이메일로</small>
        <nav className="home-quick" aria-label="주요 페이지 바로가기">
          <a href="/pricing/"><ReceiptText aria-hidden="true" size={17}/>비용 안내</a>
          <a href="/tools/"><Calculator aria-hidden="true" size={17}/>무료 도구</a>
          <a href="/work/#field-cases"><FolderOpen aria-hidden="true" size={17}/>자체 검증</a>
          <a href="/contact/">상담 문의 <span aria-hidden="true">↗</span></a>
        </nav>
      </div>
      <SignalStack/>
      <Network/>
    </div>
    <div className="orbit-foot">
       <a href="#vision">서비스 보기 ↓</a>{' · '}<a href="/services/website/">홈페이지 신규 제작·리뉴얼 →</a>
       <ul className="os-audiences" aria-label="업종별 마케팅">
        {audiences.map(({name, Icon,id,goal})=>
          <li key={name}><a href={'/solutions/'+id+'/'} aria-label={name+' 마케팅 · '+goal}>
            <Icon size={28} strokeWidth={1.8} aria-hidden="true"/>
            <strong>{name}</strong>
            <span>마케팅</span></a>
          </li>
        )}
      </ul>
    </div>
    <div className="os-intro-controls">
      <a href="#industry-examples" className="os-scroll" aria-label="업종별 결과물 예시 보기">
        <svg width="18" height="22" viewBox="0 0 18 22" fill="none" aria-hidden="true">
          <path d="M9 1v19m-8-8 8 8 8-8" stroke="currentColor" strokeWidth="1.5"/>
        </svg>
        SCROLL
      </a>
      <button type="button" className="os-skip-film" aria-label={paused?"그래픽 재생":"그래픽 일시정지"} onClick={()=>setPaused(value=>!value)}>{paused?"PLAY":"PAUSE"}</button>
    </div>
  </section>;
}
