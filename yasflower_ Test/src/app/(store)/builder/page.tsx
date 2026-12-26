import type { Metadata } from "next";
import { ComingSoonPage } from "@/components/layout";

export const metadata: Metadata = { title: "ساخت دسته‌گل اختصاصی | Yasflower_" };

export default function BuilderPage() {
  return (
    <ComingSoonPage
      phaseLabel="به‌زودی · فاز ۹"
      title="ساخت دسته‌گل اختصاصی"
      description="بخش مرحله‌به‌مرحله انتخاب گل، رنگ، تعداد شاخه و ست کاغذ و روبان (با امکان ساخت چند دسته‌گل در یک سفارش) در فاز ۹ ساخته می‌شود."
      note="نوار ناوبری پایین موبایل در این صفحه به‌صورت خودکار مخفی می‌شود تا جای نوار جمع‌وجور خلاصه دسته‌گل خالی باشد."
    />
  );
}
