import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "../../lib/cx";
import { visuallyHidden } from "../../styles/shared.css";
import { iconRegistry } from "../Icon";
import { Tooltip } from "../Tooltip";
import * as s from "./FormTable.css";

export type FormTableProps = HTMLAttributes<HTMLDivElement>;

/**
 * 표 형식 입력 영역 (Figma Form Table). `FormTableRow`를 쌓아 씁니다.
 */
export function FormTable({ className, ...rest }: FormTableProps) {
  return <div className={cx(s.table, className)} {...rest} />;
}

export interface FormTableRowProps extends HTMLAttributes<HTMLDivElement> {
  /** 왼쪽 라벨 */
  label: ReactNode;
  /** 라벨과 연결할 입력 칸 id */
  htmlFor?: string;
  /** 필수 * (Figma Mandatory) */
  required?: boolean;
  /** 도움말 툴팁 (Figma Info icon) */
  info?: ReactNode;
  /** 값 — 글자 · Input · Textarea · Switch 등 (Figma Value Type) */
  children?: ReactNode;
}

const InfoIcon = iconRegistry.info;

/**
 * 표 형식 입력 행 (Figma Form Table / Row).
 */
export function FormTableRow({ label, htmlFor, required = false, info, className, children, ...rest }: FormTableRowProps) {
  return (
    <div className={cx(s.row, className)} {...rest}>
      <div className={s.labelCell}>
        <label className={s.label} htmlFor={htmlFor}>
          {label}
          {required && <span className={visuallyHidden}> (필수)</span>}
        </label>
        {required && (
          <span className={s.required} aria-hidden="true">
            *
          </span>
        )}
        {info != null && (
          <Tooltip content={info}>
            <span className={s.info} tabIndex={0} role="img" aria-label="도움말">
              <InfoIcon width={14} height={14} />
            </span>
          </Tooltip>
        )}
      </div>
      <div className={s.valueCell}>{children}</div>
    </div>
  );
}
