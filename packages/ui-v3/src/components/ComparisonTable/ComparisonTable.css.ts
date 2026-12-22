import { style } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import { opacityPalette, semanticColorRoles, textStyles, themeVars } from "@lds/tokens";

/* Figma Comparison Table 칸: Header Cell(Number) · Title Cell · Body Cell(Basic · Highlight · Added · Deleted) · Accordion Cell */
const rowBorder = `1px solid ${semanticColorRoles.border.default}`;

export const table = style({
  width: "100%",
  tableLayout: "fixed",
  borderCollapse: "collapse",
});

export const colNumber = style({ width: 54 });
export const colMarker = style({ width: 24 });

export const numberCell = style({
  ...textStyles.table.header,
  boxSizing: "border-box",
  padding: "9px 10px",
  textAlign: "right",
  verticalAlign: "top",
  color: semanticColorRoles.text.placeholder,
  backgroundColor: semanticColorRoles.surface.page,
  borderBottom: rowBorder,
});

export const contentCell = recipe({
  base: {
    ...textStyles.compare.paragraph,
    boxSizing: "border-box",
    padding: "5px 7.5px 5px 21px",
    textAlign: "left",
    verticalAlign: "top",
    color: semanticColorRoles.text.bodyText,
    borderBottom: rowBorder,
    overflowWrap: "anywhere",
  },
  variants: {
    kind: {
      basic: {},
      highlight: { ...textStyles.compare.paragraphSemiBold },
      title: { ...textStyles.compare.paragraphBold, color: semanticColorRoles.text.heading },
    },
    withMarker: {
      true: { paddingLeft: "7.5px" },
      false: {},
    },
  },
  defaultVariants: { kind: "basic", withMarker: false },
});

export const markerCell = recipe({
  base: {
    ...textStyles.compare.paragraph,
    boxSizing: "border-box",
    padding: "5px 0",
    textAlign: "center",
    verticalAlign: "top",
    borderBottom: rowBorder,
  },
  variants: {
    change: {
      added: { color: semanticColorRoles.action.primary.default },
      deleted: { color: themeVars.color.accentDanger },
    },
  },
});

export const accordionCell = style({
  boxSizing: "border-box",
  padding: "10px 21px",
  backgroundColor: opacityPalette.light,
  borderBottom: rowBorder,
});

export const accordionButton = style({
  ...textStyles.compare.paragraphUnderline,
  padding: 0,
  border: "none",
  background: "none",
  color: semanticColorRoles.text.placeholder,
  textDecoration: "underline",
  cursor: "pointer",
  selectors: {
    "&:focus-visible": { outline: "none", boxShadow: themeVars.shadow.focus },
  },
});

/* 바뀐 낱말 — 추가 Primary · 삭제 Danger */
export const mark = recipe({
  variants: {
    change: {
      added: { color: semanticColorRoles.action.primary.default },
      deleted: { color: themeVars.color.accentDanger },
    },
  },
});
