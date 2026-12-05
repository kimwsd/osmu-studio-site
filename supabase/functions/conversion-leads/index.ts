import {acceptLead,deliver} from './runtime.mjs';
const expected='8650416a621b30c0ddd5e41cce91d5b3dc9729a235e837730a0f8a0864cdbc49';
Deno.serve(async req=>{
 if(req.method!=='POST')return new Response(null,{status:405});
 const header=req.headers.get('authorization')||'';
 if(!header.startsWith('Bearer ')||header.length>120)return new Response(null,{status:401});
 const hash=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(header.slice(7)));
 const actual=Array.from(new Uint8Array(hash),n=>n.toString(16).padStart(2,'0')).join('');
 if(actual!==expected)return new Response(null,{status:403});
 try{
  const action=new URL(req.url).pathname.split('/').pop();
  if(action==='retry')return Response.json(await deliver(null));
  if(action!=='submit')return new Response(null,{status:404});
  return await acceptLead(await req.json());
 }catch{return Response.json({error:'lead processing unavailable'},{status:503})}
});
