# 실행 메시지와 출처 159·160

1440×900 Chromium으로 공개판 및 로컬 상세를 열어 [75개 시점의 기록](results.json)과 [독립 검수](audit.md)를 대조했다. 첫 9개 요소의 위치 및 크기 차이는 최대 0.56px였다.

- #159는 총 11단계 중 네 번째부터 외부 데이터가 전파되는 표시와 여덟 번째 차단 사유, 완료 후 재시작을 확인했다. 첫 메시지를 열어도 실행을 계속하고 Escape에서 원래 버튼으로 돌아오게 수정했다. 세부 문구와 생성 시간에는 차이가 남는다.
- #160은 네 출처와 추가 세 출처, 펼치기와 접기, 7초 종료 및 다음 실행을 확인했다. 첫 750ms 측정에서는 마지막 버튼이 등장 중이라 폭 5.10px와 높이 방향 위치 5.04px가 달랐다. 1,350ms에 다시 비교하면 최대 0.01px 차이였다. 초 표시가 바뀌는 경계에서는 1초 차이가 있었다.
- 자동 검산은 포커스와 단계별 상태, 완료와 재시작 순서, 차단 안내와 접기 상태를 확인한다. 메시지, 메일과 도구 호출은 예시이며 외부 전송은 수행하지 않았다.

```sh
npm run build
SETTLED_SOURCES=1 RUN=ST node tools/compare-pro.cjs 159 160
for flag in --reference --local; do
  node tools/progress-probe.cjs "$flag" 159 160
  node tools/progress-probe.cjs --auto "$flag" 159 160
  node tools/flow-paths.cjs "$flag" 159 160
done
node tools/steps-report.cjs
```
