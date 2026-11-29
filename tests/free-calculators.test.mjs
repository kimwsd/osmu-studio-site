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
