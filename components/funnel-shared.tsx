import {articles} from '@/lib/content';
import {auditLink,toolsList} from '@/lib/funnel-catalog';
import {DeckButton} from './funnel-controls';

export const cards=articles.map(({slug,category,title,cover,coverAlt,summary,date})=>({slug,category,title,cover,coverAlt,summary,date}));
export function Bottom(){return <section className="fn-bottom"><h2>우리 홈페이지에서 고객이 답을 찾고 문의할 수 있는지 무료로 확인해 보세요</h2><div className="fn-actions"><a className="fn-button" href={auditLink}>무료 1차 진단 신청하기 →</a><DeckButton>서비스 소개서 다운로드</DeckButton></div></section>}
export function ToolLinks(){return <div className="fn-grid">{toolsList.map(([id,t,d])=><a className="fn-card" href={'/tools/'+id+'/'} key={id}><h3>{t} ↗</h3><p>{d}</p></a>)}</div>}
