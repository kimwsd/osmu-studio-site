import {business} from '@/lib/business';
import {funnelMeta} from '@/lib/funnel-meta';
import '@/components/privacy.css';

export const metadata=funnelMeta('/privacy/transfer');

export default function PrivacyTransfer(){
  const email=<a href={'mailto:'+business.email}>{business.email}</a>;
  return <article className="policy-page">
    <header className="policy-intro">
      <p><a href="/privacy/">개인정보처리방침으로 돌아가기</a></p>
      <h1>처리 위탁·국외 이전 상세 안내</h1>
    </header>
    <div className="policy-body">
      <p>신청을 제출하면 아래 사업자가 웹 요청 전달, 접수 저장, 메일 발송을 맡습니다. 온라인 신청 정보는 제출·발송 시 암호화된 네트워크 연결을 통해 전달됩니다.</p>
      <dl>
        <dt>Vercel Inc. · 홈페이지 호스팅</dt><dd>페이지 요청 주소, 접속 시각, IP 등 사이트 제공에 필요한 접속 정보와 온라인 양식의 제출 요청을 처리합니다. 미국 사업자의 글로벌 네트워크를 거치며, 서버에서 접수 내용을 저장 서비스로 전달합니다. <a href="https://vercel.com/legal/privacy-notice">Vercel의 보관·문의 안내</a></dd>
        <dt>Supabase Pte. Ltd. · 문의 보관</dt><dd>싱가포르 데이터베이스에 신청 항목과 접수·동의 기록을 저장합니다. 오스무스튜디오의 보관 기간은 접수일부터 최대 1년입니다. 국외 이전 문의는 privacy@supabase.com으로 할 수 있습니다. <a href="https://supabase.com/legal/dpa">Supabase 처리 안내</a></dd>
        <dt>Plus Five Five, Inc. (Resend) · 이메일 발송</dt><dd>미국에서 수신 주소, 메일 본문과 발송 기록을 처리합니다. 자료를 신청하면 신청자에게 열람 링크를 보냅니다. 운영자 알림에는 접수 유형, 접수번호와 관리자 링크를 담습니다. 제공자가 공시한 일반 요금제의 이메일·로그 보관 기간은 30일입니다. 문의처는 support@resend.com입니다. <a href="https://resend.com/security/gdpr">Resend의 저장 국가·보관 안내</a></dd>
        <dt>운영자 메일함</dt><dd>오스무스튜디오는 네이버 메일과 Google Gmail에서 접수 알림을 확인합니다. 고객 연락처와 문의 본문은 로그인한 관리자 화면에서 확인합니다.</dd>
      </dl>
      <p>국외 이전에 동의하면 양식의 제출 버튼을 눌러 신청할 수 있습니다. 동의를 거부하실 수 있으며, 이 경우 온라인 양식 접수가 제한됩니다. 이메일로 문의하려면 {email}을 이용해 주세요.</p>
      <p>신청자의 연락처를 다른 사업자의 마케팅에 제공하지 않습니다. 별도 제공이 필요하면 제공받는 자와 목적·항목·기간을 안내하고 동의를 받거나 법령상 근거를 확인합니다.</p>
    </div>
  </article>;
}
