export interface SocialLink {
  id: "instagram" | "telegram" | "whatsapp" | string;
  labelFa: string;
  href: string;
  handle: string;
  isPlaceholder: boolean;
}

export interface TrustSealSlot {
  id: "enamad" | "samandehi" | string;
  labelFa: string;
  subtitleFa: string;
  statusLabelFa: string;
  href: string;
  isPlaceholder: boolean;
}

export const brandConfig = {
  name: "Yasflower_",
  persianName: "یاس‌فلاور",
  /**
   * Tight-cropped, optical-weight-boosted, zero-noise lossless transparent WebP
   * wordmarks extracted from the owner's calligraphy:
   * - `logoPath`: rich brand rose (#B8285E) for light surfaces (`Footer`, hero arch)
   * - `logoLightPath`: crisp white (#FFFFFF) for dark forest-green headers & banners
   */
  logoPath: "/brand/yasflower-logo-rose.webp" as string | null,
  logoLightPath: "/brand/yasflower-logo-light.webp" as string | null,
  logoWidth: 956,
  logoHeight: 270,
  location: {
    city: "بوکان",
    province: "آذربایجان غربی",
    country: "ایران",
  },
  descriptionFa:
    "بوتیک آنلاین گل و هدیه در بوکان با دو مسیر خرید: دسته‌گل‌های آماده و ساخت دسته‌گل اختصاصی.",
  contact: {
    isPlaceholder: false,
    phoneRaw: "+989142075158",
    phoneHref: "tel:+989142075158",
    phoneLabelFa: "+98 914 207 5158",
    addressLabelFa: "بوکان - بلوار کردستان، کوچه آریا ۳",
    workingHoursFa: "همه‌روزه از ۱۰ صبح تا ۱۱ شب",
    socials: [
      {
        id: "instagram",
        labelFa: "اینستاگرام",
        href: "",
        handle: "به‌زودی",
        isPlaceholder: true,
      },
      {
        id: "telegram",
        labelFa: "تلگرام",
        href: "",
        handle: "به‌زودی",
        isPlaceholder: true,
      },
      {
        id: "whatsapp",
        labelFa: "واتساپ",
        href: "",
        handle: "به‌زودی",
        isPlaceholder: true,
      },
    ] as SocialLink[],
  },
  trustSeals: [
    {
      id: "enamad",
      labelFa: "اینماد",
      subtitleFa: "نماد اعتماد الکترونیکی",
      statusLabelFa: "در حال دریافت",
      href: "",
      isPlaceholder: true,
    },
    {
      id: "samandehi",
      labelFa: "ساماندهی",
      subtitleFa: "نشان ملی ثبت",
      statusLabelFa: "در حال دریافت",
      href: "",
      isPlaceholder: true,
    },
  ] as TrustSealSlot[],
  policies: {
    isPlaceholder: true,
    noticeFa:
      "متن قوانین، حریم خصوصی و شرایط لغو سفارش پیش‌نویس است و پس از تأیید مالک نهایی می‌شود.",
  },
} as const;
