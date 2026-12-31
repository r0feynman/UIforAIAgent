# 검토 대기열 #146

공개 미리보기와 갤러리 상세를 Chromium 1440×900에서 비교했다. 초기 19개 요소의 역할과 비활성 여부, 최상위 컨테이너 외의 이름을 비교했다. 위치와 크기 차이는 최대 2px였다. [53시점 기록](results.json)에는 전체 포커스 이름과 진행 수, 주요 버튼·입력 상태 및 도구 설명 여부를 남겼다. 자동 비교는 포커스 이름 앞 12자와 제어 상태, 승인·거절 결과를 검사한다.

- 위험도와 확신도 필터, 여덟 항목 이동, 편집 허용 여부, Escape 취소와 보류를 대조했다.
- 거절 이유를 선택한 뒤 Z로 복원하고, 환불 제안의 금액을 수정해 예시에서 승인한 뒤 Undo로 복귀했다.
- [독립 검수](audit.md)에서 제안문과 필터 포커스를 점검했다. 세부 코드 색상·문구와 툴팁 내용 및 표시 시각, 아이콘과 예시 밖 연동에는 차이가 남는다.

```sh
npm run build
RUN=Queue node tools/compare-pro.cjs 146
for flag in --reference --local; do
  node tools/review-probe.cjs "$flag" 146
  node tools/review-extra.cjs "$flag" 146
  node tools/review-queue.cjs "$flag"
done
node tools/review-report.cjs
```
