# #252 Onboarding 독립 검수

Chromium 1440×900에서 공개판과 로컬을 각각 새로 열었다. 결과 저장 경로를 분리해 `tools/getting-started.cjs`의 공개·로컬 자료를 수집하고 `verification/trees/onboarding.cjs`의 기준으로 재검했다. 5개 경로 49시점에 걸쳐 요소 642개(중복 포함)가 통과했다.

| 대상 | 시점 | 비교 요소 | 위치·크기 최대 차이(px) |
| --- | ---: | ---: | ---: |
| 워크스페이스 | 9 | 133 | 1.28 |
| 앱 연결 | 13 | 179 | 1.28 |
| 초대 | 12 | 143 | 2.31 |
| 에이전트 만들기 | 8 | 100 | 2.31 |
| 단계 건너뛰기 | 7 | 87 | 2.10 |

추가로 아래 세 경로의 28시점에서 포커스, 레이블, 선택·비활성 상태를 대조했다.

- Back에서 이름을 Test Project로 바꾸고 11–50을 선택한 뒤 End, Home, 왼쪽, 오른쪽을 눌렀다. 최초 로컬은 한 명일 때 요약에 Just me가 나타났다. 수정 후 공개판과 마찬가지로 라디오에는 Just me, 요약에는 Just you가 나타난다.
- Skip for now로 초대 화면에 들어가 시험용 이메일을 입력하고 Enter 뒤 Backspace를 눌렀다. 수정 후 양쪽 모두 입력이 확정된 이메일을 유지했다. 권한 메뉴에서 아래·End·Home을 누르면 Admin, Viewer, Member로 이동했다. Escape를 누르면 Member에 복귀했다.
- Your first agent에서 Lead research를 선택한 뒤 오른쪽으로 Support triage에 갔다. End와 Home에서 선택을 유지하고 왼쪽으로 돌아왔다. Create agent를 누른 뒤 2.5초 시점에 Acme is ready를 확인했다.

주요 입력과 전환 기준으로 1단계 B를 권고한다. 공개 화면과 로컬 미리보기 안에서만 확인했으며 실제 초대 발송과 외부 서비스 연결은 시험하지 않았다.
