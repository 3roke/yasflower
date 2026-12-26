import { cn } from "./cn";

export type SkeletonVariant = "text" | "rect" | "circle" | "arch";

export interface SkeletonProps {
  variant?: SkeletonVariant;
  className?: string;
}

const VARIANT_CLASSES: Record<SkeletonVariant, string> = {
  text: "h-4 w-full rounded-pill",
  rect: "h-24 w-full rounded-input",
  circle: "w-11 h-11 rounded-pill",
  arch: "arch-frame aspect-[4/5] w-full",
};

/** Flat opacity-pulse skeleton (no gradient shimmer per DESIGN_SYSTEM §1). */
export function Skeleton({ variant = "rect", className }: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={cn("bg-surface-2 skeleton-pulse", VARIANT_CLASSES[variant], className)}
    />
  );
}

/** Matches ProductCard 4:5 dimensions to prevent layout shift during loading. */
export function ProductCardSkeleton({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("rounded-card border border-border bg-bg p-2 space-y-3", className)}
    >
      <Skeleton variant="rect" className="aspect-[4/5] h-auto rounded-input" />
      <div className="px-1.5 space-y-2 pb-1">
        <Skeleton variant="text" className="w-4/5 h-4" />
        <Skeleton variant="text" className="w-3/5 h-3.5" />
        <div className="flex items-center justify-between pt-2">
          <Skeleton variant="text" className="w-24 h-5" />
          <Skeleton variant="circle" className="w-11 h-11" />
        </div>
      </div>
    </div>
  );
}
