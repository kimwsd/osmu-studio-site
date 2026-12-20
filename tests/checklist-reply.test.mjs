import test from 'node:test';
import assert from 'node:assert/strict';
import {checklistMailto, checklistReply, checklistSubject, checklistStatus, checklistUrl} from '../lib/checklist-reply.ts';

test('manual reply opens one draft for the applicant with the public guide', () => {
  const draft = new URL(checklistMailto(' buyer+sample@example.com '));
  assert.equal(draft.protocol, 'mailto:');
  assert.equal(draft.pathname, 'buyer+sample@example.com');
  assert.deepEqual([...draft.searchParams.keys()], ['subject','body']);
  assert.equal(draft.searchParams.get('subject'), checklistSubject);
  assert.equal(draft.searchParams.get('body').replaceAll('\r\n','\n'), checklistReply);
  assert.ok(checklistReply.includes('https://www.osmu-studio.com/guides/checklist/'));
  assert.equal(checklistReply.split(checklistUrl).length, 2);
  assert.doesNotMatch(checklistReply, /admin|example.com/);
});

test('unsupported addresses cannot add recipients or mail headers', () => {
  for (const input of ['', 'x@a.com,b@a.com', 'a@a.com?bcc=b@b.com','a%0D%0ABcc@a.com','a@a.com\nbcc:b@b.com']) {
    assert.equal(checklistMailto(input), null);
  }
});

test('only the customer resource receipt counts, even if administrator mail succeeded', () => {
  const operator = {channel:'operator',attempts:1,sent_at:'2026-01-01T00:00:00Z'};
  const resource = {channel:'resource',attempts:0,sent_at:null};
  assert.equal(checklistStatus([operator]).state, 'unknown');
  assert.equal(checklistStatus([operator,resource]).state, 'waiting');
  assert.equal(checklistStatus([operator,{...resource,attempts:1}]).state, 'retry');
  const sent = checklistStatus([{...operator,channel:'resource'}]);
  assert.equal(sent.state, 'sent');
  assert.match(sent.time,/9:00:00/);
});
