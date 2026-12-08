import type { Metadata } from "next";
import Link from "next/link";
import { ChevronLeft, Code2 } from "lucide-react";
import { exampleChapters } from "@/data";
import { faDigits } from "@/lib/fa";
import { PageHero } from "@/components/site/page-parts";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "مثال‌ها — Rust by Example",
  description:
    "۲۲ بخش مثال‌های کد قابل اجرا به فارسی؛ یادگیری راست با دیدن کد واقعی، از Hello World تا unsafe.",
};

export default function ExamplesPage() {
  return (
    <div>
      <PageHero
        badge="Rust by Example"
        title="یادگیری با مثال"
        en="Rust by Example"
        desc="مکمل فارسی کتاب Rust by Example: بیست‌ودو بخش که هر مفهوم را با کد کوتاه و قابل اجرا نشان می‌دهند. اگر سبک یادگیری شما «اول کد، بعد تئوری» است، از اینجا شروع کنید."
      />
      <div className="mx-auto max-w-5xl px-4 py-10">
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {exampleChapters.map((ex) => (
            <Link key={ex.slug} href={`/examples/${ex.slug}`} className="group">
              <Card className="h-full transition-all group-hover:border-primary/40 group-hover:bg-primary/[0.04]">
                <CardContent className="p-4">
                  <div className="flex items-center gap-2.5">
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/12 font-mono text-[13px] font-bold text-primary">
                      {faDigits(ex.number)}
                    </span>
                    <h2 className="min-w-0 flex-1 truncate text-[14.5px] font-bold group-hover:text-primary">
                      {ex.title}
                    </h2>
                    <ChevronLeft className="size-4 shrink-0 text-muted-foreground opacity-0 transition-all group-hover:opacity-100" />
                  </div>
                  <span
                    className="mt-1.5 block truncate font-mono text-[11px] text-muted-foreground"
                    dir="ltr"
                  >
                    {ex.en}
                  </span>
                  <span className="mt-2 flex items-center gap-1 text-[11.5px] text-muted-foreground/80">
                    <Code2 className="size-3" />
                    {faDigits(ex.blocks.filter((b) => b.type === "code").length)} بلوک کد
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
