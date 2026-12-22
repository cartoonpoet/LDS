import { style, keyframes } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import { semanticColorRoles, themeVars, grayPalette, defaultDurationTokens } from "@lds/tokens";

/* ─── presence timing (index.tsx의 unmount 지연과 동일) ─── */
export const EXIT_MS = parseInt(defaultDurationTokens.base, 10);

/* ─── wrapper (relative anchor) ─── */
export const wrapper = style({
  position: "relative",
  display: "inline-flex",
  flexDirection: "column",
  width: "100%",
  fontFamily: themeVars.font.family,
});

/* ─── input box ─── */
export const inputWrapper = recipe({
  base: {
    display: "flex",
    alignItems: "center",
    gap: themeVars.space[8],
    width: "100%",
    backgroundColor: semanticColorRoles.surface.canvas,
    borderRadius: themeVars.radius[5],
    border: `1px solid ${semanticColorRoles.field.border}`,
    fontFamily: themeVars.font.family,
    fontSize: themeVars.font.sizeMd,
    fontWeight: themeVars.font.weightMedium,
    color: semanticColorRoles.text.primary,
    boxSizing: "border-box",
    transition: `border-color ${themeVars.duration.base} ${themeVars.easing.standard}, box-shadow ${themeVars.duration.base} ${themeVars.easing.standard}`,
  },
  variants: {
    size: {
      small: { height: 32, padding: "0 14px", fontSize: themeVars.font.sizeSm },
      medium: { height: 38, padding: "0 14px" },
      large: { height: 40, padding: "0 14px" },
    },
    open: {
      true: {
        borderColor: semanticColorRoles.action.primary.default,
        boxShadow: themeVars.shadow.focus,
      },
      false: {
        selectors: {
          "&:focus-within": {
            borderColor: semanticColorRoles.action.primary.default,
            boxShadow: themeVars.shadow.focus,
          },
        },
      },
    },
    disabled: {
      true: {
        backgroundColor: semanticColorRoles.surface.disabled,
        cursor: "not-allowed",
        pointerEvents: "none" as const,
      },
      false: {},
    },
  },
  defaultVariants: { size: "medium", open: false, disabled: false },
});

/* ─── native input ─── */
export const input = style({
  flex: 1,
  minWidth: 0,
  border: "none",
  outline: "none",
  backgroundColor: "transparent",
  fontFamily: "inherit",
  fontSize: "inherit",
  fontWeight: "inherit",
  color: semanticColorRoles.text.primary,
  lineHeight: "22px",
  padding: 0,
  "::placeholder": {
    color: semanticColorRoles.text.placeholder,
  },
});

/* ─── divider + search icon group ─── */
export const suffixGroup = style({
  display: "inline-flex",
  alignItems: "center",
  gap: themeVars.space[8],
  flexShrink: 0,
});

export const divider = style({
  width: 1,
  height: 16,
  backgroundColor: grayPalette[200],
});

export const searchIcon = style({
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  flexShrink: 0,
  width: 14,
  height: 14,
  color: grayPalette[400],
});

/* ─── badges area (multiple mode) ─── */
export const badgesArea = style({
  display: "flex",
  flexWrap: "wrap",
  gap: themeVars.space[4],
  marginTop: themeVars.space[8],
});

export const badge = style({
  display: "inline-flex",
  alignItems: "center",
  gap: themeVars.space[4],
  height: 24,
  padding: "0 10px",
  borderRadius: 30,
  border: `1px solid rgba(33, 81, 236, 0.3)`,
  backgroundColor: "rgba(33, 81, 236, 0.06)",
  fontSize: themeVars.font.sizeMd,
  fontWeight: themeVars.font.weightBold,
  color: semanticColorRoles.action.primary.default,
  whiteSpace: "nowrap",
});

export const badgeRemove = style({
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  width: 12,
  height: 12,
  padding: 0,
  border: "none",
  backgroundColor: "transparent",
  cursor: "pointer",
  color: semanticColorRoles.action.primary.default,
  flexShrink: 0,
});

/* ─── dropdown panel ─── */
const slideFromTop = keyframes({
  from: { opacity: 0, transform: "translateY(-4px)" },
  to: { opacity: 1, transform: "translateY(0)" },
});

export const panel = recipe({
  base: {
    position: "absolute",
    top: "100%",
    left: 0,
    right: 0,
    marginTop: themeVars.space[4],
    backgroundColor: semanticColorRoles.surface.canvas,
    borderRadius: themeVars.radius[6],
    boxShadow: themeVars.shadow.shadow8,
    zIndex: 1000,
    maxHeight: 240,
    overflowY: "auto",
    padding: `${themeVars.space[4]} 0`,
    animation: `${slideFromTop} ${themeVars.duration.base} ${themeVars.easing.standard}`,
    transition: `transform ${themeVars.duration.base} ${themeVars.easing.standard}, opacity ${themeVars.duration.base} ${themeVars.easing.standard}`,
  },
  variants: {
    closing: {
      true: { opacity: 0, transform: "translateY(-4px)" },
      false: {},
    },
  },
  defaultVariants: { closing: false },
});

/* ─── option item ─── */
export const option = recipe({
  base: {
    display: "flex",
    alignItems: "center",
    width: "100%",
    padding: `6px ${themeVars.space[12]}`,
    minHeight: 32,
    border: "none",
    backgroundColor: "transparent",
    cursor: "pointer",
    fontFamily: themeVars.font.family,
    fontSize: themeVars.font.sizeMd,
    fontWeight: themeVars.font.weightRegular,
    color: semanticColorRoles.text.primary,
    textAlign: "left",
    boxSizing: "border-box",
    transition: `background-color ${themeVars.duration.fast} ${themeVars.easing.standard}, color ${themeVars.duration.fast} ${themeVars.easing.standard}`,
  },
  variants: {
    highlighted: {
      true: {
        backgroundColor: semanticColorRoles.action.primary.default,
        color: semanticColorRoles.text.inverse,
      },
      false: {},
    },
  },
  defaultVariants: { highlighted: false },
});

/* ─── rich option item (renderOption 사용 시) ─── */
/* 내용은 renderOption이 채우므로 패딩 0, 하이라이트는 강한 색반전 대신 옅은 배경만 */
export const richOption = recipe({
  base: {
    display: "block",
    width: "100%",
    padding: 0,
    border: "none",
    backgroundColor: "transparent",
    cursor: "pointer",
    textAlign: "left",
    boxSizing: "border-box",
    transition: `background-color ${themeVars.duration.fast} ${themeVars.easing.standard}`,
  },
  variants: {
    highlighted: {
      true: { backgroundColor: grayPalette[100] },
      false: {},
    },
  },
  defaultVariants: { highlighted: false },
});

/* ─── dropdown footer slot (예: 신규 등록) ─── */
export const footer = style({
  borderTop: `1px solid ${grayPalette[200]}`,
  listStyle: "none",
});

/* ─── no results ─── */
export const noResult = style({
  padding: `6px ${themeVars.space[12]}`,
  fontSize: themeVars.font.sizeMd,
  color: semanticColorRoles.text.tertiary,
});
