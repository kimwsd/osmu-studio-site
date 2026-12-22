import test from 'node:test';
import assert from 'node:assert/strict';
import {inquiry,leadHarness} from './helpers/lead-harness.mjs';

test('missing consent never reaches storage or email',async()=>{
  const app=leadHarness();
  for(const key of ['consent','transfer_consent']) await assert.rejects(app.acceptLead({...inquiry,[key]:false}));
  assert.deepEqual(app.events,[]);
});

test('a storage error or rate limit never schedules email',async()=>{
  const failed=leadHarness({storage:'error'});
  await assert.rejects(failed.acceptLead(inquiry),/storage unavailable/);
  assert.deepEqual(failed.events,['record_conversion_lead']);
  const limited=leadHarness({storage:'limit'});
  assert.equal((await limited.acceptLead(inquiry)).status,429);
  assert.deepEqual(limited.events,['record_conversion_lead']);
});

test('storage precedes separate operator and customer notifications',async()=>{
  const app=leadHarness();
  const response=await app.acceptLead(inquiry);
  assert.equal(response.status,201);
  assert.deepEqual(await response.json(),{ok:true});
  assert.equal(app.stored.memo,inquiry.memo);
  assert.equal(app.stored.contact_value,inquiry.contact_value);
  assert.deepEqual(app.events,['record_conversion_lead','claim_lead_deliveries','mail','mail']);
  assert.deepEqual(app.receipts.sort(),['operator','resource']);
  for(const [channel,address] of [['operator','ops@example.com'],['resource',inquiry.contact_value]]) {
    const email=app.mail.find(m=>m.key===inquiry.request_id+'/'+channel);
    assert.equal(email.url,'https://api.resend.com/emails');
    assert.deepEqual(email.to,[address]);
    assert.match(email.text,channel==='operator'?/\/admin\/#inquiries/:/오스무스튜디오/);
  }
});

test('mail timeout leaves delivery pending without duplicating the accepted lead',async()=>{
  const app=leadHarness({timeout:true});
  const response=await app.acceptLead(inquiry);
  assert.equal(response.status,201);
  assert.deepEqual(await response.json(),{ok:true});
  assert.equal(app.events.filter(e=>e==='record_conversion_lead').length,1);
  assert.equal(app.mail.length,2);
  assert.deepEqual(app.receipts,[]);
});
