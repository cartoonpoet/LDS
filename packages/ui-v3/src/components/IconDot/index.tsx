import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "../../lib/cx";
import * as s from "./IconDot.css";

/** Figma Icon Dot Size (아이콘 크기) */
export type IconDotSize = 16 | 20 | 24 | 32 | 40 | 48;

export interface IconDotProps extends HTMLAttributes<HTMLSpanElement> {
  /** 아이콘 */
  icon: ReactNode;
  /** 아이콘 크기 */
  size?: IconDotSize;
  /** 새 소식 점 표시 (Figma Show dot) */
  dot?: boolean;
}

/**
 * 아이콘 오른쪽 위에 새 소식 빨간 점을 보여 주는 부품 (Figma Icon Dot).
 * 점은 그림이라 읽히지 않으니, 새 소식이 있다는 걸 버튼 이름 등으로 알려 주세요.
 */
export function IconDot({ icon, size = 24, dot = true, className, ...rest }: IconDotProps) {
  return (
    <span className={cx(s.root({ size }), className)} {...rest}>
      {icon}
      {dot && <span className={s.dot({ size })} aria-hidden="true" />}
    </span>
  );
}
