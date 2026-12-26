import Link from "next/link";
import { ChevronDown, ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui";
import type { FaqItem } from "@/types";

export interface FaqSectionProps {
  title: string;
  faqs: FaqItem[];
}

export function FaqSection({ title, faqs }: FaqSectionProps) {
  if (faqs.length === 0) return null;

  return (
    <section className="bg-surface border-t border-border py-10 lg:py-20">
      <div className="container-store grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className="lg:col-span-4 text-start">
          <h2 className="type-h2 text-text mb-3">{title}</h2>
          <p className="type-small text-text-2 leading-relaxed mb-6 max-w-[38ch]">
            پاسخ کوتاه به پرسش‌های پرتکرار درباره ثبت سفارش، ساخت دسته‌گل اختصاصی،
            بسته‌بندی و روش‌های ارسال.
          </p>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link href="/faq">
              <Button
                variant="outline"
                size="md"
                endIcon={<ChevronLeft strokeWidth={1.75} />}
                directionalIcon
              >
                همه پرسش‌ها
              </Button>
            </Link>
            <Link href="/contact">
              <Button variant="ghost" size="md">
                تماس با فروشگاه
              </Button>
            </Link>
          </div>
        </div>

        <div className="lg:col-span-8 space-y-3">
          {faqs.map((faq) => (
            <details
              key={faq.id}
              className="store-accordion rounded-card bg-bg border border-border overflow-hidden"
            >
              <summary className="min-h-[56px] px-5 py-3.5 flex items-center justify-between gap-4 cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-leaf-600">
                <span className="text-[14px] lg:text-[15px] font-bold text-text leading-snug text-start">
                  {faq.questionFa}
                </span>
                <ChevronDown
                  className="store-accordion-chevron w-5 h-5 text-text-2 shrink-0"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </summary>
              <div className="px-5 pb-5 pt-0.5 text-[14px] text-text-2 leading-[1.9]">
                {faq.answerFa}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
