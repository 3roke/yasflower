import type { Metadata } from "next";
import { ComingSoonPage } from "@/components/layout";
import { brandConfig } from "@/config/brand";

export const metadata: Metadata = { title: "حریم خصوصی | Yasflower_" };

export default function PrivacyPage() {
  return (
    <ComingSoonPage
      phaseLabel="به‌زودی · فاز ۱۳"
      title="سیاست حریم خصوصی"
      description={brandConfig.policies.noticeFa}
    />
  );
}
