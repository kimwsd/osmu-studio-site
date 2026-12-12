import {CheckoutRevenueCalculator} from './checkout-revenue-calculator';
import {BookingOutcomeCalculator} from './booking-outcome-calculator';
import {canonicalContentHref} from '@/lib/content';
import {ContentBlock,safeMediaUrl,videoEmbed} from '@/lib/cms-types';
export function ArticleBlocks({blocks,editorialVisuals=false,bookingCalculator=false,checkoutCalculator=false}:{blocks:ContentBlock[];editorialVisuals?:boolean;bookingCalculator?:boolean;checkoutCalculator?:boolean}){return <>{blocks.map((b,i)=>{if(checkoutCalculator&&b.id==='checkout-revenue-calculator')return <div key={b.id}><p>{b.text}</p><CheckoutRevenueCalculator/></div>;if(bookingCalculator&&b.id==='local-seo-booking-calculator')return <div key={b.id}><p>{b.text}</p><BookingOutcomeCalculator/></div>;if(b.type==='table'){const rows=(b.text||'').split('\n').filter(Boolean).map(r=>r.split('\t'));if(editorialVisuals){
 const [headers=[],...values]=rows;
 return <div className="guide-table-wrap editorial-data-table" key={b.id}>
  <table className="guide-table">
   {b.caption&&<caption>{b.caption}</caption>}
   <thead><tr>{headers.map((label,j)=><th key={j} scope="col">{label}</th>)}</tr></thead>
   <tbody>{values.map((row,j)=><tr key={j} data-featured={row[0]==='AI 검색'||row[0]==='9월 → 11월'?'true':undefined}>
    <th scope="row">{row[0]}</th>
    {row.slice(1).map((value,k)=><td key={k} data-label={headers[k+1]} data-numeric={/^[-+]?\d[\d,.]*%(p)?$/.test(value)?'true':undefined}>{value}</td>)}
   </tr>)}</tbody>
  </table>
 </div>
}
return <div className="guide-table-wrap" key={b.id}><table className="guide-table">{b.caption&&<caption>{b.caption}</caption>}<thead><tr>{(rows[0]||[]).map((c,j)=><th key={j} scope="col">{c}</th>)}</tr></thead><tbody>{rows.slice(1).map((r,j)=><tr key={j}>{r.map((c,k)=><td key={k}>{c}</td>)}</tr>)}</tbody></table></div>}if(b.type==='links')return <ul key={b.id}>{(b.text||'').split('\n').filter(Boolean).map((line,j)=>{const [name,...rest]=line.split(' | ');const url=safeMediaUrl(rest.join(' | '));return <li key={j}>{url?<a href={canonicalContentHref(url)} rel="noreferrer" target="_blank">{name}</a>:name}</li>})}</ul>;if(b.type==='heading')return <h2 id={'block-'+i} key={b.id}>{b.text}</h2>;if(b.type==='quote')return <blockquote key={b.id}>{b.text}</blockquote>;if(b.type==='list')return <ul key={b.id}>{(b.text||'').split('\n').filter(Boolean).map((t,j)=><li key={j}>{t}</li>)}</ul>;if(b.type==='image'){const url=safeMediaUrl(b.url||'');return url?<figure className={editorialVisuals?"insight-media editorial-data-figure":"insight-media"} key={b.id}><img src={url} alt={b.alt||''} loading="lazy" decoding="async"/>{b.caption&&<figcaption>{b.caption}</figcaption>}</figure>:null}if(b.type==='video'){const url=safeMediaUrl(b.url||''),embed=videoEmbed(url);return url?<figure className="insight-media" key={b.id}>{embed?<iframe src={embed} title={b.alt||b.caption||'본문 영상'} loading="lazy" allow="fullscreen; picture-in-picture" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen/>:<video src={url} poster={safeMediaUrl(b.poster||'')||undefined} controls playsInline preload="metadata" aria-label={b.alt||'본문 영상'}/>}<figcaption>{b.caption||''}</figcaption></figure>:null}return <p key={b.id} style={{whiteSpace:'pre-wrap'}}>{b.text}</p>})}</>}
