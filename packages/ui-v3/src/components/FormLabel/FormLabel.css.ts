import { style } from "@vanilla-extract/css";
import { semanticColorRoles, textStyles, themeVars } from "@lds/tokens";

/* Figma Form Label: State(Default · Mandatory) · Info icon */
export const root = style({
  display: "inline-flex",
  alignItems: "center",
  gap: themeVars.space[4],
});

export const label = style({
  ...textStyles.label.md,
  color: semanticColorRoles.text.bodyText,
});

/* Mandatory — 지름 5 Primary 점 */
export const requiredDot = style({
  flexShrink: 0,
  width: 5,
  height: 5,
  borderRadius: "50%",
  backgroundColor: semanticColorRoles.action.primary.default,
});

export const info = style({
  display: "inline-flex",
  flexShrink: 0,
  color: semanticColorRoles.text.tertiary,
  cursor: "help",
  borderRadius: "50%",
  selectors: {
    "&:focus-visible": {
      outline: "none",
      boxShadow: themeVars.shadow.focus,
    },
  },
});
