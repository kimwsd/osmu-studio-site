# OSMU / Wolff Olins mobile design QA

Date: 2026-09-07

## Comparison target

- Source visual truth: Wolff Olins home, menu, search, Work, About, Contact and Decathlon detail captured from `https://wolffolins.com/` at CSS viewport 390×844.
- Implementation: local GitHub Pages export at `http://127.0.0.1:3000/` with the same CSS viewport and state.
- Browser screenshots are normalized to 375×812 pixels. Full-page source is 375×9380 and OSMU is 375×6854. The height difference comes from eight source news items versus four real OSMU editorial links.
- Full-view comparison: `docs/qa-wolff/comparison-mobile-final-full.png`.
- Focused comparisons: `comparison-mobile-final.png`, `comparison-menu-mobile-final.png`, `comparison-compact-mobile-final.png`, `comparison-work-mobile-final.png`, `comparison-detail-mobile-final.png`, and `comparison-search-mobile-final.png` in `docs/qa-wolff/`.

## Findings and iteration history

- [P2 fixed] Mobile header scale differed. OSMU used a 136px logo and 20px icons. The source uses a roughly 102×16 logo, 15px icons and 56px touch targets. OSMU now uses a 102px original SVG without distortion, 15px icons and 56px targets. The compact bar now measures 280×56 at x=47.5/y=16; source measures about 280×56 at x=47.4/y=16. Post-fix evidence: `comparison-compact-mobile-final.png`.
- [P2 fixed] Hero controls and typography drifted. OSMU previously showed previous, next and pause controls while the source mobile state shows a swipeable hero with only a counter. Visible buttons are removed on mobile, swipe remains, the counter is x=20/y=800, and the hero is 754px high from y=88 to 842. Title and statement are 20/35px with 22/38.5px line heights. Post-fix evidence: `comparison-mobile-final.png`.
- [P2 fixed] Work’s first card began below the initial viewport. The supporting note is omitted on mobile, filters use one horizontal scroll row, and the first 311px-wide card begins at y≈465, within 10px of the source. Five home cards use the source’s larger vertical rhythm. Post-fix evidence: `comparison-work-mobile-final.png`.
- [P1 fixed] Mobile project detail used a nearly full-screen cover and placed metadata before the story. The source uses an inset 311×207 cover followed at y=311 by title, summary and narrative. OSMU now matches those exact cover/title coordinates and orders the narrative before metadata. Desktop keeps the existing two-column composition. Post-fix evidence: `comparison-detail-mobile-final.png`.
- [P2 fixed] Search expanded to 589px with 35px result rows. The source uses a compact panel. OSMU now measures 374×326 at x=8/y=16, uses a 16px input, seven 24px rows, a yellow first result and real OSMU social links. Post-fix evidence: `comparison-search-mobile-final.png`.
- [P2 fixed] General mobile gutters were 30px while the reference uses 32px. Main text, 16:9 media and project cards now align at x=32 with 311px content width.

## Required fidelity surfaces

- Typography: mobile UI sizes, line heights and wrapping match observed values. The reference serif remains replaced by Helvetica at the user’s direction. Helvetica is not bundled; this machine renders Arial fallback. The original OSMU logo keeps its natural 242:33 ratio, so its 102px width is shorter in height than the source wordmark.
- Spacing and layout: 88px header, 754px hero, 64px section rhythm, 32px gutters, 311px media, 280×56 compact header and 28px rounded panels were measured against the source.
- Colors: black/white surfaces, muted gray labels, yellow #fff84b active/search/showreel controls and yellow full-height footer match the observed system.
- Images: all visible images are OSMU-owned or explicitly labelled concept media. Crops use the source slot ratios and no source client assets are hotlinked.
- Copy: source client claims, offices, awards and news are replaced with OSMU positioning, services, real contact details and four existing editorial links. Work remains labelled Concept Project / 가상 브랜드.

## Functional verification

- Home, Work, About, Services, Process, Contact, project detail and service detail each have one H1, no horizontal overflow and no broken loaded images at 390×844.
- Additional 360×800 and 430×932 checks have no horizontal overflow; hero ends two pixels above the viewport as in the captured source.
- Menu opens with background blur and scroll lock, routes to independent pages, and restores focus when closed.
- Search filters real OSMU projects/services; seven compact results are visible, first result is highlighted, Escape closes the panel.
- Work filters remain swipe-scrollable, grid/list controls work, and the first card stays visible above the fold.
- Project More info expands after the mobile story reorder, and the existing image-download link remains present.
- Build generated 36 static pages; TypeScript passed; all 14 route, compatibility, video and inquiry tests passed.
- Browser console errors: none. Real inquiry submission was not sent.

No P0/P1/P2 findings remain in the inspected mobile scope. The extra Services and Process menu rows, shorter editorial list, OSMU media, and Helvetica typography are required content/product differences.

final result: passed

## Services reorganisation QA — 2026-09-07

Source visual truth: user-provided process reference, copied to `docs/qa-services/source-process-reference.png` (1660×741). The reference establishes the numbered horizontal-row structure, thin dividers, title column and explanatory copy column; its Analytics/Strategy content is intentionally replaced by OSMU’s requested services.

Implementation: `http://127.0.0.1:3000/services/`, captured at CSS 1628×741 / browser output 1613×734 in `docs/qa-services/local-services-default.jpg`. The focused Korean transition is captured in `docs/qa-services/local-services-korean-focus.jpg`; mobile CSS 390×844 / browser output 375×812 is `docs/qa-services/local-services-mobile.jpg`. Full-view comparison is `docs/qa-services/comparison-services-default.jpg`, with source and implementation each normalized to 814px wide inside the 1628×741 composite.

Findings and corrections:

- [P1 fixed] The prior card grid did not reflect the reference’s ordered process rhythm. Services now use six linked, numbered rows with aligned title and explanatory-copy columns.
- [P1 fixed] The supplied service offering replaces the older category set: Brand Audit & Consulting, Branding, Graphic Design, Photo & Film, Marketing, and Web & Digital. Each row and detail page has newly written OSMU-specific Korean copy.
- [P2 fixed] English titles are the default desktop state; pointer hover and keyboard focus transition the active title to its Korean counterpart. The verified focus state renders `브랜드 진단 · 컨설팅` on black with white type.
- [P2 fixed] The first long title was reduced to the reference’s row-scale typography and given sufficient column width to keep a single-line desktop reading. At 390px all six rows remain reachable with zero horizontal overflow.

Required fidelity surfaces:

- Typography: Helvetica-first stack retains the existing site system; desktop row titles are 30–40px and explanatory copy 18px, with mobile titles 32px and copy 16px.
- Spacing/layout: desktop rows are 106px minimum with one-pixel dividers, 72px number column and 38% title column. Mobile collapses to 52px number + content column.
- Colors/tokens: default is existing white/ink/muted-gray system; active row is black with white text, matching a clear interactive state without changing the #3368A0 navigation or footer token.
- Image quality: the selected reference is typographic and contains no in-page image asset to recreate; OSMU service rows introduce no synthetic imagery.
- Copy/content: all service labels and descriptions represent the user-supplied OSMU offering; source company and process claims were not reused.

Interaction and build evidence: first service row navigated to `/services/branding/`; focused Korean state measured English opacity 0 and Korean opacity 1; desktop/mobile layouts had no horizontal overflow. `npm run build`, `npm run typecheck`, and all 14 tests passed. No P0/P1/P2 findings remain.

final result: passed

## OSMU 공개 페이지와 프로젝트 문의 2026-12-21

### 비교 환경

- 원본 화면 경로는 https://www.creatip.co.kr/contact 와 같은 도메인의 /service, /portfolio, /insights, /ai, /news 이다.
- 구현 화면은 http://127.0.0.1:3187/contact/ 와 /services/, /work/, /insights/, /solutions/, /tools/ 등이다. 비교 화면은 대화의 브라우저 캡처에서 확인했다. 별도 PNG 파일은 저장하지 않았다.
- 데스크톱 1280×720, 모바일 390×844 CSS px로 직접 페이지를 열고 동일한 크기의 뷰포트 캡처를 사용했다. 1 CSS px당 캡처 1px 기준이며 별도 확대, 보간, 실기기 측정은 하지 않았다. 스크롤바 영역은 콘텐츠 폭에서 제외했다.

### 비교와 수정 이력

- 문의 페이지의 기존 큰 단독 제목과 세로로 긴 입력 폼을 검은 도입부와 흰색 중앙 양식으로 바꿨다. 원본과 구현본 모두 데스크톱 제목 x40 y128, 60px, 폼 너비 840px, 입력 영역 760px다. 오스무 폼은 y362에서 시작한다. 모바일 제목 x24 y128, 폼 x24 너비 327px, 입력 영역 287px다. 오스무의 무료 진단 링크가 한 줄이어서 원본보다 모바일 폼이 약 23px 먼저 시작한다.
- 원본 Anton과 Pretendard 대신 기존 Impact와 StudioCompact 대체 글꼴, Paperlogy를 썼다. 폼 제목은 데스크톱 34px, 모바일 28px, 문의 내용 입력란은 152px다. 선택 상태는 옅은 붉은 배경과 붉은 테두리로 표시하고 키보드 초점에는 별도 외곽선을 넣었다. 선택 해제 버튼을 범례 옆으로 옮겨 폼 높이 변화를 줄였다.
- P2 회사 소개와 비용 페이지에서 검은 영문 제목 뒤에 생기던 흰 여백을 없앴다. 모바일과 데스크톱에서 소개문까지 검은 배경이 이어지는 것을 확인했다.
- P2 상담 버튼이 글과 입력을 가려 하위 페이지에서 아래로 읽을 때 숨기고, 입력 중에는 비활성화했다. 문의와 무료 진단의 폭 1340px 미만에서는 두 버튼을 푸터 아래 여백에 놓았다. 첫 수정에서 최하단으로 스크롤하면 버튼이 뷰포트 밖으로 내려가던 문제를 고쳤고 390px 화면에서 로고 아래 두 버튼을 나란히 확인했다.
- 서비스는 붉은 도입부, 어두운 바로가기 띠, 영문·한글 펼침 목록으로 구성했다. Enter로 다음 서비스를 열면 기존 항목이 닫힌다. 수상·고객 자료를 대신해 실제 서비스와 사용 플랫폼을 표시했다. 작업 목록에서 검색·콘텐츠 필터를 선택하면 가상 사례 두 건이 표시된다. 인사이트 글은 기존 읽기와 목차 레이아웃을 유지했다.
- 새 장식 이미지를 넣지 않고 기존 오스무 워드마크, 플랫폼 및 채널 원본을 재사용했다. 작업과 인사이트 목록은 텍스트 중심이다. 홈 인트로 4개 장면과 공식 로고 경로를 확인했다.

### 검증 범위

- 브라우저에서 홈을 제외한 내부 링크 경로 99개를 양쪽 화면 폭으로 열었다. 리디렉션을 포함한 링크 기준으로 가로 넘침, H1 누락·중복, 플랫폼 띠 누락, 대형 제목의 줄바꿈을 발견하지 못했다. 주요 화면은 직접 캡처로 비교했다. 최종 검사 탭에서 콘솔 오류가 없었다.
- 모바일 메뉴 열기와 Escape 포커스 복귀, 상담 작업 선택, 예산 단일 선택·교체·해제, 기존 입력 키 및 동의 동선을 확인했다. 실제 접수 요청을 보내지 않았다.
- 사이트맵 URL 97개 모두 HTTP 200을 확인했다. 직전 작업본 대비 누락된 기존 링크와 변경된 SEO·구조화 데이터·폼 필드명은 없었다. 비교할 때 React가 생성한 SVG title ID는 제외했다. 예산과 착수 시점은 단일 선택 라디오 항목으로 바뀌어 같은 이름의 요소 수와 순서는 달라졌다.
- 빌드 정적 생성 102개, 타입 검사, CI 대상 100개 통과. 전체 테스트 207개 중 185개 통과, 기존과 동일한 22개 실패. 이전 디자인과 동영상, 포트폴리오, 정적 서버 전제, 누락된 기존 문의 모듈을 참조하는 테스트가 남아 있다. 이 판정은 디자인 검증에 한정한다.
- 직전 작업본 대비 이번 수정 파일은 app/layout.tsx, app/home.css, app/public-pages.css, components/site-shell.tsx, components/home-funnel.tsx, components/platform-band.tsx, components/home-showcase.tsx, components/funnel-pages.tsx, components/funnel-controls.tsx, components/service-comparison.tsx, components/insight-cards.tsx, components/work-controls.tsx, lib/service-labels.ts 및 이 기록이다.

final result: passed

## 인사이트 썸네일 자동 생성 검수

- 사용자가 제공한 736×920 시안 6개와 생성한 표지를 같은 비율로 나란히 대조했다. 비교본은 로컬 `.backups/insight-art/compare-grid.png`에 보관했다. 원본 글꼴명은 이미지에서 확인할 수 없어 저장소의 Pretendard Regular, Bold, ExtraBold를 썼다.
- 데스크톱 1280px에서는 목록이 3열이고 모바일 390px에서는 한 열이다. 모바일에서 281×351px 목록, 343×429px 추천, 가로 상세 표지 및 링크 이동을 확인했다. 가로 넘침과 콘솔 오류가 없었다. 고정 문의 버튼은 기존 위치를 유지한다.
- 첫 검수에서 시계의 영문과 카테고리 간격, 비교형 설명 밀도, 목록 대체 텍스트를 수정했다. 공식 로고도 태그형에 반영했다. 다시 빌드한 뒤 브라우저에서 목록과 상세, 추천 영역을 확인했다. P0~P2 미해결 사항 없음.
- 인사이트 27개와 카테고리 6개, 홈의 이미지 연결과 실제 크기를 검사했다. 상세 페이지의 ImageObject와 thumbnailUrl, OG 및 Twitter 이미지, 기존 SEO 검사 통과. 자동 생성은 발행 후 CMS 동기화와 npm run build 과정에서 실행된다. 긴 제목은 표지에서 세 줄까지 표시하며 HTML에는 원문을 유지한다.
- node --experimental-strip-types scripts/check-insight-publishing.mjs로 신규 글과 제목 수정, 기존 이미지 유지, 긴 제목을 오프라인 검증했다. 라이브 CMS 발행은 하지 않았다. 정적 페이지 103개 빌드와 타입 검사 통과. 대상 테스트 100개 통과. 전체 207개 중 185개 통과, 변경 전과 동일한 22개 실패.

final result: passed

## 인사이트 본문 이미지와 데이터 시각화

- [아라폼 글](https://www.araform.kr/blog/52)과 첨부 이미지를 기준으로 데스크톱 1280px, 모바일 390px에서 원문과 로컬 인사이트를 확인했다. 원문은 본문 700px 안에 예시를 433~606px로 배치하고 모바일에서 343px로 줄인다. 오스무는 676px 본문에 예시 480px, 모바일 343px로 표시한다. 세 가지 선택지를 담은 교육용 가상 예시로 주제와 분량을 조정했다.
- 비교본은 로컬 `.backups/insight-body/comparison.png`, 전체 27장 모음은 `.backups/insight-body/qa.png`에 있다. 모바일에서 글로 보기와 단계별 흐름도, 상세 링크를 확인했다. 막대형 표의 비율 눈금이 열마다 달랐던 문제를 수정한 뒤 AI 검색 월별 비교의 두 항목이 모두 0~30%로 표시되는 것을 확인했다. 기존 본문에서 비교 가능한 수치만 사용했다.
- 27개 글에서 새 화면 이미지 27개, 기존 자료 22개, 표 107개, 단계 도식 20개, 막대 그래프를 적용한 표와 별도 차트 총 10개를 검증했다. 대체 텍스트·이미지 크기·확대 링크·JSON-LD 및 SEO와 기존 상담 동선 검사 통과. 확인한 브라우저 화면에서 가로 넘침 및 콘솔 오류 없음.
- 새 글은 대제목이 두 개 이상일 때 목차 요약 이미지를 만든다. 맞춤 예시는 lib/editorial/insight-examples.ts의 슬러그와 본문 블록 ID로 연결한다. CMS 원본은 수정하지 않았다. 103개 페이지 빌드, 타입 검사, 관련 테스트 100개 통과. 전체 테스트 중 기존과 동일한 22개 실패. 실제 발행 및 운영 배포는 하지 않았다.

final result: passed
