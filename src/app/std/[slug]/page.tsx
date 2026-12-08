import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getStdModule, stdModules } from "@/data";
import { DetailShell } from "@/components/site/page-parts";
import { ContentBlocks } from "@/components/content/blocks";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export const instant = false;

export function generateStaticParams() {
  return stdModules.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/std/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const m = getStdModule(slug);
  if (!m) return { title: "ماژول یافت نشد" };
  return {
    title: `${m.title} — کتابخانه استاندارد`,
    description: m.intro.slice(0, 150),
  };
}

export default async function StdModulePage({
  params,
}: PageProps<"/std/[slug]">) {
  const { slug } = await params;
  const m = getStdModule(slug);
  if (!m) notFound();

  return (
    <DetailShell
      sideTitle="همه ماژول‌ها"
      sideHref="/std"
      activeSlug={m.slug}
      items={stdModules.map((x) => ({
        slug: x.slug,
        href: `/std/${x.slug}`,
        label: x.title,
        hint: x.en,
      }))}
    >
      <header>
        <span className="font-mono text-xs font-semibold text-primary" dir="ltr">
          std::{m.en.replace(/^std::/, "")}
        </span>
        <h1 className="mt-2 text-2xl font-extrabold sm:text-3xl">{m.title}</h1>
        <p className="mt-4 rounded-xl border bg-card/50 px-4 py-3.5 text-[15px] leading-8 text-foreground/85">
          {m.intro}
        </p>
      </header>

      <Separator className="my-7" />

      <ContentBlocks blocks={m.blocks} />

      <Separator className="my-7" />

      <Card>
        <CardContent className="p-5">
          <h2 className="font-bold">نوع‌های اصلی این ماژول</h2>
          <ul className="mt-4 space-y-3">
            {m.mainTypes.map((t) => (
              <li key={t.name} className="flex gap-3">
                <code
                  className="h-fit shrink-0 rounded-md bg-primary/12 px-2 py-0.5 font-mono text-[13px] font-semibold text-primary"
                  dir="ltr"
                >
                  {t.name}
                </code>
                <span className="text-sm leading-7 text-foreground/85">
                  {t.desc}
                </span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </DetailShell>
  );
}
