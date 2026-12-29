# affectUI 로컬 데모 갤러리

Node.js 22.20 이상에서 이 폴더를 열고 npm ci와 npm run build를 차례로 실행하면 index.html이 생성됩니다. 브라우저에서 직접 열 수 있습니다.

- main.tsx에 검색, 필터, 북마크, 확대 보기 및 한글 갤러리 화면이 있습니다.
- 무료 75종은 affectui-source의 MIT 라이선스 컴포넌트를 examples에서 예시 데이터와 연결합니다.
- studio.tsx에는 공개 문서와 공개 화면을 참고해 직접 구현한 266개 예시가 있습니다. catalog.json 순서와 번호를 함께 사용하므로 항목을 재정렬할 때 주의하세요.
- 한국어 설명은 ko.json, 스타일은 gallery.css에 있습니다. review-notes.json에는 기본 화면에서 대조한 항목이 기록되어 있습니다. 공식 예시 주소는 catalog.json의 doc 필드에 있습니다.
- motion-summary.json은 초기 단일 지점 시험의 갤러리 표시용 요약입니다. 전체 상호작용의 일치 여부를 뜻하지 않습니다.
- 지도와 아이콘은 assets.cjs에서 assets.ts로 변환했습니다.

독립적으로 만든 학습 및 시연용 UI입니다. 공식 Pro 소스는 포함하지 않으며 실제 제품의 모든 기능, 모양, 접근성 지원과 일치하지 않습니다. 모의 데이터로 동작하며 메일 발송, 인증, 음성 처리, 서비스 연결은 실행하지 않습니다. 북마크는 브라우저에 저장됩니다.

공개 소스와 목록은 https://github.com/flohoeller/affectui/tree/d822aaa098fdfc8d7406e5a753c3cc5449de6154 을 사용했습니다. 원작자는 Florian Höller입니다. 원본 라이선스는 affectui-source/LICENSE에 있습니다. 타사 상표와 로고는 각 소유자에게 귀속됩니다.

## 상호작용 회귀 검사

npm run build로 index.html을 만든 후 npm install --no-save playwright 및 npx playwright install chromium을 실행하고 node accept.cjs로 검사합니다. 설치된 Chrome을 쓰는 경우 CHROME_BIN에 실행 파일의 경로를 지정할 수 있습니다.

46개 시나리오에서 패널 전환, 부분 환불, 작업 추가 및 이동, 에이전트 접기, 승인, 채팅, 댓글, 시간대 조정, 에이전트 생성, 사이드바, 메뉴의 방향키 탐색과 포커스 복귀, 탭과 라디오 그룹 전환을 검사합니다. 날짜 범위 탐색·취소·적용, 상품 선택, 금액 및 할인 계산, 댓글 정렬도 검사합니다. 카드의 순환 이동, 댓글 처리·복원과 편집 지시, 문구별 Y·N·Enter와 일괄 처리 후 실행 취소를 확인합니다. 자율 실행 모드의 방향키 경계와 세 모드에서 작업 6개의 잠금·해제도 확인합니다. 워크플로 편집기에서 노드 키보드 탐색과 검색, 상단 메뉴 포커스, 실행 완료와 결과 탭, 분기 삭제 후 재연결을 검사합니다. 앱 디렉터리의 필터 선택과 모의 연결·해제 후 포커스 복귀를 포함합니다. 5종의 사이드바에서 접기와 복원, 항목 전환, 섹션 열기, 대화 목록 숨기기 등을 확인합니다. 이 검사는 로컬 동작을 검증하며 공식 데모와의 완전한 일치를 보증하지 않습니다.

공식 미리보기의 키보드 조작과 중첩 메뉴 전체를 확인하지 못했습니다. 일부 팝업과 선택 후 화면은 공개 화면을 참고해 추정했습니다. 개인용 검사표와 상세 조작 기록은 저장소에서 제외했습니다. 빌드 시 프로젝트 루트에 별도 제공된 interactions.html이 있으면 갤러리의 Pro 항목에서 해당 검사표로 연결됩니다.

## 키보드와 메뉴 검사

빌드 및 Playwright 설치 후 `node keyboard-audit.cjs`를 실행하면 266개 로컬 화면에서 Tab 순서와 메뉴 키 입력 결과를 keyboard-results.json에 저장합니다. `node keyboard-audit.cjs chat-composer workflow-builder`처럼 catalog.json의 key를 지정해 일부만 검사할 수 있습니다. 결과 파일은 실행할 때마다 교체합니다. 이 검사는 외부 네트워크를 차단합니다. 오류 0건은 검사 스크립트가 실행을 마쳤다는 뜻입니다. 각 메뉴의 선택 결과나 공식 예시와의 일치 여부는 별도로 확인해야 합니다.

## 화면 이동 검사

`node navigation.cjs`는 사이드바와 계정 메뉴의 61가지 경로를 클릭과 Enter로 각각 열고 주소와 렌더링된 화면을 대조합니다. 브라우저 뒤로 가기와 앞으로 가기도 검사합니다. `node navigation.cjs agent-chat settings-profile`로 출발 화면을 제한할 수 있습니다. 경로와 예상 도착 화면은 route-tests.json에 있습니다. 이 검사는 로컬 파일에서 실행됩니다.

## 채팅 입력창 검사

`node composer-test.cjs`로 14개 입력창에서 메뉴 41개의 포커스, 활성 항목, 방향키 경계와 선택 결과를 검사합니다. 계획 모드, 폴더 및 앱 선택, Shift+Enter, 조합 중 Enter 이벤트, 모의 음성 입력과 메시지 제출도 확인합니다. `node composer-test.cjs chat-composer agent-thread`로 화면을 제한할 수 있습니다. 실제 마이크와 운영체제 입력기는 사용하지 않습니다.

## 사이드바 크기 조절 검사

`node sidebar-test.cjs`로 65개 화면에서 미리보기 폭을 894px로 맞춘 뒤 분리선의 초기값, 방향키와 Shift 조합, Home·End, Enter, 더블클릭과 드래그 범위를 검사합니다. 접힌 화면은 먼저 펼칩니다. `node sidebar-test.cjs agent-chat-rail`로 프로젝트 메뉴와 명령 검색을 포함한 해당 화면의 동작을 검사할 수 있습니다. 이 검사는 로컬 파일에서 실행되며 외부 요청을 차단합니다.
