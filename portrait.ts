export function portrait(i: number) {
  const skin = ["#f5bc91", "#b86d4a", "#ffd0ac"][i];
  const hair = ["#39252d", "#25202b", "#814129"][i];
  const shirt = ["#6278d3", "#236f70", "#be5f53"][i];
  const bg = ["#f9dfc9", "#c6e5eb", "#e4ddfb"][i];
  const back = [
    '<path d="M16 102C7 87 19 69 17 45Q16 9 49 9C78 6 85 29 84 51C83 76 97 88 83 104Z"/>',
    '<rect x="22" y="12" width="56" height="47" rx="22"/>',
    '<circle cx="65" cy="17" r="16"/><path d="M25 86Q9 63 18 36Q23 13 49 13Q81 9 84 48Q87 68 77 90Z"/>',
  ][i];
  const front = [
    '<path d="M19 54Q11 14 48 10Q84 9 81 54Q65 47 58 28C52 42 34 46 19 54Z"/>',
    '<path d="M23 48L19 31Q14 20 26 18Q26 8 39 9Q45 1 56 8Q69 4 72 13Q83 14 80 26L76 47L70 32Q54 38 32 31L28 47Z"/><path d="M26 53Q32 64 39 64Q50 58 61 64Q71 61 74 53C73 90 28 90 26 53Z"/>',
    '<path d="M21 52Q16 16 49 14Q81 11 80 52Q59 46 44 29Q40 42 21 52Z"/>',
  ][i];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <rect width="100" height="100" fill="${bg}"/>
    <g fill="${hair}">${back}</g>
    <path fill="${shirt}" d="M7 105Q10 78 50 78Q90 78 93 105"/>
    <g fill="${skin}">
      <path d="M41 68V80Q50 93 59 80V68"/>
      <ellipse cx="25" cy="53" rx="6" ry="7"/><ellipse cx="75" cy="53" rx="6" ry="7"/>
      <rect x="25" y="19" width="50" height="57" rx="25"/>
    </g>
    <g fill="${hair}">${front}</g>
    <g stroke="#38252a" fill="none" stroke-width="2.1" stroke-linecap="round">
      <path d="M34 45q4-3 8-1M58 44q4-2 8 1M38 51v2M62 51v2"/>
      <path d="M49 54l-1 4h3" opacity=".28" stroke-width="1.4"/>
      <path d="M44 63q6 6 12 0" stroke="${i === 1 ? "#fff5df" : "#9f443f"}"/>
      ${i === 1 ? '<circle cx="38" cy="52" r="9"/><circle cx="62" cy="52" r="9"/><path d="M47 51h6"/>' : ""}
    </g>
    ${i !== 1 ? '<g fill="#fff7de"><circle cx="23" cy="60" r="2.6"/><circle cx="77" cy="60" r="2.6"/></g>' : ""}
  </svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}
