# #32–36 독립 검수

공개 미리보기와 로컬 갤러리에서 각각 두 입력 경로를 확인하고 별도 초기화 후 1.3초, 2.3초, 3.3초, 4.2초씩 더 기다리며 자동 진행을 관찰했다. 주요 표시와 상호작용 기준 모두 1단계 B를 권고한다.

| 번호 | 확인 결과 |
| --- | --- |
| 32 | 시작 직후와 2.8초 뒤 각각 그룹 클릭 후 Enter로 반대 상태 전환. Tab으로 예제를 벗어난 후의 Escape는 로컬 갤러리가 닫혀 이후 상태 비교에서 제외 |
| 33 | Reviewer와 Writer 선택 후 오른쪽·End·Home·Enter·Escape에도 선택한 역할에 포커스 유지 |
| 34 | Support 및 Research 차트에 포커스 후 400ms 대기, 왼쪽·End·Home·오른쪽·Escape를 50ms 간격으로 확인. 수정본은 공개와 같이 40 → 40 → 1 → 2 → 40. 550ms 간격 표본에서는 실시간 갱신에 따른 한 칸 차이가 생길 수 있음 |
| 35 | List에서 오른쪽·End·Home 후 Tab으로 Migrate users 이동. 별도로 Approve → 오른쪽 → End → Home → Tab → Escape에서 Board를 거쳐 Migrate users로 복귀. 승인 직후 갤러리 이탈과 List 접근성 이름 수정 후 재검 |
| 36 | View runs 및 Roll back 선택 후 Tab·Shift+Tab·Escape. 롤백 후 Rolled back과 Recovering, 수치 하락 확인 |

실시간 비용·실행 수·실패율과 상태 전환 시간, 카드의 보조 버튼 노출과 접근성 이름 일부에 차이가 있다. 실제 배포나 외부 실행 취소는 수행하지 않았다.
