import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {items,completeAnswers} from '../lib/journey-checklist.ts';

const answers=Object.fromEntries(items.map((item,i)=>[item.id,['yes','no','unsure'][i%3]]));
const payload={request_id:'00000000-0000-4000-8000-000000000001',lead_type:'checklist_result',contact_value:'test@example.com',source_path:'/guides/checklist/',consent:true,transfer_consent:true,version:'journey-v1',answers};
const source=readFileSync('supabase/functions/conversion-leads/runtime.mjs','utf8').replace(/^import .*$/gm,'').split('export {')[0];
function mock(){
 const calls=[];
 const db={rpc:async(name,{p})=>({data:name==='record_conversion_lead'?'accepted':[{kind:'operator',attempt:1,lead:{id:payload.request_id,...payload,selected_topics:[],audit_context:{answers}}}]}),
  from(){return this},select:async()=>({data:[]}),update(){return this},eq(){return this}};
 const ctx=vm.createContext({URL,AbortSignal,Response,createClient:()=>db,process:{env:{SUPABASE_URL:'mock',SUPABASE_SERVICE_ROLE_KEY:'mock',RESEND_API_KEY:'mock',LEAD_OPERATOR_EMAIL:'admin@example.com'}},fetch:async(url,init)=>{calls.push(JSON.parse(init.body));return {ok:true}}});
 vm.runInContext(source,ctx);
 return {calls,validate:ctx.validateLead,submit:ctx.acceptLead};
}
test('only explicitly submitted v1 checklists with all 18 distinct valid answers are accepted',()=>{
 const {validate}=mock();
 const submitted=validate(payload);
 assert.ok(completeAnswers(submitted.audit_context.answers));
 assert.deepEqual(submitted.audit_context.answers,answers);
 for(const change of [{answers:null},{answers:{...answers,reply:'maybe'}},{answers:{...answers,reply:null}},{answers:{...answers,email:'x'}},{answers:{brand:'no'}},{consent:false},{transfer_consent:false},{version:'unknown'},{source_path:'/other/'},{contact_value:'bad'}]){
  assert.throws(()=>validate({...payload,...change}));
 }
});
test('an ordinary checklist request cannot deposit answers',()=>{
 assert.equal(mock().validate({...payload,lead_type:'checklist'}).audit_context,null);
});
test('response alerts link to the restricted inbox and omit email and answers',async()=>{
 const {submit,calls}=mock();
 assert.equal((await submit(payload)).status,201);
 assert.equal(calls.length,1);
 assert.deepEqual(calls[0].to,['admin@example.com']);
 assert.match(calls[0].text,/admin\/#inquiries\/answers/);
 assert.doesNotMatch(JSON.stringify(calls[0]),/test@example.com|unsure|journey-v1/);
});
