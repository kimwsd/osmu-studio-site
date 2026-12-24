'use client';

import {useEffect,useRef,useState} from 'react';
import {ArrowUpRight,Link2,Search,Pause,Play} from 'lucide-react';
import './ai-report.css';

const examples=[
 {topic:'토요일 초진',prompt:'토요일에 처음 방문하려는데, 몇 시까지 접수해야 하나요?',answer:'진료가 끝나는 시간과 초진 접수 마감은 다를 수 있어요. 방문 전 토요일 초진 안내를 확인해 주세요.',source:'진료 시간표 · 초진 안내',gap:'진료 종료와 접수 마감 구분',action:'초진 접수 마감 시간 표시',note:'요일별 시간표에 초진과 재진의 접수 마감을 나눠 적고, 바로 옆에 예약 버튼을 둡니다.'},
 {topic:'야간 진료',prompt:'퇴근 후에 갈 수 있는 야간 진료 요일과 예약 방법을 알려 주세요.',answer:'방문하려는 진료과의 야간 진료 요일과 마지막 예약 가능 시간을 함께 확인해 주세요.',source:'진료과별 일정 · 예약 화면',gap:'요일별 야간 진료 여부',action:'진료과별 예약 시간 연결',note:'병원 전체 운영 시간과 진료과 일정을 구분하고, 선택한 요일에 예약할 수 있는 시간을 보여줍니다.'},
 {topic:'주차 안내',prompt:'차로 처음 방문해요. 주차장 입구가 어디고 주차 등록은 어떻게 하나요?',answer:'병원 건물과 주차장 입구가 다를 수 있어요. 오시는 길에서 차량 출입구와 주차 등록 방법을 확인해 주세요.',source:'오시는 길 · 주차 안내',gap:'차량 진입 위치와 등록 절차',action:'입구 사진과 지도 링크 추가',note:'예약 안내에서 주차장 입구 사진과 길찾기 링크를 바로 열 수 있게 하고, 주차 등록 장소를 적습니다.'}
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

function ReplayButton({paused,setPaused}:ReturnType<typeof usePlayback>){
 const Icon=paused?Play:Pause;
 return <button type="button" className="ar-play" onClick={()=>setPaused(!paused)}>
   <Icon size={14} aria-hidden="true"/>{paused?'자동 재생':'일시정지'}
 </button>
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
  },48);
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
  const timer=setTimeout(()=>setQuestion(i=>(i+1)%examples.length),9000);
  return ()=>clearTimeout(timer);
 },[replay.playing,question]);
 const current=examples[question];
 return <section className="ai-report" aria-labelledby="ai-report-title">
  <div className="ar-width">
   <header>
    <small>OSMU STUDIO　/　병의원 마케팅</small>
    <h2 id="ai-report-title">환자가 AI에 물어볼 때<br/><em>우리 병원 정보는 정확할까요?</em></h2>
    <p>진료 시간과 예약 방법이 병원 홈페이지, 지도, AI 답변에서 일치하는지 살펴봅니다.</p>
   </header>
   <div className="ar-playline"><span>환자 질문과 답변 예시</span><ReplayButton {...replay}/></div>
   <div className="ar-pair" ref={replay.ref} data-running={replay.playing||undefined}>
    <div className="ar-window">
     <div className="ar-body">
      <div className="ar-replay" key={current.topic+String(replay.playing)}>
       <RecordedQuery text={current.prompt} playing={replay.playing}/>
       <div className="ar-scan" aria-hidden="true"><Search size={16}/>병원 안내 검색 중<i/></div>
       <div className="ar-observed" aria-live={replay.playing?'off':'polite'}>
        <b><Link2 size={18}/>답변 예시</b>
        <p>{current.answer}</p>
       </div>
      </div>
      <div className="ar-questions" role="group" aria-label="환자 질문 선택">
       {examples.map((q,i)=><button key={q.topic} type="button" aria-pressed={question===i} onClick={()=>setQuestion(i)}>
        <span>0{i+1}</span>{q.topic}<b aria-hidden="true">{question===i?'선택됨':'보기 →'}</b>
       </button>)}
      </div>
     </div>
    </div>
    <aside className="ar-window ar-summary" aria-label="병의원 홈페이지 개선 예시">
     <h3>{current.topic} · 오스무의 점검 방법</h3>
     <dl key={current.topic+String(replay.playing)}>
      <div><dt>확인할 자료</dt><dd>{current.source}</dd></div>
      <div><dt>점검 항목</dt><dd>{current.gap}</dd></div>
      <div><dt>개선 제안</dt><dd>{current.action}</dd></div>
     </dl>
     <p>{current.note}</p>
     <a className="ar-cta" href="/free-audit/">우리 병원 무료 진단 신청 <ArrowUpRight size={18}/></a>
    </aside>
   </div>
  </div>
 </section>
}
