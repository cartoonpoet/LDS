import { style } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import { semanticColorRoles, textStyles, themeVars } from "@lds/tokens";

/* Figma Search Select: State(Default · Typing) × Size(Small 32 · Medium 38 · Large 40) — 목록은 AutoComplete 패널을 같이 씀 */
export const trigger = recipe({
  base: {
    display: "flex",
    alignItems: "center",
    gap: themeVars.space[8],
    boxSizing: "border-box",
    padding: `0 ${themeVars.space[12]} 0 14px`,
    border: `1px solid ${semanticColorRoles.border.input}`,
    borderRadius: themeVars.radius[5],
    backgroundColor: semanticColorRoles.surface.canvas,
    cursor: "text",
    transition: `border-color ${themeVars.duration.base} ${themeVars.easing.standard}`,
  },
  variants: {
    size: {
      small: { height: 32 },
      medium: { height: 38 },
      large: { height: 40 },
    },
    open: {
      true: { borderColor: semanticColorRoles.border.primary },
      false: {},
    },
    disabled: {
      true: { backgroundColor: semanticColorRoles.surface.disabled, cursor: "default" },
      false: {},
    },
  },
  defaultVariants: { size: "medium", open: false, disabled: false },
});

export const input = recipe({
  base: {
    flex: 1,
    minWidth: 0,
    padding: 0,
    border: "none",
    outline: "none",
    background: "transparent",
    color: semanticColorRoles.text.bodyText,
    selectors: {
      "&::placeholder": { color: semanticColorRoles.text.placeholder },
      "&:disabled": { cursor: "default" },
    },
  },
  variants: {
    size: {
      small: { ...textStyles.input.sm },
      medium: { ...textStyles.input.md },
      large: { ...textStyles.input.md },
    },
  },
  defaultVariants: { size: "medium" },
});

export const chevron = style({
  display: "inline-flex",
  flexShrink: 0,
  color: semanticColorRoles.text.bodyText,
  pointerEvents: "none",
});
