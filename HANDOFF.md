# 새 컴퓨터에서 AffectUI 갤러리 이어서 작업하기

**2027-01-01 KST 기준 1단계 목표를 달성했다.** Screens 69개, Components 156개, Blocks 20개, Illustrations 14개, Motion 7개 모두 B다. 2단계 정밀 승인은 0/266개다. [최근 측정과 재현 절차](verification/phase1.md) 및 [화면별 등급표](verification/phase1.json)를 먼저 확인한다. `npm run status:phase1`으로 현재 집계를 확인한다. 아래 #235의 이전 수치는 수정 전 기록이다. [B3 재검](verification/app-shell/b3-parity.md)에서 창 크기별 메뉴 위치와 실제 선택 결과를 확인했다.

- **1단계**의 최초 목표 시각은 한국시간 2026-12-30 23:59였다. 이후 재개해 기존 B 6개에 260개를 추가했다. 등급표 커밋은 `c1ddeec`이며, 이후 `92598ac`에서 채팅 하위 메뉴와 모델 차트 키보드 조작을 보완했다. `2bde86e`에서 새 대화 시작 후 헤더 포커스를 복원했고, `8aaf7d0`에서 갤러리 상세 검사와 신규 설치 검사를 보강했다. 다시 검사할 때는 각 행의 측정 커밋과 후속 수정 기록을 함께 확인한다.
- **2단계**는 기존 전체 목록을 정밀 검증한다. 1단계 A도 최종 승인으로 환산하지 않는다. #235 B3의 재현 방법과 기존 증거는 아래에 보존했다.

갤러리에는 무료 75개와 독립 구현한 Pro 266개가 있다. 2단계 기준으로 승인된 화면은 **0/266개**다. #235의 계획 ID 847개 중 최종 일치 판정은 0개다. 기존 130개 경로의 1,436개 관찰 시점에는 여러 버전과 원본에서만 도달한 단계가 섞여 있다.

## 1. 복제하고 열기

Git과 Node.js가 필요하다. 인계 당시 Node.js 22.20.0과 npm 10.9.3을 사용했다. nvm을 사용하면 복제한 폴더의 `.nvmrc`에 맞춘다. Windows와 WSL 중 하나를 골라 그 환경에서 설치·빌드·검사를 실행한다. 다른 운영체제에서 만든 `node_modules`는 복사하지 않는다.

```sh
git clone https://github.com/r0feynman/UIforAIAgent.git
cd UIforAIAgent
git status -sb
npm ci --include=dev --include=optional
npm run check:deps
npm run status:phase1
```

`npm run check:deps`는 [저장소에 포함된 관찰 자료](planning/planning-inputs-20261230.zip)를 `artifacts/planning-inputs/`에 복원한다. `Verified 533 historical records`가 표시되면 전체 상호작용 기록 1개와 화면별 키보드·메뉴 기록 각 266개가 확인된 것이다. 별도 파일 전송이나 Git LFS가 필요 없다.

이미 복제했다면 작업 트리가 깨끗한지 확인하고 `git switch main`, `git pull --ff-only origin main` 후 설치·빌드한다. 새 컴퓨터에서 GitHub 인증이 필요하면 저장소 접근 권한이 있는 계정으로 `gh auth login`과 `gh auth setup-git`을 실행한다. 개인 인증 정보는 Git에 넣지 않는다.

- `index.html`을 브라우저에서 직접 열고 App Shell Inset을 선택한다. 주소 끝에 `#app-shell`을 붙여도 된다. 서버나 API 키가 필요 없다.
- `app-shell-checks.html`은 #235의 검증표다. 갤러리의 ‘App Shell 검증 기록’에서도 연다. 둘 다 빌드 결과이므로 소스나 검증표 변경 후 다시 빌드한다.
- `progress.html`과 과거 578쌍의 통계는 이전 표본 조사다. [전체 등급표](verification/phase1.json)와 [#235 정밀 검증표](verification/app-shell/ledger.csv)를 구분한다.
- 별도 배포 폴더의 예전 비교 페이지, 탐색용 임시 스크립트, 과거 원본 캡처 전체, 브라우저 북마크와 대화 세션은 복제되지 않는다. 일반 빌드에는 `--with-audit` 옵션이 필요 없다. 빠진 근거는 재측정 전까지 미검증으로 둔다.

## 2. 브라우저 확인과 선택적 #235 재현

`npm ci`로 Playwright 1.61.1이 설치된다. 브라우저는 아래 첫 줄로 설치한다. 이미 설치된 Chrome을 사용할 때는 첫 줄을 생략하고 같은 셸에서 `CHROME_BIN`을 지정한다. Windows PowerShell의 예는 `$env:CHROME_BIN = 'C:\Program Files\Google\Chrome\Application\chrome.exe'`이다. Linux에서 브라우저 실행에 필요한 시스템 라이브러리가 없다면 `npx playwright install --with-deps chromium`을 사용한다.

```sh
npx playwright install chromium
npm run check:browser
```

[의존성 안내](DEPENDENCIES.md)에 운영체제별 설정과 과거 조사 입력 자료가 정리돼 있다. 위 명령으로 환경을 확인한 뒤 4절 요청문을 사용한다. 아래 두 명령은 #235를 조사할 때 실행한다.

```sh
npm run test:app-shell
npm run repro:b3
```

첫 검사는 갤러리를 빌드하고 수식·범위, App Shell 상태와 키보드, S1 네 화면의 27개 이동 경로를 확인한다. 인계 당시 새 Windows 복제본과 Chrome 159에서 모두 통과했다. 이 검사는 로컬 회귀만 확인한다.

두 번째 명령은 [재현 스크립트](tools/repro-b3.cjs)로 로컬 #235에서 **Q3 launch budget → B3(800) 우클릭 → Insert에 포인터 올리기**를 실행한다. 390×844와 1024×768을 처음부터 연 경우와 1440×1430에서 줄인 경우를 각각 기록한다. 크기만 바꾼 데스크톱 마우스 검사다. `artifacts/b3/<실행 시각>/` 안에 PNG 4장과 `report.json`이 생긴다. 이 폴더는 Git에서 제외한다.

| 화면 크기 | 원본의 상위 메뉴 좌상단 | 인계 시 로컬 좌상단 | 로컬 하위 메뉴 중앙에서 항목이 포인터를 받는 수 |
|---|---:|---:|---:|
| 390×844 | 137.09, 90.97 | 300.45, 99.99 | 4/4. 열리는 방향이 다름 |
| 1024×768 | 515.82, 150.23 | 589.98, 195.86 | 0/4. 오른쪽으로 잘림 |

좌표는 프레임 좌상단 기준 CSS px이다. [기존 원본 기록](verification/app-shell/grid-position.json)은 창을 줄인 조건에서 얻었다. [인계 시 로컬 결과](verification/app-shell/b3-efe5142.json)는 두 진입 조건에서 같았다. 재현 명령은 공개 사이트에 접속하지 않는다. `centerHit`는 중앙점의 DOM 수신 여부만 나타낸다. 명령이 정상 종료돼도 불일치가 남을 수 있다.

## 3. #235 작업을 맡을 때 참고할 내용

1. [공개 App Shell](https://www.affectui.com/screens/app-shell)과 로컬에서 두 진입 조건을 다시 측정한다. 프레임·표·셀·실제 우클릭 좌표와 메뉴 위치, 잘림, 포커스, Insert의 네 항목 선택·취소·재진입을 확인한다. 과거 원본 기록은 위치를 찾는 단서로 쓴다.
2. [studio.tsx](studio.tsx)의 `contextMenu`, `SheetMenu`, `Frame`과 [gallery.css](gallery.css)의 `.wtContext`, `.wtContextChild`를 살핀다. 셀, 행·열 머리글, 키보드 호출도 다시 확인한다. 연결된 #243 폴더, 파일 목록과 Integrations, 가이드 시간, 검색의 화면 크기별 재확인도 남았다.
3. [화면 목록](planning/screens.md)과 [#235 후보](planning/inventory/P235-app-shell.json)를 기준으로 새 하위 상태에 ID를 부여한다. [ledger.csv](verification/app-shell/ledger.csv)에 계획과 같은 순서로 ID를 유지한다. [paths.json](verification/app-shell/paths.json)의 경로 ID는 고유하게, parent는 해당 계획 ID로 기록한다. [observations.json](verification/app-shell/observations.json)과 화면별 README에 근거와 미해결 항목을 갱신한다. `npm run build`가 검증표 ID·순서와 경로 참조를 검사한다.
4. [승인 기준 4~5절](planning/README.md)에 따라 같은 조건에서 실제 입력 대상·상태·접근성·초점·복귀·부수 효과를 확인한다. 위치와 크기 오차는 1 CSS px 이내, 채널 차이 8/255 초과 픽셀은 0.5% 이하, 애니메이션 시작·중간·종료는 다섯 번 모두 1프레임 이내여야 한다. 독립 감시 에이전트가 누락과 근거를 별도로 검수한다. 미검증·불일치·검증 불가가 남으면 승인하지 않는다.
5. 공통 코드가 영향을 주는 화면도 재검한다. 커밋할 파일을 선별하고 `git diff --cached --check` 후 작업 단위로 커밋한다. `git push origin main` 후 `git rev-parse HEAD`와 `git ls-remote origin refs/heads/main`의 해시를 대조한다. 다음 컴퓨터를 위해 중단 지점과 재현 방법도 갱신한다.

## 4. 새 Codex 세션용 요청문

새 대화에서 아래 한 줄로 [전체 실행 프롬프트](START.md)를 실행한다. 이전 세션의 목표와 감시 에이전트는 새 환경에서 다시 구성한다.

> https://github.com/r0feynman/UIforAIAgent 를 클론해. 이미 있으면 최신 main과 동기화하고, 루트의 START.md를 읽고 그대로 실행해.

### 이미 환경을 구축한 경우의 상세 요청문

> HANDOFF.md, DEPENDENCIES.md, planning/README.md와 최신 커밋을 읽고 새 컴퓨터에서 아래 두 단계로 작업을 재개해. 설치와 브라우저를 확인하고 npm run status:phase1로 현재 집계를 읽어. 독립 감시 에이전트를 계속 두고 누락·근거·오류를 확인해.
>
> 1단계 목표는 한국시간 2026-12-30 자정 전까지 AffectUI Pro 266개 모두 최소 B, 가능한 한 많은 A야. #235 정밀 승인이나 이전 유형 완료를 기다리지 말고 266개 전체 상태를 먼저 조사해. Screens 69 → Components 156 → Blocks 20 → Illustrations 14 → Motion 7 순으로 우선하되 병렬로 진행해. 가능하면 메인은 통합과 공통 UI·반복 오류 일괄 수정을 맡고 작업 에이전트들은 겹치지 않는 영역을 분담해. C·D·미검증을 먼저 해결한 뒤 B를 A로 높여.
>
> 화면별로 공개 원본과 로컬을 기본 1회 비교하고 불일치는 재검해. 전체 클릭·호버·하위 메뉴를 탐색하고 주요 키보드, 드래그·입력·자동 상태와 빈번한 예외를 우선해. 외형은 육안상 원본에 가깝고 위치·크기 오차 3px 이내, 애니메이션 시간 오차 50ms 이내를 기준으로 해. A는 외형·주요 상호작용·모션 통과, B는 주요 기능 정상에 경미한 차이만 남음, C는 일부 미구현·뚜렷한 차이, D는 핵심 오류야. 근거가 부족하면 미검증으로 남겨. 갤러리와 verification/phase1.json에 등급·근거·잔여 차이·검사 커밋을 기록하고 전체 집계를 갱신해. 시한은 목표이고 실제 미달·미검증 수를 그대로 보고해.
>
> 2단계는 등급과 별개로 planning/README.md의 기존 전체 목록과 엄격한 최종 기준을 적용해. #235 B3 하위 메뉴 이슈와 기존 증거를 이어받고 모든 분기·키보드·예외·프레임·반복 측정·독립 검수를 마쳐. 미검증·불일치·검증 불가 및 나머지 미해결 항목과 회귀가 0건일 때만 최종 승인해. 두 단계 모두 작업 단위마다 r0feynman/UIforAIAgent의 main에 커밋·푸시해.
