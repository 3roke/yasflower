import type { Metadata } from "next";
import { ComingSoonPage } from "@/components/layout";

export const metadata: Metadata = { title: "تکمیل سفارش | Yasflower_" };

export default function CheckoutPage() {
  return (
    <ComingSoonPage
      phaseLabel="به‌زودی · فاز ۱۰"
      title="تکمیل و ثبت سفارش"
      description="فرآیند انتخاب شهر مقصد، محاسبه روش‌های ارسال بوکان و سایر شهرها (پست پیشتاز و تیپاکس پس‌کرایه)، بازه تحویل و توضیحات سفارش در فاز ۱۰ ساخته می‌شود."
      note="نوار ناوبری پایین موبایل در این صفحه به‌صورت خودکار مخفی می‌شود."
    />
  );
}
