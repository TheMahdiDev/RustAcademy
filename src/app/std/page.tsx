import type { Metadata } from "next";
import Link from "next/link";
import { ChevronLeft, Box } from "lucide-react";
import { stdByCategory, stdModules } from "@/data";
import { faDigits } from "@/lib/fa";
import { PageHero } from "@/components/site/page-parts";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "کتابخانه استاندارد (std)",
  description:
    "مکمل فارسی مستندات std: ۲۲ ماژول پرکاربرد با نوع‌های اصلی، متدها و مثال‌های کد کامل.",
};

export default function StdPage() {
  const groups = stdByCategory();
  return (
    <div>
      <PageHero
        badge="مرجع فنی"
        title="کتابخانه استاندارد راست"
        en="Standard Library"
        desc="مکمل فارسی مستندات doc.rust-lang.org/std برای پرکاربردترین ماژول‌ها: کالکشن‌ها، خطا، ورودی/خروجی، هم‌روندی، شبکه و فرمت‌دهی. هر ماژول با معرفی نوع‌های اصلی و مثال‌های کد کامل و قابل کپی."
      />
      <div className="mx-auto max-w-6xl space-y-10 px-4 py-10">
        {groups.map((g) => (
          <section key={g.category}>
            <h2 className="flex items-center gap-2 text-lg font-extrabold">
              <span className="h-5 w-1.5 rounded-full bg-primary" />
              {g.category}
            </h2>
            <div className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {g.modules.map((m) => (
                <Link key={m.slug} href={`/std/${m.slug}`} className="group">
                  <Card className="h-full transition-all group-hover:border-primary/40 group-hover:bg-primary/[0.04]">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-2.5">
                        <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/12 text-primary">
                          <Box className="size-4" />
                        </span>
                        <h3 className="min-w-0 flex-1 truncate font-mono text-[14px] font-bold" dir="ltr">
                          {m.en}
                        </h3>
                        <ChevronLeft className="size-4 shrink-0 text-muted-foreground opacity-0 transition-all group-hover:opacity-100" />
                      </div>
                      <h4 className="mt-2 text-[13.5px] font-semibold">{m.title}</h4>
                      <p className="mt-1 line-clamp-3 text-[12.5px] leading-6 text-muted-foreground">
                        {m.intro}
                      </p>
                      <span className="mt-2 block text-[11px] text-muted-foreground/70">
                        {faDigits(m.mainTypes.length)} نوع اصلی ·{" "}
                        {faDigits(m.blocks.filter((b) => b.type === "code").length)}{" "}
                        مثال کد
                      </span>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </section>
        ))}
        <p className="text-center text-sm text-muted-foreground">
          مجموعاً {faDigits(stdModules.length)} ماژول — برای مرجع کامل هر API به
          مستندات رسمی داخل خود ابزار <span className="font-mono">cargo doc</span> هم
          می‌توانید تکیه کنید.
        </p>
      </div>
    </div>
  );
}
