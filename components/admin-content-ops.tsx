'use client';

import {useEffect, useState, type FormEvent, type RefObject} from 'react';
import {cmsClient} from '@/lib/cms-client';
import {availableStages, cleanItem, draftPrompt, emptyItem, signals, stages, validateItem, validateObservation, type Item, type ItemInput, type Observation, type ObservationInput} from '@/lib/content-ops';
import './admin-content-ops.css';

type Client = {id: string; name: string; company: string};
const initialObservation = (): ObservationInput => ({
  checked_on: new Intl.DateTimeFormat('en-CA', {timeZone:'Asia/Seoul'}).format(new Date()), platform:'', signal:'search', evidence_url:'', cited_url:'', notes:'',
});
const errorText = (e: unknown) => typeof e === 'object' && e && 'message' in e ? String(e.message) : '작업을 완료하지 못했습니다.';

export function AdminContentOps({readonly, onDirty, saveRef}: {
  readonly: boolean;
  onDirty: (dirty: boolean) => void;
  saveRef: RefObject<(() => Promise<void>) | null>;
}) {
  const [clients, setClients] = useState<Client[]>([]);
  const [clientId, setClientId] = useState('');
  const [items, setItems] = useState<Item[]>([]);
  const [selected, setSelected] = useState<Item>();
  const [form, setForm] = useState<ItemInput>(emptyItem);
  const [observations, setObservations] = useState<Observation[]>([]);
  const [observation, setObservation] = useState(initialObservation);
  const [observationBase, setObservationBase] = useState(observation);
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const dirty = !readonly && JSON.stringify(form) !== JSON.stringify(selected ? cleanItem(selected) : emptyItem);
  const observationDirty = JSON.stringify(observation) !== JSON.stringify(observationBase);
  useEffect(() => {
    onDirty(dirty || observationDirty);
    return () => onDirty(false);
  }, [dirty, observationDirty, onDirty]);

  useEffect(() => {
    if (readonly) return;
    let current = true;
    void (async () => {
      try {
        const {data,error} = await cmsClient().from('crm_leads').select('id,name,company').is('archived_at',null).order('company').order('id');
        if (error) throw error;
        if (current) setClients(data || []);
      } catch (e) { if (current) setError(errorText(e)); }
    })();
    return () => { current = false; };
  }, [readonly]);

  useEffect(() => {
    if (readonly || !clientId) return;
    let current = true;
    setLoading(true);
    void (async () => {
      try {
        const {data,error} = await cmsClient().from('content_ops_items').select('*').eq('client_id',clientId).order('updated_at',{ascending:false});
        if (error) throw error;
        if (current) setItems(data || []);
      } catch (e) { if (current) setError(errorText(e)); }
      finally { if (current) setLoading(false); }
    })();
    return () => { current = false; };
  }, [readonly, clientId]);

  const selectedId = selected?.id;
  useEffect(() => {
    if (readonly || !selectedId) return;
    let current = true;
    void (async () => {
      try {
        const {data,error} = await cmsClient().from('content_ops_observations').select('*').eq('item_id',selectedId).order('checked_on',{ascending:false}).order('created_at',{ascending:false});
        if (error) throw error;
        if (current) setObservations(list => [...list.filter(item => !data?.some(row => row.id === item.id)), ...(data || [])].sort((a,b) => b.checked_on.localeCompare(a.checked_on)));
      } catch (e) { if (current) setError(errorText(e)); }
    })();
    return () => { current = false; };
  }, [readonly, selectedId]);

  function resetObservation() {const next = initialObservation();setObservation(next);setObservationBase(next);}

  function choose(item?: Item) {
    setSelected(item);
    setForm(item ? cleanItem(item) : emptyItem);
    setObservations([]);
    resetObservation();
    setError('');
    setMessage('');
  }
  function field<K extends keyof ItemInput>(key: K, value: ItemInput[K]) {
    setForm(previous => ({...previous,[key]:value}));
  }
  function observedField<K extends keyof ObservationInput>(key: K, value: ObservationInput[K]) {
    setObservation(previous => ({...previous,[key]:value}));
  }
  async function saveItem() {
    if (!clientId || readonly || busy || loading) throw new Error('현재 저장할 수 없습니다.');
    const issue = validateItem(form, selected);
    if (issue) throw new Error(issue);
    setBusy(true);
    const payload = cleanItem(form);
    try {
      const table = cmsClient().from('content_ops_items');
      const result = selected
        ? await table.update(payload).eq('id',selected.id).eq('client_id',clientId).eq('revision',selected.revision).select().maybeSingle()
        : await table.insert({...payload,client_id:clientId}).select().single();
      if (result.error?.code === '23505') throw new Error('이 고객사의 같은 채널에 동일한 질문이 있습니다. 기존 항목을 확인해 주세요.');
      if (result.error) throw result.error;
      if (!result.data) throw new Error('다른 창에서 변경했습니다. 입력을 별도 복사한 뒤 화면을 새로고침해 주세요.');
      const row: Item = result.data;
      setItems(list => [row,...list.filter(item => item.id !== row.id)]);
      setSelected(row);
      setForm(cleanItem(row));
      setMessage('작업을 저장했습니다.');
    } finally { setBusy(false); }
  }
  async function saveObservation() {
    if (!selected || selected.stage !== 'published' || readonly || busy) throw new Error('발행 기록을 먼저 저장해 주세요.');
    const issue = validateObservation(observation);
    if (issue) throw new Error(issue);
    const clean = {...observation,platform:observation.platform.trim(),evidence_url:observation.evidence_url.trim(),cited_url:observation.cited_url.trim(),notes:observation.notes.trim()};
    if (clean.signal !== 'citation') clean.cited_url = '';
    setBusy(true);
    try {
      const {data,error} = await cmsClient().from('content_ops_observations').insert({...clean,item_id:selected.id}).select().single();
      if (error) throw error;
      setObservations(list => [data,...list].sort((a,b) => b.checked_on.localeCompare(a.checked_on)));
      resetObservation();
      setMessage('성과 점검을 기록했습니다.');
    } finally { setBusy(false); }
  }
  useEffect(() => {
    saveRef.current = async () => {
      if (observationDirty && dirty) throw new Error('작업과 성과 기록을 각각 저장해 주세요.');
      if (observationDirty) await saveObservation();
      else if (dirty) await saveItem();
    };
    return () => { saveRef.current = null; };
  });
  function submit(event: FormEvent, save: () => Promise<void>) {
    event.preventDefault();
    setError('');
    setMessage('');
    void save().catch(e => setError(errorText(e)));
  }

  return <div className="ops-workspace content-ops">
    <div className="workspace-page-title"><div><span className="workspace-eyebrow">3EO / CONTENT OPERATIONS</span><h1>질문에서 성과까지</h1><p>고객사가 답해야 할 질문을 골라 초안을 검토하고, 발행 후 결과를 다음 기획에 반영하세요.</p></div></div>
    {readonly && <p className="admin-notice">관리자 로그인 후 고객사별 콘텐츠 작업을 관리할 수 있습니다.</p>}
    {error && <p className="admin-notice error" role="alert">{error}</p>}
    {message && <p className="admin-notice" role="status">{message}</p>}
    {!readonly && <>
      <section className="ops-card content-ops-client">
        <label>CRM 고객사<select value={clientId} disabled={busy || dirty || observationDirty} onChange={e => {choose();setItems([]);setClientId(e.target.value);}}>
          <option value="">고객사 선택</option>{clients.map(c => <option key={c.id} value={c.id}>{c.company || c.name}{c.company ? ' · ' + c.name : ''}</option>)}
        </select></label>
        <p>이 메뉴는 OSMU 내부 관리자용입니다. 환자·상담자 개인정보 대신 공개 질문과 공개 근거만 기록하세요.</p>
      </section>
      {clientId && <div className="content-ops-grid">
        <section className="ops-card content-ops-queue"><div className="content-ops-heading"><h2>작업 목록</h2><button type="button" className="admin-btn" disabled={busy || dirty || observationDirty || loading} onClick={() => choose()}>새 질문</button></div>
          {loading ? <p role="status">작업을 불러오는 중입니다.</p> : items.length === 0 ? <p>아직 등록된 질문이 없습니다.</p> : items.map(item =>
            <button type="button" key={item.id} className="content-ops-row" aria-pressed={selectedId === item.id} disabled={busy || dirty || observationDirty || selectedId === item.id} onClick={() => choose(item)}>
              <strong>{item.question}</strong><small>{stages[item.stage]} · {item.channel === 'naver' ? '네이버 블로그' : '홈페이지'} · {item.origin === 'observed' ? '관측' : '가설'}</small>
            </button>)}
        </section>
        <div className="content-ops-detail">
          <form className="ops-card content-ops-form" onSubmit={e => submit(e,saveItem)}>
            <div className="content-ops-heading"><h2>{selected ? '콘텐츠 작업' : '새 질문'}</h2>{selected && <span>{stages[selected.stage]}</span>}</div>
            <fieldset disabled={busy || loading}>
              <label>고객 질문<input required maxLength={400} value={form.question} onChange={e => field('question',e.target.value)} placeholder="예: 첫 방문 전에 무엇을 준비해야 하나요?"/></label>
              <div className="content-ops-fields">
                <label>질문 근거<select value={form.origin} onChange={e => field('origin',e.target.value as ItemInput['origin'])}><option value="idea">가설 · AI 제안 포함</option><option value="observed">직접 관측</option></select></label>
                <label>근거 URL<input type="url" maxLength={2000} required={form.origin === 'observed'} value={form.source_url} onChange={e => field('source_url',e.target.value)}/></label>
                <label>채널<select value={form.channel} onChange={e => field('channel',e.target.value as ItemInput['channel'])}><option value="website">홈페이지</option><option value="naver">네이버 블로그</option></select></label>
                <label>제작 방식<select value={form.action} onChange={e => field('action',e.target.value as ItemInput['action'])}><option value="new">신규 글</option><option value="refresh">기존 글 보강</option></select></label>
              </div>
              {form.action === 'refresh' && <label>보강할 기존 글 URL<input type="url" required maxLength={2000} value={form.existing_url} onChange={e => field('existing_url',e.target.value)}/></label>}
              <label className="content-ops-check"><input type="checkbox" checked={form.clinical_review} onChange={e => field('clinical_review',e.target.checked)}/> 병원 검토가 필요한 의료 콘텐츠</label>
              <label>초안<textarea rows={6} maxLength={30000} value={form.draft} onChange={e => field('draft',e.target.value)} placeholder="직접 작성하거나, 아래 요청문으로 만든 초안을 붙여넣으세요."/></label>
              <details><summary>AI 초안 요청문</summary><p>질문과 채널을 반영한 요청문입니다. 외부 AI로 자동 전송하지 않습니다.</p><textarea rows={6} aria-label="AI 초안 요청문" readOnly value={draftPrompt(form)}/></details>
              <label>진행 단계<select value={form.stage} onChange={e => field('stage',e.target.value as ItemInput['stage'])}>{(selected ? availableStages(selected.stage) : ['backlog'] as const).map(s => <option key={s} value={s}>{stages[s]}</option>)}</select></label>
              {(form.stage === 'approved' || form.stage === 'published') && <label>{form.clinical_review ? '병원 검토 확인 기록' : '편집자 검토 기록'}<input required={form.stage === 'approved' || form.stage === 'published'} maxLength={2000} value={form.review_note} onChange={e => field('review_note',e.target.value)} placeholder="검토자 또는 담당 부서, 검토일, 확인 범위"/></label>}
              {form.stage === 'published' && <label>실제 발행 URL<input type="url" required maxLength={2000} value={form.live_url} onChange={e => field('live_url',e.target.value)}/></label>}
              <div className="content-ops-actions"><button className="admin-btn primary" type="submit" disabled={!dirty}>작업 저장</button>{dirty && <button className="admin-btn" type="button" onClick={() => setForm(selected ? cleanItem(selected) : emptyItem)}>수정 취소</button>}</div>
            </fieldset>
          </form>
          {selected && (selected.stage === 'published' || observations.length > 0) && <section className="ops-card content-ops-form">
            <h2>성과 점검 기록</h2><p>검색 성과, AI 답변 내 상호 언급, URL 인용을 각각 남기세요.</p>
            {selected.stage === 'published' && <form onSubmit={e => submit(e,saveObservation)}><fieldset disabled={busy}>
              <div className="content-ops-fields">
                <label>점검일<input type="date" required value={observation.checked_on} onChange={e => observedField('checked_on',e.target.value)}/></label>
                <label>플랫폼<input required maxLength={100} value={observation.platform} onChange={e => observedField('platform',e.target.value)} placeholder="예: Search Console, ChatGPT"/></label>
              </div>
              <label>관측 유형<select value={observation.signal} onChange={e => {const signal=e.target.value as ObservationInput['signal'];setObservation(o => ({...o,signal,cited_url:signal === 'citation' ? o.cited_url : ''}));}}>{Object.entries(signals).map(([id,label]) => <option key={id} value={id}>{label}</option>)}</select></label>
              <label>점검 결과 근거 URL<input type="url" required maxLength={2000} value={observation.evidence_url} onChange={e => observedField('evidence_url',e.target.value)}/></label>
              {observation.signal === 'citation' && <label>답변이 실제 인용한 URL<input type="url" required maxLength={2000} value={observation.cited_url} onChange={e => observedField('cited_url',e.target.value)}/></label>}
              <label>관측 내용<textarea required maxLength={2000} rows={3} value={observation.notes} onChange={e => observedField('notes',e.target.value)} placeholder="실제 실행 질의 또는 측정 기간, 수치, 다음에 보강할 점"/></label>
              <div className="content-ops-actions"><button className="admin-btn" type="submit">성과 기록 추가</button>{observationDirty && <button className="admin-btn" type="button" onClick={resetObservation}>입력 취소</button>}</div>
            </fieldset></form>}
            {observations.map(entry => <article className="content-ops-observation" key={entry.id}><strong>{entry.checked_on} · {entry.platform} · {signals[entry.signal]}</strong><p>{entry.notes}</p><small>근거 {entry.evidence_url}</small>{entry.cited_url && <small>인용된 URL {entry.cited_url}</small>}</article>)}
          </section>}
        </div>
      </div>}
    </>}
  </div>;
}
