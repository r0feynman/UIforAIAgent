# 재정렬과 응답 생성

1440×900 Chromium에서 공개 예제 및 로컬 각각 초기 11개 대상과 자동 50시점, 별도 조작 14시점을 대조했다. [측정 결과](results.json)에는 질문 번호와 생성 상태, 포커스, 제어 이름, 위치, 중간값이 있다. [독립 검수](audit.md)는 추가 키 입력도 포함한다.

- #144 자동 진행에서 질문 세 개를 확인했다. 정지 중 다음·이전 선택, 재개와 키 입력 시 질문과 포커스가 같았다. 재생 중 숨겨진 두 버튼의 레이아웃을 유지하고 Tab에서 제외했다. 좌표 차이는 최대 2px이며 재정렬 단계의 시차가 있다.
- #145 중단·재개와 다음 지시 전환·완료를 확인했다. 조작 중단 뒤 Continue와 Dismiss가 나타났다. 방향 변경 구분선을 수정한 뒤 자동 표본에서 양쪽의 separator와 이름을 확인했다. 초기 버튼 너비는 0.06px 차이였다. 표본별 작성 단어 수와 안내 전환 시차가 있다.

```sh
npm run build
RUN=RS node tools/compare-pro.cjs 144 145
node tools/planner-probe.cjs --reference 144 145
node tools/planner-probe.cjs 144 145
node tools/rank-report.cjs
```

2027-01-01 #144 재검에서 Play로 재개한 후 Tab 한 번으로 목록 행, 두 번째로 미리보기 밖으로 이동하는 경로는 양쪽이 같았다. 재생 중 Previous question의 DOM tabIndex는 공개판 0, 로컬 -1로 다르다. 이 차이와 실제 Tab 이동 결과를 구분한다.
