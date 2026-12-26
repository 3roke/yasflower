"use client";

import { useEffect, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { cn } from "@/components/ui";
import { useCartStore } from "@/features/cart/store";
import type {
  Occasion,
  Product,
  StoreProfileSettings,
  WrappingSet,
} from "@/types";
import { Footer } from "./Footer";
import { MiniCartDrawer } from "./MiniCartDrawer";
import { MobileBottomNav } from "./MobileBottomNav";
import { MobileHeader } from "./MobileHeader";
import { MobileMenuDrawer } from "./MobileMenuDrawer";
import { shouldHideBottomNav } from "./nav-links";
import { StoreHeader } from "./StoreHeader";

export interface StoreShellProps {
  products: Product[];
  wrappingSets: WrappingSet[];
  occasions: Occasion[];
  storeProfile: StoreProfileSettings;
  children: ReactNode;
}

/**
 * Canonical storefront shell composing boutique forest-green desktop/mobile
 * headers (with downward search dropdowns), bottom nav, footer, menu drawer,
 * and mini cart drawer.
 */
export function StoreShell({
  products,
  wrappingSets,
  occasions,
  storeProfile,
  children,
}: StoreShellProps) {
  const pathname = usePathname();
  const setSearchOpen = useCartStore((s) => s.setSearchOpen);
  const closeAllOverlays = useCartStore((s) => s.closeAllOverlays);

  const hideBottomNav = shouldHideBottomNav(pathname);

  // Close drawers/dropdowns cleanly on route change
  useEffect(() => {
    closeAllOverlays();
  }, [pathname, closeAllOverlays]);

  // Global Ctrl+K / Cmd+K shortcut opens the active downward search dropdown
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [setSearchOpen]);

  return (
    <div
      className={cn(
        "min-h-dvh bg-bg text-text flex flex-col",
        !hideBottomNav && "pb-[calc(92px+env(safe-area-inset-bottom))] lg:pb-0",
      )}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-[80] focus:rounded-pill focus:bg-leaf-700 focus:text-bg focus:px-4 focus:py-2.5 focus:text-[14px] focus:font-bold"
      >
        پرش به محتوای اصلی
      </a>

      <StoreHeader
        products={products}
        occasions={occasions}
      />
      <MobileHeader
        products={products}
        occasions={occasions}
      />

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <Footer storeProfile={storeProfile} />
      <MobileBottomNav />

      <MobileMenuDrawer />
      <MiniCartDrawer products={products} wrappingSets={wrappingSets} />
    </div>
  );
}
