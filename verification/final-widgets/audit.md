# #169–175 독립 검수

공개 예시와 로컬 갤러리에서 1440×900으로 측정했다. 선택·필터·상세 열기와 키보드 복귀를 중심으로 일곱 항목 모두 1단계 B를 권고한다.

- **169 Tool Calls Network**. Tools에서 오른쪽으로 Errors를 선택하고 검색창에 Plan을 입력한 별도 경로도 확인했다. notion.fetch_page 행에서 아래·위·End·Home을 거쳐 Enter로 열고 Response → 오른쪽 Timing → End Retries → Home Request → Escape로 원래 행에 돌아왔다. Size 두 번 클릭, 행 선택과 닫기, 9초 뒤 Errors → 왼쪽 Tools → Tab 검색창 이동도 일치했다. 초기 대조에서 달랐던 notion.fetch_page의 요청 데이터는 수정 후 page_id와 format의 일치를 확인했다. 자동 진행 중 호출 시간과 토큰 수에는 차이가 있다.
- **170 Trace Waterfall**. Orchestrator 및 Plan the launch에서 오른쪽·아래·End·Home·Enter·Escape 경로를 비교했다. 자동 추가되는 행 때문에 한 표본에서 End가 공개판 Read pricing frames, 로컬 Read brand voice에 도달했다. 약 16초 대기 뒤에는 로컬이 먼저 다음 실행으로 돌아가 재시작 중 포커스가 달랐다.
- **171 Trend Chart**. Area와 7D에서 오른쪽·End·Home·Escape 모두 해당 선택을 유지했다.
- **172 Usage Meter**. 오른쪽 키로 Last month에서 7 days, 7 days에서 This month로 이동했다. End·Home·Escape 후 포커스도 일치했다.
- **173 Voice Session**. Pause 후 Resume과 Barge in 사이의 Tab 왕복, Call settings에서 Endpoint로 이동 후 복귀와 Escape를 대조했다. 실시간 통화는 시험하지 않았다.
- **174 Workflow Run Timeline**. Run #1282와 Upcoming run을 각각 선택하고 오른쪽·End·Home·Escape를 입력했다. 첫 검수에서 Escape로 상세가 닫히던 차이를 수정한 뒤 포인터를 밖으로 옮기고 Escape → Tab → Escape도 다시 시험했다. 양쪽 모두 상세가 유지됐다.
- **175 Writing Assistant**. 직접 입력 후 Shift+Enter와 Enter, Make it shorter 후 Tab으로 New chat 이동을 확인했다. Shift+Tab으로 예시 밖에 포커스가 나간 뒤 Escape를 누르면 로컬에서는 갤러리가 닫힌다. 이 마지막 단계는 예시 내 동작 비교에서 제외했다. 음성 입력과 외부 전송은 시험하지 않았다.
