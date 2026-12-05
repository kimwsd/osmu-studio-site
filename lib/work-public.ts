import {cache} from 'react';
import config from './cms-public.json';
import {mergeCases,originalCases,type WorkPublication} from './work-cms';

async function readPublished(query:URLSearchParams, offset=0):Promise<WorkPublication[]> {
  const url=new URL('/rest/v1/cms_work_publications',config.url);
  query.set('limit','100');query.set('offset',String(offset));url.search=query.toString();
  const res=await fetch(url,{headers:{apikey:config.publishableKey},cache:'no-store'});
  if(!res.ok)throw new Error('공개 작업 사례를 불러올 수 없습니다.');
  return res.json();
}
export const publicCases=cache(async()=>{
  const rows:WorkPublication[]=[];
  if(config.ready){
    for(let offset=0;;offset+=100){
      const batch=await readPublished(new URLSearchParams({select:'slug,document,revision,published_at',order:'published_at.desc,slug.asc'}),offset);
      rows.push(...batch);
      if(batch.length<100)break;
    }
  }
  return mergeCases(rows);
});
export const publicCase=cache(async(slug:string)=>{
  if(!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)||slug.length>100)return undefined;
  const [entry]=config.ready?await readPublished(new URLSearchParams({select:'slug,document,revision,published_at',slug:'eq.'+slug})):[];
  return entry??originalCases.find(row=>row.slug===slug);
});
