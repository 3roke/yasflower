const PERSIAN_DIGITS = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"] as const;

const ARABIC_TO_ENGLISH: Record<string, string> = {
  "٠": "0",
  "١": "1",
  "٢": "2",
  "٣": "3",
  "٤": "4",
  "٥": "5",
  "٦": "6",
  "٧": "7",
  "٨": "8",
  "٩": "9",
};

const PERSIAN_TO_ENGLISH: Record<string, string> = {
  "۰": "0",
  "۱": "1",
  "۲": "2",
  "۳": "3",
  "۴": "4",
  "۵": "5",
  "۶": "6",
  "۷": "7",
  "۸": "8",
  "۹": "9",
};

/** Converts Latin/Arabic digits to Persian digits (`۰-۹`). */
export function toPersianDigits(input: string | number): string {
  return String(input).replace(/[0-9٠-٩]/g, (ch) => {
    const mapped = ARABIC_TO_ENGLISH[ch] ?? ch;
    const idx = Number(mapped);
    return PERSIAN_DIGITS[idx] ?? ch;
  });
}

/** Converts Persian (`۰-۹`) and Arabic-Indic (`٠-٩`) digits to ASCII (`0-9`). */
export function toEnglishDigits(input: string): string {
  return input.replace(/[۰-۹٠-٩]/g, (ch) => {
    return PERSIAN_TO_ENGLISH[ch] ?? ARABIC_TO_ENGLISH[ch] ?? ch;
  });
}

/** Normalizes Arabic letters (`ي/ك/ة`), digits, and extra whitespace for search and matching. */
export function normalizePersianText(input: string): string {
  return toEnglishDigits(input)
    .replace(/ي/g, "ی")
    .replace(/ى/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/ة/g, "ه")
    .replace(/\u200c+/g, "\u200c")
    .replace(/\s+/g, " ")
    .trim();
}

/** Normalizes Iranian mobile input (`+989...`, `00989...`, Persian digits) to `09xxxxxxxxx`. */
export function normalizeIranianMobile(input: string): string {
  const digits = toEnglishDigits(input).replace(/\D/g, "");
  if (digits.startsWith("0098") && digits.length === 14) {
    return `0${digits.slice(4)}`;
  }
  if (digits.startsWith("98") && digits.length === 12) {
    return `0${digits.slice(2)}`;
  }
  if (digits.startsWith("9") && digits.length === 10) {
    return `0${digits}`;
  }
  return digits;
}

export function isValidIranianMobile(input: string): boolean {
  const normalized = normalizeIranianMobile(input);
  return /^09\d{9}$/.test(normalized);
}
