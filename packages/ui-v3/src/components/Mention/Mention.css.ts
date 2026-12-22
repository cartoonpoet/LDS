import { style } from "@vanilla-extract/css";
import { semanticColorRoles, themeVars } from "@lds/tokens";

export const mention = style({
  display: "inline-flex",
  alignItems: "center",
  height: 20,
  padding: `0 ${themeVars.space[4]}`,
  borderRadius: themeVars.radius[4],
  backgroundColor: semanticColorRoles.action.primary.subtle,
  color: semanticColorRoles.action.primary.default,
  fontSize: themeVars.font.sizeMd,
  fontWeight: themeVars.font.weightBold,
  fontFamily: themeVars.font.family,
  lineHeight: "16px",
  whiteSpace: "nowrap",
  cursor: "pointer",
  textDecoration: "none",
  verticalAlign: "middle",
});
