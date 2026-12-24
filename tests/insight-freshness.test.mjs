import test from 'node:test';
import assert from 'node:assert/strict';
import {isNewInsight} from '../lib/insight-freshness.ts';

test('N expires exactly 24 hours after publication',()=>{
  const date='2026-12-21T14:45:00Z';
  assert.equal(isNewInsight(date,Date.parse('2026-12-22T14:44:59.999Z')),true);
  assert.equal(isNewInsight(date,Date.parse('2026-12-22T14:45:00Z')),false);
  assert.equal(isNewInsight('2026-12-21',Date.parse('2026-12-21T14:59:59Z')),true);
  assert.equal(isNewInsight('2026-12-21',Date.parse('2026-12-21T15:00:00Z')),false);
});
test('N excludes future and invalid publication dates',()=>{
  assert.equal(isNewInsight('2026-12-24',Date.parse('2026-12-22')),false);
  assert.equal(isNewInsight('missing',Date.now()),false);
});
