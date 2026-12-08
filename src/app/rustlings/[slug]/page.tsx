import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Bug, Wrench } from "lucide-react";
import { allRustlings, getRustlingsSection } from "@/data";
import { faDigits } from "@/lib/fa";
import { DetailShell } from "@/components/site/page-parts";
import { CodeBlock } from "@/components/content/code-block";
import { Separator } from "@/components/ui/separator";

export const instant = false;

export function generateStaticParams() {
  return allRustlings.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/rustlings/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const sec = getRustlingsSection(slug);
  if (!sec) return { title: "بخش یافت نشد" };
  return { title: `Rustlings: ${sec.title}`, description: sec.intro };
}

export default async function RustlingsSectionPage({
  params,
}: PageProps<"/rustlings/[slug]">) {
  const { slug } = await params;
  const sec = getRustlingsSection(slug);
  if (!sec) notFound();

  return (
    <DetailShell
      sideTitle="همه بخش‌ها"
      sideHref="/rustlings"
      activeSlug={sec.slug}
      items={allRustlings.map((s) => ({
        slug: s.slug,
        href: `/rustlings/${s.slug}`,
        label: s.title,
        hint: `${s.exercises.length} exercises`,
      }))}
    >
      <header>
        <h1 className="text-2xl font-extrabold sm:text-3xl">{sec.title}</h1>
        <p className="mt-1 font-mono text-sm text-muted-foreground" dir="ltr">
          {sec.en}
        </p>
        <p className="mt-4 rounded-xl border bg-card/50 px-4 py-3.5 text-[15px] leading-8 text-foreground/85">
          {sec.intro}
        </p>
      </header>

      <div className="mt-8 space-y-10">
        {sec.exercises.map((ex, i) => (
          <section key={i}>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="flex size-8 items-center justify-center rounded-lg bg-primary font-mono text-sm font-bold text-primary-foreground">
                {faDigits(i + 1)}
              </span>
              <h2 className="text-lg font-bold">
                {ex.name}
                <span className="mr-2 font-mono text-xs font-normal text-muted-foreground" dir="ltr">
                  {sec.slug}/{ex.name}.rs
                </span>
              </h2>
            </div>
            <p className="mt-3 leading-8 text-[15.5px] text-foreground/85">
              {ex.task}
            </p>

            {ex.broken && (
              <div className="mt-4">
                <h3 className="mb-2 flex items-center gap-1.5 text-sm font-bold text-rose-400">
                  <Bug className="size-4" />
                  کد اولیه (خراب):
                </h3>
                <CodeBlock
                  text={ex.broken}
                  lang="rust"
                  title={`${ex.name}.rs — خراب`}
                />
              </div>
            )}

            <div className="mt-4">
              <h3 className="mb-2 flex items-center gap-1.5 text-sm font-bold text-emerald-400">
                <Wrench className="size-4" />
                راه‌حل:
              </h3>
              <CodeBlock
                text={ex.solution}
                lang="rust"
                title={`${ex.name}.rs — درست`}
              />
            </div>

            {ex.explanation && (
              <p className="mt-3 rounded-xl border border-sky-500/25 bg-sky-500/[0.07] px-4 py-3 text-sm leading-7 text-foreground/85">
                {ex.explanation}
              </p>
            )}

            {i < sec.exercises.length - 1 && <Separator className="mt-9" />}
          </section>
        ))}
      </div>
    </DetailShell>
  );
}
