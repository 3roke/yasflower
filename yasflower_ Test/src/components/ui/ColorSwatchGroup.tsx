"use client";

import { useId } from "react";
import { cn } from "./cn";

export interface ColorSwatchOption {
  id: string;
  name: string;
  hex: string;
  available: boolean;
  /** Optional short status note such as «محدود» (uses warning token styling). */
  note?: string;
}

export interface ColorSwatchGroupProps {
  label?: string;
  options: ColorSwatchOption[];
  value: string | null;
  onChange: (id: string) => void;
  className?: string;
}

/**
 * Accessible colour selector: 32px swatch inside >=48px optically balanced pill,
 * colour name ALWAYS visible, crisp dual-stroke diagonal slash on unavailable colours.
 */
export function ColorSwatchGroup({
  label,
  options,
  value,
  onChange,
  className,
}: ColorSwatchGroupProps) {
  const groupId = useId();

  return (
    <div
      role="radiogroup"
      aria-labelledby={label ? groupId : undefined}
      className={cn("w-full space-y-2.5", className)}
    >
      {label ? (
        <p id={groupId} className="type-small font-bold text-text">
          {label}
        </p>
      ) : null}

      <div className="flex flex-wrap gap-2">
        {options.map((opt) => {
          const isSelected = value === opt.id;
          const hasSubLabel = !opt.available || Boolean(opt.note);

          return (
            <button
              key={opt.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              disabled={!opt.available}
              onClick={() => onChange(opt.id)}
              className={cn(
                "inline-flex min-h-[48px] items-center gap-2.5 rounded-pill border ps-1.5 pe-3.5 py-1.5 transition-[border-color,background-color,transform] duration-200",
                !opt.available
                  ? "bg-surface border-dashed border-border-strong text-text-3 cursor-not-allowed"
                  : isSelected
                    ? "bg-rose-50 border-rose-600 text-text font-bold cursor-pointer"
                    : "bg-bg border-border text-text hover:border-border-strong active:scale-[0.98] cursor-pointer",
              )}
            >
              <span
                className={cn(
                  "relative w-8 h-8 rounded-pill border border-border-strong shrink-0 overflow-hidden",
                  isSelected && opt.available && "ring-2 ring-rose-600 ring-offset-2",
                  !opt.available && "opacity-60",
                )}
                style={{ backgroundColor: opt.hex }}
                aria-hidden="true"
              >
                {!opt.available ? (
                  <svg
                    viewBox="0 0 32 32"
                    className="w-full h-full block"
                    fill="none"
                  >
                    <line
                      x1="6"
                      y1="26"
                      x2="26"
                      y2="6"
                      stroke="var(--bg)"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                    <line
                      x1="6"
                      y1="26"
                      x2="26"
                      y2="6"
                      stroke="var(--text)"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                ) : null}
              </span>

              <span
                className={cn(
                  "flex flex-col justify-center text-start",
                  hasSubLabel ? "gap-0.5" : "",
                )}
              >
                <span
                  className={cn(
                    "text-[13px] leading-[1.2] whitespace-nowrap",
                    !opt.available && "line-through text-text-3 font-normal",
                    opt.available && isSelected && "font-bold text-text",
                    opt.available && !isSelected && "font-medium text-text",
                  )}
                >
                  {opt.name}
                </span>

                {!opt.available ? (
                  <span className="text-[12px] leading-[1.15] text-text-3 whitespace-nowrap">
                    ناموجود
                  </span>
                ) : opt.note ? (
                  <span className="text-[12px] leading-[1.15] text-warning font-medium whitespace-nowrap">
                    {opt.note}
                  </span>
                ) : null}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
