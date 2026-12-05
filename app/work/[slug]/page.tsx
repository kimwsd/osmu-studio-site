import {notFound} from 'next/navigation';
import {WorkArticle} from '@/components/work-page';
import {publicCase} from '@/lib/work-public';
import {baseUrl,isPublic} from '@/lib/seo';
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
  return <WorkArticle row={row}/>;
}
