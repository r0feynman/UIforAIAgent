# 설정 8개 독립 검수

**#256–262, #264의 1단계 B를 권고한다.** #263은 [기존 독립 검수](security-audit.md)를 유지한다. Chromium 1440×900에서 공개 미리보기와 로컬 파일을 별도 세션으로 열었다. 동작은 [check.cjs](check.cjs)의 검사 117건을 별도 실행하고, 초기 배치와 키보드 동작은 별도 스크립트로 측정했다.

| 화면 | 동작 검사 | 초기 요소 | 최대 차이(CSS px) | 클릭 후 Escape 추가 확인 |
| --- | ---: | ---: | ---: | --- |
| #256 General | 9 | 6 | 2.85 | 삭제 문구 입력란에서 Delete workspace로 복귀 |
| #257 Members | 12 | 32 | 1.57 | 초대 이메일에서 Invite members로 복귀 |
| #258 Models | 18 | 38 | 2.83 | API key에서 Add key로 복귀 |
| #259 Notifications | 30 | 13 | 2.47 | Email and mobile에서 일괄 알림 버튼으로 복귀 |
| #260 Preferences | 13 | 20 | 2.52 | Forget everything에서 Clear all로 복귀 |
| #261 Privacy | 16 | 16 | 2.47 | 쿠키 설정 유지, Done 포커스 유지 |
| #262 Profile | 9 | 10 | 2.85 | Add password 포커스 유지 |
| #264 Subscription | 10 | 22 | 2.98 | 확인 대화상자에서 Keep plan을 거쳐 Cancel subscription으로 복귀 |

- 프레임 내 x좌표가 170px를 넘고 너비·높이가 있는 button, input, textarea, switch, combobox를 DOM 순서로 비교했다. 이 범위의 157개 요소는 중심점 도달 여부가 같았다. 화면 아래 요소도 포함되므로 전부 클릭했다는 의미는 아니다. [기본 측정표](README.md)는 수집 대상이 달라 건수에 차이가 있다.
- #258·259·260·262의 첫 활성 콤보를 열고 End, Home, 아래 방향키, Enter, 아래 방향키, Escape를 차례로 입력했다. 28개 시점에서 표시값, 열림 여부, 활성 옵션과 콤보 포커스가 같았다.
- 첫 검수에서 #258·260은 Escape로 상세 자체가 닫혔다. #256·259·264에도 포커스 또는 확인창 처리 차이가 있었다. 수정 후 index.html SHA-256 앞 12자리 `a873045a06f2`에서 다섯 개를 다시 열어 표의 동작을 확인했다.

#256 작업 공간 이름과 #262 이름 두 칸은 로컬에 명시적인 aria-label이 더 있다. 아이콘 형태, 행 간격과 글꼴, 스크롤 위치별 클릭 범위, 모든 전환 프레임은 완전 일치를 보증하지 않는다. 외부 서비스와 결제·영구 삭제는 실행하지 않았다.

공통 검사를 재현하려면 저장소 루트에서 `node verification/settings/check.cjs --reference 256 257 258 259 260 261 262 264`를 실행한다. 추가 키보드 표본은 위 순서대로 확인한다.
