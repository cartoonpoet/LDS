import { globalStyle, style } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import { opacityPalette, semanticColorRoles, textStyles, themeVars } from "@lds/tokens";

/*
 * Figma Button: Variant(Primary · Neutral · Subtle · Outline · Primary Outline) × State × Size
 * Figma Button Danger: Variant(Primary · Subtle)
 */
const filled = semanticColorRoles.filled;
const transition = ["background-color", "border-color", "color"]
  .map(p => `${p} ${themeVars.duration.base} ${themeVars.easing.standard}`)
  .join(", ");

export const root = recipe({
  base: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: themeVars.space[8],
    boxSizing: "border-box",
    border: "1px solid transparent",
    borderRadius: themeVars.radius[4],
    backgroundColor: "transparent",
    cursor: "pointer",
    textAlign: "center",
    textDecoration: "none",
    verticalAlign: "middle",
    whiteSpace: "nowrap",
    userSelect: "none",
    transition,
    selectors: {
      "&:focus-visible": {
        outline: "none",
        boxShadow: themeVars.shadow.focus,
      },
      /* Figma State=Disabled (모든 Variant 공통) */
      "&:disabled": {
        backgroundColor: filled.secondaryDisabled,
        borderColor: semanticColorRoles.border.input,
        color: semanticColorRoles.border.input,
        cursor: "default",
      },
    },
  },

  variants: {
    variant: {
      primary: {
        backgroundColor: filled.primaryDefault,
        borderColor: semanticColorRoles.border.primary,
        color: semanticColorRoles.text.inverse,
        selectors: {
          "&:hover:not(:disabled)": { backgroundColor: filled.primaryActive, borderColor: filled.primaryActive },
        },
      },
      neutral: {
        backgroundColor: opacityPalette.secondary,
        borderColor: filled.secondaryActive,
        color: semanticColorRoles.text.heading,
        selectors: {
          "&:hover:not(:disabled)": { backgroundColor: filled.secondaryDisabled },
        },
      },
      subtle: {
        color: semanticColorRoles.text.bodyText,
        selectors: {
          "&:hover:not(:disabled)": { borderColor: filled.secondaryActive, color: semanticColorRoles.text.heading },
        },
      },
      outline: {
        borderColor: semanticColorRoles.border.input,
        color: semanticColorRoles.text.heading,
        selectors: {
          "&:hover:not(:disabled)": { backgroundColor: filled.secondaryDisabled, borderColor: filled.secondaryActive },
        },
      },
      primaryOutline: {
        borderColor: semanticColorRoles.border.primary,
        color: semanticColorRoles.action.primary.default,
        selectors: {
          "&:hover:not(:disabled)": { backgroundColor: filled.primaryDisabled },
        },
      },
    },

    danger: {
      true: {},
      false: {},
    },

    size: {
      small: { ...textStyles.button.sm, height: themeVars.size.button.small, padding: `0 ${themeVars.space[8]}` },
      medium: { ...textStyles.button.md, height: themeVars.size.button.medium, padding: `0 ${themeVars.space[12]}` },
      large: {
        ...textStyles.button.lg,
        height: themeVars.size.button.large,
        padding: `0 ${themeVars.space[12]}`,
        borderRadius: themeVars.radius[6],
      },
    },
  },

  compoundVariants: [
    {
      variants: { variant: "primary", danger: true },
      style: {
        backgroundColor: filled.dangerDefault,
        borderColor: semanticColorRoles.border.danger,
        selectors: {
          "&:hover:not(:disabled)": { backgroundColor: filled.dangerActive, borderColor: semanticColorRoles.border.danger },
        },
      },
    },
    {
      variants: { variant: "subtle", danger: true },
      style: {
        color: filled.dangerActive,
        selectors: {
          "&:hover:not(:disabled)": { backgroundColor: opacityPalette.danger, borderColor: filled.dangerActive, color: filled.dangerActive },
        },
      },
    },
  ],

  defaultVariants: {
    variant: "primary",
    danger: false,
    size: "medium",
  },
});

export const iconSlot = style({
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  flexShrink: 0,
  width: 16,
  height: 16,
});
globalStyle(`${iconSlot} > svg`, { width: "100%", height: "100%" });
