'use client';
import {useEffect,useRef} from 'react';

export function ArchiveCalculator({html}:{html:string}) {
  const root=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    import('../studio-edition/assets/osmu-original/calculators/calculators.mjs')
      .then(({mountCalculators})=>{if(root.current)mountCalculators(root.current)});
  },[html]);
  return <div ref={root} className="fn-section calc-page" dangerouslySetInnerHTML={{__html:html}}/>;
}
