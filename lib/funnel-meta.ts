import type {Metadata} from 'next';
import {articles} from './content';
import {publishedMeta} from './published-pages';
import {offerGuides} from './offer-guides';
import {directory} from './service-directory';
import {faqs,nav,resources,toolsList} from './funnel-catalog';
import {baseUrl,isPublic,metaFor} from './seo';
import {business,officialChannels} from './business';
export const corePaths=[...new Set(['/',...nav.map(([url])=>String(url)),'/contact','/free-audit','/tools/roas','/tools/audit','/tools/utm-builder','/tools/checklist','/tools/share-preview',...offerGuides.map(item=>item.path),...Object.keys(publishedMeta)])];
export const appPaths=[...new Set([...corePaths,...toolsList.map(t=>'/tools/'+t[0]),'/admin','/privacy','/terms','/guides/checklist','/guides/deck',...articles.map(a=>'/insights/'+a.slug)])];
const studioDescription='오스무 스튜디오(OSMU STUDIO)는 충남 천안에 기반을 둔 마케팅 스튜디오입니다. SEO·AEO·GEO 검색 최적화, 홈페이지·콘텐츠 제작, 광고 운영과 업무 자동화를 제공합니다.';
const brandAliases=[business.englishName,'오스무스튜디오'];
const desc:Record<string,string>={
 '/tools/audit':'공개 URL로 제목, 설명, 대표 주소와 H1을 확인하세요. 천안 가구 제작소 예시로 지도와 홈페이지 검색 노출을 구분하고 구글과 네이버의 색인 확인 방법을 알아봅니다.',
 '/tools/utm-builder':'캠페인 URL에 utm_source, utm_medium, utm_campaign을 붙여 광고와 뉴스레터 유입을 구분하세요. 입력 예시와 GA4 확인 방법을 제공합니다.',
 '/tools/share-preview':'제목, 설명, 이미지 주소를 입력해 검색 결과와 SNS 공유 카드 예시를 확인하고 실제 표시가 다를 때 점검할 항목을 알아보세요.',
 '/tools/checklist':'고객이 홈페이지에서 제공 서비스와 문의 방법을 찾을 수 있는지 8개 질문으로 점검하고 먼저 고칠 부분을 정하세요.',
 '/':'천안에 있는 오스무 스튜디오는 전국 기업의 구글·네이버 검색 노출과 AI 답변을 점검합니다. 홈페이지 SEO·GEO 진단부터 고객 질문에 맞춘 콘텐츠와 AX 업무 자동화까지 필요한 서비스를 살펴보세요.',
 '/services':'검색·홈페이지·콘텐츠·광고·측정·업무 자동화 중 우리 고객이 멈추는 단계에 맞춰 의뢰할 일과 받을 결과물을 확인하세요.',
 '/pricing':'5영업일 정액 진단, 전환형 홈페이지 구축, 광고·콘텐츠·AX 월 운영의 산출물과 비용 안내입니다.',
 '/cases':'자사 사이트 실측 기록과 B2B SaaS·전문 서비스·커머스의 고객검색여정별 표준 설계를 살펴보세요.',
 '/tools/roas':'같은 기간의 광고비와 광고 기여 매출을 입력해 매체별 ROAS를 비교하세요. 계산 공식과 손익분기 ROAS의 차이도 확인할 수 있습니다.',
 '/tools':'공개 웹페이지의 온페이지 구조를 점검하고 광고 수익률과 캠페인 링크를 확인하세요.',
 '/insights':'검색·AI 노출, 콘텐츠, 광고와 실제 문의 측정을 다룬 오스무스튜디오의 실무 인사이트입니다.',
 '/contact':'프로젝트 내용과 희망 일정을 보내주시면 진행 범위와 견적에 필요한 사항을 안내합니다.',
 '/free-audit':'지역·검색어별 경쟁사 노출과 ChatGPT·Gemini의 인용 출처를 비교하고, 홈페이지에서 문의가 막히는 지점과 우선 개선안을 무료로 안내합니다.'};
import {studyDate,studyFor} from './solution-studies';
export function funnelMeta(path:string):Metadata{
 if(path.startsWith('/insights/') && !publishedMeta[path])return metaFor(path);
 const offer=offerGuides.find(item=>item.path===path);
 const searchTitle:Record<string,string>={
 '/services':'SEO·AI 검색·웹사이트 제작·광고 운영 서비스 비교',
 '/resources':'마케팅 실무 자료실 · 검색 진단과 광고 성과 가이드',
 '/insights/category/aeo-geo':'AEO·GEO 가이드 · AI 인용 확인과 브랜드 노출 사례',
 '/insights/category/analytics':'GA4 데이터 분석 · 유입과 실제 문의 추적 가이드',
 '/insights/category/content':'콘텐츠 기획 · 고객 질문과 서비스 페이지 작성법',
 '/tools/audit':'홈페이지 SEO 무료 진단기 · 구글·네이버 검색 점검','/tools/utm-builder':'UTM 링크 만들기 · GA4 캠페인 URL 빌더','/tools/checklist':'홈페이지 자가 점검 체크리스트 8가지','/tools/share-preview':'검색 결과와 SNS 공유 미리보기 · 제목과 OG 이미지','/insights':'SEO·AEO·GEO와 광고 성과 분석 인사이트','/tools':'무료 SEO 진단기·UTM 빌더·광고 계산기'};
 const name=studyFor(path)?.title||searchTitle[path]||(path==='/tools/roas'?'ROAS 계산기 · 광고비와 매출로 광고수익률 계산':undefined)||(path==='/about'?'천안 마케팅 스튜디오 · 회사 소개':undefined)||publishedMeta[path]?.title||offer?.title||nav.find(([p])=>p===path)?.[1]||toolsList.find(t=>path==='/tools/'+t[0])?.[1]||({'/contact':'프로젝트 문의','/free-audit':'무료 1차 진단 신청','/admin':'관리자','/privacy':'개인정보처리방침','/privacy/transfer':'처리 위탁·국외 이전 상세 안내','/terms':'이용 안내','/guides/checklist':resources.checklist.title,'/guides/deck':resources.deck.title}[path])||'오스무스튜디오';
 const title=path==='/'?'오스무 스튜디오 (OSMU STUDIO) | 천안 기반 SEO·AEO·GEO 대행사':name+' | 오스무스튜디오';
 const description=studyFor(path)?.answer||(path==='/about'?studioDescription:undefined)||publishedMeta[path]?.description||offer?.guide.answer||desc[path]||toolsList.find(t=>path==='/tools/'+t[0])?.[2]||name;
 const url=baseUrl+path+(path==='/'?'':'/');
 return {title:{absolute:title},description,alternates:{canonical:url},robots:{index:isPublic&&corePaths.includes(path),follow:path!=='/admin'},openGraph:{title,description,url,locale:'ko_KR',siteName:business.name,type:'website',images:['/osmu-logo-share-20261109.png']},twitter:{card:'summary_large_image',title,description}};
}
export function graph(isHome:boolean,isAbout=false){
 const id=baseUrl+'/#organization';
 return {'@context':'https://schema.org','@graph':[
 {'@type':['ProfessionalService','Organization'],'@id':id,name:business.name,alternateName:brandAliases,description:studioDescription,url:baseUrl+'/',email:business.email,logo:baseUrl+'/logo.svg',sameAs:[officialChannels.kakao,officialChannels.naver,officialChannels.instagram,officialChannels.tistory],areaServed:{'@type':'Country',name:'대한민국'},
 address:{'@type':'PostalAddress',streetAddress:business.address.replace(/^천안시 /,''),addressLocality:'천안시',addressRegion:'충청남도',addressCountry:'KR'},mainEntityOfPage:{'@id':baseUrl+'/about/#webpage'},
 knowsAbout:['AEO','GEO','SEO','On-page Optimization','Customer Search Journey Optimization','Conversion-Focused Web Development','Performance Marketing','Content Production','AX Automation'],
 hasOfferCatalog:{'@type':'OfferCatalog',name:'서비스',itemListElement:directory.map(({path,name})=>({'@type':'Offer',url:baseUrl+path+'/',itemOffered:{'@type':'Service','@id':baseUrl+path+'/#service',name,url:baseUrl+path+'/'}}))}},
 {'@type':'WebSite','@id':baseUrl+'/#website',name:business.name,alternateName:brandAliases,url:baseUrl+'/',inLanguage:'ko-KR',publisher:{'@id':id}},
 ...(isAbout?[{'@type':'AboutPage','@id':baseUrl+'/about/#webpage',url:baseUrl+'/about/',name:'오스무 스튜디오 회사 소개',description:studioDescription,inLanguage:'ko-KR',mainEntity:{'@id':id},isPartOf:{'@id':baseUrl+'/#website'}}]:[]),
 ...(isHome?[{'@type':'FAQPage','@id':baseUrl+'/#faq',mainEntity:faqs.map(([name,text])=>({'@type':'Question',name,acceptedAnswer:{'@type':'Answer',text}}))}]:[])]};
}

export function discoveryGraph(path:string) {
 if(!corePaths.includes(path)||path==='/about'||path==='/faq'||path==='/services')return null;
 const metadata=funnelMeta(path);
 const title=metadata.title;
 if(!title||typeof title==='string'||!('absolute' in title)||!title.absolute)return null;
 const name=title.absolute.replace(/ \| 오스무스튜디오$/,'');
 const url=baseUrl+path+'/';
 const category=path.startsWith('/insights/category/');
 const collection=category||['/insights','/solutions','/tools','/resources'].includes(path);
 const existingPage=path==='/services'||path.startsWith('/services/');
 const parent=path.startsWith('/solutions/')?['솔루션','/solutions/']:category?['인사이트','/insights/']:path.startsWith('/tools/')?['무료 진단 도구','/tools/']:path.startsWith('/services/')?['서비스','/services/']:null;
 const categoryName=category?publishedMeta[path]?.title.replace(/ 인사이트$/,''):null;
 const listed=path==='/insights'||category?articles.filter(a=>!category||a.category===categoryName):[];
 const crumbs=parent?[['홈','/'],parent,[name,path+'/']]:[];
 return {'@context':'https://schema.org','@graph':[
  ...(!existingPage?[{'@type':collection?'CollectionPage':path==='/contact'?'ContactPage':'WebPage','@id':url+'#webpage',url,name,description:metadata.description,inLanguage:'ko-KR',isPartOf:{'@id':baseUrl+'/#website'},publisher:{'@id':baseUrl+'/#organization'},...(path==='/solutions/brand-check'?{mainEntity:{'@id':url+'#service'}}:{}),...(studyFor(path)?{dateModified:studyDate,mainEntity:{'@id':url+'#service'}}:{}),...(listed.length?{mainEntity:{'@type':'ItemList',numberOfItems:listed.length,itemListElement:listed.map((a,i)=>({'@type':'ListItem',position:i+1,url:baseUrl+'/insights/'+a.slug+'/',name:a.title}))}}:{}),...(parent?{breadcrumb:{'@id':url+'#breadcrumb'}}:{})}]:[]),
  ...(path==='/solutions/brand-check'?[{'@type':'Service','@id':url+'#service',url,name:'홈페이지 GEO 진단',description:metadata.description,provider:{'@id':baseUrl+'/#organization'},mainEntityOfPage:{'@id':url+'#webpage'}}]:[]),
  ...(parent?[{'@type':'BreadcrumbList','@id':url+'#breadcrumb',itemListElement:crumbs.map(([name,href],i)=>({'@type':'ListItem',position:i+1,name,item:baseUrl+href}))}]:[])
 ]};
}
