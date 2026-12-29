import {releaseQueue} from '@/lib/insight-release';
import art from '@/lib/release-art.generated.json';

export const dynamic='force-dynamic';

// Static editorial cards remain in public/images/insight-cards. This fallback
// serves only missing examples for released queue articles, never future posts.
export async function GET(_req:Request,{params}:{params:Promise<{file:string}>}){
 const {file}=await params;
 const images:Record<string,string>=art;
 const found=releaseQueue().find(a=>file===a.slug+'.example.webp');
 if(!found||!(Date.parse(found.date)<=Date.now())||!Object.hasOwn(images,file)){
  return new Response(null,{status:404,headers:{'Cache-Control':'private,no-store'}});
 }
 return new Response(new Uint8Array(Buffer.from(images[file],'base64')),{headers:{'Content-Type':'image/webp','Cache-Control':'public,max-age=3600'}});
}
