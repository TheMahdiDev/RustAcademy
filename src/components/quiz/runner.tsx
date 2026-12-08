"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  ListChecks,
  RotateCcw,
  Settings2,
  Trophy,
  XCircle,
} from "lucide-react";
import type { QuizQuestion } from "@/data/types";
import { allQuiz, quizTopics } from "@/data/quiz";
import { faDigits } from "@/lib/fa";
import { CodeBlock } from "@/components/content/code-block";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

type Difficulty = "all" | "easy" | "medium" | "hard";

const DIFF_FA: Record<QuizQuestion["difficulty"], string> = {
  easy: "آسان",
  medium: "متوسط",
  hard: "سخت",
};

const DIFF_CLS: Record<QuizQuestion["difficulty"], string> = {
  easy: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
  medium: "bg-amber-500/15 text-amber-400 border-amber-500/30",
  hard: "bg-rose-500/15 text-rose-400 border-rose-500/30",
};

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

interface Lifetime {
  answered: number;
  correct: number;
}

export function QuizRunner({ total }: { total: number }) {
  const [topic, setTopic] = useState<string>("all");
  const [difficulty, setDifficulty] = useState<Difficulty>("all");
  const [length, setLength] = useState<number>(10);
  const [round, setRound] = useState<QuizQuestion[] | null>(null);
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [lifetime, setLifetime] = useState<Lifetime>({ answered: 0, correct: 0 });

  useEffect(() => {
    try {
      const raw = localStorage.getItem("rust-quiz-stats");
      if (raw) setLifetime(JSON.parse(raw) as Lifetime);
    } catch {
      /* نادیده گرفتن داده خراب */
    }
  }, []);

  function bumpLifetime(correct: boolean) {
    setLifetime((prev) => {
      const next = {
        answered: prev.answered + 1,
        correct: prev.correct + (correct ? 1 : 0),
      };
      try {
        localStorage.setItem("rust-quiz-stats", JSON.stringify(next));
      } catch {
        /* حافظه در دسترس نیست */
      }
      return next;
    });
  }

  function start() {
    const filtered = allQuiz.filter(
      (q) =>
        (topic === "all" || q.topic === topic) &&
        (difficulty === "all" || q.difficulty === difficulty)
    );
    if (filtered.length === 0) return;
    setRound(shuffle(filtered).slice(0, Math.min(length, filtered.length)));
    setIdx(0);
    setPicked(null);
    setScore(0);
  }

  const q = round !== null ? round[idx] : null;

  function answer(i: number) {
    if (picked !== null || !q) return;
    setPicked(i);
    const ok = i === q.correct;
    if (ok) setScore((s) => s + 1);
    bumpLifetime(ok);
  }

  function next() {
    if (!q) return;
    if (idx + 1 >= round!.length) {
      setIdx(round!.length); // صفحه نتیجه
      return;
    }
    setIdx((v) => v + 1);
    setPicked(null);
  }

  function reset() {
    setRound(null);
    setPicked(null);
    setIdx(0);
    setScore(0);
  }

  const finished = round !== null && idx >= round.length;

  const selectCls =
    "h-9 rounded-lg border bg-card px-3 text-sm text-foreground outline-none focus:ring-2 focus:ring-ring";

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      {!round && (
        // ---------- تنظیمات ----------
        <Card>
          <CardContent className="space-y-6 p-6">
            <div className="flex items-center gap-3">
              <span className="flex size-11 items-center justify-center rounded-xl bg-primary/15 text-primary">
                <ListChecks className="size-6" />
              </span>
              <div>
                <h1 className="text-xl font-extrabold">آزمون چهارگزینه‌ای</h1>
                <p className="text-sm text-muted-foreground">
                  {faDigits(total)} سؤال «خروجی کد زیر چیست؟» — پاسخ و توضیح فوری
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold text-muted-foreground">موضوع</span>
                <select
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className={selectCls + " w-full"}
                >
                  <option value="all">همه موضوعات</option>
                  {quizTopics.map((t) => (
                    <option key={t.topic} value={t.topic}>
                      {t.topic} ({faDigits(t.count)})
                    </option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold text-muted-foreground">سطح</span>
                <select
                  value={difficulty}
                  onChange={(e) => setDifficulty(e.target.value as Difficulty)}
                  className={selectCls + " w-full"}
                >
                  <option value="all">همه سطوح</option>
                  <option value="easy">آسان</option>
                  <option value="medium">متوسط</option>
                  <option value="hard">سخت</option>
                </select>
              </label>
              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold text-muted-foreground">تعداد سؤالات دور</span>
                <select
                  value={length}
                  onChange={(e) => setLength(Number(e.target.value))}
                  className={selectCls + " w-full"}
                >
                  {[5, 10, 20, 50].map((n) => (
                    <option key={n} value={n}>
                      {faDigits(n)} سؤال
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <Button size="lg" className="w-full text-base" onClick={start}>
              شروع آزمون
            </Button>

            {lifetime.answered > 0 && (
              <p className="text-center text-xs text-muted-foreground">
                آمار کلی شما تا این لحظه: {faDigits(lifetime.correct)} پاسخ درست از{" "}
                {faDigits(lifetime.answered)} پاسخ
                {" "}({faDigits(Math.round((lifetime.correct / lifetime.answered) * 100))}٪)
              </p>
            )}
          </CardContent>
        </Card>
      )}

      {round && !finished && q && (
        // ---------- سؤال ----------
        <div>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Badge variant="secondary">
                سؤال {faDigits(idx + 1)} از {faDigits(round.length)}
              </Badge>
              <Badge variant="outline" className="gap-1">
                <Trophy className="size-3 text-amber-400" />
                {faDigits(score)} درست
              </Badge>
            </div>
            <Button variant="ghost" size="sm" onClick={reset}>
              <Settings2 className="size-4" />
              پایان و تنظیمات
            </Button>
          </div>

          <div className="mb-6 h-1.5 overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-primary transition-all"
              style={{ width: `${(idx / round.length) * 100}%` }}
            />
          </div>

          <div className="mb-3 flex flex-wrap items-center gap-2">
            <Badge variant="outline">{q.topic}</Badge>
            <span
              className={`rounded-full border px-2 py-0.5 text-[10.5px] font-semibold ${DIFF_CLS[q.difficulty]}`}
            >
              {DIFF_FA[q.difficulty]}
            </span>
            <span className="font-mono text-[11px] text-muted-foreground" dir="ltr">
              #{q.id}
            </span>
          </div>

          <h2 className="mb-4 text-lg font-bold">خروجی کد زیر چیست؟</h2>
          <CodeBlock text={q.code} lang="rust" title="main.rs" />

          <div className="mt-5 space-y-2.5">
            {q.options.map((opt, i) => {
              const isCorrect = i === q.correct;
              const isPicked = i === picked;
              const answered = picked !== null;
              let cls =
                "flex w-full items-center gap-3 rounded-xl border bg-card/60 px-4 py-3 text-left transition-all";
              if (!answered) cls += " hover:border-primary/50 hover:bg-primary/[0.05] cursor-pointer";
              if (answered && isCorrect)
                cls += " border-emerald-500/60 bg-emerald-500/10";
              else if (answered && isPicked && !isCorrect)
                cls += " border-rose-500/60 bg-rose-500/10";
              else if (answered) cls += " opacity-55";
              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => answer(i)}
                  disabled={answered}
                  className={cls}
                >
                  <span
                    className={`flex size-7 shrink-0 items-center justify-center rounded-lg font-mono text-sm font-bold ${
                      answered && isCorrect
                        ? "bg-emerald-500 text-white"
                        : answered && isPicked
                          ? "bg-rose-500 text-white"
                          : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {faDigits(i + 1)}
                  </span>
                  <code
                    className="min-w-0 flex-1 whitespace-pre-wrap font-mono text-[13.5px] leading-6 text-foreground/90"
                    dir="ltr"
                  >
                    {opt}
                  </code>
                  {answered && isCorrect && (
                    <CheckCircle2 className="size-5 shrink-0 text-emerald-400" />
                  )}
                  {answered && isPicked && !isCorrect && (
                    <XCircle className="size-5 shrink-0 text-rose-400" />
                  )}
                </button>
              );
            })}
          </div>

          {picked !== null && (
            <div className="mt-5 rounded-xl border border-primary/30 bg-primary/[0.06] px-4 py-4">
              <p className="mb-1 text-sm font-bold text-primary">
                {picked === q.correct ? "پاسخ درست بود! 🎯" : "پاسخ نادرست بود"}
              </p>
              <p className="text-sm leading-7 text-foreground/85">{q.explanation}</p>
              <Button className="mt-4" onClick={next}>
                {idx + 1 >= round.length ? "مشاهده نتیجه" : "سؤال بعدی"}
                <ArrowLeft className="size-4" />
              </Button>
            </div>
          )}
        </div>
      )}

      {finished && (
        // ---------- نتیجه ----------
        <Card className="border-primary/30">
          <CardContent className="p-8 text-center">
            <span className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-primary/15 text-primary">
              <Trophy className="size-7" />
            </span>
            <h2 className="mt-4 text-2xl font-extrabold">
              {faDigits(score)} از {faDigits(round!.length)} پاسخ درست
            </h2>
            <p className="mt-2 text-3xl font-extrabold text-primary">
              {faDigits(Math.round((score / round!.length) * 100))}٪
            </p>
            <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-muted-foreground">
              {score === round!.length
                ? "بی‌نقص! تسلط شما بر این موضوع عالی است."
                : score >= round!.length * 0.7
                  ? "خیلی خوب بود؛ برای تسلط کامل سراغ درس‌های مرتبط در نقشه راه بروید."
                  : "اشکالی ندارد! توضیح‌ها را مرور کنید و دور جدید بزنید — تکرار کلید یادگیری راست است."}
            </p>
            <div className="mt-6 flex justify-center gap-3">
              <Button size="lg" onClick={start}>
                <RotateCcw className="size-4.5" />
                دور جدید
              </Button>
              <Button size="lg" variant="outline" onClick={reset}>
                تغییر تنظیمات
              </Button>
              <Button size="lg" variant="ghost" render={<Link href="/quiz" />}>
                بازگشت
              </Button>
            </div>
            <p className="mt-5 text-xs text-muted-foreground">
              آمار کلی شما: {faDigits(lifetime.correct)} درست از {faDigits(lifetime.answered)}
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
