import {notFound} from 'next/navigation';
import {WorkArticle} from '@/components/work-page';
import {publicCase} from '@/lib/work-public';
import {baseUrl,isPublic,JsonLd} from '@/lib/seo';
import {safeMediaUrl} from '@/lib/cms-types';
type Props={params:Promise<{slug:string}>};
export const dynamic='force-dynamic';
export async function generateMetadata({params}:Props){
  const {slug}=await params;const row=await publicCase(slug);if(!row)notFound();
  const doc=row.document,title=doc.title+' | '+doc.sector+' 작업 사례 | 오스무스튜디오';
  const url=baseUrl+'/work/'+slug+'/';
  const images=[safeMediaUrl(doc.cover.url)||'/osmu-logo-share-20261109.png'];
  return {title:{absolute:title},description:doc.summary,alternates:{canonical:url},robots:{index:isPublic,follow:true},openGraph:{type:'article',title,description:doc.summary,url,images},twitter:{card:'summary_large_image',title,description:doc.summary,images}};
}
export default async function Page({params}:Props){
  const row=await publicCase((await params).slug);if(!row)notFound();
  const url=baseUrl+'/work/'+row.slug+'/';
  const doc=row.document;
  const label=doc.kind==='example'?'가상 설계 사례':'프로젝트 사례';
  return <>
    <JsonLd data={{'@context':'https://schema.org','@type':'WebPage','@id':url+'#webpage',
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
