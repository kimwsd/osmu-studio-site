import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {customerReply} from '../lib/lead-reply.ts';

const payload={request_id:'00000000-0000-4000-8000-000000000001',lead_type:'contact',person:'테스트',company:'샘플',phone:'010-0000-0000',contact_value:'test@example.com',website_url:'샘플',source_path:'/free-audit/',consent:true,transfer_consent:true};
const source=readFileSync('supabase/functions/conversion-leads/runtime.mjs','utf8').replace(/^import .*$/gm,'').split('export {')[0];
const ctx=vm.createContext({URL});
vm.runInContext(source,ctx);
const check=audit_focus=>ctx.validateLead({...payload,audit_focus});
test('free audit focus is optional and only the three allowed fields survive',()=>{
 assert.equal(check().audit_context,null);
 assert.equal(check({region:'  ',keywords:'',competitors:''}).audit_context,null);
 const focus={region:'천안, 아산',keywords:'박스 100개를 주문할 수 있나요?',competitors:'비교 업체'};
 const submitted=check({...focus,region:' 천안, 아산 ',answers:{},checks:[]});
 assert.deepEqual({...submitted.audit_context},focus);
 assert.equal(ctx.validateLead({...payload,lead_type:'project_inquiry',memo:'견적',audit_focus:focus}).audit_context,null);
});
test('reject oversized or multi-line comparisons',()=>{
 for(const bad of [[],null,'text',{region:'a'.repeat(121)},{keywords:'b'.repeat(301)},{competitors:'c'.repeat(351)},{region:'a\nb'},{competitors:{}}])assert.throws(()=>check(bad),/비교 조건/);
});
test('both versions of the receipt describe the manual review and follow-up',()=>{
 const reply=customerReply('contact','010-0000-0000','https://www.osmu-studio.com');
 for(const content of [reply.text,reply.html])for(const phrase of ['24시간','네이버·구글','ChatGPT·Gemini','인용 출처','모바일 문의','먼저 고칠'])assert.ok(content.includes(phrase),phrase);
});
