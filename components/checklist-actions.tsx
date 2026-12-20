'use client';
import {useEffect, useState} from 'react';
import {Check, Copy, ExternalLink, Link2, Mail, Share2} from 'lucide-react';
import {checklistMailto, checklistReply, checklistSubject, checklistUrl} from '@/lib/checklist-reply';

export function ChecklistActions({address}: {address?: string}) {
  const [canShare, setCanShare] = useState(false);
  const [notice, setNotice] = useState('');
  const [manual, setManual] = useState('');
  useEffect(() => setCanShare(typeof navigator.share === 'function'), []);
  const mailto = address && checklistMailto(address);

  async function copy(text: string) {
    setManual('');
    try {
      await navigator.clipboard.writeText(text);
      setNotice(text === checklistUrl ? '링크를 복사했습니다.' : '안내 문구와 링크를 복사했습니다. 대화창에 붙여넣어 주세요.');
    } catch {
      setNotice('아래 내용을 선택해 직접 복사해 주세요.');
      setManual(text);
    }
  }

  async function share() {
    setNotice('');
    setManual('');
    try {
      await navigator.share({title:checklistSubject, text:checklistReply});
    } catch (error) {
      if ((error as Error)?.name !== 'AbortError') {
        setNotice('공유할 수 없습니다. 안내 문구를 복사해 주세요.');
      }
    }
  }

  return <div className="checklist-actions">
    <div className="checklist-buttons">
      {mailto && <a className="admin-btn primary" href={mailto}><Mail size={16}/>메일 작성</a>}
      <button type="button" className={address?'admin-btn':'admin-btn primary'} onClick={()=>void copy(checklistReply)}><Copy size={16}/>안내 문구 복사</button>
      <button type="button" className="admin-btn" onClick={()=>void copy(checklistUrl)}><Link2 size={16}/>링크 복사</button>
      {canShare && <button type="button" className="admin-btn" onClick={()=>void share()}><Share2 size={16}/>공유</button>}
      {!address && <a className="admin-btn" href={checklistUrl} target="_blank" rel="noopener noreferrer">자료 열기<ExternalLink size={15}/></a>}
    </div>
    {address && <p>{mailto ? '기본 메일 앱에서 받는 사람과 내용을 확인한 뒤 전송하세요.' : '주소 형식을 확인한 후 안내 문구를 복사해 직접 보내세요.'} 직접 회신했다면 처리 상태를 ‘회신’으로 바꿔 주세요.</p>}
    <div role="status">{notice && <span>{!manual && !notice.startsWith('공유') && <Check size={16}/>}{notice}</span>}</div>
    {manual && <textarea aria-label="직접 복사할 내용" readOnly rows={manual === checklistUrl ? 2 : 6} value={manual} onFocus={e=>e.currentTarget.select()}/>}
  </div>;
}
