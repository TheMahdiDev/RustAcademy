import type { Metadata } from "next";
import Link from "next/link";
import { ChevronLeft, Wrench } from "lucide-react";
import { cargoDocs } from "@/data";
import { faDigits } from "@/lib/fa";
import { PageHero } from "@/components/site/page-parts";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "مستندات کارگو (Cargo)",
  description:
    "مکمل فارسی کتاب رسمی Cargo: از نصب و اولین پروژه تا وابستگی‌ها، پروفایل‌ها، featureها و انتشار پکیج.",
};

export default function CargoPage() {
  const sections = [...new Set(cargoDocs.map((d) => d.section))];
  return (
    <div>
      <PageHero
        badge="ابزار رسمی"
        title="مستندات کارگو به فارسی"
        en="The Cargo Book"
        desc="مکمل فارسی کتاب رسمی Cargo؛ ابزار ساخت، مدیریت وابستگی و انتشار پروژه‌های راست. ۱۷ صفحه شامل راهنمای شروع، ساختار پکیج، فرمت Cargo.toml، ورک‌اسپیس، featureها، پروفایل‌های build و همه دستورات ضروری."
      />
      <div className="mx-auto max-w-5xl space-y-10 px-4 py-10">
        {sections.map((sec) => (
          <section key={sec}>
            <h2 className="flex items-center gap-2 text-lg font-extrabold">
              <span className="h-5 w-1.5 rounded-full bg-primary" />
              {sec}
            </h2>
            <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {cargoDocs
                .filter((d) => d.section === sec)
                .map((d) => (
                  <Link key={d.slug} href={`/cargo/${d.slug}`} className="group">
                    <Card className="h-full transition-all group-hover:border-primary/40 group-hover:bg-primary/[0.04]">
                      <CardContent className="p-4">
                        <div className="flex items-center gap-2.5">
                          <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/12 text-primary">
                            <Wrench className="size-4" />
                          </span>
                          <h3 className="min-w-0 flex-1 truncate font-bold group-hover:text-primary">
                            {d.title}
                          </h3>
                          <ChevronLeft className="size-4 shrink-0 text-muted-foreground opacity-0 transition-all group-hover:opacity-100" />
                        </div>
                        <span
                          className="mt-1.5 block truncate font-mono text-[11px] text-muted-foreground"
                          dir="ltr"
                        >
                          {d.en}
                        </span>
                        <p className="mt-2 line-clamp-2 text-[13px] leading-6 text-muted-foreground">
                          {d.summary}
                        </p>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
            </div>
          </section>
        ))}
        <p className="text-center text-sm text-muted-foreground">
          مجموعاً {faDigits(cargoDocs.length)} صفحه مرجع — به‌ترتیب بخوانید یا
          هنگام کار به صفحه مورد نیاز بپرید.
        </p>
      </div>
    </div>
  );
}
