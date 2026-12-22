import { globalStyle, style } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import { semanticColorRoles, themeVars } from "@lds/tokens";

/* Figma Icon Button: Variant(Primary · Neutral · Subtle) × State × Size(XSmall · Small · Medium · Large) */
export const root = recipe({
  base: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    boxSizing: "border-box",
    flexShrink: 0,
    border: "none",
    borderRadius: "50%",
    background: "none",
    cursor: "pointer",
    transition: `color ${themeVars.duration.base} ${themeVars.easing.standard}`,
    selectors: {
      "&:focus-visible": {
        outline: "none",
        boxShadow: themeVars.shadow.focus,
      },
      "&:disabled": {
        color: semanticColorRoles.text.disabled,
        cursor: "default",
      },
    },
  },
  variants: {
    variant: {
      primary: {
        color: semanticColorRoles.action.primary.default,
        selectors: { "&:hover:not(:disabled)": { color: semanticColorRoles.filled.primaryActive } },
      },
      neutral: {
        color: semanticColorRoles.action.secondary.default,
        selectors: { "&:hover:not(:disabled)": { color: semanticColorRoles.filled.darkDefault } },
      },
      subtle: {
        color: semanticColorRoles.text.heading,
        selectors: { "&:hover:not(:disabled)": { color: semanticColorRoles.action.primary.default } },
      },
    },
    size: {
      xSmall: { width: 26, height: 26, padding: 5 },
      small: { width: 32, height: 32, padding: themeVars.space[6] },
      medium: { width: 38, height: 38, padding: 7 },
      large: { width: 40, height: 40, padding: themeVars.space[8] },
    },
  },
  defaultVariants: { variant: "subtle", size: "medium" },
});

const iconBase = style({
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
});
globalStyle(`${iconBase} > svg`, { width: "100%", height: "100%" });

export const icon = recipe({
  base: [iconBase],
  variants: {
    size: {
      xSmall: { width: 16, height: 16 },
      small: { width: 20, height: 20 },
      medium: { width: 24, height: 24 },
      large: { width: 24, height: 24 },
    },
  },
  defaultVariants: { size: "medium" },
});
