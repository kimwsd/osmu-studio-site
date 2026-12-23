import test from 'node:test';
import assert from 'node:assert/strict';
import {isNewInsight} from '../lib/insight-freshness.ts';

test('N lasts through the seventh Korean calendar date including publication',()=>{
  const date='2026-12-21T14:45:00Z';
  assert.equal(isNewInsight(date,Date.parse('2026-12-27T14:59:59Z')),true);
  assert.equal(isNewInsight(date,Date.parse('2026-12-27T15:00:00Z')),false);
  assert.equal(isNewInsight('2026-12-21',Date.parse('2026-12-23T00:00:00Z')),true);
});
test('N excludes future and invalid publication dates',()=>{
  assert.equal(isNewInsight('2026-12-24',Date.parse('2026-12-22')),false);
  assert.equal(isNewInsight('missing',Date.now()),false);
});
