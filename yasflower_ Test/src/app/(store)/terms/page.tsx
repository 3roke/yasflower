import type { Metadata } from "next";
import { ComingSoonPage } from "@/components/layout";
import { brandConfig } from "@/config/brand";

export const metadata: Metadata = { title: "قوانین و مقررات | Yasflower_" };

export default function TermsPage() {
  return (
    <ComingSoonPage
      phaseLabel="به‌زودی · فاز ۱۳"
      title="قوانین و مقررات"
      description={brandConfig.policies.noticeFa}
    />
  );
}
