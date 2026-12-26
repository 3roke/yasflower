import { Children, isValidElement, type ReactNode } from "react";
import { ProductCardSkeleton, cn } from "@/components/ui";

export type ProductGridMobileMode = "rail" | "stack";
export type ProductGridColumns = "auto" | "sidebar";

export interface ProductGridProps {
  children?: ReactNode;
  /**
   * Mobile & tablet (`< 1024px`) layout mode:
   * - `"stack"` (default): 1-col below `520px`, 2-col at `>= 520px`, 3-col at `md`, 4-col at `lg`.
   * - `"rail"`: full-bleed edge-to-edge `.bleed-scroll-x` horizontal strip (`248px` / `264px` cards)
   *   on `< 1024px`, transitioning cleanly into a 4-column desktop grid at `>= 1024px`.
   */
  mobileMode?: ProductGridMobileMode;
  /**
   * Desktop column cadence:
   * - `"auto"` (default): 4 columns at `lg+`.
   * - `"sidebar"`: 2 columns at `1024–1279px` and 3 columns at `xl+` so cards beside
   *   a `268px` filter sidebar stay spacious and never squish.
   */
  columns?: ProductGridColumns;
  ariaLabel?: string;
  loading?: boolean;
  skeletonCount?: number;
  emptyState?: ReactNode;
  isEmpty?: boolean;
  className?: string;
}

const STACK_GRID_AUTO_CLASSES =
  "grid grid-cols-1 min-[520px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-5";

const STACK_GRID_SIDEBAR_CLASSES =
  "grid grid-cols-1 min-[520px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-5";

const RAIL_GRID_CLASSES =
  "rail-track bleed-scroll-x flex overflow-x-auto gap-3.5 py-2 lg:grid lg:grid-cols-4 lg:gap-5 lg:overflow-visible lg:py-0";

const RAIL_ITEM_CLASSES =
  "snap-start shrink-0 w-[248px] sm:w-[264px] lg:w-auto lg:min-w-0";

/**
 * Responsive product grid with spacious mobile standards:
 * - `"stack"` mode: never squishes cards into narrow sub-220px 2-col phone boxes.
 * - `"rail"` mode: curated full-bleed horizontal scroll strip on `< 1024px`, 4-col grid on `>= 1024px`.
 */
export function ProductGrid({
  children,
  mobileMode = "stack",
  columns = "auto",
  ariaLabel,
  loading = false,
  skeletonCount = 4,
  emptyState,
  isEmpty = false,
  className,
}: ProductGridProps) {
  const isRail = mobileMode === "rail";
  const stackClasses =
    columns === "sidebar" ? STACK_GRID_SIDEBAR_CLASSES : STACK_GRID_AUTO_CLASSES;

  if (loading) {
    if (isRail) {
      return (
        <div
          aria-label={ariaLabel}
          aria-busy="true"
          className={cn(RAIL_GRID_CLASSES, className)}
        >
          {Array.from({ length: skeletonCount }).map((_, idx) => (
            <div key={idx} className={RAIL_ITEM_CLASSES}>
              <ProductCardSkeleton className="h-full" />
            </div>
          ))}
        </div>
      );
    }

    return (
      <div aria-busy="true" className={cn(stackClasses, className)}>
        {Array.from({ length: skeletonCount }).map((_, idx) => (
          <ProductCardSkeleton key={idx} className="h-full" />
        ))}
      </div>
    );
  }

  if (isEmpty && emptyState) {
    return <>{emptyState}</>;
  }

  if (isRail) {
    const items = Children.toArray(children);

    return (
      <div
        role={ariaLabel ? "region" : undefined}
        aria-label={ariaLabel}
        className={cn(RAIL_GRID_CLASSES, className)}
      >
        {items.map((child, idx) => (
          <div
            key={isValidElement(child) && child.key != null ? child.key : idx}
            className={RAIL_ITEM_CLASSES}
          >
            {child}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className={cn(stackClasses, className)}>
      {children}
    </div>
  );
}
