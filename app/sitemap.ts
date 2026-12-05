import {baseUrl,isPublic} from '@/lib/seo';
import {articles} from '@/lib/content';
import {corePaths} from '@/lib/funnel-meta';
import {publicCases} from '@/lib/work-public';
export const dynamic='force-dynamic';
export default async function sitemap(){
  if(!isPublic)return [];
  const cases=await publicCases();
  const paths=new Set([...corePaths,...cases.map(row=>'/work/'+row.slug)]);
  return [...Array.from(paths,p=>({url:baseUrl+p+(p==='/'?'':'/')})),...articles.map(a=>({url:baseUrl+'/insights/'+a.slug+'/',lastModified:a.modified||a.date}))];
}
