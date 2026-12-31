# Codex 작업 안내

새 환경에서는 [HANDOFF.md](HANDOFF.md)에서 설치 방법과 마지막 중단 지점을 확인한다. 최신 커밋과 사용자의 현재 요청을 우선한다. 2026-12-31 재개 결과는 [최근 측정 기록](verification/phase1.md)과 화면별 등급표에서 확인한다. 저장소를 열거나 로컬 검사를 실행하는 것만으로 장기 작업을 재개하지 않는다.

사용자가 [START.md](START.md)를 읽고 실행하라고 요청하면 명시적인 작업 재개 요청으로 처리한다. 이미 복제한 저장소에서 최신 지침을 읽고 환경 확인부터 이어서 진행한다.

- 재개 요청이 오면 [승인된 2단계 계획](planning/README.md)에 따라 1단계 266개 전체 현황부터 검사한다. #235 정밀 승인이나 앞 유형 완료를 기다리지 않는다. Screens → Components → Blocks → Illustrations → Motion 순으로 우선하되 병렬로 진행한다. 메인은 통합과 공통 수정, 작업 에이전트는 분리한 영역, 독립 감시 에이전트는 누락·근거·오류 확인을 담당한다.
- 한국시간 2026-12-30 자정 전까지 B 이상 266개와 가능한 한 많은 A가 목표다. C·D·미검증을 우선 해소한다. [등급표](verification/phase1.json)와 갤러리에 근거·잔여 차이·커밋·실제 집계를 남긴다. 목표 미달과 미검증도 그대로 보고한다. 2단계의 정밀 승인과 1단계 등급은 별개다. [#235 B3 기록](verification/app-shell/README.md)을 보존한다.
- [의존성 안내](DEPENDENCIES.md)에 따라 `npm run check:deps`, `npm run check:browser`, `npm run status:phase1`으로 재개 환경과 현황을 확인한다.
- `npm ci` 후 `npm run check:deps`로 갤러리와 검증표를 생성하고 저장소의 과거 관찰 기록 533개를 `artifacts/planning-inputs/`에 복원한다. 기존 근거를 찾을 때 이 폴더를 확인한다. `npm run test:app-shell`과 `npm run repro:b3`의 브라우저 설정은 인계 문서에 있다.
- `catalog.json`의 배열 인덱스가 계획의 화면 번호다. 번호와 키의 대응을 유지한다. 갤러리는 공개 자료를 참고한 자체 구현으로 유지한다.
- 인계 시에는 다음 사람이 재현할 수 있도록 변경한 소스, 검증 근거, 미해결 사항과 실행 방법을 함께 기록한다.
