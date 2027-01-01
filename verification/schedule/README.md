# 백그라운드 작업과 주간 일정표

1440×900 Chromium에서 실제 공개 예제와 로컬 갤러리를 대조했다. [96시점 측정](results.json)과 [독립 검수 118시점](audit.md)을 확인했다. #152 초기 14개와 #153 수동 모드 38개 요소의 위치·크기는 최대 0.02px 차이였다. 자동 배치 도중에는 이동 중인 복사본 때문에 첫 요소 수가 공개 38개, 로컬 39개로 달라질 수 있어 두 쪽 모두 Manual로 전환해 고정 위치를 따로 측정했다.

- #152에서 진행·대기 수, 멈춤과 재개, 환불 예시와 전체 작업 버튼, 목록 방향키 및 Escape를 확인했다. 실제 외부 업무 실행은 없었다.
- #153에서 필터, 카드 상세, 다섯 번째 칸으로 이동, 자동 배치와 초기화, 140% 작업을 60%와 80%로 분할하는 결과를 비교했다. 드롭 직후 남은 카드의 이동 중 좌표는 약 10px 차이가 났다. 아이콘과 일부 부가 설명, 진행 시차도 남는다.

자동 검산은 포커스 이름 앞 15자, 작업 수 변화 순서, 필터 상태, 드롭 위치와 자동 배치 완료 시 카드 순서를 검사한다.

```sh
npm run build
MANUAL_WEEK=1 RUN=WK node tools/compare-pro.cjs 152 153
for flag in --reference --local; do
  node tools/task-check.cjs "$flag" 152 153
  node tools/review-probe.cjs "$flag" 152 153
  node tools/schedule-check.cjs "$flag"
  node tools/schedule-check.cjs "$flag" --manual
done
node tools/schedule-report.cjs
```
