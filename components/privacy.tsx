import {business} from '@/lib/business';
import {articles} from '@/lib/content';
import {PrivacyCasebook} from './privacy-casebook';
import './privacy.css';

const sections = [
  ['collection', '신청할 때 받는 정보'],
  ['retention', '보관 기간과 파기'],
  ['transfer', '처리 위탁과 국외 이전'],
  ['choices', '쿠키와 선택적 측정'],
  ['rights', '내 정보에 대한 권리'],
  ['notice', '운영자와 변경 안내'],
] as const;

export function Privacy() {
  const article = articles.find(item => item.slug === 'industry-ai-search-casebook');
  const email = <a href={'mailto:' + business.email}>{business.email}</a>;
  return <article className="policy-page">
    <header className="policy-intro">
      <h1>개인정보처리방침</h1>
      <p>상담을 신청하거나 소개서를 받을 때 어떤 정보가 필요한지, 어디에 보관하며 어떻게 삭제를 요청할 수 있는지 안내합니다.</p>
      <small>개정일 <time dateTime="2026-12-05">2026년 12월 5일</time></small>
    </header>
    <div className="policy-layout">
      <nav aria-label="개인정보처리방침 목차"><strong>목차</strong><ol>{sections.map(([id, title]) =>
        <li key={id}><a href={'#' + id}>{title}</a></li>)}</ol></nav>
      <div className="policy-body">
        <section id="collection"><h2>1. 신청할 때 받는 정보</h2>
          <p>오스무스튜디오는 신청하신 자료를 보내거나 문의에 답하기 위해 다음 정보를 처리합니다. 온라인 양식에서는 수집·이용과 국외 이전에 각각 동의를 받습니다.</p>
          <dl>
            <dt>프로젝트 문의</dt><dd>필수 항목은 회사 또는 브랜드명, 회신받을 이메일, 문의 내용입니다. 담당자 이름, 업종·주요 제품, 운영 사이트·채널, 의뢰 희망 작업, 예상 예산, 희망 착수 시점은 선택 항목이며 작업 범위와 견적을 검토하는 데 사용합니다.</dd>
            <dt>무료 진단</dt><dd>필수 항목은 웹사이트 주소 또는 브랜드명, 회신받을 이메일 또는 전화번호입니다. 해결하고 싶은 과제와 추가 메모는 선택 항목입니다.</dd>
            <dt>소개서·체크리스트</dt><dd>열람 링크를 보낼 이메일 주소를 받습니다. 웹사이트 주소는 비워 두셔도 됩니다.</dd>
            <dt>온페이지 점검 리포트</dt><dd>점검할 때는 서버가 입력한 공개 URL의 본문을 읽습니다. 후속 리포트를 신청하면 이메일과 함께 해당 주소, 점검 항목별 결과와 설명을 저장합니다.</dd>
            <dt>이메일로 직접 문의</dt><dd>발신 주소와 직접 작성한 내용·첨부자료를 확인해 회신합니다. 상담에 필요한 자료만 보내주세요.</dd>
          </dl>
          <p>온라인 신청에는 접수번호, 신청 유형·경로, 접수·동의 시각, 동의 버전과 발송 상태가 함께 기록됩니다. 동의를 거부하면 온라인 신청이 제한되며, {email}로 직접 문의할 수 있습니다.</p>
        </section>
        <section id="retention"><h2>2. 보관 기간과 파기</h2>
          <p>온라인 문의·자료 신청 기록은 접수일로부터 최대 1년간 보관합니다. 상담이나 자료 전달 목적이 끝나면 불필요한 정보를 삭제합니다. 이메일로 받은 자료도 회신·상담 목적이 끝나면 정리합니다.</p>
          <p>계약이 체결되면 담당자, 연락 일정, 계약·입금 내역을 업무에 필요한 범위에서 관리합니다. 법령에 따라 보존할 자료는 해당 근거와 기간에 따라 분리해 보관합니다.</p>
          <p>삭제할 때는 데이터베이스와 메일함뿐 아니라 운영자가 보유한 백업·내려받은 사본도 확인합니다. 전자파일은 복원할 수 없도록 삭제하고 종이 사본은 파쇄합니다. 문의 기록과 운영 백업에는 권한이 있는 담당자만 접근합니다.</p>
        </section>
        <section id="transfer"><h2>3. 처리 위탁과 국외 이전</h2>
          <p>신청을 제출하면 아래 사업자가 웹 요청 전달, 접수 저장, 메일 발송을 맡습니다. 온라인 신청 정보는 제출·발송 시 암호화된 네트워크 연결을 통해 전달됩니다.</p>
          <dl>
            <dt>Vercel Inc. · 홈페이지 호스팅</dt><dd>페이지 요청 주소, 접속 시각, IP 등 사이트 제공에 필요한 접속 정보와 온라인 양식의 제출 요청을 처리합니다. 미국 사업자의 글로벌 네트워크를 거치며, 서버에서 접수 내용을 저장 서비스로 전달합니다. <a href="https://vercel.com/legal/privacy-notice">Vercel의 보관·문의 안내</a></dd>
            <dt>Supabase Pte. Ltd. · 문의 보관</dt><dd>싱가포르 데이터베이스에 신청 항목과 접수·동의 기록을 저장합니다. 오스무스튜디오의 보관 기간은 접수일부터 최대 1년입니다. 국외 이전 문의는 privacy@supabase.com으로 할 수 있습니다. <a href="https://supabase.com/legal/dpa">Supabase 처리 안내</a></dd>
            <dt>Plus Five Five, Inc. (Resend) · 이메일 발송</dt><dd>미국에서 수신 주소, 메일 본문과 발송 기록을 처리합니다. 자료를 신청하면 신청자에게 열람 링크를 보냅니다. 운영자 알림에는 접수 유형, 접수번호와 관리자 링크를 담습니다. 제공자가 공시한 일반 요금제의 이메일·로그 보관 기간은 30일입니다. 문의처는 support@resend.com입니다. <a href="https://resend.com/security/gdpr">Resend의 저장 국가·보관 안내</a></dd>
            <dt>운영자 메일함</dt><dd>오스무스튜디오는 네이버 메일과 Google Gmail에서 접수 알림을 확인합니다. 고객 연락처와 문의 본문은 로그인한 관리자 화면에서 확인합니다.</dd>
          </dl>
          <p>국외 이전에 동의하면 양식의 제출 버튼을 눌러 신청할 수 있습니다. 동의를 거부하실 수 있으며, 이 경우 온라인 양식 접수가 제한됩니다. 이메일로 문의하려면 {email}을 이용해 주세요.</p>
          <p>신청자의 연락처를 다른 사업자의 마케팅에 제공하지 않습니다. 별도 제공이 필요하면 제공받는 자와 목적·항목·기간을 안내하고 동의를 받거나 법령상 근거를 확인합니다.</p>
        </section>
        <section id="choices"><h2>4. 쿠키와 선택적 측정</h2>
          <p>화면의 ‘쿠키·측정 설정’에서 방문 분석, 광고 측정, 상담 경로 저장을 각각 선택하거나 철회할 수 있습니다. 모두 거절해도 페이지 열람과 상담 신청을 이용할 수 있습니다.</p>
          <ul>
            <li><strong>방문 분석</strong>을 허용하면 Google Tag Manager를 통해 Google Analytics에 페이지·유입 경로, 접속 환경, 쿠키 식별자, 클릭·스크롤·참여 시간과 전환 이벤트를 보낼 수 있습니다. <a href="https://policies.google.com/privacy">Google 개인정보처리방침</a></li>
            <li><strong>광고 측정</strong>을 허용하면 Meta Pixel로 페이지 조회와 상담 완료 이벤트, 쿠키 식별자와 접속 환경을 보낼 수 있습니다. Google과 Meta의 측정 정보는 미국 등 국외에서 처리될 수 있습니다. 이름·회신 연락처·문의 본문은 이벤트 항목에서 제외합니다. <a href="https://www.facebook.com/privacy/policy/">Meta 개인정보처리방침</a></li>
            <li><strong>상담 경로 저장</strong>을 허용하면 캠페인 값(UTM), 첫 방문 경로, 유입 도메인, 마지막 인사이트 경로를 현재 탭에 기록합니다. 신청 시 캠페인 값과 페이지 경로를 접수 기록에 연결합니다.</li>
          </ul>
          <p>측정 선택은 브라우저에 최대 180일, 방문 경로는 현재 탭의 세션 동안 보관합니다. 철회하면 이후 해당 측정을 중단합니다. 사례집 카드의 닫기 상태는 현재 탭에서만 기억합니다. 관리자 로그인 상태는 관리자 브라우저에서 별도로 관리합니다.</p>
        </section>
        <section id="rights"><h2>5. 내 정보에 대한 권리</h2>
          <p>열람, 정정·삭제, 처리정지 또는 동의 철회를 원하시면 {email}로 신청할 때 사용한 연락처와 원하는 조치를 알려주세요. 대리인은 위임 확인을 거쳐 신청할 수 있습니다. 본인 확인에 필요한 사항과 처리 결과를 회신하며, 법령상 제한이 있으면 그 사유를 안내합니다.</p>
          <p>외부 상담은 개인정보침해 신고센터(118), 분쟁 조정은 개인정보분쟁조정위원회를 이용할 수 있습니다. <a href="https://privacy.kisa.or.kr/">개인정보침해 신고센터</a> · <a href="https://www.kopico.go.kr/">개인정보분쟁조정위원회</a></p>
        </section>
        <section id="notice"><h2>6. 운영자와 변경 안내</h2>
          <p>{business.name} · 대표 {business.representative}<br/>{business.address}<br/>개인정보 문의 및 권리 행사 창구　{email}</p>
          <p>이전 방침의 시행일은 2026년 11월 8일입니다. 이번 개정에서는 신청 유형별 필수·선택 항목과 저장·메일 발송 경로를 구체화했습니다. 처리 목적이나 이전 대상이 달라지면 이 페이지에서 개정 내용과 적용 시점을 안내하고, 새 동의가 필요한 경우 별도로 요청합니다.</p>
        </section>
      </div>
    </div>
    {article && <PrivacyCasebook href={'/insights/' + article.slug + '/'} cover={article.cover} />}
  </article>;
}
