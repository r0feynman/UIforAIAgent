# 실행 기록·원인 분석·대화 중 지시 147–149

1440×900 Chromium에서 공개 페이지와 로컬 상세를 비교했다. 초기 19개 요소의 위치와 크기는 최대 0.01px 차이였다. [168시점의 대조 기록](results.json)은 조작 시 포커스·역할·이름·비활성·라디오 상태와 자동 진행의 단계 순서를 검사한다. 이름에서 쉼표 뒤의 진행 문구와 장식 기호, 트리의 자동 선택 시각은 자동 판정에서 제외하고 원문을 보존했다. [독립 검수](audit.md)에서 별도 키보드 경로도 확인했다.

- #147은 정지 후 시도 선택과 재생, 두 번의 되감기, 성공 후 처음으로 돌아오는 순서를 확인했다. 시간표와 다른 예제의 스타일 충돌을 수정했다. 진행 중 탐색 위치와 컨텍스트 수치에 시차가 남는다.
- #148은 다섯 가설 탐색, 두 가설 배제, 쿠폰 차이와 장바구니 로그, 수정 제출 표시와 재시도 초기화를 확인했다. 일부 설명 문구와 아이콘이 다르다.
- #149는 권한 메뉴와 Chat 비활성, 즉시 지시, 대기열 추가·삭제, 중단·재개·재시도·닫기를 확인했다. 첫 자동 표본은 한쪽이 이미 작성 중이어서 첫 Thinking을 제외하고 이후 전환 순서를 대조했다. 글자 수와 작성 속도, 예시 응답에는 차이가 있다.

외부 작업은 실행하지 않았다. 재현하려면 빌드 후 아래 명령을 사용한다.

```sh
npm run build
RUN=RD node tools/compare-pro.cjs 147 148 149
for flag in --reference --local; do
  node tools/review-probe.cjs "$flag" 147 148 149
  node tools/review-extra.cjs "$flag" 147 148 149
  node tools/planner-probe.cjs "$flag" 147 148 149
  node tools/run-paths.cjs "$flag"
  node tools/run-paths.cjs "$flag" --retry
done
node tools/rewind-report.cjs
```
