'use client';

import './consultation-links.css';
import {useRef} from 'react';
import {ArrowUpRight, MessageCircleMore, X} from 'lucide-react';
import {officialChannels} from '@/lib/business';

export function ConsultationLinks({contact,onOpen}:{contact:boolean;onOpen:()=>void}){
  const panel=useRef<HTMLDialogElement>(null);
  const close=()=>panel.current?.close();

  return <>
    <button className="os-chat-toggle" type="button" aria-haspopup="dialog" aria-controls="os-chat"
      onClick={()=>{onOpen();panel.current?.showModal()}}>
      <MessageCircleMore aria-hidden="true"/>채널톡
    </button>
    <dialog ref={panel} id="os-chat" aria-labelledby="os-chat-title"
      onClick={e=>{if(e.target===e.currentTarget)close()}}>
      <div className="os-chat-panel">
        <div className="os-chat-heading">
          <strong id="os-chat-title">오스무 스튜디오 상담</strong>
          <button type="button" onClick={close} aria-label="상담 창 닫기"><X aria-hidden="true"/></button>
        </div>
        <a className="os-chat-channel" href={officialChannels.channelTalk} target="_blank" rel="noopener noreferrer"
          aria-label="채널톡으로 상담하기 (새 창)" onClick={close}>
          <MessageCircleMore aria-hidden="true"/>채널톡으로 상담하기<ArrowUpRight aria-hidden="true"/>
        </a>
        <a className="os-chat-kakao" href={officialChannels.kakao+'/chat'} target="_blank" rel="noopener noreferrer"
          aria-label="카카오톡으로 상담하기 (새 창)" onClick={close}>
          <svg viewBox="0 0 36 34" width="24" height="24" aria-hidden="true">
            <path fill="#351e1c" d="M18 2C8.6 2 1 7.9 1 15.2c0 4.6 3 8.7 7.6 11L7 31.6c-.2.8.4 1.1 1 .7l6.7-4.2q1.6.3 3.3.3c9.4 0 17-5.9 17-13.2S27.4 2 18 2Z"/>
            <text x="18" y="18.6" fontFamily="Arial,sans-serif" fontWeight="900" fontSize="9.2" letterSpacing="-.4" textAnchor="middle" fill="#fee500">TALK</text>
          </svg>
          카카오톡으로 상담하기<ArrowUpRight aria-hidden="true"/>
        </a>
        <a className="os-chat-brief" href={contact?'#project-brief':'/contact/'} onClick={close}>
          프로젝트 문의서 작성하기 →
        </a>
      </div>
    </dialog>
  </>;
}
