import { Suspense } from "react";
import type { Metadata } from "next";
import {
  CatalogListingSkeleton,
  CatalogListingView,
} from "@/components/commerce";
import { getRepositories } from "@/services";

export const metadata: Metadata = {
  title: "عروسک‌های پولیشی | Yasflower_",
  description:
    "سفارش تکی عروسک پولیشی یا افزودن آن به عنوان هدیه همراه دسته‌گل در یاس‌فلاور.",
};

export default async function PlushPage() {
  const repos = getRepositories();
  const [products, occasions] = await Promise.all([
    repos.catalog.getProducts({ type: "plush_toy" }),
    repos.catalog.getOccasions(),
  ]);

  return (
    <Suspense fallback={<CatalogListingSkeleton />}>
      <CatalogListingView
        kind="plush_toy"
        title="عروسک‌های پولیشی"
        description="عروسک‌های نرم و باکیفیت که می‌توانید به‌تنهایی یا همراه با گل و کارت تبریک سفارش دهید."
        breadcrumbs={[
          { label: "خانه", href: "/" },
          { label: "عروسک و کارت تبریک", href: "/gifts" },
          { label: "عروسک‌ها", href: "/plush" },
        ]}
        products={products}
        occasions={occasions}
        pageSize={8}
      />
    </Suspense>
  );
}
