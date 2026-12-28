import {LinkArrow} from './link-arrow';
import {serviceLabels} from '@/lib/service-labels';
import {directory} from '@/lib/service-directory';
import {baseUrl,JsonLd} from '@/lib/seo';

export function ServiceComparison(){
  const url=baseUrl+'/services/';
  return <section className="service-comparison" id="compare" aria-labelledby="comparison-title">
    <h2 id="comparison-title">무엇을 맡기고 어떤 결과물을 받을 수 있나요?</h2>
    <p>서비스 이름을 선택하면 준비할 자료와 작업 순서를 볼 수 있습니다.</p>
    <div className="service-list">
     {directory.map((item,i)=><details name="services" id={item.key} key={item.key} open={i===0}>
      <summary>
       <span className="os-display" lang="en">{serviceLabels[item.key]||item.key}</span>
       <span>{item.name}</span>
       <i aria-hidden="true"/>
      </summary>
      <div className="service-answers">
       <div><strong>해결할 문제</strong><p>{item.description}</p></div>
       <div><strong>받는 결과물</strong><p>{item.output}</p></div>
       <a href={item.path+'/'}>{item.name} 자세히 보기 <LinkArrow/></a>
      </div>
     </details>)}
    </div>
    <p>진단만 필요한지, 실제 제작과 운영까지 맡길지에 따라 견적이 달라집니다. <a href="/pricing/">비용과 의뢰 범위 확인하기</a></p>
    <JsonLd data={{'@context':'https://schema.org','@type':'CollectionPage','@id':url+'#webpage',url,
      name:'오스무스튜디오 서비스 비교',isPartOf:{'@id':baseUrl+'/#website'},
      mainEntity:{'@type':'ItemList',numberOfItems:directory.length,itemListElement:directory.map(({name,path},index)=>({
        '@type':'ListItem',position:index+1,name,url:baseUrl+path+'/',item:{'@id':baseUrl+path+'/#service'}
      }))}}}/>
  </section>;
}

const checks:Record<string,string[]> = {
  "seo": [
    "주소별 검색 진단표",
    "이전 URL이 새 글로 연결되는지 확인한 뒤, 검색엔진이 선택한 대표 주소와 실제 유입 주소를 대조합니다."
  ],
  "aeo": [
    "질문별 답변 검수표",
    "가격표와 상담 안내에서 한 질문을 골라 같은 조건과 예외가 적혀 있는지 확인합니다. 정책 승인자와 게시 담당자도 구분합니다."
  ],
  "geo": [
    "질문별 인용 기록표",
    "답변 하나를 골라 출처의 해당 문단까지 따라가 보세요. 같은 브랜드를 언급해도 다른 상품의 규격을 인용했다면 오류로 기록합니다."
  ],
  "3eo": [
    "통합 진단",
    "한 질문을 골라 검색 도착 주소, 페이지에 적힌 답, AI가 참고한 문서를 차례로 엽니다. 처음 어긋난 곳의 담당자와 수정 기한을 정합니다."
  ],
  "onpage": [
    "온페이지 검수",
    "수정한 한 주소에서 브라우저 제목, 본문 첫 제목, 대표 URL과 구조화 데이터가 같은 서비스를 설명하는지 확인합니다."
  ],
  "journey": [
    "검색 경로",
    "처음 검색한 고객이 비용과 작업 범위를 확인한 뒤 기존 입력을 반복하지 않고 문의로 이동할 수 있는지 살펴봅니다."
  ],
  "website": [
    "홈페이지 인수",
    "휴대폰에서 테스트 문의를 한 건 전송합니다. 접수 알림과 관리자 기록, 전환 기록에 한 건씩만 남아야 합니다."
  ],
  "content": [
    "콘텐츠 승인",
    "대표 원고에서 가격 조건 하나를 고르고 카드와 영상 자막에서도 대상·기간·예외가 빠지지 않았는지 대조합니다."
  ],
  "performance": [
    "광고 성과",
    "같은 기간의 광고 전환과 실제 접수 기록을 비교합니다. 중복과 테스트 문의를 뺀 뒤 유효 문의당 비용을 다시 계산합니다."
  ],
  "ax": [
    "자동화 인계",
    "같은 문의가 두 번 들어온 경우와 필수 정보가 비어 있는 경우를 테스트합니다. 중복을 막고 예외는 담당자가 회수할 수 있어야 합니다."
  ],
  "analytics": [
    "측정 검수",
    "문의 버튼을 누른 뒤 취소한 경우와 접수를 완료한 경우를 따로 재현합니다. 완료 이벤트는 두 번째에만 한 번 발생해야 합니다."
  ],
  "consulting": [
    "실행 계획",
    "가장 중요한 제안 하나를 고르고 책임자, 선행 작업, 완료 기한과 평가할 지표가 모두 적혀 있는지 확인합니다."
  ]
};

export function ServiceScope({path}:{path:string}){
  const item=directory.find(s=>s.path===path);
  if(!item)return null;
  const url=baseUrl+path+'/';
  const [label,check]=checks[item.key];
  const sheet=['seo','aeo','geo'].includes(item.key) ? '/templates/'+item.key+'-check.csv' : null;
  return <>
    <section className="fn-row" id="quote-scope"><h2>견적을 받기 전에 무엇을 정해야 할까요?</h2><div>
      <p>{item.scope}</p>
      <h3>{label} · 결과물 확인 방법</h3>
      <p>{check}</p>
      {sheet&&<p><a className="fn-button" download href={sheet}>{label} 내려받기 (CSV) ↓</a></p>}
      <p><a className="fn-intake-switch" href="/pricing/">비용 산정 기준 보기</a> · <a className="fn-intake-switch" href="/services/#compare">서비스별 결과물 비교하기</a></p>
    </div></section>
    <JsonLd data={{'@context':'https://schema.org','@graph':[
      {'@type':'WebPage','@id':url+'#webpage',description:item.description,url,inLanguage:'ko-KR',
        isPartOf:{'@id':baseUrl+'/#website'},mainEntity:{'@id':url+'#service'},breadcrumb:{'@id':url+'#breadcrumb'},
        relatedLink:[baseUrl+'/pricing/',baseUrl+'/contact/',baseUrl+'/free-audit/']},
      {'@type':'Service','@id':url+'#service',name:item.name,serviceType:item.name,url,areaServed:{'@type':'Country',name:'대한민국'},
        serviceOutput:{'@type':'Thing',name:item.output},description:item.description+' '+item.scope+' '+check,provider:{'@id':baseUrl+'/#organization'},
        mainEntityOfPage:{'@id':url+'#webpage'}}
    ]}}/>
  </>;
}
