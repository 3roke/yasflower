import type { Metadata } from "next";
import { ComingSoonPage } from "@/components/layout";

export const metadata: Metadata = { title: "سبد خرید | Yasflower_" };

export default function CartPage() {
  return (
    <ComingSoonPage
      phaseLabel="به‌زودی · فاز ۱۰"
      title="صفحه سبد خرید"
      description="هم‌اکنون می‌توانید موارد افزوده‌شده را در سبد خرید کشویی هدر ببینید و ویرایش کنید. صفحه کامل سبد خرید با پیشنهاد هدیه و کد تخفیف در فاز ۱۰ پیاده‌سازی می‌شود."
    />
  );
}
