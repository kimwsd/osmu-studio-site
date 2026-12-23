import type {Article} from '../content';
import type {ContentBlock} from '../cms-types';
import editions from './reader-editions.json';

type Edition = {
 lead:string[]; title:string; analysis:string[];
 map:Omit<ContentBlock,'type'>; review:Omit<ContentBlock,'type'>;
 main:string[]; drop:string[]; before:string; chart:string;
};

export function withReaderEdition(article:Article):Article {
 const edition:Edition|undefined = (editions as Record<string,Edition>)[article.slug];
 if(!edition || !article.blocks || article.blocks.some(b=>b.id==='research-map'))return article;
 const e=edition;
 const blocks:ContentBlock[]=[];
 function paragraph(text:string,id:string){
  const parts=text.length>160 ? text.split(/(?<=[.!?])\s+(?=[가-힣A-Z0-9“‘])/u) : [text];
  let line='',n=0;
  for(const part of parts){
   if(line && line.length+part.length>148){
    blocks.push({type:'paragraph',id:id+'-part-'+(++n),text:line});
    line='';
   }
   line+=(line?' ':'')+part;
  }
  if(line)blocks.push({type:'paragraph',id,text:line});
 }
 e.lead.forEach((s,i)=>paragraph(s,'opening-'+i));
 blocks.push({...e.map,type:'image'});
 let inserted=false, illustrated=false;
 function chart(){
  if(!illustrated)blocks.push({...e.review,type:'image'});
  illustrated=true;
 }
 function analysis(){
  if(inserted)return;
  blocks.push({id:'practice',type:'heading',level:2,text:e.title});
  e.analysis.forEach((s,i)=>paragraph(s,'field-'+i));
  if(!e.chart)chart();
  inserted=true;
 }
 for(const b of article.blocks){
  if(b.id===e.before)analysis();
  if(b.id===e.chart)chart();
  if(e.drop.includes(b.id))continue;
  if(b.type==='heading'){
   const text=b.text?.replace(/^(?:\d{2}|결론)\.\s*/,'').replace('OSMU는 어떤','어떤');
   blocks.push({...b,text,level:e.main.includes(b.id)||!blocks.some(x=>x.type==='heading')?2:3});
  }else if(b.type==='paragraph' && b.text){
   const text=b.text.replace(/(하세요\.|보세요\.|선택하세요\.) OSMU STUDIO[의는].*$/,'$1')
    .replace('오스무 스튜디오는 업종','업종').replace('OSMU STUDIO에서는 같은','같은')
    .replace('OSMU STUDIO는 “AI','“AI').replace('OSMU의 집계 기준입니다','이 예시의 집계 기준입니다')
    .replace('OSMU STUDIO가 권하는 검수는','마지막 검수는').replace('OSMU의 검수 방식은 검색','검수할 때는 검색')
    .replace('한 번씩 여는 것입니다. 공개 후에는','한 번씩 열어보세요. 공개 후에는').replace('“OSMU를 추천해줘”','“A사를 추천해줘”');
   paragraph(text,b.id);
  }else blocks.push(b);
 }
 analysis();
 chart();
 const revised='2026-12-23T04:00:00.000Z';
 return {...article,blocks,modified:Date.parse(article.modified||article.date)>Date.parse(revised)?article.modified||article.date:revised};
}
