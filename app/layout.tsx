import './home.css';
import './interior.css';
import './public-pages.css';
import './decision-answer.css';
import './search-first.css';
import {headers} from 'next/headers';
import type {Metadata} from 'next';
import {baseUrl,JsonLd} from '@/lib/seo';
import {graph} from '@/lib/funnel-meta';
import {SiteShell} from '@/components/site-shell';
import styles from '@/lib/shell-styles.generated.json';
export const metadata:Metadata={metadataBase:new URL(baseUrl),verification:{google:'VEpDz2ie4fMpY75s5TFRZHtoYPJySlKi-06ns_2dhik',other:{'naver-site-verification':'7a90952de38b230228d16d2761baf5529ba2ec5d','msvalidate.01':'82D0FACC8FE30E8C6014BBB0ABB91F36'}},icons:{icon:'/favicon-logo.svg'}};
export default async function Layout({children}:{children:React.ReactNode}){const path=(await headers()).get('x-osmu-page');return <html lang="ko"><head>{path==='/'?<>
  <link rel="preload" as="font" type="font/woff2" href="/funnel-media/Paperlogy-7Bold.woff2" crossOrigin="anonymous"/>
  <link rel="preload" as="font" type="font/woff2" href="/funnel-media/Paperlogy-4Regular.woff2" crossOrigin="anonymous"/>
  <style dangerouslySetInnerHTML={{__html:styles.home}}/>
 </>:<link rel="stylesheet" href={styles.href}/>}<JsonLd data={graph(path==='/',path==='/about')}/></head><body id="top"><SiteShell>{children}</SiteShell></body></html>}
