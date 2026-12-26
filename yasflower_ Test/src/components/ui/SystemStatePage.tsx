"use client";

import Image from "next/image";
import Link from "next/link";
import { Home, RefreshCw } from "lucide-react";
import { brandConfig } from "@/config/brand";
import { businessConfig } from "@/config/business";
import { Button } from "./Button";
import { cn } from "./cn";

export type SystemStateVariant = "404" | "500" | "403" | "offline";

export interface SystemStatePageProps {
  variant: SystemStateVariant;
  onRetry?: () => void;
  /** Renders cleanly inside `/dev/components` without forcing full viewport height. */
  embedded?: boolean;
  className?: string;
}

interface VariantContent {
  codeFa: string;
  title: string;
  description: string;
  codeColorClass: string;
  accentBarClass: string;
  archFillClass: string;
  archHairlineClass: string;
}

const VARIANT_CONTENT: Record<SystemStateVariant, VariantContent> = {
  "404": {
    codeFa: "۴۰۴",
    title: "این شاخه از گلخانه پیدا نشد",
    description:
      "نشانی که باز کرده‌اید شاید جابه‌جا شده باشد یا دیگر وجود نداشته باشد.",
    codeColorClass: "text-rose-600",
    accentBarClass: "bg-rose-300",
    archFillClass: "bg-rose-50",
    archHairlineClass: "border-rose-200",
  },
  "500": {
    codeFa: "۵۰۰",
    title: "وقفه‌ای کوتاه در نمایش صفحه",
    description:
      "در بارگذاری این بخش مشکلی پیش آمده است؛ لطفاً لحظه‌ای دیگر دوباره تلاش کنید.",
    codeColorClass: "text-warning",
    accentBarClass: "bg-border-strong",
    archFillClass: "bg-surface-2",
    archHairlineClass: "border-border-strong",
  },
  "403": {
    codeFa: "۴۰۳",
    title: "دسترسی به این بخش محدود است",
    description:
      "مشاهده این صفحه فقط برای حساب‌های مجاز امکان‌پذیر است.",
    codeColorClass: "text-danger",
    accentBarClass: "bg-rose-300",
    archFillClass: "bg-rose-50",
    archHairlineClass: "border-rose-200",
  },
  offline: {
    codeFa: "آفلاین",
    title: "اتصال اینترنت برقرار نیست",
    description:
      "لطفاً اتصال شبکه خود را بررسی کنید و دوباره صفحه را بازخوانی نمایید.",
    codeColorClass: "text-leaf-700",
    accentBarClass: "bg-leaf-300",
    archFillClass: "bg-leaf-50",
    archHairlineClass: "border-leaf-300",
  },
};

function BotanicalArtwork({ variant }: { variant: SystemStateVariant }) {
  const cfg = VARIANT_CONTENT[variant];

  return (
    <div
      className={cn(
        "arch-frame relative w-full max-w-[240px] sm:max-w-[300px] lg:max-w-[340px] aspect-[4/5] mx-auto",
        cfg.archFillClass,
      )}
    >
      {/* Ultra-delicate single hairline inset arch */}
      <div
        aria-hidden="true"
        className={cn(
          "arch-frame pointer-events-none absolute inset-3.5 border",
          cfg.archHairlineClass,
        )}
      />

      <div className="relative w-full h-full flex items-center justify-center p-8">
        {variant === "404" ? (
          /* Graceful arched garden rose with layered petals, eucalyptus sprigs, and falling petals */
          <svg
            viewBox="0 0 240 300"
            className="w-full h-auto"
            fill="none"
            aria-hidden="true"
          >
            {/* Subtle framing arc */}
            <path
              d="M52 246 H188"
              stroke="var(--rose-200)"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            {/* Main graceful S-curve stem */}
            <path
              d="M118 246 C114 202, 130 164, 114 118 C108 100, 112 86, 118 76"
              stroke="var(--leaf-700)"
              strokeWidth="2"
              strokeLinecap="round"
            />
            {/* Secondary slender sprig */}
            <path
              d="M120 198 C98 184, 78 164, 68 134"
              stroke="var(--leaf-600)"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            {/* Eucalyptus leaves on secondary sprig */}
            <ellipse
              cx="84"
              cy="170"
              rx="10"
              ry="15"
              transform="rotate(-38 84 170)"
              fill="var(--leaf-100)"
              stroke="var(--leaf-700)"
              strokeWidth="1.4"
            />
            <ellipse
              cx="66"
              cy="144"
              rx="8"
              ry="12"
              transform="rotate(-24 66 144)"
              fill="var(--leaf-100)"
              stroke="var(--leaf-700)"
              strokeWidth="1.4"
            />
            {/* Main paired leaves */}
            <path
              d="M118 176 C144 166, 166 146, 168 122 C146 126, 128 144, 118 176 Z"
              fill="var(--leaf-100)"
              stroke="var(--leaf-700)"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <path
              d="M118 176 C138 156, 152 142, 164 127"
              stroke="var(--leaf-600)"
              strokeWidth="1.1"
              strokeLinecap="round"
            />
            <path
              d="M117 210 C138 206, 154 192, 156 176 C140 178, 126 190, 117 210 Z"
              fill="var(--leaf-100)"
              stroke="var(--leaf-700)"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            {/* Layered garden rose blossom */}
            <path
              d="M118 82 C92 78, 80 54, 96 42 C106 36, 116 44, 118 58"
              fill="var(--rose-100)"
              stroke="var(--rose-600)"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M118 82 C144 78, 156 54, 140 42 C130 36, 120 44, 118 58"
              fill="var(--rose-100)"
              stroke="var(--rose-600)"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M118 86 C98 84, 94 58, 108 46 C116 40, 126 42, 132 50 C142 62, 136 84, 118 86 Z"
              fill="var(--rose-200)"
              stroke="var(--rose-600)"
              strokeWidth="1.6"
            />
            <path
              d="M118 68 C110 64, 110 54, 118 52 C126 54, 126 64, 118 68 Z"
              fill="var(--rose-300)"
              stroke="var(--rose-600)"
              strokeWidth="1.5"
            />
            <path
              d="M114 59 C117 56, 121 57, 121 61"
              stroke="var(--rose-600)"
              strokeWidth="1.3"
              strokeLinecap="round"
            />
            {/* Delicate sepals */}
            <path
              d="M118 86 C110 92, 100 94, 94 90"
              stroke="var(--leaf-700)"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <path
              d="M118 86 C126 92, 136 94, 142 90"
              stroke="var(--leaf-700)"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            {/* Two drifting loose petals */}
            <path
              d="M174 166 C188 158, 198 170, 190 182 C182 190, 170 180, 174 166 Z"
              fill="var(--rose-100)"
              stroke="var(--rose-600)"
              strokeWidth="1.4"
              transform="rotate(18 182 174)"
            />
            <path
              d="M54 96 C64 90, 72 99, 66 108 C60 113, 50 106, 54 96 Z"
              fill="var(--bg)"
              stroke="var(--rose-300)"
              strokeWidth="1.4"
              transform="rotate(-14 60 100)"
            />
          </svg>
        ) : variant === "500" ? (
          /* Poised resting rosebud nestled between eucalyptus arcs */
          <svg
            viewBox="0 0 240 300"
            className="w-full h-auto"
            fill="none"
            aria-hidden="true"
          >
            <circle
              cx="120"
              cy="132"
              r="70"
              fill="var(--bg)"
              stroke="var(--border-strong)"
              strokeWidth="1.4"
            />
            <circle
              cx="120"
              cy="132"
              r="54"
              stroke="var(--border)"
              strokeWidth="1.2"
              strokeDasharray="4 6"
            />
            <path
              d="M56 244 H184"
              stroke="var(--border-strong)"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            <path
              d="M120 244 C120 202, 118 168, 120 128"
              stroke="var(--leaf-700)"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M119 194 C94 186, 78 168, 82 148 C100 152, 114 168, 119 194 Z"
              fill="var(--leaf-100)"
              stroke="var(--leaf-700)"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <path
              d="M121 178 C146 170, 162 152, 158 134 C140 138, 126 154, 121 178 Z"
              fill="var(--leaf-100)"
              stroke="var(--leaf-700)"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            {/* Resting closed bud */}
            <path
              d="M120 134 C96 126, 94 90, 120 72 C146 90, 144 126, 120 134 Z"
              fill="var(--warning-bg)"
              stroke="var(--warning)"
              strokeWidth="1.7"
            />
            <path
              d="M120 134 C110 112, 110 88, 120 72 C130 88, 130 112, 120 134"
              stroke="var(--warning)"
              strokeWidth="1.3"
            />
            <path
              d="M120 134 C110 142, 100 140, 96 132"
              stroke="var(--leaf-700)"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <path
              d="M120 134 C130 142, 140 140, 144 132"
              stroke="var(--leaf-700)"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        ) : variant === "403" ? (
          /* Symmetrical botanical crest framing a minimalist arch keyhole seal */
          <svg
            viewBox="0 0 240 300"
            className="w-full h-auto"
            fill="none"
            aria-hidden="true"
          >
            {/* Symmetrical eucalyptus wreath arcs */}
            <path
              d="M110 232 C68 206, 48 164, 58 114 C64 86, 82 64, 104 54"
              stroke="var(--leaf-700)"
              strokeWidth="1.7"
              strokeLinecap="round"
            />
            <path
              d="M130 232 C172 206, 192 164, 182 114 C176 86, 158 64, 136 54"
              stroke="var(--leaf-700)"
              strokeWidth="1.7"
              strokeLinecap="round"
            />
            {/* Delicate side leaves */}
            <ellipse cx="62" cy="182" rx="9" ry="15" transform="rotate(-48 62 182)" fill="var(--leaf-100)" stroke="var(--leaf-700)" strokeWidth="1.4" />
            <ellipse cx="48" cy="138" rx="8" ry="14" transform="rotate(-22 48 138)" fill="var(--leaf-100)" stroke="var(--leaf-700)" strokeWidth="1.4" />
            <ellipse cx="64" cy="92" rx="8" ry="13" transform="rotate(14 64 92)" fill="var(--leaf-100)" stroke="var(--leaf-700)" strokeWidth="1.4" />
            <ellipse cx="178" cy="182" rx="9" ry="15" transform="rotate(48 178 182)" fill="var(--leaf-100)" stroke="var(--leaf-700)" strokeWidth="1.4" />
            <ellipse cx="192" cy="138" rx="8" ry="14" transform="rotate(22 192 138)" fill="var(--leaf-100)" stroke="var(--leaf-700)" strokeWidth="1.4" />
            <ellipse cx="176" cy="92" rx="8" ry="13" transform="rotate(-14 176 92)" fill="var(--leaf-100)" stroke="var(--leaf-700)" strokeWidth="1.4" />
            {/* Minimal geometric crest seal with keyhole */}
            <circle
              cx="120"
              cy="144"
              r="42"
              fill="var(--bg)"
              stroke="var(--rose-300)"
              strokeWidth="1.6"
            />
            <path
              d="M108 136 V126 A12 12 0 0 1 132 126 V136"
              stroke="var(--danger)"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <rect
              x="100"
              y="136"
              width="40"
              height="32"
              rx="10"
              fill="var(--danger-bg)"
              stroke="var(--danger)"
              strokeWidth="2"
            />
            <circle cx="120" cy="150" r="3.5" fill="var(--danger)" />
            <line x1="120" y1="153" x2="120" y2="159" stroke="var(--danger)" strokeWidth="2.2" strokeLinecap="round" />
            {/* Small top rose dot */}
            <circle cx="120" cy="48" r="5" fill="var(--rose-200)" stroke="var(--rose-600)" strokeWidth="1.4" />
          </svg>
        ) : (
          /* Calm leaf-framed paused botanical branch with dashed breeze arcs */
          <svg
            viewBox="0 0 240 300"
            className="w-full h-auto"
            fill="none"
            aria-hidden="true"
          >
            {/* Calm dashed breeze/signal arcs */}
            <path
              d="M66 116 A64 64 0 0 1 174 116"
              stroke="var(--leaf-300)"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeDasharray="6 7"
            />
            <path
              d="M84 134 A42 42 0 0 1 156 134"
              stroke="var(--leaf-300)"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeDasharray="5 6"
            />
            <path
              d="M102 152 A22 22 0 0 1 138 152"
              stroke="var(--leaf-700)"
              strokeWidth="2"
              strokeLinecap="round"
            />
            {/* Quiet diagonal pause slash */}
            <line x1="68" y1="176" x2="172" y2="76" stroke="var(--leaf-50)" strokeWidth="6" strokeLinecap="round" />
            <line x1="68" y1="176" x2="172" y2="76" stroke="var(--leaf-700)" strokeWidth="2" strokeLinecap="round" />
            {/* Grounded resting stem & leaves */}
            <path
              d="M120 242 V186"
              stroke="var(--leaf-700)"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M120 218 C96 212, 82 198, 86 184 C102 188, 114 200, 120 218 Z"
              fill="var(--leaf-100)"
              stroke="var(--leaf-700)"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <path
              d="M120 218 C144 212, 158 198, 154 184 C138 188, 126 200, 120 218 Z"
              fill="var(--leaf-100)"
              stroke="var(--leaf-700)"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <circle cx="120" cy="176" r="5" fill="var(--leaf-700)" />
            <path
              d="M58 242 H182"
              stroke="var(--leaf-300)"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </svg>
        )}
      </div>
    </div>
  );
}

/**
 * Boxless, luxury editorial system & error state layout (`404 | 500 | 403 | offline`).
 * Sits directly on the open surface — zero card box, zero eyebrow pill, zero contact clutter.
 */
export function SystemStatePage({
  variant,
  onRetry,
  embedded = false,
  className,
}: SystemStatePageProps) {
  const cfg = VARIANT_CONTENT[variant];

  return (
    <div
      className={cn(
        embedded
          ? "w-full py-6 sm:py-10"
          : "min-h-dvh bg-surface flex flex-col",
        className,
      )}
    >
      {!embedded ? (
        <header className="container-store pt-7 sm:pt-9 pb-2 flex items-center justify-start">
          <Link
            href="/"
            aria-label={`بازگشت به صفحه اصلی ${brandConfig.name}`}
            className="inline-flex items-center"
          >
            {brandConfig.logoPath ? (
              <Image
                src={brandConfig.logoPath}
                alt={brandConfig.name}
                width={brandConfig.logoWidth}
                height={brandConfig.logoHeight}
                priority
                className="h-10 sm:h-12 w-auto"
              />
            ) : (
              <bdi dir="ltr" className="font-latin text-xl font-bold text-rose-600">
                {brandConfig.name}
              </bdi>
            )}
          </Link>
        </header>
      ) : null}

      <div
        className={cn(
          "container-store w-full",
          !embedded && "flex-1 flex items-center py-10 sm:py-14",
        )}
      >
        <div className="w-full max-w-[1020px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Sculptural arch botanical visual — first on mobile, end column on desktop */}
          <div className="order-1 lg:order-2 lg:col-span-5">
            <BotanicalArtwork variant={variant} />
          </div>

          {/* Open editorial typography column — directly on surface, zero box */}
          <div className="order-2 lg:order-1 lg:col-span-7 text-center lg:text-start flex flex-col items-center lg:items-start">
            <span
              className={cn(
                "block font-black leading-[0.95] select-none price-nums mb-5",
                variant === "offline"
                  ? "text-[48px] sm:text-[64px] lg:text-[72px]"
                  : "text-[80px] sm:text-[104px] lg:text-[124px]",
                cfg.codeColorClass,
              )}
            >
              {cfg.codeFa}
            </span>

            <span
              aria-hidden="true"
              className={cn("block w-14 h-[2px] rounded-pill mb-6", cfg.accentBarClass)}
            />

            <h1 className="type-h1 text-text mb-3 max-w-[20ch]">
              {cfg.title}
            </h1>

            <p className="type-body text-text-2 max-w-[38ch] mb-8">
              {cfg.description}
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
              {variant === "500" || variant === "offline" ? (
                <>
                  <Button
                    variant="primary"
                    size="lg"
                    startIcon={<RefreshCw strokeWidth={1.75} />}
                    onClick={
                      onRetry ??
                      (() => {
                        if (typeof window !== "undefined") window.location.reload();
                      })
                    }
                  >
                    تلاش دوباره
                  </Button>
                  <Link href="/" className="w-full sm:w-auto">
                    <Button
                      variant="outline"
                      size="lg"
                      fullWidth
                      startIcon={<Home strokeWidth={1.75} />}
                    >
                      بازگشت به خانه
                    </Button>
                  </Link>
                </>
              ) : (
                <>
                  <Link href="/" className="w-full sm:w-auto">
                    <Button
                      variant="primary"
                      size="lg"
                      fullWidth
                      startIcon={<Home strokeWidth={1.75} />}
                    >
                      بازگشت به صفحه اصلی
                    </Button>
                  </Link>
                  <Link href="/dev/components" className="w-full sm:w-auto">
                    <Button variant="soft" size="lg" fullWidth>
                      {businessConfig.labels.buildBouquet}
                    </Button>
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
