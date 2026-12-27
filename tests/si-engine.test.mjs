import {cited,analyze,retrieve,host} from '../lib/si-engine.ts'
import assert from 'node:assert/strict'
assert(cited('https://www.osmu-studio.com/foo','osmu-studio.com'))
assert(!cited('https://osmu-studio.com.test.org','osmu-studio.com'))
assert.throws(()=>host("javascript:alert(1)"))
let a={name:'공장',body:'제조업',owner:'자사',url:'A'}
let tasks=analyze([a,{...a,url:'B'},{name:'법률',body:'변호사',owner:'경쟁사'}],[{name:'법률'}])
for(const name of ['본문 보강','중복 검토','질문 대응','경쟁 문서'])assert(tasks.some(t=>t.startsWith(name)))
assert.equal(retrieve([{...a,state:'검토중',reviewer:'x'},{...a,state:'승인',reviewer:'x'}],'공장').length,1)
