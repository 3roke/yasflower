import type { Metadata } from "next";
import { ComingSoonPage } from "@/components/layout";

export const metadata: Metadata = { title: "درباره ما | Yasflower_" };

export default function AboutPage() {
  return (
    <ComingSoonPage
      phaseLabel="به‌زودی · فاز ۱۳"
      title="درباره یاس‌فلاور"
      description="داستان برند، استانداردهای آماده‌سازی و معرفی فروشگاه حضوری در بوکان در فاز ۱۳ تکمیل می‌شود."
    />
  );
}
