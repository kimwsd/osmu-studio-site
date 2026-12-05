import scenarios from '../scripts/work-scenarios.json';
import {safeMediaUrl} from './cms-types';

export type WorkImage = {url:string; alt:string};
export type CaseDocument = {
  kind:'example'|'project'; title:string; sector:string; summary:string; context:string;
  approach:string; before:string; after:string; result:string;
  cover:WorkImage; beforeImage:WorkImage; afterImage:WorkImage; includeGuide:boolean;
};
export type WorkRow = {slug:string; document:CaseDocument; revision:number};
export type WorkPublication = WorkRow & {published_at:string};

export function blankCase():CaseDocument {
  return {kind:'example',title:'',sector:'',summary:'',context:'',approach:'',before:'',after:'',result:'',
    cover:{url:'',alt:''},beforeImage:{url:'',alt:''},afterImage:{url:'',alt:''},includeGuide:false};
}
export const originalCases:WorkRow[] = scenarios.map(item=>({
  slug:item.slug,revision:0,document:{...blankCase(),title:item.title,sector:item.sector,summary:item.outcome,
    context:item.context,approach:item.approach,before:item.before,after:item.after,includeGuide:true,
    result:item.kpi+'을 기준으로 월 '+item.volume+'건 중 '+item.baseline+'건에서 '+item.target+'건에 도달하는 것을 목표로 합니다.'}
}));
export function caseError(slug:string,doc:CaseDocument,forPublish:boolean){
  if(slug.length>100||!(/^[a-z0-9]+(-[a-z0-9]+)*$/).test(slug)) return '페이지 주소에는 영문 소문자·숫자와 하이픈을 사용해 주세요.';
  if(!forPublish)return '';
  if(![doc.title,doc.sector,doc.summary,doc.approach,doc.before,doc.after,doc.result].every(v=>v.trim()))return '제목, 업종, 요약, 작업 내용, 작업 전후와 결과를 입력해 주세요.';
  for(const image of [doc.cover,doc.beforeImage,doc.afterImage]){
    if(image.url&&(!safeMediaUrl(image.url)||!image.alt.trim()))return '등록한 이미지마다 설명을 입력해 주세요.';
  }
  return '';
}
export function mergeCases<T extends WorkRow>(overrides:T[]):WorkRow[]{
  const saved=new Map(overrides.map(row=>[row.slug,row]));
  const defaults=new Set(originalCases.map(row=>row.slug));
  return [...overrides.filter(row=>!defaults.has(row.slug)),...originalCases.map(row=>saved.get(row.slug)??row)];
}
