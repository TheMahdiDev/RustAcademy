import type { LeetCodeProblem } from "@/data/types";
import { lcEasy } from "./leetcode-easy";
import { lcMedium1 } from "./leetcode-med-1";
import { lcMedium2 } from "./leetcode-med-2";
import { lcHard } from "./leetcode-hard";

/** همه مسأله‌های الگوریتمی سایت به‌ترتیب شماره LeetCode */
export const allLeetCode: LeetCodeProblem[] = [
  ...lcEasy,
  ...lcMedium1,
  ...lcMedium2,
  ...lcHard,
].sort((a, b) => a.number - b.number);

/** موضوع‌های الگوریتمی با تعداد مسأله */
export const lcTopics: { topic: string; count: number }[] = (() => {
  const map = new Map<string, number>();
  for (const p of allLeetCode) {
    for (const t of p.topics) map.set(t, (map.get(t) ?? 0) + 1);
  }
  return [...map.entries()]
    .map(([topic, count]) => ({ topic, count }))
    .sort((a, b) => b.count - a.count);
})();

export const lcDiffCounts = {
  easy: allLeetCode.filter((p) => p.difficulty === "easy").length,
  medium: allLeetCode.filter((p) => p.difficulty === "medium").length,
  hard: allLeetCode.filter((p) => p.difficulty === "hard").length,
} as const;
