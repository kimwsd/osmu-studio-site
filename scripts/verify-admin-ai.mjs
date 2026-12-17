// Local synthetic report. No network, real tokens, customer data or write operations.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {aiMetrics,aiReceipts} from '../supabase/functions/analytics-report/ai.ts';

const row=(dims,...values)=>({dimensionValues:dims.map(value=>({value})),metricValues:values.map(value=>({value:String(value)}))});
const query=async (metrics,dims,filter)=>{
  if(!filter){assert.deepEqual(metrics,['sessions']);return {rows:[row([],100)]}}
  const f=filter.andGroup?.expressions[0]||filter;
  assert.equal(f.filter.fieldName,'sessionSource');
  const src=f.filter.inListFilter.values;
  assert(src.includes('chatgpt.com')&&src.includes('claude.ai')&&!src.includes('google')&&!src.includes('chatgpt.com.other'));
  if(!dims.length)return {rows:[row([],8,5,2,0,30,640)]};
  if(dims.join('/')==='sessionSource/landingPage')return {rows:[
    row(['chatgpt.com','/'],3,2,60),row(['Chat.OpenAI.Com','/'],1,0,10),
    row(['chatgpt.com','/insights/article?private=true'],3,2,400),row(['claude.ai','/'],1,1,170)]};
  assert(filter.andGroup.expressions[1].filter.inListFilter.values.includes('generate_lead'));
  if(dims.join('/')==='eventName')return {rows:[row(['contact_start'],2,1),row(['generate_lead'],1,1)]};
  assert.deepEqual(dims,['sessionSource','landingPage','eventName']);
  return {rows:[row(['chatgpt.com','/insights/article','contact_start'],2),row(['claude.ai','/','generate_lead'],1)]};
};
const result=await aiMetrics(query);
assert.equal(result.partial,false);
assert.equal(result.totals.active,2);
assert.equal(result.pages.length,3);
assert.equal(result.pages[0].sessions,4);
assert.equal(result.pages[1].starts,2);
assert.equal(result.pages[2].leads,1);
assert.equal(result.events[1].users,1);
assert(!JSON.stringify(result).includes('private'));
const none=await aiMetrics(async()=>({rows:[]}));
assert.equal(none.totals.all,null);
await assert.rejects(()=>aiMetrics(async()=>{throw Error('missing data')}));
const db={from(table){
 const data={
    leads:[{attribution:{ai_source:'chatgpt'}},{attribution:null},{attribution:{utm_source:'chatgpt.com.example.org'}}],
    inquiries:[{id:'legacy',attribution:{referrer_host:'claude.ai'}},{id:'test',attribution:{utm_source:'chatgpt.com'}}],
    crm_leads:[{inquiry_id:'test'}]}[table];
 return {
   select(fields){assert(!/email|contact_value|memo|phone/.test(fields));return this},
   eq(k,val){assert.equal(k,'is_test');assert.equal(val,table==='crm_leads');return this},
   in(k,values){assert.equal(k,'lead_type');assert.deepEqual(values,['project_inquiry','contact']);return this},
   gte(k,v){assert.equal(v,'2026-12-01T00:00:00+09:00');return this},
   lt(k,v){assert.equal(v,'2026-12-17T15:00:00.000Z');return this},
   not(){return this},order(){return this},range(){return {data}}
 };
}};
const receipts=await aiReceipts(db,'2026-12-01','2026-12-17');
assert.deepEqual(receipts,{total:4,confirmed:2,unknown:1,byPlatform:{ChatGPT:1,Claude:1}});
if(process.argv.includes('--ui')){
  const require=createRequire(import.meta.url);
  const {build}=await import('esbuild');
  const {createElement}=require('react');
  const {renderToStaticMarkup}=require('react-dom/server');
  const output=await build({entryPoints:['components/admin-ai-traffic.tsx'],bundle:true,format:'cjs',platform:'node',packages:'external',jsx:'automatic',write:false,loader:{'.css':'empty'},
    plugins:[{name:'fixture',setup(b){
      b.onResolve({filter:/^@\/lib\/cms-client$|^\.\/admin-export$/},a=>({path:a.path,namespace:'fixture'}));
      b.onLoad({filter:/.*/,namespace:'fixture'},()=>({contents:'export function ReportExport(){return null};export function cmsClient(){throw Error("fixture")}' }));
      b.onResolve({filter:/^@\/lib\/analytics-display$/},()=>({path:process.cwd()+'/lib/analytics-display.ts'}));
    }}]});
  const mod={exports:{}};
  new Function('module','exports','require',output.outputFiles[0].text)(mod,mod.exports,require);
  const draw=data=>renderToStaticMarkup(createElement(mod.exports.AIResults,{data:{...data,start:'2026-12-01',end:'2026-12-17',notes:[],collected:'2026-12-17T01:00:00Z'}}));
  const html=draw({...result,receipts});
  for(const key of ['ChatGPT','Claude','8.00%','/insights/article','출처 미확인','작업 사례 조회','AI 출처 확인'])assert(html.includes(key),key);
  assert(!html.includes('private')&&!html.includes('NaN'));
  assert(draw({...none,receipts:null}).includes('접수 기록을 불러오지 못했습니다'));
  console.log('Admin AI render checks passed');
}
console.log('Admin AI aggregation checks passed');
