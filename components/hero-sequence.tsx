'use client';

import {useRef, useState, type CSSProperties} from 'react';
import './hero-sequence.css';

// Positions are in the same 1600 x 800 viewBox across the four graphic scenes.
const descent = [-155, -70, -78, 2, -48, -125, 25, 83, 148, 54];
const slices = [0, 24, 46, 82, 106, 134, 151, 175, 199, 209, 234, 242];

function RegistrationMarks(){
  return <g stroke="currentColor" strokeWidth="1.6" fill="none" className="reel-marks">
    <path d="M82 119h36m-18-18v36M1330 665h44m-22-22v44M1450 196h-130v-130h130zM357 701H240V584h117z"/>
    <path strokeWidth="12" d="M1444 196h12M234 584h12"/>
  </g>;
}

function BrandMask(){
  // Reveal pieces of the actual SVG in different directions. No reset of its proportions.
  return <svg width="0" height="0" aria-hidden="true" className="reel-mask">
    <defs>
      <clipPath id="osmu-brand-reveal" clipPathUnits="objectBoundingBox">
        {slices.slice(0,-1).map((x,i)=>
          <rect key={x} x={x/242} y="0" width={(slices[i+1]-x+.4)/242} height="1"
            style={{animationDelay:(4.49+((i*7)%11)*.066)+'s',transformOrigin:'50% '+[65,26,85,47][i%4]+'%'}}/>
        )}
      </clipPath>
    </defs>
  </svg>;
}

export function HeroSequence(){
  const [finished,setFinished]=useState(false);
  const skip=useRef<HTMLButtonElement>(null);
  function finish(){
    if(document.activeElement===skip.current){
      skip.current?.parentElement?.querySelector<HTMLAnchorElement>('.os-scroll')?.focus({preventScroll:true});
    }
    setFinished(true);
  }
  if(finished)return null;
  return <>
    <BrandMask/>
    <div className="os-reel" aria-hidden="true" onAnimationEnd={event=>{
      // ::before and ::after also report this div as their animation target.
      if(event.animationName==="os-field" && event.target===event.currentTarget)finish();
    }}>
      <svg className="reel-shot reel-search" viewBox="0 0 1600 800">
        <RegistrationMarks/>
        <text x="800" y="549" textAnchor="middle" fontSize="417" textLength="1610" lengthAdjust="spacingAndGlyphs">SEARCH</text>
      </svg>
      <svg className="reel-shot reel-wave" viewBox="0 0 1600 800">
        <path d="M1024 86V202H1480V86H1170" stroke="#777" fill="none"/>
        <text x="1253" y="155" textAnchor="middle" fontSize="26">CONVERSION</text>
        <path className="reel-points" d="M128 622h35v35h-35zM812 504h24v24h-24zM1474 80h12v12h-12z"/>
        {Array.from('CONVERSION',(glyph,i)=>
          <text key={i} x={94+i*156} y="477" fontSize="208" textAnchor="middle"
            style={{'--to':descent[i]+'px',animationDelay:(1.41+(9-i)*.038)+'s'} as CSSProperties}
            className="reel-letter">{glyph}</text>
        )}
      </svg>
      <svg className="reel-shot reel-ai" viewBox="0 0 1600 800">
        <g className="reel-drawing">
          <path fill="none" stroke="#888" strokeWidth="1.4"
            d="M93 254v-32h32M354 222h32v32M93 429v32h32M354 461h32v-32M890 426h635v180H890zM414 685h405M152 111h50m-25-25v50M1126 143h230v72h-230z"/>
          <path className="reel-points" d="M93 91h21v21H93zM1515 416h20v20h-20zM1110 199h32v32h-32z"/>
          <text x="1240" y="191" textAnchor="middle" fontSize="32">SEO · AEO · GEO</text>
          <text fontSize="19" x="400" y="337">SEARCH<tspan x="400" dy="22">CONTENT</tspan><tspan x="400" dy="22">ANALYTICS</tspan></text>
        </g>
        <g className="reel-focus">
          <text x="100" y="440" fontSize="294" letterSpacing="-19">AI</text>
        </g>
        <text className="reel-title" x="76" y="604" fontSize="182" textLength="1448" lengthAdjust="spacingAndGlyphs">OPTIMIZATION</text>
      </svg>
      <svg className="reel-shot reel-stack" viewBox="0 0 1600 800">
        <RegistrationMarks/>
        <g className="reel-type">
          {[-1,0,1].map(i=><text key={i} x="800" y={600+i*579} fontSize="570"
            textLength="1150" lengthAdjust="spacingAndGlyphs" textAnchor="middle">3EO</text>)}
        </g>
        <text transform="translate(47 755) rotate(-90)" fontSize="17" letterSpacing="2">SEARCH　 +　 CONTENT　 +　 ANALYTICS</text>
        <text transform="translate(1552 82) rotate(90)" fontSize="17" letterSpacing="2">SEO　 /　 AEO　 /　 GEO</text>
      </svg>
    </div>
    <button type="button" className="os-skip-film" ref={skip} onClick={finish}
      aria-label="인트로 건너뛰기">SKIP <span aria-hidden="true">⟶</span></button>
  </>;
}
