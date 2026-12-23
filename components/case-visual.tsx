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
 aeo:{category:'조명 매장',question:'배송비에 설치비도 포함되나요?',steps:['질문별 답변','배송 조건 일치','설치비까지 일치'],counts:[10,8,6],metric:'두 조건을 모두 맞힌 답변',action:'배송만 맞힌 2건은 설치비가 별도라는 안내가 빠졌습니다. 배송비 안내 바로 옆에 설치 조건을 적습니다.'},
 '3eo':{category:'산업 부품 제조사',question:'어떤 제품 페이지부터 고칠까요?',steps:['제품 페이지','검색 로봇 수집','검색 색인 등록'],counts:[20,16,12],metric:'전체 제품 페이지의 색인율',action:'수집되지 않은 4개는 내부 링크와 접근 설정을 확인합니다. 수집 후 색인되지 않은 4개는 대표 주소와 중복 내용을 비교합니다.'},
 geo:{category:'기업용 소프트웨어',question:'AI가 공식 요금표까지 인용했나요?',steps:['수집한 답변','브랜드 언급','공식 요금표 인용'],counts:[12,7,3],metric:'전체 답변 중 공식 요금표 인용률',action:'이름은 언급했지만 공식 요금표를 인용하지 않은 4건에서 어떤 주소를 참고했는지 확인합니다.'}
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
