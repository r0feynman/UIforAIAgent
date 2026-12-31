# #198 Activity 독립 검수

**1단계 B 권고.** Chromium 1440×900, Asia/Seoul에서 공개 미리보기와 로컬 `activity-build.html`을 별도 세션으로 열었다. 다섯 경로, 총 41개 시점을 수집했다. 초기 공통 27개 요소의 프레임 내 위치·크기 차이는 최대 2.27 CSS px였다. 공개본에는 열린 패널 뒤 Open step도 남아 있었다.

| 흐름 | 시점 | 대조 결과 |
| --- | ---: | --- |
| 행과 상세 패널 | 20 | 첫 행과 이후 8개 행을 차례로 확인했다. 작업 이름과 유로 비용이 모두 같았다. 위아래 방향키와 Enter로 행을 바꿀 수 있었다. |
| 필터와 검색 | 14 | All 9, On its own 4, You approved 5, Undone 1을 확인했다. weekly와 Stripe 검색은 각각 1건, 일치하지 않는 검색은 0건이었다. Show all과 Escape 후 9건으로 복귀했다. |
| 실행 취소 | 5 | 상세의 Undo와 목록의 Undo를 한 번씩 눌렀다. Undone이 1건에서 3건으로 늘고 해당 탭에 3건이 표시됐다. |
| 연결 경로 | 2 | Permissions와 Open task가 각각 agent-permissions, agent-tasks로 이동했다. |

Resize step에서 왼쪽, Shift+왼쪽, Home, End, 더블클릭을 차례로 실행했다. 양쪽 모두 400 → 416 → 464 → 320 → 540 → 400으로 변했다. Close step 후 재열기 시 마지막으로 선택한 행이 유지됐다.

일부 서비스 아이콘이 로컬의 텍스트 수집값에는 문자로 나타났다. 닫는 도중 내부 패널이 남는 시간, 아이콘 모양과 실제 외부 서비스 실행 취소는 검증하지 않았다. 저장소 루트에서 `RUN=audit-activity node tools/activity.cjs`로 공통 검사를 실행할 수 있다. 위의 검색어와 이동 경로는 별도 표본이다.
