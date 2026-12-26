import { Suspense } from "react";
import type { Metadata } from "next";
import {
  CatalogListingSkeleton,
  CatalogListingView,
} from "@/components/commerce";
import { getRepositories } from "@/services";

export const metadata: Metadata = {
  title: "دسته‌گل‌های آماده | Yasflower_",
  description:
    "سفارش دسته‌گل‌های آماده بوتیک یاس‌فلاور با چیدمان و بسته‌بندی ثابت و فیلتر بر اساس رنگ، مناسبت و قیمت.",
};

export default async function BouquetsPage() {
  const repos = getRepositories();
  const [products, occasions] = await Promise.all([
    repos.catalog.getProducts({ type: "ready_bouquet" }),
    repos.catalog.getOccasions(),
  ]);

  return (
    <Suspense fallback={<CatalogListingSkeleton />}>
      <CatalogListingView
        kind="ready_bouquet"
        title="دسته‌گل‌های آماده"
        description="چیدمان‌های کامل و طراحی‌شده توسط تیم گل‌آرایی با بسته‌بندی ثابت؛ آماده ارسال سریع در بوکان و سراسر ایران."
        breadcrumbs={[
          { label: "خانه", href: "/" },
          { label: "دسته‌گل‌های آماده", href: "/bouquets" },
        ]}
        products={products}
        occasions={occasions}
        pageSize={8}
      />
    </Suspense>
  );
}
