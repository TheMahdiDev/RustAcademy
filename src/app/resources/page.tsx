import type { Metadata } from "next";
import { ExternalLink, Star, Sparkles } from "lucide-react";
import { resources } from "@/data";
import { faDigits } from "@/lib/fa";
import { PageHero } from "@/components/site/page-parts";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "منابع منتخب اکوسیستم",
  description:
    "۷۰ منبع برگزیده از awesome-rust و awesome-cargo: کتابخانه‌ها، ابزارها و پروژه‌های الهام‌بخش با توضیح فارسی.",
};

export default function ResourcesPage() {
  const categories = [...new Set(resources.map((r) => r.category))];
  return (
    <div>
      <PageHero
        badge="منابع منتخب"
        title="بهترین‌های اکوسیستم راست"
        en="Awesome Rust & Cargo"
        desc="برگزیده‌ای از ۷۰ کتابخانه، ابزار و پروژه از فهرست‌های معتبر awesome-rust و awesome-cargo، با توضیح فارسی و لینک مستقیم مخزن. برای پروژه‌های واقعی بعد از یادگیری مبانی، این‌ها جعبه‌ابزار شما هستند."
      />
      <div className="mx-auto max-w-6xl space-y-10 px-4 py-10">
        {categories.map((cat) => {
          const items = resources.filter((r) => r.category === cat);
          return (
            <section key={cat}>
              <h2 className="flex items-center gap-2 text-lg font-extrabold">
                <span className="h-5 w-1.5 rounded-full bg-primary" />
                {cat}
                <Badge variant="secondary" className="mr-1">
                  {faDigits(items.length)} مورد
                </Badge>
              </h2>
              <div className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((r) => (
                  <a
                    key={r.url}
                    href={r.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group"
                  >
                    <Card className="h-full transition-all group-hover:border-primary/40 group-hover:bg-primary/[0.04]">
                      <CardContent className="p-4">
                        <div className="flex items-center gap-2">
                          <h3
                            className="min-w-0 flex-1 truncate font-mono text-[14px] font-bold group-hover:text-primary"
                            dir="ltr"
                          >
                            {r.name}
                          </h3>
                          <ExternalLink className="size-3.5 shrink-0 text-muted-foreground" />
                        </div>
                        <p className="mt-2 text-[13px] leading-6 text-muted-foreground">
                          {r.desc}
                        </p>
                        <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                          {r.stars && (
                            <span className="flex items-center gap-1 rounded-md bg-amber-500/12 px-1.5 py-0.5 font-mono text-[10.5px] text-amber-400" dir="ltr">
                              <Star className="size-3" />
                              {r.stars}
                            </span>
                          )}
                          {r.tags?.map((t) => (
                            <span
                              key={t}
                              className="rounded-md bg-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground"
                              dir="ltr"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </a>
                ))}
              </div>
            </section>
          );
        })}
        <div className="flex items-center justify-center gap-2 rounded-xl border border-primary/25 bg-primary/[0.05] px-4 py-5 text-sm leading-7 text-muted-foreground">
          <Sparkles className="size-4.5 shrink-0 text-primary" />
          <span>
            این فهرست تنها بخشی از اکوسیستم فعال راست است؛ برای کشف بیشتر،
            مخزن‌های همین پروژه‌ها را دنبال کنید و روند توسعه‌شان را ببینید.
          </span>
        </div>
      </div>
    </div>
  );
}
