import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { exampleChapters, getExampleChapter } from "@/data";
import { faDigits } from "@/lib/fa";
import { DetailShell } from "@/components/site/page-parts";
import { ContentBlocks } from "@/components/content/blocks";
import { Separator } from "@/components/ui/separator";

export const instant = false;

export function generateStaticParams() {
  return exampleChapters.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/examples/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const ch = getExampleChapter(slug);
  if (!ch) return { title: "بخش یافت نشد" };
  return { title: `${ch.title} — Rust by Example`, description: ch.intro };
}

export default async function ExampleChapterPage({
  params,
}: PageProps<"/examples/[slug]">) {
  const { slug } = await params;
  const ch = getExampleChapter(slug);
  if (!ch) notFound();

  const idx = exampleChapters.findIndex((c) => c.slug === slug);
  const prev = idx > 0 ? exampleChapters[idx - 1] : undefined;
  const next =
    idx < exampleChapters.length - 1 ? exampleChapters[idx + 1] : undefined;

  return (
    <DetailShell
      sideTitle="همه بخش‌ها"
      sideHref="/examples"
      activeSlug={ch.slug}
      items={exampleChapters.map((c) => ({
        slug: c.slug,
        href: `/examples/${c.slug}`,
        label: `${faDigits(c.number)}. ${c.title}`,
        hint: c.en,
      }))}
    >
      <header>
        <span className="font-mono text-xs font-semibold text-primary">
          بخش {faDigits(ch.number)}
        </span>
        <h1 className="mt-2 text-2xl font-extrabold sm:text-3xl">{ch.title}</h1>
        <p className="mt-1 font-mono text-sm text-muted-foreground" dir="ltr">
          {ch.en}
        </p>
        <p className="mt-4 rounded-xl border bg-card/50 px-4 py-3.5 text-[15px] leading-8 text-foreground/85">
          {ch.intro}
        </p>
      </header>

      <Separator className="my-7" />

      <ContentBlocks blocks={ch.blocks} />

      <nav className="mt-10 grid gap-3 sm:grid-cols-2">
        {prev ? (
          <Link
            href={`/examples/${prev.slug}`}
            className="group rounded-xl border bg-card/50 p-4 transition-colors hover:border-primary/40"
          >
            <span className="flex items-center gap-1 text-xs text-muted-foreground">
              <ArrowRight className="size-3.5" />
              بخش قبلی
            </span>
            <span className="mt-1.5 block font-bold group-hover:text-primary">
              {prev.title}
            </span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link
            href={`/examples/${next.slug}`}
            className="group rounded-xl border bg-card/50 p-4 text-left transition-colors hover:border-primary/40 sm:text-right"
          >
            <span className="flex items-center justify-end gap-1 text-xs text-muted-foreground">
              بخش بعدی
              <ArrowLeft className="size-3.5" />
            </span>
            <span className="mt-1.5 block font-bold group-hover:text-primary">
              {next.title}
            </span>
          </Link>
        )}
      </nav>
    </DetailShell>
  );
}
