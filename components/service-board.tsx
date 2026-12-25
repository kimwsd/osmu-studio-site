'use client';

import {useState,type ReactNode} from 'react';
import {MessageCircle,Search,Quote,Route,ChartNoAxesCombined,ScanSearch} from 'lucide-react';
import {searchServices} from '@/lib/search-services';
import {LinkArrow} from './link-arrow';

const cards = [
  ...searchServices.map((item,i)=>({
    title:item.code, label:item.name, href:item.href, output:item.output,
    Icon:[MessageCircle,Search,Quote][i],
    copy:[
     'AI가 가격과 이용 조건을 정확히 답하도록 FAQ를 다듬습니다.',
     '구글과 네이버가 제품 페이지를 찾도록 사이트 구조를 고칩니다.',
     'AI가 인용한 출처를 분석하고 공식 페이지에 근거를 보강합니다.'
    ][i],
    example:[
     '가격을 묻는 질문에 기본 요금과 추가 비용을 구분해 적습니다.',
     '검색에 빠진 주소마다 원인과 먼저 고칠 설정을 표시합니다.',
     'AI가 언급한 브랜드와 실제로 연결한 출처 주소를 나눠 기록합니다.'
    ][i]
  })),
  {title:'고객 여정',label:'검색에서 상담까지',Icon:Route,href:'/services/journey/',
   copy:'고객이 비교하다가 떠나는 지점을 찾고 다음 행동을 안내합니다.',
   output:'단계별 질문 지도',example:'검색어마다 어떤 설명을 보여주고 어느 문의 양식으로 연결할지 짚습니다.'},
  {title:'데이터 분석',label:'문의와 매출 측정',Icon:ChartNoAxesCombined,href:'/services/analytics/',
   copy:'광고 클릭과 실제 접수를 대조해 어떤 채널에서 상담이 시작됐는지 확인합니다.',
   output:'유입 경로와 접수 대조표',example:'문의 버튼 클릭과 접수 완료를 구분하고 중복된 기록을 표시합니다.'},
  {title:'무료 진단',label:'우선순위 상담',Icon:ScanSearch,href:'/free-audit/',
   copy:'홈페이지를 검토해 검색과 AI 답변에서 먼저 고칠 곳을 짚어드립니다.',
   output:'첫 진단 요약',example:'대표 페이지의 검색 노출과 AI 출처, 모바일 문의 경로를 확인해 수정 순서를 제안합니다.'}
];

export function ServiceBoard({process}:{process:ReactNode}){
 const [view,setView]=useState(0);
 const [group,setGroup]=useState(0);
 return <div className="service-board">
  <div className="board-tabs" role="group" aria-label="서비스 보기 방식">
   {['서비스','결과물','작업 방식'].map((name,i)=><button type="button" key={name} aria-pressed={view===i}
    onClick={()=>{setView(i);if(i===2)setGroup(0)}}>{name}</button>)}
  </div>
  <div hidden={view===2}>
   <div className="board-groups" role="group" aria-label="서비스 분야">
    {['전체','검색과 AI','문의와 전환'].map((name,i)=><button type="button" key={name} aria-pressed={group===i} onClick={()=>setGroup(i)}>{name}</button>)}
   </div>
   <div className="search-choice">
    <div className="home-choices">
     {[0,1].map(row=><div className={row?'search-next':'search-options'} key={row} hidden={group!==0&&group!==row+1}>
      {cards.slice(row*3,row*3+3).map(({title,label,Icon,href,copy,example,output})=>
       <a key={title} rel="nosublink" href={href}>
        <div><h2>{view===1?output:title}</h2><small>{view===1?title:label}</small></div>
        <span aria-hidden="true"><Icon size={20} strokeWidth={1.65}/></span>
        <p>{view===1?example:copy}</p><i aria-hidden="true"><LinkArrow/></i>
       </a>)}
     </div>)}
    </div>
   </div>
  </div>
  <div hidden={view!==2}>{process}</div>
 </div>
}
