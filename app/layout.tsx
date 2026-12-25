import './home.css';
import './interior.css';
import './public-pages.css';
import './decision-answer.css';
import './search-first.css';
import './typography.css';
import './editorial.css';
import {headers} from 'next/headers';
import type {Metadata} from 'next';
import {baseUrl,JsonLd} from '@/lib/seo';
import {graph} from '@/lib/funnel-meta';
import {SiteShell} from '@/components/site-shell';
import styles from '@/lib/shell-styles.generated.json';
export const metadata:Metadata={metadataBase:new URL(baseUrl),verification:{google:'VEpDz2ie4fMpY75s5TFRZHtoYPJySlKi-06ns_2dhik',other:{'naver-site-verification':'7a90952de38b230228d16d2761baf5529ba2ec5d','msvalidate.01':'82D0FACC8FE30E8C6014BBB0ABB91F36'}},icons:{
  icon:[
    {url:'/favicon.ico?v=cobalt2',sizes:'16x16 32x32 48x48 192x192',type:'image/x-icon'},
    ...[16,32,48,192].map(size=>({url:'/favicon-logo-'+size+'.png?v=cobalt2',sizes:size+'x'+size,type:'image/png'})),
    {url:'/favicon-logo.svg?v=cobalt2',sizes:'any',type:'image/svg+xml'}
  ],
  apple:{url:'/apple-touch-icon.png?v=cobalt2',sizes:'180x180',type:'image/png'}
}};
export default async function Layout({children}:{children:React.ReactNode}){const path=(await headers()).get('x-osmu-page');return <html lang="ko"><head>{path==='/'?<>
  <link rel="preload" as="font" type="font/woff2" href="/funnel-media/osmu-subset-700.woff2" crossOrigin="anonymous"/>
  <link rel="preload" as="font" type="font/woff2" href="/funnel-media/osmu-subset-400.woff2" crossOrigin="anonymous"/>
  <style dangerouslySetInnerHTML={{__html:styles.home}}/>
 </>:<link rel="stylesheet" href={styles.href}/>}<JsonLd data={graph(path==='/',path==='/about',path)}/></head><body id="top"><SiteShell>{children}</SiteShell></body></html>}
