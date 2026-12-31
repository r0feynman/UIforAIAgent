# #219 Agent Tasks 독립 검수

Chromium 1440×900에서 공개판과 수정 빌드의 기본 8개 경로를 다시 수집했다. 출력 경로를 분리한 `tools/tasks.cjs`와 `verification/trees/tasks.cjs`로 검증했다. 62시점에서 도구 설명을 제외한 요소 1,548개(중복 포함)의 레이블, 역할, 선택·확장 상태, 비활성 여부와 중앙 클릭 가능 여부가 일치했다. 위치와 크기의 최대 차이는 파일 조작 중 2.99px였다.

- Active와 Done의 항목 선택 및 그룹 이동, 프로젝트 지정 후 작업 추가, 상세 파일 열기, 탭 닫기와 복원, 패널 크기 조절을 대조했다.
- Decide in Inbox와 Show agents는 목적지 경로까지 확인했다. 두 도착 화면 내부는 각각 #244와 #211의 검수 범위다.
- 추가 4개 경로 43시점의 포커스가 일치했다. Ingest pipeline 탭을 Delete로 닫고 다시 연 다음 New tab 버튼에서 아래·End·Home·Escape를 눌러도 포커스를 유지했다. 첫 검수에서 Home이 Ingest pipeline으로 이동하던 문제는 수정됐다.
- event-schema.json은 수정 후 읽기 전용이며 과거에 표시되던 편집 도구 모음이 사라졌다. 파일 탭에서 Delete 두 번, 분리선의 좌우 키·Home·End·더블클릭, 트리 경계와 Done 탭에서 오른쪽을 눌러 Active로 복귀하는 동작도 대조했다. New task에서 Tab 두 번, Shift+Tab, Escape 두 번 후에는 New task 버튼에 머물렀다.

파일을 연 뒤 Tab 후 Shift+Tab으로 미리보기 **바깥**으로 나가 Escape를 누르면 로컬은 갤러리 목록으로 돌아간다. 공개 문서에는 이 갤러리 동작이 없다. 이 키 입력은 추가 43시점에서 제외했고 파일 내부 검사는 탭을 다시 선택해 진행했다. 화면 내부의 주요 조작과 배치에 대해 1단계 B를 권고한다.
