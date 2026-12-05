import test from 'node:test';import assert from 'node:assert/strict';import vm from 'node:vm';import {readFile} from 'node:fs/promises';import {stripTypeScriptTypes} from 'node:module';
const source=stripTypeScriptTypes((await readFile('lib/crm-client.ts','utf8')).replace(/^import.*$/gm,'')).replaceAll('export ','');
function setup(records,leads=[]){const db={from(table){let rows=table==='leads'?leads:records;return {select(){return this},eq(k,v){rows=rows.filter(r=>r[k]===v);return this},gte(k,v){rows=rows.filter(r=>Date.parse(r[k])>=Date.parse(v));return this},lt(k,v){rows=rows.filter(r=>Date.parse(r[k])<Date.parse(v));return this},in(k,ids){rows=rows.filter(r=>ids.includes(r[k]));return this},then(resolve){return Promise.resolve({count:rows.length,error:null}).then(resolve)}}}};const c=vm.createContext({cmsClient:()=>db,Date,Set,Error});vm.runInContext(source,c);return c.loadInquiryCount}
test('website inquiries exclude linked tests once while retaining unlinked inquiries and KST boundaries',async()=>{const count=setup([{id:'test',created_at:'2026-11-07T15:00:00Z'},{id:'real',created_at:'2026-11-08T10:00:00Z'},{id:'outside',created_at:'2026-11-08T15:00:00Z'}]);assert.equal(await count('2026-11-08','2026-11-08',[{is_test:true,inquiry_id:'test'},{is_test:true,inquiry_id:'test'},{is_test:true,inquiry_id:'outside'}]),1)});

test('new dashboard counts project inquiries and free audits, excluding materials and QA',async()=>{
 const at='2026-11-08T10:00:00Z';
 const kinds=['project_inquiry','contact','deck','checklist','tool_audit'];
 const rows=kinds.map(lead_type=>({lead_type,created_at:at,is_test:false}));
 rows.push({lead_type:'contact',created_at:at,is_test:true});
 assert.equal(await setup([],rows)('2026-11-08','2026-11-08',[]),2);
});