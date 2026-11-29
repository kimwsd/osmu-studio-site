'use client';
import {AttributionConsent} from './attribution-consent';
import {useEffect} from 'react';
import {usePathname} from 'next/navigation';
export function SiteShell({header,footer,children,publicNavigation}:{publicNavigation:string;header:React.ReactNode;footer:React.ReactNode;children:React.ReactNode}){const path=usePathname();const admin=path.startsWith('/admin');const support=/^\/(?:about|contact|privacy|terms|pricing|tools\/[^/]+|insights\/[^/]+)\/?$/.test(path);useEffect(()=>{if(admin&&(document.getElementById('osmu-gtm')||document.getElementById('osmu-ga4')||document.getElementById('osmu-meta-pixel')))location.reload()},[admin]);return <>{!admin&&(support?<div dangerouslySetInnerHTML={{__html:publicNavigation}} />:header)}<main id="main" className={admin?'admin-main':undefined}>{children}</main>{!admin&&footer}{!admin&&<AttributionConsent/>}</>}
