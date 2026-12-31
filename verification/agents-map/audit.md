# #42–46 독립 검수

공개 예시와 로컬 갤러리에서 각 항목당 두 경로 이상을 관찰했다. 아래 상호작용을 기준으로 1단계 B를 권고한다.

- **42** 최초 Pricing for와 Export crashes에서 Enter·Tab·Shift+Tab을 확인했다. 라우팅 도중 열었던 상세의 자동 닫힘 시점이 달라 두 번째 항목의 포커스 경로에 차이가 있다. 이때 포커스가 예제를 떠난 뒤 Escape를 누르면 로컬 갤러리가 종료된다. 별도 실행에서 8.3초 대기 후 Pricing for에 포커스를 두고 Enter로 상세 열기, 1.2초 뒤 유지, Escape로 원래 버튼 복귀를 양쪽에서 확인했다.
- **43** Planner line과 QA line 각각 선택 후 오른쪽·End·Home·Enter·Escape에서 같은 선에 포커스 유지.
- **44** Pause → Enter로 재개, Fold away → Enter로 펼치기, Escape 확인. 별도 실행에서 Log → Escape → Cancel → Escape 시 취소 상태가 유지되도록 수정된 점을 확인했다.
- **45** 2.6초 간격 네 번 및 5.5초 간격 세 번의 표본에서 자동 순환을 관찰했다. 수정본의 보조 안내는 Pricing page, Refund errors are climbing, Run limits, Competitor research 순서로 바뀌었다. 7개 전체 주기는 별도로 확인하지 않았다.
- **46** Lena, Noah, Triage, Refunds, Mara, Code review, Test runner, Docs writer 각각에 포커스를 직접 둔 뒤 네 방향키의 도착점 32개를 측정했다. 수정본에서 모두 일치했다. 추가로 Noah와 Test runner에서 아래·오른쪽·End·Home·Enter·Escape 순으로 이동해 End는 Docs writer, Home은 Lena로 이동함을 확인했다.

진행률, 실시간 작업 안내, 경과 시간을 포함한 접근성 문구에는 관측 시각에 따른 차이가 있다.
