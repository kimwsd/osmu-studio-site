'use client';

import {useEffect, useRef, useState} from 'react';
import {BookOpen, X} from 'lucide-react';

const dismissalKey = 'osmu-casebook-dismissed';

export function PrivacyCasebook({href, cover}: {href: string; cover?: string}) {
  const [open, setOpen] = useState(false);
  const launcher = useRef<HTMLButtonElement>(null);
  const interacted = useRef(false);

  useEffect(() => {
    try { if (sessionStorage.getItem(dismissalKey)) return; } catch {}
    const reveal = () => {
      if (window.scrollY < window.innerHeight * 0.6 || interacted.current) return;
      window.removeEventListener('scroll', reveal);
      setOpen(true);
    };
    window.addEventListener('scroll', reveal, {passive: true});
    reveal();
    return () => window.removeEventListener('scroll', reveal);
  }, []);

  function close() {
    interacted.current = true;
    setOpen(false);
    try { sessionStorage.setItem(dismissalKey, '1'); } catch {}
    launcher.current?.focus({preventScroll: true});
  }

  return <aside className="casebook-widget" aria-label="추천 인사이트" onKeyDown={event => {
    if (open && event.key === 'Escape') close();
  }}>
    <button ref={launcher} className="casebook-launcher" type="button" aria-expanded={open}
      aria-controls="casebook-panel" onClick={() => {
        if (open) close();
        else { interacted.current = true; setOpen(true); }
      }}><BookOpen size={18} aria-hidden="true"/> 사례집</button>
    <div id="casebook-panel" className="casebook-panel" hidden={!open}>
      <button className="casebook-close" type="button" aria-label="사례집 안내 닫기" onClick={close}><X size={18} aria-hidden="true"/></button>
      {cover && <img src={cover} alt="12개 업종 고객의 구매 질문을 다룬 AI 검색 사례집 표지" width="320" height="180" />}
      <div className="casebook-copy"><h2>12개 업종의 AI 검색 사례집</h2>
      <p>제조 견적부터 숙소 예약까지, 고객이 구매 전에 던지는 질문을 가상 사례로 살펴보세요.</p>
      <a href={href}>업종별 사례 읽기 <span aria-hidden="true">↗</span></a></div>
    </div>
  </aside>;
}
