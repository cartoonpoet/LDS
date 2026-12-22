import { globalStyle, style } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import { opacityPalette, semanticColorRoles, textStyles, themeVars } from "@lds/tokens";

/* Figma Custom Option Button: Type(Primary · Secondary · Transparent) × State(Default · Active) */
const filled = semanticColorRoles.filled;

export const root = recipe({
  base: {
    ...textStyles.button.md,
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: themeVars.space[4],
    height: 38,
    boxSizing: "border-box",
    padding: "0 14px",
    border: "1px solid transparent",
    borderRadius: themeVars.radius[6],
    backgroundColor: "transparent",
    cursor: "pointer",
    whiteSpace: "nowrap",
    transition: ["background-color", "border-color", "color"]
      .map((p) => `${p} ${themeVars.duration.base} ${themeVars.easing.standard}`)
      .join(", "),
    selectors: {
      "&:focus-visible": { outline: "none", boxShadow: themeVars.shadow.focus },
      "&:disabled": { opacity: 0.5, cursor: "default" },
    },
  },
  variants: {
    variant: {
      primary: {
        backgroundColor: opacityPalette.primary,
        borderColor: semanticColorRoles.border.primary,
        color: semanticColorRoles.action.primary.default,
      },
      secondary: {
        backgroundColor: opacityPalette.light,
        borderColor: semanticColorRoles.border.input,
        color: semanticColorRoles.text.placeholder,
      },
      transparent: {
        borderColor: semanticColorRoles.border.input,
        color: semanticColorRoles.text.bodyText,
      },
    },
    selected: {
      true: {},
      false: {},
    },
  },
  compoundVariants: [
    {
      variants: { variant: "primary", selected: true },
      style: { backgroundColor: opacityPalette.primaryActive, borderColor: filled.primaryActive, color: filled.primaryActive },
    },
    {
      variants: { variant: "secondary", selected: true },
      style: { backgroundColor: opacityPalette.dark, borderColor: filled.darkDefault, color: filled.darkDefault },
    },
    {
      variants: { variant: "transparent", selected: true },
      style: { backgroundColor: opacityPalette.light, borderColor: semanticColorRoles.border.secondary },
    },
  ],
  defaultVariants: { variant: "primary", selected: false },
});

export const icon = style({
  display: "inline-flex",
  flexShrink: 0,
  width: 14,
  height: 14,
});
globalStyle(`${icon} > svg`, { width: "100%", height: "100%" });

/* Figma Form Option Button Group — 라벨 + 버튼 줄(간격 14) */
export const group = style({
  display: "flex",
  flexDirection: "column",
  gap: themeVars.space[8],
});

export const groupButtons = style({
  display: "flex",
  flexWrap: "wrap",
  gap: 14,
});
