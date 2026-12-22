import { style } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import { semanticColorRoles, textStyles, themeVars, opacityPalette } from "@lds/tokens";

/* Figma Pagination: Type = Basic · Count · Numbers · Icon & Text · Icons · Only Icons, Size = Small · Medium · Large */

const transition = `background-color ${themeVars.duration.base} ${themeVars.easing.standard}, color ${themeVars.duration.base} ${themeVars.easing.standard}`;

const focusRing = {
  "&:focus-visible": {
    outline: "none",
    boxShadow: themeVars.shadow.focus,
  },
};

/* ─── root (Count 타입: 왼쪽 "총 N건", 가운데 페이지) ─── */
export const root = recipe({
  base: {
    fontFamily: themeVars.font.family,
  },
  variants: {
    withCount: {
      false: { display: "inline-flex" },
      true: {
        display: "grid",
        gridTemplateColumns: "1fr auto 1fr",
        alignItems: "center",
        width: "100%",
      },
    },
  },
  defaultVariants: { withCount: false },
});

/* ─── pager (화살표 + 번호 트랙) ─── */
export const pager = recipe({
  base: {
    display: "inline-flex",
    alignItems: "center",
  },
  variants: {
    size: {
      small: { gap: themeVars.space[4] },
      medium: { gap: themeVars.space[6] },
      large: { gap: themeVars.space[8] },
    },
  },
  defaultVariants: { size: "small" },
});

/* ─── arrow button (Basic · Icons: 트랙 밖 원형 버튼) ─── */
export const arrowButton = recipe({
  base: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    border: "none",
    padding: 0,
    borderRadius: "50%",
    backgroundColor: semanticColorRoles.surface.tableHeader,
    color: semanticColorRoles.text.bodyText,
    cursor: "pointer",
    flexShrink: 0,
    transition,
    selectors: {
      "&:hover:not(:disabled)": {
        backgroundColor: opacityPalette.secondary,
      },
      "&:disabled": {
        opacity: 0.4,
        cursor: "default",
      },
      ...focusRing,
    },
  },
  variants: {
    size: {
      small: { width: 28, height: 28 },
      medium: { width: 32, height: 32 },
      large: { width: 36, height: 36 },
    },
  },
  defaultVariants: { size: "small" },
});

/* ─── inline arrow (Only Icons · Icon & Text: 트랙 안 화살표) ─── */
export const inlineArrow = recipe({
  base: {
    display: "inline-flex",
    alignItems: "center",
    gap: themeVars.space[6],
    height: "100%",
    border: "none",
    padding: 0,
    background: "none",
    color: semanticColorRoles.text.bodyText,
    cursor: "pointer",
    flexShrink: 0,
    whiteSpace: "nowrap",
    selectors: {
      "&:disabled": {
        opacity: 0.4,
        cursor: "default",
      },
      ...focusRing,
    },
  },
  variants: {
    size: {
      small: textStyles.bodyParagraph.small,
      medium: textStyles.bodyParagraph.default,
      large: textStyles.bodyParagraph.lead,
    },
  },
  defaultVariants: { size: "medium" },
});

/* ─── numbers track (pill bg) ─── */
export const numbersTrack = recipe({
  base: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    boxSizing: "border-box",
    gap: 0,
  },
  variants: {
    type: {
      basic: { backgroundColor: opacityPalette.light },
      numbers: { backgroundColor: semanticColorRoles.surface.tableHeader },
      iconAndText: { backgroundColor: semanticColorRoles.surface.tableHeader, gap: themeVars.space[4] },
      icons: { backgroundColor: semanticColorRoles.surface.tableHeader },
      onlyIcons: { backgroundColor: semanticColorRoles.surface.tableHeader, gap: themeVars.space[4] },
    },
    size: {
      small: { height: 28, borderRadius: 16, padding: `0 ${themeVars.space[4]}` },
      medium: { height: 32, borderRadius: 16, padding: `0 ${themeVars.space[6]}` },
      large: { height: 36, borderRadius: 18, padding: `0 ${themeVars.space[4]}` },
    },
  },
  compoundVariants: [
    { variants: { type: "onlyIcons" }, style: { paddingLeft: themeVars.space[8], paddingRight: themeVars.space[8] } },
  ],
  defaultVariants: { type: "basic", size: "small" },
});

/* ─── page number button ─── */
export const pageButton = recipe({
  base: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxSizing: "border-box",
    padding: `0 ${themeVars.space[2]}`,
    border: "none",
    borderRadius: 999,
    backgroundColor: "transparent",
    color: semanticColorRoles.text.bodyText,
    cursor: "pointer",
    flexShrink: 0,
    transition,
    selectors: {
      "&:hover": {
        backgroundColor: opacityPalette.secondary,
      },
      ...focusRing,
    },
  },
  variants: {
    size: {
      small: { ...textStyles.bodyParagraph.small, minWidth: 22, height: 32 },
      medium: { ...textStyles.bodyParagraph.default, minWidth: 25, height: 36 },
      large: { ...textStyles.bodyParagraph.lead, minWidth: 29, height: 40 },
    },
    active: {
      true: {
        backgroundColor: semanticColorRoles.action.primary.default,
        color: semanticColorRoles.text.inverse,
        selectors: {
          "&:hover": {
            backgroundColor: semanticColorRoles.action.primary.hover,
          },
        },
      },
      false: {},
    },
  },
  compoundVariants: [
    { variants: { size: "small", active: true }, style: { ...textStyles.bodyParagraph.semiBold, minWidth: 32 } },
    { variants: { size: "medium", active: true }, style: { ...textStyles.heading.h5, minWidth: 36 } },
    { variants: { size: "large", active: true }, style: { ...textStyles.heading.h3, minWidth: 40 } },
  ],
  defaultVariants: { size: "small", active: false },
});

/* ─── total count ("총 N건") ─── */
export const totalCount = style({
  ...textStyles.bodyParagraph.small,
  display: "inline-flex",
  alignItems: "center",
  gap: 2,
  color: semanticColorRoles.text.bodyText,
  justifySelf: "start",
});

export const totalCountNumber = style({
  ...textStyles.bodyParagraph.smallSemiBold,
  color: semanticColorRoles.text.primary,
});
