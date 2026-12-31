# 일정 조정, 추론 단계와 파일 지도

1440×900 Chromium의 공개 예제와 로컬 상세에서 초기 컨트롤 48개와 [7경로 120시점](results.json)을 비교했다. [독립 검수](audit.md)에서 단계 이동과 보조 키보드 경로를 별도 확인했다.

|번호|초기 측정|시점|확인 내용|
|---|---:|---:|---|
|141|13|32|실행 분산, Shift와 방향키, 편집기 15개 값, 삭제·추가, Home·End와 270→510분 드래그|
|142|7|48|모델별 설명, 단계·출처, Escape와 완료·반복, 네 단계 방향키와 Home·End 24개 도착점|
|143|28|40|23개 파일의 위치와 변경 활동, 충돌 상태, 필터, 파일 상세와 오른쪽 이동·Enter·Escape|

세 항목의 초기 컨트롤 위치·크기 차이는 최대 0.03px였다. #141 그래프는 시간별 사용량을 근사한다. 초기와 분산, 삭제 후 추가의 정점 시각은 각각 12시 04분, 14시 15분, 21시 14분으로 일치했다. 초기 41M과 40M, 분산 84k와 85k, 추가 후 32M과 33M 차이가 있다. #142 경과 시간·모델 통계와 직접 포커스 후 역방향 탐색, #143 변경량·팝업 및 충돌 시점과 아이콘에 차이가 있다. 다른 테마·폭에서의 정밀 검사는 포함하지 않았다.

```sh
npm run build
RUN=PL node tools/compare-pro.cjs 141 142 143
node tools/planner-probe.cjs --reference 141 142 143
node tools/planner-details.cjs --reference
node tools/planner-probe.cjs 141 142 143
node tools/planner-details.cjs
node tools/planner-report.cjs
```
