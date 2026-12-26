import type { Metadata } from "next";
import { ComingSoonPage } from "@/components/layout";

export const metadata: Metadata = { title: "شرایط لغو و بازگشت | Yasflower_" };

export default function ReturnsPage() {
  return (
    <ComingSoonPage
      phaseLabel="به‌زودی · فاز ۱۳"
      title="شرایط لغو و بازگشت سفارش"
      description="ثبت درخواست لغو تا ۱۰ دقیقه پس از ثبت سفارش (با تأیید مدیریت) و راهنمای پیگیری مشکل از طریق پشتیبانی در فاز ۱۳ نهایی می‌شود."
    />
  );
}
