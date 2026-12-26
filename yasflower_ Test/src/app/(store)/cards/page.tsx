import { Suspense } from "react";
import type { Metadata } from "next";
import {
  CatalogListingSkeleton,
  CatalogListingView,
} from "@/components/commerce";
import { businessConfig } from "@/config/business";
import { getRepositories } from "@/services";

export const metadata: Metadata = {
  title: "کارت‌های تبریک | Yasflower_",
  description:
    "کارت‌های تبریک طراحی‌شده با متن پیش‌فرض آماده برای مناسبت‌های مختلف.",
};

export default async function CardsPage() {
  const repos = getRepositories();
  const [products, occasions] = await Promise.all([
    repos.catalog.getProducts({ type: "greeting_card" }),
    repos.catalog.getOccasions(),
  ]);

  return (
    <Suspense fallback={<CatalogListingSkeleton />}>
      <CatalogListingView
        kind="greeting_card"
        title="کارت‌های تبریک"
        description="کارت‌های تبریک دارای طرح و متن چاپ‌شده آماده هستند و بدون نیاز به وارد کردن پیام دلخواه، همراه سفارش شما قرار می‌گیرند."
        breadcrumbs={[
          { label: "خانه", href: "/" },
          { label: "عروسک و کارت تبریک", href: "/gifts" },
          { label: "کارت‌های تبریک", href: "/cards" },
        ]}
        products={products}
        occasions={occasions}
        pageSize={8}
        helperBanner={{
          tone: "rose",
          text: businessConfig.standaloneSales.cardStandaloneBlockedMessageFa,
          actionLabel: "مشاهده دسته‌گل‌های آماده",
          actionHref: "/bouquets",
        }}
      />
    </Suspense>
  );
}
