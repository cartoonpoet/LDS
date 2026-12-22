import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from "react";
import { cx } from "../../lib/cx";
import { iconRegistry } from "../Icon";
import * as s from "./ListDetail.css";

export interface ListDetailItemProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "title"> {
  /** 이름 (Figma Title) */
  title: ReactNode;
  /** 영문명 · 코드 — 넘치면 말줄임 (Figma Meta) */
  meta?: ReactNode;
  /** 앞 경고 아이콘 (Figma Show warning) */
  warning?: boolean;
  /** 오른쪽 배지 (Figma Show badge) */
  badge?: ReactNode;
  /** 고른 항목 (Figma State=Selected) */
  selected?: boolean;
}

const WarningIcon = iconRegistry.alertTriangle;

/**
 * 목록 + 상세의 왼쪽 목록 항목 (Figma List Detail / Item).
 */
export function ListDetailItem({ title, meta, warning = false, badge, selected = false, className, ...rest }: ListDetailItemProps) {
  return (
    <button
      type="button"
      aria-current={selected ? "true" : undefined}
      className={cx(s.item({ selected }), className)}
      {...rest}
    >
      {warning && (
        <span className={s.itemWarning} role="img" aria-label="경고">
          <WarningIcon />
        </span>
      )}
      <span className={s.itemText}>
        <span className={s.itemTitle({ selected })}>{title}</span>
        {meta != null && <span className={s.itemMeta}>{meta}</span>}
      </span>
      {badge != null && <span className={s.itemBadge}>{badge}</span>}
    </button>
  );
}

export interface ListDetailProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  /** 목록 제목 (Heading H4) */
  title: ReactNode;
  /** 개수 (Figma Show count) */
  count?: ReactNode;
  /** 제목 오른쪽 동작 버튼 (Figma Show action) */
  action?: ReactNode;
  /** 목록 위 검색 칸 (Figma Show search) */
  search?: ReactNode;
  /** 목록 — ListDetailItem들 */
  list: ReactNode;
  /** 오른쪽 상세 */
  detail?: ReactNode;
}

/**
 * 목록 + 상세 (Figma List Detail). 왼쪽 300 목록 카드, 오른쪽 상세 카드. 세로로 채우려면 높이를 주세요.
 */
export function ListDetail({ title, count, action, search, list, detail, className, ...rest }: ListDetailProps) {
  return (
    <div className={cx(s.root, className)} {...rest}>
      <section className={s.panel}>
        <div className={s.head}>
          <h4 className={s.title}>{title}</h4>
          {count != null && <span className={s.count}>{count}</span>}
          {action != null && <span className={s.headAction}>{action}</span>}
        </div>
        <div className={s.card}>
          {search}
          <div className={s.list}>{list}</div>
        </div>
      </section>
      {detail != null && <div className={s.detail}>{detail}</div>}
    </div>
  );
}
