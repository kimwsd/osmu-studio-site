'use client';
import {useEffect,useRef} from 'react';

export function ArchiveCalculator({html}:{html:string}) {
  // Keep the wide comparison table scrollable without widening the whole page.
  if(html.includes('id="shipping-cost"')&&!html.includes('class="calc-table-scroll"')){
    html=html.replace(/<table\b[^>]*>[\s\S]*?<\/table>/g,table=>'<div class="calc-table-scroll" role="region" aria-label="비용별 계산 비교표, 좌우로 이동" tabindex="0">'+table+'</div>');
  }
  const root=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    import('../studio-edition/assets/osmu-original/calculators/calculators.mjs')
      .then(({mountCalculators})=>{if(root.current)mountCalculators(root.current)});
  },[html]);
  return <div ref={root} className="fn-section calc-page" dangerouslySetInnerHTML={{__html:html}}/>;
}
