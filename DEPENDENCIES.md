# 새 환경의 의존성 확인

저장소 루트에서 실행한다. [잠금 파일](package-lock.json)에 직접·간접 패키지와 운영체제별 바이너리가 기록되어 있다. npm은 현재 환경에 맞는 항목을 설치한다. Windows와 WSL 사이에 `node_modules`나 브라우저 실행 파일을 공유하지 않는다.

## 설치와 점검

```sh
node -v
npm -v
npm ci --include=dev --include=optional
npm run check:deps
npx playwright install chromium
npm run check:browser
```

- Git은 복제와 커밋·푸시에 필요하다. GitHub 인증에는 Git 자격 증명 도우미나 선택적으로 GitHub CLI를 사용한다. WSL은 선택 사항이다.
- 기준 환경은 `.nvmrc`의 Node.js 22.20.0과 npm 10.9.3이다. `npm ci`는 현재 폴더의 의존성을 잠금 파일에 맞춰 새로 설치한다. 개발 패키지를 생략하면 빌더가 빠진다. 선택 패키지를 생략하면 Rolldown의 플랫폼별 네이티브 모듈이 빠질 수 있다.
- `check:deps`는 직접 패키지 13개의 설치 버전, 소스의 모듈 참조, Pro 목록과 266개 계획의 키를 대조한다. 아이콘·지도 데이터를 메모리에서 다시 생성해 `assets.ts`와 비교하고 과거 관찰 자료 533개를 복원·검증한 뒤 갤러리와 #235 검증표를 빌드한다. 브라우저 설치 전에도 실행할 수 있다.
- `check:browser`는 외부 HTTP 요청을 차단한 상태로 빌드된 #235와 Inter 글꼴이 로드되는지 확인한다. 브라우저가 없으면 위 설치 명령을 쓰거나 아래처럼 Chrome을 지정한다. Playwright 패키지와 브라우저 바이너리는 따로 설치한다.
- 설치에는 npm 레지스트리와 브라우저 다운로드 서버에 대한 접속이 필요하다. 로컬 갤러리는 서버나 API 키 없이 실행한다. 공개 원본 비교와 외부 링크, GitHub 동기화에는 네트워크가 필요하다.

## 직접 패키지와 파일

| 용도 | 잠금 버전 | 사용 위치 |
|---|---|---|
| 화면 렌더링 | react 19.2.7, react-dom 19.2.7 | main.tsx, studio.tsx, examples/, affectui-source/ |
| UI 아이콘 | @hugeicons/core-free-icons 4.5.2, @hugeicons/react 1.1.11 | 갤러리와 개별 예시 |
| 글꼴 | @fontsource-variable/inter 6.0.1 | build.mjs에서 Latin WOFF2를 HTML에 포함 |
| 아이콘·지도 생성 | simple-icons 16.42.0, world-atlas 2.0.2, topojson-client 3.1.0 | assets.cjs. `node assets.cjs`는 assets.ts를 덮어쓴다 |
| PNG 비교 | pngjs 7.0.0 | tools/compare-pro.cjs |
| TSX 번들링·파싱 | rolldown 1.1.5 | build.mjs, tools/check-deps.mjs |
| 브라우저 검사 | playwright 1.61.1 | 로컬 검사 스크립트와 tools/repro-b3.cjs |
| 관찰 자료 압축 해제 | fflate 0.8.2 | tools/restore-inputs.mjs |
| 선택적 코드 서식 | prettier 3.10.3 | 개발 시 사용 |

[build.mjs](build.mjs)는 공개 소스 라이선스와 패키지별 라이선스를 읽는다. [app-shell-report.mjs](app-shell-report.mjs)는 `app-shell-report.html`과 [#235 계획](planning/inventory/P235-app-shell.json), [검증표](verification/app-shell/ledger.csv), [경로 기록](verification/app-shell/paths.json)을 사용한다. `route-tests.json`은 이동 검사에 필요하다. 이 파일들은 모두 저장소에 있다.

## 브라우저와 운영체제

- 검사에만 쓸 때는 `npx playwright install --only-shell chromium`으로 headless shell만 설치할 수 있다. Linux에서 시스템 라이브러리가 빠졌다면 지원되는 환경에서 `npx playwright install --with-deps chromium`을 쓴다. 시스템 패키지 설치 권한이 필요할 수 있다.
- 설치된 Chrome을 쓰려면 같은 셸에서 Windows PowerShell은 `$env:CHROME_BIN = 'C:\Program Files\Google\Chrome\Application\chrome.exe'`, Linux는 `export CHROME_BIN=/usr/bin/google-chrome`처럼 실제 경로를 지정한다. Playwright 기본 브라우저로 돌아갈 때는 PowerShell에서 `$env:CHROME_BIN = $null`, bash에서 `unset CHROME_BIN`을 쓴다.
- `PLAYWRIGHT_BROWSERS_PATH`로 캐시를 변경하면 브라우저 설치와 검사에 같은 값을 사용한다. `ROUTE_REPORT`는 `node navigation.cjs`의 선택적 JSON 출력 파일 경로다. 부모 폴더를 먼저 만든다. `NODE_PATH`와 전역 npm 패키지는 필요 없다.
- 한글·이모지·고정폭 글꼴은 OS 폴백에 의존할 수 있다. Linux에서는 한글 글꼴과 이모지 글꼴의 설치 여부를 확인한다. 같은 브라우저·글꼴·언어·시간대·배율·DPR에서 양쪽을 측정한다. 클립보드 권한, 로컬 저장소, 파일 선택, 모션 감소 설정이 결과에 영향을 줄 수 있다.
- `npm run test:app-shell`은 수식·상태·키보드와 S1 이동 경로를 검사한다. `npm run repro:b3`는 위치 진단용이다. [README](README.md)에 accept, keyboard-audit, navigation, composer-test, sidebar-test의 개별 실행 방법이 있다. 로컬 검사만으로 1단계 등급이나 최종 승인을 부여하지 않는다.

## 이전 조사 자료의 범위

[계획](planning/README.md)의 266개 후보 목록과 [조사 원자료 ZIP](planning/planning-inputs-20261230.zip)은 일반 Git 복제에 포함된다. 압축 해제 후 약 222MB를 사용한다.

- `npm run check:deps`에서 자동 실행하는 `npm run restore:inputs`는 `artifacts/planning-inputs/`에 `interaction-data.json`과 `key-ref/0.json`부터 `265.json`, `menus-ref/0.json`부터 `265.json`까지 총 533개를 복원한다. 다시 실행하면 누락된 파일만 복원하고 모두 검증한다. 내용이 달라진 파일은 덮어쓰지 않는다. 해당 파일을 따로 보관한 뒤 다시 실행한다.
- ZIP의 SHA-256은 `2d36d69f1cfc5b11b6815d878e23117d59d10cdd158f818223830bc1d3805ae2`다. [criteria.json](planning/criteria.json)의 sha256은 압축을 푼 `interaction-data.json` 기준이다. 복원본은 Git에서 제외한다.
- 과거 개인용 `interactions.html`은 선택적 링크 대상이다. 일반 빌드에 `--with-audit`를 사용하지 않는다. 과거 탐색용 스크립트와 전체 캡처, 원본 자동 수집기는 포함하지 않았다. 새 원본 측정은 `catalog.json`의 doc 주소와 화면별 계획에서 시작한다. 과거 관찰만으로 현재 일치를 판정하지 않는다.

## 인계 시 실행 확인

2026-12-30에 같은 PC의 Windows x64(Node 22.20.0, npm 10.9.3, Chrome 159.0.8154.112)와 별도 WSL Linux x64 복제본(Node 24.12.0, npm 11.6.2, Playwright Chromium 149.0.7827.55, revision 1228)에서 확인했다. 두 환경에서 의존성 검사, 빌드, 브라우저 로드, 수식·상태·키보드 및 S1 이동 27경로가 통과했다. macOS와 다른 물리 장치에서의 실행은 확인하지 않았다.

2027-01-01에는 macOS arm64의 Node.js 26.15.0, npm 11.21.3, Playwright Chromium 149.0.7827.55에서 별도 Git 아카이브로 캐시 설치와 빌드, 자료 533개 복원, [1단계 집계](verification/phase1.md)를 확인했다. 로컬에서만 생성되는 `artifacts/shell-workspace.json`은 `node tools/shell-workspace.cjs --summarize`로 기존 측정을 다시 집계할 때 사용한다. 이 파일이 없으면 `node tools/shell-workspace.cjs`로 공개판과 로컬을 새로 측정할 수 있다.
