import {releaseQueue} from '@/lib/insight-release';
import art from '@/lib/release-art.generated.json';
export const dynamic='force-dynamic';
export async function GET(_req:Request,{params}:{params:Promise<{file:string}>}){
 const {file}=await params;
 const found=releaseQueue().find(a=>file===a.slug+'.webp'||file===a.slug+'.portrait.webp');
 const images:Record<string,string>=art;
 if(!found || !(Date.parse(found.date)<=Date.now()) || !Object.hasOwn(images,file)){
  return new Response(null,{status:404,headers:{'Cache-Control':'private,no-store'}});
 }
 return new Response(new Uint8Array(Buffer.from(images[file],'base64')),{headers:{'Content-Type':'image/webp','Cache-Control':'public,max-age=3600'}});
}
