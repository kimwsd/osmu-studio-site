import {NextResponse,type NextRequest} from 'next/server';
import inventory from './lib/funnel-routes.json';
const gone=new Set(inventory.gone);
export function proxy(request:NextRequest){
 const path=request.nextUrl.pathname.replace(/\/index\.html$/,'/').replace(/\/$/,'')||'/';
 if(path==='/contact' && request.nextUrl.searchParams.get('type')==='audit'){
  const url=request.nextUrl.clone();url.pathname='/free-audit/';url.searchParams.delete('type');
  return NextResponse.redirect(url,301);
 }
 if(gone.has(path)||path.startsWith('/work/')||path.startsWith('/project/'))return new NextResponse('Gone',{status:410,headers:{'Content-Type':'text/plain; charset=utf-8','X-Robots-Tag':'noindex, nofollow'}});
 if(request.nextUrl.pathname.endsWith('/index.html')){const url=request.nextUrl.clone();url.pathname=path==='/'?'/':path+'/';return NextResponse.redirect(url,301)}
 const headers=new Headers(request.headers);headers.set('x-osmu-page',path);
 return NextResponse.next({request:{headers}});
}
export const config={matcher:['/((?!_next/|api/|images/|funnel-media/).*)']};

