import { style } from "@vanilla-extract/css";
import { opacityPalette, semanticColorRoles, textStyles, themeVars } from "@lds/tokens";

/*
 * Figma Form Table / Row — 행을 간격 0으로 쌓고 첫 행 위 · 마지막 행 아래 선 1, 행 사이 선 0.5, 좌우 선 없음.
 * 라벨 칸 140 (opacity/light), 값 칸 최소 높이 48, 좌우 안쪽 17.5.
 */
const border = semanticColorRoles.border.default;

export const table = style({
  borderTop: `1px solid ${border}`,
  borderBottom: `1px solid ${border}`,
});

export const row = style({
  display: "flex",
  minHeight: 48,
  selectors: {
    "& + &": { borderTop: `0.5px solid ${border}` },
  },
});

export const labelCell = style({
  display: "flex",
  alignItems: "center",
  gap: themeVars.space[4],
  flexShrink: 0,
  width: 140,
  boxSizing: "border-box",
  padding: "0 17.5px",
  backgroundColor: opacityPalette.light,
});

export const label = style({
  ...textStyles.bodyParagraph.semiBold,
  color: semanticColorRoles.text.heading,
});

export const required = style({
  ...textStyles.bodyParagraph.semiBold,
  color: themeVars.color.accentDanger,
});

export const info = style({
  display: "inline-flex",
  flexShrink: 0,
  color: semanticColorRoles.text.tertiary,
  cursor: "help",
  borderRadius: "50%",
  selectors: {
    "&:focus-visible": { outline: "none", boxShadow: themeVars.shadow.focus },
  },
});

export const valueCell = style({
  ...textStyles.bodyParagraph.default,
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  gap: themeVars.space[4],
  flex: 1,
  minWidth: 0,
  boxSizing: "border-box",
  padding: "8px 17.5px",
  color: semanticColorRoles.text.bodyText,
});
