import {LinkArrow} from './link-arrow';
import {business, officialChannels} from '@/lib/business';
import {ArrowUpRight} from 'lucide-react';
import './company.css';

const capabilities = [
  ['journey', '고객 검색 여정 최적화', '처음 문제를 인식한 고객이 비교와 상담에 이르기까지 어떤 말을 검색하는지 조사합니다. 단계별 질문과 필요한 페이지를 검색 여정 지도에 연결합니다.'],
  ['website', '홈페이지 제작', '서비스의 대상·범위·의뢰 조건을 찾기 쉽게 배치하고 모바일에서도 문의할 수 있는 화면을 만듭니다. 페이지 구조, 반응형 사이트, 문의 동선 검수 결과를 전달합니다.'],
  ['content', '콘텐츠 제작', '상담에서 반복되는 질문에 제품 사양, 인터뷰, 공식 자료로 답합니다. 질문별 편집 계획을 세우고 서비스 소개, 블로그 원고, FAQ를 작성합니다.'],
  ['3eo', '검색·AI 속 우리 브랜드 점검 (3EO)', '고객 질문을 검색하거나 AI에 물어보고 가격·서비스 설명을 공식 안내와 비교합니다. 잘못 알려진 내용과 먼저 고칠 페이지를 표로 전달합니다.'],
  ['performance', '퍼포먼스 마케팅', '네이버·Google·Meta 등 합의한 매체에서 광고 소재와 랜딩페이지를 함께 설계합니다. 채널별 클릭과 실제 접수 기록을 비교해 다음 실험을 정합니다.'],
  ['ax', '문의·보고 업무 자동화 (AX)', '문의 메일을 분류하거나 주간 보고서 초안을 만드는 일부터 맡길 수 있습니다. 어떤 건을 자동 처리하고 어떤 건을 직원이 승인할지 실제 업무 사례로 확인합니다.'],
];

const stages = [
  ['질문 수집', '고객이 어떤 상황에서 무엇을 찾는지 상담 기록, 검색 결과, 기존 페이지를 함께 읽습니다.'],
  ['설계와 제작', '답변에 필요한 근거와 다음 행동을 정하고, 원고·화면·광고 소재와 측정 기준을 만듭니다.'],
  ['실행과 검수', '모바일 화면에서 광고 링크를 열고 문의를 제출해 랜딩, 태그, 실제 접수 기록까지 대조합니다.'],
  ['운영과 개선', '관측 기간과 지표 정의를 기록한 뒤 결과를 검토하고, 다음에 고칠 페이지와 실험 순서를 정합니다.'],
];

export function Company() {
  return <article className="osmu-about">
    <header className="about-intro"><div>
      <h1>오스무스튜디오 회사 소개</h1>
      <p className="about-lead">고객이 망설이는 곳부터<br/>함께 살펴봅니다.</p>
      <p>오스무스튜디오(OSMU STUDIO)는 고객이 제품을 찾는 순간부터 상담을 마칠 때까지의 과정을 살핍니다. 예를 들어 가격 문의가 반복되면 고객이 보는 안내부터, 예약 회신이 늦어지면 담당자가 접수를 받는 절차부터 함께 고칩니다.</p>
    </div></header>
    <section className="about-section"><h2>브랜드의 성장을 만드는 세 가지 방식</h2><dl className="about-process">
      <div><dt>발견되는 방식</dt><dd>고객이 묻는 말로 서비스를 설명하고 검색 결과와 AI 답변에서 공식 안내가 어떻게 쓰이는지 살핍니다.</dd></div>
      <div><dt>보여주는 방식</dt><dd>제품을 고를 때 필요한 사진, 비교 기준, 가격 조건을 고객이 결정하는 화면에 배치합니다.</dd></div>
      <div><dt>일하는 방식</dt><dd>예약 접수, 담당자 배정, 보고서 취합에 드는 시간을 살펴 사람이 판단할 일과 자동화할 일을 나눕니다.</dd></div>
    </dl></section>
    <section className="about-section" id="services"><h2>어떤 일을 맡길 수 있나요?</h2>
      <p>서비스를 처음 설명해야 하는 기업, 홈페이지 개편을 준비하는 팀, 방문은 늘었지만 문의 경로를 파악하기 어려운 마케팅 담당자와 함께합니다. 아래 여섯 가지 업무 중 필요한 범위를 정해 진행합니다.</p>
      <div className="about-services">{capabilities.map(([slug,name,description])=><a href={'/services/'+slug+'/'} key={slug}><h3>{name}<ArrowUpRight size={18} aria-hidden="true"/></h3><p>{description}</p></a>)}</div>
    </section>
    <section className="about-section" id="method"><h2>OSMU는 어떻게 일하나요?</h2>
      <ol className="about-process">{stages.map(([title,detail])=><li key={title}><h3>{title}</h3><p>{detail}</p></li>)}</ol>
    </section>
    <section className="about-section about-measure"><div><h2>어떤 데이터로 판단하나요?</h2><p>예를 들어 B2B 기업의 상담 요청이 줄었다면, 검색 노출·사이트 방문·문의 시작·접수 완료를 나눠 어디에서 흐름이 달라졌는지 확인합니다.</p></div>
      <dl><dt>검색과 AI 답변</dt><dd>네이버와 Google에서 질문별 노출 페이지를 비교합니다. AI 답변은 질문, 관측 날짜, 브랜드 언급, 인용 URL을 함께 기록합니다.</dd>
      <dt>광고와 유입</dt><dd>네이버·Google·Meta 광고, Instagram·YouTube 콘텐츠의 역할을 살핍니다. UTM으로 유입 경로를 구분하고 같은 기간의 캠페인과 소재를 비교합니다.</dd>
      <dt>전환과 실제 접수</dt><dd>GA4와 Google 태그 관리자(GTM)로 이벤트를 정의하고 접수 기록과 대조합니다. Meta 픽셀과 전환 API(CAPI)는 프로젝트의 동의 범위와 연동 환경에 맞춰 설정합니다.</dd></dl>
      <a href="/services/analytics/">데이터 분석·측정 업무 보기 <LinkArrow/></a>
    </section>
    <section className="about-section about-profile" id="company-info"><div><h2>회사 정보와 프로젝트 문의</h2><p>현재 운영 중인 사이트 주소, 고객이 자주 묻는 질문, 해결하고 싶은 과제를 알려주세요. 상담에서 필요한 자료와 접근 권한, 제공할 결과물, 검수 기준과 일정을 함께 정합니다.</p>
      <a className="about-contact" href="/contact/">프로젝트 문의하기 <LinkArrow/></a></div>
      <dl>{[['상호',business.name+' ('+business.englishName+')'],['대표자',business.representative],['사업자등록번호',business.registration],['소재지',business.address]].map(([term,value])=><div key={term}><dt>{term}</dt><dd>{value}</dd></div>)}
      <div><dt>이메일</dt><dd><a href={'mailto:'+business.email}>{business.email}</a></dd></div><div><dt>카카오톡</dt><dd><a href={officialChannels.kakao}>공식 채널 <LinkArrow/></a></dd></div></dl>
    </section>
  </article>;
}
