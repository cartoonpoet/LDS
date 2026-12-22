import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cx } from "../../lib/cx";
import * as s from "./Button.css";

/* ─── Types ─── */
/** Figma Variant (Primary · Neutral · Subtle · Outline · Primary Outline) */
export type ButtonVariant = "primary" | "neutral" | "subtle" | "outline" | "primaryOutline";
export type ButtonSize = "small" | "medium" | "large";

/* color는 예전 색 prop과 헷갈리지 않게 막는다 (0.2.0부터 variant · danger) */
export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "color"> {
  /** 모양 (Figma Variant) */
  variant?: ButtonVariant;
  /** Figma Button Danger — primary · subtle에 적용 */
  danger?: boolean;
  /** 크기 (32 · 38 · 40px) */
  size?: ButtonSize;
  /** 앞 아이콘 (Figma Icon Start) */
  iconStart?: ReactNode;
  /** 뒤 아이콘 (Figma Icon End) */
  iconEnd?: ReactNode;
  /** 버튼 텍스트 */
  children?: ReactNode;
}

/* ─── Component ─── */
export function Button({
  variant = "primary",
  danger = false,
  size = "medium",
  iconStart,
  iconEnd,
  className,
  children,
  ...rest
}: ButtonProps) {
  return (
    <button type="button" className={cx(s.root({ variant, danger, size }), className)} {...rest}>
      {iconStart && <span className={s.iconSlot}>{iconStart}</span>}
      {children}
      {iconEnd && <span className={s.iconSlot}>{iconEnd}</span>}
    </button>
  );
}
