import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "../../lib/cx";
import { visuallyHidden } from "../../styles/shared.css";
import { iconRegistry } from "../Icon";
import * as s from "./ProgressStep.css";

/** Figma Progress Step Status */
export type ProgressStepStatus = "completed" | "inProgress" | "scheduled";

export interface ProgressStepProps extends HTMLAttributes<HTMLDivElement> {
  /** 업무 단계 아이콘 (Figma Variant — 저장 · 배정 · 법무 검토 등) */
  icon: ReactNode;
  /** 단계 이름 */
  label: ReactNode;
  /** 상태 */
  status?: ProgressStepStatus;
}

const statusText: Record<ProgressStepStatus, string> = {
  completed: "완료",
  inProgress: "진행 중",
  scheduled: "예정",
};

/**
 * 업무 단계 하나 (Figma Feedback / Progress Step).
 */
export function ProgressStep({ icon, label, status = "scheduled", className, ...rest }: ProgressStepProps) {
  return (
    <div aria-current={status === "inProgress" ? "step" : undefined} className={cx(s.step, className)} {...rest}>
      <span className={s.iconBox({ status })} aria-hidden="true">
        <span className={s.icon}>{icon}</span>
      </span>
      <span className={s.label({ status })}>
        {label}
        <span className={visuallyHidden}> ({statusText[status]})</span>
      </span>
    </div>
  );
}

export interface ProgressStepperStep {
  key?: string;
  icon: ReactNode;
  label: ReactNode;
  status?: ProgressStepStatus;
}

export interface ProgressStepperProps extends HTMLAttributes<HTMLOListElement> {
  steps: ProgressStepperStep[];
}

const ArrowIcon = iconRegistry.chevronRight;

/**
 * 업무 단계 흐름 (Figma Stepper). 단계 사이에 화살표를 넣고, 자리가 모자라면 단계 단위로 줄을 바꿉니다.
 */
export function ProgressStepper({ steps, className, ...rest }: ProgressStepperProps) {
  const lastIndex = steps.length - 1;
  return (
    <ol className={cx(s.stepper, className)} {...rest}>
      {steps.map((step, index) => (
        <li key={step.key ?? index} className={s.stepperItem}>
          <ProgressStep icon={step.icon} label={step.label} status={step.status} />
          {index < lastIndex && <ArrowIcon className={s.arrow} width={20} height={20} />}
        </li>
      ))}
    </ol>
  );
}
