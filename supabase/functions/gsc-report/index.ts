import {createClient} from 'npm:@supabase/supabase-js@2.119.0';
const origins=new Set(['https://www.osmu-studio.com','https://osmu-studio.com','http://127.0.0.1:3001']);
const properties = ['sc-domain:osmu-studio.com', 'https://www.osmu-studio.com/', 'https://osmu-studio.com/'];

async function reportProperties(access: string, reader: string) {
 const response = await fetch('https://www.googleapis.com/webmasters/v3/sites', {
  headers: { Authorization: 'Bearer ' + access }, signal: AbortSignal.timeout(15000)
 });
 if (!response.ok) {
  const problem = await response.json().catch(() => ({}));
  if (problem.error?.errors?.some((e: {reason?: string}) => e.reason === 'accessNotConfigured'))
   throw Error('Google Cloud에서 Search Console API를 사용 설정해 주세요.');
  throw Error('Search Console 속성 목록을 가져오지 못했습니다. Google 인증과 API 사용 설정을 확인해 주세요.');
 }
 const result = await response.json();
 const readable = new Set((result.siteEntry || [])
  .filter((entry: {permissionLevel: string}) => ['siteOwner', 'siteFullUser', 'siteRestrictedUser'].includes(entry.permissionLevel))
  .map((entry: {siteUrl: string}) => entry.siteUrl));
 const sites = properties.filter(property => readable.has(property));
 if (!sites.length) throw Error('Search Console의 오스무 속성에서 ' + reader + ' 계정에 조회 권한을 부여해 주세요.');
 return sites;
}
type SearchRow={keys?:string[];clicks:number;impressions:number;ctr:number;position:number};
type QueryResult={rows:SearchRow[];aggregation:string};
const hasTraffic=(row:SearchRow|null)=>!!row&&(row.clicks>0||row.impressions>0);
function summarize(aggregate:QueryResult, daily:QueryResult) {
 const total=aggregate.rows[0]??null;
 if(hasTraffic(total))return {totals:total,totalsSource:'aggregate'};
 if(!daily.rows.length)return {totals:null,totalsSource:'unreported'};
 const clicks=daily.rows.reduce((sum,row)=>sum+row.clicks,0);
 const impressions=daily.rows.reduce((sum,row)=>sum+row.impressions,0);
 const weightedPosition=daily.rows.reduce((sum,row)=>sum+row.position*row.impressions,0);
 return {totals:{clicks,impressions,ctr:impressions?clicks/impressions:0,position:impressions?weightedPosition/impressions:0},totalsSource:'daily'};
}
async function selectReport(sites:string[],query:(site:string,dimensions?:string[])=>Promise<QueryResult>) {
 const candidates=await Promise.allSettled(sites.map(async site=>{
  const [aggregate,daily]=await Promise.all([query(site),query(site,['date'])]);
  return {site,aggregate,daily,...summarize(aggregate,daily)};
 }));
 const available=candidates.flatMap(result=>result.status==='fulfilled'?[result.value]:[]);
 if(!available.length){const first=candidates[0];throw first?.status==='rejected'?first.reason:Error('GSC 조회에 실패했습니다.');}
 // Properties overlap, so report one property rather than adding host metrics together.
 return available.find(item=>hasTraffic(item.totals))??available.find(item=>item.daily.rows.length>0)??available[0];
}
const b64=(value:Uint8Array)=>btoa(String.fromCharCode(...value)).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'');
const encoded=(value:unknown)=>b64(new TextEncoder().encode(JSON.stringify(value)));
async function token(credentials:{client_email:string;private_key:string}){
 const now=Math.floor(Date.now()/1000),claim=encoded({alg:'RS256',typ:'JWT'})+'.'+encoded({iss:credentials.client_email,scope:'https://www.googleapis.com/auth/webmasters.readonly',aud:'https://oauth2.googleapis.com/token',iat:now,exp:now+3600});
 const der=Uint8Array.from(atob(credentials.private_key.replace(/-----[^-]+-----|\s/g,'')),c=>c.charCodeAt(0));
 const key=await crypto.subtle.importKey('pkcs8',der,{name:'RSASSA-PKCS1-v1_5',hash:'SHA-256'},false,['sign']);
 const signature=await crypto.subtle.sign('RSASSA-PKCS1-v1_5',key,new TextEncoder().encode(claim));
 const response=await fetch('https://oauth2.googleapis.com/token',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams({grant_type:'urn:ietf:params:oauth:grant-type:jwt-bearer',assertion:claim+'.'+b64(new Uint8Array(signature))}),signal:AbortSignal.timeout(15000)});
 if(!response.ok)throw Error('Google 인증을 확인해 주세요.');const data=await response.json();return data.access_token as string;
}
Deno.serve(async req=>{
 const origin=req.headers.get('origin')||'',headers={'Content-Type':'application/json','Cache-Control':'no-store','Vary':'Origin',...(origins.has(origin)?{'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Headers':'authorization, apikey, content-type, x-client-info','Access-Control-Allow-Methods':'POST, OPTIONS'}:{})};
 const reply=(status:number,body:unknown)=>new Response(JSON.stringify(body),{status,headers});
 if(origin&&!origins.has(origin))return reply(403,{error:'Origin denied'});
 if(req.method==='OPTIONS')return new Response(null,{status:204,headers});
 if(req.method!=='POST')return reply(405,{error:'POST required'});
 const db=createClient(Deno.env.get('SUPABASE_URL')!,Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,{auth:{persistSession:false}});
 const auth=req.headers.get('authorization')||'';
 if(!auth.startsWith('Bearer '))return reply(401,{error:'로그인이 필요합니다.'});
 const {data,error}=await db.auth.getUser(auth.slice(7));
 if(error||!data.user)return reply(401,{error:'로그인을 확인해 주세요.'});
 if(!['admin','owner'].includes(data.user.app_metadata.role))return reply(403,{error:'관리자 전용 기능입니다.'});
  const osmuMembership = await db.from('mt_members').select('role').eq('tenant_id', 'e481e164-b873-47f6-9f86-71144464e1ad').eq('user_id', data.user.id).maybeSingle();
  if (osmuMembership.error || !['owner', 'editor'].includes(osmuMembership.data?.role || '')) return reply(403, { error: 'OSMU 관리자 권한이 없습니다.' });
 let days:number, requestedSite:string|undefined, summary:boolean;
 try{
  const raw=await req.text();if(raw.length>180)throw Error();
  const input=JSON.parse(raw);days=input.days;requestedSite=input.site;summary=input.summary===true;
  if(![7,30,90].includes(days)||(requestedSite!==undefined&&!properties.includes(requestedSite)))throw Error();
 }catch{return reply(400,{error:'조회 기간과 검색 속성을 확인해 주세요.'})}
 const end=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Los_Angeles',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
 const d=new Date(end+'T00:00:00Z');d.setUTCDate(d.getUTCDate()-(days-1));const start=d.toISOString().slice(0,10);
 const secret=Deno.env.get('GA4_SERVICE_ACCOUNT_JSON');
 if(!secret)return reply(503,{code:'connection_pending',error:'Google 조회 계정 연결이 필요합니다.'});
 try{
  const credentials=JSON.parse(secret);
  const access=await token(credentials);
  const sites=await reportProperties(access,credentials.client_email);
  if(requestedSite&&!sites.includes(requestedSite))return reply(403,{error:'선택한 검색 속성에 조회 권한이 없습니다.'});
  async function query(site:string,dimensions:string[]=[]):Promise<QueryResult>{
   const response=await fetch('https://www.googleapis.com/webmasters/v3/sites/'+encodeURIComponent(site)+'/searchAnalytics/query',{method:'POST',headers:{Authorization:'Bearer '+access,'Content-Type':'application/json'},body:JSON.stringify({startDate:start,endDate:end,dimensions,type:'web',dataState:'final',rowLimit:dimensions[0]==='date'?100:500}),signal:AbortSignal.timeout(25000)});
   if(!response.ok){const problem=await response.json().catch(()=>({}));const reason=problem.error?.errors?.[0]?.reason;throw Error(response.status===403?(reason==='accessNotConfigured'?'Search Console API 사용 설정이 필요합니다.':'GSC 속성의 조회 권한과 Search Console API 사용 설정을 확인해 주세요.'):response.status===401?'Google 인증 연결을 확인해 주세요.':'GSC 조회에 실패했습니다. 잠시 후 다시 시도해 주세요.')}
   const result=await response.json();
   if(result.rows!==undefined&&!Array.isArray(result.rows))throw Error('GSC 보고서 형식을 확인해 주세요.');
   return {rows:result.rows??[],aggregation:result.responseAggregationType||'auto'};
  }
  const {site,aggregate,daily,totals,totalsSource}=await selectReport(requestedSite?[requestedSite]:sites,query);
  const base={site,sites,start,end,days,timezone:'America/Los_Angeles',dataState:'final',collected_at:new Date().toISOString(),totals,totalsSource};
  if(summary)return reply(200,{report:base});
  const [queries,pages,devices,countries]=await Promise.all([query(site,['query']),query(site,['page']),query(site,['device']),query(site,['country'])]);
  const latestDataDate=daily.rows.map(row=>row.keys?.[0]).filter((date):date is string=>!!date).sort().at(-1)??null;
  console.info('gsc-report selected',JSON.stringify({site,days,totalsSource,hasTraffic:hasTraffic(totals),latestDataDate}));
  return reply(200,{report:{...base,daily:daily.rows,queries:queries.rows,pages:pages.rows,devices:devices.rows,countries:countries.rows,latestDataDate,limit:500,aggregation:totalsSource==='daily'?daily.aggregation:aggregate.aggregation}});
 }catch(e){return reply(503,{code:'report_unavailable',error:e instanceof Error?e.message:'GSC 조회에 실패했습니다.'})}
});
