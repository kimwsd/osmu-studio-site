import test from 'node:test';
import assert from 'node:assert/strict';
import {calculate} from '../studio-edition/assets/osmu-original/calculators/calculators.mjs';

test('ROAS uses attributed revenue and distinguishes no revenue from missing spend', () => {
  assert.deepEqual(calculate('roas',{cost:500000,revenue:2000000}),['400%','4원']);
  assert.deepEqual(calculate('roas',{cost:500,revenue:0}),['0%','0원']);
});
test('fees and shipping reduce the available spend; a loss has no finite break-even ROAS', () => {
  assert.deepEqual(calculate('break-even-roas',{price:50000,cost:25000,shipping:3500,fee:3}),['250%','20,000원','40%']);
  assert.deepEqual(calculate('break-even-roas',{price:100,cost:110,shipping:0,fee:0}),['산출 불가','0원','-10%']);
});
test('budget rounds required clicks up before pricing them', () => {
  assert.deepEqual(calculate('ad-budget',{goals:1,cpc:500,rate:3,days:2}),['17,000원','34회','8,500원']);
});
test('advertising metrics use each metric’s own denominator', () => {
  assert.deepEqual(calculate('ad-metrics',{cost:300000,views:100000,clicks:1500,actions:30}),['10,000원','1.5%','200원','3,000원','2%']);
  assert.deepEqual(calculate('ad-metrics',{cost:100,views:1000,clicks:0,actions:0}),['산출 불가','0%','산출 불가','100원','산출 불가']);
});

import {diagnoseCalculator, estimateRevenue, validCalculatorValues, readComparison, saveCalculatorBrief, takeCalculatorBrief} from '../lib/calculator-diagnosis.ts';
test('new diagnostic compares actual budget instead of using universal thresholds',()=>{
 const v={goals:30,cpc:800,rate:2,days:20};
 assert.equal(diagnoseCalculator('ad-budget',v,{budget:600000}).type,'budget_gap');
 assert.equal(diagnoseCalculator('ad-budget',v,{budget:1200000}).type,'budget_ready');
 assert.equal(diagnoseCalculator('ad-budget',v,{}).type,'budget_unknown');
 assert.equal(validCalculatorValues('ad-budget',{...v,rate:0}),false);
});
test('ROAS and unit economics are compared only with supplied valid references',()=>{
 assert.equal(diagnoseCalculator('roas',{revenue:300,cost:100},{breakEven:350}).type,'roas_below_break_even');
 assert.equal(diagnoseCalculator('roas',{revenue:400,cost:100},{breakEven:300,targetRoas:500}).type,'roas_below_target');
 assert.equal(diagnoseCalculator('roas',{revenue:400,cost:100},{}).type,'roas_unknown');
 assert.equal(diagnoseCalculator('break-even-roas',{price:100,cost:100,shipping:0,fee:0},{}).type,'margin_nonpositive');
 assert.equal(diagnoseCalculator('break-even-roas',{price:50000,cost:25000,shipping:3500,fee:3},{actualCpa:21000}).type,'cpa_above_limit');
});
test('CPM, CTR and CVR interpretations distinguish measurements and zero denominators',()=>{
 const v={cost:300000,views:100000,clicks:1500,actions:30};
 assert.equal(diagnoseCalculator('ad-metrics',v,{previousCpm:2000,previousCtr:2}).type,'creative_review');
 assert.equal(diagnoseCalculator('ad-metrics',v,{previousCtr:1.5,previousCvr:3}).type,'landing_review');
 assert.equal(diagnoseCalculator('ad-metrics',{...v,actions:0},{}).type,'zero_conversion');
 assert.equal(diagnoseCalculator('ad-metrics',v,{targetCpa:9000}).type,'cpa_above_target');
 assert.equal(estimateRevenue(v,50000),1500000);
 assert.equal(estimateRevenue({...v,clicks:0},50000),null);
 assert.equal(readComparison(''),undefined);
 assert.equal(readComparison('0'),0);
 assert.equal(readComparison('-5'),undefined);
});

test('opt-in calculator brief survives client navigation when storage is unavailable and is consumed once',()=>{
 const v={goals:31,cpc:800,rate:2,days:20}, c={budget:500000};
 const d=diagnoseCalculator('ad-budget',v,c);
 assert.equal(saveCalculatorBrief('ad-budget',v,c,d),true);
 const b=takeCalculatorBrief();
 assert.equal(b.tool,'ad-budget');assert.equal(b.service,'performance');assert.match(b.summary,/740,000원/);
 assert.equal(takeCalculatorBrief(),null);
});

test('all four calculators build summaries from their own inputs only',()=>{
 const cases=[['ad-budget',{goals:30,cpc:800,rate:2,days:20},{budget:500000}],['roas',{cost:100,revenue:300},{breakEven:400}],['ad-metrics',{cost:300000,views:100000,clicks:1500,actions:30},{targetCpa:9000}],['break-even-roas',{price:50000,cost:25000,shipping:3500,fee:3},{actualCpa:21000}]];
 for(const [tool,v,c] of cases){const d=diagnoseCalculator(tool,v,c);saveCalculatorBrief(tool,v,c,d);const b=takeCalculatorBrief();assert.equal(b.tool,tool);assert.ok(b.summary.includes(d.title));assert.doesNotMatch(b.summary,/undefined|NaN/)}
});
