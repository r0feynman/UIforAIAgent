# #225 Agents 독립 검수

**1단계 B를 권고한다.** Chromium 1440×900에서 공개 미리보기와 로컬 상세를 별도 세션으로 열었다. [기본 검사](../../tools/agent-team.cjs)를 별도 실행하고 키보드, 패널 폭, 폼 제출과 연결 경로를 추가로 살폈다.

## 기본 동작

- 35개 시점에 908개 요소를 반복 관찰했다. 필터 4개, Grid와 List 전환, 6명 선택, Show all, Pause·Resume, 패널 접기와 다시 열기, 신규 생성에서 요소 이름, 선택 값, 비활성 상태, 입력값, 포커스와 대화상자 유무가 일치했다. 이름은 검사기에서 첫 쉼표 앞까지만 비교한다.
- 최초 23개 요소의 프레임 내 위치와 크기 차이는 최대 2.31 CSS px였다. 오른쪽 패널 너비는 360에서 오른쪽 방향키로 344, Home으로 300, End로 520이 됐다. 더블클릭으로 360으로 복귀한 뒤 오른쪽 22px를 드래그하면 325가 됐다.
- Message, Skills, Permissions를 각각 새 세션에서 눌렀다. 도착 경로는 양쪽 모두 agent-thread, agent-skills, agent-permissions였다. 도착한 세 화면의 본문은 별도로 검수해야 한다.

## 추가 표본

- New agent의 이름에서 Shift+Tab을 두 번 눌러 Close, Cancel로 이동하고 Tab으로 Close, 이름, 업무, 모델 순으로 돌아갔다. 공백 이름은 생성이 비활성화됐다. 유효한 값을 입력한 뒤 Create agent에서 Tab은 Close, Shift+Tab은 다시 Create agent, Escape는 New agent로 돌아갔다.
- All agents에서 오른쪽 방향키, Tab, 오른쪽 방향키, Tab, Shift+Tab 순으로 Working, Grid, List, New agent, List가 선택되거나 포커스를 받았다. Builder에서 오른쪽·아래 방향키로 Reviewer, Writer로 이동한 뒤 Enter로 상세를 열었다.
- 구분선에서 Shift+왼쪽, 오른쪽, Shift+오른쪽 방향키로 408 → 392 → 344가 됐다. Tab, Tab, Shift+Tab으로 Writer 탭, Close agent, Writer 탭을 거쳤다. Delete로 패널을 닫으면 Open agent가 포커스를 받았다.

저장소 루트에서 `RUN=audit-team node tools/agent-team.cjs`를 실행하면 기본 시점별 기록과 표본 이미지가 `artifacts/audit-team`에 저장된다. 추가 표본은 위 조작 순서대로 확인할 수 있다.

## 보정 후 재검

index.html SHA-256 앞 12자리가 `29e57991b6bd`인 빌드에서 기본 검사와 키보드 38개, 폼 10개, 패널 폭 8개 시점을 재검했다. 기본 검사 35개 시점에서는 요소별 중심점 도달 여부도 일치했다.

- 구분선을 드래그해 너비를 355까지 좁히면 Message가 아이콘으로 바뀌며 360에서는 텍스트가 보였다. Writer 탭을 Delete로 닫은 뒤 카드 선택 상태도 양쪽에서 유지됐다.
- Idle → New agent에서 입력을 취소한 뒤 다시 열었다. 이름과 업무 앞뒤에 공백을 넣고 이름에서 Enter를 누르면 양쪽 모두 폼이 유지됐다. Create agent를 누르면 공백을 제거한 이름과 업무가 상세에 표시됐다.
- 기본 폭에서 Writer·Support의 Skills 배치가 보정됐다. 폭을 바꾸면 줄바꿈과 하단 버튼 위치에 차이가 남았다. 기본 동작 중 최대 차이는 Home으로 축소했을 때 14.54px였고 추가 검사에서 Writer 패널 408일 때 Permissions 차이가 15.37px였다. Delete 180ms 후에는 공개본 닫기 버튼이 잠시 남았고 600ms 더 기다리자 두 화면 모두 15개 요소로 같아졌다. 전체 중간 프레임은 확인하지 않았다.

1a6c0a5에서 상태 표시 점의 2초 애니메이션을 추가한 뒤 기본 시나리오를 다시 실행했다. `RUN=team node tools/agent-team.cjs` 다음에 `node verification/agents/measure.cjs team`으로 [재검 결과](results.json)를 생성한다. 초기 효과 지속 시간은 각각 420, 520, 1200, 2000ms였다.
