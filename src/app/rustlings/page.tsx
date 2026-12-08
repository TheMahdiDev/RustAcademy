import type { Metadata } from "next";
import Link from "next/link";
import { ChevronLeft, Wrench } from "lucide-react";
import { allRustlings } from "@/data";
import { faDigits } from "@/lib/fa";
import { PageHero } from "@/components/site/page-parts";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "تمرین‌های Rustlings",
  description:
    "۳۹ تمرین «کد خراب را درست کن» در ۱۵ بخش؛ بازسازی کامل سری رسمی rustlings با پاسخ کامل به فارسی.",
};

export default function RustlingsPage() {
  const total = allRustlings.reduce((s, x) => s + x.exercises.length, 0);
  return (
    <div>
      <PageHero
        badge="Rustlings"
        title="تمرین‌های «کد خراب را درست کن»"
        en="rustlings"
        desc="بازسازی سری تمرین‌های رسمی rustlings در ۱۵ بخش و ۳۹ تمرین. در هر تمرین با کدی مواجه می‌شوید که کامپایل نمی‌شود؛ وظیفه شما کشف خطا، خواندن پیام کامپایلر و اصلاح آن است. پاسخ کامل و توضیح فارسی هر تمرین داخل سایت آمده است."
      />
      <div className="mx-auto max-w-5xl px-4 py-10">
        <div className="grid gap-3 sm:grid-cols-2">
          {allRustlings.map((sec, i) => (
            <Link key={sec.slug} href={`/rustlings/${sec.slug}`} className="group">
              <Card className="h-full transition-all group-hover:border-primary/40 group-hover:bg-primary/[0.04]">
                <CardContent className="p-5">
                  <div className="flex items-center gap-3">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/12 font-mono text-sm font-bold text-primary">
                      {faDigits(i + 1)}
                    </span>
                    <div className="min-w-0">
                      <h2 className="truncate font-bold group-hover:text-primary">
                        {sec.title}
                      </h2>
                      <span
                        className="block truncate font-mono text-[11px] text-muted-foreground"
                        dir="ltr"
                      >
                        {sec.en}
                      </span>
                    </div>
                    <Badge variant="secondary" className="mr-auto shrink-0">
                      {faDigits(sec.exercises.length)} تمرین
                    </Badge>
                  </div>
                  <p className="mt-3 text-[13.5px] leading-6 text-muted-foreground">
                    {sec.intro}
                  </p>
                  <span className="mt-3 flex items-center gap-1.5 text-xs text-primary/90">
                    <Wrench className="size-3.5" />
                    شامل کد خراب، پیام خطا و راه‌حل کامل
                  </span>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
        <p className="mt-8 text-center text-sm text-muted-foreground">
          مجموعاً {faDigits(allRustlings.length)} بخش و {faDigits(total)} تمرین —
          پیشنهاد می‌شود بعد از مرحله {faDigits(3)} نقشه راه سراغ این‌ها بیایید.
        </p>
      </div>
    </div>
  );
}
