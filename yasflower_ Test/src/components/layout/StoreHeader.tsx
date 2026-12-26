"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingBag, Sprout, User } from "lucide-react";
import { cn } from "@/components/ui";
import { brandConfig } from "@/config/brand";
import { getCartBadgeCount, useCartStore } from "@/features/cart/store";
import { toPersianDigits } from "@/lib/digits";
import { useHydrated } from "@/lib/use-hydrated";
import type { Occasion, Product } from "@/types";
import {
  BUILDER_NAV_LINK,
  INFO_NAV_LINKS,
  isNavHrefActive,
  SHOP_NAV_LINKS,
} from "./nav-links";
import { DesktopHeaderSearch } from "./SearchDropdown";

export interface StoreHeaderProps {
  products: Product[];
  occasions: Occasion[];
}

/**
 * Pure white two-tier desktop header (`>=1024px`):
 * - Tier 1 (always sticky): rose brand logo, inline search bar w/ downward dropdown, account, cart pill
 * - Tier 2 (smart reveal): smoothly hides behind Tier 1 on scroll down and glides
 *   right back into view on any slight scroll up, with zero layout shift.
 */
export function StoreHeader({ products, occasions }: StoreHeaderProps) {
  const pathname = usePathname();
  const hydrated = useHydrated();
  const cart = useCartStore((s) => s.cart);
  const setMiniCartOpen = useCartStore((s) => s.setMiniCartOpen);

  const [scrolled, setScrolled] = useState(false);
  const [showNavRibbon, setShowNavRibbon] = useState(true);
  const lastScrollYRef = useRef(0);

  // Always show Tier 2 when navigating to a new route
  useEffect(() => {
    setShowNavRibbon(true);
    lastScrollYRef.current = window.scrollY;
  }, [pathname]);

  useEffect(() => {
    lastScrollYRef.current = window.scrollY;

    function handleScroll() {
      const currentY = Math.max(0, window.scrollY);
      const lastY = lastScrollYRef.current;

      setScrolled(currentY > 24);

      if (currentY <= 48) {
        setShowNavRibbon(true);
        lastScrollYRef.current = currentY;
        return;
      }

      const delta = currentY - lastY;
      if (delta > 8) {
        setShowNavRibbon(false);
        lastScrollYRef.current = currentY;
      } else if (delta < -6) {
        setShowNavRibbon(true);
        lastScrollYRef.current = currentY;
      } else if (Math.abs(delta) >= 4) {
        lastScrollYRef.current = currentY;
      }
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const cartCount = hydrated ? getCartBadgeCount(cart) : 0;
  const isAccountActive = isNavHrefActive(pathname, "/account");
  const isBuilderActive = isNavHrefActive(pathname, BUILDER_NAV_LINK.href);

  return (
    <>
      <header className="hidden lg:block sticky top-0 z-30">
        {/* Tier 1: Always-pinned pure-white main bar */}
        <div
          className={cn(
            "relative z-30 bg-bg text-text border-b border-border transition-[box-shadow] duration-200",
            scrolled && !showNavRibbon && "shadow-1",
          )}
        >
          <div
            className={cn(
              "container-store flex items-center justify-between gap-6 transition-[height] duration-200",
              scrolled ? "h-16" : "h-[72px]",
            )}
          >
            {/* Start: Rich rose calligraphy logo */}
            <Link
              href="/"
              aria-label={`صفحه اصلی ${brandConfig.persianName}`}
              className="inline-flex items-center shrink-0 min-h-[44px] rounded-pill px-1"
            >
              {brandConfig.logoPath ? (
                <Image
                  src={brandConfig.logoPath}
                  alt={brandConfig.name}
                  width={brandConfig.logoWidth}
                  height={brandConfig.logoHeight}
                  priority
                  className={cn(
                    "w-auto shrink-0 transition-[height] duration-200",
                    scrolled ? "h-[38px]" : "h-[46px]",
                  )}
                />
              ) : (
                <span className="font-latin font-bold text-xl text-rose-700">
                  <bdi dir="ltr">{brandConfig.name}</bdi>
                </span>
              )}
            </Link>

            {/* Center: Inline search bar with anchored downward dropdown */}
            <div className="flex-1 flex justify-center min-w-0">
              <DesktopHeaderSearch products={products} occasions={occasions} />
            </div>

            {/* End: Account & Cart pill */}
            <div className="flex items-center gap-2 shrink-0">
              <Link
                href="/account"
                aria-current={isAccountActive ? "page" : undefined}
                aria-label="حساب کاربری"
                className={cn(
                  "min-h-[44px] px-3.5 rounded-pill inline-flex items-center gap-2 text-[14px] whitespace-nowrap transition-[background-color,color] duration-150",
                  isAccountActive
                    ? "bg-rose-50 text-rose-700 font-bold"
                    : "text-text font-medium hover:bg-rose-50 hover:text-rose-700",
                )}
              >
                <User className="w-5 h-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span className="hidden xl:inline">حساب من</span>
              </Link>

              <button
                type="button"
                onClick={() => setMiniCartOpen(true)}
                aria-label={
                  cartCount > 0
                    ? `باز کردن سبد خرید (${toPersianDigits(cartCount)} مورد)`
                    : "باز کردن سبد خرید"
                }
                className="min-h-[44px] px-4 rounded-pill inline-flex items-center gap-2 bg-rose-50 text-rose-700 hover:bg-rose-100 font-bold text-[14px] whitespace-nowrap transition-[background-color,transform] duration-150 active:scale-95 cursor-pointer"
              >
                <ShoppingBag className="w-5 h-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span>سبد خرید</span>
                {cartCount > 0 ? (
                  <span className="min-w-[22px] h-[22px] px-1.5 rounded-pill bg-rose-600 text-bg text-[12px] font-bold price-nums inline-flex items-center justify-center leading-none">
                    {toPersianDigits(cartCount)}
                  </span>
                ) : null}
              </button>
            </div>
          </div>
        </div>

        {/* Tier 2: Smart scroll-direction reveal navigation ribbon (zero reflow) */}
        <div
          inert={!showNavRibbon}
          className={cn(
            "absolute top-full inset-x-0 z-20 bg-bg border-b border-border transition-[transform,opacity] duration-200 ease-out motion-reduce:transition-opacity",
            showNavRibbon
              ? cn(
                  "translate-y-0 opacity-100 pointer-events-auto",
                  scrolled && "shadow-1",
                )
              : "-translate-y-full opacity-0 pointer-events-none",
          )}
        >
          <div className="container-store h-12 flex items-center justify-between gap-4">
            <nav
              aria-label="منوی اصلی فروشگاه"
              className="flex items-center min-w-0 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              <ul className="flex items-center gap-1">
                {SHOP_NAV_LINKS.map((item) => {
                  const active = isNavHrefActive(pathname, item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "relative min-h-[40px] px-3 rounded-pill inline-flex items-center text-[13px] xl:text-[14px] whitespace-nowrap transition-[background-color,color] duration-150",
                          active
                            ? "bg-rose-50 text-rose-700 font-bold"
                            : "text-text font-medium hover:bg-rose-50 hover:text-rose-700",
                        )}
                      >
                        <span>{item.labelFa}</span>
                        {active ? (
                          <span
                            aria-hidden="true"
                            className="absolute inset-x-3 bottom-1 h-[2px] rounded-pill bg-rose-600"
                          />
                        ) : null}
                      </Link>
                    </li>
                  );
                })}

                <li aria-hidden="true" className="px-1.5 flex items-center">
                  <span className="w-px h-4 bg-border block" />
                </li>

                {INFO_NAV_LINKS.map((item) => {
                  const active = isNavHrefActive(pathname, item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "relative min-h-[40px] px-2.5 xl:px-3 rounded-pill inline-flex items-center text-[13px] whitespace-nowrap transition-[background-color,color] duration-150",
                          active
                            ? "bg-rose-50 text-rose-700 font-bold"
                            : "text-text-2 font-medium hover:bg-surface-2 hover:text-text",
                        )}
                      >
                        <span>{item.labelFa}</span>
                        {active ? (
                          <span
                            aria-hidden="true"
                            className="absolute inset-x-2.5 bottom-1 h-[2px] rounded-pill bg-rose-600"
                          />
                        ) : null}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Signature Custom Bouquet Builder pill */}
            <Link
              href={BUILDER_NAV_LINK.href}
              aria-current={isBuilderActive ? "page" : undefined}
              className={cn(
                "min-h-[38px] px-4 rounded-pill inline-flex items-center gap-2 text-[13px] font-bold whitespace-nowrap shrink-0 border transition-[background-color,color,border-color,transform] duration-150 active:scale-95",
                isBuilderActive
                  ? "bg-leaf-700 text-bg border-leaf-700"
                  : "bg-leaf-50 text-leaf-700 border-leaf-300 hover:bg-leaf-700 hover:text-bg hover:border-leaf-700",
              )}
            >
              <Sprout className="w-4 h-4 shrink-0" strokeWidth={1.85} aria-hidden="true" />
              <span>{BUILDER_NAV_LINK.labelFa}</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Static spacer reserving Tier 2's natural 48px slot at scrollY=0 (zero layout shift) */}
      <div aria-hidden="true" className="hidden lg:block h-12" />
    </>
  );
}
