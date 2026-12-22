import { style } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import { opacityPalette, semanticColorRoles, textStyles, themeVars } from "@lds/tokens";

/* ─── dismiss wrapper (닫기 시 fade + width collapse 후 언마운트) ─── */
export const dismissOuter = recipe({
  base: {
    display: "inline-grid",
    overflow: "hidden",
    verticalAlign: "middle",
    transition: `grid-template-columns ${themeVars.duration.base} ${themeVars.easing.standard}, opacity ${themeVars.duration.base} ${themeVars.easing.standard}`,
  },
  variants: {
    dismissing: {
      true: { gridTemplateColumns: "0fr", opacity: 0 },
      false: { gridTemplateColumns: "1fr", opacity: 1 },
    },
  },
  defaultVariants: { dismissing: false },
});

export const dismissInner = style({
  overflow: "hidden",
  minWidth: 0,
});

/* Figma Badge: Fill · Soft · Outline × Shape(Angled · Rounded) × Size(Medium · Small), Icon Badge 24×24 */
export const badge = recipe({
  base: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    boxSizing: "border-box",
    border: "1px solid transparent",
    whiteSpace: "nowrap",
  },
  variants: {
    variant: {
      fill: {
        backgroundColor: semanticColorRoles.action.primary.default,
        color: semanticColorRoles.text.inverse,
      },
      soft: {
        backgroundColor: opacityPalette.primary,
        color: semanticColorRoles.action.primary.default,
      },
      outline: {
        borderColor: semanticColorRoles.border.default,
        color: semanticColorRoles.text.tertiary,
      },
    },
    shape: {
      angled: { borderRadius: themeVars.radius[4] },
      rounded: { borderRadius: 999 },
    },
    size: {
      medium: { ...textStyles.label.md, height: 24, gap: themeVars.space[4], padding: "0 9px" },
      small: { ...textStyles.label.sm, height: 18, gap: 3, padding: `0 ${themeVars.space[6]}` },
    },
    iconOnly: {
      true: { padding: 0 },
      false: {},
    },
  },
  compoundVariants: [
    { variants: { iconOnly: true, size: "medium" }, style: { ...textStyles.bodyParagraph.smallSemiBold, width: 24, minWidth: 24 } },
    { variants: { iconOnly: true, size: "small" }, style: { width: 18, minWidth: 18 } },
    { variants: { iconOnly: true, shape: "rounded" }, style: { borderRadius: "50%" } },
  ],
  defaultVariants: {
    variant: "fill",
    shape: "angled",
    size: "medium",
    iconOnly: false,
  },
});

export const icon = recipe({
  base: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  variants: {
    size: {
      medium: { width: 13, height: 13 },
      small: { width: 10, height: 10 },
    },
    iconOnly: {
      true: { width: 14, height: 14 },
      false: {},
    },
  },
  defaultVariants: { size: "medium", iconOnly: false },
});

export const dismissButton = style({
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  width: 12,
  height: 12,
  padding: 0,
  border: 0,
  background: "transparent",
  color: "inherit",
  cursor: "pointer",
});
