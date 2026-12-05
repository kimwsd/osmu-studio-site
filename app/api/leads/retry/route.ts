import {deliver} from '@/lib/lead-server';
export async function POST(req:Request){
 const secret=process.env.LEAD_RETRY_SECRET;
 if(!secret||req.headers.get('authorization')!=='Bearer '+secret)return new Response(null,{status:403});
 try{return Response.json(await deliver(null))}catch{return Response.json({error:'retry unavailable'},{status:503})}
}
