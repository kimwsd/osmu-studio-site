// Only studio-authored copy belongs here. Do not echo submitted URLs or free text to an unverified mailbox.
const mailbox='osmu_studio@naver.com';
const site='https://www.osmu-studio.com';
const greeting='안녕하세요.\n오스무스튜디오 대표 김시우입니다.';
const signature='김시우 | OSMU STUDIO 대표';
const motto='발견되는 방식, 일하는 방식, 보여주는 방식.';

type Copy={
  subject:string; intro:string; details:string; list?:string[];
  invitation:string; closing:string; button?:string;
};
const replies:Record<string,Copy>={
 checklist:{
  subject:'[오스무스튜디오] 2026 3EO·고객검색여정 병목 자가진단 체크리스트를 보내드립니다',
  intro:'먼저 「2026 3EO·고객검색여정 병목 자가진단 체크리스트」를 신청해 주셔서 감사합니다.',
  button:'자가진단 체크리스트 열기',
  details:'휴대폰이나 PC에서 18개 문항에 답하시면 검색부터 문의 접수까지 어느 단계에서 고객이 막히는지, 무엇부터 개선하면 좋을지 확인하실 수 있습니다.\n\n현재 운영 중인 브랜드나 홈페이지에서 어떤 어려움을 겪고 계신가요?',
  list:['구글이나 네이버 검색에서 홈페이지가 잘 보이지 않아요.','ChatGPT나 Gemini에서 브랜드가 언급되거나 추천되지 않아요.','홈페이지 방문자는 있지만 문의나 구매로 이어지지 않아요.','검색 최적화를 어디서부터 시작해야 할지 모르겠어요.','그 밖에 홈페이지 운영이나 디지털 마케팅에 관한 고민이 있어요.'],
  invitation:'겪고 계신 어려움이나 궁금한 점을 이 메일에 편하게 답장해 주세요. 내용을 직접 검토해 원인과 개선 방향을 이메일로 안내해 드리겠습니다.',
  closing:'홈페이지 주소나 브랜드명을 함께 보내주시면 더욱 구체적으로 답변드릴 수 있습니다. 별도의 상담 신청은 필요하지 않습니다.'
 },
 deck:{
  subject:'[오스무스튜디오] 요청하신 서비스 소개서를 보내드립니다',
  intro:'오스무스튜디오 서비스 소개서를 신청해 주셔서 감사합니다.',
  button:'서비스 소개서 열기 (PDF)',
  details:'소개서를 보시면서 우리 브랜드에 어떤 서비스가 맞을지, 어디서부터 시작하면 좋을지 궁금하실 수 있습니다. 아래 내용 중 편한 것만 알려주세요.',
  list:['현재 운영 중인 브랜드명이나 홈페이지 주소','가장 먼저 해결하고 싶은 문제나 기대하는 변화','생각 중인 일정이나 예산 범위가 있다면 해당 내용'],
  invitation:'이 메일에 답장해 주시면 직접 검토해 필요한 작업과 우선순위를 안내해 드리겠습니다.',
  closing:'아직 의뢰 범위가 정해지지 않아도 괜찮습니다. 별도의 상담 신청 없이 편하게 문의해 주세요.'
 },
 project_inquiry:{
  subject:'[오스무스튜디오] 프로젝트 상담 문의가 접수되었습니다',
  intro:'오스무스튜디오에 프로젝트 상담을 요청해 주셔서 감사합니다. 보내주신 문의를 잘 받았습니다.',
  details:'남겨주신 내용을 직접 검토해 요청하신 작업의 진행 가능 여부와 다음 단계를 이메일로 안내해 드리겠습니다.',
  invitation:'기존 홈페이지나 참고하고 싶은 사례, 꼭 맞춰야 하는 일정이 있다면 이 메일에 답장으로 보내주세요.',
  closing:'이미 적어주신 내용은 다시 보내지 않으셔도 됩니다. 추가하실 내용이 없다면 답변을 기다려 주세요.'
 },
 contact:{
  subject:'[오스무스튜디오] 무료 1차 진단 신청이 접수되었습니다',
  intro:'무료 1차 진단을 신청해 주셔서 감사합니다.',
  details:'영업일 기준 24시간 이내에 아래 내용을 직접 확인해 진단 결과를 이메일로 보내드리겠습니다.',
  list:['지역명과 주요 검색어에 따라 네이버·구글에서 우리 브랜드와 경쟁사가 보이는 위치','ChatGPT·Gemini의 브랜드 언급과 실제 인용 출처 비교 및 확인 가능한 링크','대표 페이지에서 고객에게 부족한 정보와 모바일 문의 경로','먼저 고칠 한 가지와 직접 수정하는 방법, 오스무스튜디오가 도와드릴 수 있는 작업'],
  invitation:'특정 지역이나 검색어, 비교할 경쟁사를 추가하고 싶으시면 이 메일에 답장해 주세요. 이미 적어주신 내용은 다시 보내지 않으셔도 됩니다.',
  closing:'비교 조건을 적지 않으셨다면 공개된 브랜드 정보를 바탕으로 주요 검색어와 비교 대상을 정하겠습니다. 진단 결과 안내까지 무료입니다.'
 },
 tool_audit:{
  subject:'[오스무스튜디오] 홈페이지 진단 리포트 신청이 접수되었습니다',
  intro:'홈페이지 진단 리포트를 신청해 주셔서 감사합니다. 점검하신 페이지 주소와 자동 점검 결과를 잘 받았습니다.',
  details:'자동 점검 결과와 실제 페이지를 함께 검토한 뒤, 먼저 확인하면 좋을 세 가지를 우선순위에 따라 정리해 이메일로 보내드리겠습니다.',
  invitation:'검색 노출, AI 답변, 문의 전환 중 특히 궁금한 부분이 있다면 이 메일에 답장해 주세요.',
  closing:'이미 제출하신 주소와 점검 결과는 다시 보내지 않으셔도 됩니다.'
 }
};

function escape(value:string){
 return value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll('\n','<br>');
}
export function customerReply(kind:string,phone:string,origin:string){
 const copy=Object.hasOwn(replies,kind)?replies[kind]:undefined;
 if(!copy||!/^0\d{1,2}-\d{3,4}-\d{4}$/.test(phone))throw Error('Missing reply settings');
 const link=copy.button?new URL('/guides/'+kind+'/',origin).href:'';
 const text=[greeting,copy.intro,link&&copy.button+'\n'+link,copy.details,copy.list?.map(s=>'• '+s).join('\n'),
  copy.invitation,copy.closing,'감사합니다.',signature,motto,'M. '+phone+'\nE. '+mailbox+'\nW. '+site].filter(Boolean).join('\n\n');
 const paragraph=(value:string)=>'<p style="margin:0 0 18px">'+escape(value)+'</p>';
 const anchor=(url:string,label:string)=>'<a href="'+escape(url)+'" style="color:#48397f;text-decoration:underline">'+escape(label)+'</a>';
 const button=copy.button?'<p style="margin:22px 0"><a href="'+escape(link)+'" style="display:inline-block;background:#40356f;border-radius:9px;padding:14px 20px;font-size:16px;font-weight:700;color:#fff;text-decoration:none">'+escape(copy.button)+' ↗</a><br><span style="font-size:13px;overflow-wrap:anywhere">'+anchor(link,link)+'</span></p>':'';
 const list=copy.list?'<ul style="margin:0 0 22px;padding:16px 18px 12px 34px;background:#f4f3fb;border-radius:10px">'+copy.list.map(item=>'<li style="margin-bottom:7px">'+escape(item)+'</li>').join('')+'</ul>':'';
 const html='<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"></head>'+
  '<body style="margin:0;background:#f5f5fa;color:#232139"><div style="max-width:600px;margin:auto;background:white;border-top:5px solid #40356f;padding:26px 22px;font:16px/1.75 Arial,Malgun Gothic,sans-serif;word-break:keep-all;overflow-wrap:anywhere">'+
  '<div style="font-weight:bold;letter-spacing:2px;font-size:13px;color:#504480;margin-bottom:22px">OSMU STUDIO</div>'+
  paragraph(greeting)+paragraph(copy.intro)+button+paragraph(copy.details)+list+paragraph(copy.invitation)+paragraph(copy.closing)+paragraph('감사합니다.')+
  '<div style="border-top:1px solid #dedceb;padding-top:18px;font-size:14px;line-height:1.85"><strong style="font-size:16px">'+signature+'</strong><br>'+motto+'<br><br>M. '+anchor('tel:'+phone.replaceAll('-',''),phone)+'<br>E. '+anchor('mailto:'+mailbox,mailbox)+'<br>W. '+anchor(site,site)+'</div></div></body></html>';
 return {subject:copy.subject,reply_to:mailbox,text,html};
}
