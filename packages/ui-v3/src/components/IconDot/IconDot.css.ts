import { globalStyle, style } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import { semanticColorRoles, themeVars } from "@lds/tokens";

/*
 * Figma Icon Dot: Size 16 · 20 · 24 · 32 · 40 · 48
 * 점 지름 6 · 7 · 8 · 10 · 12 · 14, 흰 테두리 1 · 1 · 1 · 2 · 2 · 2, 오른쪽 위
 */
const iconBase = style({
  position: "relative",
  display: "inline-flex",
  flexShrink: 0,
});
globalStyle(`${iconBase} > svg`, { width: "100%", height: "100%" });

export const root = recipe({
  base: [iconBase],
  variants: {
    size: {
      16: { width: 16, height: 16 },
      20: { width: 20, height: 20 },
      24: { width: 24, height: 24 },
      32: { width: 32, height: 32 },
      40: { width: 40, height: 40 },
      48: { width: 48, height: 48 },
    },
  },
  defaultVariants: { size: 24 },
});

export const dot = recipe({
  base: {
    position: "absolute",
    top: 0,
    right: 0,
    boxSizing: "border-box",
    borderStyle: "solid",
    borderColor: semanticColorRoles.surface.canvas,
    borderRadius: "50%",
    backgroundColor: themeVars.color.accentDanger,
  },
  variants: {
    size: {
      16: { width: 6, height: 6, borderWidth: 1 },
      20: { width: 7, height: 7, borderWidth: 1 },
      24: { width: 8, height: 8, borderWidth: 1 },
      32: { width: 10, height: 10, borderWidth: 2 },
      40: { width: 12, height: 12, borderWidth: 2 },
      48: { width: 14, height: 14, borderWidth: 2 },
    },
  },
  defaultVariants: { size: 24 },
});
