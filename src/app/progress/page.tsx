import type { Metadata } from "next";
import { ProgressChecklist } from "@/components/progress/checklist";

export const metadata: Metadata = {
  title: "چک‌لیست پیشرفت",
  description:
    "چک‌لیست کامل مسیر یادگیری Rust در آکادمی راست: نقشه راه، تمرین‌ها، Rustlings، کتاب، مثال‌ها، std، کارگو، آزمون‌ها و مسأله‌های الگوریتمی.",
};

export default function ProgressPage() {
  return <ProgressChecklist />;
}
