"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronLeft,
  Flower2,
  Gift,
  HelpCircle,
  Info,
  Phone,
  ShoppingBag,
  Sparkles,
  Sprout,
  Truck,
  User,
} from "lucide-react";
import { cn, Sheet } from "@/components/ui";
import { brandConfig } from "@/config/brand";
import { getCartBadgeCount, useCartStore } from "@/features/cart/store";
import { toPersianDigits } from "@/lib/digits";
import { useHydrated } from "@/lib/use-hydrated";
import {
  BUILDER_NAV_LINK,
  isNavHrefActive,
  SHOP_NAV_LINKS,
} from "./nav-links";

function getShopIcon(href: string) {
  switch (href) {
    case "/bouquets":
      return <Flower2 className="w-5 h-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />;
    case "/flowers":
      return <Sprout className="w-5 h-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />;
    case "/gifts":
      return <Gift className="w-5 h-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />;
    default:
      return <Sparkles className="w-5 h-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />;
  }
}

const GUIDE_LINKS = [
  { href: "/shipping-guide", labelFa: "راهنمای ارسال", icon: Truck },
  { href: "/faq", labelFa: "پرسش‌های متداول", icon: HelpCircle },
  { href: "/about", labelFa: "درباره ما", icon: Info },
  { href: "/contact", labelFa: "تماس با ما", icon: Phone },
] as const;

/**
 * Boutique mobile side-drawer menu (`<1024px`) — full parity with desktop
 * navigation, prominent forest-green brand & builder banner, zero contact box clutter.
 */
export function MobileMenuDrawer() {
  const pathname = usePathname();
  const hydrated = useHydrated();
  const cart = useCartStore((s) => s.cart);
  const mobileMenuOpen = useCartStore((s) => s.mobileMenuOpen);
  const setMobileMenuOpen = useCartStore((s) => s.setMobileMenuOpen);

  const cartCount = hydrated ? getCartBadgeCount(cart) : 0;

  return (
    <Sheet
      open={mobileMenuOpen}
      onClose={() => setMobileMenuOpen(false)}
      side="start"
      title="منوی فروشگاه"
    >
      <div className="space-y-6 pb-4">
        {/* Clean light brand banner + featured custom builder action */}
        <div className="rounded-card bg-surface border border-border p-4 space-y-3.5">
          <div className="flex items-center justify-between gap-3">
            {brandConfig.logoPath ? (
              <Image
                src={brandConfig.logoPath}
                alt={brandConfig.name}
                width={brandConfig.logoWidth}
                height={brandConfig.logoHeight}
                className="h-9 w-auto shrink-0"
              />
            ) : (
              <span className="font-latin font-bold text-lg text-rose-700">
                <bdi dir="ltr">{brandConfig.name}</bdi>
              </span>
            )}
            <span className="text-[12px] text-text-3 whitespace-nowrap">
              {brandConfig.location.city}
            </span>
          </div>

          <Link
            href={BUILDER_NAV_LINK.href}
            onClick={() => setMobileMenuOpen(false)}
            className="min-h-[46px] px-4 rounded-pill bg-leaf-700 text-bg hover:bg-leaf-800 flex items-center justify-between gap-2 text-[14px] font-bold transition-colors active:scale-[0.98]"
          >
            <span className="inline-flex items-center gap-2.5">
              <Sprout className="w-5 h-5 shrink-0" strokeWidth={1.85} aria-hidden="true" />
              <span>{BUILDER_NAV_LINK.labelFa}</span>
            </span>
            <ChevronLeft className="w-4 h-4 shrink-0" strokeWidth={2} aria-hidden="true" />
          </Link>
        </div>

        {/* Shop section */}
        <nav aria-label="فروشگاه" className="space-y-2">
          <p className="type-caption text-text-3 px-2">فروشگاه</p>
          <ul className="space-y-1">
            {SHOP_NAV_LINKS.map((item) => {
              const active = isNavHrefActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      "min-h-[48px] px-3.5 rounded-input flex items-center justify-between gap-3 text-[15px] transition-colors duration-150",
                      active
                        ? "bg-rose-50 text-rose-700 font-bold"
                        : "text-text font-medium hover:bg-rose-50 hover:text-rose-700",
                    )}
                  >
                    <span className="inline-flex items-center gap-3 min-w-0">
                      {getShopIcon(item.href)}
                      <span className="truncate">{item.labelFa}</span>
                    </span>
                    <ChevronLeft className="w-4 h-4 shrink-0 opacity-65" strokeWidth={1.75} aria-hidden="true" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Account & Cart section */}
        <div className="space-y-2 pt-2 border-t border-border">
          <p className="type-caption text-text-3 px-2">حساب و سبد خرید</p>
          <div className="space-y-1">
            <Link
              href="/cart"
              aria-current={isNavHrefActive(pathname, "/cart") ? "page" : undefined}
              onClick={() => setMobileMenuOpen(false)}
              className={cn(
                "min-h-[48px] px-3.5 rounded-input flex items-center justify-between gap-3 text-[14px] transition-colors",
                isNavHrefActive(pathname, "/cart")
                  ? "bg-rose-50 text-rose-700 font-bold"
                  : "text-text font-medium hover:bg-rose-50 hover:text-rose-700",
              )}
            >
              <span className="inline-flex items-center gap-3">
                <ShoppingBag className="w-5 h-5 text-rose-600 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span>سبد خرید</span>
              </span>
              {cartCount > 0 ? (
                <span className="min-w-[24px] h-6 px-2 rounded-pill bg-rose-600 text-bg text-[12px] font-bold price-nums inline-flex items-center justify-center leading-none">
                  {toPersianDigits(cartCount)}
                </span>
              ) : (
                <ChevronLeft className="w-4 h-4 shrink-0 opacity-65" strokeWidth={1.75} aria-hidden="true" />
              )}
            </Link>

            <Link
              href="/account"
              aria-current={isNavHrefActive(pathname, "/account") ? "page" : undefined}
              onClick={() => setMobileMenuOpen(false)}
              className={cn(
                "min-h-[48px] px-3.5 rounded-input flex items-center justify-between gap-3 text-[14px] transition-colors",
                isNavHrefActive(pathname, "/account")
                  ? "bg-rose-50 text-rose-700 font-bold"
                  : "text-text font-medium hover:bg-rose-50 hover:text-rose-700",
              )}
            >
              <span className="inline-flex items-center gap-3">
                <User className="w-5 h-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span>حساب کاربری و سفارش‌ها</span>
              </span>
              <ChevronLeft className="w-4 h-4 shrink-0 opacity-65" strokeWidth={1.75} aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Guide & Info section — full parity with desktop */}
        <nav aria-label="یاس‌فلاور و راهنما" className="space-y-2 pt-2 border-t border-border">
          <p className="type-caption text-text-3 px-2">یاس‌فلاور و راهنما</p>
          <ul className="space-y-1">
            {GUIDE_LINKS.map((item) => {
              const Icon = item.icon;
              const active = isNavHrefActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      "min-h-[48px] px-3.5 rounded-input flex items-center justify-between gap-3 text-[14px] transition-colors",
                      active
                        ? "bg-rose-50 text-rose-700 font-bold"
                        : "text-text-2 font-medium hover:bg-rose-50 hover:text-rose-700",
                    )}
                  >
                    <span className="inline-flex items-center gap-3">
                      <Icon className="w-5 h-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                      <span>{item.labelFa}</span>
                    </span>
                    <ChevronLeft className="w-4 h-4 shrink-0 opacity-60" strokeWidth={1.75} aria-hidden="true" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </Sheet>
  );
}
