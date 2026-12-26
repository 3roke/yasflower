import { businessConfig } from "@/config/business";
import type { ISODateString, Toman } from "@/types";
import { toPersianDigits } from "./digits";

const THOUSAND_SEP_FA = "٬";

/** Formats an integer number using Persian digits and Persian thousands separator. */
export function formatNumberFa(value: number): string {
  const rounded = Math.round(value);
  const sign = rounded < 0 ? "−" : "";
  const absStr = Math.abs(rounded)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, THOUSAND_SEP_FA);
  return `${sign}${toPersianDigits(absStr)}`;
}

/** Returns separated bold-number and smaller-unit parts for `PriceBlock`. */
export function formatTomanParts(amount: Toman): { number: string; unit: string } {
  return {
    number: formatNumberFa(amount),
    unit: businessConfig.currency.labelFa,
  };
}

/** Formats integer Toman as `۱٬۲۵۰٬۰۰۰ تومان` (or `رایگان` when zero if requested). */
export function formatToman(
  amount: Toman,
  options?: { zeroLabelFa?: string },
): string {
  if (amount === 0 && options?.zeroLabelFa) {
    return options.zeroLabelFa;
  }
  return `${formatNumberFa(amount)} ${businessConfig.currency.labelFa}`;
}

export function formatDiscountPercent(
  price: Toman,
  compareAtPrice?: Toman,
): string | null {
  if (!compareAtPrice || compareAtPrice <= price || compareAtPrice <= 0) {
    return null;
  }
  const pct = Math.round(((compareAtPrice - price) / compareAtPrice) * 100);
  if (pct <= 0) return null;
  return `${toPersianDigits(pct)}٪`;
}

/**
 * Formats an ISO timestamp or Date in the Persian (Jalali) calendar via `Intl`.
 */
export function formatJalaliDate(
  input: ISODateString | Date,
  options?: { includeTime?: boolean; short?: boolean },
): string {
  const date = typeof input === "string" ? new Date(input) : input;
  if (Number.isNaN(date.getTime())) {
    return "";
  }

  const fmtOptions: Intl.DateTimeFormatOptions = options?.short
    ? {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        ...(options.includeTime ? { hour: "2-digit", minute: "2-digit" } : {}),
      }
    : {
        year: "numeric",
        month: "long",
        day: "numeric",
        ...(options?.includeTime ? { hour: "2-digit", minute: "2-digit" } : {}),
      };

  return new Intl.DateTimeFormat("fa-IR-u-ca-persian", fmtOptions).format(date);
}

/** Formats an Iranian mobile number for readable LTR display inside `<bdi dir="ltr">`. */
export function formatPhoneDisplay(phone: string): string {
  const clean = phone.replace(/\D/g, "");
  if (/^09\d{9}$/.test(clean)) {
    return `${clean.slice(0, 4)} ${clean.slice(4, 7)} ${clean.slice(7)}`;
  }
  return phone;
}
