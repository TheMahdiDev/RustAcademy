import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, ListChecks, Layers, Sigma } from "lucide-react";
import { allQuiz, quizDiffCounts, quizTopics } from "@/data";
import { faDigits } from "@/lib/fa";
import { PageHero } from "@/components/site/page-parts";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "۱۰۰۰ سؤال چهارگزینه‌ای",
  description:
    "۱۰۰۰ سؤال چهارگزینه‌ای «خروجی کد زیر چیست؟» در ۱۴ موضوع و سه سطح؛ با پاسخ فوری و توضیح فارسی.",
};

export default function QuizPage() {
  const samples = [allQuiz[10], allQuiz[452], allQuiz[790]];

  return (
    <div>
      <PageHero
        badge="آزمون تعاملی"
        title="۱۰۰۰ سؤال چهارگزینه‌ای"
        en="1000 MCQ"
        desc="هزار سؤال چهارگزینه‌ای به این شکل که «خروجی کد زیر چیست؟» در ۱۴ موضوع و سه سطح دشواری. گزینه را انتخاب می‌کنید و بلافاصله درستی پاسخ و توضیح کامل آن را می‌بینید؛ بدون ثبت‌نام و بدون محدودیت تعداد دور."
      />

      <div className="mx-auto max-w-5xl px-4 py-10">
        {/* آمار */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { icon: Sigma, n: faDigits(allQuiz.length), l: "سؤال با پاسخ قطعی" },
            { icon: Layers, n: faDigits(quizTopics.length), l: "موضوع مختلف" },
            { icon: CheckCircle2, n: faDigits(quizDiffCounts.easy), l: "سؤال آسان" },
            { icon: ListChecks, n: faDigits(quizDiffCounts.medium + quizDiffCounts.hard), l: "متوسط و سخت" },
          ].map((s) => (
            <Card key={s.l} className="border-primary/15 bg-primary/[0.05]">
              <CardContent className="flex items-center gap-3 p-4">
                <s.icon className="size-5 shrink-0 text-primary" />
                <div>
                  <div className="font-mono text-xl font-extrabold text-primary">{s.n}</div>
                  <div className="text-[11px] text-muted-foreground">{s.l}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Button size="lg" className="text-base" render={<Link href="/quiz/practice" />}>
            شروع آزمون تعاملی
            <ArrowLeft className="size-4.5" />
          </Button>
          <p className="mt-2 text-xs text-muted-foreground">
            می‌توانید موضوع، سطح و تعداد سؤالات هر دور را دلخواه انتخاب کنید
          </p>
        </div>

        {/* نمونه سؤال */}
        <h2 className="mt-12 flex items-center gap-2 text-xl font-extrabold">
          <span className="h-5 w-1.5 rounded-full bg-primary" />
          سه نمونه از سؤال‌ها
        </h2>
        <div className="mt-4 grid gap-4 lg:grid-cols-3">
          {samples.map((q) => (
            <Card key={q.id} className="overflow-hidden">
              <CardContent className="p-0">
                <div className="flex items-center justify-between border-b bg-white/[0.03] px-3 py-2">
                  <span className="font-mono text-[11px] text-muted-foreground" dir="ltr">
                    #{q.id}
                  </span>
                  <span
                    className={`rounded-full border px-2 py-0.5 text-[10.5px] font-semibold ${
                      q.difficulty === "easy"
                        ? "border-emerald-500/30 bg-emerald-500/15 text-emerald-400"
                        : q.difficulty === "medium"
                          ? "border-amber-500/30 bg-amber-500/15 text-amber-400"
                          : "border-rose-500/30 bg-rose-500/15 text-rose-400"
                    }`}
                  >
                    {q.difficulty === "easy" ? "آسان" : q.difficulty === "medium" ? "متوسط" : "سخت"}
                  </span>
                </div>
                <div className="space-y-2 p-4">
                  {q.options.map((opt, i) => (
                    <div
                      key={i}
                      className={`flex items-center gap-2 rounded-lg border px-2.5 py-1.5 ${
                        i === q.correct
                          ? "border-emerald-500/50 bg-emerald-500/10"
                          : "border-border/60"
                      }`}
                    >
                      <span className="font-mono text-xs text-muted-foreground">{faDigits(i + 1)}.</span>
                      <code className="min-w-0 flex-1 truncate font-mono text-[12px]" dir="ltr">
                        {opt}
                      </code>
                      {i === q.correct && (
                        <CheckCircle2 className="size-4 shrink-0 text-emerald-400" />
                      )}
                    </div>
                  ))}
                  <p className="pt-1 text-[12px] leading-6 text-muted-foreground">{q.explanation}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* موضوع‌ها */}
        <h2 className="mt-12 flex items-center gap-2 text-xl font-extrabold">
          <span className="h-5 w-1.5 rounded-full bg-primary" />
          موضوع‌ها
        </h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {quizTopics.map((t) => (
            <Badge
              key={t.topic}
              variant="secondary"
              className="px-3 py-1.5 text-[13px] font-medium"
            >
              {t.topic}
              <span className="mr-1.5 font-mono text-[11px] text-primary">{faDigits(t.count)}</span>
            </Badge>
          ))}
        </div>
      </div>
    </div>
  );
}
