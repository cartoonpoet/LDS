import { style } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import { semanticColorRoles, themeVars } from "@lds/tokens";

/* ─── root container ─── */
export const root = recipe({
  base: {
    position: "relative",
    backgroundColor: semanticColorRoles.surface.canvas,
    borderRadius: themeVars.radius[6],
    boxShadow: themeVars.shadow.modalShadow.card,
    fontFamily: themeVars.font.family,
    color: semanticColorRoles.text.primary,
  },
  variants: {
    bordered: {
      true: {
        border: `1px solid ${semanticColorRoles.border.subtle}`,
      },
      false: {},
    },
  },
  defaultVariants: {
    bordered: false,
  },
});

/* ─── header area ─── */
export const header = style({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: themeVars.space[8],
  padding: `0 ${themeVars.space[16]}`,
  minHeight: 53,
  borderBottom: `1px solid ${semanticColorRoles.border.subtle}`,
});

export const headerTitle = style({
  fontSize: themeVars.font.sizeLg,
  fontWeight: themeVars.font.weightMedium,
  color: semanticColorRoles.text.heading,
  lineHeight: 1.6,
  flex: 1,
  minWidth: 0,
});

export const headerActions = style({
  display: "flex",
  alignItems: "center",
  gap: themeVars.space[8],
  flexShrink: 0,
});

/* ─── body area ─── */
export const body = style({
  padding: themeVars.space[16],
});

/* ─── title (inside body) ─── */
export const title = style({
  fontSize: "18px",
  fontWeight: themeVars.font.weightMedium,
  color: semanticColorRoles.text.heading,
  lineHeight: 1.22,
  marginBottom: themeVars.space[4],
});

/* ─── body text ─── */
export const bodyText = style({
  fontSize: themeVars.font.sizeMd,
  fontWeight: themeVars.font.weightRegular,
  color: semanticColorRoles.text.bodyText,
  lineHeight: 1.5,
});

/* ─── footer area ─── */
export const footer = style({
  padding: `${themeVars.space[12]} ${themeVars.space[16]}`,
  borderTop: `1px solid ${semanticColorRoles.border.subtle}`,
  fontSize: themeVars.font.sizeMd,
  fontWeight: themeVars.font.weightRegular,
  color: semanticColorRoles.text.tertiary,
  lineHeight: 1.5,
});
