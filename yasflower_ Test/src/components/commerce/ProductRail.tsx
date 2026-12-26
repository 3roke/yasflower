"use client";

import {
  Children,
  isValidElement,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { IconButton, cn } from "@/components/ui";

export interface ProductRailProps {
  children: ReactNode;
  ariaLabel?: string;
  className?: string;
}

/**
 * Native CSS scroll-snap horizontal rail:
 * - Mobile & tablet (`< 1024px`): true full-bleed edge-to-edge `.bleed-scroll-x`
 *   with comfortable 248px / 264px cards (~1.4 cards visible on 375px phones).
 * - Desktop `lg` (`1024–1279px`): peeks ~32% of the 4th card when > 3 items.
 * - Desktop `xl` (`>= 1280px`): peeks ~32% of the 5th card when > 4 items
 *   right beside the left RTL arrow button.
 */
export function ProductRail({
  children,
  ariaLabel = "لیست محصولات",
  className,
}: ProductRailProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const slides = Children.toArray(children);
  const slideCount = slides.length;
  const hasLgPeek = slideCount > 3;
  const hasXlPeek = slideCount > 4;

  const updateScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 4) {
      setCanScrollPrev(false);
      setCanScrollNext(false);
      return;
    }
    const pos = Math.abs(el.scrollLeft);
    setCanScrollPrev(pos > 8);
    setCanScrollNext(pos < maxScroll - 8);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    updateScrollState();
    window.addEventListener("resize", updateScrollState);

    let observer: ResizeObserver | undefined;
    if (el && typeof ResizeObserver !== "undefined") {
      observer = new ResizeObserver(updateScrollState);
      observer.observe(el);
    }

    return () => {
      window.removeEventListener("resize", updateScrollState);
      observer?.disconnect();
    };
  }, [updateScrollState, slideCount]);

  function scrollByDirection(dir: "prev" | "next") {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(260, Math.round(el.clientWidth * 0.75));
    // In RTL, negative scrollLeft moves forward (toward end/left)
    el.scrollBy({
      left: dir === "next" ? -step : step,
      behavior: "smooth",
    });
  }

  return (
    <div className={cn("relative", className)}>
      {/* Desktop-only round RTL scroll buttons */}
      {canScrollPrev ? (
        <div className="hidden lg:flex absolute -start-4 top-[38%] -translate-y-1/2 z-20">
          <IconButton
            aria-label="قبلی"
            variant="surface"
            size="md"
            onClick={() => scrollByDirection("prev")}
            icon={<ChevronRight strokeWidth={1.75} />}
          />
        </div>
      ) : null}

      {canScrollNext ? (
        <div className="hidden lg:flex absolute -end-4 top-[38%] -translate-y-1/2 z-20">
          <IconButton
            aria-label="بعدی"
            variant="surface"
            size="md"
            onClick={() => scrollByDirection("next")}
            icon={<ChevronLeft strokeWidth={1.75} />}
          />
        </div>
      ) : null}

      <div
        ref={trackRef}
        role="region"
        aria-label={ariaLabel}
        onScroll={updateScrollState}
        className="rail-track bleed-scroll-x flex gap-3.5 lg:gap-5 overflow-x-auto py-2 lg:pt-2.5 lg:pb-5"
      >
        {slides.map((child, idx) => (
          <div
            key={isValidElement(child) && child.key != null ? child.key : idx}
            className={cn(
              "snap-start shrink-0 w-[248px] sm:w-[264px]",
              hasLgPeek
                ? "lg:w-[calc((100%-60px)/3.32)]"
                : "lg:w-[calc((100%-40px)/3)]",
              hasXlPeek
                ? "xl:w-[calc((100%-80px)/4.32)]"
                : "xl:w-[calc((100%-60px)/4)]",
            )}
          >
            {child}
          </div>
        ))}
      </div>
    </div>
  );
}
