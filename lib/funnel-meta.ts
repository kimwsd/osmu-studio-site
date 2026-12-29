import {industryFor,industries} from './industry-solutions';
import {positioning,specialties} from './specialties';
import {searchIntents} from './search-intents';
import {searchTitle,searchDescription} from './search-snippets';
import type {Metadata} from 'next';
import {publicArticles} from '@/lib/insight-release';
import {articles} from './content';
import {publishedMeta} from './published-pages';
import {offerGuides} from './offer-guides';
import {directory} from './service-directory';
import {faqs,nav,resources,toolsList} from './funnel-catalog';
import {baseUrl,isPublic,metaFor} from './seo';
import {business,officialChannels} from './business';
export const corePaths=[...new Set(['/','/cheonan',...nav.map(([url])=>String(url)),'/contact','/free-audit','/tools/roas','/tools/audit','/tools/utm-builder','/tools/checklist','/tools/share-preview',...offerGuides.map(item=>item.path),...Object.keys(publishedMeta)])];
export const appPaths=[...new Set([...corePaths,...toolsList.map(t=>'/tools/'+t[0]),'/admin','/privacy','/terms','/guides/checklist','/guides/deck',...articles.map(a=>'/insights/'+a.slug)])];
const studioDescription=business.name+'('+business.englishName+')는 충청남도 천안시 서북구 불당동에 소재한 '+positioning+'입니다. 전국 고객을 대상으로 SEO·AEO·GEO, 홈페이지·콘텐츠 제작과 광고 운영을 맡아 진료 예약, 법률 상담, 상품 구매와 기업 견적 요청을 연결합니다.';
const brandAliases=business.alternateNames;
import {studyDate,studyFor} from './solution-studies';
export function funnelMeta(path:string):Metadata{
 if(path.startsWith('/insights/') && !publishedMeta[path])return metaFor(path);
 const offer=offerGuides.find(item=>item.path===path);
 const name=searchTitle[path]||studyFor(path)?.title||(path==='/tools/roas'?'ROAS 계산기 · 광고비와 매출로 광고수익률 계산':undefined)||publishedMeta[path]?.title||offer?.title||nav.find(([p])=>p===path)?.[1]||toolsList.find(t=>path==='/tools/'+t[0])?.[1]||({'/contact':'프로젝트 문의','/free-audit':'무료 1차 진단 신청','/admin':'관리자','/privacy':'개인정보처리방침','/privacy/transfer':'처리 위탁·국외 이전 상세 안내','/terms':'이용 안내','/guides/checklist':resources.checklist.title,'/guides/deck':resources.deck.title}[path])||'오스무스튜디오';
 const title=path==='/'?business.name+' ('+business.englishName+') | '+positioning:name.replaceAll('오스무 스튜디오',business.name)+' | '+business.name;
 const description=(searchDescription[path]||studyFor(path)?.answer||(path==='/about'?studioDescription:undefined)||publishedMeta[path]?.description||offer?.guide.answer||toolsList.find(t=>path==='/tools/'+t[0])?.[2]||name).replaceAll('오스무 스튜디오',business.name);
 const url=baseUrl+path+(path==='/'?'':'/');
 const share=/^\/services\/(geo|aeo|seo)$/.test(path)?{url:'/images/research/'+path.split('/').pop()+'-share.png',width:1200,height:630,alt:name||title}:null;
 return {title:{absolute:title},description,...(searchIntents[path]?{keywords:[searchIntents[path][0],...(path==='/'?specialties.map(item=>item.name+' 마케팅 대행사'):[])]}:{}),alternates:{canonical:url},robots:{index:isPublic&&corePaths.includes(path),follow:path!=='/admin',...(isPublic&&corePaths.includes(path)?{googleBot:{index:true,follow:true,'max-image-preview':'large' as const}}:{})},openGraph:{title,description,url,locale:'ko_KR',siteName:business.name,type:'website',images:share?[share]:['/osmu-logo-share-20261109.png']},twitter:{card:'summary_large_image',title,description,...(share?{images:[share]}:{})}};
}
const sectionNames:Record<string,string>={
 '/about':'회사소개','/services':'서비스','/insights':'인사이트','/tools':'무료도구',
 '/solutions':'솔루션','/work':'작업 사례','/resources':'자료실','/faq':'자주 묻는 질문',
 '/pricing':'비용 안내','/process':'진행 과정','/contact':'문의하기','/free-audit':'무료 1차 진단 신청'
};
export function graph(isHome:boolean,isAbout=false,path:string|null=null){
 const section=path&&sectionNames[path];
 const sectionUrl=baseUrl+(path||'')+'/';
 const id=baseUrl+'/#organization';
 return {'@context':'https://schema.org','@graph':[
 {'@type':isHome?['Organization','LocalBusiness']:'LocalBusiness','@id':id,
 name:isHome?business.englishName:business.name,
 alternateName:isHome?[business.name,...brandAliases.filter(name=>name!==business.englishName)]:brandAliases,
 description:studioDescription,url:isHome?baseUrl:baseUrl+'/',email:business.email,identifier:{'@type':'PropertyValue',propertyID:'사업자등록번호',value:business.registration},
 priceRange:'업종과 작업 범위에 따라 별도 견적',
 contactPoint:{'@type':'ContactPoint',contactType:'프로젝트 상담 및 견적 문의',email:business.email,url:officialChannels.kakao+'/chat',availableLanguage:'ko'},
 logo:{'@type':'ImageObject','@id':baseUrl+'/#logo',url:baseUrl+'/osmu-logo-square-20261109.png',width:512,height:512},image:baseUrl+'/osmu-logo-share-20261109.png',sameAs:[officialChannels.instagram,officialChannels.threads,officialChannels.naver,officialChannels.place],areaServed:{'@type':'Country',name:'대한민국'},
 address:{'@type':'PostalAddress',streetAddress:business.streetAddress,addressLocality:business.addressLocality,addressRegion:business.addressRegion,postalCode:business.postalCode,addressCountry:business.addressCountry},mainEntityOfPage:{'@id':baseUrl+'/about/#webpage'},
 knowsAbout:[...specialties.map(item=>item.name+' 마케팅'),'AEO','GEO','SEO','On-page Optimization','Customer Search Journey Optimization','Conversion-Focused Web Development','Performance Marketing','Content Production','AX Automation'],
 hasOfferCatalog:{'@type':'OfferCatalog',name:'서비스',itemListElement:directory.map(({path,name})=>({'@type':'Offer',url:baseUrl+path+'/',itemOffered:{'@type':'Service','@id':baseUrl+path+'/#service',name,url:baseUrl+path+'/'}}))}},
 {'@type':'WebSite','@id':baseUrl+'/#website',name:business.name,alternateName:brandAliases,url:baseUrl+'/',inLanguage:'ko-KR',publisher:{'@id':id}},
 ...(isAbout?[{'@type':'AboutPage','@id':baseUrl+'/about/#webpage',url:baseUrl+'/about/',name:business.name+' 회사 소개',description:studioDescription,dateModified:'2026-12-23',inLanguage:'ko-KR',mainEntity:{'@id':id},isPartOf:{'@id':baseUrl+'/#website'}}]:[]),
 ...(section?[{'@type':'BreadcrumbList','@id':sectionUrl+'#breadcrumb',itemListElement:[
  {'@type':'ListItem',position:1,name:'홈',item:baseUrl+'/'},
  {'@type':'ListItem',position:2,name:section,item:sectionUrl}
 ]}]:[]),
 ...(isHome?[{'@type':'WebPage','@id':baseUrl+'/#webpage',url:baseUrl+'/',name:business.name+' ('+business.englishName+') | '+positioning,description:searchDescription['/'],inLanguage:'ko-KR',isPartOf:{'@id':baseUrl+'/#website'},about:{'@id':id},publisher:{'@id':id},hasPart:{'@id':baseUrl+'/#faq'}},
 {'@type':'FAQPage','@id':baseUrl+'/#faq',inLanguage:'ko-KR',isPartOf:{'@id':baseUrl+'/#webpage'},mainEntity:faqs.map(([name,text])=>({'@type':'Question',name,acceptedAnswer:{'@type':'Answer',text}}))}]:[])]};
}

export function discoveryGraph(path:string) {
 if(!corePaths.includes(path)||path==='/about'||path==='/faq'||path==='/services')return null;
 const key=industryFor(path);
 const industry=key&&industries[key];
 const metadata=funnelMeta(path);
 const title=metadata.title;
 if(!title||typeof title==='string'||!('absolute' in title)||!title.absolute)return null;
 const suffix=' | '+business.name;
 const name=title.absolute.endsWith(suffix)?title.absolute.slice(0,-suffix.length):title.absolute;
 const url=baseUrl+path+'/';
 const category=path.startsWith('/insights/category/');
 const collection=category||['/insights','/solutions','/tools','/resources'].includes(path);
 const existingPage=path==='/services'||path.startsWith('/services/');
 const parent=path==='/cheonan'?['오스무스튜디오 소개','/about/']:path.startsWith('/solutions/')?['솔루션','/solutions/']:category?['인사이트','/insights/']:path.startsWith('/tools/')?['무료 진단 도구','/tools/']:path.startsWith('/services/')?['서비스','/services/']:null;
 const categoryName=category?publishedMeta[path]?.title.replace(/ 인사이트$/,''):null;
 const listed=path==='/insights'||category?publicArticles().filter(a=>!category||a.category===categoryName):[];
 const crumbs=parent?[['홈','/'],parent,[name,path+'/']]:[];
 return {'@context':'https://schema.org','@graph':[
  ...(!existingPage?[{'@type':collection?'CollectionPage':path==='/contact'?'ContactPage':'WebPage','@id':url+'#webpage',url,name,description:metadata.description,inLanguage:'ko-KR',isPartOf:{'@id':baseUrl+'/#website'},publisher:{'@id':baseUrl+'/#organization'},...(searchIntents[path]?{keywords:searchIntents[path][0]}:{}),...(path==='/cheonan'||path==='/contact'?{about:{'@id':baseUrl+'/#organization'},dateModified:'2026-12-23'}:{}),...(industry||path==='/solutions/brand-check'?{mainEntity:{'@id':url+'#service'}}:{}),...(studyFor(path)?{dateModified:studyDate,mainEntity:{'@id':url+'#service'}}:{}),...(listed.length?{mainEntity:{'@type':'ItemList',numberOfItems:listed.length,itemListElement:listed.map((a,i)=>({'@type':'ListItem',position:i+1,url:baseUrl+'/insights/'+a.slug+'/',name:a.title}))}}:{}),...(parent?{breadcrumb:{'@id':url+'#breadcrumb'}}:{})}]:[]),
  ...(path==='/solutions/brand-check'?[{'@type':'Service','@id':url+'#service',url,name:'홈페이지 GEO 진단',description:metadata.description,provider:{'@id':baseUrl+'/#organization'},mainEntityOfPage:{'@id':url+'#webpage'}}]:[]),
  ...(industry?[
    {'@type':'Service','@id':url+'#service',url,name,description:industry.description,provider:{'@id':baseUrl+'/#organization'},mainEntityOfPage:{'@id':url+'#webpage'}},
    {'@type':'FAQPage','@id':url+'#faq',inLanguage:'ko-KR',isPartOf:{'@id':url+'#webpage'},mainEntity:industry.faq.map(([question,text])=>({'@type':'Question',name:question,acceptedAnswer:{'@type':'Answer',text}}))}
  ]:[]),
  ...(parent?[{'@type':'BreadcrumbList','@id':url+'#breadcrumb',itemListElement:crumbs.map(([name,href],i)=>({'@type':'ListItem',position:i+1,name,item:baseUrl+href}))}]:[])
 ]};
}
