'use client';
import {LinkArrow} from './link-arrow';
import {useEffect,useRef,useState,type RefObject} from 'react';
import {cmsClient} from '@/lib/cms-client';
import {blankCase,caseError,mergeCases,originalCases,type CaseDocument,type WorkRow} from '@/lib/work-cms';
import {WorkArticle} from './work-page';

type ImageKey='cover'|'beforeImage'|'afterImage';
const pictures:[ImageKey,string][]=[['cover','썸네일'],['beforeImage','작업 전 이미지'],['afterImage','작업 후 이미지']];
const fields=[
  ['title','제목'],['sector','업종'],['summary','사례 요약'],['context','고객이 겪은 문제'],
  ['approach','어떤 작업을 했나요?'],['before','작업 전 상황'],['after','작업 후 달라진 점'],['result','결과와 판단 근거'],
] as const;
const extensions:Record<string,string>={'image/png':'png','image/jpeg':'jpg','image/webp':'webp','image/gif':'gif'};
type Props={readonly:boolean;onDirty:(value:boolean)=>void;saveRef:RefObject<(()=>Promise<void>)|null>};

export function AdminWork({readonly,onDirty,saveRef}:Props){
  const [rows,setRows]=useState<WorkRow[]>(originalCases),[released,setReleased]=useState<Record<string,number>>({});
  const [editing,setEditing]=useState<WorkRow|null>(null),[newEntry,setNewEntry]=useState(false);
  const [ready,setReady]=useState(readonly),[dirty,setDirty]=useState(false),[preview,setPreview]=useState(false);
  const [busy,setBusy]=useState(false),[message,setMessage]=useState(''),[reload,setReload]=useState(0);
  const lock=useRef(false);
  useEffect(()=>{
    if(readonly)return;
    let active=true;
    async function load(){
      const client=cmsClient();
      const drafts:WorkRow[]=[];
      const versions:Record<string,number>={};
      for(let offset=0;;offset+=500){
        const [a,b]=await Promise.all([client.from('cms_work_drafts').select('slug,revision,document').order('slug').range(offset,offset+499),client.from('cms_work_publications').select('slug,revision').order('slug').range(offset,offset+499)]);
        if(a.error||b.error)throw new Error('사례를 불러오지 못했습니다. 다시 시도해 주세요.');
        drafts.push(...a.data as WorkRow[]);for(const row of b.data)versions[row.slug]=row.revision;
        if(a.data.length<500&&b.data.length<500)break;
      }
      if(active){setRows(mergeCases(drafts));setReleased(versions);setReady(true);}
    }
    load().catch(e=>{if(active)setMessage(e.message)});
    return ()=>{active=false;};
  },[readonly,reload]);
  useEffect(()=>{onDirty(dirty);return ()=>onDirty(false);},[dirty,onDirty]);
  function open(row:WorkRow,isNew=false){
    setEditing(structuredClone(row));setNewEntry(isNew);setDirty(false);setPreview(false);setMessage('');
  }
  function patch(change:Partial<CaseDocument>){
    setEditing(row=>row&&({...row,document:{...row.document,...change}}));setDirty(true);
  }
  async function save(publish:boolean){
    if(!editing||readonly||lock.current)throw new Error('작업이 끝난 뒤 다시 시도해 주세요.');
    const error=caseError(editing.slug,editing.document,publish);
    if(error)throw new Error(error);
    if(newEntry&&rows.some(x=>x.slug===editing.slug))throw new Error('이미 사용 중인 주소입니다.');
    lock.current=true;setBusy(true);setMessage('');
    try{
      const {data,error}=await cmsClient().rpc('cms_save_work',{case_slug:editing.slug,body:editing.document,expected_revision:editing.revision,publish_now:publish});
      if(error)throw new Error(error.message);
      const saved={...editing,revision:Number(data)};
      setRows(all=>[saved,...all.filter(x=>x.slug!==saved.slug)]);setEditing(saved);setDirty(false);onDirty(false);setNewEntry(false);
      if(publish)setReleased(all=>({...all,[saved.slug]:saved.revision}));
      setMessage(publish?'발행했습니다. 공개 페이지에서 확인할 수 있습니다.':'초안을 저장했습니다.');
    }finally{lock.current=false;setBusy(false);}
  }
  useEffect(()=>{saveRef.current=()=>save(false);return ()=>{saveRef.current=null;};});
  async function upload(key:ImageKey,file:File){
    const ext=extensions[file.type];
    if(readonly||lock.current)return;
    if(!ext||file.size>10*1024*1024){setMessage('10MB 이하의 JPG, PNG, WebP, GIF 이미지를 선택해 주세요.');return;}
    lock.current=true;setBusy(true);setMessage('이미지를 업로드하고 있습니다.');
    try{
      const bucket=cmsClient().storage.from('cms-media'),path='work/'+crypto.randomUUID()+'.'+ext;
      const {error}=await bucket.upload(path,file,{contentType:file.type,upsert:false});
      if(error)throw new Error(error.message);
      patch({[key]:{url:bucket.getPublicUrl(path).data.publicUrl,alt:''}});
      setMessage('이미지를 추가했습니다. 이미지 설명을 입력해 주세요.');
    }catch(e){setMessage(e instanceof Error?e.message:'이미지 업로드를 다시 시도해 주세요.');}
    finally{lock.current=false;setBusy(false);}
  }
  function close(){
    if(dirty&&!window.confirm('저장하지 않은 변경을 버리고 목록으로 돌아갈까요?'))return;
    setEditing(null);setDirty(false);setPreview(false);setMessage('');setReload(n=>n+1);
  }
  const status=(row:WorkRow)=>released[row.slug]===row.revision?'발행됨':(released[row.slug]||originalCases.some(x=>x.slug===row.slug))?(row.revision?'수정 초안':'발행됨'):'초안';
  return <section className="work-admin">
    <div className="admin-page-heading"><h1>{editing?'작업 사례 편집':'작업 사례'}</h1>
      {editing?<button className="admin-btn" disabled={busy} onClick={close}>목록으로</button>:<button className="admin-btn primary" disabled={readonly||!ready} onClick={()=>open({slug:'',revision:0,document:blankCase()},true)}>새 사례 작성</button>}</div>
    {message&&<p role="status">{message}</p>}
    {!editing?<div className="admin-card">{!ready?<button className="admin-btn" onClick={()=>setReload(n=>n+1)}>목록 다시 불러오기</button>:rows.map(row=><button key={row.slug} className="case-list-row" onClick={()=>open(row)}><strong>{row.document.title||'제목 없는 초안'}</strong><span>{row.document.sector} · {status(row)}</span></button>)}</div>:
    <><fieldset className="admin-card case-form" disabled={readonly||busy}>
      <label>페이지 주소<input value={editing.slug} disabled={!newEntry} placeholder="예: manufacturing-renewal" onChange={e=>{setEditing({...editing,slug:e.target.value.toLowerCase()});setDirty(true);}}/><small>/work/{editing.slug}/</small></label>
      <label>사례 유형<select value={editing.document.kind} onChange={e=>patch({kind:e.target.value as CaseDocument['kind']})}><option value="example">설계 예시</option><option value="project">프로젝트 사례</option></select></label>
      {fields.map(([key,label])=><label key={key}>{label}{key==='context'?' (선택)':' *'}
        {key==='title'||key==='sector'?<input value={editing.document[key]} onChange={e=>patch({[key]:e.target.value})}/>:<textarea rows={key==='summary'?2:4} value={editing.document[key]} onChange={e=>patch({[key]:e.target.value})}/>}
      </label>)}
      {editing.document.kind==='example'&&originalCases.some(row=>row.slug===editing.slug)&&<label><input type="checkbox" checked={editing.document.includeGuide} onChange={e=>patch({includeGuide:e.target.checked})}/> 기존 업종별 납품물·업무 순서·가정 지표표 함께 표시</label>}
      <h2>사례 이미지</h2><p>한 장당 10MB 이하. 외부 공개가 가능한 이미지를 올려 주세요.</p>
      <div className="case-image-grid">{pictures.map(([key,label])=><div key={key}><label>{label}<input type="file" accept="image/jpeg,image/png,image/webp,image/gif" onChange={e=>{const file=e.target.files?.[0];e.target.value='';if(file)void upload(key,file);}}/></label>
        {editing.document[key].url&&<><img alt={editing.document[key].alt||label} src={editing.document[key].url}/><label>{label} 설명 *<input value={editing.document[key].alt} onChange={e=>patch({[key]:{...editing.document[key],alt:e.target.value}})}/></label><button type="button" onClick={()=>patch({[key]:{url:'',alt:''}})}>이미지 제외</button></>}
      </div>)}</div>
    </fieldset>
    <div className="actions case-controls"><button className="admin-btn" aria-expanded={preview} onClick={()=>setPreview(!preview)}>{preview?'미리보기 닫기':'미리보기'}</button>
      <button className="admin-btn" disabled={readonly||busy} onClick={()=>save(false).catch(e=>setMessage(e.message))}>초안 저장</button>
      <button className="admin-btn primary" disabled={readonly||busy} onClick={()=>save(true).catch(e=>setMessage(e.message))}>사례 발행</button>
      {!newEntry&&(released[editing.slug]||originalCases.some(row=>row.slug===editing.slug))?<a href={'/work/'+editing.slug+'/'} target="_blank" rel="noreferrer">공개 페이지 보기 <LinkArrow/></a>:null}
    </div>{preview&&<WorkArticle row={editing}/>}</>}
  </section>;
}
