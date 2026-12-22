import test from 'node:test';
import assert from 'node:assert/strict';
import {inquiry, leadHarness} from './helpers/lead-harness.mjs';

const {validateLead} = leadHarness();

test('project inquiries retain the current CRM storage fields',()=>{
  const row = validateLead({...inquiry,contact_value:' test@example.com '});
  const {consent,transfer_consent,...expected} = inquiry;
  assert.deepEqual(structuredClone(row), {...expected, attribution:{}, selected_topics:[], audit_context:null});
});

test('both consent choices must be explicit',()=>{
  for (const key of ['consent','transfer_consent']) {
    for (const value of [undefined,false,'true']) assert.throws(()=>validateLead({...inquiry,[key]:value}));
  }
});

test('invalid email and required diagnostic phone are rejected before storage',()=>{
  for (const email of ['invalid','a@example.com,b@example.com','']) assert.throws(()=>validateLead({...inquiry,contact_value:email}));
  const diagnostic = {...inquiry,lead_type:'contact',person:'QA',company:'Test brand',phone:'010-1234-5678'};
  assert.match(validateLead(diagnostic).memo,/010-1234-5678/);
  assert.throws(()=>validateLead({...diagnostic,phone:'abcd'}));
});

test('malformed, oversized, unrecognized and forged submissions fail validation',()=>{
  for (const value of [null,[],{}, {...inquiry,memo:'x'.repeat(2001)}, {...inquiry,source_path:'//example.com'},
    {...inquiry,request_id:'invalid'}, {...inquiry,selected_topics:['spam']}, {...inquiry,lead_type:'unknown'}]) {
    assert.throws(()=>validateLead(value));
  }
});

test('project brief and brand are required, checklist site and memo are optional',()=>{
  assert.throws(()=>validateLead({...inquiry,memo:' '}));
  assert.throws(()=>validateLead({...inquiry,website_url:''}));
  const row = validateLead({...inquiry,lead_type:'checklist',website_url:'',memo:''});
  assert.equal(row.website_url,'');
  assert.equal(row.memo,'');
});
