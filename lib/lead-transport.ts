import 'server-only';
import config from './cms-public.json';
import {acceptLead} from './lead-intake';
import {deliver} from './lead-server';

async function relay(action:string,input:unknown){
 const response=await fetch(config.url+'/functions/v1/conversion-leads/'+action,{
  method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+process.env.LEAD_EDGE_TOKEN},
  body:JSON.stringify(input),signal:AbortSignal.timeout(22000),cache:'no-store'
 });
 if(![200,201,429].includes(response.status))throw Error('lead service unavailable');
 return new Response(await response.text(),{status:response.status,headers:{'Content-Type':'application/json','Cache-Control':'no-store'}});
}
export const submitLead=(input:unknown)=>process.env.LEAD_EDGE_TOKEN?relay('submit',input):acceptLead(input);
export const retryLeads=()=>process.env.LEAD_EDGE_TOKEN?relay('retry',{}):deliver(null).then(v=>Response.json(v));
export function sameSite(req:Request){
 const origin=req.headers.get('origin');
 return origin===new URL(process.env.LEAD_PUBLIC_ORIGIN||req.url).origin||
 (process.env.VERCEL_PROJECT_PRODUCTION_URL==='osmu-studio-site.vercel.app'&&origin==='https://osmu-studio-site.vercel.app');
}
