import {cmsClient} from './cms-client';

export type SearchRow={keys?:string[];clicks:number;impressions:number;ctr:number;position:number};
export type SearchSummary={site:string;sites:string[];start:string;end:string;days:number;collected_at:string;totals:SearchRow|null};

export function searchCount(report:SearchSummary|null|undefined,key:'clicks'|'impressions'){
 if(report?.totals===null)return 0;
 return report?.totals?.[key]??null;
}

export function siteLabel(site:string){
 if(site==='https://osmu-studio.com/')return '이전 주소 · osmu-studio.com';
 if(site==='https://www.osmu-studio.com/')return '현재 주소 · www.osmu-studio.com';
 return site.replace('sc-domain:', '전체 도메인 · ');
}

export async function fetchChannelReport<T>(name:'gsc-report'|'meta-report'|'meta-ads-report',body:{days:number;site?:string;summary?:boolean}):Promise<T>{
 const {data,error}=await cmsClient().functions.invoke(name,{body});
 if(error){
  let message='보고서를 불러오지 못했습니다. 다시 조회해 주세요.';
  try{message=(await error.context.json()).error||message}catch{}
  throw new Error(message);
 }
 if(!data?.report)throw new Error('보고서 응답이 없습니다.');
 return data.report;
}
