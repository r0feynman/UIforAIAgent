# 자기검토·설정·문서 추출 154–156

1440×900 Chromium에서 공개 예제와 로컬 상세의 초기 24개 요소와 [71시점](results.json)을 대조했다. 위치와 크기 차이는 최대 1px였다. [독립 검수](audit.md)는 99시점이다.

- #154는 작성·평가·수정 전환과 3회차 91점 통과 및 재시작 순서를 비교했다. 원의 세부 광량과 속도 차이가 있다.
- #155는 완료 개수와 진행률 17% → 33%, 섹션 접기와 최소화, 키보드 이동을 비교했다. Edit는 두 예제 모두 화면을 전환하지 않았다.
- #156은 읽는 중인 필드의 비활성 상태, 읽기 완료 후 선택과 Escape, 다음·이전 문서 및 세 문서의 추출 결과를 비교했다. 금액이 표시된 직후 정지하기 전 포인터를 이동하면 읽은 필드 수가 한 개 달라져 정지 버튼을 바로 눌러 재검했다. 중간 시각·연결선·아이콘은 차이가 남는다. 예시 데이터만 사용했다.

```sh
npm run build
RUN=PR node tools/compare-pro.cjs 154 155 156
for flag in --reference --local; do
  node tools/progress-probe.cjs "$flag" 154 155 156
  node tools/progress-probe.cjs "$flag" --auto 154 156
done
node tools/progress-report.cjs
```
