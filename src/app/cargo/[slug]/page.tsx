import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { cargoDocs, getCargoDoc } from "@/data";
import { DetailShell } from "@/components/site/page-parts";
import { ContentBlocks } from "@/components/content/blocks";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export const instant = false;

export function generateStaticParams() {
  return cargoDocs.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/cargo/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const d = getCargoDoc(slug);
  if (!d) return { title: "صفحه یافت نشد" };
  return { title: `${d.title} — کارگو`, description: d.summary };
}

export default async function CargoDocPage({
  params,
}: PageProps<"/cargo/[slug]">) {
  const { slug } = await params;
  const d = getCargoDoc(slug);
  if (!d) notFound();

  const idx = cargoDocs.findIndex((x) => x.slug === slug);
  const prev = idx > 0 ? cargoDocs[idx - 1] : undefined;
  const next = idx < cargoDocs.length - 1 ? cargoDocs[idx + 1] : undefined;

  return (
    <DetailShell
      sideTitle="همه صفحات کارگو"
      sideHref="/cargo"
      activeSlug={d.slug}
      items={cargoDocs.map((x) => ({
        slug: x.slug,
        href: `/cargo/${x.slug}`,
        label: `${x.section} · ${x.title}`,
        hint: x.en,
      }))}
    >
      <header>
        <h1 className="text-2xl font-extrabold sm:text-3xl">{d.title}</h1>
        <p className="mt-1 font-mono text-sm text-muted-foreground" dir="ltr">
          {d.en}
        </p>
        <p className="mt-4 rounded-xl border bg-card/50 px-4 py-3.5 text-[15px] leading-8 text-foreground/85">
          {d.summary}
        </p>
      </header>

      <Separator className="my-7" />

      <ContentBlocks blocks={d.blocks} />

      <Separator className="my-7" />

      <Card className="border-primary/25 bg-primary/[0.05]">
        <CardContent className="p-5">
          <h2 className="flex items-center gap-2 font-bold text-primary">
            <Check className="size-5" />
            خلاصه صفحه
          </h2>
          <ul className="fa-list mt-3 list-disc space-y-1.5 marker:text-primary">
            {d.keyPoints.map((k, i) => (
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
            href={`/cargo/${prev.slug}`}
            className="group rounded-xl border bg-card/50 p-4 transition-colors hover:border-primary/40"
          >
            <span className="flex items-center gap-1 text-xs text-muted-foreground">
              <ArrowRight className="size-3.5" />
              صفحه قبلی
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
            href={`/cargo/${next.slug}`}
            className="group rounded-xl border bg-card/50 p-4 text-left transition-colors hover:border-primary/40 sm:text-right"
          >
            <span className="flex items-center justify-end gap-1 text-xs text-muted-foreground">
              صفحه بعدی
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
