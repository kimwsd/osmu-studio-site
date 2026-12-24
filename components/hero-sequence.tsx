'use client';

import {useState} from 'react';
import {Building2, Scale, ShoppingBag, Stethoscope} from 'lucide-react';
import rows from '@/lib/platform-logos.json';
import {AuditTool} from './funnel-controls';
import './page-audit.css';
import './hero-sequence.css';

const audiences = [
  {name:'병의원', goal:'진료 예약', Icon:Stethoscope},
  {name:'법률', goal:'사건 상담', Icon:Scale},
  {name:'B2C', goal:'제품 구매', Icon:ShoppingBag},
  {name:'B2B', goal:'견적 문의', Icon:Building2}
];

const logos = Object.fromEntries(rows.flat());
const services = [
  {label:'SEO', platforms:['Google','NAVER','네이버 블로그']},
  {label:'AEO', platforms:['ChatGPT','Perplexity','Gemini']},
  {label:'GEO', platforms:['Claude','Gemini','ChatGPT']}
];
const paths = [
  'M-10 129 Q75 78 180 138 L390 240 Q435 263 600 258',
  'M-5 212 L273 346 Q320 367 396 322 L600 228',
  'M59 450 L222 366 Q289 332 289 279 T425 249',
  'M515 466 L515 335 Q515 300 600 255'
];
const tiles:[string,number,number][] = [
  ['Meta',90,107],['YouTube',210,152],['Google',316,204],['ChatGPT',425,249],
  ['Google Analytics',100,263],['Gemini',216,318],['Claude',329,349],
  ['Perplexity',428,308],['BigQuery',515,415],['NAVER',515,357],
  ['Kakao',289,279],['네이버 블로그',164,398]
];

function Mark({name}:{name:string}){
  return name==='네이버 블로그'
    ? <g><path fill="#03c75a" d="M-25 -16Q-25 -22 -18 -22H18Q25 -22 25 -16V9Q25 16 18 16H5L0 23L-5 16H-18Q-25 16 -25 9Z"/><text y="4" fill="white" textAnchor="middle" fontFamily="Arial" fontSize="18" fontWeight="bold" letterSpacing="-1">blog</text></g>
    : <image href={'/funnel-media/platforms/'+logos[name]} transform={name==='ChatGPT'?'scale(1.28)':undefined} preserveAspectRatio="xMidYMid meet" x="-21" y="-21" width="42" height="42"/>;
}

function Network(){
  return <div className="os-network" aria-hidden="true">
    <svg viewBox="0 0 1200 450" focusable="false">
      <defs>
        <linearGradient id="hub-base">
          <stop stopColor="#416fff"/><stop offset=".28" stopColor="#071542"/><stop offset=".8" stopColor="#0d2260"/><stop offset="1" stopColor="#416fff"/>
        </linearGradient>
        <linearGradient id="hub-top" x2=".35" y2="1">
          <stop stopColor="#88b3ff"/><stop offset="1" stopColor="white"/>
        </linearGradient>
        <radialGradient id="hub-light"><stop stopColor="#85acff" stopOpacity=".65"/><stop offset="1" stopColor="#c3dcff" stopOpacity="0"/></radialGradient>
      </defs>
      <ellipse cx="603" cy="222" rx="280" ry="142" fill="url(#hub-light)"/>
      <g className="os-routes">{paths.map(d=><path className="os-wire" key={d} d={d} stroke="#799bdf" strokeWidth="1.6" strokeDasharray="3 5" fill="none"/>)}
      </g>
      <g className="os-panels">
        {services.map(({label,platforms},i)=>{
          const y=112+i*115;
          const x=i===1?866:818;
          return <g key={label} data-service={label}>
            <path d={`M600 227 C746 227 720 ${y} ${x} ${y}`} fill="none" stroke="#95b5f9" strokeWidth="2.5" strokeDasharray="5 5" className="os-branch"/>
            <g className="os-service-card" transform={`translate(${x} ${y})`}>
              <rect y="-29" width="254" height="74" rx="37" fill="#cedeFC"/>
              <rect y="-37" width="254" height="74" rx="37" fill="white" stroke="#b6cdf9" strokeWidth="1.6"/>
              <rect x="8" y="-29" width="100" height="58" rx="29" fill="#3359e8"/>
              <text x="58" y="10" fontWeight="800" fontSize="29" textAnchor="middle" fill="white">{label}</text>
              {platforms.map((name,k)=>
                <g key={name} transform={`translate(${136+k*43} 0) scale(.75)`}><Mark name={name}/></g>)}
            </g>
          </g>
        })}
      </g>
      <g className="os-logos">{tiles.map(([name,x,y],i)=>
        <g key={name} data-platform={name} transform={'translate('+x+' '+y+')'}>
          <ellipse cy="13" rx="41" ry="20" fill="#6994e7" opacity=".16"/>
          <g className="os-tile" style={{animationDelay:-i*.68+'s'}}>
            <g transform="scale(1 .59) rotate(-45)">
              <rect x="-36" y="-24" width="60" height="60" rx="12" fill="#bcd3fc" stroke="#80a4e4"/>
              <rect x="-30" y="-30" width="60" height="60" rx="12" fill="#fff" stroke="#abc7f4" strokeWidth="1.5"/>
            </g>
            <g transform="scale(.94 .79)"><Mark name={name}/></g>
          </g>
        </g>)}
      </g><g transform="translate(600 227) scale(.88)">
        <ellipse cy="45" rx="113" ry="61" fill="#799af6" opacity=".22"/>
        <path d="M-110 0H110V32A110 61 0 0 1 -110 32Z" fill="url(#hub-base)"/>
        <ellipse cy="9" rx="110" ry="61" fill="white"/>
        <ellipse rx="110" ry="61" fill="url(#hub-top)" stroke="#739eff"/>
        <g transform="scale(1 .555)" fill="none" stroke="#315df1" strokeWidth="16" strokeLinecap="round">
          <circle className="os-rotor" r="81" strokeDasharray="225 29"/>
          <circle className="os-rotor" r="53" strokeDasharray="145 22" style={{animationDirection:'reverse'}}/>
          <path fill="#254fea" stroke="none" d="M0 -33Q3 -3 33 0Q3 3 0 33Q-3 3 -33 0Q-3 -3 0 -33"/>
        </g>
      </g>
    </svg>
  </div>;
}

export function HeroSequence(){
  const [paused,setPaused] = useState(false);

  return <section className="os-intro" aria-label="오스무스튜디오" data-paused={paused || undefined}>
    <div className="os-signature">
      <img className="os-wordmark" src="/logo.svg" width="242" height="33" alt="OSMU STUDIO" fetchPriority="high"/>
      <h2>검색과 AI 답변에서<br/><span>브랜드가 발견되도록</span></h2>
      <p>오스무는 <strong>SEO·AEO·GEO 전문 스튜디오</strong>입니다.<br/>검색엔진과 AI가 이해하기 쉽게<br className="os-break"/> 웹사이트 구조와 콘텐츠를 개선합니다.</p>
      <ul className="os-audiences" aria-label="업종별 마케팅 목표">
        {audiences.map(({name, goal, Icon})=>
          <li key={name}>
            <Icon size={28} strokeWidth={1.8} aria-hidden="true"/>
            <strong>{name}</strong>
            <span>{goal}</span>
          </li>
        )}
      </ul>
      <AuditTool hero/>
      <div className="os-shortcuts"><a href="/contact/">상담 문의</a><a href="#vision">서비스 살펴보기 →</a></div>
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
