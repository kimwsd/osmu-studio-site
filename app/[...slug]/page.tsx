import {DecisionAnswer} from '@/components/decision-answer';
import '@/components/page-audit.css';
import '@/app/globals.css';
import {ReadingPaths} from '@/components/reading-paths';
import {releaseQueue,publicArticles} from '@/lib/insight-release';
import {notFound} from 'next/navigation';
import {PageContent} from '@/components/pages';
import {FunnelPage} from '@/components/funnel-pages';
import {appPaths,funnelMeta,discoveryGraph} from '@/lib/funnel-meta';
import {JsonLd,pageSchema} from '@/lib/seo';
export const dynamicParams=false;
export function generateStaticParams(){return [...appPaths,...releaseQueue().map(a=>'/insights/'+a.slug)].filter(p=>p!=='/' && p!=='/admin' && p!=='/work' && !p.startsWith('/work/')).map(p=>({slug:p.slice(1).split('/')}))}
type Props={params:Promise<{slug:string[]}>};
function checkRoute(path:string){
 if(!appPaths.includes(path)&&!publicArticles().some(a=>path==='/insights/'+a.slug))notFound();
}
export async function generateMetadata({params}:Props){const path='/'+(await params).slug.join('/');checkRoute(path);return funnelMeta(path)}
export default async function Page({params}:Props){const path='/'+(await params).slug.join('/');checkRoute(path);
 if(path.startsWith('/insights/')&&!path.startsWith('/insights/category/'))return <><JsonLd data={pageSchema(path)}/><PageContent path={path}/></>;
 if(['/privacy','/terms'].includes(path))return <PageContent path={path}/>;
 const data=discoveryGraph(path);
 const afterContent=path.startsWith('/tools/')||path.startsWith('/insights/category/')||
  ['/services/consulting','/services/onpage','/resources','/tools','/faq','/process','/about','/free-audit'].includes(path);
 return <>{data&&<JsonLd data={data}/>}<FunnelPage path={path}/>{afterContent&&<DecisionAnswer path={path}/>}<ReadingPaths path={path}/></>}
