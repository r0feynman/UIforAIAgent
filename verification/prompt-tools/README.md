# 프로젝트 카드와 프롬프트 도구

1440×900 Chromium에서 [두 경로씩](results.json)과 [독립 검수](audit.md)를 대조했다. 시연이 자동으로 바뀌는 첫 표본은 원문과 별도로 남기고, 수동 조작의 역할별 이름과 상태·포커스를 검사한다.

- #138 담당자 선택과 해제, 작업 완료 여부, 상태 메뉴, Done과 접기·복원 등 20시점. 초기 16개 중 Open은 펼쳐지는 도중 y 차이 24.52px였고 펼침 완료 후 좌표와 크기가 일치했다. 나머지는 최대 0.44px 차이였다. 원형 진척도의 장식 경로를 제외했다.
- #139 3개 버전을 기다린 뒤 각 분기의 편집 또는 이전 버전 열기, 취소와 새 버전 제출 등 20시점. 초기 4개 요소의 차이는 최대 0.62px였다. 응답 중·중단 문구는 비교와 별도로 보존했다. 파일 배지, 자동 편집 시각과 분기 연결선이 다르다.
- #140 템플릿 4개와 기본값, 필터·빈 검색·Escape, 변수 편집, 사용과 복사 표시 등 23시점. 초기 공통 요소 15개는 최대 0.69px 차이였다. 전환 중 이전 템플릿이 같이 보이는 프레임과 자동 입력 순서가 다르다. 외부 전송과 시스템 클립보드 읽기는 수행하지 않았다.

```sh
npm run build
RUN=PT node tools/compare-pro.cjs 138 139 140
node tools/run-probe.cjs --reference 138 139 140
node tools/run-probe.cjs 138 139 140
node tools/prompt-probe.cjs --reference
node tools/prompt-probe.cjs
node tools/prompt-report.cjs
```
