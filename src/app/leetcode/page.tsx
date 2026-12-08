import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, Braces, Code2, Flame } from "lucide-react";
import { allLeetCode, lcTopics, lcDiffCounts } from "@/data";
import { faDigits } from "@/lib/fa";
import { PageHero } from "@/components/site/page-parts";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "الگوریتم‌های LeetCode با Rust",
  description:
    "۳۵ مسأله کلاسیک الگوریتم به سبک LeetCode با راه‌حل کامل Rust؛ هر راه‌حل با کامپایلر واقعی کامپایل و تست شده است.",
};

const diffCls = {
  easy: "border-emerald-500/30 bg-emerald-500/15 text-emerald-400",
  medium: "border-amber-500/30 bg-amber-500/15 text-amber-400",
  hard: "border-rose-500/30 bg-rose-500/15 text-rose-400",
} as const;

const diffFa = { easy: "آسان", medium: "متوسط", hard: "سخت" } as const;

export default function LeetCodePage() {
  const groups: { key: "easy" | "medium" | "hard"; label: string }[] = [
    { key: "easy", label: "آسان" },
    { key: "medium", label: "متوسط" },
    { key: "hard", label: "سخت" },
  ];

  return (
    <div>
      <PageHero
        badge="الگوریتم و ساختار داده"
        title="مسأله‌های کلاسیک الگوریتم با Rust"
        en="Algorithm Problems"
        desc="۳۵ مسأله معروف کتابخانه‌ای مثل LeetCode — از دوجمع تا پنجره لغزان و هیستوگرام — به فارسی صورت‌بندی و با راه‌حل کامل Rust حل شده‌اند. هر راه‌حل قبل از انتشار با کامپایلر واقعی Rust کامپایل و با تست‌های ورودی/خروجی تأیید شده است."
      />

      <div className="mx-auto max-w-5xl px-4 py-10">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { icon: Braces, n: faDigits(allLeetCode.length), l: "مسأله کامل" },
            { icon: Code2, n: faDigits(lcDiffCounts.easy), l: "آسان" },
            { icon: CheckCircle2, n: faDigits(lcDiffCounts.medium), l: "متوسط" },
            { icon: Flame, n: faDigits(lcDiffCounts.hard), l: "سخت" },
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

        <div className="mt-8 flex flex-wrap gap-2">
          {lcTopics.map((t) => (
            <Badge key={t.topic} variant="secondary" className="px-3 py-1.5 text-[13px] font-medium">
              {t.topic}
              <span className="mr-1.5 font-mono text-[11px] text-primary">{faDigits(t.count)}</span>
            </Badge>
          ))}
        </div>

        {groups.map((g) => {
          const items = allLeetCode.filter((p) => p.difficulty === g.key);
          if (items.length === 0) return null;
          return (
            <section key={g.key} className="mt-10">
              <h2 className="flex items-center gap-2 text-xl font-extrabold">
                <span
                  className={`rounded-full border px-2.5 py-0.5 text-xs font-bold ${diffCls[g.key]}`}
                >
                  {g.label}
                </span>
                <span className="font-mono text-sm text-muted-foreground">
                  {faDigits(items.length)} مسأله
                </span>
              </h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((p) => (
                  <Link key={p.slug} href={`/leetcode/${p.slug}`} className="group">
                    <Card className="h-full transition-colors group-hover:border-primary/50">
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-[15px] font-bold leading-6">{p.fa}</h3>
                          <span className="font-mono text-[11px] text-muted-foreground" dir="ltr">
                            #{p.number}
                          </span>
                        </div>
                        <p className="mt-0.5 font-mono text-[11px] text-muted-foreground" dir="ltr">
                          {p.title}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {p.topics.map((t) => (
                            <Badge key={t} variant="outline" className="text-[11px]">
                              {t}
                            </Badge>
                          ))}
                        </div>
                        <p className="mt-3 text-[11px] text-muted-foreground">
                          <span className="font-mono" dir="ltr">
                            {p.timeComplexity}
                          </span>{" "}
                          زمان ·{" "}
                          <span className="font-mono" dir="ltr">
                            {p.spaceComplexity}
                          </span>{" "}
                          حافظه
                        </p>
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
