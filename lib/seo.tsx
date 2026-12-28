import {searchIntents} from './search-intents';
import {publicArticles} from '@/lib/insight-release';
import type {Article} from './content';
import {articleExample,exampleUrl} from './editorial/insight-examples';
import {insightCover,insightThumb} from './insight-cards';
import {safeMediaUrl} from './cms-types';
import {mediaDimensions} from './media-dimensions';
import sizes from './insight-image-sizes.json';
import {articleDescription} from './search-snippets';
import {directory} from './service-directory';
import {business} from './business';
const brand={name:business.name,alternateName:business.alternateNames};
import studioRelease from './studio-release.json';
import {pageLastModified} from './page-updates';
import {solutionDetails} from './solution-details';
import type {Metadata} from 'next';
import {services,solutions,categories} from './content';
const configuredOrigin=(process.env.NEXT_PUBLIC_SITE_URL||'http://127.0.0.1:3001').replace(/\/$/,'');
export const baseUrl=/^https?:\/\/(?:www\.)?osmu-studio\.com$/i.test(configuredOrigin)
 ? 'https://www.osmu-studio.com' : configuredOrigin;
export const isPublic=process.env.SITE_PUBLIC==='true'&&!!process.env.NEXT_PUBLIC_SITE_URL;
export function JsonLd({data}:{data:unknown}){return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(data).replace(/</g,'\\u003c')}}/>}
const labels:Record<string,[string,string]>={'/tools':['3EO Desk · 무료 마케팅 도구','웹사이트 자가 점검, 서비스 찾기, UTM 링크 생성과 검색·공유 미리보기. 로그인 없이 다음 실행을 준비하세요.'],'/tools/utm-builder':['UTM 링크 만들기','채널·매체·캠페인을 구분하는 UTM 링크를 브라우저에서 만들고 복사하세요.'],'/tools/share-preview':['검색·공유 미리보기','제목·요약·대표 이미지로 검색 결과와 링크 공유의 구성 예시를 확인하세요.'],'/':['오스무스튜디오 | SEO·AEO·GEO 마케팅 · 3EO',"검색과 AI 답변에서 발견되는 브랜드를 설계하는 오스무스튜디오(OSMU STUDIO). SEO·AEO·GEO 통합 최적화부터 마케팅 컨설팅, 웹사이트 구축, 콘텐츠 제작·발행, 퍼포먼스 마케팅, 데이터 측정·분석까지 함께합니다."],'/about':['OSMU STUDIO 회사 소개','OSMU STUDIO는 AI 기반 데이터 분석으로 고객 검색 여정, 홈페이지·콘텐츠 제작, 3EO, 퍼포먼스 마케팅, AX 구축을 연결합니다. 업무 범위와 진행 방식, 회사 정보와 상담 경로를 안내합니다.'],'/services':['마케팅 서비스 · Services','SEO·AEO·GEO를 통합한 3EO 검색 최적화, 마케팅 컨설팅, 웹사이트·콘텐츠·퍼포먼스·데이터 서비스의 범위와 결과물을 비교하세요.'],'/solutions':['마케팅 솔루션 · Solutions','B2B SaaS, 제조, IT·Tech, 전문 서비스, 커머스, 지역 비즈니스와 소셜 임팩트. 업종별 문제·실행 범위·산출물·측정 기준을 확인하세요.'],'/insights':['인사이트 · Insights','검색·AI·웹사이트·콘텐츠·데이터에 관한 3EO 실무 인사이트.'],'/contact':['프로젝트 상담','현재 고민과 목표를 바탕으로 필요한 서비스 범위와 진행 방식을 정리합니다.'],'/process':['검색 여정 분석과 3EO 진행 방식','변호사·세무사·법무사·의원을 포함한 업종별 검색 질문과 고객 여정을 분석해 웹사이트·콘텐츠·측정으로 연결합니다. 질문 지도, 콘텐츠 설계와 진단·구축·월간 운영의 결과물을 확인하세요.'],'/resources':['자료실 · Resources','서비스 찾기와 웹사이트 점검, 마케팅 실무 가이드.'],'/pricing':['비용·일정 안내','페이지·콘텐츠·연동 범위 등 견적과 일정을 결정하는 기준.'],'/cases':['프로젝트 기록 · 웹사이트 구축 사례','OSMU STUDIO 자사 홈페이지 구축 사례. SEO·AEO·GEO를 고려한 기획, 개발, 콘텐츠와 측정의 작업 범위 및 완성한 결과물을 소개합니다.'],'/faq':['자주 묻는 질문','3EO 서비스와 일정, 준비 자료, 검색·AI 노출에 관한 질문과 답변.'],'/privacy':['개인정보처리방침','오스무스튜디오의 상담 입력, 이메일 문의, 호스팅 기록과 개인정보 관련 권리 요청 방법을 안내합니다.'],'/terms':['사이트 이용 안내','3EO 공개 정보, 상담 접수, 관리자 편집 미리보기와 무료 도구의 이용 범위를 안내합니다.'],'/admin':['콘텐츠 관리자','인사이트 편집·미디어·UTM·측정 연결을 관리하는 3EO 워크스페이스.'],'/tools/checklist':['웹사이트 자가 점검','웹사이트 내용과 구조·문의 흐름을 살펴보는 8가지 기본 질문.'],'/tools/plan-finder':['서비스 찾기','현재 고민을 바탕으로 필요한 3EO 서비스를 찾아보세요.']};
// One source for the visible byline, social preview and linked article entities.
export function insightDetails(a:Article){
 const url=baseUrl+'/insights/'+a.slug+'/';
 const cover=insightCover(a.slug,a.cover);
 const social=(a.ogImage!==a.cover && safeMediaUrl(a.ogImage||''))||cover;
 const authorName=a.author||business.englishName;
 const isStudioAuthor=/^(?:OSMU STUDIO(?:\s*·\s*3EO)?|오스무\s*스튜디오)$/i.test(authorName);
 const author=isStudioAuthor?business.name:authorName;
 const published=new Date(a.date).toISOString(),modified=new Date(a.modified||a.date).toISOString();
 const minutes=a.read.match(/^(\d+)\s*분$/)?.[1];
 const topic=searchIntents['/insights/'+a.slug]?.[0];
 const tags=Array.from(new Set([...(topic?[topic]:[]),...a.category.split(' · '),...(a.title.match(/\b(?:SEO|AEO|GEO|GA4|AI|UX|UTM|B2B|RFQ)\b/gi)||[])]));
 function imageInfo(src:string){
  const img=new URL(src,baseUrl);
  const size=src===cover?{width:1200,height:675}:src.startsWith('/')?sizes[src as keyof typeof sizes]:undefined;
  const extension=img.pathname.split('.').pop()?.toLowerCase()||'';
  const type=({png:'image/png',jpg:'image/jpeg',jpeg:'image/jpeg',webp:'image/webp',avif:'image/avif'} as Record<string,string>)[extension];
  return {url:img.href,alt:a.title,...size,...(type?{type}:{}),...(img.protocol==='https:'?{secureUrl:img.href}:{})};
 }
 const {url:src,alt,width,height,type}=imageInfo(cover);
 const primary={'@type':'ImageObject','@id':url+'#primaryimage',url:src,contentUrl:src,width,height,encodingFormat:type,caption:alt,inLanguage:'ko-KR'};
 return {url,cover,primary,social:imageInfo(social),author,isStudioAuthor,published,modified,minutes,tags};
}

export function insightSchema(a:Article){
 const {url,primary,author,isStudioAuthor,published,modified,minutes,tags}=insightDetails(a);
 const example=articleExample(a);
 const figures=(a.blocks??[]).flatMap(b=>{
  if(b.type!=='image')return [];
  const src=safeMediaUrl(b.url||'');
  if(!src||!src.startsWith('/images/'))return [];
  return [{'@type':'ImageObject',contentUrl:new URL(src,baseUrl).href,caption:b.alt||b.caption||'본문 자료',inLanguage:'ko-KR',...mediaDimensions(src)}];
 });
 const media=[...figures,...(example&&(!a.blocks||(example.after&&a.blocks.some(b=>b.id===example.after)))?[{'@type':'ImageObject',contentUrl:baseUrl+exampleUrl(a.slug),caption:example.caption,inLanguage:'ko-KR'}]:[])];
 const page={'@id':url+'#webpage'};
 return {
  '@context':'https://schema.org','@type':'BlogPosting','@id':url+'#article',
  url,name:a.title,headline:a.title,description:a.summary,inLanguage:'ko-KR',
  datePublished:published,dateModified:modified,articleSection:a.category,keywords:tags,
  ...(minutes?{timeRequired:'PT'+minutes+'M'}:{}),
  author:{'@type':'Organization',name:author,...(isStudioAuthor?{'@id':baseUrl+'/#organization',url:baseUrl+'/'}:{})},
  publisher:{'@type':'Organization','@id':baseUrl+'/#organization',...brand,url:baseUrl+'/',logo:{'@id':baseUrl+'/#logo'}},
  isPartOf:page,mainEntityOfPage:page,image:primary,thumbnailUrl:baseUrl+insightThumb(a.slug,a.cover),
  ...(media.length?{associatedMedia:media}:{}),
  citation:[...new Set(a.sources.map(x=>new URL(x.url,baseUrl).href))]
 };
}

// Preserve subsequent editorial title changes in the CMS.
const insightPreviews:Record<string,[string,string,string]>={
 '/insights/seo-aeo-geo-difference':['SEO·AEO·GEO 차이와 우리 사이트의 개선 순서','AEO 마케팅이란? SEO·GEO와 다른 점과 답변 수정 예시','배송비와 설치비를 묻는 고객의 질문으로 SEO·AEO·GEO의 차이를 설명합니다. 검색 노출, 답변 수정 전후와 AI 추천 출처를 비교하고 우리 사이트에서 어디부터 고칠지 확인하세요.'],
 '/insights/ai-citation-measurement':['AI 검색 인용 확인 방법 | 언급·추천·공식 링크 구분','GEO 마케팅 성과 측정법 · AI 브랜드 언급·추천·인용 비교','AI 답변에 브랜드가 등장해도 홈페이지 링크가 없을 수 있습니다. 질문과 출처 URL을 나누어 기록하고 정상 응답 수를 기준으로 공식 홈페이지 인용률을 계산하는 방법을 확인하세요.'],
 '/insights/seo-indexing-versus-ranking':['사이트맵을 제출했는데 검색에 안 나올 때 | 색인 점검','SEO 마케팅 · 색인됐는데 검색 유입이 없는 이유','사이트맵 제출, 색인과 검색 노출은 각각 다른 단계입니다. 네이버에는 보이는데 구글에서 찾기 어려운 페이지의 수집 상태와 대표 URL을 대조하고 검색 클릭과 실제 접수를 구분해 보세요.']
};
export function metaFor(path:string):Metadata{
 const parts=path.split('/').filter(Boolean);let [title,description]=labels[path]||['3EO','3EO 마케팅'];
 if(parts[0]==='services'&&parts[1]){const s=services.find(s=>s.slug===parts[1]);if(s){title=s.name;description=s.intro}}
 if(parts[0]==='solutions'&&parts[1]){const s=solutions.find(s=>s.slug===parts[1]);if(s){title=s.name+' 마케팅 솔루션';description=solutionDetails[s.slug].answer}}
 const article=parts[0]==='insights'?publicArticles().find(a=>a.slug===parts[1]):undefined;
 if(article){title=article.seoTitle||article.title;description=articleDescription(path,article.seoDescription||article.summary)}
 const preview=insightPreviews[path];
 if(preview&&preview[0]===title){title=preview[1];description=preview[2]}
 if(parts[0]==='insights'&&parts[1]==='category'){const i=['seo','aeo-geo','website','content','performance','analytics'].indexOf(parts[2]);title=categories[i+1]+' 인사이트';description=title+'에 관한 3EO 실무 가이드.'}
 title=title.replaceAll('오스무 스튜디오',business.name);
 description=description.replaceAll('오스무 스튜디오',business.name);
 const detail=article&&insightDetails(article);
 const images=detail?[detail.social]:[{url:'/osmu-logo-share-20261109.png',width:1200,height:630,alt:'OSMU STUDIO 로고'}];
 const hiddenFromSearch=studioRelease.utilities.includes(path+'/');
 const url=path==='/'?'/':path+'/';
 return {
  ...(article&&detail?{
   authors:[{name:detail.author}],publisher:brand.name,keywords:detail.tags,
   other:{'twitter:label1':'작성자','twitter:data1':detail.author,
    'twitter:label2':'읽는 시간','twitter:data2':article.read}
  }:{}),
  title:{absolute:path==='/'||title.includes(business.name)?title:title+' | '+business.name},description,alternates:{canonical:url},robots:{index:isPublic&&path!=='/admin'&&!hiddenFromSearch,follow:isPublic&&path!=='/admin',...(isPublic&&path!=='/admin'&&!hiddenFromSearch?{googleBot:{index:true,follow:true,'max-image-preview':'large' as const,'max-snippet':-1,'max-video-preview':-1}}:{})},openGraph:{title,description,url,locale:'ko_KR',siteName:business.name,...(article&&detail?{type:'article',publishedTime:detail.published,modifiedTime:detail.modified,authors:[detail.author],section:article.category,tags:detail.tags}:{type:'website'}),images},twitter:{card:'summary_large_image',title,description,images:detail?[{url:detail.social.url,alt:detail.social.alt}]:['/osmu-logo-share-20261109.png']}};
}

export function pageSchema(path:string){
 const meta=metaFor(path);
 const article=path.startsWith('/insights/')?publicArticles().find(a=>path==='/insights/'+a.slug):undefined;
 const detail=article&&insightDetails(article);
 const service=article&&directory.find(s=>s.key===article.service);
 const title=typeof meta.title==='object'&&meta.title&&'absolute' in meta.title?meta.title.absolute:'3EO';
 return {'@context':'https://schema.org','@type':path==='/about'?'AboutPage':['/insights','/services','/solutions','/resources','/cases'].includes(path)||path.includes('/category/')?'CollectionPage':'WebPage','@id':baseUrl+(path==='/'?'/':path+'/')+'#webpage',url:baseUrl+(path==='/'?'/':path+'/'),name:title,description:meta.description,...(pageLastModified(path)?{dateModified:pageLastModified(path)}:{}),...(detail?{datePublished:detail.published,dateModified:detail.modified,primaryImageOfPage:{'@id':detail.primary['@id']},breadcrumb:{'@id':detail.url+'#breadcrumb'},publisher:{'@id':baseUrl+'/#organization'},relatedLink:[baseUrl+(service?.path||'/services')+'/',baseUrl+'/free-audit/'],mainEntity:{'@id':baseUrl+path+'/#article'}}:path.startsWith('/insights/')?{}:{image:baseUrl+'/osmu-logo-square-20261109.png',primaryImageOfPage:{'@type':'ImageObject',url:baseUrl+'/osmu-logo-square-20261109.png',width:512,height:512}}),inLanguage:'ko-KR',...(path==='/about'?{about:{'@id':baseUrl+'/#organization'},mainEntity:{'@id':baseUrl+'/#organization'}}:{}),isPartOf:{'@type':'WebSite','@id':baseUrl+'/#website',...brand,url:baseUrl+'/',publisher:{'@id':baseUrl+'/#organization'}}};
}
