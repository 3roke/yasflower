import type { Metadata } from "next";
import { ComingSoonPage } from "@/components/layout";

export const metadata: Metadata = { title: "راهنمای ثبت سفارش | Yasflower_" };

export default function OrderingGuidePage() {
  return (
    <ComingSoonPage
      phaseLabel="به‌زودی · فاز ۱۳"
      title="راهنمای ثبت سفارش"
      description="آموزش تصویری سفارش دسته‌گل آماده، ساخت دسته‌گل اختصاصی، انتخاب ست کاغذ و روبان و پیگیری وضعیت سفارش در فاز ۱۳ منتشر می‌شود."
    />
  );
}
