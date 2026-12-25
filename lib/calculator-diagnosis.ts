export type CalculatorTool = 'ad-budget'|'roas'|'ad-metrics'|'break-even-roas';
export type CalculatorValues = Record<string,number>;
export type Service = 'performance'|'analytics'|'website'|'consulting';
export type Diagnosis = {type:string;title:string;description:string;service:Service;cta:string};
const diagnosis=(type:string,title:string,description:string,service:Service,cta:string):Diagnosis=>({type,title,description,service,cta});
export const tools:CalculatorTool[]=['ad-budget','roas','ad-metrics','break-even-roas'];
export const toolNames:Record<CalculatorTool,string>={'ad-budget':'광고 예산 계산기',roas:'매체별 ROAS 계산기','ad-metrics':'광고 성과 지표 계산기','break-even-roas':'손익분기 ROAS 계산기'};
export const serviceNames:Record<Service,string>={performance:'퍼포먼스 마케팅',analytics:'GA4 데이터 분석',website:'전환형 홈페이지 제작',consulting:'마케팅 컨설팅'};
const money=(n:number)=>Math.round(n).toLocaleString('ko-KR')+'원';
const percent=(n:number)=>Number(n.toFixed(2)).toLocaleString('ko-KR')+'%';
export function readComparison(value:string):number|undefined{
 if(!value.trim())return;
 const n=Number(value);return Number.isFinite(n)&&n>=0&&n<=Number.MAX_SAFE_INTEGER?n:undefined;
}
export function validCalculatorValues(tool:CalculatorTool,v:CalculatorValues){
 const keys:Record<CalculatorTool,string[]>={'ad-budget':['goals','cpc','rate','days'],roas:['cost','revenue'],'ad-metrics':['cost','views','clicks','actions'],'break-even-roas':['price','cost','shipping','fee']};
 if(!keys[tool].every(k=>Number.isFinite(v[k])&&v[k]>=0&&v[k]<=Number.MAX_SAFE_INTEGER))return false;
 if(tool==='ad-budget')return v.goals>0&&v.cpc>0&&v.rate>0&&v.rate<=100&&v.days>0&&Number.isFinite(Math.ceil(v.goals*100/v.rate)*v.cpc);
 if(tool==='roas')return v.cost>0;
 if(tool==='break-even-roas')return v.price>0&&v.fee<=100;
 return v.views>0||v.clicks>0||v.actions>0||v.cost>0;
}
export function estimateRevenue(v:CalculatorValues,aov:number){
 if(!validCalculatorValues('ad-metrics',v)||v.views<=0||v.clicks<=0||!Number.isFinite(aov)||aov<0)return null;
 // Assumes each counted conversion is a purchase; same period and denominator.
 const result=v.views*(v.clicks/v.views)*(v.actions/v.clicks)*aov;
 return Number.isFinite(result)?Math.round(result):null;
}
export function diagnoseCalculator(tool:CalculatorTool,v:CalculatorValues,c:Partial<CalculatorValues>):Diagnosis{
 if(tool==='ad-budget'){
  const needed=Math.ceil(v.goals*100/v.rate)*v.cpc;
  if(c.budget===undefined)return diagnosis('budget_unknown','집행 가능 예산과 목표를 비교해 보세요.','예산을 입력하면 목표 전환에 필요한 추정 광고비와 차이를 확인할 수 있습니다. 기존 전환율이 없다면 측정부터 점검하세요.','analytics','전환 측정 환경 점검');
  if(c.budget<needed)return diagnosis('budget_gap','예상 광고비가 가용 예산보다 '+money(needed-c.budget)+' 많습니다.','예산을 늘리기 전에 같은 채널에서 CPC와 랜딩페이지 전환율 개선 가능성을 비교하세요. 현재 조건에서 예상 전환은 약 '+Math.floor(c.budget/v.cpc*v.rate/100).toLocaleString('ko-KR')+'건입니다.','performance','광고 예산 최적화 상담');
  return diagnosis('budget_ready','입력한 조건에서는 목표 예산을 충족합니다.','실제 집행 전 전환 추적과 캠페인 구조를 확인하세요. 성과를 보장하는 예측은 아닙니다.','performance','캠페인 운영 계획 상담');
 }
 if(tool==='roas'){
  const actual=v.revenue/v.cost*100;
  if(c.breakEven!==undefined&&c.breakEven>0&&actual<c.breakEven)return diagnosis('roas_below_break_even','손익분기 ROAS 대비 '+percent(c.breakEven-actual).replace('%','%p')+' 부족합니다.','광고 기여 매출만으로 이익을 판단할 수 없습니다. 주문 변동비와 취소·환불 기준을 확인한 뒤 캠페인별 예산을 검토하세요.','performance','광고 수익성 개선 상담');
  if(c.targetRoas!==undefined&&c.targetRoas>0&&actual<c.targetRoas)return diagnosis('roas_below_target','목표 ROAS에 도달하지 못했습니다.','같은 집계 기간의 광고 기여 매출과 주문 정산을 먼저 대조한 뒤 효율을 개선하세요.','performance','캠페인 효율 개선 상담');
  if(c.breakEven!==undefined&&c.breakEven>0&&c.targetRoas!==undefined&&c.targetRoas>0)return diagnosis('roas_at_target','입력한 손익분기 및 목표 ROAS를 충족합니다.','고정비·반품·중복 귀속을 확인하고 효율을 유지할 수 있는 확장 조건을 검토하세요.','performance','광고 확장 전략 상담');
  if(c.breakEven!==undefined&&c.breakEven>0)return diagnosis('roas_break_even_met','입력한 손익분기 ROAS를 충족합니다.','고정비와 목표 이익을 제외한 기준일 수 있습니다. 목표 ROAS와 취소·환불 반영 여부를 함께 확인하세요.','consulting','광고 수익 구조 검토');
  return diagnosis('roas_unknown','ROAS '+percent(actual)+'만으로 이익을 판단할 수 없습니다.','손익분기 기준을 입력하고 매체별 주문 중복과 취소·환불 여부를 확인하세요.','analytics','광고 매출 추적 점검');
 }
 if(tool==='break-even-roas'){
  const margin=v.price-v.cost-v.shipping-v.price*v.fee/100;
  if(margin<=0)return diagnosis('margin_nonpositive','광고비를 회수할 주문당 공헌이익이 없습니다.','광고 증액 전에 판매가·상품 원가·배송비·수수료를 검토하세요. 고정비·세금·반품은 따로 고려해야 합니다.','consulting','상품 수익 구조 검토');
  if(c.actualCpa===undefined)return diagnosis('cpa_unknown','주문당 허용 광고비는 '+money(margin)+'입니다.','같은 기간의 실제 구매 CPA를 입력하면 주문당 변동비 회수 가능성을 비교할 수 있습니다.','analytics','구매 전환 데이터 점검');
  if(c.actualCpa>margin)return diagnosis('cpa_above_limit','실제 CPA가 허용 광고비보다 '+money(c.actualCpa-margin)+' 높습니다.','상품·캠페인의 주문당 광고비를 비교하고 비용과 전환 흐름을 함께 점검하세요.','performance','주문당 광고비 개선 상담');
  return diagnosis('cpa_within_limit','입력한 CPA가 주문당 허용 범위 이내입니다.','고정비·목표 이익을 반영한 한도를 별도로 정하고 확대 여부를 신중히 검토하세요.','performance','광고 확장 가능성 검토');
 }
 const ctr=v.views>0?v.clicks/v.views*100:NaN,cpm=v.views>0?v.cost/v.views*1000:NaN,cvr=v.clicks>0?v.actions/v.clicks*100:NaN,cpa=v.actions>0?v.cost/v.actions:NaN;
 if(v.actions===0)return diagnosis('zero_conversion','전환이 0건이라 CPA를 산출할 수 없습니다.','추적 누락인지 실제 접수가 없는지 구분한 다음, 클릭 이후 문의·구매 경로를 확인하세요.','analytics','GA4 전환 추적 점검');
 if(c.previousCpm!==undefined&&c.previousCtr!==undefined&&cpm>c.previousCpm&&ctr<c.previousCtr)return diagnosis('creative_review','이전 기간보다 CPM은 높고 CTR은 낮습니다.','같은 캠페인 목적·매체·기간 기준이라면 소재와 타깃, 입찰 및 노출 위치를 먼저 비교하세요.','performance','광고 소재 개선 상담');
 if(c.previousCtr!==undefined&&c.previousCvr!==undefined&&ctr>=c.previousCtr&&cvr<c.previousCvr)return diagnosis('landing_review','클릭률은 유지되거나 올랐지만 전환율은 낮아졌습니다.','태그와 집계 조건을 먼저 확인하고 랜딩페이지의 구매 조건·모바일 문의 과정을 점검하세요.','website','홈페이지 전환 개선 상담');
 if(c.targetCpa!==undefined&&cpa>c.targetCpa)return diagnosis('cpa_above_target','CPA가 목표보다 '+money(cpa-c.targetCpa)+' 높습니다.','캠페인별 실제 유효 문의와 광고비를 같은 기간으로 비교하세요.','performance','광고 성과 분석 상담');
 if(c.targetCpa!==undefined&&Number.isFinite(cpa))return diagnosis('cpa_target_met','입력한 목표 CPA를 충족합니다.','전환으로 집계된 행동의 품질과 실제 매출을 확인하고 확대 조건을 검토하세요.','performance','광고 운영 전략 상담');
 return diagnosis('metrics_unknown','비교 기준을 입력하면 우선 점검 영역을 확인할 수 있습니다.','업종 평균으로 성과를 단정하지 않습니다. 동일한 매체·캠페인 목적의 이전 기간 지표 또는 목표 CPA를 비교하세요.','analytics','광고 성과 측정 상담');
}
export function calculatorSummary(tool:CalculatorTool,v:CalculatorValues,c:Partial<CalculatorValues>,d:Diagnosis){
 const rows:Record<CalculatorTool,()=>[string,string][]>={
  'ad-budget':()=>[['목표 전환',v.goals+'건'],['예상 CPC',money(v.cpc)],['예상 CVR',percent(v.rate)],['예상 총광고비',money(Math.ceil(v.goals*100/v.rate)*v.cpc)],['기간',v.days+'일']],
  'roas':()=>[['합산 광고비',money(v.cost)],['합산 광고 기여 매출',money(v.revenue)],['ROAS',percent(v.revenue/v.cost*100)]],
  'break-even-roas':()=>[['주문당 판매가',money(v.price)],['원가',money(v.cost)],['배송·포장비',money(v.shipping)],['수수료율',percent(v.fee)]],
  'ad-metrics':()=>[['광고비',money(v.cost)],['노출',v.views+'회'],['클릭',v.clicks+'회'],['전환',v.actions+'건']]
 };
 const labels:Record<string,string>={budget:'가용 예산',breakEven:'손익분기 ROAS(%)',targetRoas:'목표 ROAS(%)',actualCpa:'실제 구매 CPA',previousCpm:'이전 CPM',previousCtr:'이전 CTR(%)',previousCvr:'이전 CVR(%)',targetCpa:'목표 CPA',aov:'객단가'};
 return ['[무료 계산기 결과 · '+toolNames[tool]+']',...rows[tool]().map(([k,val])=>k+': '+val),...Object.entries(c).filter(([k,val])=>labels[k]&&val!==undefined).map(([k,val])=>labels[k]+': '+val!.toLocaleString('ko-KR')),'추천 작업: '+serviceNames[d.service],d.title,'계산값은 사용자 입력에 따른 추정·비교입니다.'].join('\n');
}
export type CalculatorBrief={tool:CalculatorTool;result:string;service:Service;summary:string;expires:number};
const briefKey='osmu-calculator-brief-v1';
// In-memory handoff covers client navigation in browsers that disallow session storage.
let pendingBrief:CalculatorBrief|null=null;
export function saveCalculatorBrief(tool:CalculatorTool,v:CalculatorValues,c:Partial<CalculatorValues>,d:Diagnosis,checks:string[]=[]){
 pendingBrief={tool,result:d.type,service:d.service,summary:calculatorSummary(tool,v,c,d)+(checks.length?"\n추가 상담 · "+checks.join(", "):""),expires:Date.now()+15*60*1000};
 try{sessionStorage.setItem(briefKey,JSON.stringify(pendingBrief))}catch{}
 return true;
}
export function takeCalculatorBrief():CalculatorBrief|null{
 let brief=pendingBrief;pendingBrief=null;
 try{const raw=sessionStorage.getItem(briefKey);sessionStorage.removeItem(briefKey);if(!brief&&raw)brief=JSON.parse(raw) as CalculatorBrief}catch{}
 return brief&&tools.includes(brief.tool)&&Object.hasOwn(serviceNames,brief.service)&&/^[a-z_]{1,50}$/.test(brief.result)&&typeof brief.summary==='string'&&brief.summary.length<=1050&&Number.isFinite(brief.expires)&&brief.expires>Date.now()?brief:null;
}
