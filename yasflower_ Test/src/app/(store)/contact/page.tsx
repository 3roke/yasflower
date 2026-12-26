import type { Metadata } from "next";
import { ComingSoonPage } from "@/components/layout";
import { brandConfig } from "@/config/brand";

export const metadata: Metadata = { title: "تماس با ما | Yasflower_" };

export default function ContactPage() {
  return (
    <ComingSoonPage
      phaseLabel="به‌زودی · فاز ۱۳"
      title="تماس با یاس‌فلاور"
      description={`نشانی فروشگاه: ${brandConfig.contact.addressLabelFa} — ساعت کاری: ${brandConfig.contact.workingHoursFa} — شماره تماس: ${brandConfig.contact.phoneLabelFa}`}
    />
  );
}
