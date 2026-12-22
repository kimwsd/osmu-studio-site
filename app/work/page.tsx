import '@/app/globals.css';
import {baseUrl,JsonLd} from '@/lib/seo';
import {publicCases} from '@/lib/work-public';
import {WorkIndex} from '@/components/work-page';
import {funnelMeta} from '@/lib/funnel-meta';
export const dynamic='force-dynamic';
export const metadata=funnelMeta('/work');
export default async function Page(){
 const rows=await publicCases();
 const url=baseUrl+'/work/';
 return <>
  <JsonLd data={{'@context':'https://schema.org','@type':'CollectionPage','@id':url+'#webpage',
    url,name:'작업 사례',isPartOf:{'@id':baseUrl+'/#website'},
    mainEntity:{'@type':'ItemList',numberOfItems:rows.length,itemListElement:rows.map(({slug,document:doc},i)=>({
      '@type':'ListItem',position:i+1,url:url+slug+'/',name:(doc.kind==='example'?'업종별 예시 · ':'프로젝트 사례 · ')+doc.title
    }))}}}/>
  <WorkIndex rows={rows}/>
 </>;
}
