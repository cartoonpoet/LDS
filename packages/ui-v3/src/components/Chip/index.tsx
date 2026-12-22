import { useState } from "react";
import type { ButtonHTMLAttributes, HTMLAttributes, MouseEventHandler, PropsWithChildren, ReactNode } from "react";
import { defaultDurationTokens } from "@lds/tokens";
import * as styles from "./Chip.css";

const EXIT_MS = parseInt(defaultDurationTokens.base, 10);

/** Figma Style (Chip: Outline · Fill / Option Chip: Outline · Soft · Fill) */
export type ChipVariant = "outline" | "soft" | "fill";
/** Figma Type (Rounded · Angled) */
export type ChipShape = "rounded" | "angled";

export type ChipProps = PropsWithChildren<
  HTMLAttributes<HTMLSpanElement> & {
    variant?: ChipVariant;
    shape?: ChipShape;
    /** Figma State Active (Option Chip은 Checked) */
    selected?: boolean;
    /** Figma Option Chip — 선택 시 체크 아이콘 */
    checkable?: boolean;
    dismissible?: boolean;
    onDismiss?: ButtonHTMLAttributes<HTMLButtonElement>["onClick"];
    leadingIcon?: ReactNode;
  }
>;

const CheckIcon = () => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M13 4.5 6.5 11 3 7.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const CloseIcon = () => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M12 4 4 12M4 4l8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

export function Chip({
  checkable = false,
  children,
  className,
  dismissible = false,
  leadingIcon,
  onDismiss,
  selected = false,
  variant = "outline",
  shape = "rounded",
  ...props
}: ChipProps) {
  const showCheck = checkable && selected;
  const leadingNode = showCheck ? <CheckIcon /> : checkable ? null : leadingIcon;
  const composedClassName = [
    styles.chip({ variant, shape, checkable, selected, hasLeading: Boolean(leadingNode) && !checkable, hasTrailing: dismissible }),
    className,
  ]
    .filter(Boolean)
    .join(" ");
  const [dismissing, setDismissing] = useState(false);

  const handleDismissClick: MouseEventHandler<HTMLButtonElement> = (e) => {
    setDismissing(true);
    setTimeout(() => onDismiss?.(e), EXIT_MS);
  };

  return (
    <span className={styles.dismissOuter({ dismissing })}>
      <span className={styles.dismissInner}>
        <span className={composedClassName} {...props}>
          {leadingNode ? <span className={styles.leading}>{leadingNode}</span> : null}
          <span>{children}</span>
          {dismissible ? (
            <button aria-label="Remove chip" className={styles.dismissButton} onClick={handleDismissClick} type="button">
              <CloseIcon />
            </button>
          ) : null}
        </span>
      </span>
    </span>
  );
}
