import {searchOffers} from './search-offers';
import {services,servicePaths} from './funnel-catalog';

const scope = {
  '3eo':'SEO·AEO·GEO 진단은 질문 수와 대상 페이지를 정합니다. 광고비와 사이트 재구축은 별도로 협의합니다.',
  onpage:'점검할 URL과 수정할 템플릿을 정합니다. 진단표를 받은 뒤 누가 코드와 원고를 수정할지 확인하세요.',
  journey:'조사할 고객군과 제품을 정합니다. 실제 문의 기록으로 확인한 질문과 가설을 구분합니다.',
  website:'제작할 화면 수와 기능, 기존 주소의 이전 범위를 정합니다. 도메인·호스팅과 운영 비용은 별도로 확인하세요.',
  content:'원고·이미지·영상의 수량과 게시 채널을 정합니다. 촬영과 유료 자료 구매가 필요한지 확인하세요.',
  performance:'집행 매체와 기간, 전환 기준을 정합니다. 매체 광고비와 별도 촬영비는 운영 수수료와 구분합니다.',
  ax:'자동화할 업무와 연결할 도구를 정합니다. 승인 담당자와 오류 발생 시 수동으로 처리할 절차를 확인하세요.',
  analytics:'측정할 이벤트와 연결할 시스템을 정합니다. 유료 도구와 별도 서버 비용을 확인하세요.',
  consulting:'우선순위와 실행 계획을 정합니다. 실제 콘텐츠 제작·개발·광고 집행은 별도 협의합니다.'
};

const supportingServices = [
  ...services.map(([key,name,description,output])=>({
    key,path:servicePaths[key],name,description,output,scope:scope[key]
  })),
  {key:'analytics',path:'/services/analytics',name:'데이터 분석·측정',
   description:'방문 기록과 실제 문의 접수 건수가 왜 다른지 확인합니다.',
   output:'이벤트 명세, 접수 기록 대조표, 검수 결과',scope:scope.analytics},
  {key:'consulting',path:'/services/consulting',name:'마케팅 컨설팅',
   description:'검색·콘텐츠·광고 중 먼저 개선할 일을 정합니다.',
   output:'담당자와 확인 기준을 담은 실행 계획',scope:scope.consulting}
];

const [searchAudit, ...execution] = supportingServices;
const [answers, citations, organic] = searchOffers;
export const directory = [answers, organic, citations, searchAudit, ...execution];
