import type { HTMLAttributes, ReactNode, TableHTMLAttributes } from "react";
import { cx } from "../../lib/cx";
import { visuallyHidden } from "../../styles/shared.css";
import * as s from "./ComparisonTable.css";

/** 바뀐 내용 — 추가 · 삭제 (Figma Body Cell Added · Deleted) */
export type ComparisonChange = "added" | "deleted";

/** 접어 둔 줄 (Figma Accordion Cell) */
export interface ComparisonAccordionRow {
  type: "accordion";
  key?: string;
  /** 접힌 줄 수 */
  lines: number;
  /** 펼치기 글자 — 기본 "Expand N Lines..." */
  label?: ReactNode;
  onExpand?: () => void;
}

/** 조항 제목 줄 (Figma Title Cell) */
export interface ComparisonTitleRow {
  type: "title";
  key?: string;
  /** 줄 번호 (Figma Header Cell) */
  number: ReactNode;
  content: ReactNode;
}

/** 본문 줄 (Figma Body Cell) */
export interface ComparisonBodyRow {
  type: "body";
  key?: string;
  number: ReactNode;
  content: ReactNode;
  /** 추가 + · 삭제 - 표시 */
  change?: ComparisonChange;
  /** 굵게 강조 (Figma Variant=Highlight) */
  highlight?: boolean;
}

export type ComparisonTableRow = ComparisonAccordionRow | ComparisonTitleRow | ComparisonBodyRow;

export interface ComparisonTableProps extends TableHTMLAttributes<HTMLTableElement> {
  rows: ComparisonTableRow[];
}

const markerText: Record<ComparisonChange, { sign: string; label: string }> = {
  added: { sign: "+", label: "추가" },
  deleted: { sign: "-", label: "삭제" },
};

/**
 * 문서 비교 표 한쪽 (Figma Comparison Table). 원본 · 수정본을 나란히 두 개 놓아 씁니다.
 */
export function ComparisonTable({ rows, className, ...rest }: ComparisonTableProps) {
  return (
    <table className={cx(s.table, className)} {...rest}>
      <colgroup>
        <col className={s.colNumber} />
        <col className={s.colMarker} />
        <col />
      </colgroup>
      <tbody>
        {rows.map((row, index) => {
          const key = row.key ?? index;
          if (row.type === "accordion") {
            return (
              <tr key={key}>
                <td className={s.numberCell} />
                <td colSpan={2} className={s.accordionCell}>
                  <button type="button" className={s.accordionButton} onClick={row.onExpand}>
                    {row.label ?? `Expand ${row.lines} Lines...`}
                  </button>
                </td>
              </tr>
            );
          }
          const kind = row.type === "title" ? "title" : row.highlight ? "highlight" : "basic";
          const change = row.type === "body" ? row.change : undefined;
          return (
            <tr key={key}>
              <th scope="row" className={s.numberCell}>
                {row.number}
              </th>
              {change ? (
                <>
                  <td className={s.markerCell({ change })}>
                    <span aria-hidden="true">{markerText[change].sign}</span>
                    <span className={visuallyHidden}>{markerText[change].label}</span>
                  </td>
                  <td className={s.contentCell({ kind, withMarker: true })}>{row.content}</td>
                </>
              ) : (
                <td colSpan={2} className={s.contentCell({ kind })}>
                  {row.content}
                </td>
              )}
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

export interface ComparisonTableMarkProps extends HTMLAttributes<HTMLSpanElement> {
  change: ComparisonChange;
}

/**
 * 줄 안에서 바뀐 낱말 색 표시 — 추가 파랑 · 삭제 빨강.
 */
export function ComparisonTableMark({ change, className, ...rest }: ComparisonTableMarkProps) {
  return <span className={cx(s.mark({ change }), className)} {...rest} />;
}
