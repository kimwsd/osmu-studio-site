import {business} from '@/lib/business';
import {articles} from '@/lib/content';
import {PrivacyCasebook} from './privacy-casebook';
import './privacy.css';

const sections = [
  ['collection', '신청별 처리 목적과 수집 항목'],
  ['retention', '보관 기간과 파기'],
  ['choices', '쿠키와 선택적 측정'],
  ['sharing', '제3자 제공과 안전조치'],
  ['rights', '열람·삭제 등 권리 행사'],
  ['contact', '개인정보 문의 및 피해구제'],
  ['notice', '시행일과 변경 안내'],
] as const;

const requests = [
  ['프로젝트 문의', '작업 범위를 검토하고 견적·상담에 회신합니다.', '회사 또는 브랜드명, 이메일, 문의 내용', '담당자 이름, 업종·주요 제품, 운영 사이트·채널, 희망 작업, 예산, 착수 시점'],
  ['무료 1차 진단', '검색 결과와 AI 출처, 대표 페이지를 비교해 개선안을 회신합니다.', '웹사이트 주소 또는 브랜드명, 이름, 회사명, 전화번호, 이메일', '고객 지역, 검색어·질문, 경쟁사 이름·주소, 추가 메모'],
  ['서비스 소개서', '신청을 접수하고 소개서 열람 링크를 보냅니다.', '이름, 회사명, 전화번호, 이메일', '웹사이트 주소'],
  ['체크리스트', '선택한 자료의 열람 링크를 보냅니다.', '이메일', '웹사이트 주소'],
  ['자가진단 답변 제출', '담당자가 답변을 검토해 맞춤 개선안과 관련 서비스를 이메일로 한 번 안내합니다. 같은 이메일의 최근 자료 신청 건에 연결합니다.', '이메일, 18개 문항의 응답', '제출하지 않아도 결과 열람 가능'],
  ['온페이지 점검 리포트', '공개 페이지를 분석하고 후속 점검 우선순위를 안내합니다.', '공개 URL, 업체명, 이메일, 업종, 점검 결과(항목·상태·설명)', '전화번호'],
] as const;

export function Privacy() {
  const article = articles.find(item => item.slug === 'industry-ai-search-casebook');
  const email = <a href={'mailto:' + business.email}>{business.email}</a>;
  return <article className="policy-page">
    <header className="policy-intro">
      <h1>개인정보처리방침</h1>
      <p>오스무스튜디오는 상담에 답하고, 사이트를 진단하고, 신청한 자료를 보내기 위해 개인정보를 처리합니다. 아래에서 이용한 서비스의 수집 항목과 보관 기간, 삭제 요청 방법을 확인할 수 있습니다.</p>
      <small>시행일 <time dateTime="2026-12-30">2026년 12월 30일</time></small>
    </header>
    <div className="policy-layout">
      <nav aria-label="개인정보처리방침 목차"><strong>목차</strong><ol>{sections.map(([id, title]) =>
        <li key={id}><a href={'#' + id}>{title}</a></li>)}</ol></nav>
      <div className="policy-body">
        <section id="collection"><h2>1. 신청별 처리 목적과 수집 항목</h2>
          <p>온라인 신청 시 필수 항목에 대한 수집·이용 동의를 받습니다. 선택 항목은 비워 두셔도 신청할 수 있습니다.</p>
          <table className="policy-requests">
            <caption>홈페이지 서비스별 이용 목적과 필수·선택 정보</caption>
            <thead><tr><th scope="col">서비스와 목적</th><th scope="col">필수 항목</th><th scope="col">선택 항목</th></tr></thead>
            <tbody>{requests.map(([service, purpose, required, optional]) =>
              <tr key={service}><th scope="row">{service}<span>{purpose}</span></th><td>{required}</td><td>{optional}</td></tr>
            )}</tbody>
          </table>
          <p>자가진단 답변은 작성 중인 브라우저에 저장되며 ‘처음부터 다시’로 지울 수 있습니다. 같은 탭에서 자료 신청 직후 진단을 열면 신청 이메일을 자동 입력합니다. 답변은 별도로 동의하고 제출할 때만 접수됩니다. 제출 후 브라우저를 초기화해도 접수 기록은 남습니다.</p>
          <p>이메일로 직접 문의하면 발신 주소, 작성한 내용과 첨부파일을 확인해 회신합니다. 첨부자료에는 상담에 필요한 정보만 담아 주세요.</p>
          <p>온라인 신청에는 접수번호, 신청 유형·경로, 접수·동의 시각, 동의 버전과 발송 상태가 함께 기록됩니다. 동의를 거부하면 온라인 신청이 제한되며, {email}로 직접 문의할 수 있습니다.</p>
          <p><a id="transfer" href="/privacy/transfer/">처리 위탁·국외 이전 상세 안내</a></p>
        </section>
        <section id="retention"><h2>2. 보관 기간과 파기</h2>
          <p>온라인 문의·자료 신청 기록은 접수일로부터 최대 1년간 보관합니다. 상담이나 자료 전달 목적이 끝나면 불필요한 정보를 삭제합니다. 이메일로 받은 자료도 회신·상담 목적이 끝나면 정리합니다.</p>
          <p>계약이 체결되면 담당자, 연락 일정, 계약·입금 내역을 업무에 필요한 범위에서 관리합니다. 법령에 따라 보존할 자료는 해당 근거와 기간에 따라 분리해 보관합니다.</p>
          <p>파기 대상에는 접수 데이터베이스와 메일함, 운영자가 보유한 백업·내려받은 사본이 포함됩니다. 전자파일은 복원할 수 없도록 삭제하고 종이 사본은 파쇄합니다.</p>
        </section>
        <section id="choices"><h2>3. 쿠키와 선택적 측정</h2>
          <p>공개 페이지 하단의 ‘쿠키·측정 설정’에서 방문 분석, 광고 측정, 상담 경로 저장을 각각 선택하거나 철회할 수 있습니다. 모두 거절해도 페이지 열람과 상담 신청을 이용할 수 있습니다.</p>
          <ul>
            <li><strong>방문 분석 · 네이버 애널리틱스</strong>를 허용하면 방문 수, 인기 페이지와 유입 경로를 분석하기 위해 공개 페이지를 볼 때 네이버㈜에 방문 주소(캠페인 정보 등 포함), 이전 페이지 주소, 접속 시각, IP 주소, 브라우저·화면 정보와 쿠키 식별자를 전송합니다. 관리자 페이지와 문의 양식 입력값은 측정 대상에서 제외합니다. Google 방문 분석과 별도로 선택할 수 있습니다. 철회하면 이후 전송을 중단하고 이 사이트의 wcs_bt 쿠키를 삭제합니다. 네이버 도메인의 쿠키는 브라우저 설정에서 삭제하거나 차단할 수 있습니다. <a href="https://analytics.naver.com/popup/termofuse.html">네이버 애널리틱스 이용약관</a> · <a href="https://www.naver.com/rules/privacy.html">네이버 개인정보처리방침</a></li>
            <li><strong>방문 분석 · Google Analytics</strong>을 허용하면 Google Tag Manager를 통해 Google Analytics에 페이지·유입 경로, 접속 환경, 쿠키 식별자, 클릭·스크롤·참여 시간과 전환 이벤트를 보낼 수 있습니다. <a href="https://policies.google.com/privacy">Google 개인정보처리방침</a></li>
            <li><strong>광고 측정</strong>을 허용하면 Meta Pixel로 페이지 조회와 상담 완료 이벤트, 쿠키 식별자와 접속 환경을 보낼 수 있습니다. Google과 Meta의 측정 정보는 미국 등 국외에서 처리될 수 있습니다. 이름·회신 연락처·문의 본문은 이벤트 항목에서 제외합니다. <a href="https://www.facebook.com/privacy/policy/">Meta 개인정보처리방침</a></li>
            <li><strong>상담 경로 저장</strong>을 허용하면 캠페인 값(UTM), 첫 방문 경로, 유입 도메인, 마지막 인사이트 경로를 현재 탭에 기록합니다. 신청 시 캠페인 값과 페이지 경로를 접수 기록에 연결합니다. 알려진 AI 서비스에서 유입된 경우 서비스명과 구분 근거(캠페인 값 또는 유입 도메인)를 함께 기록합니다. AI에 입력한 질문이나 대화 내용은 수집하지 않습니다.</li>
          </ul>
          <p>측정 선택은 해당 브라우저에서 180일간 유효합니다. 방문 경로와 사례집 카드의 닫기 상태는 현재 탭의 세션 동안 기억합니다. 선택을 바꾸려면 ‘쿠키·측정 설정’을 열고 ‘직접 선택’ 후 저장하거나 ‘모두 거절’을 누르세요. 철회한 항목의 측정은 그때부터 중단합니다.</p>
        </section>
        <section id="sharing"><h2>4. 제3자 제공과 안전조치</h2>
          <p>신청자의 연락처나 문의 내용을 다른 사업자의 마케팅에 제공하지 않습니다. 별도 제공이 필요하면 제공받는 자, 목적, 항목, 보유 기간을 알리고 동의를 받거나 법령상 근거에 따라 처리합니다.</p>
          <p>온라인 신청 정보는 암호화된 연결을 통해 전송합니다. 접수 기록과 운영 백업은 권한이 있는 담당자가 열람합니다. 운영자 알림 메일에는 접수 유형·접수번호·관리자 링크를 담고, 연락처와 문의 내용은 로그인한 관리자 화면에서 확인합니다.</p>
        </section>
        <section id="rights"><h2>5. 열람·삭제 등 권리 행사</h2>
          <ol>
            <li><strong>요청하기.</strong> {email}로 신청 당시 사용한 연락처와 원하는 조치(열람, 정정, 삭제, 처리정지, 동의 철회)를 알려주세요. 접수번호가 있다면 함께 적어 주시면 해당 신청을 찾는 데 도움이 됩니다.</li>
            <li><strong>본인 확인.</strong> 담당자가 요청자와 접수 기록을 대조합니다. 법정대리인이나 위임받은 대리인도 신청할 수 있으며, 이 경우 대리 권한을 확인합니다.</li>
            <li><strong>결과 안내.</strong> 처리 결과를 요청자에게 회신합니다. 법령에 따라 보존해야 하는 항목 등 요청이 제한되는 경우 그 항목과 이유를 안내합니다.</li>
          </ol>
        </section>
        <section id="contact"><h2>6. 개인정보 문의 및 피해구제</h2>
          <p><strong>{business.name} 개인정보 문의·열람청구 창구</strong><br/>대표 {business.representative} · {email}<br/>{business.address}</p>
          <ul>
            <li>개인정보 침해 신고·상담은 <a href="https://privacy.kisa.or.kr/">한국인터넷진흥원 개인정보침해 신고센터</a>(국번 없이 118)에서 접수합니다.</li>
            <li>개인정보 분쟁의 조정을 원하시면 <a href="https://www.kopico.go.kr/">개인정보분쟁조정위원회</a>에 신청할 수 있습니다.</li>
          </ul>
        </section>
        <section id="notice"><h2>7. 시행일과 변경 안내</h2>
          <p>이 방침은 <time dateTime="2026-12-30">2026년 12월 30일</time>부터 적용합니다. 이전 방침의 시행일은 2026년 12월 20일입니다. 네이버 애널리틱스의 측정 항목과 별도 선택 및 철회 방법을 추가했습니다.</p>
          <p>처리 목적, 수집 항목, 이전 대상 등 방침이 바뀌면 변경 내용과 적용일을 이 페이지에 공개합니다. 새 동의가 필요한 경우에는 해당 신청 화면에서 별도로 요청합니다.</p>
        </section>
      </div>
    </div>
    {article && <PrivacyCasebook href={'/insights/' + article.slug + '/'} cover={article.cover} />}
  </article>;
}
