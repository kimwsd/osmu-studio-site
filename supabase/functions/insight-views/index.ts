// Authenticate the same server relay as conversion-leads. No lead data is accessed.
const expected='8650416a621b30c0ddd5e41cce91d5b3dc9729a235e837730a0f8a0864cdbc49';
Deno.serve(async req=>{
 if(req.method!=='POST')return new Response(null,{status:405});
 const header=req.headers.get('authorization')||'';
 if(!header.startsWith('Bearer ')||header.length>120)return new Response(null,{status:401});
 const hash=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(header.slice(7)));
 const actual=Array.from(new Uint8Array(hash),n=>n.toString(16).padStart(2,'0')).join('');
 if(actual!==expected)return new Response(null,{status:403});
 try{
  const {slug}=await req.json();
  if(slug!==null&&(typeof slug!=='string'||!/^[a-z0-9-]{1,160}$/.test(slug)))return new Response(null,{status:400});
  const key=Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
  const url=Deno.env.get('SUPABASE_URL');
  if(!key||!url)throw Error('configuration');
  const path=slug?'rpc/record_insight_view':'insight_views?select=slug,views';
  const result=await fetch(url+'/rest/v1/'+path,{
    headers:{'Content-Type':'application/json',apikey:key,Authorization:'Bearer '+key},
    method:slug?'POST':'GET',body:slug?JSON.stringify({article_slug:slug}):undefined,
    signal:AbortSignal.timeout(4000)
  });
  if(!result.ok)throw Error('storage');
  return Response.json(await result.json(),{headers:{'Cache-Control':'no-store'}});
 }catch{return new Response(null,{status:503})}
});
