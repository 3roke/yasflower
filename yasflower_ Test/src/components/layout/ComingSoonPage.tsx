import Link from "next/link";
import { Flower2 } from "lucide-react";
import { Badge, Button, EmptyState } from "@/components/ui";

export interface ComingSoonPageProps {
  title: string;
  description: string;
  phaseLabel: string;
  note?: string;
  primaryActionHref?: string;
  primaryActionLabel?: string;
  secondaryActionHref?: string;
  secondaryActionLabel?: string;
}

/**
 * Clean arch-framed placeholder for future-phase routes so zero dead links
 * or unexpected 404s exist in navigation while building incrementally.
 */
export function ComingSoonPage({
  title,
  description,
  phaseLabel,
  note,
  primaryActionHref = "/",
  primaryActionLabel = "بازگشت به صفحه اصلی",
  secondaryActionHref = "/dev/cards",
  secondaryActionLabel = "مشاهده کارت‌های محصول",
}: ComingSoonPageProps) {
  return (
    <section className="bg-surface py-14 lg:py-24">
      <div className="container-store max-w-[680px]">
        <div className="flex justify-center mb-2">
          <Badge variant="leaf">{phaseLabel}</Badge>
        </div>
        <EmptyState
          icon={<Flower2 strokeWidth={1.75} aria-hidden="true" />}
          title={title}
          description={description}
          action={
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link href={primaryActionHref}>
                <Button variant="primary" size="md">
                  {primaryActionLabel}
                </Button>
              </Link>
              <Link href={secondaryActionHref}>
                <Button variant="outline" size="md">
                  {secondaryActionLabel}
                </Button>
              </Link>
            </div>
          }
        />
        {note ? (
          <p className="type-caption text-text-3 text-center mt-2">{note}</p>
        ) : null}
      </div>
    </section>
  );
}
