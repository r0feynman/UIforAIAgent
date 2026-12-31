# #203 · #206 · #208 · #211 독립 검수

Chromium 1440×900에서 공개 미리보기와 갤러리를 개별 페이지로 열었다. 공통적으로 화면을 가운데 정렬해 폰트 로딩을 기다렸다. 조작 경로와 별개로 새로 연 뒤 첫 관찰부터 45초간 1초 단위로 상태를 기록했다. 아래 시간은 네트워크 요청을 보낸 시각이 아닌 첫 관찰 기준이다.

## #203 Coordination

Refund rules에서 방향키·Home·End는 현재 카드에 머물고 Enter로 상세가 열린다. Tab으로 Spend alerts에 갔다가 Shift+Tab으로 복귀한다. Agent 배정창의 End·Home·아래·Enter로 Designer를 선택했다. New goal의 Tab·Shift+Tab·Escape도 대조했다. 초기 로컬에서는 완료 숫자가 멈춰 있었다. 수정 후 최초 2/21에서 9·13·18·22·30·34·38·44초에 하나씩 증가해 10/21에 이르는 흐름이 일치했다.

## #206 Handoff

Trace the rounding bug를 선택하고 키보드 이동과 Enter·Escape를 확인했다. 테스트 실패, 기존 테스트 수정, 재실행, 승인 대기 순으로 진행됐다. 일부 단계가 바뀌는 시점은 1초 표본 한 칸의 차이가 있다. 두 화면 모두 약 15초에 승인을 기다리고 조작하지 않으면 45초까지 유지했다.

별도 실행에서 Approve와 Reject를 각각 확인했다. 승인 직후 게시와 배포가 함께 시작하고 약 2초에 게시 완료, 약 5초에 배포와 End까지 완료됐다. 수정 후 거절 시 승인 노드는 Failed, 이력은 Rejected가 되었으며 다음 세 노드는 9초 동안 Queued를 유지했다.

## #208 Inbox Board

Clean up CRM contacts에서 Enter로 상세를 열고 Retry를 실행했다. New task에서 Tab 이동과 Escape 후 버튼 복귀도 일치했다. 초기 로컬은 첫 전환 뒤 갱신이 멈췄다. 수정 후 전체·확인 필요·실행 중·완료 건수가 아래와 같았다.

| 경과 시간 | 초기 | 7초 | 16초 | 25초 | 34초 | 43초 |
|---|---|---|---|---|---|---|
| 양쪽 집계 | 7/2/3/2 | 7/2/2/3 | 8/3/2/3 | 8/3/1/4 | 9/4/1/4 | 9/4/0/5 |

## #211 Orchestration

도구 모음에서 오른쪽·아래를 누르면 Fit to view에 머물고 End와 Home으로 양 끝에 간다. 다음 실행 항목을 두 번 탐색하면 Orchestrator에서 Writer로 이동한다. Pause run 후 Orchestrator에서 오른쪽·아래·위·왼쪽 순으로 Writer, Outline, Writer, Data analyst로 포커스가 이동했다. End·Home 뒤 Enter로 연 상세의 Tasks 수는 수정 후 양쪽 모두 6이다. Escape로 닫고 Writer 클릭 후 Tab·Escape에서 Go to the next running agent가 포커스를 유지했다.

주요 동작과 관찰한 상태 전이를 기준으로 네 화면 모두 1단계 B를 권고한다. 라이브 시간 및 비용 값, 상세창 텍스트의 구분 기호와 DOM 순서는 차이가 남아 있다. 전체 실행 경로 및 외부 작업은 검수 대상에 포함하지 않았다.
