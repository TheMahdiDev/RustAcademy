"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Check,
  Circle,
  RotateCcw,
  Sparkles,
  ListChecks,
} from "lucide-react";
import {
  stages,
  allLessons,
  allExercises,
  allRustlings,
  bookChapters,
  exampleChapters,
  stdModules,
  cargoDocs,
  quizTopics,
  allLeetCode,
} from "@/data";
import { faDigits } from "@/lib/fa";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const STORAGE_KEY = "rust-academy-progress";

interface Item {
  id: string;
  label: string;
  href: string;
  hint?: string;
}

interface Section {
  key: string;
  title: string;
  desc: string;
  href: string;
  groups: { title: string; items: Item[] }[];
}

/** چیدمان کامل چک‌لیست از روی داده‌های واقعی سایت */
function buildSections(): Section[] {
  return [
    {
      key: "roadmap",
      title: "نقشه راه — ۴۴ درس",
      desc: "هفت مرحله از نصب Rust تا مسیر حرفه‌ای",
      href: "/roadmap",
      groups: stages.map((st) => ({
        title: `مرحله ${faDigits(st.n)} — ${st.title}`,
        items: allLessons
          .filter((l) => l.stage === st.n)
          .map((l) => ({
            id: `lessons/${l.slug}`,
            label: l.title,
            href: `/roadmap/${l.slug}`,
            hint: `${faDigits(l.minutes)} دقیقه`,
          })),
      })),
    },
    {
      key: "exercises",
      title: "تمرین‌های کدنویسی — ۳۰ تمرین",
      desc: "با راه‌حل کامل و تست",
      href: "/exercises",
      groups: [
        {
          title: "همه تمرین‌ها",
          items: allExercises.map((e) => ({
            id: `exercises/${e.slug}`,
            label: e.title,
            href: `/exercises/${e.slug}`,
            hint: e.difficulty === "easy" ? "آسان" : e.difficulty === "medium" ? "متوسط" : "سخت",
          })),
        },
      ],
    },
    {
      key: "rustlings",
      title: `Rustlings — ${faDigits(
        allRustlings.reduce((s, x) => s + x.exercises.length, 0)
      )} تمرین`,
      desc: "کد خراب را درست کن",
      href: "/rustlings",
      groups: allRustlings.map((s) => ({
        title: s.title,
        items: s.exercises.map((e, i) => ({
          id: `rustlings/${s.slug}/${i}`,
          label: e.name,
          href: `/rustlings/${s.slug}`,
          hint: undefined,
        })),
      })),
    },
    {
      key: "book",
      title: "کتاب Rust — ۲۰ فصل",
      desc: "The Rust Programming Language به فارسی",
      href: "/book",
      groups: [
        {
          title: "فصل‌ها",
          items: bookChapters.map((c) => ({
            id: `book/${c.slug}`,
            label: c.title,
            href: `/book/${c.slug}`,
          })),
        },
      ],
    },
    {
      key: "examples",
      title: "Rust by Example — ۲۲ بخش",
      desc: "یادگیری با کد قابل اجرا",
      href: "/examples",
      groups: [
        {
          title: "بخش‌ها",
          items: exampleChapters.map((c) => ({
            id: `examples/${c.slug}`,
            label: c.title,
            href: `/examples/${c.slug}`,
          })),
        },
      ],
    },
    {
      key: "std",
      title: "کتابخانه استاندارد — ۲۲ ماژول",
      desc: "مستندات فارسی std",
      href: "/std",
      groups: [
        {
          title: "ماژول‌ها",
          items: stdModules.map((m) => ({
            id: `std/${m.slug}`,
            label: m.title,
            href: `/std/${m.slug}`,
          })),
        },
      ],
    },
    {
      key: "cargo",
      title: "کارگو — ۱۷ سند",
      desc: "ابزار رسمی مدیریت پروژه",
      href: "/cargo",
      groups: [
        {
          title: "صفحات",
          items: cargoDocs.map((d) => ({
            id: `cargo/${d.slug}`,
            label: d.title,
            href: `/cargo/${d.slug}`,
          })),
        },
      ],
    },
    {
      key: "quiz",
      title: "۱۰۰۰ سؤال چهارگزینه‌ای — ۱۴ موضوع",
      desc: "هدف: دیدن نتیجه بالای ۸۰٪ در هر موضوع",
      href: "/quiz",
      groups: [
        {
          title: "موضوع‌ها",
          items: quizTopics.map((t) => ({
            id: `quiz/${t.topic}`,
            label: `${t.topic} (${faDigits(t.count)} سؤال)`,
            href: "/quiz/practice",
          })),
        },
      ],
    },
    {
      key: "leetcode",
      title: "الگوریتم‌های کلاسیک — ۳۵ مسأله",
      desc: "راه‌حل Rust با تست کامپایلر",
      href: "/leetcode",
      groups: [
        {
          title: "مسأله‌ها",
          items: allLeetCode.map((p) => ({
            id: `lc/${p.slug}`,
            label: `${p.fa}`,
            href: `/leetcode/${p.slug}`,
            hint: p.difficulty === "easy" ? "آسان" : p.difficulty === "medium" ? "متوسط" : "سخت",
          })),
        },
      ],
    },
  ];
}

export function ProgressChecklist() {
  const [done, setDone] = useState<Record<string, boolean>>({});
  const [loaded, setLoaded] = useState(false);
  const sections = useMemo(buildSections, []);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setDone(JSON.parse(raw));
    } catch {
      /* داده خراب را نادیده می‌گیریم */
    }
    setLoaded(true);
  }, []);

  function toggle(id: string) {
    setDone((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        /* حافظه در دسترس نیست */
      }
      return next;
    });
  }

  function reset() {
    if (!confirm("همه تیک‌ها پاک شود؟")) return;
    setDone({});
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* حافظه در دسترس نیست */
    }
  }

  const all = sections.flatMap((s) => s.groups.flatMap((g) => g.items));
  const total = all.length;
  const doneCount = all.filter((i) => done[i.id]).length;
  const pct = total === 0 ? 0 : Math.round((doneCount / total) * 100);

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      {/* نوار کل */}
      <div className="sticky top-[72px] z-10 -mx-4 border-y bg-background/95 px-4 py-3 backdrop-blur">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm font-bold">
            <Sparkles className="size-4.5 text-primary" />
            پیشرفت کل مسیر
          </div>
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-muted-foreground">
              {faDigits(doneCount)} از {faDigits(total)} مورد
            </span>
            <span className="font-mono text-xl font-extrabold text-primary">{faDigits(pct)}٪</span>
          </div>
        </div>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-muted">
          <div
            className="h-full rounded-full bg-gradient-to-l from-primary to-primary/60 transition-all"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      <div className="mb-6 mt-6 flex items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-extrabold">چک‌لیست کامل یادگیری</h2>
          <p className="mt-1 text-xs leading-6 text-muted-foreground">
            هر مورد را که کامل خواندید یا حل کردید تیک بزنید؛ وضعیت در همین مرورگر (localStorage)
            ذخیره می‌شود و بعد از باز شدن دوباره سایت سر جایش است.
          </p>
        </div>
        <Button variant="outline" size="sm" onClick={reset}>
          <RotateCcw className="size-4" />
          پاک‌کردن همه
        </Button>
      </div>

      <div className="space-y-6">
        {sections.map((s) => {
          const items = s.groups.flatMap((g) => g.items);
          const d = items.filter((i) => done[i.id]).length;
          const spct = Math.round((d / items.length) * 100);
          return (
            <Card key={s.key}>
              <CardContent className="p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="flex items-center gap-2 font-bold">
                    <ListChecks className="size-4.5 text-primary" />
                    {s.title}
                  </h3>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs text-muted-foreground">
                      {faDigits(d)}/{faDigits(items.length)}
                    </span>
                    <span
                      className={`font-mono text-sm font-bold ${
                        spct === 100 ? "text-emerald-400" : "text-primary"
                      }`}
                    >
                      {faDigits(spct)}٪
                    </span>
                  </div>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted">
                  <div
                    className={`h-full rounded-full transition-all ${
                      spct === 100 ? "bg-emerald-400" : "bg-primary"
                    }`}
                    style={{ width: `${spct}%` }}
                  />
                </div>

                {s.groups.length > 1 && (
                  <div className="mt-4">
                    {s.groups.map((g) => (
                      <GroupBlock
                        key={g.title}
                        title={g.title}
                        items={g.items}
                        done={done}
                        toggle={toggle}
                      />
                    ))}
                  </div>
                )}
                {s.groups.length === 1 && (
                  <div className="mt-3">
                    <GroupBlock
                      title={s.groups[0].title}
                      items={s.groups[0].items}
                      done={done}
                      toggle={toggle}
                      hideTitle
                    />
                  </div>
                )}

                <Link
                  href={s.href}
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
                >
                  رفتن به بخش {s.title.split(" — ")[0]}
                </Link>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {!loaded && <p className="mt-4 text-xs text-muted-foreground">در حال خواندن وضعیت ذخیره‌شده…</p>}
    </div>
  );
}

function GroupBlock({
  title,
  items,
  done,
  toggle,
  hideTitle,
}: {
  title: string;
  items: Item[];
  done: Record<string, boolean>;
  toggle: (id: string) => void;
  hideTitle?: boolean;
}) {
  return (
    <div className={hideTitle ? "" : "mt-4 first:mt-0"}>
      {!hideTitle && (
        <h4 className="mb-2 text-xs font-bold text-muted-foreground">{title}</h4>
      )}
      <div className="grid gap-1.5 sm:grid-cols-2">
        {items.map((it) => {
          const isDone = !!done[it.id];
          return (
            <div
              key={it.id}
              className={`flex items-center gap-2 rounded-lg border px-2.5 py-2 transition-colors ${
                isDone ? "border-emerald-500/40 bg-emerald-500/[0.07]" : "border-border/60"
              }`}
            >
              <button
                type="button"
                aria-label={isDone ? "برداشتن تیک" : "علامت‌زدن به‌عنوان انجام‌شده"}
                onClick={() => toggle(it.id)}
                className={`flex size-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                  isDone
                    ? "border-emerald-500 bg-emerald-500 text-white"
                    : "border-muted-foreground/40 bg-transparent hover:border-primary"
                }`}
              >
                {isDone && <Check className="size-3.5" />}
              </button>
              <Link
                href={it.href}
                className={`min-w-0 flex-1 truncate text-[13px] hover:underline ${
                  isDone ? "text-muted-foreground line-through decoration-emerald-500/50" : ""
                }`}
              >
                {it.label}
              </Link>
              {it.hint && (
                <span className="shrink-0 font-mono text-[10px] text-muted-foreground">
                  {it.hint}
                </span>
              )}
              {!isDone && <Circle className="size-0" aria-hidden />}
            </div>
          );
        })}
      </div>
    </div>
  );
}
