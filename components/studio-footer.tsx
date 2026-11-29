import {business} from '@/lib/business';

export function StudioFooter() {
  return (
    <footer id="studio-footer" aria-label="OSMU STUDIO 사이트 정보">
      <div className="sf-inner">
        <a className="sf-brand" href="/" aria-label="OSMU STUDIO 홈">
          <img src="/logo.svg" alt="OSMU STUDIO" width="734" height="100" />
        </a>
        <div className="sf-row">
          <div className="sf-company">
            <div className="sf-links">
              <a href="/#studio-method">OSMU STUDIO</a>
              <a href="/tools/">실무 가이드</a>
            </div>
            <address>
              <span>OSMU STUDIO · 대표 {business.representative} · 사업자등록번호 {business.registration}</span>
              <span>{business.address} · <a href={'mailto:'+business.email}>{business.email}</a></span>
            </address>
          </div>
          <div className="sf-services">
            <a href="/#studio-method">회사 소개</a>
            <a href="/services/content/">콘텐츠 기획·발행</a>
            <a href="/services/analytics/">측정·분석 안내</a>
          </div>
        </div>
        <div className="sf-bottom">
          <small>© OSMU STUDIO · 3EO</small>
          <div><a href="/privacy/">개인정보처리방침</a><a href="/terms/">이용 안내</a></div>
        </div>
      </div>
    </footer>
  );
}
