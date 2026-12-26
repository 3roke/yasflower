import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { cn } from "@/components/ui";

export interface SectionHeaderProps {
  title: string;
  href?: string;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}

/**
 * DESIGN_SYSTEM §10: h2 at RTL start, optional «مشاهده همه» ghost action at RTL end.
 * Strictly NO eyebrow label.
 */
export function SectionHeader({
  title,
  href,
  actionLabel = "مشاهده همه",
  onAction,
  className,
}: SectionHeaderProps) {
  const actionClasses =
    "min-h-[44px] rounded-pill inline-flex items-center gap-0.5 lg:gap-1.5 ps-2 pe-0 lg:px-3 lg:-me-3 text-[12px] sm:text-[13px] lg:text-[14px] font-bold text-rose-700 lg:text-text hover:text-rose-700 hover:bg-rose-50 transition-colors whitespace-nowrap shrink-0 group cursor-pointer";

  return (
    <div
      className={cn(
        "flex items-center justify-between gap-2 sm:gap-3 lg:gap-4 mb-4 lg:mb-7",
        className,
      )}
    >
      <h2 className="text-[16px] sm:text-[18px] lg:text-[26px] xl:text-[28px] leading-[1.45] lg:leading-[1.5] font-extrabold lg:font-bold text-text min-w-0">
        {title}
      </h2>

      {href ? (
        <Link href={href} className={actionClasses}>
          <span>{actionLabel}</span>
          <ChevronLeft
            className="w-3.5 h-3.5 lg:w-4 lg:h-4 shrink-0 transition-transform duration-200 group-hover:-translate-x-0.5"
            strokeWidth={2}
            aria-hidden="true"
          />
        </Link>
      ) : onAction ? (
        <button type="button" onClick={onAction} className={actionClasses}>
          <span>{actionLabel}</span>
          <ChevronLeft
            className="w-3.5 h-3.5 lg:w-4 lg:h-4 shrink-0 transition-transform duration-200 group-hover:-translate-x-0.5"
            strokeWidth={2}
            aria-hidden="true"
          />
        </button>
      ) : null}
    </div>
  );
}
