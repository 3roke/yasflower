"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.formatNumberFa = formatNumberFa;
exports.formatTomanParts = formatTomanParts;
exports.formatToman = formatToman;
exports.formatDiscountPercent = formatDiscountPercent;
exports.formatJalaliDate = formatJalaliDate;
exports.formatPhoneDisplay = formatPhoneDisplay;
const business_1 = require("@/config/business");
const digits_1 = require("./digits");
const THOUSAND_SEP_FA = "٬";
/** Formats an integer number using Persian digits and Persian thousands separator. */
function formatNumberFa(value) {
    const rounded = Math.round(value);
    const sign = rounded < 0 ? "−" : "";
    const absStr = Math.abs(rounded)
        .toString()
        .replace(/\B(?=(\d{3})+(?!\d))/g, THOUSAND_SEP_FA);
    return `${sign}${(0, digits_1.toPersianDigits)(absStr)}`;
}
/** Returns separated bold-number and smaller-unit parts for `PriceBlock`. */
function formatTomanParts(amount) {
    return {
        number: formatNumberFa(amount),
        unit: business_1.businessConfig.currency.labelFa,
    };
}
/** Formats integer Toman as `۱٬۲۵۰٬۰۰۰ تومان` (or `رایگان` when zero if requested). */
function formatToman(amount, options) {
    if (amount === 0 && options?.zeroLabelFa) {
        return options.zeroLabelFa;
    }
    return `${formatNumberFa(amount)} ${business_1.businessConfig.currency.labelFa}`;
}
function formatDiscountPercent(price, compareAtPrice) {
    if (!compareAtPrice || compareAtPrice <= price || compareAtPrice <= 0) {
        return null;
    }
    const pct = Math.round(((compareAtPrice - price) / compareAtPrice) * 100);
    if (pct <= 0)
        return null;
    return `${(0, digits_1.toPersianDigits)(pct)}٪`;
}
/**
 * Formats an ISO timestamp or Date in the Persian (Jalali) calendar via `Intl`.
 */
function formatJalaliDate(input, options) {
    const date = typeof input === "string" ? new Date(input) : input;
    if (Number.isNaN(date.getTime())) {
        return "";
    }
    const fmtOptions = options?.short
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
function formatPhoneDisplay(phone) {
    const clean = phone.replace(/\D/g, "");
    if (/^09\d{9}$/.test(clean)) {
        return `${clean.slice(0, 4)} ${clean.slice(4, 7)} ${clean.slice(7)}`;
    }
    return phone;
}
