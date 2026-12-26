import { Suspense } from "react";
import type { Metadata } from "next";
import {
  CatalogListingSkeleton,
  CatalogListingView,
} from "@/components/commerce";
import { getRepositories } from "@/services";

export const metadata: Metadata = {
  title: "عروسک و کارت تبریک | Yasflower_",
  description:
    "مجموعه عروسک‌های پولیشی (قابل سفارش تکی یا همراه گل) و کارت‌های تبریک با متن آماده در یاس‌فلاور.",
};

export default async function GiftsPage() {
  const repos = getRepositories();
  const [products, occasions] = await Promise.all([
    repos.catalog.getProducts(),
    repos.catalog.getOccasions(),
  ]);

  const giftProducts = products.filter(
    (p) => p.type === "plush_toy" || p.type === "greeting_card",
  );

  return (
    <Suspense fallback={<CatalogListingSkeleton />}>
      <CatalogListingView
        kind="gifts"
        title="عروسک و کارت تبریک"
        description="عروسک‌ها به‌صورت تکی هم قابل سفارش‌اند؛ کارت‌های تبریک با متن آماده همراه با دسته‌گل، گل شاخه‌ای یا عروسک ارسال می‌شوند."
        breadcrumbs={[
          { label: "خانه", href: "/" },
          { label: "عروسک و کارت تبریک", href: "/gifts" },
        ]}
        products={giftProducts}
        occasions={occasions}
        pageSize={8}
      />
    </Suspense>
  );
}
