'use client';

import {useState} from 'react';
import rows from '@/lib/platform-logos.json';
import {AuditTool} from './funnel-controls';
import './page-audit.css';
import './hero-sequence.css';

const logos = Object.fromEntries(rows.flat());
const paths = [
  'M-10 129 Q75 78 180 138 L390 240 Q435 263 600 258',
  'M-5 212 L273 346 Q320 367 396 322 L600 228',
  'M59 450 L222 366 Q289 332 289 279 T425 249',
  'M515 466 L515 335 Q515 300 600 255'
];
const tiles:[string,number,number][] = [
  ['Meta',90,107],['YouTube',210,152],['Google',316,204],['ChatGPT',425,249],
  ['Google Analytics',100,263],['Gemini',216,318],['Claude',329,349],
  ['Perplexity',428,308],['BigQuery',515,415],['NAVER',515,343],
  ['Kakao',289,279],['네이버 블로그',164,398]
];

function Mark({name}:{name:string}){
  return name==='네이버 블로그'
    ? <g><path fill="#03c75a" d="M-25 -16Q-25 -22 -18 -22H18Q25 -22 25 -16V9Q25 16 18 16H5L0 23L-5 16H-18Q-25 16 -25 9Z"/><text y="4" fill="white" textAnchor="middle" fontFamily="Arial" fontSize="18" fontWeight="bold" letterSpacing="-1">blog</text></g>
    : <image href={'/funnel-media/platforms/'+logos[name]} x="-21" y="-21" width="42" height="42"/>;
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
        <pattern id="grid-lines" width="55" height="34" patternUnits="userSpaceOnUse"><path d="M55 0H0V34" stroke="#d5e3fa" fill="none" strokeWidth="1.4"/></pattern>
      </defs>
      <ellipse cx="603" cy="222" rx="280" ry="142" fill="url(#hub-light)"/>
      <g className="os-routes">{paths.map(d=><path className="os-wire" key={d} d={d} stroke="#799bdf" strokeWidth="1.6" strokeDasharray="3 5" fill="none"/>)}
      </g><g className="os-panels"><g transform="translate(604 250) matrix(.76 -.31 .76 .31 0 0)">
        {['SEO','AEO','GEO'].map((label,i)=>
          <g key={label} transform={'translate('+(70+i*221)+' -70)'}>
            <rect y="11" width="210" height="136" rx="18" fill="#c4d8fc" stroke="#96b6ed"/>
            <rect width="210" height="136" rx="18" fill="white" stroke="#95b6ed"/>
            <rect width="210" height="136" rx="18" fill="url(#grid-lines)"/>
            {['Google','ChatGPT','Gemini','NAVER','Claude','Perplexity','YouTube','Meta','BigQuery'].slice(i*3,i*3+3).map((name,k)=>
              <g key={name} transform={'translate(27 '+(22+34*k)+') scale(.53)'}><Mark name={name}/></g>)}
            <rect x="68" y="100" width="126" height="42" rx="21" fill="#386bfa"/>
            <text x="131" y="128" fontFamily="Arial" fontWeight="bold" fontSize="22" textAnchor="middle" fill="white">{label}</text>
          </g>)}
      </g>
      </g><g className="os-logos">{tiles.map(([name,x,y],i)=>
        <g key={name} data-platform={name} transform={'translate('+x+' '+y+')'}>
          <ellipse cy="13" rx="41" ry="20" fill="#6994e7" opacity=".16"/>
          <g className="os-tile" style={{animationDelay:-i*.68+'s'}}>
            <g transform="scale(1 .59) rotate(-45)">
              <rect x="-36" y="-24" width="60" height="60" rx="12" fill="#bcd3fc" stroke="#80a4e4"/>
              <rect x="-30" y="-30" width="60" height="60" rx="12" fill="#fff" stroke="#abc7f4" strokeWidth="1.5"/>
            </g>
            <g transform="scale(1 .74) rotate(-32)"><Mark name={name}/></g>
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
      <h2>검색과 AI 답변에서<br/>우리 브랜드는 어떻게 보일까요?</h2>
      <p>홈페이지 주소를 입력하고 SEO·AEO·GEO의<br className="os-break"/> 기본 항목 5가지를 무료로 점검하세요.</p>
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
