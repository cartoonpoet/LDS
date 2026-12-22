import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "../../lib/cx";
import * as s from "./EmptyState.css";

/* ─── Types ─── */
export type EmptyStateSize = "medium" | "small";

export interface EmptyStateProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  /** 크기 (Figma Size: Medium / Small) */
  size?: EmptyStateSize;
  /** 상단 아이콘 — 원형 배경 안에 Medium 40px · Small 28px로 표시 */
  icon?: ReactNode;
  /** 제목 */
  title: ReactNode;
  /** 보조 설명 */
  description?: ReactNode;
  /** 하단 액션 (Button 등) */
  action?: ReactNode;
}

/* ─── Component ─── */
export function EmptyState({
  size = "medium",
  icon,
  title,
  description,
  action,
  className,
  ...rest
}: EmptyStateProps) {
  return (
    <div className={cx(s.root({ size }), className)} {...rest}>
      {icon ? <div aria-hidden="true" className={s.icon({ size })}>{icon}</div> : null}
      <div className={s.title({ size })}>{title}</div>
      {description ? <div className={s.description}>{description}</div> : null}
      {action ? <div className={s.action({ size })}>{action}</div> : null}
    </div>
  );
}
