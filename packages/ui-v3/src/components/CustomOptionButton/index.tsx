import { useId } from "react";
import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from "react";
import { cx } from "../../lib/cx";
import { useControllableState } from "../../lib/useControllableState";
import { FormLabel } from "../FormLabel";
import * as s from "./CustomOptionButton.css";

/** Figma Custom Option Button Type */
export type CustomOptionButtonVariant = "primary" | "secondary" | "transparent";

export interface CustomOptionButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** 색 (Figma Type) */
  variant?: CustomOptionButtonVariant;
  /** 선택됨 (Figma State=Active) */
  selected?: boolean;
  /** 앞 아이콘 (14px) */
  icon?: ReactNode;
  children?: ReactNode;
}

/**
 * 선택지 버튼 (Figma Custom Option Button). 보안 등급처럼 고른 값이 색으로 드러나야 할 때 씁니다.
 */
export function CustomOptionButton({
  variant = "primary",
  selected = false,
  icon,
  className,
  children,
  ...rest
}: CustomOptionButtonProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      className={cx(s.root({ variant, selected }), className)}
      {...rest}
    >
      {icon && (
        <span className={s.icon} aria-hidden="true">
          {icon}
        </span>
      )}
      {children}
    </button>
  );
}

export interface FormOptionButtonItem {
  value: string;
  label: ReactNode;
  icon?: ReactNode;
  variant?: CustomOptionButtonVariant;
  disabled?: boolean;
}

export interface FormOptionButtonGroupProps extends Omit<HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** 위 라벨 (Figma Form Label) */
  label?: ReactNode;
  /** 필수 표시 */
  required?: boolean;
  /** 라벨 도움말 */
  info?: ReactNode;
  items: FormOptionButtonItem[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
}

/**
 * 라벨 + 선택지 버튼 묶음 (Figma Form Option Button Group). 하나만 고릅니다.
 */
export function FormOptionButtonGroup({
  label,
  required,
  info,
  items,
  value,
  defaultValue,
  onChange,
  className,
  ...rest
}: FormOptionButtonGroupProps) {
  const labelId = useId();
  const [current, setCurrent] = useControllableState<string | undefined>({
    value,
    defaultValue,
    onChange: (next) => {
      if (next !== undefined) onChange?.(next);
    },
  });

  return (
    <div className={cx(s.group, className)} {...rest}>
      {label != null && (
        <FormLabel id={labelId} required={required} info={info}>
          {label}
        </FormLabel>
      )}
      <div role="radiogroup" aria-labelledby={label != null ? labelId : undefined} className={s.groupButtons}>
        {items.map((item) => {
          const checked = item.value === current;
          return (
            <CustomOptionButton
              key={item.value}
              role="radio"
              aria-checked={checked}
              aria-pressed={undefined}
              variant={item.variant}
              selected={checked}
              icon={item.icon}
              disabled={item.disabled}
              onClick={() => setCurrent(item.value)}
            >
              {item.label}
            </CustomOptionButton>
          );
        })}
      </div>
    </div>
  );
}
