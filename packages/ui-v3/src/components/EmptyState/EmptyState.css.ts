import { createVar, globalStyle, style } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import { semanticColorRoles, textStyles, themeVars } from "@lds/tokens";

/* Figma Empty State: Size=Medium / Small */
export const root = recipe({
  base: {
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
  },
  variants: {
    size: {
      medium: { gap: themeVars.space[12], padding: `${themeVars.space[40]} ${themeVars.space[24]}` },
      small: { gap: themeVars.space[8], padding: themeVars.space[24] },
    },
  },
  defaultVariants: { size: "medium" },
});

const iconSize = createVar();

/* Icon wrap — 원형 배경(color/theme/body) 안에 muted 색 아이콘 */
export const icon = recipe({
  base: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    borderRadius: "50%",
    backgroundColor: semanticColorRoles.surface.page,
    color: semanticColorRoles.text.tertiary,
  },
  variants: {
    size: {
      medium: { width: 72, height: 72, vars: { [iconSize]: "40px" } },
      small: { width: 48, height: 48, vars: { [iconSize]: "28px" } },
    },
  },
  defaultVariants: { size: "medium" },
});

globalStyle(`${icon.classNames.base} > svg`, {
  width: iconSize,
  height: iconSize,
});

export const title = recipe({
  base: { color: semanticColorRoles.text.heading },
  variants: {
    size: {
      medium: textStyles.heading.h5,
      small: textStyles.heading.h6,
    },
  },
  defaultVariants: { size: "medium" },
});

export const description = style({
  ...textStyles.bodyParagraph.small,
  color: semanticColorRoles.text.tertiary,
});

/* Figma Spacer: Medium 4px · Small 2px */
export const action = recipe({
  variants: {
    size: {
      medium: { marginTop: themeVars.space[4] },
      small: { marginTop: themeVars.space[2] },
    },
  },
  defaultVariants: { size: "medium" },
});
