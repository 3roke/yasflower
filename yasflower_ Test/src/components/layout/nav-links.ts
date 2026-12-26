export interface NavLinkItem {
  href: string;
  labelFa: string;
  accent?: "leaf";
}

export interface FooterLinkGroup {
  id: string;
  titleFa: string;
  links: NavLinkItem[];
}

export const SHOP_NAV_LINKS: readonly NavLinkItem[] = [
  { href: "/bouquets", labelFa: "دسته‌گل‌های آماده" },
  { href: "/flowers", labelFa: "گل‌های شاخه‌ای" },
  { href: "/gifts", labelFa: "عروسک و کارت" },
  { href: "/occasions", labelFa: "مناسبت‌ها" },
];

export const INFO_NAV_LINKS: readonly NavLinkItem[] = [
  { href: "/shipping-guide", labelFa: "راهنمای ارسال" },
  { href: "/about", labelFa: "درباره ما" },
  { href: "/contact", labelFa: "تماس با ما" },
];

export const BUILDER_NAV_LINK: NavLinkItem = {
  href: "/builder",
  labelFa: "ساخت دسته‌گل اختصاصی",
  accent: "leaf",
};

export const PRIMARY_NAV_LINKS: readonly NavLinkItem[] = [
  ...SHOP_NAV_LINKS,
  BUILDER_NAV_LINK,
];

export const FOOTER_LINK_GROUPS: readonly FooterLinkGroup[] = [
  {
    id: "shop",
    titleFa: "فروشگاه",
    links: [
      { href: "/bouquets", labelFa: "دسته‌گل‌های آماده" },
      { href: "/builder", labelFa: "ساخت دسته‌گل اختصاصی" },
      { href: "/flowers", labelFa: "گل‌های شاخه‌ای" },
      { href: "/gifts", labelFa: "عروسک و کارت تبریک" },
      { href: "/occasions", labelFa: "انتخاب بر اساس مناسبت" },
    ],
  },
  {
    id: "guide",
    titleFa: "راهنمای خرید",
    links: [
      { href: "/shipping-guide", labelFa: "نحوه ارسال و هزینه‌ها" },
      { href: "/ordering-guide", labelFa: "راهنمای ثبت سفارش" },
      { href: "/faq", labelFa: "پرسش‌های متداول" },
      { href: "/returns", labelFa: "شرایط لغو و بازگشت" },
    ],
  },
  {
    id: "about",
    titleFa: "درباره یاس‌فلاور",
    links: [
      { href: "/about", labelFa: "درباره ما" },
      { href: "/contact", labelFa: "تماس با ما" },
      { href: "/terms", labelFa: "قوانین و مقررات" },
      { href: "/privacy", labelFa: "حریم خصوصی" },
    ],
  },
];

/** Hides mobile bottom nav on routes with dedicated sticky action bars (DESIGN_SYSTEM §11). */
export function shouldHideBottomNav(pathname: string): boolean {
  if (
    pathname === "/builder" ||
    pathname.startsWith("/builder/") ||
    pathname === "/checkout" ||
    pathname.startsWith("/checkout/") ||
    pathname.startsWith("/product/") ||
    pathname === "/admin" ||
    pathname.startsWith("/admin/") ||
    pathname === "/dev" ||
    pathname.startsWith("/dev/")
  ) {
    return true;
  }
  return false;
}

export function isNavHrefActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}
