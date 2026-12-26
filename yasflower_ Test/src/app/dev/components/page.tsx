import type { Metadata } from "next";
import { ComponentsShowcase } from "./ComponentsShowcase";

export const metadata: Metadata = {
  title: "Yasflower_ | پیش‌نمایش اجزای پایه UI",
  robots: { index: false, follow: false },
};

export default function DevComponentsPage() {
  return <ComponentsShowcase />;
}
