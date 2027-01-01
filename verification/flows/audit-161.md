# #161 Threat Model 독립 검수

1440×900에서 공개 미리보기와 로컬 갤러리의 초기 상태를 포함한 5개 경로 46시점을 대조했다. 상세 연결 버튼을 보완한 뒤 주요 탐색과 해결 상태가 유지되어 1단계 B를 권고한다.

- Customer와 Stripe를 각각 선택하고 오른쪽·End·Home·Escape를 입력했다. 상세를 닫아도 처음 선택한 노드에 포커스가 남았다.
- Support agent에서 Tab으로 Help docs로 이동한 뒤 Shift+Tab으로 돌아왔다. Escape로 닫은 후 Tab → Enter로 Help docs를 열고 Escape로 해당 노드에 복귀했다. Prompt + order와 Slack 상세도 확인했다.
- Full transcript에서 Mark fixed를 누르고 Tab·Shift+Tab·Escape 뒤 같은 연결선을 다시 열었다. 양쪽 모두 해결 상태를 유지했다.
- 첫 검수에서 노드 상세의 연결 목록이 텍스트여서 링크를 열 수 없었다. 수정 후 Support agent의 여섯 연결이 버튼으로 노출됐고, Prompt + order to Claude와 Customer의 Chat message to Support agent를 눌러 상세가 전환됐다.
- Prompt + order to Claude로 전환 후 Tab → Shift+Tab으로 예시 밖에 포커스가 간 상태에서 Escape를 입력하면 로컬에만 상세가 남는 차이가 있었다. 보정한 뒤 이 경로를 다시 실행해 양쪽 모두 닫히는 것을 확인했다. 두 화면 모두 예시 내부에서 직접 연결선을 열고 Escape를 누르면 정상적으로 닫혔다.
