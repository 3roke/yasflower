import type { Metadata } from "next";
import { ComingSoonPage } from "@/components/layout";

export const metadata: Metadata = { title: "پرسش‌های متداول | Yasflower_" };

export default function FaqPage() {
  return (
    <ComingSoonPage
      phaseLabel="به‌زودی · فاز ۱۳"
      title="پرسش‌های متداول"
      description="پاسخ به سوالات رایج درباره ارسال، بسته‌بندی، کارت تبریک، عروسک و لغو سفارش در فاز ۱۳ در این صفحه نمایش داده می‌شود."
    />
  );
}
