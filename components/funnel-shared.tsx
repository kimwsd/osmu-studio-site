import {LinkArrow} from './link-arrow';
import {publicArticles} from '@/lib/insight-release';
import {auditLink,toolsList} from '@/lib/funnel-catalog';
import {DeckButton} from './funnel-controls';

export const insightList=()=>publicArticles().map(({slug,category,title,cover,coverAlt,summary,date})=>({slug,category,title,cover,coverAlt,summary,date}));
export function Bottom(){return <section className="fn-bottom"><h2>검색어와 페이지 주소를 알려주세요. 먼저 고칠 곳을 짚어드립니다.</h2><div className="fn-actions"><a className="fn-button" href={auditLink}>무료 1차 진단 신청하기 →</a><DeckButton>서비스 소개서 다운로드</DeckButton></div></section>}
export function ToolLinks({group}:{group?:'search'|'ads'}){
 const tools=toolsList.filter(([id])=>!group||(['audit','share-preview','checklist','plan-finder'].includes(id)?'search':'ads')===group);
 return <div className="fn-grid">{tools.map(([id,t,d])=><a className="fn-card" href={'/tools/'+id+'/'} key={id}><h3>{t} <LinkArrow/></h3><p>{d}</p></a>)}</div>}
