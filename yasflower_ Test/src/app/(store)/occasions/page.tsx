import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, Flower2 } from "lucide-react";
import { Badge, Breadcrumbs, Button, EmptyState } from "@/components/ui";
import { toPersianDigits } from "@/lib/digits";
import { getRepositories } from "@/services";

export const metadata: Metadata = {
  title: "انتخاب بر اساس مناسبت | Yasflower_",
  description:
    "دسته‌گل‌ها، گل‌های شاخه‌ای و هدیه‌های مناسب تولد، سالگرد، تبریک، تشکر و عیادت.",
};

export default async function OccasionsPage() {
  const repos = getRepositories();
  const [occasions, products] = await Promise.all([
    repos.catalog.getOccasions(),
    repos.catalog.getProducts(),
  ]);

  return (
    <div className="bg-bg">
      <section className="bg-surface border-b border-border py-6 lg:py-10">
        <div className="container-store space-y-4">
          <Breadcrumbs
            items={[
              { label: "خانه", href: "/" },
              { label: "مناسبت‌ها", href: "/occasions" },
            ]}
          />
          <div className="space-y-2">
            <h1 className="type-h1 text-text">انتخاب بر اساس مناسبت</h1>
            <p className="type-small lg:type-body text-text-2 max-w-[58ch]">
              مناسبت مورد نظرتان را انتخاب کنید تا دسته‌گل‌ها، گل‌های شاخه‌ای،
              کارت‌های تبریک و عروسک‌های مرتبط را یکجا ببینید.
            </p>
          </div>
        </div>
      </section>

      <section className="container-store py-8 lg:py-14">
        {occasions.length === 0 ? (
          <EmptyState
            icon={<Flower2 strokeWidth={1.75} />}
            title="مناسبتی برای نمایش ثبت نشده است"
            action={
              <Link href="/bouquets">
                <Button variant="primary">مشاهده دسته‌گل‌های آماده</Button>
              </Link>
            }
          />
        ) : (
          <div className="grid grid-cols-1 min-[520px]:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-7">
            {occasions.map((occ) => {
              const count = products.filter((p) =>
                p.occasionIds.includes(occ.id),
              ).length;

              return (
                <Link
                  key={occ.id}
                  href={`/occasions/${occ.slug}`}
                  className="group rounded-card bg-bg border border-border hover:border-border-strong hover:shadow-2 p-4 flex flex-col transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1"
                >
                  <div className="arch-frame relative aspect-[3/4] w-full bg-surface border border-border overflow-hidden flex items-center justify-center">
                    {occ.imageUrl ? (
                      <Image
                        src={occ.imageUrl}
                        alt={occ.name}
                        fill
                        sizes="(max-width: 519px) 92vw, (max-width: 1023px) 46vw, 31vw"
                        className="occasion-tile-img object-cover"
                      />
                    ) : (
                      <Flower2
                        className="w-12 h-12 text-rose-300"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    )}
                  </div>

                  <div className="pt-4 px-1 flex-1 flex flex-col">
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="type-h3 text-text group-hover:text-rose-700 transition-colors">
                        {occ.name}
                      </h2>
                      <Badge variant="neutral" className="shrink-0">
                        {toPersianDigits(count)} محصول
                      </Badge>
                    </div>
                    <p className="type-small text-text-2 mt-1.5 leading-relaxed">
                      {occ.shortDescription}
                    </p>
                    <span className="mt-auto pt-3 inline-flex items-center gap-1.5 text-[13px] font-bold text-rose-700">
                      <span>مشاهده محصولات</span>
                      <ArrowLeft
                        className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:-translate-x-1"
                        strokeWidth={1.85}
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
