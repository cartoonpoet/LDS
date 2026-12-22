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

const primary = semanticColorRoles.action.primary.default;

/*
 * Figma Chip: Style(Outline · Fill) × Type(Rounded · Angled) × State(Default · Active)
 * Figma Option Chip(checkable): Type(Outline · Soft · Fill) × State(Unchecked · Hover · Checked)
 */
export const chip = recipe({
  base: {
    ...textStyles.label.md,
    display: "inline-flex",
    alignItems: "center",
    gap: themeVars.space[8],
    boxSizing: "border-box",
    height: 24,
    padding: `0 ${themeVars.space[12]}`,
    border: "1px solid transparent",
    whiteSpace: "nowrap",
    transition: `background-color ${themeVars.duration.base} ${themeVars.easing.standard}`,
  },
  variants: {
    variant: {
      outline: {},
      soft: {},
      fill: {},
    },
    shape: {
      rounded: { borderRadius: 999 },
      angled: { borderRadius: themeVars.radius[4] },
    },
    selected: {
      true: {},
      false: {},
    },
    checkable: {
      true: { borderRadius: 30, cursor: "pointer" },
      false: {},
    },
    hasLeading: {
      true: { padding: "0 10px" },
      false: {},
    },
    hasTrailing: {
      true: { paddingRight: themeVars.space[8] },
      false: {},
    },
  },
  compoundVariants: [
    /* ─── Chip ─── */
    { variants: { checkable: false, variant: "outline", selected: false }, style: { borderColor: primary, color: primary } },
    { variants: { checkable: false, variant: "outline", selected: true }, style: { borderColor: primary, backgroundColor: opacityPalette.primary, color: primary } },
    { variants: { checkable: false, variant: "fill", shape: "rounded", selected: false }, style: { backgroundColor: opacityPalette.dark, color: semanticColorRoles.text.heading } },
    { variants: { checkable: false, variant: "fill", shape: "angled", selected: false }, style: { backgroundColor: opacityPalette.primary, color: primary } },
    { variants: { checkable: false, variant: "fill", selected: true }, style: { backgroundColor: primary, color: semanticColorRoles.text.inverse } },
    { variants: { checkable: false, variant: "soft", selected: false }, style: { backgroundColor: opacityPalette.primary, color: primary } },
    { variants: { checkable: false, variant: "soft", selected: true }, style: { backgroundColor: primary, color: semanticColorRoles.text.inverse } },

    /* ─── Option Chip ─── */
    {
      variants: { checkable: true, variant: "outline", selected: false },
      style: { borderColor: semanticColorRoles.border.secondary, color: semanticColorRoles.text.bodyText, selectors: { "&:hover": { backgroundColor: opacityPalette.light } } },
    },
    {
      variants: { checkable: true, variant: "outline", selected: true },
      style: { borderColor: primary, color: primary, selectors: { "&:hover": { backgroundColor: opacityPalette.primary } } },
    },
    {
      variants: { checkable: true, variant: "soft", selected: false },
      style: { backgroundColor: opacityPalette.dark, color: semanticColorRoles.text.bodyText, selectors: { "&:hover": { backgroundColor: opacityPalette.black } } },
    },
    {
      variants: { checkable: true, variant: "soft", selected: true },
      style: { backgroundColor: opacityPalette.primary, color: primary, selectors: { "&:hover": { backgroundColor: opacityPalette.primaryActive } } },
    },
    {
      variants: { checkable: true, variant: "fill", selected: false },
      style: { backgroundColor: semanticColorRoles.surface.canvas, color: semanticColorRoles.text.bodyText },
    },
    {
      variants: { checkable: true, variant: "fill", selected: true },
      style: { backgroundColor: semanticColorRoles.filled.darkDefault, color: semanticColorRoles.text.inverse, selectors: { "&:hover": { backgroundColor: semanticColorRoles.filled.darkActive } } },
    },
  ],
  defaultVariants: {
    variant: "outline",
    shape: "rounded",
    selected: false,
    checkable: false,
    hasLeading: false,
    hasTrailing: false,
  },
});

export const leading = style({
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  flexShrink: 0,
  width: 14,
  height: 14,
});

export const dismissButton = style({
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  width: 14,
  height: 14,
  border: 0,
  background: "transparent",
  padding: 0,
  color: "inherit",
  cursor: "pointer",
});
