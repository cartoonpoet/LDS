import { style } from "@vanilla-extract/css";
import { semanticColorRoles, textStyles, themeVars } from "@lds/tokens";

/* Figma Bottom Input: Type(Default · Active) — 위 도구 줄 · 입력 · 첨부 · 아래 동작 줄 */
export const root = style({
  display: "flex",
  flexDirection: "column",
  border: `1px solid ${semanticColorRoles.border.input}`,
  borderRadius: themeVars.radius[5],
  backgroundColor: semanticColorRoles.surface.canvas,
  overflow: "hidden",
  transition: `border-color ${themeVars.duration.base} ${themeVars.easing.standard}`,
  selectors: {
    "&:focus-within": { borderColor: semanticColorRoles.border.primary },
  },
});

export const toolbar = style({
  display: "flex",
  alignItems: "center",
  gap: 18,
  minHeight: 38,
  boxSizing: "border-box",
  padding: `${themeVars.space[4]} 14px`,
  backgroundColor: semanticColorRoles.surface.page,
  borderBottom: `1px solid ${semanticColorRoles.border.default}`,
});

export const textarea = style({
  ...textStyles.input.md,
  display: "block",
  width: "100%",
  minHeight: 52,
  boxSizing: "border-box",
  padding: `${themeVars.space[8]} 14px`,
  border: "none",
  outline: "none",
  resize: "none",
  background: "transparent",
  color: semanticColorRoles.text.bodyText,
  selectors: {
    "&::placeholder": { color: semanticColorRoles.text.placeholder },
  },
});

export const attachments = style({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: themeVars.space[12],
  padding: `${themeVars.space[8]} 14px`,
});

export const bottom = style({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: 18,
  padding: `${themeVars.space[8]} 10px`,
});

export const actions = style({
  display: "flex",
  alignItems: "center",
  gap: themeVars.space[4],
});
