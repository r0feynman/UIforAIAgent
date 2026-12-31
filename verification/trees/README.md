# 메모리와 작업 목록

## #210 메모리

Chromium 1440×900에서 공개 미리보기와 로컬 상세 화면을 각각 새로 열어 비교한다. 원본과 같은 출처의 GET만 허용한다. 검사 시각과 시나리오별 포커스, 선택 상태, 패널 너비와 최대 오차는 [측정표](memory.json)에 있다.

```sh
npm run build
node tools/memory.cjs --reference
node tools/memory.cjs
node verification/trees/memory.cjs
```

5가지 시나리오의 58개 시점에서 1,383개 요소의 이름·역할·선택·비활성·중앙점 클릭 가능 여부·위치·크기를 비교했다. 자동 갱신되는 사용 횟수와 마지막 사용 시각은 이름 비교에서 제외하고 차이 수를 별도로 남겼다. 마지막 Open은 Inbox로의 전환만 확인하며 #244의 본문을 이 화면에서 통과 처리하지 않는다.

- 저장된 11개 항목의 상세 보기, 트리 이동·접기, 키보드 경계
- Remember 입력과 저장 후 재입력, 대기열의 Keep 및 Don't keep
- 범위 메뉴, 편집·삭제·되돌리기, 최소 300·최대 520·기본 380 너비
- 검토 패널에서 순서대로 채택·제외한 뒤 복원
- 프로젝트 검색과 빈 결과, Escape 2회, 동일 행 재선택과 출처 이동

위치와 크기 차이는 최대 2.89px였다. 실시간 사용 이력은 초기 예시의 일부를 재현하며 항목별 갱신 시점, 안내 아이콘, 말풍선 표시 방식에 차이가 남는다.

## #219 작업 목록

```sh
npm run build
node tools/tasks.cjs --reference
node tools/tasks.cjs
node verification/trees/tasks.cjs
```

[8개 경로의 측정표](tasks.json)에서 62개 시점을 확인했다. 작업 13개의 선택과 프로젝트 지정, 추가, 키보드 탐색, 작업 상세, 문서와 폴더 열기, 새 탭 및 크기 조절을 대조했다. 툴팁은 별도 집계했다. 본문과 패널의 요소 1,548개에서 최대 차이는 2.99px였다. 두 외부 화면은 경로 전환까지만 확인했다. 자세한 검사 범위는 [독립 검수](tasks-audit.md)에 있다.

일부 파일의 내용과 아이콘은 근사이며 모든 파일·도구의 편집과 폴더 탐색까지 확인하지 않았다. #210의 공통 트리·메뉴 회귀 검사도 통과했다.

## #244 받은편지함

```sh
npm run build
node tools/inbox.cjs --reference
node tools/inbox.cjs
node verification/trees/inbox.cjs
npm run test:app-shell
```

공개 데모와 자체 구현에서 다섯 질문과 완료 이력, 선택지·직접 입력·승인·거절, 보류와 재개를 검사했다. [기본 59개 시점](inbox.json)에서 1,363개 요소의 비교 결과 최대 차이는 3px다. [추가 검수](inbox-audit.md)에서 어조 선택, 마지막 질문 전송 후 다음 선택 및 원래 시간 보존을 확인했다. 일부 전환 프레임, 파일의 세부 내용 및 미리보기 바깥에서의 키 동작은 차이가 있다. CSV의 예시 값을 셀로 변환하도록 수정한 뒤 공통 시트 모델, 앱 셸 상태와 키보드, 27개 경로 및 #219의 8개 경로를 다시 검사했다.

## #252 시작하기

```sh
npm run build
node tools/getting-started.cjs --reference
node tools/getting-started.cjs
node verification/trees/onboarding.cjs
```

[다섯 경로](onboarding.json)의 49개 시점에서 요소 642개의 포커스·선택 상태·기본 위치와 크기를 확인했다. 최대 차이는 2.31px다. 워크스페이스 이름과 주소, 인원 규모, 앱 6개의 스위치, 잘못된 주소와 여러 명의 초대, 권한 변경, 템플릿 생성과 단계 건너뛰기를 검사했다. [추가 28개 시점](onboarding-audit.md)에서 키보드 이동과 입력을 확인했다. 초대와 에이전트 생성은 데모 내부 상태이며 외부 전송은 수행하지 않는다.
