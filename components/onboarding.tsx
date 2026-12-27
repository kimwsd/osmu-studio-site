'use client'
import {useState,useEffect} from 'react'
import {cmsClient} from '@/lib/cms-client'
import {due,report,type Client,type Plan} from '@/lib/onboarding'
import styles from './intelligence.module.css'
export async function startIntake(id:string,topic='',measure=false){
 const auth=await cmsClient().auth.getSession()
 if(!auth.data.session)throw Error('다시 로그인하세요.')
 const r=await fetch('/api/si-intake',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+auth.data.session.access_token},body:JSON.stringify({id,topic,measure})})
 if(!r.ok)throw Error((await r.json().catch(()=>({}))).error||'온보딩 연결을 확인하세요.')
}
type Intake={started:string;initial:Plan;latest:Plan;done:string[]}
export default function Onboarding({client,reload}:{client:Client;reload:()=>void}){
 const [row,set]=useState<Intake|null>(null),[busy,B]=useState(true),[message,M]=useState(''),[topic,T]=useState('')
 useEffect(()=>{let live=true;cmsClient().from('si_intakes').select('*').eq('client_id',client.id).maybeSingle().then(({data,error})=>{if(live){set(data);T(data?.latest.topic||'');B(false);if(error)M('온보딩 조회 실패')}});return()=>{live=false}},[client.id])
 async function run(measure=false){B(true);M('');try{await startIntake(client.id,topic.trim(),measure);reload()}catch(e){M(e instanceof Error?e.message:'재시도하세요.');B(false)}}
 async function toggle(text:string){
 if(!row)return
 B(true)
 const done=row.done.includes(text)?row.done.filter(t=>t!==text):[...row.done,text]
 const res=await cmsClient().from('si_intakes').update({done}).eq('client_id',client.id).select('done').single()
 if(res.error)M('상태 저장 실패');else set({...row,done});B(false)
 }
 const p=row?.latest
 return <div><h2>{client.name} · 고객사 온보딩</h2>
 <p>지역과 서비스명을 입력하세요. 신규 등록 시 홈페이지 첫 화면과 검색 파일을 점검하고 질문·일정을 생성합니다.</p>
 <label>검색 주제　<input value={topic} maxLength={100} onChange={e=>T(e.target.value)} placeholder="지역과 주력 서비스"/></label> <button disabled={busy} onClick={()=>run()}>{row?'다시 진단':'온보딩 시작'}</button>
 <p role="status">{busy?'처리 중…':message}</p>
 {row&&p&&<>
 <div className={styles.grid}>{[['기술 확인',p.checks.filter(x=>x.state==='확인').length+' / '+p.checks.length],['초기 질문',p.questions.length],['후보',p.candidates.length],['작업 완료',p.tasks.filter(t=>row.done.includes(t.text)).length+' / '+p.tasks.length]].map(([a,b])=><article key={a}>{a}<strong>{b}</strong></article>)}</div>
 <p>{p.url} · 시작일 {row.started}</p>
 <a href={'data:text/plain;charset=utf-8,'+encodeURIComponent(report(row.initial,row.started,[]))} download={client.domain+'-initial.txt'}>최초 진단서 ↓</a> <a href={'data:text/plain;charset=utf-8,'+encodeURIComponent(report(p,row.started,row.done))} download={client.domain+'-current.txt'}>현재 보고서 ↓</a>
 <h2>우선순위별 일정</h2>
 {p.tasks.map(t=><label className={styles.card} key={t.text} style={{display:'flex',alignItems:'center',gap:8}}><input type="checkbox" style={{width:18,flexShrink:0}} disabled={busy} checked={row.done.includes(t.text)} onChange={()=>toggle(t.text)}/><span>{due(row.started,t.day)}　{t.text}</span></label>)}
 <details className={styles.card}><summary>홈페이지 기술 진단</summary>{p.checks.map(x=><p key={x.name}>{x.state} · {x.name}　{x.detail}</p>)}</details>
 <details className={styles.card}><summary>업종 체크리스트와 연결 권한</summary>{[...p.list,...p.apis].map(x=><p key={x}>{x}</p>)}</details>
 <details className={styles.card}><summary>고객 질문과 지식 자료</summary>{p.questions.map(x=><p key={x.name}>{x.name}</p>)}<p>{p.summary||'공식 설명 미확인'} · 지식·근거 탭에서 검토</p></details>
 <article><h2>경쟁 후보와 AI 초기 관측</h2>{p.candidates.map(x=><p key={x.url}>{x.name} · {x.url}</p>)}<p>{p.ai?.status||'미측정'}　{p.ai?.at}</p><p>{p.ai?.question}</p><p>{p.ai?.answer}</p>
 <p>공개 검색 주제를 OpenAI로 전송합니다. API 비용이 발생할 수 있습니다. 출처 후보는 검토 후 AI 인용 탭에서 실적으로 등록하세요.</p>
 <button disabled={busy||!topic.trim()} onClick={()=>run(true)}>경쟁 후보 검색 및 AI 측정</button></article>
 </>}</div>
}