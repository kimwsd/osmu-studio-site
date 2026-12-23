import {articles} from '@/lib/content';

export const dynamic='force-dynamic';
const published=new Set(articles.map(a=>a.slug));
const unavailable=()=>new Response(null,{status:503,headers:{'Cache-Control':'no-store'}});

async function store(path:string,body?:string){
  const url=process.env.SUPABASE_URL;
  const key=process.env.SUPABASE_SERVICE_ROLE_KEY;
  if(!url||!key)throw Error('unconfigured');
  const response=await fetch(new URL('/rest/v1/'+path,url),{
    method:body?'POST':'GET',body,cache:'no-store',signal:AbortSignal.timeout(4000),
    headers:{apikey:key,Authorization:'Bearer '+key,'Content-Type':'application/json'}
  });
  if(!response.ok)throw Error('unavailable');
  return response.json();
}

export async function GET(){
  try{
    const rows=await store('insight_views?select=slug,views');
    const counts:Record<string,number>=Object.fromEntries([...published].map(slug=>[slug,0]));
    for(const {slug,views} of rows){
      if(published.has(slug)&&Number.isSafeInteger(views)&&views>=0)counts[slug]=views;
    }
    return Response.json(counts,{headers:{'Cache-Control':'public, max-age=0, s-maxage=30'}});
  }catch{return unavailable()}
}

export async function POST(req:Request){
  const slug=new URL(req.url).searchParams.get('slug');
  if(!slug||!published.has(slug))return new Response(null,{status:404});
  // Next can normalize a loopback URL or use the reverse proxy's internal origin.
  const host=req.headers.get('host');
  const local=/^(localhost|127\.0\.0\.1)(:\d+)?$/.test(host||'');
  const origin=(local?'http://':'https://')+host;
  if(!host||req.headers.get('origin')!==origin||req.headers.get('x-insight-view')!=='1'
    ||/bot|crawler|spider|preview/i.test(req.headers.get('user-agent')||''))return new Response(null,{status:403});
  try{
    const views=await store('rpc/record_insight_view',JSON.stringify({article_slug:slug}));
    if(!Number.isSafeInteger(views)||views<1)return unavailable();
    return Response.json({slug,views},{headers:{'Cache-Control':'no-store'}});
  }catch{return unavailable()}
}
