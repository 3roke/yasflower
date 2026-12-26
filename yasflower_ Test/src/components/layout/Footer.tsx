import Image from "next/image";
import Link from "next/link";
import { Award, ChevronDown, Clock, MapPin, Phone, ShieldCheck } from "lucide-react";
import {
  InstagramIcon,
  TelegramIcon,
  WhatsAppIcon,
} from "@/components/ui/icons";
import { brandConfig, type SocialLink, type TrustSealSlot } from "@/config/brand";
import type { StoreProfileSettings } from "@/types";
import { FOOTER_LINK_GROUPS } from "./nav-links";

export interface FooterProps {
  storeProfile: StoreProfileSettings;
}

function SocialGlyph({ id }: { id: SocialLink["id"] }) {
  if (id === "instagram") return <InstagramIcon className="w-4 h-4 shrink-0" />;
  if (id === "telegram") return <TelegramIcon className="w-4 h-4 shrink-0" />;
  return <WhatsAppIcon className="w-4 h-4 shrink-0" />;
}

function TrustAndSocialsColumn({ seals }: { seals: readonly TrustSealSlot[] }) {
  const hasPlaceholders = brandConfig.contact.socials.some(
    (s) => !s.href || s.isPlaceholder,
  );

  return (
    <div className="space-y-4">
      {seals.length > 0 ? (
        <div className="space-y-2.5">
          <h3 className="type-small font-bold text-bg">نمادها و مجوزها</h3>
          <div className="grid grid-cols-2 gap-2.5">
            {seals.map((seal) => {
              const Icon = seal.id === "enamad" ? ShieldCheck : Award;
              const cardContent = (
                <>
                  <span className="w-9 h-9 rounded-pill bg-leaf-700 border border-leaf-600 inline-flex items-center justify-center text-leaf-300 shrink-0">
                    <Icon className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <span className="text-[13px] font-bold text-bg leading-tight">
                    {seal.labelFa}
                  </span>
                  <span className="text-[12px] text-leaf-300 leading-tight">
                    {seal.statusLabelFa}
                  </span>
                </>
              );

              if (seal.href && !seal.isPlaceholder) {
                return (
                  <a
                    key={seal.id}
                    href={seal.href}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-card bg-leaf-800 border border-leaf-600 p-3 min-h-[96px] flex flex-col items-center justify-center text-center gap-1.5 hover:border-leaf-300 transition-colors"
                  >
                    {cardContent}
                  </a>
                );
              }

              return (
                <div
                  key={seal.id}
                  title={seal.subtitleFa}
                  className="rounded-card bg-leaf-800 border border-dashed border-leaf-600 p-3 min-h-[96px] flex flex-col items-center justify-center text-center gap-1.5"
                >
                  {cardContent}
                </div>
              );
            })}
          </div>
        </div>
      ) : null}

      {brandConfig.contact.socials.length > 0 ? (
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <p className="text-[13px] font-bold text-bg">شبکه‌های اجتماعی</p>
            {hasPlaceholders ? (
              <span className="text-[12px] text-leaf-300">به‌زودی</span>
            ) : null}
          </div>
          <div className="grid grid-cols-3 gap-2">
            {brandConfig.contact.socials.map((social) =>
              social.href && !social.isPlaceholder ? (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.labelFa}
                  className="min-h-[44px] px-2 rounded-input bg-leaf-800 border border-leaf-600 text-bg hover:border-leaf-300 flex items-center justify-center gap-1.5 text-[12px] font-medium transition-colors"
                >
                  <SocialGlyph id={social.id} />
                  <span className="truncate">{social.labelFa}</span>
                </a>
              ) : (
                <div
                  key={social.id}
                  title={`${social.labelFa} — ${social.handle}`}
                  className="min-h-[44px] px-2 rounded-input bg-leaf-800 border border-dashed border-leaf-600 text-leaf-100 flex items-center justify-center gap-1.5 text-[12px]"
                >
                  <SocialGlyph id={social.id} />
                  <span className="truncate">{social.labelFa}</span>
                </div>
              ),
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}

/**
 * Compact forest-green (`leaf-700`) storefront footer:
 * - White calligraphy logo & real Bukan contact info
 * - 3 link columns (native `<details>` accordions on mobile)
 * - Trust seals with compact social-media row neatly underneath
 */
export function Footer({ storeProfile }: FooterProps) {
  const logoSrc = brandConfig.logoLightPath ?? brandConfig.logoPath;

  return (
    <footer className="bg-leaf-700 text-bg border-t border-leaf-800">
      <div className="container-store">
        {/* Desktop layout */}
        <div className="hidden lg:grid lg:grid-cols-12 gap-8 py-11">
          <div className="lg:col-span-4 space-y-3.5">
            <Link
              href="/"
              aria-label={`صفحه اصلی ${brandConfig.persianName}`}
              className="inline-flex items-center min-h-[44px] focus-visible:outline-2 focus-visible:outline-bg"
            >
              {logoSrc ? (
                <Image
                  src={logoSrc}
                  alt={brandConfig.name}
                  width={brandConfig.logoWidth}
                  height={brandConfig.logoHeight}
                  className="h-12 w-auto"
                />
              ) : (
                <span className="font-latin font-bold text-xl text-bg">
                  <bdi dir="ltr">{brandConfig.name}</bdi>
                </span>
              )}
            </Link>

            <p className="type-small text-leaf-100 max-w-[36ch]">
              {brandConfig.descriptionFa}
            </p>

            <ul className="space-y-2 pt-1 text-[13px] text-leaf-100">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-leaf-300 shrink-0 mt-1" strokeWidth={1.75} aria-hidden="true" />
                <span>{storeProfile.addressLabelFa}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-leaf-300 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <a
                  href={brandConfig.contact.phoneHref}
                  className="text-bg font-medium hover:text-leaf-300 transition-colors"
                >
                  <bdi dir="ltr" className="font-latin">
                    {storeProfile.phoneLabelFa}
                  </bdi>
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-leaf-300 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span>{storeProfile.workingHoursFa}</span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-5 grid grid-cols-3 gap-6 pt-1">
            {FOOTER_LINK_GROUPS.map((group) => (
              <div key={group.id}>
                <h3 className="type-small font-bold text-bg mb-3.5">
                  {group.titleFa}
                </h3>
                <ul className="space-y-2">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-[14px] text-leaf-100 hover:text-bg transition-colors"
                      >
                        {link.labelFa}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="lg:col-span-3 pt-1">
            <TrustAndSocialsColumn seals={brandConfig.trustSeals} />
          </div>
        </div>

        {/* Mobile layout */}
        <div className="lg:hidden py-8 space-y-5">
          <div className="space-y-3">
            <Link
              href="/"
              aria-label={`صفحه اصلی ${brandConfig.persianName}`}
              className="inline-flex items-center min-h-[44px] focus-visible:outline-2 focus-visible:outline-bg"
            >
              {logoSrc ? (
                <Image
                  src={logoSrc}
                  alt={brandConfig.name}
                  width={brandConfig.logoWidth}
                  height={brandConfig.logoHeight}
                  className="h-11 w-auto"
                />
              ) : (
                <span className="font-latin font-bold text-lg text-bg">
                  <bdi dir="ltr">{brandConfig.name}</bdi>
                </span>
              )}
            </Link>

            <p className="type-small text-leaf-100">{brandConfig.descriptionFa}</p>

            <ul className="space-y-1.5 text-[13px] text-leaf-100 pt-1">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-leaf-300 shrink-0 mt-1" strokeWidth={1.75} aria-hidden="true" />
                <span>{storeProfile.addressLabelFa}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-leaf-300 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <a
                  href={brandConfig.contact.phoneHref}
                  className="inline-flex items-center min-h-[44px] text-bg font-medium hover:text-leaf-300 transition-colors"
                >
                  <bdi dir="ltr" className="font-latin">
                    {storeProfile.phoneLabelFa}
                  </bdi>
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-leaf-300 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span>{storeProfile.workingHoursFa}</span>
              </li>
            </ul>
          </div>

          <div className="border-t border-leaf-600">
            {FOOTER_LINK_GROUPS.map((group) => (
              <details
                key={group.id}
                className="footer-accordion border-b border-leaf-600"
              >
                <summary className="min-h-[48px] flex items-center justify-between gap-3 py-3 text-[14px] font-bold text-bg cursor-pointer">
                  <span>{group.titleFa}</span>
                  <ChevronDown
                    className="footer-accordion-chevron w-4 h-4 text-leaf-300 shrink-0"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </summary>
                <ul className="pb-3 space-y-0.5">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="flex items-center min-h-[44px] text-[14px] text-leaf-100 hover:text-bg transition-colors"
                      >
                        {link.labelFa}
                      </Link>
                    </li>
                  ))}
                </ul>
              </details>
            ))}
          </div>

          <TrustAndSocialsColumn seals={brandConfig.trustSeals} />
        </div>

        {/* Quiet bottom policy strip */}
        <div className="border-t border-leaf-600 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <p className="type-caption text-leaf-100">
            © ۱۴۰۵ {brandConfig.persianName} (
            <bdi dir="ltr" className="font-latin">
              {brandConfig.name}
            </bdi>
            ) — بوکان
          </p>
          {brandConfig.policies.isPlaceholder ? (
            <p className="type-caption text-leaf-300">{brandConfig.policies.noticeFa}</p>
          ) : null}
        </div>
      </div>
    </footer>
  );
}
