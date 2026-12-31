# Pro 1단계 측정 기록

2026-12-31 KST 재개. [등급표](phase1.json)의 266행을 index.html의 등급 필터와 상세 화면에 표시한다. 각 행에 검사한 UI 커밋과 UTC 검사 시작 시각이 있다. 2단계 정밀 승인은 0건이다.

## 측정 범위

1. 5f1942b에서 266개 원본과 로컬을 열었다. 데스크톱 공개 프레임 폭은 모두 894 CSS px이었다. 로컬은 #235와 #243 외에 1120px이었다. 상세 보기에서 화면 유형별 너비와 여백을 조정했다. preview-heights.json은 1440×900 조건에서 측정한 공개 프레임 높이를 반올림한 값이다. 콘텐츠가 늘면 프레임도 늘어난다.
2. 83f5e7b에서 전수 재측정한 결과 258개 프레임이 크기 오차 3px 이내였다. d9d593e에서 다시 전수 검사한 후 사이드바 5개는 2ea674a, #117은 8ba6600에서 다시 측정했다. 이 최종 기록을 합산하면 266개 프레임의 너비·높이 오차가 3px 이내였다. 내부 UI와 동작 판정은 따로 관리한다.
3. Chromium 149.0.7827.55, 1440×900, DPR 1, en-US, Asia/Seoul, light, 기본 모션에서 공식 문서의 첫 미리보기와 로컬 Clean 상세 예시를 비교했다. 글꼴 준비 후 750ms 대기했다. 자동 재생 시점과 동적 데이터는 고정하지 않았다. 캡처의 픽셀 차이는 조사용이다.
4. 고유한 이름이 같고 중앙점이 노출된 버튼 등의 후보 중 첫 번째 안전한 항목 하나를 오프라인 브라우저에서 호버·이탈·클릭했다. 폼, 링크, 업로드와 발송 등은 제외했다. 메뉴 수가 늘면 Escape를 시도했다. 135개에서 시도했고 125개에서 양쪽의 클릭을 기록했다. #0, #65, #136, #141, #144, #145, #172, #256, #257, #259는 대상 교체나 화면 이동, 시간 초과 등으로 한쪽 이상 추적에 실패했다. 131개에는 이 조건으로 비교할 버튼이 없었다. 실제 입력 수신 기록은 결과 일치 판정과 구별한다.
5. 전체 초기 캡처를 나란히 검토했다. 명확한 외형·정보 구성의 차이는 C, 자동 전환 시점이나 추가 입력에 따라 결론이 바뀔 수 있거나 확인이 부족하면 미검증으로 남겼다. 초기 DOM 후보 수는 역할·속성과 커서 형태를 기준으로 한 탐색 수치다. 개수 차이를 누락된 기능의 수로 해석할 수 없다.

## 추가 대조

- [사이드바 블록 5개](rail-inputs.md)는 [클릭 94개](rail-blocks.md), 키보드, 상태 전환, 차트와 자동 모션을 검사했다. [#193](gradient-text.json)은 3개 뷰포트의 배치, 호버·이탈, 마우스와 키보드 재시작, 모션 감소를 확인했다. B는 주요 경로를 확인한 1단계 등급이다.
- [#95 날짜 선택](component-regression/README.md), [#197 계정 데이터베이스](accounts/README.md), [#235 B3 메뉴](app-shell/b3-parity.md)는 개별 경로를 수정하고 재검했다. 각 문서에 남은 검사 범위를 보존했다.
- 다음 작업에서는 Screens의 계정·프로젝트 메뉴와 #197 상세 패널, #256·257·259의 이동 후 상태, Components의 #95 월 전환과 #117의 연결 상태별 그룹을 우선 대조한다. 다른 미검증 화면과 C도 병행한다.

## 재현

깨끗한 소스 상태에서 저장소 루트의 index.html을 새로 빌드한다. 접속하는 주소는 catalog.json의 공개 doc이다. 아래 명령은 macOS와 Linux 기준이다. 번호를 생략하면 전체를 조사한다.

```sh
npm ci --include=dev --include=optional
npm run check:deps
npm run check:browser
npm run status:phase1
node tools/check-review.cjs
RUN=followup GESTURES=1 WORKERS=3 node tools/compare-pro.cjs 95 193 197 235
node tools/gradient-text.cjs
node tools/component-regression.cjs --reference
node verification/accounts/check.cjs --reference
node verification/app-shell/b3-parity.cjs
```

PNG 및 상세 기록은 artifacts/followup/에 생긴다. 검토한 결과는 `node tools/record-pro.cjs artifacts/followup 95 193 197 235`로 해당 화면의 verification/pro JSON에 반영한다. 기존 기록을 교체하므로 근거·커밋·시각·잔여 차이와 등급표를 함께 갱신한 뒤 다시 빌드한다. 기록 도구는 등급을 부여하지 않는다.

## JSON 읽기

- public과 local의 size는 프레임 폭과 높이다. controls는 역할, 표시명, [x, y, 폭, 높이], 중앙점 DOM 적중 여부, 비활성 상태 순이다. 좌표는 각 프레임 왼쪽 위 기준 CSS px이다. 중앙점이 뷰포트 밖이면 null일 수 있다.
- pixelDifference는 좌상단을 맞춘 두 PNG에서 RGB 채널 중 하나라도 8을 초과해 다르거나 한쪽에만 존재하는 픽셀의 비율(%)이다. 화면을 확대·축소하지 않는다. 쿠키 안내 등 사이트의 부가 요소나 동적인 효과가 섞일 수 있다.
- sample의 trace는 해당 요소에서 관찰한 이벤트와 페이지별 performance.now() 값이다. 메뉴 목록에는 문서 전체의 대화상자도 포함된다. animations는 감지 시점의 속성 또는 이름, 기간, 지연(ms)이다. 빈 배열이 모션 부재를 의미하지 않는다.

## 로컬 키보드와 회귀 검사

2026-12-31 KST에 8ba6600의 데모 코드와 갱신한 등급표를 빌드해 `node keyboard-audit.cjs`를 실행했다. 266개 예시에서 Tab 정지점 2,731개와 메뉴 후보 353개를 기록했다. [요약](keyboard-local.json)에서 menuTrials의 두 번째 값은 건너뛴 사유다. ai-chat-revenue 및 ai-chat-spend에서 상태가 바뀐 13개, screen-reveal에서 포커스를 받지 못한 3개는 추가 확인 대상이다. 스크립트 오류는 0건이었다. 개별 선택 결과와 원본 일치는 별도 검사 대상이다.

전체 경로 103개, 사이드바 65개, 입력창 14개와 메뉴 41개는 d9d593e에서 로컬 회귀 검사를 통과했다. 저장한 근거는 화면별로 검사한 소스 버전이 다르며 단일 릴리스 승인을 의미하지 않는다.
