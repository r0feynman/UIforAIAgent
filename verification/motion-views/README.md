# Motion 190–196

Chromium 1440×900에서 #193을 제외한 6개 데모의 54개 관찰값과 #191 초기 버튼 2개의 위치·역할·이름·hit·활성 여부를 대조했다. 위치와 크기 차이는 최대 0.39px였다. #193은 기존 별도 회귀에서 3가지 뷰포트와 포인터·키보드 Replay, 모션 축소 전환이 통과했다.

- #190·194·195는 각각 주황·보라·청록 계열의 움직임, 밝은 상단, 포인터 진입 후 변화가 지속되는지 확인했다.
- #191은 게시 중·완료·초기 복귀, 회전 표시, Tab·Shift+Tab·Escape, Next 3회 순환을 확인했다. 독립 검수의 첫 측정 후 게시 완료 시점을 약 1.55초, 초기화는 약 3.57초로 조정하고 이전 상태와 겹쳐 전환하도록 변경했다.
- #192는 색 영역의 움직임과 2.5초 주기를 확인했다. 첫 대조 후 움직임의 진폭을 키웠다.
- #196은 포인터 두 위치에서 기울기와 반사가 변하고 이탈 후 초기 화면으로 돌아오는지 검사했다.

## 재현

```sh
npm run build
RUN=motion-views node tools/compare-pro.cjs 190 191 192 194 195 196
node verification/motion-views/check.cjs --reference 190 191 192 194 195 196
node verification/motion-views/measure.cjs
node tools/gradient-text.cjs
```

results.json의 effects는 각 버전에서 전후 표본의 색 채널 변화량과 8을 초과한 픽셀 수를 표시한다. 25개 초과를 변화로 간주한다. 배경 띠의 위치·형태·채도와 기울기·그림자, 교차 전환의 중간 프레임은 근사치다.
