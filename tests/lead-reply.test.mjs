import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {customerReply} from '../lib/lead-reply.ts';

const origin='https://www.osmu-studio.com';
const phone='010-0000-0000';
const source=readFileSync('supabase/functions/conversion-leads/runtime.mjs','utf8').replace(/^import .*$/gm,'').split('export {')[0];
const cases={checklist:'체크리스트',deck:'서비스 소개서',project_inquiry:'프로젝트 상담',contact:'무료 1차 진단',tool_audit:'진단 리포트'};
function setup(lead_type,configured=true){
 const lead={id:'sample-id',lead_type,contact_value:'test@example.com',website_url:'https://untrusted.example',memo:'PRIVATE_NOTE',selected_topics:[]};
 const calls=[],saved=[];
 const db={
  rpc:()=>({data:['resource','operator'].map(kind=>({kind,lead,attempt:1}))}),
  from(table){
   const row={};
   return {select(){return this},eq(k,v){row[k]=v;return this},
    async single(){assert.equal(table,'lead_reply_signature');return {data:configured?{phone}:null}},
    update(data){saved.push(row);assert.ok(data.sent_at);return this},
    data:[{email:'copy@example.com'}]};
  }
 };
 const ctx=vm.createContext({URL,Response,AbortSignal,createClient:()=>db,process:{env:{SUPABASE_URL:'mock',SUPABASE_SERVICE_ROLE_KEY:'mock',RESEND_API_KEY:'mock',LEAD_OPERATOR_EMAIL:'ops@example.com',LEAD_EMAIL_FROM:'OSMU <sender@example.com>'}},
  fetch:async(url,init)=>{calls.push({body:JSON.parse(init.body),key:init.headers['Idempotency-Key']});return {ok:true}}
 });
 vm.runInContext(source,ctx);
 return {send:()=>ctx.deliver(lead.id),calls,saved};
}
for(const [kind,topic] of Object.entries(cases)){
 test(kind+' routes only the matching reply and isolates operator alerts',async()=>{
  const {send,calls,saved}=setup(kind);
  assert.equal((await send()).failed,0);
  assert.equal(calls.length,2);
  assert.equal(saved.length,2);
  const mail=calls.find(x=>x.key==='sample-id/resource').body;
  const notice=calls.find(x=>x.key==='sample-id/operator').body;
  assert.deepEqual(mail.to,['test@example.com']);
  assert.equal(mail.reply_to,'osmu_studio@naver.com');
  assert.equal(mail.from,'김시우 | OSMU STUDIO <sender@example.com>');
  assert.equal(mail.bcc,undefined);
  assert.ok(mail.subject.includes(topic));
  assert.deepEqual(notice.to,['ops@example.com']);
  assert.deepEqual(notice.bcc,['copy@example.com']);
  assert.ok(notice.text.includes('/admin/#inquiries'));
  const direct=customerReply(kind,phone,origin);
  for(const key of ['html','text']){
   assert.equal(mail[key],direct[key]);
   assert.ok(mail[key].includes(phone)&&mail[key].includes('김시우 | OSMU STUDIO 대표'));
   assert.doesNotMatch(mail[key],/PRIVATE_NOTE|untrusted|admin|copy@example/);
   if(['checklist','deck'].includes(kind))assert.ok(mail[key].includes(origin+'/guides/'+kind+'/'));
   else assert.ok(!mail[key].includes('/guides/'));
  }
  assert.equal(mail.html.includes('/guides/checklist/'),kind==='checklist');
  assert.equal(mail.html.includes('/guides/deck/'),kind==='deck');
 });
}
test('a missing signature leaves only the customer delivery for retry',async()=>{
 const {send,calls,saved}=setup('checklist',false);
 assert.equal((await send()).failed,1);
 assert.equal(calls.length,1);
 assert.equal(saved[0].channel,'operator');
});
test('unknown types cannot fall back to an unrelated reply',()=>{
 assert.throws(()=>customerReply('other',phone,origin));
});
