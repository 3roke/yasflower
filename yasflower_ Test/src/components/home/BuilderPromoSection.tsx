import Image from "next/image";
import Link from "next/link";
import { Flower2, Sprout } from "lucide-react";
import { Button } from "@/components/ui";
import { toPersianDigits } from "@/lib/digits";
import { formatToman } from "@/lib/format";
import type { FlowerStemProduct, WrappingSet } from "@/types";

export interface BuilderPromoSectionProps {
  title: string;
  flowers: FlowerStemProduct[];
  wrappingSets: WrappingSet[];
}

const BUILDER_STEPS = [
  { num: "۱", label: "انتخاب گل و رنگ" },
  { num: "۲", label: "تعیین تعداد شاخه" },
  { num: "۳", label: "ست کاغذ و روبان اختیاری یا پوشش ساده رایگان" },
] as const;

function getFlowerPreviewImage(flower: FlowerStemProduct): string | null {
  return (
    flower.images.find((img) => img.isPrimary && img.url)?.url ??
    flower.images.find((img) => img.url)?.url ??
    flower.colors.find((color) => color.active && color.imageUrl)?.imageUrl ??
    null
  );
}

export function BuilderPromoSection({
  title,
  flowers,
  wrappingSets,
}: BuilderPromoSectionProps) {
  const showcaseFlowers = flowers.slice(0, 2);
  const activeWrappingSets = wrappingSets.filter((ws) => ws.active);

  return (
    <section
      className="bg-leaf-700 text-bg py-12 lg:py-20"
      aria-label={title}
    >
      <div className="container-store">
        <div className="grid grid-cols-1 lg:grid-cols-12 lg:items-center gap-10 lg:gap-14">
          {/* Copy, steps, wrapping swatches, CTA */}
          <div className="lg:col-span-6">
            <h2 className="type-h2 lg:text-[32px] lg:leading-[1.4] font-extrabold text-bg">
              {title}
            </h2>

            <p className="mt-3.5 type-small sm:type-body text-leaf-100 max-w-[52ch]">
              گل‌های شاخه‌ای تازه را به سلیقه خودتان کنار هم بچینید؛ تعداد شاخه
              هر رنگ را مشخص کنید و یک ست کاغذ و روبان هماهنگ یا پوشش ساده
              رایگان انتخاب نمایید.
            </p>

            <ol className="mt-6 space-y-3" role="list">
              {BUILDER_STEPS.map((step) => (
                <li key={step.num} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-pill bg-leaf-800 border border-leaf-600 text-[13px] font-bold text-bg"
                  >
                    {step.num}
                  </span>
                  <span className="pt-0.5 text-[14px] sm:text-[15px] font-medium text-bg leading-relaxed">
                    {step.label}
                  </span>
                </li>
              ))}
            </ol>

            {activeWrappingSets.length > 0 ? (
              <div className="mt-6 pt-5 border-t border-leaf-600">
                <p className="text-[13px] font-medium text-leaf-100 mb-3">
                  ست‌های کاغذ و روبان آماده:
                </p>
                <div className="flex flex-wrap gap-2">
                  {activeWrappingSets.map((ws) => (
                    <span
                      key={ws.id}
                      className="inline-flex items-center gap-2 rounded-pill bg-leaf-800 border border-leaf-600 px-3 py-1.5 text-[12px] font-medium text-bg"
                    >
                      <span
                        aria-hidden="true"
                        className="h-3 w-3 shrink-0 rounded-pill border border-leaf-300"
                        style={{ backgroundColor: ws.colorHex }}
                      />
                      <span>{ws.name}</span>
                    </span>
                  ))}
                </div>
              </div>
            ) : null}

            <div className="mt-7 lg:mt-8">
              <Link href="/builder" className="inline-flex w-full sm:w-auto">
                <Button
                  variant="primary"
                  size="lg"
                  fullWidth
                  startIcon={<Sprout strokeWidth={1.85} />}
                  className="sm:w-auto"
                >
                  شروع ساخت دسته‌گل اختصاصی
                </Button>
              </Link>
            </div>
          </div>

          {/* 2-card editorial stem showcase */}
          {showcaseFlowers.length > 0 ? (
            <div className="lg:col-span-6">
              <div className="grid grid-cols-2 gap-3.5 sm:gap-5">
                {showcaseFlowers.map((flower) => {
                  const imageUrl = getFlowerPreviewImage(flower);
                  const activeColors = flower.colors.filter((c) => c.active);
                  const colorCount =
                    activeColors.length > 0
                      ? activeColors.length
                      : flower.colors.length;

                  return (
                    <Link
                      key={flower.id}
                      href="/builder"
                      className="flex flex-col rounded-card bg-leaf-800 border border-leaf-600 p-3 transition-colors duration-200 hover:border-leaf-300"
                    >
                      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-input bg-leaf-700">
                        {imageUrl ? (
                          <Image
                            src={imageUrl}
                            alt={flower.name}
                            fill
                            sizes="(max-width: 639px) 44vw, (max-width: 1023px) 42vw, 260px"
                            className="object-cover"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center">
                            <Flower2
                              className="h-10 w-10 text-leaf-300"
                              strokeWidth={1.5}
                              aria-hidden="true"
                            />
                          </div>
                        )}
                      </div>

                      <div className="pt-3 px-0.5 flex flex-col gap-1 min-w-0">
                        <h3 className="text-[14px] sm:text-[15px] font-bold text-bg leading-snug line-clamp-1">
                          {flower.name}
                        </h3>
                        <p className="price-nums text-[12px] sm:text-[13px] font-bold text-bg leading-relaxed">
                          {formatToman(flower.basePricePerStem)}{" "}
                          <span className="font-normal text-leaf-100">
                            / شاخه
                          </span>
                        </p>
                        <p className="text-[12px] text-leaf-100">
                          {toPersianDigits(colorCount)} رنگ موجود
                        </p>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
