import type { Metadata } from "next";
import { allQuiz } from "@/data";
import { QuizRunner } from "@/components/quiz/runner";

export const metadata: Metadata = {
  title: "شروع آزمون",
  description:
    "آزمون تعاملی چهارگزینه‌ای Rust با انتخاب موضوع، سطح و تعداد سؤال؛ پاسخ فوری و توضیح فارسی.",
};

export default function QuizPracticePage() {
  return <QuizRunner total={allQuiz.length} />;
}
