# 모델 도구 6개

1440×900 Chromium의 [비교 결과](results.json)에 각 공개 주소와 검사 시각, 초기 요소 좌표, 포커스·선택·수치 및 전환 시각을 담았다. 조작 126시점과 두 자동 전환 경로를 구분했다. [독립 검수](audit.md)에는 별도 입력과 한계를 기록했다.

- #127은 자동으로 분배되는 문서 제목 10개의 순서를 확인했다. 초기 22.8초 동안 두 표본의 전환 시각 차이는 최대 72ms였다. 약 76초까지 공개판을 관찰해 이후 예시도 반영했다. 장시간 누적·문서별 비용과 흐르는 점의 프레임은 근사했다.
- #128은 네 설정에서 모델 6개별 필요 용량과 적합 개수, 양 끝과 순환을 확인했다.
- #129는 초기 열림 모션이 끝난 뒤 9개 노출 영역을 비교했다. 모델 변경·자동·검색·추론 강도와 다시 열기를 검사했다. 접힌 강도 선택 영역은 로컬에서 활성화될 때 생성한다.
- #130은 Pulling, Verifying, Loading, Ready, Pulling 순서 및 Run 클릭 후 재시작을 확인했다. 녹화 시작 기준 전환 시각 차이는 최대 76ms였다. 속도·남은 시간·세부 진행률과 검사 문구는 근사치다.
- #131은 전략별 비용·비율과 대체 경로, 선택 교환과 복원, 정책 배포 후 버전 표시를 비교했다.
- #132는 3개 지표와 회사 4개의 하위 모델별 수치, 호버·클릭·이탈·키보드 탐색을 비교했다. 그래프의 보간과 아이콘은 차이가 있다.

모델 실행·배포·과금은 로컬 시뮬레이션이다. 정밀 모션 승인은 별도다. 자동 전환은 페이지 로딩과 호스트 부하에 따라 표본에 차이가 생길 수 있다.

```sh
npm run build
RUN=ML node tools/compare-pro.cjs 127 128 129 130 131 132
for mode in --reference --local; do
  node tools/model-probe.cjs "$mode"
  node tools/model-options.cjs "$mode"
  node tools/model-run.cjs "$mode"
  node tools/model-timing.cjs "$mode"
done
node tools/model-report.cjs
```

## 2027-01-01 #132 키보드 재검

`92598ac`에서 모델 사용량 차트에 한 개의 Tab 진입점을 두었다. Escape로 툴팁을 닫은 뒤 Enter와 Space가 다시 열던 현상도 수정했다. Chromium 149, 1440×900에서 Tokens 탭의 막대 4개를 공개판과 로컬에서 비교했다. 각 입력 후 360ms에 검사했다. 다음 10개 시점의 Tab 진입점, 활성 막대, 툴팁의 공급사 이름이 양쪽에서 일치했다.

|입력|Tab 진입점|포커스가 있는 막대|툴팁|
|---|---|---|---|
|처음|Anthropic|없음|없음|
|Anthropic 클릭|Anthropic|Anthropic|Anthropic|
|Escape|Anthropic|Anthropic|없음|
|Enter|Anthropic|Anthropic|없음|
|→|OpenAI|OpenAI|OpenAI|
|End|xAI|xAI|xAI|
|Home|Anthropic|Anthropic|Anthropic|
|Escape|Anthropic|Anthropic|없음|
|Space|Anthropic|Anthropic|없음|
|Tab|Anthropic|없음|없음|

`node accept.cjs`에서 Tokens·Cost·Requests의 공급사별 호버, 클릭, 닫기, Enter, 방향키, Home과 End를 로컬에서 재검한다.
