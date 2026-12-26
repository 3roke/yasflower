import { Suspense } from "react";
import type { Metadata } from "next";
import {
  CatalogListingSkeleton,
  CatalogListingView,
} from "@/components/commerce";
import { getRepositories } from "@/services";

export const metadata: Metadata = {
  title: "جستجو در فروشگاه | Yasflower_",
  description:
    "جستجو میان دسته‌گل‌های آماده، گل‌های شاخه‌ای، عروسک‌ها و کارت‌های تبریک یاس‌فلاور.",
};

export default async function SearchPage() {
  const repos = getRepositories();
  const [products, occasions] = await Promise.all([
    repos.catalog.getProducts(),
    repos.catalog.getOccasions(),
  ]);

  return (
    <Suspense fallback={<CatalogListingSkeleton />}>
      <CatalogListingView
        kind="search"
        title="جستجو در فروشگاه"
        description="بر اساس نام محصول، نوع گل، رنگ یا مناسبت جستجو کنید و نتایج را مرتب یا فیلتر نمایید."
        breadcrumbs={[
          { label: "خانه", href: "/" },
          { label: "جستجو", href: "/search" },
        ]}
        products={products}
        occasions={occasions}
        pageSize={8}
      />
    </Suspense>
  );
}
