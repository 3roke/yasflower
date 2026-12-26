import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Clock, Flower2, MapPin, Sprout } from "lucide-react";
import { Button } from "@/components/ui";
import type { HomepageBanner, StoreProfileSettings } from "@/types";

export interface HeroSectionProps {
  banner: HomepageBanner;
  storeProfile: StoreProfileSettings;
  accentBouquetImageUrl?: string | null;
  accentStemImageUrl?: string | null;
}

/**
 * Editorial atelier hero section for Yasflower_.
 * - Mobile (`<1024px`): open boxless surface, centered gallery-matted Arch photo
 *   on top, poetic slogan and copy below, and two stacked full-width CTAs.
 * - Desktop (`>=1024px`): layered florist-window Arch stage with offset outline,
 *   forest-green atelier plaque, floating stem palette card, and dual-path highlight cards.
 * - Strictly ONE `<h1>` rendered across responsive breakpoints.
 */
export function HeroSection({
  banner,
  storeProfile,
  accentBouquetImageUrl = null,
  accentStemImageUrl = null,
}: HeroSectionProps) {
  const heroImageUrl = banner.desktopImageUrl ?? banner.mobileImageUrl;
  const mobileHeroUrl = banner.mobileImageUrl ?? banner.desktopImageUrl;
  const hasSecondaryCta = Boolean(
    banner.secondaryCtaLabelFa && banner.secondaryCtaHref,
  );

  return (
    <section className="bg-surface border-b border-border overflow-x-clip">
      <div className="container-store pt-6 pb-8 lg:py-12 xl:py-16">
        {/* Mobile-only centered Arch photo placed cleanly above the copy */}
        <div className="lg:hidden mb-6 flex justify-center">
          <div className="relative w-full max-w-[232px] sm:max-w-[268px]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-2 -end-2 w-full h-full arch-frame border border-rose-200"
            />
            <div className="hero-arch-reveal relative w-full aspect-[4/5] arch-frame bg-bg p-2 border border-border shadow-2">
              <div className="relative h-full w-full arch-frame overflow-hidden bg-surface">
                {mobileHeroUrl ? (
                  <Image
                    src={mobileHeroUrl}
                    alt={banner.titleFa}
                    fill
                    preload
                    fetchPriority="high"
                    sizes="(max-width: 639px) 232px, 268px"
                    className="object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-rose-50">
                    <Flower2
                      className="h-12 w-12 text-rose-300"
                      strokeWidth={1.35}
                      aria-hidden="true"
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 lg:items-center lg:gap-12 xl:gap-16">
          {/* Editorial Copy Column — unified single <h1> for both mobile and desktop */}
          <div className="lg:col-span-6 text-center lg:text-start">
            {/* Editorial Masthead Hairline (NOT a pill badge) */}
            <div className="hero-stagger-1 flex items-center justify-center lg:justify-start gap-2.5 mb-2.5 lg:mb-4">
              <span
                aria-hidden="true"
                className="w-7 lg:w-10 h-[2px] rounded-pill bg-rose-600 shrink-0"
              />
              <bdi
                dir="ltr"
                className="font-latin text-[12px] lg:text-[13px] font-semibold text-rose-700"
              >
                Yasflower_
              </bdi>
              <span
                aria-hidden="true"
                className="text-text-3 text-[12px]"
              >
                ·
              </span>
              <span className="text-[12px] lg:text-[13px] text-text-2">
                بوکان
              </span>
            </div>

            {/* Single poetic brand slogan <h1> */}
            <h1 className="hero-stagger-1 text-[26px] sm:text-[32px] lg:text-[46px] xl:text-[54px] font-extrabold leading-[1.3] lg:leading-[1.22] text-text">
              {banner.titleFa}
            </h1>

            {/* Warm emotional complement */}
            <p className="hero-stagger-1 mt-1.5 lg:mt-3 text-[14px] sm:text-[15px] lg:text-[18px] xl:text-[20px] font-bold text-leaf-700 leading-snug">
              حسِ خوبِ یک هدیه، همیشه ماندنی است.
            </p>

            {/* Concise storefront explanation */}
            <p className="hero-stagger-1 mt-3 lg:mt-4 text-[13px] sm:text-[14px] lg:text-[16px] leading-[1.85] text-text-2 max-w-[34ch] mx-auto lg:mx-0 lg:max-w-[46ch]">
              دسته‌گل‌های آماده را فوری سفارش دهید یا شاخه‌به‌شاخه دسته‌گل اختصاصی خودتان را بسازید.
            </p>

            {/* Dual flagship CTAs — stacked full-width on mobile */}
            <div className="hero-stagger-2 mt-5 lg:mt-7 flex flex-col sm:flex-row sm:justify-center lg:justify-start sm:flex-wrap sm:items-center gap-2.5 lg:gap-3.5">
              <Link href={banner.ctaHref} className="w-full sm:w-auto">
                <Button
                  variant="primary"
                  size="lg"
                  fullWidth
                  endIcon={<ArrowLeft strokeWidth={1.85} />}
                  directionalIcon
                  className="sm:w-auto"
                >
                  {banner.ctaLabelFa}
                </Button>
              </Link>

              {hasSecondaryCta && banner.secondaryCtaHref ? (
                <Link
                  href={banner.secondaryCtaHref}
                  className="w-full sm:w-auto"
                >
                  <Button
                    variant="secondary"
                    size="lg"
                    fullWidth
                    startIcon={<Sprout strokeWidth={1.85} />}
                    className="sm:w-auto"
                  >
                    {banner.secondaryCtaLabelFa}
                  </Button>
                </Link>
              ) : null}
            </div>

            {/* Desktop sculpted dual-path highlight cards */}
            <div className="hero-stagger-2 hidden lg:grid mt-8 pt-6 border-t border-border grid-cols-2 gap-3.5 max-w-[540px]">
              <Link
                href="/bouquets"
                className="group rounded-card bg-bg border border-border hover:border-rose-300 hover:shadow-1 p-3 flex items-center gap-3 transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5"
              >
                <div className="relative w-12 aspect-[4/5] rounded-xs bg-surface overflow-hidden shrink-0 flex items-center justify-center">
                  {accentBouquetImageUrl ? (
                    <Image
                      src={accentBouquetImageUrl}
                      alt="دسته‌گل آماده یاس‌فلاور"
                      fill
                      sizes="48px"
                      className="object-cover"
                    />
                  ) : (
                    <Flower2
                      className="w-5 h-5 text-rose-300"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  )}
                </div>
                <div className="min-w-0">
                  <p className="text-[13px] font-bold text-text group-hover:text-rose-700 transition-colors leading-snug">
                    ارسال همان‌روز بوکان
                  </p>
                  <p className="text-[12px] text-text-3 mt-0.5 leading-snug">
                    پیک سریع یا تحویل حضوری رایگان
                  </p>
                </div>
              </Link>

              <Link
                href="/builder"
                className="group rounded-card bg-bg border border-border hover:border-leaf-300 hover:shadow-1 p-3 flex items-center gap-3 transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5"
              >
                <div className="relative w-12 aspect-[4/5] rounded-xs bg-surface overflow-hidden shrink-0 flex items-center justify-center">
                  {accentStemImageUrl ? (
                    <Image
                      src={accentStemImageUrl}
                      alt="گل شاخه‌ای انتخابی"
                      fill
                      sizes="48px"
                      className="object-cover"
                    />
                  ) : (
                    <Sprout
                      className="w-5 h-5 text-leaf-300"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  )}
                </div>
                <div className="min-w-0">
                  <p className="text-[13px] font-bold text-text group-hover:text-leaf-700 transition-colors leading-snug">
                    شاخه‌به‌شاخه بسازید
                  </p>
                  <p className="text-[12px] text-text-3 mt-0.5 leading-snug">
                    انتخاب رنگ، تعداد و بسته‌بندی
                  </p>
                </div>
              </Link>
            </div>
          </div>

          {/* Desktop Layered Florist-Window Arch Stage */}
          <div className="hidden lg:flex lg:col-span-6 justify-end">
            <div className="relative w-full max-w-[500px] ps-10 xl:ps-14 pb-7">
              {/* Architectural offset outline behind top-end */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-4 end-3 h-[calc(100%-36px)] w-[calc(100%-48px)] xl:w-[calc(100%-64px)] arch-frame border border-rose-200"
              />

              {/* Primary gallery-matted Arch window */}
              <div className="hero-arch-reveal relative w-full aspect-[4/5] arch-frame bg-bg p-2.5 border border-border shadow-2">
                <div className="relative h-full w-full arch-frame overflow-hidden bg-rose-50">
                  {heroImageUrl ? (
                    <Image
                      src={heroImageUrl}
                      alt={banner.titleFa}
                      fill
                      preload
                      fetchPriority="high"
                      sizes="(min-width: 1280px) 440px, 400px"
                      className="object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-rose-50">
                      <Flower2
                        className="h-20 w-20 text-rose-300"
                        strokeWidth={1.35}
                        aria-hidden="true"
                      />
                    </div>
                  )}
                </div>
              </div>

              {/* Forest-green atelier plaque overlapping top-start */}
              <div className="hero-stagger-2 absolute top-10 start-0 z-10 rounded-card bg-leaf-700 text-bg px-4 py-3 shadow-2 flex items-center gap-3">
                <span className="w-10 h-10 rounded-pill bg-leaf-800 border border-leaf-600 inline-flex items-center justify-center text-leaf-300 shrink-0">
                  <Sprout className="w-5 h-5" strokeWidth={1.85} aria-hidden="true" />
                </span>
                <div className="text-start">
                  <p className="text-[13px] font-bold leading-snug whitespace-nowrap">
                    بوتیک گل یاس‌فلاور
                  </p>
                  <p className="text-[12px] text-leaf-100 leading-snug whitespace-nowrap">
                    ارسال به بوکان و سراسر ایران
                  </p>
                </div>
              </div>

              {/* Floating white-matted stem & palette card overlapping bottom-start */}
              <Link
                href="/builder"
                className="hero-stagger-2 group absolute bottom-0 start-2 z-10 w-[160px] rounded-card bg-bg border border-border shadow-2 p-2 hover:-translate-y-0.5 transition-transform duration-200"
              >
                <div className="relative w-full aspect-[4/3] rounded-input bg-surface overflow-hidden flex items-center justify-center">
                  {accentStemImageUrl ? (
                    <Image
                      src={accentStemImageUrl}
                      alt="انتخاب گل شاخه‌ای اختصاصی"
                      fill
                      sizes="144px"
                      className="object-cover"
                    />
                  ) : (
                    <Flower2
                      className="w-8 h-8 text-rose-300"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  )}
                </div>
                <div className="mt-2 px-1 pb-0.5 flex items-center justify-between gap-2">
                  <div className="flex items-center -space-x-1 space-x-reverse" aria-hidden="true">
                    <span className="w-3.5 h-3.5 rounded-pill bg-rose-600 border border-bg" />
                    <span className="w-3.5 h-3.5 rounded-pill bg-rose-300 border border-bg" />
                    <span className="w-3.5 h-3.5 rounded-pill bg-surface-2 border border-border-strong" />
                    <span className="w-3.5 h-3.5 rounded-pill bg-leaf-700 border border-bg" />
                  </div>
                  <span className="text-[12px] font-bold text-text group-hover:text-leaf-700 transition-colors whitespace-nowrap">
                    ساخت اختصاصی
                  </span>
                </div>
              </Link>
            </div>
          </div>
        </div>

        {/* Quiet honest info strip below the mobile hero */}
        <div className="lg:hidden mt-6 pt-4 border-t border-border flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[12px] text-text-2">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-leaf-700 shrink-0" strokeWidth={1.75} aria-hidden="true" />
            <span>ارسال همان‌روز بوکان و سراسر ایران</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-leaf-700 shrink-0" strokeWidth={1.75} aria-hidden="true" />
            <span>{storeProfile.workingHoursFa}</span>
          </span>
        </div>
      </div>
    </section>
  );
}
