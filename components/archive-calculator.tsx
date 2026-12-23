'use client';
import {useEffect,useRef,useState} from 'react';
import {CalculatorDiagnosis} from './calculator-diagnosis';
import {tools,type CalculatorTool,type CalculatorValues} from '@/lib/calculator-diagnosis';

export function ArchiveCalculator({html}:{html:string}) {
  // Keep the wide comparison table scrollable without widening the whole page.
  if(html.includes('id="shipping-cost"')&&!html.includes('class="calc-table-scroll"')){
    html=html.replace(/<table\b[^>]*>[\s\S]*?<\/table>/g,table=>'<div class="calc-table-scroll" role="region" aria-label="비용별 계산 비교표, 좌우로 이동" tabindex="0">'+table+'</div>');
  }
  const root=useRef<HTMLDivElement>(null);
  const [values,setValues]=useState<CalculatorValues|null>(null);
  const [edited,setEdited]=useState(false);
  const [resetCount,setResetCount]=useState(0);
  const slug=html.match(/data-calculator="([^"]+)"/)?.[1] as CalculatorTool|undefined;
  const tool=slug&&tools.includes(slug)?slug:null;
  const marker='</section><noscript>';
  const index=html.indexOf(marker);
  const split=tool&&index>=0?index+'</section>'.length:html.length;
  useEffect(()=>{
    const container=root.current;
    if(!container)return;
    let cancelled=false;
    import('../studio-edition/assets/osmu-original/calculators/calculators.mjs')
      .then(({mountCalculators})=>{if(!cancelled)mountCalculators(container)});
    const form=container.querySelector<HTMLFormElement>('[data-calculator] form');
    if(!form)return()=>{cancelled=true};
    function read(){
      const inputs=Array.from(form!.querySelectorAll<HTMLInputElement>('input[type=number]'));
      setValues(inputs.length&&inputs.every(i=>i.validity.valid&&Number.isFinite(i.valueAsNumber))?Object.fromEntries(inputs.map(i=>[i.name,i.valueAsNumber])):null);
    }
    const change=()=>{setEdited(true);read()};
    const reset=()=>queueMicrotask(()=>{if(!cancelled){setEdited(false);setResetCount(n=>n+1);read()}});
    read();form.addEventListener('input',change);form.addEventListener('reset',reset);
    return()=>{cancelled=true;form.removeEventListener('input',change);form.removeEventListener('reset',reset)};
  },[html]);
  return <div className="fn-section calc-page">
    <div ref={root} dangerouslySetInnerHTML={{__html:html.slice(0,split)}}/>
    {tool&&<CalculatorDiagnosis resetCount={resetCount} tool={tool} values={values} edited={edited}/>}
    {split<html.length&&<div dangerouslySetInnerHTML={{__html:html.slice(split)}}/>}
  </div>;
}
