import type { Metadata } from "next";
import { ComingSoonPage } from "@/components/layout";

export const metadata: Metadata = { title: "حساب کاربری | Yasflower_" };

export default function AccountPage() {
  return (
    <ComingSoonPage
      phaseLabel="به‌زودی · فاز ۱۱"
      title="حساب کاربری و پیگیری سفارش‌ها"
      description="ورود با شماره موبایل (کد تایید پیامکی)، مدیریت آدرس‌ها، تاریخچه سفارش‌ها، وضعیت بررسی نظرات و علاقه‌مندی‌ها در فاز ۱۱ تکمیل می‌شود."
    />
  );
}
