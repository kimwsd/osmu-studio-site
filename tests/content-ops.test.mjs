import test from 'node:test';
import assert from 'node:assert/strict';
import {emptyItem,cleanItem,validateItem,validateObservation,draftPrompt} from '../lib/content-ops.ts';

const item = { ...emptyItem, question: '첫 방문 전에 무엇을 준비해야 하나요?' };
const reviewed = { ...item, draft: '검토 가능한 초안', stage: 'review', clinical_review: true, id: 'id', client_id: 'client', revision: 'revision', updated_at: '' };

test('observed questions and existing content edits must keep their evidence', () => {
  assert.equal(cleanItem({...item, question:'  첫   방문  '}).question, '첫 방문');
  assert.equal(validateItem(item), undefined);
  assert.match(validateItem({...item, origin:'observed'}), /근거 URL/);
  assert.match(validateItem({...item, action:'refresh'}), /기존 글 URL/);
  assert.match(validateItem({...item, source_url:'https://name:password@example.org'}), /인증 정보/);
});

test('review, approval, and recording an existing publication are distinct steps', () => {
  const approved = {...reviewed, stage:'approved',review_note:'병원 담당자 확인'};
  const published = {...approved, stage:'published',live_url:'https://example.org/article'};
  assert.match(validateItem(published, reviewed), /이전 단계/);
  assert.match(validateItem({...approved,review_note:''},reviewed), /병원 검토/);
  assert.match(validateItem({...approved,draft:'바뀐 초안'},reviewed), /다시 승인/);
  assert.equal(validateItem(approved,reviewed),undefined);
  assert.match(validateItem({...published,live_url:''},approved), /실제 발행/);
  assert.equal(validateItem(published,approved),undefined);
});

test('AI mentions and citations are not interchangeable', () => {
  const observation = {checked_on:'2026-12-07',platform:'ChatGPT',signal:'mention',evidence_url:'https://example.org/answer',cited_url:'',notes:'실행 질의와 확인 결과'};
  assert.equal(validateObservation(observation),undefined);
  assert.match(validateObservation({...observation,signal:'citation'}), /실제로 연결된/);
  assert.equal(validateObservation({...observation,signal:'citation',cited_url:'https://example.org/article'}),undefined);
});

test('draft prompt distinguishes hypotheses and excludes operational notes and reference credentials', () => {
  const prompt = draftPrompt({...reviewed,source_url:'https://staff.example.org/private',review_note:'내부 검토 메모'});
  assert.match(prompt, /검증하지 않은 가설/);
  assert.match(prompt, /병원 검토/);
  assert.doesNotMatch(prompt, /staff\.example|내부 검토 메모/);
});
