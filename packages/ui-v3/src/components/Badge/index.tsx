import { useState } from "react";
import type { ButtonHTMLAttributes, HTMLAttributes, MouseEventHandler, PropsWithChildren, ReactNode } from "react";
import { defaultDurationTokens } from "@lds/tokens";
import * as styles from "./Badge.css";

const EXIT_MS = parseInt(defaultDurationTokens.base, 10);

/** Figma Fill Badge · Soft Badge · Outline Badge */
export type BadgeVariant = "fill" | "soft" | "outline";
/** Figma Shape (Angled 4px · Rounded 알약) */
export type BadgeShape = "angled" | "rounded";
export type BadgeSize = "medium" | "small";

export type BadgeProps = PropsWithChildren<
  HTMLAttributes<HTMLSpanElement> & {
    variant?: BadgeVariant;
    shape?: BadgeShape;
    size?: BadgeSize;
    leadingIcon?: ReactNode;
    dismissible?: boolean;
    onDismiss?: ButtonHTMLAttributes<HTMLButtonElement>["onClick"];
    /** Figma Icon Badge — 정사각형 안에 아이콘 또는 글자 하나 */
    iconOnly?: boolean;
    "aria-label"?: string;
  }
>;

const CloseIcon = () => (
  <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M12 4 4 12M4 4l8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

export function Badge({
  "aria-label": ariaLabel,
  children,
  className,
  dismissible = false,
  iconOnly = false,
  leadingIcon,
  onDismiss,
  variant = "fill",
  shape = "angled",
  size = "medium",
  ...props
}: BadgeProps) {
  const composedClassName = [styles.badge({ iconOnly, variant, shape, size }), className].filter(Boolean).join(" ");
  const [dismissing, setDismissing] = useState(false);

  const handleDismissClick: MouseEventHandler<HTMLButtonElement> = (e) => {
    setDismissing(true);
    setTimeout(() => onDismiss?.(e), EXIT_MS);
  };

  /* 아이콘 배지: 아이콘이 있으면 아이콘, 없으면 글자 하나 (Figma Icon Badge Text) */
  const iconOnlyContent = leadingIcon ? <span className={styles.icon({ size, iconOnly: true })}>{leadingIcon}</span> : children;

  return (
    <span className={styles.dismissOuter({ dismissing })}>
      <span className={styles.dismissInner}>
        <span aria-label={ariaLabel} className={composedClassName} {...props}>
          {iconOnly ? iconOnlyContent : null}
          {!iconOnly && leadingIcon ? <span className={styles.icon({ size })}>{leadingIcon}</span> : null}
          {!iconOnly ? children : null}
          {dismissible && !iconOnly ? (
            <button
              aria-label="Remove badge"
              className={styles.dismissButton}
              onClick={handleDismissClick}
              type="button"
            >
              <CloseIcon />
            </button>
          ) : null}
        </span>
      </span>
    </span>
  );
}
