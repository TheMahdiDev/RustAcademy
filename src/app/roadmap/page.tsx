import type { Metadata } from "next";
import Link from "next/link";
import { Clock, ChevronLeft } from "lucide-react";
import { allLessons, stages } from "@/data";
import { faDigits, minutesFa } from "@/lib/fa";
import { PageHero } from "@/components/site/page-parts";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "نقشه راه یادگیری",
  description:
    "۴۴ درس فارسی گام‌به‌گام برای یادگیری Rust در ۷ مرحله؛ از نصب تا مسیر حرفه‌ای.",
};

export default function RoadmapPage() {
  return (
    <div>
      <PageHero
        badge="نقشه راه"
        title="مسیر یادگیری راست"
        en="Rust Roadmap"
        desc="هفت مرحله که روی هم ساخته می‌شوند: از «چرا راست؟» تا مفاهیم پیشرفته هم‌روندی، unsafe و مسیر حرفه‌ای. هر درس با مثال کد کامل، نکات کلیدی و زمان مطالعه مشخص."
      />
      <div className="mx-auto max-w-5xl px-4 py-10">
        <div className="space-y-10">
          {stages.map((st) => {
            const lessons = allLessons.filter((l) => l.stage === st.n);
            const stageMinutes = lessons.reduce((s, l) => s + l.minutes, 0);
            return (
              <section key={st.n} className="relative">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-primary font-mono text-lg font-extrabold text-primary-foreground shadow-[0_0_20px_-4px] shadow-primary/50">
                    {faDigits(st.n)}
                  </span>
                  <div>
                    <h2 className="text-xl font-extrabold">
                      مرحله {faDigits(st.n)}: {st.title}
                    </h2>
                    <span
                      className="font-mono text-xs text-muted-foreground"
                      dir="ltr"
                    >
                      {st.en}
                    </span>
                  </div>
                  <Badge variant="secondary" className="mr-auto">
                    {faDigits(lessons.length)} درس · {minutesFa(stageMinutes)}
                  </Badge>
                </div>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                  {st.desc}
                </p>
                <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                  {lessons.map((l) => (
                    <Link key={l.slug} href={`/roadmap/${l.slug}`} className="group">
                      <Card className="h-full transition-all group-hover:border-primary/40 group-hover:bg-primary/[0.04]">
                        <CardContent className="flex items-center gap-3 p-4">
                          <div className="min-w-0 flex-1">
                            <h3 className="truncate text-[14.5px] font-bold group-hover:text-primary">
                              {l.title}
                            </h3>
                            <span
                              className="block truncate font-mono text-[11px] text-muted-foreground"
                              dir="ltr"
                            >
                              {l.en}
                            </span>
                          </div>
                          <span className="flex shrink-0 items-center gap-1 text-xs text-muted-foreground">
                            <Clock className="size-3.5" />
                            {faDigits(l.minutes)}′
                          </span>
                          <ChevronLeft className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-x-0.5 group-hover:text-primary" />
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
    </div>
  );
}
