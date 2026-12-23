import {NextResponse,type NextRequest} from 'next/server';
import inventory from './lib/funnel-routes.json';
const gone=new Set(inventory.gone);
const publicPageWithoutSlash=/^\/(?:about|cheonan|services|solutions|work|insights|pricing|process|faq|resources|tools|contact|free-audit|privacy|terms)(?:\/[a-z0-9-]+)*$/;
export function proxy(request:NextRequest){
 const path=request.nextUrl.pathname.replace(/\/index\.html$/,'/').replace(/\/$/,'')||'/';
 // The production Vercel alias must not compete with the canonical public host.
 // Keep preview deployments, admin sessions, API calls and non-GET requests intact.
 if((request.method==='GET'||request.method==='HEAD') &&
    request.headers.get('host')==='osmu-studio-site.vercel.app' &&
    !gone.has(path) &&
    (path==='/'||publicPageWithoutSlash.test(path)||['/cheonan','/cases','/privacy','/privacy/transfer','/terms'].includes(path))){
  const url=new URL('https://www.osmu-studio.com');
  url.pathname=path==='/'?'/':path+'/';
  url.search=request.nextUrl.search;
  return NextResponse.redirect(url,308);
 }
 if(path==='/contact' && request.nextUrl.searchParams.get('type')==='audit'){
  const url=request.nextUrl.clone();url.pathname='/free-audit/';url.searchParams.delete('type');
  return NextResponse.redirect(url,301);
 }
 if(gone.has(path)||path.startsWith('/project/'))return new NextResponse('Gone',{status:410,headers:{'Content-Type':'text/plain; charset=utf-8','X-Robots-Tag':'noindex, nofollow'}});
 if(request.nextUrl.pathname.endsWith('/index.html')){const url=request.nextUrl.clone();url.pathname=path==='/'?'/':path+'/';return NextResponse.redirect(url,301)}
 // Use the same trailing slash as the canonical tag and sitemap on public pages.
 const pathname=request.nextUrl.pathname;
 if((request.method==='GET'||request.method==='HEAD') && publicPageWithoutSlash.test(pathname)){
  const url=new URL(request.url);
  url.pathname=pathname+'/';
  return NextResponse.redirect(url,308);
 }
 const headers=new Headers(request.headers);headers.set('x-osmu-page',path);
 return NextResponse.next({request:{headers}});
}
export const config={matcher:['/((?!_next/|api/|images/|funnel-media/|sitemap\\.xml$|robots\\.txt$).*)']};

