import type { QuizQuestion } from "@/data/types";
import { quizBatch1 } from "./quiz-1";
import { quizBatch2 } from "./quiz-2";
import { quizBatch3 } from "./quiz-3";
import { quizBatch4 } from "./quiz-4";
import { quizBatch5 } from "./quiz-5";
import { quizBatch6 } from "./quiz-6";
import { quizBatch7 } from "./quiz-7";
import { quizBatch8 } from "./quiz-8";
import { quizBatch9 } from "./quiz-9";
import { quizBatch10 } from "./quiz-10";

/** هر ۱۰۰۰ سؤال چهارگزینه‌ای سایت */
export const allQuiz: QuizQuestion[] = [
  ...quizBatch1,
  ...quizBatch2,
  ...quizBatch3,
  ...quizBatch4,
  ...quizBatch5,
  ...quizBatch6,
  ...quizBatch7,
  ...quizBatch8,
  ...quizBatch9,
  ...quizBatch10,
];

/** موضوع‌ها به‌همراه تعداد سؤال هرکدام */
export const quizTopics: { topic: string; count: number }[] = (() => {
  const map = new Map<string, number>();
  for (const q of allQuiz) map.set(q.topic, (map.get(q.topic) ?? 0) + 1);
  return [...map.entries()]
    .map(([topic, count]) => ({ topic, count }))
    .sort((a, b) => b.count - a.count);
})();

export const quizDiffCounts = {
  easy: allQuiz.filter((q) => q.difficulty === "easy").length,
  medium: allQuiz.filter((q) => q.difficulty === "medium").length,
  hard: allQuiz.filter((q) => q.difficulty === "hard").length,
} as const;
