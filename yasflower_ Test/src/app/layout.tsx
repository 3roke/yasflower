import type { Metadata, Viewport } from "next";
import "@fontsource-variable/plus-jakarta-sans";
import "@/styles/globals.css";
import { yekanBakh } from "@/styles/fonts";
import { brandConfig } from "@/config/brand";
import { ToastProvider } from "@/components/ui";

export const metadata: Metadata = {
  title: `${brandConfig.name} | بوتیک آنلاین گل و ساخت دسته‌گل اختصاصی`,
  description:
    "سفارش دسته‌گل‌های آماده، ساخت دسته‌گل اختصاصی با انتخاب گل و رنگ، کارت تبریک و عروسک در بوکان. نسخه آزمایشی فرانت‌اند.",
};

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#FFFFFF",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl" className={yekanBakh.variable}>
      <body>
        <ToastProvider>{children}</ToastProvider>
      </body>
    </html>
  );
}
