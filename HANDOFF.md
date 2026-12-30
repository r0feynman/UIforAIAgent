# 새 컴퓨터에서 AffectUI 갤러리 이어서 작업하기

**2026-12-30 인계 시점에 구현은 일시 중지됐다.** 사용자가 계획을 승인했고 S1의 #235 App Shell Inset을 작업 중이다. 마지막 UI 변경은 [efe5142](https://github.com/r0feynman/UIforAIAgent/commit/efe514259a27d1cc05113d38fe801f4a5f5f83c7)다. 이 문서 이후의 진척은 `git log -5 --oneline`과 [화면별 기록](verification/app-shell/README.md)에서 확인한다.

갤러리에는 무료 75개와 독립 구현한 Pro 266개가 있다. 새 검증 기준으로 승인된 화면은 **0/266개**다. #235의 계획 ID 847개 중 최종 일치 판정은 0개다. 기존 130개 경로의 1,436개 관찰 시점에는 여러 버전과 원본에서만 도달한 단계가 섞여 있다.

## 1. 복제하고 열기

Git과 Node.js가 필요하다. 인계 당시 Node.js 22.20.0과 npm 10.9.3을 사용했다. nvm을 사용하면 복제한 폴더의 `.nvmrc`에 맞춘다. Windows와 WSL 중 하나를 골라 그 환경에서 설치·빌드·검사를 실행한다. 다른 운영체제에서 만든 `node_modules`는 복사하지 않는다.

```sh
git clone https://github.com/r0feynman/UIforAIAgent.git
cd UIforAIAgent
git status -sb
npm ci
npm run build
```

이미 복제했다면 작업 트리가 깨끗한지 확인하고 `git switch main`, `git pull --ff-only origin main` 후 설치·빌드한다. 새 컴퓨터에서 GitHub 인증이 필요하면 저장소 접근 권한이 있는 계정으로 `gh auth login`과 `gh auth setup-git`을 실행한다. 개인 인증 정보는 Git에 넣지 않는다.

- `index.html`을 브라우저에서 직접 열고 App Shell Inset을 선택한다. 주소 끝에 `#app-shell`을 붙여도 된다. 서버나 API 키가 필요 없다.
- `app-shell-checks.html`은 #235의 검증표다. 갤러리의 ‘App Shell 검증 기록’에서도 연다. 둘 다 빌드 결과이므로 소스나 검증표 변경 후 다시 빌드한다.
- `progress.html`과 과거 578쌍의 통계는 이전 표본 조사다. 새 검증 상태는 [계획](planning/README.md)과 [검증표](verification/app-shell/ledger.csv)를 기준으로 읽는다.
- 별도 배포 폴더의 예전 비교 페이지, 탐색용 임시 스크립트, 과거 원본 캡처 전체, 브라우저 북마크와 대화 세션은 복제되지 않는다. 일반 빌드에는 `--with-audit` 옵션이 필요 없다. 빠진 근거는 재측정 전까지 미검증으로 둔다.

## 2. 로컬 검사와 중단 지점 재현

`npm ci`로 Playwright 1.61.1이 설치된다. 브라우저는 아래 첫 줄로 설치한다. 이미 설치된 Chrome을 사용할 때는 첫 줄을 생략하고 같은 셸에서 `CHROME_BIN`을 지정한다. Windows PowerShell의 예는 `$env:CHROME_BIN = 'C:\Program Files\Google\Chrome\Application\chrome.exe'`이다. Linux에서 브라우저 실행에 필요한 시스템 라이브러리가 없다면 `npx playwright install --with-deps chromium`을 사용한다.

```sh
npx playwright install chromium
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

## 3. 구현을 재개할 때

1. [공개 App Shell](https://www.affectui.com/screens/app-shell)과 로컬에서 두 진입 조건을 다시 측정한다. 프레임·표·셀·실제 우클릭 좌표와 메뉴 위치, 잘림, 포커스, Insert의 네 항목 선택·취소·재진입을 확인한다. 과거 원본 기록은 위치를 찾는 단서로 쓴다.
2. [studio.tsx](studio.tsx)의 `contextMenu`, `SheetMenu`, `Frame`과 [gallery.css](gallery.css)의 `.wtContext`, `.wtContextChild`를 살핀다. 셀, 행·열 머리글, 키보드 호출도 다시 확인한다. 연결된 #243 폴더, 파일 목록과 Integrations, 가이드 시간, 검색의 화면 크기별 재확인도 남았다.
3. [화면 목록](planning/screens.md)과 [#235 후보](planning/inventory/P235-app-shell.json)를 기준으로 새 하위 상태에 ID를 부여한다. [ledger.csv](verification/app-shell/ledger.csv)에 계획과 같은 순서로 ID를 유지한다. [paths.json](verification/app-shell/paths.json)의 경로 ID는 고유하게, parent는 해당 계획 ID로 기록한다. [observations.json](verification/app-shell/observations.json)과 화면별 README에 근거와 미해결 항목을 갱신한다. `npm run build`가 검증표 ID·순서와 경로 참조를 검사한다.
4. [승인 기준 4~5절](planning/README.md)에 따라 같은 조건에서 실제 입력 대상·상태·접근성·초점·복귀·부수 효과를 확인한다. 위치와 크기 오차는 1 CSS px 이내, 채널 차이 8/255 초과 픽셀은 0.5% 이하, 애니메이션 시작·중간·종료는 다섯 번 모두 1프레임 이내여야 한다. 독립 감시 에이전트가 누락과 근거를 별도로 검수한다. 미검증·불일치·검증 불가가 남으면 승인하지 않는다.
5. 공통 코드가 영향을 주는 화면도 재검한다. 커밋할 파일을 선별하고 `git diff --cached --check` 후 작업 단위로 커밋한다. `git push origin main` 후 `git rev-parse HEAD`와 `git ls-remote origin refs/heads/main`의 해시를 대조한다. 다음 컴퓨터를 위해 중단 지점과 재현 방법도 갱신한다.

## 4. 새 Codex 세션용 요청문

다시 시작할 때 복제한 저장소를 작업 폴더로 열고 아래 요청을 전달한다. 이전 세션의 목표와 감시 에이전트는 새 환경에서 자동으로 시작되지 않는다.

> HANDOFF.md, planning/README.md, verification/app-shell/README.md와 최신 커밋을 읽고 승인된 계획대로 재개해. 독립 감시 에이전트를 두고 S1 #235 App Shell의 B3 우클릭 → Insert 위치 차이부터 재현해. 공개 미리보기와 독립 구현의 모든 상호작용, 하위 상태, 키보드, 포커스와 애니메이션 타이밍을 화면별로 비교하고 차이를 반복 수정해. 누락과 증거를 독립 검수하고 완료 기준을 충족한 화면만 승인해. S1은 #235 → #232 → #233 → #234 순서이고, 전체는 Screens → Components → Blocks → Illustrations → Motion 순서야. 목표는 Pro 266개 전부의 동작 일치야. 작업 단위마다 갤러리와 검증표를 갱신하고 r0feynman/UIforAIAgent의 main에 커밋·푸시해.
