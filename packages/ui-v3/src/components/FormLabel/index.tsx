import type { LabelHTMLAttributes, ReactNode } from "react";
import { cx } from "../../lib/cx";
import { visuallyHidden } from "../../styles/shared.css";
import { iconRegistry } from "../Icon";
import { Tooltip } from "../Tooltip";
import * as s from "./FormLabel.css";

export interface FormLabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
  /** 필수 표시 (Figma State=Mandatory) */
  required?: boolean;
  /** 도움말 — 주면 라벨 오른쪽 info 아이콘에 툴팁으로 보여 줌 (Figma Info icon) */
  info?: ReactNode;
  children: ReactNode;
}

const InfoIcon = iconRegistry.info;

/**
 * 입력 칸 위 라벨 (Figma Form Label).
 */
export function FormLabel({ required = false, info, className, children, ...rest }: FormLabelProps) {
  return (
    <span className={cx(s.root, className)}>
      <label className={s.label} {...rest}>
        {children}
        {required && <span className={visuallyHidden}> (필수)</span>}
      </label>
      {required && <span className={s.requiredDot} aria-hidden="true" />}
      {info != null && (
        <Tooltip content={info}>
          <span className={s.info} tabIndex={0} role="img" aria-label="도움말">
            <InfoIcon width={14} height={14} />
          </span>
        </Tooltip>
      )}
    </span>
  );
}
