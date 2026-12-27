export type Check={name:string;state:string;detail:string}
export type Client={id:string;name:string;domain:string;industry:string}
export type Candidate={name:string;url:string}
export type Baseline={status:string;answer:string;urls:string[];question:string;at:string}
export function buildPlan(c:Client,url:string,checks:Check[],topic:string,candidates:Candidate[],ai?:Baseline){
 const summary=checks.find(x=>x.name==='페이지 설명'&&x.state==='확인')?.detail||''
 const areas:Record<string,string[]>={병의원:['진료 분야·의료진 자격 확인','의료진 검수 및 광고 심의 요건 확인','예약 완료 집계 점검'],법률:['업무 분야와 변호사 자격 확인','법령 기준일·광고 표현 검수','상담·수임 집계 확인'],B2B:['사양·인증자료 확인','도입 사례 공개 범위 승인','견적 접수와 계약 연결'],B2C:['가격·이용 조건 확인','구매·예약 경로 점검','취소·환불 안내 검토'],전문직:['자격·경력 근거 확인','업무 범위·보수 안내','담당자 최종 검수']}
 const pil=topic.includes('필라테스'),suit=/예복|맞춤정장/.test(topic)
 const list=[...(areas[c.industry]||areas.B2C),...(pil?['개인·듀엣·그룹 정원 확인','체험 수업 예약 확인']:suit?['제작 및 가봉 일정 확인','대여 구성·반납 조건 확인']:[])]
 const questions=['업체 선택 시 무엇을 확인해야 하나요?','비용은 어떻게 정해지나요?','상담 전 준비할 것은 무엇인가요?',pil?'1:1과 4:1 수업의 차이는?':suit?'맞춤과 대여 중 어떤 방식이 적합한가요?':'제공 범위와 제외 항목은?',pil?'첫 레슨은 어떻게 예약하나요?':suit?'결혼식 몇 주 전에 상담해야 하나요?':'상담 신청 방법은?'].map((x,i)=>({name:topic+' '+x,intent:['비교','비용','탐색','비교','상담'][i]}))
 const apis=['Search Console · 속성 사용자 초대','GA4 · 속성 조회 권한','GTM · 태그 검수 권한','네이버 서치어드바이저 · 소유 확인',c.industry==='B2B'?'CRM · 견적 및 계약 집계':'예약·구매 완료 집계 연결','AI 검색 · SI_OPENAI_API_KEY 설정 확인']
 const tasks=[...checks.filter(x=>x.state!=='확인').map(x=>({day:/접근|색인|대표 주소|HTTPS|연결/.test(x.name)?0:3,text:x.name+' 점검 · '+x.detail})),...apis.map(text=>({day:1,text})),...list.map(text=>({day:5,text})),{day:7,text:'경쟁사 후보와 질문별 실제 인용 검토'},{day:14,text:'승인 근거로 핵심 페이지 개선'},{day:28,text:'첫 4주 검색·문의·계약 보고'}].sort((a,b)=>a.day-b.day)
 return {name:c.name,domain:c.domain,industry:c.industry,url,topic,summary,checks,list,questions,apis,candidates,tasks,ai:ai||null}
}
export type Plan=ReturnType<typeof buildPlan>
export function due(start:string,day:number){return new Date(Date.parse(start+'T00:00:00Z')+day*86400000).toISOString().slice(0,10)}
export function report(p:Plan,start:string,done:string[]){
 return [p.name+' · 온보딩 진단',p.url,start,p.topic,'기술 점검',...p.checks.map(x=>x.state+' · '+x.name+' · '+x.detail),'경쟁 후보',...p.candidates.map(x=>x.name+' '+x.url),'고객 질문',...p.questions.map(x=>x.name),'AI 관측',p.ai?.status||'미측정',p.ai?.question||'',p.ai?.at||'',p.ai?.answer||'',...(p.ai?.urls||[]),'검토 전 지식 자료',p.summary,'작업 일정',...p.tasks.map(t=>due(start,t.day)+' '+(done.includes(t.text)?'완료':'예정')+' '+t.text)].join('\n')
}