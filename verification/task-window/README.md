# 마이그레이션과 예약 시간 150–151

공개 미리보기와 로컬 상세를 1440×900 Chromium에서 비교했다. [52시점](results.json)의 포커스·값과 초기 6개 요소를 확인했고, 위치와 크기 차이는 최대 0.08px였다. [독립 확인](audit.md)에서도 드래그와 완료 시간을 점검했다.

- #150은 진행률 역할·이름·값을 단독 예제에도 적용했다. 두 화면 모두 14분 06초 완료 표시 후 다시 시작한다. 조작 중 진행률 표본은 최대 4%p 차이가 있었다. 최초 검사에서 Tab으로 예제를 떠난 뒤 Escape를 누르면 로컬 갤러리가 닫혔다. 재검은 Open에서 Enter·Escape 후 Tab을 눌러 예제 안 동작과 외부 이동을 구분했다. 양쪽 모두 Open으로 외부 화면을 열지 않았다.
- #151은 전체 창, 시작, 끝 손잡이를 각각 드래그하고 방향키, Shift 조합, Home과 End를 대조했다. 24시점의 분 단위 값이 일치했다. 자동 경과 시간은 로딩 시점에 따라 차이가 남는다.

```sh
npm run build
RUN=TW node tools/compare-pro.cjs 150 151
for flag in --reference --local; do
  node tools/task-check.cjs "$flag" 150 151
  node tools/review-probe.cjs "$flag" 150 151
done
node tools/window-report.cjs
```
