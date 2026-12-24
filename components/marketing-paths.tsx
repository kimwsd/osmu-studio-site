import {specialties} from '@/lib/specialties';
import {Reveal, Trend} from './marketing-trend';
import {Search, MessagesSquare, ScanSearch} from 'lucide-react';
import s from './marketing-paths.module.css';

const paths = [
  {
    name:'법률 마케팅',
    tracks:[{
      id:'legal',label:'법률 상담',
      column:{
        heading:"사무소 소개를 읽어도 상담을 망설이는 이유는 뭘까요?",
        answer:"상담을 고민하는 사람은 내 사건을 맡는지, 첫 통화에서 무엇을 물어볼지 궁금합니다. 첫 화면에서 상담 범위와 준비 절차를 알려주세요.",
        before:"풍부한 경험으로 함께합니다",
        example:"상가 임대차 첫 상담 전, 계약서와 주고받은 통지 중 무엇을 준비할까요?",
        check:"담당 변호사가 확인한 업무 범위와 실제 접수 안내가 일치하나요?",
        read:"서비스 페이지에서 고객 질문에 답하는 방법",
        slug:"service-page-answers"
      },
       question:'상가 임대차 상담을 받으려면 무엇을 준비해야 하나요?',
      search:'지역과 업무 분야를 함께 검색한 의뢰인이 임대차 상담 페이지를 바로 찾도록 분야별 주소와 제목을 정리합니다.',
      answer:'첫 상담 방식, 비용 확인 방법, 준비 자료를 질문별로 안내합니다. 담당 변호사가 확인한 안내문과 갱신일을 함께 표시합니다.',
      proof:'전화 클릭과 상담 접수는 따로 셉니다. 같은 문의가 전화와 온라인으로 모두 들어오면 접수 번호로 한 번만 집계합니다.',
      stages:['업무 분야 조회','상담 신청','상담 일정 확정'],
      metric:'상담 확정률', formula:'일정이 정해진 신청 ÷ 중복을 뺀 상담 신청',
      href:'/work/legal/', link:'법률 상담 신청 사례'
    }]
  },
  {
    name:'병의원 마케팅',
    tracks:[{
      id:'clinic',label:'진료 예약',
      column:{
        heading:"토요일 진료를 보고 전화했는데 왜 예약이 안 될까요?",
        answer:"진료 종료 시각과 초진 접수 마감은 다를 수 있습니다. 토요일 초진을 받는지, 예약이 필요한지부터 구분해 안내하세요.",
        before:"토요일 진료 안내",
        example:"토요일 초진 접수 마감과 예약 가능 시간 확인하기",
        check:"병원 담당자가 확인한 최신 일정이 지도와 예약 화면에도 똑같이 표시되나요?",
        read:"지역 검색에서 예약까지 점검하기",
        slug:"local-seo-reviews-booking-conversion"
      },
      question:'토요일 초진도 온라인으로 예약할 수 있나요?',
      search:'지역과 진료과로 검색한 방문자가 지도에서 홈페이지로 이동해도 같은 진료시간, 접수 마감 시간, 휴진일을 확인할 수 있게 합니다.',
      answer:'초진과 재진의 예약 방법을 구분합니다. 병원에서 확인한 일정과 변경일을 공식 페이지에 적고 예약 가능한 화면으로 연결합니다.',
      proof:'예약 버튼 클릭과 병원의 확정 기록을 대조합니다. 취소와 일정 변경은 구분하고 분석 자료에서는 환자 이름과 진료 내용을 제외합니다.',
      stages:['진료시간 확인','예약 요청','예약 확정'],
      metric:'예약 확정률',formula:'확정된 예약 ÷ 중복을 뺀 예약 요청',
      href:'/work/clinic/',link:'병의원 초진 예약 사례'
    }]
  },
  {
    name:'B2B & B2C 마케팅',
    tracks:[{
      id:'b2b',label:'B2B 기업 영업',
      column:{
        heading:"자료 요청은 늘었는데 왜 미팅은 잡히지 않을까요?",
        answer:"검토자가 사내 결재를 받으려면 제품 설명과 함께 도입 조건이 필요합니다. 견적을 받는 데 필요한 정보를 자료 요청 버튼 앞에 두세요.",
        before:"솔루션 소개서 받기",
        example:"사용 인원과 연동할 시스템에 따라 견적이 어떻게 달라질까요?",
        check:"영업팀이 미팅을 제안하기 전에 반복해서 묻는 항목이 빠져 있나요?",
        read:"AI 검색 유입이 유효 문의로 이어졌는지 확인하기",
        slug:"ai-referral-qualified-leads-ga4"
      },
      question:'도입 전에 보안 요건과 견적을 함께 검토할 수 있나요?',
      search:'실무자가 찾는 기능과 구매 담당자가 비교하는 비용을 구분해 기능별 검색 페이지에서 요금표와 도입 자료로 연결합니다.',
      answer:'연동 범위와 견적 조건을 비교표로 정리합니다. 영업팀이 승인한 제품 문서와 버전을 표시해 내부 검토에 활용할 수 있게 합니다.',
      proof:'데모 신청을 영업 기록과 대조합니다. 같은 회사의 중복 신청을 합친 뒤 담당자가 다음 미팅을 잡은 기업을 확인합니다.',
      stages:['도입 자료 검토','데모 신청','영업 미팅 확정'],
      metric:'미팅 확정률',formula:'미팅을 확정한 기업 ÷ 데모 신청 기업',
      href:'/solutions/b2b-saas/',link:'B2B 도입 상담 흐름'
    },{
      id:'b2c',label:'B2C 소비자 구매',
      column:{
        heading:"검색에서 본 가격이 장바구니에서 왜 달라질까요?",
        answer:"대표 옵션과 실제 선택한 옵션이 다르면 추가 금액이 생길 수 있습니다. 검색 화면에서 본 상품을 직접 담아 가격이 바뀌는 지점을 확인하세요.",
        before:"지금 특가 확인하기",
        example:"용량별 가격과 배송비를 포함한 결제 금액 비교하기",
        check:"품절 옵션을 제외한 최저가와 구매 가능한 상품 가격이 일치하나요?",
        read:"옵션별 가격과 재고 점검하기",
        slug:"product-variant-price-stock-audit"
      },
      question:'두 옵션은 무엇이 다르고 언제 받을 수 있나요?',
      search:'용도와 옵션을 검색한 고객이 해당 상품으로 바로 이동하도록 상품명과 카테고리, 상세 페이지 제목을 맞춥니다.',
      answer:'구매 직전 확인하는 옵션 차이, 배송비, 교환 조건을 한 화면에 배치합니다. 가격과 재고는 공식 상품 정보와 대조합니다.',
      proof:'결제 시작 기록과 주문번호를 연결합니다. 결제 재시도는 한 건으로 묶고 취소·환불된 주문은 따로 확인합니다.',
      stages:['상품 비교','결제 시작','구매 완료'],
      metric:'결제 완료율',formula:'결제가 완료된 주문 ÷ 결제를 시작한 주문',
      href:'/solutions/commerce/',link:'커머스 구매 흐름'
    }]
  }
];

const benefits=[
  [Search,'SEO','고객이 실제로 쓰는 검색어를 찾아 분야별 안내 페이지와 연결합니다.'],
  [MessagesSquare,'AEO','상담 전에 반복되는 질문에 한눈에 읽히는 답을 붙입니다.'],
  [ScanSearch,'GEO','AI가 인용한 가격과 조건을 공식 문서와 대조하고 출처를 정리합니다.']
] as const;

const samples={
  legal:[[9,30],[12,30],[14,32],[13,32],[18,36],[21,35]],
  clinic:[[20,50],[22,50],[26,48],[25,50],[31,52],[34,50]],
  b2b:[[4,20],[6,25],[9,25],[8,20],[12,28],[13,25]],
  b2c:[[52,100],[62,110],[70,110],[65,100],[81,120],[90,120]]
};

function ArrowGraphic(){
  return <svg viewBox="0 0 580 245" aria-hidden="true" className={s.arrow}>
    <defs>
      <linearGradient id="os-ribbon" x2="1" y2=".32"><stop stopColor="#102c9a"/><stop offset=".28" stopColor="#79aeff"/><stop offset=".68" stopColor="#345dff"/><stop offset="1" stopColor="#1635c9"/></linearGradient>
      <linearGradient id="os-edge"><stop stopColor="#447aff"/><stop offset=".46" stopColor="#132b86"/><stop offset=".93" stopColor="#7ca2ff"/></linearGradient>
      <radialGradient id="os-shadow"><stop stopColor="#0f2884" stopOpacity=".24"/><stop offset="1" stopColor="#294aa9" stopOpacity="0"/></radialGradient>
    </defs>
    <ellipse cx="285" cy="210" rx="273" ry="30" fill="url(#os-shadow)"/>
    <path d="M28 124Q239 275 454 77L418 65L418 53L556 18L556 31L516 169L491 134Q270 326 28 124Z" fill="url(#os-edge)"/>
    <path d="M28 124Q239 275 454 77L418 53L556 18L516 156L491 121Q270 312 28 124Z" fill="url(#os-ribbon)"/>
    <path d="M28 124Q239 275 454 77M418 53L556 18" fill="none" stroke="#c4ddff" strokeWidth="2"/>
    {[0,1,2].map(i=><circle key={i} cx={78+i*42} cy={119+i*15} r={6+i*2} fill="#3359e8"/>)}
  </svg>
}

export function MarketingPaths(){
  return <div className={s.wrap} id="marketing">
    <Reveal/>
    <div className={s.hero} data-enter="">
      <div className={s.tag}>분야별 마케팅</div>
      <h1>병의원·법률·B2C·B2B<br/><em>분야별 마케팅 전략</em></h1>
      <div className={s.intro}>
        <div><h2>우리 고객은 어디에서 멈출까요?</h2>
        <p>환자는 초진 시간, 법률 상담을 원하는 분은 사건 유형, 소비자는 배송일, 기업 구매자는 도입 조건을 먼저 확인합니다. 오스무는 고객이 검색한 질문과 실제 접수 기록을 함께 살펴보고, 결정에 필요한 정보가 빠진 곳을 찾습니다.</p>
        <nav id="by-industry" aria-label="솔루션 찾기">{specialties.map(({id,name,goal})=>
          <a key={id} href={'#'+id}><strong>{name} 마케팅 ↓</strong><span>{goal}</span></a>
        )}</nav><a className={s.tasks} href="#by-task">문제별 솔루션 보기 ↓</a></div>
        <ArrowGraphic/>
      </div>
    </div>
    <div className={s.band}>
      <h2 data-enter="">검색에서 AI 답변까지<br/>세 가지 전략</h2>
      {benefits.map(([Icon,term,copy])=><div key={term} data-enter=""><Icon size={38} aria-hidden="true"/><h3>{term}</h3><p>{copy}</p></div>)}
    </div>
    <div className={s.heading} id="field-examples" data-enter="">
      <div className={s.tag}>OSMU MARKETING CASES</div>
      <h2 id="by-example">분야별 <em>전환 분석</em></h2>
      <p>지표 계산을 설명하기 위한 6주 예시 데이터입니다. 그래프 위에서 마우스를 움직이거나 원하는 주차를 터치하세요.</p>
    </div>
    {specialties.map(({id,name})=>{
      const t=paths.flatMap(path=>path.tracks).find(track=>track.id===id)!;
      const counts=samples[id];
      const rate=(j:number)=>Math.round(counts[j][0]/counts[j][1]*1000)/10;
      return <div key={t.label} id={t.id} style={{scrollMarginTop:12}} className={s.example}>
        <div className={s.caseGrid} data-enter="">
          <div className={s.stat}><span>{name} 마케팅 · 계산 예시</span>
            <h3>{t.metric}</h3>
            <strong>{rate(0)}% → {rate(5)}%</strong>
            <small>1주 대비 6주 +{Math.round((rate(5)-rate(0))*10)/10}%p</small>
            <p>{t.formula} × 100</p>
          </div>
          <Trend label={t.metric} counts={counts}/>
        </div>
        <details className={s.row}>
          <summary>{t.label} 전략과 칼럼 보기</summary>
          <div className={s.panels}><div className={s.panel}>
          <div className={s.tag}>{t.label} · 고객 질문 예시</div>
          <h3>“{t.question}”</h3>
          <ol>{t.stages.map(stage=><li key={stage}>{stage}</li>)}</ol>
          <dl>{[['SEO · 검색',t.search],['AEO · GEO 답변과 출처',t.answer],['기록 대조',t.proof]].map(([title,copy])=>
            <div key={title}><dt>{title}</dt><dd>{copy}</dd></div>)}</dl>
          <div className={s.measure}><strong>{t.metric}</strong><span>{t.formula} × 100</span></div>
          <div className={s.column}>
            <div className={s.tag}>OSMU 칼럼 · {t.label}</div>
            <h4>{t.column.heading}</h4>
            <p>{t.column.answer}</p>
            <div><b>수정 전</b><span>{t.column.before}</span></div>
            <div><b>수정 예시</b><span>{t.column.example}</span></div>
            <p><strong>게시 전 확인</strong>　{t.column.check}</p>
            <a href={'/insights/'+t.column.slug+'/'}>{t.column.read} →</a>
          </div>
          <div className={s.links}><a href={t.href}>{t.link} →</a><a href="/contact/?service=3eo">{name} 마케팅 문의 ↗</a></div>
</div></div>
        </details>
      </div>
    })}
    <div className={s.process} data-enter="">
      <div className={s.tag}>OSMU MARKETING PROCESS</div>
      <h2>분야별 마케팅 <em>진행 절차</em></h2>
      <ol>{['목표와 문의 경로 확인','검색과 AI 답변 점검','페이지와 안내 문구 개선','접수 기록과 결과 대조'].map((step,i)=><li key={step}><b>0{i+1}</b>{step}</li>)}</ol>
      <a className={s.more} href="/insights/category/aeo-geo/">AI 검색·AEO·GEO 인사이트 더 보기 →</a>
      <a className={s.cta} href="/contact/?service=3eo">분야별 마케팅 문의 ↗</a>
    </div>
  </div>
}
