import {officialChannels} from '@/lib/business';
import './consultation-links.css';

export function ConsultationLinks({contact,onNavigate}:{contact:boolean;onNavigate:()=>void}){
 return <div className="os-direct">
  <a className="os-contact" href={contact?'#project-brief':'/contact/'} onClick={onNavigate} aria-label="프로젝트 문의하기">
   <span lang="en">Contact us</span><span>문의</span>
  </a>
  <a className="os-kakao" href={officialChannels.kakao+'/chat'} target="_blank" rel="noopener noreferrer"
    aria-label="카카오톡 상담 (새 창)" title="카카오톡 상담" onClick={onNavigate}>
   <svg viewBox="0 0 36 34" width="28" height="28" aria-hidden="true">
    <path fill="currentColor" d="M18 2C8.6 2 1 7.9 1 15.2c0 4.6 3 8.7 7.6 11L7 31.6c-.2.8.4 1.1 1 .7l6.7-4.2q1.6.3 3.3.3c9.4 0 17-5.9 17-13.2S27.4 2 18 2Z"/>
    <text x="18" y="18.6" fontFamily="Arial,sans-serif" fontWeight="900" fontSize="9.2" letterSpacing="-.4" textAnchor="middle" fill="#fee500">TALK</text>
   </svg>
   <span>카카오톡 상담</span>
  </a>
 </div>;
}
