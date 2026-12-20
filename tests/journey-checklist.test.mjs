import test from 'node:test';
import assert from 'node:assert/strict';
import {assess,items,parseAnswers,stages} from '../lib/journey-checklist.ts';
import {checklistUrl} from '../lib/checklist-reply.ts';
import {readFileSync} from 'node:fs';

test('each question has a stable key, a verification hint and a corrective action',()=>{
 assert.equal(stages.length,6);
 assert.equal(new Set(items.map(q=>q.id)).size,18);
 assert.ok(stages.every(s=>s.items.length===3));
 assert.ok(items.every(q=>q.question&&q.hint&&q.action));
});
test('unanswered, unknown and negative answers remain distinct',()=>{
 const result=assess({facts:'no',submit:'no',inbox:'unsure',brand:'yes',bad:'yes'});
 assert.equal(result.complete,false);
 assert.equal(result.count,4);
 assert.equal(result.no[0].id,'submit');
 assert.equal(result.unsure[0].id,'inbox');
 assert.equal(result.yes.length,1);
});
test('invalid or outdated stored entries do not affect progress',()=>{
 assert.deepEqual(parseAnswers('bad'),{});
 assert.deepEqual(parseAnswers('{"brand":"yes","offer":"bad","unknown":"no"}'),{brand:'yes'});
});
test('every uniform response pattern can finish without scoring unknowns as a problem',()=>{
 for(const value of ['yes','no','unsure']){
  const result=assess(Object.fromEntries(items.map(q=>[q.id,value])));
  assert.equal(result.complete,true);
  assert.equal(result[value].length,18);
  assert.equal(result.no.length,value==='no'?18:0);
 }
});
test('manual reply, automatic mail and success page use the same checklist route',()=>{
 const path=new URL(checklistUrl).pathname;
 assert.equal(path,'/guides/checklist/');
 for(const [file,expression] of [['lib/lead-server.ts',"'/guides/'+lead.lead_type+'/'"],['components/funnel-controls.tsx',"'/guides/'+kind+'/'"]]){
  assert.ok(readFileSync(file,'utf8').includes(expression));
 }
 assert.ok(readFileSync('components/funnel-pages.tsx','utf8').includes("path==='/guides/checklist'"));
});
