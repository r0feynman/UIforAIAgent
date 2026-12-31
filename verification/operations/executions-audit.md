# #204 Executions 독립 검수

**1단계 B 권고.** Chromium 1440×900에서 공개 미리보기와 로컬 `run-build.html`을 각각 새 세션으로 열었다. 선택과 승인, 거절, 재시도는 네 개의 격리된 데모 흐름에서 확인했다. 실제 주문 변경이나 외부 서비스 호출은 실행하지 않았다.

| 경로 | 관찰 시점 | 일치한 동작 |
| --- | ---: | --- |
| 정지 및 수동 실행 | 13 | Live로 멈추고 1.4초 기다린 뒤 Run now를 누르면 Invoice copy가 추가됐다. Paused를 눌러 재개했다. |
| 환불 승인과 재시도 | 11 | Refund $240의 Needs you → Approve → Running → Done 전환 후 실패한 Carrier tracking #4822를 재시도했다. |
| 환불 거절과 재시도 | 11 | Reject 후 Canceled가 유지됐다. Carrier tracking #4822의 Retry는 승인 경로와 마찬가지로 Running → Done이 됐다. |
| 상세 연결과 재열기 | 9 | 정지 상태에서 Look up order → Ticket #4821 → Look up order로 이동했다. 선택 탭을 Delete로 닫고 다시 열어 같은 상세가 유지됐다. 수동 실행 두 번으로 #4826과 #4827이 추가됐다. |

- 시작 시 4개 행의 프레임 내 위치·크기는 최대 0.66 CSS px, 상세 본문은 최대 0.62px 차이였다. Resize run에서 왼쪽, Shift+오른쪽, Home, End, 더블클릭을 차례로 실행한 너비는 양쪽 모두 360 → 376 → 328 → 300 → 520 → 360이었다. Close run과 Open run을 눌렀을 때도 같은 수동 실행 항목이 유지됐다.
- 재시도는 실패 행이 나타났을 때 선택하고 Retry를 누른 뒤 4.3초 기다려 완료 상태를 확인했다. 이후 Weekly support digest에서 아래 방향키, End, Home, Enter로 이동했다. Home과 Enter 후 양쪽 모두 첫 실행을 표시했다.

시계와 후속 행 추가 시점은 일치하지 않았다. 재시도 완료 표본에서 시작 시각을 표시한 요소가 공개 19개, 로컬 17개로 달랐다. 하단에 도달하는 End의 대상이 달라질 수 있다. 경과 시간·행 순서·전환 프레임 전체의 일치는 확인하지 않았다. 공통 경로는 저장소 루트에서 `RUN=audit-executions node tools/executions.cjs`로 확인할 수 있다.
