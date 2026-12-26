import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { cn } from "./cn";

export interface BreadcrumbItem {
  label: string;
  href: string;
}

export interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
}

/**
 * Accessible RTL Breadcrumbs following Modern Web Guidance:
 * - `<nav aria-label="مسیر صفحه">` wrapping `<ol>`
 * - Every item (including current page) is a `<Link>`; current carries `aria-current="page"` + bold weight
 * - Decorative chevron separator stays out of the accessibility tree
 */
export function Breadcrumbs({ items, className }: BreadcrumbsProps) {
  if (items.length === 0) return null;

  return (
    <nav aria-label="مسیر صفحه" className={cn("w-full", className)}>
      <ol className="flex flex-wrap items-center gap-1.5 text-[13px] leading-snug">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.href}-${idx}`} className="inline-flex items-center gap-1.5 min-w-0">
              {idx > 0 ? (
                <ChevronLeft
                  className="w-3.5 h-3.5 text-text-3 shrink-0"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              ) : null}
              <Link
                href={item.href}
                aria-current={isLast ? "page" : undefined}
                className={cn(
                  "min-h-[32px] inline-flex items-center rounded-xs transition-colors duration-150",
                  isLast
                    ? "font-bold text-text"
                    : "text-text-2 hover:text-rose-700 hover:underline underline-offset-4 focus-visible:underline",
                )}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
