import { useLayoutEffect, useRef } from "react";
import type { ChangeEvent, ReactNode, TextareaHTMLAttributes } from "react";
import { cx } from "../../lib/cx";
import { useControllableState } from "../../lib/useControllableState";
import { Button } from "../Button";
import * as s from "./BottomInput.css";

export interface BottomInputProps
  extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "value" | "defaultValue" | "onChange" | "onSubmit"> {
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** 등록 버튼을 누를 때 */
  onSubmit?: (value: string) => void;
  /** 등록 버튼 글자 */
  submitLabel?: ReactNode;
  /** 위 도구 줄 (서식 버튼 등) */
  toolbar?: ReactNode;
  /** 입력 아래 첨부 파일 */
  attachments?: ReactNode;
  /** 왼쪽 아래 동작 버튼 */
  actions?: ReactNode;
}

/**
 * 화면 아래 글 입력 칸 (Figma Bottom Input). 질문 · 댓글을 쓰고 등록합니다. 글이 없으면 등록 버튼이 꺼집니다.
 */
export function BottomInput({
  value,
  defaultValue = "",
  onChange,
  onSubmit,
  submitLabel = "등록",
  toolbar,
  attachments,
  actions,
  disabled,
  className,
  ...rest
}: BottomInputProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [text, setText] = useControllableState({ value, defaultValue, onChange });

  /* 글 줄 수만큼 칸 높이를 맞춘다 — 등록 뒤 바깥에서 비워도 다시 줄어든다 */
  useLayoutEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
  }, [text]);

  const handleChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    setText(e.currentTarget.value);
  };

  const canSubmit = !disabled && text.trim().length > 0;

  return (
    <div className={cx(s.root, className)}>
      {toolbar && <div className={s.toolbar}>{toolbar}</div>}
      <textarea ref={textareaRef} className={s.textarea} rows={1} value={text} onChange={handleChange} disabled={disabled} {...rest} />
      {attachments && <div className={s.attachments}>{attachments}</div>}
      <div className={s.bottom}>
        <div className={s.actions}>{actions}</div>
        <Button disabled={!canSubmit} onClick={() => onSubmit?.(text)}>
          {submitLabel}
        </Button>
      </div>
    </div>
  );
}
