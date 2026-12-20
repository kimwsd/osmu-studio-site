export const checklistUrl = 'https://www.osmu-studio.com/guides/checklist/';
export const checklistSubject = '[오스무스튜디오] 요청하신 3EO 자가진단 체크리스트입니다';
export const checklistReply = [
  '안녕하세요, 오스무스튜디오입니다.',
  '요청하신 3EO 자가진단 체크리스트를 보내드립니다.',
  checklistUrl,
  '',
  '휴대폰이나 PC에서 링크를 열고, 고객이 검색으로 홈페이지를 찾는 단계부터 문의가 접수되는 단계까지 차례로 점검해 보세요.',
  '궁금한 점이 있으시면 편하게 답장해 주세요.'
].join('\n');

export function checklistMailto(address: string) {
  // Only one mailbox. Leave nonstandard addresses to manual review.
  const email = address.trim();
  if (!/^[\w.+-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i.test(email) || email.length > 254) return null;
  return 'mailto:' + email + '?subject=' + encodeURIComponent(checklistSubject)
    + '&body=' + encodeURIComponent(checklistReply.replaceAll('\n', '\r\n'));
}

export type DeliveryRecord = {channel: string; attempts: number; sent_at: string | null};

export function checklistStatus(records: DeliveryRecord[]) {
  const delivery = records.find(d => d.channel === 'resource');
  if (!delivery) return {label: '발송 기록 확인 필요', state: 'unknown'};
  if (delivery.sent_at) {
    const time = new Date(delivery.sent_at).toLocaleString('ko-KR', {timeZone:'Asia/Seoul'});
    return {label: '고객 메일 발송 접수', state: 'sent', time};
  }
  if (delivery.attempts > 0) return {label: '고객 메일 재시도 대기', state: 'retry'};
  return {label: '고객 메일 발송 대기', state: 'waiting'};
}
