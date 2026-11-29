import {contactConfig} from './contact-config';

export type InquiryFile={file_name:string;file_size:number;received:number};

export const fileLimit = 100_000_000;
export const partSize = 1_000_000;

export function fileProblem(file?: File) {
  if (!file) return '';
  if (file.size >= fileLimit) return '100MB 이상 파일은 osmu_studio@naver.com으로 보내주세요.';
  if (!file.size) return '내용이 있는 파일을 선택해 주세요.';
  if (file.name.length > 255 || /[\\/\u0000-\u001f\u007f]/.test(file.name)) return '파일 이름을 짧고 간단하게 변경해 주세요.';
  return '';
}

async function encodePart(blob: Blob) {
  const bytes = new Uint8Array(await blob.arrayBuffer());
  let binary = '';
  for (let i=0; i<bytes.length; i+=8192) {
    binary += String.fromCharCode(...bytes.subarray(i,i+8192));
  }
  return btoa(binary);
}

export async function uploadInquiryFile(file: File, inquiry: string, request: string, start: number, progress: (bytes: number)=>void) {
  const endpoint = new URL('/rest/v1/rpc/put_inquiry_file_part', contactConfig.endpoint);
  for (let offset=start; offset<file.size; offset+=partSize) {
    const end = Math.min(offset+partSize,file.size);
    const response = await fetch(endpoint,{
      method:'POST', headers:{'Content-Type':'application/json',apikey:contactConfig.publicAnonKey,Authorization:'Bearer '+contactConfig.publicAnonKey},
      signal:AbortSignal.timeout(60_000),
      body:JSON.stringify({p_inquiry:inquiry,p_request:request,p_name:file.name,p_size:file.size,p_offset:offset,p_content:await encodePart(file.slice(offset,end))})
    });
    if (!response.ok || await response.json() !== end) throw new Error('파일 전송을 완료하지 못했습니다.');
    progress(end);
  }
}
