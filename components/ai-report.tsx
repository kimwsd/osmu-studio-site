'use client';

import {useEffect,useRef,useState} from 'react';
import {ArrowUpRight,Link2,Search,Pause,Play} from 'lucide-react';
import './ai-report.css';

const directions='https://osansejong.com/sub_01_6.php';
const examples=[
 {
  topic:'토요일 초진',
  prompt:'오산시 갈곶동에서 토요일에 진료하는 병원을 찾고 있어요. 오산세종병원에 처음 가는데 낮 12시에 도착해도 접수할 수 있나요?',
  answer:'토요일 낮 12시는 진료 시간 안이지만, 그때 초진 접수가 가능한지는 출발 전에 확인해야 합니다.',
  steps:[
   ['토요일 진료 시간','오산세종병원은 토요일 오전 9시부터 오후 1시까지 진료한다고 안내합니다.'],
   ['초진 접수 마감','공식 시간표에는 초진 접수 마감이 따로 표시돼 있지 않습니다. 오후 1시까지 접수할 수 있다는 뜻은 아닙니다.'],
   ['방문 전 전화','대표번호 1670-8971로 원하는 진료과를 말씀하시고 “오늘 낮 12시에 도착하면 초진 접수가 가능한가요?”라고 물어보세요.']
  ],
  url:directions, label:'진료 시간과 대표번호',
  keyword:'오산 토요일 진료 병원',source:'진료 시간표 · 초진 안내',gap:'진료 종료와 접수 마감 구분',action:'진료과별 접수 기준 표시',
  note:'환자가 알고 싶은 건 몇 시까지 도착해야 하는지입니다. 토요일 진료 시간 옆에 초진 접수 기준과 당일 문의 버튼을 함께 배치합니다.'
 },
 {
  topic:'건강검진 예약',
  prompt:'오산 건강검진센터를 알아보고 있어요. 오산세종병원 건강검진은 네이버로 예약할 수 있나요? 직접 가서 예약하려면 어디로 가야 하나요?',
  answer:'오산세종병원 건강검진센터는 네이버 간편예약, 전화 예약, 방문 예약 세 가지 방법을 안내합니다.',
  steps:[
   ['네이버 예약','병원 홈페이지의 검진예약 메뉴에서 네이버 간편예약을 선택한 뒤 원하는 검진 항목과 날짜를 확인하세요.'],
   ['전화 예약','검진 종류나 가능한 날짜를 먼저 상담하려면 1670-8971로 전화해 건강검진센터 예약을 요청하세요.'],
   ['방문 예약','병원 1층 접수 창구에서 예약할 수 있습니다. 병원은 방문 예약 시 신분증 또는 건강보험증을 지참하도록 안내합니다.']
  ],
  url:'https://osansejong.com/sub_03_2.php',label:'건강검진센터 예약 안내',
  keyword:'오산 건강검진센터 예약',source:'검진센터 예약 페이지',gap:'검진과 일반 외래 예약 구분',action:'예약 방법별 바로가기 제공',
  note:'건강검진을 검색한 사람이 일반 외래 접수 화면에서 헤매지 않도록 검진 전용 예약 링크와 전화번호, 방문 창구를 한 화면에 모읍니다.'
 },
 {
  topic:'위치·주차',
  prompt:'오산세종병원에 차로 가려는데 내비게이션에 어떤 주소를 찍으면 될까요? 병원 건물에 주차할 수 있는지, 주차비도 궁금해요.',
  answer:'내비게이션에는 ‘오산세종병원’ 또는 ‘경기도 오산시 오산로 8’을 입력하세요. 병원 건물에 지상·지하 주차장이 있습니다.',
  steps:[
   ['주소 확인','지번으로 검색할 때는 오산시 갈곶동 190-3을 입력하세요.'],
   ['차량 진입','병원 안내에 따르면 경기대로를 따라 갈곶리 삼거리에서 골목으로 들어가면 건물 주차장을 이용할 수 있습니다.'],
   ['주차 요금','공식 주차 안내에는 요금과 무료 주차 시간이 명시돼 있지 않습니다. 방문 전 1670-8971로 외래 주차 할인과 차량 등록 방법을 확인하세요.']
  ],
  url:directions,label:'오시는 길과 주차 안내',
  keyword:'오산세종병원 주차장',source:'병원 약도 · 주차 안내',gap:'진입 경로와 주차 요금 구분',action:'예약 안내에 길찾기 연결',
  note:'지도에서 찾은 주소와 실제 차량 진입로가 일치하는지 확인합니다. 주차 요금과 등록 절차는 병원에서 확인한 내용만 예약 안내에 반영합니다.'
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
    <h2 id="ai-report-title">환자가 AI에 물어볼 때<br/><em>우리 병원 정보는 정확할까요?</em></h2>
    <p>진료 시간과 예약 방법이 병원 홈페이지, 지도, AI 답변에서 일치하는지 살펴봅니다.</p>
   </header>
   <div className="ar-playline"><span>오산세종병원 · 공개 자료 기반 예시</span><ReplayButton {...replay}/></div>
   <div className="ar-pair" ref={replay.ref} data-running={replay.playing||undefined}>
    <div className="ar-window">
     <div className="ar-body">
      <div className="ar-questions" role="group" aria-label="환자 질문 선택">
       {examples.map((q,i)=><button key={q.topic} type="button" aria-pressed={question===i} onClick={()=>{setQuestion(i);replay.setPaused(true)}}>
        {q.topic}
       </button>)}
      </div>
      <div className="ar-replay" key={current.topic+String(replay.playing)}>
       <RecordedQuery text={current.prompt} playing={replay.playing}/>
       <div className="ar-scan" aria-hidden="true"><Search size={16}/>공식 안내 확인 예시<i/></div>
       <div className="ar-observed" aria-live={replay.playing?'off':'polite'}>
        <b><Link2 size={18}/>답변 예시</b>
        <p>{current.answer}</p>
        <ol className="ar-answer">{current.steps.map(([label,detail])=>
         <li key={label}><strong>{label}</strong> {detail}</li>
        )}</ol>
        <a className="ar-reference" href={current.url} target="_blank" rel="noopener noreferrer" aria-label={'오산세종병원 공식 '+current.label+' (새 창)'}>오산세종병원 · {current.label} <ArrowUpRight size={16}/></a>
       </div>
      </div>

     </div>
    </div>
    <aside className="ar-window ar-summary" aria-label="병의원 홈페이지 개선 예시">
     <h3>{current.topic} · 오스무의 점검 방법</h3>
     <dl key={current.topic+String(replay.playing)}>
      <div><dt>검색어 예시</dt><dd>{current.keyword}</dd></div>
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
