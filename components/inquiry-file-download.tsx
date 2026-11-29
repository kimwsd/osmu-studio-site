'use client';
import {useState} from 'react';
import {cmsClient} from '@/lib/cms-client';
import {partSize,type InquiryFile} from '@/lib/inquiry-file';


export function InquiryFileDownload({id,file}:{id:string;file:InquiryFile}) {
  const [busy,setBusy]=useState(false), [error,setError]=useState('');
  async function download(){
    setBusy(true); setError('');
    try {
      const parts:BlobPart[]=[];
      for(let offset=0;offset<file.file_size;offset+=partSize){
        const {data,error}=await cmsClient().rpc('read_inquiry_file_part',{p_inquiry:id,p_offset:offset});
        if(error||typeof data!=='string')throw new Error();
        const bytes=Uint8Array.from(atob(data),ch=>ch.charCodeAt(0));
        if(bytes.length!==Math.min(partSize,file.file_size-offset))throw new Error();
        parts.push(bytes.buffer);
      }
      const url=URL.createObjectURL(new Blob(parts,{type:'application/octet-stream'}));
      const link=document.createElement('a'); link.href=url; link.download=file.file_name; link.click();
      setTimeout(()=>URL.revokeObjectURL(url),60_000);
    } catch {setError('파일을 내려받지 못했습니다. 다시 시도해 주세요.')}
    finally {setBusy(false)}
  }
  return <section><h3>첨부파일</h3>{file.received===file.file_size
    ? <button type="button" className="admin-btn" disabled={busy} onClick={download}>{busy?'다운로드 준비 중…':file.file_name+' 다운로드'}</button>
    : <p>{file.file_name} · 전송 미완료</p>}{error&&<p role="alert">{error}</p>}</section>;
}
