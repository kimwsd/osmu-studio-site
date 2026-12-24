'use client';

import {useEffect,useRef,useState} from 'react';
import {ArrowUpRight,Link2,Search} from 'lucide-react';
import './ai-report.css';

const examples=[
 {
  topic:'토요일 진료',prompt:'오산시 갈곶동에서 토요일에 진료하는 병원',
  answer:'갈곶동에서 토요일에 갈 병원을 찾으신다면 지도에서 진료과를 고른 뒤 이번 주 토요일 진료 여부와 접수 마감을 함께 확인해 보세요.',
  steps:[
   ['진료과 찾기','내과를 찾는다면 ‘갈곶동 토요일 내과’로 검색해 가까운 곳부터 살펴보세요. 같은 병원도 진료과마다 토요일 일정이 다를 수 있어요.'],
   ['초진 접수 마감','지도에 나온 진료 종료 시각보다 첫 방문 접수가 일찍 끝날 수 있어요. 병원 홈페이지의 토요일 시간표와 휴진 공지를 함께 보세요.'],
   ['당일 방문','“오늘 처음 가는데 낮 12시쯤 도착해도 접수되나요?”라고 물어보세요. 예약 없이 갈 수 있는지도 같이 확인하면 됩니다.']
  ],
  url:'/solutions/clinic/',label:'병의원·법률 마케팅 살펴보기',keyword:'갈곶동 토요일 내과',source:'진료과별 시간표 · 휴진 공지',gap:'초진 접수와 진료 종료 구분',action:'요일별 접수 마감과 전화 연결',
  note:'환자가 궁금한 건 지금 출발해도 접수가 되는지입니다. 지도와 홈페이지의 요일별 진료 시간을 대조하고, 초진 접수 안내 옆에 당일 문의 버튼을 둡니다.'
 },
 {
  topic:'야간 진료',prompt:'오산역 근처 저녁 7시 이후 진료하는 치과',
  answer:'퇴근 후 방문하려면 오늘 야간 진료를 하는 치과 중 저녁 7시 이후에 예약할 수 있는 곳을 찾아보세요. 늦게까지 여는 날과 실제 예약이 남은 날은 다를 수 있어요.',
  steps:[
   ['요일 확인','‘오산역 야간진료 치과’로 검색한 뒤 오늘 요일에 해당하는 진료 시간을 확인하세요.'],
   ['예약 가능 시간','예약 화면에서 저녁 7시 이후를 선택해 보세요. 남은 시간이 보이지 않으면 전화로 당일 접수가 가능한지 물어보세요.'],
   ['이동 시간','역에서 걸리는 시간을 더해 도착 예정 시각을 알려주세요. 처음 방문한다면 접수에 필요한 시간도 확인하세요.']
  ],
  url:'/solutions/clinic/',label:'진료 예약 동선 살펴보기',keyword:'오산역 야간진료 치과',source:'요일별 시간표 · 예약 달력',gap:'야간 진료일과 예약 가능일',action:'저녁 예약 시간 바로 표시',
  note:'야간 진료를 검색한 환자가 주간 시간표를 다시 읽지 않아도 되도록 야간 진료 요일과 예약 가능한 시간대를 나란히 보여줍니다.'
 },
 {
  topic:'법률 상담',prompt:'수원 상가 보증금 반환 변호사',
  answer:'수원에서 상가 임대차 상담을 찾는다면 사무소의 업무 분야에 임차인 보증금 반환이 있는지 확인해 보세요. 첫 연락 때는 계약 종료일과 아직 받지 못한 금액부터 설명하면 됩니다.',
  steps:[
   ['상담 분야','‘수원 상가 임대차 변호사’로 검색한 뒤 상가를 빌린 사람의 보증금 반환 상담을 받는지 살펴보세요.'],
   ['준비할 자료','계약서와 계약 종료를 알린 문자, 보증금 지급 내역을 날짜순으로 정리해 두세요. 서류를 보낼 곳은 사무소에 먼저 확인하세요.'],
   ['비용과 일정','“첫 상담은 몇 분이고 비용은 얼마인가요? 방문 전에 전화로 상담할 수 있나요?”라고 물어보세요.']
  ],
  url:'/solutions/legal/',label:'법률 마케팅 살펴보기',keyword:'수원 상가 임대차 변호사',source:'업무 분야 · 첫 상담 안내',gap:'임대인과 임차인 문의 구분',action:'준비 자료와 상담 신청 연결',
  note:'의뢰인이 자기 상황에 맞는 글을 찾으면 바로 상담을 준비할 수 있게 합니다. 담당 변호사가 확인한 준비 자료와 비용 확인 방법을 신청 버튼 앞에 둡니다.'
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
    <small>OSMU STUDIO　/　병의원 마케팅</small>
    <h2 id="ai-report-title">고객이 상호를 모를 때<br/><em>어떤 말로 검색할까요?</em></h2>
    <p>지역과 상황을 담은 검색어로 홈페이지와 지도, AI 답변을 비교합니다.</p>
   </header>
   <div className="ar-playline"><span>병의원·법률 검색어와 답변 예시</span></div>
   <div className="ar-pair" ref={replay.ref} data-running={replay.playing||undefined}>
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
        <ol className="ar-answer">{current.steps.map(([label,detail])=>
         <li key={label}><strong>{label}</strong> {detail}</li>
        )}</ol>
        <a className="ar-reference" href={current.url}>{current.label} <ArrowUpRight size={16}/></a>
       </div>
      </div>

     </div>
    </div>
    <aside className="ar-window ar-summary" aria-label="업종별 홈페이지 개선 예시">
     <h3>{current.topic} · 오스무의 점검 방법</h3>
     <dl key={current.topic+String(replay.playing)}>
      <div><dt>검색어 예시</dt><dd>{current.keyword}</dd></div>
      <div><dt>확인할 자료</dt><dd>{current.source}</dd></div>
      <div><dt>점검 항목</dt><dd>{current.gap}</dd></div>
      <div><dt>개선 제안</dt><dd>{current.action}</dd></div>
     </dl>
     <p>{current.note}</p>
     <a className="ar-cta" href="/free-audit/">무료 진단 신청 <ArrowUpRight size={18}/></a>
    </aside>
   </div>
  </div>
 </section>
}
