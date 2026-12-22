import { style, keyframes } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import { semanticColorRoles, themeVars, grayPalette, opacityPalette, defaultDurationTokens } from "@lds/tokens";

/* ─── presence timing (index.tsx의 unmount 지연과 동일) ─── */
export const EXIT_MS = parseInt(defaultDurationTokens.base, 10);

/* ─── overlay (backdrop) ─── */
const overlayFadeIn = keyframes({
  from: { opacity: 0 },
  to: { opacity: 1 },
});

export const overlay = recipe({
  base: {
    position: "fixed",
    inset: 0,
    zIndex: 9000,
    backgroundColor: semanticColorRoles.surface.backdrop,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: themeVars.space[16],
    animation: `${overlayFadeIn} ${themeVars.duration.base} ${themeVars.easing.standard}`,
    transition: `opacity ${themeVars.duration.base} ${themeVars.easing.standard}`,
  },
  variants: {
    closing: {
      true: { opacity: 0 },
      false: {},
    },
  },
  defaultVariants: { closing: false },
});

/* ─── modal card ─── */
const cardIn = keyframes({
  from: { opacity: 0, transform: "scale(0.96)" },
  to: { opacity: 1, transform: "scale(1)" },
});

export const card = recipe({
  base: {
    position: "relative",
    display: "flex",
    flexDirection: "column",
    width: "100%",
    maxHeight: "90vh",
    backgroundColor: semanticColorRoles.surface.canvas,
    borderRadius: themeVars.radius[6],
    boxShadow: themeVars.shadow.modalShadow.card,
    fontFamily: themeVars.font.family,
    color: semanticColorRoles.text.primary,
    overflow: "hidden",
    animation: `${cardIn} ${themeVars.duration.base} ${themeVars.easing.standard}`,
    transition: `transform ${themeVars.duration.base} ${themeVars.easing.standard}, opacity ${themeVars.duration.base} ${themeVars.easing.standard}`,
  },
  variants: {
    size: {
      small: { maxWidth: 508 },
      medium: { maxWidth: 808 },
      large: { maxWidth: 1024 },
      xlarge: { maxWidth: 1280 },
    },
    closing: {
      true: { opacity: 0, transform: "scale(0.96)" },
      false: {},
    },
  },
  defaultVariants: {
    size: "medium",
    closing: false,
  },
});

/* ─── header ─── */
export const header = style({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: themeVars.space[8],
  padding: `0 ${themeVars.space[12]} 0 ${themeVars.space[24]}`,
  height: 54,
  backgroundColor: opacityPalette.light,
  flexShrink: 0,
});

export const headerTitle = style({
  fontSize: "18px",
  fontWeight: themeVars.font.weightMedium,
  color: semanticColorRoles.text.heading,
  lineHeight: 1.22,
  flex: 1,
  minWidth: 0,
});

export const headerActions = style({
  display: "flex",
  alignItems: "center",
  gap: themeVars.space[8],
  flexShrink: 0,
});

export const closeButton = style({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  width: 34,
  height: 34,
  border: "none",
  backgroundColor: semanticColorRoles.surface.canvas,
  borderRadius: themeVars.radius[6],
  cursor: "pointer",
  color: semanticColorRoles.text.primary,
  flexShrink: 0,
  boxShadow: themeVars.shadow.modalShadow.card,
  transition: `background-color ${themeVars.duration.base} ${themeVars.easing.standard}`,
  selectors: {
    "&:hover": {
      backgroundColor: grayPalette[50],
    },
    "&:focus-visible": {
      outline: "none",
      boxShadow: themeVars.shadow.focus,
    },
  },
});

/* ─── body ─── */
export const body = style({
  padding: `18px ${themeVars.space[24]}`,
  overflowY: "auto",
  flex: 1,
  fontSize: themeVars.font.sizeMd,
  fontWeight: themeVars.font.weightRegular,
  color: semanticColorRoles.text.primary,
  lineHeight: 1.5,
});

/* ─── footer ─── */
export const footer = style({
  display: "flex",
  alignItems: "center",
  justifyContent: "flex-end",
  gap: 14,
  padding: `18px ${themeVars.space[24]} 21px`,
  borderTop: `1px solid ${semanticColorRoles.border.subtle}`,
  flexShrink: 0,
});
