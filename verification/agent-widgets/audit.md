# #81–88 독립 검수

공개 예시와 로컬 갤러리에서 항목마다 두 경로를 새로 열어 대조했다. #86과 #87은 별도 경로도 확인했다. 아래 범위에서 모두 1단계 B를 권고한다.

| 번호 | 대조한 입력과 결과 |
| --- | --- |
| 81 | Command에서 아래·End·Home·Enter·Escape, 별도로 Inbox 검색 후 Enter·Escape |
| 82 | Questions에서 오른쪽·End·Home 후에도 탭 유지. 댓글 입력 후 Enter·Tab |
| 83 | 브랜치 메뉴에서 아래·End·Home으로 invoice-pdf, tax-rates, main 이동. 첫 커밋에서도 아래·End·Home·Enter·Escape. 첫 행의 접근성 이름 수정 확인 |
| 84 | 7d 및 90d에서 오른쪽·End·Home·왼쪽·Escape. 7d에서 오른쪽은 30d, 90d에서 오른쪽은 7d |
| 85 | Take over에서 Hand back으로 전환 후 Tab·Shift+Tab·Escape, 별도 자동 진행에서 6단계 완료와 초기화 관찰 |
| 86 | 임계값에서 위·오른쪽·PageDown·End·Home·PageUp·Escape 순서로 실제 입력값 0.86, 0.87, 0.82, 1, 0.5, 0.55, 0.55 일치 |
| 87 | 7.4초 후 Tab으로 충돌 셀 진입. 11.5초 경로에서 Checkout 선택 후 충돌 2건에서 1건으로 감소. 15.5초 뒤 남은 충돌에서 Checkout → 오른쪽 → Retries → Merge 3 branches와 2.8초 후 상태 확인 |
| 88 | 바로 압축과 5.5초 대기 후 압축 비교. 후자에서 8개 항목의 89.8K → 2.7K 요약 및 접근성 측정 단위가 토큰 수로 수정된 점 확인 |

#82와 #87에서 Tab 또는 Shift+Tab으로 예제 밖으로 나간 뒤 Escape를 누르면 로컬 갤러리가 닫힌다. #87의 다음 파일 전환 시점에 따라 잠시 포커스가 다르다. #88 자동 증가 중 중간 수치는 관찰 시각에 따라 달랐다. 실제 외부 서비스에 대한 댓글 게시, 브랜치 병합, 브라우저 조작은 실행하지 않았다.
