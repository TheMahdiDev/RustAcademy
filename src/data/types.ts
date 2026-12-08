/**
 * اشتراک‌گذاری انواع محتوایی کل سایت.
 * همه فایل‌های داده باید از این انواع استفاده کنند.
 */

/** یک بلوک محتوا داخل درس‌ها، صفحات کتاب، مستندات و ... */
export type Block =
  | { type: "p"; text: string }
  | { type: "h3"; text: string }
  | { type: "list"; items: string[] }
  | { type: "code"; text: string; lang?: string; title?: string }
  | { type: "note"; text: string; tone?: "info" | "warn" | "tip" };

/** یک درس از نقشه راه */
export interface Lesson {
  /** شناسه انگلیسی برای URL، مثل "ownership" */
  slug: string;
  /** عنوان فارسی */
  title: string;
  /** عنوان انگلیسی */
  en: string;
  /** مرحله ۱ تا ۷ (۱ = مقدمات ... ۷ = مسیر حرفه‌ای) */
  stage: number;
  /** زمان تقریبی مطالعه به دقیقه */
  minutes: number;
  /** خلاصه فارسی (۱ تا ۳ جمله) */
  summary: string;
  /** بدنه اصلی درس */
  blocks: Block[];
  /** نکات کلیدی برای مرور سریع */
  keyPoints: string[];
  /** برچسب‌های موضوعی */
  tags: string[];
}

/** یک تمرین به سبک Exercism */
export interface Exercise {
  slug: string;
  title: string;
  en: string;
  difficulty: "easy" | "medium" | "hard";
  /** مفاهیم مرتبط مثل ["ownership", "match"] */
  concepts: string[];
  /** صورت مسئله — پاراگراف‌های فارسی */
  statement: string[];
  /** مثال‌های ورودی/خروجی */
  example: { input: string; output: string; note?: string }[];
  /** راهنمایی‌های مرحله‌ای */
  hints: string[];
  /** کد کامل راه‌حل */
  solution: string;
  /** تست‌های راه‌حل (اختیاری) */
  tests?: string;
  /** توضیح راه‌حل — پاراگراف‌های فارسی */
  explanation: string[];
}

/** یک بخش از تمرین‌های Rustlings */
export interface RustlingsSection {
  slug: string;
  title: string;
  en: string;
  intro: string;
  exercises: {
    name: string;
    task: string;
    /** کد اولیه که باید درست شود */
    broken?: string;
    /** راه‌حل کامل */
    solution: string;
    explanation?: string;
  }[];
}

/** یک فصل از کتاب Rust */
export interface BookChapter {
  slug: string;
  number: number;
  title: string;
  en: string;
  summary: string;
  blocks: Block[];
  keyPoints: string[];
}

/** یک فصل از Rust by Example */
export interface ExampleChapter {
  slug: string;
  number: number;
  title: string;
  en: string;
  intro: string;
  blocks: Block[];
}

/** یک ماژول کتابخانه استاندارد */
export interface StdModule {
  slug: string;
  title: string;
  en: string;
  /** نام دسته‌بندی فارسی */
  category: string;
  intro: string;
  blocks: Block[];
  mainTypes: { name: string; desc: string }[];
}

/** یک صفحه مستند کارگو */
export interface CargoDoc {
  slug: string;
  title: string;
  en: string;
  /** بخش فارسی مثل «شروع کار» یا «مرجع دستورات» */
  section: string;
  summary: string;
  blocks: Block[];
  keyPoints: string[];
}

/** یک منبع منتخب از awesome-rust / awesome-cargo */
export interface Resource {
  name: string;
  desc: string;
  url: string;
  /** نام دسته‌بندی فارسی */
  category: string;
  /** ستاره‌های تقریبی مثل "30k+" */
  stars?: string;
  tags?: string[];
}

/** یک سؤال چهارگزینه‌ای «خروجی کد زیر چیست؟» */
export interface QuizQuestion {
  /** شماره ترتیبی از ۱ تا ۱۰۰۰ */
  id: number;
  /** نام موضوع فارسی */
  topic: string;
  difficulty: "easy" | "medium" | "hard";
  /** کد Rust کامل داخل fn main */
  code: string;
  /** دقیقاً ۴ گزینه؛ خروجی چاپ‌شده توسط println */
  options: string[];
  /** ایندکس گزینه درست (۰ تا ۳) */
  correct: number;
  /** توضیح فارسی کوتاه پاسخ */
  explanation: string;
}

/** یک مسأله الگوریتمی به سبک LeetCode با راه‌حل Rust */
export interface LeetCodeProblem {
  slug: string;
  /** شماره معروف مسأله در LeetCode */
  number: number;
  /** عنوان انگلیسی */
  title: string;
  /** عنوان فارسی */
  fa: string;
  difficulty: "easy" | "medium" | "hard";
  /** موضوع‌های الگوریتمی فارسی */
  topics: string[];
  /** صورت مسئله — پاراگراف‌های فارسی (بازنویسی آزاد) */
  statement: string[];
  /** مثال‌های ورودی/خروجی */
  examples: { input: string; output: string; note?: string }[];
  /** امضای تابع راه‌حل */
  signature: string;
  /** کد کامل راه‌حل */
  solution: string;
  /** توضیح راه‌حل — پاراگراف‌های فارسی */
  explanation: string[];
  timeComplexity: string;
  spaceComplexity: string;
}

/** متادیتای مراحل نقشه راه */
export interface StageMeta {
  number: number;
  title: string;
  en: string;
  desc: string;
}
