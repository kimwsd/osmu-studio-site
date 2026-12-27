import {weeks,channels} from './sample-reports';
import c from './report-figures.module.css';

const blue='#3058dd', slate='#889ab9';
const counts=weeks.map(w=>w.reduce((n,row)=>n+row[1],0));
const sum=(v:number[])=>v.reduce((a,b)=>a+b,0);
const total=sum(counts.slice(4));
const byChannel=channels.map((_,i)=>weeks.map(w=>w[i][1]));

function Trend({series=counts}:{series?:number[]}){
 const top=Math.max(...series);
 const xy=series.map((n,i)=>[18+i*40,82-54*n/top]);
 const points=xy.map(p=>p.join(',')).join(' ');
 return <svg viewBox="0 0 316 110" role="img" aria-label={'1주부터 8주까지 문의 접수 건수 '+series.join(', ')}>
  <rect x="158" y="2" width="158" height="106" rx="8" fill="#eef3ff"/>
  {[28,55,82].map(y=><path key={y} d={'M8 '+y+'H308'} stroke="#dce3f0" strokeDasharray="3 3"/>)}
  <polygon points={'18,82 '+points+' 298,82'} fill="#3058dd" opacity=".08"/>
  <polyline points={points} stroke={blue} strokeWidth="2.6" fill="none" strokeLinejoin="round"/>
  {xy.map(([x,y],i)=><g key={x} textAnchor="middle" fontSize="12" fontWeight="600">
   <circle cx={x} cy={y} r="4" stroke="white" strokeWidth="1.5" fill={i<4?slate:blue}/>
   <text x={x} y={y-9} fill="#172950">{series[i]}</text>
   <text x={x} y="101" fill="#536480">{i+1}주</text>
  </g>)}
 </svg>
}

type Row=[string,number];
function Bars({title,rows,max,unit='건'}:{title:string;rows:Row[];max:number;unit?:string}){
 return <div className={c.bars}><strong>{title}</strong>{rows.map(([label,n],i)=><div key={label}>
  <span>{label}</span><div><i style={{width:n/max*100+'%',background:i===0?blue:slate}}/></div><b>{n}{unit}</b>
 </div>)}</div>
}

function IndexRing(){
 return <div className={c.ring}>
  <svg viewBox="0 0 100 100" role="img" aria-label="제품 20개 중 15개 색인, 75퍼센트">
   <circle cx="50" cy="50" r="41" fill="none" stroke="#e4eaf6" strokeWidth="10"/>
   <circle cx="50" cy="50" r="41" fill="none" stroke={blue} strokeWidth="10" pathLength="100" strokeDasharray="75 25" transform="rotate(-90 50 50)"/>
   <text x="50" y="56" textAnchor="middle" fill="#172950" fontWeight="700" fontSize="20">75%</text>
  </svg>
  <Bars title="제품 페이지 20개" rows={[[ '수집',18],['색인',15]]} max={20} unit="개"/>
 </div>
}

const screens=[
 ['검색 결과','제품 소개','제품과 설비 안내','브래킷 소량 제작','알루미늄 · 견적 조건'],
 ['주문 조건','소량은 별도 문의','자세히 보기','표준형 50개부터','맞춤형은 도면 검토'],
 ['규격표','모델 미선택','문의하기','A형 브래킷 선택','이 제품 견적 요청'],
 ['견적 요청','도면 첨부 필수','파일을 선택하세요','수량과 연락처','도면은 별도 전달'],
 ['접수 확인','클릭 시 완료 처리','요청 보내기','접수 완료 #023','이메일로 회신 예정'],
 ['납기 안내','출고까지 7~10일','상세 일정 문의','도면 승인 후 산정','출고일 별도 안내'],
 ['가격 안내','비용 별도 문의','견적 요청','기본 가공비 포함','표면 처리는 선택'],
 ['측정 기준','버튼 클릭 수','재시도도 포함','고유 접수 번호','중복·테스트 제외'],
 ['도면 안내','파일 첨부','형식은 별도 문의','도면 제출 절차','형식 · 보안 경로'],
 ['제품 정보','이전 모델명','구조화 데이터','브래킷 A형','화면과 정보 일치'],
 ['영업 관리','문의 접수','계약 결과 미집계','접수 번호로 연결','견적 발송 · 계약 여부'],
 ['검색 수집','제품 목록만 표시','상세 링크 누락','제품별 상세 링크','브래킷 · 커버']
];
function Pair({id}:{id:number}){
 const [section,...lines]=screens[id];
 return <div className={c.pair} data-comparison>{[0,1].map(k=>{
  const ink=k?blue:'#50617a';
  const [title,detail]=lines.slice(k*2,k*2+2);
  return <div key={k}><b style={{color:ink}}>{k?'개선 시안':'변경 전 예시'}</b>
   <svg viewBox="0 0 196 135" role="img" aria-label={[section,title,detail].join(' · ')}>
    <rect x="1" y="1" width="194" height="133" rx="10" fill="#fff" stroke={k?'#9ab6fc':'#d1dae7'}/>
    {[14,22,30].map(x=><circle key={x} cx={x} cy="13" r="2.3" fill={k?'#91abf4':'#bec8d8'}/>)}
    <rect x="43" y="9" width="140" height="8" rx="4" fill="#edf1f7"/>
    <path stroke="#e4eaf3" d="M1 25H195"/>
    <text x="13" y="46" fill={ink} fontSize="14" fontWeight="600">{section}</text>
    <text x="13" y="71" fill="#182339" fontSize="17" letterSpacing="-.6" fontWeight="700">{title}</text>
    <rect x="12" y="86" width="172" height="35" rx="6" fill={k?blue:'#e9eef5'}/>
    <text x="98" y="109" fontSize="15" textAnchor="middle" fill={k?'white':'#36455b'} fontWeight="600">{detail}</text>
   </svg></div>
 })}</div>
}
function Steps({steps,active}:{steps:string[];active?:number}){
 return <div className={c.steps}>{steps.map((t,i)=><div key={t} data-active={active===i}><small>0{i+1}</small>{t}</div>)}</div>
}

function Survey({page}:{page:number}){
 if(page===0)return <IndexRing/>;
 if(page>=2&&page<=4)return <><Bars title="제품 페이지 점검" rows={[[ '목록',20],['수집',18],['색인',15]]} max={20} unit="개"/>{page===2&&<Pair id={11}/>}</>;
 if(page===10||page===11)return <Bars title="AI 답변 8건" rows={[[ '브랜드 언급',5],['공식 링크',3]]} max={8}/>;
 if(page===12)return <Bars title="공식 출처가 있는 답변" rows={[[ '자사',3],['A사',5]]} max={8}/>;
 if(page===13)return <Trend/>;
 if(page===14)return <Steps steps={['링크 복구','문구 수정','접수 검사','재관측']}/>;
 return <Pair id={page===1?1:[0,1,5,9,2][page-5]}/>;
}
function Citations({page}:{page:number}){
 if(page===0||page===5)return <Bars title="공식 사이트 인용 · 답변 8건 기준" rows={[[ '자사',3],['A사',5]]} max={8}/>;
 if(page===6)return <Bars title="자사 언급 5건" rows={[[ '링크 있음',3],['이름만',2]]} max={5}/>;
 if(page===7)return <Steps steps={['질문 고정','환경 기록','응답 저장','출처 대조']}/>;
 const [x,y]=[['자사 + A사','A사'],['자사','자사 + A사'],['A사','A사'],['외부 글','외부 글']][page-1];
 return <><div className={c.sources}><span>환경 X　{x}</span><span>환경 Y　{y}</span></div><Pair id={[1,8,5,6][page-1]}/></>;
}
function Monthly({page}:{page:number}){
 if(page===1)return <Bars title="방문 대비 접수율 · 0~5%" rows={[[ '최근 4주',4.62],['직전 4주',3.76]]} max={5} unit="%"/>;
 if(page===6)return <Bars title="최근 4주 문의 49건" rows={channels.map((t,i):Row=>[t,sum(byChannel[i].slice(4))])} max={total}/>;
 if(page>=7)return <Pair id={[7,10,1][page-7]}/>;
 const series=page>=2&&page<=4?byChannel[page-2]:counts;
 return <><div className={c.sources}><span>직전 4주　{sum(series.slice(0,4))}건</span><span>최근 4주　{sum(series.slice(4))}건</span></div><Trend series={series}/></>;
}

export function ReportFigure({index,page}:{index:number;page:number}){
 return <figure data-figure className={c.figure}>
  {index===0?<Survey page={page}/>:index===1?<Citations page={page}/>:index===2?<><Steps steps={['탐색','비교','검토','전환']} active={page}/><Pair id={[0,5,3,4][page]}/></>:index===3?<><Steps steps={['제품','조건','이동','입력','확인']} active={page}/><Pair id={page}/></>:<Monthly page={page}/>}
  <figcaption>{['검색·AI 진단','인용 출처 비교','고객 여정','화면 개선안','월간 성과'][index]} · 가상 데이터와 설명용 시안</figcaption>
 </figure>
}

export function Cover({dashboard=false}:{dashboard?:boolean}){
 return <div className={c.cover}>
  <span>{dashboard?'성과 대시보드':'컨설팅 보고서 5종'}</span>
  <span>{dashboard?'최근 4주 문의 '+total+'건':'검색·AI 통합 진단'}</span>
  {dashboard?<Trend/>:<IndexRing/>}
 </div>
}
