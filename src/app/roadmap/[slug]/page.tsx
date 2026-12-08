import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, Clock, Tag } from "lucide-react";
import { allLessons, getLesson, stages } from "@/data";
import { faDigits, minutesFa } from "@/lib/fa";
import { DetailShell } from "@/components/site/page-parts";
import { ContentBlocks } from "@/components/content/blocks";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export const instant = false;

export function generateStaticParams() {
  return allLessons.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/roadmap/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const lesson = getLesson(slug);
  if (!lesson) return { title: "درس یافت نشد" };
  return { title: lesson.title, description: lesson.summary };
}

export default async function LessonPage({
  params,
}: PageProps<"/roadmap/[slug]">) {
  const { slug } = await params;
  const lesson = getLesson(slug);
  if (!lesson) notFound();

  const idx = allLessons.findIndex((l) => l.slug === slug);
  const prev = idx > 0 ? allLessons[idx - 1] : undefined;
  const next = idx < allLessons.length - 1 ? allLessons[idx + 1] : undefined;
  const stage = stages.find((s) => s.n === lesson.stage);

  return (
    <DetailShell
      sideTitle="همه درس‌ها"
      sideHref="/roadmap"
      activeSlug={lesson.slug}
      items={allLessons.map((l) => ({
        slug: l.slug,
        href: `/roadmap/${l.slug}`,
        label: `${faDigits(l.stage)}· ${l.title}`,
        hint: l.en,
      }))}
    >
      <header>
        <div className="flex flex-wrap items-center gap-2">
          <Badge className="bg-primary/15 text-primary hover:bg-primary/25">
            مرحله {faDigits(lesson.stage)}
            {stage ? ` — ${stage.title}` : ""}
          </Badge>
          <Badge variant="secondary" className="gap-1">
            <Clock className="size-3" />
            {minutesFa(lesson.minutes)}
          </Badge>
        </div>
        <h1 className="mt-3 text-2xl font-extrabold sm:text-3xl">{lesson.title}</h1>
        <p className="mt-1 font-mono text-sm text-muted-foreground" dir="ltr">
          {lesson.en}
        </p>
        <p className="mt-4 rounded-xl border bg-card/50 px-4 py-3.5 text-[15px] leading-8 text-foreground/85">
          {lesson.summary}
        </p>
      </header>

      <Separator className="my-7" />

      <ContentBlocks blocks={lesson.blocks} />

      <Separator className="my-7" />

      <Card className="border-primary/25 bg-primary/[0.05]">
        <CardContent className="p-5">
          <h2 className="flex items-center gap-2 font-bold text-primary">
            <Check className="size-5" />
            نکات کلیدی این درس
          </h2>
          <ul className="fa-list mt-3 list-disc space-y-1.5 marker:text-primary">
            {lesson.keyPoints.map((k, i) => (
              <li key={i} className="text-sm leading-7 text-foreground/85">
                {k}
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-wrap gap-1.5">
            <Tag className="size-3.5 self-center text-muted-foreground" />
            {lesson.tags.map((t) => (
              <Badge key={t} variant="outline" className="text-[11px] font-normal">
                {t}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      <nav className="mt-8 grid gap-3 sm:grid-cols-2">
        {prev ? (
          <Link
            href={`/roadmap/${prev.slug}`}
            className="group rounded-xl border bg-card/50 p-4 transition-colors hover:border-primary/40"
          >
            <span className="flex items-center gap-1 text-xs text-muted-foreground">
              <ArrowRight className="size-3.5" />
              درس قبلی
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
            href={`/roadmap/${next.slug}`}
            className="group rounded-xl border bg-card/50 p-4 text-left transition-colors hover:border-primary/40 sm:text-right"
          >
            <span className="flex items-center justify-end gap-1 text-xs text-muted-foreground">
              درس بعدی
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
