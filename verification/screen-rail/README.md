# 워크스페이스 탐색

공개 미리보기와 로컬 미리보기의 같은 위치에서 항목 이름·순서·선택 상태·활성 여부·중앙점 클릭 가능 여부·이동한 예제 키를 대조했다. 1440×900 Chromium에서 설정 9개와 워크스페이스 39개의 항목 368개를 각각 가리키고 포인터를 벗어난 뒤 클릭했다. [관측값](navigation.json)의 기준점은 각 미리보기 좌상단이다. 좌표·크기의 최대 편차는 1.47 CSS px였다. 예제 키를 유지하는 항목은 같은 경로에 머무는지만 검사했다. 개별 화면의 본문과 팝업은 따로 검증한다.

```sh
npm run build
RUN=links node tools/screen-links.cjs --reference
RUN=links node tools/screen-links.cjs
RUN=links node tools/check-screen-links.cjs
RUN=rail node tools/screen-rail.cjs 225
```

두 검사기 모두 뒤에 예제 번호를 지정할 수 있다. 링크 대조에는 처음부터 펼쳐지는 고정 목록을 사용했다. 채팅 기록·접힌 화면·온보딩은 별도 시나리오로 확인한다.
