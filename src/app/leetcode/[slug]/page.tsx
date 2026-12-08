import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Timer, HardDrive } from "lucide-react";
import { allLeetCode, getLeetCode } from "@/data";
import { faDigits } from "@/lib/fa";
import { DetailShell } from "@/components/site/page-parts";
import { CodeBlock } from "@/components/content/code-block";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const instant = false;

export function generateStaticParams() {
  return allLeetCode.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/leetcode/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getLeetCode(slug);
  if (!p) return { title: "مسأله یافت نشد" };
  return { title: `${p.fa} — الگوریتم با Rust`, description: p.statement[0] };
}

const diffCls = {
  easy: "border-emerald-500/30 bg-emerald-500/15 text-emerald-400",
  medium: "border-amber-500/30 bg-amber-500/15 text-amber-400",
  hard: "border-rose-500/30 bg-rose-500/15 text-rose-400",
} as const;

const diffFa = { easy: "آسان", medium: "متوسط", hard: "سخت" } as const;

export default async function LeetCodeDetailPage({
  params,
}: PageProps<"/leetcode/[slug]">) {
  const { slug } = await params;
  const p = getLeetCode(slug);
  if (!p) notFound();

  const idx = allLeetCode.findIndex((x) => x.slug === slug);
  const prev = idx > 0 ? allLeetCode[idx - 1] : undefined;
  const next = idx < allLeetCode.length - 1 ? allLeetCode[idx + 1] : undefined;

  return (
    <DetailShell
      sideTitle="مسأله‌های الگوریتمی"
      sideHref="/leetcode"
      activeSlug={p.slug}
      items={allLeetCode.map((x) => ({
        href: `/leetcode/${x.slug}`,
        label: x.fa,
        hint: x.difficulty === "easy" ? "آسان" : x.difficulty === "medium" ? "متوسط" : "سخت",
        slug: x.slug,
      }))}
    >
      <article className="min-w-0">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <span
            className={`rounded-full border px-2.5 py-0.5 text-xs font-bold ${diffCls[p.difficulty]}`}
          >
            {diffFa[p.difficulty]}
          </span>
          {p.topics.map((t) => (
            <Badge key={t} variant="outline" className="text-xs">
              {t}
            </Badge>
          ))}
          <span className="font-mono text-[11px] text-muted-foreground" dir="ltr">
            LC #{p.number}
          </span>
        </div>

        <h1 className="text-2xl font-extrabold">{p.fa}</h1>
        <p className="mt-1 font-mono text-sm text-muted-foreground" dir="ltr">
          {p.title}
        </p>

        <div className="mt-6 space-y-4">
          {p.statement.map((para, i) => (
            <p key={i} className="leading-8 text-foreground/90">
              {para}
            </p>
          ))}
        </div>

        <h2 className="mt-8 mb-3 flex items-center gap-2 text-lg font-extrabold">
          <span className="h-4 w-1.5 rounded-full bg-primary" />
          مثال‌ها
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {p.examples.map((ex, i) => (
            <Card key={i} className="bg-card/50">
              <CardContent className="space-y-2 p-4 font-mono text-[13px]" dir="ltr">
                <div>
                  <span className="text-muted-foreground">Input:</span> {ex.input}
                </div>
                <div>
                  <span className="text-muted-foreground">Output:</span> {ex.output}
                </div>
                {ex.note && (
                  <div className="text-[12px] leading-6 text-muted-foreground" dir="rtl">
                    {ex.note}
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        <h2 className="mt-8 mb-3 flex items-center gap-2 text-lg font-extrabold">
          <span className="h-4 w-1.5 rounded-full bg-primary" />
          امضای تابع
        </h2>
        <CodeBlock text={p.signature} lang="rust" title="signature.rs" />

        <h2 className="mt-8 mb-3 flex items-center gap-2 text-lg font-extrabold">
          <CheckCircle2 className="size-5 text-emerald-400" />
          راه‌حل Rust
        </h2>
        <CodeBlock text={p.solution} lang="rust" title="solution.rs" />

        <h2 className="mt-8 mb-3 flex items-center gap-2 text-lg font-extrabold">
          <span className="h-4 w-1.5 rounded-full bg-primary" />
          توضیح راه‌حل
        </h2>
        <div className="space-y-4">
          {p.explanation.map((para, i) => (
            <p key={i} className="leading-8 text-foreground/90">
              {para}
            </p>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <Badge variant="secondary" className="gap-2 px-3 py-2">
            <Timer className="size-4 text-primary" />
            زمان: <span className="font-mono" dir="ltr">{p.timeComplexity}</span>
          </Badge>
          <Badge variant="secondary" className="gap-2 px-3 py-2">
            <HardDrive className="size-4 text-primary" />
            حافظه: <span className="font-mono" dir="ltr">{p.spaceComplexity}</span>
          </Badge>
          <Badge variant="outline" className="px-3 py-2 text-emerald-400">
            ✓ کامپایل و تست موفق با rustc
          </Badge>
        </div>

        <div className="mt-10 flex justify-between gap-3 border-t pt-6">
          {prev ? (
            <Link
              href={`/leetcode/${prev.slug}`}
              className="flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors hover:border-primary/50"
            >
              <ArrowRight className="size-4" />
              {prev.fa}
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link
              href={`/leetcode/${next.slug}`}
              className="flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors hover:border-primary/50"
            >
              {next.fa}
              <ArrowLeft className="size-4" />
            </Link>
          )}
        </div>
      </article>
    </DetailShell>
  );
}
