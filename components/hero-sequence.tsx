'use client';

import {useState} from 'react';
import {Building2, Scale, ShoppingBag, Stethoscope} from 'lucide-react';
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
 ['Instagram',6,60,4.5,58], ['Gemini',94,60,95.5,58],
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
  const [expanded,setExpanded]=useState(false);
  const [paused,setPaused] = useState(false);

  return <section className="os-intro" aria-label="오스무스튜디오" data-paused={paused || undefined}>
    <div className="os-signature">
      <img className="os-wordmark" src="/logo.svg" width="242" height="33" alt="OSMU STUDIO" fetchPriority="high"/>
      <h1>병의원·법률·B2C·B2B<br/><span>전문 마케팅 대행사</span></h1>
      <p>진료 예약과 법률 상담, 상품 구매와 기업 견적까지<br/> <strong>SEO·AEO·GEO</strong>와 광고, 홈페이지를 연결합니다.</p>
      <div className="orbit-actions">
        <details onToggle={e=>{setExpanded(e.currentTarget.open);if(e.currentTarget.open)e.currentTarget.querySelector('input')?.focus({preventScroll:true})}}>
          <summary><span>{expanded?'진단창 닫기':'무료 진단 시작'}</span></summary>
          <AuditTool hero/>
        </details>
        <a href="/contact/">상담 문의</a>
      </div>
      <SignalStack/>
      <Network/>
    </div>
    <div className="orbit-foot">
       <a href="#vision">마케팅 서비스 살펴보기 ↓</a>
       <ul className="os-audiences" aria-label="업종별 마케팅">
        {audiences.map(({name, Icon,id,goal})=>
          <li key={name}><a href={'/solutions/#'+id} aria-label={name+' 마케팅 · '+goal}>
            <Icon size={28} strokeWidth={1.8} aria-hidden="true"/>
            <strong>{name}</strong>
            <span>마케팅</span></a>
          </li>
        )}
      </ul>
    </div>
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
