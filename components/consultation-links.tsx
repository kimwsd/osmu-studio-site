import {officialChannels} from '@/lib/business';

type ConsultationProps = {
 placement: 'start' | 'end' | 'bar';
 contact?: boolean;
 onNavigate?: () => void;
};

export function ConsultationLinks({placement,contact=false,onNavigate}:ConsultationProps){
 const compact=placement==='bar';
 return <div className={compact?'os-quick':'os-consult os-consult-'+placement}>
   <a onClick={onNavigate} className={compact?"os-quick-contact":"os-contact"} href={contact?"#project-brief":"/contact/"}>{compact?"문의":<>CONTACT US <span aria-hidden="true">↗</span></>}</a>
   <a onClick={onNavigate} className={compact?"os-quick-kakao":"osmu-kakao"} href={officialChannels.kakao+'/chat'} target="_blank" rel="noopener noreferrer"
      aria-label="오스무 스튜디오 카카오톡 상담 (새 창)" title="카카오톡으로 바로 상담하기">
     <svg viewBox="0 0 36 34" width="32" height="32" aria-hidden="true" focusable="false">
       <path fill="currentColor" d="M18 2C8.6 2 1 7.9 1 15.2c0 4.6 3 8.7 7.6 11L7 31.6c-.2.8.4 1.1 1 .7l6.7-4.2q1.6.3 3.3.3c9.4 0 17-5.9 17-13.2S27.4 2 18 2Z"/>
       <text x="18" y="18.6" fontFamily="Arial,sans-serif" fontWeight="900" fontSize="9.2" letterSpacing="-.4" textAnchor="middle" fill="#fee500">TALK</text>
     </svg>
     {!compact&&<span>카카오톡 상담</span>}
   </a>
 </div>;
}
