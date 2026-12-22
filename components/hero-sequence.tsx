'use client';

import {useRef, useState} from 'react';
import './hero-sequence.css';

// Project local radial and vertical axes into the screen. Each ellipse can
// now rotate in its own cross-section without recalculating paths per frame.
const count = 168;
const {cos, sin, PI} = Math;
const tilt = .66, roll = -.63;

function project(x:number, y:number, z:number){
  const v = y*cos(tilt) - z*sin(tilt);
  return [x*cos(roll)-v*sin(roll), x*sin(roll)+v*cos(roll)];
}

const slices = Array.from({length:count}, (_,i)=>{
  const angle = (i/count - .25)*2*PI;
  const c = cos(angle), s = sin(angle);
  const twist = angle*1.5 + .73;
  const radius = 272 + 12*cos(3*angle-.3);
  const [x,y] = project(radius*c, radius*s, 38*sin(3*angle+.9));
  const u = project(c*cos(twist), s*cos(twist), sin(twist));
  const v = project(-c*sin(twist), -s*sin(twist), cos(twist));
  const matrix = [...u,...v,450+x,450+y].map(n=>Number(n.toFixed(4))).join(' ');
  return {matrix, depth:Math.min(i,count-i)};
}).sort((a,b)=>a.depth-b.depth);

export function HeroSequence(){
  const [finished,setFinished] = useState(false);
  const scroll = useRef<HTMLAnchorElement>(null);
  const skip = useRef<HTMLButtonElement>(null);

  function finish(){
    if(document.activeElement===skip.current) scroll.current?.focus({preventScroll:true});
    setFinished(true);
  }

  return <section className="os-intro" aria-label="오스무 스튜디오" data-playing={!finished || undefined}>
    <div className="os-signature">
      <span className="os-disciplines" lang="en">SEO <i/> AEO <i/> GEO</span>
      <img className="os-wordmark" src="/logo.svg" width="242" height="33" alt="OSMU STUDIO" fetchPriority="high"/>
      <p>검색과 AI 답변에서<br/>브랜드가 발견되는 방식을 설계합니다.</p>
    </div>
    <div className="os-lens" aria-hidden="true">
      <svg viewBox="0 0 900 900" focusable="false" fill="url(#os-glass)" stroke="url(#os-rim)" strokeWidth="2">
        <defs>
          <linearGradient id="os-glass" x1="0%" y1="70%" x2="100%" y2="30%">
            <stop stopColor="#ff4722"/>
            <stop offset=".09" stopColor="#ee1906"/>
            <stop offset=".39" stopColor="#740305"/>
            <stop offset=".68" stopColor="#200105"/>
            <stop offset=".9" stopColor="#690000"/>
            <stop offset="1" stopColor="#ff2409"/>
          </linearGradient>
          <linearGradient id="os-rim" x1="0%" y1="10%" x2="90%" y2="90%">
            <stop stopColor="#ff2914"/>
            <stop offset=".24" stopColor="#ffad83"/>
            <stop offset=".56" stopColor="#ff2712"/>
            <stop offset=".84" stopColor="#a70500"/>
            <stop offset="1" stopColor="#ff5031"/>
          </linearGradient>
        </defs>
        {slices.map(({matrix},index)=>
          <g key={index} transform={`matrix(${matrix})`}>
            <ellipse rx="157" ry="80" onAnimationEnd={index===0 ? finish : undefined}/>
          </g>
        )}
      </svg>
    </div>
    <div className="os-intro-controls">
      <a ref={scroll} href="#vision" className="os-scroll" aria-label="다음 섹션으로 스크롤">
        <svg width="18" height="22" viewBox="0 0 18 22" fill="none" aria-hidden="true">
          <path d="M9 1v19m-8-8 8 8 8-8" stroke="currentColor" strokeWidth="1.5"/>
        </svg>
        SCROLL
      </a>
      {!finished && <button ref={skip} type="button" className="os-skip-film" aria-label="인트로 건너뛰기" onClick={finish}>SKIP ↘</button>}
    </div>
  </section>;
}
