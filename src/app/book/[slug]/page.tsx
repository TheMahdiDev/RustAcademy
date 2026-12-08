import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, BookMarked } from "lucide-react";
import { bookChapters, getBookChapter } from "@/data";
import { faDigits } from "@/lib/fa";
import { DetailShell } from "@/components/site/page-parts";
import { ContentBlocks } from "@/components/content/blocks";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export const instant = false;

export function generateStaticParams() {
  return bookChapters.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/book/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const ch = getBookChapter(slug);
  if (!ch) return { title: "فصل یافت نشد" };
  return {
    title: `فصل ${faDigits(ch.number)} — ${ch.title}`,
    description: ch.summary,
  };
}

export default async function BookChapterPage({
  params,
}: PageProps<"/book/[slug]">) {
  const { slug } = await params;
  const ch = getBookChapter(slug);
  if (!ch) notFound();

  const idx = bookChapters.findIndex((c) => c.slug === slug);
  const prev = idx > 0 ? bookChapters[idx - 1] : undefined;
  const next = idx < bookChapters.length - 1 ? bookChapters[idx + 1] : undefined;

  return (
    <DetailShell
      sideTitle="فصل‌های کتاب"
      sideHref="/book"
      activeSlug={ch.slug}
      items={bookChapters.map((c) => ({
        slug: c.slug,
        href: `/book/${c.slug}`,
        label: `${faDigits(c.number)}. ${c.title}`,
        hint: c.en,
      }))}
    >
      <header>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
          <BookMarked className="size-3.5" />
          فصل {faDigits(ch.number)}
        </span>
        <h1 className="mt-3 text-2xl font-extrabold sm:text-3xl">{ch.title}</h1>
        <p className="mt-1 font-mono text-sm text-muted-foreground" dir="ltr">
          {ch.en}
        </p>
        <p className="mt-4 rounded-xl border bg-card/50 px-4 py-3.5 text-[15px] leading-8 text-foreground/85">
          {ch.summary}
        </p>
      </header>

      <Separator className="my-7" />

      <ContentBlocks blocks={ch.blocks} />

      <Separator className="my-7" />

      <Card className="border-emerald-500/25 bg-emerald-500/[0.06]">
        <CardContent className="p-5">
          <h2 className="flex items-center gap-2 font-bold text-emerald-400">
            <Check className="size-5" />
            نکات کلیدی فصل
          </h2>
          <ul className="fa-list mt-3 list-disc space-y-1.5 marker:text-emerald-400">
            {ch.keyPoints.map((k, i) => (
              <li key={i} className="text-sm leading-7 text-foreground/85">
                {k}
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      <nav className="mt-8 grid gap-3 sm:grid-cols-2">
        {prev ? (
          <Link
            href={`/book/${prev.slug}`}
            className="group rounded-xl border bg-card/50 p-4 transition-colors hover:border-primary/40"
          >
            <span className="flex items-center gap-1 text-xs text-muted-foreground">
              <ArrowRight className="size-3.5" />
              فصل قبلی
            </span>
            <span className="mt-1.5 block font-bold group-hover:text-primary">
              {faDigits(prev.number)}. {prev.title}
            </span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link
            href={`/book/${next.slug}`}
            className="group rounded-xl border bg-card/50 p-4 text-left transition-colors hover:border-primary/40 sm:text-right"
          >
            <span className="flex items-center justify-end gap-1 text-xs text-muted-foreground">
              فصل بعدی
              <ArrowLeft className="size-3.5" />
            </span>
            <span className="mt-1.5 block font-bold group-hover:text-primary">
              {faDigits(next.number)}. {next.title}
            </span>
          </Link>
        )}
      </nav>
    </DetailShell>
  );
}
