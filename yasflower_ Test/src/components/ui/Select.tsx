"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type ChangeEvent,
  type KeyboardEvent,
} from "react";
import { AlertCircle, Check, ChevronDown } from "lucide-react";
import { cn } from "./cn";

export interface SelectOption {
  value: string;
  label: string;
  description?: string;
  disabled?: boolean;
}

export interface SelectProps {
  id?: string;
  name?: string;
  label?: string;
  optional?: boolean;
  hint?: string;
  error?: string;
  placeholder?: string;
  options: SelectOption[];
  value?: string;
  defaultValue?: string;
  disabled?: boolean;
  required?: boolean;
  "aria-label"?: string;
  className?: string;
  onValueChange?: (value: string) => void;
  /** Backwards-compatible change handler mirroring native `<select>`. */
  onChange?: (event: ChangeEvent<HTMLSelectElement>) => void;
}

/**
 * Branded cross-browser WAI-ARIA listbox dropdown styled strictly with
 * Yasflower_ tokens (never renders raw OS grey `<select>` popups).
 * Supports keyboard navigation, disabled options, upward auto-flip,
 * RTL alignment, and controlled/uncontrolled usage.
 */
export function Select({
  label,
  optional = false,
  hint,
  error,
  placeholder = "انتخاب کنید...",
  options,
  value,
  defaultValue = "",
  onValueChange,
  onChange,
  id,
  name,
  disabled = false,
  required = false,
  "aria-label": ariaLabel,
  className,
}: SelectProps) {
  const generatedId = useId();
  const selectId = id ?? generatedId;
  const labelId = `${selectId}-label`;
  const listboxId = `${selectId}-listbox`;
  const messageId = `${selectId}-message`;
  const hasMessage = Boolean(error || hint);

  const isControlled = value !== undefined;
  const [internalValue, setInternalValue] = useState(defaultValue);
  const currentValue = isControlled ? value : internalValue;

  const [open, setOpen] = useState(false);
  const [flipUp, setFlipUp] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const wrapperRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const optionRefs = useRef<Array<HTMLLIElement | null>>([]);

  const selectedOption = options.find((opt) => opt.value === currentValue);

  function findFirstEnabled(): number {
    return options.findIndex((o) => !o.disabled);
  }

  function findLastEnabled(): number {
    for (let i = options.length - 1; i >= 0; i -= 1) {
      if (!options[i]?.disabled) return i;
    }
    return -1;
  }

  function stepEnabled(from: number, dir: 1 | -1): number {
    if (options.length === 0) return -1;
    let idx = from;
    for (let i = 0; i < options.length; i += 1) {
      idx = (idx + dir + options.length) % options.length;
      if (!options[idx]?.disabled) return idx;
    }
    return -1;
  }

  function openMenu() {
    if (disabled) return;
    if (triggerRef.current) {
      const rect = triggerRef.current.getBoundingClientRect();
      const spaceBelow = window.innerHeight - rect.bottom;
      const spaceAbove = rect.top;
      setFlipUp(spaceBelow < 280 && spaceAbove > spaceBelow);
    }
    const selectedIdx = options.findIndex(
      (o) => o.value === currentValue && !o.disabled,
    );
    setActiveIndex(selectedIdx >= 0 ? selectedIdx : findFirstEnabled());
    setOpen(true);
  }

  function closeMenu(returnFocus = false) {
    setOpen(false);
    setActiveIndex(-1);
    if (returnFocus) {
      triggerRef.current?.focus();
    }
  }

  function commitSelection(option: SelectOption) {
    if (option.disabled) return;
    if (!isControlled) {
      setInternalValue(option.value);
    }
    onValueChange?.(option.value);
    if (onChange) {
      const syntheticEvent = {
        target: { value: option.value, name: name ?? "" },
        currentTarget: { value: option.value, name: name ?? "" },
      } as ChangeEvent<HTMLSelectElement>;
      onChange(syntheticEvent);
    }
    closeMenu(true);
  }

  // Outside click/tap dismiss
  useEffect(() => {
    if (!open) return;
    function handleOutside(e: PointerEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        closeMenu(false);
      }
    }
    document.addEventListener("pointerdown", handleOutside);
    return () => document.removeEventListener("pointerdown", handleOutside);
  }, [open]);

  // Keep active option visible inside scrollable menu on keyboard navigation
  useEffect(() => {
    if (!open || activeIndex < 0) return;
    optionRefs.current[activeIndex]?.scrollIntoView({ block: "nearest" });
  }, [open, activeIndex]);

  function handleKeyDown(e: KeyboardEvent<HTMLButtonElement>) {
    if (disabled) return;

    if (!open) {
      if (
        e.key === "Enter" ||
        e.key === " " ||
        e.key === "ArrowDown" ||
        e.key === "ArrowUp"
      ) {
        e.preventDefault();
        openMenu();
      }
      return;
    }

    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setActiveIndex((prev) => stepEnabled(prev < 0 ? -1 : prev, 1));
        break;
      case "ArrowUp":
        e.preventDefault();
        setActiveIndex((prev) => stepEnabled(prev < 0 ? 0 : prev, -1));
        break;
      case "Home":
        e.preventDefault();
        setActiveIndex(findFirstEnabled());
        break;
      case "End":
        e.preventDefault();
        setActiveIndex(findLastEnabled());
        break;
      case "Enter":
      case " ":
        e.preventDefault();
        if (activeIndex >= 0 && options[activeIndex]) {
          commitSelection(options[activeIndex]);
        }
        break;
      case "Escape":
        e.preventDefault();
        closeMenu(true);
        break;
      case "Tab":
        closeMenu(false);
        break;
      default:
        break;
    }
  }

  return (
    <div ref={wrapperRef} className="w-full space-y-1.5">
      {label ? (
        <label
          id={labelId}
          htmlFor={selectId}
          className="flex items-center gap-1.5 type-small font-medium text-text cursor-pointer"
          onClick={() => triggerRef.current?.focus()}
        >
          <span>{label}</span>
          {optional ? (
            <span className="type-caption text-text-3">(اختیاری)</span>
          ) : null}
        </label>
      ) : null}

      {name ? (
        <input type="hidden" name={name} value={currentValue} required={required} />
      ) : null}

      <div className="relative">
        <button
          ref={triggerRef}
          id={selectId}
          type="button"
          disabled={disabled}
          role="combobox"
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={listboxId}
          aria-label={!label ? ariaLabel : undefined}
          aria-labelledby={label ? `${labelId} ${selectId}` : undefined}
          aria-activedescendant={
            open && activeIndex >= 0 ? `${selectId}-opt-${activeIndex}` : undefined
          }
          aria-invalid={error ? true : undefined}
          aria-describedby={hasMessage ? messageId : undefined}
          onClick={() => {
            if (open) closeMenu(false);
            else openMenu();
          }}
          onKeyDown={handleKeyDown}
          className={cn(
            "h-12 w-full rounded-input border ps-4 pe-11 text-[16px] leading-normal text-start flex items-center transition-[border-color,box-shadow,background-color] duration-200 focus:outline-none",
            disabled
              ? "bg-surface-2 border-border text-text-3 cursor-not-allowed"
              : error
                ? cn(
                    "bg-bg border-danger text-text cursor-pointer",
                    open && "ring-[3px] ring-danger-bg",
                    "focus-visible:ring-[3px] focus-visible:ring-danger-bg",
                  )
                : cn(
                    "bg-bg text-text cursor-pointer",
                    open
                      ? "border-rose-600 ring-[3px] ring-rose-100"
                      : "border-border-strong hover:border-rose-300 focus-visible:border-rose-600 focus-visible:ring-[3px] focus-visible:ring-rose-100",
                  ),
            className,
          )}
        >
          <span
            className={cn(
              "truncate flex-1",
              selectedOption ? "text-text" : "text-text-3",
            )}
          >
            {selectedOption ? selectedOption.label : placeholder}
          </span>
        </button>

        <ChevronDown
          className={cn(
            "pointer-events-none absolute end-3.5 top-1/2 -translate-y-1/2 w-5 h-5 transition-transform duration-200",
            disabled ? "text-text-3" : open ? "text-rose-600 rotate-180" : "text-text-2",
          )}
          strokeWidth={1.75}
          aria-hidden="true"
        />

        {open ? (
          <ul
            id={listboxId}
            role="listbox"
            aria-labelledby={label ? labelId : undefined}
            className={cn(
              "absolute inset-x-0 z-40 rounded-card bg-bg border border-border shadow-2 p-1.5 max-h-[264px] overflow-y-auto overscroll-contain space-y-0.5",
              flipUp
                ? "bottom-full mb-2 popover-enter-up-anim"
                : "top-full mt-2 popover-enter-anim",
            )}
          >
            {options.map((opt, idx) => {
              const isSelected = opt.value === currentValue;
              const isActive = idx === activeIndex;
              return (
                <li
                  key={opt.value}
                  ref={(el) => {
                    optionRefs.current[idx] = el;
                  }}
                  id={`${selectId}-opt-${idx}`}
                  role="option"
                  aria-selected={isSelected}
                  aria-disabled={opt.disabled || undefined}
                  onMouseEnter={() => {
                    if (!opt.disabled) setActiveIndex(idx);
                  }}
                  onMouseDown={(e) => {
                    // Prevent button blur before selection commits
                    e.preventDefault();
                  }}
                  onClick={() => {
                    if (!opt.disabled) commitSelection(opt);
                  }}
                  className={cn(
                    "min-h-[44px] rounded-input px-3.5 py-2.5 flex items-center justify-between gap-2.5 transition-colors duration-150 select-none",
                    opt.disabled
                      ? "text-text-3 opacity-60 cursor-not-allowed"
                      : isSelected
                        ? "bg-rose-50 text-rose-700 font-bold cursor-pointer"
                        : isActive
                          ? "bg-surface text-text cursor-pointer"
                          : "text-text hover:bg-surface cursor-pointer",
                  )}
                >
                  <span className="min-w-0 flex-1 text-start">
                    <span className="block type-small leading-snug truncate">
                      {opt.label}
                    </span>
                    {opt.description ? (
                      <span className="block type-caption text-text-3 mt-0.5 truncate">
                        {opt.description}
                      </span>
                    ) : null}
                  </span>

                  {isSelected ? (
                    <Check
                      className="w-4 h-4 text-rose-600 shrink-0"
                      strokeWidth={2.25}
                      aria-hidden="true"
                    />
                  ) : null}
                </li>
              );
            })}
          </ul>
        ) : null}
      </div>

      {error ? (
        <p
          id={messageId}
          role="alert"
          className="flex items-start gap-1.5 type-caption text-danger"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" strokeWidth={1.75} aria-hidden="true" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={messageId} className="type-caption text-text-3">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
