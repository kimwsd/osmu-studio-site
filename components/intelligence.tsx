'use client'
import {useState,useEffect} from 'react'
import {cmsClient} from '@/lib/cms-client'
import type {PublishedPost} from '@/lib/cms-types'
import {host,cited,analyze,retrieve,type Fields} from '@/lib/si-engine'
import edition from '@/lib/edition-index.json'
import Onboarding,{startIntake} from './onboarding'
import styles from './intelligence.module.css'
type Client={name:string;domain:string;industry:string;id:string}
type Row={id:string;kind:string;data:Fields;created_at:string}
type Sale={channel:string;leads:number;wins:number;revenue:number}
const studio='00000000-0000-4000-8000-000000000001'
const tabs=['성과 보고','고객사·질문','AI 인용','문서 비교','외부 링크','지식·근거','콘텐츠 검수','계약 성과','온보딩']
const forms:Record<string,string[]>={
 client:['name 고객사명','domain 대표도메인','industry 업종 B2B B2C 병의원 법률 전문직'],
 competitor:['name 경쟁사명','url 홈페이지(선택)'],
 question:['name 검색질문','intent 의도 탐색 비교 비용 상담 구매'],
 observation:['name 질문','platform AI ChatGPT Gemini Claude Perplexity Google 네이버 기타','mention 브랜드언급 아니요 예','recommend 추천 아니요 예','urls 출처URL(선택)','body 공개답변(선택)'],
 page:['owner 문서구분 자사 경쟁사','name 제목','url 문서URL','body 공개본문'],
 link:['name 매체명','url 출처URL','target 연결대상URL','state 단계 후보 제안 확보 이탈'],
 fact:['name 주체','rel 관계','target 대상','body 근거문장','url 원출처URL','reviewer 검토자','state 상태 검토중 승인 반려'],
 metric:['url 문서URL','before 이전28일클릭','after 최근28일클릭','date 최종검토일'],
 sale:['channel 유입경로','leads 문의수','wins 계약수','amount 계약액(원)']
}
const titles:Fields={client:'고객사',competitor:'경쟁사',question:'질문',observation:'답변 관측',page:'문서',link:'외부 링크',fact:'지식 관계',metric:'성과 비교',sale:'경로별 실적'}
const label:Fields={...Object.fromEntries(Object.values(forms).flat().map(x=>x.split(' ').slice(0,2))),day:'집계일',questions:'질문',responses:'응답',mentions:'언급',citations:'인용',links:'확보 기록',approved:'승인 근거',revenue:'계약액',cited:'직접 인용'}
function Research({id,mode,questions}:{id:string;mode:string;questions:Fields[]}){
 const [pending,P]=useState(false),[result,U]=useState('')
 return <details className={styles.card}><summary>{mode==='observe'?'웹 검색 답변 수집 · OpenAI API':mode==='rag'?'승인 근거로 초안 작성':'등록 문서 임베딩 비교'}</summary>
 <p>연결 시 공개 질문과 분석 대상 자료를 OpenAI로 전송하며 API 비용이 발생합니다. {mode==='observe'?'답변과 URL을 검토 후 답변 관측에 등록하세요.':'최근 등록 60건 범위입니다.'}</p>
 <form onSubmit={async e=>{e.preventDefault();const query=String(new FormData(e.currentTarget).get('query'));P(true);U('')
 try{const {data,error}=await cmsClient().functions.invoke('si-research',{body:{client:id,mode,query}})
 U(error?'관리자 인증과 함수 연결을 확인하세요.':data.message)}catch{U('연결 실패')}finally{P(false)}
 }}>{mode==='observe'?<select required name="query" aria-label="질문 선택">{questions.map((x,i)=><option key={i}>{x.name}</option>)}</select>:<input required name="query" aria-label="분석 질문" placeholder="분석 질문" maxLength={350}/>} <button disabled={pending}>{pending?'분석 중…':'API 실행'}</button></form><p role="status">{result}</p></details>
}
export default function Intelligence({published}:{published:PublishedPost[]}){
 const [clients,C]=useState<Client[]>([]),[id,I]=useState(studio),[tab,T]=useState(0),[rows,R]=useState<Row[]>([]),[sales,S]=useState<Sale[]>([]),[busy,B]=useState(true),[msg,M]=useState(''),[q,Q]=useState(''),[rev,V]=useState(0)
 const client=clients.find(x=>x.id===id)
 useEffect(()=>{
 let live=true
 async function sync(){
 const db=cmsClient()
 const list=await db.from('si_clients').select('*').order('created_at')
 if(list.error)throw list.error
 const records:Row[]=[]
 for(let i=0;;i+=500){
 const batch=await db.from('si_records').select('id,kind,data,created_at').eq('client_id',id).order('created_at',{ascending:false}).order('id').range(i,i+499)
 if(batch.error)throw batch.error
 records.push(...batch.data)
 if(batch.data.length<500)break
 }
 const crm=id===studio?await db.rpc('si_revenue'):{data:[],error:null}
 if(crm.error)throw crm.error
 if(live){C(list.data);R(records);S(crm.data);B(false)}
 }
 sync().catch(()=>{if(live){B(false);M('관리자 연결을 확인한 뒤 다시 불러오세요.')}})
 return ()=>{live=false}
 },[id,rev])
 function reload(next=id){B(true);R([]);S([]);I(next);V(n=>n+1)}
 async function mutate(fn:()=>Promise<string|void>){
 B(true);M('')
 try{const next=await fn();reload(next||id);M(prev=>prev||'저장했습니다.')}
 catch(e){M(e instanceof Error?e.message:'저장 실패 · 입력값과 권한을 확인하세요.');B(false)}
 }
 const get=(k:string)=>rows.filter(r=>r.kind===k).map(r=>r.data)
 const obs=get('observation'),questions=get('question'),facts=get('fact')
 const pages=[...get('page'),...(id===studio?Object.entries(edition).map(([path,x])=>({owner:'자사',name:String(x.title),url:'https://www.osmu-studio.com'+path+'/',body:String(x.description||'')})):[]),...(id===studio?published.map(p=>({owner:'자사',name:p.document.title,url:'https://www.osmu-studio.com/insights/'+p.slug+'/',body:[p.document.summary,...(p.document.blocks||[]).map(b=>b.text)].join(' ')})):[])]
 const totals=id===studio?sales:get('sale').map(x=>({channel:x.channel,leads:+x.leads,wins:+x.wins,revenue:+x.amount}))
 const sum=(k:'leads'|'wins'|'revenue')=>totals.reduce((a,b)=>a+Number(b[k]),0)
 const hits=obs.filter(x=>x.cited==='yes').length
 const tasks=tab===6||tab===3?analyze(pages,questions):[]
 if(tab===6)for(const m of get('metric')){
 if(+m.before>+m.after)tasks.push('클릭 감소 '+m.before+' → '+m.after+' · '+m.url)
 if(Date.now()-Date.parse(m.date)>90*86400000)tasks.push('90일 경과 · '+m.url)
 }
 function form(k:string){
 return <details className={styles.card} key={id+k}><summary>{titles[k]} 등록</summary>
 <form onSubmit={e=>{e.preventDefault();const el=e.currentTarget;const d=Object.fromEntries(Array.from(new FormData(el).entries()).map(([a,b])=>[a,String(b).trim()])) as Fields
 void mutate(async()=>{
 const db=cmsClient()
 if(k==='client'){
 const res=await db.from('si_clients').insert({...d,domain:host(d.domain)}).select('id').single()
 if(res.error)throw Error('도메인 중복 또는 입력값을 확인하세요.')
 Q('');T(8);try{await startIntake(res.data.id)}catch{M('고객사 등록 완료 · 온보딩 탭에서 재시도하세요.')}return res.data.id as string
 }
 if(d.url)host(d.url)
 if(k==='link')host(d.target)
 if(k==='sale'&&+d.wins>+d.leads)throw Error('문의 수를 확인하세요.')
 if(k==='observation'){d.cited=cited(d.urls,client!.domain)?'yes':'no';d.mention=d.mention==='예'?'yes':'no'}
 const r=await db.from('si_records').insert({kind:k,client_id:id,data:d})
 if(r.error)throw r.error
 el.reset()
 })}}>
 {forms[k].map(def=>{const [a,b,...choices]=def.split(' ');const options=k==='observation'&&a==='name'?questions.map(x=>x.name):choices
 const num=['before','after','leads','wins','amount'].includes(a)
 const attrs={name:a,required:!b.includes('선택')}
 return <label key={a}>{b}{options.length||k==='observation'&&a==='name'?<select {...attrs}>{options.map((x,i)=><option key={i}>{x}</option>)}</select>:a==='body'||a==='urls'?<textarea {...attrs} rows={4} maxLength={15000} placeholder={a==='urls'?'공백으로 구분':'공개 정보만 입력하세요'}/>:<input {...attrs} type={num?'number':a==='date'?'date':'text'} min={num?0:undefined} max={num?999999999999999:undefined} maxLength={350} pattern={num||a==='date'?undefined:'.*\\S.*'}/>}</label>})}
 <button disabled={busy}>저장</button></form></details>
 }
 function history(...kinds:string[]){
 return rows.filter(r=>kinds.includes(r.kind)).map(r=><details key={r.id} className={styles.card}><summary>{new Date(r.created_at).toLocaleDateString('ko-KR')} · {r.data.platform||titles[r.kind]||'누적 보고'} · {r.data.name||r.data.channel||r.data.url||r.data.day}</summary>
 {Object.entries(r.data).map(([a,b])=><p key={a}>{label[a]||a}　{String(b)}</p>)}
 {r.kind!=='report'&&<button onClick={()=>{if(confirm('이 기록을 삭제할까요?'))void mutate(async()=>{const r0=await cmsClient().from('si_records').delete().eq('id',r.id).eq('client_id',id);if(r0.error)throw r0.error})}}>기록 삭제</button>}</details>)
 }
 const matches=retrieve(facts,q)
 const platforms=Array.from(new Set(obs.map(o=>o.platform)))
 const report=[client?.name+' · '+new Date().toLocaleDateString('ko-KR'),'누적 관측 '+obs.length+'건 / 직접 인용 '+hits+'건',...platforms.map(p=>{const a=obs.filter(o=>o.platform===p);return p+' · 관측 '+a.length+' / 언급 '+a.filter(x=>x.mention==='yes').length+' / 추천 '+a.filter(x=>x.recommend==='예').length+' / 직접 인용 '+a.filter(x=>x.cited==='yes').length}),'문의 '+sum('leads')+' / 계약 '+sum('wins')+' / 계약액 '+sum('revenue').toLocaleString()+'원',...totals.map(x=>[x.channel,x.leads,x.wins,x.revenue].join(' · '))]
 return <section className={styles.wrap}><header><h1>검색·AI 분석</h1><select aria-label="고객사" disabled={busy} value={id} onChange={e=>{Q('');M('');reload(e.target.value)}}>{clients.map(c=><option value={c.id} key={c.id}>{c.name} · {c.industry}</option>)}</select><button disabled={busy} onClick={()=>{M('');reload()}}>새로고침</button></header>
 <nav>{tabs.map((x,i)=><button key={x} aria-pressed={tab===i} onClick={()=>{M('');T(i)}}>{x}</button>)}</nav>
 <p role="status">{busy?'불러오는 중…':msg}</p>
 {!busy&&client&&<div key={id+tab}>
 {tab===8&&<Onboarding client={client} reload={()=>reload()}/>}
 {tab===0&&<><div className={styles.grid}>{[['관리 질문',questions.length],['AI 답변',obs.length],['직접 인용률',obs.length?(100*hits/obs.length).toFixed(1)+'%':'미측정'],['계약액',sum('revenue').toLocaleString()+'원']].map(([a,b])=><article key={a}>{a}<strong>{b}</strong></article>)}</div>
 <h2>누적 성과</h2>{report.slice(1).map((s,i)=><p key={i}>{s}</p>)}<a download="search-report.txt" href={'data:text/plain;charset=utf-8,'+encodeURIComponent(report.join('\n'))}>보고서 내려받기 ↓</a><h2>매일 00시 05분 · 누적 기록</h2>{history('report')}</>}
 {tab===1&&<><p>신규 등록 시 공개 홈페이지 진단과 질문 생성을 시작합니다. AI 키가 연결되어 있으면 공개 주제로 웹 검색 1회를 요청합니다. API 비용이 발생할 수 있습니다.</p>{form('client')}{form('competitor')}{form('question')}{history('competitor','question')}</>}
 {[2,3,5].includes(tab)&&<Research key={id+tab} id={id} mode={tab===2?"observe":tab===3?"compare":"rag"} questions={questions}/>}{tab===2&&<><p>질문별 실제 답변을 등록하세요. 출처 중 {client.domain} 또는 하위 도메인이 있으면 직접 인용으로 집계합니다.</p>{questions.length?form('observation'):<button onClick={()=>T(1)}>질문 등록하기</button>}{report.slice(2,2+platforms.length).map(p=><p key={p}>{p}</p>)}{history('observation')}</>}
 {tab===3&&<><p>등록 문서·서비스 요약·발행 글 {pages.length}건 · 단어와 두 글자 조합의 코사인 유사도 기준입니다. 경쟁 문서와 자사 문서를 모두 등록하세요.</p>{form('page')}{tasks.map(t=><p key={t}>{t}</p>)}{history('page')}</>}
 {tab===4&&<><p>답변 출처에서 발견한 외부 도메인</p>{Array.from(new Set(obs.flatMap(o=>(o.urls||"").split(/\s+/).filter(Boolean).map(host)))).filter(h=>h!==client.domain&&!h.endsWith('.'+client.domain)).join(' · ')||'등록된 외부 출처 없음'}{form('link')}{history('link')}</>}
 {tab===5&&<><p>{client.industry} · 확인된 공개 근거만 등록하세요. 환자 및 의뢰인 정보 입력 금지.</p>{form('fact')}<h2>승인 근거 검색</h2><input aria-label="근거 검색" placeholder="질문이나 주체 입력" value={q} onChange={e=>Q(e.target.value)}/>{q&&<article>{matches.length?matches.map(({f},i)=><p key={i}>{f.name} → {f.rel} → {f.target}<br/>{f.body}<br/>{f.url} · {f.reviewer}</p>):'일치하는 승인 근거 없음'}</article>}{history('fact')}</>}
 {tab===6&&<><p>문서 중복·질문 대응·클릭 하락·검토 기한을 확인합니다. 공개 원문은 자동 수정되지 않습니다.</p>{form('metric')}{tasks.map((t,i)=><p key={i}>{t}</p>)}{!tasks.length&&<p>현재 입력 자료에서 발견된 항목 없음</p>}{history('metric')}</>}
 {tab===7&&<><p>{id===studio?'기존 CRM 기준 · 테스트와 보관 기록 제외':'경로별 기간 중복 없이 추가 입력하세요.'}</p>{id!==studio&&form('sale')}<h2>경로별 문의 / 계약 / 계약액</h2>{totals.map((x,i)=><article key={i}>{x.channel}　{x.leads}건 / {x.wins}건 / {Number(x.revenue).toLocaleString()}원</article>)}{!totals.length&&<p>집계할 실적 없음</p>}{history('sale')}</>}
 </div>}</section>
}
