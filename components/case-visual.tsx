import type {workCases} from '@/lib/published-pages';
import styles from './case-visual.module.css';

type Scenario = typeof workCases[number];

export function TargetChart({item,compact=false}:{item:Scenario;compact?:boolean}){
 const {volume,baseline,target,kpi}=item;
 const percent=(count:number)=>Number((100*count/volume).toFixed(1));
 return <div className={styles.chart} data-compact={compact} role="group" aria-label={kpi+' 목표 비교'}>
  <div className={styles.label}>설계 예시 <span>월 {volume}건 기준</span></div>
  <strong>{kpi}</strong>
  {([['기준',baseline],['목표',target]] as const).map(([name,count])=>
   <div className={styles.bar} key={name}>
    <span>{name}</span><i aria-hidden="true"><i style={{width:percent(count)+'%'}}/></i>
    <b>{count}건 · {percent(count)}%</b>
   </div>)}
  {!compact&&<div className={styles.note}>월 {volume}건 가운데 {target-baseline}건을 더 충족하면 목표에 도달합니다. 아래 계산기에 우리 팀의 처리 시간을 입력해 보세요.</div>}
 </div>;
}

const audits={
 aeo:{category:'법률사무소',question:'첫 상담 비용과 준비 서류가 함께 나오나요?',steps:['질문별 답변','상담 비용 일치','준비 서류까지 일치'],counts:[10,8,6],metric:'두 조건을 모두 맞힌 답변',action:'비용만 맞힌 2건은 준비 서류 안내가 빠졌습니다. 상담료 바로 아래에 사건별 준비 목록을 붙입니다.'},
 '3eo':{category:'병의원',question:'어떤 진료 안내부터 고칠까요?',steps:['진료 안내 페이지','검색 로봇 수집','검색 색인 등록'],counts:[20,16,12],metric:'진료 안내 페이지 색인율',action:'수집되지 않은 4개는 메뉴 링크와 접근 설정을 확인합니다. 수집 후 색인되지 않은 4개는 대표 주소와 중복 내용을 비교합니다.'},
 geo:{category:'법률사무소',question:'AI가 공식 상담 안내를 인용했나요?',steps:['수집한 답변','사무소 언급','공식 상담 안내 인용'],counts:[12,7,3],metric:'전체 답변 중 공식 상담 안내 인용률',action:'사무소는 언급했지만 상담 안내를 인용하지 않은 4건에서 어떤 주소를 참고했는지 확인합니다.'}
};
export function SearchAudit({service}:{service:keyof typeof audits}){
 const {category,question,steps,counts,metric,action}=audits[service];
 return <section className={styles.audit}>
  <div className={styles.label}>{category} <span>계산 예시</span></div>
  <h3>{question}</h3>
  <ol className={styles.steps}>{steps.map((step,i)=><li key={step}>
   <span>{step}</span><strong>{counts[i]}<small>{service==='3eo'?'개':'건'}</small></strong>
   <i aria-hidden="true" style={{width:100*counts[i]/counts[0]+'%'}}/>
  </li>)}</ol>
  <div className={styles.result}><div>{metric}<strong>{counts[2]} ÷ {counts[0]} = {Math.round(100*counts[2]/counts[0])}%</strong></div>
  <div>{action}</div></div>
 </section>;
}

export function CheckFlow({items}:{items:{name:string;action:string}[]}){
 return <ol className={styles.flow} aria-label="비교할 항목">{items.map(({name,action},i)=>
  <li key={name}><div><b aria-hidden="true">0{i+1}</b>{name}</div><span>{action}</span></li>)}</ol>;
}
