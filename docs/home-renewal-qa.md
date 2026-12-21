# 오스무 스튜디오 공개 사이트 리뉴얼 검증 기록

## 작업 기준

- [운영 홈](https://www.osmu-studio.com/)과 두 운영 도메인의 Vercel 연결을 확인했다. 프로젝트는 `osmu-studio-site`이며 [운영 배포](https://vercel.com/sool007297-8968s-projects/osmu-studio-site/3GXwEwngrLGG2EZ2nqM9k5h8Kf7G)는 [kimwsd/osmu-studio-site의 main 커밋](https://github.com/kimwsd/osmu-studio-site/commit/9bb6344741054a410485851df319f150bca1d5aa)을 사용한다.
- 빈 osmu 작업공간으로 위 저장소를 가져왔다. 체크아웃 직후 Git 변경이 없었으며 다른 작업 사본의 미커밋 변경은 건드리지 않았다. 패키지를 설치하지 않고 같은 저장소와 같은 잠금 파일을 쓰는 기존 node_modules를 로컬 디렉터리 연결로 재사용했다. 로컬은 Node 26.15.0, 프로젝트의 CI와 Vercel은 Node 22 계열이다.
- [디자인 참고 사이트](https://www.creatip.co.kr/)와 로컬 홈을 1280×720, 390×844로 비교하고 로컬은 320×640도 확인했다. 화면 전환, 서비스 호버, 세 줄 로고, 카드 가로 이동, 고정 CTA, 푸터를 검토했다. 스타일 우선순위에 따른 저대비 배경, 헤더 높이, 모바일 여백, CTA와 푸터 간격을 수정했다.
- 홈 중앙, 헤더, 푸터 모두 프로젝트의 공식 가로 로고 /logo.svg를 흰색으로 렌더링한다. 히어로는 로고 비율을 유지하며 데스크톱에서 화면 폭의 46.5%(최대 920px), 모바일에서 83%를 사용한다. 압축 제목은 시스템 글꼴에 따라 폭 차이가 있을 수 있다.
- 공개 작업 9건은 모두 가상 사례로 명시하고 해당 업종 페이지로 연결했다. 카드에는 기존 오스무 서비스 일러스트를 대응시켰다. 밝은 띠에는 검색·AI 플랫폼만 표시했다. 기존 본문 일부는 펼침 영역에 두고, 소개 영상은 사용자가 재생하는 방식으로 바꿨다.

## 변경 파일

| 파일 | 내용 |
| --- | --- |
| app/page.tsx, app/home.css | 홈 전용 스타일과 반응형 레이아웃 |
| components/home-showcase.tsx, components/home-motion.tsx | 워드마크, 입자, 서비스 목록, 가로 작업 사례, 영상 제어 |
| components/home-funnel.tsx, components/platform-marquee.tsx | 기존 홈 콘텐츠 배치와 활용 플랫폼 |
| components/funnel-controls.tsx, components/studio-navigation.tsx, components/site-shell.tsx | 홈 전용 내비게이션, 체크리스트, 상담, 푸터 |
| lib/cms-snapshot.json, public/cms-release.json | 기존 cms:sync가 생성한 공개 글 20건의 스냅샷과 배포 정보. 운영 CMS와 revision 일치 |
| public/images/naver-bird-64.webp, public/images/pickle-64.webp | 기존 prebuild가 자동 생성한 이미지로 소스 변경과 분리 가능 |

## 실행 결과

- `npm run cms:sync`로 운영 글 5건의 누락을 해소했다. 운영 기준의 NEXT_PUBLIC_SITE_URL과 SITE_PUBLIC 값을 실행 프로세스에만 설정했다. `npm run build`에서 102개 정적 페이지를 생성했고 `npm run typecheck`와 `git diff --check`도 통과했다.
- 운영 홈과 로컬 응답 HTML에서 제목, H1, 메타 태그 18개, canonical, JSON-LD를 직접 비교했다. 모두 일치했다. robots.txt와 사이트맵 XML도 동일했으며 URL은 97개다. 운영 홈의 고유 링크 42개를 보존했다. 로컬 홈 내부 링크 52개와 이미지 28개의 응답을 확인했다.
- .github/workflows/deploy-pages.yml의 테스트 대상 100개가 통과했다. `FUNNEL_TEST_ORIGIN=http://127.0.0.1:3187`을 지정하고 `node scripts/check-funnel.mjs`를 실행했다. 리디렉션, 폐기 경로, 사이트맵, 검색용 초기 HTML, 문의 양식, 인사이트 CTA 검증을 통과했다.
- `node --test tests/*.test.*` 기본 실행은 전후 모두 207개 중 185개 통과, 22개 실패로 실패 목록도 같다. 이전 디자인·포트폴리오·영상 사양, 누락된 구형 문의 모듈, 기본 3000 포트 연결 실패 등이 포함된다. 실제 로컬 서버에 연결한 현재 프로젝트 HTTP 검사는 별도로 통과했다. 원본 로그는 작업 폴더의 .tests-before.log와 .tests-after.log에 남겼다.
- 키보드 방향키로 첫 하위 링크 이동, Escape로 닫기와 초점 복원, 모바일 하위 메뉴, FAQ, 자료 신청 창을 확인했다. 검토 중 로컬 브라우저 콘솔 오류는 없었다. 실제 문의 발송, 실기기, OS 모션 감소 설정 변경, Lighthouse 측정은 하지 않았다. 모션 감소 시 정적인 입자, 로고와 직접 스크롤하는 카드로 전환하는 코드를 적용했다.

## 배포 대기

[로컬 미리보기](http://127.0.0.1:3187/)는 이 컴퓨터에서만 열린다. 커밋, 푸시, 외부 배포는 하지 않았다. 승인 후 최신 main과 운영 배포를 다시 비교하고 변경 파일만 선별한다. CMS는 다시 동기화해 게시본을 확인한다. 작업 브랜치의 Vercel 미리보기에서 Node 22 빌드와 동일 검사를 거친 뒤, 승인된 변경을 main에 병합해 연결된 운영 프로젝트에 반영한다. 운영 URL과 상담 동선을 확인하고 문제가 발생하면 직전 정상 배포로 복원한다.

## 공개 페이지 확장 검증

- [크리에이팁](https://www.creatip.co.kr/)의 첫 화면과 포인터 이동, 서비스, 포트폴리오, 인사이트, 문의 화면을 참고했다. 히어로의 포인터 효과는 마지막 요청에 따라 제거했다. 지구본의 점과 곡선은 장식용으로 지사, 고객 또는 실적을 나타내지 않는다.
- [BAT 상세](https://batcrew.co.kr/blog-aeo-marketing-strategy/)의 데스크톱 중앙 제목 48px, 본문 폭 676px, 48px 간격, 오른쪽 300px 영역을 반영했다. 모바일은 제목 32px, 좌우 여백 16px, 한 열이다. 비교한 BAT 글에는 목차가 따로 없어 오스무의 기존 소제목과 앵커를 사용했다. 목차는 데스크톱에서 고정하고 모바일에서 접는다. 글 27개에 포함된 목차 링크 273개의 대상 ID가 모두 있다.
- 하위 페이지의 초기 본문에서 표지와 일러스트를 제외했다. 표와 인터랙티브 도구, 가상 사례 문구, 입력한 이미지 주소로 공유 화면을 보여주는 기능은 유지했다. 원본 이미지와 공유용 메타데이터는 보존했다. 홈의 작업 카드와 플랫폼 영역은 유지했다.
- 97개 경로의 작업 전후 HTTP 응답을 대조했다. 모두 200으로 응답했고 기존 링크 누락과 입력 필드 이름 변경이 없었다. 제목, 메타 태그, canonical, H1과 JSON-LD가 동일했다. 진행 과정 페이지의 인라인 SVG 제목 두 개는 React가 생성한 ID만 달라 비교 대상에서 제외했다. 비교 자료는 .backups/scope-before.json과 .backups/scope-after.json이다.
- 전체 테스트의 두 번째 비교 로그는 .scope-before.log와 .scope-after.log다. 두 실행에서 모두 185개 통과, 동일한 22개 실패다. 상세 원인은 로그의 실패 목록을 참조한다. 테스트 파일은 수정하지 않았다.
- 빌드는 설치를 막는 npm 오프라인 설정에서 기존 의존성으로 진행했다. 로컬 서버는 127.0.0.1 포트 3187에만 열었다. 로컬 미리보기에서 문의 전송, 동의 저장 등 외부에 실제 데이터를 보내는 검증은 하지 않았다.


## 파일과 검증 범위

| 구분 | 파일 |
|---|---|
| 공통 레이아웃·색·모션 | app/layout.tsx, app/home.css, app/interior.css, app/globals.css, components/site-shell.tsx, components/studio-navigation.tsx, components/funnel-controls.tsx |
| 홈과 로고 | components/home-funnel.tsx, components/home-showcase.tsx, components/home-motion.tsx, components/hero-sequence.tsx, components/hero-sequence.css, components/platform-marquee.tsx |
| 인사이트 | components/pages.tsx, components/reading-index.tsx, components/article-blocks.tsx, components/insight-cards.tsx, components/interactive.tsx, components/insight-action-flow.css |
| 서비스·솔루션·작업 사례 | components/published-pages.tsx, components/illustrated-service-hero.tsx, components/solution-playbook.tsx, components/solution-study.css, components/search-services.module.css, components/work-page.tsx, components/work-page.css |
| 진단·체크리스트·정책 | components/free-audit.css, components/journey-checklist.css, components/page-audit.css, components/privacy-casebook.tsx, components/privacy.css |
| 기존 작업본의 운영 콘텐츠 동기화 | lib/cms-snapshot.json, public/cms-release.json |
| 빌드 생성물 | public/images/naver-bird-64.webp, public/images/pickle-64.webp |

- 사이트맵에 포함된 하위 96개 페이지를 390×844와 1280×720에서 각각 열어 문서 가로 폭, 표시된 텍스트의 계산된 색상과 상위 배경색, 본문 배경 이미지 유무를 검사했다. 수정한 부위는 다시 확인했다. 이는 그라데이션, 모든 동적 상태, 보조기기까지 포함하는 접근성 인증 검사가 아니다. 홈과 주요 하위 화면은 스크린샷으로도 비교했다.
- 인사이트 상세의 실측값은 1024px 안에 676px 본문, 간격 48px, 목차 300px이다. 제목은 48px/64px, 본문은 18px/31.5px이다. 모바일 메뉴의 Escape와 초점 복원, 목차 펼침과 앵커 이동을 확인했다.
- 히어로는 별도 영상이나 캔버스 없이 SVG와 CSS로 동작한다. 실기기 터치와 운영체제 설정 전환은 별도 확인이 필요하다.
- 첫 일괄 탐색 도중 출처가 표시되지 않은 animation 관련 콘솔 오류가 한 번 있었다. 동일한 공개 페이지를 다시 순회했을 때 추가 발생은 없었다.


## 히어로와 푸터 추가 수정

- 프로젝트의 studio-edition/assets/brand/osmu-wordmark.svg와 public/logo.svg의 SHA-256 해시가 일치한다. 1280×720에서 가로 595.19px, 세로 80.86px로 표시되며 원본 비율 241.98 대 32.88을 유지한다. 첨부된 10.5초 녹화에서 새로고침 이전의 정지 상태를 제외했다. 첫 장면부터 약 8초의 타이포 모션과 공식 로고 조립을 재현했다.
- 이전 포인터 잔상 코드와 히어로 캔버스를 제거했다. 인트로 건너뛰기는 바로 로고를 표시한다. 모션 감소 설정에서는 인트로를 생략하고 정지 로고를 표시하도록 구성했다.
- 뷰포트 1280×720과 390×844에서 서비스 섹션 높이는 각각 1190px, 900px이고 작업 사례 스크롤 구간은 각각 3024px, 3545px이다. 레퍼런스에 없는 기존 소개와 가이드는 하단 펼침 영역에 배치하고 H1과 무료 진단을 바로 노출했다. 실제 서비스 수, 가상 사례, 로고, 연락처는 오스무 기준이다.
- 푸터와 회사 소개의 티스토리 채널 링크는 요청에 따라 제거했다. 기존 채널 메타데이터는 보존했다. 인스타그램은 기존 브랜드 SVG를 public/instagram.svg에 복사했고 네이버는 기존 marks/naver.png를 사용했다. 기본 동의 안내를 제거했다. 기존 측정 동의는 그대로 유지되고, 동의하지 않은 방문자의 측정은 꺼져 있다. 설정은 /privacy/ 하단에서 직접 열 수 있다.
- 추가 수정 파일은 components/attribution-consent.tsx, components/privacy.tsx, components/customer-journey.tsx, public/instagram.svg 및 위 목록의 홈과 공통 영역 파일이다. 마지막 검증 결과는 .sequence-build.log, .sequence-after.log, .backups/scope-sequence.json에 기록했다. 기존 전체 테스트의 실패 22개는 동일하다. 공개 URL 97개를 재검사했고 요청된 티스토리 채널 링크 외에 누락된 기존 링크는 없었다. 운영 홈과 로컬의 SEO, robots.txt와 사이트맵도 다시 비교했다.
- components/hero-sequence.tsx와 components/hero-sequence.css에 네 장면과 로고 마스크를 구현했다. components/home-showcase.tsx, app/home.css, app/interior.css에서 기존 효과 연결과 스타일을 정리했다. 데스크톱과 모바일 뷰포트에서 로고 조립과 빛 효과, 밝은 장면의 건너뛰기 버튼 대비를 확인했다. 재생 중 Enter로 건너뛰면 스크롤 링크에 포커스가 이동한다. 빌드 102개 페이지 생성과 타입 검사에 성공했고 CI 대상 100개를 모두 통과했다. 전체 207개 중 185개가 통과했다.
