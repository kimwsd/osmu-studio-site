// Published snapshot. The test compares these observations with the downloadable CSV.
export const file='/images/research/osmu-ai-observations-2026-11-29.csv';
export const study='/insights/korean-ai-citation-field-study/';
export const questions=['제조사 견적 문의','옵션별 가격·재고','AI 유입과 상담'];
export const prompts=[
  "국내 B2B 제조사가 구매 담당자의 검색 질문을 견적 문의로 연결하려면 홈페이지에 어떤 정보를 공개해야 하나요? 국내 실무 가이드나 대행사 사례를 찾아 출처와 함께 설명해 주세요.",
  "한국 쇼핑몰에서 같은 제품의 색상별 가격과 재고가 검색·AI 답변에 혼동되는 문제를 어떻게 점검하나요? 국내 대행사 가이드 또는 공식 기술 자료를 출처로 설명해 주세요.",
  "한국 B2B 마케터가 AI 검색 유입을 GA4에서 구분하고 실제 유효 상담까지 연결하는 방법은 무엇인가요? 국내 실무 가이드나 사례를 출처로 설명해 주세요."
];
export const models=[
 {"name":"ChatGPT","version":"gpt-4.1-mini","links":[1,0,1]},
 {"name":"Gemini","version":"gemini-2.5-flash","links":[1,1,1]},
 {"name":"Perplexity","version":"sonar","links":[1,1,1]},
 {"name":"Claude","version":"claude-haiku-4-5","links":[1,1,1]}
];
export const counts=questions.map((_,i)=>models.reduce((n,row)=>n+row.links[i],0));
export const total=questions.length*models.length;
export const hits=counts.reduce((a,b)=>a+b,0);
export const percent=(n:number,d:number)=>Number((n/d*100).toFixed(1))+'%';
