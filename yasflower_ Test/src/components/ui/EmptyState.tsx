import type { ReactNode } from "react";
import { Flower2 } from "lucide-react";
import { cn } from "./cn";

export interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}

/** Signature arch-framed empty state per DESIGN_SYSTEM §0 & §10. */
export function EmptyState({
  icon,
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center text-center py-10 px-4",
        className,
      )}
    >
      <div className="arch-frame w-28 h-32 bg-rose-50 border border-border flex items-center justify-center mb-5 text-rose-600 [&_svg]:w-10 [&_svg]:h-10">
        {icon ?? <Flower2 strokeWidth={1.75} aria-hidden="true" />}
      </div>
      <h3 className="type-h3 text-text mb-2 max-w-[28ch]">{title}</h3>
      {description ? (
        <p className="type-small text-text-2 max-w-[40ch] mb-6">{description}</p>
      ) : null}
      {action ? <div>{action}</div> : null}
    </div>
  );
}
