// 🎨 다크/라이트 테마 색상 토큰
// accent, accentDeep 만 바꾸면 전체 포인트 컬러가 바뀝니다
export const THEMES = {
  dark: {
    bg:        "#120b0e",
    surface:   "#1e1118",
    surface2:  "#271520",
    border:    "#3a1f2a",
    accent:    "#ffb3c6",   // 베이비 핑크
    accentDeep:"#f472b6",   // 라이트 핑크
    text:      "#fce8ef",
    textSub:   "#c48099",
    textMuted: "#7a4d5e",
    shadow:    "rgba(255,140,175,0.15)",
    glow:      "rgba(255,179,198,0.28)",
  },
  light: {
    bg:        "#fff5f8",
    surface:   "#ffffff",
    surface2:  "#ffe8ef",
    border:    "#ffd0de",
    accent:    "#d63469",   // 딥 로즈 (라이트 모드 가독성)
    accentDeep:"#e8196b",
    text:      "#3d1525",
    textSub:   "#7d3a52",
    textMuted: "#b07080",
    shadow:    "rgba(214,52,105,0.12)",
    glow:      "rgba(214,52,105,0.22)",
  },
}
