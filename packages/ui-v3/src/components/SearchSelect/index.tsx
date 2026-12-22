import { useId, useRef, useState } from "react";
import type { ChangeEvent, InputHTMLAttributes, KeyboardEvent } from "react";
import { cx } from "../../lib/cx";
import { useControllableState } from "../../lib/useControllableState";
import { useDismissibleLayer } from "../../lib/useDismissibleLayer";
import { usePresence } from "../../lib/usePresence";
import * as panel from "../AutoComplete/AutoComplete.css";
import { iconRegistry } from "../Icon";
import * as s from "./SearchSelect.css";

export interface SearchSelectOption {
  value: string;
  label: string;
}

/** Figma Search Select Size */
export type SearchSelectSize = "small" | "medium" | "large";

export interface SearchSelectProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "size" | "value" | "defaultValue" | "onChange"> {
  options: SearchSelectOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string, option: SearchSelectOption) => void;
  /** 크기 (Figma Size) */
  size?: SearchSelectSize;
  /** 걸러진 항목이 없을 때 글자 */
  noResultText?: string;
}

const ChevronDown = iconRegistry.chevronDown;
const ChevronUp = iconRegistry.chevronUp;

/**
 * 검색해서 고르는 선택 칸 (Figma Search Select). 칸을 누르면 목록이 열리고, 바로 글자를 입력해 목록을 걸러 고릅니다.
 */
export function SearchSelect({
  options,
  value,
  defaultValue,
  onChange,
  size = "medium",
  placeholder = "검색해서 선택",
  noResultText = "검색 결과가 없습니다",
  disabled = false,
  className,
  onFocus,
  onBlur,
  onKeyDown,
  ...rest
}: SearchSelectProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listId = useId();
  const [current, setCurrent] = useControllableState<string | undefined>({ value, defaultValue });
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [highlight, setHighlight] = useState(-1);

  const selected = options.find((o) => o.value === current);
  const keyword = query.trim().toLowerCase();
  const filtered = keyword ? options.filter((o) => o.label.toLowerCase().includes(keyword)) : options;

  const close = () => {
    setOpen(false);
    setQuery("");
    setHighlight(-1);
  };

  useDismissibleLayer({ enabled: open, ref: wrapperRef, closeOnEscape: false, onDismiss: close });

  const choose = (option: SearchSelectOption) => {
    setCurrent(option.value);
    onChange?.(option.value, option);
    close();
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
    setOpen(true);
    setHighlight(-1);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    onKeyDown?.(e);
    if (e.defaultPrevented) return;
    if (!open) {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        setOpen(true);
      }
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlight((prev) => (prev < filtered.length - 1 ? prev + 1 : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlight((prev) => (prev > 0 ? prev - 1 : filtered.length - 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      const option = filtered[highlight];
      if (option) choose(option);
    } else if (e.key === "Escape") {
      close();
    }
  };

  const { mounted } = usePresence(open, panel.EXIT_MS);
  const Chevron = open ? ChevronUp : ChevronDown;

  return (
    <div ref={wrapperRef} className={cx(panel.wrapper, className)}>
      <div
        className={s.trigger({ size, open, disabled })}
        onClick={() => {
          if (disabled) return;
          inputRef.current?.focus();
          setOpen(true);
        }}
      >
        <input
          {...rest}
          ref={inputRef}
          className={s.input({ size })}
          value={open ? query : (selected?.label ?? "")}
          placeholder={open && selected ? selected.label : placeholder}
          onChange={handleChange}
          onFocus={(e) => {
            onFocus?.(e);
            setOpen(true);
          }}
          onKeyDown={handleKeyDown}
          onBlur={(e) => {
            onBlur?.(e);
            close();
          }}
          disabled={disabled}
          role="combobox"
          aria-expanded={open}
          aria-controls={listId}
          aria-activedescendant={open && highlight >= 0 ? `${listId}-${highlight}` : undefined}
          aria-autocomplete="list"
          autoComplete="off"
        />
        <span className={s.chevron} aria-hidden="true">
          <Chevron width={18} height={18} />
        </span>
      </div>

      {mounted && (
        <ul id={listId} className={panel.panel({ closing: !open })} role="listbox">
          {filtered.length > 0 ? (
            filtered.map((option, index) => (
              <li
                key={option.value}
                id={`${listId}-${index}`}
                role="option"
                aria-selected={option.value === current}
                className={panel.option({ highlighted: index === highlight })}
                onMouseEnter={() => setHighlight(index)}
                onMouseDown={(e) => {
                  e.preventDefault();
                  choose(option);
                }}
              >
                {option.label}
              </li>
            ))
          ) : (
            <li className={panel.noResult}>{noResultText}</li>
          )}
        </ul>
      )}
    </div>
  );
}
