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
      name:'오스무 스튜디오 서비스 비교',isPartOf:{'@id':baseUrl+'/#website'},
      mainEntity:{'@type':'ItemList',numberOfItems:directory.length,itemListElement:directory.map(({name,path},index)=>({
        '@type':'ListItem',position:index+1,name,url:baseUrl+path+'/',item:{'@id':baseUrl+path+'/#service'}
      }))}}}/>
  </section>;
}

export function ServiceScope({path}:{path:string}){
  const item=directory.find(s=>s.path===path);
  if(!item)return null;
  const url=baseUrl+path+'/';
  return <>
    <section className="fn-row" id="quote-scope"><h2>견적을 받기 전에 무엇을 정해야 할까요?</h2><div>
      <p>{item.scope}</p>
      <p><a className="fn-intake-switch" href="/pricing/">비용 산정 기준 보기</a> · <a className="fn-intake-switch" href="/services/#compare">서비스별 결과물 비교하기</a></p>
    </div></section>
    <JsonLd data={{'@context':'https://schema.org','@graph':[
      {'@type':'WebPage','@id':url+'#webpage',name:item.name,url,inLanguage:'ko-KR',
        isPartOf:{'@id':baseUrl+'/#website'},mainEntity:{'@id':url+'#service'},breadcrumb:{'@id':url+'#breadcrumb'},
        relatedLink:[baseUrl+'/pricing/',baseUrl+'/contact/',baseUrl+'/free-audit/']},
      {'@type':'Service','@id':url+'#service',name:item.name,serviceType:item.name,url,areaServed:{'@type':'Country',name:'대한민국'},
        description:item.description+' '+item.scope,provider:{'@id':baseUrl+'/#organization'},
        mainEntityOfPage:{'@id':url+'#webpage'}}
    ]}}/>
  </>;
}
