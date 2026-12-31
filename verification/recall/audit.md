# #123 · #124 독립 검수

Chromium 1440×900에서 공개판과 수정 빌드의 상세 미리보기를 각각 새로 열었다. 공통 검사 경로는 별도 위치에 재수집하고 컴포넌트 왼쪽도 포함해 대조했다. 추가 경로는 별도의 키보드 입력과 실제 클릭으로 확인했다.

## #123 Memory Graph

`tools/map-probe.cjs` 기준 세 경로 39시점과 추가 네 경로 28시점에서 중단이나 브라우저 오류가 없었다. Assistant, Prefers short answers, Redesign, GitHub, Vercel의 상세와 Escape 복귀를 확인했다. GitHub의 Allow access 변경 후 방향키와 Home·End로 이동하고 Assistant에서 Add를 열었다. Prefers의 Use this memory 변경과 Q4 design budget 삭제도 대조했다.

추가 경로에서 Prefers를 선택해 오른쪽으로 이동하면 Assistant, GitHub를 선택해 아래·End·Home을 누르면 Linear, Figma, Vercel로 이동한다. 포커스가 도달한 노드는 일치했다. 자동 학습·도구 이용 순서가 완전히 동기화되지 않아 같은 노드의 접근성 이름에 붙는 Learning, Using, in use 상태가 일부 시점에서 달랐다.

## #124 Memory Panel

`tools/details-probe.cjs`의 두 경로 25시점과 추가 네 경로 28시점에서 포커스가 일치했다. 기억 사용 스위치와 범주 선택, 항목 추가·수정·중지·재개·삭제, Undo, 검색 성공 및 빈 결과를 대조했다. 별도 초기 상태에서 새 항목 추가 뒤 9개, 삭제 뒤 7개, 복원 뒤 8개를 확인했다.

처음에는 편집란에서 Tab으로 Cancel에 포커스를 옮기고 Escape를 누르면 로컬만 편집이 끝났다. 수정 후 공개판처럼 Cancel에 남고 편집이 유지된다. 편집란 자체에서 Escape를 누르면 Edit 버튼으로 복귀한다. Search memories와 New memory의 닫힌 상태도 양쪽 모두 aria-expanded=false다. 숨겨진 입력란을 미리 생성하는지와 장식 아이콘에는 차이가 남는다.

두 컴포넌트 모두 주요 예시 조작을 기준으로 1단계 B를 권고한다. 실제 서비스의 기억 저장 및 접근 권한 변경은 시험 대상에서 제외했다.
