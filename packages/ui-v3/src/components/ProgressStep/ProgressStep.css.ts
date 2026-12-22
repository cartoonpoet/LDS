import { globalStyle, style } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import { opacityPalette, semanticColorRoles, textStyles, themeVars } from "@lds/tokens";

/* Figma Feedback / Progress Step: Status(Completed · Inprogress · Scheduled) — 아이콘 칸 38 + 이름, 간격 12 */
export const step = style({
  display: "inline-flex",
  alignItems: "center",
  gap: themeVars.space[12],
});

export const iconBox = recipe({
  base: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    width: 38,
    height: 38,
    borderRadius: themeVars.radius[5],
  },
  variants: {
    status: {
      completed: { backgroundColor: opacityPalette.primary, color: semanticColorRoles.text.bodyText },
      inProgress: { backgroundColor: semanticColorRoles.filled.primaryDefault, color: semanticColorRoles.text.inverse },
      scheduled: { backgroundColor: opacityPalette.light, color: semanticColorRoles.text.secondary },
    },
  },
  defaultVariants: { status: "scheduled" },
});

export const icon = style({
  display: "inline-flex",
  width: 18,
  height: 18,
});
globalStyle(`${icon} > svg`, { width: "100%", height: "100%" });

export const label = recipe({
  base: {
    ...textStyles.bodyParagraph.semiBold,
    whiteSpace: "nowrap",
  },
  variants: {
    status: {
      completed: { color: semanticColorRoles.text.bodyText },
      inProgress: { color: semanticColorRoles.action.primary.default },
      scheduled: { color: semanticColorRoles.text.secondary },
    },
  },
  defaultVariants: { status: "scheduled" },
});

/* Stepper — 단계 사이 chevron-right 20, 간격 21, 단계 단위 줄바꿈 */
export const stepper = style({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: `${themeVars.space[12]} 21px`,
  margin: 0,
  padding: 0,
  listStyle: "none",
});

export const stepperItem = style({
  display: "inline-flex",
  alignItems: "center",
  gap: 21,
});

export const arrow = style({
  flexShrink: 0,
  color: semanticColorRoles.text.placeholder,
});
