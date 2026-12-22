import type { ReactNode, MouseEventHandler } from "react";
import { cx } from "../../lib/cx";
import * as s from "./Tabs.css";

/* ─── Types ─── */
export type TabsSize = "large" | "medium";
/** Figma Tabs Type — Badge·Action은 badge·action prop으로 표현 */
export type TabsType = "basic" | "line";

export interface TabItem {
  /** 고유 식별 값 */
  value: string;
  /** 탭 텍스트 */
  label: string;
  /** 뱃지 카운트 (Basic: Badge, Line: Count 글자) */
  badge?: number;
}

export interface TabsProps {
  /** 탭 목록 */
  items: TabItem[];
  /** 현재 활성화된 값 */
  value?: string;
  /** 값 변경 핸들러 */
  onChange?: (value: string) => void;
  /** 모양 (Figma Type: Basic / Line) */
  type?: TabsType;
  /** 크기 (Basic 전용) */
  size?: TabsSize;
  /** 액션 버튼 (예: "Add Tab") */
  action?: {
    label: string;
    icon?: ReactNode;
    onClick?: MouseEventHandler<HTMLButtonElement>;
  };
  /** 추가 className */
  className?: string;
}

/* ─── Component ─── */
export function Tabs({
  items,
  value,
  onChange,
  type = "basic",
  size = "large",
  action: actionProp,
  className,
}: TabsProps) {
  const activeIndex = items.findIndex((item) => item.value === value);

  return (
    <div className={cx(s.root, className)}>
      <div className={s.tabRow}>
        <div className={s.tabList({ type })} role="tablist">
          {type === "basic" && activeIndex !== -1 && (
            <div
              className={s.slidingPill({ size })}
              style={{
                width: `calc((100% - ${s.BASIC_GAP * (items.length - 1)}px) / ${items.length})`,
                transform: `translateX(calc(${activeIndex} * (100% + ${s.BASIC_GAP}px)))`,
              }}
              aria-hidden="true"
            />
          )}
          {items.map((item) => {
            const isActive = item.value === value;
            return (
              <button
                key={item.value}
                type="button"
                role="tab"
                className={s.tabItem({ type, active: isActive, size })}
                aria-selected={isActive}
                tabIndex={isActive ? 0 : -1}
                onClick={() => onChange?.(item.value)}
              >
                {item.label}
                {item.badge != null && type === "line" && (
                  <span className={s.lineCount}>{item.badge}</span>
                )}
                {item.badge != null && type === "basic" && (
                  <span className={s.badge({ size })}>{item.badge}</span>
                )}
              </button>
            );
          })}
        </div>

        {actionProp && (
          <button
            type="button"
            className={s.actionButton}
            onClick={actionProp.onClick}
          >
            {actionProp.icon && (
              <span className={s.actionIcon}>{actionProp.icon}</span>
            )}
            {actionProp.label}
          </button>
        )}
      </div>

      <div className={s.indicator({ type })} />
    </div>
  );
}
