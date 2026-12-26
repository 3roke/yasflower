import type { Metadata } from "next";
import { ComingSoonPage } from "@/components/layout";

export const metadata: Metadata = { title: "نحوه ارسال و هزینه‌ها | Yasflower_" };

export default function ShippingGuidePage() {
  return (
    <ComingSoonPage
      phaseLabel="به‌زودی · فاز ۱۳"
      title="نحوه ارسال و تعرفه‌ها"
      description="توضیحات کامل دریافت حضوری رایگان و پیک بوکان، همچنین ارسال به سراسر ایران با پست پیشتاز و تیپاکس (پس‌کرایه) در فاز ۱۳ در این صفحه قرار می‌گیرد."
    />
  );
}
