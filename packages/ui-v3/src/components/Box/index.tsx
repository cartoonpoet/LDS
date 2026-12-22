import type { CSSProperties, HTMLAttributes, ReactNode } from "react";
import { themeVars } from "@lds/tokens";
import { cx } from "../../lib/cx";
import * as s from "./Box.css";

/* ─── Types ─── */
export type BoxSpacing = keyof typeof themeVars.space;
export type BoxBackground = "page" | "canvas" | "subtle" | "raised";
export type BoxRadius = keyof typeof themeVars.radius;

export interface BoxProps extends HTMLAttributes<HTMLDivElement> {
  /** 사방 패딩 (Figma space/N 토큰: 0·2·4·6·8·12·16·20·24·32·40·48) */
  p?: BoxSpacing;
  /** 좌우 패딩 — p보다 우선 */
  px?: BoxSpacing;
  /** 상하 패딩 — p보다 우선 */
  py?: BoxSpacing;
  /** 배경 (surface 역할 토큰) */
  bg?: BoxBackground;
  /** 모서리 라운드 (Figma radius/N 토큰: 0·2·4·5·6·8·12·16) */
  radius?: BoxRadius;
  /** 1px border.subtle 테두리 */
  border?: boolean;
  children?: ReactNode;
}

/* ─── Component ─── */
export function Box({
  p,
  px,
  py,
  bg,
  radius,
  border,
  className,
  style,
  children,
  ...rest
}: BoxProps) {
  const tokenStyle: CSSProperties = {};
  if (p !== undefined) tokenStyle.padding = themeVars.space[p];
  if (px !== undefined) {
    tokenStyle.paddingLeft = themeVars.space[px];
    tokenStyle.paddingRight = themeVars.space[px];
  }
  if (py !== undefined) {
    tokenStyle.paddingTop = themeVars.space[py];
    tokenStyle.paddingBottom = themeVars.space[py];
  }
  if (radius !== undefined) tokenStyle.borderRadius = themeVars.radius[radius];

  return (
    <div
      className={cx(s.box({ bg, border }), className)}
      style={{ ...tokenStyle, ...style }}
      {...rest}
    >
      {children}
    </div>
  );
}
