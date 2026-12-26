import Link from "next/link";
import {
  ChevronLeft,
  Clock,
  MapPin,
  Package,
  Store,
  Truck,
} from "lucide-react";
import { SectionHeader } from "@/components/commerce";
import { Badge, Button } from "@/components/ui";
import { toPersianDigits } from "@/lib/digits";
import { formatToman } from "@/lib/format";
import type { ShippingSettings, StoreProfileSettings } from "@/types";

export interface DeliveryInfoSectionProps {
  title: string;
  shippingSettings: ShippingSettings;
  storeProfile: StoreProfileSettings;
}

export function DeliveryInfoSection({
  title,
  shippingSettings,
  storeProfile,
}: DeliveryInfoSectionProps) {
  const { methods, timeSlots } = shippingSettings;
  const enabledSlots = timeSlots.filter((slot) => slot.enabled);
  const pickupAddress =
    shippingSettings.pickupAddressFa || storeProfile.addressLabelFa;

  return (
    <section className="bg-bg py-10 lg:py-20">
      <div className="container-store">
        <SectionHeader title={title} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Asymmetric Panel 1: Bukan local delivery & pickup */}
          <div className="lg:col-span-7 bg-surface border border-border rounded-card p-5 sm:p-6 lg:p-7 flex flex-col gap-5">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h3 className="type-h3 text-text">ارسال در شهر بوکان</h3>
                <p className="type-small text-text-2 mt-1">
                  امکان دریافت حضوری رایگان یا ارسال با پیک فروشگاه در همان روز
                </p>
              </div>
              <span className="w-11 h-11 rounded-pill bg-leaf-100 text-leaf-700 inline-flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
              </span>
            </div>

            <div className="space-y-4">
              {methods.in_store_pickup.enabled ? (
                <div className="rounded-input bg-bg border border-border p-4 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="inline-flex items-center gap-2 text-[14px] lg:text-[15px] font-bold text-text">
                      <Store
                        className="w-4 h-4 text-leaf-700 shrink-0"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <span>{methods.in_store_pickup.labelFa}</span>
                    </div>
                    <Badge variant="leaf">رایگان</Badge>
                  </div>

                  <p className="text-[13px] text-text-2 leading-relaxed">
                    نشانی: {pickupAddress}
                  </p>
                  <p className="text-[12px] text-text-3 leading-relaxed">
                    ساعات کاری: {storeProfile.workingHoursFa}
                  </p>
                </div>
              ) : null}

              {methods.bukan_courier.enabled ? (
                <div className="rounded-input bg-bg border border-border p-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="inline-flex items-center gap-2 text-[14px] lg:text-[15px] font-bold text-text">
                      <Truck
                        className="w-4 h-4 text-rose-600 shrink-0"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <span>{methods.bukan_courier.labelFa}</span>
                    </div>
                    <span className="text-[14px] font-bold text-text price-nums whitespace-nowrap">
                      {formatToman(shippingSettings.bukanCourierFeeToman)}
                    </span>
                  </div>

                  <p className="text-[13px] text-text-2 leading-relaxed">
                    ارسال سریع در همان روز با هماهنگی؛ حداقل{" "}
                    <span className="font-bold text-text price-nums">
                      {toPersianDigits(shippingSettings.minLeadTimeHours)}
                    </span>{" "}
                    ساعت پیش از بازه انتخابی ثبت سفارش کنید.
                  </p>

                  {enabledSlots.length > 0 ? (
                    <div className="pt-1 space-y-2">
                      <div className="inline-flex items-center gap-1.5 text-[12px] font-medium text-text-3">
                        <Clock
                          className="w-3.5 h-3.5 shrink-0"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                        <span>بازه‌های تحویل روزانه:</span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {enabledSlots.map((slot) => (
                          <span
                            key={slot.id}
                            className="inline-flex items-center rounded-pill bg-surface border border-border px-3 py-1.5 text-[12px] font-medium text-text price-nums"
                          >
                            {slot.labelFa}
                          </span>
                        ))}
                      </div>
                    </div>
                  ) : null}
                </div>
              ) : null}
            </div>
          </div>

          {/* Asymmetric Panel 2: Other cities in Iran */}
          <div className="lg:col-span-5 bg-surface border border-border rounded-card p-5 sm:p-6 lg:p-7 flex flex-col gap-5">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h3 className="type-h3 text-text">ارسال به سایر شهرهای ایران</h3>
                <p className="type-small text-text-2 mt-1">
                  بسته‌بندی محافظت‌شده برای ارسال بین‌شهری به سراسر کشور
                </p>
              </div>
              <span className="w-11 h-11 rounded-pill bg-rose-100 text-rose-700 inline-flex items-center justify-center shrink-0">
                <Package className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
              </span>
            </div>

            <div className="space-y-4 flex-1 flex flex-col">
              {methods.pishtaz_post.enabled ? (
                <div className="rounded-input bg-bg border border-border p-4 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[14px] lg:text-[15px] font-bold text-text">
                      {methods.pishtaz_post.labelFa}
                    </span>
                    <span className="text-[14px] font-bold text-text price-nums whitespace-nowrap">
                      {formatToman(shippingSettings.pishtazDefaultFeeToman)}
                    </span>
                  </div>
                  <p className="text-[13px] text-text-2 leading-relaxed">
                    پرداخت هزینه ارسال به‌صورت آنلاین همراه با ثبت سفارش.{" "}
                    {methods.pishtaz_post.estimateFa}
                  </p>
                </div>
              ) : null}

              {methods.tipax_cod.enabled ? (
                <div className="rounded-input bg-bg border border-border p-4 space-y-2.5 flex-1">
                  <div className="flex flex-col items-start gap-2">
                    <span className="text-[14px] lg:text-[15px] font-bold text-text">
                      {methods.tipax_cod.labelFa}
                    </span>
                    <Badge variant="warning">
                      {methods.tipax_cod.badgeFa ?? "پرداخت هزینه ارسال هنگام تحویل"}
                    </Badge>
                  </div>
                  <p className="text-[12px] text-text-3 leading-relaxed">
                    {methods.tipax_cod.estimateFa}
                  </p>
                  <p className="text-[13px] text-text-2 leading-relaxed">
                    {methods.tipax_cod.disclaimerFa ??
                      "هزینه ارسال تیپاکس به مبلغ پرداخت آنلاین اضافه نمی‌شود و هنگام تحویل سفارش مستقیماً توسط شرکت تیپاکس دریافت خواهد شد."}
                  </p>
                </div>
              ) : null}
            </div>
          </div>
        </div>

        <div className="mt-6 flex justify-start">
          <Link href="/shipping-guide">
            <Button
              variant="outline"
              size="md"
              endIcon={<ChevronLeft strokeWidth={1.75} />}
              directionalIcon
            >
              راهنمای کامل ارسال و زمان‌بندی
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
