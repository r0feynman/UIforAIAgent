# 에이전트 운영 화면

## #223 Workload

1440×900 Chromium에서 [시점별 기록](workload.json)을 대조했다. 6개 행과 빈 상세 패널 열기, 선택, 해제, 화살표와 Enter, 구분선 조절과 복원, 키보드·포인터로 히트맵 읽기를 확인했다. 27개 시점에서 237개 요소의 이름, 상태, 포커스와 중앙점 도달 여부를 대조했다. 실시간 사용률만 가변값으로 처리했다. x·y·너비·높이 최대 오차는 3px였다. 6행의 48칸씩 키보드로 이동해 288개 에이전트 이름과 시각이 일치했으며, 수치는 277개가 같았다. 16시와 16시 30분의 12개 중 11개가 달랐다. 값은 공개 화면에서 관찰한 예시 데이터와 로컬에서 생성한 현재 시각대 변동값이다. 실제 부하 데이터와 연동하지 않는다.

```sh
npm run build
RUN=workload node tools/workload.cjs
RUN=workload node verification/operations/workload.cjs
RUN=workload node tools/compare-pro.cjs 223
```

시각에 따라 현재 시각대와 실시간 값은 바뀐다. 사용자 입력 후 중간 프레임과 히트맵 양끝의 툴팁 경계, 대체 아이콘과 모든 반응형 크기는 추가 검증 대상이다. 같은 구분선을 쓰는 #225의 35개 시점도 재실행했다.

## #204 Executions

```sh
npm run build
RUN=executions node tools/executions.cjs
RUN=executions node verification/operations/executions.cjs
RUN=executions node tools/compare-pro.cjs 204
```

[4개 경로](executions.json)에서 별도 세션으로 일시정지, 수동 실행 2건, 패널과 키보드, 승인, 거절, 재시도를 검사했다. 006f888에서 33개 시점을 기록했다. 시작 시 11개 요소의 최대 오차는 1.51 CSS px였다. 상세 탭의 선택·포커스·패널 폭, 승인과 거절, 재시도의 대기·처리·종료 상태를 비교했다. 시계를 멈춘 첫 순간의 선택은 타이밍에 따라 달라질 수 있어 별도 기록했다. 목록 행과 상세 링크가 같은 이름을 쓰면 실행 설명의 존재 여부로 구분했다. 시간·진행률을 제외하고 이름과 역할이 일치하는 요소의 위치를 비교했다. 자동 추가로 총 요소 수가 달라진 표본이 4개다. 거절과 재시도 후 각각 한 시점에서 공통 행의 순서가 달라 최대 20.19px와 20.26px 차이가 남았다. 시뮬레이션은 실제 주문·메일·배송·청구를 변경하지 않는다.

## #198 Activity

```sh
npm run build
RUN=activity node tools/activity.cjs
RUN=activity node verification/operations/activity.cjs
RUN=activity node tools/compare-pro.cjs 198
```

[3개 시나리오](activity.json)에서 9개 활동 선택·키보드 이동, 목록과 상세의 Undo, 필터·검색·빈 결과 복원, 패널 폭 변경·접기·복귀를 확인했다. 36개 시점에서 반복 포함 841개 요소의 역할·표시 이름·선택·활성 상태·중심점 도달 여부, 단계별 포커스, 위치와 크기를 비교했다. 현재 시각에 따라 달라지는 행 이름 앞 시·분은 제외했다. 최대 차이는 2.36 CSS px였다. 닫힌 상태에서의 Open step은 DOM 순서도 맞췄다. Undo는 현재 예시 데이터에만 적용된다.
