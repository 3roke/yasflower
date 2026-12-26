"use client";

import { useState } from "react";
import { Minus, Plus, Trash2 } from "lucide-react";
import { toPersianDigits } from "@/lib/digits";
import { cn } from "./cn";

export interface QuantityStepperProps {
  value: number;
  min?: number;
  max?: number;
  onChange: (next: number) => void;
  onRemove?: () => void;
  allowRemoveAtMin?: boolean;
  unitLabelFa?: string;
  size?: "sm" | "md";
  disabled?: boolean;
  limitHintFa?: string;
  "aria-label"?: string;
  className?: string;
}

export function QuantityStepper({
  value,
  min = 1,
  max = 99,
  onChange,
  onRemove,
  allowRemoveAtMin = false,
  unitLabelFa = "عدد",
  size = "md",
  disabled = false,
  limitHintFa,
  "aria-label": ariaLabel = "تعداد",
  className,
}: QuantityStepperProps) {
  const [rollDir, setRollDir] = useState<"up" | "down">("up");
  const [rollKey, setRollKey] = useState(0);

  const canDecrement = !disabled && (value > min || (allowRemoveAtMin && Boolean(onRemove)));
  const canIncrement = !disabled && value < max;

  function step(next: number, dir: "up" | "down") {
    setRollDir(dir);
    setRollKey((k) => k + 1);
    onChange(next);
  }

  const autoHint =
    limitHintFa ??
    (disabled
      ? undefined
      : value >= max
        ? `حداکثر مقدار مجاز: ${toPersianDigits(max)} ${unitLabelFa}`
        : value <= min && min > 1
          ? `حداقل سفارش: ${toPersianDigits(min)} ${unitLabelFa}`
          : undefined);

  const btnSize = size === "sm" ? "w-9 h-9" : "w-11 h-11";
  const showTrash = allowRemoveAtMin && value <= min && Boolean(onRemove);

  return (
    <div className={cn("inline-flex flex-col items-start gap-1", className)}>
      <div
        role="group"
        aria-label={ariaLabel}
        className={cn(
          "inline-flex items-center rounded-pill border bg-bg",
          disabled ? "border-border bg-surface-2" : "border-border-strong",
        )}
      >
        <button
          type="button"
          disabled={!canIncrement}
          aria-label="افزایش تعداد"
          onClick={() => step(Math.min(max, value + 1), "up")}
          className={cn(
            "inline-flex items-center justify-center rounded-pill transition-[background-color,transform] duration-150",
            btnSize,
            canIncrement
              ? "text-text hover:bg-rose-50 hover:text-rose-700 active:scale-95 cursor-pointer"
              : "text-text-3 cursor-not-allowed",
          )}
        >
          <Plus className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
        </button>

        <span
          aria-live="polite"
          className={cn(
            "overflow-hidden inline-flex items-center justify-center price-nums font-bold text-text select-none",
            size === "sm" ? "min-w-8 text-[14px]" : "min-w-10 text-[15px]",
            disabled && "text-text-3",
          )}
        >
          <span
            key={rollKey}
            className={
              rollKey > 0
                ? rollDir === "up"
                  ? "stepper-roll-up"
                  : "stepper-roll-down"
                : undefined
            }
          >
            {toPersianDigits(value)}
          </span>
        </span>

        <button
          type="button"
          disabled={!canDecrement}
          aria-label={showTrash ? "حذف از لیست" : "کاهش تعداد"}
          onClick={() => {
            if (showTrash && onRemove) {
              onRemove();
            } else {
              step(Math.max(min, value - 1), "down");
            }
          }}
          className={cn(
            "inline-flex items-center justify-center rounded-pill transition-[background-color,transform] duration-150",
            btnSize,
            canDecrement
              ? showTrash
                ? "text-danger hover:bg-danger-bg active:scale-95 cursor-pointer"
                : "text-text hover:bg-rose-50 hover:text-rose-700 active:scale-95 cursor-pointer"
              : "text-text-3 cursor-not-allowed",
          )}
        >
          {showTrash ? (
            <Trash2 className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
          ) : (
            <Minus className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
          )}
        </button>
      </div>

      {autoHint ? (
        <p className="type-caption text-text-3 px-1">{autoHint}</p>
      ) : null}
    </div>
  );
}
