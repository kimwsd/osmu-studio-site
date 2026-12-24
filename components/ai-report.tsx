'use client';

import {useEffect,useRef,useState} from 'react';
import {ArrowUpRight,Link2,Search} from 'lucide-react';
import './ai-report.css';

const examples=[
  {
    "topic": "토요일 진료",
    "prompt": "오산시 갈곶동에서 토요일에 진료하는 병원 중에 낮 12시쯤 처음 가도 되는 내과 있어?",
    "answer": "낮 12시에 처음 방문한다면 세 곳 중 두 번째인 모아별내과가 조건에 맞아요. 토요일 초진 접수 마감을 기준으로 비교해 볼게요.",
    "steps": [
      [
        "다온숲내과",
        "오전 9시부터 오후 1시까지 진료해요. 처음 방문하는 분은 오전 11시 30분까지 접수해야 해서 낮 12시에는 늦어요."
      ],
      [
        "모아별내과",
        "오후 2시까지 진료하고 초진은 오후 12시 30분까지 받아요. 예약 없이 방문할 수 있지만 대기 인원이 많으면 일찍 마감될 수 있어요."
      ],
      [
        "온빛길내과",
        "오후 1시까지 진료하지만 토요일에는 재진만 받아요. 첫 방문은 평일에 예약할 수 있어요."
      ]
    ],
    "closing": "낮 12시 방문이라면 출발 전에 모아별내과에 오늘 초진 접수가 남아 있는지 확인하세요.",
    "source": "토요일 진료표 · 초진 안내",
    "match": "낮 12시 이후 초진 가능",
    "note": "진료 종료 시각만으로는 답하기 어렵습니다. 홈페이지와 지도에 토요일 초진 마감 시각을 따로 적고, 그 옆에 당일 접수 문의 버튼을 둡니다.",
    "featured": 1,
    "url": "/solutions/clinic/",
    "label": "병의원 마케팅 살펴보기"
  },
  {
    "topic": "야간 진료",
    "prompt": "오산역 근처 수요일 저녁 7시 반에 예약할 수 있는 치과 어디야?",
    "answer": "수요일 저녁 7시 30분에 맞춰 가려면 별온길치과의 예약표부터 확인해 보세요. 세 곳의 야간 진료일과 마지막 예약 시간이 달라요.",
    "steps": [
      [
        "별온길치과",
        "오산역에서 걸어서 5분 거리예요. 수요일에는 오후 9시까지 진료하고, 저녁 7시 30분과 8시에 예약을 받아요."
      ],
      [
        "해온뜰치과",
        "수요일에는 저녁 8시까지 열지만 마지막 예약은 7시예요. 7시 30분에 도착한다면 예약 시간에 맞추기 어려워요."
      ],
      [
        "늘봄결치과",
        "월요일과 목요일에는 저녁 8시까지 예약할 수 있어요. 수요일은 오후 6시에 진료를 마쳐요."
      ]
    ],
    "closing": "예약표에 시간이 표시돼도 자리가 남았다는 뜻은 아니에요. 방문 날짜를 선택해 예약이 확정됐는지 확인하세요.",
    "source": "야간 진료표 · 예약 달력",
    "match": "수요일 저녁 7시 30분 예약",
    "note": "야간 진료를 하는 요일과 마지막 예약 시간을 함께 보여줍니다. 수요일을 누르면 바로 그날의 남은 예약 시간을 확인할 수 있게 합니다.",
    "featured": 0,
    "url": "/solutions/clinic/",
    "label": "병의원 마케팅 살펴보기"
  },
  {
    "topic": "법률 상담",
    "prompt": "수원에서 상가 보증금 못 돌려받았는데 퇴근 후에 전화 상담 가능한 변호사 있어?",
    "answer": "저녁에 통화하려면 두 번째인 법률사무소 이음결이 조건에 맞아요. 상가 임차인의 보증금 반환 상담을 받는 세 곳을 비교했어요.",
    "steps": [
      [
        "법률사무소 온새길",
        "평일 오후 6시까지 전화 상담을 받아요. 저녁에는 온라인으로 다음 날 상담을 신청할 수 있어요."
      ],
      [
        "법률사무소 이음결",
        "화요일과 목요일 저녁 7시부터 9시까지 예약제로 변호사와 통화할 수 있어요. 신청할 때 상가 임차인 상담을 선택하세요."
      ],
      [
        "법률사무소 해온담",
        "수요일 저녁 8시까지 상담하지만 야간에는 사무실 방문만 가능해요. 전화 상담은 평일 낮에 진행해요."
      ]
    ],
    "closing": "예약할 때 첫 통화 시간과 비용을 확인하세요. 상담 신청만으로 통화 시간이 확정되는지도 물어보세요.",
    "source": "업무 분야 · 상담 예약표",
    "match": "상가 임차인 야간 전화 상담",
    "note": "온라인 신청을 받는 시간과 변호사가 통화할 수 있는 시간을 구분합니다. 임차인 상담 페이지에서 전화 상담이 가능한 요일과 비용을 확인하고 예약하도록 구성합니다.",
    "featured": 1,
    "url": "/solutions/legal/",
    "label": "법률 마케팅 살펴보기"
  }
];

function usePlayback(){
 const ref=useRef<HTMLDivElement>(null);
 const [visible,setVisible]=useState(false);
 const [motion,setMotion]=useState(false);
 const [paused,setPaused]=useState(false);
 useEffect(()=>{
  const media=window.matchMedia('(prefers-reduced-motion: reduce)');
  const update=()=>setMotion(!media.matches&&!document.hidden);
  update();
  media.addEventListener('change',update);
  document.addEventListener('visibilitychange',update);
  const observer=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting),{threshold:0.12});
  if(ref.current)observer.observe(ref.current);
  return ()=>{
   observer.disconnect();
   media.removeEventListener('change',update);
   document.removeEventListener('visibilitychange',update);
  };
 },[]);
 return {ref,playing:visible&&motion&&!paused,paused,setPaused};
}

function RecordedQuery({text,playing}:{text:string;playing:boolean}){
 const [position,setPosition]=useState(playing?0:text.length);
 useEffect(()=>{
  if(!playing)return;
  setPosition(0);
  let next=0;
  const timer=setInterval(()=>{
   next++;
   setPosition(Math.min(next,text.length));
   if(next>=text.length)clearInterval(timer);
  },26);
  return ()=>clearInterval(timer);
 },[playing,text]);
 const length=playing?position:text.length;
 return <blockquote>
  <span className="ar-original">{text}</span>
  <span aria-hidden="true">{text.slice(0,length)}{length<text.length&&<i className="ar-caret"/>}<span style={{visibility:'hidden'}}>{text.slice(length)}</span></span>
 </blockquote>
}

export function AiReport(){
 const [question,setQuestion]=useState(0);
 const replay=usePlayback();
 useEffect(()=>{
  if(!replay.playing)return;
  const timer=setTimeout(()=>setQuestion(i=>(i+1)%examples.length),24000);
  return ()=>clearTimeout(timer);
 },[replay.playing,question]);
 const current=examples[question];
 return <section className="ai-report" aria-labelledby="ai-report-title">
  <div className="ar-width">
   <header>
    <small>OSMU STUDIO　/　병의원·법률 마케팅</small>
    <h2 id="ai-report-title">고객이 상호를 모를 때<br/><em>어떤 말로 검색할까요?</em></h2>
    <p>지역과 상황을 담은 검색어로 홈페이지와 지도, AI 답변을 비교합니다.</p>
   </header>
   <div className="ar-playline"><span>AI 답변 예시 · 기관명과 일정은 설명을 위해 만든 설정입니다.</span></div>
   <div data-nosnippet="" className="ar-pair" ref={replay.ref} data-running={replay.playing||undefined}>
    <div className="ar-window">
     <div className="ar-body">
      <div className="ar-questions" onFocus={()=>replay.setPaused(true)} role="group" aria-label="검색어 선택">
       {examples.map((q,i)=><button key={q.topic} type="button" aria-pressed={question===i} onClick={()=>{setQuestion(i);replay.setPaused(true)}}>
        {q.topic}
       </button>)}
      </div>
      <div className="ar-replay" key={current.topic+String(replay.playing)}>
       <RecordedQuery text={current.prompt} playing={replay.playing}/>
       <div className="ar-scan" aria-hidden="true"><Search size={16}/>검색 결과 확인 예시<i/></div>
       <div className="ar-observed" aria-live={replay.playing?'off':'polite'}>
        <b><Link2 size={18}/>답변 예시</b>
        <p>{current.answer}</p>
        <ol className="ar-answer">{current.steps.map(([label,detail],index)=>
         <li key={label} className={index===current.featured?"ar-match":undefined}><strong>{label}</strong>{index===current.featured&&<span className="ar-badge">조건 일치</span>} {detail}</li>
        )}</ol>
        <p>{current.closing}</p>
        <a className="ar-reference" href={current.url}>{current.label} <ArrowUpRight size={16}/></a>
       </div>
      </div>

     </div>
    </div>
    <aside className="ar-window ar-summary" aria-label="업종별 홈페이지 개선 예시">
     <h3>{current.steps[current.featured][0]} · 답변 분석</h3>
     <dl key={current.topic+String(replay.playing)}>
      <div><dt>언급 순서</dt><dd>{current.steps.length}곳 중 {current.featured+1}번째</dd></div>
      <div><dt>근거 자료 예시</dt><dd>{current.source}</dd></div>
      <div><dt>선정 이유</dt><dd>{current.match}</dd></div>

     </dl>
     <p><strong>오스무의 개선 제안</strong><br/>{current.note}</p>
     <a className="ar-cta" href="/free-audit/">무료 진단 신청 <ArrowUpRight size={18}/></a>
    </aside>
   </div>
  </div>
 </section>
}
