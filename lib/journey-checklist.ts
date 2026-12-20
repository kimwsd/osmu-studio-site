export type Choice = 'yes' | 'no' | 'unsure';
export type Answers = Partial<Record<string, Choice>>;
export const options = {yes:'예', no:'아니요', unsure:'잘 모르겠어요'} as const;
export const storageKey = 'osmu:journey:2026:v1';

type Item = {id:string; question:string; hint:string; action:string; critical?:boolean};
type Stage = {name:string; title:string; items:Item[]};

export const stages:Stage[] = [
  {name:'검색', title:'검색 결과에서 찾을 수 있나요?', items:[
    {id:'brand',question:'브랜드명을 검색하면 공식 홈페이지가 보이나요?',
     hint:'네이버와 구글에서 검색해 공식 주소가 맞는지 확인하세요.',
     action:'홈페이지 제목에 공식 브랜드명을 넣고 검색 도구에서 대표 주소의 색인 상태를 확인하세요.'},
    {id:'service',question:'브랜드명 없이 서비스 이름으로도 고객이 찾을 수 있나요?',
     hint:'고객이 실제로 쓰는 검색어로 서비스 상세 페이지를 찾아보세요.',
     action:'고객이 자주 쓰는 서비스명으로 상세 페이지 제목과 첫 문단을 다듬고 관련 글에서 연결하세요.'},
    {id:'landing',question:'검색 결과를 누르면 원하는 페이지가 바로 열리나요?',
     hint:'오류 화면이나 엉뚱한 페이지로 이동하지 않는지 확인하세요.',
     action:'오류가 난 검색 주소를 목록으로 만들고 각각 알맞은 최신 페이지로 연결하세요.',critical:true}
  ]},
  {name:'답변', title:'고객이 답을 바로 찾을 수 있나요?', items:[
    {id:'offer',question:'첫 화면에서 누구에게 어떤 도움을 주는지 알 수 있나요?',
     hint:'처음 본 사람이 서비스 대상을 한 문장으로 설명할 수 있나요?',
     action:'첫 화면에 고객의 상황과 제공하는 결과를 한 문장으로 적으세요.'},
    {id:'faq',question:'반복해서 받는 질문에 구체적인 답이 있나요?',
     hint:'예를 들어 “준비물은 무엇인가요?” 바로 아래에 답이 있나요?',
     action:'최근 상담에서 반복된 질문 세 가지를 골라 질문 아래에 결론부터 적으세요.'},
    {id:'text',question:'중요한 정보가 선택하거나 복사할 수 있는 글로 제공되나요?',
     hint:'이미지에 적힌 조건과 가격을 페이지 안에서도 검색해 보세요.',
     action:'이미지에만 있는 가격, 이용 조건, 작업 범위를 본문에도 텍스트로 적으세요.'}
  ]},
  {name:'AI', title:'AI가 정확한 정보를 인용하나요?', items:[
    {id:'facts',question:'홈페이지와 외부 채널의 업체 정보가 일치하나요?',
     hint:'지도, 블로그, 홈페이지에서 상호와 서비스, 연락처를 비교하세요.',
     action:'대표 상호, 연락처, 서비스 범위를 한 곳에 정리하고 오래된 채널부터 수정하세요.'},
    {id:'proof',question:'서비스의 강점을 뒷받침하는 공개 자료가 있나요?',
     hint:'작업 범위, 기간, 결과가 적힌 사례 페이지를 찾아보세요.',
     action:'공개 가능한 사례 하나에 작업 기간과 범위, 결과의 측정 기준을 함께 기록하세요.'},
    {id:'citation',question:'AI 답변에서 우리 서비스를 정확히 설명하고 공식 출처를 연결하나요?',
     hint:'ChatGPT나 Gemini에 브랜드와 서비스를 묻고 출처 링크를 직접 열어보세요.',
     action:'질문과 날짜, 답변의 출처를 기록하세요. 설명이 틀렸다면 공식 페이지의 해당 문장을 명확히 고치고 다시 비교하세요.'}
  ]},
  {name:'비교', title:'선택에 필요한 정보가 있나요?', items:[
    {id:'scope',question:'서비스에 포함되는 일과 제외되는 일이 구분되나요?',
     hint:'신청하면 무엇을 받는지, 무엇이 별도인지 확인하세요.',
     action:'서비스 소개에 기본 제공 항목과 추가 비용이 드는 항목을 나란히 표시하세요.'},
    {id:'cost',question:'가격이나 견적이 달라지는 조건을 확인할 수 있나요?',
     hint:'정가가 없다면 작업량, 기간 등 견적 기준을 찾아보세요.',
     action:'가격을 결정하는 조건과 조건별 견적 예시를 하나씩 공개하세요.'},
    {id:'process',question:'문의한 뒤의 절차와 예상 일정이 안내되어 있나요?',
     hint:'첫 상담부터 서비스 완료까지의 흐름을 따라가 보세요.',
     action:'상담, 계약, 작업, 완료 순서로 예상 소요 기간과 고객 준비물을 적으세요.'}
  ]},
  {name:'문의', title:'휴대폰과 PC에서 문의하기 쉬운가요?', items:[
    {id:'button',question:'서비스를 읽은 자리에서 문의 버튼을 찾을 수 있나요?',
     hint:'휴대폰에서도 메뉴를 다시 찾지 않고 문의 화면으로 갈 수 있나요?',
     action:'서비스 설명과 가격 안내 바로 뒤에 목적이 분명한 문의 버튼을 추가하세요.'},
    {id:'form',question:'필수 입력란이 꼭 필요한 정보로 제한되어 있나요?',
     hint:'지금 답하기 어려운 항목이 필수로 지정됐는지 살펴보세요.',
     action:'첫 회신에 필요하지 않은 항목을 선택으로 바꾸고 필수 항목을 구분하세요.'},
    {id:'submit',question:'모바일과 PC 모두에서 문의를 끝까지 제출할 수 있나요?',
     hint:'담당자와 협의해 테스트하고 오류 안내와 완료 화면을 확인하세요.',
     action:'테스트 환경에서 기기별 제출을 재현하고 전송을 막는 입력 오류나 버튼 문제부터 수정하세요.',critical:true}
  ]},
  {name:'접수', title:'접수된 문의가 회신까지 이어지나요?', items:[
    {id:'inbox',question:'제출한 문의가 관리자 접수함에 빠짐없이 남나요?',
     hint:'테스트 제출 시각과 접수함의 건수, 연락처를 대조하세요.',
     action:'완료 화면은 떴지만 저장되지 않은 건이 있는지 확인하고 저장 오류부터 해결하세요.',critical:true},
    {id:'alert',question:'담당자가 새 문의를 제때 확인할 수 있나요?',
     hint:'알림이 도착하는 주소와 담당자가 자리를 비울 때의 절차를 확인하세요.',
     action:'수신함과 스팸함을 확인하고 담당자 부재 시 접수함을 확인할 사람을 지정하세요.'},
    {id:'reply',question:'회신이 필요한 문의와 처리한 문의를 구분할 수 있나요?',
     hint:'담당자, 회신 상태, 다음 연락일을 어디서 확인하는지 살펴보세요.',
     action:'접수함에서 미회신 건을 모아 담당자와 다음 연락일을 지정하고 회신 후 상태를 변경하세요.'}
  ]}
];

export const items = stages.flatMap((s,stage)=>s.items.map(item=>({...item,stage})));
export function completeAnswers(value:unknown):value is Record<string,Choice>{
  if(!value||typeof value!=='object'||Array.isArray(value)||Object.keys(value).length!==items.length)return false;
  return items.every(({id})=>{
    const choice=(value as Answers)[id];
    return Object.hasOwn(value,id)&&(choice==='yes'||choice==='no'||choice==='unsure');
  });
}
export function parseAnswers(raw:string|null):Answers {
  const clean:Answers={};
  try {
    const data=JSON.parse(raw||'{}');
    for(const {id} of items){
      const value=data?.[id];
      if(value==='yes'||value==='no'||value==='unsure')clean[id]=value;
    }
  }catch{}
  return clean;
}

export function assess(answers:Answers) {
  const matching=(choice:Choice)=>items.filter(item=>answers[item.id]===choice);
  const yes=matching('yes'), no=matching('no'), unsure=matching('unsure');
  const count=yes.length+no.length+unsure.length;
  const priority=[...no].sort((a,b)=>Number(!!b.critical)-Number(!!a.critical));
  return {yes,no:priority,unsure,count,complete:count===items.length};
}
