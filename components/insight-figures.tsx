import type {Article} from '@/lib/content';
import {mediaDimensions} from '@/lib/media-dimensions';
import {articleExample,exampleUrl} from '@/lib/editorial/insight-examples';

export function ArticleImage({url,alt,caption}:{url:string;alt:string;caption?:string}){
 return <figure className="insight-media insight-graphic">
  <a href={url} target="_blank" rel="noreferrer" aria-label={alt+' · 원본 이미지 새 창에서 보기'}>
   <img src={url} alt={alt} loading="lazy" decoding="async" {...mediaDimensions(url)}/>
  </a>
  {caption&&<figcaption>{caption}</figcaption>}
 </figure>;
}

export function ExampleFigure({article}:{article:Article}){
 const example=articleExample(article);
 if(!example)return null;
 const {heading,question,context,selected,options,caption}=example;
 const url=exampleUrl(article.slug);
 const kind=example.custom?'가상 화면 예시':'본문 안내';
 const alt=heading+' · '+question+' '+options[selected].replace('|',' · ');
 return <figure id="article-example" className="insight-graphic insight-example">
  <a href={url} target="_blank" rel="noreferrer" aria-label={heading+' 예시 이미지 확대 · 새 창'}>
   <img src={url} alt={alt} loading="lazy" decoding="async" width="1000" height={419+options.length*201}/>
  </a>
  <figcaption><strong>{kind} · {heading}</strong>{caption}</figcaption>
  <details>
   <summary>이미지 내용을 글로 보기</summary>
   <p>{context}</p><b>{question}</b>
   <ul>{options.map((item,i)=><li key={i}>{item.replace('|',' — ')}{i===selected&&kind==='가상 화면 예시'?' (선택)':''}</li>)}</ul>
  </details>
 </figure>;
}

// Only chart comparable values with the same unit. Never translate blanks,
// changes in percentage points or mixed units into a zero observation.
export function tableBars(headers:string[],rows:string[][]){
 const series=headers.map((header,column)=>{
  if(!column||rows.length<2)return null;
  const ratio=/^출처 (표시율|주석이 있는 응답)$/.test(header);
  const samples=rows.map(row=>row[column]?.trim()||'');
  if(ratio){
   const parts=samples.map(v=>v.match(/^(\d+)\/(\d+)(?: \([\d.]+%\))?$/));
   const total=Number(parts[0]?.[2]);
   if(!total||!parts.every(m=>m&&Number(m[2])===total&&Number(m[1])<=total))return null;
   return {values:parts.map(m=>Number(m![1])),max:total,unit:'건'};
  }
  const amount=header==='10mL당'||header==='표시 판매가';
  if(!amount&&!/(비율|클릭률|증가율|비중)$/.test(header))return null;
  const unit=amount?'원':'%';
  const values=samples.map(v=>v.endsWith(unit)&&/^\+?\d[\d,]*(?:\.\d+)?(%|원)$/.test(v)?Number(v.slice(0,-1).replaceAll(',','')):null);
  if(values.some((v,i)=>v===null&&!samples[i].endsWith('%p')))return null;
  if(values.some(v=>v!==null&&!Number.isFinite(v)))return null;
  const valid=values.filter((v):v is number=>v!==null&&Number.isFinite(v));
  if(valid.length<2||Math.max(...valid)<=0)return null;
  const peak=Math.max(...valid);
  const step=10**Math.floor(Math.log10(peak));
  return {values,max:Math.ceil(peak/step)*step,unit};
 });
 // Adjacent rate columns use one axis. Package and unit prices use separate scales.
 const rateMax=Math.max(0,...series.map(col=>col?.unit==='%'?col.max:0));
 return series.map(col=>col?.unit==='%'?{...col,max:rateMax}:col);
}

export function LeadSample(){
 return <figure id="lead-outcomes" className="lead-outcomes">
  <figcaption><strong>접수한 문의 5건의 검토 결과</strong>가상 계산 예시 · 막대 하나의 전체 길이는 5건입니다.</figcaption>
  {([['유효',3],['중복',1],['보류',1]] as const).map(([name,n])=><div key={name}>
   <span>{name}</span><meter aria-hidden="true" max={5} value={n}/><b>{n}건</b>
  </div>)}
 </figure>;
}
