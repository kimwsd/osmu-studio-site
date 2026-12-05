import {retryLeads} from '@/lib/lead-transport';
export async function POST(req:Request){
 const secret=process.env.CRON_SECRET||process.env.LEAD_RETRY_SECRET;
 if(!secret||req.headers.get('authorization')!=='Bearer '+secret)return new Response(null,{status:403});
 try{return await retryLeads()}catch{return Response.json({error:'retry unavailable'},{status:503})}
}
export const GET=POST;
