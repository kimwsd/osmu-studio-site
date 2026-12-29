import {gzipSync} from 'node:zlib';
const slug='aeo-cost-per-question-20261229';
const doc={slug,title:'AEO 대행사 견적서에서 질문 한 개의 비용을 계산하는 법',summary:'테스트용 공개 글과 예약 이미지 확인',date:'2020-01-01T00:00:00+09:00',category:'AEO · GEO',service:'3eo',read:'5분',sections:[],sources:[],related:[],cover:'/images/insight-release/'+slug+'.webp',ogImage:'/images/insight-release/'+slug+'.webp',blocks:[{id:'intro',type:'paragraph',text:'테스트용 본문입니다.'},...['질문을 세는 가장 쉬운 기준','견적 비교 조건','실제 작업과 확인'].map((text,i)=>({id:'h'+i,type:'heading',level:2,text}))]};
const future={...doc,slug:'qa-future-release-hidden',date:'2099-01-01T00:00:00+09:00',cover:'/images/insight-release/qa-future-release-hidden.webp',ogImage:'/images/insight-release/qa-future-release-hidden.webp'};
console.log('OSMU_INSIGHT_RELEASE='+gzipSync(JSON.stringify([doc,future])).toString('base64'));
