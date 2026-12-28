import config from '@/lib/cms-public.json';
import {publicArticles} from '@/lib/insight-release';

export const dynamic='force-dynamic';
const publishedSlugs=()=>new Set(publicArticles().map(a=>a.slug));
const unavailable=()=>new Response(null,{status:503,headers:{'Cache-Control':'no-store'}});

async function store(slug:string|null=null){
  if(process.env.LEAD_EDGE_TOKEN){
    const response=await fetch(config.url+'/functions/v1/insight-views',{
      method:'POST',headers:{Authorization:'Bearer '+process.env.LEAD_EDGE_TOKEN,'Content-Type':'application/json'},
      body:JSON.stringify({slug}),cache:'no-store',redirect:'error',signal:AbortSignal.timeout(9000)
    });
    if(!response.ok)throw Error('counter unavailable');
    return response.json();
  }
  const path=slug?'rpc/record_insight_view':'insight_views?select=slug,views';
  const body=slug?JSON.stringify({article_slug:slug}):undefined;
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
  const published=publishedSlugs();
  try{
    const rows=await store();
    const counts:Record<string,number>=Object.fromEntries([...published].map(slug=>[slug,0]));
    for(const {slug,views} of rows){
      if(published.has(slug)&&Number.isSafeInteger(views)&&views>=0)counts[slug]=views;
    }
    return Response.json(counts,{headers:{'Cache-Control':'public, max-age=0, s-maxage=30'}});
  }catch{return unavailable()}
}

export async function POST(req:Request){
  const published=publishedSlugs();
  const slug=new URL(req.url).searchParams.get('slug');
  if(!slug||!published.has(slug))return new Response(null,{status:404});
  // Next can normalize a loopback URL or use the reverse proxy's internal origin.
  const host=req.headers.get('host');
  const local=/^(localhost|127\.0\.0\.1)(:\d+)?$/.test(host||'');
  const origin=(local?'http://':'https://')+host;
  if(!host||req.headers.get('origin')!==origin||req.headers.get('x-insight-view')!=='1'
    ||/bot|crawler|spider|preview/i.test(req.headers.get('user-agent')||''))return new Response(null,{status:403});
  try{
    const views=await store(slug);
    if(!Number.isSafeInteger(views)||views<1)return unavailable();
    return Response.json({slug,views},{headers:{'Cache-Control':'no-store'}});
  }catch{return unavailable()}
}
