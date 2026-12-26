"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, Search, X } from "lucide-react";
import { cn } from "@/components/ui";
import { brandConfig } from "@/config/brand";
import { useCartStore } from "@/features/cart/store";
import type { Occasion, Product } from "@/types";
import { MobileHeaderSearchDropdown } from "./SearchDropdown";

export interface MobileHeaderProps {
  products: Product[];
  occasions: Occasion[];
}

/**
 * Refined pure-white mobile header (`<1024px`) with tactile circular
 * surface buttons, centred crisp rose logo, and compact downward search dropdown.
 */
export function MobileHeader({ products, occasions }: MobileHeaderProps) {
  const searchOpen = useCartStore((s) => s.searchOpen);
  const setSearchOpen = useCartStore((s) => s.setSearchOpen);
  const setMobileMenuOpen = useCartStore((s) => s.setMobileMenuOpen);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 12);
    }
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "lg:hidden sticky top-0 relative bg-bg text-text border-b border-border transition-[box-shadow] duration-200",
        searchOpen ? "z-40" : "z-30",
        scrolled && "shadow-1",
      )}
    >
      <div className="grid grid-cols-[44px_1fr_44px] items-center h-16 px-4 gap-2">
        <button
          type="button"
          aria-label="باز کردن منو"
          onClick={() => {
            if (searchOpen) setSearchOpen(false);
            setMobileMenuOpen(true);
          }}
          className="w-11 h-11 rounded-pill bg-surface border border-border text-text hover:bg-rose-50 hover:border-rose-200 hover:text-rose-700 inline-flex items-center justify-center cursor-pointer active:scale-95 transition-[background-color,border-color,color,transform] duration-150"
        >
          <Menu className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
        </button>

        <Link
          href="/"
          aria-label={`صفحه اصلی ${brandConfig.persianName}`}
          className="inline-flex items-center justify-center min-h-[44px] rounded-pill mx-auto px-2"
        >
          {brandConfig.logoPath ? (
            <Image
              src={brandConfig.logoPath}
              alt={brandConfig.name}
              width={brandConfig.logoWidth}
              height={brandConfig.logoHeight}
              priority
              className="h-[40px] w-auto shrink-0"
            />
          ) : (
            <span className="font-latin font-bold text-base text-rose-700">
              <bdi dir="ltr">{brandConfig.name}</bdi>
            </span>
          )}
        </Link>

        <button
          type="button"
          aria-label={searchOpen ? "بستن جستجو" : "جستجو در فروشگاه"}
          aria-expanded={searchOpen}
          onClick={() => {
            if (searchOpen) {
              setSearchOpen(false);
            } else {
              setSearchOpen(true);
            }
          }}
          className={cn(
            "w-11 h-11 rounded-pill border inline-flex items-center justify-center cursor-pointer active:scale-95 transition-[background-color,border-color,color,transform] duration-150",
            searchOpen
              ? "bg-rose-50 border-rose-200 text-rose-700"
              : "bg-surface border-border text-text hover:bg-rose-50 hover:border-rose-200 hover:text-rose-700",
          )}
        >
          {searchOpen ? (
            <X className="w-5 h-5" strokeWidth={1.85} aria-hidden="true" />
          ) : (
            <Search className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
          )}
        </button>
      </div>

      <MobileHeaderSearchDropdown products={products} occasions={occasions} />
    </header>
  );
}
