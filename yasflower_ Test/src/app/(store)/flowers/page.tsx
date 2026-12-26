import { Suspense } from "react";
import type { Metadata } from "next";
import {
  CatalogListingSkeleton,
  CatalogListingView,
} from "@/components/commerce";
import { getRepositories } from "@/services";

export const metadata: Metadata = {
  title: "گل‌های شاخه‌ای | Yasflower_",
  description:
    "مشاهده و انتخاب گل‌های شاخه‌ای تازه با فیلتر رنگ، قیمت و موجودی برای ساخت دسته‌گل اختصاصی.",
};

export default async function FlowersPage() {
  const repos = getRepositories();
  const [products, occasions] = await Promise.all([
    repos.catalog.getProducts({ type: "flower_stem" }),
    repos.catalog.getOccasions(),
  ]);

  return (
    <Suspense fallback={<CatalogListingSkeleton />}>
      <CatalogListingView
        kind="flower_stem"
        title="گل‌های شاخه‌ای"
        description="هر گل را شاخه‌به‌شاخه با رنگ و تعداد دلخواه انتخاب کنید و به دسته‌گل اختصاصی خود اضافه کنید."
        breadcrumbs={[
          { label: "خانه", href: "/" },
          { label: "گل‌های شاخه‌ای", href: "/flowers" },
        ]}
        products={products}
        occasions={occasions}
        pageSize={8}
        helperBanner={{
          tone: "leaf",
          text: "برای ترکیب چند نوع گل و انتخاب ست کاغذ و روبان (یا پوشش ساده رایگان)، می‌توانید مستقیماً وارد بخش ساخت دسته‌گل اختصاصی شوید.",
          actionLabel: "ساخت دسته‌گل اختصاصی",
          actionHref: "/builder",
        }}
      />
    </Suspense>
  );
}
