# #161 Threat Model 검증

공개 미리보기와 로컬 갤러리에서 1440×900 Chromium으로 5경로 88시점을 비교했다. 노드 7개와 연결선 6개의 위치·크기 차이는 최대 0.02 CSS px였다. 열린 상세 패널 13개는 최대 0.10px, 툴팁과 세부 조작을 모두 포함하면 최대 1.68px였다. [독립 검수](audit-161.md)는 추가 5경로 46시점을 확인해 1단계 B를 권고했다.

| 자료 | 시점 | 확인한 동작 |
| --- | ---: | --- |
| progress-probe | 10 | Support agent → 오른쪽 방향키 → Escape, Prompt와 Slack 열기 |
| flow-paths | 11 | Full transcript·Prompt의 Mark fixed, 노드와 연결선 경고 갱신, Escape 복귀, Refund request 확인 |
| threat-details | 20 | 모든 노드·연결선의 상세 내용과 위치, Tab 및 Shift+Tab, 펼침 상태 |
| threat-drill | 13 | Support agent·Slack·Customer 상세에서 내부 버튼으로 연결선 열기와 Escape 복귀 |
| threat-cycle | 34 | 6개 연결선 자동 순환과 재시작, 위험 설명이 포함된 안내, Prompt 위에 마우스 정지 |

[집계](summary-161.json)는 포커스, 펼침 상태, 조작 가능 여부와 중심점 클릭 가능 여부, 표시 문구, 좌표 및 크기를 비교한다. 좌표와 크기는 3.1px까지 허용한다. 공용 검사기가 왼쪽 170px 내 조작 요소를 제외하므로, 별도 상세 검사에서는 Customer까지 포함한 전체 노드와 연결선 및 패널의 열림 상태와 크기를 직접 수집했다. 자동 순환의 첫 한 바퀴는 위험 설명을 포함한 전체 안내 문구와 순서를 대조했다. 같은 시점에 서로 다른 흐름이 안내되는 경우는 timing에 따로 기록했다. 세부 애니메이션 타이밍과 고객 아바타, 아이콘은 차이가 남는다. 예시 내부 상태만 바뀌며 외부 서비스에는 연결하지 않았다.

## 재현

저장된 결과는 저장소 루트에서 다음 명령으로 검증한다.

```sh
node tools/threat-report.cjs
```

새로 측정하려면 Playwright Chromium과 공개 미리보기 접속이 필요하다. 아래 명령은 #161만 실행한다. 결과와 단계별 이미지는 artifacts의 각 경로별 디렉터리에 저장된다.

```sh
npm run build
node tools/progress-probe.cjs 161 --reference
node tools/progress-probe.cjs 161
for option in '' --inspect --drill --cycle
do
  node tools/threat-model.cjs "$option" --reference
  node tools/threat-model.cjs "$option"
done
node tools/threat-report.cjs artifacts
```
