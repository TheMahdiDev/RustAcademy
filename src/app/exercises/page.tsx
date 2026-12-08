import type { Metadata } from "next";
import Link from "next/link";
import { ChevronLeft, Lightbulb } from "lucide-react";
import { allExercises, exerciseLevels } from "@/data";
import { faDigits } from "@/lib/fa";
import { PageHero } from "@/components/site/page-parts";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "تمرین‌های کدنویسی",
  description:
    "۳۰ تمرین Rust در سه سطح با صورت مسئله فارسی، راهنمایی، پاسخ کامل و تست — الهام‌گرفته از مسیر Exercism.",
};

const levelBadge = {
  easy: { cls: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30", fa: "آسان" },
  medium: { cls: "bg-amber-500/15 text-amber-400 border-amber-500/30", fa: "متوسط" },
  hard: { cls: "bg-rose-500/15 text-rose-400 border-rose-500/30", fa: "سخت" },
} as const;

export default function ExercisesPage() {
  return (
    <div>
      <PageHero
        badge="تمرین و تمرین‌پژوهی"
        title="تمرین‌های کدنویسی راست"
        en="Coding Exercises"
        desc="سی تمرین کلاسیک به سبک مسیر Exercism در سه سطح. هر تمرین شامل صورت مسئله فارسی، مثال‌های ورودی/خروجی، راهنمایی‌های مرحله‌ای، پاسخ کامل Rust و توضیح راه‌حل است — بدون نیاز به ثبت‌نام یا سایت دیگر."
      />
      <div className="mx-auto max-w-5xl space-y-12 px-4 py-10">
        {exerciseLevels.map((lvl) => {
          const items = allExercises.filter((e) => e.difficulty === lvl.key);
          return (
            <section key={lvl.key}>
              <div className="flex items-center gap-3">
                <h2 className="text-xl font-extrabold">
                  سطح {lvl.title}
                  <span className="mr-2 font-mono text-xs font-normal text-muted-foreground" dir="ltr">
                    {lvl.key}
                  </span>
                </h2>
                <Badge variant="secondary" className="mr-auto">
                  {faDigits(items.length)} تمرین
                </Badge>
              </div>
              <p className="mt-1.5 text-sm text-muted-foreground">{lvl.desc}</p>
              <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {items.map((e, i) => (
                  <Link key={e.slug} href={`/exercises/${e.slug}`} className="group">
                    <Card className="h-full transition-all group-hover:border-primary/40 group-hover:bg-primary/[0.04]">
                      <CardContent className="p-4">
                        <div className="flex items-center gap-2.5">
                          <span className="font-mono text-xs text-muted-foreground">
                            {faDigits(i + 1).padStart(2, "۰")}
                          </span>
                          <h3 className="min-w-0 flex-1 truncate text-[14.5px] font-bold group-hover:text-primary">
                            {e.title}
                          </h3>
                          <span
                            className={`shrink-0 rounded-full border px-2 py-0.5 text-[10.5px] font-semibold ${levelBadge[e.difficulty].cls}`}
                          >
                            {levelBadge[e.difficulty].fa}
                          </span>
                        </div>
                        <span
                          className="mt-1 block truncate font-mono text-[11px] text-muted-foreground"
                          dir="ltr"
                        >
                          {e.en}
                        </span>
                        <div className="mt-2.5 flex flex-wrap gap-1">
                          {e.concepts.slice(0, 4).map((c) => (
                            <span
                              key={c}
                              className="rounded-md bg-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground"
                              dir="ltr"
                            >
                              {c}
                            </span>
                          ))}
                        </div>
                        <span className="mt-2.5 flex items-center gap-1 text-[11.5px] text-muted-foreground/80">
                          <Lightbulb className="size-3" />
                          {faDigits(e.hints.length)} راهنمایی + پاسخ کامل و تست
                        </span>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
