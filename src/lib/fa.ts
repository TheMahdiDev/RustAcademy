const FA_DIGITS = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];

/** تبدیل عدد به رقم فارسی */
export function faDigits(n: number | string): string {
  return String(n).replace(/\d/g, (d) => FA_DIGITS[Number(d)]);
}

/** تبدیل دقیقه به برچسب زمان مطالعه فارسی */
export function minutesFa(m: number): string {
  return `${faDigits(m)} دقیقه`;
}
