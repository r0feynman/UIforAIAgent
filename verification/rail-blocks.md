# 사이드바 Blocks 5개 비교

[검사 기록](rail-blocks.json)에 #1, #4, #12, #14, #17의 초기 버튼·탭·스위치와 조작 결과를 화면별로 모았다. 창은 1440×900, 미리보기는 894×632, 입력은 데스크톱 마우스다. 공개 예시와 로컬 화면을 각각 열고 처음 보이는 94개 컨트롤을 DOM 순서로 호버한 뒤 클릭했다. 스위치는 연결된 레이블을 클릭했다. 각 입력 350ms 후 제목, 활성 페이지, 체크 상태, 펼침 상태를 비교했다. 사이드바와 하위 그룹을 닫은 10개 경로는 한 번 더 클릭해 410ms 후 복귀 상태도 대조했다.

각 입력의 referenceBox와 localBox는 미리보기 좌상단 기준 x, y, 폭, 높이(CSS px)다. centerHit는 초기 상태에서 공개 예시와 로컬 순으로 중심점이 요소 또는 자식에 닿는지 나타낸다. after와 restored는 두 쪽이 같은 경우에만 저장한다. 픽셀 차이는 각 채널 차이 8을 넘는 픽셀 비율(%)이다.

공통 프레임과 사이드바 배치, 스위치 수신 영역을 조정했다. 아이콘, 프로필 사진, 글꼴과 일부 카드 표현 차이가 남았다. 키보드, 장시간 자동 업데이트, 차트 각 막대 호버, 중간 애니메이션 프레임과 다른 창 크기까지 확인한 결과는 아니다.

저장소 루트에서 아래 명령을 순서대로 실행하면 마지막에 `artifacts/rail-check/report.json`이 생성된다. 공개 사이트에 연결한다.

```sh
npm run build
RUN=rail-check node tools/compare-pro.cjs 1 4 12 14 17
node tools/compare-rails.cjs
node tools/compare-rails.cjs --local
node tools/compare-rails.cjs --report
```
