import {searchIntents} from '@/lib/search-intents';
import '@/app/globals.css';
import {workGuides,workGuideDate} from '@/lib/work-guides';
import {notFound} from 'next/navigation';
import {WorkArticle} from '@/components/work-page';
import {publicCase} from '@/lib/work-public';
import {baseUrl,isPublic,JsonLd} from '@/lib/seo';
import {safeMediaUrl} from '@/lib/cms-types';
import {business} from '@/lib/business';
type Props={params:Promise<{slug:string}>};
export const dynamic='force-dynamic';
export async function generateMetadata({params}:Props){
  const {slug}=await params;const row=await publicCase(slug);if(!row)notFound();
  const doc=row.document,title=doc.title+' | '+doc.sector+' 작업 사례 | '+business.name;
  const url=baseUrl+'/work/'+slug+'/';
  const guide=doc.kind==='example'&&doc.includeGuide?workGuides[slug]:undefined;
  const description=guide?guide.label+' 예시와 검수 방법, 의뢰 전 질문을 살펴보세요. '+doc.summary:doc.summary;
  const images=[safeMediaUrl(doc.cover.url)||'/osmu-logo-share-20261109.png'];
  const topic=doc.kind==='example'&&searchIntents['/work/'+slug]?.[0];
  return {title:{absolute:title},description,...(topic?{keywords:[topic]}:{}),alternates:{canonical:url},robots:{index:isPublic,follow:true,...(isPublic&&doc.kind==='example'?{googleBot:{index:true,follow:true,'max-image-preview':'large' as const}}:{})},openGraph:{type:'article',title,description,url,siteName:business.name,locale:'ko_KR',images},twitter:{card:'summary_large_image',title,description,images}};
}
export default async function Page({params}:Props){
  const row=await publicCase((await params).slug);if(!row)notFound();
  const url=baseUrl+'/work/'+row.slug+'/';
  const doc=row.document;
  const guide=doc.kind==='example'&&doc.includeGuide?workGuides[row.slug]:undefined;
  const label=doc.kind==='example'?'설계 예시':'프로젝트 사례';
  return <>
    <JsonLd data={{'@context':'https://schema.org','@type':'WebPage','@id':url+'#webpage',
      ...(guide?{hasPart:{'@id':url+'#questions'},dateModified:('published_at' in row&&typeof row.published_at==='string'&&row.published_at>workGuideDate)?row.published_at:workGuideDate}:{}),
      url,name:doc.title,description:label+' · '+doc.summary,genre:label,inLanguage:'ko-KR',
      isPartOf:{'@id':baseUrl+'/work/#webpage'},publisher:{'@id':baseUrl+'/#organization'},
      breadcrumb:{'@type':'BreadcrumbList',itemListElement:[
        {'@type':'ListItem',position:1,name:'홈',item:baseUrl+'/'},
        {'@type':'ListItem',position:2,name:'작업 사례',item:baseUrl+'/work/'},
        {'@type':'ListItem',position:3,name:doc.title,item:url}
      ]}}}/>
    <WorkArticle row={row}/>
  </>;
}
