import type { Metadata } from "next";
import Link from "next/link";
import { ChevronLeft, CheckCircle2 } from "lucide-react";
import { bookChapters } from "@/data";
import { faDigits } from "@/lib/fa";
import { PageHero } from "@/components/site/page-parts";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "کتاب Rust",
  description:
    "خلاصه فارسی ۲۰ فصل کتاب رسمی The Rust Programming Language با مثال‌های کد کامل و نکات کلیدی.",
};

export default function BookPage() {
  return (
    <div>
      <PageHero
        badge="کتاب رسمی"
        title="کتاب زبان برنامه‌نویسی راست"
        en="The Rust Programming Language"
        desc="مکمل فارسی و فشرده ۲۰ فصل کتاب رسمی راست؛ مشهورترین منبع یادگیری این زبان که به «The Book» معروف است. هر فصل شامل شرح مفاهیم، مثال‌های کد کامل، خطاهای رایج و نکات کلیدی برای مرور سریع است."
      />
      <div className="mx-auto max-w-5xl px-4 py-10">
        <div className="grid gap-2.5 sm:grid-cols-2">
          {bookChapters.map((ch) => (
            <Link key={ch.slug} href={`/book/${ch.slug}`} className="group">
              <Card className="h-full transition-all group-hover:border-primary/40 group-hover:bg-primary/[0.04]">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/12 font-mono text-sm font-bold text-primary">
                      {faDigits(ch.number)}
                    </span>
                    <h2 className="min-w-0 flex-1 truncate font-bold group-hover:text-primary">
                      {ch.title}
                    </h2>
                    <ChevronLeft className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-x-0.5 group-hover:text-primary" />
                  </div>
                  <span
                    className="mt-1.5 block truncate font-mono text-[11px] text-muted-foreground"
                    dir="ltr"
                  >
                    {ch.en}
                  </span>
                  <p className="mt-2 line-clamp-2 text-[13px] leading-6 text-muted-foreground">
                    {ch.summary}
                  </p>
                  <span className="mt-2.5 flex items-center gap-1 text-[11.5px] text-emerald-400/90">
                    <CheckCircle2 className="size-3.5" />
                    {faDigits(ch.keyPoints.length)} نکته کلیدی برای مرور
                  </span>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
