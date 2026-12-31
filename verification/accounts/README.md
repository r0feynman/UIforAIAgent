# #197 계정 데이터베이스

2026-12-31 한국시간에 [공개 미리보기](https://www.affectui.com/screens/accounts-database)와 로컬 구현을 Chromium 149.0.7827.55, 1440×900, 기본 테마로 확인했다. 프레임은 894×558.75 CSS px이다.

## 재현 방법

```sh
npm run build
RUN=accounts node tools/compare-pro.cjs 197
node verification/accounts/check.cjs --reference
node sidebar-test.cjs accounts-database
```

첫 비교 명령은 시작 상태의 캡처와 결과를 `artifacts/accounts/`에 저장한다. 동작 검사는 `--reference`를 빼면 로컬만 실행한다.

## 수정 및 측정 결과

기존 두 페이지로 나뉜 6행 표를 12행 스크롤 표로 바꾸고, People 열과 국가, 증감률, 발견 시점, 적합도 데이터를 보정했다. 오른쪽 빈 패널과 회사별 탭, 계정 조사 정보, 필터와 정렬을 구현했다. 필터 초기화 직후 Escape를 누를 때 갤러리 목록으로 나가던 오류를 수정했다.

- [초기 화면 위치](positions.json)의 배열은 프레임 왼쪽 위를 기준으로 x, y, 폭, 높이 순이다. 공개 원본과 로컬의 38개 대상 이름·역할·순서·비활성 상태·중앙점 입력 가능 여부가 일치했다. 최대 좌표·크기 차이는 2.54 CSS px이다. 화면 전체에서 RGB 채널 하나라도 8/255를 초과한 픽셀은 수정 전 11.22%, 수정 후 7.01%였다.
- 두 환경에서 12개 행을 각각 호버·클릭했다. 회사마다 Details와 Activity 영역 및 도메인 표시를 확인했고 생성된 탭은 각각 12개였다.
- Company → Signal → People → Found → Fit을 한 번씩 클릭했다. 첫 행은 Ardent Robotics → Lumen Health → Quanta Retail → Bluepeak → Halcyon AI로 일치했다.
- New funding을 켜면 2개 행이 남았다. Clear all 후 Escape를 누르면 12개가 표시됐다. 패널 닫기와 다시 열기를 확인했다. 로컬 사이드바 키보드·드래그·더블클릭 검사도 통과했다.

## 잔여 차이

회사 마크와 탐색 아이콘, 글자 색과 굵기, 그림자에 차이가 있다. Add to list는 로컬 저장 상태만 바꾸고 Open account는 현재 계정을 유지한다. 공개 미리보기에서 두 버튼의 추가 동작을 확인하지 못했다. 필터 조합 전체, 탭 재배치와 포커스, 오른쪽 패널 드래그, 사이드바의 하위 메뉴, 모바일·다크 모드와 모션 시간은 추가 검증이 필요하다. 정밀 승인 기준의 픽셀 허용치를 초과한다.
