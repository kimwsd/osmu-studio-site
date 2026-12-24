import test from 'node:test';
import assert from 'node:assert/strict';
import {auditApplicant} from '../lib/lead-contact.ts';

const input={company:' 오스무 ',industry:'B2B',email:'qa@example.com',consent:true,transfer:true};
test('audit requires company, email, supported industry and both consents',()=>{
 for(const key of Object.keys(input))assert.equal(auditApplicant({...input,[key]:undefined}),null);
 for(const invalid of [{email:'incorrect'},{company:'  '},{company:'a\nb'},{industry:'unlisted'},{phone:'123'},{consent:false},{transfer:'true'}]){
  assert.equal(auditApplicant({...input,...invalid}),null);
 }
});
test('audit accepts optional phone and builds lead fields without trusting incoming memo',()=>{
 assert.deepEqual(auditApplicant({...input,memo:'injected'}),{
  contact_value:input.email,consent:true,transfer_consent:true,memo:'업체명 · 오스무\n업종 · B2B'
 });
 assert.match(auditApplicant({...input,phone:'010-0000-0000'}).memo,/연락처 · 010-0000-0000/);
});
