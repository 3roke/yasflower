"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Flower2, Home, ShoppingBag, Sprout, User } from "lucide-react";
import { cn } from "@/components/ui";
import { getCartBadgeCount, useCartStore } from "@/features/cart/store";
import { toPersianDigits } from "@/lib/digits";
import { useHydrated } from "@/lib/use-hydrated";
import { isNavHrefActive, shouldHideBottomNav } from "./nav-links";

/**
 * Floating Botanical Dock (`<1024px`) — sculpted pill container with equal
 * 5-column spacing, concise labels for generous breathing room down to 320px,
 * active tonal capsules, and raised forest-green builder medallion.
 * Auto-hides on `/builder`, `/checkout`, `/product/*`, `/admin/*`, `/dev/*`.
 */
export function MobileBottomNav() {
  const pathname = usePathname();
  const hydrated = useHydrated();
  const cart = useCartStore((s) => s.cart);
  const searchOpen = useCartStore((s) => s.searchOpen);
  const setSearchOpen = useCartStore((s) => s.setSearchOpen);

  if (shouldHideBottomNav(pathname)) {
    return null;
  }

  const cartCount = hydrated ? getCartBadgeCount(cart) : 0;
  const homeActive = isNavHrefActive(pathname, "/");
  const bouquetsActive = isNavHrefActive(pathname, "/bouquets");
  const cartActive = isNavHrefActive(pathname, "/cart");
  const accountActive = isNavHrefActive(pathname, "/account");

  return (
    <div className="lg:hidden fixed inset-x-0 bottom-0 z-30 pointer-events-none px-2 sm:px-4 pb-[calc(10px+env(safe-area-inset-bottom))]">
      <nav
        aria-label="ناوبری پایین موبایل"
        className="pointer-events-auto mx-auto max-w-[460px] rounded-[28px] bg-bg border border-border shadow-3 px-2 h-[70px]"
      >
        <div className="grid grid-cols-5 gap-1.5 items-center h-full">
          <Link
            href="/"
            aria-current={homeActive ? "page" : undefined}
            className={cn(
              "h-[56px] rounded-[20px] flex flex-col items-center justify-center gap-1.5 text-[12px] leading-none transition-[background-color,color,transform] duration-150 active:scale-95",
              homeActive
                ? "bg-rose-50 text-rose-700 font-bold"
                : "text-text-2 font-medium hover:text-text",
            )}
          >
            <Home
              className="w-5 h-5 shrink-0"
              strokeWidth={homeActive ? 2.1 : 1.75}
              aria-hidden="true"
            />
            <span className="whitespace-nowrap">خانه</span>
          </Link>

          <Link
            href="/bouquets"
            aria-label="دسته‌گل‌های آماده"
            aria-current={bouquetsActive ? "page" : undefined}
            className={cn(
              "h-[56px] rounded-[20px] flex flex-col items-center justify-center gap-1.5 text-[12px] leading-none transition-[background-color,color,transform] duration-150 active:scale-95",
              bouquetsActive
                ? "bg-rose-50 text-rose-700 font-bold"
                : "text-text-2 font-medium hover:text-text",
            )}
          >
            <Flower2
              className="w-5 h-5 shrink-0"
              strokeWidth={bouquetsActive ? 2.1 : 1.75}
              aria-hidden="true"
            />
            <span className="whitespace-nowrap">دسته‌گل</span>
          </Link>

          <Link
            href="/builder"
            aria-label="ساخت دسته‌گل اختصاصی"
            className="flex flex-col items-center justify-center h-full group"
          >
            <span className="-mt-6 p-1.5 rounded-pill bg-bg border border-border shadow-1 inline-flex">
              <span className="w-12 h-12 rounded-pill bg-leaf-700 text-bg shadow-2 inline-flex items-center justify-center shrink-0 transition-transform duration-150 group-active:scale-95">
                <Sprout className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
              </span>
            </span>
            <span className="text-[12px] font-bold text-leaf-700 leading-none whitespace-nowrap mt-1">
              بسازید
            </span>
          </Link>

          <Link
            href="/cart"
            onClick={() => {
              if (searchOpen) setSearchOpen(false);
            }}
            aria-current={cartActive ? "page" : undefined}
            aria-label={
              cartCount > 0
                ? `سبد خرید (${toPersianDigits(cartCount)} مورد)`
                : "سبد خرید"
            }
            className={cn(
              "h-[56px] rounded-[20px] flex flex-col items-center justify-center gap-1.5 text-[12px] leading-none transition-[background-color,color,transform] duration-150 active:scale-95",
              cartActive
                ? "bg-rose-50 text-rose-700 font-bold"
                : "text-text-2 font-medium hover:text-text",
            )}
          >
            <span className="relative inline-flex items-center justify-center">
              <ShoppingBag
                className="w-5 h-5 shrink-0"
                strokeWidth={cartActive ? 2.1 : 1.75}
                aria-hidden="true"
              />
              {cartCount > 0 ? (
                <span className="absolute -top-2 -end-2.5 min-w-[19px] h-[19px] px-1 rounded-pill bg-rose-600 text-bg border-2 border-bg text-[12px] font-bold price-nums inline-flex items-center justify-center leading-none">
                  {toPersianDigits(cartCount)}
                </span>
              ) : null}
            </span>
            <span className="whitespace-nowrap">سبد خرید</span>
          </Link>

          <Link
            href="/account"
            aria-label="حساب کاربری"
            aria-current={accountActive ? "page" : undefined}
            className={cn(
              "h-[56px] rounded-[20px] flex flex-col items-center justify-center gap-1.5 text-[12px] leading-none transition-[background-color,color,transform] duration-150 active:scale-95",
              accountActive
                ? "bg-rose-50 text-rose-700 font-bold"
                : "text-text-2 font-medium hover:text-text",
            )}
          >
            <User
              className="w-5 h-5 shrink-0"
              strokeWidth={accountActive ? 2.1 : 1.75}
              aria-hidden="true"
            />
            <span className="whitespace-nowrap">حساب</span>
          </Link>
        </div>
      </nav>
    </div>
  );
}
