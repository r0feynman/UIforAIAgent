# #122 메일 작성

[측정 기록](results.json)에 1440×900 Chromium의 8경로 64시점을 기록했다. 초기 컨트롤 14개의 최대 위치·크기 차이는 0.11px였다. 장식용 아바타의 이미지 역할과 받는 사람 그룹 안의 닫기 기호를 제외하고 이름, 역할, 중앙점 노출, 비활성 상태를 대조했다.

- 작성 후 모의 발송, 폐기, AI 재작성, 제목 수정과 수신자 제거, 이름 검색·추가, 모델 키보드 선택에서 포커스와 버튼 상태를 비교했다.
- 자동 초안과 주소·모델 메뉴 검사에서 모든 포커스를 비교했다. Add를 닫는 Escape 시점에는 초안 완료 시각 차이로 버튼 상태가 달랐다. 잔여 차이는 글자별 시각, 줄바꿈과 아이콘, 아바타와 수신자 목록 표시다.
- [독립 검수](audit.md)는 12개 경로로 진행했다. 실제 메시지 발송, 첨부 전송, 외부 AI 호출은 없다.

```sh
npm run build
RUN=OT node tools/compare-pro.cjs 122
for mode in --reference --local; do
  node tools/outreach-probe.cjs "$mode"
  node tools/details-probe.cjs "$mode" 122
done
node tools/outreach-report.cjs
```
