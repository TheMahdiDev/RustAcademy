import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Inbox, Lightbulb, Terminal } from "lucide-react";
import { allExercises, getExercise } from "@/data";
import { faDigits } from "@/lib/fa";
import { DetailShell } from "@/components/site/page-parts";
import { ContentBlocks } from "@/components/content/blocks";
import { CodeBlock } from "@/components/content/code-block";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export const instant = false;

export function generateStaticParams() {
  return allExercises.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/exercises/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const ex = getExercise(slug);
  if (!ex) return { title: "تمرین یافت نشد" };
  return {
    title: `تمرین: ${ex.title}`,
    description: ex.statement[0]?.slice(0, 150),
  };
}

const levelFa = { easy: "آسان", medium: "متوسط", hard: "سخت" } as const;
const levelCls = {
  easy: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
  medium: "bg-amber-500/15 text-amber-400 border-amber-500/30",
  hard: "bg-rose-500/15 text-rose-400 border-rose-500/30",
} as const;

export default async function ExercisePage({
  params,
}: PageProps<"/exercises/[slug]">) {
  const { slug } = await params;
  const ex = getExercise(slug);
  if (!ex) notFound();

  return (
    <DetailShell
      sideTitle="همه تمرین‌ها"
      sideHref="/exercises"
      activeSlug={ex.slug}
      items={allExercises.map((e) => ({
        slug: e.slug,
        href: `/exercises/${e.slug}`,
        label: `${levelFa[e.difficulty]} · ${e.title}`,
        hint: e.en,
      }))}
    >
      <header>
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`rounded-full border px-2.5 py-1 text-xs font-semibold ${levelCls[ex.difficulty]}`}
          >
            سطح {levelFa[ex.difficulty]}
          </span>
          {ex.concepts.map((c) => (
            <Badge
              key={c}
              variant="outline"
              className="font-mono text-[11px]"
              dir="ltr"
            >
              {c}
            </Badge>
          ))}
        </div>
        <h1 className="mt-3 text-2xl font-extrabold sm:text-3xl">{ex.title}</h1>
        <p className="mt-1 font-mono text-sm text-muted-foreground" dir="ltr">
          {ex.en}
        </p>
      </header>

      {/* صورت مسئله */}
      <section className="mt-8">
        <h2 className="mb-3 text-lg font-bold">صورت مسئله</h2>
        <div className="space-y-3">
          {ex.statement.map((p, i) => (
            <p key={i} className="leading-8 text-[15.5px] text-foreground/85">
              {p}
            </p>
          ))}
        </div>
      </section>

      {/* مثال‌ها */}
      <section className="mt-8">
        <h2 className="mb-3 text-lg font-bold">مثال‌ها</h2>
        <div className="space-y-2.5">
          {ex.example.map((e, i) => (
            <div
              key={i}
              className="rounded-xl border bg-card/50 px-4 py-3 font-mono text-[13px] leading-7"
              dir="ltr"
            >
              <div>
                <span className="text-sky-400">input:</span>{" "}
                <span className="text-foreground/85">{e.input}</span>
              </div>
              <div>
                <span className="text-emerald-400">output:</span>{" "}
                <span className="text-foreground/85">{e.output}</span>
              </div>
              {e.note && (
                <div className="mt-1 border-t pt-1 font-sans text-[12px] leading-6 text-muted-foreground" dir="rtl">
                  {e.note}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* راهنمایی‌ها */}
      <section className="mt-8">
        <h2 className="mb-1 flex items-center gap-2 text-lg font-bold">
          <Lightbulb className="size-5 text-amber-400" />
          راهنمایی‌های مرحله‌ای
        </h2>
        <p className="mb-2 text-xs text-muted-foreground">
          قبل از باز کردن، خودتان امتحان کنید!
        </p>
        <Accordion className="space-y-2">
          {ex.hints.map((h, i) => (
            <AccordionItem
              key={i}
              value={`hint-${i}`}
              className="rounded-xl border bg-card/50 px-4"
            >
              <AccordionTrigger className="justify-between text-[14px] font-semibold hover:no-underline">
                راهنمایی {faDigits(i + 1)}
              </AccordionTrigger>
              <AccordionContent className="text-[14px] leading-7 text-foreground/85">
                {h}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      {/* راه‌حل / تست / توضیح */}
      <section className="mt-10">
        <Tabs defaultValue="solution">
          <TabsList className="w-full max-w-md">
            <TabsTrigger value="solution">راه‌حل کامل</TabsTrigger>
            <TabsTrigger value="tests">
              <Terminal className="size-3.5" />
              تست‌ها
            </TabsTrigger>
            <TabsTrigger value="explain">توضیح راه‌حل</TabsTrigger>
          </TabsList>
          <TabsContent value="solution" className="mt-4">
            <CodeBlock text={ex.solution} lang="rust" title="solution.rs" />
          </TabsContent>
          <TabsContent value="tests" className="mt-4">
            {ex.tests ? (
              <CodeBlock text={ex.tests} lang="rust" title="tests.rs" />
            ) : (
              <div className="flex items-center gap-2 rounded-xl border bg-card/50 px-4 py-6 text-sm text-muted-foreground">
                <Inbox className="size-4" />
                تست جداگانه‌ای برای این تمرین تعریف نشده؛ صحت راه‌حل را در توضیح
                بررسی کنید.
              </div>
            )}
          </TabsContent>
          <TabsContent value="explain" className="mt-4">
            <div className="space-y-3">
              {ex.explanation.map((p, i) => (
                <p key={i} className="leading-8 text-[15.5px] text-foreground/85">
                  {p}
                </p>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </section>
    </DetailShell>
  );
}
