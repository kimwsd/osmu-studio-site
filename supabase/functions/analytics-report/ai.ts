// Exact GA4 session sources. Search engines and unclassified traffic stay out.
const sources:Record<string,string[]> = {
  ChatGPT:['chatgpt.com','chat.openai.com','chatgpt'],
  Gemini:['gemini.google.com','gemini'],
  Perplexity:['perplexity.ai','www.perplexity.ai','perplexity'],
  Claude:['claude.ai','claude'],
  Copilot:['copilot.microsoft.com','copilot'],
  Grok:['grok.com','grok'],
  DeepSeek:['chat.deepseek.com','deepseek'],
  'Le Chat':['chat.mistral.ai'],NotebookLM:['notebooklm.google.com'],
  'Meta AI':['meta.ai','www.meta.ai'],Poe:['poe.com']
};
const platforms=new Map(Object.entries(sources).flatMap(([label,keys])=>keys.map(k=>[k,label] as const)));
const clean=(v:unknown)=>typeof v==='string'?v.trim().toLowerCase():'';
const intents=['consultation_click','contact_start','generate_lead'];
const actionNames=[...intents,'view_service','view_solution','view_insight','view_work'];
type Counts={clicks:number;starts:number;leads:number};
export type Landing=Counts & {platform:string;path:string;sessions:number;engaged:number;seconds:number};
const blank=():Counts=>({clicks:0,starts:0,leads:0});
const safePath=(value:unknown)=>{
  const path=typeof value==='string'?value.split(/[?#]/)[0]:'';
  return /^\/(?!\/|admin(?:\/|$)|api(?:\/|$))[a-z0-9/_-]{0,190}$/i.test(path)?path:'(미확인)';
};
type Row={dimensionValues?:{value:string}[];metricValues:{value:string}[]};
type Query=(metrics:string[],dims:string[],filter?:object)=>Promise<{rows?:Row[]}>;
const inList=(fieldName:string,values:string[])=>({filter:{fieldName,inListFilter:{values,caseSensitive:false}}});
const sourceFilter=inList('sessionSource',Array.from(platforms.keys()));
const sourceAnd=(events:string[])=>({andGroup:{expressions:[sourceFilter,inList('eventName',events)]}});
function value(row:Row,index:number){
  const v=row.metricValues[index]?.value;
  if(!v?.trim()||!Number.isFinite(+v)||+v<0)throw Error('GA4 수치 확인이 필요합니다.');
  return +v;
}
function dim(row:Row,index:number){
  const field=row.dimensionValues?.[index]?.value;
  if(typeof field!=='string')throw Error('GA4 항목 확인이 필요합니다.');
  return field;
}
export async function aiMetrics(query:Query){
  // Users must be deduplicated by GA4 across landing pages and platforms.
  const [total,traffic,landings,actions,byPath]=await Promise.all([
    query(['sessions'],[]),
    query(['sessions','engagedSessions','activeUsers','newUsers','screenPageViews','userEngagementDuration'],[],sourceFilter),
    query(['sessions','engagedSessions','userEngagementDuration'],['sessionSource','landingPage'],sourceFilter),
    query(['eventCount','totalUsers'],['eventName'],sourceAnd(actionNames)),
    query(['eventCount'],['sessionSource','landingPage','eventName'],sourceAnd(intents))
  ]);
  const base=total.rows?.[0], ai=traffic.rows?.[0];
  const n=(i:number)=>ai?value(ai,i):0;
  const groups=new Map<string,Landing>();
  function get(row:Row){
    const platform=platforms.get(clean(dim(row,0)));
    if(!platform)throw Error('AI 유입 경로 확인이 필요합니다.');
    const path=safePath(dim(row,1)),key=platform+'|'+path;
    let item=groups.get(key);
    if(!item){item={platform,path,sessions:0,engaged:0,seconds:0,...blank()};groups.set(key,item)}
    return item;
  }
  for(const row of landings.rows||[]){
    const item=get(row);
    item.sessions+=value(row,0); item.engaged+=value(row,1); item.seconds+=value(row,2);
  }
  for(const row of byPath.rows||[]){
    const key=({consultation_click:'clicks',contact_start:'starts',generate_lead:'leads'} as const)[dim(row,2) as 'consultation_click'|'contact_start'|'generate_lead'];
    if(key)get(row)[key]+=value(row,0);
  }
  const events=actionNames.map(name=>{
    const row=actions.rows?.find(r=>dim(r,0)===name);
    return {name,count:row?value(row,0):0,users:row?value(row,1):0};
  });
  const pages=[...groups.values()].sort((a,b)=>b.sessions-a.sessions||b.seconds-a.seconds);
  const totals={all:base?value(base,0):null,sessions:n(0),engaged:n(1),active:n(2),newUsers:n(3),views:n(4),seconds:n(5)};
  const partial=pages.reduce((s,p)=>s+p.sessions,0)!==totals.sessions ||
    (['clicks','starts','leads'] as const).some((k,i)=>pages.reduce((s,p)=>s+p[k],0)!==events[i].count);
  return {totals,pages,events,partial};
}

type Entry={attribution:Record<string,unknown>|null};
export function countReceipts(records:Entry[]){
  const breakdown=new Map<string,number>();
  let confirmed=0,unknown=0;
  for(const {attribution:a} of records){
    const tag=clean(a?.utm_source),host=clean(a?.referrer_host),source=clean(a?.ai_source)||tag||host;
    const name=platforms.get(source);
    if(name && (tag||clean(a?.ai_source)||host.includes('.'))){
      confirmed++;breakdown.set(name,(breakdown.get(name)||0)+1);
    }else if(!tag&&!host)unknown++;
  }
  return {total:records.length,confirmed,unknown,byPlatform:Object.fromEntries(breakdown)};
}

// Only project inquiries and first audits, plus legacy inquiries. No CRM or contact identifiers in the response.
export async function aiReceipts(db:any,start:string,end:string){
  const from=start+'T00:00:00+09:00',until=new Date(Date.parse(end+'T00:00:00+09:00')+86400000).toISOString();
  async function read(build:()=>any){
    const rows:any[]=[];
    for(let offset=0;offset<100000;offset+=500){
      const {data,error}=await build().order('id').range(offset,offset+499);
      if(error||!Array.isArray(data))throw Error('문의 집계 확인 필요');
      rows.push(...data);
      if(data.length<500)return rows;
    }
    throw Error('조회 기간을 줄여 주세요.');
  }
  const [recent,legacy,tests]=await Promise.all([
    read(()=>db.from('leads').select('attribution').in('lead_type',['project_inquiry','contact']).eq('is_test',false).gte('created_at',from).lt('created_at',until)),
    read(()=>db.from('inquiries').select('id,attribution').gte('created_at',from).lt('created_at',until)),
    read(()=>db.from('crm_leads').select('inquiry_id').eq('is_test',true).not('inquiry_id','is',null))
  ]);
  const excluded=new Set(tests.map(r=>r.inquiry_id));
  return countReceipts([...recent,...legacy.filter(r=>!excluded.has(r.id))]);
}
export type AIReport=Awaited<ReturnType<typeof aiMetrics>> & {
  start:string;end:string;collected:string;notes:string[];
  receipts:ReturnType<typeof countReceipts>|null;
};
