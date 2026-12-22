import type { HTMLAttributes } from "react";
import { cx } from "../../lib/cx";
import * as s from "./Pagination.css";

/* ─── Types ─── */
/** Figma Pagination Type (Count는 totalCount로 켭니다) */
export type PaginationType = "basic" | "numbers" | "iconAndText" | "icons" | "onlyIcons";
export type PaginationSize = "small" | "medium" | "large";

export interface PaginationProps extends HTMLAttributes<HTMLElement> {
  /** 현재 페이지 (1-based) */
  page: number;
  /** 전체 페이지 수 */
  totalPages: number;
  /** 페이지 변경 핸들러 */
  onPageChange: (page: number) => void;
  /** 표시할 페이지 번호 수 */
  visiblePages?: number;
  /** 전체 건수 (설정 시 Figma Count 타입: 왼쪽 "총 N건") */
  totalCount?: number;
  /** 모양 (Figma Type) */
  type?: PaginationType;
  /** 크기 (기본값은 Figma 타입별 크기: basic·icons small, 나머지 medium) */
  size?: PaginationSize;
  /** iconAndText 이전 글자 (Figma Previous label) */
  previousLabel?: string;
  /** iconAndText 다음 글자 (Figma Next label) */
  nextLabel?: string;
}

const DEFAULT_SIZE: Record<PaginationType, PaginationSize> = {
  basic: "small",
  icons: "small",
  numbers: "medium",
  iconAndText: "medium",
  onlyIcons: "medium",
};

const ICON_SIZE: Record<PaginationSize, number> = { small: 16, medium: 18, large: 20 };

/* ─── Icons ─── */
const ChevronLeftIcon = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M10 12 6 8l4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ChevronRightIcon = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* ─── Page range calculation ─── */
function getPageRange(page: number, totalPages: number, visible: number): number[] {
  const half = Math.floor(visible / 2);
  let start = Math.max(1, page - half);
  let end = start + visible - 1;

  if (end > totalPages) {
    end = totalPages;
    start = Math.max(1, end - visible + 1);
  }

  const pages: number[] = [];
  for (let i = start; i <= end; i++) {
    pages.push(i);
  }
  return pages;
}

/* ─── TotalCount sub-component ─── */
export function PaginationCount({
  totalCount,
  className,
}: {
  totalCount: number;
  className?: string;
}) {
  return (
    <span className={cx(s.totalCount, className)}>
      총
      <span className={s.totalCountNumber}>
        {totalCount.toLocaleString()}
      </span>
      건
    </span>
  );
}

/* ─── Main Component ─── */
export function Pagination({
  page,
  totalPages,
  onPageChange,
  visiblePages = 7,
  totalCount,
  type = "basic",
  size,
  previousLabel = "Prev",
  nextLabel = "Next",
  className,
  ...rest
}: PaginationProps) {
  const pages = getPageRange(page, totalPages, visiblePages);
  const resolvedSize = size ?? DEFAULT_SIZE[type];
  const iconSize = ICON_SIZE[resolvedSize];
  const isFirst = page <= 1;
  const isLast = page >= totalPages;
  const outsideArrows = type === "basic" || type === "icons";
  const insideArrows = type === "onlyIcons" || type === "iconAndText";
  const withText = type === "iconAndText";

  const pageButtons = pages.map((p) => (
    <button
      key={p}
      type="button"
      className={s.pageButton({ size: resolvedSize, active: p === page })}
      onClick={() => onPageChange(p)}
      aria-current={p === page ? "page" : undefined}
    >
      {p}
    </button>
  ));

  const prevInside = (
    <button
      type="button"
      className={s.inlineArrow({ size: resolvedSize })}
      disabled={isFirst}
      onClick={() => onPageChange(page - 1)}
      aria-label="이전 페이지"
    >
      <ChevronLeftIcon size={iconSize} />
      {withText && previousLabel}
    </button>
  );

  const nextInside = (
    <button
      type="button"
      className={s.inlineArrow({ size: resolvedSize })}
      disabled={isLast}
      onClick={() => onPageChange(page + 1)}
      aria-label="다음 페이지"
    >
      {withText && nextLabel}
      <ChevronRightIcon size={iconSize} />
    </button>
  );

  const track = (
    <div className={s.numbersTrack({ type, size: resolvedSize })}>
      {insideArrows && prevInside}
      {pageButtons}
      {insideArrows && nextInside}
    </div>
  );

  return (
    <nav
      aria-label="페이지 네비게이션"
      className={cx(s.root({ withCount: totalCount != null }), className)}
      {...rest}
    >
      {totalCount != null && <PaginationCount totalCount={totalCount} />}

      <div className={s.pager({ size: resolvedSize })}>
        {outsideArrows && (
          <button
            type="button"
            className={s.arrowButton({ size: resolvedSize })}
            disabled={isFirst}
            onClick={() => onPageChange(page - 1)}
            aria-label="이전 페이지"
          >
            <ChevronLeftIcon size={iconSize} />
          </button>
        )}

        {track}

        {outsideArrows && (
          <button
            type="button"
            className={s.arrowButton({ size: resolvedSize })}
            disabled={isLast}
            onClick={() => onPageChange(page + 1)}
            aria-label="다음 페이지"
          >
            <ChevronRightIcon size={iconSize} />
          </button>
        )}
      </div>
    </nav>
  );
}
