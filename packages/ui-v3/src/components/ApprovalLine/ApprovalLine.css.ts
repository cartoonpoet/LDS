import { globalStyle, style } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import { semanticColorRoles, themeVars } from "@lds/tokens";

export const root = recipe({
  base: {
    display: "flex",
    gap: themeVars.space[12],
    width: "100%"
  },
  variants: {
    direction: {
      horizontal: {
        alignItems: "stretch",
        overflowX: "auto",
        paddingBottom: themeVars.space[4]
      },
      vertical: {
        flexDirection: "column"
      }
    }
  },
  defaultVariants: {
    direction: "horizontal"
  }
});

export const item = recipe({
  base: {
    position: "relative",
    display: "flex",
    flexDirection: "column",
    gap: themeVars.space[8],
    minWidth: "180px",
    padding: themeVars.space[16],
    borderRadius: themeVars.radius[6],
    border: `1px solid ${semanticColorRoles.border.subtle}`,
    background: semanticColorRoles.surface.canvas,
    color: semanticColorRoles.text.primary,
    boxSizing: "border-box"
  },
  variants: {
    direction: {
      horizontal: {},
      vertical: {
        minWidth: 0,
        width: "100%"
      }
    },
    status: {
      pending: { borderColor: semanticColorRoles.border.subtle },
      current: { borderColor: semanticColorRoles.button.solid.primary.background, boxShadow: themeVars.shadow.focus },
      approved: { borderColor: semanticColorRoles.status.success.border },
      rejected: { borderColor: semanticColorRoles.status.danger.border }
    }
  },
  defaultVariants: {
    direction: "horizontal",
    status: "pending"
  }
});

export const connector = recipe({
  base: {
    position: "absolute",
    background: semanticColorRoles.border.subtle
  },
  variants: {
    direction: {
      horizontal: {
        top: "50%",
        left: "100%",
        width: themeVars.space[12],
        height: "1px",
        transform: "translateY(-50%)"
      },
      vertical: {
        top: "100%",
        left: themeVars.space[16],
        width: "1px",
        height: themeVars.space[12]
      }
    },
    status: {
      pending: {},
      current: { background: semanticColorRoles.button.solid.primary.background },
      approved: { background: semanticColorRoles.status.success.border },
      rejected: { background: semanticColorRoles.status.danger.border }
    }
  },
  defaultVariants: {
    direction: "horizontal",
    status: "pending"
  }
});

export const header = style({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: themeVars.space[12]
});

export const nameBlock = style({
  display: "flex",
  flexDirection: "column",
  gap: themeVars.space[4],
  minWidth: 0
});

export const name = style({
  fontFamily: themeVars.font.family,
  fontSize: themeVars.font.sizeMd,
  fontWeight: themeVars.font.weightBold,
  color: semanticColorRoles.text.primary
});

export const role = style({
  fontFamily: themeVars.font.family,
  fontSize: themeVars.font.sizeSm,
  color: semanticColorRoles.text.bodyText
});

export const order = style({
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  minWidth: "28px",
  height: "28px",
  borderRadius: "999px",
  background: semanticColorRoles.surface.subtle,
  color: semanticColorRoles.text.bodyText,
  fontSize: themeVars.font.sizeSm,
  fontWeight: themeVars.font.weightBold
});

export const meta = style({
  display: "flex",
  flexDirection: "column",
  gap: themeVars.space[4],
  fontSize: themeVars.font.sizeSm,
  color: semanticColorRoles.text.bodyText
});

export const comment = style({
  paddingTop: themeVars.space[8],
  borderTop: `1px solid ${semanticColorRoles.border.subtle}`,
  fontSize: themeVars.font.sizeSm,
  color: semanticColorRoles.text.bodyText,
  whiteSpace: "pre-wrap"
});

globalStyle(`${item.classNames.base} strong`, {
  color: semanticColorRoles.text.primary
});

/* 반려 — 대기(회색 외곽선)와 구분되게 Danger 외곽선 */
export const rejectedBadge = style({
  selectors: {
    /* Badge outline 색보다 먼저 적용되도록 한 단계 올림 */
    "&&": {
      borderColor: themeVars.color.accentDanger,
      color: themeVars.color.accentDanger,
    },
  },
});
