import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ComingSoonPage } from "@/components/layout";
import { getRepositories } from "@/services";

export const metadata: Metadata = { title: "جزئیات محصول | Yasflower_" };

export default async function ProductDetailPlaceholderPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getRepositories().catalog.getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <ComingSoonPage
      phaseLabel="به‌زودی · فاز ۸"
      title={product.name}
      description="صفحه اختصاصی محصول شامل گالری تصاویر، انتخاب رنگ/تعداد، توضیحات کامل، نظرات مشتریان و هدایای پیشنهادی در فاز ۸ پیاده‌سازی می‌شود."
      note="نوار ناوبری پایین موبایل در این صفحه به‌صورت خودکار مخفی می‌شود تا جای نوار چسبان خرید خالی باشد."
    />
  );
}
