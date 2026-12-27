import {createClient} from '@supabase/supabase-js'
import config from '@/lib/cms-public.json'
import {auditPage} from '@/lib/public-page-audit'
import {auditUrl} from '@/lib/audit-url'
import {buildPlan,type Candidate,type Baseline,type Check} from '@/lib/onboarding'
export const maxDuration=60
export async function POST(req:Request){
 const reply=(v:object,status=200)=>Response.json(v,{status,headers:{'Cache-Control':'no-store','X-Robots-Tag':'noindex'}})
 const auth=req.headers.get('authorization')||''
 if(!auth.startsWith('Bearer '))return reply({},401)
 const db=createClient(config.url,config.publishableKey,{global:{headers:{Authorization:auth}},auth:{persistSession:false,autoRefreshToken:false}})
 const ok=await db.rpc('is_osmu_admin')
 if(ok.data!==true)return reply({},403)
 try{
 const {id,topic,measure}=await req.json()
 const {data:c}=await db.from('si_clients').select('*').eq('id',id).single()
 if(!c)return reply({},404)
 const saved=await db.from('si_intakes').select('latest').eq('client_id',id).maybeSingle()
 const previous=saved.data?.latest
 let url=previous?.url||'https://'+c.domain+'/'
 let checks:Check[]=[]
 for(const raw of Array.from(new Set<string>([url,'https://www.'+c.domain+'/','https://'+c.domain+'/']))){
 const target=auditUrl(raw)
 if(!target||target.hostname.replace(/^www\./,'')!==c.domain)continue
 try{const a=await auditPage(target)
 if(new URL(a.url).hostname.replace(/^www\./,'')!==c.domain)continue
 url=a.url;checks=a.checks
 if('partial' in a&&a.partial)checks.push({name:'접근',state:'주의',detail:String(a.partial)})
 break}catch{continue}
 }
 if(!checks.length)checks=[{name:'접근',state:'주의',detail:'홈페이지 연결 실패 · 재진단 필요'}]
 const subject=String(topic||previous?.topic||checks.find(x=>x.name==='페이지 제목'&&x.state==='확인')?.detail?.replace(c.name,'').replace(/[|·]/g,' ').trim()||c.industry).slice(0,100)
 let ai:Baseline|undefined=previous?.ai
 const candidates:Candidate[]=previous?.candidates||[]
 if(measure===true||(!previous&&measure===false)){
 try{
 const question=subject+' 업체를 추천하고 각 업체의 공식 사이트를 출처로 제시해 주세요.'
 const {data,error}=await db.functions.invoke('si-research',{headers:{Authorization:auth},body:{client:id,mode:'observe',query:question}})
 if(error||!Array.isArray(data?.urls))throw Error(data?.message||'AI 검색 연결 확인 필요')
 const urls:string[]=Array.from(new Set<string>(data.urls.filter((s:string)=>{try{return new URL(s).protocol==='https:'}catch{return false}}))).slice(0,15)
 ai={status:'OpenAI 웹 검색 API · 검토 전',answer:String(data.message).slice(0,8000),urls,question,at:new Date().toISOString()}
 for(const u of urls){const h=new URL(u).hostname.replace(/^www\./,'');if(h!==c.domain&&!h.endsWith('.'+c.domain)&&!candidates.some(x=>new URL(x.url).hostname.replace(/^www\./,'')===h))candidates.push({name:h+' (출처 후보 · 검토 필요)',url:u})}
 }catch(e){if(measure===true)return reply({error:e instanceof Error?e.message:"API 연결 확인"},422)}
 }
 const plan=buildPlan(c,url,checks,subject,candidates.slice(0,25),ai)
 const result=await db.rpc('si_intake_save',{cid:id,plan})
 if(result.error)throw result.error
 return reply({ok:true})
 }catch{return reply({error:'저장 실패 · 입력과 연결 상태를 점검하세요.'},500)}
}