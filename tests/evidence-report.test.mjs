import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {records, summarize, searchProfiles} from '../lib/report-data.ts';

const cases=JSON.parse(readFileSync(new URL('../scripts/work-scenarios.json',import.meta.url),'utf8'));

test('four-week totals match each published scenario and search example',()=>{
  for(const p of [...cases,...Object.values(searchProfiles)]) {
    const rows=records(p);
    assert.equal(rows.length,156);
    assert.ok(rows.every(r=>r.hits<=r.total && r.hits>=0 && r.logged>=r.hits));
    const a=summarize(rows.slice(-36,-24)), b=summarize(rows.slice(-12));
    assert.deepEqual([a.total,b.total,a.hits,b.hits,a.time,b.time],
      [p.volume,p.volume,p.baseline,p.target,p.minutes_before,p.minutes_after],p.kpi);
  }
});

test('ad totals reconcile to campaign rows and use spend-weighted ROAS',()=>{
  const rows=records().filter(r=>r.week>=49);
  const result=summarize(rows);
  assert.deepEqual([result.logged,result.hits,result.revenue],[233,203,21541000]);
  assert.equal(result.roas,21541000*100/6291810);
  assert.equal(result.cpa,6291810/203);
  assert.equal(result.rate,20300/8395);
});
