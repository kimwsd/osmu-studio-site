'use client';

import {useEffect, useRef, type ReactNode} from 'react';

export function SpeechBubbles({children}: {children: ReactNode}) {
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    if (!list.current || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting);
      visible.forEach(({target}, index) => {
        const item = target as HTMLElement;
        item.style.setProperty('--bubble-delay', index * 100 + 'ms');
        item.dataset.visible = 'true';
        observer.unobserve(item);
      });
    }, {threshold: 0.12});
    for (const item of list.current.children) observer.observe(item);
    return () => observer.disconnect();
  }, []);

  return <ul className="fn-bubbles" ref={list} role="list">{children}</ul>;
}
