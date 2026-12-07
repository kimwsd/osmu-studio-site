import assert from 'node:assert/strict';
import test from 'node:test';
import vm from 'node:vm';
import {readFile} from 'node:fs/promises';
import {stripTypeScriptTypes} from 'node:module';

const code=stripTypeScriptTypes((await readFile('supabase/functions/gsc-report/index.ts','utf8')).replace(/^import .*$/m,''));
const current='https://www.osmu-studio.com/',previous='https://osmu-studio.com/';
async function run(body,{sites=[previous,current],fail=false}={}){
 const queries=[];
 const membership={select(){return this},eq(){return this},async maybeSingle(){return {data:{role:'editor'}}}};
 const db={auth:{async getUser(){return {data:{user:{id:'fixture',app_metadata:{role:'admin'}}}}}},from:()=>membership};
 let handler;
 const context=vm.createContext({
  Deno:{serve:fn=>{handler=fn},env:{get:()=>JSON.stringify({client_email:'reader@example.test',private_key:''})}},
  createClient:()=>db,Date,Intl,Response,AbortSignal,URLSearchParams,TextEncoder,atob,btoa,
  crypto:{subtle:{importKey:async()=>({}),sign:async()=>new ArrayBuffer(0)}},
  fetch:async(url)=>{
   if(url.endsWith('/token'))return Response.json({access_token:'fixture'});
   if(url.endsWith('/sites'))return Response.json({siteEntry:sites.map(siteUrl=>({siteUrl,permissionLevel:'siteRestrictedUser'}))});
   const site=decodeURIComponent(url.split('/sites/')[1].split('/searchAnalytics')[0]);
   queries.push(site);
   if(fail)return Response.json({error:{}},{status:503});
   return Response.json(site===previous?{rows:[{keys:['query'],clicks:3,impressions:11,ctr:3/11,position:2}]}:{});
  }
 });
 vm.runInContext(code,context);
 const response=await handler(new Request('https://example.test/gsc-report',{method:'POST',headers:{authorization:'Bearer fixture'},body:JSON.stringify(body)}));
 return {status:response.status,body:await response.json(),queries};
}
test('an explicitly selected current property stays empty even when the previous one has traffic',async()=>{
 const r=await run({days:30,site:current,summary:true});
 assert.deepEqual(r.queries,[current,current]);assert.equal(r.body.report.totals,null);assert.deepEqual(r.body.report.sites,[current,previous]);
});
test('previous-property detail uses the selected property for totals and all five dimensions',async()=>{
 const r=await run({days:30,site:previous});assert.equal(r.body.report.site,previous);
 assert.equal(r.body.report.totals.clicks,3);assert.deepEqual(r.queries,Array(6).fill(previous));
});
test('an inaccessible property and a provider error return no metrics',async()=>{
 const denied=await run({days:7,site:previous},{sites:[current]});
 assert.equal(denied.status,403);assert.deepEqual(denied.queries,[]);
 const failed=await run({days:7,summary:true},{fail:true});
 assert.equal(failed.status,503);assert.equal(failed.body.report,undefined);
});

test('automatic selection surfaces a readable property with traffic and labels its source',async()=>{
 const r=await run({days:30,summary:true});
 assert.equal(r.body.report.site,previous);assert.equal(r.body.report.totals.impressions,11);
 assert.equal(r.queries.length,4);
});
