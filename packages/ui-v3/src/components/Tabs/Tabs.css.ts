import { style } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import { semanticColorRoles, textStyles, themeVars, opacityPalette, alphaPalette, fontWeightScale } from "@lds/tokens";

/* Figma Tabs Type=Basic 탭 사이 간격 */
export const BASIC_GAP = 14;

/* ─── container ─── */
export const root = style({
  display: "flex",
  flexDirection: "column",
  width: "100%",
});

/* ─── tab row ─── */
export const tabRow = style({
  display: "flex",
  alignItems: "stretch",
});

/* ─── tab list (scrollable area) ─── */
export const tabList = recipe({
  base: {
    position: "relative",
    display: "flex",
    flex: 1,
    minWidth: 0,
  },
  variants: {
    type: {
      basic: { gap: BASIC_GAP },
      line: { gap: themeVars.space[8] },
    },
  },
  defaultVariants: { type: "basic" },
});

/* ─── sliding pill (Basic 선택 탭 — 흰 배경 + primary 테두리, translateX로 이동) ─── */
export const slidingPill = recipe({
  base: {
    position: "absolute",
    top: 0,
    left: 0,
    boxSizing: "border-box",
    backgroundColor: semanticColorRoles.surface.canvas,
    border: `1px solid ${semanticColorRoles.action.primary.default}`,
    transition: `transform ${themeVars.duration.base} ${themeVars.easing.standard}`,
    zIndex: 0,
  },
  variants: {
    size: {
      large: { height: 48 },
      medium: { height: 40 },
    },
  },
  defaultVariants: { size: "large" },
});

/* ─── individual tab item ─── */
export const tabItem = recipe({
  base: {
    position: "relative",
    zIndex: 1,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: themeVars.space[4],
    border: "none",
    backgroundColor: "transparent",
    cursor: "pointer",
    fontFamily: themeVars.font.family,
    fontWeight: themeVars.font.weightMedium,
    lineHeight: 1,
    textAlign: "center",
    whiteSpace: "nowrap",
    transition: `color ${themeVars.duration.base} ${themeVars.easing.standard}`,
    selectors: {
      "&:focus-visible": {
        outline: "none",
        boxShadow: themeVars.shadow.focus,
      },
    },
  },
  variants: {
    type: {
      basic: {
        flex: 1,
        minWidth: 0,
        overflow: "hidden",
        textOverflow: "ellipsis",
        gap: themeVars.space[6],
        padding: "0 21px",
      },
      line: {
        flex: "none",
        padding: `0 ${themeVars.space[12]}`,
        borderBottom: "2px solid transparent",
      },
    },
    active: {
      true: {
        color: semanticColorRoles.action.primary.default,
        fontWeight: fontWeightScale.semibold,
      },
      false: {
        color: semanticColorRoles.text.primary,
      },
    },
    size: {
      large: {
        height: 48,
        fontSize: themeVars.font.sizeLg,
      },
      medium: {
        height: 40,
        fontSize: themeVars.font.sizeMd,
      },
    },
  },
  compoundVariants: [
    {
      variants: { type: "basic", active: false },
      style: {
        backgroundColor: opacityPalette.dark,
        selectors: { "&:hover": { backgroundColor: alphaPalette.dark16 } },
      },
    },
    {
      variants: { type: "line", active: true },
      style: { borderBottomColor: semanticColorRoles.action.primary.default },
    },
    {
      variants: { type: "line" },
      style: { ...textStyles.bodyParagraph.default, height: 40 },
    },
    {
      variants: { type: "line", active: true },
      style: { fontWeight: fontWeightScale.semibold },
    },
  ],
  defaultVariants: {
    type: "basic",
    active: false,
    size: "large",
  },
});

/* ─── Line count (Figma Tabs / Line Item Count — primary Semi Bold 글자) ─── */
export const lineCount = style({
  ...textStyles.bodyParagraph.semiBold,
  color: semanticColorRoles.action.primary.default,
});

/* ─── badge ─── */
export const badge = recipe({
  base: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 17,
    fontFamily: themeVars.font.family,
    fontWeight: themeVars.font.weightMedium,
    lineHeight: 1,
    minWidth: 20,
    paddingInline: 7,
    backgroundColor: semanticColorRoles.action.primary.default,
    color: semanticColorRoles.text.inverse,
  },
  variants: {
    size: {
      large: { height: 20, fontSize: themeVars.font.sizeMd },
      medium: { height: 18, ...textStyles.label.sm },
    },
  },
  defaultVariants: {
    size: "large",
  },
});

/* ─── action button (Add Tab) ─── */
export const actionButton = style({
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: themeVars.space[4],
  padding: `0 ${themeVars.space[12]}`,
  border: "none",
  background: "none",
  cursor: "pointer",
  fontFamily: themeVars.font.family,
  fontSize: themeVars.font.sizeMd,
  fontWeight: themeVars.font.weightMedium,
  color: semanticColorRoles.action.primary.default,
  flexShrink: 0,
  selectors: {
    "&:hover": { opacity: 0.8 },
    "&:focus-visible": {
      outline: "none",
      boxShadow: themeVars.shadow.focus,
    },
  },
});

export const actionIcon = style({
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  width: 16,
  height: 16,
  flexShrink: 0,
});

/* ─── bottom indicator line (Basic: primary · Line: color/border/border) ─── */
export const indicator = recipe({
  base: {
    width: "100%",
    height: 1,
    flexShrink: 0,
  },
  variants: {
    type: {
      basic: { backgroundColor: semanticColorRoles.action.primary.default },
      line: { backgroundColor: semanticColorRoles.border.default },
    },
  },
  defaultVariants: { type: "basic" },
});
