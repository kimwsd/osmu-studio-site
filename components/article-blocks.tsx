import './insight-action-flow.css';
import {Fragment,type ReactNode} from 'react';
import {ArticleImage,tableBars} from './insight-figures';
import {CheckoutRevenueCalculator} from './checkout-revenue-calculator';
import {BookingOutcomeCalculator} from './booking-outcome-calculator';
import {canonicalContentHref} from '@/lib/content';
import {ContentBlock,safeMediaUrl,videoEmbed} from '@/lib/cms-types';
export function ArticleBlocks({blocks,insertAfter,editorialVisuals=false,bookingCalculator=false,checkoutCalculator=false}:{blocks:ContentBlock[];insertAfter?:Record<string,ReactNode>;editorialVisuals?:boolean;bookingCalculator?:boolean;checkoutCalculator?:boolean}){
 const content=blocks.map((b,i)=>{if(checkoutCalculator&&b.id==='checkout-revenue-calculator')return <div key={b.id}><p>{b.text}</p><CheckoutRevenueCalculator/></div>;if(bookingCalculator&&b.id==='local-seo-booking-calculator')return <div key={b.id}><p>{b.text}</p><BookingOutcomeCalculator/></div>;if(b.type==='table'){
 // Illustrative paths in the migration guide are not routes on this site.
 const tableText=b.id==='osmu-review-website-renewal-url-checklist-3'
   ? (b.text||'').replace('/products/a\t','A형 제품 상세 페이지\t').replace('/download/a.pdf\t','A형 제품 사양서(PDF)\t').replace('/contact?utm_source=expo\t','전시회 문의 페이지(utm_source=expo)\t')
   : b.text||'';
 const rows=tableText.split('\n').filter(r=>r.trim()).map(r=>r.split('\t'));
 const [headers=[],...values]=rows;
 if(!headers.length||!values.length)return null;
 const bars=tableBars(headers,values);
 const scales=bars.map(s=>s?'0–'+s.max.toLocaleString('ko-KR')+s.unit:'');
 return <div className={'guide-table-wrap'+(editorialVisuals?' editorial-data-table':'')} key={b.id}>
  <table className="guide-table" id={bars.some(Boolean)?"article-chart-"+i:undefined}>
   <caption className={b.caption?undefined:'sr-only'}>{b.caption||headers.join(' · ')}</caption>
   <thead><tr>{headers.map((label,j)=><th key={j} scope="col">{label}{bars[j]&&<small className="bar-scale">{scales[j]}</small>}</th>)}</tr></thead>
   <tbody>{values.map((row,j)=><tr key={j} data-featured={editorialVisuals&&(row[0]==='AI 검색'||row[0]==='9월 → 11월')?'true':undefined}>
    <th scope="row">{row[0]}</th>
    {row.slice(1).map((value,k)=><td key={k} data-label={headers[k+1]+(bars[k+1]?.values[j]!=null?' · '+scales[k+1]:'')} data-numeric={editorialVisuals&&/^[-+]?\d[\d,.]*%(p)?$/.test(value)?'true':undefined}>{value}{bars[k+1]?.values[j]!=null&&<meter className="cell-bar" aria-hidden="true" max={bars[k+1]!.max} value={bars[k+1]!.values[j]!}/>}</td>)}
   </tr>)}</tbody>
  </table>
 </div>;
}if(b.type==='links')return <ul key={b.id}>{(b.text||'').split('\n').filter(Boolean).map((line,j)=>{const [name,...rest]=line.split(' | ');const url=safeMediaUrl(rest.join(' | '));return <li key={j}>{url?<a href={canonicalContentHref(url)} rel="noreferrer" target="_blank">{name}</a>:name}</li>})}</ul>;if(b.type==='heading'){const Heading=b.level===3&&blocks.slice(0,i).some(previous=>previous.type==='heading'&&previous.level!==3)?'h3':'h2';return <Heading id={'block-'+i} key={b.id}>{b.text}</Heading>;}if(b.type==='quote')return <blockquote key={b.id}>{b.text}</blockquote>;if(b.type==='list'&&b.layout==='steps'){const steps=(b.text||'').split('\n').map(s=>s.trim()).filter(Boolean);return steps.length?<figure className="insight-action-flow" key={b.id}><figcaption>{b.caption||'실행 순서'}</figcaption><ol>{steps.map((t,j)=><li key={j}><span aria-hidden="true">{String(j+1).padStart(2,'0')}</span>{t}</li>)}</ol></figure>:null;}if(b.type==='list')return <ul key={b.id}>{(b.text||'').split('\n').filter(Boolean).map((t,j)=><li key={j}>{t}</li>)}</ul>;if(b.type==='image'){
 const src=safeMediaUrl(b.url||'');
 if(src)return <ArticleImage key={b.id} url={src} alt={b.alt||b.caption||'본문 자료'} caption={b.caption}/>;
 const note=[b.alt,b.caption].filter((text,i,all)=>text&&all.indexOf(text)===i).join(' · ');
 return note?<p className="article-note" key={b.id}>{note}</p>:null;
}if(b.type==='video'){const url=safeMediaUrl(b.url||''),embed=videoEmbed(url);return url?<figure className="insight-media" key={b.id}>{embed?<iframe src={embed} title={b.alt||b.caption||'본문 영상'} loading="lazy" allow="fullscreen; picture-in-picture" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen/>:<video src={url} poster={safeMediaUrl(b.poster||'')||undefined} controls playsInline preload="metadata" aria-label={b.alt||'본문 영상'}/>}<figcaption>{b.caption||''}</figcaption></figure>:null}return <p key={b.id} style={{whiteSpace:'pre-wrap'}}>{b.text}</p>});
 return <>{content.map((node,i)=><Fragment key={blocks[i].id}>{node}{insertAfter?.[blocks[i].id]}</Fragment>)}</>;
}
