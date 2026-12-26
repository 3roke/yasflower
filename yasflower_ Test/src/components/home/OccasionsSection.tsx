import Image from "next/image";
import Link from "next/link";
import { Flower2 } from "lucide-react";
import { SectionHeader } from "@/components/commerce/SectionHeader";
import type { Occasion } from "@/types";

export interface OccasionsSectionProps {
  title: string;
  occasions: Occasion[];
}

export function OccasionsSection({ title, occasions }: OccasionsSectionProps) {
  if (occasions.length === 0) {
    return null;
  }

  return (
    <section className="bg-bg py-10 lg:py-20" aria-label={title}>
      <div className="container-store">
        <SectionHeader title={title} actionLabel="مشاهده همه" href="/occasions" />

        <div className="bleed-scroll-x rail-track flex gap-3.5 overflow-x-auto pb-2 lg:grid lg:grid-cols-6 lg:gap-5 lg:overflow-visible lg:pb-0">
          {occasions.map((occ) => (
            <Link
              key={occ.id}
              href={`/occasions/${occ.slug}`}
              className="occasion-tile w-[152px] sm:w-[172px] lg:w-auto shrink-0 snap-start flex flex-col rounded-card"
            >
              <div className="arch-frame relative aspect-[3/4] w-full bg-surface border border-border overflow-hidden">
                {occ.imageUrl ? (
                  <Image
                    src={occ.imageUrl}
                    alt={occ.name}
                    fill
                    sizes="(max-width: 639px) 152px, (max-width: 1023px) 172px, (max-width: 1320px) 16vw, 204px"
                    className="occasion-tile-img object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-rose-50">
                    <Flower2
                      className="occasion-tile-img h-10 w-10 text-rose-300"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </div>
                )}
              </div>

              <span className="occasion-tile-label text-[14px] lg:text-[15px] font-bold text-text mt-3 text-center leading-snug">
                {occ.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
