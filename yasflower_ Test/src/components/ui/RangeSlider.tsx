"use client";

import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { formatToman } from "@/lib/format";
import { cn } from "./cn";

export interface RangeSliderProps {
  min: number;
  max: number;
  step?: number;
  value: [number, number];
  onChange?: (next: [number, number]) => void;
  onCommit: (next: [number, number]) => void;
  formatValue?: (val: number) => string;
  minLabelFa?: string;
  maxLabelFa?: string;
  ariaLabel?: string;
  className?: string;
}

type ActiveThumb = "min" | "max" | null;

function clampAndSnap(val: number, min: number, max: number, step: number): number {
  const safeStep = step > 0 ? step : 1;
  const snapped = Math.round((val - min) / safeStep) * safeStep + min;
  return Math.max(min, Math.min(max, snapped));
}

/**
 * Horizontal RTL dual-thumb range slider.
 * Minimum sits at the start (right) edge and maximum sits at the end (left) edge.
 * Uses 44x44 touch hit areas, pointer capture, and full keyboard accessibility.
 */
export function RangeSlider({
  min,
  max,
  step = 10_000,
  value,
  onChange,
  onCommit,
  formatValue = formatToman,
  minLabelFa = "از",
  maxLabelFa = "تا",
  ariaLabel = "بازه قیمت",
  className,
}: RangeSliderProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef<ActiveThumb>(null);
  const draftRef = useRef<[number, number]>([
    Math.max(min, Math.min(max, value[0])),
    Math.max(min, Math.min(max, value[1])),
  ]);

  const [draft, setDraft] = useState<[number, number]>(draftRef.current);
  const [activeThumb, setActiveThumb] = useState<ActiveThumb>(null);

  const extMin = Math.max(min, Math.min(max, value[0]));
  const extMax = Math.max(extMin, Math.min(max, value[1]));

  useEffect(() => {
    if (draggingRef.current) return;
    draftRef.current = [extMin, extMax];
    setDraft([extMin, extMax]);
  }, [extMin, extMax, min, max]);

  if (max <= min) {
    return null;
  }

  const span = max - min;
  const minVal = Math.max(min, Math.min(max, draft[0]));
  const maxVal = Math.max(minVal, Math.min(max, draft[1]));
  const minPct = ((minVal - min) / span) * 100;
  const maxPct = ((maxVal - min) / span) * 100;

  function applyDraft(next: [number, number], commit = false) {
    draftRef.current = next;
    setDraft(next);
    onChange?.(next);
    if (commit) onCommit(next);
  }

  function pointerToValue(clientX: number): number {
    const el = trackRef.current;
    if (!el) return min;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return min;
    // RTL: right edge is min (0%), left edge is max (100%)
    const frac = Math.max(0, Math.min(1, (rect.right - clientX) / rect.width));
    return clampAndSnap(min + frac * span, min, max, step);
  }

  function handleThumbPointerDown(
    thumb: "min" | "max",
    e: PointerEvent<HTMLButtonElement>,
  ) {
    e.preventDefault();
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    draggingRef.current = thumb;
    setActiveThumb(thumb);
  }

  function handleThumbPointerMove(
    thumb: "min" | "max",
    e: PointerEvent<HTMLButtonElement>,
  ) {
    if (draggingRef.current !== thumb) return;
    const raw = pointerToValue(e.clientX);
    const [curMin, curMax] = draftRef.current;
    if (thumb === "min") {
      applyDraft([Math.min(raw, curMax), curMax]);
    } else {
      applyDraft([curMin, Math.max(raw, curMin)]);
    }
  }

  function handleThumbPointerUp(
    thumb: "min" | "max",
    e: PointerEvent<HTMLButtonElement>,
  ) {
    if (draggingRef.current !== thumb) return;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore if pointer capture already released
    }
    draggingRef.current = null;
    setActiveThumb(null);
    onCommit(draftRef.current);
  }

  function handleTrackPointerDown(e: PointerEvent<HTMLDivElement>) {
    if (e.target instanceof HTMLButtonElement) return;
    const clickedVal = pointerToValue(e.clientX);
    const [curMin, curMax] = draftRef.current;
    const distMin = Math.abs(clickedVal - curMin);
    const distMax = Math.abs(clickedVal - curMax);

    let next: [number, number];
    if (distMin < distMax || (distMin === distMax && clickedVal <= curMin)) {
      next = [Math.min(clickedVal, curMax), curMax];
    } else {
      next = [curMin, Math.max(clickedVal, curMin)];
    }
    applyDraft(next, true);
  }

  function handleThumbKeyDown(
    thumb: "min" | "max",
    e: KeyboardEvent<HTMLButtonElement>,
  ) {
    const [curMin, curMax] = draftRef.current;
    const current = thumb === "min" ? curMin : curMax;
    const bigStep = step * 5;
    let nextVal: number | null = null;

    switch (e.key) {
      // In RTL, ArrowLeft points toward max and ArrowRight toward min
      case "ArrowLeft":
      case "ArrowUp":
        nextVal = current + step;
        break;
      case "ArrowRight":
      case "ArrowDown":
        nextVal = current - step;
        break;
      case "PageUp":
        nextVal = current + bigStep;
        break;
      case "PageDown":
        nextVal = current - bigStep;
        break;
      case "Home":
        nextVal = thumb === "min" ? min : curMin;
        break;
      case "End":
        nextVal = thumb === "min" ? curMax : max;
        break;
      default:
        return;
    }

    e.preventDefault();
    const clamped = clampAndSnap(nextVal, min, max, step);
    const next: [number, number] =
      thumb === "min"
        ? [Math.min(clamped, curMax), curMax]
        : [curMin, Math.max(clamped, curMin)];
    applyDraft(next, true);
  }

  return (
    <div
      dir="rtl"
      className={cn("space-y-3 select-none", className)}
      role="group"
      aria-label={ariaLabel}
    >
      {/* Live RTL readout */}
      <div className="flex items-center justify-between gap-2 text-[12px]">
        <div className="min-w-0 rounded-input bg-surface border border-border px-2.5 py-1.5 flex items-center gap-1.5">
          <span className="text-text-3 shrink-0">{minLabelFa}</span>
          <span className="font-bold text-text price-nums whitespace-nowrap">
            {formatValue(minVal)}
          </span>
        </div>
        <div className="min-w-0 rounded-input bg-surface border border-border px-2.5 py-1.5 flex items-center gap-1.5">
          <span className="text-text-3 shrink-0">{maxLabelFa}</span>
          <span className="font-bold text-text price-nums whitespace-nowrap">
            {formatValue(maxVal)}
          </span>
        </div>
      </div>

      {/* Track + dual thumbs (horizontal inset keeps circular thumbs unclipped) */}
      <div className="px-3">
        <div
          ref={trackRef}
          dir="rtl"
          onPointerDown={handleTrackPointerDown}
          className="relative h-11 flex items-center cursor-pointer touch-none"
        >
          {/* Base inactive track */}
          <div className="relative w-full h-1.5 rounded-pill bg-surface-2">
            {/* Active selected segment (RTL: min on right, max on left) */}
            <div
              className="absolute inset-y-0 rounded-pill bg-rose-600"
              style={{
                right: `${minPct}%`,
                left: `${100 - maxPct}%`,
              }}
            />
          </div>

          {/* Min thumb (start / right) */}
          <button
            type="button"
            role="slider"
            aria-label={`حداقل ${ariaLabel}`}
            aria-valuemin={min}
            aria-valuemax={maxVal}
            aria-valuenow={minVal}
            aria-valuetext={formatValue(minVal)}
            onPointerDown={(e) => handleThumbPointerDown("min", e)}
            onPointerMove={(e) => handleThumbPointerMove("min", e)}
            onPointerUp={(e) => handleThumbPointerUp("min", e)}
            onPointerCancel={(e) => handleThumbPointerUp("min", e)}
            onKeyDown={(e) => handleThumbKeyDown("min", e)}
            style={{ right: `${minPct}%` }}
            className={cn(
              "group absolute top-1/2 w-11 h-11 translate-x-1/2 -translate-y-1/2 rounded-pill inline-flex items-center justify-center touch-none cursor-grab active:cursor-grabbing focus:outline-none",
              activeThumb === "min" || minPct > 90 ? "z-20" : "z-10",
            )}
          >
            <span
              aria-hidden="true"
              className={cn(
                "w-6 h-6 rounded-pill bg-bg border-2 border-rose-600 shadow-1 transition-transform duration-150 group-focus-visible:ring-2 group-focus-visible:ring-leaf-600 group-focus-visible:ring-offset-2",
                activeThumb === "min" && "scale-110 shadow-2",
              )}
            />
          </button>

          {/* Max thumb (end / left) */}
          <button
            type="button"
            role="slider"
            aria-label={`حداکثر ${ariaLabel}`}
            aria-valuemin={minVal}
            aria-valuemax={max}
            aria-valuenow={maxVal}
            aria-valuetext={formatValue(maxVal)}
            onPointerDown={(e) => handleThumbPointerDown("max", e)}
            onPointerMove={(e) => handleThumbPointerMove("max", e)}
            onPointerUp={(e) => handleThumbPointerUp("max", e)}
            onPointerCancel={(e) => handleThumbPointerUp("max", e)}
            onKeyDown={(e) => handleThumbKeyDown("max", e)}
            style={{ right: `${maxPct}%` }}
            className={cn(
              "group absolute top-1/2 w-11 h-11 translate-x-1/2 -translate-y-1/2 rounded-pill inline-flex items-center justify-center touch-none cursor-grab active:cursor-grabbing focus:outline-none",
              activeThumb === "max" ? "z-20" : "z-10",
            )}
          >
            <span
              aria-hidden="true"
              className={cn(
                "w-6 h-6 rounded-pill bg-bg border-2 border-rose-600 shadow-1 transition-transform duration-150 group-focus-visible:ring-2 group-focus-visible:ring-leaf-600 group-focus-visible:ring-offset-2",
                activeThumb === "max" && "scale-110 shadow-2",
              )}
            />
          </button>
        </div>
      </div>
    </div>
  );
}
