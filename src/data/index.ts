import { lessonsStage1 } from "@/data/lessons/stage-1";
import { lessonsStage2 } from "@/data/lessons/stage-2";
import { lessonsStage3 } from "@/data/lessons/stage-3";
import { lessonsStage3b } from "@/data/lessons/stage-3b";
import { lessonsStage4 } from "@/data/lessons/stage-4";
import { lessonsStage5 } from "@/data/lessons/stage-5";
import { lessonsStage6 } from "@/data/lessons/stage-6";
import { lessonsStage7 } from "@/data/lessons/stage-7";
import { bookChapters } from "@/data/book";
import { exampleChapters } from "@/data/examples";
import { cargoDocs } from "@/data/cargo";
import { stdModules } from "@/data/std";
import { exercisesEasy } from "@/data/exercises-1";
import { exercisesMedium } from "@/data/exercises-2";
import { exercisesHard } from "@/data/exercises-3";
import { rustlingsSectionsA } from "@/data/rustlings-1";
import { rustlingsSectionsB } from "@/data/rustlings-2";
import { resources } from "@/data/resources";
import { allQuiz, quizTopics, quizDiffCounts } from "@/data/quiz";
import { allLeetCode, lcTopics, lcDiffCounts } from "@/data/leetcode";
import type {
  Lesson,
  Exercise,
  RustlingsSection,
  BookChapter,
  ExampleChapter,
  StdModule,
  CargoDoc,
  Resource,
  LeetCodeProblem,
} from "@/data/types";

export * from "@/data/types";

/** تمام دروس نقشه راه، مرتب بر اساس مرحله */
export const allLessons: Lesson[] = [
  ...lessonsStage1,
  ...lessonsStage2,
  ...lessonsStage3,
  ...lessonsStage3b,
  ...lessonsStage4,
  ...lessonsStage5,
  ...lessonsStage6,
  ...lessonsStage7,
].sort((a, b) => a.stage - b.stage);

export const stages = [
  {
    n: 1,
    title: "مقدمات",
    en: "Setup & Basics",
    desc: "چرا راست، نصب ابزارها، اولین برنامه و آشنایی با اکوسیستم",
  },
  {
    n: 2,
    title: "مبانی زبان",
    en: "Language Basics",
    desc: "متغیرها، انواع داده، توابع و جریان کنترل",
  },
  {
    n: 3,
    title: "قلب راست: مالکیت",
    en: "Ownership Core",
    desc: "مالکیت، قرض‌گیری، برش‌ها، ساختارها و متدها",
  },
  {
    n: 4,
    title: "مدیریت خطا و پروژه",
    en: "Errors & Tooling",
    desc: "Result و Option، ماژول‌ها، تست، مستندسازی و گردش‌کار Cargo",
  },
  {
    n: 5,
    title: "مفاهیم پیشرفته",
    en: "Advanced Concepts",
    desc: "کلوژرها، ایتراتورها، اشاره‌گرهای هوشمند، هم‌روندی و async",
  },
  {
    n: 6,
    title: "ماستری زبان",
    en: "Mastery",
    desc: "unsafe، ماکروها، تریت‌های پیشرفته، FFI و اکوسیستم",
  },
  {
    n: 7,
    title: "مسیر حرفه‌ای",
    en: "Career Path",
    desc: "WASM و embedded، پروژه‌های عملی، مشارکت متن‌باز و ادامه مسیر",
  },
] as const;

export function getLesson(slug: string): Lesson | undefined {
  return allLessons.find((l) => l.slug === slug);
}

export function lessonsByStage(stage: number): Lesson[] {
  return allLessons.filter((l) => l.stage === stage);
}

/** تمرین‌های سبک Exercism به تفکیک سطح */
export const allExercises: Exercise[] = [
  ...exercisesEasy,
  ...exercisesMedium,
  ...exercisesHard,
];

export const exerciseLevels = [
  { key: "easy", title: "آسان", desc: "شروع تمرین با مسائل کلاسیک ساده" },
  { key: "medium", title: "متوسط", desc: "چالش‌های واقعی تفکر و طراحی" },
  { key: "hard", title: "سخت", desc: "مسائل الگوریتمی و پیشرفته" },
] as const;

export function getExercise(slug: string): Exercise | undefined {
  return allExercises.find((e) => e.slug === slug);
}

export const allRustlings: RustlingsSection[] = [...rustlingsSectionsA, ...rustlingsSectionsB];

export function getRustlingsSection(slug: string): RustlingsSection | undefined {
  return allRustlings.find((s) => s.slug === slug);
}

export function getBookChapter(slug: string): BookChapter | undefined {
  return bookChapters.find((c) => c.slug === slug);
}

export function getExampleChapter(slug: string): ExampleChapter | undefined {
  return exampleChapters.find((c) => c.slug === slug);
}

export function getStdModule(slug: string): StdModule | undefined {
  return stdModules.find((m) => m.slug === slug);
}

export function getCargoDoc(slug: string): CargoDoc | undefined {
  return cargoDocs.find((d) => d.slug === slug);
}

export function getLeetCode(slug: string): LeetCodeProblem | undefined {
  return allLeetCode.find((p) => p.slug === slug);
}

/** گروه‌بندی ماژول‌های std بر اساس دسته */
export function stdByCategory(): { category: string; modules: StdModule[] }[] {
  const map = new Map<string, StdModule[]>();
  for (const m of stdModules) {
    const arr = map.get(m.category) ?? [];
    arr.push(m);
    map.set(m.category, arr);
  }
  return [...map.entries()].map(([category, modules]) => ({ category, modules }));
}

export {
  bookChapters,
  exampleChapters,
  cargoDocs,
  stdModules,
  resources,
  allQuiz,
  quizTopics,
  quizDiffCounts,
  allLeetCode,
  lcTopics,
  lcDiffCounts,
};
