import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cx } from "../../lib/cx";
import * as s from "./IconButton.css";

/** Figma Icon Button Variant */
export type IconButtonVariant = "primary" | "neutral" | "subtle";
/** Figma Icon Button Size (26 · 32 · 38 · 40px) */
export type IconButtonSize = "xSmall" | "small" | "medium" | "large";

export interface IconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  /** 아이콘 */
  icon: ReactNode;
  /** 스크린리더용 이름 (글자가 없어 꼭 필요) */
  "aria-label": string;
  variant?: IconButtonVariant;
  size?: IconButtonSize;
}

/**
 * 아이콘만 있는 버튼 (Figma Icon Button).
 */
export function IconButton({ icon, variant = "subtle", size = "medium", className, ...rest }: IconButtonProps) {
  return (
    <button type="button" className={cx(s.root({ variant, size }), className)} {...rest}>
      <span className={s.icon({ size })} aria-hidden="true">
        {icon}
      </span>
    </button>
  );
}
