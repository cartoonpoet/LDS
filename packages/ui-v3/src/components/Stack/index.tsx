import type { HTMLAttributes, ReactNode } from "react";
import { themeVars } from "@lds/tokens";
import { cx } from "../../lib/cx";
import * as s from "./Stack.css";

/* ─── Types ─── */
export type StackGap = keyof typeof themeVars.space;
export type StackAlign = "start" | "center" | "end" | "stretch";
export type StackJustify = "start" | "center" | "end" | "between";

export interface HStackProps extends HTMLAttributes<HTMLDivElement> {
  /** 자식 간격 (Figma space/N 토큰: 0·2·4·6·8·12·16·20·24·32·40·48) */
  gap?: StackGap;
  /** 교차축 정렬 (alignItems) */
  align?: StackAlign;
  /** 주축 정렬 (justifyContent) */
  justify?: StackJustify;
  children?: ReactNode;
}

export type VStackProps = HStackProps;

/* ─── Components ─── */
export function HStack({
  gap,
  align,
  justify,
  className,
  style,
  children,
  ...rest
}: HStackProps) {
  return (
    <div
      className={cx(s.stack({ direction: "row", align, justify }), className)}
      style={gap !== undefined ? { gap: themeVars.space[gap], ...style } : style}
      {...rest}
    >
      {children}
    </div>
  );
}

export function VStack({
  gap,
  align,
  justify,
  className,
  style,
  children,
  ...rest
}: VStackProps) {
  return (
    <div
      className={cx(s.stack({ direction: "column", align, justify }), className)}
      style={gap !== undefined ? { gap: themeVars.space[gap], ...style } : style}
      {...rest}
    >
      {children}
    </div>
  );
}
