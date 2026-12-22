import { globalStyle, style } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import { opacityPalette, semanticColorRoles, textStyles, themeVars } from "@lds/tokens";

/* Figma List Detail / Panel (너비 300) + Detail, 사이 간격 24 */
export const root = style({
  display: "flex",
  alignItems: "stretch",
  gap: themeVars.space[24],
});

export const panel = style({
  display: "flex",
  flexDirection: "column",
  gap: themeVars.space[8],
  flexShrink: 0,
  width: 300,
});

export const head = style({
  display: "flex",
  alignItems: "center",
  gap: themeVars.space[8],
  minHeight: 38,
});

export const title = style({
  ...textStyles.heading.h4,
  margin: 0,
  color: semanticColorRoles.text.heading,
});

export const count = style({
  ...textStyles.bodyParagraph.smallSemiBold,
  color: semanticColorRoles.text.primary,
});

export const headAction = style({
  marginLeft: "auto",
});

/* 흰 바탕 · 테두리 · 둥글기 4 · 안쪽 16 */
export const card = style({
  display: "flex",
  flexDirection: "column",
  gap: themeVars.space[12],
  flex: 1,
  minHeight: 0,
  boxSizing: "border-box",
  padding: themeVars.space[16],
  border: `1px solid ${semanticColorRoles.border.default}`,
  borderRadius: themeVars.radius[4],
  backgroundColor: semanticColorRoles.surface.canvas,
});

export const list = style({
  display: "flex",
  flexDirection: "column",
  gap: themeVars.space[4],
  minHeight: 0,
  overflowY: "auto",
});

export const detail = style([card, { minWidth: 0 }]);

/* Figma List Detail / Item: State(Default · Hover · Selected) */
export const item = recipe({
  base: {
    display: "flex",
    alignItems: "center",
    gap: themeVars.space[8],
    width: "100%",
    boxSizing: "border-box",
    padding: `${themeVars.space[8]} ${themeVars.space[12]}`,
    border: "none",
    borderRadius: themeVars.radius[4],
    backgroundColor: "transparent",
    textAlign: "left",
    cursor: "pointer",
    transition: `background-color ${themeVars.duration.base} ${themeVars.easing.standard}`,
    selectors: {
      "&:focus-visible": { outline: "none", boxShadow: themeVars.shadow.focus },
    },
  },
  variants: {
    selected: {
      true: { backgroundColor: opacityPalette.primary },
      false: {
        selectors: { "&:hover": { backgroundColor: semanticColorRoles.surface.page } },
      },
    },
  },
  defaultVariants: { selected: false },
});

export const itemText = style({
  display: "flex",
  alignItems: "baseline",
  gap: themeVars.space[6],
  flex: 1,
  minWidth: 0,
});

export const itemTitle = recipe({
  base: {
    ...textStyles.bodyParagraph.semiBold,
    flexShrink: 0,
    whiteSpace: "nowrap",
    color: semanticColorRoles.text.heading,
  },
  variants: {
    selected: {
      true: { color: semanticColorRoles.action.primary.default },
      false: {},
    },
  },
  defaultVariants: { selected: false },
});

/* 넘치면 Meta 말줄임 */
export const itemMeta = style({
  ...textStyles.bodyParagraph.small,
  minWidth: 0,
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
  color: semanticColorRoles.text.placeholder,
});

export const itemWarning = style({
  display: "inline-flex",
  flexShrink: 0,
  width: 16,
  height: 16,
  color: themeVars.color.accentWarning,
});
globalStyle(`${itemWarning} > svg`, { width: "100%", height: "100%" });

export const itemBadge = style({
  display: "inline-flex",
  flexShrink: 0,
});
