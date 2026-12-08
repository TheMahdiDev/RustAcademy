import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  Braces,
  ClipboardCheck,
  Code2,
  Dumbbell,
  FlaskConical,
  GraduationCap,
  ListChecks,
  Package,
  Sparkles,
  Wrench,
} from "lucide-react";
import {
  allLessons,
  allExercises,
  allRustlings,
  allQuiz,
  allLeetCode,
  bookChapters,
  exampleChapters,
  stdModules,
  cargoDocs,
  stages,
} from "@/data";
import { faDigits } from "@/lib/fa";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const moduleCards = [
  {
    href: "/roadmap",
    icon: GraduationCap,
    title: "نقشه راه",
    en: "Roadmap",
    desc: "۴۴ درس گام‌به‌گام در ۷ مرحله؛ از نصب Rust تا مسیر حرفه‌ای و پروژه‌های واقعی.",
  },
  {
    href: "/exercises",
    icon: Dumbbell,
    title: "تمرین‌های کدنویسی",
    en: "Exercises",
    desc: "۳۰ تمرین در سه سطح با صورت مسئله، راهنمایی، پاسخ کامل و تست — همه داخل سایت.",
  },
  {
    href: "/rustlings",
    icon: FlaskConical,
    title: "Rustlings",
    en: "Rustlings",
    desc: "۳۵ تمرین «کد خراب را درست کن» در ۱۵ بخش؛ سریع‌ترین راه درگیر شدن با کامپایلر.",
  },
  {
    href: "/quiz",
    icon: ListChecks,
    title: "۱۰۰۰ سؤال چهارگزینه‌ای",
    en: "1000 MCQ",
    desc: "هزار سؤال «خروجی کد زیر چیست؟» با پاسخ فوری و توضیح فارسی؛ در ۱۴ موضوع و سه سطح.",
  },
  {
    href: "/leetcode",
    icon: Code2,
    title: "الگوریتم‌های کلاسیک",
    en: "Algorithm Problems",
    desc: "۳۵ مسأله معروف به سبک LeetCode با صورت فارسی و راه‌حل Rust؛ هر راه‌حل با rustc کامپایل و تست شده.",
  },
  {
    href: "/book",
    icon: BookOpen,
    title: "کتاب Rust",
    en: "The Book",
    desc: "۲۰ فصل کتاب رسمی The Rust Programming Language به زبان فارسی و خلاصه‌شده.",
  },
  {
    href: "/examples",
    icon: Braces,
    title: "مثال‌ها",
    en: "Rust by Example",
    desc: "۲۲ بخش پر از مثال‌های کد قابل اجرا؛ یادگیری با دیدن کد واقعی.",
  },
  {
    href: "/std",
    icon: Package,
    title: "کتابخانه استاندارد",
    en: "std",
    desc: "۲۲ ماژول پرکاربرد std با توضیح نوع‌ها، متدها و الگوهای استفاده.",
  },
  {
    href: "/cargo",
    icon: Wrench,
    title: "کارگو",
    en: "Cargo",
    desc: "۱۷ صفحه مستند رسمی Cargo به فارسی؛ از Cargo.toml تا انتشار پکیج.",
  },
  {
    href: "/resources",
    icon: Sparkles,
    title: "منابع منتخب",
    en: "Awesome",
    desc: "۷۰ منبع برگزیده از awesome-rust و awesome-cargo؛ کتابخانه‌ها و ابزارهای ضروری.",
  },
  {
    href: "/progress",
    icon: ClipboardCheck,
    title: "چک‌لیست پیشرفت",
    en: "Progress Checklist",
    desc: "همه درس‌ها، تمرین‌ها و مسأله‌ها در یک چک‌لیست؛ تیک بزنید و درصد پیشرفت کل مسیر را ببینید.",
  },
];

export default function HomePage() {
  const totalMinutes = allLessons.reduce((s, l) => s + l.minutes, 0);

  return (
    <div>
      {/* قهرمان */}
      <section className="relative overflow-hidden border-b">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_0%,oklch(0.65_0.19_40/0.14),transparent_70%)]"
        />
        <div className="mx-auto max-w-7xl px-4 py-16 sm:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <Badge
              variant="outline"
              className="border-primary/40 bg-primary/10 px-3.5 py-1.5 text-[13px] font-semibold text-primary"
            >
              آموزش کامل زبان Rust به زبان فارسی
            </Badge>
            <h1 className="mt-6 text-4xl font-extrabold leading-[1.25] tracking-tight sm:text-5xl">
              راست (Rust) را از صفر تا حرفه‌ای
              <br />
              یاد بگیر — همه‌چیز همین‌جا
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-[16px] leading-8 text-muted-foreground">
              نقشه راه گام‌به‌گام، صدها مثال کد، تمرین‌های واقعی با پاسخ کامل، ۱۰۰۰
              سؤال چهارگزینه‌ای، کتاب رسمی، کتابخانه استاندارد و مستندات کارگو —
              بدون نیاز به لینک‌های خارجی، تمام محتوا داخل همین سایت به فارسی
              آماده شده است.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Button
                size="lg"
                className="text-base"
                render={<Link href="/roadmap" />}
              >
                شروع یادگیری
                <ArrowLeft className="size-4.5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-base"
                render={<Link href="/exercises" />}
              >
                <Code2 className="size-4.5" />
                رفتن به تمرین‌ها
              </Button>
            </div>
          </div>

          {/* آمار */}
          <div className="mx-auto mt-14 grid max-w-4xl grid-cols-2 gap-3 sm:grid-cols-3">
            {[
              { n: allLessons.length, label: "درس در نقشه راه" },
              { n: allQuiz.length, label: "سؤال چهارگزینه‌ای" },
              { n: allLeetCode.length, label: "مسأله الگوریتمی" },
              {
                n:
                  allExercises.length +
                  allRustlings.reduce((s, x) => s + x.exercises.length, 0),
                label: "تمرین با پاسخ کامل",
              },
              { n: bookChapters.length + exampleChapters.length, label: "فصل کتاب و مثال" },
              { n: stdModules.length + cargoDocs.length, label: "مستند std و کارگو" },
            ].map((s) => (
              <Card key={s.label} className="border-primary/15 bg-primary/[0.05]">
                <CardContent className="px-4 py-5 text-center">
                  <div className="font-mono text-3xl font-extrabold text-primary">
                    {faDigits(s.n)}
                  </div>
                  <div className="mt-1 text-xs text-muted-foreground">{s.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
          <p className="mt-5 text-center text-xs text-muted-foreground">
            مجموع زمان مطالعه دروس: حدود {faDigits(Math.round(totalMinutes / 60))} ساعت —
            به‌علاوه صدها بلوک کد قابل کپی
          </p>
        </div>
      </section>

      {/* ماژول‌ها */}
      <section className="mx-auto max-w-7xl px-4 py-14">
        <h2 className="text-2xl font-extrabold sm:text-3xl">
          هشت ماژول، یک مسیر کامل
        </h2>
        <p className="mt-2 max-w-2xl text-[15px] leading-7 text-muted-foreground">
          هر ماژول یک بخش از یادگیری راست را پوشش می‌دهد؛ از مفاهیم پایه تا
          مستندات فنی. ترتیب پیشنهادی ما از نقشه راه شروع می‌شود و با تمرین و
          مرجع‌ها ادامه پیدا می‌کند.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {moduleCards.map((m) => (
            <Link key={m.href} href={m.href} className="group">
              <Card className="h-full transition-all group-hover:border-primary/40 group-hover:shadow-[0_0_24px_-8px] group-hover:shadow-primary/30">
                <CardContent className="p-5">
                  <div className="flex size-10 items-center justify-center rounded-lg bg-primary/12 text-primary">
                    <m.icon className="size-5.5" />
                  </div>
                  <h3 className="mt-4 font-bold">{m.title}</h3>
                  <span className="font-mono text-[11px] text-muted-foreground" dir="ltr">
                    {m.en}
                  </span>
                  <p className="mt-2 text-[13.5px] leading-6 text-muted-foreground">
                    {m.desc}
                  </p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* نقشه راه پیش‌نمایش */}
      <section className="border-t bg-card/30">
        <div className="mx-auto max-w-7xl px-4 py-14">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-2xl font-extrabold sm:text-3xl">
                مسیر یادگیری در ۷ مرحله
              </h2>
              <p className="mt-2 text-[15px] text-muted-foreground">
                هر مرحله درس‌های خودش را دارد؛ مرحله‌ها روی هم ساخته می‌شوند.
              </p>
            </div>
            <Button variant="outline" render={<Link href="/roadmap" />}>
              همه درس‌ها
            </Button>
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {stages.map((st) => {
              const count = allLessons.filter((l) => l.stage === st.n).length;
              return (
                <Link key={st.n} href="/roadmap" className="group">
                  <Card className="h-full transition-colors group-hover:border-primary/40">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <span className="flex size-8 items-center justify-center rounded-lg bg-primary/12 font-mono text-sm font-bold text-primary">
                          {faDigits(st.n)}
                        </span>
                        <span className="font-mono text-[11px] text-muted-foreground">
                          {faDigits(count)} درس
                        </span>
                      </div>
                      <h3 className="mt-3 text-[15px] font-bold">{st.title}</h3>
                      <p className="mt-1.5 text-[13px] leading-6 text-muted-foreground">
                        {st.desc}
                      </p>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* چرا این سایت */}
      <section className="mx-auto max-w-7xl px-4 py-14">
        <h2 className="text-2xl font-extrabold sm:text-3xl">
          چرا «آکادمی راست»؟
        </h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {[
            {
              t: "همه‌چیز داخل سایت",
              d: "محتوای منابع اصلی آموزش Rust به‌صورت فارسی و مکمل داخل همین سایت آماده شده؛ برای یادگیری لازم نیست بین ده‌ها لینک خارجی پرسه بزنید.",
            },
            {
              t: "کد واقعی و قابل کپی",
              d: "صدها بلوک کد کامل و قابل اجرا — نه تکه‌های ناقص. هر تمرین پاسخ کامل، تست و توضیح فارسی دارد تا دقیقاً بفهمید «چرا».",
            },
            {
              t: "فارسی، راست‌به‌چپ، روان",
              d: "تمام درس‌ها به فارسی روان نوشته شده‌اند و کدها با چیدمان چپ‌به‌راست و دکمه کپی آماده استفاده در پروژه‌های شما هستند.",
            },
          ].map((f) => (
            <Card key={f.t}>
              <CardContent className="p-6">
                <h3 className="flex items-center gap-2 font-bold">
                  <span className="size-2 rounded-full bg-primary" />
                  {f.t}
                </h3>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{f.d}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
