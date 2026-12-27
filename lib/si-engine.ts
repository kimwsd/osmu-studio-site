export type Fields=Record<string,string>
export function host(raw:string){
 const u=new URL(raw.includes('://')?raw:'https://'+raw)
 if(!['https:','http:'].includes(u.protocol)||u.username||u.password||!u.hostname.includes('.'))throw Error('공개 웹 주소를 확인하세요.')
 return u.hostname.toLowerCase().replace(/^www\./,'')
}
export function cited(urls:string,domain:string){
 return urls.trim().split(/\s+/).filter(Boolean).map(host).some(h=>h===domain||h.endsWith('.'+domain))
}
export function vector(raw:string){
 const counts=new Map<string,number>()
 const parts=raw.normalize('NFKC').toLowerCase().match(/[a-z0-9]+|[가-힣]+/g)||[]
 for(const p of parts)for(const token of [p,...(p.length>2?Array.from({length:p.length-1},(_,i)=>p.slice(i,i+2)):[])]){
 counts.set(token,(counts.get(token)||0)+1)
 }
 const norm=Math.hypot(...counts.values())||1
 counts.forEach((value,k)=>counts.set(k,value/norm))
 return counts
}
export function cosine(a:Map<string,number>,b:Map<string,number>){
 let sum=0
 a.forEach((v,k)=>sum+=v*(b.get(k)||0))
 return Math.min(1,sum)
}
export function analyze(pages:Fields[],questions:Fields[]){
 const docs=pages.map(p=>({...p,owner:p.owner,url:p.url,name:p.name,body:p.body,v:vector(p.name+' '+p.body)}))
 const own=docs.filter(p=>p.owner==='자사')
 const tasks=new Set<string>()
 for(const [i,a] of own.entries()){
 if(a.body.trim().length<80)tasks.add('본문 보강 검토 · '+a.name)
 for(const b of own.slice(i+1))if(a.url!==b.url&&cosine(a.v,b.v)>.65)tasks.add('중복 검토 · '+a.name+' / '+b.name)
 }
 for(const q of questions){
 const v=vector(q.name)
 const score=(items:typeof docs)=>Math.max(0,...items.map(x=>cosine(v,x.v)))
 const s=score(own),r=score(docs.filter(p=>p.owner!=='자사'))
 if(own.length&&s<.15)tasks.add('질문 대응 확인 · '+q.name)
 if(own.length&&r>s+.1)tasks.add('경쟁 문서 우세 · '+q.name)
 }
 return [...tasks]
}
export function retrieve(facts:Fields[],query:string){
 const v=vector(query)
 return facts.filter(f=>f.state==='승인'&&f.url&&f.reviewer).map(f=>({f,score:cosine(v,vector([f.name,f.rel,f.target,f.body].join(' ')))})).filter(x=>x.score>0).sort((a,b)=>b.score-a.score).slice(0,4)
}
